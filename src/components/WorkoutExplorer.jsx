import { useEffect, useMemo, useState } from "react";
import { HiSearch, HiX } from "react-icons/hi";
import { exerciseCategories, exercises } from "../data/exercises";

function ExerciseModal({ exercise, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal modal--trainer"
        role="dialog"
        aria-modal="true"
        aria-label={`${exercise.name} details`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal__close" aria-label="Close" onClick={onClose}>
          <HiX size={22} />
        </button>
        <div className="modal--trainer__grid">
          <img src={exercise.image} alt={exercise.name} />
          <div>
            <p className="eyebrow">{exercise.category}</p>
            <h3 style={{ fontSize: "2rem" }}>{exercise.name}</h3>
            <div className="exercise-modal__tags">
              <span>{exercise.difficulty}</span>
              <span>{exercise.equipment}</span>
              <span>{exercise.target}</span>
            </div>

            <h4 className="modal__subhead">Instructions</h4>
            <p>{exercise.instructions}</p>

            <h4 className="modal__subhead">Tips</h4>
            <p>{exercise.tips}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WorkoutExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ALL");
  const [active, setActive] = useState(null);

  const filtered = useMemo(() => {
    return exercises.filter((ex) => {
      const matchesCategory = category === "ALL" || ex.category === category;
      const matchesQuery = ex.name.toLowerCase().includes(query.trim().toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <section id="workouts">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Exercise Explorer</p>
          <h2>Build Your Workout.</h2>
        </div>

        <div className="workouts__controls">
          <div className="workouts__search">
            <HiSearch size={18} />
            <input
              type="text"
              placeholder="Search exercises..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search exercises"
            />
          </div>

          <div className="workouts__filters">
            {exerciseCategories.map((c) => (
              <button
                key={c}
                className={`chip ${category === c ? "chip--active" : ""}`}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="workouts__empty">No exercises match your search. Try a different term or category.</p>
        ) : (
          <div className="workouts__grid">
            {filtered.map((ex) => (
              <button key={ex.id} className="exercise-card" onClick={() => setActive(ex)}>
                <div className="exercise-card__media">
                  <img src={ex.image} alt={ex.name} loading="lazy" />
                </div>
                <div className="exercise-card__body">
                  <h3>{ex.name}</h3>
                  <p className="exercise-card__target">{ex.target}</p>
                  <div className="exercise-card__meta">
                    <span>{ex.difficulty}</span>
                    <span>{ex.equipment}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {active && <ExerciseModal exercise={active} onClose={() => setActive(null)} />}
    </section>
  );
}
