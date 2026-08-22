import React, { useState, useMemo } from 'react';
import { 
  X, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Layers, 
  CheckCircle2, 
  AlertCircle, 
  RotateCcw, 
  LogOut, 
  Package, 
  ShieldCheck, 
  Pill, 
  Filter, 
  Sparkles,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { Medicine } from '../types';
import { MedicineImage } from './MedicineImage';
import { MedicineFormModal } from './MedicineFormModal';
import { formatCurrency, calculateDiscount } from '../utils/formatters';

export const AdminDashboard: React.FC = () => {
  const {
    isAdminDashboardOpen,
    closeAdminDashboard,
    adminUsername,
    logout,
    medicines,
    updateMedicine,
    addMedicine,
    deleteMedicine,
    toggleStockStatus,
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
    const inStock = medicines.filter((m) => m.inStock).length;
    const outOfStock = total - inStock;
    const categoriesCount = categoriesList.length;
    return { total, inStock, outOfStock, categoriesCount };
  }, [medicines, categoriesList]);

  if (!isAdminDashboardOpen) return null;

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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-400 font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold tracking-tight text-white font-['Outfit',sans-serif]">
                    NEW PHARMA <span className="text-teal-400">WORLD</span>
                  </span>
                  <span className="text-[10px] font-bold bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded border border-teal-400/30 uppercase tracking-widest font-mono">
                    ADMIN PORTAL
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 hidden sm:inline">
                  Logged in as: <strong className="text-slate-200">{adminUsername || 'admin'}</strong>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={openAddModal}
                className="bg-teal-600 hover:bg-teal-500 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                id="admin-add-medicine-top-btn"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add New Medicine</span>
                <span className="sm:hidden">Add</span>
              </button>

              <button
                onClick={logout}
                className="bg-slate-800 hover:bg-red-950/60 hover:text-red-300 text-slate-300 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 border border-slate-700 cursor-pointer"
                title="Logout Admin"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>

              <button
                onClick={closeAdminDashboard}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
                title="Close Admin Portal & Return to Store"
                id="close-admin-dashboard-btn"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* MAIN BODY CONTAINER */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full space-y-6">
          
          {/* 1. KPI SUMMARY CARDS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 mb-1">
                <span className="text-xs font-bold uppercase tracking-wider">Total Products</span>
                <Package className="w-4 h-4 text-teal-600" />
              </div>
              <div className="text-2xl font-black text-slate-900">{metrics.total}</div>
              <span className="text-[11px] text-slate-400">Registered medicines</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 mb-1">
                <span className="text-xs font-bold uppercase tracking-wider">In Stock</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl font-black text-emerald-600">{metrics.inStock}</div>
              <span className="text-[11px] text-slate-400">Active in catalogue</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 mb-1">
                <span className="text-xs font-bold uppercase tracking-wider">Out of Stock</span>
                <AlertCircle className="w-4 h-4 text-amber-600" />
              </div>
              <div className="text-2xl font-black text-amber-600">{metrics.outOfStock}</div>
              <span className="text-[11px] text-slate-400">Marked unavailable</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 mb-1">
                <span className="text-xs font-bold uppercase tracking-wider">Categories</span>
                <Layers className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-2xl font-black text-blue-600">{metrics.categoriesCount}</div>
              <span className="text-[11px] text-slate-400">Therapeutic divisions</span>
            </div>
          </div>

          {/* 2. ACTIONS & FILTERS BAR */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
            
            {/* Search Box */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by medicine name, brand, or active salt..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 text-slate-800"
                id="admin-search-medicines-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Category Filter Pills & Add Button */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0 max-w-full">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  All ({medicines.length})
                </button>
                {categoriesList.map((cat) => {
                  const count = medicines.filter((m) => m.category === cat).length;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                        selectedCategory === cat
                          ? 'bg-teal-700 text-white shadow-2xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Reset Dataset to Default */}
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to reset all medicine edits and restore the factory clinical dataset?')) {
                    resetToDefaultDataset();
                  }
                }}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer ml-auto"
                title="Reset catalogue to default items"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset Catalogue</span>
              </button>
            </div>
          </div>

          {/* 3. MEDICINE INVENTORY TABLE */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Medicine Catalogue Directory ({filteredMedicines.length} items)
                </h3>
                <p className="text-xs text-slate-500">
                  Click on any medicine to update packaging photos, rates, salt formulations, and active inventory status.
                </p>
              </div>

              <button
                onClick={openAddModal}
                className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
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
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-100/70 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="py-3 px-4 w-16">Visual</th>
                      <th className="py-3 px-4">Product Name & Brand</th>
                      <th className="py-3 px-4">Active Salt / Strength</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4 text-right">MRP (₹)</th>
                      <th className="py-3 px-4 text-right">Rate (₹)</th>
                      <th className="py-3 px-4 text-center">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredMedicines.map((med) => {
                      const discount = calculateDiscount(med.mrp, med.rate);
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

                          {/* In Stock Toggle */}
                          <td className="py-3 px-4 text-center">
                            <button
                              onClick={() => toggleStockStatus(med.id)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                                med.inStock
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                                  : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                              }`}
                              title="Click to toggle in-stock status"
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${med.inStock ? 'bg-emerald-600' : 'bg-amber-600'}`} />
                              <span>{med.inStock ? 'In Stock' : 'Out of Stock'}</span>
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
    </div>
  );
};
