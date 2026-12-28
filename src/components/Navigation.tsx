import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { Menu, X } from "lucide-react";
import { LINKEDIN_URL, navItems } from "../data";
import { ArrowUpRight } from "./ui";
import { scrollToSection } from "../lib/scroll";

const sectionIds = ["home", ...navItems.map((item) => item.id)];

function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 28);
  });

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("menu-open");

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 920) setOpen(false);
    };

    window.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleResize);
    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  function handleMobileNavigate(id: string) {
    setOpen(false);
    document.documentElement.classList.remove("menu-open");
    window.setTimeout(() => scrollToSection(id), 90);
  }

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container site-header__inner">
          <a className="brand" href="#home" aria-label="David Ngoma — back to top">
            <span className="brand__mark" aria-hidden="true">
              DN
            </span>
            <span className="brand__text">
              <span className="brand__name">David Ngoma</span>
              <span className="brand__sub">Engineering Portfolio</span>
            </span>
          </a>

          <nav className="nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                className={`nav__link${active === item.id ? " is-active" : ""}`}
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <a className="header-cta" href="#contact">
              <span className="header-cta__dot" aria-hidden="true" />
              Let&apos;s talk
              <ArrowUpRight size={14} />
            </a>
            <button
              className="menu-toggle"
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <motion.span
          className="scroll-progress"
          style={{ scaleX: progress }}
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="container mobile-menu__inner">
              <p className="mobile-menu__label">Navigate</p>
              <nav className="mobile-menu__nav" aria-label="Mobile navigation">
                {navItems.map((item, i) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    className="mobile-menu__link"
                    onClick={(event) => {
                      event.preventDefault();
                      handleMobileNavigate(item.id);
                    }}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.18 + i * 0.06,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span className="mobile-menu__index">{item.index}</span>
                    <span>{item.label}</span>
                    <ArrowUpRight size={26} />
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className="mobile-menu__footer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <span>Fort Worth, Texas</span>
                <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                  Connect on LinkedIn <ArrowUpRight size={15} />
                </a>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
