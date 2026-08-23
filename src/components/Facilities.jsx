import { useState } from "react";
import { facilities } from "../data/gallery";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";

export default function Facilities() {
  const [index, setIndex] = useState(null);

  return (
    <section id="facilities">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Our Facilities</p>
          <h2>A Space Built To Perform.</h2>
        </div>

        <div className="facilities__grid">
          {facilities.map((f, i) => (
            <Reveal
              as="button"
              key={f.id}
              animation="scale-in"
              delay={(i % 3) * 80}
              className={`facility-tile ${i === 0 ? "facility-tile--wide" : ""}`}
              onClick={() => setIndex(i)}
            >
              <img src={f.image} alt={f.name} loading="lazy" />
              <span className="facility-tile__label">{f.name}</span>
            </Reveal>
          ))}
        </div>
      </div>

      {index !== null && (
        <Lightbox items={facilities} index={index} onClose={() => setIndex(null)} onNavigate={setIndex} />
      )}
    </section>
  );
}
