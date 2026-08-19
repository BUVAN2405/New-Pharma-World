import React, { useState, useMemo } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  X, 
  ArrowUpDown, 
  Pill, 
  Sparkles, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { Medicine, FilterState } from '../types';
import { MedicineCard } from './MedicineCard';
import { FilterSidebar } from './FilterSidebar';
import { 
  getCategoriesWithStats, 
  getUniqueBrands, 
  getUniqueSaltsWithCount, 
  getPriceRange 
} from '../utils/formatters';

interface MedicineCatalogueProps {
  medicines: Medicine[];
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  onSelectProduct: (medicine: Medicine) => void;
}

export const MedicineCatalogue: React.FC<MedicineCatalogueProps> = ({
  medicines,
  filters,
  onFilterChange,
  onResetFilters,
  onSelectProduct,
}) => {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Derived metadata from master dataset
  const categories = useMemo(() => getCategoriesWithStats(medicines), [medicines]);
  const brands = useMemo(() => getUniqueBrands(medicines), [medicines]);
  const salts = useMemo(() => getUniqueSaltsWithCount(medicines), [medicines]);
  const priceBounds = useMemo(() => getPriceRange(medicines), [medicines]);

  // Client-side multi-dimensional filtering
  const filteredMedicines = useMemo(() => {
    return medicines.filter((med) => {
      // Category filter
      if (
        filters.category !== 'all' &&
        med.category.toLowerCase() !== filters.category.toLowerCase()
      ) {
        return false;
      }

      // Search Query filter (matches product, brand, salt, category)
      if (filters.searchQuery.trim()) {
        const query = filters.searchQuery.toLowerCase().trim();
        const matchesName = med.productName.toLowerCase().includes(query);
        const matchesBrand = med.brandName.toLowerCase().includes(query);
        const matchesSalt = med.salt.toLowerCase().includes(query);
        const matchesCategory = med.category.toLowerCase().includes(query);
        if (!matchesName && !matchesBrand && !matchesSalt && !matchesCategory) {
          return false;
        }
      }

      // Salt filter
      if (
        filters.selectedSalts.length > 0 &&
        !filters.selectedSalts.some(
          (s) => s.toLowerCase() === med.salt.toLowerCase()
        )
      ) {
        return false;
      }

      // Brand filter
      if (
        filters.selectedBrands.length > 0 &&
        !filters.selectedBrands.some(
          (b) => b.toLowerCase() === med.brandName.toLowerCase()
        )
      ) {
        return false;
      }

      // Price filter
      if (med.rate > filters.maxPrice) {
        return false;
      }

      // Stock filter
      if (filters.inStockOnly && !med.inStock) {
        return false;
      }

      return true;
    });
  }, [medicines, filters]);

  // Client-side sorting
  const sortedMedicines = useMemo(() => {
    const list = [...filteredMedicines];
    switch (filters.sortBy) {
      case 'price-asc':
        return list.sort((a, b) => a.rate - b.rate);
      case 'price-desc':
        return list.sort((a, b) => b.rate - a.rate);
      case 'name-asc':
        return list.sort((a, b) => a.productName.localeCompare(b.productName));
      case 'discount-desc':
        return list.sort((a, b) => {
          const discA = a.mrp > a.rate ? (a.mrp - a.rate) / a.mrp : 0;
          const discB = b.mrp > b.rate ? (b.mrp - b.rate) / b.mrp : 0;
          return discB - discA;
        });
      case 'featured':
      default:
        return list.sort((a, b) => a.id - b.id);
    }
  }, [filteredMedicines, filters.sortBy]);

  return (
    <div className="py-8 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Breadcrumb & Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <span>Catalogue</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-slate-800 capitalize">
              {filters.category === 'all' ? 'All Formulations' : filters.category}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Medicine Catalogue
          </h1>
        </div>

        {/* Prescription notice pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
          <span>Clinical & Hospital Pharmacy Index</span>
        </div>
      </div>

      {/* Main Grid: Left Filter Sidebar (Desktop) + Right Catalogue Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Sidebar on Desktop */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6">
          <FilterSidebar
            filters={filters}
            onFilterChange={onFilterChange}
            onReset={onResetFilters}
            categories={categories}
            brands={brands}
            salts={salts}
            priceBounds={priceBounds}
            totalMedicinesCount={medicines.length}
          />
        </aside>

        {/* Right Main Area */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* Controls Bar: Search + Filter Trigger (Mobile) + Sort */}
          <div className="bg-white rounded-2xl border border-slate-100 p-3 sm:p-4 shadow-sm space-y-3 sm:space-y-0 sm:flex sm:items-center sm:justify-between sm:gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder="Search by product name, brand or salt..."
                value={filters.searchQuery}
                onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
                className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-600 transition-all"
                id="catalogue-search-input"
              />
              {filters.searchQuery && (
                <button
                  onClick={() => onFilterChange({ searchQuery: '' })}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Mobile Filter Sheet Button */}
            <div className="flex items-center gap-2.5 justify-between sm:justify-end">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer"
                id="mobile-filters-trigger-btn"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-teal-600" />
                <span>Filters</span>
              </button>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 hidden sm:inline" />
                <select
                  value={filters.sortBy}
                  onChange={(e) =>
                    onFilterChange({
                      sortBy: e.target.value as FilterState['sortBy'],
                    })
                  }
                  className="px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-400 cursor-pointer"
                  id="catalogue-sort-select"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="discount-desc">Highest Discount</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active Filter Chips / Status summary */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 px-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-slate-800">
                Showing {sortedMedicines.length} of {medicines.length} medicines
              </span>

              {filters.category !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 font-medium text-[11px]">
                  <span>Category: {filters.category}</span>
                  <button
                    onClick={() => onFilterChange({ category: 'all' })}
                    className="hover:text-teal-950"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {filters.selectedSalts.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 font-medium text-[11px]"
                >
                  <span>Salt: {s}</span>
                  <button
                    onClick={() =>
                      onFilterChange({
                        selectedSalts: filters.selectedSalts.filter((x) => x !== s),
                      })
                    }
                    className="hover:text-teal-950"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}

              {filters.selectedBrands.map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200 font-medium text-[11px]"
                >
                  <span>Brand: {b}</span>
                  <button
                    onClick={() =>
                      onFilterChange({
                        selectedBrands: filters.selectedBrands.filter((x) => x !== b),
                      })
                    }
                    className="hover:text-slate-950"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>

            {(filters.category !== 'all' ||
              filters.selectedSalts.length > 0 ||
              filters.selectedBrands.length > 0 ||
              filters.searchQuery ||
              filters.inStockOnly) && (
              <button
                onClick={onResetFilters}
                className="text-xs font-semibold text-teal-600 hover:text-teal-700 cursor-pointer"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Medicine Grid (4 columns on desktop, 2-3 on tablet, 1-2 on mobile) */}
          {sortedMedicines.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
              {sortedMedicines.map((med) => (
                <MedicineCard
                  key={med.id}
                  medicine={med}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center space-y-4 shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center mx-auto border border-slate-100">
                <Pill className="w-8 h-8 text-teal-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  No medicines found
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  Try searching by product name, brand or salt, or clear active filters.
                </p>
              </div>
              <button
                onClick={onResetFilters}
                className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
                id="empty-state-reset-btn"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-white h-full shadow-2xl overflow-y-auto p-5 space-y-4 z-10 animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">Filter Products</h3>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <FilterSidebar
              filters={filters}
              onFilterChange={onFilterChange}
              onReset={() => {
                onResetFilters();
                setMobileFiltersOpen(false);
              }}
              categories={categories}
              brands={brands}
              salts={salts}
              priceBounds={priceBounds}
              totalMedicinesCount={medicines.length}
            />

            <div className="pt-2">
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-semibold shadow-xs cursor-pointer"
              >
                Apply Filters ({sortedMedicines.length} found)
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
