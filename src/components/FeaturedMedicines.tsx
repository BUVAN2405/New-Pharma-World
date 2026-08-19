import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Medicine } from '../types';
import { MedicineCard } from './MedicineCard';

interface FeaturedMedicinesProps {
  medicines: Medicine[];
  onSelectProduct: (medicine: Medicine) => void;
  onViewAll: () => void;
}

export const FeaturedMedicines: React.FC<FeaturedMedicinesProps> = ({
  medicines,
  onSelectProduct,
  onViewAll,
}) => {
  // Select 8 diverse featured medicines across key categories
  const featured = medicines.slice(0, 8);

  return (
    <section className="py-10 md:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
            Featured Medicines
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Top clinical formulations and critical care essentials
          </p>
        </div>

        <button
          onClick={onViewAll}
          className="text-teal-600 hover:text-teal-700 text-sm font-semibold transition-colors flex items-center gap-1 cursor-pointer"
          id="view-all-featured-btn"
        >
          <span>View all →</span>
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {featured.map((med) => (
          <MedicineCard
            key={med.id}
            medicine={med}
            onSelectProduct={onSelectProduct}
          />
        ))}
      </div>
    </section>
  );
};
