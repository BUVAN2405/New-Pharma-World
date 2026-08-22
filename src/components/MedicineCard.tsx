import React from 'react';
import { ShoppingBag, Plus, Check, Edit3 } from 'lucide-react';
import { Medicine } from '../types';
import { formatCurrency, calculateDiscount } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import { useAdmin } from '../context/AdminContext';
import { MedicineImage } from './MedicineImage';

interface MedicineCardProps {
  medicine: Medicine;
  onSelectProduct: (medicine: Medicine) => void;
}

export const MedicineCard: React.FC<MedicineCardProps> = ({
  medicine,
  onSelectProduct,
}) => {
  const { addToCart, getItemQuantity } = useCart();
  const { isAdminLoggedIn, openEditModal } = useAdmin();
  const quantityInCart = getItemQuantity(medicine.id);
  const { discountPercentage } = calculateDiscount(medicine.mrp, medicine.rate);

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(medicine, 1);
  };

  const handleAdminEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    openEditModal(medicine);
  };

  return (
    <div
      onClick={() => onSelectProduct(medicine)}
      className="group bg-white rounded-2xl border border-slate-100 hover:border-teal-200 hover:shadow-md transition-all p-4 sm:p-5 flex flex-col justify-between cursor-pointer relative shadow-sm"
      id={`med-card-${medicine.id}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectProduct(medicine);
        }
      }}
    >
      <div>
        {/* Category & Brand Eyebrow */}
        <div className="flex items-center justify-between gap-1 text-[10px] font-bold text-teal-600 mb-1.5 uppercase tracking-wider">
          <span className="truncate">
            {medicine.brandName} | {medicine.category.split('&')[0].trim()}
          </span>
          <div className="flex items-center gap-1 shrink-0">
            {discountPercentage > 0 && (
              <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded border border-teal-100">
                {discountPercentage}% OFF
              </span>
            )}
            {/* Quick Admin Edit Trigger Button */}
            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={handleAdminEditClick}
                className="p-1 rounded-md bg-slate-900 text-teal-300 hover:bg-slate-800 transition-colors shadow-2xs cursor-pointer"
                title="Edit Product Information & Packaging Visuals"
                id={`admin-edit-card-btn-${medicine.id}`}
              >
                <Edit3 className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Product Visual Container with Real Pharma Image */}
        <div className="mb-3">
          <MedicineImage medicine={medicine} size="md" />
        </div>

        {/* Product Name */}
        <h4 className="text-sm sm:text-base font-bold text-slate-800 truncate group-hover:text-teal-700 transition-colors mb-1">
          {medicine.productName}
        </h4>

        {/* Active Salt */}
        <p className="text-xs text-slate-500 mb-3 truncate">
          Salt: <span className="text-slate-700 font-medium">{medicine.salt}</span>
        </p>
      </div>

      {/* Pricing & Add to Cart Action */}
      <div className="pt-3 mt-auto border-t border-slate-100 flex items-center justify-between gap-2">
        <div>
          <div className="text-base sm:text-lg font-bold text-slate-900 leading-none">
            {formatCurrency(medicine.rate)}
          </div>
          {medicine.mrp > medicine.rate && (
            <div className="text-[10px] text-slate-400 line-through mt-0.5">
              {formatCurrency(medicine.mrp)}
            </div>
          )}
        </div>

        {/* Add Button */}
        <button
          type="button"
          onClick={handleAddToCartClick}
          className={`h-9 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer ${
            quantityInCart > 0
              ? 'bg-teal-700 text-white hover:bg-teal-800'
              : 'bg-teal-600 hover:bg-teal-700 text-white shadow-xs'
          }`}
          id={`add-to-cart-btn-${medicine.id}`}
          title="Add to Cart"
        >
          {quantityInCart > 0 ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>({quantityInCart})</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
