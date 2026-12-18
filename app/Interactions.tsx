"use client";

import { setupMotion } from "./motion";
import { setupPages, trackingPath } from "./forms";
import { useEffect } from "react";

const answers = [
  "Within one business day. Urgent loads are priced the same day by phone.",
  "Yes. Our licensed brokers prepare import and export documents for every shipment.",
  "One pallet by road, one cubic metre by sea and one carton by air. We combine smaller loads into shared trucks and containers.",
  "Every shipment has its own tracking page with live status, ETA and proof of delivery.",
  "Yes, from 2 to 8 °C and down to −25 °C, with temperature logs.",
  "42 countries across Asia, the Middle East, Australia and Africa.",
];
const twoDigits = (value: number) => String(value).padStart(2, "0");

export default function Interactions() {
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const all = (selector: string) =>
      Array.from(document.querySelectorAll<HTMLElement>(selector));
    const one = (selector: string) =>
      document.querySelector<HTMLElement>(selector)!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const time = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
    });
    const clocks = all("header span, [data-port-clock]").filter((el) =>
      /^\d\d:\d\d$/.test(el.textContent ?? ""),
    );
    const tick = () =>
      clocks.forEach((el) => (el.textContent = time.format(new Date())));
    tick();
    const timer = window.setInterval(tick, 10000);
    setupMotion(signal, motion.matches);
    setupPages(signal);
    const video = document.querySelector("video");
    if (video && !motion.matches) {
      video.muted = true;
      void video.play().catch(() => {});
    }
    const menus = all('[data-framer-name="Menu Button"]');
    function toggleMenu(btn: HTMLElement, open: boolean) {
      const header = btn.closest("header")!;
      const phone = header.classList.contains("framer-v-19f6c9u");
      const drawer = header.querySelector<HTMLElement>(
        '[data-framer-name="Drawer"]',
      )!;
      header.classList.toggle(
        phone ? "framer-v-1nba2cs" : "framer-v-4v7b2i",
        open,
      );
      header.classList.toggle("expanded", open);
      btn.setAttribute("aria-expanded", String(open));
      const label = btn.querySelector("span");
      if (label) label.textContent = open ? "Close" : "Menu";
      drawer.inert = !open;
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    }
    function close() {
      menus.forEach((btn) => toggleMenu(btn, false));
    }
    close();
    menus.forEach((btn) =>
      btn.addEventListener(
        "click",
        () => toggleMenu(btn, btn.getAttribute("aria-expanded") !== "true"),
        { signal },
      ),
    );
    all("header a").forEach((el) =>
      el.addEventListener("click", close, { signal }),
    );
    document.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape") close();
      },
      { signal },
    );
    window
      .matchMedia("(min-width: 1200px)")
      .addEventListener("change", close, { signal });
    window
      .matchMedia("(min-width: 810px)")
      .addEventListener("change", close, { signal });
    if (document.getElementById("opening")) {
      function bindSearch(form: HTMLFormElement) {
        const input = form.querySelector("input")!;
        form.addEventListener(
          "submit",
          (e) => {
            e.preventDefault();
            const code = input.value.trim().toLowerCase();
            if (!/^[a-z0-9-]+$/.test(code)) {
              input.setCustomValidity(
                "Enter a tracking number, like HC-2611-0417.",
              );
              input.reportValidity();
              return;
            }
            window.location.assign(trackingPath(code));
          },
          { signal },
        );
        input.addEventListener("input", () => input.setCustomValidity(""), {
          signal,
        });
        const example = Array.from(form.querySelectorAll("button")).find((el) =>
          el.textContent?.includes("HC-"),
        );
        example?.addEventListener(
          "click",
          (e) => {
            e.preventDefault();
            input.value = "HC-2611-0417";
            input.setCustomValidity("");
            input.focus();
          },
          { signal },
        );
      }
      document.querySelectorAll<HTMLFormElement>('form[role="search"]').forEach(bindSearch);
      const questions = all(".framer-16vezrm li");
      const answer = one(".framer-xlg111 span");
      const label = one(".framer-1vv65tt span");
      answer.setAttribute("aria-live", "polite");
      questions.forEach((el, i) => {
        el.setAttribute("role", "button");
        el.tabIndex = 0;
        const select = () => {
          questions.forEach((q) =>
            q.setAttribute("aria-expanded", String(el === q)),
          );
          answer.textContent = answers[i];
          label.textContent = "Answer " + twoDigits(i + 1);
          if (!motion.matches)
            answer.parentElement!.animate(
              [
                { opacity: 0.1, transform: "translateY(6px)" },
                { opacity: 1, transform: "none" },
              ],
              220,
            );
        };
        el.addEventListener("click", select, { signal });
        el.addEventListener(
          "keydown",
          (ev) => {
            if (["Enter", " "].includes(ev.key)) {
              ev.preventDefault();
              select();
            }
          },
          { signal },
        );
      });
      const deck = one(".framer-ibiz4");
      const cards = Array.from(deck.children) as HTMLElement[];
      const counter = one(".framer-51q6cr span");
      const fill = one(".framer-1eegycm");
      const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
      function update() {
        const index = Math.min(
          cards.length - 1,
          Math.round(deck.scrollLeft / (step() || 1)),
        );
        counter.textContent =
          twoDigits(index + 1) + " / " + twoDigits(cards.length);
        fill.style.width = (100 * (index + 1)) / cards.length + "%";
        cards.forEach((card, i) =>
          card.classList.toggle("featured", index === i),
        );
      }
      update();
      deck.addEventListener("scroll", update, { passive: true, signal });
      all(".framer-scislv button").forEach((button, i) =>
        button.addEventListener(
          "click",
          () => {
            const limit = deck.scrollWidth - deck.clientWidth;
            let left = deck.scrollLeft + (i ? step() : -step());
            if (i && deck.scrollLeft >= limit - 2) left = 0;
            if (!i && deck.scrollLeft <= 2) left = limit;
            deck.scrollTo({
              left,
              behavior: motion.matches ? "instant" : "smooth",
            });
          },
          { signal },
        ),
      );
    }
    return () => {
      controller.abort();
      clearInterval(timer);


      document.body.style.overflow = "";
    };
  }, []);
  return null;
}
