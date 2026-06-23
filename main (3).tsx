from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
import joblib
import os
import sys

# Add src to path
sys.path.append(os.path.join(os.path.dirname(__file__), '../src'))

from explainable_ai import ExplainableAI

app = Flask(__name__)
CORS(app)

# Global variables for models and preprocessors
models = {}
scaler = None
label_encoder = None
X_train_sample = None

def load_models():
    """Load all trained models and preprocessors"""
    global models, scaler, label_encoder, X_train_sample

    models_dir = os.path.join(os.path.dirname(__file__), '../models')

    try:
        # Load models
        models['logistic_regression'] = joblib.load(os.path.join(models_dir, 'logistic_regression.pkl'))
        models['random_forest'] = joblib.load(os.path.join(models_dir, 'random_forest.pkl'))
        models['xgboost'] = joblib.load(os.path.join(models_dir, 'xgboost.pkl'))

        # Load preprocessors
        scaler = joblib.load(os.path.join(models_dir, 'scaler.pkl'))
        label_encoder = joblib.load(os.path.join(models_dir, 'label_encoder.pkl'))

        # Load sample training data for SHAP
        data_path = os.path.join(os.path.dirname(__file__), '../data/sample_dataset.csv')
        df = pd.read_csv(data_path)

        # Recreate feature engineering
        df['academic_load'] = (df['study_hours'] * 0.4 +
                               df['academic_pressure'] * 0.3 +
                               (100 - df['attendance_percentage']) * 0.3)
        df['stress_indicator'] = (df['academic_pressure'] * 0.3 +
                                  df['social_pressure'] * 0.25 +
                                  df['financial_stress'] * 0.25 +
                                  (8 - df['sleep_hours']) * 0.2)
        df['work_life_balance'] = (df['extracurricular_hours'] * 0.4 +
                                   df['sleep_hours'] * 0.6)

        X = df.drop(['student_id', 'stress_level'], axis=1)
        X_train_sample = pd.DataFrame(scaler.transform(X), columns=X.columns)

        print("Models and preprocessors loaded successfully!")
        return True
    except Exception as e:
        print(f"Error loading models: {e}")
        return False

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'message': 'API is running'}), 200

@app.route('/api/predict', methods=['POST'])
def predict():
    """Predict stress level for a student"""
    try:
        data = request.json

        # Create input dataframe
        input_data = pd.DataFrame([{
            'sleep_hours': float(data['sleep_hours']),
            'study_hours': float(data['study_hours']),
            'academic_pressure': float(data['academic_pressure']),
            'social_pressure': float(data['social_pressure']),
            'financial_stress': float(data['financial_stress']),
            'attendance_percentage': float(data['attendance_percentage']),
            'assignment_score': float(data['assignment_score']),
            'extracurricular_hours': float(data['extracurricular_hours'])
        }])

        # Feature engineering
        input_data['academic_load'] = (input_data['study_hours'] * 0.4 +
                                       input_data['academic_pressure'] * 0.3 +
                                       (100 - input_data['attendance_percentage']) * 0.3)
        input_data['stress_indicator'] = (input_data['academic_pressure'] * 0.3 +
                                          input_data['social_pressure'] * 0.25 +
                                          input_data['financial_stress'] * 0.25 +
                                          (8 - input_data['sleep_hours']) * 0.2)
        input_data['work_life_balance'] = (input_data['extracurricular_hours'] * 0.4 +
                                           input_data['sleep_hours'] * 0.6)

        # Scale features
        input_scaled = pd.DataFrame(
            scaler.transform(input_data),
            columns=input_data.columns
        )

        # Get model choice (default to xgboost)
        model_name = data.get('model', 'xgboost')
        model = models.get(model_name, models['xgboost'])

        # Make prediction
        prediction = model.predict(input_scaled)[0]
        prediction_proba = model.predict_proba(input_scaled)[0]

        # Decode prediction
        stress_level = label_encoder.inverse_transform([prediction])[0]

        # Get class probabilities
        classes = label_encoder.classes_
        probabilities = {
            classes[i]: float(prediction_proba[i])
            for i in range(len(classes))
        }

        # Get SHAP explanation
        explainer = ExplainableAI(model, X_train_sample)
        explanation = explainer.explain_prediction(input_scaled, input_scaled.columns)
        top_features = explainer.get_top_features(explanation, top_n=5)

        # Calculate risk score (0-100)
        risk_score = int(probabilities.get('High', 0) * 100)

        response = {
            'stress_level': stress_level,
            'risk_score': risk_score,
            'probabilities': probabilities,
            'top_factors': top_features,
            'model_used': model_name
        }

        return jsonify(response), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/batch-predict', methods=['POST'])
