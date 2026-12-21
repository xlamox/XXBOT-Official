import { useRef, useState, type PointerEvent } from "react";
import { ArrowDown, CheckCheck, Instagram, RotateCcw } from "lucide-react";
import assistant from "../assets/xxbot.webp";
import customer from "../assets/customer.webp";
import { BotMark } from "./Logo";
import ContactLink from "./ContactLink";
import "./hero.css";

function Conversation() {
  const [play, setPlay] = useState(0);

  return (
    <figure className="conversation" aria-label="Example of an automated Instagram conversation">
      <figcaption className="conversation-bar flex items-center">
        <BotMark className="text-turq" />
        <strong>XXBOT Assistant</strong>
        <span className="auto-status">Auto-reply</span>
        <button
          type="button"
          className="replay"
          onClick={() => setPlay((value) => value + 1)}
          aria-label="Replay conversation"
          title="Replay conversation"
        >
          <RotateCcw aria-hidden="true" />
        </button>
      </figcaption>
      <div key={play} className={`messages ${play ? "is-replaying" : ""}`}>
        <div className="incoming flex items-center">
          <div className="customer-photo">
            <img src={customer} width="112" height="112" alt="" />
            <span className="instagram-badge"><Instagram aria-hidden="true" /></span>
          </div>
          <p><span className="sr-only">Customer: </span>Hi! Do you deliver to Berlin?</p>
        </div>
        <div className="response-wrap">
          <span className="typing" aria-hidden="true"><i /><i /><i /></span>
          <p className="response">
            <span className="sr-only">XXBOT: </span>
            Yes! Standard delivery takes 2&ndash;3 business days.
            <CheckCheck aria-hidden="true" />
          </p>
        </div>
      </div>
    </figure>
  );
}

export default function Hero() {
  const robot = useRef<HTMLDivElement>(null);

  const followPointer = (event: PointerEvent<HTMLElement>) => {
    if (!robot.current || event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const x = event.clientX / window.innerWidth - .5;
    const y = event.clientY / window.innerHeight - .5;
    robot.current.style.transform = `translate3d(${x * 17}px, ${y * 13}px, 0) rotateY(${x * 8}deg) rotateX(${y * -7}deg)`;
  };

  return (
    <section
      id="top"
      aria-labelledby="headline"
      className="hero"
      onPointerMove={followPointer}
      onPointerLeave={() => robot.current?.style.removeProperty("transform")}
    >
      <div className="hero-layout page-width">
        <div className="hero-copy">
          <p className="studio-label">
            <svg viewBox="0 0 32 24" fill="none" aria-hidden="true">
              <path d="M16 0c1.3 9.5 2.5 10.7 12 12-9.5 1.3-10.7 2.5-12 12-1.3-9.5-2.5-10.7-12-12 9.5-1.3 10.7-2.5 12-12Z" fill="currentColor" />
              <ellipse cx="16" cy="12" rx="16" ry="4.6" transform="rotate(-26 16 12)" stroke="currentColor" />
            </svg>
            AI Automation Studio
          </p>
          <h1 id="headline">Your business.<br /><span className="mint-type">On autopilot.</span></h1>
          <p className="hero-summary">
            AI-powered conversations and smart automation that help your business respond, capture leads, and grow.
          </p>
          <div className="hero-actions flex items-center">
            <ContactLink placement="hero" />
            <a className="explore-link" href="#features">
              Explore Features <ArrowDown strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-scene">
          <div className="orbit-field" aria-hidden="true" />
          <div className="mascot" ref={robot}>
            <img
              src={assistant}
              alt="The turquoise XXBOT assistant"
              width="918"
              height="1069"
              fetchPriority="high"
              draggable="false"
            />
          </div>
          <Conversation />
        </div>
      </div>
    </section>
  );
}