# AI-Based Student Stress & Burnout Prediction System

## 📌 Project Overview

A comprehensive machine learning system that predicts student stress levels using academic, behavioral, and lifestyle data. The system employs multiple ML models (Logistic Regression, Random Forest, XGBoost) and integrates Explainable AI (SHAP) for transparent predictions.

## 🎯 Key Features

- **Multi-Model Prediction**: Logistic Regression, Random Forest, and XGBoost
- **Explainable AI**: SHAP values for feature importance and prediction explanation
- **Interactive Dashboard**: React-based web application with real-time predictions
- **RESTful API**: Flask backend with comprehensive endpoints
- **Model Comparison**: Visual comparison of model performances
- **Feature Analysis**: SHAP-based feature importance visualization

## 🏗️ Architecture

```
Student Data → Preprocessing → Feature Engineering → ML Models → SHAP Explanation → Web Dashboard
```

## 📁 Project Structure

```
Student-Stress-Prediction/
├── data/
│   └── sample_dataset.csv          # Sample training data
├── src/
│   ├── data_preprocessing.py       # Data preprocessing pipeline
│   ├── model_training.py           # ML model training
│   └── explainable_ai.py          # SHAP explainability
├── backend/
│   └── app.py                     # Flask API server
├── frontend/
│   ├── src/
│   │   ├── App.tsx               # Main React app
│   │   └── components/           # React components
│   └── package.json
├── models/                        # Trained models (generated)
└── requirements.txt               # Python dependencies
```

## 🚀 Installation & Setup

### Prerequisites

- Python 3.8+
- Node.js 16+
- npm or pnpm

### Step 1: Install Python Dependencies

```bash
cd Student-Stress-Prediction
pip install -r requirements.txt
```

### Step 2: Train ML Models

```bash
cd src
python model_training.py
```

This will:
- Load and preprocess the dataset
- Train all three models
- Save trained models to `../models/` directory
- Display performance metrics

### Step 3: Install Frontend Dependencies

```bash
cd ../frontend
pnpm install
```

### Step 4: Start Backend Server

```bash
cd ../backend
python app.py
```

Backend will run on `http://localhost:5000`

### Step 5: Start Frontend Development Server

```bash
cd ../frontend
pnpm dev
```

Frontend will run on `http://localhost:3000`

## 📊 Dataset Features

| Feature | Description | Range |
|---------|-------------|-------|
| sleep_hours | Average sleep hours per day | 0-12 |
| study_hours | Daily study hours | 0-15 |
| academic_pressure | Academic pressure level | 1-5 |
| social_pressure | Social pressure from peers | 1-5 |
| financial_stress | Financial stress level | 1-5 |
| attendance_percentage | Class attendance | 0-100% |
| assignment_score | Assignment performance | 0-100% |
| extracurricular_hours | Weekly extracurricular hours | 0-20 |

## 🔬 ML Models

### 1. Logistic Regression
- Baseline classification model
- Fast training and inference
- Good for linear relationships

### 2. Random Forest
- Ensemble learning approach
- Handles non-linear patterns
- Robust to outliers

### 3. XGBoost
- Gradient boosting algorithm
- Highest accuracy
- Best for complex patterns

## 🎨 Frontend Features

### Stress Prediction Tab
- Interactive form with slider inputs
- Real-time prediction with selected model
- Risk score visualization
- SHAP-based explanation of top factors

### Model Comparison Tab
- Performance metrics comparison
- Bar charts for accuracy, precision, recall, F1-score
- Best model indicator

### Feature Importance Tab
- SHAP-based feature importance
- Visual importance scores
- Feature descriptions

## 🔌 API Endpoints

### Health Check
```
GET /api/health
```

### Predict Stress Level
```
POST /api/predict
Body: {
  "sleep_hours": 7,
  "study_hours": 6,
  "academic_pressure": 3,
  "social_pressure": 2,
  "financial_stress": 2,
  "attendance_percentage": 85,
  "assignment_score": 75,
  "extracurricular_hours": 2,
  "model": "xgboost"
}
```

### Batch Prediction
```
POST /api/batch-predict
Body: {
  "students": [...]
}
```

### Get Model Performance
```
GET /api/models
```

### Get Feature Importance
```
GET /api/feature-importance
```

## 📈 Performance Metrics

Models are evaluated using:
- **Accuracy**: Overall prediction correctness
- **Precision**: True positive rate
- **Recall**: Sensitivity
- **F1-Score**: Harmonic mean of precision and recall

## 🧪 Testing

### Test Single Prediction
```bash
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "sleep_hours": 5,
    "study_hours": 9,
    "academic_pressure": 5,
    "social_pressure": 4,
    "financial_stress": 4,
    "attendance_percentage": 70,
    "assignment_score": 60,
    "extracurricular_hours": 0,
    "model": "xgboost"
  }'
```

## 👥 Team Member Responsibilities

| Member | Responsibility |
|--------|----------------|
| Student 1 | Data collection, preprocessing, EDA |
| Student 2 | ML models, training, evaluation |
| Student 3 | Explainable AI + Web application |

## 🎓 Project Highlights for VIVA

1. **Advanced ML**: Multiple algorithms with performance comparison
2. **Explainable AI**: SHAP integration for transparency
3. **Real-world Impact**: Addresses student mental health
4. **Full-stack**: Complete system with backend and frontend
5. **Scalable Architecture**: RESTful API design
6. **Data-driven**: Feature engineering and importance analysis

## 📝 Future Enhancements

- Integration with real-time student data systems
- Mobile application
- Email/SMS alerts for high-risk students
- Counselor dashboard
- Historical trend analysis
- Recommendation system for stress management

## 🛠️ Technologies Used

**Backend**:
- Python 3.8+
- Flask (Web framework)
- Scikit-learn (ML models)
- XGBoost (Gradient boosting)
- SHAP (Explainability)
- Pandas & NumPy (Data processing)

**Frontend**:
- React 18
- TypeScript
- Tailwind CSS
- Recharts (Visualizations)
- Axios (API calls)

## 📄 License

This is an educational project for final year CSE students.

## 👨‍💻 Support

For questions or issues, please refer to project documentation or contact the development team.

---

**Final Year Project - Computer Science Engineering**

*Powered by Machine Learning + Explainable AI*
