import { useState } from 'react';
import { DEMO_MODE, predict } from './api.js';

import PredictionForm from './components/PredictionForm.jsx';
import ResultCard from './components/ResultCard.jsx';
import Metrics from './components/Metrics.jsx';
import Charts from './components/Charts.jsx';

export default function App() {
  const [result, setResult] = useState({
    status: 'idle',
  });

  async function handlePredict(student) {
    // Demonstration mode: do not generate fake predictions.
    if (DEMO_MODE) {
      setResult({
        status: 'demo',
        student,
      });
      return;
    }

    // Connect to the Python prediction API.
    setResult({
      status: 'loading',
    });

    try {
      const data = await predict(student);

      setResult({
        status: 'done',
        prediction: data.prediction,
      });
    } catch (error) {
      setResult({
        status: 'error',
        message: error.message,
      });
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Student Performance Predictor
          </h1>

          <p className="mt-1 text-indigo-100">
            Decision Tree Classifier Dashboard
          </p>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        {/* Demo mode warning */}
        {DEMO_MODE && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-900">
            <strong>DEMONSTRATION MODE:</strong> The Python machine-learning
            model is not connected yet. Predictions and evaluation scores are
            not being calculated.
          </div>
        )}

        {/* Prediction section */}
        <section className="grid gap-6 lg:grid-cols-2">
          <PredictionForm
            onPredict={handlePredict}
            loading={result.status === 'loading'}
          />

          <ResultCard result={result} />
        </section>

        {/* Model evaluation */}
        <section>
          <Metrics />
        </section>

        {/* Dataset charts */}
        <section>
          <Charts />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white py-5 text-center text-sm text-slate-500">
        Student Academic Performance Prediction System
        <br />
        Level 5 Software Development Project
      </footer>
    </div>
  );
}
