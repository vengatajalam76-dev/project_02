import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store';
import { Activity, User, Lock, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export function Login() {
  const navigate = useNavigate();
  const { login, users } = useAppStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    // Demo authentication logic: Match by role name or exact email, and verify password
    const user = users.find(
      u => u.role.toLowerCase() === username.toLowerCase().trim() || 
           u.email.toLowerCase() === username.toLowerCase().trim()
    );

    if (user && password === 'vengat01') {
      login(user.id);
      
      const redirects: Record<string, string> = {
        ADMIN: '/admin/dashboard',
        DOCTOR: '/doctor/dashboard',
        NURSE: '/nurse/dashboard',
        RECEPTIONIST: '/reception/dashboard',
        PHARMACIST: '/pharmacy/dashboard',
        LAB_TECHNICIAN: '/lab/dashboard',
        PATIENT: '/patient/dashboard',
      };
      navigate(redirects[user.role] || '/unauthorized');
    } else {
      setError('Invalid username or password. (Hint: try "admin", "doctor", or "patient")');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="mb-8 text-center relative z-10">
        <div className="inline-flex items-center justify-center h-16 w-16 bg-primary-900 text-secondary-500 rounded-2xl mb-4 shadow-lg ring-4 ring-primary-900/20">
          <Activity size={32} strokeWidth={2.5} />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">SmartCare Nexus</h1>
        <p className="text-slate-500 mt-2 font-medium">Secure Healthcare Access</p>
      </div>

      <Card className="w-full max-w-md border border-white/50 shadow-2xl shadow-slate-200/50 bg-white/70 backdrop-blur-xl relative z-10">
        <CardContent className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-xl font-semibold text-slate-800">Welcome Back</h2>
            <p className="text-sm text-slate-500 mt-1">Please sign in to your account</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="flex items-start gap-2 p-3 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Username or Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white/50 transition-colors"
                  placeholder="e.g. admin, doctor, patient"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700">Password</label>
                <a href="#" className="text-xs font-medium text-primary-600 hover:text-primary-700">Forgot password?</a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white/50 transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <Button type="submit" className="w-full py-2.5 text-base rounded-xl mt-4 shadow-md hover:shadow-lg transition-all" variant="primary">
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
      
      <p className="mt-8 text-sm text-slate-400 relative z-10 font-medium">
        &copy; {new Date().getFullYear()} SmartCare Nexus. All rights reserved.
      </p>
    </div>
  );
}
