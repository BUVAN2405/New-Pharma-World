import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  ShieldAlert, 
  Layers, 
  Tag, 
  Dna, 
  Package, 
  Thermometer, 
  Info,
  Plus,
  Minus,
  CheckCircle2,
  ExternalLink,
  Edit3
} from 'lucide-react';
import { Medicine } from '../types';
import { formatCurrency, calculateDiscount } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import { useAdmin } from '../context/AdminContext';
import { MedicineImage } from './MedicineImage';

interface ProductDetailsModalProps {
  medicine: Medicine | null;
  allMedicines: Medicine[];
  onClose: () => void;
  onSelectAlternative: (medicine: Medicine) => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  medicine,
  allMedicines,
  onClose,
  onSelectAlternative,
}) => {
  const { addToCart, getItemQuantity } = useCart();
  const { isAdminLoggedIn, openEditModal } = useAdmin();
  const [selectedQty, setSelectedQty] = useState(1);

  if (!medicine) return null;

  const inCartQty = getItemQuantity(medicine.id);
  const stockAvailable = typeof medicine.stockQuantity === 'number' ? medicine.stockQuantity : (medicine.inStock ? 50 : 0);
  const remainingPurchasable = Math.max(0, stockAvailable - inCartQty);
  const isOutOfStock = stockAvailable <= 0 || !medicine.inStock;

  const { discountAmount, discountPercentage } = calculateDiscount(
    medicine.mrp,
    medicine.rate
  );

  // Find other medicines that share the identical active salt (alternatives)
  const saltAlternatives = allMedicines.filter(
    (m) =>
      m.id !== medicine.id &&
      m.salt.trim().toUpperCase() === medicine.salt.trim().toUpperCase()
  );

  const handleAddToCart = () => {
    if (isOutOfStock || remainingPurchasable <= 0) return;
    addToCart(medicine, Math.min(selectedQty, remainingPurchasable));
    setSelectedQty(1);
  };

  const handleAdminEdit = () => {
    openEditModal(medicine);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-150"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white rounded-3xl border border-slate-100 shadow-2xl w-full max-w-3xl overflow-hidden z-10 animate-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200">
              {medicine.category}
            </span>
            {medicine.requiresPrescription && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
                <span>Rx Required</span>
              </span>
            )}
            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={handleAdminEdit}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-900 text-teal-300 hover:bg-slate-800 transition-colors border border-slate-700 cursor-pointer shadow-2xs"
                id="modal-admin-edit-btn"
              >
                <Edit3 className="w-3 h-3" />
                <span>Edit Medicine Info & Image</span>
              </button>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-slate-200 hover:bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
            id="close-product-modal-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[78vh] overflow-y-auto">
          
          {/* Main Info Hero */}
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            
            {/* Visual preview box with Real Pharma Packaging */}
            <div className="w-full sm:w-60 h-48 shrink-0">
              <MedicineImage medicine={medicine} size="full" className="h-48 w-full shadow-sm" />
            </div>

            {/* Title, Brand, Salt */}
            <div className="flex-1 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-teal-600 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-teal-600" />
                <span>Brand: {medicine.brandName}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                {medicine.productName}
              </h2>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-medium">
                <Dna className="w-3.5 h-3.5 text-teal-600" />
                <span>Active Salt: <strong className="text-slate-900">{medicine.salt}</strong></span>
              </div>
              {medicine.strength && (
                <div className="text-xs text-slate-500">
                  Strength: <span className="font-semibold text-slate-800">{medicine.strength}</span>
                </div>
              )}

              {/* Real-time Inventory Status */}
              <div className="pt-2">
                {isOutOfStock ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                    <span>Out of Stock (0 units remaining)</span>
                  </span>
                ) : stockAvailable <= 10 ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span>Low Stock: Only {stockAvailable} units left in store</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Live Stock: {stockAvailable} units available in inventory</span>
                  </span>
                )}
                {inCartQty > 0 && (
                  <span className="ml-2 text-xs text-slate-500 font-medium">
                    ({inCartQty} already in your cart)
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Pricing & Add to Cart Panel */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase">Selling Rate</div>
              <div className="flex items-baseline gap-3 mt-0.5">
                <span className="text-2xl sm:text-3xl font-bold text-slate-900">
                  {formatCurrency(medicine.rate)}
                </span>
                {medicine.mrp > medicine.rate && (
                  <>
                    <span className="text-sm font-semibold text-slate-400 line-through">
                      MRP {formatCurrency(medicine.mrp)}
                    </span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-800">
                      Save {discountPercentage}% ({formatCurrency(discountAmount)})
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Quantity Selector + Add Button + WhatsApp Inquiry */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              {!isOutOfStock && remainingPurchasable > 0 && (
                <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setSelectedQty(Math.max(1, selectedQty - 1))}
                    className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center font-bold text-sm text-slate-800">
                    {selectedQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedQty(Math.min(remainingPurchasable, selectedQty + 1))}
                    disabled={selectedQty >= remainingPurchasable}
                    className="w-8 h-8 rounded-lg hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {isOutOfStock || remainingPurchasable <= 0 ? (
                <div className="px-5 py-3 bg-slate-200 text-slate-500 rounded-xl font-bold text-sm">
                  {isOutOfStock ? 'Currently Out of Stock' : 'Maximum in Cart'}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 sm:flex-initial px-5 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold text-sm transition-all shadow-xs flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                  id="modal-add-to-cart-btn"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart ({formatCurrency(medicine.rate * selectedQty)})</span>
                </button>
              )}

              <a
                href={`https://wa.me/919445209922?text=${encodeURIComponent(`Hello, I would like to inquire about availability and bulk pricing for ${medicine.productName} (${medicine.brandName} - Salt: ${medicine.salt}).`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl transition-all flex items-center justify-center gap-1.5 text-xs font-bold"
                title="Inquire via WhatsApp: 9445209922"
                id="modal-whatsapp-inquire-btn"
              >
                <svg className="w-4 h-4 fill-[#25D366]" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Product Specifications Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-white border border-slate-100 space-y-1">
              <div className="font-bold text-slate-700 flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-teal-600" />
                <span>Dosage Form & Packaging</span>
              </div>
              <p className="text-slate-500">
                {medicine.dosageForm || 'Injectable / Oral formulation'} · {medicine.packSize || 'Standard Hospital Unit'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-100 space-y-1">
              <div className="font-bold text-slate-700 flex items-center gap-1.5">
                <Thermometer className="w-3.5 h-3.5 text-teal-600" />
                <span>Storage & Handling</span>
              </div>
              <p className="text-slate-500">
                {medicine.storage || 'Store in original packaging below 25°C.'}
              </p>
            </div>
          </div>

          {/* Neutral Formulation Description */}
          {medicine.neutralDescription && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 space-y-1">
              <div className="font-bold text-slate-800 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-teal-600" />
                <span>Catalogue Product Summary</span>
              </div>
              <p>{medicine.neutralDescription}</p>
            </div>
          )}

          {/* Salt Alternatives in Catalogue */}
          {saltAlternatives.length > 0 && (
            <div className="pt-3 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <Dna className="w-3.5 h-3.5 text-teal-600" />
                  <span>Other Brand Alternatives with {medicine.salt} ({saltAlternatives.length})</span>
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {saltAlternatives.map((alt) => (
                  <div
                    key={alt.id}
                    onClick={() => onSelectAlternative(alt)}
                    className="p-3 rounded-xl bg-white hover:bg-teal-50/50 border border-slate-100 hover:border-teal-200 transition-all cursor-pointer flex items-center justify-between group shadow-2xs gap-3"
                  >
                    <div className="w-12 h-12 shrink-0 rounded-lg overflow-hidden border border-slate-100">
                      <MedicineImage medicine={alt} size="full" showBadge={false} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-xs text-slate-800 group-hover:text-teal-700 truncate">
                        {alt.productName}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">
                        Brand: {alt.brandName}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs font-bold text-teal-700">
                        {formatCurrency(alt.rate)}
                      </div>
                      <span className="text-[10px] text-slate-400 group-hover:text-teal-600 inline-flex items-center gap-0.5">
                        Compare <ExternalLink className="w-2.5 h-2.5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Professional Notice / Medical Disclaimer */}
          <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <p>
              <strong>Professional Notice:</strong> Please consult a qualified healthcare professional before using prescription medicines. This is a catalogue prototype demonstrating institutional discovery, inventory indexing, and instant billing workflows.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
