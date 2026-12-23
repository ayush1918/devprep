import React, { useCallback, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Terminal } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import GoogleSignInButton from '../../components/auth/GoogleSignInButton';

export default function LoginPage() {
  const { login, loginAsGuest, loading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const loggedIn = await login({ email, password });
      const targetRoute = loggedIn?.role === 'ADMIN' ? '/admin/dashboard' : '/student/dashboard';
      showToast({
        title: `Signed in as ${loggedIn.fullName}`,
        message: loggedIn?.role === 'ADMIN' ? 'Welcome to the Admin Console.' : 'Welcome to your learning workspace.',
        type: 'success'
      });
      navigate(targetRoute);
    } catch (err) {
      setError(err.message);
    }
  };

  const fillStudentDemo = () => {
    setError('');
    setEmail('aarav.sharma@devprep.io');
    setPassword('Student@123');
  };

  const handleGoogleSuccess = useCallback(
    (loggedIn) => {
      setError('');
      const targetRoute = loggedIn?.role === 'ADMIN' ? '/admin/dashboard' : '/student/dashboard';
      showToast({
        title: `Signed in as ${loggedIn.fullName}`,
        message: 'Google sign-in successful.',
        type: 'success'
      });
      navigate(targetRoute);
    },
    [showToast, navigate]
  );

  const handleGoogleError = useCallback((err) => {
    setError(err?.message || 'Google sign-in failed.');
  }, []);

  const handleSkipAsGuest = () => {
    loginAsGuest();
    showToast({
      title: 'Guest Mode enabled',
      message: 'Explore lessons, quizzes, and roadmap. Progress saves locally.',
      type: 'info'
    });
    navigate('/student/dashboard');
  };

  return (
    <div className="container flex-center" style={{ minHeight: 'calc(100vh - 130px)', padding: '32px 16px' }}>
      <div className="panel" style={{ width: '100%', maxWidth: 410, padding: 26 }}>
        <div style={{ marginBottom: 18 }}>
          <div className="flex" style={{ alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <Terminal size={17} color="var(--accent)" />
            <span style={{ fontWeight: 600, fontSize: 14 }}>DevPrep</span>
          </div>
          <h1 style={{ fontSize: 20 }}>Sign in to your workspace</h1>
          <p className="text-muted text-sm mt-2">Access lessons, timed quizzes, and interview prep.</p>
        </div>

        {/* Student Demo Quick Fill */}
        <div
          style={{
            padding: 10,
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
            marginBottom: 16
          }}
        >
          <div className="flex-between" style={{ gap: 10 }}>
            <span className="text-muted" style={{ fontSize: 12 }}>
              Try Student Workspace:
            </span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={fillStudentDemo}>
              Fill Student Demo
            </button>
          </div>
        </div>

        {error && (
          <div
            style={{
              padding: '8px 10px',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--danger-bg)',
              border: '1px solid var(--danger-border)',
              color: 'var(--danger)',
              fontSize: 12.5,
              marginBottom: 14
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} autoComplete="off">
          <div className="form-group">
            <label className="form-label" htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              required
              autoComplete="off"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              required
              autoComplete="new-password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 4 }} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="flex" style={{ alignItems: 'center', gap: 10, margin: '16px 0' }}>
          <div style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} />
          <span className="mono text-muted" style={{ fontSize: 11 }}>OR</span>
          <div style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} />
        </div>

        <GoogleSignInButton
          label="Continue with Google"
          onSuccess={handleGoogleSuccess}
          onError={handleGoogleError}
        />

        <button
          type="button"
          onClick={handleSkipAsGuest}
          className="btn btn-ghost btn-sm"
          style={{ width: '100%', marginTop: 10, justifyContent: 'center', color: 'var(--text-secondary)' }}
        >
          Skip for now and continue as guest
          <ArrowRight size={14} />
        </button>

        <p className="text-muted text-sm" style={{ textAlign: 'center', marginTop: 14 }}>
          New to DevPrep?{' '}
          <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 500 }}>
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
