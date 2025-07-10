import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import {
  Stethoscope,
  Activity,
  Users,
  Calendar,
  BookOpen,
  Award,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  Brain,
  Heart,
  GraduationCap,
  Shield,
  BarChart3,
  Zap,
  Bell,
  Star,
  Target,
  Briefcase,
  FileText,
  UserCheck,
  PlusCircle
} from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, trend, color, sublabel }: any) => (
  <div className="premium-card p-6 floating-card group cursor-pointer">
    <div className="flex items-center justify-between mb-4">
      <div className={`medical-icon rounded-xl p-3 ${color}`}>
        <Icon className="h-6 w-6" />
      </div>
      {trend && (
        <div className="flex items-center space-x-1 text-green-600">
          <TrendingUp className="h-4 w-4" />
          <span className="text-sm font-medium">+{trend}%</span>
        </div>
      )}
    </div>
    <div className="space-y-1">
      <h3 className="medical-heading text-2xl font-bold">{value}</h3>
      <p className="text-slate-600 font-medium">{label}</p>
      {sublabel && (
        <p className="text-slate-500 text-sm">{sublabel}</p>
      )}
    </div>
  </div>
);

const ExamCard = ({ exam, status, time, students, type }: any) => {
  const statusColors = {
    active: 'status-online',
    pending: 'status-pending',
    completed: 'medical-primary-gradient'
  };

  return (
    <div className="premium-card p-6 floating-card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="medical-icon rounded-xl p-3">
            <BookOpen className="h-5 w-5 text-blue-500" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-800">{exam}</h4>
            <p className="text-slate-500 text-sm">{type}</p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[status as keyof typeof statusColors]}`}>
          {status.toUpperCase()}
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600">Time Remaining</span>
          <span className="font-semibold text-slate-800">{time}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600">Students</span>
          <span className="font-semibold text-slate-800">{students}</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2">
          <div className="medical-primary-gradient rounded-full h-2" style={{ width: '75%' }}></div>
        </div>
      </div>
    </div>
  );
};

const NotificationCard = ({ type, message, time, priority }: any) => {
  const icons = {
    exam: Calendar,
    alert: AlertCircle,
    success: CheckCircle,
    info: Bell
  };
  
  const colors = {
    high: 'border-red-200 bg-red-50',
    medium: 'border-yellow-200 bg-yellow-50',
    low: 'border-blue-200 bg-blue-50'
  };

  const Icon = icons[type as keyof typeof icons];

  return (
    <div className={`premium-card p-4 border ${colors[priority as keyof typeof colors]}`}>
      <div className="flex items-start space-x-3">
        <div className="medical-icon rounded-lg p-2">
          <Icon className="h-4 w-4 text-slate-600" />
        </div>
        <div className="flex-1">
          <p className="text-slate-800 font-medium text-sm">{message}</p>
          <p className="text-slate-500 text-xs mt-1">{time}</p>
        </div>
      </div>
    </div>
  );
};

export function PremiumDashboard() {
  const { user } = useAuth();
  const [selectedProgram, setSelectedProgram] = useState('all');

  const stats = [
    {
      icon: GraduationCap,
      label: 'Active Students',
      value: '1,247',
      trend: 12,
      color: 'text-blue-500',
      sublabel: 'Across all programs'
    },
    {
      icon: Calendar,
      label: 'Ongoing Exams',
      value: '24',
      trend: 8,
      color: 'text-green-500',
      sublabel: 'Multiple departments'
    },
    {
      icon: Brain,
      label: 'AI Evaluations',
      value: '156',
      trend: 15,
      color: 'text-purple-500',
      sublabel: 'Completed today'
    },
    {
      icon: Award,
      label: 'Success Rate',
      value: '94.5%',
      trend: 3,
      color: 'text-emerald-500',
      sublabel: 'Above target'
    }
  ];

  const recentExams = [
    {
      exam: 'Pathology Final Exam',
      status: 'active',
      time: '2h 45m',
      students: 145,
      type: 'MBBS Year 3'
    },
    {
      exam: 'Clinical Skills Assessment',
      status: 'pending',
      time: '4h 30m',
      students: 89,
      type: 'BDS Year 4'
    },
    {
      exam: 'Pharmacology MCQ',
      status: 'completed',
      time: 'Completed',
      students: 67,
      type: 'Pharmacy'
    }
  ];

  const notifications = [
    {
      type: 'exam',
      message: 'New examination scheduled for Anatomy - MBBS Year 1',
      time: '5 minutes ago',
      priority: 'high'
    },
    {
      type: 'alert',
      message: 'Proctoring system detected anomaly in Room 204',
      time: '12 minutes ago',
      priority: 'high'
    },
    {
      type: 'success',
      message: 'AI evaluation completed for 45 answer scripts',
      time: '1 hour ago',
      priority: 'medium'
    },
    {
      type: 'info',
      message: 'System maintenance scheduled for tonight 2:00 AM',
      time: '2 hours ago',
      priority: 'low'
    }
  ];

  const programs = [
    { id: 'all', name: 'All Programs', icon: GraduationCap },
    { id: 'mbbs', name: 'MBBS', icon: Heart },
    { id: 'bds', name: 'BDS', icon: Activity },
    { id: 'nursing', name: 'Nursing', icon: Users },
    { id: 'pharmacy', name: 'Pharmacy', icon: Brain }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="premium-card p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="medical-heading text-4xl font-bold mb-2">
              Welcome back, {user?.fullName || user?.username}
            </h1>
            <p className="text-slate-600 text-lg">
              Medical Examination Management Dashboard
            </p>
            <div className="flex items-center mt-4 space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 status-online rounded-full"></div>
                <span className="text-sm text-slate-600">System Online</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-green-500" />
                <span className="text-sm text-slate-600">Secure Connection</span>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-4">
            <button className="medical-button text-white px-6 py-3 rounded-xl font-semibold flex items-center space-x-2">
              <PlusCircle className="h-5 w-5" />
              <span>New Examination</span>
            </button>
            <button className="premium-card px-6 py-3 rounded-xl font-semibold flex items-center space-x-2 hover:scale-105 transition-transform">
              <FileText className="h-5 w-5 text-slate-600" />
              <span>Generate Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Program Filter */}
      <div className="premium-card p-6">
        <h3 className="font-semibold text-slate-800 mb-4">Program Overview</h3>
        <div className="flex space-x-3">
          {programs.map((program) => (
            <button
              key={program.id}
              onClick={() => setSelectedProgram(program.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all ${
                selectedProgram === program.id
                  ? 'medical-primary-gradient text-white'
                  : 'glass-card text-slate-600 hover:scale-105'
              }`}
            >
              <program.icon className="h-4 w-4" />
              <span>{program.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Examinations */}
        <div className="lg:col-span-2 space-y-6">
          <div className="premium-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="medical-heading text-xl font-semibold">Recent Examinations</h3>
              <button className="text-blue-500 hover:text-blue-600 font-medium text-sm">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {recentExams.map((exam, index) => (
                <ExamCard key={index} {...exam} />
              ))}
            </div>
          </div>

          {/* Performance Analytics */}
          <div className="premium-card p-6">
            <h3 className="medical-heading text-xl font-semibold mb-6">Performance Analytics</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Evaluation Accuracy</span>
                  <span className="font-semibold text-green-600">98.7%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="medical-success-gradient rounded-full h-2" style={{ width: '98.7%' }}></div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Student Satisfaction</span>
                  <span className="font-semibold text-blue-600">95.2%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="medical-primary-gradient rounded-full h-2" style={{ width: '95.2%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications & Quick Actions */}
        <div className="space-y-6">
          <div className="premium-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="medical-heading text-xl font-semibold">Notifications</h3>
              <div className="flex items-center space-x-1">
                <Bell className="h-4 w-4 text-slate-500" />
                <span className="text-sm font-medium text-slate-600">4 New</span>
              </div>
            </div>
            <div className="space-y-3">
              {notifications.map((notification, index) => (
                <NotificationCard key={index} {...notification} />
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="premium-card p-6">
            <h3 className="medical-heading text-xl font-semibold mb-6">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full glass-card p-4 rounded-xl hover:scale-105 transition-transform flex items-center space-x-3">
                <UserCheck className="h-5 w-5 text-blue-500" />
                <span className="font-medium text-slate-800">Verify Students</span>
              </button>
              <button className="w-full glass-card p-4 rounded-xl hover:scale-105 transition-transform flex items-center space-x-3">
                <BarChart3 className="h-5 w-5 text-green-500" />
                <span className="font-medium text-slate-800">View Analytics</span>
              </button>
              <button className="w-full glass-card p-4 rounded-xl hover:scale-105 transition-transform flex items-center space-x-3">
                <Briefcase className="h-5 w-5 text-purple-500" />
                <span className="font-medium text-slate-800">Manage Evaluators</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}