import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  Eye, 
  Timer,
  Users,
  BarChart3,
  AlertTriangle,
  Brain,
  Camera,
  Shield
} from 'lucide-react';

interface EvaluationAssignment {
  id: number;
  examTitle: string;
  subject: string;
  program: string;
  totalScripts: number;
  evaluatedScripts: number;
  pendingScripts: number;
  deadline: string;
  status: 'pending' | 'in_progress' | 'completed';
  evaluationType: 'single' | 'dual';
  minTimePerScript: number;
}

interface AnswerScript {
  id: number;
  studentRollNumber: string;
  studentName: string;
  submissionTime: string;
  status: 'pending' | 'evaluated' | 'reviewing';
  aiSuggestedMarks?: number;
  aiConfidence?: number;
  marksAwarded?: number;
  evaluationTime?: string;
}

export function EvaluatorDashboard() {
  const [selectedAssignment, setSelectedAssignment] = useState<number | null>(null);
  const [biometricVerified, setBiometricVerified] = useState(true); // Simulated

  // Fetch evaluation assignments
  const { data: assignmentsData, isLoading } = useQuery({
    queryKey: ['/api/evaluator/assignments'],
    retry: 3,
  });

  // Fetch scripts for selected assignment
  const { data: scriptsData } = useQuery({
    queryKey: ['/api/evaluator/scripts', selectedAssignment],
    enabled: !!selectedAssignment,
  });

  // Start evaluation session mutation
  const startEvaluationMutation = useMutation({
    mutationFn: async (assignmentId: number) => {
      return apiRequest('/api/evaluator/start-session', {
        method: 'POST',
        body: { assignmentId }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/evaluator/assignments'] });
    }
  });

  const assignments: EvaluationAssignment[] = assignmentsData?.assignments || [];
  const scripts: AnswerScript[] = scriptsData?.scripts || [];
  const stats = assignmentsData?.stats || {
    totalAssignments: 0,
    completedAssignments: 0,
    pendingAssignments: 0,
    totalScriptsEvaluated: 0,
    averageTimePerScript: 0
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed': return <Badge className="badge-success">Completed</Badge>;
      case 'in_progress': return <Badge className="badge-warning">In Progress</Badge>;
      case 'pending': return <Badge className="badge-info">Pending</Badge>;
      default: return <Badge className="badge-info">Unknown</Badge>;
    }
  };

  const getEvaluationTypeBadge = (type: string) => {
    return type === 'dual' 
      ? <Badge className="badge-info">Dual Evaluation</Badge>
      : <Badge className="badge-warning">Single Evaluation</Badge>;
  };

  const getDaysRemaining = (deadline: string) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const isDeadlineNear = (deadline: string) => {
    return getDaysRemaining(deadline) <= 2;
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Evaluator Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Answer Script Evaluation & AI-Assisted Scoring
          </p>
        </div>
        
        {/* Biometric Verification Status */}
        <div className="flex items-center space-x-4">
          <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
            biometricVerified 
              ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
              : 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
          }`}>
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">
              {biometricVerified ? 'Verified' : 'Verification Required'}
            </span>
          </div>
          
          <Button variant="outline" className="btn-secondary">
            <Camera className="w-4 h-4 mr-2" />
            Re-verify
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Assignments</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalAssignments}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Scripts Evaluated</p>
                <p className="text-2xl font-bold text-green-600">{stats.totalScriptsEvaluated}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Assignments</p>
                <p className="text-2xl font-bold text-orange-600">{stats.pendingAssignments}</p>
              </div>
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Time/Script</p>
                <p className="text-2xl font-bold text-purple-600">{stats.averageTimePerScript} min</p>
              </div>
              <Timer className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Biometric Verification Alert */}
      {!biometricVerified && (
        <Alert className="border-red-200 bg-red-50">
          <Shield className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-700">
            Biometric verification required before starting evaluation. Please complete facial recognition and webcam verification.
          </AlertDescription>
        </Alert>
      )}

      {/* Evaluation Assignments */}
      <div className="space-y-6">
        {assignments.map(assignment => (
          <Card key={assignment.id} className="card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{assignment.examTitle}</CardTitle>
                  <p className="text-gray-600 dark:text-gray-400">
                    {assignment.subject} • {assignment.program}
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  {getStatusBadge(assignment.status)}
                  {getEvaluationTypeBadge(assignment.evaluationType)}
                  {isDeadlineNear(assignment.deadline) && (
                    <Badge className="badge-danger animate-pulse">
                      {getDaysRemaining(assignment.deadline)} days left
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <span>Progress: {assignment.evaluatedScripts}/{assignment.totalScripts} scripts</span>
                  <span>{Math.round((assignment.evaluatedScripts / assignment.totalScripts) * 100)}% complete</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(assignment.evaluatedScripts / assignment.totalScripts) * 100}%` }}
                  />
                </div>
              </div>

              {/* Statistics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">{assignment.totalScripts}</p>
                  <p className="text-sm text-gray-600">Total Scripts</p>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">{assignment.evaluatedScripts}</p>
                  <p className="text-sm text-gray-600">Evaluated</p>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-2xl font-bold text-orange-600">{assignment.pendingScripts}</p>
                  <p className="text-sm text-gray-600">Pending</p>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-2xl font-bold text-purple-600">{assignment.minTimePerScript}</p>
                  <p className="text-sm text-gray-600">Min Minutes/Script</p>
                </div>
              </div>

              {/* Key Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">Evaluation Details</h4>
                  <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <p>• Evaluation Type: {assignment.evaluationType === 'dual' ? 'Dual Evaluator (MBBS/BDS)' : 'Single Evaluator'}</p>
                    <p>• Minimum Time: {assignment.minTimePerScript} minutes per script</p>
                    <p>• AI Assistance: Available for scoring comparison</p>
                    <p>• Question-wise marking required</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">Deadline Information</h4>
                  <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <p>• Evaluation Deadline: {new Date(assignment.deadline).toLocaleDateString()}</p>
                    <p>• Days Remaining: {getDaysRemaining(assignment.deadline)} days</p>
                    <p>• Result Publication: Within 14 days post-exam</p>
                    <p>• Digital submission required</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center pt-4 border-t">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {assignment.status === 'completed' ? (
                    <span className="text-green-600 flex items-center">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Evaluation completed
                    </span>
                  ) : (
                    <span className="text-orange-600 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {assignment.pendingScripts} scripts pending evaluation
                    </span>
                  )}
                </div>
                
                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedAssignment(assignment.id)}
                    className="btn-secondary"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Scripts
                  </Button>
                  
                  {assignment.status !== 'completed' && biometricVerified && (
                    <Button
                      onClick={() => startEvaluationMutation.mutate(assignment.id)}
                      disabled={startEvaluationMutation.isPending}
                      className="btn-primary"
                    >
                      <Brain className="w-4 h-4 mr-2" />
                      Start Evaluation
                    </Button>
                  )}
                  
                  <Button variant="outline" className="btn-secondary">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    AI Insights
                  </Button>
                </div>
              </div>

              {/* AI Assistance Notice */}
              {assignment.status === 'in_progress' && (
                <Alert className="mt-4 border-blue-200 bg-blue-50">
                  <Brain className="h-4 w-4 text-blue-600" />
                  <AlertDescription className="text-blue-700">
                    AI scoring assistance is available for this assignment. Compare your evaluation with AI suggestions for improved accuracy.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {assignments.length === 0 && (
        <Card className="card">
          <CardContent className="p-8 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No evaluation assignments
            </h3>
            <p className="text-gray-500">
              Evaluation assignments will appear here when examinations are completed.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}