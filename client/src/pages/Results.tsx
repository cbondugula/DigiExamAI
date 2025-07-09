import { useState } from 'react';
import { 
  Trophy,
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
  Eye,
  BarChart3,
  Target
} from 'lucide-react';

const mockResults = [
  {
    id: 1,
    subject: 'Operating Systems',
    examDate: '2024-01-05',
    score: 85,
    maxScore: 100,
    grade: 'A',
    percentile: 92,
    status: 'published',
    aiInsights: {
      strengths: ['Process Management', 'Memory Allocation'],
      improvements: ['File Systems', 'Deadlock Prevention'],
      timeManagement: 'Excellent',
      accuracy: 'High'
    }
  },
  {
    id: 2,
    subject: 'Software Engineering',
    examDate: '2024-01-02',
    score: 78,
    maxScore: 100,
    grade: 'B+',
    percentile: 85,
    status: 'published',
    aiInsights: {
      strengths: ['Design Patterns', 'Testing Methodologies'],
      improvements: ['Project Management', 'Requirements Analysis'],
      timeManagement: 'Good',
      accuracy: 'Moderate'
    }
  },
  {
    id: 3,
    subject: 'Computer Networks',
    examDate: '2023-12-20',
    score: 92,
    maxScore: 100,
    grade: 'A+',
    percentile: 96,
    status: 'published',
    aiInsights: {
      strengths: ['Network Protocols', 'Security Concepts'],
      improvements: ['Performance Optimization'],
      timeManagement: 'Excellent',
      accuracy: 'Very High'
    }
  },
  {
    id: 4,
    subject: 'Database Systems',
    examDate: '2023-12-15',
    score: 75,
    maxScore: 100,
    grade: 'B',
    percentile: 78,
    status: 'published',
    aiInsights: {
      strengths: ['SQL Queries', 'Normalization'],
      improvements: ['Transaction Management', 'Indexing'],
      timeManagement: 'Average',
      accuracy: 'Moderate'
    }
  }
];

function ResultCard({ result, onViewDetails }: any) {
  const percentage = (result.score / result.maxScore) * 100;
  const getGradeColor = (grade: string) => {
    if (grade.includes('A')) return 'text-green-600';
    if (grade.includes('B')) return 'text-blue-600';
    if (grade.includes('C')) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getPerformanceIcon = (percentage: number) => {
    if (percentage >= 85) return <TrendingUp className="w-5 h-5 text-green-500" />;
    if (percentage >= 75) return <Target className="w-5 h-5 text-blue-500" />;
    return <TrendingDown className="w-5 h-5 text-yellow-500" />;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {result.subject}
          </h3>
          <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm">
            <Calendar className="w-4 h-4 mr-2" />
            {result.examDate}
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center space-x-2 mb-1">
            {getPerformanceIcon(percentage)}
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              {result.score}
            </span>
            <span className="text-gray-500">/{result.maxScore}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`text-lg font-bold ${getGradeColor(result.grade)}`}>
              {result.grade}
            </span>
            <span className="text-sm text-gray-500">
              {result.percentile}th percentile
            </span>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
          <span>Performance</span>
          <span>{percentage.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${
              percentage >= 85 ? 'bg-green-500' :
              percentage >= 75 ? 'bg-blue-500' :
              percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={() => onViewDetails(result)}
          className="flex items-center px-3 py-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
        >
          <Eye className="w-4 h-4 mr-2" />
          View Details
        </button>
        <button className="flex items-center px-3 py-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors">
          <Download className="w-4 h-4 mr-2" />
          Download
        </button>
      </div>
    </div>
  );
}

function DetailedAnalysis({ result, onBack }: any) {
  const percentage = (result.score / result.maxScore) * 100;
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="px-4 py-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
        >
          ← Back to Results
        </button>
        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
          <Download className="w-4 h-4 inline mr-2" />
          Download Report
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {result.subject}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Examination held on {result.examDate}
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-gray-900 dark:text-white mb-1">
              {result.score}/{result.maxScore}
            </div>
            <div className="text-xl font-semibold text-blue-600">
              Grade: {result.grade}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg text-center">
            <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Percentile</p>
            <p className="text-2xl font-bold text-blue-600">{result.percentile}th</p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg text-center">
            <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Percentage</p>
            <p className="text-2xl font-bold text-green-600">{percentage.toFixed(1)}%</p>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg text-center">
            <Trophy className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Class Rank</p>
            <p className="text-2xl font-bold text-purple-600">
              {Math.ceil((100 - result.percentile) / 100 * 120)}
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            AI-Powered Performance Analysis
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <h4 className="font-medium text-green-800 dark:text-green-200 mb-3">
                Strengths Identified
              </h4>
              <ul className="space-y-1">
                {result.aiInsights.strengths.map((strength: string, index: number) => (
                  <li key={index} className="text-green-700 dark:text-green-300 text-sm">
                    • {strength}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
              <h4 className="font-medium text-orange-800 dark:text-orange-200 mb-3">
                Areas for Improvement
              </h4>
              <ul className="space-y-1">
                {result.aiInsights.improvements.map((improvement: string, index: number) => (
                  <li key={index} className="text-orange-700 dark:text-orange-300 text-sm">
                    • {improvement}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">
                Time Management
              </h4>
              <p className="text-blue-700 dark:text-blue-300 text-sm">
                {result.aiInsights.timeManagement}
              </p>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
              <h4 className="font-medium text-purple-800 dark:text-purple-200 mb-2">
                Answer Accuracy
              </h4>
              <p className="text-purple-700 dark:text-purple-300 text-sm">
                {result.aiInsights.accuracy}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Results() {
  const [selectedResult, setSelectedResult] = useState(null);
  const [filter, setFilter] = useState('all');

  const filteredResults = mockResults.filter(result => {
    if (filter === 'all') return true;
    if (filter === 'recent') return new Date(result.examDate) > new Date('2024-01-01');
    if (filter === 'high') return (result.score / result.maxScore) >= 0.85;
    return true;
  });

  const averageScore = mockResults.reduce((acc, result) => acc + (result.score / result.maxScore) * 100, 0) / mockResults.length;

  if (selectedResult) {
    return (
      <div className="max-w-7xl mx-auto">
        <DetailedAnalysis 
          result={selectedResult} 
          onBack={() => setSelectedResult(null)} 
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Examination Results
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Your academic performance and AI-powered insights
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">Overall Average</p>
          <p className="text-2xl font-bold text-green-600">{averageScore.toFixed(1)}%</p>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        >
          <option value="all">All Results</option>
          <option value="recent">Recent (2024)</option>
          <option value="high">High Performance (85%+)</option>
        </select>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          Download All Reports
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResults.map((result) => (
          <ResultCard
            key={result.id}
            result={result}
            onViewDetails={setSelectedResult}
          />
        ))}
      </div>

      {filteredResults.length === 0 && (
        <div className="text-center py-12">
          <Trophy className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No results found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your filter criteria
          </p>
        </div>
      )}
    </div>
  );
}