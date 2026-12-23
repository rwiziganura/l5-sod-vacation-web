// The ONLY file that talks to Python.
// Leave API_URL empty for demonstration mode.
// Later, set it to your Python server, e.g. "http://127.0.0.1:5000"

const API_URL = import.meta.env.VITE_API_URL || '';

export const DEMO_MODE = API_URL === '';

// Send student details to the Python model
export async function predict(student) {
  if (DEMO_MODE) {
    throw new Error('Python model is not connected yet.');
  }

  const response = await fetch(`${API_URL}/predict`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(student),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Prediction failed.');
  }

  return data;
}

// Get model evaluation metrics from Python
export async function getMetrics() {
  if (DEMO_MODE) {
    throw new Error('Python model is not connected yet.');
  }

  const response = await fetch(`${API_URL}/metrics`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Could not load metrics.');
  }

  return data;
}
