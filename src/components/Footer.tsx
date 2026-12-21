import { Instagram } from "lucide-react";
import Logo from "./Logo";
import { INSTAGRAM_PROFILE, INSTAGRAM_HANDLE } from "../data";

export default function Footer() {
  return (
    <footer className="site-footer page-width">
      <Logo />
      <p>&copy; {new Date().getFullYear()} XXBOT. Independent AI automation service. Not affiliated with ChatbotX.</p>
      <a
        className="profile-link inline-flex items-center gap-2 transition-colors hover:text-turq"
        href={INSTAGRAM_PROFILE}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View @xxbot_official on Instagram"
      >
        <Instagram size={17} aria-hidden="true" />
        {INSTAGRAM_HANDLE}
      </a>
    </footer>
  );
}