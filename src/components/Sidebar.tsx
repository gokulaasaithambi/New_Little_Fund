import React from 'react';
import { useApp } from '../context/AppContext';
import type { ActiveView } from '../types';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const { currentView, setView, user, logout, loanApplications } = useApp();

  const handleNavClick = (view: ActiveView) => {
    setView(view);
    setIsOpen(false);
  };

  const pendingCount = loanApplications.filter(app => app.status === 'pending').length;

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col w-64 p-md bg-surface-container-low dark:bg-surface-container-lowest border-r border-outline-variant/10 shadow-none transition-transform duration-300 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Branding header */}
        <div className="flex items-center gap-sm mb-lg">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container">
            <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              account_balance
            </span>
          </div>
          <div>
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface dark:text-inverse-on-surface leading-none">
              LendFlow
            </h1>
            <p className="font-label-caps text-[10px] text-on-surface-variant tracking-wider mt-0.5">
              {user?.role === 'admin' ? 'Platform Admin' : 'Micro-finance Pro'}
            </p>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 space-y-xs">
          {user?.role === 'admin' ? (
            // Admin Navigation
            <>
              <button
                onClick={() => handleNavClick('dashboard')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all active:scale-95 duration-150 text-left ${
                  currentView === 'dashboard'
                    ? 'bg-secondary-container text-on-secondary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'dashboard' ? "'FILL' 1" : "'FILL' 0" }}>
                  dashboard
                </span>
                <span className="font-label-caps text-label-caps">Overview</span>
              </button>

              <button
                onClick={() => handleNavClick('marketplace')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all active:scale-95 duration-150 text-left ${
                  currentView === 'marketplace'
                    ? 'bg-secondary-container text-on-secondary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'marketplace' ? "'FILL' 1" : "'FILL' 0" }}>
                  account_balance_wallet
                </span>
                <span className="font-label-caps text-label-caps">Marketplace</span>
              </button>

              <button
                onClick={() => handleNavClick('applications')}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all active:scale-95 duration-150 text-left ${
                  currentView === 'applications'
                    ? 'bg-secondary-container text-on-secondary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'applications' ? "'FILL' 1" : "'FILL' 0" }}>
                    assignment_turned_in
                  </span>
                  <span className="font-label-caps text-label-caps">All Requests</span>
                </div>
                {pendingCount > 0 && (
                  <span className="bg-secondary text-on-secondary text-xs px-2 py-0.5 rounded-full font-data-mono font-bold animate-pulse">
                    {pendingCount}
                  </span>
                )}
              </button>
            </>
          ) : (
            // User Navigation
            <>
              <button
                onClick={() => handleNavClick('dashboard')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all active:scale-95 duration-150 text-left ${
                  currentView === 'dashboard'
                    ? 'bg-secondary-container text-on-secondary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'dashboard' ? "'FILL' 1" : "'FILL' 0" }}>
                  house
                </span>
                <span className="font-label-caps text-label-caps">Dashboard</span>
              </button>

              <button
                onClick={() => handleNavClick('marketplace')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all active:scale-95 duration-150 text-left ${
                  currentView === 'marketplace'
                    ? 'bg-secondary-container text-on-secondary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'marketplace' ? "'FILL' 1" : "'FILL' 0" }}>
                  account_balance_wallet
                </span>
                <span className="font-label-caps text-label-caps">Marketplace</span>
              </button>

              <button
                onClick={() => handleNavClick('applications')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all active:scale-95 duration-150 text-left ${
                  currentView === 'applications'
                    ? 'bg-secondary-container text-on-secondary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'applications' ? "'FILL' 1" : "'FILL' 0" }}>
                  assignment_turned_in
                </span>
                <span className="font-label-caps text-label-caps">My Applications</span>
              </button>

              <button
                onClick={() => handleNavClick('analytics')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all active:scale-95 duration-150 text-left ${
                  currentView === 'analytics'
                    ? 'bg-secondary-container text-on-secondary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'analytics' ? "'FILL' 1" : "'FILL' 0" }}>
                  insert_chart
                </span>
                <span className="font-label-caps text-label-caps">Profile & Health</span>
              </button>
            </>
          )}
        </nav>

        {/* Bottom Actions */}
        <div className="mt-auto space-y-sm pt-md border-t border-outline-variant/10">
          {user?.role !== 'admin' && (
            <button
              onClick={() => handleNavClick('marketplace')}
              className="w-full h-12 bg-secondary text-on-secondary rounded-lg font-label-caps text-label-caps shadow-sm hover:opacity-90 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">real_estate_agent</span>
              Apply for Loan
            </button>
          )}

          <button
            onClick={() => handleNavClick('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all active:scale-95 duration-150 text-left ${
              currentView === 'settings'
                ? 'bg-secondary-container text-on-secondary-container font-semibold'
                : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'settings' ? "'FILL' 1" : "'FILL' 0" }}>
              settings
            </span>
            <span className="font-label-caps text-label-caps">Settings</span>
          </button>

          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all active:scale-95 duration-150 text-left cursor-pointer"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="font-label-caps text-label-caps">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};
