import React, { useState } from 'react';
import { RotateCcw, Search, Check, Layers, Tag, Dna, IndianRupee } from 'lucide-react';
import { FilterState } from '../types';
import { DynamicCategoryStat, SaltStat } from '../utils/formatters';

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  onReset: () => void;
  categories: DynamicCategoryStat[];
  brands: { name: string; count: number }[];
  salts: SaltStat[];
  priceBounds: { min: number; max: number };
  totalMedicinesCount: number;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onFilterChange,
  onReset,
  categories,
  brands,
  salts,
  priceBounds,
  totalMedicinesCount,
}) => {
  const [brandSearch, setBrandSearch] = useState('');
  const [saltSearch, setSaltSearch] = useState('');

  const filteredBrands = brands.filter((b) =>
    b.name.toLowerCase().includes(brandSearch.toLowerCase())
  );

  const filteredSalts = salts.filter((s) =>
    s.salt.toLowerCase().includes(saltSearch.toLowerCase())
  );

  const handleCategorySelect = (categoryName: string) => {
    onFilterChange({ category: categoryName });
  };

  const toggleBrand = (brandName: string) => {
    const nextBrands = filters.selectedBrands.includes(brandName)
      ? filters.selectedBrands.filter((b) => b !== brandName)
      : [...filters.selectedBrands, brandName];
    onFilterChange({ selectedBrands: nextBrands });
  };

  const toggleSalt = (saltName: string) => {
    const nextSalts = filters.selectedSalts.includes(saltName)
      ? filters.selectedSalts.filter((s) => s !== saltName)
      : [...filters.selectedSalts, saltName];
    onFilterChange({ selectedSalts: nextSalts });
  };

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.searchQuery !== '' ||
    filters.selectedBrands.length > 0 ||
    filters.selectedSalts.length > 0 ||
    filters.maxPrice < priceBounds.max ||
    filters.inStockOnly;

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 space-y-6 shadow-sm">
      
      {/* Header & Reset Action */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <h3 className="font-bold text-slate-900 text-sm tracking-tight flex items-center gap-2">
          <span>Filters</span>
        </h3>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1 transition-colors cursor-pointer"
            id="reset-filters-btn"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All</span>
          </button>
        )}
      </div>

      {/* 1. Category Filter */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-teal-600" />
          <span>Categories</span>
        </label>
        
        <div className="space-y-1">
          {/* "All Medicines" option */}
          <button
            onClick={() => handleCategorySelect('all')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors text-left cursor-pointer ${
              filters.category === 'all'
                ? 'bg-teal-600 text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>All Medicines</span>
            <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
              filters.category === 'all' ? 'bg-teal-700 text-teal-100' : 'bg-slate-100 text-slate-500'
            }`}>
              {totalMedicinesCount}
            </span>
          </button>

          {/* Dynamic Categories */}
          {categories.map((cat) => {
            const isSelected = filters.category.toLowerCase() === cat.name.toLowerCase();
            return (
              <button
                key={cat.name}
                onClick={() => handleCategorySelect(cat.name)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors text-left cursor-pointer ${
                  isSelected
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="truncate pr-2">{cat.name}</span>
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] shrink-0 ${
                  isSelected ? 'bg-teal-700 text-teal-100' : 'bg-slate-100 text-slate-500'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Price Range */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <IndianRupee className="w-3.5 h-3.5 text-teal-600" />
            <span>Max Price</span>
          </label>
          <span className="text-xs font-bold text-teal-700">
            ₹{filters.maxPrice.toLocaleString('en-IN')}
          </span>
        </div>

        <input
          type="range"
          min={priceBounds.min}
          max={priceBounds.max}
          step={50}
          value={filters.maxPrice}
          onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
          className="w-full accent-teal-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
        />

        <div className="flex justify-between text-[11px] text-slate-500">
          <span>₹{priceBounds.min}</span>
          <span>₹{priceBounds.max.toLocaleString('en-IN')}</span>
        </div>
      </div>

      {/* 3. Salt / Active Ingredient Filter */}
      <div className="space-y-2.5 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <Dna className="w-3.5 h-3.5 text-teal-600" />
            <span>Salt Formulation</span>
          </label>
          {filters.selectedSalts.length > 0 && (
            <span className="text-[10px] font-bold text-teal-700">
              {filters.selectedSalts.length} selected
            </span>
          )}
        </div>

        {/* Salt mini search */}
        <div className="relative">
          <Search className="w-3 h-3 text-slate-400 absolute left-2.5 top-2.5" />
          <input
            type="text"
            placeholder="Search salts..."
            value={saltSearch}
            onChange={(e) => setSaltSearch(e.target.value)}
            className="w-full pl-7 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-teal-600 focus:bg-white text-slate-800"
          />
        </div>

        <div className="max-h-40 overflow-y-auto space-y-1 pr-1">
          {filteredSalts.map((s) => {
            const isChecked = filters.selectedSalts.includes(s.salt);
            return (
              <label
                key={s.salt}
                className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-slate-50 cursor-pointer text-xs group"
              >
                <div className="flex items-center gap-2 min-w-0 pr-2">
                  <div
                    className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-colors ${
                      isChecked
                        ? 'bg-teal-600 border-teal-600 text-white'
                        : 'border-slate-300 group-hover:border-slate-400 bg-white'
                    }`}
                  >
                    {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </div>
                  <span className={`truncate text-xs ${isChecked ? 'font-semibold text-slate-900' : 'text-slate-600'}`}>
                    {s.salt}
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 font-medium shrink-0">
                  {s.count}
                </span>
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleSalt(s.salt)}
                  className="sr-only"
                />
              </label>
            );
          })}
        </div>
      </div>

      {/* 4. Brand Filter */}
      <div className="space-y-2.5 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-teal-600" />
            <span>Brand / Manufacturer</span>
          </label>
          {filters.selectedBrands.length > 0 && (
            <span className="text-[10px] font-bold text-teal-700">
              {filters.selectedBrands.length} selected
            </span>
          )}
        </div>

        {/* Brand mini search */}
        <div className="relative">
          <Search className="w-3 h-3 text-slate-400 absolute left-2.5 top-2.5" />
          <input
            type="text"
            placeholder="Search brands..."
            value={brandSearch}
            onChange={(e) => setBrandSearch(e.target.value)}
            className="w-full pl-7 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-teal-600 focus:bg-white text-slate-800"
          />
        </div>

        <div className="max-h-40 overflow-y-auto space-y-1 pr-1">
          {filteredBrands.map((b) => {
            const isChecked = filters.selectedBrands.includes(b.name);
            return (
              <label
                key={b.name}
                className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-slate-50 cursor-pointer text-xs group"
              >
                <div className="flex items-center gap-2 min-w-0 pr-2">
                  <div
                    className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-colors ${
                      isChecked
                        ? 'bg-teal-600 border-teal-600 text-white'
                        : 'border-slate-300 group-hover:border-slate-400 bg-white'
                    }`}
                  >
                    {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </div>
                  <span className={`truncate text-xs ${isChecked ? 'font-semibold text-slate-900' : 'text-slate-600'}`}>
                    {b.name}
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 font-medium shrink-0">
                  {b.count}
                </span>
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleBrand(b.name)}
                  className="sr-only"
                />
              </label>
            );
          })}
        </div>
      </div>

      {/* 5. In Stock Only */}
      <div className="pt-4 border-t border-slate-100">
        <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onFilterChange({ inStockOnly: e.target.checked })}
            className="w-4 h-4 accent-teal-600 rounded border-slate-300 cursor-pointer"
          />
          <span>In-Stock Ready for Dispatch</span>
        </label>
      </div>

    </div>
  );
};
