
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
from pathlib import Path

app = Flask(__name__)

# Allow requests from the React frontend
CORS(app)

# Load trained machine learning model
MODEL_PATH = Path(__file__).parent / "student_performance_classifier.pkl"

model = joblib.load(MODEL_PATH)


# Model evaluation results from the trained model
# These values must match your actual test evaluation.
METRICS = {
    "accuracy": 0.8966,
    "precision": 0.8182,
    "recall": 0.9000
}


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "status": "success",
        "message": "Student Performance Prediction API is running"
    })


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(silent=True)

        if not data:
            return jsonify({
                "error": "Please provide student information."
            }), 400

        required_fields = [
            "studytime",
            "absences",
            "G1",
            "G2"
        ]

        for field in required_fields:
            if field not in data:
                return jsonify({
                    "error": f"Missing required field: {field}"
                }), 400

        # Convert and validate input values
        try:
            studytime = int(data["studytime"])
            absences = int(data["absences"])
            G1 = float(data["G1"])
            G2 = float(data["G2"])
        except (ValueError, TypeError):
            return jsonify({
                "error": "All student values must be valid numbers."
            }), 400

        if studytime < 1 or studytime > 4:
            return jsonify({
                "error": "Study time must be between 1 and 4."
            }), 400

        if absences < 0:
            return jsonify({
                "error": "Absences cannot be negative."
            }), 400

        if not 0 <= G1 <= 20 or not 0 <= G2 <= 20:
            return jsonify({
                "error": "Grades must be between 0 and 20."
            }), 400

        # Prepare input using the same feature names
        # and order used during model training.
        student = pd.DataFrame([{
            "studytime": studytime,
            "absences": absences,
            "G1": G1,
            "G2": G2
        }])

        # Make prediction using the actual trained model
        prediction = model.predict(student)[0]

        return jsonify({
            "prediction": str(prediction)
        })

    except Exception as error:
        app.logger.exception("Prediction error")

        return jsonify({
            "error": "Prediction failed. Please check the backend configuration."
        }), 500


@app.route("/metrics", methods=["GET"])
def metrics():
    return jsonify(METRICS)


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=False
    )
