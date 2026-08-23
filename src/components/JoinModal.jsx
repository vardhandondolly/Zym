import { useEffect, useState } from "react";
import { HiCheck, HiX } from "react-icons/hi";

const TRAINING_TYPES = [
  "Strength Training",
  "Weight Loss",
  "Muscle Building",
  "HIIT",
  "Functional Training",
  "Personal Training",
];

const PLAN_OPTIONS = ["Basic", "Pro", "Elite"];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  plan: "Pro",
  trainingType: "Strength Training",
};

function JoinModalForm({ defaultPlan, onClose }) {
  const [form, setForm] = useState({ ...initialForm, plan: defaultPlan || "Pro" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Full name is required.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!/^[0-9+\-\s]{7,15}$/.test(form.phone)) next.phone = "Enter a valid phone number.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Join ZYM membership form"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal__close" aria-label="Close" onClick={onClose}>
          <HiX size={22} />
        </button>

        {submitted ? (
          <div className="modal__success">
            <div className="modal__success-icon">
              <HiCheck />
            </div>
            <h2>Welcome to ZYM!</h2>
            <p>Your membership request has been recorded in this demo.</p>
            <button className="btn btn-primary" onClick={onClose} style={{ marginTop: "1.6rem" }}>
              Close
            </button>
          </div>
        ) : (
          <>
            <h2>Join ZYM</h2>
            <p className="modal__lede">
              Fill in your details and our team will get your membership set up.
            </p>
            <form onSubmit={handleSubmit} noValidate>
              <div className={`form-field ${errors.name ? "has-error" : ""}`}>
                <label htmlFor="join-name">Full Name</label>
                <input id="join-name" type="text" value={form.name} onChange={update("name")} />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div className={`form-field ${errors.email ? "has-error" : ""}`}>
                <label htmlFor="join-email">Email</label>
                <input id="join-email" type="email" value={form.email} onChange={update("email")} />
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>

              <div className={`form-field ${errors.phone ? "has-error" : ""}`}>
                <label htmlFor="join-phone">Phone</label>
                <input id="join-phone" type="tel" value={form.phone} onChange={update("phone")} />
                {errors.phone && <p className="form-error">{errors.phone}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="join-plan">Membership Plan</label>
                <select id="join-plan" value={form.plan} onChange={update("plan")}>
                  {PLAN_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="join-type">Preferred Training Type</label>
                <select id="join-type" value={form.trainingType} onChange={update("trainingType")}>
                  {TRAINING_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="btn btn-primary">
                Join ZYM
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default function JoinModal({ open, defaultPlan, onClose }) {
  if (!open) return null;
  // Remounting on open/plan change gives each opening a fresh form
  // without setting state from inside an effect.
  return (
    <JoinModalForm key={`${open}-${defaultPlan}`} defaultPlan={defaultPlan} onClose={onClose} />
  );
}
