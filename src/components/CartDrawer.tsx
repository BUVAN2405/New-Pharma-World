import React from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  ShieldCheck, 
  Tag,
  AlertCircle
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';
import { MedicineImage } from './MedicineImage';

interface CartDrawerProps {
  onProceedToCheckout: () => void;
  onBrowseCatalogue: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  onProceedToCheckout,
  onBrowseCatalogue,
}) => {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    removeFromCart, 
    clearCart,
    totalItems,
    subtotal,
    mrpTotal,
    totalDiscount
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-200 border-l border-slate-200">
          
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold border border-teal-200">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">Your Cart</h3>
                <p className="text-xs text-slate-500">{totalItems} {totalItems === 1 ? 'item' : 'items'} selected</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {cart.length > 0 && (
                <button
                  onClick={clearCart}
                  className="p-1.5 text-xs text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                  title="Clear Cart"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
                id="close-cart-drawer-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Cart Item List / Empty State */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-100">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">Your cart is empty</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-xs">
                    Browse our medicine catalogue to add pharmaceutical formulations to your order.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    onBrowseCatalogue();
                  }}
                  className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                  id="empty-cart-browse-btn"
                >
                  <span>Browse Medicines</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              cart.map(({ medicine, quantity }) => (
                <div
                  key={medicine.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col gap-3 group hover:bg-white hover:border-teal-200 transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 shrink-0 rounded-lg overflow-hidden border border-slate-200/80 bg-white">
                      <MedicineImage medicine={medicine} size="full" showBadge={false} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block truncate">
                        {medicine.brandName} · {medicine.category.split('&')[0].trim()}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 truncate">
                        {medicine.productName}
                      </h4>
                      <div className="text-xs text-slate-500 font-medium truncate mt-0.5">
                        Salt: <span className="text-slate-700">{medicine.salt}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(medicine.id)}
                      className="text-slate-400 hover:text-red-600 p-1 rounded-md transition-colors cursor-pointer shrink-0"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Pricing and Quantity row */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-bold text-slate-900">
                        {formatCurrency(medicine.rate * quantity)}
                      </span>
                      {quantity > 1 && (
                        <span className="text-[11px] text-slate-400">
                          ({formatCurrency(medicine.rate)} each)
                        </span>
                      )}
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center bg-white border border-slate-200 rounded-lg p-0.5 shadow-2xs">
                      <button
                        type="button"
                        onClick={() => updateQuantity(medicine.id, -1)}
                        className="w-6 h-6 rounded flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors cursor-pointer"
                        aria-label="Decrease"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center font-bold text-xs text-slate-800">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(medicine.id, 1)}
                        className="w-6 h-6 rounded flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors cursor-pointer"
                        aria-label="Increase"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {cart.length > 0 && (
            <div className="p-5 sm:p-6 border-t border-slate-200 bg-slate-50/90 space-y-4">
              
              {/* Financial Calculation */}
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Catalogue MRP Total</span>
                  <span>{formatCurrency(mrpTotal)}</span>
                </div>

                {totalDiscount > 0 && (
                  <div className="flex items-center justify-between text-teal-700 font-semibold">
                    <span className="flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      <span>Catalogue Rate Savings</span>
                    </span>
                    <span>- {formatCurrency(totalDiscount)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-slate-900 font-bold text-base pt-2 border-t border-slate-200">
                  <span>Net Total Payable</span>
                  <span className="text-teal-800">{formatCurrency(subtotal)}</span>
                </div>
              </div>

              {/* Order Support & Notice */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-teal-50 border border-teal-200 text-[11px] text-teal-900">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
                  <span>Institutional Rate Card · Verified Formulations</span>
                </div>
                <a
                  href="tel:9445209922"
                  className="font-bold text-teal-800 hover:underline shrink-0"
                  title="Call for bulk inquiry: 9445209922"
                >
                  9445209922
                </a>
              </div>

              {/* Proceed to Demo Billing Button */}
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  onProceedToCheckout();
                }}
                className="w-full py-3.5 px-4 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold text-sm transition-all shadow-xs flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                id="cart-proceed-billing-btn"
              >
                <span>Proceed to Billing</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