def batch_predict():
    """Predict stress levels for multiple students"""
    try:
        data = request.json
        students = data.get('students', [])

        if not students:
            return jsonify({'error': 'No students data provided'}), 400

        results = []

        for student in students:
            # Create input dataframe
            input_data = pd.DataFrame([{
                'sleep_hours': float(student['sleep_hours']),
                'study_hours': float(student['study_hours']),
                'academic_pressure': float(student['academic_pressure']),
                'social_pressure': float(student['social_pressure']),
                'financial_stress': float(student['financial_stress']),
                'attendance_percentage': float(student['attendance_percentage']),
                'assignment_score': float(student['assignment_score']),
                'extracurricular_hours': float(student['extracurricular_hours'])
            }])

            # Feature engineering
            input_data['academic_load'] = (input_data['study_hours'] * 0.4 +
                                           input_data['academic_pressure'] * 0.3 +
                                           (100 - input_data['attendance_percentage']) * 0.3)
            input_data['stress_indicator'] = (input_data['academic_pressure'] * 0.3 +
                                              input_data['social_pressure'] * 0.25 +
                                              input_data['financial_stress'] * 0.25 +
                                              (8 - input_data['sleep_hours']) * 0.2)
            input_data['work_life_balance'] = (input_data['extracurricular_hours'] * 0.4 +
                                               input_data['sleep_hours'] * 0.6)

            # Scale features
            input_scaled = pd.DataFrame(
                scaler.transform(input_data),
                columns=input_data.columns
            )

            # Use XGBoost model
            model = models['xgboost']
            prediction = model.predict(input_scaled)[0]
            prediction_proba = model.predict_proba(input_scaled)[0]

            stress_level = label_encoder.inverse_transform([prediction])[0]
            classes = label_encoder.classes_
            probabilities = {
                classes[i]: float(prediction_proba[i])
                for i in range(len(classes))
            }

            results.append({
                'student_id': student.get('student_id', len(results) + 1),
                'stress_level': stress_level,
                'risk_score': int(probabilities.get('High', 0) * 100),
                'probabilities': probabilities
            })

        return jsonify({'results': results}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/models', methods=['GET'])
def get_models():
    """Get available models and their performance"""
    try:
        models_dir = os.path.join(os.path.dirname(__file__), '../models')
        results = joblib.load(os.path.join(models_dir, 'training_results.pkl'))

        model_info = []
        for model_name, metrics in results.items():
            model_info.append({
                'name': model_name,
                'accuracy': float(metrics['accuracy']),
                'precision': float(metrics['precision']),
                'recall': float(metrics['recall']),
                'f1_score': float(metrics['f1_score'])
            })

        return jsonify({'models': model_info}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/feature-importance', methods=['GET'])
def get_feature_importance():
    """Get feature importance from XGBoost model"""
    try:
        model = models['xgboost']
        explainer = ExplainableAI(model, X_train_sample)
        feature_importance = explainer.get_feature_importance(X_train_sample)

        importance_list = [
            {
                'feature': row['feature'],
                'importance': float(row['importance'])
            }
            for _, row in feature_importance.iterrows()
        ]

        return jsonify({'feature_importance': importance_list}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    print("Loading models...")
    if load_models():
        print("Starting Flask server...")
        app.run(debug=True, host='0.0.0.0', port=5000)
    else:
        print("Failed to load models. Please train models first.")
