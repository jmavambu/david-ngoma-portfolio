import { useRef, type MouseEvent } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown } from "lucide-react";
import { LINKEDIN_URL } from "../data";
import { ArrowUpRight, Magnetic } from "./ui";

type HeroProps = {
  ready: boolean;
};

const titleLines = [
  { text: "Complex ideas.", accent: false },
  { text: "Hardware that", accent: false },
  { text: "holds up.", accent: true },
];

export default function Hero({ ready }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const rotateX = useSpring(0, { stiffness: 140, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 140, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 74]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  function handleTiltMove(event: MouseEvent<HTMLDivElement>) {
    if (reduced || !visualRef.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = visualRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 10);
    rotateX.set(-py * 8);
  }

  function handleTiltLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__glow hero__glow--orange" aria-hidden="true" />
      <div className="hero__glow hero__glow--blue" aria-hidden="true" />

      <div className="container hero__inner">
        <motion.div
          className="hero__content"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          <motion.div
            className="hero__eyebrow"
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          >
            <span className="status-dot" aria-hidden="true" />
            <span>Development Engineer · Moog Avionics</span>
            <span className="hero__eyebrow-sep" aria-hidden="true" />
            <span className="hero__eyebrow-muted">2026</span>
          </motion.div>

          <h1 className="hero__title" aria-label="Complex ideas. Hardware that holds up.">
            {titleLines.map((line, i) => (
              <span
                className={`hero__line${line.accent ? " hero__line--accent" : ""}`}
                key={line.text}
                aria-hidden="true"
              >
                <motion.span
                  className="hero__line-inner"
                  initial={{ y: "112%", rotate: 2.5 }}
                  animate={ready ? { y: "0%", rotate: 0 } : { y: "112%", rotate: 2.5 }}
                  transition={{
                    duration: 0.95,
                    delay: 0.22 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero__lede"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, delay: 0.56, ease: "easeOut" }}
          >
            I&apos;m <strong>David Ngoma</strong>. I turn complex engineering ideas into
            precise, buildable hardware — from CAD models and drawings to
            production-ready processes.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.7, delay: 0.68, ease: "easeOut" }}
          >
            <Magnetic>
              <a className="btn btn--primary" href="#work">
                Explore selected work
                <span className="btn__icon" aria-hidden="true">
                  <ArrowDown size={16} />
                </span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                className="btn btn--ghost"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn
                <ArrowUpRight />
              </a>
            </Magnetic>
          </motion.div>

          <motion.dl
            className="hero__facts"
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.7, delay: 0.8, ease: "easeOut" }}
          >
            <div className="hero__fact">
              <dt>Currently</dt>
              <dd>
                Moog Avionics
                <span>Military Aircraft Group</span>
              </dd>
            </div>
            <div className="hero__fact">
              <dt>Based in</dt>
              <dd>
                Fort Worth, Texas
                <span>32.7555° N · 97.3308° W</span>
              </dd>
            </div>
            <div className="hero__fact">
              <dt>Education</dt>
              <dd>
                B.S. Manufacturing Engineering Technology
                <span>Tarleton State University</span>
              </dd>
            </div>
          </motion.dl>
        </motion.div>

        <motion.div
          className="hero__visual-col"
          style={{ y: visualY }}
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <div className="hero__orbit hero__orbit--one" aria-hidden="true" />
          <div className="hero__orbit hero__orbit--two" aria-hidden="true" />
          <div className="hero__cross hero__cross--tl" aria-hidden="true">
            +
          </div>
          <div className="hero__cross hero__cross--br" aria-hidden="true">
            +
          </div>

          <motion.div
            ref={visualRef}
            className="hero__visual"
            onMouseMove={handleTiltMove}
            onMouseLeave={handleTiltLeave}
            style={{ rotateX, rotateY, transformPerspective: 1200 }}
          >
            <motion.div
              className="hero__image-wrap"
              initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
              animate={
                ready
                  ? { clipPath: "inset(0% 0% 0% 0%)" }
                  : { clipPath: "inset(100% 0% 0% 0%)" }
              }
              transition={{ duration: 1, delay: 0.42, ease: [0.76, 0, 0.24, 1] }}
            >
              <motion.img
                className="hero__image"
                src="/images/hero-hardware.webp"
                alt="Concept rendering of a rugged avionics integrated display unit with side keys, rotary knobs, and a glass-cockpit flight and navigation display"
                initial={{ scale: 1.16 }}
                animate={ready ? { scale: 1.03 } : { scale: 1.16 }}
                transition={{ duration: 1.6, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="hero__image-shade" aria-hidden="true" />
              <div className="hero__scan" aria-hidden="true" />
              <div className="hero__visual-chip">
                <span className="hero__visual-chip-dot" aria-hidden="true" />
                <span>
                  Moog Avionics
                  <small>Military Aircraft Group</small>
                </span>
              </div>
              <span className="hero__visual-label">Concept visual</span>
            </motion.div>

            <motion.div
              className="hero__badge"
              initial={{ opacity: 0, scale: 0.7, rotate: -30 }}
              animate={
                ready
                  ? { opacity: 1, scale: 1, rotate: 0 }
                  : { opacity: 0, scale: 0.7, rotate: -30 }
              }
              transition={{ duration: 0.8, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 140 140" className="hero__badge-ring">
                <defs>
                  <path
                    id="hero-badge-circle"
                    d="M 70,70 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
                  />
                </defs>
                <text>
                  <textPath href="#hero-badge-circle" startOffset="0%">
                    DESIGN · VALIDATE · MANUFACTURE · IMPROVE ·
                  </textPath>
                </text>
              </svg>
              <span className="hero__badge-arrow">
                <ArrowDown size={20} />
              </span>
            </motion.div>

            <motion.div
              className="hero__role-card"
              initial={{ opacity: 0, y: 24 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.7, delay: 0.95, ease: "easeOut" }}
            >
              <div>
                <span className="hero__role-label">Current role</span>
                <p className="hero__role-title">Development Engineer</p>
              </div>
              <div className="hero__role-meta">
                <span className="hero__role-company">Moog Avionics</span>
                <span>Mineral Wells, TX</span>
              </div>
              <span className="hero__role-live" aria-hidden="true">
                <span />
              </span>
            </motion.div>
          </motion.div>

          <motion.p
            className="hero__visual-caption"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <span>Fig. 01</span> Integrated display unit · illustrative render
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
