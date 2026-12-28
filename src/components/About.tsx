import { Reveal, SectionHead } from "./ui";

const principles = [
  {
    index: "01",
    title: "Design for the shop",
    text: "Keep geometry, tolerances, and material choices grounded in how a part will actually be made.",
  },
  {
    index: "02",
    title: "Document for the team",
    text: "Clear drawings, process notes, and change records leave less room for guesswork.",
  },
  {
    index: "03",
    title: "Validate with evidence",
    text: "Prototype tests, metrology, and root-cause work guide the next iteration.",
  },
];

export default function About() {
  return (
    <section className="section section--light about" id="about">
      <div className="container">
        <SectionHead
          index="01"
          label="Profile"
          title={
            <>
              An engineer who likes to see{" "}
              <em className="serif-accent">how things are made.</em>
            </>
          }
        />

        <div className="about__grid">
          <div className="about__copy">
            <Reveal>
              <p className="about__lead">
                I&apos;m David — a Development Engineer at Moog Avionics, working
                with aerospace and defense products in the Military Aircraft
                Group.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p>
                My path runs from the manufacturing floor to the design desk. I
                earned a B.S. in Manufacturing Engineering Technology from
                Tarleton State University, worked as a Manufacturing Engineer at
                Fresnel Technologies, and joined Moog in 2026.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p>
                That mix shapes how I work: keep the design buildable, document
                it clearly, and validate it with evidence. I like problems that
                leave the screen and have to survive the shop.
              </p>
            </Reveal>

            <div className="about__principles">
              {principles.map((item, i) => (
                <Reveal key={item.index} delay={0.08 + i * 0.07}>
                  <div className="principle">
                    <span className="principle__index">{item.index}</span>
                    <div>
                      <h3 className="principle__title">{item.title}</h3>
                      <p className="principle__text">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="about__signature-wrap" delay={0.1}>
              <p className="about__signature">David Ngoma</p>
              <p className="about__signature-role">
                Development Engineer · Manufacturing Engineer
              </p>
            </Reveal>
          </div>

          <div className="about__side">
            <Reveal delay={0.1}>
              <aside className="role-card" aria-label="Current role">
                <div className="role-card__grid" aria-hidden="true" />
                <div className="role-card__glow" aria-hidden="true" />
                <div className="role-card__top">
                  <span className="role-card__kicker">
                    <span className="role-card__pulse" aria-hidden="true" />
                    Currently · 2026 — Present
                  </span>
                  <span className="role-card__mark" aria-hidden="true">
                    DN
                  </span>
                </div>
                <p className="role-card__label">Development Engineer</p>
                <h3 className="role-card__company">Moog Avionics</h3>
                <p className="role-card__location">
                  Mineral Wells, Texas · Military Aircraft Group
                </p>
                <ul className="role-card__list">
                  <li>3D models, engineering drawings, and technical documentation</li>
                  <li>DFM, GD&T, and engineering best practices</li>
                  <li>Prototype support, validation, root-cause work, and ECR / ECO / DCO</li>
                </ul>
                <div className="role-card__foot">
                  <span>Aerospace &amp; Defense</span>
                  <span className="role-card__foot-line" aria-hidden="true" />
                  <span className="role-card__foot-code">ROLE / 01</span>
                </div>
              </aside>
            </Reveal>

            <div className="about__quick">
              <Reveal delay={0.16} className="about__quick-item">
                <span className="about__quick-label">Based in</span>
                <p className="about__quick-value">Fort Worth, Texas</p>
                <span className="about__quick-sub">United States</span>
              </Reveal>
              <Reveal delay={0.22} className="about__quick-item">
                <span className="about__quick-label">Languages</span>
                <p className="about__quick-value">English · French</p>
                <span className="about__quick-sub">French — native or bilingual</span>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
