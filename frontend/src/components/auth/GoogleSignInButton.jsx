import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim();

export default function GoogleSignInButton({ label = 'Continue with Google', onSuccess, onError }) {
  const { loginWithGoogle, loading } = useAuth();
  const { theme } = useTheme();
  const buttonContainerRef = useRef(null);
  const [gsiReady, setGsiReady] = useState(false);

  const isConfigured =
    Boolean(GOOGLE_CLIENT_ID) &&
    !GOOGLE_CLIENT_ID.startsWith('your_google_oauth_client_id');

  useEffect(() => {
    if (!isConfigured) return undefined;

    let cancelled = false;
    let attempts = 0;

    const initGsi = () => {
      if (cancelled) return;
      const gsi = window.google?.accounts?.id;
      if (!gsi || !buttonContainerRef.current) {
        if (attempts < 25) {
          attempts += 1;
          setTimeout(initGsi, 200);
        }
        return;
      }

      gsi.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (response) => {
          if (!response?.credential) {
            onError?.(new Error('Google sign-in did not return an ID token.'));
            return;
          }
          try {
            const loggedInUser = await loginWithGoogle(response.credential);
            onSuccess?.(loggedInUser);
          } catch (err) {
            onError?.(err);
          }
        }
      });

      buttonContainerRef.current.innerHTML = '';
      gsi.renderButton(buttonContainerRef.current, {
        type: 'standard',
        theme: theme === 'dark' ? 'filled_black' : 'outline',
        size: 'large',
        text: 'continue_with',
        width: buttonContainerRef.current.offsetWidth || 356
      });
      setGsiReady(true);
    };

    initGsi();
    return () => {
      cancelled = true;
    };
  }, [isConfigured, theme, loginWithGoogle, onSuccess, onError]);

  const handleFallbackClick = () => {
    if (!isConfigured) {
      onError?.(
        new Error(
          'Google Sign-In is not configured yet. Add VITE_GOOGLE_CLIENT_ID to your .env or Netlify environment variables.'
        )
      );
      return;
    }
    onError?.(new Error('Google Sign-In script is still loading or blocked by the browser.'));
  };

  return (
    <div style={{ width: '100%' }}>
      {isConfigured && (
        <div
          ref={buttonContainerRef}
          style={{
            display: gsiReady ? 'flex' : 'none',
            justifyContent: 'center',
            width: '100%'
          }}
        />
      )}

      {(!isConfigured || !gsiReady) && (
        <button
          type="button"
          className="btn btn-secondary"
          style={{ width: '100%', gap: 10, justifyContent: 'center' }}
          onClick={handleFallbackClick}
          disabled={loading}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.37 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          <span>{label}</span>
        </button>
      )}
    </div>
  );
}
