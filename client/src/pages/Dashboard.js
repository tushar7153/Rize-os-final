import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { logout } from '../utils/auth';
import axios from 'axios';

export default function Dashboard() {
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentJobs = async () => {
      try {
        const response = await axios.get('http://localhost:8000/jobs');
        // Get the 5 most recent jobs
        const recent = response.data.slice(0, 5);
        setRecentJobs(recent);
      } catch (error) {
        console.error('Failed to fetch recent jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentJobs();
  }, []);

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="w-64 bg-primary text-white shadow-xl p-8 flex flex-col rounded-tr-3xl rounded-br-3xl items-center gap-8">
        <h1 className="text-3xl font-extrabold font-display tracking-wide mb-4">Job Portal</h1>
        <nav className="flex-1 flex flex-col gap-4 w-full items-center">
          <Link to="/dashboard" className="w-full text-center py-3 px-6 rounded-lg hover:bg-accent hover:text-white transition-all font-semibold animate-fade-in">Dashboard</Link>
          <Link to="/jobs" className="w-full text-center py-3 px-6 rounded-lg hover:bg-accent hover:text-white transition-all font-semibold animate-fade-in">Jobs</Link>
          <Link to="/post-job" className="w-full text-center py-3 px-6 rounded-lg hover:bg-accent hover:text-white transition-all font-semibold animate-fade-in">Post Job</Link>
          <Link to="/profile" className="w-full text-center py-3 px-6 rounded-lg hover:bg-accent hover:text-white transition-all font-semibold animate-fade-in">Profile</Link>
          <Link to="/posts" className="w-full text-center py-3 px-6 rounded-lg hover:bg-accent hover:text-white transition-all font-semibold animate-fade-in">Social Posts</Link>
        </nav>
        <button className="mt-8 bg-secondary text-white py-3 w-full rounded-lg font-bold shadow hover:bg-accent hover:text-white transition-all animate-bounce-in" onClick={logout}>Logout</button>
      </aside>
      <main className="flex-1 p-16 bg-background min-h-screen flex flex-col items-center gap-8 animate-fade-in">
        <h2 className="text-4xl font-extrabold mb-4 font-display text-primary animate-slide-up">Welcome to your Dashboard</h2>
        
        <div className="w-full max-w-4xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-primary">Recent Job Opportunities</h3>
            <Link to="/jobs" className="text-accent hover:text-primary font-semibold transition-colors">
              View All Jobs →
            </Link>
          </div>
          
          {loading ? (
            <div className="text-center text-muted font-body animate-fade-in">Loading recent jobs...</div>
          ) : recentJobs.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {recentJobs.map(job => (
                <div key={job._id} className={`p-6 rounded-2xl shadow-lg border-l-8 animate-slide-up ${
                  job.isPaid 
                    ? 'bg-surface border-secondary' 
                    : 'bg-primary/10 border-primary'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xl font-bold text-secondary">{job.title}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      job.isPaid 
                        ? 'bg-secondary text-white' 
                        : 'bg-primary text-white'
                    }`}>
                      {job.isPaid ? 'PAID' : 'FREE'}
                    </span>
                  </div>
                  <p className="text-muted mb-3 font-body text-sm line-clamp-3">{job.description}</p>
                  <div className="mb-3">
                    <span className="font-bold text-accent text-sm">Skills:</span> 
                    <span className="text-muted text-sm ml-2">{job.skills.slice(0, 3).join(', ')}</span>
                    {job.skills.length > 3 && <span className="text-muted text-sm">...</span>}
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted">
                    <span>Posted by: {job.postedBy?.name || 'Unknown'}</span>
                    <Link to="/jobs" className="text-accent hover:text-primary font-semibold">
                      View Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted font-body animate-fade-in">
              <p className="mb-4">No jobs available yet.</p>
              <Link to="/post-job" className="text-accent hover:text-primary font-semibold">
                Be the first to post a job! →
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
} 