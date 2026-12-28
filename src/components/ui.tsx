import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.18 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

type SectionHeadProps = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: string;
};

export function SectionHead({ index, label, title, intro }: SectionHeadProps) {
  return (
    <div className="section-head">
      <Reveal className="section-head__label" y={12}>
        <span className="section-head__index">{index}</span>
        <span className="section-head__slash">/</span>
        <span>{label}</span>
        <span className="section-head__rule" aria-hidden="true" />
      </Reveal>
      <div className="section-head__row">
        <Reveal>
          <h2 className="section-head__title">{title}</h2>
        </Reveal>
        {intro ? (
          <Reveal className="section-head__intro-wrap" delay={0.12}>
            <span className="section-head__intro-mark" aria-hidden="true" />
            <p className="section-head__intro">{intro}</p>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

export function Magnetic({ children, className, strength = 0.22 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 240, damping: 18, mass: 0.35 });
  const y = useSpring(0, { stiffness: 240, damping: 18, mass: 0.35 });

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    if (reduced || !ref.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </motion.div>
  );
}

export function ArrowUpRight({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 12L12 4M12 4H5.2M12 4V10.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
