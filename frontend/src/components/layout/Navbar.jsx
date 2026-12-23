import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, LogOut, Menu, Moon, Sun, Terminal, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useTheme } from '../../context/ThemeContext';
import Badge from '../common/Badge';

export default function Navbar({ isDashboard = false, onOpenMobileSidebar }) {
  const { user, isAuthenticated, isAdmin, isGuest, loginAsGuest, logout } = useAuth();
  const { notifications, unreadCount, markAllNotificationsRead, showToast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const [notifOpen, setNotifOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showToast({ title: isGuest ? 'Exited Guest Mode' : 'Signed out', message: 'Session ended.', type: 'info' });
    navigate('/login');
  };

  const handleExploreAsGuest = () => {
    loginAsGuest();
    showToast({
      title: 'Exploring as Guest',
      message: 'Browse lessons, quizzes, and interview prep. Progress saves locally.',
      type: 'info'
    });
    navigate('/student/dashboard');
  };

  return (
    <header className="top-navbar">
      <div className="flex" style={{ alignItems: 'center', gap: 14 }}>
        {isDashboard && (
          <button
            className="icon-btn mobile-only-btn"
            onClick={onOpenMobileSidebar}
            aria-label="Open navigation menu"
          >
            <Menu size={16} />
          </button>
        )}

        {!isDashboard && (
          <Link to="/" className="flex" style={{ alignItems: 'center', gap: 9 }}>
            <div
              className="flex-center"
              style={{
                width: 28,
                height: 28,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-medium)',
                color: 'var(--accent)'
              }}
            >
              <Terminal size={15} />
            </div>
            <span style={{ fontWeight: 600, fontSize: 15, letterSpacing: '-0.02em' }}>
              DevPrep
            </span>
          </Link>
        )}

        {!isDashboard && (
          <nav className="desktop-nav-links flex" style={{ alignItems: 'center', gap: 20, marginLeft: 20 }}>
            <Link to="/roadmap" className="text-sm" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
              Roadmap
            </Link>
            <Link to="/courses" className="text-sm" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
              Curriculum
            </Link>
            <Link to="/about" className="text-sm" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
              Architecture
            </Link>
          </nav>
        )}

        {isDashboard && (
          <div className="flex" style={{ alignItems: 'center', gap: 8 }}>
            <span className="mono text-muted" style={{ fontSize: 12 }}>
              {isAdmin ? 'devprep / admin' : 'devprep / workspace'}
            </span>
          </div>
        )}
      </div>

      <div className="flex" style={{ alignItems: 'center', gap: 10 }}>
        <button
          type="button"
          className="icon-btn"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {isAuthenticated ? (
          <>
            <div style={{ position: 'relative' }}>
              <button
                className="icon-btn"
                onClick={() => setNotifOpen((o) => !o)}
                aria-label="Notifications"
              >
                <Bell size={15} />
                {unreadCount > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: -3,
                      right: -3,
                      width: 15,
                      height: 15,
                      borderRadius: 'var(--radius-full)',
                      background: 'var(--accent)',
                      color: '#fff',
                      fontSize: 10,
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 40,
                    width: 310,
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-medium)',
                    borderRadius: 'var(--radius-md)',
                    padding: 12,
                    zIndex: 60,
                    boxShadow: 'var(--shadow-md)'
                  }}
                >
                  <div className="flex-between" style={{ marginBottom: 10, paddingBottom: 8, borderBottom: '1px solid var(--border-subtle)' }}>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>Notifications</span>
                    <button
                      className="btn btn-ghost btn-sm"
                      style={{ fontSize: 11.5, padding: '2px 6px' }}
                      onClick={markAllNotificationsRead}
                    >
                      Mark all read
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 240, overflowY: 'auto' }}>
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        style={{
                          padding: 9,
                          borderRadius: 'var(--radius-sm)',
                          background: n.read ? 'transparent' : 'var(--bg-elevated)',
                          border: '1px solid var(--border-subtle)'
                        }}
                      >
                        <div style={{ fontSize: 12.5, fontWeight: 600 }}>{n.title}</div>
                        <div className="text-muted" style={{ fontSize: 12, marginTop: 2 }}>
                          {n.message}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 4 }}>{n.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {!isDashboard && (
              <Link
                to={isAdmin ? '/admin/dashboard' : '/student/dashboard'}
                className="btn btn-primary btn-sm"
              >
                Open Workspace
              </Link>
            )}

            <Link
              to={isAdmin ? '/admin/dashboard' : '/student/profile'}
              title="Profile & Settings"
              aria-label="Profile & Settings"
              className="flex"
              style={{
                alignItems: 'center',
                gap: 8,
                padding: '3px 9px 3px 4px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                textDecoration: 'none',
                color: 'inherit'
              }}
            >
              <span
                className="flex-center"
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: '999px',
                  background: 'rgba(249, 115, 22, 0.14)',
                  border: '1px solid var(--border-medium)',
                  overflow: 'hidden',
                  flexShrink: 0,
                  color: 'var(--accent)'
                }}
              >
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.fullName}
                    referrerPolicy="no-referrer"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <User size={14} />
                )}
              </span>
              <span className="desktop-only-user text-sm" style={{ fontWeight: 500 }}>
                {user.fullName}
              </span>
              <Badge>{isGuest ? 'GUEST' : user.role}</Badge>
            </Link>

            {isGuest && (
              <Link to="/login" className="btn btn-secondary btn-sm desktop-only-user">
                Sign in
              </Link>
            )}

            <button
              className="icon-btn"
              onClick={handleLogout}
              title={isGuest ? 'Exit Guest Mode' : 'Sign out'}
              aria-label={isGuest ? 'Exit Guest Mode' : 'Sign out'}
            >
              <LogOut size={15} />
            </button>
          </>
        ) : (
          <>
            <button type="button" onClick={handleExploreAsGuest} className="btn btn-secondary btn-sm">
              Explore as Guest
            </button>
            <Link to="/login" className="btn btn-ghost btn-sm">
              Sign in
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm">
              Start Learning
            </Link>
          </>
        )}
      </div>

      <style>{`
        .mobile-only-btn { display: none; }
        @media (max-width: 960px) {
          .mobile-only-btn { display: inline-flex; }
          .desktop-nav-links { display: none !important; }
          .desktop-only-user { display: none !important; }
        }
      `}</style>
    </header>
  );
}
