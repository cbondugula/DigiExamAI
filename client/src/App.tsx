import React from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { Router, Route, Switch } from 'wouter';
import { ThemeProvider } from './components/ThemeProvider';
import { AuthProvider } from './components/AuthProvider';
import { ToastProvider } from './components/ui/toaster';
import { queryClient } from './lib/queryClient';
import { useAuth } from './lib/auth';

// Import pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import StudentDashboard from './pages/StudentDashboard';
import DeanDashboard from './pages/DeanDashboard';
import CoEDashboard from './pages/CoEDashboard';
import EvaluatorDashboard from './pages/EvaluatorDashboard';
import AdminPage from './pages/AdminPage';
import ExaminationPage from './pages/ExaminationPage';
import ResultsPage from './pages/ResultsPage';
import ProfilePage from './pages/ProfilePage';

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <LoginPage />;
  }
  
  return <>{children}</>;
}

// Role-based Route Component
function RoleBasedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles: string[] }) {
  const { user } = useAuth();
  
  if (!user || !allowedRoles.includes(user.role)) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Access Denied</h1>
          <p className="text-gray-600 dark:text-gray-400">You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }
  
  return <>{children}</>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <Router>
              <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
                <Switch>
                  {/* Public routes */}
                  <Route path="/login" component={LoginPage} />
                  <Route path="/register" component={RegisterPage} />
                  
                  {/* Protected routes */}
                  <Route path="/dashboard">
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  </Route>
                  
                  {/* Role-specific dashboards */}
                  <Route path="/student">
                    <ProtectedRoute>
                      <RoleBasedRoute allowedRoles={['student']}>
                        <StudentDashboard />
                      </RoleBasedRoute>
                    </ProtectedRoute>
                  </Route>
                  
                  <Route path="/dean">
                    <ProtectedRoute>
                      <RoleBasedRoute allowedRoles={['dean']}>
                        <DeanDashboard />
                      </RoleBasedRoute>
                    </ProtectedRoute>
                  </Route>
                  
                  <Route path="/coe">
                    <ProtectedRoute>
                      <RoleBasedRoute allowedRoles={['coe']}>
                        <CoEDashboard />
                      </RoleBasedRoute>
                    </ProtectedRoute>
                  </Route>
                  
                  <Route path="/evaluator">
                    <ProtectedRoute>
                      <RoleBasedRoute allowedRoles={['evaluator']}>
                        <EvaluatorDashboard />
                      </RoleBasedRoute>
                    </ProtectedRoute>
                  </Route>
                  
                  <Route path="/admin">
                    <ProtectedRoute>
                      <RoleBasedRoute allowedRoles={['admin']}>
                        <AdminPage />
                      </RoleBasedRoute>
                    </ProtectedRoute>
                  </Route>
                  
                  {/* Other protected routes */}
                  <Route path="/examination">
                    <ProtectedRoute>
                      <ExaminationPage />
                    </ProtectedRoute>
                  </Route>
                  
                  <Route path="/results">
                    <ProtectedRoute>
                      <ResultsPage />
                    </ProtectedRoute>
                  </Route>
                  
                  <Route path="/profile">
                    <ProtectedRoute>
                      <ProfilePage />
                    </ProtectedRoute>
                  </Route>
                  
                  {/* Default redirect to login */}
                  <Route path="/">
                    <LoginPage />
                  </Route>
                  
                  {/* 404 fallback */}
                  <Route>
                    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                      <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Page Not Found</h1>
                        <p className="text-gray-600 dark:text-gray-400">The page you're looking for doesn't exist.</p>
                      </div>
                    </div>
                  </Route>
                </Switch>
              </div>
            </Router>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;