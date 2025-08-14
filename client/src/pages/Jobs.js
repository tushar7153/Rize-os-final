import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [suggested, setSuggested] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'free', 'paid'
  
  useEffect(() => {
    axios.get('http://localhost:8000/jobs').then(res => setJobs(res.data));
  }, []);

  const suggestJobs = async () => {
    const res = await axios.post('http://localhost:8000/jobs/suggest', { skills: ['JavaScript', 'React'] });
    setSuggested(res.data.jobs);
  };

  const filteredJobs = jobs.filter(job => {
    if (filter === 'all') return true;
    if (filter === 'free') return !job.isPaid;
    if (filter === 'paid') return job.isPaid;
    return true;
  });

  return (
    <div className="p-12 bg-background min-h-screen animate-fade-in flex flex-col items-center gap-8">
      <h2 className="text-4xl font-extrabold mb-4 font-display text-primary animate-slide-up">Job Feed</h2>
      
      {/* Filter Controls */}
      <div className="flex gap-4 mb-8">
        <button 
          onClick={() => setFilter('all')} 
          className={`px-6 py-3 rounded-lg font-bold font-display shadow transition-all animate-bounce-in ${
            filter === 'all' 
              ? 'bg-primary text-white' 
              : 'bg-surface text-muted hover:bg-accent hover:text-white'
          }`}
        >
          All Jobs ({jobs.length})
        </button>
        <button 
          onClick={() => setFilter('free')} 
          className={`px-6 py-3 rounded-lg font-bold font-display shadow transition-all animate-bounce-in ${
            filter === 'free' 
              ? 'bg-primary text-white' 
              : 'bg-surface text-muted hover:bg-accent hover:text-white'
          }`}
        >
          Free Jobs ({jobs.filter(job => !job.isPaid).length})
        </button>
        <button 
          onClick={() => setFilter('paid')} 
          className={`px-6 py-3 rounded-lg font-bold font-display shadow transition-all animate-bounce-in ${
            filter === 'paid' 
              ? 'bg-secondary text-white' 
              : 'bg-surface text-muted hover:bg-accent hover:text-white'
          }`}
        >
          Paid Jobs ({jobs.filter(job => job.isPaid).length})
        </button>
      </div>

      <button onClick={suggestJobs} className="mb-8 bg-secondary text-white px-6 py-3 rounded-lg font-bold font-display shadow hover:bg-primary transition-all animate-bounce-in">Suggest Jobs for Me</button>
      
      <div className="space-y-6 w-full max-w-2xl">
        {filteredJobs.map(job => (
          <div key={job._id} className={`p-6 rounded-2xl shadow-lg border-l-8 animate-slide-up flex flex-col gap-2 ${
            job.isPaid 
              ? 'bg-surface border-secondary' 
              : 'bg-primary/10 border-primary'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-2xl font-extrabold font-display text-secondary animate-bounce-in">{job.title}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                job.isPaid 
                  ? 'bg-secondary text-white' 
                  : 'bg-primary text-white'
              }`}>
                {job.isPaid ? 'PAID' : 'FREE'}
              </span>
            </div>
            <p className="text-muted mb-3 font-body animate-fade-in">{job.description}</p>
            <div className="mb-2">
              <span className="font-bold text-accent">Skills:</span> <span className="text-muted">{job.skills.join(', ')}</span>
            </div>
            {job.budget && (
              <div className="mb-2">
                <span className="font-bold text-accent">Budget:</span> <span className="text-muted">${job.budget}</span>
              </div>
            )}
            {job.location && (
              <div className="mb-2">
                <span className="font-bold text-accent">Location:</span> <span className="text-muted">{job.location}</span>
              </div>
            )}
            <div className="text-sm text-muted font-body">Posted by: {job.postedBy?.name || 'Unknown'}</div>
            {job.txHash && (
              <div className="text-xs text-accent font-mono bg-accent/10 p-2 rounded mt-2">
                TX: {job.txHash.substring(0, 10)}...{job.txHash.substring(job.txHash.length - 8)}
              </div>
            )}
          </div>
        ))}
      </div>
      
      {filteredJobs.length === 0 && (
        <div className="text-center text-muted font-body animate-fade-in">
          {filter === 'all' ? 'No jobs available yet.' : `No ${filter} jobs available.`}
        </div>
      )}

      {suggested.length > 0 && (
        <div className="mt-12 animate-fade-in w-full max-w-2xl">
          <h3 className="text-2xl font-extrabold mb-4 font-display text-accent animate-slide-up">Suggested Jobs</h3>
          <div className="space-y-4">
            {suggested.map(job => (
              <div key={job._id} className="bg-accent/10 p-4 rounded-xl border border-accent animate-bounce-in">
                <div className="font-extrabold text-primary font-display">{job.title}</div>
                <div className="text-sm text-muted font-body">{job.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
} 