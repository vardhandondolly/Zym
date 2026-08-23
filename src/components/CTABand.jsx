import { images } from "../data/images";
import Reveal from "./Reveal";

export default function CTABand({ onJoinClick }) {
  return (
    <section className="cta-band">
      <div
        className="cta-band__bg"
        style={{ backgroundImage: `url(${images.ctaBand})` }}
        role="img"
        aria-label="Gym floor with rows of weight racks"
      />
      <div className="cta-band__overlay" />
      <Reveal as="div" animation="scale-in" className="container cta-band__content">
        <h2>Ready To Start Training?</h2>
        <p>Your first session is on us. Join ZYM and build momentum from day one.</p>
        <button className="btn btn-primary" onClick={onJoinClick}>
          Join Now
        </button>
      </Reveal>
    </section>
  );
}
