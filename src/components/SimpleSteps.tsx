import React from 'react';
import { Search, ShoppingBag, FileCheck2, ArrowRight } from 'lucide-react';

export const SimpleSteps: React.FC<{ onStartDiscovery: () => void }> = ({ onStartDiscovery }) => {
  const steps = [
    {
      number: '01',
      icon: <Search className="w-5 h-5 text-teal-600" />,
      title: 'Discover & Search Medicines',
      description: 'Filter by therapeutic category, manufacturer brand, active salt, or price range with instant responsive search.',
    },
    {
      number: '02',
      icon: <ShoppingBag className="w-5 h-5 text-teal-600" />,
      title: 'Select Formulations to Cart',
      description: 'Review unit rates, compare salt alternatives, choose packaging quantities, and inspect transparent pricing discounts.',
    },
    {
      number: '03',
      icon: <FileCheck2 className="w-5 h-5 text-teal-600" />,
      title: 'Instant Invoicing & Billing',
      description: 'Enter delivery and institutional client details to instantly generate a confirmed order and printable tax invoice.',
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-800">
            Simple 3-Step Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            How It Works
          </h2>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-7 border border-slate-100 shadow-xs relative flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="text-2xl font-bold text-slate-300">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={onStartDiscovery}
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold text-xs sm:text-sm shadow-xs transition-all active:scale-95 cursor-pointer"
            id="steps-start-discovery-btn"
          >
            <span>Start Exploring Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
