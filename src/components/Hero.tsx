import React, { useState } from 'react';
import { Search, ArrowRight, Layers, ShieldCheck, Pill, Sparkles, CheckCircle2, FileText } from 'lucide-react';

interface HeroProps {
  onSearch: (query: string) => void;
  onBrowseMedicines: () => void;
  onBrowseCategories: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onSearch,
  onBrowseMedicines,
  onBrowseCategories,
}) => {
  const [localSearch, setLocalSearch] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch.trim()) {
      onSearch(localSearch.trim());
    } else {
      onBrowseMedicines();
    }
  };

  return (
    <section className="py-6 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Clean Minimalism Main Hero Card */}
      <div className="bg-teal-900 rounded-3xl p-6 sm:p-10 lg:p-12 text-white relative overflow-hidden shadow-xl shadow-teal-950/10">
        
        {/* Subtle Decorative Geometric Medical Cross Background */}
        <div className="absolute right-0 top-0 bottom-0 w-full sm:w-1/2 flex items-center justify-center opacity-15 pointer-events-none">
          <svg className="w-72 h-72 sm:w-96 sm:h-96" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="80" stroke="white" strokeWidth="6" strokeDasharray="40 20" />
            <path d="M100 45V155M45 100H155" stroke="white" strokeWidth="14" strokeLinecap="round" />
          </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Minimal Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-teal-100 text-xs font-semibold backdrop-blur-xs">
              <span className="flex h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
              <span>Pharmaceutical Catalogue & Instant Invoicing</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
              Healthcare, <br />
              <span className="text-teal-200">Simplified.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-teal-100 text-sm sm:text-base max-w-lg opacity-90 leading-relaxed font-normal">
              Explore our verified pharmaceutical catalogue, find authentic formulation salts, and experience seamless procurement with full rate transparency.
            </p>

            {/* Large Search Bar - Clean Minimalist Pill */}
            <form onSubmit={handleSubmit} className="max-w-xl">
              <div className="flex items-center bg-white p-1.5 rounded-2xl shadow-lg focus-within:ring-2 focus-within:ring-teal-400 transition-all">
                <div className="pl-3.5 pr-2 text-slate-400">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Search medicine, brand or salt..."
                  className="w-full py-2 text-sm text-slate-800 placeholder-slate-400 bg-transparent focus:outline-none"
                  id="hero-search-input"
                />
                <button
                  type="submit"
                  className="shrink-0 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-xs flex items-center gap-1.5 active:scale-95 cursor-pointer"
                  id="hero-search-submit-btn"
                >
                  <span>Search</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Popular Salt Tag Cloud */}
              <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-teal-100/90">
                <span className="text-teal-200/70 font-medium text-[11px] uppercase tracking-wider">Popular:</span>
                {['ENOXAPARIN', 'POSACONAZOLE', 'TACROLIMUS', 'HUMAN ALBUMIN'].map((salt) => (
                  <button
                    key={salt}
                    type="button"
                    onClick={() => onSearch(salt)}
                    className="px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-medium transition-colors cursor-pointer border border-white/10"
                  >
                    {salt}
                  </button>
                ))}
              </div>
            </form>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onBrowseMedicines}
                className="bg-white text-teal-900 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-teal-50 transition-all shadow-xs cursor-pointer flex items-center gap-2 active:scale-95"
                id="hero-browse-medicines-btn"
              >
                <Pill className="w-4 h-4 text-teal-700" />
                <span>Browse All</span>
              </button>

              <button
                type="button"
                onClick={onBrowseCategories}
                className="bg-teal-800 hover:bg-teal-800/80 text-white px-5 py-2.5 rounded-xl font-semibold text-sm border border-teal-700 transition-all cursor-pointer flex items-center gap-2 active:scale-95"
                id="hero-browse-categories-btn"
              >
                <Layers className="w-4 h-4 text-teal-300" />
                <span>Categories</span>
              </button>
            </div>

          </div>

          {/* Right Column: Clean Floating Glass Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm bg-white/95 backdrop-blur-md rounded-2xl p-5 text-slate-800 shadow-2xl border border-white/40 space-y-3">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold text-xs">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Catalogue Highlights</h4>
                    <p className="text-[10px] text-slate-500">Verified Master Salts</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200">
                  Ready to Order
                </span>
              </div>

              {/* Sample Cards */}
              <div className="space-y-2.5">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between hover:bg-teal-50/50 hover:border-teal-200 transition-all">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-teal-700 flex items-center justify-center font-bold text-xs shadow-2xs">
                      AX
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800">AXORIN 40</div>
                      <div className="text-[10px] text-slate-500">Salt: Enoxaparin</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold text-slate-900">₹470.35</div>
                    <div className="text-[9px] text-teal-600 font-semibold">Cardiology</div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between hover:bg-teal-50/50 hover:border-teal-200 transition-all">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-blue-700 flex items-center justify-center font-bold text-xs shadow-2xs">
                      PO
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800">POSAFORCE 100</div>
                      <div className="text-[10px] text-slate-500">Salt: Posaconazole</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold text-slate-900">₹1,240.00</div>
                    <div className="text-[9px] text-teal-600 font-semibold">Anti-Infective</div>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-teal-600" />
                  Instant Invoicing
                </span>
                <span>•</span>
                <span>Printable Bills</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
