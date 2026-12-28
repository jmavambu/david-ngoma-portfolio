import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { Boxes, Crosshair, Factory, FileCheck2 } from "lucide-react";
import { capabilities, toolkit } from "../data";
import { Reveal, SectionHead } from "./ui";

const stageIcons = [Boxes, Crosshair, Factory, FileCheck2];
const angleSteps = [-90, 0, 90, 180];
const wheelRadius = 42.5;

const panelVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
      staggerChildren: 0.055,
      delayChildren: 0.04,
    },
  },
  exit: { opacity: 0, y: -12, transition: { duration: 0.18, ease: "easeIn" } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function Expertise() {
  const [active, setActive] = useState(0);
  const [tick, setTick] = useState(0);
  const reduced = useReducedMotion();
  const wheelAreaRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wheelAreaRef, { amount: 0.25 });

  useEffect(() => {
    if (!inView || reduced) return;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % capabilities.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [inView, reduced, tick]);

  function selectStage(index: number) {
    setActive(index);
    setTick((value) => value + 1);
  }

  const stage = capabilities[active];
  const StageIcon = stageIcons[active];

  return (
    <section className="section section--dark expertise" id="expertise">
      <div className="expertise__glow" aria-hidden="true" />
      <div className="container">
        <SectionHead
          index="02"
          label="Capabilities"
          title={
            <>
              From first model to{" "}
              <em className="serif-accent">production.</em>
            </>
          }
          intro="My experience covers the steps between a concept and a part that ships: design, documentation, manufacturing support, quality, and change control."
        />

        <div className="expertise__grid" ref={wheelAreaRef}>
          <Reveal className="cap-wheel-wrap">
            <div className="cap-wheel">
              <div className="cap-wheel__ring cap-wheel__ring--outer" aria-hidden="true" />
              <div className="cap-wheel__ring cap-wheel__ring--dashed" aria-hidden="true" />
              <div className="cap-wheel__sweep" aria-hidden="true" />
              <span className="cap-wheel__tick cap-wheel__tick--top" aria-hidden="true" />
              <span className="cap-wheel__tick cap-wheel__tick--right" aria-hidden="true" />
              <span className="cap-wheel__tick cap-wheel__tick--bottom" aria-hidden="true" />
              <span className="cap-wheel__tick cap-wheel__tick--left" aria-hidden="true" />

              <div className="cap-wheel__core">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={stage.index}
                    className="cap-wheel__number"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    {stage.index}
                  </motion.span>
                </AnimatePresence>
                <span className="cap-wheel__core-label">Engineering loop</span>
                <span className="cap-wheel__core-sub">Select a stage</span>
              </div>

              {capabilities.map((item, i) => {
                const angle = (angleSteps[i] * Math.PI) / 180;
                const left = 50 + Math.cos(angle) * wheelRadius;
                const top = 50 + Math.sin(angle) * wheelRadius;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`cap-wheel__stage${
                      i === active ? " is-active" : ""
                    }`}
                    style={{ left: `${left}%`, top: `${top}%` }}
                    onClick={() => selectStage(i)}
                    aria-pressed={i === active}
                    aria-label={`Stage ${item.index}: ${item.title}`}
                  >
                    <span className="cap-wheel__stage-num">{item.index}</span>
                    <span className="cap-wheel__stage-name">{item.nav}</span>
                  </button>
                );
              })}
            </div>

            <div className="cap-wheel__caption">
              <span className="cap-wheel__caption-line" aria-hidden="true" />
              <p>
                One continuous loop.
                <br />
                Each stage makes the next one stronger.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="cap-panel">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={stage.id}
                  className="cap-panel__content"
                  variants={panelVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                >
                  <span className="cap-panel__ghost" aria-hidden="true">
                    {stage.index}
                  </span>

                  <motion.div className="cap-panel__top" variants={itemVariants}>
                    <span className="cap-panel__stage">
                      Stage {stage.index} <span>/ 04</span>
                    </span>
                    <span className="cap-panel__icon">
                      <StageIcon size={26} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </motion.div>

                  <motion.h3 className="cap-panel__title" variants={itemVariants}>
                    {stage.title}
                  </motion.h3>
                  <motion.p className="cap-panel__desc" variants={itemVariants}>
                    {stage.description}
                  </motion.p>

                  <motion.ul className="cap-panel__list" variants={itemVariants}>
                    {stage.items.map((item) => (
                      <li key={item}>
                        <span className="cap-panel__plus" aria-hidden="true">
                          +
                        </span>
                        {item}
                      </li>
                    ))}
                  </motion.ul>
                </motion.div>
              </AnimatePresence>

              <div className="cap-panel__footer">
                <div className="cap-panel__pips" aria-hidden="true">
                  {capabilities.map((item, i) => (
                    <span
                      key={item.id}
                      className={`cap-panel__pip${
                        i === active ? " is-active" : ""
                      }`}
                    />
                  ))}
                </div>
                <span className="cap-panel__count">
                  {active + 1} / {capabilities.length}
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="toolkit">
          <Reveal className="toolkit__label" y={14}>
            <span>Working toolkit</span>
            <span className="toolkit__count">12 /</span>
          </Reveal>
          <div className="toolkit__tags">
            {toolkit.map((tool, i) => (
              <Reveal key={tool} delay={i * 0.035} y={14}>
                <span className="toolkit__tag">{tool}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
