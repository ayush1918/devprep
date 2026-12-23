import React, { useCallback, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Terminal } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import GoogleSignInButton from '../../components/auth/GoogleSignInButton';

export default function RegisterPage() {
  const { register, loginAsGuest, loading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    targetRole: 'Java Full Stack Developer',
    experienceLevel: 'Fresher / Student'
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      const created = await register(form);
      showToast({
        title: 'Account created',
        message: `Welcome to DevPrep, ${created.fullName}.`,
        type: 'success'
      });
      navigate('/student/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogleSuccess = useCallback(
    (created) => {
      setError('');
      showToast({
        title: `Signed in as ${created.fullName}`,
        message: 'Google account connected.',
        type: 'success'
      });
      navigate('/student/dashboard');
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
      <div className="panel" style={{ width: '100%', maxWidth: 460, padding: 26 }}>
        <div style={{ marginBottom: 18 }}>
          <div className="flex" style={{ alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <Terminal size={17} color="var(--accent)" />
            <span style={{ fontWeight: 600, fontSize: 14 }}>DevPrep</span>
          </div>
          <h1 style={{ fontSize: 20 }}>Create student account</h1>
          <p className="text-muted text-sm mt-2">Start tracking your Java Full Stack roadmap and quizzes.</p>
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

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              required
              className="form-control"
              placeholder="e.g. Aarav Sharma"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              required
              className="form-control"
              placeholder="student@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="grid grid-2" style={{ gap: 10 }}>
            <div className="form-group">
              <label className="form-label">Target Role</label>
              <select
                className="form-select"
                value={form.targetRole}
                onChange={(e) => setForm({ ...form, targetRole: e.target.value })}
              >
                <option value="Java Full Stack Developer">Java Full Stack Developer</option>
                <option value="Spring Boot Backend Engineer">Spring Boot Backend Engineer</option>
                <option value="Software Engineer (Fresher)">Software Engineer (Fresher)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Experience</label>
              <select
                className="form-select"
                value={form.experienceLevel}
                onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}
              >
                <option value="Fresher / Student">Fresher / Student</option>
                <option value="0-1 Years">0-1 Years</option>
                <option value="1-3 Years">1-3 Years</option>
              </select>
            </div>
          </div>

          <div className="grid grid-2" style={{ gap: 10 }}>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                required
                minLength={6}
                className="form-control"
                placeholder="Min 6 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                required
                className="form-control"
                placeholder="Repeat password"
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 4 }} disabled={loading}>
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <div className="flex" style={{ alignItems: 'center', gap: 10, margin: '16px 0' }}>
          <div style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} />
          <span className="mono text-muted" style={{ fontSize: 11 }}>OR</span>
          <div style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} />
        </div>

        <GoogleSignInButton
          label="Sign up with Google"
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
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 500 }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
