const shipments = ["0417", "0388", "0352", "0341", "0326", "0309"].map(
  (id) => "hc-2611-" + id,
);

export function trackingPath(query: string) {
  const value = query.trim().toLowerCase();
  const matches = shipments.filter((id) => id.includes(value));
  return matches.length === 1
    ? "/track/" + matches[0]
    : "/track?q=" + encodeURIComponent(value);
}

export function keepQuote(form: HTMLFormElement) {
  const data = new FormData(form);
  const values = [data.get("From"), data.get("To"), data.get("Email")];
  try {
    sessionStorage.setItem("quote-prefill", JSON.stringify(values));
  } catch {}
  location.assign("/quote");
}

export function setupPages(signal: AbortSignal) {
  setupPrivacy(signal);
  const form = document.querySelector<HTMLFormElement>(
    'form[data-framer-name="Quote Form"]',
  );
  if (form) {
    try {
      const data: string[] = JSON.parse(
        sessionStorage.getItem("quote-prefill") || "[]",
      );
      sessionStorage.removeItem("quote-prefill");
      ["pickup", "delivery", "email"].forEach((k, i) => {
        const input = form.elements.namedItem(k) as HTMLInputElement;
        if (input && data[i]) {
          input.value = data[i];
          input.classList.remove("framer-form-input-empty");
        }
      });
    } catch {}
    form.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        const body = Array.from(
          new FormData(form),
          ([name, value]) => name.replaceAll("_", " ") + ": " + value,
        ).join("\n");
        location.href =
          "mailto:hello@horizoncargo.com?subject=Freight%20quote&body=" +
          encodeURIComponent(body);
      },
      { signal },
    );
  }
  const rows = Array.from(
    document.querySelectorAll<HTMLAnchorElement>(
      'a[data-framer-name="Shipment"]',
    ),
  );
  if (rows.length) {
    const fields = Array.from(
      document.querySelectorAll<HTMLInputElement>(
        'input[placeholder="HC-2611-0417"]',
      ),
    );
    const message = document.createElement("p");
    message.setAttribute("role", "status");
    message.textContent =
      "No matching loads. Check your tracking number or show all 6 loads.";
    message.style.cssText = "font:16px/1.5 Inter,sans-serif;padding:24px 0";
    rows[0].parentElement!.after(message);
    function filter(value: string) {
      const q = value.trim().toLowerCase();
      fields.forEach((field) => {
        field.value = value;
        field.classList.toggle("framer-form-input-empty", !q);
      });
      rows.forEach(
        (a) => (a.hidden = !a.pathname.split("/").pop()!.includes(q)),
      );
      message.hidden = rows.some((a) => !a.hidden);
    }
    fields.forEach((field) => {
      field.addEventListener("input", () => filter(field.value), { signal });
      field.addEventListener(
        "keydown",
        (event) => {
          if (event.key === "Enter") {
            const hits = rows.filter((a) => !a.hidden);
            if (hits.length === 1) location.assign(hits[0].pathname);
          }
        },
        { signal },
      );
    });
    document
      .querySelectorAll<HTMLElement>(
        'button[data-framer-name^="HC-"],button[data-framer-name="Show All"]',
      )
      .forEach((btn) => {
        btn.addEventListener(
          "click",
          () =>
            filter(
              btn.dataset.framerName === "Show All"
                ? ""
                : btn.dataset.framerName!,
            ),
          { signal },
        );
      });
    filter(new URLSearchParams(location.search).get("q") || "");
  }
}
// The privacy notice shows one answer at a time.
export function setupPrivacy(signal: AbortSignal) {
  const buttons = Array.from(
    document.querySelectorAll<HTMLButtonElement>(
      'button[data-framer-name="Toggle"]',
    ),
  );
  const panel = buttons[0]?.parentElement?.querySelector<HTMLElement>(
    '[data-framer-name="Answer"]',
  );
  if (!panel) return;
  const text = panel.querySelector("span")!;
  const answers = [
    text.textContent,
    "Only what you send in the quote form: name, work email, route and cargo. Plus basic, anonymous site analytics.",
    "One planner uses it to price and plan your load. No newsletter, no resale.",
    "Quote requests for 24 months. Shipment records for as long as the law requires.",
    "Yes, at any time. Email hello@horizoncargo.com and we\u2019ll show, fix or delete your details.",
  ];
  const open = buttons[0].parentElement!.className;
  const closed = buttons[1].parentElement!.className;
  const icons = buttons.map((button) =>
    button.querySelector('[data-framer-name="Icon"]')!.cloneNode(true),
  );
  panel.id = "privacy-answer";
  buttons.forEach((button, i) => {
    button.setAttribute("aria-controls", panel.id);
    button.addEventListener(
      "click",
      () => {
        const expand = button.getAttribute("aria-expanded") !== "true";
        buttons.forEach((b, n) => {
          const active = n === i && expand;
          b.setAttribute("aria-expanded", String(active));
          b.parentElement!.className = active ? open : closed;
          b.querySelector('[data-framer-name="Icon"]')?.replaceWith(
            icons[active ? 0 : 1].cloneNode(true),
          );
        });
        panel.hidden = !expand;
        if (expand) {
          text.textContent = answers[i];
          button.after(panel);
        }
      },
      { signal },
    );
  });
}
