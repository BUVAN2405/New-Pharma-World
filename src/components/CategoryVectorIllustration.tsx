import React from 'react';

interface CategoryVectorProps {
  categoryName: string;
  className?: string;
}

export const CategoryVectorIllustration: React.FC<CategoryVectorProps> = ({
  categoryName,
  className = '',
}) => {
  const norm = (categoryName || '').toLowerCase();

  // 1. CARDIOLOGY & CRITICAL CARE
  if (norm.includes('cardio') || norm.includes('heart') || norm.includes('critical')) {
    return (
      <div className={`relative w-full h-full flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-red-950 via-rose-900 to-slate-900 ${className}`}>
        {/* Subtle glowing ambient orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-rose-600/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-2 right-2 w-24 h-24 bg-red-500/20 rounded-full blur-2xl pointer-events-none" />
        
        {/* Technical Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

        <svg viewBox="0 0 400 240" className="w-full h-full object-contain p-2 relative z-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cardio-grad-heart" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff4d6d" />
              <stop offset="50%" stopColor="#e63946" />
              <stop offset="100%" stopColor="#9d0208" />
            </linearGradient>
            <linearGradient id="cardio-ecg-glow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.1" />
              <stop offset="45%" stopColor="#ff758f" />
              <stop offset="50%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#ff4d6d" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
            </linearGradient>
            <filter id="glow-cardio" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Cardiology Target Circles */}
          <circle cx="200" cy="115" r="85" fill="none" stroke="#ff4d6d" strokeWidth="1" strokeDasharray="3,4" opacity="0.25" />
          <circle cx="200" cy="115" r="65" fill="none" stroke="#e63946" strokeWidth="1" opacity="0.3" />
          <circle cx="200" cy="115" r="45" fill="#e63946" fillOpacity="0.08" />

          {/* Anatomical Heart Silhouette with 3D Vascular Chambers */}
          <g transform="translate(200, 108)">
            {/* Aortic Arch & Branching Coronary Arteries */}
            <path
              d="M -12 -58 C -12 -72 16 -72 16 -58 C 16 -50 12 -44 12 -38"
              fill="none"
              stroke="#ff758f"
              strokeWidth="7"
              strokeLinecap="round"
            />
            {/* Left & Right Pulmonary Artery Branches */}
            <path d="M 0 -62 L -20 -72 M 6 -62 L 26 -70 M 12 -54 L 32 -56" stroke="#ffb3c1" strokeWidth="3" strokeLinecap="round" />
            
            {/* Superior Vena Cava */}
            <path d="M -24 -46 L -24 -64" stroke="#48cae4" strokeWidth="6" strokeLinecap="round" opacity="0.85" />
            <path d="M -30 -62 L -18 -62" stroke="#48cae4" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />

            {/* Stylized Myocardial Heart Geometry */}
            <path
              d="M 0 -36 C -32 -60 -70 -26 -56 16 C -44 54 -10 76 0 94 C 10 76 44 54 56 16 C 70 -26 32 -60 0 -36 Z"
              fill="url(#cardio-grad-heart)"
              filter="url(#glow-cardio)"
              stroke="#ffccd5"
              strokeWidth="1.5"
            />

            {/* Internal Ventricular Shading / Highlights */}
            <path
              d="M -6 -24 C -24 -40 -48 -14 -38 16 C -30 42 -8 58 0 74 C -4 52 -18 36 -22 14 C -24 -6 -12 -18 -6 -24 Z"
              fill="#ffffff"
              opacity="0.22"
            />
            
            {/* Coronary Vascular Network Overlays */}
            <path
              d="M -4 -16 Q -18 4 -12 28 Q -8 44 2 54"
              fill="none"
              stroke="#ffe5ec"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path d="M -15 12 Q -28 20 -24 34" fill="none" stroke="#ffe5ec" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M -10 32 Q -18 42 -12 50" fill="none" stroke="#ffe5ec" strokeWidth="1.2" strokeLinecap="round" />

            <path
              d="M 4 -12 Q 20 6 18 32 Q 16 46 4 60"
              fill="none"
              stroke="#ffb3c1"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path d="M 17 18 Q 28 26 26 40" fill="none" stroke="#ffb3c1" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* Dynamic ECG Cardiac Waveform across the entire card */}
          <path
            d="M 10 180 L 100 180 L 120 180 L 132 170 L 144 190 L 156 180 L 175 180 L 186 195 L 198 85 L 210 220 L 222 172 L 234 186 L 246 180 L 270 180 L 282 170 L 294 180 L 390 180"
            fill="none"
            stroke="url(#cardio-ecg-glow)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Pulse Rhythm Nodes / Glowing Beacons */}
          <circle cx="198" cy="85" r="4.5" fill="#ffffff" filter="url(#glow-cardio)" />
          <circle cx="210" cy="220" r="4.5" fill="#ff4d6d" filter="url(#glow-cardio)" />
          <circle cx="144" cy="190" r="3" fill="#ff758f" />
          <circle cx="282" cy="170" r="3" fill="#ff758f" />

          {/* Clinical Badge Header */}
          <g transform="translate(26, 26)">
            <rect x="0" y="0" width="112" height="22" rx="6" fill="#000000" fillOpacity="0.4" stroke="#ff4d6d" strokeWidth="0.8" />
            <circle cx="12" cy="11" r="4" fill="#ef4444" />
            <text x="22" y="15" fill="#ffe5ec" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.8">
              CRITICAL CARE
            </text>
          </g>

          {/* Anticoagulant & Perfusion Tag */}
          <g transform="translate(270, 26)">
            <rect x="0" y="0" width="104" height="22" rx="6" fill="#000000" fillOpacity="0.4" stroke="#e63946" strokeWidth="0.8" />
            <text x="52" y="15" fill="#ffccd5" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              ANTICOAGULANT
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // 2. ANTI-INFECTIVE & ANTIBIOTICS
  if (norm.includes('anti-infective') || norm.includes('antibiotic') || norm.includes('infective')) {
    return (
      <div className={`relative w-full h-full flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-teal-950 via-emerald-950 to-slate-900 ${className}`}>
        {/* Subtle glowing ambient orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-teal-500/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-24 h-24 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Technical Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

        <svg viewBox="0 0 400 240" className="w-full h-full object-contain p-2 relative z-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="shield-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2dd4bf" />
              <stop offset="40%" stopColor="#0d9488" />
              <stop offset="100%" stopColor="#115e59" />
            </linearGradient>
            <linearGradient id="capsule-grad-top" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="capsule-grad-bot" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#ccfbf1" />
            </linearGradient>
            <filter id="glow-teal" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Molecular Orbit Ring */}
          <ellipse cx="200" cy="120" rx="95" ry="55" fill="none" stroke="#2dd4bf" strokeWidth="1.2" strokeDasharray="4,4" opacity="0.35" transform="rotate(-15, 200, 120)" />
          <ellipse cx="200" cy="120" rx="95" ry="55" fill="none" stroke="#14b8a6" strokeWidth="1" strokeDasharray="3,6" opacity="0.3" transform="rotate(25, 200, 120)" />

          {/* Central Antimicrobial Barrier Shield */}
          <g transform="translate(200, 120)">
            {/* Outer Shield Aura */}
            <path
              d="M 0 -72 L 52 -44 C 52 24 32 64 0 82 C -32 64 -52 24 -52 -44 Z"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="2"
              opacity="0.4"
            />
            {/* Solid Defense Shield */}
            <path
              d="M 0 -64 L 46 -38 C 46 20 28 56 0 72 C -28 56 -46 20 -46 -38 Z"
              fill="url(#shield-grad)"
              stroke="#99f6e4"
              strokeWidth="1.8"
              filter="url(#glow-teal)"
            />
            {/* Inner Shield Bevel */}
            <path
              d="M 0 -54 L 36 -32 C 36 12 22 42 0 54 L 0 -54 Z"
              fill="#ffffff"
              opacity="0.18"
            />

            {/* Targeted Antibiotic Capsule Emblem inside shield */}
            <g transform="translate(-18, -30) rotate(35)">
              {/* Capsule Top Half */}
              <rect x="0" y="0" width="16" height="24" rx="8" fill="url(#capsule-grad-top)" stroke="#99f6e4" strokeWidth="0.8" />
              {/* Capsule Bottom Half */}
              <rect x="0" y="24" width="16" height="24" rx="8" fill="url(#capsule-grad-bot)" stroke="#99f6e4" strokeWidth="0.8" />
              <line x1="0" y1="24" x2="16" y2="24" stroke="#0f766e" strokeWidth="1" />
              {/* Capsule Highlight */}
              <rect x="3" y="6" width="3" height="34" rx="1.5" fill="#ffffff" opacity="0.6" />
            </g>
          </g>

          {/* Bio-Molecular Microbe Crystals on Perimeter */}
          {[
            { cx: 70, cy: 80, r: 8, color: '#2dd4bf' },
            { cx: 100, cy: 170, r: 6, color: '#34d399' },
            { cx: 330, cy: 75, r: 9, color: '#2dd4bf' },
            { cx: 310, cy: 175, r: 7, color: '#14b8a6' },
            { cx: 135, cy: 60, r: 5, color: '#99f6e4' },
            { cx: 275, cy: 190, r: 5, color: '#99f6e4' },
          ].map((m, i) => (
            <g key={i}>
              <circle cx={m.cx} cy={m.cy} r={m.r} fill={m.color} opacity="0.85" />
              <circle cx={m.cx} cy={m.cy} r={m.r + 4} fill="none" stroke={m.color} strokeWidth="0.8" opacity="0.4" />
              <line x1={m.cx - m.r - 3} y1={m.cy} x2={m.cx + m.r + 3} y2={m.cy} stroke="#ffffff" strokeWidth="0.8" opacity="0.7" />
              <line x1={m.cx} y1={m.cy - m.r - 3} x2={m.cx} y2={m.cy + m.r + 3} stroke="#ffffff" strokeWidth="0.8" opacity="0.7" />
            </g>
          ))}

          {/* Connecting Molecular Bonds */}
          <line x1="70" y1="80" x2="135" y2="60" stroke="#14b8a6" strokeWidth="1" strokeDasharray="3,3" opacity="0.5" />
          <line x1="330" y1="75" x2="275" y2="190" stroke="#14b8a6" strokeWidth="1" strokeDasharray="3,3" opacity="0.3" />

          {/* Clinical Badge Header */}
          <g transform="translate(26, 26)">
            <rect x="0" y="0" width="124" height="22" rx="6" fill="#000000" fillOpacity="0.4" stroke="#2dd4bf" strokeWidth="0.8" />
            <circle cx="12" cy="11" r="4" fill="#14b8a6" />
            <text x="22" y="15" fill="#ccfbf1" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.8">
              ANTI-INFECTIVE
            </text>
          </g>

          {/* Broad Spectrum Tag */}
          <g transform="translate(260, 26)">
            <rect x="0" y="0" width="114" height="22" rx="6" fill="#000000" fillOpacity="0.4" stroke="#10b981" strokeWidth="0.8" />
            <text x="57" y="15" fill="#a7f3d0" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              ANTIMICROBIAL
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // 3. ORGAN TRANSPLANT & IMMUNOSUPPRESSANTS
  if (norm.includes('transplant') || norm.includes('immuno') || norm.includes('dna')) {
    return (
      <div className={`relative w-full h-full flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-950 via-blue-950 to-slate-900 ${className}`}>
        {/* Subtle glowing ambient orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-cyan-500/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-2 left-2 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Technical Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

        <svg viewBox="0 0 400 240" className="w-full h-full object-contain p-2 relative z-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="dna-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient id="dna-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#0891b2" />
            </linearGradient>
            <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Hexagonal Immunity Shield Lattice */}
          <g opacity="0.25" stroke="#38bdf8" strokeWidth="1" fill="none">
            <polygon points="200,45 225,60 225,90 200,105 175,90 175,60" />
            <polygon points="250,75 275,90 275,120 250,135 225,120 225,90" />
            <polygon points="150,75 175,90 175,120 150,135 125,120 125,90" />
            <polygon points="200,135 225,150 225,180 200,195 175,180 175,150" />
          </g>

          {/* 3D Dynamic DNA Double Helix Model */}
          <g transform="translate(200, 120)">
            {/* Horizontal Base Pairs */}
            {[-70, -52, -35, -18, 0, 18, 35, 52, 70].map((y, idx) => {
              const angle = (y / 70) * Math.PI * 1.5;
              const x1 = Math.sin(angle) * 36;
              const x2 = -Math.sin(angle) * 36;
              const r1 = 4.5 + Math.cos(angle) * 1.5;
              const r2 = 4.5 - Math.cos(angle) * 1.5;
              const isFront = Math.cos(angle) > 0;

              return (
                <g key={idx}>
                  {/* Connecting Base Pair Bond */}
                  <line
                    x1={x1}
                    y1={y}
                    x2={x2}
                    y2={y}
                    stroke="#e0f2fe"
                    strokeWidth="2.2"
                    opacity={isFront ? "0.9" : "0.4"}
                  />
                  {/* Left Nucleotide Node */}
                  <circle
                    cx={x1}
                    cy={y}
                    r={r1}
                    fill="url(#dna-grad-1)"
                    stroke="#bae6fd"
                    strokeWidth="1"
                    filter="url(#glow-cyan)"
                  />
                  {/* Right Nucleotide Node */}
                  <circle
                    cx={x2}
                    cy={y}
                    r={r2}
                    fill="url(#dna-grad-2)"
                    stroke="#a5f3fc"
                    strokeWidth="1"
                    filter="url(#glow-cyan)"
                  />
                </g>
              );
            })}

            {/* Continuous Helix Backbone Strands */}
            <path
              d="M 0 -70 C 45 -50 45 -18 0 0 C -45 18 -45 50 0 70"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.8"
              strokeLinecap="round"
              opacity="0.8"
            />
            <path
              d="M 0 -70 C -45 -50 -45 -18 0 0 C 45 18 45 50 0 70"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="2.8"
              strokeLinecap="round"
              opacity="0.8"
            />
          </g>

          {/* Organ Vitality Safeguard Rings */}
          <circle cx="80" cy="120" r="28" fill="#0284c7" fillOpacity="0.15" stroke="#38bdf8" strokeWidth="1.2" />
          <circle cx="320" cy="120" r="28" fill="#0891b2" fillOpacity="0.15" stroke="#22d3ee" strokeWidth="1.2" />
          
          {/* Kidney / Cellular Micro Vector */}
          <path
            d="M 76 108 C 88 108 94 116 92 126 C 90 134 82 136 76 136 C 68 136 64 128 66 120 C 68 112 72 108 76 108 Z"
            fill="#38bdf8"
            opacity="0.8"
          />
          {/* Liver / Cell Node Micro Vector */}
          <path
            d="M 312 110 L 332 114 C 334 126 328 134 316 134 C 308 134 306 122 312 110 Z"
            fill="#22d3ee"
            opacity="0.8"
          />

          {/* Clinical Badge Header */}
          <g transform="translate(26, 26)">
            <rect x="0" y="0" width="134" height="22" rx="6" fill="#000000" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="0.8" />
            <circle cx="12" cy="11" r="4" fill="#0ea5e9" />
            <text x="22" y="15" fill="#e0f2fe" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.8">
              ORGAN TRANSPLANT
            </text>
          </g>

          {/* Immunosuppression Tag */}
          <g transform="translate(240, 26)">
            <rect x="0" y="0" width="134" height="22" rx="6" fill="#000000" fillOpacity="0.4" stroke="#06b6d4" strokeWidth="0.8" />
            <text x="67" y="15" fill="#cffafe" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              IMMUNOSUPPRESSION
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // 4. GENERAL MEDICINE & SUPPORTIVE CARE
  return (
    <div className={`relative w-full h-full flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950 via-indigo-950 to-slate-900 ${className}`}>
      {/* Subtle glowing ambient orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-indigo-500/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl pointer-events-none" />

      {/* Technical Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

      <svg viewBox="0 0 400 240" className="w-full h-full object-contain p-2 relative z-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cross-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="50%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#3730a3" />
          </linearGradient>
          <linearGradient id="bottle-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#e0e7ff" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#c7d2fe" stopOpacity="0.85" />
          </linearGradient>
          <filter id="glow-indigo" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Concentric Clinical Focus Circles */}
        <circle cx="200" cy="120" r="75" fill="none" stroke="#818cf8" strokeWidth="1" strokeDasharray="3,4" opacity="0.3" />
        <circle cx="200" cy="120" r="55" fill="#4f46e5" fillOpacity="0.08" />

        {/* Center: Clinical Hospital Medical Cross */}
        <g transform="translate(200, 120)">
          {/* Outer Cross Glow */}
          <path
            d="M -16 -48 L 16 -48 L 16 -16 L 48 -16 L 48 16 L 16 16 L 16 48 L -16 48 L -16 16 L -48 16 L -48 -16 L -16 -16 Z"
            fill="url(#cross-grad)"
            stroke="#c7d2fe"
            strokeWidth="1.8"
            filter="url(#glow-indigo)"
          />
          {/* Inner Cross Highlight */}
          <path
            d="M -12 -44 L 12 -44 L 12 -12 L 44 -12 L 44 12 L 12 12 L 12 44 L -12 44 L -12 12 L -44 12 L -44 -12 L -12 -12 Z"
            fill="#ffffff"
            opacity="0.18"
          />
          {/* Center Point */}
          <circle cx="0" cy="0" r="5" fill="#ffffff" />
        </g>

        {/* Left: IV Infusion Bottle with Calibrated Tube */}
        <g transform="translate(85, 80)">
          {/* Bottle Hanger */}
          <path d="M 12 0 C 12 -10 24 -10 24 0" fill="none" stroke="#a5b4fc" strokeWidth="1.5" />
          {/* Bottle Body */}
          <rect x="6" y="0" width="24" height="60" rx="6" fill="url(#bottle-grad)" stroke="#818cf8" strokeWidth="1.2" />
          {/* Liquid level */}
          <rect x="8" y="15" width="20" height="42" rx="4" fill="#818cf8" fillOpacity="0.4" />
          {/* Drip Chamber & Line */}
          <rect x="15" y="60" width="6" height="8" fill="#c7d2fe" />
          <path d="M 18 68 Q 28 85 45 92" fill="none" stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="2,2" />
          <circle cx="18" cy="74" r="1.5" fill="#ffffff" />
        </g>

        {/* Right: Sterile Glass Injection Ampoule */}
        <g transform="translate(290, 80)">
          {/* Ampoule Tip */}
          <polygon points="12,0 16,0 15,10 13,10" fill="url(#bottle-grad)" stroke="#818cf8" strokeWidth="0.8" />
          {/* Break Ring */}
          <rect x="11" y="10" width="6" height="3" fill="#ef4444" />
          {/* Ampoule Body */}
          <rect x="6" y="13" width="16" height="48" rx="4" fill="url(#bottle-grad)" stroke="#818cf8" strokeWidth="1.2" />
          <rect x="8" y="24" width="12" height="34" rx="2" fill="#6366f1" fillOpacity="0.4" />
          {/* Label Stripe */}
          <rect x="7" y="30" width="14" height="12" fill="#ffffff" opacity="0.85" />
          <line x1="9" y1="34" x2="19" y2="34" stroke="#4338ca" strokeWidth="1" />
          <line x1="9" y1="38" x2="17" y2="38" stroke="#6b7280" strokeWidth="0.8" />
        </g>

        {/* Clinical Stethoscope Motif Loop */}
        <path
          d="M 120 180 Q 200 215 280 180"
          fill="none"
          stroke="#a5b4fc"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Clinical Badge Header */}
        <g transform="translate(26, 26)">
          <rect x="0" y="0" width="134" height="22" rx="6" fill="#000000" fillOpacity="0.4" stroke="#818cf8" strokeWidth="0.8" />
          <circle cx="12" cy="11" r="4" fill="#6366f1" />
          <text x="22" y="15" fill="#e0e7ff" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.8">
            GENERAL MEDICINE
          </text>
        </g>

        {/* Supportive Care Tag */}
        <g transform="translate(250, 26)">
          <rect x="0" y="0" width="124" height="22" rx="6" fill="#000000" fillOpacity="0.4" stroke="#6366f1" strokeWidth="0.8" />
          <text x="62" y="15" fill="#c7d2fe" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
            SUPPORTIVE CARE
          </text>
        </g>
      </svg>
    </div>
  );
};
