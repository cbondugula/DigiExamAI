import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import { 
  Users, 
  BookOpen, 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp,
  FileText,
  Clock,
  Award,
  Loader2,
  Activity,
  Target,
  Zap,
  Shield,
  Globe,
  BarChart3
} from 'lucide-react';

const StatCard = ({ title, value, subtitle, icon: Icon, trend, color = 'blue' }: any) => {
  const colorClasses = {
    blue: 'from-blue-500 to-indigo-600',
    green: 'from-emerald-500 to-green-600', 
    purple: 'from-purple-500 to-violet-600',
    orange: 'from-orange-500 to-amber-600',
    red: 'from-red-500 to-rose-600'
  };

  return (
    <div className="exam-card-gradient rounded-2xl p-6 floating-card border border-white/20">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3">
            <div className={`p-3 rounded-xl bg-gradient-to-r ${colorClasses[color]} shadow-lg`}>
              <Icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">{value}</p>
            </div>
          </div>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 flex items-center">
              {trend > 0 && <TrendingUp className="h-3 w-3 text-green-500 mr-1" />}
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const QuickActionCard = ({ title, description, icon: Icon, onClick, color = 'blue' }: any) => {
  const colorClasses = {
    blue: 'hover:from-blue-50 hover:to-indigo-50 dark:hover:from-blue-900/20 dark:hover:to-indigo-900/20',
    green: 'hover:from-emerald-50 hover:to-green-50 dark:hover:from-emerald-900/20 dark:hover:to-green-900/20',
    purple: 'hover:from-purple-50 hover:to-violet-50 dark:hover:from-purple-900/20 dark:hover:to-violet-900/20'
  };

  return (
    <button
      onClick={onClick}
      className={`
        exam-card-gradient rounded-xl p-6 text-left w-full
        exam-transition floating-card border border-white/20
        bg-gradient-to-br ${colorClasses[color]}
      `}
    >
      <div className="flex items-start space-x-4">
        <div className="p-3 rounded-xl exam-primary-gradient shadow-lg">
          <Icon className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{description}</p>
        </div>
      </div>
    </button>
  );
};

const ActivityItem = ({ title, description, time, status }: any) => {
  const statusColors = {
    success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    warning: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    error: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
  };

  return (
    <div className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white/50 dark:hover:bg-slate-700/30 exam-transition">
      <div className="flex-shrink-0">
        <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{title}</p>
          <span className={`px-2 py-1 text-xs rounded-full ${statusColors[status]}`}>
            {status}
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{description}</p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{time}</p>
      </div>
    </div>
  );
};

export function Dashboard() {
  const { user } = useAuth();
  
  // Mock data that will be replaced with real API data
  const dashboardData = {
    stats: {
      totalStudents: 1250,
      activeExams: 8,
      upcomingExams: 12,
      completedExams: 45
    },
    recentActivity: [
      { title: 'Pharmacology OSCE', description: 'Clinical skills evaluation completed', time: '2 hours ago', status: 'success' },
      { title: 'MBBS Batch 2025', description: 'New medical student enrollment', time: '4 hours ago', status: 'info' },
      { title: 'Clinical Rotation', description: 'Hospital placement assignments updated', time: '6 hours ago', status: 'success' },
      { title: 'Board Exam Prep', description: 'NEET-PG preparation materials ready', time: '1 day ago', status: 'warning' }
    ]
  };

  const quickActions = [
    {
      title: 'Schedule Clinical Exam',
      description: 'Create OSCE and practical examinations',
      icon: Calendar,
      onClick: () => console.log('Schedule exam'),
      color: 'blue'
    },
    {
      title: 'Medical Reports',
      description: 'Generate clinical performance analytics',
      icon: BarChart3,
      onClick: () => console.log('Generate reports'),
      color: 'green'
    },
    {
      title: 'Student Registry',
      description: 'Manage healthcare student records',
      icon: Users,
      onClick: () => console.log('Manage users'),
      color: 'purple'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold exam-heading">
            Welcome back, {user?.fullName || user?.username}
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            Here's what's happening with your examinations today.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="exam-primary-gradient text-white px-6 py-3 rounded-xl font-medium exam-transition hover:shadow-lg">
            Quick Actions
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={dashboardData.stats.totalStudents.toLocaleString()}
          subtitle="+12% from last month"
          icon={Users}
          trend={12}
          color="blue"
        />
        <StatCard
          title="Active Exams"
          value={dashboardData.stats.activeExams}
          subtitle="Currently in progress"
          icon={Clock}
          color="green"
        />
        <StatCard
          title="Upcoming Exams"
          value={dashboardData.stats.upcomingExams}
          subtitle="This week"
          icon={Calendar}
          color="purple"
        />
        <StatCard
          title="Completed Exams"
          value={dashboardData.stats.completedExams}
          subtitle="This semester"
          icon={CheckCircle}
          color="orange"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <div className="exam-card-gradient rounded-2xl p-6 border border-white/20">
            <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-6 flex items-center">
              <Zap className="h-5 w-5 mr-2 text-blue-500" />
              Quick Actions
            </h2>
            <div className="space-y-4">
              {quickActions.map((action, index) => (
                <QuickActionCard key={index} {...action} />
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="exam-card-gradient rounded-2xl p-6 border border-white/20">
            <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-6 flex items-center">
              <Activity className="h-5 w-5 mr-2 text-blue-500" />
              Recent Activity
            </h2>
            <div className="space-y-2">
              {dashboardData.recentActivity.map((activity, index) => (
                <ActivityItem key={index} {...activity} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* System Health */}
        <div className="exam-card-gradient rounded-2xl p-6 border border-white/20">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-6 flex items-center">
            <Shield className="h-5 w-5 mr-2 text-green-500" />
            System Health
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600 dark:text-slate-400">Server Status</span>
              <span className="status-active px-3 py-1 rounded-full text-xs font-medium">Online</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600 dark:text-slate-400">Database</span>
              <span className="status-active px-3 py-1 rounded-full text-xs font-medium">Healthy</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600 dark:text-slate-400">API Response</span>
              <span className="status-active px-3 py-1 rounded-full text-xs font-medium">Fast</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="exam-card-gradient rounded-2xl p-6 border border-white/20">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-6 flex items-center">
            <Target className="h-5 w-5 mr-2 text-purple-500" />
            Performance Metrics
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600 dark:text-slate-400">Evaluation Accuracy</span>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">98.5%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600 dark:text-slate-400">System Uptime</span>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">99.9%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600 dark:text-slate-400">User Satisfaction</span>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">96.2%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}