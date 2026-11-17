import React, { useState } from 'react';
import {
  CreditCard,
  Lock,
  ChevronLeft,
  Building,
  ShieldCheck,
  Info,
} from 'lucide-react';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { BookingDetails, ConfirmedReservation } from '../types';

interface CheckoutPageProps {
  booking: BookingDetails;
  onNavigate: (path: string) => void;
  onConfirmBooking: (confirmed: ConfirmedReservation) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  booking,
  onNavigate,
  onConfirmBooking,
}) => {
  const [payOption, setPayOption] = useState<'full' | 'split'>(booking.paymentOption || 'split');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank_transfer'>('bank_transfer');

  // Form Fields (clean defaults without leaking owner info)
  const [cardNumber, setCardNumber] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [billingStreet, setBillingStreet] = useState('');
  const [billingApt, setBillingApt] = useState('');
  const [billingCity, setBillingCity] = useState('Skardu');
  const [billingZip, setBillingZip] = useState('');
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');

  const [isProcessing, setIsProcessing] = useState(false);

  const tokenDepositAmount =
    booking.splitAmountNow && booking.splitAmountNow > 0
      ? booking.splitAmountNow
      : Math.max(500, Math.round(booking.total * 0.1));
  const remainingBalance = Math.max(0, booking.total - tokenDepositAmount);
  const currentPayable = payOption === 'full' ? booking.total : tokenDepositAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const confirmed: ConfirmedReservation = {
        ...booking,
        bookingId: `SRS-ALLOT-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toISOString().split('T')[0],
        status: 'Confirmed',
        guestName: buyerName,
        guestEmail: buyerEmail,
        guestPhone: buyerPhone,
        paymentOption: payOption,
        splitAmountNow: payOption === 'split' ? tokenDepositAmount : undefined,
        splitAmountLater: payOption === 'split' ? remainingBalance : undefined,
        paymentMethod: paymentMethod === 'card' ? 'Credit / Debit Card' : 'Bank Wire Escrow',
      };

      onConfirmBooking(confirmed);
    }, 800);
  };

  return (
    <div className="w-full bg-white text-[#121212] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-4 pb-20 space-y-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#717171]">
          <button
            onClick={() => onNavigate('/properties')}
            className="hover:text-[#121212] transition-colors cursor-pointer"
          >
            Properties &amp; Plots
          </button>
          <span>/</span>
          <span className="font-medium text-[#121212]">{booking.propertyName}</span>
          <span>/</span>
          <span className="text-[#121212] font-semibold">Confirm Property Reservation</span>
        </nav>

        {/* Page Title */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121212]">
            Confirm Property Allocation
          </h1>
          <button
            onClick={() => onNavigate('/properties')}
            className="text-xs font-semibold text-[#717171] hover:text-[#121212] flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Properties</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            {/* Property & Unit Allocation Summary */}
            <div className="space-y-4 pb-6 border-b border-neutral-200">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#717171] block">
                    Selected Unit / Plot
                  </span>
                  <span className="text-base font-bold text-[#121212]">
                    {booking.propertyName} — {booking.unitName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/properties')}
                  className="text-xs font-bold text-[#121212] underline hover:opacity-75 cursor-pointer"
                >
                  Change Unit
                </button>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#717171] block">
                    Preferred Site Visit / Signing Date
                  </span>
                  <span className="text-sm font-semibold text-[#121212]">
                    {booking.checkIn} (Possession: {booking.checkOut})
                  </span>
                </div>
              </div>
            </div>

            {/* Choose Payment Plan */}
            <div className="space-y-4 pb-6 border-b border-neutral-200">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#121212]">
                  Choose purchase schedule
                </h3>
                <span className="text-xs text-[#717171]">Direct Developer Allocation</span>
              </div>

              <div className="space-y-3">
                <label
                  className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                    payOption === 'split'
                      ? 'border-[#121212] bg-neutral-50/70 shadow-sm'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payOption"
                      checked={payOption === 'split'}
                      onChange={() => setPayOption('split')}
                      className="accent-[#121212] w-4 h-4 cursor-pointer"
                    />
                    <div>
                      <span className="text-sm font-bold text-[#121212] block">
                        Pay Booking Token Deposit (${tokenDepositAmount.toLocaleString()})
                      </span>
                      <span className="text-xs text-[#717171]">
                        Lock unit/plot allocation now; remaining ${remainingBalance.toLocaleString()} upon title transfer.
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#121212] shrink-0">
                    ${tokenDepositAmount.toLocaleString()} due now
                  </span>
                </label>

                <label
                  className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                    payOption === 'full'
                      ? 'border-[#121212] bg-neutral-50/70 shadow-sm'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payOption"
                      checked={payOption === 'full'}
                      onChange={() => setPayOption('full')}
                      className="accent-[#121212] w-4 h-4 cursor-pointer"
                    />
                    <div>
                      <span className="text-sm font-bold text-[#121212] block">
                        Full Outright Purchase (${booking.total.toLocaleString()})
                      </span>
                      <span className="text-xs text-[#717171]">
                        Complete settlement for priority allotment certificate &amp; direct deed preparation.
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#121212] shrink-0">
                    ${booking.total.toLocaleString()}
                  </span>
                </label>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#121212]">
                  Settlement Method
                </h3>
                <div className="flex items-center gap-2 text-xs text-[#717171]">
                  <span className="font-semibold text-neutral-800">Corporate Escrow</span>
                  <span>·</span>
                  <span className="font-semibold text-neutral-800">VISA / MasterCard</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('bank_transfer')}
                  className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    paymentMethod === 'bank_transfer'
                      ? 'border-[#121212] bg-[#121212] text-white shadow-sm'
                      : 'border-neutral-200 text-[#121212] hover:bg-neutral-50'
                  }`}
                >
                  <Building className="w-4 h-4" />
                  <span>Bank Wire / Escrow Transfer</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-[#121212] bg-[#121212] text-white shadow-sm'
                      : 'border-neutral-200 text-[#121212] hover:bg-neutral-50'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Credit or Debit Card</span>
                </button>
              </div>

              {paymentMethod === 'card' ? (
                <div className="p-6 rounded-[24px] bg-neutral-50 border border-neutral-200/80 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1.5">
                      Card Number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm font-mono text-[#121212] focus:outline-none focus:border-[#121212]"
                      />
                      <Lock className="w-4 h-4 text-neutral-400 absolute right-4 top-3.5" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#121212] mb-1.5">
                        Expiration
                      </label>
                      <input
                        type="text"
                        required
                        value={cardExp}
                        onChange={(e) => setCardExp(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm font-mono text-[#121212] focus:outline-none focus:border-[#121212]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#121212] mb-1.5">
                        CVV
                      </label>
                      <input
                        type="text"
                        required
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="123"
                        className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm font-mono text-[#121212] focus:outline-none focus:border-[#121212]"
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-neutral-200/60 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#717171] block">
                      Buyer Billing Address
                    </span>
                    <input
                      type="text"
                      required
                      value={billingStreet}
                      onChange={(e) => setBillingStreet(e.target.value)}
                      placeholder="Street address / Sector"
                      className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        value={billingApt}
                        onChange={(e) => setBillingApt(e.target.value)}
                        placeholder="House / Office No."
                        className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
                      />
                      <input
                        type="text"
                        required
                        value={billingCity}
                        onChange={(e) => setBillingCity(e.target.value)}
                        placeholder="City"
                        className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
                      />
                      <input
                        type="text"
                        required
                        value={billingZip}
                        onChange={(e) => setBillingZip(e.target.value)}
                        placeholder="Postal code"
                        className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6 rounded-[24px] bg-neutral-50 border border-neutral-200/80 space-y-4">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-neutral-500 shrink-0 mt-0.5" />
                    <div className="text-xs text-[#717171] leading-relaxed">
                      <p className="font-bold text-[#121212]">
                        SRS &amp; Co (Pvt) Ltd — Corporate Real Estate Escrow
                      </p>
                      <p className="mt-1">
                        Submit your reservation request below to lock this unit/plot and receive verified corporate bank transfer instructions &amp; provisional allotment slip via email and WhatsApp.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Buyer Contact Information */}
              <div className="p-6 rounded-[24px] bg-neutral-50 border border-neutral-200/80 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#717171] block">
                  Buyer / Allottee Contact Details
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Applicant Full Name"
                      className="w-full bg-white px-4 py-2.5 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="name@domain.com"
                      className="w-full bg-white px-4 py-2.5 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      placeholder="+92 300 0000000"
                      className="w-full bg-white px-4 py-2.5 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: LIGHT LAVENDER ALLOCATION SUMMARY CARD */}
          <div className="lg:col-span-5 xl:col-span-4 sticky top-24 space-y-4">
            <div className="rounded-[28px] bg-[#CBCEED] p-6 sm:p-8 shadow-sm space-y-6 text-[#121212]">
              <div className="flex items-center gap-4 pb-4 border-b border-black/10">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-sm shrink-0 border border-white/60">
                  <ImageWithFallback
                    src={booking.propertyImage}
                    alt={booking.propertyName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#121212]">
                    {booking.propertyName}
                  </h4>
                  <p className="text-xs font-semibold text-[#121212]/80 mt-0.5">
                    {booking.unitName}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#121212]">
                  Allocation Price Summary
                </h3>
              </div>

              <div className="space-y-2.5 text-xs text-[#121212]">
                <div className="flex items-center justify-between">
                  <span>Total Property Value</span>
                  <span className="font-semibold tabular-nums">
                    ${booking.total.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span>Documentation &amp; Registry Setup</span>
                  <span className="font-semibold text-emerald-900">Included</span>
                </div>

                {payOption === 'split' && (
                  <div className="flex items-center justify-between text-[#121212]/80">
                    <span>Remaining Balance at Transfer</span>
                    <span className="font-semibold tabular-nums">
                      ${remainingBalance.toLocaleString()}
                    </span>
                  </div>
                )}

                <div className="pt-3 border-t border-black/15 flex items-center justify-between font-extrabold text-base text-[#121212]">
                  <span>{payOption === 'full' ? 'Total Settlement' : 'Token Deposit Due'}</span>
                  <span className="text-xl tabular-nums">${currentPayable.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 rounded-full bg-[#121212] hover:bg-black/85 disabled:opacity-75 text-white text-sm font-extrabold tracking-wide transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <span>Generating Allocation Hold...</span>
                ) : (
                  <span>Confirm Reservation (${currentPayable.toLocaleString()})</span>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] font-medium text-[#121212]/70 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-[#121212]" />
                <span>SRS &amp; Co (Pvt) Ltd Verified Reservation Desk</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
