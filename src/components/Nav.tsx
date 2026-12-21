import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "../data";
import Logo from "./Logo";
import ContactLink from "./ContactLink";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const [isOpen, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main > section"));
    const update = () => {
      const guide = window.scrollY + window.innerHeight * 0.34;
      const current = sections.reduce((id, section) =>
        section instanceof HTMLElement && section.offsetTop <= guide ? section.id : id, "top");
      setActive(current);
      setScrolled(window.scrollY > 24);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia("(min-width: 761px)");
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [isOpen]);

  return (
    <header className="site-header" data-scrolled={scrolled} data-open={isOpen}>
      {isOpen && <div className="menu-backdrop" aria-hidden="true" onClick={() => setOpen(false)} />}
      <nav
        className="page-width main-nav"
        aria-label="Main"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Logo />
        <button
          type="button"
          ref={toggle}
          className="menu-toggle"
          aria-controls="nav-links"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!isOpen)}
        >
          <span /><span />
        </button>
        <ul id="nav-links" className="nav-links">
          {NAV_LINKS.map(({ id, label, href }) => (
            <li key={id}>
              <a aria-current={active === id ? "location" : undefined} href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <ContactLink placement="nav" />
      </nav>
    </header>
  );
}