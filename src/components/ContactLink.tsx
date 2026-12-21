import { ArrowUpRight, Instagram } from "lucide-react";
import { INSTAGRAM_DM } from "../data";

type Props = { placement: "nav" | "hero" | "final" };

export default function ContactLink({ placement }: Props) {
  const inNav = placement === "nav";
  return (
    <a
      className={`contact-link contact-${placement}`}
      href={INSTAGRAM_DM}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={placement === "final" ? undefined : "Let's Talk on Instagram"}
    >
      {!inNav && <Instagram aria-hidden="true" strokeWidth={2.15} />}
      {placement === "final" ? "Message XXBOT on Instagram" : "Let's Talk"}
      {inNav && <ArrowUpRight aria-hidden="true" />}
    </a>
  );
}