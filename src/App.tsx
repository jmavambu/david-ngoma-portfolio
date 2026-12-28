import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import Lenis from "lenis";
import Loader from "./components/Loader";
import Cursor from "./components/Cursor";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import About from "./components/About";
import Expertise from "./components/Expertise";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { registerLenis } from "./lib/scroll";

export default function App() {
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);

  useEffect(() => {
    if (!loading) return;
    document.documentElement.classList.add("is-loading");
    return () => document.documentElement.classList.remove("is-loading");
  }, [loading]);

  useEffect(() => {
    if (loading) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.05,
      anchors: true,
      smoothWheel: true,
    });
    registerLenis(lenis);

    return () => {
      registerLenis(null);
      lenis.destroy();
    };
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <AnimatePresence>
        {loading ? <Loader onDone={finishLoading} /> : null}
      </AnimatePresence>

      <Cursor />
      <div className="noise" aria-hidden="true" />
      <Navigation />

      <main id="main">
        <Hero ready={!loading} />
        <Ticker />
        <About />
        <Expertise />
        <Work />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  );
}
