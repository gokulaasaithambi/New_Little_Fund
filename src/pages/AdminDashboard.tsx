import React from 'react';
import { useApp } from '../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { loanApplications, updateApplicationStatus } = useApp();

  const totalCapital = 12.4; // $12.4M
  const activeBorrowers = 4892;
  const defaultRate = 1.2; // 1.2%

  const pendingCount = loanApplications.filter(app => app.status === 'pending').length;

  const handleApprove = (id: string, name: string) => {
    updateApplicationStatus(id, 'approved');
    alert(`Approved loan application ${id} for ${name}`);
  };

  const handleReject = (id: string, name: string) => {
    updateApplicationStatus(id, 'rejected');
    alert(`Rejected loan application ${id} for ${name}`);
  };

  return (
    <div className="p-sm flex-1 w-full space-y-xl">
      {/* Key Metrics Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
        
        {/* Metric 1: Capital */}
        <div className="glass-card rounded-xl p-md flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
          <div className="flex justify-between items-start mb-sm">
            <span className="font-label-caps text-label-caps text-on-surface-variant font-semibold">Total Capital Deployed</span>
            <span className="material-symbols-outlined text-secondary bg-secondary-container/30 p-1.5 rounded-lg">
              account_balance
            </span>
          </div>
          <div>
            <div className="font-display text-display text-on-surface font-data-mono font-bold">${totalCapital}M</div>
            <div className="flex items-center gap-1 mt-1 text-secondary text-sm font-semibold">
              <span className="material-symbols-outlined text-[16px]">trending_up</span>
              <span>+8.2% vs last month</span>
            </div>
          </div>
        </div>

        {/* Metric 2: Borrowers */}
        <div className="glass-card rounded-xl p-md flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
          <div className="flex justify-between items-start mb-sm">
            <span className="font-label-caps text-label-caps text-on-surface-variant font-semibold">Active Borrowers</span>
            <span className="material-symbols-outlined text-primary bg-primary-container/10 p-1.5 rounded-lg">
              group
            </span>
          </div>
          <div>
            <div className="font-display text-display text-on-surface font-data-mono font-bold">
              {activeBorrowers.toLocaleString()}
            </div>
            <div className="flex items-center gap-1 mt-1 text-secondary text-sm font-semibold">
              <span className="material-symbols-outlined text-[16px]">trending_up</span>
              <span>+124 new this week</span>
            </div>
          </div>
        </div>

        {/* Metric 3: Default rate */}
        <div className="glass-card rounded-xl p-md flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
          <div className="flex justify-between items-start mb-sm">
            <span className="font-label-caps text-label-caps text-on-surface-variant font-semibold">Default Rate</span>
            <span className="material-symbols-outlined text-error bg-error-container/50 p-1.5 rounded-lg">
              warning
            </span>
          </div>
          <div>
            <div className="font-display text-display text-on-surface font-data-mono font-bold">{defaultRate}%</div>
            <div className="flex items-center gap-1 mt-1 text-on-surface-variant text-sm font-semibold">
              <span className="material-symbols-outlined text-[16px]">trending_flat</span>
              <span>Stable</span>
            </div>
          </div>
        </div>

        {/* Metric 4: Pending (Dynamic) */}
        <div className="glass-card rounded-xl p-md flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 border-secondary/30 bg-surface-bright shadow-[0_0_15px_rgba(0,106,97,0.1)]">
          <div className="flex justify-between items-start mb-sm">
            <span className="font-label-caps text-label-caps text-secondary font-bold">Pending Applications</span>
            <span className="material-symbols-outlined text-secondary bg-secondary-container p-1.5 rounded-lg animate-pulse">
              assignment
            </span>
          </div>
          <div>
            <div className="font-display text-display text-secondary font-data-mono font-bold">{pendingCount}</div>
            <div className="flex items-center gap-1 mt-1 text-on-surface-variant text-sm font-semibold">
              <span>Requires attention</span>
            </div>
          </div>
        </div>
      </section>

      {/* Chart & Insights Area */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-md">
        
        {/* Left Chart Card */}
        <div className="glass-card rounded-xl p-md lg:col-span-2 flex flex-col bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-lg border-b border-outline-variant/20 pb-sm">
            <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">Loan Volume over Time</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-xs font-label-caps rounded-md bg-secondary text-on-secondary shadow-sm font-semibold">1M</button>
              <button className="px-3 py-1 text-xs font-label-caps rounded-md bg-surface text-on-surface border border-outline-variant hover:bg-surface-container transition-colors font-semibold">3M</button>
              <button className="px-3 py-1 text-xs font-label-caps rounded-md bg-surface text-on-surface border border-outline-variant hover:bg-surface-container transition-colors font-semibold">YTD</button>
            </div>
          </div>
          
          {/* Custom bar chart */}
          <div className="flex-1 min-h-[250px] relative flex items-end gap-2 pt-10">
            <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-[10px] text-outline font-data-mono pb-6">
              <span>$5M</span>
              <span>$2.5M</span>
              <span>$0</span>
            </div>
            
            <div className="absolute left-8 right-0 top-0 h-full flex flex-col justify-between pb-6 z-0 pointer-events-none">
              <div className="w-full border-b border-dashed border-outline-variant/30 h-0" />
              <div className="w-full border-b border-dashed border-outline-variant/30 h-0" />
              <div className="w-full border-b border-solid border-outline-variant/50 h-0" />
            </div>

            <div className="flex-1 flex items-end justify-around h-full pl-8 z-10 pb-6 relative group">
              <div className="w-1/12 bg-primary-fixed-dim/40 rounded-t-sm h-[40%] hover:bg-secondary transition-colors relative cursor-pointer group/bar">
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-outline">Jan</div>
              </div>
              <div className="w-1/12 bg-primary-fixed-dim/40 rounded-t-sm h-[55%] hover:bg-secondary transition-colors relative cursor-pointer">
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-outline">Feb</div>
              </div>
              <div className="w-1/12 bg-primary-fixed-dim/40 rounded-t-sm h-[45%] hover:bg-secondary transition-colors relative cursor-pointer">
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-outline">Mar</div>
              </div>
              <div className="w-1/12 bg-secondary rounded-t-sm h-[70%] shadow-[0_0_10px_rgba(0,106,97,0.3)] relative cursor-pointer">
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-outline font-bold text-on-surface">Apr</div>
              </div>
              <div className="w-1/12 bg-primary-fixed-dim/40 rounded-t-sm h-[60%] hover:bg-secondary transition-colors relative cursor-pointer">
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-outline">May</div>
              </div>
              <div className="w-1/12 bg-primary-fixed-dim/40 rounded-t-sm h-[80%] hover:bg-secondary transition-colors relative cursor-pointer">
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-outline">Jun</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right System Alerts Card */}
        <div className="glass-card rounded-xl p-md bg-surface-container-lowest">
          <h3 className="font-headline-md text-headline-md text-on-surface border-b border-outline-variant/20 pb-sm mb-md font-semibold">
            System Alerts
          </h3>
          <ul className="space-y-4">
            <li className="flex gap-3 items-start">
              <div className="bg-error-container text-on-error-container p-2 rounded-full shrink-0">
                <span className="material-symbols-outlined text-[16px]">trending_down</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-on-surface">Liquidity Threshold Warning</p>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Available capital in Region B is below the 15% minimum threshold.
                </p>
                <button
                  onClick={() => alert("Rebalancing liquidity. Transfers initialized.")}
                  className="text-xs font-label-caps text-secondary mt-2 inline-block hover:underline font-bold bg-transparent border-none cursor-pointer"
                >
                  Rebalance Funds
                </button>
              </div>
            </li>
            <li className="flex gap-3 items-start">
              <div className="bg-secondary-container text-on-secondary-container p-2 rounded-full shrink-0">
                <span className="material-symbols-outlined text-[16px]">verified</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-on-surface">Compliance Audit Complete</p>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Q2 automated compliance checks passed with 0 critical flags.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Data Table Section */}
      <section className="glass-card rounded-xl overflow-hidden">
        <div className="p-md border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-lowest">
          <div>
            <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">Recent Loan Applications</h3>
            <p className="text-sm text-on-surface-variant mt-1">Review and process incoming requests.</p>
          </div>
          <span className="bg-surface-container-high text-on-surface-variant text-xs font-label-caps px-3 py-1.5 rounded-full font-bold">
            Live Feed
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-bright border-b border-outline-variant/20 text-xs font-label-caps text-on-surface-variant uppercase tracking-wider">
                <th className="p-4 font-semibold">Applicant</th>
                <th className="p-4 font-semibold text-right">Amount Requested</th>
                <th className="p-4 font-semibold">Purpose</th>
                <th className="p-4 font-semibold">Risk Score</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10 bg-surface-container-lowest">
              {loanApplications.map((app) => (
                <tr key={app.id} className="hover:bg-surface-container-low transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs">
                        {app.applicantName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-on-surface">{app.applicantName}</p>
                        <p className="text-[10px] text-on-surface-variant font-data-mono font-medium">ID: {app.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 font-data-mono text-sm text-on-surface text-right font-semibold">
                    ${app.amountRequested.toLocaleString()}
                  </td>
                  <td className="p-4 text-sm text-on-surface-variant font-medium">{app.purpose}</td>
                  <td className="p-4 text-sm font-data-mono">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${app.riskColor.split(' ')[0]}`} />
                      <span className="font-semibold text-on-surface-variant">{app.riskScore}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase ${
                        app.status === 'approved'
                          ? 'bg-secondary-container text-on-secondary-container'
                          : app.status === 'rejected'
                          ? 'bg-error-container text-on-error-container'
                          : 'bg-tertiary-fixed text-on-tertiary-fixed'
                      }`}
                    >
                      {app.status}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    {app.status === 'pending' ? (
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleApprove(app.id, app.applicantName)}
                          className="px-2.5 py-1 bg-secondary text-on-secondary rounded text-xs font-bold font-label-caps cursor-pointer hover:opacity-90 active:scale-95 transition-all shadow-sm flex items-center gap-0.5"
                        >
                          <span className="material-symbols-outlined text-[12px]">done</span> Approve
                        </button>
                        <button
                          onClick={() => handleReject(app.id, app.applicantName)}
                          className="px-2.5 py-1 bg-error-container text-on-error-container border border-error/15 rounded text-xs font-bold font-label-caps cursor-pointer hover:bg-error-container/80 active:scale-95 transition-all flex items-center gap-0.5"
                        >
                          <span className="material-symbols-outlined text-[12px]">close</span> Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs font-semibold text-on-surface-variant uppercase font-label-caps">Processed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
export default AdminDashboard;
