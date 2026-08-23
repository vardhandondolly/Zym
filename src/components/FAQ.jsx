import { useState } from "react";
import { HiPlus } from "react-icons/hi";

const FAQS = [
  {
    q: "What membership should I choose?",
    a: "It depends on your goals. Basic suits self-guided training, Pro adds coaching and classes, and Elite gives you a dedicated personal trainer and nutrition planning. Our team can help you pick the right fit.",
  },
  {
    q: "Do you offer personal training?",
    a: "Yes — one-on-one personal training is available as a standalone add-on or included with our Elite membership.",
  },
  {
    q: "Can beginners join ZYM?",
    a: "Absolutely. Every program is scaled to your current fitness level, and our trainers will walk you through equipment and form before you start.",
  },
  {
    q: "Do you provide diet guidance?",
    a: "Pro and Elite members get access to diet and nutrition guidance from our coaching team, tailored to your training goals.",
  },
  {
    q: "What are the gym timings?",
    a: "ZYM is open 24/7 for members, so you can train whenever fits your schedule.",
  },
  {
    q: "Can I cancel my membership?",
    a: "Yes, memberships can be cancelled at any time from your account with no long-term lock-in required.",
  },
  {
    q: "Do you offer trial sessions?",
    a: "We offer a complimentary trial session so you can experience ZYM before committing to a plan.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" style={{ background: "var(--color-bg-alt)" }}>
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">FAQ</p>
          <h2>Questions, Answered.</h2>
        </div>

        <div className="faq">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={item.q}>
                <button
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{item.q}</span>
                  <HiPlus className="faq-item__icon" />
                </button>
                <div className="faq-item__panel">
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
