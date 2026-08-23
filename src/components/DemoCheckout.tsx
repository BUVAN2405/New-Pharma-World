import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  Building2, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Truck,
  Sparkles,
  ShoppingBag
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAdmin } from '../context/AdminContext';
import { CustomerDetails, DemoOrder } from '../types';
import { formatCurrency, generateDemoOrderId, formatDate } from '../utils/formatters';
import { MedicineImage } from './MedicineImage';

interface DemoCheckoutProps {
  onBackToCatalogue: () => void;
  onOrderGenerated: (order: DemoOrder) => void;
}

export const DemoCheckout: React.FC<DemoCheckoutProps> = ({
  onBackToCatalogue,
  onOrderGenerated,
}) => {
  const { cart, subtotal, mrpTotal, totalDiscount, clearCart } = useCart();
  const { deductPurchasedStock } = useAdmin();

  const [formData, setFormData] = useState<CustomerDetails>({
    fullName: 'Dr. Aravind Sharma',
    mobile: '9445209922',
    email: 'aravind.sharma@apexhealthcare.org',
    address: 'Apex Critical Care & Multi-Specialty Centre, 42 Health Park Avenue',
    city: 'Chennai',
    pincode: '600024',
    institutionType: 'Hospital / Critical Care Unit',
    notes: 'Urgent hospital stock procurement'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full Name is required';
    if (!formData.mobile.trim()) errors.mobile = 'Mobile Number is required';
    if (!formData.email.trim()) errors.email = 'Valid Email is required';
    if (!formData.address.trim()) errors.address = 'Address is required';
    if (!formData.city.trim()) errors.city = 'City is required';
    if (!formData.pincode.trim()) errors.pincode = 'Pincode is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Instant billing invoice generation and stock deduction
    setTimeout(() => {
      const orderId = generateDemoOrderId();
      const newOrder: DemoOrder = {
        orderId,
        date: formatDate(),
        timestamp: Date.now(),
        customer: { ...formData },
        items: [...cart],
        subtotal,
        discount: totalDiscount,
        total: subtotal,
        status: 'ORDER CONFIRMED',
      };

      // Automatically reduce the store inventory for all purchased items across categories
      deductPurchasedStock(cart);

      clearCart();
      setIsSubmitting(false);
      onOrderGenerated(newOrder);
    }, 400);
  };

  if (cart.length === 0) {
    return (
      <div className="py-20 max-w-xl mx-auto px-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mx-auto border border-teal-100">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Your Cart is Empty</h2>
        <p className="text-sm text-slate-500">
          Add medicines from our catalogue to proceed with billing and invoicing.
        </p>
        <button
          onClick={onBackToCatalogue}
          className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold text-sm cursor-pointer transition-colors shadow-xs"
        >
          Return to Catalogue
        </button>
      </div>
    );
  }

  return (
    <div className="py-10 md:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Back button & Page title */}
      <div className="mb-8">
        <button
          onClick={onBackToCatalogue}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-teal-600 transition-colors mb-3 cursor-pointer"
          id="checkout-back-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalogue</span>
        </button>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Billing & Checkout
          </h1>
          <div className="flex items-center gap-2">
            <a
              href="tel:9445209922"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 hover:text-teal-700 hover:bg-slate-200 border border-slate-200 transition-colors"
              title="Call 9445209922"
            >
              <Phone className="w-3 h-3 text-teal-600" />
              <span>Need Assistance: 9445209922</span>
            </a>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant Invoicing</span>
            </span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form: Customer & Institutional Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <User className="w-4 h-4 text-teal-600" />
                <span>Customer & Institutional Details</span>
              </h3>
              <span className="text-xs text-slate-400">Step 1 of 2</span>
            </div>

            {/* Institution / Segment Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Client / Institution Type
              </label>
              <select
                value={formData.institutionType}
                onChange={(e) => setFormData({ ...formData, institutionType: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
              >
                <option value="Hospital / Critical Care Unit">Hospital / Critical Care Unit</option>
                <option value="Registered Pharmacy Store">Registered Pharmacy Store</option>
                <option value="Clinical Research / Lab">Clinical Research / Lab</option>
                <option value="Individual Doctor / Healthcare Practitioner">Individual Doctor / Healthcare Practitioner</option>
                <option value="Patient / Family Caregiver">Patient / Family Caregiver</option>
              </select>
            </div>

            {/* Full Name & Mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Full Name / Contact Person *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Dr. Aravind Sharma"
                    className={`w-full pl-10 pr-3 py-2.5 text-xs sm:text-sm bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600/30 ${
                      formErrors.fullName ? 'border-red-500' : 'border-slate-200'
                    }`}
                    id="checkout-fullname"
                  />
                </div>
                {formErrors.fullName && (
                  <p className="text-[11px] text-red-500 mt-1">{formErrors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Mobile Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    type="text"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    placeholder="e.g. +91 98765 43210"
                    className={`w-full pl-10 pr-3 py-2.5 text-xs sm:text-sm bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600/30 ${
                      formErrors.mobile ? 'border-red-500' : 'border-slate-200'
                    }`}
                    id="checkout-mobile"
                  />
                </div>
                {formErrors.mobile && (
                  <p className="text-[11px] text-red-500 mt-1">{formErrors.mobile}</p>
                )}
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Email Address for Invoice Copy *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. doctor@hospital.com"
                  className={`w-full pl-10 pr-3 py-2.5 text-xs sm:text-sm bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600/30 ${
                    formErrors.email ? 'border-red-500' : 'border-slate-200'
                  }`}
                  id="checkout-email"
                />
              </div>
              {formErrors.email && (
                <p className="text-[11px] text-red-500 mt-1">{formErrors.email}</p>
              )}
            </div>

            {/* Address */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Delivery / Hospital Facility Address *
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                <textarea
                  rows={2}
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Street, Department / Building, Landmark"
                  className={`w-full pl-10 pr-3 py-2.5 text-xs sm:text-sm bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600/30 ${
                    formErrors.address ? 'border-red-500' : 'border-slate-200'
                  }`}
                  id="checkout-address"
                />
              </div>
              {formErrors.address && (
                <p className="text-[11px] text-red-500 mt-1">{formErrors.address}</p>
              )}
            </div>

            {/* City & Pincode */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="e.g. Chennai"
                  className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600/30 ${
                    formErrors.city ? 'border-red-500' : 'border-slate-200'
                  }`}
                  id="checkout-city"
                />
                {formErrors.city && (
                  <p className="text-[11px] text-red-500 mt-1">{formErrors.city}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Pincode *
                </label>
                <input
                  type="text"
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                  placeholder="e.g. 400001"
                  className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600/30 ${
                    formErrors.pincode ? 'border-red-500' : 'border-slate-200'
                  }`}
                  id="checkout-pincode"
                />
                {formErrors.pincode && (
                  <p className="text-[11px] text-red-500 mt-1">{formErrors.pincode}</p>
                )}
              </div>
            </div>

            {/* Billing Information Notice Banner */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900">Billing Information:</strong>
                <p className="mt-0.5">
                  Clicking "Generate Bill" will immediately construct your confirmed order and printable tax invoice with transparent line items.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Area: Order Summary Table & Instant Submit */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-7 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <FileText className="w-4 h-4 text-teal-600" />
                <span>Order Summary ({cart.length} items)</span>
              </h3>
            </div>

            {/* Medicine Items List */}
            <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto pr-1">
              {cart.map(({ medicine, quantity }) => (
                <div key={medicine.id} className="py-3 flex items-start justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 shrink-0 rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
                      <MedicineImage medicine={medicine} size="full" showBadge={false} />
                    </div>
                    <div className="min-w-0">
                      <h5 className="font-bold text-slate-900 truncate">
                        {medicine.productName}
                      </h5>
                      <div className="text-slate-400 text-[11px] truncate">
                        {medicine.brandName} · Salt: {medicine.salt}
                      </div>
                      <div className="text-slate-500 mt-0.5">
                        Qty: <span className="font-semibold text-slate-800">{quantity}</span> × {formatCurrency(medicine.rate)}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-bold text-slate-900">
                      {formatCurrency(medicine.rate * quantity)}
                    </div>
                    {medicine.mrp > medicine.rate && (
                      <div className="text-[10px] text-slate-400 line-through">
                        {formatCurrency(medicine.mrp * quantity)}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Calculation Totals */}
            <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs">
              <div className="flex items-center justify-between text-slate-500">
                <span>Catalogue MRP Total</span>
                <span>{formatCurrency(mrpTotal)}</span>
              </div>

              {totalDiscount > 0 && (
                <div className="flex items-center justify-between text-teal-700 font-semibold">
                  <span>Catalogue Rate Discount</span>
                  <span>- {formatCurrency(totalDiscount)}</span>
                </div>
              )}

              <div className="flex items-center justify-between text-slate-900 font-bold text-base pt-3 border-t border-slate-100">
                <span>Net Total Payable</span>
                <span className="text-teal-800">{formatCurrency(subtotal)}</span>
              </div>
            </div>

            {/* Generate Bill Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-4 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-500 text-white rounded-xl font-bold text-sm transition-all shadow-xs flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
              id="generate-bill-btn"
            >
              {isSubmitting ? (
                <span>Generating Invoice...</span>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Generate Bill</span>
                </>
              )}
            </button>
            <p className="text-center text-[11px] text-slate-400">
              Instant generation · Verified pharmaceutical rate card
            </p>
          </div>
        </div>

      </form>
    </div>
  );
};
