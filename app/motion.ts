// Match the entrance thresholds, tile cycle and marquee speed of the published design.
export function setupMotion(signal: AbortSignal, reduced: boolean) {
  const targets = document.querySelectorAll<HTMLElement>(
    '[data-reveal="scroll"], [data-framer-name="Split Flap"] [role="img"]',
  );
  const watch = (threshold: number) =>
    new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (
            !entry.isIntersecting ||
            entry.intersectionRatio + 0.001 < threshold
          )
            continue;
          const item = entry.target as HTMLElement;
          item.classList.add("appeared");
          observer.unobserve(item);
          if (!reduced && item.getAttribute("role") === "img") flip(item);
        }
      },
      { threshold },
    );
  const normal = watch(0.2),
    photos = watch(0.3);
  targets.forEach((el) => {
    if (reduced) el.classList.add("appeared");
    else (el.closest(".framer-1ar6sgg") ? photos : normal).observe(el);
  });
  let anchor = window.scrollY;
  const header = document.querySelector<HTMLElement>(
    '[data-framer-name="Header"]',
  );
  window.addEventListener(
    "scroll",
    () => {
      const y = Math.max(0, window.scrollY);
      if (!header || (Math.abs(y - anchor) < 8 && y > 0)) return;
      header.classList.toggle(
        "slid-up",
        y > 100 && y > anchor && !header.querySelector(".expanded"),
      );
      anchor = y;
    },
    { signal, passive: true },
  );
  function flip(group: HTMLElement) {
    const tiles = Array.from(group.children) as HTMLElement[];
    tiles.forEach((tile, i) => {
      const face = tile.firstChild;
      const value = face?.textContent || "";
      if (!face || face.nodeType !== 3 || !/^\d$/.test(value)) return;
      const digit = Number(value);
      let start = performance.now() + 90 * i;
      let last = -1;
      function update(t: number) {
        if (signal.aborted) {
          face!.textContent = value;
          return;
        }
        const step = Math.min(10, Math.floor((t - start) / 45));
        if (step >= 0 && step !== last) {
          last = step;
          face!.textContent = String((digit + step) % 10);
          tile.animate(
            [
              {
                transform: "perspective(180px) rotateX(-55deg)",
                filter: "brightness(.7)",
              },
              {
                transform: "perspective(180px) rotateX(0deg)",
                filter: "brightness(1)",
              },
            ],
            { duration: 55, easing: "ease-out" },
          );
        }
        if (step < 10) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    });
  }
  if (!reduced)
    document.querySelectorAll<HTMLElement>("[data-ticker]").forEach((track) => {
      const frame = track.parentElement!;
      const items = Array.from(track.querySelectorAll<HTMLElement>(".ls-item"));
      let visible = false,
        hover = false,
        drag: number | null = null,
        x = 0,
        last = 0,
        offset = 0;
      let run = 0;
      function paint(t: number) {
        if (!visible || signal.aborted) return;
        if (!hover && drag === null) offset += Math.min(65, t - last) * 0.036;
        last = t;
        const loop = track.scrollWidth / 3;
        if (loop > 0) {
          offset = ((offset % loop) + loop) % loop;
          track.style.transform = "translate3d(" + -offset + "px,0,0)";
          const center =
            frame.getBoundingClientRect().left + frame.offsetWidth / 2;
          items.forEach((el) => {
            const rect = el.getBoundingClientRect();
            const d = Math.abs(center - rect.left - rect.width / 2);
            const a = Math.max(
              0,
              1 - d / Math.max(200, frame.offsetWidth * 0.32),
            );
            const light = a * a * (3 - 2 * a);
            el.style.opacity = String(0.35 + 0.65 * light);
            el.style.transform = "scale(" + (1 + 0.08 * light) + ")";
            el.style.setProperty("--ls-f", String(light));
          });
        }
        run = requestAnimationFrame(paint);
      }
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(run);
        if (visible) run = requestAnimationFrame(paint);
      });
      observer.observe(frame);
      frame.addEventListener("pointerenter", () => (hover = true), { signal });
      frame.addEventListener("pointerleave", () => (hover = false), { signal });
      frame.addEventListener(
        "pointerdown",
        (e) => {
          drag = e.pointerId;
          x = e.clientX;
          frame.setPointerCapture(drag);
        },
        { signal },
      );
      frame.addEventListener(
        "pointermove",
        (e) => {
          if (drag === e.pointerId) {
            offset += x - e.clientX;
            x = e.clientX;
          }
        },
        { signal },
      );
      frame.addEventListener(
        "lostpointercapture",
        () => {
          drag = null;
          hover = false;
        },
        { signal },
      );
      signal.addEventListener("abort", () => {
        observer.disconnect();
        cancelAnimationFrame(run);
      });
    });
  signal.addEventListener("abort", () => {
    normal.disconnect();
    photos.disconnect();
  });
}
