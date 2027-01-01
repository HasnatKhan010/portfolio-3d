import { useEffect, useRef, useState } from "react";
import { FiArrowUp, FiArrowUpRight, FiCheck, FiCopy, FiDownload, FiMail } from "react-icons/fi";
import { Link } from "react-router-dom";
import { config } from "../config";
import SocialIcons from "./SocialIcons";
import "./styles/Contact.css";

export default function Contact() {
  const [notice, setNotice] = useState("");
  const email = useRef<HTMLAnchorElement>(null);
  const footer = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 2600);
    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    const element = footer.current!;
    if (!window.IntersectionObserver) {
      element.classList.add("arrived");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add("arrived");
        observer.disconnect();
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(config.contact.email);
      setNotice("Email copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email.current!);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setNotice("Email selected. Copy with your device’s copy command.");
    }
  };

  return (
    <footer id="contact" ref={footer} className="contact-section">
      <div className="contact-wrap">
        <div className="contact-intro">
          <div className="contact-copy">
            <p className="contact-status">Open to remote roles worldwide</p>
            <h2>Let’s work<br /><span>together.</span></h2>
            <div className="email-line">
              <FiMail aria-hidden />
              <a ref={email} href={`mailto:${config.contact.email}`}>{config.contact.email}</a>
              <button className="action round" data-copied={notice === "Email copied"} type="button" onClick={copy} aria-label="Copy email address" title="Copy email address">
                {notice === "Email copied" ? <FiCheck /> : <FiCopy />}
              </button>
              <span role="status">{notice}</span>
            </div>
            <div className="contact-links">
              <SocialIcons labels />
              <a className="action" href={config.developer.resumeUrl} download><FiDownload /> CV</a>
            </div>
          </div>
          <figure className="contact-portrait">
            <img src={config.developer.photo} alt={config.developer.photoAlt}
              width="353" height="367" loading="lazy" decoding="async" />
          </figure>
        </div>
        <div className="contact-base">
          <span>© {new Date().getFullYear()} {config.developer.fullName}</span>
          <Link to="/play">Chess & AI assistant <FiArrowUpRight /></Link>
          <a href="#landingDiv">Back to top <FiArrowUp /></a>
        </div>
      </div>
    </footer>
  );
}
