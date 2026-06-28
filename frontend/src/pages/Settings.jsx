import { useState } from 'react';
import { Sun, Moon, KeyRound } from 'lucide-react';
import toast from 'react-hot-toast';
import { authAPI } from '../services/api';
import { useTheme } from '../hooks/useTheme';

const Settings = () => {
  const { theme, setTheme } = useTheme();
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '' });
  const [saving, setSaving] = useState(false);

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await authAPI.updatePassword(passwordForm);
      toast.success('Password updated successfully');
      setPasswordForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Password update failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Settings</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Customize your dashboard experience.</p>
      </div>

      <div className="card p-6">
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Appearance</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setTheme('light')}
            className={`flex items-center justify-center gap-2 px-4 py-4 rounded-xl border-2 transition-colors ${
              theme === 'light'
                ? 'border-primary-500 bg-primary-50 text-primary-700'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300'
            }`}
          >
            <Sun size={18} /> Light Mode
          </button>
          <button
            onClick={() => setTheme('dark')}
            className={`flex items-center justify-center gap-2 px-4 py-4 rounded-xl border-2 transition-colors ${
              theme === 'dark'
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300'
            }`}
          >
            <Moon size={18} /> Dark Mode
          </button>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
          <KeyRound size={18} /> Change Password
        </h3>
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div>
            <label className="label">Current Password</label>
            <input
              required
              type="password"
              className="input-field"
              value={passwordForm.currentPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
            />
          </div>
          <div>
            <label className="label">New Password</label>
            <input
              required
              type="password"
              minLength={6}
              className="input-field"
              value={passwordForm.newPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
            />
          </div>
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Settings;
