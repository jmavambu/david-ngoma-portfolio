import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type LoaderProps = {
  onDone: () => void;
};

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

export default function Loader({ onDone }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      onDone();
      return;
    }

    let frame = 0;
    let finishTimer = 0;
    const start = performance.now();
    const duration = 1250;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      setProgress(Math.round(easeOutQuart(elapsed) * 100));
      if (elapsed < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        finishTimer = window.setTimeout(onDone, 160);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(finishTimer);
    };
  }, [onDone, reduced]);

  return (
    <motion.div
      className="loader"
      role="status"
      aria-label="Loading portfolio"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="loader__top">
        <span className="loader__brand">DN</span>
        <span className="loader__tag">Engineering Portfolio · 2026</span>
      </div>

      <div className="loader__center">
        <motion.div
          className="loader__orbit"
          animate={{ rotate: 360 }}
          transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
          aria-hidden="true"
        >
          <span />
        </motion.div>
        <p className="loader__kicker">David Ngoma</p>
        <p className="loader__title">
          Complex ideas. <em>Built to last.</em>
        </p>
      </div>

      <div className="loader__bottom">
        <div className="loader__bar" aria-hidden="true">
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress / 100 }}
            transition={{ duration: 0.1, ease: "linear" }}
          />
        </div>
        <span className="loader__count">{String(progress).padStart(3, "0")}%</span>
      </div>
    </motion.div>
  );
}
