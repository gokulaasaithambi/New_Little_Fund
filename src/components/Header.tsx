import React from 'react';
import { useApp } from '../context/AppContext';

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { user, login } = useApp();

  const handleRoleToggle = () => {
    if (user?.role === 'user') {
      login('admin@lendflow.com', 'admin');
    } else {
      login('user@lendflow.com', 'user');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-md shadow-sm border-b border-outline-variant/20 px-gutter py-sm flex justify-between items-center w-full">
      <div className="flex items-center gap-md">
        {/* Mobile menu trigger */}
        <button
          onClick={onMenuClick}
          className="md:hidden text-on-surface p-2 rounded-full hover:bg-surface-container-high transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>

        {/* Brand details shown on mobile only */}
        <h2 className="md:hidden font-headline-md text-headline-md font-bold text-on-surface">LendFlow</h2>

        {/* Search Bar (Desktop only) */}
        <div className="hidden md:flex relative w-80">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
          <input
            className="w-full h-10 pl-10 pr-4 rounded-full border border-outline-variant bg-surface-container-lowest focus:border-secondary focus:ring-1 focus:ring-secondary text-body-sm font-body-sm outline-none transition-all placeholder:text-outline"
            placeholder="Search transactions, products..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Fast Tester Role Switcher */}
        <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-high dark:bg-surface-container rounded-full border border-outline-variant/30">
          <span className="text-[11px] font-label-caps text-on-surface-variant font-bold">Simulator:</span>
          <button
            onClick={handleRoleToggle}
            className="px-2.5 py-0.5 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-all text-on-secondary bg-secondary hover:opacity-90 flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[12px]">sync_alt</span>
            Switch to {user?.role === 'user' ? 'Admin' : 'Client'}
          </button>
        </div>

        <div className="flex items-center gap-sm text-on-surface-variant">
          <button className="p-2 hover:text-secondary hover:bg-surface-container rounded-full transition-all relative cursor-pointer">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full border border-surface"></span>
          </button>
          <button className="p-2 hover:text-secondary hover:bg-surface-container rounded-full transition-all cursor-pointer">
            <span className="material-symbols-outlined">help_outline</span>
          </button>
        </div>

        <div className="h-8 w-px bg-outline-variant/30 hidden sm:block"></div>

        {/* Profile Info */}
        <div className="flex items-center gap-2">
          <div className="text-right hidden sm:block">
            <p className="font-semibold text-sm text-on-surface leading-none">{user?.name}</p>
            <p className="text-[10px] text-on-surface-variant leading-none mt-1 uppercase font-bold tracking-wider">
              {user?.role}
            </p>
          </div>
          <img
            alt="User profile avatar"
            className="w-10 h-10 rounded-full object-cover border border-outline-variant/50"
            src={
              user?.role === 'admin'
                ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuCi2WKBMsMRgV_JwqPk1CC18gPJ-nTyrY9a0RY2aRMgvjUluWWki3G-71e-JttmeYnt48aj9rqmdjnaLWmYM8eh7vWNroq6iUIW1s5FsGwG3pNtfs-RSWRG4OWeDXp9ot6kCuDRHsF9bzbdnvRyEQtyPQonKsMFaRJXyH4Ob9aqOYXcV4Afb2rin8vCsZiOBbLLa-YTfy-hPcMtV08b39DcB8xH7nCMJvqlTMYshMR2jWuTdtKgpUdBcv9-zjtms0W_W5zcI37lL7A_'
                : 'https://lh3.googleusercontent.com/aida-public/AB6AXuBP3aAWoULY_PYZGWIqF4brj-7-u5z7f0kL4BzbHFwc8XKF_GnVtYqSZz2W14fxRNMhYm8ZiIi8QUoVkLrZdG4J2Bu8jtSy6Cmc05DM_Nqecgf1-KWIjdvC_kxDXtTER3RhIeLzHrSh9JCoKKnxxK3qb5cNE2EtiJJKns4PxeIgC3w1-r74C54MiNI7musmODWD6d45f_wx2GjiB2nrZiAS97jRvo-OfEcHKLS5mQyQAyW_I3sB-YbDWWqclKGhdb4HhfpMvBzur6SK'
            }
          />
        </div>
      </div>
    </header>
  );
};
