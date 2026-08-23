import { images } from "../data/images";
import Reveal from "./Reveal";

const FEATURES = [
  { n: "01", title: "Expert Coaching", text: "Certified trainers building programs around your goals." },
  { n: "02", title: "Modern Equipment", text: "Premium strength and cardio machines, always maintained." },
  { n: "03", title: "Personalized Training", text: "Plans that adapt as your strength and goals evolve." },
  { n: "04", title: "Supportive Community", text: "A floor full of people pushing each other forward." },
];

export default function About() {
  return (
    <section id="about">
      <div className="container about__grid">
        <Reveal animation="fade-right" className="about__media">
          <img
            src={images.aboutMain}
            alt="Athlete performing a controlled barbell lift inside the ZYM training floor"
            loading="lazy"
          />
          <img
            src={images.aboutSecondary}
            alt="Close-up of hands chalking up before a heavy lift at ZYM"
            loading="lazy"
            className="about__media-float"
          />
        </Reveal>

        <div className="about__copy">
          <p className="eyebrow">About ZYM</p>
          <h2>
            More Than
            <br />A <span className="text-accent">Gym.</span>
          </h2>
          <p className="about__lede">
            ZYM is a fitness community built on strength, consistency and
            sustainable progress. We pair modern equipment with coaching
            that actually pays attention — so every session moves you
            closer to who you're training to become.
          </p>

          <div className="about__features">
            {FEATURES.map((f, i) => (
              <Reveal
                as="div"
                key={f.n}
                delay={i * 90}
                className="about__feature"
              >
                <span className="num-marker">{f.n}</span>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <a href="#programs" className="btn btn-ghost about__cta">
            Discover ZYM
          </a>
        </div>
      </div>
    </section>
  );
}
