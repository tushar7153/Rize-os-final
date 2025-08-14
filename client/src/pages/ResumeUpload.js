import React, { useState } from 'react';
import axios from 'axios';

export default function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [error, setError] = useState('');

  const handleFileChange = e => setFile(e.target.files[0]);

  const handleUpload = async e => {
    e.preventDefault();
    setError('');
    if (!file) return setError('Please select a file');
    // Stub: just send file name as text
    try {
      const text = file.name;
      const res = await axios.post('http://localhost:8000/ai/extract-skills', { bio: text });
      setSkills(res.data.skills);
    } catch (err) {
      setError('Failed to extract skills');
    }
  };

  return (
    <div className="p-12 max-w-2xl mx-auto bg-background min-h-screen animate-fade-in flex flex-col items-center gap-8">
      <h2 className="text-4xl font-extrabold mb-4 font-display text-primary animate-slide-up">Upload Resume</h2>
      <form onSubmit={handleUpload} className="bg-surface p-10 rounded-2xl shadow-2xl space-y-6 border-l-8 border-accent animate-slide-up w-full flex flex-col items-center gap-4">
        <input type="file" accept=".pdf,.txt" onChange={handleFileChange} className="w-full p-3 border-2 border-muted rounded-lg font-body bg-background text-muted focus:border-primary focus:outline-none animate-fade-in" />
        <button type="submit" className="w-full bg-secondary text-white p-3 rounded-lg font-bold font-display text-lg shadow hover:bg-primary transition-all animate-bounce-in">Extract Skills</button>
        {error && <div className="text-secondary font-semibold animate-bounce-in w-full text-center">{error}</div>}
        {skills.length > 0 && <div className="text-primary font-semibold animate-bounce-in w-full text-center">Extracted Skills: {skills.join(', ')}</div>}
      </form>
    </div>
  );
} 