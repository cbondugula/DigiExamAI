import React, { useEffect } from 'react';
import { useAuth } from '../lib/auth';
import { useLocation } from 'wouter';
import { BookOpen, Users, Shield, Calendar, TrendingUp, Edit } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (user) {
      // Redirect to role-specific dashboard
      switch (user.role) {
        case 'student':
          setLocation('/student');
          break;
        case 'dean':
          setLocation('/dean');
          break;
        case 'coe':
          setLocation('/coe');
          break;
        case 'evaluator':
          setLocation('/evaluator');
          break;
        case 'admin':
          setLocation('/admin');
          break;
        default:
          break;
      }
    }
  }, [user, setLocation]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="max-w-4xl w-full mx-auto p-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-600 p-4 rounded-full">
              <BookOpen className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Welcome to Digital Examination Portal
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            AI-Powered Digital Examination Platform for Indian Universities
          </p>
        </div>

        {/* Role-based Quick Access */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div
            onClick={() => setLocation('/student')}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg mb-4">
              <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Student Portal</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Access examinations, results, and profile management
            </p>
          </div>

          <div
            onClick={() => setLocation('/dean')}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-center w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-lg mb-4">
              <TrendingUp className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Dean Dashboard</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Academic administration and student management
            </p>
          </div>

          <div
            onClick={() => setLocation('/coe')}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-center w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg mb-4">
              <Shield className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Controller of Examinations</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Examination management and oversight
            </p>
          </div>

          <div
            onClick={() => setLocation('/evaluator')}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-center w-12 h-12 bg-amber-100 dark:bg-amber-900 rounded-lg mb-4">
              <Edit className="h-6 w-6 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Evaluator Portal</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Answer script evaluation and grading
            </p>
          </div>
        </div>

        {/* Platform Features */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Platform Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex items-start space-x-3">
              <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-lg">
                <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">APAAR Integration</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Secure identity verification using India's Academic Bank of Credits
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-green-100 dark:bg-green-900 p-2 rounded-lg">
                <BookOpen className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">AI-Powered Evaluation</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Automated assessment and intelligent paper correction
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-purple-100 dark:bg-purple-900 p-2 rounded-lg">
                <Calendar className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Complete Lifecycle</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  End-to-end examination management from scheduling to results
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* User Info */}
        {user && (
          <div className="mt-8 text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900 rounded-full">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white text-sm font-medium">
                  {user.fullName?.charAt(0) || 'U'}
                </span>
              </div>
              <div className="text-left">
                <div className="text-sm font-medium text-blue-900 dark:text-blue-100">
                  {user.fullName}
                </div>
                <div className="text-xs text-blue-600 dark:text-blue-300">
                  {user.role.toUpperCase()} | {user.department}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}