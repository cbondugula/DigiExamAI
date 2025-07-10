import React, { useEffect } from 'react';
import { Route, Switch } from 'wouter';
import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from './components/ThemeProvider';
import { queryClient } from '@/lib/queryClient';
import { useAuth, initializeAuth } from '@/hooks/useAuth';
import { Dashboard } from './pages/DashboardNew';
import Login from './pages/Login';
import Register from './pages/Register';
import { ExamCenter } from './pages/ExamCenter';
import { Results } from './pages/Results';
import { Settings } from './pages/Settings';
import { Documents } from './pages/Documents';
import { DeanDashboard } from './pages/DeanDashboard';
import { CoEDashboard } from './pages/CoEDashboard';
import { EvaluatorDashboard } from './pages/EvaluatorDashboard';
import { Navigation } from './components/Navigation';
import './index.css';

// Initialize auth on app start
initializeAuth();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

function AppContent() {
  const { user, token } = useAuth();
  const isAuthenticated = !!user && !!token;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      {isAuthenticated && <Navigation />}
      
      <main className={isAuthenticated ? "ml-64 p-8" : "p-0"}>
        <Switch>
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/dean-dashboard" component={DeanDashboard} />
          <Route path="/coe-dashboard" component={CoEDashboard} />
          <Route path="/evaluator-dashboard" component={EvaluatorDashboard} />
          <Route path="/exam-center" component={ExamCenter} />
          <Route path="/results" component={Results} />
          <Route path="/settings" component={Settings} />
          <Route path="/documents" component={Documents} />
          <Route path="/">
            {isAuthenticated ? <Dashboard /> : <Login />}
          </Route>
        </Switch>
      </main>
    </div>
  );
}

export default App;