import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Users, 
  CheckCircle, 
  AlertTriangle, 
  UserCheck,
  Calendar,
  TrendingUp,
  FileCheck,
  Clock,
  Search,
  Filter,
  Download,
  Shield,
  Award,
  Eye,
  RefreshCw
} from 'lucide-react';

const StudentCard = ({ student, onApprove }: any) => {
  const getStatusColor = (isEligible: boolean, attendance: number) => {
    if (isEligible && attendance >= 75) return 'status-active';
    if (attendance >= 75) return 'status-pending';
    return 'status-error';
  };

  const getStatusText = (isEligible: boolean, attendance: number) => {
    if (isEligible && attendance >= 75) return 'Approved';
    if (attendance >= 75) return 'Pending';
    return 'Ineligible';
  };

  return (
    <div className="exam-card-gradient rounded-xl p-6 border border-white/20 floating-card">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 exam-primary-gradient rounded-full flex items-center justify-center text-white font-semibold">
              {student.fullName.charAt(0)}
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-100">{student.fullName}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{student.rollNumber}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Program</p>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{student.program}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Year</p>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Year {student.year}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Attendance</p>
              <p className={`text-sm font-medium ${student.attendance >= 75 ? 'text-green-600' : 'text-red-600'}`}>
                {student.attendance}%
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Fees Status</p>
              <p className={`text-sm font-medium ${student.feesStatus === 'paid' ? 'text-green-600' : 'text-red-600'}`}>
                {student.feesStatus}
              </p>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">No Dues Status</p>
            <div className="flex space-x-2">
              {Object.entries(student.noDuesStatus).map(([key, status]) => (
                <span
                  key={key}
                  className={`px-2 py-1 text-xs rounded-full ${
                    status ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                    'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                  }`}
                >
                  {key}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-end space-y-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(student.isEligible, student.attendance)}`}>
            {getStatusText(student.isEligible, student.attendance)}
          </span>
          
          {!student.isEligible && student.attendance >= 75 && student.feesStatus === 'paid' && (
            <button
              onClick={() => onApprove(student.id)}
              className="exam-success-gradient text-white px-4 py-2 rounded-lg text-sm font-medium exam-transition hover:shadow-lg"
            >
              Approve
            </button>
          )}
          
          <button className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 exam-transition">
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, subtitle, icon: Icon, color = 'blue' }: any) => {
  const colorClasses = {
    blue: 'from-blue-500 to-indigo-600',
    green: 'from-emerald-500 to-green-600',
    orange: 'from-orange-500 to-amber-600',
    purple: 'from-purple-500 to-violet-600'
  };

  return (
    <div className="exam-card-gradient rounded-xl p-6 border border-white/20 floating-card">
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-xl bg-gradient-to-r ${colorClasses[color]} shadow-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{value}</p>
          {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
};

export function DeanDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterProgram, setFilterProgram] = useState('all');
  
  // Mock data - replace with real API call
  const students = [
    {
      id: 1, rollNumber: 'MBBS2025001', fullName: 'Aarti Sharma', program: 'MBBS', year: 2, semester: 4,
      attendance: 85, feesStatus: 'paid', isEligible: true,
      noDuesStatus: { library: true, hostel: true, fees: true, laboratory: true }
    },
    {
      id: 2, rollNumber: 'BDS2025002', fullName: 'Rohit Kumar', program: 'BDS', year: 3, semester: 6,
      attendance: 72, feesStatus: 'pending', isEligible: false,
      noDuesStatus: { library: true, hostel: false, fees: false, laboratory: true }
    },
    {
      id: 3, rollNumber: 'NURS2025003', fullName: 'Priya Singh', program: 'Nursing', year: 1, semester: 2,
      attendance: 90, feesStatus: 'paid', isEligible: true,
      noDuesStatus: { library: true, hostel: true, fees: true, laboratory: true }
    },
    {
      id: 4, rollNumber: 'PHARM2025004', fullName: 'Vikash Patel', program: 'Pharmacy', year: 4, semester: 8,
      attendance: 78, feesStatus: 'paid', isEligible: false,
      noDuesStatus: { library: true, hostel: true, fees: true, laboratory: true }
    },
    {
      id: 5, rollNumber: 'AHS2025005', fullName: 'Meera Gupta', program: 'Allied Health', year: 2, semester: 4,
      attendance: 88, feesStatus: 'paid', isEligible: true,
      noDuesStatus: { library: true, hostel: true, fees: true, laboratory: true }
    },
    {
      id: 6, rollNumber: 'MPH2025006', fullName: 'Arjun Reddy', program: 'Public Health', year: 1, semester: 2,
      attendance: 92, feesStatus: 'paid', isEligible: true,
      noDuesStatus: { library: true, hostel: true, fees: true, laboratory: true }
    }
  ];

  const stats = {
    totalStudents: students.length,
    eligibleStudents: students.filter(s => s.attendance >= 75 && s.feesStatus === 'paid').length,
    pendingApprovals: students.filter(s => !s.isEligible && s.attendance >= 75 && s.feesStatus === 'paid').length,
    averageAttendance: Math.round(students.reduce((sum, s) => sum + s.attendance, 0) / students.length)
  };

  const handleApproveStudent = (studentId: number) => {
    console.log('Approving student:', studentId);
  };

  const filteredStudents = students.filter(student => 
    student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterProgram === 'all' || student.program === filterProgram)
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold exam-heading flex items-center">
            <Shield className="h-8 w-8 mr-3 text-blue-600" />
            Dean Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            Student eligibility verification and attendance management
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="exam-primary-gradient text-white px-6 py-3 rounded-xl font-medium exam-transition hover:shadow-lg flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </button>
          <button className="exam-card-gradient text-slate-700 dark:text-slate-300 px-6 py-3 rounded-xl font-medium exam-transition hover:shadow-lg border border-white/20 flex items-center">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={stats.totalStudents}
          subtitle="Active enrollments"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Eligible Students"
          value={stats.eligibleStudents}
          subtitle="≥75% attendance + paid fees"
          icon={CheckCircle}
          color="green"
        />
        <StatCard
          title="Pending Approvals"
          value={stats.pendingApprovals}
          subtitle="Awaiting dean approval"
          icon={Clock}
          color="orange"
        />
        <StatCard
          title="Average Attendance"
          value={`${stats.averageAttendance}%`}
          subtitle="Overall performance"
          icon={TrendingUp}
          color="purple"
        />
      </div>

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
                value={filterProgram}
                onChange={(e) => setFilterProgram(e.target.value)}
                className="pl-10 pr-8 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent exam-transition"
              >
                <option value="all">All Programs</option>
                <option value="MBBS">MBBS (Medical)</option>
                <option value="BDS">BDS (Dental)</option>
                <option value="Nursing">B.Sc Nursing</option>
                <option value="Pharmacy">B.Pharm/PharmD</option>
                <option value="Allied Health">Allied Health Sciences</option>
                <option value="Public Health">MPH (Public Health)</option>
              </select>
            </div>
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">
            Showing {filteredStudents.length} of {students.length} students
          </div>
        </div>
      </div>

      {/* Students Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredStudents.map(student => (
          <StudentCard
            key={student.id}
            student={student}
            onApprove={handleApproveStudent}
          />
        ))}
      </div>

      {/* Bulk Actions */}
      <div className="exam-card-gradient rounded-xl p-6 border border-white/20">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4 flex items-center">
          <FileCheck className="h-5 w-5 mr-2 text-blue-500" />
          Bulk Actions
        </h3>
        <div className="flex flex-wrap gap-4">
          <button className="exam-success-gradient text-white px-4 py-2 rounded-lg font-medium exam-transition hover:shadow-lg">
            Approve All Eligible
          </button>
          <button className="exam-warning-gradient text-white px-4 py-2 rounded-lg font-medium exam-transition hover:shadow-lg">
            Send Reminders
          </button>
          <button className="exam-card-gradient text-slate-700 dark:text-slate-300 px-4 py-2 rounded-lg font-medium exam-transition hover:shadow-lg border border-white/20">
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
}