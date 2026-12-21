import ContactLink from "./ContactLink";
import Reveal from "./Reveal";

export default function FinalCTA() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="closing text-center">
      <Reveal className="page-width">
        <h2 id="contact-title" className="section-title">Ready to <span className="mint-type">automate?</span></h2>
        <p>Let's build a smarter way to manage your customer conversations.</p>
        <ContactLink placement="final" />
      </Reveal>
    </section>
  );
}