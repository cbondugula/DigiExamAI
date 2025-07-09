import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../lib/auth';
import { 
  Calendar, 
  FileText, 
  Users, 
  Shield, 
  CheckCircle, 
  AlertTriangle,
  Clock,
  Brain,
  BarChart3,
  TrendingUp,
  Award,
  Settings,
  Eye,
  Download,
  Upload
} from 'lucide-react';

export default function CoEDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Fetch CoE dashboard data
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['/api/dashboard/coe'],
    enabled: !!user,
  });

  // Fetch examinations data
  const { data: examinations } = useQuery({
    queryKey: ['/api/examinations'],
    enabled: !!user,
  });

  // Fetch question papers data
  const { data: questionPapers } = useQuery({
    queryKey: ['/api/question-papers'],
    enabled: !!user,
  });

  // Fetch evaluators data
  const { data: evaluators } = useQuery({
    queryKey: ['/api/users', { role: 'evaluator' }],
    enabled: !!user,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading Controller of Examinations Dashboard...</p>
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
              <div className="bg-purple-100 dark:bg-purple-900 p-2 rounded-lg">
                <Shield className="text-purple-600 dark:text-purple-400" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Controller of Examinations</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Examination Management Portal</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900 dark:text-white">{user?.fullName}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Controller of Examinations</div>
              </div>
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                <Shield className="text-white" size={16} />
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
              { id: 'examinations', label: 'Examinations', icon: Calendar },
              { id: 'question-papers', label: 'Question Papers', icon: FileText },
              { id: 'evaluators', label: 'Evaluators', icon: Users },
              { id: 'analytics', label: 'Analytics', icon: BarChart3 },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-purple-500 text-purple-600 dark:text-purple-400'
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
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Welcome, {user?.fullName}</h2>
                  <p className="text-purple-100 mb-4">
                    Controller of Examinations | Examination Management Authority
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Shield className="text-green-400" size={20} />
                      <span className="text-sm">Full System Access</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Brain className="text-blue-300" size={20} />
                      <span className="text-sm">AI-Powered Management</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-4">
                    <div className="text-sm text-purple-100">Current Session</div>
                    <div className="text-lg font-semibold">2023-2024</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Active Exams</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardData?.activeExams || 0}</p>
                  </div>
                  <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
                    <Calendar className="text-blue-600 dark:text-blue-400" size={20} />
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Evaluators</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardData?.totalEvaluators || 0}</p>
                  </div>
                  <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full">
                    <Users className="text-green-600 dark:text-green-400" size={20} />
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Pending Approvals</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardData?.questionPaperStatus?.pending || 0}</p>
                  </div>
                  <div className="bg-yellow-100 dark:bg-yellow-900 p-3 rounded-full">
                    <Clock className="text-yellow-600 dark:text-yellow-400" size={20} />
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Completed Exams</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardData?.examHealth?.completed || 0}</p>
                  </div>
                  <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-full">
                    <Award className="text-purple-600 dark:text-purple-400" size={20} />
                  </div>
                </div>
              </div>
            </div>

            {/* Exam Health Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
                    <Calendar className="text-white" size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Exam Health Status</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Scheduled</span>
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      {dashboardData?.examHealth?.scheduled || 0}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: `${((dashboardData?.examHealth?.scheduled || 0) / (dashboardData?.activeExams || 1)) * 100}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Active</span>
                    <span className="text-sm font-medium text-green-600 dark:text-green-400">
                      {dashboardData?.examHealth?.active || 0}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{ width: `${((dashboardData?.examHealth?.active || 0) / (dashboardData?.activeExams || 1)) * 100}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Completed</span>
                    <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                      {dashboardData?.examHealth?.completed || 0}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-purple-500 h-2 rounded-full" 
                      style={{ width: `${((dashboardData?.examHealth?.completed || 0) / (dashboardData?.activeExams || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-lg">
                    <FileText className="text-white" size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Question Paper Status</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Pending Review</span>
                    <span className="text-sm font-medium text-yellow-600 dark:text-yellow-400">
                      {dashboardData?.questionPaperStatus?.pending || 0}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Approved</span>
                    <span className="text-sm font-medium text-green-600 dark:text-green-400">
                      {dashboardData?.questionPaperStatus?.approved || 0}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Rejected</span>
                    <span className="text-sm font-medium text-red-600 dark:text-red-400">
                      {dashboardData?.questionPaperStatus?.rejected || 0}
                    </span>
                  </div>
                  
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="text-yellow-600 dark:text-yellow-400" size={16} />
                      <span className="text-sm text-yellow-800 dark:text-yellow-300">
                        {dashboardData?.questionPaperStatus?.pending || 0} papers need your review
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <button className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
                  <Calendar className="text-blue-600 dark:text-blue-400 mb-2" size={24} />
                  <div className="text-sm font-medium text-blue-900 dark:text-blue-400">Schedule Exam</div>
                </button>
                
                <button className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
                  <FileText className="text-green-600 dark:text-green-400 mb-2" size={24} />
                  <div className="text-sm font-medium text-green-900 dark:text-green-400">Review Papers</div>
                </button>
                
                <button className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
                  <Users className="text-purple-600 dark:text-purple-400 mb-2" size={24} />
                  <div className="text-sm font-medium text-purple-900 dark:text-purple-400">Assign Evaluators</div>
                </button>
                
                <button className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors">
                  <Download className="text-orange-600 dark:text-orange-400 mb-2" size={24} />
                  <div className="text-sm font-medium text-orange-900 dark:text-orange-400">Generate Reports</div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Examinations Tab */}
        {activeTab === 'examinations' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Examination Management</h3>
                <div className="flex space-x-2">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Schedule New Exam
                  </button>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                    Bulk Operations
                  </button>
                </div>
              </div>
              
              {examinations ? (
                <div className="space-y-4">
                  {examinations.map((exam: any) => (
                    <div key={exam.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 dark:text-white">{exam.title}</h4>
                          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            <p>Type: {exam.type} | Date: {new Date(exam.examDate).toLocaleDateString()}</p>
                            <p>Duration: {exam.duration} minutes | Total Marks: {exam.totalMarks}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                            exam.status === 'scheduled' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' :
                            exam.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                            'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                          }`}>
                            {exam.status}
                          </div>
                          <div className="flex space-x-2">
                            <button className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                              <Eye size={16} />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-green-600 dark:hover:text-green-400">
                              <Settings size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No examinations found.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Question Papers Tab */}
        {activeTab === 'question-papers' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Question Paper Management</h3>
                <div className="flex space-x-2">
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                    AI Quality Check
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Bulk Review
                  </button>
                </div>
              </div>
              
              <div className="text-center py-12">
                <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600 dark:text-gray-400">Question papers will be displayed here.</p>
              </div>
            </div>
          </div>
        )}

        {/* Evaluators Tab */}
        {activeTab === 'evaluators' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Evaluator Management</h3>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  Add Evaluator
                </button>
              </div>
              
              {evaluators ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {evaluators.map((evaluator: any) => (
                    <div key={evaluator.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-medium">
                            {evaluator.fullName?.charAt(0) || 'E'}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white">{evaluator.fullName}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{evaluator.department}</p>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <p>Email: {evaluator.email}</p>
                        <p>Status: {evaluator.isActive ? 'Active' : 'Inactive'}</p>
                        <p>Verified: {evaluator.verificationStatus}</p>
                      </div>
                      <div className="mt-4 flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm">
                          View Profile
                        </button>
                        <button className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 text-sm">
                          Assign Tasks
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Users className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No evaluators found.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-lg">
                  <Brain className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">AI-Powered Examination Analytics</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Advanced insights for examination management</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-900 dark:text-blue-400 mb-2">Examination Performance</h4>
                    <p className="text-sm text-blue-800 dark:text-blue-300">
                      92% of scheduled examinations completed successfully with average difficulty rating of 7.2/10.
                    </p>
                  </div>
                  
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-green-900 dark:text-green-400 mb-2">Question Paper Quality</h4>
                    <p className="text-sm text-green-800 dark:text-green-300">
                      AI analysis shows 95% compliance with Bloom's taxonomy and 98% uniqueness across all papers.
                    </p>
                  </div>
                  
                  <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-purple-900 dark:text-purple-400 mb-2">Evaluator Performance</h4>
                    <p className="text-sm text-purple-800 dark:text-purple-300">
                      Average evaluation time: 15 minutes per script with 94% consistency score across evaluators.
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-yellow-900 dark:text-yellow-400 mb-2">Proctoring Insights</h4>
                    <p className="text-sm text-yellow-800 dark:text-yellow-300">
                      AI proctoring detected 3% suspicious activities with 99.2% accuracy in identity verification.
                    </p>
                  </div>
                  
                  <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-indigo-900 dark:text-indigo-400 mb-2">System Efficiency</h4>
                    <p className="text-sm text-indigo-800 dark:text-indigo-300">
                      65% reduction in manual workload through AI automation and 40% faster result processing.
                    </p>
                  </div>
                  
                  <div className="bg-pink-50 dark:bg-pink-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-pink-900 dark:text-pink-400 mb-2">Recommendations</h4>
                    <p className="text-sm text-pink-800 dark:text-pink-300">
                      Consider implementing adaptive question difficulty and expanding AI evaluation for subjective answers.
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