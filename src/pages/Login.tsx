import React, { useState } from 'react';
import { useStore } from '../store';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { setUser } = useStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    const body = isLogin ? { email, password } : { email, password, name };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setUser(data);
        navigate('/');
      } else {
        setError(data.error || 'Authentication failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-12 px-4 flex justify-center min-h-screen bg-white">
      <div className="w-full max-w-[400px]">
        <div className="text-center mb-10">
          <h1 className="text-2xl font-playfair font-medium mb-4">{isLogin ? 'Login' : 'Register'}</h1>
          <p className="text-sm text-gray-500">
            {isLogin ? 'Welcome back to Jde.' : 'Create an account to track orders and save preferences.'}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 text-sm mb-6 border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              required
              placeholder="Full Name"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black"
            />
          )}
          <input
            type="email"
            required
            placeholder="Email Address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black"
          />
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-4 mt-4 text-sm font-semibold tracking-widest hover:bg-black/90 transition-colors disabled:opacity-50"
          >
            {loading ? 'PLEASE WAIT...' : (isLogin ? 'SIGN IN' : 'CREATE ACCOUNT')}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="text-xs text-gray-500 tracking-wider hover:text-black transition-colors"
          >
            {isLogin ? "DON'T HAVE AN ACCOUNT? REGISTER" : "ALREADY HAVE AN ACCOUNT? SIGN IN"}
          </button>
        </div>
      </div>
    </div>
  );
}
