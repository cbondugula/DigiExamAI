import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../lib/auth';
import { 
  FileText, 
  CheckCircle, 
  Clock, 
  Brain, 
  TrendingUp, 
  Award, 
  AlertCircle, 
  Users, 
  BarChart3,
  Eye,
  Edit,
  Save
} from 'lucide-react';

export default function EvaluatorDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Fetch evaluator data
  const { data: evaluations, isLoading } = useQuery({
    queryKey: ['/api/evaluations'],
    enabled: !!user,
  });

  // Fetch answer scripts assigned to evaluator
  const { data: answerScripts } = useQuery({
    queryKey: ['/api/answer-scripts'],
    enabled: !!user,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading Evaluator Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="bg-amber-100 dark:bg-amber-900 p-2 rounded-lg">
                <Edit className="text-amber-600 dark:text-amber-400" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Evaluator Dashboard</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Answer Script Evaluation Portal</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900 dark:text-white">{user?.fullName}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">{user?.department}</div>
              </div>
              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                <Edit className="text-white" size={16} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: TrendingUp },
              { id: 'evaluations', label: 'My Evaluations', icon: FileText },
              { id: 'scripts', label: 'Answer Scripts', icon: CheckCircle },
              { id: 'performance', label: 'Performance', icon: BarChart3 },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                <tab.icon size={16} />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-amber-600 to-amber-700 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Welcome, {user?.fullName}</h2>
                  <p className="text-amber-100 mb-4">
                    Department: {user?.department} | Role: Evaluator
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Brain className="text-blue-300" size={20} />
                      <span className="text-sm">AI-Assisted Evaluation</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="text-green-300" size={20} />
                      <span className="text-sm">Quality Assurance</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-4">
                    <div className="text-sm text-amber-100">Evaluation Score</div>
                    <div className="text-lg font-semibold">94.5%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Scripts Evaluated</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{evaluations?.length || 0}</p>
                  </div>
                  <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
                    <FileText className="text-blue-600 dark:text-blue-400" size={20} />
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Pending Scripts</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{answerScripts?.length || 0}</p>
                  </div>
                  <div className="bg-yellow-100 dark:bg-yellow-900 p-3 rounded-full">
                    <Clock className="text-yellow-600 dark:text-yellow-400" size={20} />
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Time/Script</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">12 min</p>
                  </div>
                  <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full">
                    <TrendingUp className="text-green-600 dark:text-green-400" size={20} />
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Quality Score</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">94.5%</p>
                  </div>
                  <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-full">
                    <Award className="text-purple-600 dark:text-purple-400" size={20} />
                  </div>
                </div>
              </div>
            </div>

            {/* AI Assistant Panel */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                  <Brain className="text-white" size={20} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">AI Evaluation Assistant</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-900 dark:text-blue-400 mb-2">Today's Suggestions</h4>
                    <p className="text-sm text-blue-800 dark:text-blue-300">
                      3 scripts show exceptional quality. Consider reviewing for academic excellence awards.
                    </p>
                  </div>
                  
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-yellow-900 dark:text-yellow-400 mb-2">Attention Required</h4>
                    <p className="text-sm text-yellow-800 dark:text-yellow-300">
                      2 scripts detected with potential plagiarism. AI confidence: 92%
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-green-900 dark:text-green-400 mb-2">Evaluation Insights</h4>
                    <p className="text-sm text-green-800 dark:text-green-300">
                      Your grading consistency is 96% - excellent! Students appreciate your detailed feedback.
                    </p>
                  </div>
                  
                  <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-purple-900 dark:text-purple-400 mb-2">Time Management</h4>
                    <p className="text-sm text-purple-800 dark:text-purple-300">
                      Optimal evaluation time: 10-15 minutes per script. You're within ideal range.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="bg-green-500 p-1 rounded-full">
                    <CheckCircle className="text-white" size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Evaluation Completed</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Data Structures - Roll No: CS2021001</p>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-500">2 hours ago</div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="bg-blue-500 p-1 rounded-full">
                    <Brain className="text-white" size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">AI Suggestion Applied</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Marks adjusted based on AI recommendation</p>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-500">4 hours ago</div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="bg-yellow-500 p-1 rounded-full">
                    <AlertCircle className="text-white" size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Plagiarism Alert</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Potential plagiarism detected in script #237</p>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-500">1 day ago</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Evaluations Tab */}
        {activeTab === 'evaluations' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">My Evaluations</h3>
              
              {evaluations && evaluations.length > 0 ? (
                <div className="space-y-4">
                  {evaluations.map((evaluation: any) => (
                    <div key={evaluation.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white">
                            Answer Script #{evaluation.answerScriptId}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Marks Awarded: {evaluation.marksAwarded} | 
                            AI Suggested: {evaluation.aiSuggestedMarks} | 
                            Confidence: {evaluation.aiConfidenceScore}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-500">
                            Evaluated on: {new Date(evaluation.evaluationTime).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                            evaluation.isFinalized 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' 
                              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                          }`}>
                            {evaluation.isFinalized ? 'Finalized' : 'Draft'}
                          </div>
                          <button className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                            <Eye size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No evaluations completed yet.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Answer Scripts Tab */}
        {activeTab === 'scripts' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Answer Scripts to Evaluate</h3>
                <button className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors">
                  Start Evaluation
                </button>
              </div>
              
              <div className="text-center py-12">
                <CheckCircle className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600 dark:text-gray-400">Answer scripts will be displayed here.</p>
              </div>
            </div>
          </div>
        )}

        {/* Performance Tab */}
        {activeTab === 'performance' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-lg">
                  <BarChart3 className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Performance Analytics</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Your evaluation performance metrics</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-900 dark:text-blue-400 mb-2">Evaluation Speed</h4>
                    <p className="text-sm text-blue-800 dark:text-blue-300">
                      Average time per script: 12 minutes (20% faster than department average)
                    </p>
                  </div>
                  
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-green-900 dark:text-green-400 mb-2">Consistency Score</h4>
                    <p className="text-sm text-green-800 dark:text-green-300">
                      96% consistency in grading patterns - excellent reliability
                    </p>
                  </div>
                  
                  <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-purple-900 dark:text-purple-400 mb-2">Quality Score</h4>
                    <p className="text-sm text-purple-800 dark:text-purple-300">
                      94.5% quality rating based on detailed feedback and accurate marking
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-yellow-900 dark:text-yellow-400 mb-2">AI Alignment</h4>
                    <p className="text-sm text-yellow-800 dark:text-yellow-300">
                      89% alignment with AI suggestions - optimal human-AI collaboration
                    </p>
                  </div>
                  
                  <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-indigo-900 dark:text-indigo-400 mb-2">Student Feedback</h4>
                    <p className="text-sm text-indigo-800 dark:text-indigo-300">
                      4.8/5 rating from students for feedback quality and fairness
                    </p>
                  </div>
                  
                  <div className="bg-pink-50 dark:bg-pink-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-pink-900 dark:text-pink-400 mb-2">Improvement Areas</h4>
                    <p className="text-sm text-pink-800 dark:text-pink-300">
                      Consider more detailed feedback for subjective questions
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}