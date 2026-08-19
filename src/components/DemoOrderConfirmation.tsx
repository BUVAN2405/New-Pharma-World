import React, { useState } from 'react';
import { 
  CheckCircle2, 
  FileText, 
  Download, 
  ArrowRight, 
  Eye, 
  Calendar, 
  User, 
  MapPin, 
  ShieldCheck,
  Printer,
  PhoneCall
} from 'lucide-react';
import { DemoOrder } from '../types';
import { formatCurrency } from '../utils/formatters';
import { InvoiceModal } from './InvoiceModal';

interface DemoOrderConfirmationProps {
  order: DemoOrder;
  onContinueShopping: () => void;
}

export const DemoOrderConfirmation: React.FC<DemoOrderConfirmationProps> = ({
  order,
  onContinueShopping,
}) => {
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  const whatsappMessage = encodeURIComponent(
    `*NEW PHARMA WORLD Order Confirmation*\n` +
    `Order ID: #${order.orderId}\n` +
    `Customer: ${order.customer.fullName} (${order.customer.institutionType || 'Client'})\n` +
    `Contact: ${order.customer.mobile}\n` +
    `Total Amount: ${formatCurrency(order.total)}\n` +
    `Items:\n` +
    order.items.map(it => `- ${it.medicine.productName} (x${it.quantity})`).join('\n')
  );

  const whatsappUrl = `https://wa.me/919445209922?text=${whatsappMessage}`;

  return (
    <div className="py-12 md:py-16 max-w-3xl mx-auto px-4 sm:px-6">
      
      {/* Main Success Container */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-10 space-y-8 text-center">
        
        {/* Success Icon */}
        <div className="w-20 h-20 rounded-3xl bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center mx-auto shadow-xs animate-in zoom-in duration-300">
          <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
        </div>

        {/* Heading & Subtitle */}
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ORDER CONFIRMED</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Order Confirmed
          </h1>
          <p className="text-sm sm:text-base text-slate-500 max-w-md mx-auto">
            Your pharmaceutical procurement order and verified tax invoice have been generated successfully.
          </p>
        </div>

        {/* Key Order Highlight Card */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-left space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-slate-200 gap-2">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Order ID</div>
              <div className="text-lg font-mono font-bold text-teal-800">
                #{order.orderId}
              </div>
            </div>
            <div className="text-left sm:text-right">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Amount</div>
              <div className="text-xl font-bold text-slate-900">
                {formatCurrency(order.total)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600">
            <div className="space-y-1">
              <div className="font-semibold text-slate-700 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-teal-600" />
                <span>Customer Name:</span>
              </div>
              <p className="text-slate-900 font-bold">{order.customer.fullName}</p>
              <p className="text-slate-500">{order.customer.email}</p>
            </div>

            <div className="space-y-1">
              <div className="font-semibold text-slate-700 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-teal-600" />
                <span>Order Generated On:</span>
              </div>
              <p className="text-slate-900 font-medium">{order.date}</p>
              <p className="text-slate-500">{order.items.reduce((sum, i) => sum + i.quantity, 0)} Units Ordered</p>
            </div>
          </div>

          {/* Quick item pill preview */}
          <div className="pt-2 border-t border-slate-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Procured Medicines ({order.items.length} Distinct Items):
            </div>
            <div className="flex flex-wrap gap-1.5">
              {order.items.map((it) => (
                <span
                  key={it.medicine.id}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 font-medium"
                >
                  {it.medicine.productName} <span className="text-teal-600 font-bold">×{it.quantity}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* WhatsApp & Call Quick Dispatch Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl font-bold text-xs sm:text-sm transition-all shadow-xs flex items-center justify-center gap-2"
            id="order-whatsapp-share-btn"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
            </svg>
            <span>Send Order via WhatsApp</span>
          </a>

          <a
            href="tel:9445209922"
            className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
            id="order-phone-dial-btn"
            title="Click to dial 9445209922"
          >
            <PhoneCall className="w-4 h-4 text-teal-600" />
            <span>Call Support: 9445209922</span>
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => setShowInvoiceModal(true)}
            className="w-full sm:w-auto px-6 py-3.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold text-sm transition-all shadow-xs flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
            id="view-bill-btn"
          >
            <Eye className="w-4 h-4" />
            <span>View Bill</span>
          </button>

          <button
            onClick={() => setShowInvoiceModal(true)}
            className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
            id="download-invoice-action-btn"
          >
            <Download className="w-4 h-4 text-teal-600" />
            <span>Download Invoice</span>
          </button>

          <button
            onClick={onContinueShopping}
            className="w-full sm:w-auto px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
            id="continue-shopping-btn"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Full Invoice Modal */}
      {showInvoiceModal && (
        <InvoiceModal
          order={order}
          onClose={() => setShowInvoiceModal(false)}
        />
      )}

    </div>
  );
};

