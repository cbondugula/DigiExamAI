import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { 
  FileText, 
  Download, 
  CheckCircle, 
  Clock, 
  Users, 
  Eye,
  Lock,
  Unlock,
  Calendar,
  Award,
  BarChart3,
  Filter,
  Upload
} from 'lucide-react';

interface QuestionPaper {
  id: number;
  examId: number;
  title: string;
  variant: 'A' | 'B' | 'C';
  totalMarks: number;
  timeLimit: number;
  isSelected: boolean;
  isLocked: boolean;
  createdBy: string;
  createdAt: string;
}

interface Exam {
  id: number;
  title: string;
  subject: string;
  program: string;
  examDate: string;
  duration: number;
  totalMarks: number;
  registeredStudents: number;
  status: 'scheduled' | 'active' | 'completed';
  questionPapers: QuestionPaper[];
}

export function CoEDashboard() {
  const [selectedExam, setSelectedExam] = useState<number | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');

  // Fetch examinations data
  const { data: examsData, isLoading } = useQuery({
    queryKey: ['/api/coe/examinations', filterStatus],
    retry: 3,
  });

  // Select question paper mutation
  const selectQuestionPaperMutation = useMutation({
    mutationFn: async ({ examId, questionPaperId }: { examId: number, questionPaperId: number }) => {
      return apiRequest('/api/coe/select-question-paper', {
        method: 'POST',
        body: { examId, questionPaperId }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/coe/examinations'] });
    }
  });

  // Generate hall tickets mutation
  const generateHallTicketsMutation = useMutation({
    mutationFn: async (examId: number) => {
      return apiRequest('/api/coe/generate-hall-tickets', {
        method: 'POST',
        body: { examId }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/coe/examinations'] });
    }
  });

  const exams: Exam[] = examsData?.examinations || [];
  const stats = examsData?.stats || {
    totalExams: 0,
    scheduledExams: 0,
    activeExams: 0,
    completedExams: 0,
    totalStudentsRegistered: 0,
    hallTicketsGenerated: 0
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'scheduled': return <Badge className="badge-info">Scheduled</Badge>;
      case 'active': return <Badge className="badge-success">Active</Badge>;
      case 'completed': return <Badge className="badge-warning">Completed</Badge>;
      default: return <Badge className="badge-info">Unknown</Badge>;
    }
  };

  const handleSelectQuestionPaper = (examId: number, questionPaperId: number) => {
    selectQuestionPaperMutation.mutate({ examId, questionPaperId });
  };

  const isExamTomorrow = (examDate: string) => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    
    const exam = new Date(examDate);
    exam.setHours(0, 0, 0, 0);
    
    return exam.getTime() === tomorrow.getTime();
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Controller of Examinations Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Question Paper Selection & Hall Ticket Management
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="btn-secondary">
            <Upload className="w-4 h-4 mr-2" />
            Upload Q.P.
          </Button>
          <Button className="btn-primary">
            <Download className="w-4 h-4 mr-2" />
            Export Results
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Examinations</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalExams}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Scheduled Exams</p>
                <p className="text-2xl font-bold text-blue-600">{stats.scheduledExams}</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Students Registered</p>
                <p className="text-2xl font-bold text-green-600">{stats.totalStudentsRegistered}</p>
              </div>
              <Users className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Hall Tickets Generated</p>
                <p className="text-2xl font-bold text-purple-600">{stats.hallTicketsGenerated}</p>
              </div>
              <Award className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter */}
      <Card className="card">
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="form-input"
            >
              <option value="all">All Examinations</option>
              <option value="scheduled">Scheduled</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Examinations List */}
      <div className="space-y-6">
        {exams.map(exam => (
          <Card key={exam.id} className="card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{exam.title}</CardTitle>
                  <p className="text-gray-600 dark:text-gray-400">
                    {exam.subject} • {exam.program} • {new Date(exam.examDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  {getStatusBadge(exam.status)}
                  {isExamTomorrow(exam.examDate) && (
                    <Badge className="badge-warning animate-pulse">Q.P. Selection Due</Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">{exam.duration}</p>
                  <p className="text-sm text-gray-600">Minutes</p>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">{exam.totalMarks}</p>
                  <p className="text-sm text-gray-600">Total Marks</p>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-2xl font-bold text-purple-600">{exam.registeredStudents}</p>
                  <p className="text-sm text-gray-600">Registered Students</p>
                </div>
              </div>

              {/* Question Papers */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Question Papers (Select 1 of 3)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {exam.questionPapers.map(qp => (
                    <div
                      key={qp.id}
                      className={`p-4 border rounded-lg transition-all ${
                        qp.isSelected 
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                          : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h5 className="font-medium">Variant {qp.variant}</h5>
                        <div className="flex items-center space-x-2">
                          {qp.isLocked ? (
                            <Lock className="w-4 h-4 text-red-500" />
                          ) : (
                            <Unlock className="w-4 h-4 text-green-500" />
                          )}
                          {qp.isSelected && (
                            <CheckCircle className="w-4 h-4 text-blue-500" />
                          )}
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                        <p>Marks: {qp.totalMarks}</p>
                        <p>Time: {qp.timeLimit} minutes</p>
                        <p>Created by: {qp.createdBy}</p>
                        <p>Date: {new Date(qp.createdAt).toLocaleDateString()}</p>
                      </div>

                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="btn-secondary flex-1"
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          Preview
                        </Button>
                        
                        {!qp.isLocked && isExamTomorrow(exam.examDate) && (
                          <Button
                            size="sm"
                            onClick={() => handleSelectQuestionPaper(exam.id, qp.id)}
                            disabled={selectQuestionPaperMutation.isPending}
                            className={qp.isSelected ? "btn-success" : "btn-primary"}
                          >
                            {qp.isSelected ? "Selected" : "Select"}
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex justify-between items-center pt-4 border-t">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {exam.questionPapers.some(qp => qp.isSelected) ? (
                      <span className="text-green-600 flex items-center">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Question paper selected for this exam
                      </span>
                    ) : (
                      <span className="text-orange-600 flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        Question paper selection pending
                      </span>
                    )}
                  </div>
                  
                  <div className="flex space-x-3">
                    <Button
                      variant="outline"
                      onClick={() => generateHallTicketsMutation.mutate(exam.id)}
                      disabled={!exam.questionPapers.some(qp => qp.isSelected) || generateHallTicketsMutation.isPending}
                      className="btn-secondary"
                    >
                      <Award className="w-4 h-4 mr-2" />
                      Generate Hall Tickets
                    </Button>
                    
                    <Button variant="outline" className="btn-secondary">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      View Analytics
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {exams.length === 0 && (
        <Card className="card">
          <CardContent className="p-8 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No examinations found
            </h3>
            <p className="text-gray-500">
              Examinations will appear here once they are scheduled.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}