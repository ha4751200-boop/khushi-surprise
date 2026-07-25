import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSend, FiInstagram } from 'react-icons/fi';
import NameReveal from './NameReveal.jsx';

export default function AuthPage() {
  const navigate = useNavigate();
  const [authMode, setAuthMode] = useState('login');
  const [authFeedback, setAuthFeedback] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '', rememberMe: false });
  const [loading, setLoading] = useState(false);

  const heroTitle = useMemo(() => '🌸 Welcome Khushi 🌸', []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleGuestEntry = () => {
    localStorage.setItem('khushi-user', JSON.stringify({ id: 'guest', name: 'Guest', phone: 'guest' }));
    localStorage.setItem('khushi-token', 'guest-token');
    setAuthFeedback('Welcome, guest. Your premium flow is ready.');
    navigate('/welcome');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setAuthFeedback('');

    try {
      const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload = authMode === 'login'
        ? { phone: form.phone, password: form.password }
        : { name: form.name, phone: form.phone, email: form.email, password: form.password, rememberMe: form.rememberMe };

      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed.');
      }

      localStorage.setItem('khushi-user', JSON.stringify(data.user));
      localStorage.setItem('khushi-token', data.token);
      setAuthFeedback(authMode === 'login' ? 'Welcome back, Khushi. Your premium flow is ready.' : 'Your account is prepared with a beautiful, secure experience.');
      navigate('/welcome');
    } catch (error) {
      setAuthFeedback(error.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75 }}
      className="app-shell auth-page"
    >
      <div className="aurora" />
      <div className="stars" />
      <section className="premium-section auth-section">
        <div className="section-heading">
          <p className="section-eyebrow">Secure Access</p>
          <h2>Premium login and registration</h2>
        </div>
        <div className="auth-shell">
          <div className="auth-tabs">
            <button type="button" className={authMode === 'login' ? 'active' : ''} onClick={() => setAuthMode('login')}>Login</button>
            <button type="button" className={authMode === 'register' ? 'active' : ''} onClick={() => setAuthMode('register')}>Register</button>
          </div>
          <form className="auth-form" onSubmit={handleSubmit}>
            {authMode === 'register' && <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />}
            <input type="tel" name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />
            {authMode === 'register' && <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />}
            <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
            <label className="check-row"><input type="checkbox" name="rememberMe" checked={form.rememberMe} onChange={handleChange} /> Remember me</label>
            <button type="submit" disabled={loading}><FiSend /> {loading ? 'Please wait...' : authMode === 'login' ? 'Sign In' : 'Create Account'}</button>
            <div className="guest-row">
              <button type="button" className="guest-button" onClick={handleGuestEntry}>Enter as Guest</button>
            </div>
            {authFeedback && <p className="feedback-pill">{authFeedback}</p>}
          </form>
        </div>
        <div className="hero-intro auth-hero">
          <div className="hero-icon">🌸</div>
          <div className="hero-title-wrap">
            <h1 className="hero-title">{heroTitle}</h1>
            <NameReveal name="Khushi" />
          </div>
          <p className="hero-subtitle">A gentle gateway to the same beautiful experience.</p>
          <a className="social-link" href="https://www.instagram.com/shikhu5324?igsh=MTNtM3BxbTZnemU4dg==" target="_blank" rel="noreferrer">
            <FiInstagram /> <span>@shikhu5324</span>
          </a>
        </div>
      </section>
    </motion.main>
  );
}
