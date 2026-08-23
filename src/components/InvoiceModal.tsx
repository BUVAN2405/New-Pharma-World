import React from 'react';
import { 
  X, 
  Printer, 
  Download, 
  ShieldCheck, 
  FileText, 
  CheckCircle2,
  Building,
  Calendar,
  User,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import { DemoOrder } from '../types';
import { formatCurrency } from '../utils/formatters';

interface InvoiceModalProps {
  order: DemoOrder | null;
  onClose: () => void;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ order, onClose }) => {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadHTML = () => {
    const invoiceHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Invoice - ${order.orderId}</title>
        <meta charset="utf-8">
        <style>
          body { font-family: 'Helvetica Neue', Arial, sans-serif; color: #0f172a; padding: 30px; margin: 0 auto; max-width: 800px; }
          .header { border-bottom: 2px solid #0d9488; padding-bottom: 15px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-start; }
          .brand { font-size: 24px; font-weight: bold; color: #0f766e; }
          .brand-sub { font-size: 11px; text-transform: uppercase; color: #64748b; letter-spacing: 1px; }
          .badge { background: #f0fdfa; color: #0f766e; border: 1px solid #99f6e4; padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: bold; }
          .details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 25px; font-size: 12px; }
          .section-title { font-weight: bold; text-transform: uppercase; color: #475569; margin-bottom: 6px; font-size: 11px; border-bottom: 1px solid #e2e8f0; padding-bottom: 3px; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 12px; }
          th { background: #f8fafc; text-align: left; padding: 10px 8px; border-bottom: 2px solid #cbd5e1; font-weight: bold; color: #334155; }
          td { padding: 10px 8px; border-bottom: 1px solid #e2e8f0; }
          .text-right { text-align: right; }
          .totals-table { width: 280px; margin-left: auto; margin-bottom: 20px; font-size: 13px; }
          .totals-table td { border-bottom: none; padding: 5px 0; }
          .grand-total { font-weight: bold; font-size: 16px; color: #0f766e; border-top: 2px solid #cbd5e1; padding-top: 8px !important; }
          .watermark { text-align: center; border: 1px dashed #cbd5e1; padding: 12px; font-size: 11px; color: #64748b; border-radius: 8px; margin-top: 30px; background: #f8fafc; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="brand">NEW PHARMA WORLD</div>
            <div class="brand-sub">Pharmaceutical Catalogue & Clinical Index</div>
          </div>
          <div style="text-align: right;">
            <div class="badge">ORDER CONFIRMED</div>
            <div style="font-size: 14px; font-weight: bold; margin-top: 5px;">Invoice: #${order.orderId}</div>
            <div style="font-size: 11px; color: #64748b;">Date: ${order.date}</div>
          </div>
        </div>

        <div class="details-grid">
          <div>
            <div class="section-title">Billed To / Facility Details</div>
            <div><strong>${order.customer.fullName}</strong></div>
            <div>${order.customer.institutionType || 'Institutional Client'}</div>
            <div>${order.customer.address}</div>
            <div>${order.customer.city} - ${order.customer.pincode}</div>
            <div>Phone: ${order.customer.mobile}</div>
            <div>Email: ${order.customer.email}</div>
          </div>
          <div>
            <div class="section-title">Catalogue Dispatcher</div>
            <div><strong>NEW PHARMA WORLD Logistics Depot</strong></div>
            <div>No:19/2, (Old No.24/2), 2nd floor, Vellalar St</div>
            <div>opp. to The Best Hospital, Gangai Amman Colony</div>
            <div>Kodambakkam, Chennai, Tamil Nadu - 600024</div>
            <div>Helpline: +91 94452 09922</div>
            <div>Email: orders@newpharmaworld.com</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Medicine / Formulation</th>
              <th>Brand & Salt</th>
              <th class="text-right">Rate</th>
              <th class="text-right">Qty</th>
              <th class="text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            ${order.items
              .map(
                (item) => `
              <tr>
                <td><strong>${item.medicine.productName}</strong></td>
                <td>${item.medicine.brandName} (${item.medicine.salt})</td>
                <td class="text-right">${formatCurrency(item.medicine.rate)}</td>
                <td class="text-right">${item.quantity}</td>
                <td class="text-right">${formatCurrency(item.medicine.rate * item.quantity)}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>

        <table class="totals-table">
          <tr>
            <td>Subtotal:</td>
            <td class="text-right">${formatCurrency(order.subtotal)}</td>
          </tr>
          ${
            order.discount > 0
              ? `<tr>
            <td style="color: #0f766e;">Rate Savings:</td>
            <td class="text-right" style="color: #0f766e;">-${formatCurrency(order.discount)}</td>
          </tr>`
              : ''
          }
          <tr class="grand-total">
            <td>Grand Total:</td>
            <td class="text-right">${formatCurrency(order.total)}</td>
          </tr>
        </table>

        <div class="watermark">
          PHARMACEUTICAL TAX INVOICE<br />
          Generated by PharmaCare Catalogue. Support Helpline: +91 94452 09922
        </div>
      </body>
      </html>
    `;

    const blob = new Blob([invoiceHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Invoice-${order.orderId}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs transition-opacity animate-in fade-in"
        onClick={onClose}
      />

      {/* Invoice Container */}
      <div className="relative bg-white rounded-3xl border border-slate-100 shadow-2xl w-full max-w-4xl overflow-hidden z-10 animate-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]">
        
        {/* Top Control Bar (Hidden on Print) */}
        <div className="no-print p-3 sm:p-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-teal-600 shrink-0" />
            <span className="font-bold text-slate-800 text-xs sm:text-sm truncate">Tax Invoice</span>
            <span className="text-[11px] text-slate-500 hidden sm:inline">#{order.orderId}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={handlePrint}
              className="px-2.5 sm:px-3.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer min-h-[36px]"
              id="print-invoice-btn"
              title="Print Invoice"
            >
              <Printer className="w-3.5 h-3.5 text-teal-600" />
              <span>Print <span className="hidden sm:inline">Invoice</span></span>
            </button>

            <button
              onClick={handleDownloadHTML}
              className="px-2.5 sm:px-3.5 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer min-h-[36px]"
              id="download-invoice-btn"
              title="Download Invoice"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download <span className="hidden sm:inline">Invoice</span></span>
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 flex items-center justify-center transition-colors ml-0.5 cursor-pointer"
              aria-label="Close invoice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Area */}
        <div id="printable-invoice" className="flex-1 overflow-y-auto p-4 sm:p-8 md:p-10 space-y-6 sm:space-y-8 bg-white text-slate-800">
          
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row justify-between items-start pb-6 border-b-2 border-teal-600 gap-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-2xl font-bold tracking-tight text-slate-900">
                  NEW PHARMA <span className="text-teal-600">WORLD</span>
                </span>
              </div>
              <p className="text-xs uppercase font-bold tracking-wider text-slate-500 mt-1">
                Pharmaceutical Catalogue & Clinical Logistics
              </p>
            </div>

            <div className="text-left sm:text-right space-y-1">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200">
                {order.status}
              </span>
              <div className="text-sm font-bold text-slate-900 mt-1">
                Invoice: #{order.orderId}
              </div>
              <div className="text-xs text-slate-500 flex items-center gap-1 sm:justify-end">
                <Calendar className="w-3 h-3" />
                <span>Date: {order.date}</span>
              </div>
            </div>
          </div>

          {/* Customer & Logistics Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <div className="space-y-1.5">
              <div className="font-bold text-slate-600 uppercase tracking-wider text-[11px] pb-1 border-b border-slate-200 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-teal-600" />
                <span>Billed To & Delivery Facility</span>
              </div>
              <div className="font-bold text-sm text-slate-900">{order.customer.fullName}</div>
              <div className="font-medium text-teal-800">{order.customer.institutionType || 'Institutional Client'}</div>
              <div className="text-slate-600 leading-relaxed">{order.customer.address}</div>
              <div className="text-slate-600 font-medium">{order.customer.city} - {order.customer.pincode}</div>
              <div className="text-slate-500 pt-1">
                Phone: <span className="font-semibold text-slate-800">{order.customer.mobile}</span> · Email: <span className="font-semibold text-slate-800">{order.customer.email}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-bold text-slate-600 uppercase tracking-wider text-[11px] pb-1 border-b border-slate-200 flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-teal-600" />
                <span>Catalogue Dispatch Facility</span>
              </div>
              <div className="font-bold text-sm text-slate-900">NEW PHARMA WORLD Logistics Depot</div>
              <div className="text-slate-600">No:19/2, (Old No.24/2), 2nd floor, Vellalar St</div>
              <div className="text-slate-600">opp. to The Best Hospital, Gangai Amman Colony</div>
              <div className="text-slate-600 font-medium">Kodambakkam, Chennai, Tamil Nadu - 600024</div>
              <div className="text-slate-500 pt-1">
                Licence: <span className="font-mono text-slate-800">20B/21B-TN-CHN-600024</span>
              </div>
            </div>
          </div>

          {/* Tabular Item Breakdown */}
          <div className="overflow-x-auto -mx-2 sm:mx-0">
            <table className="w-full min-w-[560px] text-xs text-left">
              <thead>
                <tr className="border-b-2 border-slate-200 text-slate-600 uppercase tracking-wider font-bold text-[11px] bg-slate-50/50">
                  <th className="py-3 px-3">#</th>
                  <th className="py-3 px-3">Medicine / Formulation</th>
                  <th className="py-3 px-3">Brand</th>
                  <th className="py-3 px-3">Active Salt</th>
                  <th className="py-3 px-3 text-right">Unit Rate</th>
                  <th className="py-3 px-3 text-center">Qty</th>
                  <th className="py-3 px-3 text-right">Total Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {order.items.map((item, idx) => (
                  <tr key={item.medicine.id} className="hover:bg-slate-50/60">
                    <td className="py-3 px-3 text-slate-400 font-mono">{idx + 1}</td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{item.medicine.productName}</div>
                      <div className="text-[10px] text-slate-500">{item.medicine.dosageForm || 'Standard Pack'}</div>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-700">{item.medicine.brandName}</td>
                    <td className="py-3 px-3 text-slate-600">{item.medicine.salt}</td>
                    <td className="py-3 px-3 text-right font-medium text-slate-700">{formatCurrency(item.medicine.rate)}</td>
                    <td className="py-3 px-3 text-center font-bold text-slate-900">{item.quantity}</td>
                    <td className="py-3 px-3 text-right font-bold text-slate-900">
                      {formatCurrency(item.medicine.rate * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Financial Calculation Row */}
          <div className="flex justify-end pt-4 border-t border-slate-200">
            <div className="w-full sm:w-80 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-600">
                <span>Catalogue Subtotal</span>
                <span className="font-semibold text-slate-800">{formatCurrency(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex items-center justify-between text-teal-700 font-medium">
                  <span>Catalogue Rate Discount</span>
                  <span>- {formatCurrency(order.discount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-slate-500">
                <span>Applicable GST / Taxes</span>
                <span>₹0.00</span>
              </div>
              <div className="flex items-center justify-between text-base font-bold text-slate-900 pt-3 border-t-2 border-slate-900">
                <span>Grand Total</span>
                <span className="text-teal-800">{formatCurrency(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Official Invoice Banner with Dialer & WhatsApp */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div>
              <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Pharmaceutical Tax Invoice
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                For order tracking or logistics support, reach out to our institutional team.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="tel:9445209922"
                className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5"
                title="Click to dial 9445209922"
              >
                <Phone className="w-3.5 h-3.5 text-teal-600" />
                <span>Call: 9445209922</span>
              </a>
              <a
                href={`https://wa.me/919445209922?text=${encodeURIComponent(`Hello, regarding Invoice #${order.orderId}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
