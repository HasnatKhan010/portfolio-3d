import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { config } from "../config";
import "./styles/SocialIcons.css";

export default function SocialIcons({ labels = false }: { labels?: boolean }) {
  return (
    <div className="social-icons">
      {config.contact.socials.map(({ label, url, icon }) => (
        <a className={labels ? "action" : "action round"} key={icon} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
          {icon === "github" ? <FaGithub /> : <FaLinkedinIn />}
          {labels && label}
        </a>
      ))}
    </div>
  );
}
