import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Brain, Activity, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import PredictionForm from './components/PredictionForm';
import ResultsDisplay from './components/ResultsDisplay';
import ModelComparison from './components/ModelComparison';
import FeatureImportance from './components/FeatureImportance';

interface PredictionResult {
  stress_level: string;
  risk_score: number;
  probabilities: Record<string, number>;
  top_factors: Array<{
    feature: string;
    value: number;
    shap_value: number;
    impact: string;
  }>;
  model_used: string;
}

function App() {
  const [activeTab, setActiveTab] = useState<'predict' | 'models' | 'features'>('predict');
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePredict = async (formData: any) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post('http://localhost:5000/api/predict', formData);
      setPredictionResult(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to make prediction. Please ensure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'predict', label: 'Stress Prediction', icon: Brain },
    { id: 'models', label: 'Model Comparison', icon: Activity },
    { id: 'features', label: 'Feature Importance', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3">
            <Brain className="w-10 h-10 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                AI-Based Student Stress Prediction System
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Machine Learning + Explainable AI for Mental Health Support
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="bg-white rounded-lg shadow p-2 flex space-x-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'predict' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Prediction Form */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Brain className="w-6 h-6 mr-2 text-blue-600" />
                Student Data Input
              </h2>
              <PredictionForm onSubmit={handlePredict} loading={loading} />
              {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md flex items-start">
                  <AlertCircle className="w-5 h-5 text-red-600 mr-2 mt-0.5" />
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}
            </div>

            {/* Results Display */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Activity className="w-6 h-6 mr-2 text-blue-600" />
                Prediction Results
              </h2>
              {loading ? (
                <div className="flex items-center justify-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
              ) : predictionResult ? (
                <ResultsDisplay result={predictionResult} />
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                  <Brain className="w-16 h-16 mb-4" />
                  <p>Enter student data and click predict to see results</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'models' && <ModelComparison />}
        {activeTab === 'features' && <FeatureImportance />}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-600">
            <p className="text-sm">
              Final Year Project - CSE Department | Machine Learning + Explainable AI
            </p>
            <p className="text-xs mt-2">
              Powered by Random Forest, XGBoost, and SHAP Explainability
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
