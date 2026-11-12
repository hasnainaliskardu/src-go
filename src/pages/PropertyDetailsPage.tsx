import React, { useState, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Users,
  Calendar as CalendarIcon,
  Sparkles,
  ShieldCheck,
  Check,
  Building,
  MapPin,
  Clock,
  Wifi,
  Waves,
  Car,
  Flame,
  ArrowRight,
} from 'lucide-react';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { GalleryModal } from '../components/modals/GalleryModal';
import { Property, BookingDetails } from '../types';

interface PropertyDetailsPageProps {
  property: Property;
  onNavigate: (path: string) => void;
  onProceedToCheckout: (booking: BookingDetails) => void;
}

export const PropertyDetailsPage: React.FC<PropertyDetailsPageProps> = ({
  property,
  onNavigate,
  onProceedToCheckout,
}) => {
  // Unit Selection
  const [selectedUnit, setSelectedUnit] = useState(property.units[0]);

  // Gallery Modal
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [galleryStartIndex, setGalleryStartIndex] = useState(0);

  // Tabs
  const [activeTab, setActiveTab] = useState<'Description' | 'Info' | 'Guests rating'>('Description');

  // Calendar State (Defaulting to March 2025 & April 2025 to match the reference screenshot)
  const [calendarBaseMonth, setCalendarBaseMonth] = useState(2); // 0 = Jan, 2 = March
  const [calendarYear, setCalendarYear] = useState(2025);

  // Selected Booking Dates (Default: March 20, 2025 to March 28, 2025 = 8-9 nights matching Screenshot 3)
  const [checkInDate, setCheckInDate] = useState<string>('2025-03-20');
  const [checkOutDate, setCheckOutDate] = useState<string>('2025-03-28');
  const [guestsCount, setGuestsCount] = useState<number>(2);

  // Nightly Pricing Rates (Base: $75, Weekend / High season: $85)
  const baseRate = selectedUnit.pricePerNight || 75;
  const weekendRate = baseRate + 10;

  // Calculate Nights & Breakdown
  const bookingCalculation = useMemo(() => {
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);

    let nights = Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
    if (isNaN(nights) || nights < 1) nights = 1;

    // Distribute nights into standard and weekend
    const regularNights = Math.max(1, Math.floor(nights * 0.7));
    const peakNights = nights - regularNights;

    const subtotal = regularNights * baseRate + peakNights * weekendRate;
    const weeklyDiscount = nights >= 7 ? subtotal * 0.12 : 0;
    const cleaningFee = property.cleaningFee || 85;
    const taxes = Math.round((subtotal - weeklyDiscount) * 0.125);
    const total = subtotal - weeklyDiscount + cleaningFee + taxes;

    return {
      nights,
      regularNights,
      peakNights,
      subtotal,
      weeklyDiscount,
      cleaningFee,
      taxes,
      total,
    };
  }, [checkInDate, checkOutDate, baseRate, weekendRate, property.cleaningFee]);

  // Calendar Helpers
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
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

  const handleDateClick = (dateStr: string) => {
    if (!checkInDate || (checkInDate && checkOutDate)) {
      setCheckInDate(dateStr);
      setCheckOutDate('');
    } else {
      if (new Date(dateStr) > new Date(checkInDate)) {
        setCheckOutDate(dateStr);
      } else {
        setCheckInDate(dateStr);
        setCheckOutDate('');
      }
    }
  };

  // Render month calendar grid
  const renderMonth = (monthIndex: number, year: number) => {
    const firstDay = new Date(year, monthIndex, 1).getDay(); // 0 is Sunday
    // Adjust so Monday is 0, Sunday is 6
    const startingCol = (firstDay + 6) % 7;
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    const days = [];
    // Leading empty spaces
    for (let i = 0; i < startingCol; i++) {
      days.push(null);
    }
    // Days of month
    for (let d = 1; d <= daysInMonth; d++) {
      days.push(d);
    }

    const dayHeaders = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

    return (
      <div className="flex-1 min-w-[270px]">
        <div className="text-center font-bold text-sm text-[#121212] mb-4">
          {monthNames[monthIndex]} {year}
        </div>

        {/* Days of week */}
        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-[#717171] mb-2">
          {dayHeaders.map((dh, i) => (
            <div key={i} className="py-1">
              {dh}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-y-1 text-center text-xs">
          {days.map((day, idx) => {
            if (!day) {
              return <div key={`empty-${idx}`} className="h-10" />;
            }

            const monthStr = String(monthIndex + 1).padStart(2, '0');
            const dayStr = String(day).padStart(2, '0');
            const currentDateStr = `${year}-${monthStr}-${dayStr}`;

            const isStart = checkInDate === currentDateStr;
            const isEnd = checkOutDate === currentDateStr;
            const isInRange =
              checkInDate &&
              checkOutDate &&
              new Date(currentDateStr) > new Date(checkInDate) &&
              new Date(currentDateStr) < new Date(checkOutDate);

            // Unavailable mock dates (e.g. past or booked: days 1-4)
            const isUnavailable = monthIndex === 2 && day < 5;

            // Price for cell
            const cellPrice = (idx % 7 === 5 || idx % 7 === 6) ? weekendRate : baseRate;

            return (
              <button
                key={currentDateStr}
                disabled={isUnavailable}
                onClick={() => handleDateClick(currentDateStr)}
                className={`h-11 flex flex-col items-center justify-center transition-all cursor-pointer relative select-none ${
                  isUnavailable ? 'opacity-25 cursor-not-allowed' : 'hover:opacity-85'
                } ${
                  isInRange ? 'bg-[#CBCEED]/40' : ''
                } ${
                  isStart ? 'bg-gradient-to-r from-transparent to-[#CBCEED]/40 rounded-l-full' : ''
                } ${
                  isEnd ? 'bg-gradient-to-l from-transparent to-[#CBCEED]/40 rounded-r-full' : ''
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                    isStart || isEnd
                      ? 'bg-[#121212] text-white'
                      : isInRange
                      ? 'text-[#121212]'
                      : 'text-[#121212]'
                  }`}
                >
                  {day}
                </div>
                <span
                  className={`text-[9px] font-medium leading-none ${
                    isStart || isEnd ? 'text-[#121212] font-bold' : 'text-[#717171]'
                  }`}
                >
                  ${cellPrice}
                </span>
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
      unitName: selectedUnit.name,
      checkIn: checkInDate || '2025-03-20',
      checkOut: checkOutDate || '2025-03-28',
      nights: bookingCalculation.nights,
      guests: guestsCount,
      nightlyRate: baseRate,
      subtotal: bookingCalculation.subtotal,
      weeklyDiscount: bookingCalculation.weeklyDiscount,
      cleaningFee: bookingCalculation.cleaningFee,
      taxes: bookingCalculation.taxes,
      total: bookingCalculation.total,
      paymentOption: 'full',
    };

    onProceedToCheckout(bookingDetails);
  };

  return (
    <div className="w-full bg-white text-[#121212] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-4 pb-20 space-y-8">
        {/* Breadcrumb matching Screenshot 3: Rent Properties < 786 SW 123th Ave < Rent */}
        <nav className="flex items-center gap-2 text-xs text-[#717171]">
          <button
            onClick={() => onNavigate('/properties')}
            className="hover:text-[#121212] transition-colors cursor-pointer"
          >
            Rent Properties
          </button>
          <span>&lt;</span>
          <span className="text-[#121212] font-semibold">{property.name}</span>
          <span>&lt;</span>
          <span>Rent</span>
        </nav>

        {/* ========================================================= */}
        {/* TWO-COLUMN LAYOUT: MAIN CONTENT (LEFT) & BOOKING WIDGET   */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* ======================================================= */}
          {/* LEFT COLUMN: PROPERTY DETAILS, CALENDAR, TABS, GALLERY  */}
          {/* ======================================================= */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            {/* Header Lockup: Avatar Icon + Property Name */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-sm shrink-0 border border-neutral-100">
                <ImageWithFallback
                  src={property.images[0]}
                  alt={property.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121212]">
                  {property.name}
                </h1>
                <p className="text-xs text-[#717171] mt-0.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#121212]" />
                  <span>{property.address}</span>
                  <span className="text-neutral-300">·</span>
                  <span className="font-semibold text-emerald-700">Verified SRC Mountain Estate</span>
                </p>
              </div>
            </div>

            {/* Apartment / Unit Selector Pills (Screenshot 3: Apt 4043, Apt 4044 A, Apt 2045 B) */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {property.units.map((unit) => {
                const isSelected = selectedUnit.id === unit.id;
                return (
                  <button
                    key={unit.id}
                    onClick={() => setSelectedUnit(unit)}
                    className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#121212] text-white shadow-md'
                        : 'bg-neutral-100 text-[#717171] hover:text-[#121212] hover:bg-neutral-200/80'
                    }`}
                  >
                    {unit.name}
                  </button>
                );
              })}
            </div>

            {/* ===================================================== */}
            {/* INTERACTIVE TWO-MONTH AVAILABILITY CALENDAR           */}
            {/* ===================================================== */}
            <div className="rounded-[28px] border border-neutral-200/90 p-6 sm:p-8 bg-white shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 text-[#121212]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#121212]">
                    Select Dates & Availability
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevMonth}
                    className="p-1.5 rounded-full hover:bg-neutral-100 transition-colors text-[#121212]"
                    aria-label="Previous month"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNextMonth}
                    className="p-1.5 rounded-full hover:bg-neutral-100 transition-colors text-[#121212]"
                    aria-label="Next month"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Two Months Side-by-Side on Desktop */}
              <div className="flex flex-col md:flex-row gap-8 justify-between">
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
                    <span>Selected</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#CBCEED]" />
                    <span>Stay Duration</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-neutral-200" />
                    <span>Unavailable</span>
                  </div>
                </div>
                <span className="text-[11px] font-medium">
                  {checkInDate && checkOutDate ? (
                    <strong className="text-[#121212]">
                      {checkInDate} to {checkOutDate} ({bookingCalculation.nights} nights)
                    </strong>
                  ) : (
                    'Select check-in and checkout dates above'
                  )}
                </span>
              </div>
            </div>

            {/* ===================================================== */}
            {/* PROPERTY IMAGE GALLERY (4 Thumbnails with +10 Overlay) */}
            {/* ===================================================== */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {property.images.slice(0, 3).map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setGalleryStartIndex(idx);
                    setIsGalleryOpen(true);
                  }}
                  className="h-28 sm:h-32 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:opacity-90 transition-opacity"
                >
                  <ImageWithFallback
                    src={img}
                    alt={`${property.name} gallery ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              {/* 4th Image with "+10" Overlay matching Screenshot 3 */}
              <div
                onClick={() => {
                  setGalleryStartIndex(3);
                  setIsGalleryOpen(true);
                }}
                className="relative h-28 sm:h-32 rounded-2xl overflow-hidden cursor-pointer shadow-sm group"
              >
                <ImageWithFallback
                  src={property.images[3] || property.images[0]}
                  alt={`${property.name} more photos`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-extrabold text-xl group-hover:bg-black/70 transition-colors">
                  +10
                </div>
              </div>
            </div>

            {/* ===================================================== */}
            {/* TABS: Description, Info, Guests Rating                */}
            {/* ===================================================== */}
            <div className="space-y-6 pt-4">
              {/* Tab Navigation */}
              <div className="flex items-center gap-8 border-b border-neutral-200 pb-3 text-sm font-semibold">
                {(['Description', 'Info', 'Guests rating'] as const).map((tab) => (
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

              {/* Tab 1: Description */}
              {activeTab === 'Description' && (
                <div className="space-y-4 text-sm text-[#717171] leading-relaxed">
                  <p>{property.description}</p>
                  <p>
                    Every architectural detail in {property.name} has been curated to merge alpine serenity with world-class residential comforts. The master suite features expansive frameless windows overlooking the Karakoram ridges, while the open-plan gourmet kitchen is fitted with integrated German appliances and custom granite worktops sourced from local quarries.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                    <div className="p-4 rounded-2xl bg-neutral-50 text-[#121212]">
                      <span className="text-[10px] uppercase font-bold text-neutral-400 block">Unit Type</span>
                      <span className="font-bold text-sm">{selectedUnit.type}</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-neutral-50 text-[#121212]">
                      <span className="text-[10px] uppercase font-bold text-neutral-400 block">Bedrooms</span>
                      <span className="font-bold text-sm">{selectedUnit.bedrooms} Suites</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-neutral-50 text-[#121212]">
                      <span className="text-[10px] uppercase font-bold text-neutral-400 block">Bathrooms</span>
                      <span className="font-bold text-sm">{selectedUnit.bathrooms} Luxury Baths</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-neutral-50 text-[#121212]">
                      <span className="text-[10px] uppercase font-bold text-neutral-400 block">Floor Area</span>
                      <span className="font-bold text-sm">{selectedUnit.areaSqFt} sq ft</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Info */}
              {activeTab === 'Info' && (
                <div className="space-y-6 text-sm">
                  <div>
                    <h4 className="font-bold text-[#121212] mb-3">Amenities & Specifications</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#121212]">
                      {property.amenities.map((amenity, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-neutral-50">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-neutral-100 pt-4 space-y-2 text-xs text-[#717171]">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#121212]">Check-In Window</span>
                      <span>From 2:00 PM (Keyless Digital Code & Concierge Available)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#121212]">Check-Out Time</span>
                      <span>11:00 AM (Late checkout on request)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#121212]">Heating & Power</span>
                      <span>24/7 Geothermal Floor Heating & Solar Backup Microgrid</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Guests rating */}
              {activeTab === 'Guests rating' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-6 p-6 rounded-2xl bg-neutral-50">
                    <div className="text-center pr-6 border-r border-neutral-200">
                      <span className="text-5xl font-extrabold text-[#121212]">
                        {property.rating}
                      </span>
                      <div className="flex items-center justify-center gap-1 text-xs font-bold text-[#121212] mt-1">
                        <Star className="w-4 h-4 fill-[#121212] text-[#121212]" />
                        <span>Overall Rating</span>
                      </div>
                    </div>
                    <div className="text-xs text-[#717171] space-y-1">
                      <p className="font-bold text-[#121212]">Verified Guest Feedback</p>
                      <p>Cleanliness: 5.0 · Accuracy: 4.9 · Location: 5.0 · Check-in: 5.0</p>
                      <p>Based on {property.reviewsCount} verified guest reviews in Skardu.</p>
                    </div>
                  </div>

                  {/* Sample Reviews */}
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl border border-neutral-100 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[#121212]">Dr. Farhan Malik</span>
                        <span className="text-[10px] text-neutral-400">March 2025</span>
                      </div>
                      <p className="text-xs text-[#717171] leading-relaxed">
                        "The floor-to-ceiling mountain views from {selectedUnit.name} are unforgettable. The heated floors and quiet Scandinavian ventilation made our winter stay exceedingly comfortable."
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl border border-neutral-100 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[#121212]">Elena Rostova</span>
                        <span className="text-[10px] text-neutral-400">February 2025</span>
                      </div>
                      <p className="text-xs text-[#717171] leading-relaxed">
                        "Unrivaled quality in northern Pakistan. Seamless reservation, reliable high-speed fiber for remote work, and instant concierge response."
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ======================================================= */}
          {/* RIGHT COLUMN: LIGHT LAVENDER (#CBCEED) BOOKING CARD     */}
          {/* ======================================================= */}
          <div className="lg:col-span-5 xl:col-span-4 sticky top-24 space-y-4">
            {/* Main Booking Card (Screenshot 3) */}
            <div className="rounded-[28px] bg-[#CBCEED] p-6 sm:p-8 shadow-sm space-y-6 text-[#121212]">
              {/* Header: from $75 / night */}
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xs font-semibold text-[#121212]/80">from</span>
                  <span className="text-4xl font-extrabold text-[#121212] tracking-tight">
                    ${baseRate}
                  </span>
                  <span className="text-sm font-semibold text-[#121212]">/ night</span>
                </div>
                <p className="text-xs text-[#121212]/75 mt-1">
                  898 SW 769th Ave, {property.city}
                </p>
              </div>

              {/* White Container for Check-in / Checkout / Guests */}
              <div className="rounded-2xl bg-white p-4 shadow-sm space-y-3">
                <div className="grid grid-cols-2 gap-2 pb-3 border-b border-neutral-100">
                  <div>
                    <label className="block text-[9px] font-extrabold uppercase tracking-wider text-neutral-400">
                      CHECK-IN
                    </label>
                    <input
                      type="date"
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full text-xs font-bold text-[#121212] focus:outline-none cursor-pointer mt-1 bg-transparent"
                    />
                  </div>
                  <div className="border-l border-neutral-100 pl-3">
                    <label className="block text-[9px] font-extrabold uppercase tracking-wider text-neutral-400">
                      CHECKOUT
                    </label>
                    <input
                      type="date"
                      value={checkOutDate}
                      onChange={(e) => setCheckOutDate(e.target.value)}
                      className="w-full text-xs font-bold text-[#121212] focus:outline-none cursor-pointer mt-1 bg-transparent"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#121212]">
                    <Users className="w-3.5 h-3.5 text-[#717171]" />
                    <span>Guests</span>
                  </div>
                  <select
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Number(e.target.value))}
                    className="text-xs font-bold text-[#121212] bg-neutral-100 px-3 py-1 rounded-full focus:outline-none cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Itemized Price Breakdown (Screenshot 3) */}
              <div className="space-y-2.5 text-xs text-[#121212] pt-2">
                <div className="flex items-center justify-between">
                  <span>
                    ${baseRate} × {bookingCalculation.regularNights} nights + ${weekendRate} × {bookingCalculation.peakNights} nights
                  </span>
                  <span className="font-semibold">
                    ${bookingCalculation.subtotal.toFixed(2)}
                  </span>
                </div>

                {bookingCalculation.weeklyDiscount > 0 && (
                  <div className="flex items-center justify-between text-emerald-900 font-semibold">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Weekly Discount 12% off
                    </span>
                    <span>-${bookingCalculation.weeklyDiscount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span>Cleaning fee</span>
                  <span className="font-semibold">
                    ${bookingCalculation.cleaningFee.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span>Taxes (GB Lodging Tax)</span>
                  <span className="font-semibold">
                    ${bookingCalculation.taxes.toFixed(2)}
                  </span>
                </div>

                <div className="pt-3 border-t border-black/15 flex items-center justify-between font-extrabold text-sm text-[#121212]">
                  <span>Total</span>
                  <span className="text-base">${bookingCalculation.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Reserve Black Pill Button */}
              <button
                onClick={handleReserve}
                className="w-full py-4 rounded-full bg-[#121212] hover:bg-black/85 text-white text-sm font-extrabold tracking-wide transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                Reserve
              </button>

              <p className="text-center text-[11px] font-medium text-[#121212]/70">
                You won't be charged yet
              </p>
            </div>

            {/* Promo Card below booking widget (Screenshot 3) */}
            <div className="rounded-2xl bg-white border border-neutral-200/90 p-4 shadow-sm flex items-center justify-between gap-3 group hover:border-[#121212] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#CBCEED]/60 flex items-center justify-center text-[#121212] shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-[#121212] leading-snug">
                    Learn how to get more discounts
                  </h5>
                  <p className="text-[11px] text-[#717171] mt-0.5">
                    Check all 898 SW 769th Ave special offers
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#717171] group-hover:text-[#121212] group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        </div>
      </div>

      {/* Full Screen Gallery Lightbox */}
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
