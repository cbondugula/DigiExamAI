import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../lib/auth';
import { 
  Users, 
  BookOpen, 
  Calendar, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Brain,
  BarChart3,
  Shield,
  Clock,
  Award,
  FileText,
  GraduationCap,
  UserCheck,
  UserX
} from 'lucide-react';

export default function DeanDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Fetch dean dashboard data
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['/api/dashboard/dean'],
    enabled: !!user,
  });

  // Fetch students data
  const { data: students } = useQuery({
    queryKey: ['/api/students'],
    enabled: !!user,
  });

  // Fetch subjects data
  const { data: subjects } = useQuery({
    queryKey: ['/api/subjects'],
    enabled: !!user,
  });

  // Fetch examinations data
  const { data: examinations } = useQuery({
    queryKey: ['/api/examinations'],
    enabled: !!user,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading Dean Dashboard...</p>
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
              <div className="bg-emerald-100 dark:bg-emerald-900 p-2 rounded-lg">
                <GraduationCap className="text-emerald-600 dark:text-emerald-400" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Dean Dashboard</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Academic Administration Portal</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900 dark:text-white">{user?.fullName}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">{user?.department}</div>
              </div>
              <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                <GraduationCap className="text-white" size={16} />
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
              { id: 'students', label: 'Students', icon: Users },
              { id: 'subjects', label: 'Subjects', icon: BookOpen },
              { id: 'examinations', label: 'Examinations', icon: Calendar },
              { id: 'analytics', label: 'AI Analytics', icon: Brain },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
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
            <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Welcome, {user?.fullName}</h2>
                  <p className="text-emerald-100 mb-4">
                    Department: {user?.department} | Role: Dean
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Shield className="text-green-400" size={20} />
                      <span className="text-sm">Administrative Access</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Brain className="text-blue-300" size={20} />
                      <span className="text-sm">AI-Powered Insights</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-4">
                    <div className="text-sm text-emerald-100">Academic Year</div>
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
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Students</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardData?.totalStudents || 0}</p>
                  </div>
                  <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
                    <Users className="text-blue-600 dark:text-blue-400" size={20} />
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Upcoming Exams</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardData?.upcomingExams || 0}</p>
                  </div>
                  <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full">
                    <Calendar className="text-green-600 dark:text-green-400" size={20} />
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Eligible Students</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardData?.eligibilityInsights?.eligible || 0}</p>
                  </div>
                  <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full">
                    <UserCheck className="text-green-600 dark:text-green-400" size={20} />
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Ineligible Students</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardData?.eligibilityInsights?.ineligible || 0}</p>
                  </div>
                  <div className="bg-red-100 dark:bg-red-900 p-3 rounded-full">
                    <UserX className="text-red-600 dark:text-red-400" size={20} />
                  </div>
                </div>
              </div>
            </div>

            {/* AI Analytics Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
                    <Brain className="text-white" size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Eligibility Insights</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Eligible Students</span>
                    <span className="text-sm font-medium text-green-600 dark:text-green-400">
                      {dashboardData?.eligibilityInsights?.eligible || 0}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{ 
                        width: `${((dashboardData?.eligibilityInsights?.eligible || 0) / (dashboardData?.totalStudents || 1)) * 100}%` 
                      }}
                    ></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Ineligible Students</span>
                    <span className="text-sm font-medium text-red-600 dark:text-red-400">
                      {dashboardData?.eligibilityInsights?.ineligible || 0}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-red-500 h-2 rounded-full" 
                      style={{ 
                        width: `${((dashboardData?.eligibilityInsights?.ineligible || 0) / (dashboardData?.totalStudents || 1)) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-lg">
                    <BarChart3 className="text-white" size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Attendance Analytics</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Average Attendance</span>
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      {dashboardData?.attendanceAnalytics?.averageAttendance?.toFixed(1) || 0}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: `${dashboardData?.attendanceAnalytics?.averageAttendance || 0}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Low Attendance (&lt;75%)</span>
                    <span className="text-sm font-medium text-red-600 dark:text-red-400">
                      {dashboardData?.attendanceAnalytics?.lowAttendance || 0} students
                    </span>
                  </div>
                  
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="text-yellow-600 dark:text-yellow-400" size={16} />
                      <span className="text-sm text-yellow-800 dark:text-yellow-300">
                        {dashboardData?.attendanceAnalytics?.lowAttendance || 0} students need attention
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activities</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="bg-green-500 p-1 rounded-full">
                    <CheckCircle className="text-white" size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Question Paper Approved</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Data Structures Mid-Semester exam approved</p>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-500">2 hours ago</div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="bg-blue-500 p-1 rounded-full">
                    <FileText className="text-white" size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">New Subject Created</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Advanced Algorithms added to curriculum</p>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-500">1 day ago</div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="bg-yellow-500 p-1 rounded-full">
                    <AlertTriangle className="text-white" size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Attendance Alert</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">5 students below 75% attendance threshold</p>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-500">2 days ago</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Students Tab */}
        {activeTab === 'students' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Student Management</h3>
                <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
                  Add Student
                </button>
              </div>
              
              {students ? (
                <div className="overflow-x-auto">
                  <table className="w-full table-auto">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">Student</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">Roll Number</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">Program</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">CGPA</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">Attendance</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">Eligibility</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((student: any) => (
                        <tr key={student.id} className="border-b border-gray-100 dark:border-gray-700">
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-sm font-medium">
                                  {student.rollNumber?.charAt(0) || 'S'}
                                </span>
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-900 dark:text-white">
                                  Student #{student.id}
                                </div>
                                <div className="text-xs text-gray-600 dark:text-gray-400">
                                  Year {student.year}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{student.rollNumber}</td>
                          <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{student.program}</td>
                          <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{student.cgpa}</td>
                          <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{student.attendance}%</td>
                          <td className="py-3 px-4">
                            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              student.isEligible
                                ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                            }`}>
                              {student.isEligible ? 'Eligible' : 'Ineligible'}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm">
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Users className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No students found.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Subjects Tab */}
        {activeTab === 'subjects' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Subject Management</h3>
                <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
                  Add Subject
                </button>
              </div>
              
              {subjects ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {subjects.map((subject: any) => (
                    <div key={subject.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900 dark:text-white">{subject.name}</h4>
                        <span className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400 px-2 py-1 rounded">
                          {subject.code}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <p>Department: {subject.department}</p>
                        <p>Credits: {subject.credits}</p>
                        <p>Semester: {subject.semester}</p>
                        <p>Program: {subject.program}</p>
                      </div>
                      <div className="mt-4 flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm">
                          Edit
                        </button>
                        <button className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 text-sm">
                          View Syllabus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No subjects found.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Examinations Tab */}
        {activeTab === 'examinations' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Examination Management</h3>
                <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
                  Schedule Exam
                </button>
              </div>
              
              {examinations ? (
                <div className="space-y-4">
                  {examinations.map((exam: any) => (
                    <div key={exam.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 dark:text-white">{exam.title}</h4>
                          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            <p>Type: {exam.type}</p>
                            <p>Date: {new Date(exam.examDate).toLocaleDateString()}</p>
                            <p>Duration: {exam.duration} minutes</p>
                            <p>Total Marks: {exam.totalMarks}</p>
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
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No examinations scheduled.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* AI Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-lg">
                  <Brain className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">AI-Powered Analytics</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Advanced insights for academic administration</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-900 dark:text-blue-400 mb-2">Student Performance Prediction</h4>
                    <p className="text-sm text-blue-800 dark:text-blue-300">
                      AI analysis suggests 85% of students are likely to perform well in upcoming examinations based on attendance and past performance.
                    </p>
                  </div>
                  
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-green-900 dark:text-green-400 mb-2">Eligibility Recommendations</h4>
                    <p className="text-sm text-green-800 dark:text-green-300">
                      15 students with borderline attendance require immediate attention. Consider issuing formal warnings.
                    </p>
                  </div>
                  
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-yellow-900 dark:text-yellow-400 mb-2">Subject Difficulty Analysis</h4>
                    <p className="text-sm text-yellow-800 dark:text-yellow-300">
                      Data Structures has shown 20% higher difficulty rating. Consider reviewing course material and teaching methods.
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-purple-900 dark:text-purple-400 mb-2">Examination Scheduling</h4>
                    <p className="text-sm text-purple-800 dark:text-purple-300">
                      Optimal scheduling suggests spreading exams across 2-week period to reduce student stress and improve performance.
                    </p>
                  </div>
                  
                  <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-indigo-900 dark:text-indigo-400 mb-2">Question Paper Quality</h4>
                    <p className="text-sm text-indigo-800 dark:text-indigo-300">
                      Average question paper complexity is well-balanced. 92% alignment with Bloom's taxonomy across all subjects.
                    </p>
                  </div>
                  
                  <div className="bg-pink-50 dark:bg-pink-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-pink-900 dark:text-pink-400 mb-2">Department Performance</h4>
                    <p className="text-sm text-pink-800 dark:text-pink-300">
                      Computer Science department shows 15% improvement in overall student performance compared to previous semester.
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