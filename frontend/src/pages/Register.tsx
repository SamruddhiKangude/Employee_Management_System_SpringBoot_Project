import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { UserPlus, User, Lock, Mail, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: ['user']
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await api.post('/auth/signup', formData);
      setSuccess('Account created! Redirecting...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen" style={{background: 'linear-gradient(to bottom right, #0f172a, #1e293b)'}}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-morphism"
        style={{width: '100%', maxWidth: '400px', padding: '40px'}}
      >
        <div style={{display: 'flex', justifyContent: 'center', marginBottom: '30px'}}>
          <div className="btn-primary" style={{padding: '15px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--secondary), var(--accent))'}}>
            <UserPlus size={30} />
          </div>
        </div>
        
        <h2 style={{fontSize: '2rem', fontWeight: 800, textAlign: 'center', marginBottom: '8px'}}>Join Us</h2>
        <p style={{color: 'var(--text-muted)', textAlign: 'center', marginBottom: '32px'}}>Create your staff account</p>

        {error && (
          <div style={{background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--error)', color: 'var(--error)', padding: '12px', borderRadius: 'var(--radius)', marginBottom: '20px', fontSize: '0.85rem', textAlign: 'center'}}>
            {error}
          </div>
        )}

        {success && (
          <div style={{background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--success)', color: 'var(--success)', padding: '12px', borderRadius: 'var(--radius)', marginBottom: '20px', fontSize: '0.85rem', textAlign: 'center'}}>
            {success}
          </div>
        )}

        <form onSubmit={handleRegister}>
          <div className="input-group">
            <label>Username</label>
            <div style={{position: 'relative'}}>
              <User size={18} style={{position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)'}} />
              <input
                type="text"
                style={{paddingLeft: '45px'}}
                placeholder="Choose username"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <div style={{position: 'relative'}}>
              <Mail size={18} style={{position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)'}} />
              <input
                type="email"
                style={{paddingLeft: '45px'}}
                placeholder="email@company.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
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
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>
          </div>

          <button disabled={loading} type="submit" className="btn btn-primary" style={{width: '100%', justifyContent: 'center', marginTop: '10px', background: 'linear-gradient(135deg, var(--secondary), var(--accent))'}}>
            {loading ? <Loader2 className="animate-spin" /> : 'Register'}
          </button>
        </form>

        <p style={{textAlign: 'center', marginTop: '24px', color: 'var(--text-muted)', fontSize: '0.9rem'}}>
          Already have an account? <Link to="/login" style={{color: 'var(--secondary)', fontWeight: 600, textDecoration: 'none'}}>Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
