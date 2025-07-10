import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useLocation } from 'wouter';
import { 
  Stethoscope, 
  Shield, 
  Loader2, 
  Lock, 
  User, 
  ArrowRight,
  GraduationCap,
  Heart,
  Brain,
  Activity
} from 'lucide-react';

export default function Login() {
  const [, navigate] = useLocation();
  const { login, isLoading, error } = useAuth();
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(credentials);
      navigate('/dashboard');
    } catch (error) {
      // Error is handled by the auth store
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  const features = [
    { icon: GraduationCap, text: "MBBS & BDS Examinations" },
    { icon: Heart, text: "Clinical Skills Assessment" },
    { icon: Brain, text: "AI-Powered Evaluation" },
    { icon: Activity, text: "Real-time Proctoring" }
  ];

  const testAccounts = [
    { role: 'Administrator', username: 'admin', password: 'admin123', color: 'bg-red-500' },
    { role: 'Student', username: 'student1', password: 'admin123', color: 'bg-blue-500' },
    { role: 'Faculty', username: 'faculty1', password: 'admin123', color: 'bg-green-500' }
  ];

  return (
    <div className="min-h-screen medical-gradient-bg flex">
      {/* Left Panel - Branding & Features */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div className="flex flex-col justify-center px-16 py-24 text-slate-900">
          {/* Logo & Brand */}
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <div className="medical-icon rounded-2xl p-4 mr-4">
                <Stethoscope className="h-8 w-8 text-sky-500" />
              </div>
              <div>
                <h1 className="medical-heading text-4xl font-bold mb-2">
                  MediExam Pro
                </h1>
                <p className="text-slate-600 text-lg">
                  Advanced Digital Examination Platform
                </p>
              </div>
            </div>
            
            <div className="premium-card p-8 mb-8">
              <h3 className="text-xl font-semibold mb-4 text-slate-800">
                Comprehensive Medical Education Management
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Streamline your medical institution's examination processes with our 
                enterprise-grade platform designed for MBBS, BDS, Nursing, Pharmacy, 
                and Allied Health programs.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="medical-icon rounded-xl p-3">
                    <feature.icon className="h-5 w-5 text-sky-500" />
                  </div>
                  <span className="text-slate-700 font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Floating Elements */}
          <div className="absolute top-20 right-20 medical-icon rounded-full p-6 floating-card">
            <Shield className="h-8 w-8 text-emerald-500" />
          </div>
          <div className="absolute bottom-32 right-32 medical-icon rounded-full p-4 floating-card">
            <Activity className="h-6 w-6 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center px-8 py-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="medical-icon rounded-xl p-3 mr-3">
                <Stethoscope className="h-6 w-6 text-sky-500" />
              </div>
              <h1 className="medical-heading text-2xl font-bold">MediExam Pro</h1>
            </div>
            <p className="text-slate-600">Advanced Digital Examination Platform</p>
          </div>

          {/* Login Card */}
          <div className="premium-card p-8">
            <div className="text-center mb-8">
              <h2 className="medical-heading text-3xl font-bold mb-2">
                Welcome Back
              </h2>
              <p className="text-slate-600">
                Sign in to access your examination dashboard
              </p>
            </div>

            {error && (
              <div className="mb-6 premium-card p-4 border border-red-200 bg-red-50">
                <div className="flex items-center">
                  <div className="medical-error-gradient rounded-full p-1 mr-3">
                    <Shield className="h-4 w-4 text-white" />
                  </div>
                  <p className="text-red-700 font-medium">{error}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-slate-700 font-semibold text-sm">
                  Username
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    id="username"
                    name="username"
                    type="text"
                    value={credentials.username}
                    onChange={handleChange}
                    required
                    placeholder="Enter your username"
                    className="w-full pl-12 pr-4 py-4 glass-card rounded-xl border-0 focus:ring-2 focus:ring-sky-500 focus:outline-none text-slate-900 placeholder-slate-500 font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-slate-700 font-semibold text-sm">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={credentials.password}
                    onChange={handleChange}
                    required
                    placeholder="Enter your password"
                    className="w-full pl-12 pr-4 py-4 glass-card rounded-xl border-0 focus:ring-2 focus:ring-sky-500 focus:outline-none text-slate-900 placeholder-slate-500 font-medium"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full medical-button text-white font-semibold py-4 rounded-xl flex items-center justify-center space-x-3 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <span>Sign In to Dashboard</span>
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </button>
            </form>

            {/* Test Accounts */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="text-center text-slate-600 text-sm font-medium mb-4">
                Demo Accounts Available
              </p>
              <div className="grid grid-cols-3 gap-2">
                {testAccounts.map((account, index) => (
                  <button
                    key={index}
                    onClick={() => setCredentials({ username: account.username, password: account.password })}
                    className="premium-card p-3 text-center hover:scale-105 transition-transform"
                  >
                    <div className={`w-3 h-3 ${account.color} rounded-full mx-auto mb-2`}></div>
                    <p className="text-xs font-semibold text-slate-700">{account.role}</p>
                    <p className="text-xs text-slate-500">{account.username}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="mt-8 text-center">
            <div className="flex items-center justify-center space-x-2 text-slate-600">
              <Shield className="h-4 w-4" />
              <span className="text-sm">Secured by enterprise-grade encryption</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}