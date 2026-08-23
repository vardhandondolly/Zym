import { HiCheck } from "react-icons/hi";
import Reveal from "./Reveal";

const PLANS = [
  {
    id: "basic",
    name: "Basic",
    price: "₹999",
    features: ["Gym Access", "Locker Access", "Basic Workout Plan"],
  },
  {
    id: "pro",
    name: "Pro",
    price: "₹1,999",
    popular: true,
    features: [
      "Everything in Basic",
      "Group Classes",
      "Trainer Guidance",
      "Diet Guidance",
    ],
  },
  {
    id: "elite",
    name: "Elite",
    price: "₹2,999",
    features: [
      "Everything in Pro",
      "Personal Trainer",
      "Personalized Workout",
      "Nutrition Planning",
      "Priority Support",
    ],
  },
];

export default function Membership({ onSelectPlan }) {
  return (
    <section id="membership" style={{ background: "var(--color-bg-alt)" }}>
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">Membership Plans</p>
          <h2>Simple, Honest Pricing.</h2>
        </div>

        <div className="plans__grid">
          {PLANS.map((plan, i) => (
            <Reveal
              as="div"
              key={plan.id}
              delay={i * 100}
              className={`plan-card ${plan.popular ? "plan-card--popular" : ""}`}
            >
              {plan.popular && <span className="plan-card__badge">Most Popular</span>}
              <h3>{plan.name}</h3>
              <div className="plan-card__price">
                {plan.price}
                <span>/month</span>
              </div>
              <ul className="plan-card__features">
                {plan.features.map((f) => (
                  <li key={f}>
                    <HiCheck className="text-accent" /> {f}
                  </li>
                ))}
              </ul>
              <button
                className={`btn ${plan.popular ? "btn-primary" : "btn-outline"}`}
                onClick={() => onSelectPlan(plan.name)}
              >
                Get Started
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
