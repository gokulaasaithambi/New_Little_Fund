import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Login from './pages/Login';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import LoanApplicationForm from './pages/LoanApplication';
import ProfileAnalytics from './pages/ProfileAnalytics';
import AdminDashboard from './pages/AdminDashboard';

// Custom Settings View
const SettingsView: React.FC = () => {
  const { user } = useApp();
  return (
    <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-md shadow-[0px_4px_20px_rgba(15,23,42,0.05)] max-w-2xl">
      <h3 className="font-headline-md text-headline-md text-on-surface mb-xs font-semibold">Account Settings</h3>
      <p className="font-body-md text-body-md text-on-surface-variant mb-lg">
        Update settings for {user?.name} ({user?.email})
      </p>
      
      <div className="space-y-md">
        <div className="flex justify-between items-center p-sm bg-surface rounded-lg border border-outline-variant/20">
          <div>
            <p className="font-body-md text-sm font-semibold text-on-surface">Language Preference</p>
            <p className="text-xs text-on-surface-variant">Default System Language</p>
          </div>
          <span className="font-data-mono text-xs text-secondary font-bold">English (US)</span>
        </div>

        <div className="flex justify-between items-center p-sm bg-surface rounded-lg border border-outline-variant/20">
          <div>
            <p className="font-body-md text-sm font-semibold text-on-surface">Dark Mode Simulator</p>
            <p className="text-xs text-on-surface-variant">Toggle dark theme</p>
          </div>
          <button
            onClick={() => alert("Dark mode simulation: Theme colors can be customized dynamically using Tailwind v4 variable mapping.")}
            className="px-3.5 py-1.5 border border-outline text-on-surface text-xs font-bold font-label-caps rounded-lg hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            Toggle theme
          </button>
        </div>

        <div className="flex justify-between items-center p-sm bg-surface rounded-lg border border-outline-variant/20">
          <div>
            <p className="font-body-md text-sm font-semibold text-on-surface">SSO Connections</p>
            <p className="text-xs text-on-surface-variant">Manage linked corporate profiles</p>
          </div>
          <span className="px-2.5 py-0.5 bg-secondary-container text-on-secondary-container rounded-full text-[10px] font-bold uppercase font-label-caps border border-secondary-fixed/50">
            Active
          </span>
        </div>
      </div>
    </div>
  );
};

const AppContent: React.FC = () => {
  const { user, currentView } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // If not authenticated, render the public Login screen
  if (!user) {
    return <Login />;
  }

  // Render view depending on user role and navigation tab
  const renderViewContent = () => {
    switch (currentView) {
      case 'dashboard':
        return user.role === 'admin' ? <AdminDashboard /> : <Dashboard />;
      case 'marketplace':
        return <Marketplace />;
      case 'applications':
        return user.role === 'admin' ? <AdminDashboard /> : <LoanApplicationForm />;
      case 'analytics':
        return user.role === 'admin' ? <AdminDashboard /> : <ProfileAnalytics />;
      case 'settings':
        return <SettingsView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background flex font-body-md">
      {/* Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main viewport canvas */}
      <div className="flex-1 flex flex-col min-w-0 md:ml-64">
        {/* Header toolbar */}
        <Header onMenuClick={() => setSidebarOpen(true)} />

        {/* Scrollable body content */}
        <main className="flex-1 p-4 md:p-gutter max-w-container-max mx-auto w-full overflow-y-auto pb-xl">
          {renderViewContent()}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
