import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Auth from './pages/Auth.jsx';

/**
 * Shows a spinner while the auth state is being verified (e.g., on page refresh).
 * Without this, the app flashes to /auth before the /me check completes.
 */
function AuthLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center" aria-label="Loading">
      <div className="h-8 w-8 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" />
    </div>
  );
}

/** Redirects unauthenticated users to /auth */
function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/auth" replace />;
}

/** Redirects already-authenticated users away from /auth */
function PublicRoute({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : children;
}

export default function App() {
  const { loading } = useAuth();

  // Dark mode – persisted to localStorage
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  // Wait for the auth check before rendering routes
  if (loading) return <AuthLoader />;

  return (
    <>
      {/* Toast notifications – positioned top-right */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: dark ? '#1e293b' : '#fff',
            color: dark ? '#f1f5f9' : '#0f172a',
            border: dark ? '1px solid #334155' : '1px solid #e2e8f0',
          },
        }}
      />

      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route
          path="/auth"
          element={
            <PublicRoute>
              <Auth />
            </PublicRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard dark={dark} onToggleDark={() => setDark((d) => !d)} />
            </PrivateRoute>
          }
        />
        {/* Catch-all – redirect unknown routes to dashboard */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
}
