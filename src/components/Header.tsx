import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  ShieldCheck, 
  Layers, 
  Pill, 
  Info, 
  PhoneCall,
  ArrowRight,
  KeyRound,
  Lock,
  Sparkles
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAdmin } from '../context/AdminContext';
import { formatCurrency } from '../utils/formatters';

interface HeaderProps {
  currentView: 'home' | 'catalogue' | 'checkout' | 'confirmation';
  onNavigate: (view: 'home' | 'catalogue' | 'checkout', category?: string, searchQuery?: string) => void;
  onSearchSubmit: (query: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onSearchSubmit,
  searchQuery,
  setSearchQuery,
}) => {
  const { totalItems, subtotal, setIsCartOpen } = useCart();
  const { isAdminLoggedIn, openAuthModal, openAdminDashboard } = useAdmin();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearchSubmit(searchQuery);
      setIsSearchOpen(false);
    }
  };

  const handleAdminClick = () => {
    if (isAdminLoggedIn) {
      openAdminDashboard();
    } else {
      openAuthModal();
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 px-4 sm:px-8 transition-all">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 sm:gap-2.5 text-left group focus:outline-none cursor-pointer"
              id="brand-logo-btn"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white font-bold shadow-xs group-hover:bg-teal-700 transition-colors shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div className="flex items-baseline gap-1.5 min-w-0">
                <span className="text-base sm:text-xl font-extrabold tracking-tight text-slate-900 font-['Outfit',sans-serif] truncate">
                  NEW PHARMA <span className="text-teal-600 font-black">WORLD</span>
                </span>
                <span className="hidden md:inline text-[11px] font-semibold text-teal-700/80 uppercase tracking-widest bg-teal-50 px-1.5 py-0.5 rounded border border-teal-200/60 font-['Plus_Jakarta_Sans',sans-serif]">
                  CLINICAL
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
              <button
                onClick={() => onNavigate('catalogue')}
                className={`cursor-pointer transition-colors pb-0.5 ${
                  currentView === 'catalogue'
                    ? 'text-teal-600 border-b-2 border-teal-600 font-semibold'
                    : 'hover:text-teal-600'
                }`}
                id="nav-catalogue-btn"
              >
                Catalogue
              </button>

              <button
                onClick={() => {
                  if (currentView !== 'home') onNavigate('home');
                  const el = document.getElementById('categories-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-teal-600 transition-colors cursor-pointer"
                id="nav-categories-btn"
              >
                Categories
              </button>

              <button
                onClick={() => {
                  if (currentView !== 'home') onNavigate('home');
                  setTimeout(() => {
                    const el = document.getElementById('about-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="hover:text-teal-600 transition-colors cursor-pointer"
                id="nav-about-btn"
              >
                About
              </button>

              {/* Click to open caller dialer */}
              <a
                href="tel:9445209922"
                className="flex items-center gap-1.5 text-slate-700 hover:text-teal-700 font-bold transition-colors"
                title="Call 9445209922"
                id="header-phone-dial-link"
              >
                <PhoneCall className="w-3.5 h-3.5 text-teal-600" />
                <span>9445209922</span>
              </a>

              {/* Direct WhatsApp link */}
              <a
                href={`https://wa.me/919445209922?text=${encodeURIComponent('Hello New Pharma World, I would like to inquire about pharmaceutical medicines.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100/80 text-emerald-800 border border-emerald-200 text-xs font-bold transition-all"
                title="Chat on WhatsApp (+91 9445209922)"
                id="header-whatsapp-link"
              >
                <svg className="w-3.5 h-3.5 fill-[#25D366]" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                <span>WhatsApp</span>
              </a>
            </nav>
          </div>

          {/* Right Area: Search, Admin Button & Cart Pill */}
          <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4">
            
            {/* Desktop Search Field - Clean Pill */}
            <div className="hidden sm:flex items-center relative w-48 md:w-56 lg:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                placeholder="Search medicine, salt..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyPress}
                className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-teal-500 transition-all outline-none"
                id="header-search-input"
              />
            </div>

            {/* Admin Management Trigger Button */}
            <button
              onClick={handleAdminClick}
              className={`flex items-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                isAdminLoggedIn
                  ? 'bg-slate-900 text-teal-300 border-slate-700 hover:bg-slate-800 shadow-2xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-slate-100 hover:border-slate-300'
              }`}
              id="header-admin-btn"
              title={isAdminLoggedIn ? 'Open Admin Control Portal' : 'Admin Login (Manage Catalogue & Photos)'}
            >
              {isAdminLoggedIn ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                  <span className="hidden sm:inline">Admin Portal</span>
                  <span className="sm:hidden">Admin</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5 text-slate-500" />
                  <span className="hidden sm:inline">Admin Login</span>
                  <span className="sm:hidden">Admin</span>
                </>
              )}
            </button>

            {/* Mobile Search Toggle */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="sm:hidden p-2 text-slate-600 hover:text-teal-600 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart Pill */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-1.5 sm:gap-2 cursor-pointer bg-teal-50 hover:bg-teal-100/70 px-3 sm:px-4 py-2 rounded-full border border-teal-100 transition-all min-h-[40px]"
              id="header-cart-icon-btn"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-4 h-4 text-teal-700 shrink-0" />
              <span className="text-teal-700 text-xs sm:text-sm font-semibold hidden min-[360px]:inline">
                Cart
              </span>
              <div className="w-5 h-5 bg-teal-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full shrink-0">
                {totalItems > 99 ? '99+' : totalItems}
              </div>
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-teal-600 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar Dropdown */}
        {isSearchOpen && (
          <div className="sm:hidden py-3 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                placeholder="Search medicine, brand or salt..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    onSearchSubmit(searchQuery);
                    setIsSearchOpen(false);
                  }
                }}
                autoFocus
                className="w-full pl-10 pr-12 py-2 bg-slate-100 border-none rounded-full text-sm text-slate-800 focus:ring-2 focus:ring-teal-500 outline-none"
              />
              <button
                onClick={() => {
                  onSearchSubmit(searchQuery);
                  setIsSearchOpen(false);
                }}
                className="absolute right-2 px-3 py-1 text-xs bg-teal-600 hover:bg-teal-700 text-white rounded-full font-medium"
              >
                Go
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in fade-in duration-150">
          
          {/* Mobile Admin Link Button */}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              handleAdminClick();
            }}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-sm font-semibold transition-colors ${
              isAdminLoggedIn
                ? 'bg-slate-900 text-teal-300'
                : 'bg-slate-50 text-slate-800 hover:bg-teal-50 hover:text-teal-700'
            }`}
          >
            <div className="flex items-center gap-3">
              <KeyRound className={`w-4 h-4 ${isAdminLoggedIn ? 'text-teal-400' : 'text-teal-600'}`} />
              <span>{isAdminLoggedIn ? 'Admin Portal (Active)' : 'Admin Login & Management'}</span>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={() => {
              onNavigate('catalogue');
              setMobileMenuOpen(false);
            }}
            className="w-full flex items-center justify-between p-3 rounded-xl text-sm font-semibold text-slate-800 hover:bg-teal-50 hover:text-teal-700"
          >
            <div className="flex items-center gap-3">
              <Pill className="w-4 h-4 text-teal-600" />
              <span>All Medicines Catalogue</span>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
              setTimeout(() => {
                const el = document.getElementById('categories-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="w-full flex items-center justify-between p-3 rounded-xl text-sm font-semibold text-slate-800 hover:bg-teal-50 hover:text-teal-700"
          >
            <div className="flex items-center gap-3">
              <Layers className="w-4 h-4 text-teal-600" />
              <span>Health Categories</span>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
              setTimeout(() => {
                const el = document.getElementById('about-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="w-full flex items-center justify-between p-3 rounded-xl text-sm font-semibold text-slate-800 hover:bg-teal-50 hover:text-teal-700"
          >
            <div className="flex items-center gap-3">
              <Info className="w-4 h-4 text-teal-600" />
              <span>About New Pharma World</span>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
              setTimeout(() => {
                const el = document.getElementById('contact-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="w-full flex items-center justify-between p-3 rounded-xl text-sm font-semibold text-slate-800 hover:bg-teal-50 hover:text-teal-700"
          >
            <div className="flex items-center gap-3">
              <PhoneCall className="w-4 h-4 text-teal-600" />
              <span>Contact & Inquiries</span>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </button>

          <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
            <a
              href="tel:9445209922"
              className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              id="mobile-menu-dial-link"
            >
              <PhoneCall className="w-3.5 h-3.5 text-teal-600" />
              <span>Call 9445209922</span>
            </a>

            <a
              href={`https://wa.me/919445209922?text=${encodeURIComponent('Hello New Pharma World, I would like to inquire about pharmaceutical medicines.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
              id="mobile-menu-whatsapp-link"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setIsCartOpen(true);
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 px-4 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>View Cart ({totalItems} items · {formatCurrency(subtotal)})</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
