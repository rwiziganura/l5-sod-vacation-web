import { useState } from "react";

// Change min/max here if your dataset uses different ranges
const FIELDS = [
  { name: "studytime", label: "Study time (level 1–4)", min: 1, max: 4 },
  { name: "absences", label: "Absences", min: 0, max: 93 },
  { name: "G1", label: "G1 grade (0–20)", min: 0, max: 20 },
  { name: "G2", label: "G2 grade (0–20)", min: 0, max: 20 },
];

const EMPTY = { studytime: "", absences: "", G1: "", G2: "" };

export default function PredictionForm({ onPredict, loading }) {
  const [values, setValues] = useState(EMPTY);

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onPredict({
      studytime: Number(values.studytime),
      absences: Number(values.absences),
      G1: Number(values.G1),
      G2: Number(values.G2),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow">
      <h2 className="mb-4 text-lg font-semibold">Enter student details</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((field) => (
          <label key={field.name} className="text-sm font-medium">
            {field.label}
            <input
              type="number"
              step="1"
              required
              name={field.name}
              min={field.min}
              max={field.max}
              value={values[field.name]}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2 focus:border-indigo-500 focus:outline-2 focus:outline-indigo-200"
            />
          </label>
        ))}
      </div>
      <button
        disabled={loading}
        className="mt-5 w-full cursor-pointer rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {loading ? "Predicting..." : "Predict Pass or Fail"}
      </button>
    </form>
  );
}
