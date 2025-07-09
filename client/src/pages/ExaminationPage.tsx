import { useState } from 'react';
import { useAuth } from '../lib/auth';
import { Clock, FileText, AlertTriangle, CheckCircle } from 'lucide-react';

export default function ExaminationPage() {
  const { user } = useAuth();
  const [timeRemaining, setTimeRemaining] = useState(3600); // 1 hour in seconds

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-lg">
                <FileText className="text-blue-600 dark:text-blue-400" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Digital Examination</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Data Structures Mid-Semester</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-red-100 dark:bg-red-900 px-3 py-1 rounded-lg">
                <Clock className="text-red-600 dark:text-red-400" size={16} />
                <span className="text-sm font-medium text-red-600 dark:text-red-400">
                  {formatTime(timeRemaining)}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {user?.fullName?.charAt(0) || 'S'}
                  </span>
                </div>
                <div className="text-sm text-gray-900 dark:text-white">{user?.fullName}</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              Examination interface will be implemented here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}