import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API functions
export const authApi = {
  login: (credentials: { username: string; password: string }) =>
    api.post('/api/auth/login', credentials),
  
  register: (userData: { 
    username: string; 
    email: string; 
    password: string; 
    fullName: string; 
    role?: string; 
    department?: string; 
  }) =>
    api.post('/api/auth/register', userData),
  
  getCurrentUser: () =>
    api.get('/api/auth/me'),
};

// Dashboard API functions
export const dashboardApi = {
  getStudentDashboard: () =>
    api.get('/api/dashboard/student'),
  
  getDeanDashboard: () =>
    api.get('/api/dashboard/dean'),
  
  getCoeDashboard: () =>
    api.get('/api/dashboard/coe'),
  
  getSystemStats: () =>
    api.get('/api/admin/system-stats'),
};

// Students API functions
export const studentsApi = {
  getStudents: () =>
    api.get('/api/students'),
  
  getStudentById: (id: number) =>
    api.get(`/api/students/${id}`),
};

// Subjects API functions
export const subjectsApi = {
  getSubjects: () =>
    api.get('/api/subjects'),
  
  getSubjectById: (id: number) =>
    api.get(`/api/subjects/${id}`),
};

// Examinations API functions
export const examinationsApi = {
  getExaminations: () =>
    api.get('/api/examinations'),
  
  getExaminationById: (id: number) =>
    api.get(`/api/examinations/${id}`),
};

// Evaluations API functions
export const evaluationsApi = {
  getEvaluations: () =>
    api.get('/api/evaluations'),
  
  getEvaluationById: (id: number) =>
    api.get(`/api/evaluations/${id}`),
};

// Answer scripts API functions
export const answerScriptsApi = {
  getAnswerScripts: () =>
    api.get('/api/answer-scripts'),
  
  getAnswerScriptById: (id: number) =>
    api.get(`/api/answer-scripts/${id}`),
};

// Notifications API functions
export const notificationsApi = {
  getNotifications: () =>
    api.get('/api/notifications'),
  
  markAsRead: (id: number) =>
    api.put(`/api/notifications/${id}/read`),
};

// Exam registrations API functions
export const examRegistrationsApi = {
  getRegistrations: (studentId?: number) =>
    api.get('/api/exam-registrations', { params: { studentId } }),
  
  getRegistrationById: (id: number) =>
    api.get(`/api/exam-registrations/${id}`),
};

// Results API functions
export const resultsApi = {
  getResults: (studentId?: number, examId?: number) =>
    api.get('/api/results', { params: { studentId, examId } }),
  
  getResultById: (id: number) =>
    api.get(`/api/results/${id}`),
};

// Question papers API functions
export const questionPapersApi = {
  getQuestionPapers: (examId?: number) =>
    api.get('/api/question-papers', { params: { examId } }),
  
  getQuestionPaperById: (id: number) =>
    api.get(`/api/question-papers/${id}`),
};

// Hall tickets API functions
export const hallTicketsApi = {
  getHallTicket: (registrationId: number) =>
    api.get(`/api/hall-tickets/${registrationId}`),
};

// AI Analytics API functions
export const aiAnalyticsApi = {
  getAnalytics: (entityType: string, entityId: number) =>
    api.get('/api/ai-analytics', { params: { entityType, entityId } }),
};

// User profile API functions
export const userApi = {
  getProfile: () =>
    api.get('/api/user/profile'),
  
  updateProfile: (profileData: any) =>
    api.put('/api/user/profile', profileData),
};

// Health check
export const healthApi = {
  getHealth: () =>
    api.get('/api/health'),
};

export default api;