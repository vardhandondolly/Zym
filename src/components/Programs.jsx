import { useMemo, useState } from "react";
import { HiArrowRight } from "react-icons/hi";
import { programFilters, programs } from "../data/programs";
import Reveal from "./Reveal";

export default function Programs() {
  const [filter, setFilter] = useState("ALL");

  const filtered = useMemo(
    () =>
      filter === "ALL"
        ? programs
        : programs.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <section id="programs" style={{ background: "var(--color-bg-alt)" }}>
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Training Programs</p>
          <h2>Find Your Program.</h2>
        </div>

        <div className="programs__filters" role="group" aria-label="Filter programs by category">
          {programFilters.map((f) => (
            <button
              key={f}
              className={`chip ${filter === f ? "chip--active" : ""}`}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="programs__grid">
          {filtered.map((p, i) => (
            <Reveal as="article" key={p.id} delay={(i % 3) * 90} className="program-card">
              <div className="program-card__media">
                <img src={p.image} alt={`${p.name} training session at ZYM`} loading="lazy" />
                <div className="program-card__overlay">
                  <button className="btn btn-primary">
                    View Program <HiArrowRight />
                  </button>
                </div>
              </div>
              <div className="program-card__body">
                <div className="program-card__meta">
                  <span>{p.duration}</span>
                  <span>{p.difficulty}</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
