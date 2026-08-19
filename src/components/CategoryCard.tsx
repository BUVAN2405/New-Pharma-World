import React from 'react';
import { Heart, ShieldAlert, Activity, Dna, Pill, ArrowRight } from 'lucide-react';
import { DynamicCategoryStat } from '../utils/formatters';

interface CategoryCardProps {
  category: DynamicCategoryStat;
  onClick: (categoryName: string) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onClick }) => {
  const getIconData = (iconName: string) => {
    switch (iconName) {
      case 'heart':
        return { icon: <Heart className="w-6 h-6 text-red-500" />, bg: 'bg-red-50' };
      case 'shield':
        return { icon: <ShieldAlert className="w-6 h-6 text-teal-600" />, bg: 'bg-teal-50' };
      case 'dna':
        return { icon: <Dna className="w-6 h-6 text-cyan-600" />, bg: 'bg-cyan-50' };
      case 'activity':
        return { icon: <Activity className="w-6 h-6 text-blue-600" />, bg: 'bg-blue-50' };
      default:
        return { icon: <Pill className="w-6 h-6 text-teal-600" />, bg: 'bg-teal-50' };
    }
  };

  const { icon, bg } = getIconData(category.iconName);

  return (
    <div
      onClick={() => onClick(category.name)}
      className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:border-teal-200 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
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
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform`}>
            {icon}
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 group-hover:bg-teal-50 group-hover:text-teal-700 transition-colors">
            {category.count} {category.count === 1 ? 'medicine' : 'medicines'}
          </span>
        </div>

        {/* Category Name */}
        <h3 className="font-bold text-slate-800 text-lg group-hover:text-teal-700 transition-colors mb-1.5">
          {category.name}
        </h3>

        {/* Neutral Short Description */}
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
          {category.description}
        </p>
      </div>

      {/* Bottom Row: Explore arrow link */}
      <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] font-medium text-slate-400">
          Clinical Index
        </span>
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 group-hover:text-teal-700 transition-colors">
          <span>Explore medicines</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
};
