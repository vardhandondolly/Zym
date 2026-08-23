import { HiArrowDown } from "react-icons/hi";
import { images } from "../data/images";
import { useCountUp } from "../hooks/useCountUp";

function Stat({ end, suffix, label }) {
  const { ref, display } = useCountUp(end, { suffix });
  return (
    <div className="hero-stat" ref={ref}>
      <span className="hero-stat__num">{display}</span>
      <span className="hero-stat__label">{label}</span>
    </div>
  );
}

export default function Hero({ onJoinClick }) {
  return (
    <section id="home" className="hero">
      <div
        className="hero__bg"
        style={{ backgroundImage: `url(${images.heroBg})` }}
        role="img"
        aria-label="Athlete training with heavy barbell in a dark, moody gym"
      />
      <div className="hero__overlay" />

      <div className="container hero__content">
        <p className="eyebrow">ZYM Fitness Center</p>
        <h1>
          Train Hard.
          <br />
          <span className="text-accent">Live Strong.</span>
        </h1>
        <p className="hero__lede">
          Push your limits with expert coaching, modern equipment and a
          community built to help you become stronger every day.
        </p>

        <div className="hero__cta-row">
          <button className="btn btn-primary" onClick={onJoinClick}>
            Join Now
          </button>
          <a href="#programs" className="btn btn-outline">
            Explore Programs
          </a>
        </div>

        <div className="hero__stats">
          <Stat end={10} suffix="+" label="Expert Trainers" />
          <Stat end={500} suffix="+" label="Active Members" />
          <Stat end={25} suffix="+" label="Training Programs" />
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About section">
        <HiArrowDown size={20} />
      </a>
    </section>
  );
}
