import { CalendarClock, Check, CheckCheck, Clock3, Instagram, LockKeyhole, MessageCircle, Package, Send } from "lucide-react";
import portrait from "../assets/customer.webp";
import product from "../assets/headphones.webp";
import { BotMark } from "./Logo";

function Customer({ children }: { children: string }) {
  return (
    <div className="sample-customer cue flex items-center">
      <img src={portrait} width="112" height="112" alt="" />
      <p>{children}</p>
    </div>
  );
}

export function Chatbot() {
  return (
    <div className="demo-scene chatbot">
      <Customer>Do these come in mint?</Customer>
      <div className="bot-answer">
        <div className="typing" aria-hidden="true"><i /><i /><i /></div>
        <div className="product-answer cue flex items-center">
          <img src={product} width="410" height="410" alt="Mint headphones" />
          <div>
            <span className="demo-label"><BotMark /> XXBOT</span>
            <p>Yes! The mint headphones are in stock.</p>
            <CheckCheck aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Comment() {
  return (
    <div className="demo-scene comment-dm">
      <div className="post-comment cue flex items-center">
        <img src={product} width="410" height="410" alt="Headphones post" />
        <div>
          <span className="demo-label"><Instagram aria-hidden="true" /> Comment</span>
          <p><strong>sofia.m</strong> <span>Price?</span></p>
        </div>
      </div>
      <div className="dm-track" aria-hidden="true">
        <span><Send /></span>
      </div>
      <div className="private-reply cue">
        <span className="demo-label"><LockKeyhole aria-hidden="true" /> Private reply</span>
        <p>Hi! Here's our price list.</p>
        <CheckCheck aria-hidden="true" />
      </div>
    </div>
  );
}

const actions = [
  { Icon: MessageCircle, text: "Customer asks about delivery" },
  { Icon: Package, text: "Send shipping options" },
  { Icon: Clock3, text: "Schedule follow-up" },
];

export function Automation() {
  return (
    <ol className="demo-scene automation">
      {actions.map(({ Icon, text }) => (
        <li className="automation-node cue flex items-center" key={text}>
          <Icon aria-hidden="true" />
          {text}
          <Check className="step-check" aria-hidden="true" />
        </li>
      ))}
    </ol>
  );
}

export function Lead() {
  return (
    <div className="demo-scene leads">
      <Customer>Can I place a bulk order?</Customer>
      <div className="lead-transfer" aria-hidden="true" />
      <div className="lead-details cue">
        <div className="lead-person flex items-center">
          <img src={portrait} width="112" height="112" alt="" />
          <strong>Sofia M.</strong>
          <span>Interested</span>
        </div>
        <div className="lead-task flex items-center">
          <CalendarClock aria-hidden="true" /> Follow-up scheduled
          <Check aria-hidden="true" className="step-check" />
        </div>
      </div>
    </div>
  );
}