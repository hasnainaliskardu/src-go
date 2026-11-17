import React, { useState, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Calendar as CalendarIcon,
  Sparkles,
  Check,
  MapPin,
  Link2,
  Copy,
  ShieldCheck,
  Maximize2,
  Layers,
} from 'lucide-react';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { GalleryModal } from '../components/modals/GalleryModal';
import { Property, PropertyUnit, BookingDetails } from '../types';

interface PropertyDetailsPageProps {
  property: Property;
  onNavigate: (path: string) => void;
  onProceedToCheckout: (booking: BookingDetails) => void;
}

function getTodayIso(): string {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

function resolveUnitTotalPrice(property: Property, unit: PropertyUnit): number {
  if (unit.pricePerNight >= 500) {
    return unit.pricePerNight;
  }
  return property.numericPrice || 25536;
}

export const PropertyDetailsPage: React.FC<PropertyDetailsPageProps> = ({
  property,
  onNavigate,
  onProceedToCheckout,
}) => {
  const defaultUnit = property.units[0] || {
    id: 'unit-default',
    name: 'Primary Unit / Plot',
    type: property.type,
    pricePerNight: property.numericPrice,
    available: true,
    bedrooms: property.bedrooms,
    bathrooms: property.bathrooms,
    areaSqFt: property.areaSqFt,
    features: property.amenities.slice(0, 3),
  };

  // Unit / Plot Selection
  const [selectedUnit, setSelectedUnit] = useState<PropertyUnit>(defaultUnit);

  // Gallery Modal
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [galleryStartIndex, setGalleryStartIndex] = useState(0);

  // Tabs
  const [activeTab, setActiveTab] = useState<'Description' | 'Specifications & Ownership' | 'Client Reviews'>('Description');

  // Shareable Link Copy Feedback
  const [linkCopied, setLinkCopied] = useState(false);

  // Preferred Site Visit / Token Allocation Date (Defaults to today)
  const now = new Date();
  const [calendarBaseMonth, setCalendarBaseMonth] = useState(now.getMonth());
  const [calendarYear, setCalendarYear] = useState(now.getFullYear());
  const [visitDate, setVisitDate] = useState<string>(getTodayIso());

  // Payment Structure Selection: 'token' (10% Booking Token Deposit) vs 'full' (Full Purchase Price)
  const [paymentPlan, setPaymentPlan] = useState<'token' | 'full'>('token');

  const unitTotalPrice = resolveUnitTotalPrice(property, selectedUnit);
  const tokenDepositAmount =
    property.pricePerNight >= 200 && property.pricePerNight < unitTotalPrice
      ? property.pricePerNight
      : Math.max(500, Math.round(unitTotalPrice * 0.1));

  const purchaseBreakdown = useMemo(() => {
    const subtotal = unitTotalPrice;
    const registryFee = 0; // Included in SRS direct developer allocation
    const payableNow = paymentPlan === 'full' ? subtotal : tokenDepositAmount;

    return {
      totalValue: subtotal,
      tokenDeposit: tokenDepositAmount,
      remainingBalance: Math.max(0, subtotal - tokenDepositAmount),
      registryFee,
      payableNow,
    };
  }, [unitTotalPrice, tokenDepositAmount, paymentPlan]);

  const shareableUrl =
    typeof window !== 'undefined' && window.location.origin
      ? `${window.location.origin}/property/${property.slug}`
      : `https://srspakistan.com/property/${property.slug}`;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(shareableUrl).catch(() => {});
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  // Calendar Helpers
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const handlePrevMonth = () => {
    if (calendarBaseMonth === 0) {
      setCalendarBaseMonth(11);
      setCalendarYear((y) => y - 1);
    } else {
      setCalendarBaseMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (calendarBaseMonth === 11) {
      setCalendarBaseMonth(0);
      setCalendarYear((y) => y + 1);
    } else {
      setCalendarBaseMonth((m) => m + 1);
    }
  };

  const renderMonth = (monthIndex: number, year: number) => {
    const firstDay = new Date(year, monthIndex, 1).getDay();
    const startingCol = (firstDay + 6) % 7;
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    const days: Array<number | null> = [];
    for (let i = 0; i < startingCol; i++) days.push(null);
    for (let d = 1; d <= daysInMonth; d++) days.push(d);

    const dayHeaders = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const todayStr = getTodayIso();

    return (
      <div className="min-w-0 w-full">
        <div className="text-center font-bold text-sm text-[#121212] mb-3">
          {monthNames[monthIndex]} {year}
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-[#717171] mb-2">
          {dayHeaders.map((dh, i) => (
            <div key={i} className="py-1">
              {dh}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-xs">
          {days.map((day, idx) => {
            if (!day) return <div key={`empty-${idx}`} className="h-9" />;

            const monthStr = String(monthIndex + 1).padStart(2, '0');
            const dayStr = String(day).padStart(2, '0');
            const currentDateStr = `${year}-${monthStr}-${dayStr}`;

            const isSelected = visitDate === currentDateStr;
            const isPast = currentDateStr < todayStr;

            return (
              <button
                key={currentDateStr}
                type="button"
                disabled={isPast}
                onClick={() => setVisitDate(currentDateStr)}
                className={`h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all cursor-pointer select-none ${
                  isPast
                    ? 'opacity-25 cursor-not-allowed text-[#717171]'
                    : isSelected
                    ? 'bg-[#121212] text-white shadow-sm'
                    : 'text-[#121212] hover:bg-[#CBCEED]/50'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const handleReserve = () => {
    const bookingDetails: BookingDetails = {
      propertyId: property.id,
      propertyName: property.name,
      propertyAddress: property.address,
      propertyImage: property.images[0],
      unitId: selectedUnit.id,
      unitName: `${selectedUnit.name} (${selectedUnit.areaSqFt.toLocaleString()} sq ft)`,
      checkIn: visitDate || getTodayIso(),
      checkOut: property.completionDate || 'Possession Ready',
      nights: 1,
      guests: 1,
      nightlyRate: unitTotalPrice,
      subtotal: purchaseBreakdown.totalValue,
      weeklyDiscount: 0,
      cleaningFee: 0,
      taxes: 0,
      total: purchaseBreakdown.totalValue,
      paymentOption: paymentPlan === 'full' ? 'full' : 'split',
      splitAmountNow: purchaseBreakdown.tokenDeposit,
      splitAmountLater: purchaseBreakdown.remainingBalance,
    };

    onProceedToCheckout(bookingDetails);
  };

  const isPlotOrCommercial =
    property.type === 'Plot / Land' ||
    property.type === 'Commercial' ||
    (selectedUnit.bedrooms === 0 && selectedUnit.bathrooms === 0);

  return (
    <div className="w-full bg-white text-[#121212] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-4 pb-20 space-y-8">
        {/* Clean Real Estate Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 text-xs text-[#717171]">
          <button
            onClick={() => onNavigate('/properties')}
            className="hover:text-[#121212] transition-colors cursor-pointer"
          >
            Properties &amp; Plots
          </button>
          <span>/</span>
          <span className="text-[#121212] font-semibold">{property.name}</span>
          <span>/</span>
          <span>Purchase &amp; Allocation</span>
        </nav>

        {/* TWO-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            {/* Property Header + Shareable URL Bar */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-sm shrink-0 border border-neutral-100">
                    <ImageWithFallback
                      src={property.images[0]}
                      alt={property.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#CBCEED] text-[#121212] text-[10px] font-extrabold uppercase tracking-wider">
                        {property.type}
                      </span>
                      <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Verified SRS Ownership Title
                      </span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121212]">
                      {property.name}
                    </h1>
                    <p className="text-xs text-[#717171] mt-0.5 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#121212]" />
                      <span>{property.address}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Visible Shareable Direct Property URL */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-neutral-50 border border-neutral-200/80 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <Link2 className="w-4 h-4 text-[#121212] shrink-0" />
                  <span className="text-[#717171] shrink-0 font-semibold">Property URL:</span>
                  <span className="font-mono font-bold text-[#121212] truncate">
                    {shareableUrl}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-neutral-200 hover:border-[#121212] text-[11px] font-bold text-[#121212] flex items-center gap-1.5 shrink-0 self-start sm:self-auto cursor-pointer"
                >
                  {linkCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>URL Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Property Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Unit / Plot Selector Pills */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#717171] block">
                Select Available Unit / Plot
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {property.units.map((unit) => {
                  const isSelected = selectedUnit.id === unit.id;
                  const uPrice = resolveUnitTotalPrice(property, unit);
                  return (
                    <button
                      key={unit.id}
                      onClick={() => setSelectedUnit(unit)}
                      className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                        isSelected
                          ? 'bg-[#121212] text-white shadow-md'
                          : 'bg-neutral-100 text-[#717171] hover:text-[#121212] hover:bg-neutral-200/80'
                      }`}
                    >
                      <span>{unit.name}</span>
                      <span className="opacity-75">· ${uPrice.toLocaleString()}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* PROPERTY IMAGE GALLERY */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {property.images.slice(0, 3).map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setGalleryStartIndex(idx);
                    setIsGalleryOpen(true);
                  }}
                  className="h-28 sm:h-36 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:opacity-90 transition-opacity"
                >
                  <ImageWithFallback
                    src={img}
                    alt={`${property.name} gallery ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              <div
                onClick={() => {
                  setGalleryStartIndex(Math.min(3, Math.max(0, property.images.length - 1)));
                  setIsGalleryOpen(true);
                }}
                className="relative h-28 sm:h-36 rounded-2xl overflow-hidden cursor-pointer shadow-sm group"
              >
                <ImageWithFallback
                  src={property.images[3] || property.images[0]}
                  alt={`${property.name} more photos`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 bg-black/55 flex items-center justify-center text-white font-extrabold text-sm sm:text-base group-hover:bg-black/65 transition-colors">
                  View Gallery ({property.images.length})
                </div>
              </div>
            </div>

            {/* SITE VISIT & TOKEN RESERVATION DATE CALENDAR */}
            <div className="rounded-[28px] border border-neutral-200/90 p-6 sm:p-8 bg-white shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 text-[#121212]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#121212]">
                    Schedule Site Visit / Allocation Signing Date
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    className="p-1.5 rounded-full hover:bg-neutral-100 transition-colors text-[#121212] cursor-pointer"
                    aria-label="Previous month"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    className="p-1.5 rounded-full hover:bg-neutral-100 transition-colors text-[#121212] cursor-pointer"
                    aria-label="Next month"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {renderMonth(calendarBaseMonth, calendarYear)}
                {renderMonth(
                  (calendarBaseMonth + 1) % 12,
                  calendarBaseMonth === 11 ? calendarYear + 1 : calendarYear
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-100 text-xs text-[#717171]">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#121212]" />
                    <span>Selected Visit / Allocation Date</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#121212]">
                  Selected Date: {visitDate}
                </span>
              </div>
            </div>

            {/* TABS: Description, Specifications & Ownership, Client Reviews */}
            <div className="space-y-6 pt-2">
              <div className="flex flex-wrap items-center gap-6 sm:gap-8 border-b border-neutral-200 pb-3 text-sm font-semibold">
                {(['Description', 'Specifications & Ownership', 'Client Reviews'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`cursor-pointer transition-colors relative pb-3 ${
                      activeTab === tab
                        ? 'text-[#121212] font-bold'
                        : 'text-[#717171] hover:text-[#121212]'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#121212] rounded-full" />
                    )}
                  </button>
                ))}
              </div>

              {activeTab === 'Description' && (
                <div className="space-y-4 text-sm text-[#717171] leading-relaxed">
                  <p>{property.description}</p>
                  <p>
                    Developed and backed by <strong className="text-[#121212]">SRS &amp; Co (Pvt) Ltd</strong>, {property.name} offers clear transferable title documentation, modern utility infrastructure, and flexible booking token allocation terms for domestic and overseas buyers.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                    <div className="p-4 rounded-2xl bg-neutral-50 text-[#121212]">
                      <span className="text-[10px] uppercase font-bold text-neutral-400 block">
                        Unit / Plot Category
                      </span>
                      <span className="font-bold text-sm">{selectedUnit.type}</span>
                    </div>
                    {!isPlotOrCommercial ? (
                      <>
                        <div className="p-4 rounded-2xl bg-neutral-50 text-[#121212]">
                          <span className="text-[10px] uppercase font-bold text-neutral-400 block">
                            Bedrooms
                          </span>
                          <span className="font-bold text-sm">{selectedUnit.bedrooms} Suites</span>
                        </div>
                        <div className="p-4 rounded-2xl bg-neutral-50 text-[#121212]">
                          <span className="text-[10px] uppercase font-bold text-neutral-400 block">
                            Bathrooms
                          </span>
                          <span className="font-bold text-sm">{selectedUnit.bathrooms} Baths</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="p-4 rounded-2xl bg-neutral-50 text-[#121212]">
                          <span className="text-[10px] uppercase font-bold text-neutral-400 block">
                            Property Type
                          </span>
                          <span className="font-bold text-sm">{property.type}</span>
                        </div>
                        <div className="p-4 rounded-2xl bg-neutral-50 text-[#121212]">
                          <span className="text-[10px] uppercase font-bold text-neutral-400 block">
                            Handover / Status
                          </span>
                          <span className="font-bold text-sm">{property.completionDate}</span>
                        </div>
                      </>
                    )}
                    <div className="p-4 rounded-2xl bg-neutral-50 text-[#121212]">
                      <span className="text-[10px] uppercase font-bold text-neutral-400 block">
                        Total Area
                      </span>
                      <span className="font-bold text-sm">
                        {selectedUnit.areaSqFt.toLocaleString()} sq ft
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Specifications & Ownership' && (
                <div className="space-y-6 text-sm">
                  <div>
                    <h4 className="font-bold text-[#121212] mb-3">Infrastructure &amp; Features</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#121212]">
                      {property.amenities.map((amenity, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-neutral-50">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-neutral-100 pt-4 space-y-2.5 text-xs text-[#717171]">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#121212]">Title &amp; Documentation</span>
                      <span>Verified Direct Transfer / Allotment Letter by SRS &amp; Co</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#121212]">Possession Timeline</span>
                      <span>{property.completionDate || 'Ready for Immediate Handover'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#121212]">Location Sector</span>
                      <span>{property.address}, {property.city}</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Client Reviews' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-6 p-6 rounded-2xl bg-neutral-50">
                    <div className="text-center pr-6 border-r border-neutral-200">
                      <span className="text-5xl font-extrabold text-[#121212]">
                        {property.rating}
                      </span>
                      <div className="flex items-center justify-center gap-1 text-xs font-bold text-[#121212] mt-1">
                        <Star className="w-4 h-4 fill-[#121212] text-[#121212]" />
                        <span>Buyer Rating</span>
                      </div>
                    </div>
                    <div className="text-xs text-[#717171] space-y-1">
                      <p className="font-bold text-[#121212]">Verified Property Owners &amp; Investors</p>
                      <p>Documentation: 5.0 · Build Quality: 4.9 · Location Value: 5.0</p>
                      <p>Based on {property.reviewsCount} verified SRS buyer assessments.</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl border border-neutral-100 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[#121212]">Dr. Farhan Malik</span>
                        <span className="text-[10px] text-neutral-400">Verified Owner</span>
                      </div>
                      <p className="text-xs text-[#717171] leading-relaxed">
                        "Transparent paperwork and smooth allotment handover for {selectedUnit.name}. The build standards and location value in {property.city} exceeded expectations."
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl border border-neutral-100 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[#121212]">Kamran Qureshi</span>
                        <span className="text-[10px] text-neutral-400">Overseas Investor</span>
                      </div>
                      <p className="text-xs text-[#717171] leading-relaxed">
                        "Completed my token allocation remotely with full corporate escrow verification. Reliable team across Islamabad and Skardu."
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: REAL ESTATE PURCHASE & ALLOCATION CARD */}
          <div className="lg:col-span-5 xl:col-span-4 sticky top-24 space-y-4">
            <div className="rounded-[28px] bg-[#CBCEED] p-6 sm:p-8 shadow-sm space-y-6 text-[#121212]">
              {/* Total Purchase Price Header */}
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#121212]/70 block">
                  Total Purchase Price
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl font-extrabold text-[#121212] tracking-tight tabular-nums">
                    ${unitTotalPrice.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-[#121212]/75 mt-1">
                  {property.address}, {property.city}
                </p>
              </div>

              {/* White Selection Summary Container */}
              <div className="rounded-2xl bg-white p-4 shadow-sm space-y-3">
                <div className="grid grid-cols-2 gap-3 pb-3 border-b border-neutral-100">
                  <div>
                    <span className="block text-[9px] font-extrabold uppercase tracking-wider text-neutral-400">
                      SELECTED UNIT / PLOT
                    </span>
                    <span className="block text-xs font-bold text-[#121212] mt-1">
                      {selectedUnit.name}
                    </span>
                  </div>
                  <div className="border-l border-neutral-100 pl-3">
                    <span className="block text-[9px] font-extrabold uppercase tracking-wider text-neutral-400">
                      AREA SIZE
                    </span>
                    <span className="block text-xs font-bold text-[#121212] mt-1">
                      {selectedUnit.areaSqFt.toLocaleString()} sq ft
                    </span>
                  </div>
                </div>

                <div className="pb-3 border-b border-neutral-100">
                  <label className="block text-[9px] font-extrabold uppercase tracking-wider text-neutral-400">
                    PREFERRED VISIT / SIGNING DATE
                  </label>
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full text-xs font-bold text-[#121212] focus:outline-none cursor-pointer mt-1 bg-transparent"
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#121212]">
                    <Layers className="w-3.5 h-3.5 text-[#717171]" />
                    <span>Payment Plan</span>
                  </div>
                  <select
                    value={paymentPlan}
                    onChange={(e) => setPaymentPlan(e.target.value as 'token' | 'full')}
                    className="text-xs font-bold text-[#121212] bg-neutral-100 px-3 py-1.5 rounded-full focus:outline-none cursor-pointer"
                  >
                    <option value="token">Token Deposit (${tokenDepositAmount.toLocaleString()})</option>
                    <option value="full">Full Purchase (${unitTotalPrice.toLocaleString()})</option>
                  </select>
                </div>
              </div>

              {/* Clean Purchase Breakdown */}
              <div className="space-y-2.5 text-xs text-[#121212] pt-2">
                <div className="flex items-center justify-between">
                  <span>Property / Unit Total Value</span>
                  <span className="font-semibold tabular-nums">
                    ${purchaseBreakdown.totalValue.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span>Documentation &amp; Title Verification</span>
                  <span className="font-semibold text-emerald-900">Included</span>
                </div>

                {paymentPlan === 'token' && (
                  <div className="flex items-center justify-between text-[#121212]/80">
                    <span>Balance Remaining Upon Transfer</span>
                    <span className="font-semibold tabular-nums">
                      ${purchaseBreakdown.remainingBalance.toLocaleString()}
                    </span>
                  </div>
                )}

                <div className="pt-3 border-t border-black/15 flex items-center justify-between font-extrabold text-sm text-[#121212]">
                  <span>{paymentPlan === 'full' ? 'Total Purchase Price' : 'Token Booking Due Now'}</span>
                  <span className="text-base tabular-nums">
                    ${purchaseBreakdown.payableNow.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Reserve Black Pill Button */}
              <button
                onClick={handleReserve}
                className="w-full py-4 rounded-full bg-[#121212] hover:bg-black/85 text-white text-sm font-extrabold tracking-wide transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                Reserve Property &amp; Proceed
              </button>

              <p className="text-center text-[11px] font-medium text-[#121212]/70">
                No payment deducted until escrow confirmation
              </p>
            </div>

            {/* Direct Corporate Inquiry Card */}
            <div
              onClick={() => onNavigate('/book-meeting')}
              className="rounded-2xl bg-white border border-neutral-200/90 p-4 shadow-sm flex items-center justify-between gap-3 group hover:border-[#121212] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#CBCEED]/60 flex items-center justify-center text-[#121212] shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-[#121212] leading-snug">
                    Request Custom Installment Schedule
                  </h5>
                  <p className="text-[11px] text-[#717171] mt-0.5">
                    Discuss flexible terms for {property.name}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#717171] group-hover:text-[#121212] group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        </div>
      </div>

      <GalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        images={property.images}
        initialIndex={galleryStartIndex}
        title={property.name}
      />
    </div>
  );
};
