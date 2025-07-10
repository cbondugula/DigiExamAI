import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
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
  Loader2
} from 'lucide-react';

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
        <Skeleton className="h-10 w-32" />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-8 w-16" />
                </div>
                <Skeleton className="h-12 w-12 rounded-full" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Content Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-32" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-32" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-3 w-16" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, color }: any) {
  return (
    <Card className="border-l-4 border-l-blue-500">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
            {subtitle && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>
            )}
          </div>
          <div className={`p-3 rounded-full bg-blue-50 dark:bg-blue-900/20`}>
            <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function StudentDashboard() {
  const { user } = useAuth();
  const { data: dashboardData, isLoading, error } = useQuery({
    queryKey: ['/api/dashboard/student'],
    enabled: !!user,
  });

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return (
      <Alert className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20">
        <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
        <AlertDescription className="text-red-700 dark:text-red-300">
          Failed to load dashboard data. Please try again.
        </AlertDescription>
      </Alert>
    );
  }

  const stats = dashboardData || {
    upcomingExams: 0,
    registrations: 0,
    results: 0,
    unreadNotifications: 0,
    eligibilityStatus: 'unknown'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome, {user?.fullName || 'Student'}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {user?.department && `${user.department} • `}
            {user?.role && user.role.charAt(0).toUpperCase() + user.role.slice(1)}
          </p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Calendar className="w-4 h-4 mr-2" />
          View Schedule
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Upcoming Exams"
          value={stats.upcomingExams}
          icon={Calendar}
          color="#3B82F6"
        />
        <StatCard
          title="Registrations"
          value={stats.registrations}
          icon={FileText}
          color="#10B981"
        />
        <StatCard
          title="Results Published"
          value={stats.results}
          icon={Award}
          color="#F59E0B"
        />
        <StatCard
          title="Notifications"
          value={stats.unreadNotifications}
          icon={AlertCircle}
          color="#EF4444"
        />
      </div>

      {/* Eligibility Status */}
      {stats.eligibilityStatus && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Eligibility Status</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge 
              variant={stats.eligibilityStatus === 'eligible' ? 'default' : 'destructive'}
              className="text-sm"
            >
              {stats.eligibilityStatus === 'eligible' ? 'Eligible for Examinations' : 'Not Eligible'}
            </Badge>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start" variant="outline">
              <BookOpen className="w-4 h-4 mr-2" />
              Register for Exams
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <FileText className="w-4 h-4 mr-2" />
              Download Hall Ticket
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <TrendingUp className="w-4 h-4 mr-2" />
              View Results
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    Profile updated
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    Exam registration complete
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">1 day ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function DeanDashboard() {
  const { user } = useAuth();
  const { data: dashboardData, isLoading, error } = useQuery({
    queryKey: ['/api/dashboard/dean'],
    enabled: !!user,
  });

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return (
      <Alert className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20">
        <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
        <AlertDescription className="text-red-700 dark:text-red-300">
          Failed to load dashboard data. Please try again.
        </AlertDescription>
      </Alert>
    );
  }

  const stats = dashboardData || {
    totalStudents: 0,
    upcomingExams: 0,
    eligibilityInsights: { eligible: 0, ineligible: 0 },
    attendanceAnalytics: { averageAttendance: 0, lowAttendance: 0 }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Dean Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Welcome, {user?.fullName || 'Dean'}
          </p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Users className="w-4 h-4 mr-2" />
          Manage Students
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={stats.totalStudents}
          icon={Users}
          color="#3B82F6"
        />
        <StatCard
          title="Upcoming Exams"
          value={stats.upcomingExams}
          icon={Calendar}
          color="#10B981"
        />
        <StatCard
          title="Eligible Students"
          value={stats.eligibilityInsights.eligible}
          icon={CheckCircle}
          color="#F59E0B"
        />
        <StatCard
          title="Average Attendance"
          value={`${stats.attendanceAnalytics.averageAttendance.toFixed(1)}%`}
          icon={TrendingUp}
          color="#8B5CF6"
        />
      </div>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Student Eligibility</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Eligible</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {stats.eligibilityInsights.eligible} students
                </span>
              </div>
              <Progress 
                value={(stats.eligibilityInsights.eligible / stats.totalStudents) * 100} 
                className="h-2"
              />
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Ineligible</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {stats.eligibilityInsights.ineligible} students
                </span>
              </div>
              <Progress 
                value={(stats.eligibilityInsights.ineligible / stats.totalStudents) * 100} 
                className="h-2"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Attendance Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  {stats.attendanceAnalytics.averageAttendance.toFixed(1)}%
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Average Attendance</p>
              </div>
              <div className="pt-4 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Low Attendance (&lt;75%)</span>
                  <Badge variant="destructive">
                    {stats.attendanceAnalytics.lowAttendance} students
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function CoEDashboard() {
  const { user } = useAuth();
  const { data: dashboardData, isLoading, error } = useQuery({
    queryKey: ['/api/dashboard/coe'],
    enabled: !!user,
  });

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return (
      <Alert className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20">
        <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
        <AlertDescription className="text-red-700 dark:text-red-300">
          Failed to load dashboard data. Please try again.
        </AlertDescription>
      </Alert>
    );
  }

  const stats = dashboardData || {
    activeExams: 0,
    totalEvaluators: 0,
    questionPaperStatus: { pending: 0, approved: 0, rejected: 0 },
    examHealth: { scheduled: 0, active: 0, completed: 0 }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Controller of Examinations
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Welcome, {user?.fullName || 'Controller'}
          </p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <FileText className="w-4 h-4 mr-2" />
          Manage Exams
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Exams"
          value={stats.activeExams}
          icon={BookOpen}
          color="#3B82F6"
        />
        <StatCard
          title="Total Evaluators"
          value={stats.totalEvaluators}
          icon={Users}
          color="#10B981"
        />
        <StatCard
          title="Approved Papers"
          value={stats.questionPaperStatus.approved}
          icon={CheckCircle}
          color="#F59E0B"
        />
        <StatCard
          title="Pending Papers"
          value={stats.questionPaperStatus.pending}
          icon={Clock}
          color="#EF4444"
        />
      </div>

      {/* Exam Health and Question Paper Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Exam Health Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Scheduled</span>
                <Badge variant="outline">{stats.examHealth.scheduled}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Active</span>
                <Badge variant="default">{stats.examHealth.active}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Completed</span>
                <Badge variant="secondary">{stats.examHealth.completed}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Question Paper Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Pending Review</span>
                <Badge variant="outline">{stats.questionPaperStatus.pending}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Approved</span>
                <Badge variant="default">{stats.questionPaperStatus.approved}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Rejected</span>
                <Badge variant="destructive">{stats.questionPaperStatus.rejected}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function Dashboard() {
  const { user } = useAuth();

  if (!user) {
    return (
      <Alert className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20">
        <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
        <AlertDescription className="text-red-700 dark:text-red-300">
          Please log in to access the dashboard.
        </AlertDescription>
      </Alert>
    );
  }

  switch (user.role) {
    case 'student':
      return <StudentDashboard />;
    case 'dean':
      return <DeanDashboard />;
    case 'coe':
      return <CoEDashboard />;
    default:
      return <StudentDashboard />;
  }
}