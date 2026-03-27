import React, { useState } from 'react';
import { UserPlus, LogIn, Mail, Lock, AlertCircle } from 'lucide-react';

const RegisterLogin = ({ onComplete }) => {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'
  const [formData, setFormData] = useState({ email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    
    if (activeTab === 'register' && formData.password !== formData.confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }
    
    if (formData.email && formData.password) {
      onComplete({
        role: 'candidate',
        email: formData.email
      });
    }
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setError(null);
    setFormData({ email: '', password: '', confirmPassword: '' });
  };

  return (
    <div className="glass-card animate-fade-in" style={{ maxWidth: '480px', margin: '0 auto', padding: '0' }}>
      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', marginBottom: '2rem' }}>
        <button 
          onClick={() => switchTab('login')}
          style={{ 
            flex: 1, padding: '1.2rem', background: 'none', border: 'none',
            color: activeTab === 'login' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            fontWeight: activeTab === 'login' ? '600' : '400',
            borderBottom: activeTab === 'login' ? '3px solid var(--accent-primary)' : '3px solid transparent',
            cursor: 'pointer', fontSize: '1.1rem', transition: 'all 0.2s',
            borderTopLeftRadius: 'var(--radius-lg)'
          }}
        >
          Candidate Login
        </button>
        <button 
          onClick={() => switchTab('register')}
          style={{ 
            flex: 1, padding: '1.2rem', background: 'none', border: 'none',
            color: activeTab === 'register' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            fontWeight: activeTab === 'register' ? '600' : '400',
            borderBottom: activeTab === 'register' ? '3px solid var(--accent-primary)' : '3px solid transparent',
            cursor: 'pointer', fontSize: '1.1rem', transition: 'all 0.2s',
            borderTopRightRadius: 'var(--radius-lg)'
          }}
        >
          Sign Up / Registration
        </button>
      </div>

      <div style={{ padding: '0 2rem 2rem 2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <p>{activeTab === 'login' ? 'Welcome back! Please enter your credentials.' : 'Create a new candidate account to apply.'}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-tertiary)' }} size={20} />
              <input 
                type="email" 
                className="form-input" 
                style={{ paddingLeft: '40px' }}
                placeholder="candidate@example.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">{activeTab === 'register' ? 'Create Password' : 'Password'}</label>
            <div style={{ position: 'relative' }}>
              <Lock style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-tertiary)' }} size={20} />
              <input 
                type="password" 
                className="form-input" 
                style={{ paddingLeft: '40px' }}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>
          </div>

          {activeTab === 'register' && (
            <div className="form-group animate-slide-in">
              <label className="form-label">Confirm Password</label>
              <div style={{ position: 'relative' }}>
                <Lock style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-tertiary)' }} size={20} />
                <input 
                  type="password" 
                  className="form-input" 
                  style={{ paddingLeft: '40px' }}
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  required={activeTab === 'register'}
                />
              </div>
            </div>
          )}

          {error && (
            <div style={{ 
              marginTop: '1rem', padding: '0.8rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', 
              borderLeft: '4px solid var(--error)', borderRadius: '4px',
              display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fca5a5', fontSize: '0.9rem'
            }}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}>
            {activeTab === 'login' ? <LogIn size={20} /> : <UserPlus size={20} />}
            {activeTab === 'login' ? 'Login to Account' : 'Complete Registration'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterLogin;
