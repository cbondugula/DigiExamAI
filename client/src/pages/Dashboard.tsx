import { 
  Calendar,
  Clock,
  Trophy,
  AlertTriangle,
  TrendingUp,
  BookOpen,
  Users,
  CheckCircle
} from 'lucide-react';

const mockData = {
  upcomingExams: [
    {
      id: 1,
      subject: 'Data Structures & Algorithms',
      date: '2024-01-15',
      time: '10:00 AM',
      duration: '3 hours',
      status: 'registered'
    },
    {
      id: 2,
      subject: 'Database Management Systems',
      date: '2024-01-18',
      time: '2:00 PM',
      duration: '2.5 hours',
      status: 'pending_registration'
    },
    {
      id: 3,
      subject: 'Computer Networks',
      date: '2024-01-22',
      time: '9:00 AM',
      duration: '3 hours',
      status: 'registered'
    }
  ],
  recentResults: [
    {
      id: 1,
      subject: 'Operating Systems',
      score: 85,
      grade: 'A',
      date: '2024-01-05',
      maxScore: 100
    },
    {
      id: 2,
      subject: 'Software Engineering',
      score: 78,
      grade: 'B+',
      date: '2024-01-02',
      maxScore: 100
    }
  ],
  stats: {
    totalExams: 12,
    completedExams: 8,
    averageScore: 82.5,
    currentSemester: 'Semester 6'
  }
};

function StatCard({ title, value, subtitle, icon: Icon, color }: any) {
  return (
    <div className="glass-card premium-card floating-card hover:scale-105 transition-all duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</p>
          <p className="text-2xl font-bold medical-heading bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mt-1">{value}</p>
          {subtitle && (
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>
          )}
        </div>
        <div className="medical-icon p-3 rounded-full">
          <Icon className="w-6 h-6 text-blue-600" />
        </div>
      </div>
    </div>
  );
}

function ExamCard({ exam }: any) {
  const isRegistered = exam.status === 'registered';
  
  return (
    <div className="glass-card floating-card hover:scale-102 transition-all duration-300 p-5">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {exam.subject}
          </h3>
          <div className="space-y-2">
            <div className="flex items-center text-gray-600 dark:text-gray-400">
              <Calendar className="w-4 h-4 mr-2" />
              <span className="text-sm">{exam.date}</span>
            </div>
            <div className="flex items-center text-gray-600 dark:text-gray-400">
              <Clock className="w-4 h-4 mr-2" />
              <span className="text-sm">{exam.time} • {exam.duration}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            isRegistered
              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
              : 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
          }`}>
            {isRegistered ? 'Registered' : 'Pending'}
          </span>
          {!isRegistered && (
            <button className="mt-3 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
              Register
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ResultCard({ result }: any) {
  const percentage = (result.score / result.maxScore) * 100;
  
  return (
    <div className="glass-card floating-card hover:scale-102 transition-all duration-300 p-5">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            {result.subject}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{result.date}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              {result.score}
            </span>
            <span className="text-lg text-gray-500">/{result.maxScore}</span>
          </div>
          <div className="flex items-center space-x-2 mt-1">
            <span className={`text-sm font-medium ${
              percentage >= 80 ? 'text-green-600' : 
              percentage >= 60 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {percentage.toFixed(1)}%
            </span>
            <span className="text-lg font-bold text-blue-600">{result.grade}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Dashboard() {
  return (
    <div className="medical-gradient-bg min-h-screen">
      <div className="max-w-7xl mx-auto space-y-8 p-6">
        {/* Header */}
        <div className="glass-card p-8">
          <h1 className="text-4xl font-bold medical-heading bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
            MediExam Pro Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-3 text-lg">
            Welcome back! Here's your examination overview for {mockData.stats.currentSemester}
          </p>
        </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Exams"
          value={mockData.stats.totalExams}
          subtitle="This semester"
          icon={BookOpen}
          color="#3B82F6"
        />
        <StatCard
          title="Completed"
          value={mockData.stats.completedExams}
          subtitle={`${mockData.stats.totalExams - mockData.stats.completedExams} remaining`}
          icon={CheckCircle}
          color="#10B981"
        />
        <StatCard
          title="Average Score"
          value={`${mockData.stats.averageScore}%`}
          subtitle="Overall performance"
          icon={TrendingUp}
          color="#F59E0B"
        />
        <StatCard
          title="Current Grade"
          value="A-"
          subtitle="This semester"
          icon={Trophy}
          color="#8B5CF6"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Exams */}
        <div className="glass-card premium-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold medical-heading bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Upcoming Medical Examinations
            </h2>
            <div className="medical-icon p-2 rounded-full">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <div className="space-y-4">
            {mockData.upcomingExams.map((exam) => (
              <ExamCard key={exam.id} exam={exam} />
            ))}
          </div>
          <button className="w-full mt-4 px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
            View All Exams
          </button>
        </div>

        {/* Recent Results */}
        <div className="glass-card premium-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold medical-heading bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Clinical Assessment Results
            </h2>
            <div className="medical-icon p-2 rounded-full">
              <Trophy className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div className="space-y-4">
            {mockData.recentResults.map((result) => (
              <ResultCard key={result.id} result={result} />
            ))}
          </div>
          <button className="w-full mt-4 px-4 py-2 text-green-600 border border-green-600 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors">
            View All Results
          </button>
        </div>
      </div>

        {/* Quick Actions */}
        <div className="glass-card premium-card p-6">
          <h2 className="text-xl font-bold medical-heading bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent mb-6">
            Medical Platform Actions
          </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors group">
            <Users className="w-8 h-8 text-gray-400 group-hover:text-blue-500 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-blue-500">
              Register for Exam
            </p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors group">
            <BookOpen className="w-8 h-8 text-gray-400 group-hover:text-green-500 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-green-500">
              Download Hall Ticket
            </p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors group">
            <AlertTriangle className="w-8 h-8 text-gray-400 group-hover:text-purple-500 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-purple-500">
              Report Issue
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}