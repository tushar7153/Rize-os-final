import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { getToken } from '../utils/auth';

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8000/posts').then(res => setPosts(res.data));
  }, []);

  const handlePost = async e => {
    e.preventDefault();
    try {
      const token = getToken();
      await axios.post('http://localhost:8000/posts', { content, type: 'social' }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setContent('');
      const res = await axios.get('http://localhost:8000/posts');
      setPosts(res.data);
    } catch (err) {
      setError('Failed to post');
    }
  };

  return (
    <div className="p-12 max-w-2xl mx-auto bg-background min-h-screen animate-fade-in flex flex-col items-center gap-8">
      <h2 className="text-4xl font-extrabold mb-4 font-display text-primary animate-slide-up">Social Posts</h2>
      <form onSubmit={handlePost} className="mb-6 flex gap-2 w-full animate-slide-up">
        <input value={content} onChange={e => setContent(e.target.value)} className="flex-1 p-3 border-2 border-muted rounded-l-lg font-body bg-surface text-muted placeholder-muted focus:border-primary focus:outline-none animate-fade-in" placeholder="Share something..." required />
        <button type="submit" className="bg-secondary text-white px-6 rounded-r-lg font-bold font-display shadow hover:bg-primary transition-all animate-bounce-in">Post</button>
      </form>
      {error && <div className="text-secondary mb-4 font-semibold animate-bounce-in w-full text-center">{error}</div>}
      <div className="space-y-6 w-full">
        {posts.map(post => (
          <div key={post._id} className="bg-surface p-6 rounded-2xl shadow-lg border-l-4 border-accent animate-slide-up flex flex-col gap-2">
            <div className="text-muted mb-2 font-body animate-fade-in">{post.content}</div>
            <div className="text-sm text-muted font-body">By: {post.postedBy?.name || 'Unknown'}</div>
          </div>
        ))}
      </div>
    </div>
  );
} 