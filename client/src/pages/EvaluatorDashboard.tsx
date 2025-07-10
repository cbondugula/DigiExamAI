import React, { useState } from 'react';
import { 
  Award, 
  FileText, 
  Users, 
  CheckCircle,
  Clock,
  Eye,
  Download,
  Upload,
  Search,
  Filter,
  Star,
  AlertTriangle,
  BarChart3,
  Fingerprint,
  Camera,
  Shield,
  Target,
  TrendingUp,
  Brain
} from 'lucide-react';

const AnswerScriptCard = ({ script, onEvaluate }: any) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'evaluated': return 'status-completed';
      case 'verified': return 'status-active';
      default: return 'status-error';
    }
  };

  const getDifficultyColor = (level: string) => {
    switch (level) {
      case 'easy': return 'text-green-600';
      case 'medium': return 'text-orange-600';
      case 'hard': return 'text-red-600';
      default: return 'text-slate-600';
    }
  };

  return (
    <div className="exam-card-gradient rounded-xl p-6 border border-white/20 floating-card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <div className="exam-primary-gradient p-3 rounded-xl shadow-lg">
            <FileText className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">{script.studentName}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">{script.rollNumber}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{script.subject} - {script.examType}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(script.status)}`}>
          {script.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Program</p>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{script.program}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Exam Date</p>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{script.examDate}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Marks</p>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{script.totalMarks}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Difficulty</p>
          <p className={`text-sm font-medium capitalize ${getDifficultyColor(script.difficulty)}`}>
            {script.difficulty}
          </p>
        </div>
      </div>

      {script.status === 'evaluated' && (
        <div className="mb-4 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-800 dark:text-blue-300">Evaluation Complete</p>
              <p className="text-xs text-blue-600 dark:text-blue-400">Score: {script.obtainedMarks}/{script.totalMarks}</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                <Brain className="h-4 w-4 text-blue-600 mr-1" />
                <span className="text-xs text-blue-600">AI Match: {script.aiConfidence}%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <div className="flex items-center space-x-2">
          <Fingerprint className="h-4 w-4 text-slate-500" />
          <span className="text-xs text-slate-500 dark:text-slate-400">Biometric: Verified</span>
        </div>
        <div className="flex space-x-2">
          <button className="p-2 rounded-lg hover:bg-white/20 dark:hover:bg-slate-700/50 exam-transition">
            <Eye className="h-4 w-4 text-slate-600 dark:text-slate-400" />
          </button>
          {script.status === 'pending' && (
            <button 
              onClick={() => onEvaluate(script.id)}
              className="exam-primary-gradient text-white px-4 py-2 rounded-lg text-sm font-medium exam-transition hover:shadow-lg"
            >
              Evaluate
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const EvaluationMetricsCard = ({ title, value, subtitle, icon: Icon, color = 'blue', trend }: any) => {
  const colorClasses = {
    blue: 'from-blue-500 to-indigo-600',
    green: 'from-emerald-500 to-green-600',
    purple: 'from-purple-500 to-violet-600',
    orange: 'from-orange-500 to-amber-600'
  };

  return (
    <div className="exam-card-gradient rounded-xl p-6 border border-white/20 floating-card">
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-xl bg-gradient-to-r ${colorClasses[color]} shadow-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{value}</p>
          {subtitle && (
            <div className="flex items-center mt-1">
              {trend && <TrendingUp className="h-3 w-3 text-green-500 mr-1" />}
              <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const AIAnalysisCard = ({ analysis }: any) => {
  return (
    <div className="exam-card-gradient rounded-xl p-6 border border-white/20 floating-card">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4 flex items-center">
        <Brain className="h-5 w-5 mr-2 text-purple-500" />
        AI Evaluation Analysis
      </h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20">
          <div>
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Accuracy Match</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Human vs AI evaluation</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-purple-600">{analysis.accuracyMatch}%</p>
            <p className="text-xs text-green-600">+2.3% this week</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
            <p className="text-lg font-bold text-blue-600">{analysis.avgEvaluationTime}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Avg. Time per Script</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
            <p className="text-lg font-bold text-green-600">{analysis.qualityScore}/10</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Quality Score</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-2">Subject Performance</p>
          <div className="space-y-2">
            {analysis.subjectPerformance.map((subject: any, index: number) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-xs text-slate-600 dark:text-slate-400">{subject.name}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 h-2 bg-slate-200 dark:bg-slate-700 rounded-full">
                    <div 
                      className="h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                      style={{ width: `${subject.accuracy}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-medium text-slate-800 dark:text-slate-200">{subject.accuracy}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export function EvaluatorDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterProgram, setFilterProgram] = useState('all');

  // Mock data for medical evaluation
  const answerScripts = [
    {
      id: 1, studentName: 'Aarti Sharma', rollNumber: 'MBBS2025001', subject: 'Anatomy',
      program: 'MBBS', examType: 'Theory', examDate: '2025-01-10', totalMarks: 100,
      obtainedMarks: 85, status: 'evaluated', difficulty: 'medium', aiConfidence: 94
    },
    {
      id: 2, studentName: 'Rohit Kumar', rollNumber: 'BDS2025002', subject: 'Oral Pathology',
      program: 'BDS', examType: 'Practical', examDate: '2025-01-12', totalMarks: 80,
      obtainedMarks: null, status: 'pending', difficulty: 'hard', aiConfidence: null
    },
    {
      id: 3, studentName: 'Priya Singh', rollNumber: 'NURS2025003', subject: 'Pharmacology',
      program: 'Nursing', examType: 'OSCE', examDate: '2025-01-08', totalMarks: 60,
      obtainedMarks: 52, status: 'verified', difficulty: 'medium', aiConfidence: 96
    },
    {
      id: 4, studentName: 'Vikash Patel', rollNumber: 'PHARM2025004', subject: 'Medicinal Chemistry',
      program: 'Pharmacy', examType: 'Theory', examDate: '2025-01-11', totalMarks: 100,
      obtainedMarks: 78, status: 'evaluated', difficulty: 'easy', aiConfidence: 92
    }
  ];

  const stats = {
    totalScripts: answerScripts.length,
    pendingEvaluation: answerScripts.filter(s => s.status === 'pending').length,
    evaluatedToday: answerScripts.filter(s => s.status === 'evaluated').length,
    averageScore: Math.round(answerScripts.filter(s => s.obtainedMarks).reduce((sum, s) => sum + (s.obtainedMarks / s.totalMarks * 100), 0) / answerScripts.filter(s => s.obtainedMarks).length)
  };

  const aiAnalysis = {
    accuracyMatch: 94.5,
    avgEvaluationTime: '12 min',
    qualityScore: 9.2,
    subjectPerformance: [
      { name: 'Anatomy', accuracy: 96 },
      { name: 'Physiology', accuracy: 94 },
      { name: 'Pharmacology', accuracy: 92 },
      { name: 'Pathology', accuracy: 95 }
    ]
  };

  const filteredScripts = answerScripts.filter(script => 
    script.studentName.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterStatus === 'all' || script.status === filterStatus) &&
    (filterProgram === 'all' || script.program === filterProgram)
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold exam-heading flex items-center">
            <Award className="h-8 w-8 mr-3 text-blue-600" />
            Medical Evaluator Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            AI-assisted medical examination evaluation with biometric verification
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="exam-success-gradient text-white px-6 py-3 rounded-xl font-medium exam-transition hover:shadow-lg flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Export Results
          </button>
          <button className="exam-primary-gradient text-white px-6 py-3 rounded-xl font-medium exam-transition hover:shadow-lg flex items-center">
            <BarChart3 className="h-4 w-4 mr-2" />
            Analytics
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <EvaluationMetricsCard
          title="Total Scripts"
          value={stats.totalScripts}
          subtitle="This semester"
          icon={FileText}
          color="blue"
        />
        <EvaluationMetricsCard
          title="Pending Evaluation"
          value={stats.pendingEvaluation}
          subtitle="Awaiting review"
          icon={Clock}
          color="orange"
        />
        <EvaluationMetricsCard
          title="Evaluated Today"
          value={stats.evaluatedToday}
          subtitle="Completed assessments"
          icon={CheckCircle}
          color="green"
        />
        <EvaluationMetricsCard
          title="Average Score"
          value={`${stats.averageScore}%`}
          subtitle="+5.2% improvement"
          icon={Target}
          color="purple"
          trend={true}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Answer Scripts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Filters */}
          <div className="exam-card-gradient rounded-xl p-6 border border-white/20">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent exam-transition"
                  />
                </div>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="pl-10 pr-8 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent exam-transition"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="evaluated">Evaluated</option>
                    <option value="verified">Verified</option>
                  </select>
                </div>
                <div className="relative">
                  <select
                    value={filterProgram}
                    onChange={(e) => setFilterProgram(e.target.value)}
                    className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent exam-transition"
                  >
                    <option value="all">All Programs</option>
                    <option value="MBBS">MBBS</option>
                    <option value="BDS">BDS</option>
                    <option value="Nursing">Nursing</option>
                    <option value="Pharmacy">Pharmacy</option>
                  </select>
                </div>
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400">
                {filteredScripts.length} medical scripts
              </div>
            </div>
          </div>

          {/* Scripts Grid */}
          <div className="space-y-6">
            {filteredScripts.map(script => (
              <AnswerScriptCard
                key={script.id}
                script={script}
                onEvaluate={(id: number) => console.log('Evaluate script:', id)}
              />
            ))}
          </div>
        </div>

        {/* AI Analysis Sidebar */}
        <div className="lg:col-span-1">
          <AIAnalysisCard analysis={aiAnalysis} />
        </div>
      </div>

      {/* Evaluation Guidelines */}
      <div className="exam-card-gradient rounded-xl p-6 border border-white/20">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4 flex items-center">
          <Shield className="h-5 w-5 mr-2 text-green-500" />
          Medical Evaluation Guidelines
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-slate-800 dark:text-slate-200 mb-2">MBBS/BDS Programs</h4>
            <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
              <li>• Dual evaluation mandatory for clinical subjects</li>
              <li>• Biometric verification required</li>
              <li>• AI assistance for objective questions</li>
              <li>• Minimum 85% accuracy threshold</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-slate-800 dark:text-slate-200 mb-2">Other Programs</h4>
            <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
              <li>• Single evaluator sufficient</li>
              <li>• AI-assisted scoring available</li>
              <li>• Standard evaluation criteria</li>
              <li>• Quality assurance protocols</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}