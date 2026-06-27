import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export const ProfileAnalytics: React.FC = () => {
  const { linkedAccounts, addLinkedAccount } = useApp();
  
  // Animation state for SVG Gauge
  const [gaugeOffset, setGaugeOffset] = useState(283); // 283 = 0% fill
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Modal Fields
  const [bankName, setBankName] = useState('');
  const [accountType, setAccountType] = useState('Checking');
  const [lastFour, setLastFour] = useState('');

  // Animate the credit score gauge on mount
  useEffect(() => {
    // 785 / 850 max score is approx 92% fill.
    // 283 is full circle circumference. 283 * (1 - 0.92) = ~22
    const timer = setTimeout(() => {
      setGaugeOffset(22);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  const handleLinkAccountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bankName || !lastFour) return;
    
    addLinkedAccount(bankName, accountType, lastFour.slice(-4));
    setIsModalOpen(false);
    setBankName('');
    setLastFour('');
  };

  return (
    <div className="w-full relative">
      
      {/* Page Header */}
      <header className="mb-lg flex flex-col md:flex-row md:items-end justify-between gap-sm">
        <div>
          <h2 className="font-display text-headline-lg-mobile md:text-display text-on-surface mb-xs font-bold leading-none">
            Profile &amp; Health
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Manage your account settings and monitor your financial trajectory.
          </p>
        </div>
        <div className="flex gap-sm">
          <button
            onClick={() => alert("Profile edits saved successfully.")}
            className="h-12 px-6 rounded-lg border border-outline text-on-surface font-label-caps text-label-caps hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            Edit Profile
          </button>
        </div>
      </header>

      {/* Bento Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-md">
        
        {/* Left Column: Financial Health */}
        <div className="lg:col-span-8 flex flex-col gap-md">
          
          {/* Health Score Hero Card */}
          <div className="bg-surface-container-lowest rounded-xl p-md shadow-[0px_4px_20px_rgba(15,23,42,0.05)] border border-outline-variant/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-container/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
            <h3 className="font-headline-md text-headline-md text-on-surface mb-sm relative z-10 font-semibold">
              Financial Health Score
            </h3>
            
            <div className="flex flex-col md:flex-row items-center gap-lg relative z-10">
              
              {/* SVG Gauge Circle */}
              <div className="relative w-48 h-48 flex-shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    className="text-surface-variant"
                    cx="50"
                    cy="50"
                    fill="none"
                    r="45"
                    stroke="currentColor"
                    strokeWidth="8"
                  />
                  <circle
                    className="text-secondary transition-all duration-1000 ease-out"
                    cx="50"
                    cy="50"
                    fill="none"
                    r="45"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeDasharray="283"
                    strokeDashoffset={gaugeOffset}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-headline-lg text-secondary font-bold">785</span>
                  <span className="font-label-caps text-label-caps text-on-surface-variant font-semibold">Excellent</span>
                </div>
              </div>

              {/* Gauge Breakdown Stats */}
              <div className="flex-1 space-y-md w-full">
                <div className="grid grid-cols-2 gap-sm">
                  <div>
                    <p className="font-label-caps text-[10px] text-on-surface-variant mb-xs">Credit Utilization</p>
                    <p className="font-data-mono text-body-lg text-on-surface font-semibold">12%</p>
                    <div className="w-full bg-surface-variant h-2 rounded-full mt-1">
                      <div className="bg-secondary h-2 rounded-full transition-all duration-500" style={{ width: '12%' }} />
                    </div>
                  </div>
                  <div>
                    <p className="font-label-caps text-[10px] text-on-surface-variant mb-xs">Payment History</p>
                    <p className="font-data-mono text-body-lg text-on-surface font-semibold">100%</p>
                    <div className="w-full bg-surface-variant h-2 rounded-full mt-1">
                      <div className="bg-secondary h-2 rounded-full transition-all duration-500" style={{ width: '100%' }} />
                    </div>
                  </div>
                  <div>
                    <p className="font-label-caps text-[10px] text-on-surface-variant mb-xs">Total Debt</p>
                    <p className="font-data-mono text-body-lg text-on-surface font-semibold">$4,250.00</p>
                  </div>
                  <div>
                    <p className="font-label-caps text-[10px] text-on-surface-variant mb-xs">Debt-to-Income</p>
                    <p className="font-data-mono text-body-lg text-on-surface font-semibold">28%</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Savings & Debt Breakdown Bento grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            
            {/* Savings Progress Card */}
            <div className="bg-surface-container-lowest rounded-xl p-md shadow-[0px_4px_20px_rgba(15,23,42,0.05)] border border-outline-variant/10">
              <div className="flex justify-between items-center mb-md border-b border-outline-variant/10 pb-sm">
                <h3 className="font-headline-sm text-body-lg font-semibold text-on-surface">Savings Progress</h3>
                <span className="material-symbols-outlined text-secondary">trending_up</span>
              </div>
              <div className="space-y-sm">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="font-label-caps text-[10px] text-on-surface-variant">Emergency Fund</p>
                    <p className="font-data-mono text-body-lg text-on-surface font-semibold">
                      $8,500 <span className="text-body-sm text-on-surface-variant">/ $10k</span>
                    </p>
                  </div>
                  <span className="font-label-caps text-[10px] text-secondary bg-secondary-container/30 px-2 py-1 rounded font-bold">
                    85%
                  </span>
                </div>
                <div className="w-full bg-surface-variant h-2 rounded-full">
                  <div className="bg-secondary h-2 rounded-full transition-all duration-500" style={{ width: '85%' }} />
                </div>
                <div className="pt-sm">
                  {/* Decorative chart */}
                  <div className="h-24 w-full chart-area rounded-b-lg border-b-2 border-secondary flex items-end justify-between px-2 pb-1 relative">
                    <div className="w-1/6 bg-secondary/20 h-1/4 rounded-t-sm" />
                    <div className="w-1/6 bg-secondary/40 h-2/4 rounded-t-sm" />
                    <div className="w-1/6 bg-secondary/60 h-3/4 rounded-t-sm" />
                    <div className="w-1/6 bg-secondary/80 h-4/5 rounded-t-sm" />
                    <div className="w-1/6 bg-secondary h-full rounded-t-sm shadow-[0_0_10px_rgba(0,106,97,0.3)]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Credit History Transactions */}
            <div className="bg-surface-container-lowest rounded-xl p-md shadow-[0px_4px_20px_rgba(15,23,42,0.05)] border border-outline-variant/10">
              <div className="flex justify-between items-center mb-md border-b border-outline-variant/10 pb-sm">
                <h3 className="font-headline-sm text-body-lg font-semibold text-on-surface">Credit History</h3>
                <span className="material-symbols-outlined text-secondary">history</span>
              </div>
              <ul className="space-y-sm">
                <li className="flex justify-between items-center p-xs hover:bg-surface-container-low rounded transition-colors">
                  <div className="flex items-center gap-xs">
                    <span className="material-symbols-outlined text-secondary text-xl">check_circle</span>
                    <div>
                      <p className="font-body-sm text-body-sm text-on-surface font-medium">Auto Loan Payment</p>
                      <p className="font-label-caps text-[9px] text-on-surface-variant font-semibold">Oct 15, 2023</p>
                    </div>
                  </div>
                  <span className="font-data-mono text-on-surface font-semibold">-$345.00</span>
                </li>
                <li className="flex justify-between items-center p-xs hover:bg-surface-container-low rounded transition-colors">
                  <div className="flex items-center gap-xs">
                    <span className="material-symbols-outlined text-secondary text-xl">check_circle</span>
                    <div>
                      <p className="font-body-sm text-body-sm text-on-surface font-medium">Credit Card Payoff</p>
                      <p className="font-label-caps text-[9px] text-on-surface-variant font-semibold">Oct 02, 2023</p>
                    </div>
                  </div>
                  <span className="font-data-mono text-on-surface font-semibold">-$1,250.00</span>
                </li>
                <li className="flex justify-between items-center p-xs hover:bg-surface-container-low rounded transition-colors">
                  <div className="flex items-center gap-xs">
                    <span className="material-symbols-outlined text-secondary text-xl">check_circle</span>
                    <div>
                      <p className="font-body-sm text-body-sm text-on-surface font-medium">Personal Loan Payment</p>
                      <p className="font-label-caps text-[9px] text-on-surface-variant font-semibold">Sep 28, 2023</p>
                    </div>
                  </div>
                  <span className="font-data-mono text-on-surface font-semibold">-$150.00</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

        {/* Right Column: Settings & Linked Bank Accounts */}
        <div className="lg:col-span-4 flex flex-col gap-md">
          
          {/* Linked Accounts */}
          <div className="bg-surface-container-lowest rounded-xl p-md shadow-[0px_4px_20px_rgba(15,23,42,0.05)] border border-outline-variant/10">
            <h3 className="font-headline-sm text-body-lg font-semibold text-on-surface mb-sm border-b border-outline-variant/10 pb-sm">
              Linked Bank Accounts
            </h3>
            <div className="space-y-sm">
              {linkedAccounts.map((acc) => (
                <div
                  key={acc.id}
                  className="flex items-center justify-between p-sm border border-outline-variant/30 rounded-lg bg-surface-container-low"
                >
                  <div className="flex items-center gap-sm">
                    <div className={`w-10 h-10 ${acc.containerClass} rounded flex items-center justify-center font-bold text-xs`}>
                      {acc.logoLetters}
                    </div>
                    <div>
                      <p className="font-body-sm text-body-sm text-on-surface font-semibold">{acc.bankName}</p>
                      <p className="font-data-mono text-[11px] text-on-surface-variant font-semibold">•••• {acc.lastFour}</p>
                    </div>
                  </div>
                  <span
                    onClick={() => alert(`Connection details for ${acc.bankName}`)}
                    className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-secondary transition-colors"
                  >
                    more_vert
                  </span>
                </div>
              ))}

              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full py-3 mt-xs border border-dashed border-outline text-secondary font-label-caps text-label-caps rounded-lg hover:bg-secondary/5 transition-colors flex items-center justify-center gap-xs cursor-pointer font-bold"
              >
                <span className="material-symbols-outlined text-sm">add</span> Link New Account
              </button>
            </div>
          </div>

          {/* Account settings navigation list */}
          <div className="bg-surface-container-lowest rounded-xl p-md shadow-[0px_4px_20px_rgba(15,23,42,0.05)] border border-outline-variant/10 flex-1">
            <h3 className="font-headline-sm text-body-lg font-semibold text-on-surface mb-sm border-b border-outline-variant/10 pb-sm">
              Account Settings
            </h3>
            <nav className="space-y-1">
              {[
                { title: 'Personal Information', icon: 'person' },
                { title: 'Security & Privacy', icon: 'shield' },
                { title: 'Notifications', icon: 'notifications_active' },
                { title: 'Documents & Tax Forms', icon: 'description' }
              ].map((item, idx) => (
                <a
                  key={idx}
                  onClick={(e) => { e.preventDefault(); alert(`Navigate to: ${item.title}`); }}
                  className="flex items-center justify-between p-sm rounded-lg hover:bg-surface-container-high transition-colors group cursor-pointer"
                  href="#"
                >
                  <div className="flex items-center gap-sm">
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-secondary transition-colors text-[20px]">
                      {item.icon}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface font-medium">{item.title}</span>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant text-sm">chevron_right</span>
                </a>
              ))}
            </nav>
          </div>

        </div>

      </div>

      {/* Link Account Modal Popup */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-sm">
          <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-xl max-w-md w-full shadow-2xl p-md space-y-md">
            <div className="flex justify-between items-center border-b border-outline-variant/20 pb-sm">
              <h3 className="font-headline-md text-body-lg font-bold text-on-surface">Link Bank Account</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <form onSubmit={handleLinkAccountSubmit} className="space-y-sm">
              <div className="flex flex-col gap-xs">
                <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="modal_bank">Bank Name</label>
                <input
                  required
                  type="text"
                  id="modal_bank"
                  placeholder="e.g. Chase Bank, Fidelity"
                  className="h-11 px-3 rounded-lg border border-outline-variant bg-surface focus:outline-none focus:border-secondary font-body-md text-sm text-on-surface"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-xs">
                <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="modal_type">Account Type</label>
                <select
                  id="modal_type"
                  className="h-11 px-3 rounded-lg border border-outline-variant bg-surface focus:outline-none focus:border-secondary font-body-md text-sm text-on-surface"
                  value={accountType}
                  onChange={(e) => setAccountType(e.target.value)}
                >
                  <option value="Checking">Checking Account</option>
                  <option value="Savings">Savings Account</option>
                  <option value="Credit Card">Credit Card</option>
                </select>
              </div>

              <div className="flex flex-col gap-xs">
                <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="modal_number">Account Number (or last 4 digits)</label>
                <input
                  required
                  type="password"
                  id="modal_number"
                  placeholder="•••• •••• •••• 1234"
                  maxLength={16}
                  className="h-11 px-3 rounded-lg border border-outline-variant bg-surface focus:outline-none focus:border-secondary font-body-md text-sm text-on-surface"
                  value={lastFour}
                  onChange={(e) => setLastFour(e.target.value)}
                />
              </div>

              <div className="flex justify-end gap-sm pt-sm border-t border-outline-variant/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="h-10 px-4 border border-outline text-on-surface font-label-caps text-[10px] rounded-lg hover:bg-surface-container-high transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 px-5 bg-secondary text-on-secondary font-label-caps text-[10px] rounded-lg hover:opacity-90 active:scale-95 transition-all cursor-pointer font-bold"
                >
                  Link Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
export default ProfileAnalytics;
