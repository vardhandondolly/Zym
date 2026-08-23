import { useState } from "react";

function classify(bmi) {
  if (bmi < 18.5) return { label: "Underweight", color: "#4dabf7" };
  if (bmi < 25) return { label: "Normal Weight", color: "#3ee06a" };
  if (bmi < 30) return { label: "Overweight", color: "#ffb020" };
  return { label: "Obese", color: "#ff4d2d" };
}

export default function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleCalculate = (e) => {
    e.preventDefault();
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (!height || !weight) {
      setError("Please enter both height and weight.");
      setResult(null);
      return;
    }
    if (Number.isNaN(h) || Number.isNaN(w) || h <= 0 || w <= 0) {
      setError("Height and weight must be positive numbers.");
      setResult(null);
      return;
    }

    const meters = h / 100;
    const bmi = w / (meters * meters);
    setError("");
    setResult({ value: bmi, ...classify(bmi) });
  };

  const reset = () => {
    setHeight("");
    setWeight("");
    setResult(null);
    setError("");
  };

  const clampedPercent = result ? Math.min(Math.max((result.value / 40) * 100, 2), 100) : 0;

  return (
    <section id="bmi" style={{ background: "var(--color-bg-alt)" }}>
      <div className="container">
        <div className="bmi__grid">
          <div>
            <p className="eyebrow">Health Tool</p>
            <h2>Calculate Your BMI.</h2>
            <p style={{ maxWidth: 420, marginTop: "1rem" }}>
              Get a quick read on your Body Mass Index. Enter your height and
              weight below — everything is calculated instantly in your
              browser.
            </p>

            <form className="bmi__form" onSubmit={handleCalculate} noValidate>
              <div className="form-field">
                <label htmlFor="bmi-height">Height (cm)</label>
                <input
                  id="bmi-height"
                  type="number"
                  inputMode="decimal"
                  placeholder="e.g. 175"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="bmi-weight">Weight (kg)</label>
                <input
                  id="bmi-weight"
                  type="number"
                  inputMode="decimal"
                  placeholder="e.g. 70"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>
              {error && <p className="form-error">{error}</p>}
              <div className="bmi__form-actions">
                <button type="submit" className="btn btn-primary">
                  Calculate BMI
                </button>
                <button type="button" className="btn btn-outline" onClick={reset}>
                  Reset
                </button>
              </div>
            </form>
          </div>

          <div className="bmi__result-card">
            {result ? (
              <>
                <p className="mono" style={{ color: "var(--color-text-faint)", fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  Your BMI
                </p>
                <div className="bmi__value" style={{ color: result.color }}>
                  {result.value.toFixed(1)}
                </div>
                <div className="bmi__category" style={{ color: result.color }}>
                  {result.label}
                </div>

                <div className="bmi__range">
                  <div className="bmi__range-track">
                    <span
                      className="bmi__range-marker"
                      style={{ left: `${clampedPercent}%`, background: result.color }}
                    />
                  </div>
                  <div className="bmi__range-labels">
                    <span>Underweight</span>
                    <span>Normal</span>
                    <span>Overweight</span>
                    <span>Obese</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="bmi__placeholder">
                <p>Enter your height and weight to see your BMI result here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
