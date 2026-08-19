import React from 'react';
import { ShieldCheck, Layers, Tag, FileText, CheckCircle2 } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: <Layers className="w-5 h-5 text-teal-600" />,
      title: 'Organized Pharmaceutical Catalogue',
      description: 'Structured therapeutic categorization covering Critical Care, Anti-Infectives, Organ Transplant, and General Medicine.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-teal-600" />,
      title: 'Authentic Salts & Verified Brands',
      description: 'Find active ingredients (e.g. Enoxaparin, Posaconazole, Tacrolimus) across recognized national and global manufacturers.',
    },
    {
      icon: <Tag className="w-5 h-5 text-teal-600" />,
      title: 'Transparent Pricing Display',
      description: 'Clear visibility into listed MRP, institutional selling rates, and calculated discount margins on every formulation.',
    },
    {
      icon: <FileText className="w-5 h-5 text-teal-600" />,
      title: 'Streamlined Ordering & Invoicing',
      description: 'Experience end-to-end pharmaceutical procurement with instant printable tax invoice generation and verified rate cards.',
    },
  ];

  return (
    <section id="about-section" className="py-16 md:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
            <span>Catalogue Features</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Why Choose NEW PHARMA WORLD
          </h2>
          <p className="text-slate-500 text-sm sm:text-base">
            Engineered for hospitals, institutions, and healthcare professionals seeking seamless medicine discovery and inventory verification.
          </p>
        </div>

        {/* 4 Service Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, idx) => (
            <div
              key={idx}
              className="bg-slate-50/70 rounded-2xl p-6 border border-slate-100 hover:bg-white hover:border-teal-200 hover:shadow-sm transition-all duration-200 space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                {p.icon}
              </div>
              <h3 className="font-bold text-slate-900 text-base leading-snug">
                {p.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
