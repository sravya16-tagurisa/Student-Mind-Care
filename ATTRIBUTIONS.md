import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Info } from 'lucide-react';

interface FeatureData {
  feature: string;
  importance: number;
}

const FeatureImportance: React.FC = () => {
  const [features, setFeatures] = useState<FeatureData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchFeatureImportance();
  }, []);

  const fetchFeatureImportance = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/feature-importance');
      setFeatures(response.data.feature_importance);
      setLoading(false);
    } catch (err: any) {
      setError('Failed to load feature importance data. Please ensure the backend server is running.');
      setLoading(false);
    }
  };

  const getFeatureLabel = (feature: string) => {
    const labels: Record<string, string> = {
      sleep_hours: 'Sleep Hours',
      study_hours: 'Study Hours',
      academic_pressure: 'Academic Pressure',
      social_pressure: 'Social Pressure',
      financial_stress: 'Financial Stress',
      attendance_percentage: 'Attendance %',
      assignment_score: 'Assignment Score',
      extracurricular_hours: 'Extracurricular',
      academic_load: 'Academic Load',
      stress_indicator: 'Stress Indicator',
      work_life_balance: 'Work-Life Balance'
    };
    return labels[feature] || feature;
  };

  const getFeatureDescription = (feature: string) => {
    const descriptions: Record<string, string> = {
      sleep_hours: 'Average hours of sleep per day',
      study_hours: 'Daily study hours',
      academic_pressure: 'Self-reported academic pressure (1-5)',
      social_pressure: 'Social pressure from peers (1-5)',
      financial_stress: 'Financial stress level (1-5)',
      attendance_percentage: 'Class attendance percentage',
      assignment_score: 'Average assignment performance',
      extracurricular_hours: 'Weekly extracurricular activity hours',
      academic_load: 'Computed academic load index',
      stress_indicator: 'Computed overall stress indicator',
      work_life_balance: 'Work-life balance score'
    };
    return descriptions[feature] || 'No description available';
  };

  const chartData = features.map(f => ({
    name: getFeatureLabel(f.feature),
    importance: parseFloat((f.importance * 100).toFixed(2))
  }));

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="text-red-600 text-center">{error}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center">
          <TrendingUp className="w-6 h-6 mr-2 text-blue-600" />
          Feature Importance Analysis
        </h2>
        <p className="text-gray-600 text-sm">
          SHAP-based feature importance from XGBoost model
        </p>
      </div>

      {/* Importance Chart */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Feature Impact on Predictions</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={chartData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" label={{ value: 'Importance Score', position: 'insideBottom', offset: -5 }} />
            <YAxis dataKey="name" type="category" width={150} />
            <Tooltip />
            <Bar dataKey="importance" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Feature Details */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Feature Descriptions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-gray-800 flex items-center">
                  <Info className="w-4 h-4 mr-2 text-blue-600" />
                  {getFeatureLabel(feature.feature)}
                </h4>
                <span className="text-sm font-bold text-blue-600">
                  {(feature.importance * 100).toFixed(2)}%
                </span>
              </div>
              <p className="text-sm text-gray-600">{getFeatureDescription(feature.feature)}</p>
              <div className="mt-2 bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-blue-600 h-full rounded-full"
                  style={{ width: `${(feature.importance * 100).toFixed(2)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Information Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2 flex items-center">
          <Info className="w-5 h-5 mr-2" />
          About SHAP (SHapley Additive exPlanations)
        </h3>
        <p className="text-sm text-blue-800 leading-relaxed">
          SHAP values provide a unified measure of feature importance by calculating the contribution
          of each feature to the model's prediction. Higher values indicate features that have more
          influence on predicting student stress levels. This explainable AI approach helps us understand
          which factors are most critical in determining stress and allows for targeted interventions.
        </p>
      </div>
    </div>
  );
};

export default FeatureImportance;
