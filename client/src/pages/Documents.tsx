import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  FileText, 
  Download, 
  Eye, 
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  Search,
  Filter,
  Upload,
  Printer
} from 'lucide-react';

export function Documents() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const documents = [
    {
      id: 1,
      name: 'Mathematics Mid-term Hall Ticket',
      type: 'hall-ticket',
      date: '2025-07-15',
      status: 'available',
      size: '245 KB',
      downloadUrl: '#'
    },
    {
      id: 2,
      name: 'Physics Final Exam Result',
      type: 'result',
      date: '2025-07-10',
      status: 'available',
      size: '186 KB',
      downloadUrl: '#'
    },
    {
      id: 3,
      name: 'Student ID Card',
      type: 'id-card',
      date: '2025-07-01',
      status: 'available',
      size: '512 KB',
      downloadUrl: '#'
    },
    {
      id: 4,
      name: 'Chemistry Quiz Hall Ticket',
      type: 'hall-ticket',
      date: '2025-07-08',
      status: 'available',
      size: '238 KB',
      downloadUrl: '#'
    },
    {
      id: 5,
      name: 'Annual Registration Certificate',
      type: 'certificate',
      date: '2025-06-20',
      status: 'available',
      size: '421 KB',
      downloadUrl: '#'
    },
    {
      id: 6,
      name: 'Transcript (Semester 6)',
      type: 'transcript',
      date: '2025-06-15',
      status: 'processing',
      size: '0 KB',
      downloadUrl: '#'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return <Badge className="badge-success">Available</Badge>;
      case 'processing':
        return <Badge className="badge-warning">Processing</Badge>;
      case 'expired':
        return <Badge className="badge-danger">Expired</Badge>;
      default:
        return <Badge className="badge-info">Unknown</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'hall-ticket':
        return <FileText className="w-5 h-5 text-blue-600" />;
      case 'result':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'certificate':
        return <FileText className="w-5 h-5 text-purple-600" />;
      case 'transcript':
        return <FileText className="w-5 h-5 text-orange-600" />;
      case 'id-card':
        return <FileText className="w-5 h-5 text-indigo-600" />;
      default:
        return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || doc.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Documents</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Access and download your academic documents
          </p>
        </div>
        <Button className="btn-primary">
          <Upload className="w-4 h-4 mr-2" />
          Upload Document
        </Button>
      </div>

      {/* Search and Filter */}
      <Card className="card">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input pl-10"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="form-input"
              >
                <option value="all">All Types</option>
                <option value="hall-ticket">Hall Tickets</option>
                <option value="result">Results</option>
                <option value="certificate">Certificates</option>
                <option value="transcript">Transcripts</option>
                <option value="id-card">ID Cards</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{documents.length}</div>
            <div className="text-sm text-gray-600">Total Documents</div>
          </CardContent>
        </Card>
        <Card className="card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {documents.filter(d => d.status === 'available').length}
            </div>
            <div className="text-sm text-gray-600">Available</div>
          </CardContent>
        </Card>
        <Card className="card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {documents.filter(d => d.status === 'processing').length}
            </div>
            <div className="text-sm text-gray-600">Processing</div>
          </CardContent>
        </Card>
        <Card className="card">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {documents.filter(d => d.type === 'certificate').length}
            </div>
            <div className="text-sm text-gray-600">Certificates</div>
          </CardContent>
        </Card>
      </div>

      {/* Documents List */}
      <Card className="card">
        <CardHeader>
          <CardTitle>Your Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredDocuments.map((document) => (
              <div
                key={document.id}
                className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                    {getTypeIcon(document.type)}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {document.name}
                    </h3>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-sm text-gray-500 flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {new Date(document.date).toLocaleDateString()}
                      </span>
                      <span className="text-sm text-gray-500">{document.size}</span>
                      {getStatusBadge(document.status)}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {document.status === 'available' ? (
                    <>
                      <Button variant="outline" size="sm" className="btn-secondary">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button size="sm" className="btn-primary">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    </>
                  ) : (
                    <div className="flex items-center space-x-2 text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">Processing...</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredDocuments.length === 0 && (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No documents found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search terms or filters.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Help Section */}
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Documents are automatically generated and made available after exam completion or registration. 
          If you're missing a document, please contact the administration office.
        </AlertDescription>
      </Alert>
    </div>
  );
}