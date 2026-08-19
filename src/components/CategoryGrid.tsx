import React from 'react';
import { Layers, ArrowRight } from 'lucide-react';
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
    <section id="categories-section" className="py-10 md:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
            Health Categories
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Browse through standardized therapeutic divisions
          </p>
        </div>

        <button
          onClick={onViewAll}
          className="text-teal-600 hover:text-teal-700 text-sm font-semibold transition-colors flex items-center gap-1 cursor-pointer"
          id="view-all-categories-btn"
        >
          <span>View all →</span>
        </button>
      </div>

      {/* 2-Column Grid on Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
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
