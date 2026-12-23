import React, { useRef, useState } from 'react';
import { Camera, Lock, Moon, Save, Sun, Trash2, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useTheme } from '../../context/ThemeContext';
import Badge from '../../components/common/Badge';

function compressImageToDataUrl(file, maxSize = 256) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported or corrupted image file.'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function ProfileSettingsPage() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const { theme, setTheme } = useTheme();
  const photoInputRef = useRef(null);

  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || '',
    targetRole: user?.targetRole || 'Java Full Stack Developer',
    experienceLevel: user?.experienceLevel || 'Fresher',
    bio: user?.bio || ''
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast({ title: 'Invalid file', message: 'Please select an image file (JPG, PNG, or WebP).', type: 'error' });
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      showToast({ title: 'Image too large', message: 'Please pick an image smaller than 10 MB.', type: 'error' });
      return;
    }
    try {
      const avatarUrl = await compressImageToDataUrl(file);
      updateProfile({ avatarUrl });
      showToast({ title: 'Profile photo updated', message: 'Your new photo is now live.', type: 'success' });
    } catch (err) {
      showToast({ title: 'Upload failed', message: err.message, type: 'error' });
    }
  };

  const handleRemovePhoto = () => {
    updateProfile({ avatarUrl: '' });
    showToast({ title: 'Photo removed', message: 'Reverted to default profile icon.', type: 'info' });
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const initials = profileForm.fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('');
    updateProfile({ ...profileForm, avatarInitials: initials || user?.avatarInitials });
    showToast({ title: 'Profile updated', message: 'Settings saved.', type: 'success' });
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (passwordForm.newPassword.length < 6) {
      showToast({ title: 'Invalid password', message: 'Minimum 6 characters required.', type: 'error' });
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast({ title: 'Password mismatch', message: 'Confirmation does not match.', type: 'error' });
      return;
    }
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    showToast({
      title: 'Password updated',
      message: 'Simulated locally (connects to BCrypt in backend step).',
      type: 'success'
    });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your developer profile, target role, and account password.</p>
        </div>
      </div>

      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <form className="panel" style={{ padding: 20 }} onSubmit={handleSaveProfile}>
          <div style={{ paddingBottom: 14, marginBottom: 16, borderBottom: '1px solid var(--border-subtle)' }}>
            <div className="flex-between" style={{ gap: 12, flexWrap: 'wrap' }}>
              <div className="flex" style={{ alignItems: 'center', gap: 12 }}>
                <div
                  className="flex-center"
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: '999px',
                    background: 'rgba(249, 115, 22, 0.14)',
                    border: '1px solid var(--border-medium)',
                    overflow: 'hidden',
                    flexShrink: 0,
                    color: 'var(--accent)'
                  }}
                >
                  {user?.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user.fullName}
                      referrerPolicy="no-referrer"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <User size={24} />
                  )}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{user?.fullName}</div>
                  <div className="mono text-muted" style={{ fontSize: 12 }}>{user?.email}</div>
                </div>
              </div>
              <Badge>{user?.isGuest ? 'GUEST' : user?.role}</Badge>
            </div>

            <div className="flex" style={{ gap: 8, marginTop: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <input
                ref={photoInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handlePhotoChange}
                style={{ display: 'none' }}
              />
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => photoInputRef.current?.click()}
              >
                <Camera size={14} />
                {user?.avatarUrl ? 'Change Profile Photo' : 'Upload Profile Photo'}
              </button>
              {user?.avatarUrl && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={handleRemovePhoto}
                  style={{ color: 'var(--danger)' }}
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              )}
              <span className="text-muted" style={{ fontSize: 11.5 }}>
                JPG, PNG or WebP (auto-optimized)
              </span>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              required
              className="form-control"
              value={profileForm.fullName}
              onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
            />
          </div>

          <div className="grid grid-2" style={{ gap: 10 }}>
            <div className="form-group">
              <label className="form-label">Target Role</label>
              <input
                type="text"
                className="form-control"
                value={profileForm.targetRole}
                onChange={(e) => setProfileForm({ ...profileForm, targetRole: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Experience</label>
              <select
                className="form-select"
                value={profileForm.experienceLevel}
                onChange={(e) => setProfileForm({ ...profileForm, experienceLevel: e.target.value })}
              >
                <option value="Final Year CS / Fresher">Final Year CS / Fresher</option>
                <option value="0-1 Years">0-1 Years</option>
                <option value="1-3 Years">1-3 Years</option>
                <option value="3+ Years">3+ Years</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Bio / Focus</label>
            <textarea
              className="form-textarea"
              value={profileForm.bio}
              onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-sm">
            <Save size={14} /> Save Profile
          </button>
        </form>

        <form className="panel" style={{ padding: 20 }} onSubmit={handleChangePassword}>
          <div className="flex" style={{ alignItems: 'center', gap: 8, paddingBottom: 14, marginBottom: 16, borderBottom: '1px solid var(--border-subtle)' }}>
            <Lock size={15} color="var(--accent)" />
            <h2 style={{ fontSize: 15 }}>Password</h2>
          </div>

          <div className="form-group">
            <label className="form-label">Current Password</label>
            <input
              type="password"
              required
              className="form-control"
              value={passwordForm.currentPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">New Password</label>
            <input
              type="password"
              required
              minLength={6}
              className="form-control"
              value={passwordForm.newPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Confirm New Password</label>
            <input
              type="password"
              required
              className="form-control"
              value={passwordForm.confirmPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-secondary btn-sm">
            Update Password
          </button>
        </form>
      </div>

      <div className="panel" style={{ padding: 20, marginTop: 18 }}>
        <div className="flex-between" style={{ gap: 16, flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontSize: 15 }}>Appearance</h2>
            <p className="text-muted" style={{ fontSize: 13, marginTop: 4 }}>
              Choose between Charcoal Dark and Crisp Light workspace themes.
            </p>
          </div>

          <div className="flex" style={{ gap: 8 }}>
            <button
              type="button"
              className={`btn btn-sm ${theme === 'dark' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTheme('dark')}
            >
              <Moon size={14} /> Dark
            </button>
            <button
              type="button"
              className={`btn btn-sm ${theme === 'light' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTheme('light')}
            >
              <Sun size={14} /> Light
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
