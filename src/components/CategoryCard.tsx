import React from 'react';
import { ArrowRight, ShieldCheck, Pill, Sparkles } from 'lucide-react';
import { DynamicCategoryStat } from '../utils/formatters';
import { CategoryVectorIllustration } from './CategoryVectorIllustration';

interface CategoryCardProps {
  category: DynamicCategoryStat;
  onClick: (categoryName: string) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onClick }) => {
  // Sample key salts/molecules for each category to provide instant clinical context
  const getCategoryHighlights = (name: string) => {
    const norm = name.toLowerCase();
    if (norm.includes('cardio') || norm.includes('heart')) {
      return ['Enoxaparin (PFS)', 'Norepinephrine', 'Amiodarone', 'Nitroglycerin'];
    }
    if (norm.includes('anti-infective') || norm.includes('antibiotic')) {
      return ['Posaconazole', 'Meropenem', 'Colistin', 'Voriconazole'];
    }
    if (norm.includes('transplant') || norm.includes('immuno')) {
      return ['Tacrolimus', 'Mycophenolate', 'Cyclosporine', 'Everolimus'];
    }
    return ['Human Albumin', 'Paracetamol IV', 'N-Acetylcysteine', 'Pantoprazole'];
  };

  const highlights = getCategoryHighlights(category.name);

  return (
    <div
      onClick={() => onClick(category.name)}
      className="group relative bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-teal-300 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between"
      id={`category-card-${category.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(category.name);
        }
      }}
    >
      {/* 1. Vector Illustration Showcase Banner (High-fidelity Category Vector) */}
      <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-slate-900">
        <CategoryVectorIllustration
          categoryName={category.name}
          className="w-full h-full transition-transform duration-500 group-hover:scale-105"
        />

        {/* Count Badge Floating on Vector Banner */}
        <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 bg-slate-900/85 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg">
          <Pill className="w-3.5 h-3.5 text-teal-400" />
          <span>{category.count} {category.count === 1 ? 'Formulation' : 'Formulations'}</span>
        </div>
      </div>

      {/* 2. Content & Clinical Overview */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold tracking-wider text-teal-700 uppercase bg-teal-50 px-2.5 py-0.5 rounded-md border border-teal-100 font-mono">
              THERAPEUTIC DIVISION
            </span>
            <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
              Standardized
            </span>
          </div>

          <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors tracking-tight">
            {category.name}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            {category.description}
          </p>

          {/* Key Salt Highlights */}
          <div className="mt-4 pt-3 border-t border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Key Active Ingredients & Formulations:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {highlights.map((salt) => (
                <span
                  key={salt}
                  className="text-[11px] font-medium bg-slate-50 text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200/70 group-hover:border-teal-200 group-hover:bg-teal-50/50 transition-colors"
                >
                  {salt}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Card Footer Action Bar */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-700">
            Starting from <span className="text-teal-700 font-extrabold">₹{category.minPrice.toFixed(2)}</span>
          </span>

          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 group-hover:text-teal-800 bg-teal-50 group-hover:bg-teal-100/80 px-3.5 py-1.5 rounded-xl transition-all">
            <span>Browse Products</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};
