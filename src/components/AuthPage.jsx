import React, { useState } from 'react';

const USERS_KEY = 'tiffin_lane_users_v12';

export default function AuthPage({ onAuthSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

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
      onAuthSuccess({ name: newUser.name, email: newUser.email });
      return;
    }

    const match = users.find((u) => u.email === cleanEmail && u.password === password);
    if (!match) {
      setError('Invalid email or password. Create an account first if you are new.');
      return;
    }
    onAuthSuccess({ name: match.name, email: match.email });
  };

  return (
    <div className="auth-screen">
      <div className="auth-brand-panel">
        <div className="auth-logo-row">
          <span className="auth-logo-icon" aria-hidden="true">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 5a5 5 0 0 1 10 0v2H7V5z" />
              <rect x="5" y="7" width="14" height="12" rx="3" fill="#3B1235" stroke="#3B1235" />
              <line x1="5" y1="12" x2="19" y2="12" stroke="#FFC21A" strokeWidth="1.8" />
              <line x1="5" y1="15.5" x2="19" y2="15.5" stroke="#FFC21A" strokeWidth="1.8" />
            </svg>
          </span>
          <h1 className="auth-brand-title">Tiffin Lane</h1>
        </div>
        <p className="auth-brand-tagline">Homemade Happiness, Delivered Fresh.</p>
        <div className="auth-brand-badges">
          <span>Fresh Home-Style Meals</span>
          <span>Steel Tiffin Packing</span>
          <span>Free Delivery ₹600+</span>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-card">
          <h2 className="auth-card-title">
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h2>
          <p className="auth-card-sub">
            {mode === 'login'
              ? 'Sign in to open the Tiffin Lane dashboard.'
              : 'Sign up once, then sign in to order your favourite dishes.'}
          </p>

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
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {mode === 'signup' && (
              <div className="form-group">
                <label htmlFor="page-auth-name" className="form-label">Full Name</label>
                <input
                  id="page-auth-name"
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Keerthi Reddy"
                />
              </div>
            )}
            <div className="form-group">
              <label htmlFor="page-auth-email" className="form-label">Email Address</label>
              <input
                id="page-auth-email"
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="page-auth-password" className="form-label">Password</label>
              <input
                id="page-auth-password"
                type="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 4 characters"
              />
            </div>

            {error && <p className="form-error" style={{ marginBottom: '12px' }}>{error}</p>}

            <button type="submit" className="btn-primary">
              {mode === 'login' ? 'Sign In & Open Dashboard' : 'Create Account & Continue'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
