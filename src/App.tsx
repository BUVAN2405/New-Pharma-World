import React, { useState, useMemo } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { FeaturedMedicines } from './components/FeaturedMedicines';
import { BrowseBySalt } from './components/BrowseBySalt';
import { WhyChooseUs } from './components/WhyChooseUs';
import { SimpleSteps } from './components/SimpleSteps';
import { CatalogueCTA } from './components/CatalogueCTA';
import { MedicineCatalogue } from './components/MedicineCatalogue';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { CartDrawer } from './components/CartDrawer';
import { DemoCheckout } from './components/DemoCheckout';
import { DemoOrderConfirmation } from './components/DemoOrderConfirmation';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { WhatsAppButton } from './components/WhatsAppButton';
import { MEDICINES_DATASET } from './data/medicines';
import { Medicine, FilterState, DemoOrder, ToastMessage } from './types';
import { 
  getCategoriesWithStats, 
  getUniqueSaltsWithCount, 
  getPriceRange 
} from './utils/formatters';

interface AppContentProps {
  onShowToast: (type: 'success' | 'info' | 'remove', title: string, message: string) => void;
}

export function AppContent({ onShowToast }: AppContentProps) {
  const [currentView, setCurrentView] = useState<'home' | 'catalogue' | 'checkout' | 'confirmation'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Medicine | null>(null);
  const [lastOrder, setLastOrder] = useState<DemoOrder | null>(null);

  // Calculate master metadata
  const priceBounds = useMemo(() => getPriceRange(MEDICINES_DATASET), []);
  const categoryStats = useMemo(() => getCategoriesWithStats(MEDICINES_DATASET), []);
  const saltStats = useMemo(() => getUniqueSaltsWithCount(MEDICINES_DATASET), []);

  // Central filter state for catalogue
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    searchQuery: '',
    selectedSalts: [],
    selectedBrands: [],
    minPrice: priceBounds.min,
    maxPrice: priceBounds.max,
    inStockOnly: false,
    sortBy: 'featured',
  });

  const handleFilterChange = (updated: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  };

  const handleResetFilters = () => {
    setFilters({
      category: 'all',
      searchQuery: '',
      selectedSalts: [],
      selectedBrands: [],
      minPrice: priceBounds.min,
      maxPrice: priceBounds.max,
      inStockOnly: false,
      sortBy: 'featured',
    });
  };

  const handleSearchFromHeader = (query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
    setCurrentView('catalogue');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (categoryName: string) => {
    setFilters((prev) => ({ ...prev, category: categoryName }));
    setCurrentView('catalogue');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSalt = (saltName: string) => {
    setFilters((prev) => ({
      ...prev,
      category: 'all',
      selectedSalts: [saltName],
      searchQuery: '',
    }));
    setCurrentView('catalogue');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (
    view: 'home' | 'catalogue' | 'checkout',
    category?: string,
    searchQuery?: string
  ) => {
    if (category) {
      setFilters((prev) => ({ ...prev, category }));
    }
    if (searchQuery !== undefined) {
      setFilters((prev) => ({ ...prev, searchQuery }));
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderGenerated = (order: DemoOrder) => {
    setLastOrder(order);
    setCurrentView('confirmation');
    onShowToast('success', 'Order Confirmed', `Invoice #${order.orderId} generated successfully.`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFA] text-slate-800 overflow-x-hidden">
      
      {/* Sticky Global Navigation */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onSearchSubmit={handleSearchFromHeader}
        searchQuery={filters.searchQuery}
        setSearchQuery={(q) => setFilters((prev) => ({ ...prev, searchQuery: q }))}
      />

      {/* Main View Router */}
      <div className="flex-1">
        {currentView === 'home' && (
          <main>
            {/* 1. Minimalist Hero Section */}
            <Hero
              onSearch={handleSearchFromHeader}
              onBrowseMedicines={() => handleNavigate('catalogue')}
              onBrowseCategories={() => {
                const el = document.getElementById('categories-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* 2. Health Categories (2-column desktop grid) */}
            <CategoryGrid
              categories={categoryStats}
              onSelectCategory={handleSelectCategory}
              onViewAll={() => handleNavigate('catalogue')}
            />

            {/* 3. Featured Medicines */}
            <FeaturedMedicines
              medicines={MEDICINES_DATASET}
              onSelectProduct={(med) => setSelectedProduct(med)}
              onViewAll={() => handleNavigate('catalogue')}
            />

            {/* 4. Browse by Salt / Active Ingredient */}
            <BrowseBySalt
              salts={saltStats}
              onSelectSalt={handleSelectSalt}
              onViewAllSalts={() => handleNavigate('catalogue')}
            />

            {/* 5. Why Choose Us (4 Service Pillars) */}
            <WhyChooseUs />

            {/* 6. Simple 3-Step Process */}
            <SimpleSteps
              onStartDiscovery={() => handleNavigate('catalogue')}
            />

            {/* 7. Bottom Catalogue CTA */}
            <CatalogueCTA
              onBrowse={() => handleNavigate('catalogue')}
            />
          </main>
        )}

        {currentView === 'catalogue' && (
          <MedicineCatalogue
            medicines={MEDICINES_DATASET}
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
            onSelectProduct={(med) => setSelectedProduct(med)}
          />
        )}

        {currentView === 'checkout' && (
          <DemoCheckout
            onBackToCatalogue={() => handleNavigate('catalogue')}
            onOrderGenerated={handleOrderGenerated}
          />
        )}

        {currentView === 'confirmation' && lastOrder && (
          <DemoOrderConfirmation
            order={lastOrder}
            onContinueShopping={() => handleNavigate('catalogue')}
          />
        )}
      </div>

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        onProceedToCheckout={() => handleNavigate('checkout')}
        onBrowseCatalogue={() => handleNavigate('catalogue')}
      />

      {/* Product Details Modal */}
      {selectedProduct && (
        <ProductDetailsModal
          medicine={selectedProduct}
          allMedicines={MEDICINES_DATASET}
          onClose={() => setSelectedProduct(null)}
          onSelectAlternative={(altMed) => setSelectedProduct(altMed)}
        />
      )}

      {/* Global Footer with Medical Safety Disclaimer */}
      <Footer
        categories={categoryStats}
        onSelectCategory={handleSelectCategory}
        onBrowseMedicines={() => handleNavigate('catalogue')}
      />

      {/* Floating WhatsApp & Direct Dial Support Widget */}
      <WhatsAppButton />

    </div>
  );
}

export default function App() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const handleToast = (type: 'success' | 'info' | 'remove', title: string, message: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <CartProvider onToast={handleToast}>
      <AppContent onShowToast={handleToast} />
      <Toast toasts={toasts} onDismiss={handleDismissToast} />
    </CartProvider>
  );
}

