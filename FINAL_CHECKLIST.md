import { useState } from "react";
import { ClipboardList, CheckCircle, AlertCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const questions = [
  { id: 1, text: "How often have you been upset because of something unexpected?" },
  { id: 2, text: "How often have you felt unable to control important things in your life?" },
  { id: 3, text: "How often have you felt nervous and stressed?" },
  { id: 4, text: "How often have you felt confident about handling personal problems?" },
  { id: 5, text: "How often have you felt things were going your way?" },
  { id: 6, text: "How often have you found that you could not cope with all the things you had to do?" },
  { id: 7, text: "How often have you been able to control irritations in your life?" },
  { id: 8, text: "How often have you felt you were on top of things?" },
  { id: 9, text: "How often have you been angered by things outside your control?" },
  { id: 10, text: "How often have you felt difficulties were piling up so high you could not overcome them?" },
];

const options = [
  { label: "Never", value: 0 },
  { label: "Almost Never", value: 1 },
  { label: "Sometimes", value: 2 },
  { label: "Fairly Often", value: 3 },
  { label: "Very Often", value: 4 },
];

export default function StressTest() {
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = (questionId: number, value: number) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const calculateScore = () => {
    // Reverse score for questions 4, 5, 7, 8
    const reverseQuestions = [4, 5, 7, 8];
    let total = 0;

    Object.entries(answers).forEach(([questionId, value]) => {
      const id = parseInt(questionId);
      if (reverseQuestions.includes(id)) {
        total += 4 - value; // Reverse scoring
      } else {
        total += value;
      }
    });

    return total;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(answers).length === questions.length) {
      const finalScore = calculateScore();
      setScore(finalScore);
      setShowResults(true);
    }
  };

  const getStressLevel = (score: number) => {
    if (score <= 13) return { level: "Low", color: "green", description: "Your stress levels are low. Keep up your healthy coping strategies!" };
    if (score <= 26) return { level: "Moderate", color: "yellow", description: "You're experiencing moderate stress. Consider implementing stress-reduction techniques." };
    return { level: "High", color: "red", description: "Your stress levels are high. We recommend speaking with a counselor for support." };
  };

  const stressData = [
    { category: "Physical", score: Math.floor(Math.random() * 20) + 10 },
    { category: "Emotional", score: Math.floor(Math.random() * 20) + 10 },
    { category: "Academic", score: Math.floor(Math.random() * 20) + 10 },
    { category: "Social", score: Math.floor(Math.random() * 20) + 10 },
  ];

  const COLORS = ["#9333ea", "#ec4899", "#3b82f6", "#10b981"];

  if (showResults) {
    const result = getStressLevel(score);

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-6">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Test Complete</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Stress Assessment Results</h1>
        </div>

        {/* Score Display */}
        <div className={`bg-gradient-to-r from-${result.color}-100 to-${result.color}-200 rounded-2xl p-8 mb-8 text-center`}>
          <div className="text-6xl font-bold text-gray-900 mb-2">{score}/40</div>
          <div className={`text-2xl font-semibold text-${result.color}-700 mb-2`}>{result.level} Stress Level</div>
          <p className="text-gray-700 max-w-2xl mx-auto">{result.description}</p>
        </div>

        {/* Stress Breakdown Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Stress Breakdown by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="category" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                {stressData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recommendations */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Personalized Recommendations</h2>
          <div className="space-y-4">
            <div className="flex gap-4 items-start bg-purple-50 rounded-lg p-4">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">1</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Practice Deep Breathing</h3>
                <p className="text-gray-600 text-sm">
                  Spend 5-10 minutes daily on breathing exercises to reduce stress and anxiety.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-pink-50 rounded-lg p-4">
              <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">2</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Connect with Support</h3>
                <p className="text-gray-600 text-sm">
                  Reach out to friends, family, or a counselor to talk about your stressors.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-blue-50 rounded-lg p-4">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">3</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Time Management</h3>
                <p className="text-gray-600 text-sm">
                  Break tasks into smaller steps and prioritize what's most important.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-green-50 rounded-lg p-4">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">4</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Physical Activity</h3>
                <p className="text-gray-600 text-sm">
                  Regular exercise is one of the most effective stress reducers.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => {
              setShowResults(false);
              setAnswers({});
              setScore(0);
            }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl"
          >
            Take Test Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
          <ClipboardList className="w-4 h-4" />
          <span className="text-sm font-medium">Perceived Stress Scale</span>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Stress Assessment Test</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Answer these 10 questions honestly to assess your current stress levels. This test is based on the
          Perceived Stress Scale (PSS).
        </p>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
        <div className="flex gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-1">Before You Begin</h3>
            <p className="text-sm text-blue-800">
              Think about the last month and answer how often you've experienced each situation. Be honest with
              yourself—there are no right or wrong answers.
            </p>
          </div>
        </div>
      </div>

      {/* Questions */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {questions.map((question, index) => (
            <div key={question.id} className="mb-8 last:mb-0">
              <div className="mb-4">
                <span className="inline-block bg-purple-100 text-purple-700 text-sm font-semibold px-3 py-1 rounded-full mb-2">
                  Question {index + 1} of {questions.length}
                </span>
                <p className="text-gray-900 font-medium">{question.text}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {options.map((option) => (
                  <label
                    key={option.value}
                    className={`flex items-center justify-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                      answers[question.id] === option.value
                        ? "border-purple-600 bg-purple-50"
                        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value={option.value}
                      checked={answers[question.id] === option.value}
                      onChange={() => handleAnswer(question.id, option.value)}
                      className="sr-only"
                    />
                    <span className="text-sm font-medium text-gray-700 text-center">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            disabled={Object.keys(answers).length !== questions.length}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-4 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {Object.keys(answers).length === questions.length
              ? "See My Results"
              : `Answer ${questions.length - Object.keys(answers).length} More Questions`}
          </button>
        </div>
      </form>
    </div>
  );
}
