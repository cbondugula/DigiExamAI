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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 flex min-h-screen">
        {/* Left Panel - Branding */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-16 py-24">
          <div className="max-w-lg">
            {/* Logo Section */}
            <div className="mb-12">
              <div className="flex items-center mb-8">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/25">
                    <Stethoscope className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                </div>
                <div className="ml-4">
                  <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent">
                    MediExam Pro
                  </h1>
                  <p className="text-cyan-300 text-lg font-medium mt-1">
                    Advanced Medical Examination Platform
                  </p>
                </div>
              </div>

              {/* Premium Description Card */}
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 mb-8 shadow-2xl">
                <div className="flex items-center mb-4">
                  <Shield className="h-6 w-6 text-emerald-400 mr-3" />
                  <h3 className="text-xl font-semibold text-white">
                    Enterprise-Grade Security
                  </h3>
                </div>
                <p className="text-cyan-100 leading-relaxed">
                  Comprehensive digital examination management for Indian medical institutions. 
                  Supporting MBBS, BDS, Nursing, Pharmacy programs with AI-powered evaluation 
                  and biometric verification.
                </p>
              </div>

              {/* Feature Pills */}
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div 
                    key={index} 
                    className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center">
                        <feature.icon className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-white font-medium text-sm">{feature.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Login Form */}
        <div className="flex-1 flex items-center justify-center px-8 py-12 relative">
          <div className="w-full max-w-md relative z-10">
            {/* Mobile Logo */}
            <div className="lg:hidden mb-8 text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center mr-3">
                  <Stethoscope className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-white">MediExam Pro</h1>
              </div>
              <p className="text-cyan-300">Advanced Digital Examination Platform</p>
            </div>

            {/* Login Card */}
            <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 shadow-2xl">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2 text-white">
                  Welcome Back
                </h2>
                <p className="text-cyan-200">
                  Sign in to access your examination dashboard
                </p>
              </div>

              {error && (
                <div className="mb-6 bg-red-500/10 border border-red-500/20 rounded-2xl p-4 backdrop-blur-lg">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <Shield className="h-4 w-4 text-white" />
                    </div>
                    <p className="text-red-300 font-medium">{error}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-white font-semibold text-sm">
                    Username
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-cyan-300" />
                    <input
                      id="username"
                      name="username"
                      type="text"
                      value={credentials.username}
                      onChange={handleChange}
                      required
                      placeholder="Enter your username"
                      className="w-full pl-12 pr-4 py-4 bg-white/5 backdrop-blur-lg border border-white/20 rounded-xl focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 focus:outline-none text-white placeholder-cyan-300 font-medium transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-white font-semibold text-sm">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-cyan-300" />
                    <input
                      id="password"
                      name="password"
                      type="password"
                      value={credentials.password}
                      onChange={handleChange}
                      required
                      placeholder="Enter your password"
                      className="w-full pl-12 pr-4 py-4 bg-white/5 backdrop-blur-lg border border-white/20 rounded-xl focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 focus:outline-none text-white placeholder-cyan-300 font-medium transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-4 rounded-xl flex items-center justify-center space-x-3 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25 disabled:opacity-50 disabled:hover:scale-100"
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
              <div className="mt-8 pt-6 border-t border-white/20">
                <p className="text-center text-cyan-200 text-sm font-medium mb-4">
                  Demo Accounts Available
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {testAccounts.map((account, index) => (
                    <button
                      key={index}
                      onClick={() => setCredentials({ username: account.username, password: account.password })}
                      className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-3 text-center hover:bg-white/10 hover:scale-105 transition-all duration-300"
                    >
                      <div className={`w-3 h-3 ${account.color} rounded-full mx-auto mb-2`}></div>
                      <p className="text-xs font-semibold text-white">{account.role}</p>
                      <p className="text-xs text-cyan-300">{account.username}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Security Notice */}
            <div className="mt-8 text-center">
              <div className="flex items-center justify-center space-x-2 text-cyan-300">
                <Shield className="h-4 w-4" />
                <span className="text-sm">Secured by enterprise-grade encryption</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}