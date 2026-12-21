import connect from "../assets/connect.webp";
import automate from "../assets/automate.webp";
import grow from "../assets/grow.webp";
import Reveal from "./Reveal";
import "./journey.css";

const steps = [
  { name: "Connect", caption: "Link your channels.", image: connect },
  { name: "Automate", caption: "Configure your flows.", image: automate },
  { name: "Grow", caption: "Focus on your business.", image: grow },
];

function Signal() {
  const path = "M4 22H58C80 22 98 8 116 8H140C162 8 176 22 198 22H252";
  return (
    <svg aria-hidden="true" className="signal" viewBox="0 0 256 32" fill="none">
      <path d={path} stroke="currentColor" />
      <path className="signal-trace" d={path} pathLength="100" stroke="var(--color-turq)" strokeWidth="2" strokeLinecap="round" />
      <path className="signal-trace signal-point" d={path} pathLength="100" stroke="var(--color-turq)" strokeWidth="6" strokeLinecap="round" />
      <circle cx="4" cy="22" r="3.5" fill="currentColor" />
      <circle cx="252" cy="22" r="3.5" fill="currentColor" />
      <path className="signal-tip" d="m124 1 8 7-8 7" stroke="var(--color-turq)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="process page-width text-center">
      <Reveal>
        <h2 id="process-heading" className="section-title">How it works<span className="text-turq">.</span></h2>
      </Reveal>
      <Reveal className="flow">
        <ol className="grid grid-cols-3">
          {steps.map(({ name, caption, image }, index) => (
            <li className="flow-stage" key={name}>
              {index < steps.length - 1 && <Signal />}
              <div className="flow-icon">
                <img src={image} width="320" height="320" loading="lazy" alt="" />
              </div>
              <h3>{name}</h3>
              <p>{caption}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}