import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { LoanProduct } from '../types';

export const Marketplace: React.FC = () => {
  const { setView, setSelectedProduct } = useApp();
  const [filter, setFilter] = useState<'all' | 'business' | 'personal'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Define loan products matching the mockup
  const products: LoanProduct[] = [
    {
      id: 'prod_1',
      title: 'Small Business Growth',
      description: "Accelerate your company's expansion with flexible capital designed for operational scale.",
      maxAmount: 50000,
      rate: 5.2,
      term: '12-36 mo',
      category: 'business',
      icon: 'storefront',
      featured: true,
      imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBR3JIwYdA9Ntqjuuu3IwBZrU1Or9oicOuW-vsJGrk7871DDdhG-qZhBYGUfeL9LGSZNBb_vJzHiQgqw8luX5oX1a_nPRlV6ZCOGCGeew5kDDU-D-II2CgGnlDuP6s9fK-MPJ8H6O_KcpfqmMej5N0Aa-wlAkhvV-XqiSOgZHCImNqxg7cNcaQSH0g60ZR4ah3fNFioY3YjKpz4IorPIB8dS2mOTS5LaDNliZz3oftP_0zZp1fIki9xobF1ZC-GCKgR0otre2PifO9K',
      imageAlt: 'Modern desk workspace representing business success'
    },
    {
      id: 'prod_2',
      title: 'Personal Emergency',
      description: 'Quick access to funds for unexpected medical or urgent personal expenses.',
      maxAmount: 5000,
      rate: 8.5,
      term: '3-12 mo',
      category: 'personal',
      icon: 'health_and_safety',
      themeClass: 'bg-error-container text-on-error-container'
    },
    {
      id: 'prod_3',
      title: 'Education Support',
      description: 'Invest in your future with low-interest funding for tuition and learning materials.',
      maxAmount: 15000,
      rate: 3.8,
      term: '12-48 mo',
      category: 'personal',
      icon: 'school',
      themeClass: 'bg-primary-fixed text-on-primary-fixed'
    },
    {
      id: 'prod_4',
      title: 'Equipment Finance',
      description: 'Upgrade your tools and machinery to improve productivity and service delivery.',
      maxAmount: 25000,
      rate: 6.0,
      term: '6-24 mo',
      category: 'business',
      icon: 'home_work',
      themeClass: 'bg-surface-variant text-on-surface-variant'
    }
  ];

  const handleApply = (product: LoanProduct) => {
    setSelectedProduct(product);
    setView('applications');
  };

  const filteredProducts = products.filter(p => {
    const matchesCategory = filter === 'all' || p.category === filter;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full">
      {/* Page Header & Filters */}
      <div className="mb-lg flex flex-col lg:flex-row lg:items-end justify-between gap-md">
        <div>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold text-on-surface mb-2">
            Loan Marketplace
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Find the right financial support to grow your business or manage personal needs.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center gap-sm">
          {/* Quick search input */}
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
              search
            </span>
            <input
              type="text"
              placeholder="Search loans..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 pl-9 pr-3 rounded-full border border-outline-variant bg-surface-container-lowest text-body-sm font-body-sm outline-none focus:border-secondary focus:ring-1 focus:ring-secondary w-48"
            />
          </div>

          <button
            onClick={() => setFilter('all')}
            className={`h-10 px-4 rounded-full font-label-caps text-label-caps border transition-colors cursor-pointer ${
              filter === 'all'
                ? 'bg-secondary-container text-on-secondary-container border-transparent font-semibold'
                : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:border-secondary hover:text-secondary'
            }`}
          >
            All Loans
          </button>
          
          <button
            onClick={() => setFilter('business')}
            className={`h-10 px-4 rounded-full font-label-caps text-label-caps border transition-colors cursor-pointer ${
              filter === 'business'
                ? 'bg-secondary-container text-on-secondary-container border-transparent font-semibold'
                : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:border-secondary hover:text-secondary'
            }`}
          >
            Business
          </button>

          <button
            onClick={() => setFilter('personal')}
            className={`h-10 px-4 rounded-full font-label-caps text-label-caps border transition-colors cursor-pointer ${
              filter === 'personal'
                ? 'bg-secondary-container text-on-secondary-container border-transparent font-semibold'
                : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:border-secondary hover:text-secondary'
            }`}
          >
            Personal
          </button>
        </div>
      </div>

      {/* Bento Grid Layout for Loan Products */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
        {filteredProducts.map((product) => {
          // If featured, span 2 columns on large view
          if (product.featured) {
            return (
              <div
                key={product.id}
                className="glass-card rounded-xl overflow-hidden lg:col-span-2 flex flex-col md:flex-row border border-outline-variant/20 hover:border-secondary/50 transition-colors group relative"
              >
                <div className="md:w-2/5 h-48 md:h-auto relative">
                  <img
                    alt={product.imageAlt || product.title}
                    className="w-full h-full object-cover"
                    src={product.imageSrc}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/60 to-transparent flex items-end md:items-center p-md">
                    <span className="px-3 py-1 bg-secondary text-on-secondary font-label-caps text-label-caps rounded-full shadow-sm backdrop-blur-md bg-opacity-90">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-md md:w-3/5 flex flex-col justify-between bg-surface-container-lowest">
                  <div>
                    <div className="flex justify-between items-start mb-sm">
                      <div>
                        <h3 className="font-headline-md text-headline-md font-semibold text-on-surface">
                          {product.title}
                        </h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 leading-relaxed">
                          {product.description}
                        </p>
                      </div>
                      <div className="bg-secondary/10 text-secondary p-2.5 rounded-lg">
                        <span className="material-symbols-outlined">{product.icon}</span>
                      </div>
                    </div>
                    <hr className="border-t border-outline-variant/20 my-sm" />
                    <div className="grid grid-cols-3 gap-sm mb-md">
                      <div>
                        <p className="font-label-caps text-[10px] text-on-surface-variant mb-1">Max Amount</p>
                        <p className="font-data-mono text-on-surface text-base font-bold">${product.maxAmount.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="font-label-caps text-[10px] text-on-surface-variant mb-1">Interest</p>
                        <p className="font-data-mono text-secondary text-base font-bold">{product.rate}% APR</p>
                      </div>
                      <div>
                        <p className="font-label-caps text-[10px] text-on-surface-variant mb-1">Duration</p>
                        <p className="font-data-mono text-on-surface text-base font-bold">{product.term}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-sm">
                    <button
                      onClick={() => handleApply(product)}
                      className="flex-1 h-12 bg-secondary text-on-secondary rounded-lg font-label-caps text-label-caps shadow-sm hover:bg-secondary/90 transition-colors active:scale-[0.98] transition-all cursor-pointer font-bold"
                    >
                      Apply Now
                    </button>
                    <button
                      onClick={() => alert(`Saved "${product.title}" to bookmarks!`)}
                      className="h-12 w-12 border border-outline-variant rounded-lg flex items-center justify-center text-on-surface hover:border-secondary hover:text-secondary transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined">bookmark_border</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          }

          // Standard Product Cards
          return (
            <div
              key={product.id}
              className="glass-card rounded-xl overflow-hidden bg-surface-container-lowest border border-outline-variant/20 hover:border-secondary/50 transition-colors flex flex-col"
            >
              <div className="p-md flex-1">
                <div className="flex justify-between items-start mb-sm">
                  <div className={`p-2.5 rounded-lg ${product.themeClass || 'bg-secondary-container text-on-secondary-container'}`}>
                    <span className="material-symbols-outlined">{product.icon}</span>
                  </div>
                  {product.rate > 8 && (
                    <span className="px-2 py-1 bg-surface-variant text-on-surface-variant font-label-caps text-[10px] rounded uppercase tracking-wider font-semibold">
                      Fast Approval
                    </span>
                  )}
                </div>
                <h3 className="font-headline-md text-headline-md font-semibold text-on-surface mb-2 leading-tight">
                  {product.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mb-md leading-relaxed">
                  {product.description}
                </p>
                <div className="bg-surface p-sm rounded-lg border border-outline-variant/10 space-y-2 mb-md">
                  <div className="flex justify-between items-center">
                    <span className="font-label-caps text-label-caps text-on-surface-variant">Amount</span>
                    <span className="font-data-mono text-on-surface font-semibold">Up to ${product.maxAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-label-caps text-label-caps text-on-surface-variant">Rate</span>
                    <span className={`font-data-mono font-semibold ${product.rate > 8 ? 'text-error' : 'text-secondary'}`}>
                      {product.rate}% APR
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-label-caps text-label-caps text-on-surface-variant">Term</span>
                    <span className="font-data-mono text-on-surface font-semibold">{product.term}</span>
                  </div>
                </div>
              </div>
              <div className="p-md pt-0">
                <button
                  onClick={() => handleApply(product)}
                  className="w-full h-12 border border-primary text-primary hover:bg-surface-container-high rounded-lg font-label-caps text-label-caps hover:bg-surface-container-high transition-colors active:scale-[0.98] transition-all cursor-pointer font-bold"
                >
                  Check Eligibility
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Marketplace;
