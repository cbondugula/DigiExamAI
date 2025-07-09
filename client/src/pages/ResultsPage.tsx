import { useState } from 'react';
import { useAuth } from '../lib/auth';
import { Award, TrendingUp, BarChart3, Download } from 'lucide-react';

export default function ResultsPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="bg-green-100 dark:bg-green-900 p-2 rounded-lg">
                <Award className="text-green-600 dark:text-green-400" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Examination Results</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Academic Performance Dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Download size={16} />
                <span>Download Report</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <div className="text-center py-12">
            <Award className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              Results and analytics will be displayed here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}