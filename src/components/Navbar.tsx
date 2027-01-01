import ActionLabel from "./ActionLabel";
import { useEffect, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import { config } from "../config";
import "./styles/Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const header = document.querySelector(".header")!;
    const update = () => header.classList.toggle("scrolled", window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className="header" data-open={open} onKeyDown={(e) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    }} onBlur={(e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }}>
      <div className="header-inner">
        <a className="navbar-title" href="#landingDiv" aria-label="Hasnat Khan, home" onClick={() => setOpen(false)}>{config.developer.initials}<span>.</span></a>
        <button id="menu-toggle" className="action round" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav id="main-nav" aria-label="Main" onClick={() => setOpen(false)}>
          <a href="#about">About</a>
          <a href="#work">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#certifications">Credentials</a>
          <Link to="/play">Play</Link>
        </nav>
        <a href="#contact" className="navbar-connect action" onClick={() => setOpen(false)}><ActionLabel icon={FiArrowUpRight}>Let’s talk</ActionLabel></a>
      </div>
    </header>
  );
};
export default Navbar;
