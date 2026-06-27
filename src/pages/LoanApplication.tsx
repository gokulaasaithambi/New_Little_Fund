import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export const LoanApplicationForm: React.FC = () => {
  const { selectedProduct, setSelectedProduct, setView, submitApplication, loanApplications } = useApp();
  const [step, setStep] = useState(1);

  // Form Fields State
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [employmentStatus, setEmploymentStatus] = useState('employed_full');
  const [employerName, setEmployerName] = useState('');

  // Step 2 Fields
  const [monthlyIncome, setMonthlyIncome] = useState(6200);
  const [monthlyDebt, setMonthlyDebt] = useState(1200);
  const [amountRequested, setAmountRequested] = useState(10000);
  const [purpose, setPurpose] = useState('Equipment Purchase');

  // Step 3 Fields
  const [idFile, setIdFile] = useState<string | null>(null);
  const [statementFile, setStatementFile] = useState<string | null>(null);

  // If a product was selected from the marketplace, prefill or limit amount
  useEffect(() => {
    if (selectedProduct) {
      setAmountRequested(selectedProduct.maxAmount / 2);
      setPurpose(selectedProduct.title === 'Equipment Finance' ? 'Equipment Purchase' : 'Business Growth Capital');
    }
  }, [selectedProduct]);

  const handleCancel = () => {
    setSelectedProduct(null);
    setStep(1);
    setView('marketplace');
  };

  const handleSaveDraft = () => {
    alert("Application saved as a draft. You can continue anytime.");
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitApplication({
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      state,
      zip,
      employmentStatus,
      employerName,
      productTitle: selectedProduct?.title || 'General Loan',
      amountRequested,
      purpose
    });

    alert("Your application has been successfully submitted for review!");
    setSelectedProduct(null);
    setStep(1);
    setView('dashboard'); // Redirect to dashboard to see the active status!
  };

  // If no active product is selected to apply for, show list of user's past applications
  if (!selectedProduct) {
    return (
      <div className="w-full max-w-4xl mx-auto space-y-md">
        <div className="flex justify-between items-center mb-md border-b border-outline-variant/20 pb-sm">
          <div>
            <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background mb-xs">
              My Loan Applications
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Track the status of your current and historic funding requests.
            </p>
          </div>
          <button
            onClick={() => setView('marketplace')}
            className="px-5 py-2.5 bg-secondary text-on-secondary rounded-lg font-label-caps text-label-caps hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">add</span> New Application
          </button>
        </div>

        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/20 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-bright border-b border-outline-variant/20 text-xs font-label-caps text-on-surface-variant uppercase tracking-wider">
                  <th className="p-4 font-semibold">Application ID</th>
                  <th className="p-4 font-semibold">Product</th>
                  <th className="p-4 font-semibold text-right">Amount</th>
                  <th className="p-4 font-semibold">Submitted</th>
                  <th className="p-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/15">
                {loanApplications.map((app) => (
                  <tr key={app.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="p-4 font-data-mono font-medium text-on-surface text-sm">{app.id}</td>
                    <td className="p-4 text-sm font-semibold text-on-surface">{app.productTitle}</td>
                    <td className="p-4 font-data-mono text-sm text-on-surface text-right">${app.amountRequested.toLocaleString()}</td>
                    <td className="p-4 text-sm text-on-surface-variant">{app.dateSubmitted}</td>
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="w-full max-w-3xl mx-auto flex flex-col items-center">
      <div className="w-full">
        {/* Header & Cancel */}
        <div className="mb-xl flex items-center justify-between">
          <div>
            <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background mb-xs">
              New Loan Application
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Applying for: <span className="font-semibold text-secondary">{selectedProduct.title}</span>
            </p>
          </div>
          <button
            onClick={handleCancel}
            className="flex items-center gap-2 text-on-surface-variant hover:text-secondary transition-colors font-label-caps text-label-caps cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
            Cancel
          </button>
        </div>

        {/* Progress Stepper bar */}
        <div className="mb-lg relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-surface-container-high -z-10 transform -translate-y-1/2" />
          <div
            className="absolute top-1/2 left-0 h-0.5 bg-secondary -z-10 transform -translate-y-1/2 transition-all duration-300"
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          />
          <div className="flex justify-between items-center w-full">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex flex-col items-center gap-xs">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-label-caps text-label-caps transition-colors shadow-sm ${
                    step >= s
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-highest text-on-surface-variant border border-outline-variant/50'
                  }`}
                >
                  {s}
                </div>
                <span
                  className={`font-label-caps text-[10px] hidden md:block ${
                    step >= s ? 'text-secondary font-bold' : 'text-on-surface-variant'
                  }`}
                >
                  {s === 1 ? 'Personal' : s === 2 ? 'Financials' : s === 3 ? 'Documents' : 'Review'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_20px_rgba(15,23,42,0.05)] border border-outline-variant/10 p-md md:p-lg">
          {/* Step Headers */}
          <div className="mb-lg border-b border-outline-variant/20 pb-sm">
            <h2 className="font-headline-md text-headline-md text-on-background">
              Step {step}: {step === 1 ? 'Personal Information' : step === 2 ? 'Financial Details' : step === 3 ? 'Document Upload' : 'Application Review'}
            </h2>
          </div>

          <form onSubmit={handleFinalSubmit}>
            {/* STEP 1: PERSONAL INFORMATION */}
            {step === 1 && (
              <div className="space-y-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="first_name">First Name</label>
                    <input
                      required
                      className="h-12 px-4 rounded-lg border border-outline-variant/50 bg-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none font-body-md text-body-md text-on-background transition-colors placeholder:text-outline"
                      id="first_name"
                      placeholder="Jane"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="last_name">Last Name</label>
                    <input
                      required
                      className="h-12 px-4 rounded-lg border border-outline-variant/50 bg-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none font-body-md text-body-md text-on-background transition-colors placeholder:text-outline"
                      id="last_name"
                      placeholder="Doe"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="email">Email Address</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 transform -translate-y-1/2 text-on-surface-variant text-[18px]">mail</span>
                      <input
                        required
                        className="h-12 pl-12 pr-4 w-full rounded-lg border border-outline-variant/50 bg-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none font-body-md text-body-md text-on-background transition-colors placeholder:text-outline"
                        id="email"
                        placeholder="jane.doe@example.com"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="phone">Phone Number</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 transform -translate-y-1/2 text-on-surface-variant text-[18px]">phone</span>
                      <input
                        required
                        className="h-12 pl-12 pr-4 w-full rounded-lg border border-outline-variant/50 bg-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none font-body-md text-body-md text-on-background transition-colors placeholder:text-outline"
                        id="phone"
                        placeholder="(555) 123-4567"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="address">Primary Residential Address</label>
                  <input
                    required
                    className="h-12 px-4 rounded-lg border border-outline-variant/50 bg-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none font-body-md text-body-md text-on-background transition-colors placeholder:text-outline"
                    id="address"
                    placeholder="123 Main St, Apt 4B"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="city">City</label>
                    <input
                      required
                      className="h-12 px-4 rounded-lg border border-outline-variant/50 bg-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none font-body-md text-body-md text-on-background transition-colors placeholder:text-outline"
                      id="city"
                      placeholder="Metropolis"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="state">State</label>
                    <input
                      required
                      className="h-12 px-4 rounded-lg border border-outline-variant/50 bg-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none font-body-md text-body-md text-on-background transition-colors placeholder:text-outline"
                      id="state"
                      placeholder="NY"
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="zip">ZIP / Postal Code</label>
                    <input
                      required
                      className="h-12 px-4 rounded-lg border border-outline-variant/50 bg-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none font-body-md text-body-md text-on-background transition-colors placeholder:text-outline"
                      id="zip"
                      placeholder="10001"
                      type="text"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                    />
                  </div>
                </div>

                <div className="border-t border-outline-variant/20 pt-md mt-md">
                  <h3 className="font-body-lg text-body-lg text-on-background mb-sm font-semibold">Employment Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                    <div className="flex flex-col gap-xs">
                      <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="employment_status">Current Status</label>
                      <select
                        className="h-12 px-4 rounded-lg border border-outline-variant/50 bg-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none font-body-md text-body-md text-on-background transition-colors"
                        id="employment_status"
                        value={employmentStatus}
                        onChange={(e) => setEmploymentStatus(e.target.value)}
                      >
                        <option value="employed_full">Full-Time Employed</option>
                        <option value="employed_part">Part-Time Employed</option>
                        <option value="self_employed">Self-Employed / Business Owner</option>
                        <option value="unemployed">Unemployed</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="employer_name">Employer Name</label>
                      <input
                        required={employmentStatus !== 'unemployed'}
                        className="h-12 px-4 rounded-lg border border-outline-variant/50 bg-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none font-body-md text-body-md text-on-background transition-colors placeholder:text-outline"
                        id="employer_name"
                        placeholder="Acme Corp"
                        type="text"
                        value={employerName}
                        onChange={(e) => setEmployerName(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: FINANCIAL DETAILS */}
            {step === 2 && (
              <div className="space-y-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="income">Est. Monthly Income ($)</label>
                    <input
                      required
                      type="number"
                      className="h-12 px-4 rounded-lg border border-outline-variant/50 bg-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none font-body-md text-body-md text-on-background"
                      id="income"
                      value={monthlyIncome}
                      onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="debts">Monthly Debt Obligations ($)</label>
                    <input
                      required
                      type="number"
                      className="h-12 px-4 rounded-lg border border-outline-variant/50 bg-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none font-body-md text-body-md text-on-background"
                      id="debts"
                      value={monthlyDebt}
                      onChange={(e) => setMonthlyDebt(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-xs pt-sm border-t border-outline-variant/10">
                  <div className="flex justify-between items-center mb-1">
                    <label className="font-label-caps text-[10px] text-on-surface-variant">Funding Requested</label>
                    <span className="font-data-mono font-bold text-secondary text-base">${amountRequested.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max={selectedProduct.maxAmount}
                    step="500"
                    value={amountRequested}
                    onChange={(e) => setAmountRequested(Number(e.target.value))}
                    className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-secondary"
                  />
                  <div className="flex justify-between text-[10px] text-on-surface-variant font-data-mono mt-1">
                    <span>Min: $1,000</span>
                    <span>Max: ${selectedProduct.maxAmount.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-label-caps text-[10px] text-on-surface-variant" htmlFor="purpose">Loan Purpose Description</label>
                  <textarea
                    required
                    rows={3}
                    className="p-3 rounded-lg border border-outline-variant/50 bg-surface focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none font-body-md text-body-md text-on-background resize-none"
                    id="purpose"
                    placeholder="Describe how the funds will be used..."
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* STEP 3: DOCUMENT UPLOAD */}
            {step === 3 && (
              <div className="space-y-md">
                <p className="text-body-sm text-on-surface-variant mb-md leading-relaxed">
                  To verify your credentials and speed up approval, please drag or select mock files to simulate document collection.
                </p>

                <div className="flex flex-col gap-sm">
                  {/* Doc 1: Proof of ID */}
                  <div className="border border-dashed border-outline-variant rounded-lg p-md text-center hover:bg-surface-container-low transition-colors relative">
                    <span className="material-symbols-outlined text-outline text-[32px] mb-xs">badge</span>
                    <p className="text-sm font-semibold text-on-surface">Proof of Identity (Driver's License / Passport)</p>
                    <p className="text-xs text-on-surface-variant mt-1">PDF, JPG or PNG up to 10MB</p>
                    {idFile ? (
                      <div className="mt-2 text-xs text-secondary font-bold flex items-center justify-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">check</span> {idFile}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIdFile('ID_License_Marta.pdf')}
                        className="mt-3 px-4 py-1.5 border border-outline hover:border-secondary text-secondary text-xs rounded font-semibold cursor-pointer"
                      >
                        Simulate Upload
                      </button>
                    )}
                  </div>

                  {/* Doc 2: Bank Statement */}
                  <div className="border border-dashed border-outline-variant rounded-lg p-md text-center hover:bg-surface-container-low transition-colors relative">
                    <span className="material-symbols-outlined text-outline text-[32px] mb-xs">receipt_long</span>
                    <p className="text-sm font-semibold text-on-surface">Recent Bank Statements (Last 3 Months)</p>
                    <p className="text-xs text-on-surface-variant mt-1">PDF or CSV up to 25MB</p>
                    {statementFile ? (
                      <div className="mt-2 text-xs text-secondary font-bold flex items-center justify-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">check</span> {statementFile}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setStatementFile('BankStatement_Oct2023.pdf')}
                        className="mt-3 px-4 py-1.5 border border-outline hover:border-secondary text-secondary text-xs rounded font-semibold cursor-pointer"
                      >
                        Simulate Upload
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: APPLICATION REVIEW */}
            {step === 4 && (
              <div className="space-y-md">
                <p className="text-body-sm text-on-surface-variant mb-sm">
                  Please review your microfinance application details before submitting.
                </p>

                <div className="bg-surface p-md rounded-lg border border-outline-variant/30 space-y-3">
                  <h4 className="font-label-caps text-xs text-secondary border-b border-outline-variant/10 pb-xs mb-xs font-bold">Personal & Contact</h4>
                  <div className="grid grid-cols-2 gap-sm text-sm">
                    <div>
                      <p className="text-xs text-on-surface-variant">Full Name</p>
                      <p className="font-semibold text-on-surface mt-0.5">{firstName} {lastName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-on-surface-variant">Email Address</p>
                      <p className="font-semibold text-on-surface mt-0.5">{email}</p>
                    </div>
                    <div>
                      <p className="text-xs text-on-surface-variant">Phone Number</p>
                      <p className="font-semibold text-on-surface mt-0.5">{phone}</p>
                    </div>
                    <div>
                      <p className="text-xs text-on-surface-variant">Address</p>
                      <p className="font-semibold text-on-surface mt-0.5">{address}, {city}, {state} {zip}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-surface p-md rounded-lg border border-outline-variant/30 space-y-3">
                  <h4 className="font-label-caps text-xs text-secondary border-b border-outline-variant/10 pb-xs mb-xs font-bold">Financial & Loan Request</h4>
                  <div className="grid grid-cols-2 gap-sm text-sm">
                    <div>
                      <p className="text-xs text-on-surface-variant">Employer</p>
                      <p className="font-semibold text-on-surface mt-0.5">{employmentStatus === 'unemployed' ? 'N/A' : employerName} ({employmentStatus.replace('_', ' ')})</p>
                    </div>
                    <div>
                      <p className="text-xs text-on-surface-variant">Monthly Income / Debts</p>
                      <p className="font-semibold text-on-surface mt-0.5">${monthlyIncome} / ${monthlyDebt}</p>
                    </div>
                    <div>
                      <p className="text-xs text-on-surface-variant">Requested Amount</p>
                      <p className="font-semibold text-secondary mt-0.5 font-data-mono font-bold">${amountRequested.toLocaleString()} at {selectedProduct.rate}% APR</p>
                    </div>
                    <div>
                      <p className="text-xs text-on-surface-variant">Loan Purpose</p>
                      <p className="font-semibold text-on-surface mt-0.5 leading-snug">{purpose}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-surface p-md rounded-lg border border-outline-variant/30">
                  <h4 className="font-label-caps text-xs text-secondary border-b border-outline-variant/10 pb-xs mb-xs font-bold">Uploaded Attachments</h4>
                  <p className="text-xs font-semibold text-on-surface mt-1">
                    📁 {idFile || 'No identity document attached'} <br />
                    📁 {statementFile || 'No financial statement attached'}
                  </p>
                </div>
              </div>
            )}

            {/* Form Actions */}
            <div className="mt-xl flex flex-col sm:flex-row justify-between items-center gap-sm border-t border-outline-variant/20 pt-md">
              <button
                type="button"
                onClick={handleSaveDraft}
                className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-outline text-on-surface font-label-caps text-label-caps hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                Save Draft
              </button>

              <div className="flex w-full sm:w-auto gap-sm">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg border border-primary text-primary font-label-caps text-label-caps hover:bg-surface-container-high transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg bg-secondary text-on-secondary font-label-caps text-label-caps flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer font-bold"
                  >
                    Continue
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="flex-1 sm:flex-none px-6 py-2.5 rounded-lg bg-secondary text-on-secondary font-label-caps text-label-caps flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer font-bold shadow-sm"
                  >
                    Submit Application
                    <span className="material-symbols-outlined text-sm">check</span>
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};
export default LoanApplicationForm;
