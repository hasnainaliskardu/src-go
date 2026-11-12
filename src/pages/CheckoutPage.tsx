import React, { useState } from 'react';
import {
  CreditCard,
  Lock,
  ChevronLeft,
  Building,
  ShieldCheck,
  CheckCircle2,
  Info,
  Calendar,
  Users,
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
  // Payment Options: full vs split
  const [payOption, setPayOption] = useState<'full' | 'split'>('full');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank_transfer'>('card');

  // Form Fields
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExp, setCardExp] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('888');
  const [billingStreet, setBillingStreet] = useState('Main Boulevard, Kachura Sector');
  const [billingApt, setBillingApt] = useState('Villa Suite 4');
  const [billingCity, setBillingCity] = useState('Skardu');
  const [billingZip, setBillingZip] = useState('16100');
  const [guestName, setGuestName] = useState('Hasnain Ali');
  const [guestEmail, setGuestEmail] = useState('hasnainaliskardu@gmail.com');
  const [guestPhone, setGuestPhone] = useState('+92 300 8594123');

  const [isProcessing, setIsProcessing] = useState(false);

  // Split calculations
  const splitAmountNow = Math.round(booking.total * 0.5);
  const splitAmountLater = booking.total - splitAmountNow;
  const currentPayable = payOption === 'full' ? booking.total : splitAmountNow;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const confirmed: ConfirmedReservation = {
        ...booking,
        bookingId: `SRC-RES-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toISOString().split('T')[0],
        status: 'Confirmed',
        guestName,
        guestEmail,
        guestPhone,
        paymentOption: payOption,
        splitAmountNow: payOption === 'split' ? splitAmountNow : undefined,
        splitAmountLater: payOption === 'split' ? splitAmountLater : undefined,
        paymentMethod: paymentMethod === 'card' ? 'Credit Card' : 'Bank Transfer Escrow',
      };

      onConfirmBooking(confirmed);
    }, 900);
  };

  return (
    <div className="w-full bg-white text-[#121212] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-4 pb-20 space-y-8">
        {/* Breadcrumb: Rent Properties < 786 SW 123th Ave < Rent < Confirm and Pay */}
        <nav className="flex items-center gap-2 text-xs text-[#717171]">
          <button
            onClick={() => onNavigate('/properties')}
            className="hover:text-[#121212] transition-colors"
          >
            Rent Properties
          </button>
          <span>&lt;</span>
          <button
            onClick={() => onNavigate(`/properties`)}
            className="hover:text-[#121212] transition-colors font-medium"
          >
            {booking.propertyName}
          </button>
          <span>&lt;</span>
          <span>Rent</span>
          <span>&lt;</span>
          <span className="text-[#121212] font-semibold">Confirm and Pay</span>
        </nav>

        {/* Page Title */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121212]">
            Confirm and Pay
          </h1>
          <button
            onClick={() => onNavigate('/properties')}
            className="text-xs font-semibold text-[#717171] hover:text-[#121212] flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Cancel</span>
          </button>
        </div>

        {/* ========================================================= */}
        {/* TWO-COLUMN LAYOUT (Matching Screenshot 2 & 6)             */}
        {/* ========================================================= */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* ======================================================= */}
          {/* LEFT COLUMN: DATES, GUESTS, PAYMENT OPTIONS, INPUTS     */}
          {/* ======================================================= */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            {/* Stay Summary Section */}
            <div className="space-y-4 pb-6 border-b border-neutral-200">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#717171] block">
                    Dates
                  </span>
                  <span className="text-base font-bold text-[#121212]">
                    {booking.checkIn} – {booking.checkOut} · {booking.nights} nights
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/properties')}
                  className="text-xs font-bold text-[#121212] underline hover:opacity-75 cursor-pointer"
                >
                  Edit
                </button>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#717171] block">
                    Guests
                  </span>
                  <span className="text-sm font-semibold text-[#121212]">
                    {booking.guests} {booking.guests === 1 ? 'person' : 'people'} (All suites included)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/properties')}
                  className="text-xs font-bold text-[#121212] underline hover:opacity-75 cursor-pointer"
                >
                  Learn more
                </button>
              </div>
            </div>

            {/* Choose How To Pay */}
            <div className="space-y-4 pb-6 border-b border-neutral-200">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#121212]">
                  Choose how to pay
                </h3>
                <span className="text-xs text-[#717171]">Zero interest deposit option</span>
              </div>

              <div className="space-y-3">
                {/* Radio Option 1: Pay now */}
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
                        Pay ${booking.total.toFixed(2)} now
                      </span>
                      <span className="text-xs text-[#717171]">
                        Immediate guaranteed reservation & instant digital pin code.
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#121212]">
                    ${booking.total.toFixed(2)}
                  </span>
                </label>

                {/* Radio Option 2: Pay part now, part later */}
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
                        Pay part now, part later
                      </span>
                      <span className="text-xs text-[#717171]">
                        ${splitAmountNow.toFixed(2)} now, ${splitAmountLater.toFixed(2)} on {booking.checkOut}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#121212]">
                    ${splitAmountNow.toFixed(2)} due today
                  </span>
                </label>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#121212]">
                  Payment method
                </h3>
                <div className="flex items-center gap-2 text-xs text-[#717171]">
                  <span className="font-semibold text-neutral-800">VISA</span>
                  <span>·</span>
                  <span className="font-semibold text-neutral-800">MasterCard</span>
                  <span>·</span>
                  <span className="font-semibold text-neutral-800">HBL Escrow</span>
                </div>
              </div>

              {/* Method Tabs */}
              <div className="grid grid-cols-2 gap-3">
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
                  <span>Bank Wire / Local Escrow</span>
                </button>
              </div>

              {/* Card Inputs */}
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

                  {/* Billing Address */}
                  <div className="pt-2 border-t border-neutral-200/60 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#717171] block">
                      Billing Address
                    </span>
                    <div>
                      <input
                        type="text"
                        required
                        value={billingStreet}
                        onChange={(e) => setBillingStreet(e.target.value)}
                        placeholder="Street address"
                        className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <input
                          type="text"
                          value={billingApt}
                          onChange={(e) => setBillingApt(e.target.value)}
                          placeholder="Apt or suite"
                          className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          required
                          value={billingCity}
                          onChange={(e) => setBillingCity(e.target.value)}
                          placeholder="City (e.g. Skardu)"
                          className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
                        />
                      </div>
                      <div>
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
                </div>
              ) : (
                <div className="p-6 rounded-[24px] bg-neutral-50 border border-neutral-200/80 space-y-4">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-neutral-500 shrink-0 mt-0.5" />
                    <div className="text-xs text-[#717171] leading-relaxed">
                      <p className="font-bold text-[#121212]">
                        SRC Direct Corporate Escrow Transfer
                      </p>
                      <p className="mt-1">
                        Bank: Meezan Bank Ltd. (Skardu Prestige Branch)
                        <br />
                        Account Title: SRC Luxury Developments (Pvt) Ltd.
                        <br />
                        IBAN: PK64MEZN0099881122334455
                      </p>
                      <p className="mt-2 text-neutral-500">
                        A booking hold will be initiated immediately upon submission.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Guest Information */}
              <div className="p-6 rounded-[24px] bg-neutral-50 border border-neutral-200/80 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#717171] block">
                  Lead Guest Details
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full bg-white px-4 py-2.5 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1">
                      Email for Confirmation
                    </label>
                    <input
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="w-full bg-white px-4 py-2.5 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ======================================================= */}
          {/* RIGHT COLUMN: LIGHT LAVENDER SUMMARY CARD (Screenshot 2) */}
          {/* ======================================================= */}
          <div className="lg:col-span-5 xl:col-span-4 sticky top-24 space-y-4">
            <div className="rounded-[28px] bg-[#CBCEED] p-6 sm:p-8 shadow-sm space-y-6 text-[#121212]">
              {/* Property Snapshot */}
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

              {/* Price Details Heading */}
              <div>
                <h3 className="text-lg font-bold text-[#121212]">
                  Price details
                </h3>
              </div>

              {/* Itemized Price Details */}
              <div className="space-y-2.5 text-xs text-[#121212]">
                <div className="flex items-center justify-between">
                  <span>${booking.nightlyRate} × {booking.nights} nights</span>
                  <span className="font-semibold">${booking.subtotal.toFixed(2)}</span>
                </div>

                {booking.weeklyDiscount > 0 && (
                  <div className="flex items-center justify-between font-semibold text-emerald-900">
                    <span>Weekly Discount 12% off</span>
                    <span>-${booking.weeklyDiscount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span>Cleaning fee</span>
                  <span className="font-semibold">${booking.cleaningFee.toFixed(2)}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span>Taxes</span>
                  <span className="font-semibold">${booking.taxes.toFixed(2)}</span>
                </div>

                <div className="pt-3 border-t border-black/15 flex items-center justify-between font-extrabold text-base text-[#121212]">
                  <span>Total</span>
                  <span className="text-xl">${booking.total.toFixed(2)}</span>
                </div>

                {payOption === 'split' && (
                  <div className="pt-2 text-xs font-bold text-[#121212] flex items-center justify-between border-t border-black/10">
                    <span>Due Now</span>
                    <span className="text-base">${splitAmountNow.toFixed(2)}</span>
                  </div>
                )}
              </div>

              {/* Black Pill Payment Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 rounded-full bg-[#121212] hover:bg-black/85 disabled:opacity-75 text-white text-sm font-extrabold tracking-wide transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <span>Securing Reservation...</span>
                ) : (
                  <span>Confirm and Pay ${currentPayable.toFixed(2)}</span>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] font-medium text-[#121212]/70 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-[#121212]" />
                <span>Encrypted 256-bit SSL Checkout · Safe Demo Mode</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
