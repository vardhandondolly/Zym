import { useMemo, useState } from "react";
import { galleryFilters, transformations } from "../data/gallery";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";

export default function Gallery() {
  const [filter, setFilter] = useState("ALL");
  const [index, setIndex] = useState(null);

  const filtered = useMemo(
    () =>
      filter === "ALL"
        ? transformations
        : transformations.filter((t) => t.category === filter),
    [filter]
  );

  return (
    <section id="gallery" style={{ background: "var(--color-bg-alt)" }}>
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Transformations</p>
          <h2>Real Results, Real Members.</h2>
        </div>

        <div className="programs__filters">
          {galleryFilters.map((f) => (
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

        <div className="gallery__grid">
          {filtered.map((t, i) => (
            <Reveal
              as="button"
              key={t.id}
              animation="scale-in"
              delay={(i % 3) * 80}
              className="gallery-tile"
              onClick={() => setIndex(filtered.indexOf(t))}
            >
              <img src={t.image} alt={t.name} loading="lazy" />
              <div className="gallery-tile__overlay">
                <span className="gallery-tile__badge">Before / After</span>
                <h3>{t.name}</h3>
                <p>{t.program}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {index !== null && (
        <Lightbox items={filtered} index={index} onClose={() => setIndex(null)} onNavigate={setIndex} />
      )}
    </section>
  );
}
