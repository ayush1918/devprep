import React from 'react';
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const ICON_MAP = {
  success: { icon: CheckCircle2, color: 'var(--success)', border: 'var(--success-border)' },
  error: { icon: AlertCircle, color: 'var(--danger)', border: 'var(--danger-border)' },
  warning: { icon: AlertTriangle, color: 'var(--warning)', border: 'var(--warning-border)' },
  info: { icon: Info, color: 'var(--accent)', border: 'var(--border-medium)' }
};

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();
  if (toasts.length === 0) return null;

  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((t) => {
        const meta = ICON_MAP[t.type] || ICON_MAP.info;
        const Icon = meta.icon;
        return (
          <div
            key={t.id}
            style={{
              background: 'var(--bg-elevated)',
              border: `1px solid ${meta.border}`,
              borderRadius: 'var(--radius-md)',
              padding: '10px 12px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
              boxShadow: 'var(--shadow-md)'
            }}
          >
            <Icon size={16} style={{ color: meta.color, flexShrink: 0, marginTop: 2 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              {t.title && <div style={{ fontWeight: 600, fontSize: 13 }}>{t.title}</div>}
              {t.message && (
                <div className="text-muted" style={{ fontSize: 12, marginTop: 2 }}>
                  {t.message}
                </div>
              )}
            </div>
            <button
              onClick={() => removeToast(t.id)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: 2
              }}
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
