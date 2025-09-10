from flask import Flask, request, jsonify
import pickle
import numpy as np
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests for local development

# Load the model
with open('diabetes_model.pkl', 'rb') as f:
    model = pickle.load(f)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    # Extract features (order matters: pregnancies, glucose, blood pressure, skin thickness, insulin, BMI, diabetes pedigree, age)
    features = np.array([[
        data['pregnancies'],
        data['glucose'],
        data['bloodPressure'],
        data['skinThickness'],
        data['insulin'],
        data['bmi'],
        data['diabetesPedigree'],
        data['age']
    ]])
    prediction = model.predict(features)[0]
    probability = model.predict_proba(features)[0][1] * 100  # Probability of diabetes
    result = 'High Risk' if prediction == 1 else 'Low Risk'
    return jsonify({'result': result, 'probability': f'{probability:.2f}%'})

if __name__ == '__main__':
    app.run(debug=True)