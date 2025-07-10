import React, { useState } from 'react';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  FileText, 
  Users, 
  CheckCircle,
  AlertCircle,
  Download,
  Upload,
  Settings,
  Eye,
  Edit,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Stethoscope,
  GraduationCap,
  Award,
  Shield
} from 'lucide-react';

const ExamCard = ({ exam, onEdit, onView }: any) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'status-pending';
      case 'active': return 'status-active';
      case 'completed': return 'status-completed';
      default: return 'status-error';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'theory': return FileText;
      case 'practical': return Stethoscope;
      case 'osce': return Award;
      case 'viva': return Users;
      default: return BookOpen;
    }
  };

  const TypeIcon = getTypeIcon(exam.type);

  return (
    <div className="exam-card-gradient rounded-xl p-6 border border-white/20 floating-card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <div className="exam-primary-gradient p-3 rounded-xl shadow-lg">
            <TypeIcon className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">{exam.subject}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">{exam.program} - Year {exam.year}</p>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-2 ${getStatusColor(exam.status)}`}>
              {exam.status}
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => onView(exam.id)}
            className="p-2 rounded-lg hover:bg-white/20 dark:hover:bg-slate-700/50 exam-transition"
          >
            <Eye className="h-4 w-4 text-slate-600 dark:text-slate-400" />
          </button>
          <button 
            onClick={() => onEdit(exam.id)}
            className="p-2 rounded-lg hover:bg-white/20 dark:hover:bg-slate-700/50 exam-transition"
          >
            <Edit className="h-4 w-4 text-slate-600 dark:text-slate-400" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Exam Type</p>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200 capitalize">{exam.type}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Duration</p>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{exam.duration} minutes</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Date & Time</p>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{exam.dateTime}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Registered</p>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{exam.registeredStudents} students</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Question Papers</p>
        <div className="flex flex-wrap gap-2">
          {exam.questionPapers.map((paper: string, index: number) => (
            <span
              key={index}
              className="px-2 py-1 text-xs rounded-lg bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
            >
              {paper}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Exam Code: {exam.examCode}
        </div>
        <div className="flex space-x-2">
          <button className="exam-primary-gradient text-white px-3 py-1 rounded-lg text-xs font-medium exam-transition hover:shadow-lg">
            Generate Hall Tickets
          </button>
        </div>
      </div>
    </div>
  );
};

const QuestionPaperCard = ({ paper, onSelect }: any) => {
  return (
    <div className="exam-card-gradient rounded-xl p-4 border border-white/20 floating-card">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-3">
            <div className="exam-success-gradient p-2 rounded-lg shadow-lg">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <div>
              <h4 className="font-medium text-slate-800 dark:text-slate-100">{paper.title}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">{paper.subject}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-slate-500 dark:text-slate-400">Questions:</span>
              <span className="ml-1 font-medium text-slate-800 dark:text-slate-200">{paper.questionCount}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Marks:</span>
              <span className="ml-1 font-medium text-slate-800 dark:text-slate-200">{paper.totalMarks}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Created:</span>
              <span className="ml-1 font-medium text-slate-800 dark:text-slate-200">{paper.createdDate}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Version:</span>
              <span className="ml-1 font-medium text-slate-800 dark:text-slate-200">{paper.version}</span>
            </div>
          </div>
        </div>
        
        <button 
          onClick={() => onSelect(paper.id)}
          className="exam-primary-gradient text-white px-3 py-1 rounded-lg text-xs font-medium exam-transition hover:shadow-lg"
        >
          Select
        </button>
      </div>
    </div>
  );
};

export function CoEDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [activeTab, setActiveTab] = useState('examinations');

  // Mock data for medical examination management
  const examinations = [
    {
      id: 1, examCode: 'MBBS-ANAT-2025-001', subject: 'Human Anatomy', program: 'MBBS', year: 1,
      type: 'theory', status: 'scheduled', duration: 180, dateTime: '2025-01-15 09:00',
      registeredStudents: 45, questionPapers: ['Set A', 'Set B', 'Set C']
    },
    {
      id: 2, examCode: 'BDS-PHYS-2025-002', subject: 'Physiology', program: 'BDS', year: 2,
      type: 'practical', status: 'active', duration: 120, dateTime: '2025-01-12 14:00',
      registeredStudents: 38, questionPapers: ['Practical A', 'Practical B']
    },
    {
      id: 3, examCode: 'NURS-PHARM-2025-003', subject: 'Pharmacology', program: 'Nursing', year: 3,
      type: 'osce', status: 'completed', duration: 90, dateTime: '2025-01-10 10:00',
      registeredStudents: 52, questionPapers: ['OSCE Stations 1-10']
    },
    {
      id: 4, examCode: 'PHARM-MED-2025-004', subject: 'Medicinal Chemistry', program: 'Pharmacy', year: 4,
      type: 'viva', status: 'scheduled', duration: 60, dateTime: '2025-01-18 11:00',
      registeredStudents: 28, questionPapers: ['Viva Questions Bank']
    }
  ];

  const questionPapers = [
    {
      id: 1, title: 'Anatomy Theory Paper A', subject: 'Human Anatomy',
      questionCount: 50, totalMarks: 100, createdDate: '2025-01-05', version: 'v2.1'
    },
    {
      id: 2, title: 'Pharmacology OSCE Stations', subject: 'Pharmacology',
      questionCount: 12, totalMarks: 60, createdDate: '2025-01-03', version: 'v1.5'
    },
    {
      id: 3, title: 'Clinical Skills Assessment', subject: 'Medicine',
      questionCount: 20, totalMarks: 80, createdDate: '2025-01-01', version: 'v3.0'
    }
  ];

  const stats = {
    totalExams: examinations.length,
    activeExams: examinations.filter(e => e.status === 'active').length,
    scheduledExams: examinations.filter(e => e.status === 'scheduled').length,
    completedExams: examinations.filter(e => e.status === 'completed').length
  };

  const filteredExaminations = examinations.filter(exam => 
    exam.subject.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterStatus === 'all' || exam.status === filterStatus)
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold exam-heading flex items-center">
            <BookOpen className="h-8 w-8 mr-3 text-blue-600" />
            Controller of Examinations
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            Medical examination scheduling and question paper management
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="exam-success-gradient text-white px-6 py-3 rounded-xl font-medium exam-transition hover:shadow-lg flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            New Examination
          </button>
          <button className="exam-primary-gradient text-white px-6 py-3 rounded-xl font-medium exam-transition hover:shadow-lg flex items-center">
            <Upload className="h-4 w-4 mr-2" />
            Upload Q.P.
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="exam-card-gradient rounded-xl p-6 border border-white/20 floating-card">
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Examinations</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{stats.totalExams}</p>
            </div>
          </div>
        </div>
        <div className="exam-card-gradient rounded-xl p-6 border border-white/20 floating-card">
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 shadow-lg">
              <Clock className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Exams</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{stats.activeExams}</p>
            </div>
          </div>
        </div>
        <div className="exam-card-gradient rounded-xl p-6 border border-white/20 floating-card">
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 shadow-lg">
              <AlertCircle className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Scheduled</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{stats.scheduledExams}</p>
            </div>
          </div>
        </div>
        <div className="exam-card-gradient rounded-xl p-6 border border-white/20 floating-card">
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-violet-600 shadow-lg">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Completed</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{stats.completedExams}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="exam-card-gradient rounded-xl p-2 border border-white/20">
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveTab('examinations')}
            className={`px-6 py-3 rounded-lg font-medium exam-transition ${
              activeTab === 'examinations' 
                ? 'exam-primary-gradient text-white shadow-lg' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-700/50'
            }`}
          >
            Medical Examinations
          </button>
          <button
            onClick={() => setActiveTab('questions')}
            className={`px-6 py-3 rounded-lg font-medium exam-transition ${
              activeTab === 'questions' 
                ? 'exam-primary-gradient text-white shadow-lg' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-700/50'
            }`}
          >
            Question Papers
          </button>
        </div>
      </div>

      {activeTab === 'examinations' && (
        <>
          {/* Filters */}
          <div className="exam-card-gradient rounded-xl p-6 border border-white/20">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search medical subjects..."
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
                    <option value="scheduled">Scheduled</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400">
                {filteredExaminations.length} medical examinations
              </div>
            </div>
          </div>

          {/* Examinations Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredExaminations.map(exam => (
              <ExamCard
                key={exam.id}
                exam={exam}
                onEdit={(id: number) => console.log('Edit exam:', id)}
                onView={(id: number) => console.log('View exam:', id)}
              />
            ))}
          </div>
        </>
      )}

      {activeTab === 'questions' && (
        <div className="space-y-6">
          <div className="exam-card-gradient rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4 flex items-center">
              <FileText className="h-5 w-5 mr-2 text-blue-500" />
              Medical Question Paper Bank
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {questionPapers.map(paper => (
                <QuestionPaperCard
                  key={paper.id}
                  paper={paper}
                  onSelect={(id: number) => console.log('Select paper:', id)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}