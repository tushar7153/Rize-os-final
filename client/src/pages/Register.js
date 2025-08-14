import React, { useState } from 'react';
import axios from 'axios';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8000/auth/register', { name, email, password });
      setSuccess('Registration successful! Please login.');
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
      setSuccess('');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <form onSubmit={handleSubmit} className="bg-surface p-10 rounded-2xl shadow-2xl w-full max-w-md border-2 border-primary animate-slide-up flex flex-col gap-4 items-center">
        <h2 className="text-3xl font-extrabold mb-2 font-display text-primary tracking-wide animate-bounce-in">Register</h2>
        {error && <div className="text-secondary mb-2 font-semibold animate-bounce-in w-full text-center">{error}</div>}
        {success && <div className="text-accent mb-2 font-semibold animate-bounce-in w-full text-center">{success}</div>}
        <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="w-full p-3 border-2 border-muted rounded-lg font-body bg-background text-muted placeholder-muted focus:border-primary focus:outline-none animate-fade-in" required />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-3 border-2 border-muted rounded-lg font-body bg-background text-muted placeholder-muted focus:border-primary focus:outline-none animate-fade-in" required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-3 border-2 border-muted rounded-lg font-body bg-background text-muted placeholder-muted focus:border-primary focus:outline-none animate-fade-in" required />
        <button type="submit" className="w-full bg-secondary text-white p-3 rounded-lg font-bold font-display text-lg shadow hover:bg-primary transition-all animate-bounce-in">Register</button>
      </form>
      <div className="mt-6 text-center animate-fade-in">
        <span className="text-muted font-body">Already have an account? </span>
        <a href="/login" className="text-primary underline hover:text-secondary font-semibold">Login</a>
      </div>
    </div>
  );
} 