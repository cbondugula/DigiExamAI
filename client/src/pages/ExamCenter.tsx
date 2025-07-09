import { useState } from 'react';
import { 
  Monitor, 
  Camera, 
  Mic, 
  Shield, 
  Clock, 
  Eye,
  AlertCircle,
  CheckCircle,
  Play,
  Pause
} from 'lucide-react';

const mockExam = {
  id: 1,
  subject: 'Data Structures & Algorithms',
  duration: 180, // minutes
  totalQuestions: 50,
  timeRemaining: 150, // minutes
  currentQuestion: 1,
  isActive: false,
  proctoring: {
    camera: true,
    microphone: true,
    screenShare: true,
    faceDetection: true
  }
};

function SystemCheck() {
  const [checks, setChecks] = useState({
    camera: false,
    microphone: false,
    internet: true,
    browser: true
  });

  const checkItem = (item: string, status: boolean) => (
    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
      <div className="flex items-center space-x-3">
        {item === 'camera' && <Camera className="w-5 h-5 text-blue-600" />}
        {item === 'microphone' && <Mic className="w-5 h-5 text-blue-600" />}
        {item === 'internet' && <Monitor className="w-5 h-5 text-blue-600" />}
        {item === 'browser' && <Shield className="w-5 h-5 text-blue-600" />}
        <span className="font-medium text-gray-900 dark:text-white capitalize">
          {item} {item === 'internet' ? 'Connection' : item === 'browser' ? 'Compatibility' : 'Access'}
        </span>
      </div>
      <div className="flex items-center space-x-2">
        {status ? (
          <CheckCircle className="w-5 h-5 text-green-500" />
        ) : (
          <AlertCircle className="w-5 h-5 text-red-500" />
        )}
        <span className={`text-sm font-medium ${
          status ? 'text-green-600' : 'text-red-600'
        }`}>
          {status ? 'OK' : 'Check Required'}
        </span>
      </div>
    </div>
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
        System Verification
      </h2>
      <div className="space-y-4">
        {checkItem('camera', checks.camera)}
        {checkItem('microphone', checks.microphone)}
        {checkItem('internet', checks.internet)}
        {checkItem('browser', checks.browser)}
      </div>
      <div className="mt-6 flex space-x-3">
        <button
          onClick={() => setChecks({...checks, camera: true})}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Test Camera
        </button>
        <button
          onClick={() => setChecks({...checks, microphone: true})}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Test Microphone
        </button>
      </div>
    </div>
  );
}

function ProctoringStatus() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
        AI Proctoring Status
      </h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <Eye className="w-5 h-5 text-green-600" />
          <div>
            <p className="text-sm font-medium text-green-800 dark:text-green-200">Face Detection</p>
            <p className="text-xs text-green-600 dark:text-green-400">Active</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <Camera className="w-5 h-5 text-green-600" />
          <div>
            <p className="text-sm font-medium text-green-800 dark:text-green-200">Video Recording</p>
            <p className="text-xs text-green-600 dark:text-green-400">Recording</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <Monitor className="w-5 h-5 text-blue-600" />
          <div>
            <p className="text-sm font-medium text-blue-800 dark:text-blue-200">Screen Monitor</p>
            <p className="text-xs text-blue-600 dark:text-blue-400">Monitoring</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <Shield className="w-5 h-5 text-yellow-600" />
          <div>
            <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">Security Level</p>
            <p className="text-xs text-yellow-600 dark:text-yellow-400">High</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExamInterface() {
  const [isExamStarted, setIsExamStarted] = useState(false);
  
  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  };

  if (!isExamStarted) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {mockExam.subject}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">Duration</p>
              <p className="text-lg font-bold text-gray-900 dark:text-white">
                {formatTime(mockExam.duration)}
              </p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Shield className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">Questions</p>
              <p className="text-lg font-bold text-gray-900 dark:text-white">
                {mockExam.totalQuestions}
              </p>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <Eye className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">Proctored</p>
              <p className="text-lg font-bold text-gray-900 dark:text-white">AI Enabled</p>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg mb-8">
          <div className="flex items-center space-x-2 text-yellow-800 dark:text-yellow-200">
            <AlertCircle className="w-5 h-5" />
            <p className="font-medium">Important Instructions</p>
          </div>
          <ul className="text-left text-sm text-yellow-700 dark:text-yellow-300 mt-2 space-y-1">
            <li>• Ensure stable internet connection throughout the exam</li>
            <li>• Keep your face visible to the camera at all times</li>
            <li>• Do not switch tabs or minimize the browser window</li>
            <li>• External materials and devices are not permitted</li>
          </ul>
        </div>

        <button
          onClick={() => setIsExamStarted(true)}
          className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-200 transform hover:scale-105"
        >
          <Play className="w-5 h-5 inline mr-2" />
          Start Examination
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Exam Header */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {mockExam.subject}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Question {mockExam.currentQuestion} of {mockExam.totalQuestions}
            </p>
          </div>
          <div className="flex items-center space-x-6">
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">Time Remaining</p>
              <p className="text-2xl font-bold text-red-600">
                {formatTime(mockExam.timeRemaining)}
              </p>
            </div>
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              <Pause className="w-4 h-4 inline mr-2" />
              Pause
            </button>
          </div>
        </div>
      </div>

      {/* Question Area */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Question {mockExam.currentQuestion}
          </h3>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Which of the following data structures would be most efficient for implementing 
            a priority queue where both insertion and deletion of the highest priority element 
            should be performed in O(log n) time complexity?
          </p>
        </div>

        <div className="space-y-3">
          {['Binary Heap', 'Linked List', 'Array', 'Binary Search Tree'].map((option, index) => (
            <label key={index} className="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
              <input type="radio" name="answer" className="mr-3" />
              <span className="text-gray-900 dark:text-white">{option}</span>
            </label>
          ))}
        </div>

        <div className="flex justify-between mt-8">
          <button className="px-6 py-2 border border-gray-300 text-gray-700 dark:text-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            Previous
          </button>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Next Question
          </button>
        </div>
      </div>
    </div>
  );
}

export function ExamCenter() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Examination Center
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          AI-powered secure examination environment
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ExamInterface />
        </div>
        <div className="space-y-6">
          <SystemCheck />
          <ProctoringStatus />
        </div>
      </div>
    </div>
  );
}