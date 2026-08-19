import React, { useState } from 'react';
import { Pill, Syringe, Sparkles, ShieldCheck, Package } from 'lucide-react';
import { Medicine } from '../types';

interface MedicineImageProps {
  medicine: Medicine;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'full';
  showBadge?: boolean;
}

export const MedicineImage: React.FC<MedicineImageProps> = ({
  medicine,
  className = '',
  size = 'md',
  showBadge = true,
}) => {
  const [imageError, setImageError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Derive contextual pharmaceutical fallback image if none provided
  const getImageSource = (med: Medicine): string => {
    if (med.imageUrl) return med.imageUrl;

    const dosage = (med.dosageForm || '').toLowerCase();
    const cat = (med.category || '').toLowerCase();
    const prod = (med.productName || '').toLowerCase();

    if (dosage.includes('syringe') || dosage.includes('pfs') || prod.includes('pfs')) {
      return 'https://images.unsplash.com/photo-1584516150909-c43483ee7932?w=600&auto=format&fit=crop&q=80';
    }
    if (dosage.includes('ampoule')) {
      return 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=600&auto=format&fit=crop&q=80';
    }
    if (dosage.includes('vial') || dosage.includes('injection') || dosage.includes('infusion')) {
      return 'https://images.unsplash.com/photo-1579165466791-788189711335?w=600&auto=format&fit=crop&q=80';
    }
    if (dosage.includes('capsule') || cat.includes('transplant')) {
      return 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&auto=format&fit=crop&q=80';
    }
    if (dosage.includes('syrup') || dosage.includes('liquid') || dosage.includes('suspension')) {
      return 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=600&auto=format&fit=crop&q=80';
    }
    // Default high-quality blister pack / clinical formulation
    return 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80';
  };

  const imageSrc = getImageSource(medicine);

  const sizeClasses = {
    sm: 'h-16 w-16',
    md: 'h-24 w-full',
    lg: 'h-36 w-full sm:w-36',
    full: 'h-full w-full',
  }[size];

  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center ${sizeClasses} ${className}`}
    >
      {/* Loading Skeleton Placeholder */}
      {!isLoaded && !imageError && (
        <div className="absolute inset-0 bg-gradient-to-r from-slate-100 via-slate-200 to-slate-100 animate-pulse" />
      )}

      {/* Fallback Display if Image Fails to Load */}
      {imageError ? (
        <div className="flex flex-col items-center justify-center p-3 text-center w-full h-full bg-teal-50/40">
          <div className="w-8 h-8 rounded-lg bg-teal-100/70 text-teal-700 flex items-center justify-center mb-1">
            <Pill className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-teal-900 truncate max-w-[90%]">
            {medicine.productName}
          </span>
          <span className="text-[10px] text-slate-400">
            {medicine.dosageForm || 'Pharma Pack'}
          </span>
        </div>
      ) : (
        <img
          src={imageSrc}
          alt={medicine.productName}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => setImageError(true)}
          className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-105 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Prescription Badge Indicator */}
      {showBadge && medicine.requiresPrescription && (
        <div className="absolute bottom-1.5 right-1.5 flex items-center gap-0.5 text-[8px] font-bold text-slate-700 bg-white/95 backdrop-blur-xs px-1.5 py-0.5 rounded-md shadow-2xs border border-slate-200/80">
          <ShieldCheck className="w-2.5 h-2.5 text-teal-600" />
          <span>Rx</span>
        </div>
      )}

      {/* Dosage Form Floating Pill */}
      {showBadge && medicine.dosageForm && size !== 'sm' && (
        <div className="absolute top-1.5 left-1.5 text-[9px] font-medium text-slate-700 bg-white/90 backdrop-blur-xs px-1.5 py-0.5 rounded-md border border-slate-200/60 shadow-2xs truncate max-w-[85%]">
          {medicine.dosageForm}
        </div>
      )}
    </div>
  );
};
