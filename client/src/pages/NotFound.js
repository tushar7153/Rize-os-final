import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background animate-fade-in gap-8">
      <h1 className="text-6xl font-extrabold mb-6 font-display text-primary animate-bounce-in">404 - Page Not Found</h1>
      <Link to="/dashboard" className="text-secondary underline font-bold text-lg hover:text-primary transition-all animate-slide-up">Go to Dashboard</Link>
    </div>
  );
} 