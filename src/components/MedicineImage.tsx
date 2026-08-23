import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { Medicine } from '../types';
import { sanitizeImageUrl } from '../utils/security';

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
  const [imageLoadError, setImageLoadError] = useState(false);
  const safeCustomUrl = sanitizeImageUrl(medicine.imageUrl);
  // Determine color scheme based on category, salt, or brand
  const getColorTheme = () => {
    const cat = (medicine.category || '').toLowerCase();
    const name = (medicine.productName || '').toLowerCase();
    const salt = (medicine.salt || '').toLowerCase();

    if (cat.includes('cardio') || name.includes('axorin') || name.includes('clexane') || name.includes('heparin') || salt.includes('enoxaparin')) {
      return {
        primary: '#b91c1c',      // red-700
        secondary: '#ef4444',    // red-500
        light: '#fef2f2',        // red-50
        border: '#fecaca',       // red-200
        accent: '#991b1b',       // red-800
        capColor: '#dc2626',     // red-600
        categoryLabel: 'CARDIO / ANTICOAGULANT',
      };
    }
    if (cat.includes('transplant') || name.includes('tacro') || name.includes('mycept') || salt.includes('tacrolimus') || salt.includes('mycophenolate')) {
      return {
        primary: '#047857',      // emerald-700
        secondary: '#10b981',    // emerald-500
        light: '#ecfdf5',        // emerald-50
        border: '#a7f3d0',       // emerald-200
        accent: '#065f46',       // emerald-800
        capColor: '#059669',     // emerald-600
        categoryLabel: 'IMMUNOSUPPRESSANT',
      };
    }
    if (cat.includes('anti-infective') || name.includes('posa') || name.includes('mero') || name.includes('colistin') || salt.includes('posaconazole') || salt.includes('meropenem')) {
      return {
        primary: '#0f766e',      // teal-700
        secondary: '#14b8a6',    // teal-500
        light: '#f0fdfa',        // teal-50
        border: '#99f6e4',       // teal-200
        accent: '#115e59',       // teal-800
        capColor: '#0d9488',     // teal-600
        categoryLabel: 'ANTI-INFECTIVE / ANTIBIOTIC',
      };
    }
    // General / Critical Care / Albumin / IV
    return {
      primary: '#1d4ed8',        // blue-700
      secondary: '#3b82f6',      // blue-500
      light: '#eff6ff',          // blue-50
      border: '#bfdbfe',         // blue-200
      accent: '#1e40af',         // blue-800
      capColor: '#2563eb',       // blue-600
      categoryLabel: 'CRITICAL CARE / IV THERAPY',
    };
  };

  // Determine physical packaging archetype
  const getPackagingType = (): 'pfs' | 'vial' | 'blister_tablet' | 'blister_capsule' | 'infusion_bottle' | 'ampoule' => {
    const dosage = (medicine.dosageForm || '').toLowerCase();
    const name = (medicine.productName || '').toLowerCase();

    if (dosage.includes('syringe') || dosage.includes('pfs') || name.includes('pfs')) {
      return 'pfs';
    }
    if (dosage.includes('infusion') || dosage.includes('bottle') || name.includes('albumin') || name.includes('paracip') || name.includes('perfalgan')) {
      return 'infusion_bottle';
    }
    if (dosage.includes('capsule') || name.includes('tacrograf') || name.includes('pangraf') || name.includes('sandimmun')) {
      return 'blister_capsule';
    }
    if (dosage.includes('tablet') || name.includes('tab') || name.includes('voritek 200') || name.includes('posaforce 100 tab') || name.includes('brilinta') || name.includes('cellcept')) {
      return 'blister_tablet';
    }
    if (dosage.includes('ampoule') || name.includes('ondansetron') || name.includes('amiodarone') || name.includes('tramadol')) {
      return 'ampoule';
    }
    // Default to sterile pharmaceutical injection vial
    return 'vial';
  };

  const theme = getColorTheme();
  const pkgType = getPackagingType();

  const sizeClasses = {
    sm: 'h-16 w-16 min-w-16',
    md: 'h-36 w-full',
    lg: 'h-44 w-full sm:w-44',
    full: 'h-full w-full min-h-[180px]',
  }[size];

  // Render Custom Image or SVG Packaging Mockup
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-b from-slate-50 via-slate-100/90 to-slate-200/80 border border-slate-200/80 flex items-center justify-center group/img select-none ${sizeClasses} ${className}`}
      id={`med-image-${medicine.id}`}
    >
      {/* Background Subtle Lab Grid / Depth Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:12px_12px] opacity-40" />
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/40 rounded-full blur-2xl pointer-events-none" />

      {safeCustomUrl && !imageLoadError ? (
        <img
          src={safeCustomUrl}
          alt={medicine.productName}
          referrerPolicy="no-referrer"
          onError={() => setImageLoadError(true)}
          className="w-full h-full object-contain p-2 filter drop-shadow-sm transition-transform duration-300 group-hover/img:scale-[1.03]"
        />
      ) : (
        /* SVG REALISTIC PACKAGING GRAPHIC */
        <svg
          viewBox="0 0 320 180"
          className="w-full h-full object-contain filter drop-shadow-sm transition-transform duration-300 group-hover/img:scale-[1.03]"
          xmlns="http://www.w3.org/2000/svg"
        >
        <defs>
          {/* Box Gradients */}
          <linearGradient id={`box-front-${medicine.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#f1f5f9" />
          </linearGradient>
          <linearGradient id={`box-top-${medicine.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
          <linearGradient id={`box-side-${medicine.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          {/* Glass Vial Gradient */}
          <linearGradient id={`glass-${medicine.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
            <stop offset="25%" stopColor="rgba(226,232,240,0.6)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.95)" />
            <stop offset="75%" stopColor="rgba(203,213,225,0.7)" />
            <stop offset="100%" stopColor="rgba(241,245,249,0.9)" />
          </linearGradient>
          {/* Foil Blister Metallic Gradient */}
          <linearGradient id={`foil-${medicine.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#e2e8f0" />
            <stop offset="50%" stopColor="#94a3b8" />
            <stop offset="70%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
          {/* Syringe Plunger Gradient */}
          <linearGradient id={`rubber-${medicine.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        {/* Drop Shadows beneath items */}
        <ellipse cx="110" cy="158" rx="85" ry="12" fill="rgba(15, 23, 42, 0.14)" />
        <ellipse cx="242" cy="156" rx="42" ry="9" fill="rgba(15, 23, 42, 0.18)" />

        {/* ======================================================== */}
        {/* 1. 3D PHARMACEUTICAL CARTON BOX (Left / Center) */}
        {/* ======================================================== */}
        <g id="medicine-carton-box">
          {/* 3D Box Side Face */}
          <polygon
            points="182,34 196,24 196,140 182,150"
            fill={`url(#box-side-${medicine.id})`}
          />
          {/* 3D Box Top Face */}
          <polygon
            points="38,34 52,24 196,24 182,34"
            fill={`url(#box-top-${medicine.id})`}
          />

          {/* 3D Box Front Face */}
          <rect
            x="38"
            y="34"
            width="144"
            height="116"
            rx="2"
            fill={`url(#box-front-${medicine.id})`}
            stroke="#cbd5e1"
            strokeWidth="0.75"
          />

          {/* Top Brand Color Banner */}
          <path
            d="M 38 34 L 182 34 L 182 56 L 38 56 Z"
            fill={theme.primary}
          />
          {/* Accent Stripe */}
          <rect x="38" y="56" width="144" height="3" fill={theme.secondary} />

          {/* Rx Icon & Brand Header */}
          <text x="46" y="48" fill="#ffffff" fontSize="9" fontWeight="900" fontFamily="sans-serif">
            Rx
          </text>
          <text x="64" y="48" fill="#ffffff" fontSize="7.5" fontWeight="700" fontFamily="sans-serif" letterSpacing="0.5">
            {medicine.brandName.toUpperCase().slice(0, 18)}
          </text>

          {/* Red Schedule H / Prescription Warning Strip */}
          {medicine.requiresPrescription && (
            <g>
              <rect x="42" y="62" width="136" height="7" rx="1" fill="#dc2626" />
              <text x="110" y="67.5" fill="#ffffff" fontSize="4.2" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                SCHEDULE H PRESCRIPTION DRUG - CAUTION
              </text>
            </g>
          )}

          {/* Big Medicine Product Name */}
          <text
            x="45"
            y="85"
            fill="#0f172a"
            fontSize="12.5"
            fontWeight="900"
            fontFamily="sans-serif"
            letterSpacing="-0.3"
          >
            {medicine.productName.length > 14
              ? medicine.productName.slice(0, 13) + '…'
              : medicine.productName}
          </text>

          {/* Active Salt Line */}
          <text
            x="45"
            y="97"
            fill={theme.accent}
            fontSize="7"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            {medicine.salt.length > 22 ? medicine.salt.slice(0, 20) + '…' : medicine.salt}
          </text>

          {/* Dosage Form / Strength Subtitle */}
          <text x="45" y="107" fill="#64748b" fontSize="6" fontWeight="600" fontFamily="sans-serif">
            {medicine.strength || medicine.dosageForm || 'IP / BP Grade Formulation'}
          </text>

          {/* Pack Size Box Badge */}
          <rect x="45" y="113" width="58" height="12" rx="2" fill={theme.light} stroke={theme.border} strokeWidth="0.5" />
          <text x="74" y="121.5" fill={theme.accent} fontSize="5.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
            {medicine.packSize ? medicine.packSize.slice(0, 14) : 'Standard Pack'}
          </text>

          {/* Mini Barcode & 2D Security Matrix */}
          <g transform="translate(45, 131)">
            {/* Barcode lines */}
            <rect x="0" y="0" width="1.5" height="12" fill="#334155" />
            <rect x="3" y="0" width="0.8" height="12" fill="#334155" />
            <rect x="5" y="0" width="2" height="12" fill="#334155" />
            <rect x="9" y="0" width="1" height="12" fill="#334155" />
            <rect x="11.5" y="0" width="1.8" height="12" fill="#334155" />
            <rect x="15" y="0" width="0.8" height="12" fill="#334155" />
            <rect x="18" y="0" width="2.5" height="12" fill="#334155" />
            <rect x="22" y="0" width="1" height="12" fill="#334155" />
            <rect x="25" y="0" width="1.5" height="12" fill="#334155" />
            <rect x="28" y="0" width="2" height="12" fill="#334155" />
            <text x="34" y="10" fill="#94a3b8" fontSize="5" fontFamily="monospace">
              NPW-{medicine.id.toString().padStart(3, '0')}
            </text>
          </g>

          {/* Hologram Security Seal */}
          <rect x="156" y="124" width="18" height="18" rx="2" fill="url(#foil)" stroke="#cbd5e1" strokeWidth="0.5" />
          <circle cx="165" cy="133" r="6" fill="none" stroke={theme.primary} strokeWidth="0.8" strokeDasharray="2,1" />
          <text x="165" y="135" fill={theme.primary} fontSize="4" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
            NPW
          </text>
        </g>

        {/* ======================================================== */}
        {/* 2. REALISTIC PHYSICAL PHARMA CONTAINER (Right Side) */}
        {/* ======================================================== */}

        {/* ARCHETYPE A: PRE-FILLED SYRINGE (PFS) */}
        {pkgType === 'pfs' && (
          <g id="prefilled-syringe" transform="translate(195, 20)">
            {/* Plunger Rod */}
            <rect x="35" y="10" width="8" height="35" rx="1" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="0.6" />
            <ellipse cx="39" cy="10" rx="12" ry="3" fill="#94a3b8" />
            {/* Black Rubber Plunger Head */}
            <rect x="33" y="44" width="12" height="12" rx="1" fill={`url(#rubber-${medicine.id})`} />
            <rect x="33" y="48" width="12" height="2" fill="#0f172a" />
            <rect x="33" y="52" width="12" height="2" fill="#0f172a" />

            {/* Clear Glass / Plastic Barrel */}
            <rect
              x="30"
              y="40"
              width="18"
              height="80"
              rx="3"
              fill={`url(#glass-${medicine.id})`}
              stroke="#94a3b8"
              strokeWidth="0.8"
            />
            {/* Barrel Finger Grip Flange */}
            <path d="M 18 40 L 60 40 A 2 2 0 0 1 60 44 L 18 44 A 2 2 0 0 1 18 40 Z" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="0.5" />

            {/* Liquid Solution */}
            <rect x="32" y="56" width="14" height="60" rx="1" fill={theme.light} opacity="0.8" />

            {/* Syringe Graduations (0.1, 0.2, 0.3, 0.4 ml) */}
            <line x1="30" y1="65" x2="36" y2="65" stroke="#334155" strokeWidth="0.8" />
            <line x1="30" y1="75" x2="38" y2="75" stroke="#334155" strokeWidth="1" />
            <text x="40" y="77" fill="#334155" fontSize="4.5" fontWeight="bold" fontFamily="sans-serif">.2</text>
            <line x1="30" y1="85" x2="36" y2="85" stroke="#334155" strokeWidth="0.8" />
            <line x1="30" y1="95" x2="38" y2="95" stroke="#334155" strokeWidth="1" />
            <text x="40" y="97" fill="#334155" fontSize="4.5" fontWeight="bold" fontFamily="sans-serif">.4</text>
            <line x1="30" y1="105" x2="36" y2="105" stroke="#334155" strokeWidth="0.8" />

            {/* Syringe Needle Hub & Rigid Safety Shield */}
            <polygon points="36,120 42,120 40,126 38,126" fill="#64748b" />
            <rect x="36" y="126" width="6" height="30" rx="1.5" fill={theme.primary} stroke={theme.accent} strokeWidth="0.5" />
            {/* Safety Cap Grip Ribs */}
            <line x1="36" y1="132" x2="42" y2="132" stroke="#ffffff" strokeWidth="0.6" opacity="0.6" />
            <line x1="36" y1="138" x2="42" y2="138" stroke="#ffffff" strokeWidth="0.6" opacity="0.6" />
            <line x1="36" y1="144" x2="42" y2="144" stroke="#ffffff" strokeWidth="0.6" opacity="0.6" />
          </g>
        )}

        {/* ARCHETYPE B: GLASS INJECTION VIAL */}
        {pkgType === 'vial' && (
          <g id="glass-vial" transform="translate(205, 38)">
            {/* Flip-off Plastic Button Seal */}
            <ellipse cx="36" cy="10" rx="14" ry="4" fill={theme.capColor} stroke={theme.accent} strokeWidth="0.7" />
            <rect x="24" y="10" width="24" height="4" fill={theme.capColor} />
            <ellipse cx="36" cy="14" rx="13" ry="3.5" fill={theme.accent} />

            {/* Aluminum Crimp Collar */}
            <rect x="25" y="14" width="22" height="8" fill="url(#foil)" stroke="#94a3b8" strokeWidth="0.6" />
            {/* Crimp center hole */}
            <ellipse cx="36" cy="18" rx="4" ry="1.5" fill="#475569" />

            {/* Glass Neck & Shoulders */}
            <path d="M 28 22 L 28 28 C 28 34 16 38 16 46 L 16 112 A 4 4 0 0 0 20 116 L 52 116 A 4 4 0 0 0 56 112 L 56 46 C 56 38 44 34 44 28 L 44 22 Z"
              fill={`url(#glass-${medicine.id})`}
              stroke="#94a3b8"
              strokeWidth="0.8"
            />

            {/* Lyophilized Sterile Cake or Solution Inside */}
            <rect x="18" y="70" width="36" height="44" rx="2" fill={theme.light} opacity="0.75" />

            {/* Paper Wrap-around Label */}
            <rect x="17" y="50" width="38" height="46" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.5" />
            <rect x="17" y="50" width="38" height="6" fill={theme.primary} />
            <text x="36" y="54.5" fill="#ffffff" fontSize="4" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              STERILE INJECTION
            </text>
            <text x="36" y="63" fill="#0f172a" fontSize="5.5" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
              {medicine.productName.slice(0, 10)}
            </text>
            <text x="36" y="70" fill={theme.accent} fontSize="3.8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              {medicine.salt.slice(0, 12)}
            </text>
            <text x="36" y="76" fill="#64748b" fontSize="3.5" textAnchor="middle" fontFamily="sans-serif">
              {medicine.strength ? medicine.strength.slice(0, 10) : 'Single Dose'}
            </text>
            <rect x="22" y="82" width="28" height="3" fill="#dc2626" rx="0.5" />
            <text x="36" y="84.3" fill="#ffffff" fontSize="2.2" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              FOR I.V. / S.C. USE ONLY
            </text>
            <text x="36" y="92" fill="#94a3b8" fontSize="2.8" textAnchor="middle" fontFamily="sans-serif">
              Mfg: NPW Laboratories
            </text>
          </g>
        )}

        {/* ARCHETYPE C: BLISTER STRIP - TABLETS */}
        {pkgType === 'blister_tablet' && (
          <g id="blister-strip" transform="translate(195, 34)">
            {/* 3D Angled Foil Sheet */}
            <rect
              x="12"
              y="10"
              width="65"
              height="110"
              rx="4"
              fill={`url(#foil-${medicine.id})`}
              stroke="#94a3b8"
              strokeWidth="0.8"
            />
            {/* Blister Dimple Grid Pattern (Metallic Texture) */}
            <line x1="12" y1="46" x2="77" y2="46" stroke="#94a3b8" strokeWidth="0.5" strokeDasharray="2,2" />
            <line x1="12" y1="82" x2="77" y2="82" stroke="#94a3b8" strokeWidth="0.5" strokeDasharray="2,2" />

            {/* 6 Round Tablet Pockets with 3D Embossed Shadows */}
            {[
              { x: 26, y: 28 }, { x: 62, y: 28 },
              { x: 26, y: 64 }, { x: 62, y: 64 },
              { x: 26, y: 100 }, { x: 62, y: 100 },
            ].map((pos, i) => (
              <g key={i}>
                <circle cx={pos.x} cy={pos.y} r="12" fill="#ffffff" stroke="#94a3b8" strokeWidth="0.7" />
                <circle cx={pos.x} cy={pos.y} r="10" fill={theme.light} />
                <circle cx={pos.x - 2} cy={pos.y - 2} r="8" fill="#ffffff" opacity="0.8" />
                <line x1={pos.x - 6} y1={pos.y} x2={pos.x + 6} y2={pos.y} stroke="#cbd5e1" strokeWidth="0.6" />
              </g>
            ))}

            {/* Red Schedule H Line printed on edge of blister */}
            <line x1="16" y1="12" x2="16" y2="118" stroke="#dc2626" strokeWidth="1.8" />
            {/* Stamped Batch Number */}
            <text x="44" y="116" fill="#475569" fontSize="3.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              B.NO. NPW{medicine.id}26 EXP. 2028
            </text>
          </g>
        )}

        {/* ARCHETYPE D: BLISTER STRIP - CAPSULES */}
        {pkgType === 'blister_capsule' && (
          <g id="capsule-blister" transform="translate(195, 34)">
            {/* Blister Card Backing */}
            <rect
              x="12"
              y="10"
              width="65"
              height="110"
              rx="4"
              fill={`url(#foil-${medicine.id})`}
              stroke="#94a3b8"
              strokeWidth="0.8"
            />
            {/* Capsule Pockets */}
            {[
              { x: 26, y: 28 }, { x: 62, y: 28 },
              { x: 26, y: 64 }, { x: 62, y: 64 },
              { x: 26, y: 100 }, { x: 62, y: 100 },
            ].map((pos, i) => (
              <g key={i}>
                {/* Capsule Cavity Outer */}
                <rect x={pos.x - 8} y={pos.y - 12} width="16" height="24" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="0.6" />
                {/* Top Half of Capsule (Vibrant Color) */}
                <path d={`M ${pos.x - 7} ${pos.y} A 7 7 0 0 1 ${pos.x + 7} ${pos.y} L ${pos.x + 7} ${pos.y - 4} A 7 7 0 0 0 ${pos.x - 7} ${pos.y - 4} Z`} fill={theme.primary} />
                {/* Bottom Half of Capsule (Ivory/Clear) */}
                <path d={`M ${pos.x - 7} ${pos.y} A 7 7 0 0 0 ${pos.x + 7} ${pos.y} L ${pos.x + 7} ${pos.y + 4} A 7 7 0 0 1 ${pos.x - 7} ${pos.y + 4} Z`} fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.5" />
                {/* Capsule Highlight Sheen */}
                <rect x={pos.x - 4} y={pos.y - 8} width="2.5" height="16" rx="1" fill="#ffffff" opacity="0.6" />
              </g>
            ))}
            {/* Red Warning stripe on blister */}
            <line x1="16" y1="12" x2="16" y2="118" stroke="#dc2626" strokeWidth="1.8" />
          </g>
        )}

        {/* ARCHETYPE E: IV INFUSION BOTTLE */}
        {pkgType === 'infusion_bottle' && (
          <g id="infusion-bottle" transform="translate(200, 24)">
            {/* Rubber Hanging Loop on base */}
            <path d="M 30 134 C 30 144 48 144 48 134" fill="none" stroke="#94a3b8" strokeWidth="1.8" />

            {/* Glass Bottle Body */}
            <rect
              x="16"
              y="28"
              width="46"
              height="104"
              rx="10"
              fill={`url(#glass-${medicine.id})`}
              stroke="#94a3b8"
              strokeWidth="0.9"
            />
            {/* Liquid Level */}
            <rect x="18" y="44" width="42" height="84" rx="8" fill={theme.light} opacity="0.75" />

            {/* Measurement Graduations */}
            <line x1="18" y1="60" x2="26" y2="60" stroke="#475569" strokeWidth="0.8" />
            <text x="28" y="62" fill="#475569" fontSize="4" fontWeight="bold" fontFamily="sans-serif">100ml</text>
            <line x1="18" y1="80" x2="24" y2="80" stroke="#475569" strokeWidth="0.8" />
            <text x="26" y="82" fill="#475569" fontSize="4" fontWeight="bold" fontFamily="sans-serif">50ml</text>
            <line x1="18" y1="100" x2="24" y2="100" stroke="#475569" strokeWidth="0.8" />

            {/* Bottle Neck & Sterile Infusion Port */}
            <rect x="30" y="16" width="18" height="12" fill="url(#glass)" stroke="#94a3b8" strokeWidth="0.7" />
            <rect x="28" y="12" width="22" height="6" rx="2" fill={theme.primary} stroke={theme.accent} strokeWidth="0.5" />
            <ellipse cx="39" cy="12" rx="6" ry="2" fill="#ffffff" />

            {/* Central Infusion Paper Label */}
            <rect x="20" y="52" width="38" height="52" rx="2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.5" />
            <rect x="20" y="52" width="38" height="5" fill={theme.primary} />
            <text x="39" y="56" fill="#ffffff" fontSize="3.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              I.V. INFUSION
            </text>
            <text x="39" y="66" fill="#0f172a" fontSize="5.5" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
              {medicine.productName.slice(0, 10)}
            </text>
            <text x="39" y="74" fill={theme.accent} fontSize="3.8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              {medicine.salt.slice(0, 12)}
            </text>
            <text x="39" y="82" fill="#64748b" fontSize="3.5" textAnchor="middle" fontFamily="sans-serif">
              {medicine.strength || '20% w/v'}
            </text>
            <rect x="24" y="88" width="30" height="3" fill="#dc2626" rx="0.5" />
            <text x="39" y="90.2" fill="#ffffff" fontSize="2" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              STERILE NON-PYROGENIC
            </text>
          </g>
        )}

        {/* ARCHETYPE F: GLASS AMPOULE */}
        {pkgType === 'ampoule' && (
          <g id="glass-ampoule" transform="translate(205, 30)">
            {/* Ampoule Tip */}
            <polygon points="34,10 38,10 37,22 35,22" fill={`url(#glass-${medicine.id})`} stroke="#94a3b8" strokeWidth="0.6" />
            {/* Bulb Head */}
            <ellipse cx="36" cy="28" rx="8" ry="7" fill={`url(#glass-${medicine.id})`} stroke="#94a3b8" strokeWidth="0.6" />
            {/* Constriction / Break Ring (Color Code) */}
            <rect x="33" y="35" width="6" height="4" fill={theme.primary} />
            {/* Ampoule Body */}
            <path
              d="M 33 39 C 33 46 22 52 22 62 L 22 120 A 4 4 0 0 0 26 124 L 46 124 A 4 4 0 0 0 50 120 L 50 62 C 50 52 39 46 39 39 Z"
              fill={`url(#glass-${medicine.id})`}
              stroke="#94a3b8"
              strokeWidth="0.8"
            />
            {/* Liquid inside */}
            <rect x="24" y="74" width="24" height="46" rx="2" fill={theme.light} opacity="0.8" />
            {/* Printed Ceramic Text directly on glass */}
            <text x="36" y="82" fill="#334155" fontSize="4.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              {medicine.productName.slice(0, 9)}
            </text>
            <text x="36" y="89" fill={theme.accent} fontSize="3.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              {medicine.strength ? medicine.strength.slice(0, 8) : '2ml Amp.'}
            </text>
            <text x="36" y="96" fill="#dc2626" fontSize="2.8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              FOR IV/IM USE
            </text>
          </g>
        )}
        </svg>
      )}

      {/* Floating Badges */}
      {showBadge && medicine.requiresPrescription && (
        <div className="absolute bottom-2 right-2 flex items-center gap-1 text-[9px] font-bold text-slate-800 bg-white/95 backdrop-blur-md px-1.5 py-0.5 rounded-md shadow-xs border border-slate-200 z-10">
          <ShieldCheck className="w-3 h-3 text-red-600" />
          <span className="leading-none text-red-700">Rx</span>
        </div>
      )}

      {/* Dosage Form Indicator */}
      {showBadge && medicine.dosageForm && size !== 'sm' && (
        <div className="absolute top-2 left-2 flex items-center gap-1 text-[9px] font-semibold text-slate-700 bg-white/95 backdrop-blur-md px-2 py-0.5 rounded-md border border-slate-200/80 shadow-2xs max-w-[80%] truncate z-10">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: theme.primary }}
          />
          <span className="truncate">{medicine.dosageForm}</span>
        </div>
      )}

      {/* Strength badge */}
      {showBadge && medicine.strength && (size === 'lg' || size === 'full') && (
        <div className="absolute bottom-2 left-2 text-[9px] font-bold text-slate-700 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md border border-slate-200/60 shadow-2xs z-10">
          {medicine.strength}
        </div>
      )}
    </div>
  );
};
