import { useEffect, useState } from "react";
import { DEMO_MODE, getMetrics } from "../api.js";

const ITEMS = [
  { key: "accuracy", label: "Accuracy", help: "Share of all predictions that were correct" },
  { key: "precision", label: "Precision", help: "Of students predicted Pass, how many really passed" },
  { key: "recall", label: "Recall", help: "Of students who really passed, how many were found" },
];

export default function Metrics() {
  const [metrics, setMetrics] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (DEMO_MODE) return;
    getMetrics().then(setMetrics).catch((err) => setError(err.message));
  }, []);

  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold">Model evaluation</h2>
      {error && <p className="mb-2 text-sm text-rose-600">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-3">
        {ITEMS.map((item) => (
          <div key={item.key} className="rounded-2xl bg-white p-5 shadow">
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="text-3xl font-bold text-indigo-600">
              {metrics ? `${(metrics[item.key] * 100).toFixed(1)}%` : "—"}
            </p>
            <p className="mt-1 text-xs text-slate-500">{item.help}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
