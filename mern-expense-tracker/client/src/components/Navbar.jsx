import { Wallet, Moon, Sun, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Navbar({ dark, onToggleDark }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    toast.success('Signed out successfully.');
    navigate('/auth');
  }

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-5xl mx-auto h-14 px-4 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-2 font-semibold">
          <div className="h-8 w-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-sm shadow-indigo-600/30">
            <Wallet className="h-4 w-4" aria-hidden="true" />
          </div>
          <span>Expense Tracker</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          {/* Greeting (hidden on very small screens) */}
          {user?.name && (
            <span className="hidden sm:block text-sm text-slate-500 dark:text-slate-400 mr-2">
              Hi, {user.name.split(' ')[0]}
            </span>
          )}

          {/* Dark mode toggle */}
          <button
            onClick={onToggleDark}
            className="btn-ghost p-2 rounded-lg"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          {/* Sign out */}
          <button
            onClick={handleLogout}
            className="btn-ghost flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm"
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
