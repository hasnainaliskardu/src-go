import React from 'react';
import { CheckCircle2, Download, Calendar, MapPin, ShieldCheck, FileCheck2, MessageCircle } from 'lucide-react';
import { ConfirmedReservation } from '../../types';
import { useSiteData } from '../../context/SiteDataContext';
import { buildLeadWhatsAppUrl } from '../../utils/notifications';

interface BookingSuccessModalProps {
  reservation: ConfirmedReservation | null;
  isOpen: boolean;
  onClose: () => void;
  onNavigateHome: () => void;
  onViewReservations: () => void;
}

export const BookingSuccessModal: React.FC<BookingSuccessModalProps> = ({
  reservation,
  isOpen,
  onClose,
  onNavigateHome,
  onViewReservations,
}) => {
  const { siteData } = useSiteData();
  if (!isOpen || !reservation) return null;

  const handlePrintReceipt = () => {
    window.print();
  };

  const payableAmount =
    reservation.paymentOption === 'split' && reservation.splitAmountNow
      ? reservation.splitAmountNow
      : reservation.total;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-[28px] max-w-lg w-full p-8 relative shadow-2xl overflow-hidden border border-neutral-100">
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-[#CBCEED]/40 border-2 border-[#CBCEED] flex items-center justify-center mx-auto mb-4 text-[#121212]">
            <CheckCircle2 className="w-9 h-9 stroke-[2.2]" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
            Property Allocation Registered
          </span>
          <h3 className="text-2xl font-extrabold text-[#121212] mt-1">
            Reservation Request Confirmed
          </h3>
          <p className="text-xs text-[#717171] mt-1">
            Allotment Ref: <span className="font-mono font-bold text-[#121212]">{reservation.bookingId}</span>
          </p>
        </div>

        {/* Property Summary */}
        <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100 space-y-4 mb-6">
          <div className="flex items-start justify-between pb-3 border-b border-neutral-200/60">
            <div>
              <h4 className="font-bold text-[#121212] text-sm">
                {reservation.propertyName}
              </h4>
              <p className="text-xs font-semibold text-[#717171] mt-0.5">
                {reservation.unitName}
              </p>
            </div>
            <span className="text-xs font-bold text-[#121212] bg-[#CBCEED] px-3 py-1 rounded-full">
              Total ${reservation.total.toLocaleString()}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-[#717171] block">Visit / Signing Date</span>
              <span className="font-bold text-[#121212] flex items-center gap-1.5 mt-0.5">
                <Calendar className="w-3.5 h-3.5 text-[#121212]" />
                {reservation.checkIn}
              </span>
            </div>
            <div>
              <span className="text-[#717171] block">Booking Amount Due</span>
              <span className="font-bold text-[#121212] mt-0.5 block">
                ${payableAmount.toLocaleString()} ({reservation.paymentOption === 'split' ? 'Token Deposit' : 'Full Settlement'})
              </span>
            </div>
          </div>

          <div className="pt-2 text-xs text-[#717171] flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#121212] shrink-0" />
            <span className="truncate">{reservation.propertyAddress}</span>
          </div>
        </div>

        {/* Legal & Allotment Desk Instructions */}
        <div className="p-4 rounded-2xl bg-[#ECEEFA] border border-[#CBCEED] mb-6 flex items-start gap-3">
          <FileCheck2 className="w-5 h-5 text-[#121212] shrink-0 mt-0.5" />
          <div className="text-xs text-[#121212]">
            <p className="font-bold">Provisional Allotment Desk Verification</p>
            <p className="mt-0.5 text-neutral-600">
              Our Real Estate Transfers team has logged reference <span className="font-mono font-bold text-black">{reservation.bookingId}</span> and sent your allotment schedule to <span className="font-semibold">{reservation.guestEmail}</span>.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <a
            href={buildLeadWhatsAppUrl(siteData.companyInfo.whatsapp, {
              id: reservation.bookingId,
              fullName: reservation.guestName,
              email: reservation.guestEmail,
              phone: reservation.guestPhone,
              department: 'Real Estate & Property Allocation',
              subject: `${reservation.propertyName} (${reservation.unitName})`,
              preferredDate: reservation.checkIn,
              preferredTime: `Total $${reservation.total.toLocaleString()} · Due $${payableAmount.toLocaleString()}`,
              source: 'Property Reservation',
            })}
            target="_blank"
            rel="noreferrer"
            className="flex-1 py-3 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-xs font-bold text-white flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Pass</span>
          </a>
          <button
            onClick={handlePrintReceipt}
            className="flex-1 py-3 px-4 rounded-full border border-neutral-300 hover:border-black text-xs font-bold text-[#121212] flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Print Receipt</span>
          </button>
          <button
            onClick={() => {
              onClose();
              onViewReservations();
            }}
            className="flex-1 py-3 px-4 rounded-full bg-[#121212] hover:bg-black/85 text-xs font-bold text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>My Allocations</span>
          </button>
        </div>

        <button
          onClick={() => {
            onClose();
            onNavigateHome();
          }}
          className="w-full mt-3 py-2 text-xs text-[#717171] hover:text-[#121212] text-center font-medium cursor-pointer"
        >
          Return to Homepage
        </button>
      </div>
    </div>
  );
};
