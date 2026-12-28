import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { LINKEDIN_URL, projects, type Project } from "../data";
import { ArrowUpRight, Reveal, SectionHead } from "./ui";

function ProjectCard({
  project,
  reverse,
}: {
  project: Project;
  reverse: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-26, 26]);

  return (
    <Reveal>
      <article
        ref={ref}
        className={`project${reverse ? " project--reverse" : ""}`}
      >
        <div className="project__visual">
          <div className="project__frame">
            <motion.div
              className="project__img-parallax"
              style={{ y: imageY }}
            >
              <img src={project.image} alt={project.alt} loading="lazy" />
            </motion.div>
            <div className="project__frame-shade" aria-hidden="true" />
            <span className="project__visual-chip">
              <span aria-hidden="true">◆</span> Concept visual
            </span>
            <span className="project__visual-index" aria-hidden="true">
              / {project.index}
            </span>
            <span className="project__visual-corner" aria-hidden="true">
              <ArrowUpRight size={20} />
            </span>
          </div>
          <div className="project__dimension" aria-hidden="true">
            <span className="project__dimension-line" />
            <span>FIG. {project.index}</span>
          </div>
        </div>

        <div className="project__content">
          <div className="project__meta">
            <span className="project__meta-index">{project.index}</span>
            <span className="project__meta-line" aria-hidden="true" />
            <span>{project.type}</span>
          </div>

          <h3 className="project__title">{project.title}</h3>
          <p className="project__desc">{project.description}</p>

          <dl className="project__specs">
            {project.specs.map((spec) => (
              <div className="project__spec" key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>

          <div className="project__tags">
            {project.tags.map((tag) => (
              <span className="project__tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          <a className="text-link text-link--dark" href="#contact">
            Ask me about this project
            <ArrowUpRight size={15} />
          </a>
        </div>
      </article>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section className="section section--light work" id="work">
      <div className="container">
        <SectionHead
          index="03"
          label="Selected work"
          title={
            <>
              Work that has to{" "}
              <em className="serif-accent">perform.</em>
            </>
          }
          intro="Two hands-on projects from my engineering training: one in the air, one on the shop floor. Both built around precision and practical constraints."
        />

        <div className="work__list">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              reverse={i % 2 === 1}
            />
          ))}
        </div>

        <Reveal className="work__foot" y={16}>
          <p>
            Visuals are illustrative concept renders. Want the full story behind
            either project?
          </p>
          <a
            className="text-link text-link--dark"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
          >
            Ask me on LinkedIn
            <ArrowUpRight size={15} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
