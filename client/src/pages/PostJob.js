import React, { useState } from 'react';
import axios from 'axios';
import { ethers } from 'ethers';
import { getContract } from '../utils/contract';

const ADMIN_WALLET = '0x000000000000000000000000000000000000dead'; // Replace with real admin wallet
const PLATFORM_FEE = '0.001';

export default function PostJob() {
  const [form, setForm] = useState({ title: '', description: '', skills: '', budget: '', location: '' });
  const [txHash, setTxHash] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [postingType, setPostingType] = useState('free'); // 'free' or 'paid'

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePostJob = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    
    try {
      const token = localStorage.getItem('token');
      
      if (postingType === 'paid') {
        // Paid posting with blockchain integration
        if (!window.ethereum) throw new Error('MetaMask not found');
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const tx = await signer.sendTransaction({
          to: ADMIN_WALLET,
          value: ethers.parseEther(PLATFORM_FEE)
        });
        await tx.wait();
        setTxHash(tx.hash);
        
        // Post job to backend with transaction hash
        const res = await axios.post('http://localhost:8000/jobs', {
          ...form,
          skills: form.skills.split(',').map(s => s.trim()),
          txHash: tx.hash,
          postedBy: 'me', // Replace with real user id from auth
          isPaid: true
        }, { headers: { Authorization: `Bearer ${token}` } });
        
        // Log payment on-chain
        const contract = getContract(signer);
        const logPayTx = await contract.logPayment(ethers.parseEther(PLATFORM_FEE), tx.hash);
        await logPayTx.wait();
        
        // Log job on-chain
        const logJobTx = await contract.logJob(form.title, tx.hash);
        await logJobTx.wait();
        
        setSuccess('Paid job posted successfully! Payment and job logged on-chain.');
      } else {
        // Free posting without blockchain
        const res = await axios.post('http://localhost:8000/jobs', {
          ...form,
          skills: form.skills.split(',').map(s => s.trim()),
          postedBy: 'me', // Replace with real user id from auth
          isPaid: false
        }, { headers: { Authorization: `Bearer ${token}` } });
        
        setSuccess('Free job posted successfully! Your job is now visible in the feed.');
      }
    } catch (err) {
      setError(err.message || 'Failed to post job');
    }
    setLoading(false);
  };

  return (
    <div className="p-12 max-w-2xl mx-auto bg-background min-h-screen animate-fade-in flex flex-col items-center gap-8">
      <h2 className="text-4xl font-extrabold mb-4 font-display text-primary animate-slide-up">Post a Job</h2>
      
      {/* Posting Type Selection */}
      <div className="bg-surface p-6 rounded-2xl shadow-lg border-l-8 border-accent w-full">
        <h3 className="text-xl font-bold text-primary mb-4">Choose Posting Type</h3>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="postingType"
              value="free"
              checked={postingType === 'free'}
              onChange={(e) => setPostingType(e.target.value)}
              className="text-primary"
            />
            <span className="font-semibold text-primary">Free Posting</span>
            <span className="text-sm text-muted">(Visible in feed, no blockchain)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="postingType"
              value="paid"
              checked={postingType === 'paid'}
              onChange={(e) => setPostingType(e.target.value)}
              className="text-primary"
            />
            <span className="font-semibold text-secondary">Paid Posting</span>
            <span className="text-sm text-muted">(1 ETH + blockchain integration)</span>
          </label>
        </div>
      </div>

      <form onSubmit={handlePostJob} className="bg-surface p-10 rounded-2xl shadow-2xl space-y-6 border-l-8 border-accent animate-slide-up w-full flex flex-col items-center gap-4">
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} className="w-full p-3 border-2 border-muted rounded-lg font-body bg-background text-muted placeholder-muted focus:border-primary focus:outline-none animate-fade-in" required />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} className="w-full p-3 border-2 border-muted rounded-lg font-body bg-background text-muted placeholder-muted focus:border-primary focus:outline-none animate-fade-in" required />
        <input name="skills" placeholder="Skills (comma separated)" value={form.skills} onChange={handleChange} className="w-full p-3 border-2 border-muted rounded-lg font-body bg-background text-muted placeholder-muted focus:border-primary focus:outline-none animate-fade-in" required />
        <input name="budget" placeholder="Budget" value={form.budget} onChange={handleChange} className="w-full p-3 border-2 border-muted rounded-lg font-body bg-background text-muted placeholder-muted focus:border-primary focus:outline-none animate-fade-in" />
        <input name="location" placeholder="Location" value={form.location} onChange={handleChange} className="w-full p-3 border-2 border-muted rounded-lg font-body bg-background text-muted placeholder-muted focus:border-primary focus:outline-none animate-fade-in" />
        
        <button 
          type="submit" 
          className={`w-full p-3 rounded-lg font-bold font-display text-lg shadow transition-all animate-bounce-in ${
            postingType === 'free' 
              ? 'bg-primary text-white hover:bg-accent' 
              : 'bg-secondary text-white hover:bg-primary'
          }`}
        >
          {loading ? 'Posting...' : 
            postingType === 'free' ? 'Post Job (Free)' : 'Pay & Post Job (1 ETH)'
          }
        </button>
        
        {txHash && <div className="text-accent font-semibold animate-bounce-in w-full text-center">Transaction Hash: {txHash}</div>}
        {success && <div className="text-primary font-semibold animate-bounce-in w-full text-center">{success}</div>}
        {error && <div className="text-secondary font-semibold animate-bounce-in w-full text-center">{error}</div>}
      </form>
    </div>
  );
}  