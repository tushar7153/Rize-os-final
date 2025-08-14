import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Profile() {
  const [profile, setProfile] = useState({ name: '', bio: '', linkedInUrl: '', walletAddress: '', skills: [] });
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Please login to view your profile');
        setLoading(false);
        return;
      }

      const response = await axios.get('http://localhost:8000/profile', { 
        headers: { 'Authorization': `Bearer ${token}` } 
      });
      setProfile(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load profile');
      setLoading(false);
    }
  };

  const handleChange = e => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleSave = async () => {
    try {
      setError('');
      setSuccess('');
      const token = localStorage.getItem('token');
      
      if (!token) {
        setError('Please login to update your profile');
        return;
      }

      const response = await axios.put('http://localhost:8000/profile', profile, { 
        headers: { 'Authorization': `Bearer ${token}` } 
      });
      
      setProfile(response.data);
      setSuccess('Profile updated successfully!');
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update profile');
    }
  };

  const handleExtractSkills = async () => {
    try {
      setError('');
      const token = localStorage.getItem('token');
      
      if (!token) {
        setError('Please login to extract skills');
        return;
      }

      const res = await axios.post('http://localhost:8000/ai/extract-skills', 
        { bio: profile.bio }, 
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
      setProfile({ ...profile, skills: res.data.skills });
      setSuccess('Skills extracted from bio!');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to extract skills');
    }
  };

  const handleCancel = () => {
    setEditing(false);
    fetchProfile(); // Reset to original data
    setError('');
    setSuccess('');
  };

  if (loading) {
    return (
      <div className="p-12 max-w-2xl mx-auto bg-background min-h-screen animate-fade-in flex flex-col items-center gap-8">
        <div className="text-center text-muted font-body animate-fade-in">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="p-12 max-w-2xl mx-auto bg-background min-h-screen animate-fade-in flex flex-col items-center gap-8">
      <h2 className="text-4xl font-extrabold mb-4 font-display text-primary animate-slide-up">Profile</h2>
      <div className="bg-surface p-10 rounded-2xl shadow-2xl space-y-6 border-l-8 border-accent animate-slide-up w-full flex flex-col items-center gap-4">
        <div className="w-full">
          <label className="block text-sm font-medium text-muted mb-2">Name</label>
          <input 
            name="name" 
            value={profile.name} 
            onChange={handleChange} 
            className="w-full p-3 border-2 border-muted rounded-lg font-body bg-background text-muted focus:border-primary focus:outline-none animate-fade-in" 
            disabled={!editing}
            placeholder="Enter your name"
          />
        </div>
        
        <div className="w-full">
          <label className="block text-sm font-medium text-muted mb-2">Bio</label>
          <textarea 
            name="bio" 
            value={profile.bio} 
            onChange={handleChange} 
            className="w-full p-3 border-2 border-muted rounded-lg font-body bg-background text-muted focus:border-primary focus:outline-none animate-fade-in" 
            disabled={!editing}
            placeholder="Tell us about yourself"
            rows="4"
          />
        </div>
        
        <div className="w-full">
          <label className="block text-sm font-medium text-muted mb-2">LinkedIn URL</label>
          <input 
            name="linkedInUrl" 
            value={profile.linkedInUrl} 
            onChange={handleChange} 
            className="w-full p-3 border-2 border-muted rounded-lg font-body bg-background text-muted focus:border-primary focus:outline-none animate-fade-in" 
            disabled={!editing}
            placeholder="https://linkedin.com/in/yourprofile"
          />
        </div>
        
        <div className="w-full">
          <label className="block text-sm font-medium text-muted mb-2">Wallet Address</label>
          <input 
            name="walletAddress" 
            value={profile.walletAddress || 'Not connected'} 
            className="w-full p-3 border-2 border-muted rounded-lg font-body bg-muted text-background animate-fade-in" 
            disabled 
            placeholder="Connect your wallet to set address"
          />
        </div>
        
        <div className="w-full">
          <label className="block text-sm font-medium text-muted mb-2">Skills</label>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-muted">{profile.skills.length > 0 ? profile.skills.join(', ') : 'No skills added yet'}</span>
            {editing && (
              <button 
                onClick={handleExtractSkills} 
                className="ml-4 bg-accent text-white px-4 py-2 rounded-lg font-bold font-display shadow hover:bg-primary transition-all animate-bounce-in text-sm"
              >
                Extract from Bio
              </button>
            )}
          </div>
        </div>
        
        <div className="w-full flex gap-4">
          {editing ? (
            <>
              <button 
                onClick={handleSave} 
                className="flex-1 bg-primary text-white px-6 py-3 rounded-lg font-bold font-display shadow hover:bg-accent transition-all animate-bounce-in"
              >
                Save Changes
              </button>
              <button 
                onClick={handleCancel} 
                className="flex-1 bg-muted text-muted px-6 py-3 rounded-lg font-bold font-display shadow hover:bg-accent hover:text-white transition-all animate-bounce-in"
              >
                Cancel
              </button>
            </>
          ) : (
            <button 
              onClick={() => setEditing(true)} 
              className="w-full bg-accent text-white px-6 py-3 rounded-lg font-bold font-display shadow hover:bg-primary transition-all animate-bounce-in"
            >
              Edit Profile
            </button>
          )}
        </div>
        
        {success && <div className="text-primary font-semibold animate-bounce-in w-full text-center bg-primary/10 p-3 rounded-lg">{success}</div>}
        {error && <div className="text-secondary font-semibold animate-bounce-in w-full text-center bg-secondary/10 p-3 rounded-lg">{error}</div>}
      </div>
    </div>
  );
} 