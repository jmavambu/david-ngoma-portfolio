import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import {
  Award,
  GraduationCap,
  Languages,
  type LucideIcon,
} from "lucide-react";
import { education, experience } from "../data";
import { ArrowUpRight, Reveal, SectionHead } from "./ui";

const eduIcons: Record<string, LucideIcon> = {
  Degree: GraduationCap,
  Certification: Award,
  Languages: Languages,
};

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 72%", "end 72%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section className="section section--dark experience" id="experience">
      <div className="container">
        <SectionHead
          index="04"
          label="Experience"
          title={
            <>
              Built from the{" "}
              <em className="serif-accent">shop floor up.</em>
            </>
          }
          intro="Five roles across aerospace, optical manufacturing, production, and logistics. Each one added a more practical view of how things get made."
        />

        <div className="timeline" ref={timelineRef}>
          <div className="timeline__rail" aria-hidden="true">
            <motion.span
              className="timeline__rail-fill"
              style={{ scaleY }}
            />
          </div>

          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${job.start}`} delay={i * 0.03}>
              <article
                className={`job${job.current ? " job--current" : ""}`}
              >
                <div className="job__aside">
                  <span>{job.start}</span>
                  <span className="job__aside-end">— {job.end}</span>
                </div>

                <div className="job__marker" aria-hidden="true">
                  <span />
                </div>

                <div className="job__card">
                  <div className="job__head">
                    <span className="job__company">{job.company}</span>
                    <span className="job__location">{job.location}</span>
                  </div>

                  <div className="job__title-row">
                    <h3 className="job__title">{job.role}</h3>
                    {job.current ? (
                      <span className="job__current">
                        <span aria-hidden="true" /> Current role
                      </span>
                    ) : null}
                  </div>

                  <p className="job__dates-mobile">
                    {job.start} — {job.end}
                  </p>

                  <p className="job__summary">{job.summary}</p>

                  <ul className="job__bullets">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>
                        <span aria-hidden="true">+</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="job__tags">
                    {job.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="edu">
          <Reveal className="edu__head" y={14}>
            <span className="edu__label">Education &amp; credentials</span>
            <span className="edu__rule" aria-hidden="true" />
            <span className="edu__count">04 /</span>
          </Reveal>

          <div className="edu__grid">
            {education.map((item, i) => {
              const Icon = eduIcons[item.kind] ?? GraduationCap;
              return (
                <Reveal key={item.title} delay={i * 0.07} className="edu__item">
                  <article className="edu-card">
                    <div className="edu-card__top">
                      <span className="edu-card__kind">{item.kind}</span>
                      <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <h3 className="edu-card__title">{item.title}</h3>
                    <p className="edu-card__school">{item.school}</p>
                    <div className="edu-card__bottom">
                      <span className="edu-card__period">{item.period}</span>
                      {item.link ? (
                        <a
                          className="edu-card__link"
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Verify
                          <ArrowUpRight size={13} />
                        </a>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
