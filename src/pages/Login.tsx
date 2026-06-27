import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const Login: React.FC = () => {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg('Please enter an email address.');
      return;
    }
    
    // Auto-detect role if email has 'admin' in it
    const targetRole = email.toLowerCase().includes('admin') ? 'admin' : role;
    login(email, targetRole);
  };

  const handleQuickLogin = (selectedEmail: string, selectedRole: 'user' | 'admin') => {
    setEmail(selectedEmail);
    setRole(selectedRole);
    login(selectedEmail, selectedRole);
  };

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen w-full flex items-center justify-center p-sm md:p-lg antialiased">
      <main className="w-full max-w-container-max mx-auto bg-surface-container-lowest rounded-xl shadow-[0_10px_30px_rgba(15,23,42,0.1)] overflow-hidden flex flex-col md:flex-row min-h-[600px] border border-outline-variant/10">
        
        {/* Left: Branding & Graphic panel */}
        <div className="hidden md:flex md:w-1/2 relative bg-surface-container flex-col justify-between p-lg overflow-hidden">
          <div className="relative z-10">
            <h1 className="font-headline-md text-headline-md text-primary font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                account_balance
              </span>
              LendFlow
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-sm max-w-md">
              Empowering your financial future with precision micro-finance tools.
            </p>
          </div>
          <div className="absolute inset-0 z-0">
            <div
              className="w-full h-full bg-cover bg-center opacity-60 mix-blend-multiply"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuALsGsKcidv6lYl9394jJxHP1LUYLe8fXmFaDnlRw19UAxalpog8zgKRNICNs9Yk4jm3ySo-sBHCipiBn4Ep-GUGXiZRDzq1vXE4keZApx6mpJdN52g1IN26HN4zLb-m9WKnvjkf5Ej0Y2t8i1klBnmsJRow2wBRvazFdAUbVXo738ia8qwNI-6O4HxvSQdQLxaSVcPsnKkfsp8FXZzdquH6rbnWjg43saPt95i6IbbvkZtPIE1iAFvOUw9N_ixCo0aPAiYKKzzZuyE')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent" />
          </div>
        </div>

        {/* Right: Login Form */}
        <div className="w-full md:w-1/2 p-lg md:p-xl flex flex-col justify-center">
          <div className="mb-lg md:hidden">
            <h1 className="font-headline-md text-headline-md text-primary font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                account_balance
              </span>
              LendFlow
            </h1>
          </div>

          <div className="mb-lg">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Welcome back</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Please enter your details to access your dashboard.
            </p>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 bg-error-container text-on-error-container border border-error/20 rounded-lg text-sm">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-md">
            {/* Email Input */}
            <div className="flex flex-col gap-base">
              <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="email">
                Email
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline">
                  mail
                </span>
                <input
                  className="w-full pl-xl pr-sm py-3 bg-surface-container-lowest border border-outline-variant rounded-DEFAULT font-body-md text-body-md text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="flex flex-col gap-base">
              <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline">
                  lock
                </span>
                <input
                  className="w-full pl-xl pr-sm py-3 bg-surface-container-lowest border border-outline-variant rounded-DEFAULT font-body-md text-body-md text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Role Radio Select (Custom visual toggle) */}
            <div className="flex flex-col gap-base pt-xs">
              <span className="font-label-caps text-label-caps text-on-surface-variant">Sign in as</span>
              <div className="grid grid-cols-2 gap-sm">
                <button
                  type="button"
                  onClick={() => setRole('user')}
                  className={`py-2 rounded-lg border text-sm font-semibold transition-all cursor-pointer ${
                    role === 'user'
                      ? 'border-secondary bg-secondary/5 text-secondary'
                      : 'border-outline-variant hover:bg-surface-container-low text-on-surface-variant'
                  }`}
                >
                  Client Account
                </button>
                <button
                  type="button"
                  onClick={() => setRole('admin')}
                  className={`py-2 rounded-lg border text-sm font-semibold transition-all cursor-pointer ${
                    role === 'admin'
                      ? 'border-secondary bg-secondary/5 text-secondary'
                      : 'border-outline-variant hover:bg-surface-container-low text-on-surface-variant'
                  }`}
                >
                  Administrator
                </button>
              </div>
            </div>

            {/* Actions row */}
            <div className="flex items-center justify-between pt-xs">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  className="w-4 h-4 rounded-sm border-outline-variant text-secondary focus:ring-secondary bg-surface-container-lowest"
                  type="checkbox"
                  defaultChecked
                />
                <span className="font-body-sm text-body-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                  Remember me
                </span>
              </label>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="font-body-sm text-body-sm text-secondary hover:text-on-secondary-container transition-colors font-medium"
              >
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full min-h-[48px] bg-secondary text-on-secondary rounded-DEFAULT font-label-caps text-label-caps hover:bg-on-secondary-container active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(15,23,42,0.05)] cursor-pointer"
            >
              Sign In
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>

            {/* Divider */}
            <div className="relative py-xs flex items-center">
              <div className="flex-grow border-t border-outline-variant/30" />
              <span className="flex-shrink-0 mx-4 font-label-caps text-label-caps text-outline">OR</span>
              <div className="flex-grow border-t border-outline-variant/30" />
            </div>

            {/* Social Login / SSO */}
            <button
              type="button"
              className="w-full min-h-[48px] bg-surface-container-lowest border border-primary-container text-primary-container rounded-DEFAULT font-label-caps text-label-caps hover:bg-surface-container transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">business</span>
              Sign in with SSO
            </button>
          </form>

          {/* Quick Sign-In Buttons */}
          <div className="mt-md p-sm bg-surface-container-low border border-outline-variant/20 rounded-lg">
            <p className="text-[11px] font-label-caps text-on-surface-variant font-bold text-center mb-sm">
              Quick Test Simulator Sign-In
            </p>
            <div className="flex gap-sm">
              <button
                type="button"
                onClick={() => handleQuickLogin('user@lendflow.com', 'user')}
                className="flex-1 py-2 px-3 bg-surface-container-lowest border border-outline-variant hover:border-secondary rounded text-xs font-semibold text-on-surface text-center transition-all cursor-pointer hover:bg-surface-container-high"
              >
                🔑 Client Demo
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('admin@lendflow.com', 'admin')}
                className="flex-1 py-2 px-3 bg-surface-container-lowest border border-outline-variant hover:border-secondary rounded text-xs font-semibold text-on-surface text-center transition-all cursor-pointer hover:bg-surface-container-high"
              >
                🛠️ Admin Demo
              </button>
            </div>
          </div>

          <p className="mt-lg text-center font-body-sm text-body-sm text-on-surface-variant">
            Don't have an account?{' '}
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-secondary hover:text-on-secondary-container font-medium transition-colors"
            >
              Request access
            </a>
          </p>
        </div>
      </main>
    </div>
  );
};
export default Login;
