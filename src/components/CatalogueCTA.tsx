import React from 'react';
import { Pill, ArrowRight, ShieldCheck } from 'lucide-react';

export const CatalogueCTA: React.FC<{ onBrowse: () => void }> = ({ onBrowse }) => {
  return (
    <section className="py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative rounded-3xl bg-teal-900 text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-sm">
        
        {/* Subtle decorative circles */}
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-teal-800/40 rounded-full blur-2xl" />
        <div className="absolute -left-10 -top-10 w-72 h-72 bg-teal-700/20 rounded-full blur-2xl" />

        <div className="relative max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs text-teal-200 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Complete Master Pharmacy Index</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Ready to explore verified pharmaceutical formulations?
          </h2>

          <p className="text-teal-100/90 text-sm sm:text-base leading-relaxed">
            Search our normalized dataset of critical care, anti-infective, and transplant medicines with transparent rate cards and instant checkout.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onBrowse}
              className="px-7 py-3.5 bg-white text-teal-900 hover:bg-teal-50 rounded-xl font-bold text-sm transition-all shadow-xs flex items-center gap-2 active:scale-95 cursor-pointer"
              id="cta-browse-catalogue-btn"
            >
              <Pill className="w-4 h-4 text-teal-700" />
              <span>Explore Medicine Catalogue</span>
              <ArrowRight className="w-4 h-4 text-teal-700" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
