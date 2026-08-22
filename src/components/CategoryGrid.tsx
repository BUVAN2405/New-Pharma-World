import React from 'react';
import { Layers, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { CategoryCard } from './CategoryCard';
import { DynamicCategoryStat } from '../utils/formatters';

interface CategoryGridProps {
  categories: DynamicCategoryStat[];
  onSelectCategory: (categoryName: string) => void;
  onViewAll: () => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  categories,
  onSelectCategory,
  onViewAll,
}) => {
  return (
    <section id="categories-section" className="py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200/80 mb-2.5">
            <Layers className="w-3.5 h-3.5" />
            <span>THERAPEUTIC DIVISIONS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Eligibility & Clinical Categories
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Explore standardized hospital-grade formulations categorized by specialized critical care, anti-infective, transplant, and supportive therapy disciplines.
          </p>
        </div>

        <button
          onClick={onViewAll}
          className="self-start sm:self-auto text-teal-700 hover:text-teal-800 bg-teal-50 hover:bg-teal-100/80 px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0 border border-teal-200/60 shadow-2xs"
          id="view-all-categories-btn"
        >
          <span>View All 43+ Medicines</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 2x2 Grid Layout for Categories with Dedicated Vector Graphics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {categories.map((cat) => (
          <CategoryCard
            key={cat.name}
            category={cat}
            onClick={onSelectCategory}
          />
        ))}
      </div>
    </section>
  );
};
