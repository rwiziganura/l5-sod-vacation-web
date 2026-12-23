export default function ResultCard({ result }) {
  let style = "bg-white";
  let title = "Waiting for input";
  let text = "Fill in the form and press the button.";

  if (result.status === "demo") {
    const s = result.student;
    style = "bg-amber-50 border-2 border-dashed border-amber-400";
    title = "No prediction (demo mode)";
    text = `Inputs received: studytime ${s.studytime}, absences ${s.absences}, G1 ${s.G1}, G2 ${s.G2}. Connect the Python model to get a result.`;
  } else if (result.status === "loading") {
    title = "Predicting...";
    text = "Asking the model.";
  } else if (result.status === "done") {
    const passed = result.prediction === "Pass";
    style = passed ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900";
    title = passed ? "✅ Pass" : "❌ Fail";
    text = "Predicted by the Decision Tree model. A prediction is an estimate, not a final grade.";
  } else if (result.status === "error") {
    style = "bg-rose-50";
    title = "Something went wrong";
    text = result.message;
  }

  return (
    <section aria-live="polite" className={`flex flex-col items-center justify-center rounded-2xl p-6 text-center shadow ${style}`}>
      <p className="text-sm uppercase tracking-wide opacity-70">Prediction result</p>
      <p className="mt-2 text-3xl font-bold">{title}</p>
      <p className="mt-2 max-w-sm text-sm">{text}</p>
    </section>
  );
}
