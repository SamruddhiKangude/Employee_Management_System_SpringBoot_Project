import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { LogIn, User, Lock, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await api.post('/auth/signin', { username, password });
      localStorage.setItem('user', JSON.stringify(response.data));
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen" style={{background: 'linear-gradient(to bottom right, #0f172a, #1e293b)'}}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-morphism"
        style={{width: '100%', maxWidth: '400px', padding: '40px'}}
      >
        <div style={{display: 'flex', justifyContent: 'center', marginBottom: '30px'}}>
          <div className="btn-primary" style={{padding: '15px', borderRadius: '50%'}}>
            <LogIn size={30} />
          </div>
        </div>
        
        <h2 style={{fontSize: '2rem', fontWeight: 800, textAlign: 'center', marginBottom: '8px'}}>Welcome</h2>
        <p style={{color: 'var(--text-muted)', textAlign: 'center', marginBottom: '32px'}}>Sign in to your account</p>

        {error && (
          <div style={{background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--error)', color: 'var(--error)', padding: '12px', borderRadius: 'var(--radius)', marginBottom: '20px', fontSize: '0.85rem', textAlign: 'center'}}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Username</label>
            <div style={{position: 'relative'}}>
              <User size={18} style={{position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)'}} />
              <input
                type="text"
                style={{paddingLeft: '45px'}}
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <div style={{position: 'relative'}}>
              <Lock size={18} style={{position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)'}} />
              <input
                type="password"
                style={{paddingLeft: '45px'}}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button disabled={loading} type="submit" className="btn btn-primary" style={{width: '100%', justifyContent: 'center', marginTop: '10px'}}>
            {loading ? <Loader2 className="animate-spin" /> : 'Sign In'}
          </button>
        </form>

        <p style={{textAlign: 'center', marginTop: '24px', color: 'var(--text-muted)', fontSize: '0.9rem'}}>
          New here? <Link to="/register" style={{color: 'var(--primary)', fontWeight: 600, textDecoration: 'none'}}>Create account</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
