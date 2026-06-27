import React from 'react';
import { useApp } from '../context/AppContext';

export const Dashboard: React.FC = () => {
  const { transactions, loanApplications, setView } = useApp();

  const activeLoansCount = loanApplications.filter(app => app.status === 'approved').length;
  const pendingLoansCount = loanApplications.filter(app => app.status === 'pending').length;

  return (
    <div className="flex flex-col gap-8 w-full">
      {/* Welcome banner */}
      <div className="bg-surface-container-low border border-outline-variant/20 rounded-xl p-md flex flex-col md:flex-row items-center justify-between gap-md">
        <div>
          <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">Welcome back!</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Here's a summary of your financial status and active micro-loans.
          </p>
        </div>
        <button
          onClick={() => setView('marketplace')}
          className="h-11 px-5 bg-secondary text-on-secondary rounded-lg font-label-caps text-label-caps hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">real_estate_agent</span>
          Find a Loan
        </button>
      </div>

      {/* Overview Cards */}
      <section>
        <h2 className="text-on-surface font-headline-md text-[20px] pb-4 font-semibold">Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Card 1: Balance */}
          <div className="flex flex-col gap-2 rounded-xl p-6 bg-surface-container-lowest border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center w-full">
              <p className="text-on-surface-variant font-body-sm font-medium">Available Balance</p>
              <span className="material-symbols-outlined text-secondary text-[20px]">account_balance</span>
            </div>
            <p className="text-on-surface font-display text-[28px] font-data-mono font-bold">$12,450.00</p>
            <div className="flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-secondary text-[16px]">trending_up</span>
              <p className="text-secondary font-label-caps text-[12px]">+5.2% from last month</p>
            </div>
          </div>

          {/* Card 2: Active Loans */}
          <div className="flex flex-col gap-2 rounded-xl p-6 bg-surface-container-lowest border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center w-full">
              <p className="text-on-surface-variant font-body-sm font-medium">Active Loans</p>
              <span className="material-symbols-outlined text-inverse-surface text-[20px]">description</span>
            </div>
            <p className="text-on-surface font-display text-[28px] font-bold">{activeLoansCount}</p>
            <div className="flex items-center gap-1 mt-1">
              {pendingLoansCount > 0 ? (
                <>
                  <span className="material-symbols-outlined text-secondary text-[16px] animate-pulse">hourglass_empty</span>
                  <p className="text-secondary font-label-caps text-[12px]">{pendingLoansCount} Pending Review</p>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-on-surface-variant text-[16px]">trending_flat</span>
                  <p className="text-on-surface-variant font-label-caps text-[12px]">All reviewed</p>
                </>
              )}
            </div>
          </div>

          {/* Card 3: Upcoming Payments */}
          <div className="flex flex-col gap-2 rounded-xl p-6 bg-surface-container-lowest border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center w-full">
              <p className="text-on-surface-variant font-body-sm font-medium">Upcoming Payments</p>
              <span className="material-symbols-outlined text-secondary text-[20px]">calendar_today</span>
            </div>
            <p className="text-on-surface font-display text-[28px] font-data-mono font-bold">$450.00</p>
            <div className="flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-error text-[16px]">schedule</span>
              <p className="text-error font-label-caps text-[12px]">Due in 3 days</p>
            </div>
          </div>
        </div>
      </section>

      {/* Split view: Recent Activity and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        
        {/* Left: Recent Activity */}
        <section className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h2 className="text-on-surface font-headline-md text-[20px] font-semibold">Recent Activity</h2>
            <button
              onClick={() => setView('analytics')}
              className="text-secondary font-label-caps hover:underline cursor-pointer bg-transparent border-none text-xs"
            >
              View History
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {transactions.slice(0, 4).map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl border border-surface-variant/40 hover:bg-surface-container-low transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`flex items-center justify-center size-10 rounded-full ${tx.iconBgClass} ${tx.iconTextClass}`}>
                    <span className="material-symbols-outlined">{tx.icon}</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-on-surface font-body-md font-medium">{tx.title}</p>
                    <p className="text-on-surface-variant font-body-sm text-[12px]">{tx.date}</p>
                  </div>
                </div>
                <p className={`font-data-mono font-semibold ${tx.amount > 0 ? 'text-secondary' : 'text-on-surface'}`}>
                  {tx.amount > 0 ? `+$${tx.amount.toFixed(2)}` : `-$${Math.abs(tx.amount).toFixed(2)}`}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Right: Quick Actions */}
        <section className="flex flex-col gap-4">
          <h2 className="text-on-surface font-headline-md text-[20px] font-semibold">Quick Actions</h2>
          
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setView('marketplace')}
              className="flex items-center justify-center gap-2 w-full py-3.5 px-4 bg-secondary text-on-secondary rounded-xl font-headline-md text-body-md shadow-sm hover:opacity-90 transition-opacity active:scale-[0.98] transition-all cursor-pointer font-medium"
            >
              <span className="material-symbols-outlined">real_estate_agent</span>
              Apply for a Loan
            </button>

            <button
              onClick={() => setView('analytics')}
              className="flex items-center justify-center gap-2 w-full py-3.5 px-4 bg-inverse-surface text-on-primary rounded-xl font-headline-md text-body-md shadow-sm hover:opacity-90 transition-opacity active:scale-[0.98] transition-all cursor-pointer font-medium"
            >
              <span className="material-symbols-outlined">account_balance_wallet</span>
              Manage Accounts
            </button>

            {/* Need Help promo widget */}
            <div className="mt-4 p-5 rounded-xl bg-surface-container-highest border border-surface-variant/40 relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-secondary-container/40 rounded-full blur-2xl group-hover:scale-110 transition-transform" />
              <div className="relative z-10 flex flex-col gap-2">
                <p className="text-on-surface font-headline-md text-body-md font-semibold">Need Assistance?</p>
                <p className="text-on-surface-variant font-body-sm text-[13px] leading-relaxed">
                  Our credit advisory team is available 24/7 to guide you through financing options.
                </p>
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); alert("LendFlow Support: Contact us at support@lendflow.com or call 1-800-LENDFLOW"); }}
                  className="text-secondary font-label-caps mt-2 inline-flex items-center gap-1 hover:underline text-xs font-semibold"
                >
                  Support Center <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
export default Dashboard;
