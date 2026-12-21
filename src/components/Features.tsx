import { useRef, useState, type KeyboardEvent } from "react";
import { BotMessageSquare, ChevronRight, RotateCcw, Send, UsersRound, Workflow } from "lucide-react";
import Reveal from "./Reveal";
import { Chatbot, Comment, Automation, Lead } from "./FeatureDemos";
import "./features.css";

const features = [
  {
    id: "chatbot", title: "AI Chatbot", icon: BotMessageSquare, demo: Chatbot,
    text: "Answer customer questions automatically.",
  },
  {
    id: "comment", title: "Comment to DM", icon: Send, demo: Comment,
    text: "Turn comments into private conversations.",
  },
  {
    id: "automation", title: "Smart Automation", icon: Workflow, demo: Automation,
    text: "Automate repetitive customer interactions.",
  },
  {
    id: "leads", title: "Lead Management", icon: UsersRound, demo: Lead,
    text: "Organize and follow up with potential customers.",
  },
];

export default function Features() {
  const [selected, setSelected] = useState(0);
  const [repeat, setRepeat] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const count = features.length;
    const columns = window.matchMedia("(max-width: 840px)").matches ? 2 : 1;
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (selected + 1) % count; break;
      case "ArrowDown": next = (selected + columns) % count; break;
      case "ArrowLeft": next = (selected + count - 1) % count; break;
      case "ArrowUp": next = (selected + count - columns) % count; break;
      case "Home": next = 0; break;
      case "End": next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    setSelected(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="features" aria-labelledby="features-heading" className="features page-width">
      <Reveal>
        <h2 className="section-title text-center" id="features-heading">
          What XXBOT does<span className="text-turq">.</span>
        </h2>
      </Reveal>
      <Reveal className="feature-showcase">
        <div className="feature-list" role="tablist" aria-label="Capabilities" aria-orientation="vertical">
          {features.map(({ id, title, text, icon: Icon }, index) => (
            <button
              type="button"
              key={id}
              className="feature-tab"
              role="tab"
              id={`tab-${id}`}
              ref={(tab) => { tabRefs.current[index] = tab; }}
              aria-selected={selected === index}
              aria-controls={`demo-${id}`}
              tabIndex={selected === index ? 0 : -1}
              onClick={() => setSelected(index)}
              onKeyDown={navigate}
            >
              <Icon aria-hidden="true" className="feature-icon" strokeWidth={1.65} />
              <span className="feature-name">{title}</span>
              <ChevronRight aria-hidden="true" className="feature-pointer" strokeWidth={1.6} />
              <span className="feature-description"><span>{text}</span></span>
            </button>
          ))}
        </div>
        <div className="demo-stage">
          {features.map(({ id, demo: Demo }, index) => (
            <div
              role="tabpanel"
              id={`demo-${id}`}
              aria-labelledby={`tab-${id}`}
              key={id}
              hidden={selected !== index}
              inert={selected !== index}
              className="demo-content"
              tabIndex={0}
            >
              <Demo key={repeat} />
            </div>
          ))}
          <button
            type="button"
            aria-label={`Replay ${features[selected].title} demo`}
            title="Replay demo"
            className="replay"
            onClick={() => setRepeat((count) => count + 1)}
          >
            <RotateCcw aria-hidden="true" />
          </button>
        </div>
      </Reveal>
      <p className="feature-fineprint text-center">Capabilities depend on platform APIs, permissions, and configuration.</p>
    </section>
  );
}