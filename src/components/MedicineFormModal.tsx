import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Upload, 
  Image as ImageIcon, 
  ShieldCheck, 
  Pill, 
  Check, 
  AlertCircle, 
  Sparkles, 
  DollarSign, 
  Link as LinkIcon, 
  FileText, 
  Thermometer,
  Layers,
  Building2,
  Trash2
} from 'lucide-react';
import { Medicine } from '../types';
import { MedicineImage } from './MedicineImage';
import { calculateDiscount, formatCurrency } from '../utils/formatters';

interface MedicineFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Omit<Medicine, 'id'>) => void;
  initialData?: Medicine | null;
  mode: 'add' | 'edit';
}

const CATEGORY_OPTIONS = [
  'Cardiology & Critical Care',
  'Anti-Infective',
  'Transplant',
  'General Medicine',
];

const DOSAGE_FORM_OPTIONS = [
  'Injection PFS',
  'Vial',
  'Tablet',
  'Capsule',
  'Infusion Bottle',
  'Ampoule',
  'Suspension',
  'Syrup',
  'Lyophilized Injection',
  'Oral Solution'
];

export const MedicineFormModal: React.FC<MedicineFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  mode,
}) => {
  const [formData, setFormData] = useState<Omit<Medicine, 'id'>>({
    productName: '',
    brandName: '',
    salt: '',
    category: 'Cardiology & Critical Care',
    mrp: 500,
    rate: 450,
    stockQuantity: 50,
    dosageForm: 'Injection PFS',
    strength: '40mg / 0.4ml',
    packSize: '1 Pre-Filled Syringe',
    requiresPrescription: true,
    inStock: true,
    neutralDescription: '',
    storage: 'Store below 25°C. Protect from moisture and direct light.',
    imageUrl: '',
  });

  const [customCategory, setCustomCategory] = useState('');
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [imageType, setImageType] = useState<'svg' | 'url' | 'upload'>('svg');
  const [urlInput, setUrlInput] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync form when initialData changes
  useEffect(() => {
    setFormError(null);
    if (initialData && mode === 'edit') {
      const stockQty = typeof initialData.stockQuantity === 'number' 
        ? initialData.stockQuantity 
        : (initialData.inStock !== false ? 50 : 0);

      setFormData({
        productName: initialData.productName,
        brandName: initialData.brandName,
        salt: initialData.salt,
        category: initialData.category,
        mrp: initialData.mrp,
        rate: initialData.rate,
        stockQuantity: stockQty,
        dosageForm: initialData.dosageForm || 'Vial',
        strength: initialData.strength || '',
        packSize: initialData.packSize || '',
        requiresPrescription: initialData.requiresPrescription ?? true,
        inStock: stockQty > 0 && (initialData.inStock ?? true),
        neutralDescription: initialData.neutralDescription || '',
        storage: initialData.storage || 'Store below 25°C.',
        imageUrl: initialData.imageUrl || '',
      });

      if (initialData.imageUrl) {
        setImageType(initialData.imageUrl.startsWith('data:') ? 'upload' : 'url');
        setUrlInput(initialData.imageUrl);
      } else {
        setImageType('svg');
        setUrlInput('');
      }

      if (!CATEGORY_OPTIONS.includes(initialData.category)) {
        setIsCustomCategory(true);
        setCustomCategory(initialData.category);
      } else {
        setIsCustomCategory(false);
      }
    } else {
      // Reset for add mode
      setFormData({
        productName: '',
        brandName: '',
        salt: '',
        category: 'Cardiology & Critical Care',
        mrp: 500,
        rate: 450,
        stockQuantity: 50,
        dosageForm: 'Injection PFS',
        strength: '40mg / 0.4ml',
        packSize: '1 Pre-Filled Syringe',
        requiresPrescription: true,
        inStock: true,
        neutralDescription: 'Standardized clinical pharmaceutical preparation.',
        storage: 'Store below 25°C.',
        imageUrl: '',
      });
      setImageType('svg');
      setUrlInput('');
      setIsCustomCategory(false);
      setCustomCategory('');
    }
  }, [initialData, mode, isOpen]);

  if (!isOpen) return null;

  const handleChange = (field: keyof Omit<Medicine, 'id'>, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Image Upload handler via FileReader to Data URL
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (JPG, PNG, WebP).');
      return;
    }

    // Limit to 4MB for fast base64 storage
    if (file.size > 4 * 1024 * 1024) {
      alert('Image size exceeds 4MB limit. Please choose a smaller image.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setImageType('upload');
      setFormData((prev) => ({ ...prev, imageUrl: dataUrl }));
    };
    reader.readAsDataURL(file);
  };

  const handleApplyUrl = () => {
    if (urlInput.trim()) {
      setImageType('url');
      setFormData((prev) => ({ ...prev, imageUrl: urlInput.trim() }));
    }
  };

  const handleRemoveCustomImage = () => {
    setImageType('svg');
    setUrlInput('');
    setFormData((prev) => ({ ...prev, imageUrl: '' }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.productName.trim()) {
      setFormError('Product Name is required.');
      return;
    }
    if (!formData.brandName.trim()) {
      setFormError('Manufacturer / Brand Name is required.');
      return;
    }
    if (!formData.salt.trim()) {
      setFormError('Active Formulation Salt is required.');
      return;
    }

    const safeMrp = Math.max(0.01, isNaN(Number(formData.mrp)) ? 100 : Number(formData.mrp));
    const safeRate = Math.max(0.01, isNaN(Number(formData.rate)) ? 90 : Number(formData.rate));
    const safeStock = Math.max(0, isNaN(Number(formData.stockQuantity)) ? 0 : Math.floor(Number(formData.stockQuantity)));

    const finalCategory = isCustomCategory ? (customCategory.trim() || 'General Medicine') : formData.category;

    const payload: Omit<Medicine, 'id'> = {
      ...formData,
      productName: formData.productName.trim(),
      brandName: formData.brandName.trim(),
      salt: formData.salt.trim(),
      category: finalCategory,
      mrp: safeMrp,
      rate: safeRate,
      stockQuantity: safeStock,
      inStock: safeStock > 0 && (formData.inStock ?? true),
      imageUrl: imageType === 'svg' ? '' : formData.imageUrl,
    };

    onSave(payload);
    onClose();
  };

  const discount = calculateDiscount(Number(formData.mrp), Number(formData.rate));

  // Dummy medicine object for live preview
  const previewMedicine: Medicine = {
    id: initialData?.id || 999,
    ...formData,
    category: isCustomCategory ? (customCategory || 'General Medicine') : formData.category,
    imageUrl: imageType === 'svg' ? '' : formData.imageUrl,
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div 
        className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200"
        id="medicine-form-modal"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 px-6 py-5 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-300">
              <Pill className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-teal-400">
                {mode === 'edit' ? `EDIT MEDICINE #${initialData?.id}` : 'NEW PRODUCT REGISTRATION'}
              </span>
              <h2 className="text-xl font-extrabold text-white">
                {mode === 'edit' ? `Edit: ${initialData?.productName}` : 'Add New Clinical Medicine'}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            id="close-medicine-form-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Content */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-6 flex-1">
          {formError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
              <span>{formError}</span>
            </div>
          )}
          
          {/* TOP SECTION: IMAGE & PACKAGING MANAGEMENT */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-teal-600" />
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
                  Medicine Image & Physical Packaging Visual
                </h3>
              </div>
              <span className="text-xs text-slate-500">
                Supports custom photos, uploads, or high-fidelity packaging graphics
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Image Preview Box */}
              <div className="md:col-span-4 flex flex-col items-center">
                <div className="w-full h-44 rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white">
                  <MedicineImage
                    medicine={previewMedicine}
                    size="full"
                    className="h-full w-full"
                  />
                </div>
                <span className="text-[11px] text-slate-500 mt-2 text-center font-medium">
                  {imageType === 'svg'
                    ? 'Realistic SVG Packaging Rendering'
                    : 'Custom Product Image (Active)'}
                </span>
                {formData.imageUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveCustomImage}
                    className="mt-2 text-xs text-red-600 hover:text-red-700 font-semibold flex items-center gap-1 cursor-pointer bg-red-50 hover:bg-red-100 px-3 py-1 rounded-lg transition-colors border border-red-200"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Reset to 3D Packaging Mockup</span>
                  </button>
                )}
              </div>

              {/* Image Source Selection */}
              <div className="md:col-span-8 space-y-4">
                {/* Method 1: Upload File */}
                <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5 text-teal-600" />
                    Option 1: Upload Image File (JPG, PNG, WebP)
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="block w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100 cursor-pointer"
                  />
                </div>

                {/* Method 2: Image Web URL */}
                <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <LinkIcon className="w-3.5 h-3.5 text-teal-600" />
                    Option 2: Direct Image URL
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      placeholder="https://example.com/medicine-pack.jpg"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 text-slate-800"
                    />
                    <button
                      type="button"
                      onClick={handleApplyUrl}
                      className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
                    >
                      Apply Link
                    </button>
                  </div>
                </div>

                {/* Method 3: Dosage Packaging Selection */}
                <div className="bg-teal-50/70 p-3.5 rounded-xl border border-teal-100 flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <div className="text-xs text-teal-950">
                    <strong>Auto-Archetype Visuals:</strong> If no custom image is attached, the system automatically builds an authentic 3D box and container (Pre-Filled Syringe, Sterile Vial, Blister Foil, IV Bottle) dynamically rendered with product name, active salt, and Schedule H prescription warnings.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MAIN MEDICINE INFORMATION GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            
            {/* Product Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={formData.productName}
                onChange={(e) => handleChange('productName', e.target.value)}
                placeholder="e.g. AXORIN 40 or TACROGRAF 1"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 font-semibold text-slate-900"
                id="input-product-name"
              />
            </div>

            {/* Brand / Manufacturer */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Brand / Manufacturer *
              </label>
              <input
                type="text"
                required
                value={formData.brandName}
                onChange={(e) => handleChange('brandName', e.target.value)}
                placeholder="e.g. SANOFI, CIPLA, BML"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 text-slate-800"
                id="input-brand-name"
              />
            </div>

            {/* Active Salt */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Active Salt / Formulation *
              </label>
              <input
                type="text"
                required
                value={formData.salt}
                onChange={(e) => handleChange('salt', e.target.value)}
                placeholder="e.g. ENOXAPARIN or TACROLIMUS"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 text-teal-700 font-bold uppercase"
                id="input-salt"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Therapeutic Category
              </label>
              {!isCustomCategory ? (
                <div className="space-y-1">
                  <select
                    value={formData.category}
                    onChange={(e) => {
                      if (e.target.value === '__custom__') {
                        setIsCustomCategory(true);
                      } else {
                        handleChange('category', e.target.value);
                      }
                    }}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 text-slate-800"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                    <option value="__custom__">+ Add Custom Category...</option>
                  </select>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type new category"
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value)}
                    className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 text-slate-800"
                  />
                  <button
                    type="button"
                    onClick={() => setIsCustomCategory(false)}
                    className="px-2.5 py-1 text-xs text-slate-600 hover:text-slate-900 bg-slate-100 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            {/* Dosage Form */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Dosage Form
              </label>
              <input
                type="text"
                list="dosage-options"
                value={formData.dosageForm}
                onChange={(e) => handleChange('dosageForm', e.target.value)}
                placeholder="e.g. Injection PFS, Vial, Tablet"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 text-slate-800"
              />
              <datalist id="dosage-options">
                {DOSAGE_FORM_OPTIONS.map((d) => (
                  <option key={d} value={d} />
                ))}
              </datalist>
            </div>

            {/* Strength */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Strength / Concentration
              </label>
              <input
                type="text"
                value={formData.strength}
                onChange={(e) => handleChange('strength', e.target.value)}
                placeholder="e.g. 40mg / 0.4ml, 1gm, 100mg"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 text-slate-800"
              />
            </div>

            {/* Pack Size */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Pack Size Specification
              </label>
              <input
                type="text"
                value={formData.packSize}
                onChange={(e) => handleChange('packSize', e.target.value)}
                placeholder="e.g. 1 Pre-Filled Syringe, Pack of 10"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 text-slate-800"
              />
            </div>

            {/* MRP (INR) */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                MRP (₹ Maximum Retail) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                required
                value={formData.mrp}
                onChange={(e) => handleChange('mrp', parseFloat(e.target.value) || 0)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 font-bold text-slate-900"
                id="input-mrp"
              />
            </div>

            {/* Offer / Selling Rate (INR) */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Clinical Offer Rate (₹) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                required
                value={formData.rate}
                onChange={(e) => handleChange('rate', parseFloat(e.target.value) || 0)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 font-extrabold text-teal-700"
                id="input-rate"
              />
              {discount.discountPercentage > 0 && (
                <span className="text-[11px] font-bold text-emerald-600 mt-1 block">
                  {discount.discountPercentage}% Discount (Saves ₹{discount.discountAmount.toFixed(2)})
                </span>
              )}
            </div>

            {/* Stock Quantity (Units in Inventory) */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Warehouse Stock Quantity (Units) *
              </label>
              <input
                type="number"
                min="0"
                step="1"
                required
                value={formData.stockQuantity ?? 0}
                onChange={(e) => {
                  const qty = Math.max(0, parseInt(e.target.value, 10) || 0);
                  setFormData((prev) => ({
                    ...prev,
                    stockQuantity: qty,
                    inStock: qty > 0,
                  }));
                }}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 font-bold text-slate-900"
                id="input-stock-quantity"
                placeholder="e.g. 50"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                {(formData.stockQuantity ?? 0) > 0 ? (
                  <span className="text-emerald-700 font-medium">✓ Available in store ({(formData.stockQuantity ?? 0)} units)</span>
                ) : (
                  <span className="text-rose-600 font-semibold">⚠ Out of Stock (0 units)</span>
                )}
              </span>
            </div>
          </div>

          {/* TOGGLES: Prescription & Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {/* Prescription Requirement */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-teal-600" />
                  Prescription Requirement (Rx / Schedule H)
                </span>
                <span className="text-[11px] text-slate-500 block mt-0.5">
                  Flags this item as clinical prescription-only.
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.requiresPrescription}
                  onChange={(e) => handleChange('requiresPrescription', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-600"></div>
              </label>
            </div>

            {/* In Stock Toggle */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" />
                  Immediate Inventory Status
                </span>
                <span className="text-[11px] text-slate-500 block mt-0.5">
                  {formData.inStock ? `In Stock (${formData.stockQuantity || 0} units)` : 'Out of Stock (Disabled for users)'}
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.inStock}
                  onChange={(e) => {
                    const newInStock = e.target.checked;
                    setFormData((prev) => ({
                      ...prev,
                      inStock: newInStock,
                      stockQuantity: newInStock ? (prev.stockQuantity > 0 ? prev.stockQuantity : 45) : 0,
                    }));
                  }}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
              </label>
            </div>
          </div>

          {/* Storage & Description */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Thermometer className="w-3.5 h-3.5 text-slate-400" />
                Storage & Handling Instructions
              </label>
              <input
                type="text"
                value={formData.storage}
                onChange={(e) => handleChange('storage', e.target.value)}
                placeholder="e.g. Store between 2°C to 8°C. Do not freeze."
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                Clinical Notes / Product Summary
              </label>
              <input
                type="text"
                value={formData.neutralDescription}
                onChange={(e) => handleChange('neutralDescription', e.target.value)}
                placeholder="Brief clinical description of product..."
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 text-slate-800"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-sm font-bold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white rounded-xl text-sm font-extrabold shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
              id="save-medicine-btn"
            >
              <Check className="w-4 h-4" />
              <span>{mode === 'edit' ? 'Save Changes' : 'Add to Catalogue'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
