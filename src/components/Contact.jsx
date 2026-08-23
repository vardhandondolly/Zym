import { useState } from "react";
import { HiCheck, HiOutlineLocationMarker, HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { images } from "../data/images";

const initialForm = { name: "", email: "", phone: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!/^[0-9+\-\s]{7,15}$/.test(form.phone)) next.phone = "Enter a valid phone number.";
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = "Message should be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm(initialForm);
    setErrors({});
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section id="contact">
      <div className="container contact__grid">
        <div className="contact__info" style={{ backgroundImage: `url(${images.contactBg})` }}>
          <div className="contact__info-overlay">
            <p className="eyebrow">Get In Touch</p>
            <h2>Visit ZYM Fitness Center.</h2>

            <ul className="contact__details">
              <li>
                <HiOutlineLocationMarker size={20} />
                <span>V.Kota, Chittoor District, Andhra Pradesh</span>
              </li>
              <li>
                <HiOutlinePhone size={20} />
                <span>+91 XXXXX XXXXX</span>
              </li>
              <li>
                <HiOutlineMail size={20} />
                <span>info@zymfitness.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="contact__form-wrap">
          {submitted ? (
            <div className="modal__success">
              <div className="modal__success-icon">
                <HiCheck />
              </div>
              <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Message sent!</h3>
              <p>
                This is a frontend demo — your message wasn't sent to a server, but the
                form worked exactly as it would in production.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className={`form-field ${errors.name ? "has-error" : ""}`}>
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" type="text" value={form.name} onChange={update("name")} />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div className={`form-field ${errors.email ? "has-error" : ""}`}>
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" type="email" value={form.email} onChange={update("email")} />
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>

              <div className={`form-field ${errors.phone ? "has-error" : ""}`}>
                <label htmlFor="contact-phone">Phone</label>
                <input id="contact-phone" type="tel" value={form.phone} onChange={update("phone")} />
                {errors.phone && <p className="form-error">{errors.phone}</p>}
              </div>

              <div className={`form-field ${errors.message ? "has-error" : ""}`}>
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" value={form.message} onChange={update("message")} />
                {errors.message && <p className="form-error">{errors.message}</p>}
              </div>

              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
