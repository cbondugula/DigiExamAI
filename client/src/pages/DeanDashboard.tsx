import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { 
  Users, 
  CheckCircle, 
  XCircle, 
  Clock, 
  FileText, 
  TrendingUp,
  Filter,
  Search,
  Download,
  AlertTriangle,
  UserCheck
} from 'lucide-react';

interface Student {
  id: number;
  rollNumber: string;
  fullName: string;
  program: string;
  year: number;
  semester: number;
  attendance: number;
  feesStatus: string;
  isEligible: boolean;
  noDuesStatus: {
    library: boolean;
    hostel: boolean;
    fees: boolean;
    laboratory: boolean;
  };
}

export function DeanDashboard() {
  const [selectedProgram, setSelectedProgram] = useState('all');
  const [selectedSemester, setSelectedSemester] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch students data
  const { data: studentsData, isLoading } = useQuery({
    queryKey: ['/api/dean/students', selectedProgram, selectedSemester],
    retry: 3,
  });

  // Approve students mutation
  const approveStudentsMutation = useMutation({
    mutationFn: async (studentIds: number[]) => {
      return apiRequest('/api/dean/approve-students', {
        method: 'POST',
        body: { studentIds }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/dean/students'] });
    }
  });

  const students: Student[] = studentsData?.students || [];
  const stats = studentsData?.stats || {
    totalStudents: 0,
    eligibleStudents: 0,
    pendingApprovals: 0,
    averageAttendance: 0
  };

  // Filter students based on criteria
  const eligibleStudents = students.filter(student => 
    student.attendance >= 75 && 
    student.feesStatus === 'paid' &&
    Object.values(student.noDuesStatus).every(status => status === true)
  );

  const ineligibleStudents = students.filter(student => 
    student.attendance < 75 || 
    student.feesStatus !== 'paid' ||
    !Object.values(student.noDuesStatus).every(status => status === true)
  );

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProgram = selectedProgram === 'all' || student.program === selectedProgram;
    const matchesSemester = selectedSemester === 'all' || student.semester.toString() === selectedSemester;
    
    return matchesSearch && matchesProgram && matchesSemester;
  });

  const handleApproveEligible = () => {
    const eligibleIds = eligibleStudents.map(s => s.id);
    approveStudentsMutation.mutate(eligibleIds);
  };

  const getAttendanceColor = (attendance: number) => {
    if (attendance >= 75) return 'text-green-600';
    if (attendance >= 65) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getFeesStatusBadge = (status: string) => {
    switch (status) {
      case 'paid': return <Badge className="badge-success">Paid</Badge>;
      case 'pending': return <Badge className="badge-warning">Pending</Badge>;
      case 'overdue': return <Badge className="badge-danger">Overdue</Badge>;
      default: return <Badge className="badge-info">Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Dean Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Student Eligibility Management for Internal & External Examinations
          </p>
        </div>
        <div className="flex space-x-3">
          <Button 
            onClick={handleApproveEligible}
            disabled={eligibleStudents.length === 0 || approveStudentsMutation.isPending}
            className="btn-primary"
          >
            <UserCheck className="w-4 h-4 mr-2" />
            Approve Eligible ({eligibleStudents.length})
          </Button>
          <Button variant="outline" className="btn-secondary">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Students</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalStudents}</p>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Eligible Students</p>
                <p className="text-2xl font-bold text-green-600">{eligibleStudents.length}</p>
                <p className="text-xs text-gray-500">≥75% Attendance + No Dues</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Ineligible Students</p>
                <p className="text-2xl font-bold text-red-600">{ineligibleStudents.length}</p>
                <p className="text-xs text-gray-500">Below Requirements</p>
              </div>
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Attendance</p>
                <p className="text-2xl font-bold text-blue-600">{stats.averageAttendance.toFixed(1)}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="card">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by name or roll number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input pl-10"
              />
            </div>
            <select
              value={selectedProgram}
              onChange={(e) => setSelectedProgram(e.target.value)}
              className="form-input"
            >
              <option value="all">All Programs</option>
              <option value="MBBS">MBBS</option>
              <option value="BDS">BDS</option>
              <option value="Nursing">Nursing</option>
              <option value="Engineering">Engineering</option>
              <option value="Pharmacy">Pharmacy</option>
              <option value="Allied Health">Allied Health</option>
              <option value="Public Health">Public Health</option>
            </select>
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="form-input"
            >
              <option value="all">All Semesters</option>
              {[1,2,3,4,5,6,7,8].map(sem => (
                <option key={sem} value={sem.toString()}>Semester {sem}</option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Eligibility Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="card">
          <CardHeader>
            <CardTitle className="flex items-center text-green-600">
              <CheckCircle className="w-5 h-5 mr-2" />
              Eligible Students ({eligibleStudents.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Alert className="mb-4 border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-700">
                Students meeting all criteria: ≥75% attendance, fees paid, no dues cleared
              </AlertDescription>
            </Alert>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {eligibleStudents.slice(0, 10).map(student => (
                <div key={student.id} className="flex items-center justify-between p-2 bg-green-50 rounded">
                  <div>
                    <p className="font-medium text-sm">{student.fullName}</p>
                    <p className="text-xs text-gray-600">{student.rollNumber} • {student.program}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-green-600">{student.attendance}%</p>
                    <p className="text-xs text-gray-500">Attendance</p>
                  </div>
                </div>
              ))}
              {eligibleStudents.length > 10 && (
                <p className="text-sm text-gray-500 text-center">
                  +{eligibleStudents.length - 10} more students
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="card">
          <CardHeader>
            <CardTitle className="flex items-center text-red-600">
              <AlertTriangle className="w-5 h-5 mr-2" />
              Ineligible Students ({ineligibleStudents.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Alert className="mb-4 border-red-200 bg-red-50">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-700">
                Students not meeting eligibility criteria - auto-flagged for review
              </AlertDescription>
            </Alert>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {ineligibleStudents.slice(0, 10).map(student => (
                <div key={student.id} className="flex items-center justify-between p-2 bg-red-50 rounded">
                  <div>
                    <p className="font-medium text-sm">{student.fullName}</p>
                    <p className="text-xs text-gray-600">{student.rollNumber} • {student.program}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${getAttendanceColor(student.attendance)}`}>
                      {student.attendance}%
                    </p>
                    <div className="flex space-x-1">
                      {getFeesStatusBadge(student.feesStatus)}
                    </div>
                  </div>
                </div>
              ))}
              {ineligibleStudents.length > 10 && (
                <p className="text-sm text-gray-500 text-center">
                  +{ineligibleStudents.length - 10} more students
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Student List */}
      <Card className="card">
        <CardHeader>
          <CardTitle>Student Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Roll Number</th>
                  <th className="text-left p-2">Name</th>
                  <th className="text-left p-2">Program</th>
                  <th className="text-left p-2">Semester</th>
                  <th className="text-left p-2">Attendance</th>
                  <th className="text-left p-2">Fees Status</th>
                  <th className="text-left p-2">No Dues</th>
                  <th className="text-left p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map(student => (
                  <tr key={student.id} className="border-b hover:bg-gray-50">
                    <td className="p-2 font-medium">{student.rollNumber}</td>
                    <td className="p-2">{student.fullName}</td>
                    <td className="p-2">{student.program}</td>
                    <td className="p-2">{student.semester}</td>
                    <td className={`p-2 font-medium ${getAttendanceColor(student.attendance)}`}>
                      {student.attendance}%
                    </td>
                    <td className="p-2">{getFeesStatusBadge(student.feesStatus)}</td>
                    <td className="p-2">
                      <div className="flex space-x-1">
                        {Object.entries(student.noDuesStatus).map(([key, status]) => (
                          <span
                            key={key}
                            className={`w-2 h-2 rounded-full ${status ? 'bg-green-500' : 'bg-red-500'}`}
                            title={`${key}: ${status ? 'Clear' : 'Pending'}`}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="p-2">
                      {student.attendance >= 75 && 
                       student.feesStatus === 'paid' && 
                       Object.values(student.noDuesStatus).every(s => s) ? (
                        <Badge className="badge-success">Eligible</Badge>
                      ) : (
                        <Badge className="badge-danger">Ineligible</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}