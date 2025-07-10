import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/useAuth';
import { 
  Stethoscope,
  LayoutDashboard, 
  Users, 
  FileText, 
  BookOpen, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  Shield,
  Award,
  Calendar,
  BarChart3,
  Bell,
  Moon,
  Sun,
  GraduationCap,
  Heart,
  Brain,
  Activity,
  UserCheck,
  ClipboardList,
  TrendingUp,
  Zap
} from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

const NavigationItem = ({ icon: Icon, label, href, isActive, isCollapsed, badge }: any) => (
  <Link href={href}>
    <div className={`
      group relative flex items-center px-6 py-4 mx-3 rounded-2xl cursor-pointer
      transition-all duration-300 ease-out
      ${isActive 
        ? 'medical-primary-gradient text-white shadow-lg scale-105' 
        : 'text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700/70 hover:scale-102'
      }
    `}>
      <Icon className={`h-6 w-6 ${isCollapsed ? 'mx-auto' : 'mr-4'} flex-shrink-0`} />
      {!isCollapsed && (
        <div className="flex-1">
          <span className="font-semibold text-sm tracking-wide">{label}</span>
          {badge && (
            <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-1">
              {badge}
            </span>
          )}
        </div>
      )}
      
      {/* Tooltip for collapsed state */}
      {isCollapsed && (
        <div className="absolute left-20 bg-slate-900 text-white text-sm rounded-xl px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-lg">
          {label}
        </div>
      )}
      
      {/* Active indicator */}
      {isActive && !isCollapsed && (
        <div className="absolute right-4 w-2 h-2 bg-white rounded-full opacity-90 pulse-animation" />
      )}
    </div>
  </Link>
);

export function PremiumNavigation() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const getRoleBasedNavigation = () => {
    const baseNavigation = [
      { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
      { icon: Calendar, label: 'Exam Center', href: '/exam-center', badge: '3' },
      { icon: BarChart3, label: 'Results', href: '/results' },
      { icon: FileText, label: 'Documents', href: '/documents' },
    ];

    const roleNavigation = {
      admin: [
        { icon: Shield, label: 'Dean Dashboard', href: '/dean-dashboard' },
        { icon: BookOpen, label: 'CoE Dashboard', href: '/coe-dashboard' },
        { icon: Award, label: 'Evaluator Dashboard', href: '/evaluator-dashboard' },
        { icon: Users, label: 'User Management', href: '/users' },
      ],
      dean: [
        { icon: Shield, label: 'Dean Dashboard', href: '/dean-dashboard' },
        { icon: UserCheck, label: 'Student Verification', href: '/verification' },
      ],
      coe: [
        { icon: BookOpen, label: 'CoE Dashboard', href: '/coe-dashboard' },
        { icon: ClipboardList, label: 'Question Papers', href: '/question-papers' },
      ],
      evaluator: [
        { icon: Award, label: 'Evaluator Dashboard', href: '/evaluator-dashboard' },
        { icon: TrendingUp, label: 'Evaluation Analytics', href: '/analytics' },
      ],
    };

    return [...baseNavigation, ...(roleNavigation[user?.role as keyof typeof roleNavigation] || [])];
  };

  const navigation = getRoleBasedNavigation();

  return (
    <nav className={`
      fixed left-0 top-0 h-full z-30 transition-all duration-300 ease-out
      ${isCollapsed ? 'w-20' : 'w-80'}
      nav-glass backdrop-blur-xl
    `}>
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center">
              <div className="medical-icon rounded-xl p-3 mr-3">
                <Stethoscope className="h-7 w-7 text-sky-500" />
              </div>
              <div>
                <h1 className="medical-heading text-xl font-bold">MediExam Pro</h1>
                <p className="text-slate-500 text-sm">Medical Education Platform</p>
              </div>
            </div>
          )}
          
          {isCollapsed && (
            <div className="medical-icon rounded-xl p-3 mx-auto">
              <Stethoscope className="h-7 w-7 text-sky-500" />
            </div>
          )}
          
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="medical-icon rounded-xl p-2 hover:scale-110 transition-transform"
          >
            {isCollapsed ? (
              <ChevronRight className="h-5 w-5 text-slate-600" />
            ) : (
              <ChevronLeft className="h-5 w-5 text-slate-600" />
            )}
          </button>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center">
          <div className="relative">
            <div className="w-12 h-12 medical-primary-gradient rounded-xl flex items-center justify-center text-white font-bold text-lg">
              {user?.fullName?.charAt(0) || user?.username?.charAt(0) || 'U'}
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 status-online rounded-full border-2 border-white"></div>
          </div>
          
          {!isCollapsed && (
            <div className="ml-4 flex-1">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                {user?.fullName || user?.username}
              </p>
              <p className="text-sm text-slate-500 capitalize">{user?.role}</p>
              <div className="flex items-center mt-1">
                <div className="w-2 h-2 status-online rounded-full mr-2"></div>
                <span className="text-xs text-slate-500">Online</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="flex-1 py-6 space-y-2">
        {navigation.map((item, index) => (
          <NavigationItem
            key={index}
            icon={item.icon}
            label={item.label}
            href={item.href}
            badge={item.badge}
            isActive={location === item.href}
            isCollapsed={isCollapsed}
          />
        ))}
      </div>

      {/* Medical Stats */}
      {!isCollapsed && (
        <div className="p-6 border-t border-white/10">
          <div className="premium-card p-4">
            <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-3">
              Platform Stats
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <GraduationCap className="h-4 w-4 text-blue-500 mr-2" />
                  <span className="text-sm text-slate-600">Active Exams</span>
                </div>
                <span className="font-semibold text-slate-800">24</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Heart className="h-4 w-4 text-red-500 mr-2" />
                  <span className="text-sm text-slate-600">Students</span>
                </div>
                <span className="font-semibold text-slate-800">1,247</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Brain className="h-4 w-4 text-purple-500 mr-2" />
                  <span className="text-sm text-slate-600">AI Analysis</span>
                </div>
                <span className="font-semibold text-green-600">98.5%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer Actions */}
      <div className="p-6 border-t border-white/10 space-y-2">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center px-6 py-3 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700/70 transition-all"
        >
          {theme === 'dark' ? (
            <Sun className={`h-5 w-5 ${isCollapsed ? 'mx-auto' : 'mr-4'}`} />
          ) : (
            <Moon className={`h-5 w-5 ${isCollapsed ? 'mx-auto' : 'mr-4'}`} />
          )}
          {!isCollapsed && (
            <span className="font-medium text-sm">
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </span>
          )}
        </button>

        <Link href="/settings">
          <button className="w-full flex items-center px-6 py-3 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700/70 transition-all">
            <Settings className={`h-5 w-5 ${isCollapsed ? 'mx-auto' : 'mr-4'}`} />
            {!isCollapsed && <span className="font-medium text-sm">Settings</span>}
          </button>
        </Link>

        <button
          onClick={logout}
          className="w-full flex items-center px-6 py-3 rounded-2xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
        >
          <LogOut className={`h-5 w-5 ${isCollapsed ? 'mx-auto' : 'mr-4'}`} />
          {!isCollapsed && <span className="font-medium text-sm">Sign Out</span>}
        </button>
      </div>
    </nav>
  );
}