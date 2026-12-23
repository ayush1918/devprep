import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  BarChart3,
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileQuestion,
  FileUp,
  FolderKanban,
  GraduationCap,
  HelpCircle,
  Layers,
  LayoutDashboard,
  Map,
  MessageSquareCode,
  Terminal,
  User,
  Users,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';

const STUDENT_LINKS = [
  { to: '/student/dashboard', label: 'Workspace', icon: LayoutDashboard },
  { to: '/student/learning', label: 'My Learning', icon: GraduationCap },
  { to: '/student/study-files', label: 'My Study Files', icon: FileUp },
  { to: '/roadmap', label: 'Roadmap', icon: Map },
  { to: '/courses', label: 'All 14 Courses', icon: BookOpen },
  { to: '/student/quizzes', label: 'Practice & Quizzes', icon: HelpCircle },
  { to: '/student/interview-prep', label: 'Interview Prep', icon: MessageSquareCode },
  { to: '/student/bookmarks', label: 'Bookmarks', icon: Bookmark },
  { to: '/student/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/student/profile', label: 'Profile & Settings', icon: User }
];

const ADMIN_LINKS = [
  { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/courses', label: 'Courses', icon: BookOpen },
  { to: '/admin/modules', label: 'Modules', icon: FolderKanban },
  { to: '/admin/lessons', label: 'Lessons', icon: Layers },
  { to: '/admin/quizzes', label: 'Quizzes', icon: HelpCircle },
  { to: '/admin/questions', label: 'Question Bank', icon: FileQuestion }
];

export default function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onCloseMobile }) {
  const { isAdmin } = useAuth();
  const { streakInfo } = useAppData();
  const links = isAdmin ? ADMIN_LINKS : STUDENT_LINKS;

  return (
    <>
      <div
        className={`sidebar-overlay ${mobileOpen ? 'open' : ''}`}
        onClick={onCloseMobile}
      />
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        <div
          className="flex-between"
          style={{
            height: 'var(--navbar-height)',
            padding: '0 14px',
            borderBottom: '1px solid var(--border-subtle)'
          }}
        >
          <Link to="/" className="flex" style={{ alignItems: 'center', gap: 9, overflow: 'hidden' }}>
            <div
              className="flex-center"
              style={{
                width: 28,
                height: 28,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-medium)',
                color: 'var(--accent)',
                flexShrink: 0
              }}
            >
              <Terminal size={15} />
            </div>
            {!collapsed && (
              <span style={{ fontWeight: 600, fontSize: 15, letterSpacing: '-0.02em' }}>
                DevPrep
              </span>
            )}
          </Link>

          <button
            className="icon-btn desktop-collapse-btn"
            style={{ width: 26, height: 26 }}
            onClick={onToggleCollapse}
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>

          <button
            className="icon-btn mobile-close-btn"
            style={{ width: 26, height: 26 }}
            onClick={onCloseMobile}
            aria-label="Close sidebar"
          >
            <X size={14} />
          </button>
        </div>

        <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {!collapsed && (
            <div className="text-muted" style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', padding: '4px 10px 8px' }}>
              {isAdmin ? 'Administration' : 'Navigation'}
            </div>
          )}
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: collapsed ? '9px 0' : '8px 10px',
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: 13,
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  background: isActive ? 'var(--bg-elevated)' : 'transparent',
                  borderLeft: isActive && !collapsed ? '2px solid var(--accent)' : '2px solid transparent',
                  transition: 'background-color var(--transition-fast), color var(--transition-fast)'
                })}
                title={collapsed ? item.label : undefined}
              >
                {({ isActive }) => (
                  <>
                    <Icon size={16} style={{ flexShrink: 0, color: isActive ? 'var(--accent)' : 'var(--text-muted)' }} />
                    {!collapsed && <span>{item.label}</span>}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {!collapsed && !isAdmin && (
          <div style={{ padding: '12px 14px', borderTop: '1px solid var(--border-subtle)' }}>
            <div className="flex-between" style={{ fontSize: 12 }}>
              <span className="text-muted">Study streak</span>
              <span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                {streakInfo?.currentStreak ?? 0}d
              </span>
            </div>
            <div className="text-muted" style={{ fontSize: 11.5, marginTop: 4 }}>
              Java Full Stack Track
            </div>
          </div>
        )}

        <style>{`
          .mobile-close-btn { display: none; }
          @media (max-width: 960px) {
            .desktop-collapse-btn { display: none; }
            .mobile-close-btn { display: inline-flex; }
          }
        `}</style>
      </aside>
    </>
  );
}
