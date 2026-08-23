import { useCountUp } from "../hooks/useCountUp";

const STATS = [
  { end: 500, suffix: "+", label: "Members" },
  { end: 25, suffix: "+", label: "Programs" },
  { end: 10, suffix: "+", label: "Expert Trainers" },
  { end: 5, suffix: "+", label: "Years Experience" },
];

function StatBlock({ end, suffix, label }) {
  const { ref, display } = useCountUp(end, { suffix });
  return (
    <div className="stat-block" ref={ref}>
      <span className="stat-block__num">{display}</span>
      <span className="stat-block__label">{label}</span>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="stats">
      <div className="stripe-divider" />
      <div className="container stats__grid">
        {STATS.map((s) => (
          <StatBlock key={s.label} {...s} />
        ))}
      </div>
      <div className="stripe-divider" />
    </section>
  );
}
