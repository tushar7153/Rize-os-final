import React, { useState } from 'react';
import axios from 'axios';
import { login as doLogin } from '../utils/auth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('http://localhost:8000/auth/login', { email, password });
      doLogin(res.data.token);
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <form onSubmit={handleSubmit} className="bg-surface p-10 rounded-2xl shadow-2xl w-full max-w-md border-2 border-primary animate-slide-up flex flex-col gap-4 items-center">
        <h2 className="text-3xl font-extrabold mb-2 font-display text-primary tracking-wide animate-bounce-in">Login</h2>
        {error && <div className="text-secondary mb-2 font-semibold animate-bounce-in w-full text-center">{error}</div>}
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-3 border-2 border-muted rounded-lg font-body bg-background text-muted placeholder-muted focus:border-primary focus:outline-none animate-fade-in" required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-3 border-2 border-muted rounded-lg font-body bg-background text-muted placeholder-muted focus:border-primary focus:outline-none animate-fade-in" required />
        <button type="submit" className="w-full bg-secondary text-white p-3 rounded-lg font-bold font-display text-lg shadow hover:bg-primary transition-all animate-bounce-in" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
      </form>
      <div className="mt-6 text-center animate-fade-in">
        <span className="text-muted font-body">Don't have an account? </span>
        <a href="/register" className="text-primary underline hover:text-secondary font-semibold">Register</a>
      </div>
    </div>
  );
} 