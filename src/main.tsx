import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import "@fontsource/bebas-neue/latin-400.css";
import "@fontsource-variable/outfit";
import "@fontsource-variable/jetbrains-mono";
import "./garage.css";
import { PitNav, Ticker, Footer } from "./Chrome";
import { Hero } from "./Hero";
import { Loader } from "./Loader";
import {
  About,
  Experience,
  Setup,
  Podium,
  Projects,
  Contact,
} from "./Sections";
import { goToSection, useReveal, useActiveOnScroll } from "./hooks";
import "./style.css";

function Portfolio() {
  const reduced = useReducedMotion();
  const [started, setStarted] = useState(() =>
    Boolean(reduced || location.hash),
  );
  useReveal(started);
  useActiveOnScroll(started);

  useEffect(() => {
    // Initial fragment navigation can run before React mounts the sections.
    const id = location.hash.slice(1);
    if (id) document.fonts.ready.then(() => goToSection(id, "instant"));
  }, []);

  useEffect(() => {
    if (started) return;
    document.body.style.overflow = "hidden";
    const skipIntro = (e: KeyboardEvent) => {
      if (e.key === "Escape") setStarted(true);
    };
    window.addEventListener("keydown", skipIntro);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", skipIntro);
    };
  }, [started]);

  return (
    <div className="pit">
      {!started && <Loader onDone={() => setStarted(true)} />}
      <div inert={!started}>
        <PitNav active={started} />
        <main>
          <Hero started={started} />
          <Ticker />
          <About />
          <Experience />
          <Setup />
          <Podium />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<Portfolio />);
