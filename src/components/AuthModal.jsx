import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export default function AuthModal({ mode, onClose, onSwitchMode, onSuccess }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    setPassword('');
  }, [mode]);

  if (!mode) return null;

  const isSignup = mode === 'signup';

  const handleSubmit = (e) => {
    e.preventDefault();
    onSuccess(
      isSignup
        ? `Welcome to BOOKBridge${name ? `, ${name.trim()}` : ''}! (Frontend preview)`
        : 'Signed in to BOOKBridge preview!'
    );
    setName('');
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 id="auth-modal-title" className="modal-title">
              {isSignup ? 'Create Your Account' : 'Welcome Back'}
            </h2>
            <p className="section-subtitle" style={{ fontSize: '0.92rem', marginTop: 4 }}>
              {isSignup
                ? 'Join readers sharing books in your community.'
                : 'Log in to manage your shared shelf and requests.'}
            </p>
          </div>
          <button type="button" className="modal-close" aria-label="Close modal" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={!isSignup}
            className={`auth-tab ${!isSignup ? 'is-active' : ''}`}
            onClick={() => onSwitchMode('login')}
          >
            Login
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isSignup}
            className={`auth-tab ${isSignup ? 'is-active' : ''}`}
            onClick={() => onSwitchMode('signup')}
          >
            Sign Up
          </button>
        </div>

        <form className="form-stack" onSubmit={handleSubmit}>
          {isSignup && (
            <label className="form-field">
              <span className="form-label">Full Name</span>
              <input
                type="text"
                required
                className="form-input"
                placeholder="Jordan Taylor"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          )}

          <label className="form-field">
            <span className="form-label">Email Address</span>
            <input
              type="email"
              required
              className="form-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label className="form-field">
            <span className="form-label">Password</span>
            <input
              type="password"
              required
              minLength={6}
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          <button type="submit" className="btn btn--primary btn--full" style={{ marginTop: 6 }}>
            {isSignup ? 'Sign Up' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}
