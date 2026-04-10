import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { apiConfig } from '../utils/apiConfig';
import { Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-react';
import logo from './logo.jpg';
import './LoginPage.css';

const heroBullets = [
  { icon: '🧠', label: 'Evidence-based mental health support' },
  { icon: '🔒', label: 'Fully confidential' },
  { icon: '🌏', label: 'Available in Hindi, English, Tamil, Telugu & more' },
  { icon: '🤝', label: 'Certified counsellors on demand' },
];

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await axios.post(apiConfig.endpoints.auth.login, { email, password });
      const { token, ...userData } = response.data;
      login(userData, token);
      if (userData.role === 'admin') navigate('/admin/dashboard');
      else if (userData.role === 'counsellor') navigate('/counsellor/dashboard');
      else navigate('/student-dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-container">
      {/* Left Panel */}
      <div className="login-hero">
        <div className="login-hero-bg" />
        <div className="login-hero-dots" />

        <div className="login-hero-content">
          <div className="login-hero-badge">
            <ShieldCheck size={12} />
            <span>Trusted Campus Wellness Platform</span>
          </div>

          <h1 className="login-hero-title">
            Your mental health<br />
            <span className="text-glow-cyan">is our priority.</span>
          </h1>

          <p className="login-hero-subtitle">
            Mastishk Setu provides culturally sensitive, confidential mental health support tailored for Indian university students.
          </p>

          <div className="login-hero-features">
            {heroBullets.map((b) => (
              <div key={b.label} className="login-hero-feature">
                <span className="login-hero-feature-icon">{b.icon}</span>
                {b.label}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <div className="login-hero-quote">
          <p className="login-hero-quote-text">
            "Mental health is not a destination, but a process. It's about how you drive, not where you're going."
          </p>
          <p className="login-hero-quote-author">— Noam Shpancer, Clinical Psychologist</p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="login-form-wrapper">
        <div className="login-card">
          <div className="login-card-logo">
            <div className="login-card-logo-ring">
              <img src={logo} alt="Mastishk Setu" />
            </div>
            <div className="login-card-brand">
              <h2>Mastishk Setu</h2>
              <p>Mental Wellness Platform</p>
            </div>
          </div>

          <h2 className="login-card-heading">Welcome back</h2>
          <p className="login-card-subheading">Sign in to your account to continue.</p>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <div className="input-wrapper">
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  placeholder="you@university.edu"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  style={{ paddingRight: '48px' }}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(v => !v)}
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="error-message" style={{ animation: 'error-shake 0.4s ease' }}>
                <span>⚠</span> {error}
              </p>
            )}

            <button type="submit" className="login-button" disabled={loading}>
              <span>
                {loading ? (
                  <>
                    <span className="btn-spinner" />
                    Signing in…
                  </>
                ) : (
                  <>Sign In <ArrowRight size={15} /></>
                )}
              </span>
            </button>

            <div className="login-footer">
              By signing in, you agree to our <u>Privacy Policy</u> and <u>Terms of Use</u>.
              All conversations are strictly confidential.
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;