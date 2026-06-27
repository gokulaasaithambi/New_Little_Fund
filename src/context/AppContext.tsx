import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { UserRole, ActiveView, LoanProduct, LoanApplication, LinkedAccount, Transaction } from '../types';

interface AppContextType {
  user: { name: string; email: string; role: UserRole } | null;
  login: (email: string, role: UserRole) => boolean;
  logout: () => void;
  currentView: ActiveView;
  setView: (view: ActiveView) => void;
  loanApplications: LoanApplication[];
  submitApplication: (appData: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    employmentStatus: string;
    employerName: string;
    productTitle: string;
    amountRequested: number;
    purpose: string;
  }) => void;
  updateApplicationStatus: (id: string, status: 'approved' | 'rejected') => void;
  linkedAccounts: LinkedAccount[];
  addLinkedAccount: (bankName: string, accountType: string, lastFour: string) => void;
  transactions: Transaction[];
  selectedProduct: LoanProduct | null;
  setSelectedProduct: (prod: LoanProduct | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<{ name: string; email: string; role: UserRole } | null>(null);
  const [currentView, setView] = useState<ActiveView>('dashboard');
  const [selectedProduct, setSelectedProduct] = useState<LoanProduct | null>(null);

  // Mock Loan Applications State
  const [loanApplications, setLoanApplications] = useState<LoanApplication[]>([
    {
      id: '#LF-8842',
      applicantName: 'AgriGrow Co-op',
      email: 'contact@agrigrow.coop',
      productTitle: 'Equipment Finance',
      amountRequested: 25000,
      purpose: 'Equipment Purchase',
      riskScore: 'A- (Low)',
      riskColor: 'bg-secondary text-on-secondary',
      status: 'pending',
      dateSubmitted: 'Oct 26, 2023',
      firstName: 'AgriGrow',
      lastName: 'Co-op',
      phone: '(555) 019-2834',
      address: '742 Harvest Lane',
      city: 'Des Moines',
      state: 'IA',
      zip: '50309',
      employmentStatus: 'self_employed',
      employerName: 'AgriGrow Cooperative'
    },
    {
      id: '#LF-8841',
      applicantName: "Marta's Bakery",
      email: 'marta@martasbakery.com',
      productTitle: 'Small Business Growth',
      amountRequested: 8500,
      purpose: 'Working Capital',
      riskScore: 'B+ (Moderate)',
      riskColor: 'bg-secondary-fixed-dim text-on-secondary-fixed-variant',
      status: 'approved',
      dateSubmitted: 'Oct 25, 2023',
      firstName: 'Marta',
      lastName: 'Sanchez',
      phone: '(555) 482-9102',
      address: '102 Sweet Dough Way',
      city: 'San Antonio',
      state: 'TX',
      zip: '78205',
      employmentStatus: 'self_employed',
      employerName: "Marta's Bakery"
    },
    {
      id: '#LF-8840',
      applicantName: 'TechSpark Repairs',
      email: 'support@techspark.io',
      productTitle: 'Small Business Growth',
      amountRequested: 15000,
      purpose: 'Inventory Expansion',
      riskScore: 'D (High Risk)',
      riskColor: 'bg-error text-on-error',
      status: 'rejected',
      dateSubmitted: 'Oct 24, 2023',
      firstName: 'Alex',
      lastName: 'Mercer',
      phone: '(555) 902-8812',
      address: '404 Silicon Valley Rd',
      city: 'San Jose',
      state: 'CA',
      zip: '95112',
      employmentStatus: 'self_employed',
      employerName: 'TechSpark Repairs Inc'
    },
    {
      id: '#LF-8839',
      applicantName: 'Velo Logistics',
      email: 'dispatch@velologistics.com',
      productTitle: 'Equipment Finance',
      amountRequested: 50000,
      purpose: 'Fleet Upgrade',
      riskScore: 'Pending Review',
      riskColor: 'bg-tertiary-fixed-dim text-on-tertiary-fixed-variant',
      status: 'pending',
      dateSubmitted: 'Oct 23, 2023',
      firstName: 'Velo',
      lastName: 'Logistics',
      phone: '(555) 777-1049',
      address: '99 Wheeler Expressway',
      city: 'Chicago',
      state: 'IL',
      zip: '60607',
      employmentStatus: 'self_employed',
      employerName: 'Velo Logistics LLC'
    }
  ]);

  // Mock Linked Bank Accounts State
  const [linkedAccounts, setLinkedAccounts] = useState<LinkedAccount[]>([
    {
      id: 'acc_1',
      bankName: 'Chase Checking',
      accountType: 'Checking',
      lastFour: '4567',
      logoLetters: 'CH',
      containerClass: 'bg-primary-container text-on-primary-container'
    },
    {
      id: 'acc_2',
      bankName: 'Bank of America Savings',
      accountType: 'Savings',
      lastFour: '8901',
      logoLetters: 'BOA',
      containerClass: 'bg-tertiary-container text-on-tertiary-container'
    }
  ]);

  // Mock Transactions State
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 'tx_1',
      title: 'Loan Repayment',
      amount: -150.00,
      date: 'Today, 10:23 AM',
      icon: 'payments',
      iconBgClass: 'bg-surface-container-high',
      iconTextClass: 'text-inverse-surface'
    },
    {
      id: 'tx_2',
      title: 'Funds Added',
      amount: 500.00,
      date: 'Yesterday, 02:45 PM',
      icon: 'add_card',
      iconBgClass: 'bg-surface-container-high',
      iconTextClass: 'text-secondary'
    },
    {
      id: 'tx_3',
      title: 'Merchant Payment',
      amount: -45.50,
      date: 'Oct 24, 09:12 AM',
      icon: 'storefront',
      iconBgClass: 'bg-surface-container-high',
      iconTextClass: 'text-inverse-surface'
    },
    {
      id: 'tx_4',
      title: 'Auto Loan Payment',
      amount: -345.00,
      date: 'Oct 15, 2023',
      icon: 'check_circle',
      iconBgClass: 'bg-secondary-container/30',
      iconTextClass: 'text-secondary'
    },
    {
      id: 'tx_5',
      title: 'Credit Card',
      amount: -1250.00,
      date: 'Oct 02, 2023',
      icon: 'check_circle',
      iconBgClass: 'bg-secondary-container/30',
      iconTextClass: 'text-secondary'
    },
    {
      id: 'tx_6',
      title: 'Personal Loan',
      amount: -150.00,
      date: 'Sep 28, 2023',
      icon: 'check_circle',
      iconBgClass: 'bg-secondary-container/30',
      iconTextClass: 'text-secondary'
    }
  ]);

  // Login handler
  const login = (email: string, role: UserRole): boolean => {
    let name = 'Jane Doe';
    if (role === 'admin') {
      name = 'Admin Pro';
    } else if (email === 'marta@martasbakery.com') {
      name = 'Marta Sanchez';
    }
    setUser({ name, email, role });
    setView('dashboard');
    return true;
  };

  // Logout handler
  const logout = () => {
    setUser(null);
    setSelectedProduct(null);
  };

  // Submit loan application
  const submitApplication = (appData: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    employmentStatus: string;
    employerName: string;
    productTitle: string;
    amountRequested: number;
    purpose: string;
  }) => {
    const randomIdNum = Math.floor(1000 + Math.random() * 9000);
    const newApp: LoanApplication = {
      id: `#LF-${randomIdNum}`,
      applicantName: `${appData.firstName} ${appData.lastName}`,
      riskScore: 'B (Standard)',
      riskColor: 'bg-secondary-fixed-dim text-on-secondary-fixed-variant',
      status: 'pending',
      dateSubmitted: 'Today',
      ...appData
    };

    setLoanApplications(prev => [newApp, ...prev]);

    // Also add to user transactions list as positive fund pending (or log action)
    const newTx: Transaction = {
      id: `tx_${randomIdNum}`,
      title: `Loan Applied (${appData.productTitle})`,
      amount: appData.amountRequested,
      date: 'Today, Just now',
      icon: 'description',
      iconBgClass: 'bg-primary-fixed',
      iconTextClass: 'text-on-primary-fixed'
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  // Update application status (Admin Action)
  const updateApplicationStatus = (id: string, status: 'approved' | 'rejected') => {
    setLoanApplications(prev =>
      prev.map(app => (app.id === id ? { ...app, status } : app))
    );
  };

  // Link bank account
  const addLinkedAccount = (bankName: string, accountType: string, lastFour: string) => {
    const containerClasses = [
      'bg-primary-container text-on-primary-container',
      'bg-secondary-container text-on-secondary-container',
      'bg-tertiary-container text-on-tertiary-container'
    ];
    const logoLetter = bankName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 3);
    const randomClass = containerClasses[linkedAccounts.length % containerClasses.length];

    const newAcc: LinkedAccount = {
      id: `acc_${Math.floor(1000 + Math.random() * 9000)}`,
      bankName,
      accountType,
      lastFour,
      logoLetters: logoLetter,
      containerClass: randomClass
    };

    setLinkedAccounts(prev => [...prev, newAcc]);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        currentView,
        setView,
        loanApplications,
        submitApplication,
        updateApplicationStatus,
        linkedAccounts,
        addLinkedAccount,
        transactions,
        selectedProduct,
        setSelectedProduct
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
