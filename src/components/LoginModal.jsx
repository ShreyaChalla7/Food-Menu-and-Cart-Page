import React, { useState, useEffect } from 'react';

const USERS_KEY = 'tiffin_lane_users_v12';

export default function LoginModal({ currentUser, onLogin, onLogout, onClose }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const readUsers = () => {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }

    const users = readUsers();
    if (mode === 'signup') {
      if (!name.trim() || name.trim().length < 2) {
        setError('Enter your full name.');
        return;
      }
      if (users.some((u) => u.email === cleanEmail)) {
        setError('Account already exists. Switch to Sign In.');
        return;
      }
      const newUser = { name: name.trim(), email: cleanEmail, password };
      localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
      onLogin({ name: newUser.name, email: newUser.email });
      onClose();
      return;
    }

    const match = users.find((u) => u.email === cleanEmail && u.password === password);
    if (!match) {
      setError('Invalid email or password.');
      return;
    }
    onLogin({ name: match.name, email: match.email });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="login-title">
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="login-title" className="modal-title">
            {currentUser ? 'Account' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </h2>
          <button type="button" className="modal-close" aria-label="Close login" onClick={onClose}>
            ×
          </button>
        </div>

        {currentUser ? (
          <div className="auth-profile-box">
            <p className="auth-name">{currentUser.name}</p>
            <p className="auth-email">{currentUser.email}</p>
            <button
              type="button"
              className="btn-secondary"
              style={{ width: '100%' }}
              onClick={() => {
                onLogout();
                onClose();
              }}
            >
              Sign Out
            </button>
          </div>
        ) : (
          <>
            <div className="auth-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
                onClick={() => { setMode('login'); setError(''); }}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signup'}
                className={`auth-tab ${mode === 'signup' ? 'active' : ''}`}
                onClick={() => { setMode('signup'); setError(''); }}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {mode === 'signup' && (
                <div className="form-group">
                  <label htmlFor="auth-name" className="form-label">Full Name</label>
                  <input
                    id="auth-name"
                    type="text"
                    className="form-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Keerthi Reddy"
                  />
                </div>
              )}
              <div className="form-group">
                <label htmlFor="auth-email" className="form-label">Email</label>
                <input
                  id="auth-email"
                  type="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="auth-password" className="form-label">Password</label>
                <input
                  id="auth-password"
                  type="password"
                  className="form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 4 characters"
                />
              </div>
              {error && <p className="form-error" style={{ marginBottom: '12px' }}>{error}</p>}
              <button type="submit" className="btn-primary">
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
