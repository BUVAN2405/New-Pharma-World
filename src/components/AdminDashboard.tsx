import React, { useState, useMemo } from 'react';
import { 
  X, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Layers, 
  RotateCcw, 
  LogOut, 
  Package, 
  ShieldCheck, 
  KeyRound
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { Medicine } from '../types';
import { MedicineImage } from './MedicineImage';
import { MedicineFormModal } from './MedicineFormModal';
import { AdminSecurityModal } from './AdminSecurityModal';
import { calculateDiscount } from '../utils/formatters';

export const AdminDashboard: React.FC = () => {
  const {
    isAdminLoggedIn,
    isAdminDashboardOpen,
    closeAdminDashboard,
    adminUsername,
    logout,
    medicines,
    updateMedicine,
    addMedicine,
    deleteMedicine,
    toggleStockStatus,
    updateStockQuantity,
    quickAdjustStock,
    resetToDefaultDataset,
    editingMedicine,
    openEditModal,
    closeEditModal,
    isAddModalOpen,
    openAddModal,
    closeAddModal,
  } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);
  const [stockEditMap, setStockEditMap] = useState<Record<number, string>>({});

  // Derived categories
  const categoriesList = useMemo(() => {
    const set = new Set<string>();
    medicines.forEach((m) => set.add(m.category));
    return Array.from(set);
  }, [medicines]);

  // Filtered medicines
  const filteredMedicines = useMemo(() => {
    return medicines.filter((m) => {
      const matchCat = selectedCategory === 'all' || m.category.toLowerCase() === selectedCategory.toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        m.productName.toLowerCase().includes(q) ||
        m.brandName.toLowerCase().includes(q) ||
        m.salt.toLowerCase().includes(q) ||
        (m.dosageForm && m.dosageForm.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [medicines, selectedCategory, searchQuery]);

  // Summary Metrics
  const metrics = useMemo(() => {
    const total = medicines.length;
    const inStock = medicines.filter((m) => m.inStock && (m.stockQuantity ?? 0) > 0).length;
    const outOfStock = medicines.filter((m) => !m.inStock || (m.stockQuantity ?? 0) <= 0).length;
    const lowStock = medicines.filter((m) => m.inStock && (m.stockQuantity ?? 0) > 0 && (m.stockQuantity ?? 0) <= 10).length;
    const totalStockUnits = medicines.reduce((sum, m) => sum + (m.stockQuantity ?? (m.inStock ? 45 : 0)), 0);
    const categoriesCount = categoriesList.length;
    return { total, inStock, outOfStock, lowStock, totalStockUnits, categoriesCount };
  }, [medicines, categoriesList]);

  // Enforce auth check
  if (!isAdminLoggedIn || !isAdminDashboardOpen) return null;

  const handleSaveEdit = (data: Omit<Medicine, 'id'>) => {
    if (editingMedicine) {
      updateMedicine(editingMedicine.id, data);
    }
  };

  const handleSaveAdd = (data: Omit<Medicine, 'id'>) => {
    addMedicine(data);
  };

  const handleExecuteDelete = (id: number) => {
    deleteMedicine(id);
    setDeleteConfirmId(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex flex-col justify-start">
      <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
        
        {/* TOP ADMIN HEADER BAR */}
        <header className="sticky top-0 z-40 bg-slate-900 text-white border-b border-slate-800 shadow-md">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-400 font-bold shrink-0">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="text-sm sm:text-base font-extrabold tracking-tight text-white truncate">
                    NEW PHARMA <span className="text-teal-400">WORLD</span>
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold bg-teal-500/20 text-teal-300 px-1.5 sm:px-2 py-0.5 rounded border border-teal-400/30 uppercase tracking-wider font-mono shrink-0">
                    ADMIN
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 hidden sm:inline truncate block max-w-xs">
                  Logged in as: <strong className="text-slate-200">{adminUsername || 'admin'}</strong>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                onClick={() => setIsSecurityModalOpen(true)}
                className="bg-slate-800 hover:bg-slate-700 text-teal-300 hover:text-white px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 border border-slate-700 cursor-pointer min-h-[36px]"
                title="Change Admin Email ID & Password"
                id="admin-security-settings-btn"
              >
                <KeyRound className="w-3.5 h-3.5 text-teal-400" />
                <span className="hidden md:inline">Credentials & Security</span>
              </button>

              <button
                onClick={logout}
                className="bg-slate-800 hover:bg-rose-900/50 text-slate-300 hover:text-rose-200 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-all border border-slate-700 cursor-pointer flex items-center gap-1 min-h-[36px]"
                title="Safely end admin session"
                id="admin-logout-btn"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>

              <button
                onClick={closeAdminDashboard}
                className="w-9 h-9 rounded-xl bg-teal-600 hover:bg-teal-500 text-white flex items-center justify-center transition-colors cursor-pointer ml-1 shrink-0"
                title="Exit to customer catalogue"
                id="admin-close-portal-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* MAIN BODY DASHBOARD */}
        <main className="max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-6 flex-1 space-y-5 sm:space-y-6">
          
          {/* TOP SUMMARY STATS & ACTION CONTROLS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Products</div>
              <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1 font-mono">{metrics.total}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">{metrics.categoriesCount} categories</div>
            </div>

            <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">In Stock Available</div>
              <div className="text-xl sm:text-2xl font-black text-emerald-600 mt-1 font-mono">{metrics.inStock}</div>
              <div className="text-[11px] text-emerald-700 mt-0.5">{metrics.totalStockUnits} total units stored</div>
            </div>

            <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-[11px] font-bold text-amber-700 uppercase tracking-wider">Low Stock (≤10)</div>
              <div className="text-xl sm:text-2xl font-black text-amber-600 mt-1 font-mono">{metrics.lowStock}</div>
              <div className="text-[11px] text-amber-700 mt-0.5">Restock recommended</div>
            </div>

            <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-[11px] font-bold text-rose-700 uppercase tracking-wider">Out of Stock (0)</div>
              <div className="text-xl sm:text-2xl font-black text-rose-600 mt-1 font-mono">{metrics.outOfStock}</div>
              <div className="text-[11px] text-rose-700 mt-0.5">Requires inventory entry</div>
            </div>
          </div>

          {/* ACTION TOOLBAR & SEARCH FILTER */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-lg">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products by brand, salt, dosage form..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 font-medium text-slate-800"
                id="admin-search-input"
              />
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={openAddModal}
                className="bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer min-h-[40px]"
                id="admin-add-medicine-btn"
              >
                <Plus className="w-4 h-4" />
                <span>Add Medicine</span>
              </button>

              <button
                onClick={() => {
                  if (window.confirm('Reset all medicine stock and listings back to default pharmaceutical catalog?')) {
                    resetToDefaultDataset();
                  }
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border border-slate-200 flex items-center gap-1.5 cursor-pointer min-h-[40px]"
                title="Reset catalogue to default test stock"
                id="admin-reset-dataset-btn"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden sm:inline">Reset Stock</span>
              </button>
            </div>
          </div>

          {/* CATEGORY FILTER PILLS */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1 shrink-0 flex items-center gap-1">
              <Layers className="w-3 h-3" />
              Category:
            </span>
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              All Categories ({medicines.length})
            </button>
            {categoriesList.map((cat) => {
              const count = medicines.filter((m) => m.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-teal-700 text-white shadow-xs'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* MEDICINES INVENTORY CONTAINER */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Live Medicine Inventory & Price Management
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Showing {filteredMedicines.length} medicine records. Adjust stock levels with instant updates.
                </p>
              </div>

              <button
                onClick={openAddModal}
                className="bg-teal-600 hover:bg-teal-700 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                id="admin-add-medicine-table-btn"
              >
                <Plus className="w-4 h-4" />
                <span>Add Medicine</span>
              </button>
            </div>

            {filteredMedicines.length === 0 ? (
              <div className="p-12 text-center">
                <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h4 className="text-base font-bold text-slate-700">No medicines found</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Try adjusting your search criteria or select a different category tab.
                </p>
              </div>
            ) : (
              <>
                {/* 1. MOBILE RESPONSIVE CARD VIEW (for screens < 768px) */}
                <div className="md:hidden divide-y divide-slate-100">
                  {filteredMedicines.map((med) => {
                    const discount = calculateDiscount(med.mrp, med.rate);
                    const currentStock = typeof med.stockQuantity === 'number' ? med.stockQuantity : (med.inStock ? 45 : 0);
                    const isLocalEditing = stockEditMap[med.id] !== undefined;
                    const editVal = isLocalEditing ? stockEditMap[med.id] : currentStock.toString();

                    return (
                      <div key={med.id} className="p-4 space-y-3 bg-white hover:bg-slate-50/50 transition-colors">
                        {/* Header Row: Thumbnail + Product Name & Pricing */}
                        <div className="flex items-start gap-3">
                          <div className="w-14 h-14 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-slate-100 flex items-center justify-center">
                            <MedicineImage
                              medicine={med}
                              size="sm"
                              showBadge={false}
                              className="w-full h-full"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-1">
                              <h4 className="font-extrabold text-slate-900 text-sm leading-snug">
                                {med.productName}
                              </h4>
                              <span className="text-xs font-extrabold text-slate-900 shrink-0">
                                ₹{med.rate.toFixed(2)}
                              </span>
                            </div>
                            <p className="text-xs font-semibold text-teal-700 truncate mt-0.5">
                              {med.salt}
                            </p>
                            <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500">
                              <span>Mfg: {med.brandName}</span>
                              <span>&bull;</span>
                              <span className="line-through text-slate-400">₹{med.mrp.toFixed(2)}</span>
                              {discount.discountPercentage > 0 && (
                                <span className="font-bold text-emerald-600">{discount.discountPercentage}% OFF</span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Stock Controls Stepper */}
                        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-slate-700">Stock:</span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => quickAdjustStock(med.id, -5)}
                                className="w-7 h-7 rounded bg-white hover:bg-slate-200 text-slate-700 text-[11px] font-bold flex items-center justify-center border border-slate-200 cursor-pointer"
                              >
                                -5
                              </button>
                              <button
                                type="button"
                                onClick={() => quickAdjustStock(med.id, -1)}
                                className="w-7 h-7 rounded bg-white hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center border border-slate-200 cursor-pointer"
                              >
                                -1
                              </button>
                              <input
                                type="number"
                                min="0"
                                value={editVal}
                                onChange={(e) => setStockEditMap((prev) => ({ ...prev, [med.id]: e.target.value }))}
                                onBlur={() => {
                                  const parsed = parseInt(editVal, 10);
                                  updateStockQuantity(med.id, isNaN(parsed) ? 0 : Math.max(0, parsed));
                                  setStockEditMap((prev) => {
                                    const copy = { ...prev };
                                    delete copy[med.id];
                                    return copy;
                                  });
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    const parsed = parseInt(editVal, 10);
                                    updateStockQuantity(med.id, isNaN(parsed) ? 0 : Math.max(0, parsed));
                                    setStockEditMap((prev) => {
                                      const copy = { ...prev };
                                      delete copy[med.id];
                                      return copy;
                                    });
                                  }
                                }}
                                className="w-14 px-1.5 py-1 text-center font-extrabold text-xs bg-white border border-slate-300 rounded-lg text-slate-900"
                              />
                              <button
                                type="button"
                                onClick={() => quickAdjustStock(med.id, 1)}
                                className="w-7 h-7 rounded bg-white hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center border border-slate-200 cursor-pointer"
                              >
                                +1
                              </button>
                              <button
                                type="button"
                                onClick={() => quickAdjustStock(med.id, 5)}
                                className="w-7 h-7 rounded bg-teal-50 hover:bg-teal-100 text-teal-700 text-[11px] font-bold flex items-center justify-center border border-teal-200 cursor-pointer"
                              >
                                +5
                              </button>
                            </div>
                          </div>

                          {/* In Stock toggle button */}
                          <button
                            onClick={() => toggleStockStatus(med.id)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
                              med.inStock && currentStock > 0
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {med.inStock && currentStock > 0 ? `${currentStock} In Stock` : 'Out of Stock'}
                          </button>
                        </div>

                        {/* Bottom Actions Row */}
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                            {med.category}
                          </span>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => openEditModal(med)}
                              className="px-3 py-1.5 rounded-lg text-teal-700 bg-teal-50 border border-teal-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>

                            {deleteConfirmId === med.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => handleExecuteDelete(med.id)}
                                  className="px-2.5 py-1 bg-red-600 text-white rounded text-xs font-bold cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  onClick={() => setDeleteConfirmId(null)}
                                  className="px-2 py-1 bg-slate-200 text-slate-700 rounded text-xs cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setDeleteConfirmId(med.id)}
                                className="p-1.5 rounded-lg text-rose-600 bg-rose-50 border border-rose-200 cursor-pointer"
                                title="Delete medicine"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 2. DESKTOP & TABLET DATA TABLE (for screens ≥ 768px) */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-100/70 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        <th className="py-3 px-4 w-16">Visual</th>
                        <th className="py-3 px-4">Product Name & Brand</th>
                        <th className="py-3 px-4">Active Salt / Strength</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4 text-right">MRP (₹)</th>
                        <th className="py-3 px-4 text-right">Rate (₹)</th>
                        <th className="py-3 px-4 text-center">Live Stock (Units)</th>
                        <th className="py-3 px-4 text-center">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredMedicines.map((med) => {
                        const discount = calculateDiscount(med.mrp, med.rate);
                        const currentStock = typeof med.stockQuantity === 'number' ? med.stockQuantity : (med.inStock ? 45 : 0);
                        const isLocalEditing = stockEditMap[med.id] !== undefined;
                        const editVal = isLocalEditing ? stockEditMap[med.id] : currentStock.toString();

                        return (
                          <tr
                            key={med.id}
                            className="hover:bg-slate-50/80 transition-colors group"
                          >
                            {/* Image Thumbnail */}
                            <td className="py-3 px-4">
                              <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-slate-100 flex items-center justify-center">
                                <MedicineImage
                                  medicine={med}
                                  size="sm"
                                  showBadge={false}
                                  className="w-full h-full"
                                />
                              </div>
                            </td>

                            {/* Product & Brand */}
                            <td className="py-3 px-4">
                              <div className="font-extrabold text-slate-900 text-sm group-hover:text-teal-700 transition-colors">
                                {med.productName}
                              </div>
                              <div className="text-xs font-semibold text-slate-500 mt-0.5">
                                Mfg: {med.brandName}
                              </div>
                              {med.requiresPrescription && (
                                <span className="inline-block mt-1 text-[9px] font-bold text-red-700 bg-red-50 border border-red-200 px-1.5 py-0.2 rounded font-mono">
                                  Rx Required
                                </span>
                              )}
                            </td>

                            {/* Salt & Strength */}
                            <td className="py-3 px-4">
                              <div className="font-bold text-teal-700 text-xs">
                                {med.salt}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5 font-medium">
                                {med.strength || med.dosageForm}
                              </div>
                              {med.packSize && (
                                <span className="text-[10px] text-slate-400 block">
                                  {med.packSize}
                                </span>
                              )}
                            </td>

                            {/* Category */}
                            <td className="py-3 px-4">
                              <span className="inline-block text-[11px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200">
                                {med.category}
                              </span>
                            </td>

                            {/* MRP */}
                            <td className="py-3 px-4 text-right font-medium text-slate-400 line-through">
                              ₹{med.mrp.toFixed(2)}
                            </td>

                            {/* Rate */}
                            <td className="py-3 px-4 text-right">
                              <div className="font-extrabold text-slate-900 text-sm">
                                ₹{med.rate.toFixed(2)}
                              </div>
                              {discount.discountPercentage > 0 && (
                                <span className="text-[10px] font-bold text-emerald-600">
                                  {discount.discountPercentage}% OFF
                                </span>
                              )}
                            </td>

                            {/* Live Stock Units & Instant Admin Modifier */}
                            <td className="py-3 px-4">
                              <div className="flex flex-col items-center gap-1.5 min-w-[140px]">
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => quickAdjustStock(med.id, -5)}
                                    className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold flex items-center justify-center transition-colors cursor-pointer"
                                    title="Quick decrease by 5 units"
                                  >
                                    -5
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => quickAdjustStock(med.id, -1)}
                                    className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center transition-colors cursor-pointer"
                                    title="Quick decrease by 1 unit"
                                  >
                                    -1
                                  </button>
                                  <input
                                    type="number"
                                    min="0"
                                    value={editVal}
                                    onChange={(e) => {
                                      setStockEditMap((prev) => ({
                                        ...prev,
                                        [med.id]: e.target.value,
                                      }));
                                    }}
                                    onBlur={() => {
                                      const parsed = parseInt(editVal, 10);
                                      const finalQty = isNaN(parsed) ? 0 : Math.max(0, parsed);
                                      updateStockQuantity(med.id, finalQty);
                                      setStockEditMap((prev) => {
                                        const copy = { ...prev };
                                        delete copy[med.id];
                                        return copy;
                                      });
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') {
                                        const parsed = parseInt(editVal, 10);
                                        const finalQty = isNaN(parsed) ? 0 : Math.max(0, parsed);
                                        updateStockQuantity(med.id, finalQty);
                                        setStockEditMap((prev) => {
                                          const copy = { ...prev };
                                          delete copy[med.id];
                                          return copy;
                                        });
                                      }
                                    }}
                                    className="w-16 px-1.5 py-1 text-center font-extrabold text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-900 shadow-2xs"
                                    title="Type new stock quantity and press Enter"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => quickAdjustStock(med.id, 1)}
                                    className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center transition-colors cursor-pointer"
                                    title="Quick increase by 1 unit"
                                  >
                                    +1
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => quickAdjustStock(med.id, 5)}
                                    className="w-6 h-6 rounded bg-teal-50 hover:bg-teal-100 text-teal-700 text-[10px] font-bold flex items-center justify-center transition-colors cursor-pointer border border-teal-200"
                                    title="Quick increase by 5 units"
                                  >
                                    +5
                                  </button>
                                </div>

                                {/* Mini helper indicator */}
                                <span className="text-[10px] font-semibold">
                                  {currentStock <= 0 ? (
                                    <span className="text-rose-600 font-bold">0 units (Out of Stock)</span>
                                  ) : currentStock <= 10 ? (
                                    <span className="text-amber-600 font-bold">{currentStock} units (Low Stock)</span>
                                  ) : (
                                    <span className="text-emerald-700">{currentStock} units available</span>
                                  )}
                                </span>
                              </div>
                            </td>

                            {/* In Stock Toggle */}
                            <td className="py-3 px-4 text-center">
                              <button
                                onClick={() => toggleStockStatus(med.id)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                                  med.inStock && currentStock > 0
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                                    : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                                }`}
                                title="Click to toggle in-stock status"
                              >
                                <span className={`w-1.5 h-1.5 rounded-full ${med.inStock && currentStock > 0 ? 'bg-emerald-600' : 'bg-rose-600'}`} />
                                <span>{med.inStock && currentStock > 0 ? 'In Stock' : 'Out of Stock'}</span>
                              </button>
                            </td>

                            {/* Actions: Edit / Delete */}
                            <td className="py-3 px-4 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => openEditModal(med)}
                                  className="p-1.5 rounded-lg text-teal-700 hover:text-teal-800 bg-teal-50 hover:bg-teal-100 transition-colors border border-teal-200/60 cursor-pointer"
                                  title="Edit medicine details and images"
                                  id={`edit-med-${med.id}-btn`}
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>

                                {deleteConfirmId === med.id ? (
                                  <div className="flex items-center gap-1">
                                    <button
                                      onClick={() => handleExecuteDelete(med.id)}
                                      className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-[10px] font-bold cursor-pointer"
                                    >
                                      Confirm
                                    </button>
                                    <button
                                      onClick={() => setDeleteConfirmId(null)}
                                      className="px-2 py-1 bg-slate-200 text-slate-700 rounded text-[10px] cursor-pointer"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => setDeleteConfirmId(med.id)}
                                    className="p-1.5 rounded-lg text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 transition-colors border border-red-200/60 cursor-pointer"
                                    title="Delete medicine from catalogue"
                                    id={`delete-med-${med.id}-btn`}
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </main>
      </div>

      {/* EDIT MEDICINE MODAL */}
      {editingMedicine && (
        <MedicineFormModal
          isOpen={!!editingMedicine}
          onClose={closeEditModal}
          onSave={handleSaveEdit}
          initialData={editingMedicine}
          mode="edit"
        />
      )}

      {/* ADD NEW MEDICINE MODAL */}
      {isAddModalOpen && (
        <MedicineFormModal
          isOpen={isAddModalOpen}
          onClose={closeAddModal}
          onSave={handleSaveAdd}
          initialData={null}
          mode="add"
        />
      )}

      {/* ADMIN SECURITY & CREDENTIALS MODAL */}
      <AdminSecurityModal
        isOpen={isSecurityModalOpen}
        onClose={() => setIsSecurityModalOpen(false)}
      />
    </div>
  );
};
