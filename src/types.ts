export type UserRole = 'user' | 'admin';

export type ActiveView = 'dashboard' | 'marketplace' | 'applications' | 'analytics' | 'settings';

export interface LoanProduct {
  id: string;
  title: string;
  description: string;
  maxAmount: number;
  rate: number; // e.g. 5.2 (representing 5.2% APR)
  term: string; // e.g. "12-36 mo"
  category: 'business' | 'personal';
  icon: string; // Material symbol name
  featured?: boolean;
  themeClass?: string; // Tailwind bg class for icon container or similar
  imageSrc?: string;
  imageAlt?: string;
}

export interface LoanApplication {
  id: string;
  applicantName: string;
  email: string;
  productTitle: string;
  amountRequested: number;
  purpose: string;
  riskScore: string; // e.g. "A- (Low)", "B+ (Moderate)", etc.
  riskColor: string; // e.g. "bg-secondary", "bg-secondary-fixed-dim", "bg-error", etc.
  status: 'pending' | 'approved' | 'rejected';
  dateSubmitted: string;
  // Form Details
  firstName?: string;
  lastName?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  employmentStatus?: string;
  employerName?: string;
}

export interface LinkedAccount {
  id: string;
  bankName: string;
  accountType: string;
  lastFour: string;
  logoLetters: string; // e.g. "CH", "BOA"
  containerClass: string; // Tailwind colors
}

export interface Transaction {
  id: string;
  title: string;
  amount: number; // negative for debit, positive for credit
  date: string;
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
}
