import {
  HiOutlineBadgeCheck,
  HiOutlineClock,
  HiOutlineCog,
  HiOutlineHeart,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
} from "react-icons/hi";
import Reveal from "./Reveal";

const REASONS = [
  { n: "01", icon: HiOutlineCog, title: "Premium Equipment", text: "Top-tier machines and free weights, serviced regularly." },
  { n: "02", icon: HiOutlineBadgeCheck, title: "Certified Trainers", text: "Every coach on our floor is professionally certified." },
  { n: "03", icon: HiOutlineSparkles, title: "Flexible Memberships", text: "Plans that scale with your goals and schedule." },
  { n: "04", icon: HiOutlineHeart, title: "Personalized Plans", text: "Training and nutrition built around you, not a template." },
  { n: "05", icon: HiOutlineClock, title: "24/7 Access", text: "Train whenever it fits your life, day or night." },
  { n: "06", icon: HiOutlineShieldCheck, title: "Clean & Safe Environment", text: "A hygienic, well-maintained space you can trust." },
];

export default function WhyChooseUs() {
  return (
    <section id="why-zym" style={{ background: "var(--color-bg-alt)" }}>
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">Why Choose ZYM</p>
          <h2>Built Different, By Design.</h2>
        </div>

        <div className="why__grid">
          {REASONS.map((r, i) => {
            const Icon = r.icon;
            return (
              <Reveal as="div" key={r.n} delay={(i % 3) * 90} className="why-card">
                <div className="why-card__top">
                  <Icon size={28} className="text-accent" />
                  <span className="num-marker">{r.n}</span>
                </div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
