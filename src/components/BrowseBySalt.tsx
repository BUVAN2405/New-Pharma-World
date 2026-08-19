import React from 'react';
import { Sparkles, ArrowRight, Dna } from 'lucide-react';
import { SaltStat } from '../utils/formatters';

interface BrowseBySaltProps {
  salts: SaltStat[];
  onSelectSalt: (salt: string) => void;
  onViewAllSalts: () => void;
}

export const BrowseBySalt: React.FC<BrowseBySaltProps> = ({
  salts,
  onSelectSalt,
  onViewAllSalts,
}) => {
  // Show top 12 frequently occurring salts
  const displaySalts = salts.slice(0, 12);

  return (
    <section className="py-14 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-800 text-xs font-semibold mb-2">
              <Dna className="w-3.5 h-3.5 text-teal-600" />
              <span>Active Pharmaceutical Ingredients</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Browse by Salt / Active Ingredient
            </h2>
            <p className="text-slate-500 text-sm mt-1.5 max-w-xl">
              Locate brand alternatives and formulations sharing identical molecular composition.
            </p>
          </div>

          <button
            onClick={onViewAllSalts}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 hover:text-teal-700 group self-start sm:self-end cursor-pointer"
          >
            <span>Explore all salts</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Dynamic Salt Chips Cloud */}
        <div className="flex flex-wrap gap-2.5">
          {displaySalts.map((item) => (
            <button
              key={item.salt}
              onClick={() => onSelectSalt(item.salt)}
              className="group flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-teal-600 hover:text-white rounded-xl border border-slate-200 hover:border-teal-600 shadow-2xs transition-all text-left text-slate-700 active:scale-95 cursor-pointer"
              id={`salt-pill-${item.salt.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-600 group-hover:text-teal-200 transition-colors shrink-0" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide">
                {item.salt}
              </span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 group-hover:bg-teal-800 text-slate-600 group-hover:text-teal-100 transition-colors">
                {item.count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
