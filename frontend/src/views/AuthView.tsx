import React, { useState } from 'react';
import { User, Lock, ArrowRight } from 'lucide-react';
import { API_BASE } from '../utils';

interface AuthViewProps {
  onLoginSuccess: (token: string, username: string) => void;
}

export const AuthView = ({ onLoginSuccess }: AuthViewProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isLogin ? '/api/login' : '/api/register';

    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Something went wrong');

      if (isLogin) {
        onLoginSuccess(data.access_token, data.username);
      } else {
        setIsLogin(true);
        setError('Registration successful! Please login.');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 z-10 relative">
      <div className="w-full max-w-md bg-slate-900/50 backdrop-blur-xl border border-rose-900/30 p-8 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-2 text-center">
          {isLogin ? 'Welcome Back' : 'Join OtakuScope'}
        </h2>
        <p className="text-slate-400 text-center mb-8">
          {isLogin ? 'Login to access your library' : 'Create an account to start collecting'}
        </p>

        {error && (
          <div className="bg-red-500/10 text-red-400 p-3 rounded-lg mb-4 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <div className="relative">
              <User className="absolute left-3 top-3 text-slate-500 w-5 h-5" />
              <input 
                type="text" placeholder="Username"
                value={username} onChange={e => setUsername(e.target.value)}
                className="w-full bg-slate-800 text-white pl-10 p-3 rounded-xl outline-none focus:ring-2 ring-rose-500 transition-all"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-slate-500 w-5 h-5" />
              <input 
                type="password" placeholder="Password"
                value={password} onChange={e => setPassword(e.target.value)}
                className="w-full bg-slate-800 text-white pl-10 p-3 rounded-xl outline-none focus:ring-2 ring-rose-500 transition-all"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-rose-600 hover:bg-rose-500 text-white p-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? 'Processing...' : isLogin ? 'Login' : 'Sign Up'} 
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="mt-6 text-center text-slate-400 text-sm">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-rose-400 hover:text-rose-300 font-bold hover:underline"
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </div>
      </div>
    </div>
  );
};