import { useState, type FormEvent } from "react";
import { LINKEDIN_URL } from "../data";
import { ArrowUpRight, Reveal } from "./ui";

type FormStatus = "idle" | "copied" | "opened" | "error";

const statusMessages: Record<Exclude<FormStatus, "idle">, string> = {
  copied:
    "Your message is copied. Paste it into the LinkedIn message that just opened.",
  opened:
    "LinkedIn opened in a new tab. Copy your message from the form and paste it there.",
  error: "Please add your name and a short message first.",
};

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");

  function clearStatus() {
    if (status !== "idle") setStatus("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanMessage) {
      setStatus("error");
      return;
    }

    const note = [
      "Hi David,",
      "",
      cleanMessage,
      "",
      `— ${cleanName}`,
      cleanEmail ? `Email: ${cleanEmail}` : "",
    ]
      .filter((line, index, lines) => line !== "" || index !== lines.length - 1)
      .join("\n");

    window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer");

    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(note);
      setStatus("copied");
    } catch {
      setStatus("opened");
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="contact__pattern" aria-hidden="true" />
      <div className="container contact__inner">
        <div className="contact__copy">
          <Reveal className="contact__label" y={12}>
            <span>05</span>
            <span>/</span>
            <span>Contact</span>
            <span className="contact__label-rule" aria-hidden="true" />
          </Reveal>

          <Reveal>
            <h2 className="contact__title">
              Have a hard problem?
              <br />
              Let&apos;s <em>make it real.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="contact__lede">
              Want to work together? I&apos;m open to conversations about
              engineering roles, manufacturing projects, and product development.
              The fastest way to reach me is LinkedIn.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="contact__direct">
              <span className="contact__status">
                <span className="status-dot status-dot--dark" aria-hidden="true" />
                Open to conversations
              </span>
              <a
                className="btn btn--dark"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn
                <ArrowUpRight />
              </a>
            </div>
          </Reveal>

          <Reveal className="contact__meta" delay={0.22} y={14}>
            <div>
              <span>Location</span>
              <p>Fort Worth, Texas</p>
            </div>
            <div>
              <span>Current role</span>
              <p>Development Engineer · Moog Avionics</p>
            </div>
            <div>
              <span>Reply</span>
              <p>Best reached on LinkedIn</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.14}>
          <form className="contact-form" onSubmit={handleSubmit} noValidate={false}>
            <div className="contact-form__head">
              <div>
                <span className="contact-form__kicker">Start a message</span>
                <h3 className="contact-form__title">Tell me what you&apos;re building.</h3>
              </div>
              <span className="contact-form__mark" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </div>

            <div className="contact-form__row">
              <div className="field">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Jane Smith"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    clearStatus();
                  }}
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email (optional)</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="jane@company.com"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    clearStatus();
                  }}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell me about the role, project, or problem you have in mind..."
                required
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  clearStatus();
                }}
              />
            </div>

            <button className="contact-form__submit" type="submit">
              <span>Copy note &amp; open LinkedIn</span>
              <span className="contact-form__submit-icon" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </button>

            <p className="contact-form__note" id="contact-form-note">
              This form does not send email by itself. It copies your note and
              opens LinkedIn so you can paste it into a message.
            </p>

            <div className="contact-form__status" aria-live="polite">
              {status !== "idle" ? (
                <p className={`contact-form__status-text is-${status}`}>
                  {statusMessages[status]}
                </p>
              ) : null}
            </div>

            <a
              className="contact-form__alt"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
            >
              Or open LinkedIn directly <ArrowUpRight size={13} />
            </a>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
