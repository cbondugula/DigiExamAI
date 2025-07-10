import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/useAuth';
import { 
  GraduationCap, 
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
  Sun
} from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

const NavigationItem = ({ icon: Icon, label, href, isActive, isCollapsed }: any) => (
  <Link href={href}>
    <div className={`
      group relative flex items-center px-4 py-3 mx-2 rounded-xl cursor-pointer
      exam-transition floating-card
      ${isActive 
        ? 'exam-primary-gradient text-white shadow-lg' 
        : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/60'
      }
    `}>
      <Icon className={`h-5 w-5 ${isCollapsed ? 'mx-auto' : 'mr-3'} flex-shrink-0`} />
      {!isCollapsed && (
        <span className="font-medium text-sm tracking-wide">{label}</span>
      )}
      
      {/* Tooltip for collapsed state */}
      {isCollapsed && (
        <div className="absolute left-16 bg-slate-900 text-white text-xs rounded-lg px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
          {label}
        </div>
      )}
      
      {/* Active indicator */}
      {isActive && !isCollapsed && (
        <div className="absolute right-3 w-2 h-2 bg-white rounded-full opacity-80" />
      )}
    </div>
  </Link>
);

export function Navigation() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const getRoleBasedNavigation = () => {
    const baseNavigation = [
      { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
      { icon: Calendar, label: 'Exam Center', href: '/exam-center' },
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
      ],
      coe: [
        { icon: BookOpen, label: 'CoE Dashboard', href: '/coe-dashboard' },
      ],
      evaluator: [
        { icon: Award, label: 'Evaluator Dashboard', href: '/evaluator-dashboard' },
      ],
    };

    return [...baseNavigation, ...(roleNavigation[user?.role as keyof typeof roleNavigation] || [])];
  };

  const navigation = getRoleBasedNavigation();

  return (
    <nav className={`
      fixed left-0 top-0 h-full z-30 exam-transition
      ${isCollapsed ? 'w-20' : 'w-72'}
      glass-card border-r-0
    `}>
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center">
              <div className="exam-primary-gradient p-3 rounded-2xl mr-4 exam-shadow">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold exam-heading">EduExam Pro</h1>
                <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                  Digital University Platform
                </p>
              </div>
            </div>
          )}
          
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg hover:bg-white/20 dark:hover:bg-slate-700/50 exam-transition"
          >
            {isCollapsed ? (
              <ChevronRight className="h-5 w-5 text-slate-600 dark:text-slate-300" />
            ) : (
              <ChevronLeft className="h-5 w-5 text-slate-600 dark:text-slate-300" />
            )}
          </button>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-b border-white/10">
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'}`}>
          <div className="w-10 h-10 exam-primary-gradient rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {user?.fullName?.charAt(0) || user?.username?.charAt(0)}
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                {user?.fullName || user?.username}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                {user?.role}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 py-6 space-y-2">
        {navigation.map((item) => (
          <NavigationItem
            key={item.href}
            {...item}
            isActive={location === item.href}
            isCollapsed={isCollapsed}
          />
        ))}
      </div>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-white/10 space-y-2">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className={`
            w-full flex items-center px-4 py-3 mx-2 rounded-xl
            text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/60
            exam-transition ${isCollapsed ? 'justify-center' : ''}
          `}
        >
          {theme === 'dark' ? (
            <Sun className={`h-5 w-5 ${isCollapsed ? '' : 'mr-3'}`} />
          ) : (
            <Moon className={`h-5 w-5 ${isCollapsed ? '' : 'mr-3'}`} />
          )}
          {!isCollapsed && (
            <span className="font-medium text-sm">
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </span>
          )}
        </button>

        {/* Settings */}
        <Link href="/settings">
          <div className={`
            flex items-center px-4 py-3 mx-2 rounded-xl cursor-pointer
            text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/60
            exam-transition ${isCollapsed ? 'justify-center' : ''}
          `}>
            <Settings className={`h-5 w-5 ${isCollapsed ? '' : 'mr-3'}`} />
            {!isCollapsed && <span className="font-medium text-sm">Settings</span>}
          </div>
        </Link>

        {/* Logout */}
        <button
          onClick={logout}
          className={`
            w-full flex items-center px-4 py-3 mx-2 rounded-xl
            text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20
            exam-transition ${isCollapsed ? 'justify-center' : ''}
          `}
        >
          <LogOut className={`h-5 w-5 ${isCollapsed ? '' : 'mr-3'}`} />
          {!isCollapsed && <span className="font-medium text-sm">Sign Out</span>}
        </button>
      </div>
    </nav>
  );
}