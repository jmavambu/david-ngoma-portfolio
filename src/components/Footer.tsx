import { ArrowUp } from "lucide-react";
import { LINKEDIN_URL, navItems } from "../data";
import { ArrowUpRight } from "./ui";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__identity">
            <a className="brand" href="#home" aria-label="David Ngoma — back to top">
              <span className="brand__mark" aria-hidden="true">
                DN
              </span>
              <span className="brand__text">
                <span className="brand__name">David Ngoma</span>
                <span className="brand__sub">Engineering Portfolio</span>
              </span>
            </a>
            <p className="footer__tagline">
              Development Engineer based in Fort Worth, Texas. Building
              practical hardware and clearer processes.
            </p>
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <span className="footer__col-label">Explore</span>
              {navItems.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </div>
            <div className="footer__col">
              <span className="footer__col-label">Connect</span>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <a href="#contact">Start a conversation</a>
              <span className="footer__col-muted">Fort Worth, Texas</span>
            </div>
          </div>
        </div>

        <div className="footer__wordmark-row">
          <p className="footer__wordmark" aria-hidden="true">
            DAVID NGOMA
          </p>
          <a className="footer__top-link" href="#home" aria-label="Back to top">
            <ArrowUp size={20} />
          </a>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} David Ngoma. All rights reserved.</span>
          <span className="footer__bottom-mid">
            Development Engineer · Manufacturing Engineer
          </span>
          <span>Built with React &amp; Motion</span>
        </div>
      </div>
    </footer>
  );
}
