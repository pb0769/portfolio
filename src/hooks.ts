import { useEffect, useState } from "react";

// Move the keyboard's next Tab stop along with the visible page.
export function goToSection(id: string, behavior: ScrollBehavior = "auto") {
  const section = document.getElementById(id);
  if (section?.tagName !== "SECTION") return;
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
  section.scrollIntoView({ behavior });
}

/** track the section currently in view (scroll-position based, robust at top) */
export function useScrollSpy(ids: string[], active: boolean) {
  const [current, setCurrent] = useState(ids[0]);
  useEffect(() => {
    if (!active) return;
    const onScroll = () => {
      const y = window.scrollY + 150; // offset for the fixed nav
      let cur = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) cur = id;
      }
      // near the bottom, force the last section active
      if (
        window.innerHeight + window.scrollY >=
        document.body.scrollHeight - 4
      ) {
        cur = ids[ids.length - 1];
      }
      setCurrent(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids, active]);
  return current;
}

/** On touch/small screens, mark the card crossing the ~0.38 viewport line as
   `.pit-hl` (simulated hover), handing off to the next card as it crosses. */
export function useActiveOnScroll(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const mobile = window.matchMedia("(max-width: 980px)");
    const els = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".pit-exp, .pit-proj, .pit-stack, .pit-ach, .pit-ccard",
      ),
    );
    if (!els.length) return;
    let raf = 0;
    let cur: HTMLElement | null = null;
    const update = () => {
      raf = 0;
      if (!mobile.matches) {
        cur?.classList.remove("pit-hl");
        cur = null;
        return;
      }
      const vh = window.innerHeight;
      const lo = vh * 0.22; // de-highlight once the card's centre rises above this
      const hi = vh * 0.78; // start highlighting once the centre drops below this
      const target = vh * 0.46; // sweet spot a card gravitates to
      let best: HTMLElement | null = null;
      let bestDist = Infinity;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        const center = r.top + r.height / 2;
        if (center >= lo && center <= hi) {
          const d = Math.abs(center - target);
          if (d < bestDist) {
            bestDist = d;
            best = el;
          }
        }
      }
      if (best !== cur) {
        cur?.classList.remove("pit-hl");
        best?.classList.add("pit-hl");
        cur = best;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      cur?.classList.remove("pit-hl");
    };
  }, [active]);
}

/** add `.in` to `.pit-reveal` elements as they scroll into view */
export function useReveal(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    document.querySelectorAll(".pit-reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [active]);
}
