import { useEffect, useState } from "react";
import { FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { HiX } from "react-icons/hi";
import { trainers } from "../data/trainers";
import Reveal from "./Reveal";

function TrainerModal({ trainer, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal modal--trainer"
        role="dialog"
        aria-modal="true"
        aria-label={`${trainer.name} profile`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal__close" aria-label="Close" onClick={onClose}>
          <HiX size={22} />
        </button>
        <div className="modal--trainer__grid">
          <img src={trainer.image} alt={trainer.name} />
          <div>
            <p className="eyebrow">{trainer.experience}</p>
            <h3 style={{ fontSize: "2rem" }}>{trainer.name}</h3>
            <p className="text-accent" style={{ fontWeight: 700, marginBottom: "1rem" }}>
              {trainer.role}
            </p>
            <p>{trainer.bio}</p>

            <h4 className="modal__subhead">Certifications</h4>
            <ul className="modal__list">
              {trainer.certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>

            <h4 className="modal__subhead">Training Philosophy</h4>
            <p>&ldquo;{trainer.philosophy}&rdquo;</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Trainers() {
  const [active, setActive] = useState(null);

  return (
    <section id="trainers">
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">Our Trainers</p>
          <h2>Coaches Who Push You Forward.</h2>
        </div>

        <div className="trainers__grid">
          {trainers.map((t, i) => (
            <Reveal
              as="button"
              key={t.id}
              delay={i * 90}
              className="trainer-card"
              onClick={() => setActive(t)}
            >
              <div className="trainer-card__media">
                <img src={t.image} alt={`${t.name}, ${t.role} at ZYM`} loading="lazy" />
              </div>
              <h3>{t.name}</h3>
              <p className="trainer-card__role">{t.role}</p>
              <div className="trainer-card__socials">
                <span aria-hidden="true"><FaInstagram /></span>
                <span aria-hidden="true"><FaTwitter /></span>
                <span aria-hidden="true"><FaLinkedin /></span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {active && <TrainerModal trainer={active} onClose={() => setActive(null)} />}
    </section>
  );
}
