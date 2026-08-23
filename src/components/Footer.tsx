import React from 'react';
import { ShieldCheck, Mail, Phone, MapPin, AlertCircle, Heart, Layers, ExternalLink } from 'lucide-react';
import { DynamicCategoryStat } from '../utils/formatters';

interface FooterProps {
  categories: DynamicCategoryStat[];
  onSelectCategory: (categoryName: string) => void;
  onBrowseMedicines: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  categories,
  onSelectCategory,
  onBrowseMedicines,
}) => {
  return (
    <footer className="bg-teal-950 text-slate-300 pt-16 pb-12 border-t border-teal-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main 4-column footer links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Col 1: Brand & Overview (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white font-['Outfit',sans-serif]">
                NEW PHARMA <span className="text-teal-400 font-black">WORLD</span>
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-teal-100/70 leading-relaxed">
              Standardized pharmaceutical medicine discovery, verified active salt indexing, transparent rate cards, and instant billing invoicing.
            </p>

            <div className="pt-2 text-xs text-teal-100/80 space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-teal-400" />
                <span>Certified Clinical Formulations</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>Master Salt & Brand Directory</span>
              </div>
            </div>
          </div>

          {/* Col 2: Categories (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Therapeutic Classes
            </h4>
            <ul className="space-y-2 text-xs">
              {categories.map((cat) => (
                <li key={cat.name}>
                  <button
                    onClick={() => onSelectCategory(cat.name)}
                    className="text-teal-100/70 hover:text-teal-300 transition-colors flex items-center justify-between w-full text-left cursor-pointer"
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-teal-300 bg-teal-900 px-1.5 py-0.5 rounded">
                      {cat.count}
                    </span>
                  </button>
                </li>
              ))}
              <li className="pt-1">
                <button
                  onClick={onBrowseMedicines}
                  className="text-teal-300 hover:text-teal-200 font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>All Medicines Catalogue →</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-teal-100/70">
              <li>
                <button
                  onClick={() => {
                    const el = document.getElementById('categories-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Health Categories
                </button>
              </li>
              <li>
                <button
                  onClick={onBrowseMedicines}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Medicines Directory
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const el = document.getElementById('about-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About New Pharma World
                </button>
              </li>
              <li>
                <a href="#contact-section" className="hover:text-white transition-colors">
                  Contact & Support
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Inquiries (3 cols) */}
          <div id="contact-section" className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Institutional Contact
            </h4>
            <div className="space-y-2.5 text-xs text-teal-100/70">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  No:19/2, (Old No.24/2), 2nd floor, Vellalar St, opp. to The Best Hospital, Gangai Amman Colony, Kodambakkam, Chennai, Greater Chennai, Tamil Nadu 600024
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a 
                  href="tel:9445209922" 
                  className="text-white hover:text-teal-300 font-bold transition-colors underline-offset-2 hover:underline flex items-center gap-1.5"
                  title="Click to open dialer for 9445209922"
                  id="footer-phone-dial-link"
                >
                  <span>+91 94452 09922</span>
                  <span className="text-[10px] text-teal-300 bg-teal-900 px-1.5 py-0.2 rounded font-normal">Call Now</span>
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <svg className="w-4 h-4 fill-[#25D366] shrink-0" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                <a 
                  href={`https://wa.me/919445209922?text=${encodeURIComponent('Hello New Pharma World, I would like to inquire about pharmaceutical medicines.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors flex items-center gap-1"
                  id="footer-whatsapp-link"
                >
                  <span>WhatsApp: +91 94452 09922</span>
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span>orders@newpharmaworld.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Medical Safety Disclaimer Banner */}
        <div className="p-4 rounded-2xl bg-teal-900/60 border border-teal-800 text-xs text-teal-100 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-white">Important Medical Notice:</p>
            <p className="text-teal-100/80 leading-relaxed">
              Please consult a qualified healthcare professional before using prescription medicines. This platform provides standardized pharmaceutical catalogue browsing, salt alternative discovery, and instant billing generation.
            </p>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="pt-6 border-t border-teal-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-teal-200/50">
          <div>
            © {new Date().getFullYear()} NEW PHARMA WORLD. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Master Medicine Index</span>
            <span>·</span>
            <span>Invoicing Engine</span>
            <span>·</span>
            <span>Verified Salt Registry</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
