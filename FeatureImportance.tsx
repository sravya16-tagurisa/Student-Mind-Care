# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Option 1: Automated Setup (Recommended)

```bash
# Make setup script executable
chmod +x setup.sh

# Run setup
./setup.sh

# Run the application
chmod +x run.sh
./run.sh
```

### Option 2: Manual Setup

#### Step 1: Install & Train Models

```bash
# Install Python dependencies
pip install -r requirements.txt

# Train models
cd src
python model_training.py
cd ..
```

#### Step 2: Start Backend

```bash
cd backend
python app.py
```

Keep this terminal running.

#### Step 3: Start Frontend (New Terminal)

```bash
cd frontend
pnpm install
pnpm dev
```

## 🌐 Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🧪 Test the Prediction

1. Open http://localhost:3000
2. Adjust the sliders for student data
3. Click "Predict Stress Level"
4. View results with SHAP explanations

## 📊 Explore Other Features

- **Model Comparison**: Click the "Model Comparison" tab
- **Feature Importance**: Click the "Feature Importance" tab

## 🔧 Troubleshooting

### Backend won't start
```bash
# Check if models are trained
ls models/

# Should see:
# - logistic_regression.pkl
# - random_forest.pkl
# - xgboost.pkl
# - scaler.pkl
# - label_encoder.pkl
```

### Frontend won't start
```bash
# Install dependencies
cd frontend
pnpm install
```

### Port already in use
```bash
# Kill processes on port 5000 (backend)
lsof -ti:5000 | xargs kill -9

# Kill processes on port 3000 (frontend)
lsof -ti:3000 | xargs kill -9
```

## 📝 For VIVA Demo

1. Show the architecture diagram
2. Explain the ML workflow
3. Demonstrate live prediction
4. Show SHAP explanations
5. Compare model performances
6. Discuss feature importance

## ✅ Checklist Before Presentation

- [ ] All models trained successfully
- [ ] Backend server running without errors
- [ ] Frontend displays correctly
- [ ] Prediction works
- [ ] SHAP explanations visible
- [ ] Model comparison loads
- [ ] Feature importance displays

## 🎯 Sample Test Cases

### High Stress Student
- Sleep: 4 hrs
- Study: 9 hrs
- Academic Pressure: 5/5
- Social Pressure: 5/5
- Financial Stress: 4/5
- Attendance: 65%
- Assignment Score: 55%
- Extracurricular: 0 hrs

### Low Stress Student
- Sleep: 8 hrs
- Study: 5 hrs
- Academic Pressure: 2/5
- Social Pressure: 1/5
- Financial Stress: 1/5
- Attendance: 92%
- Assignment Score: 88%
- Extracurricular: 4 hrs

### Medium Stress Student
- Sleep: 6 hrs
- Study: 7 hrs
- Academic Pressure: 3/5
- Social Pressure: 3/5
- Financial Stress: 2/5
- Attendance: 80%
- Assignment Score: 72%
- Extracurricular: 2 hrs
