import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Edit2, History, Plus, RefreshCw, Search, Trash2, Users } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { USE_MOCK_API, adminApi } from '../../services/apiService';
import { formatDateTime, formatLoginMethodLabel, formatShortDate } from '../../utils/dateFormat';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import { LoadingSpinner } from '../../components/common/LoadingState';
import { ErrorState } from '../../components/common/ErrorState';

export default function UserManagementPage() {
  const { users: mockUsers, user: currentUser, adminUpdateUser, adminCreateUser, adminDeleteUser } = useAuth();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTab = searchParams.get('tab') === 'logs' ? 'logs' : 'users';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [methodFilter, setMethodFilter] = useState('ALL');

  const [apiUsers, setApiUsers] = useState([]);
  const [loginLogs, setLoginLogs] = useState([]);
  const [loading, setLoading] = useState(!USE_MOCK_API);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    role: 'STUDENT',
    status: 'ACTIVE',
    targetRole: 'Java Full Stack Developer'
  });

  const loadBackendData = useCallback(async () => {
    if (USE_MOCK_API) return;
    setLoading(true);
    setError('');
    try {
      const [usersPage, logsPage] = await Promise.all([
        adminApi.listUsers({
          role: roleFilter === 'All' ? undefined : roleFilter,
          search: search.trim() || undefined,
          page: 0,
          size: 50
        }),
        adminApi.getLoginLogs({
          method: methodFilter === 'ALL' ? undefined : methodFilter,
          search: search.trim() || undefined,
          page: 0,
          size: 50
        })
      ]);
      setApiUsers(usersPage?.items || []);
      setLoginLogs(logsPage?.items || []);
    } catch (err) {
      setError(err?.message || 'Unable to load user directory from backend.');
    } finally {
      setLoading(false);
    }
  }, [roleFilter, methodFilter, search]);

  useEffect(() => {
    loadBackendData();
  }, [loadBackendData]);

  const switchTab = (nextTab) => {
    setActiveTab(nextTab);
    if (nextTab === 'logs') {
      setSearchParams({ tab: 'logs' });
    } else {
      setSearchParams({});
    }
  };

  const filteredMockUsers = useMemo(() => {
    return mockUsers
      .filter((u) => (roleFilter === 'All' ? true : u.role === roleFilter))
      .filter((u) => `${u.fullName} ${u.email}`.toLowerCase().includes(search.toLowerCase()));
  }, [mockUsers, roleFilter, search]);

  const displayUsers = USE_MOCK_API ? filteredMockUsers : apiUsers;

  const openCreate = () => {
    setEditingUser(null);
    setForm({ fullName: '', email: '', role: 'STUDENT', status: 'ACTIVE', targetRole: 'Java Full Stack Developer' });
    setModalOpen(true);
  };

  const openEdit = (u) => {
    setEditingUser(u);
    setForm({
      fullName: u.fullName,
      email: u.email,
      role: u.role,
      status: u.status,
      targetRole: u.targetRole || 'Java Full Stack Developer'
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!USE_MOCK_API && editingUser) {
      try {
        await adminApi.updateUserStatus(editingUser.id, {
          status: form.status,
          role: form.role
        });
        showToast({ title: 'User status updated', message: editingUser.fullName, type: 'success' });
        setModalOpen(false);
        loadBackendData();
      } catch (err) {
        showToast({ title: 'Update failed', message: err?.message || 'Error updating user', type: 'error' });
      }
      return;
    }

    if (editingUser) {
      adminUpdateUser(editingUser.id, form);
      showToast({ title: 'User updated', message: form.fullName, type: 'success' });
    } else {
      adminCreateUser(form);
      showToast({ title: 'User created', message: form.fullName, type: 'success' });
    }
    setModalOpen(false);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">User Management &amp; Login History</h1>
          <p className="page-subtitle">
            Inspect registered accounts, login methods (Google / Email), last login timestamps, and access status.
          </p>
        </div>
        <div className="flex gap-2">
          {!USE_MOCK_API && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={loadBackendData}>
              <RefreshCw size={13} /> Refresh
            </button>
          )}
          {USE_MOCK_API && (
            <button type="button" className="btn btn-primary btn-sm" onClick={openCreate}>
              <Plus size={14} /> Add User
            </button>
          )}
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
        <button
          type="button"
          className={`btn btn-sm ${activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => switchTab('users')}
        >
          <Users size={14} /> User Accounts ({displayUsers.length})
        </button>
        {!USE_MOCK_API && (
          <button
            type="button"
            className={`btn btn-sm ${activeTab === 'logs' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => switchTab('logs')}
          >
            <History size={14} /> Login History ({loginLogs.length})
          </button>
        )}
      </div>

      <div className="panel mb-4" style={{ padding: 12 }}>
        <div className="grid grid-2" style={{ gap: 10 }}>
          <div style={{ position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-control"
              style={{ paddingLeft: 32 }}
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {activeTab === 'users' ? (
            <select className="form-select" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
              <option value="All">All Roles ({displayUsers.length})</option>
              <option value="STUDENT">STUDENT</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          ) : (
            <select className="form-select" value={methodFilter} onChange={(e) => setMethodFilter(e.target.value)}>
              <option value="ALL">All Login Methods</option>
              <option value="GOOGLE">Google Sign-In</option>
              <option value="LOCAL">Email &amp; Password</option>
            </select>
          )}
        </div>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading user directory..." />
      ) : !USE_MOCK_API && error ? (
        <ErrorState
          title="Unable to load users"
          message={error}
          action={
            <button type="button" className="btn btn-primary btn-sm" onClick={loadBackendData}>
              <RefreshCw size={13} /> Retry
            </button>
          }
        />
      ) : activeTab === 'users' ? (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Login Method</th>
                <th>Status</th>
                <th>Last Login</th>
                <th>Registered</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {displayUsers.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-muted" style={{ textAlign: 'center', padding: 18 }}>
                    No users match your search.
                  </td>
                </tr>
              ) : (
                displayUsers.map((u) => (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{u.fullName}</td>
                    <td className="mono">{u.email}</td>
                    <td><Badge>{u.role}</Badge></td>
                    <td>
                      <Badge variant={u.authProvider === 'GOOGLE' ? 'accent' : 'neutral'}>
                        {formatLoginMethodLabel(u.authProvider)}
                      </Badge>
                    </td>
                    <td>
                      <Badge variant={u.status === 'ACTIVE' ? 'success' : 'danger'}>
                        {u.status}
                      </Badge>
                    </td>
                    <td className="mono">{formatDateTime(u.lastLoginAt)}</td>
                    <td className="mono">{formatShortDate(u.createdAt || u.joinedAt)}</td>
                    <td>
                      <div className="flex gap-2" style={{ justifyContent: 'flex-end' }}>
                        <button type="button" className="btn btn-secondary btn-sm" onClick={() => openEdit(u)}>
                          <Edit2 size={12} /> Edit
                        </button>
                        {USE_MOCK_API && u.id !== currentUser?.id && (
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => {
                              adminDeleteUser(u.id);
                              showToast({ title: 'User removed', message: u.fullName, type: 'info' });
                            }}
                          >
                            <Trash2 size={12} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Login Method</th>
                <th>Status</th>
                <th>IP Address</th>
                <th>Logged In At</th>
              </tr>
            </thead>
            <tbody>
              {loginLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-muted" style={{ textAlign: 'center', padding: 18 }}>
                    No login history entries match your filter.
                  </td>
                </tr>
              ) : (
                loginLogs.map((log) => (
                  <tr key={log.id}>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{log.fullName}</td>
                    <td className="mono">{log.email}</td>
                    <td><Badge>{log.role}</Badge></td>
                    <td>
                      <Badge variant={log.loginMethod === 'GOOGLE' ? 'accent' : 'neutral'}>
                        {formatLoginMethodLabel(log.loginMethod)}
                      </Badge>
                    </td>
                    <td><Badge variant="success">{log.status}</Badge></td>
                    <td className="mono text-muted">{log.ipAddress || '—'}</td>
                    <td className="mono">{formatDateTime(log.loggedInAt)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={modalOpen} title={editingUser ? 'Edit User' : 'Create User'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSave}>
          {USE_MOCK_API && (
            <>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  required
                  className="form-control"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </>
          )}
          <div className="grid grid-2" style={{ gap: 10 }}>
            <div className="form-group">
              <label className="form-label">Role</label>
              <select className="form-select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                <option value="STUDENT">STUDENT</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="ACTIVE">ACTIVE</option>
                <option value="INACTIVE">INACTIVE</option>
              </select>
            </div>
          </div>
          {USE_MOCK_API && (
            <div className="form-group">
              <label className="form-label">Target Role</label>
              <input
                type="text"
                className="form-control"
                value={form.targetRole}
                onChange={(e) => setForm({ ...form, targetRole: e.target.value })}
              />
            </div>
          )}
          <div className="flex" style={{ justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-sm">Save Changes</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
