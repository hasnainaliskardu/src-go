import React, { useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  Phone,
  Video,
  Building,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  Factory,
  Sprout,
  Truck,
  Headphones,
  User,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { useSiteData } from '../../context/SiteDataContext';
import { buildLeadWhatsAppUrl } from '../../utils/notifications';

interface BookCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDepartment?: string;
}

export const BookCallModal: React.FC<BookCallModalProps> = ({
  isOpen,
  onClose,
  initialDepartment = 'Real Estate Residencies',
}) => {
  const { siteData, addBooking } = useSiteData();
  const corporateProjects = siteData.projects;

  const today = new Date();
  const todayIso = today.toISOString().split('T')[0];

  // Form State
  const [selectedDepartment, setSelectedDepartment] = useState(initialDepartment);
  const [selectedDate, setSelectedDate] = useState(todayIso);
  const [selectedTime, setSelectedTime] = useState('11:30 AM – 12:15 PM');
  const [callChannel, setCallChannel] = useState<'video' | 'phone' | 'in_person'>('video');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  // Calendar State (defaults dynamically to current month & year)
  const [calendarMonth, setCalendarMonth] = useState(today.getMonth());
  const [calendarYear, setCalendarYear] = useState(today.getFullYear());

  if (!isOpen) return null;

  const departments = [
    { name: 'Real Estate Residencies', icon: Building2 },
    { name: 'Civil Construction', icon: Building },
    { name: 'Pipe Factory Supply', icon: Factory },
    { name: 'SRS Farm Center', icon: Sprout },
    { name: 'Crusher Plant Aggregates', icon: Truck },
    { name: 'Harmayun Z BPO', icon: Headphones },
    { name: 'General Executive Liaison', icon: ShieldCheck },
  ];

  const timeSlots = [
    '10:00 AM – 10:45 AM',
    '11:30 AM – 12:15 PM',
    '02:00 PM – 02:45 PM',
    '03:30 PM – 04:15 PM',
    '05:00 PM – 05:45 PM',
  ];

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const handlePrevMonth = () => {
    if (calendarMonth === 0) {
      setCalendarMonth(11);
      setCalendarYear((prev) => prev - 1);
    } else {
      setCalendarMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (calendarMonth === 11) {
      setCalendarMonth(0);
      setCalendarYear((prev) => prev + 1);
    } else {
      setCalendarMonth((prev) => prev + 1);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const generatedRef = `SRS-CALL-${Math.floor(100000 + Math.random() * 900000)}`;
    await addBooking({
      id: generatedRef,
      fullName,
      email,
      phone,
      companyName: company,
      department: selectedDepartment,
      subject: notes ? notes.slice(0, 80) : `Executive Call — ${selectedDepartment}`,
      preferredDate: selectedDate,
      preferredTime: selectedTime,
      message: notes,
      status: 'Confirmed',
      source: 'Book a Call',
      channel: callChannel,
    });

    setBookingRef(generatedRef);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleDownloadICS = () => {
    const icsData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//SRS Co. Private Limited//Corporate Call Booking//EN',
      'BEGIN:VEVENT',
      `SUMMARY:SRS Executive Call — ${selectedDepartment}`,
      `DESCRIPTION:SRS Co. Private Limited Executive Strategy Call.\\nReference: ${bookingRef}\\nDepartment: ${selectedDepartment}\\nChannel: ${callChannel}\\nNotes: ${notes || 'None'}`,
      'LOCATION:Google Meet / SRS Corporate Headquarters',
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${bookingRef || 'SRS-CALL'}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderMonthCalendar = (monthIdx: number, year: number) => {
    const firstDay = new Date(year, monthIdx, 1).getDay();
    const startCol = (firstDay + 6) % 7; // Monday = 0
    const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();

    const days = [];
    for (let i = 0; i < startCol; i++) days.push(null);
    for (let d = 1; d <= daysInMonth; d++) days.push(d);

    const headers = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

    return (
      <div className="min-w-0 w-full">
        <div className="text-center font-bold text-xs text-[#121212] mb-3">
          {monthNames[monthIdx]} {year}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-[#717171] mb-1.5">
          {headers.map((h, i) => (
            <div key={i} className="py-0.5">
              {h}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, idx) => {
            if (!day) return <div key={`empty-${idx}`} className="h-8" />;
            const dateStr = `${year}-${String(monthIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const isSelected = selectedDate === dateStr;
            const isPast = dateStr < todayIso;

            return (
              <button
                key={dateStr}
                type="button"
                disabled={isPast}
                onClick={() => setSelectedDate(dateStr)}
                className={`h-8 w-full rounded-full flex items-center justify-center text-xs font-bold transition-all cursor-pointer ${
                  isPast
                    ? 'opacity-25 cursor-not-allowed text-[#717171]'
                    : isSelected
                    ? 'bg-[#121212] text-white shadow-sm'
                    : 'text-[#121212] hover:bg-neutral-200/70'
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

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-[32px] max-w-5xl w-full my-auto p-6 sm:p-8 relative shadow-2xl border border-neutral-100">
        {/* Close Button Top Right */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#121212] flex items-center justify-center transition-colors cursor-pointer z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          /* ========================================================= */
          /* THANK YOU & CALL CONFIRMATION SCREEN                      */
          /* ========================================================= */
          <div className="py-8 px-2 max-w-xl mx-auto text-center space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-20 h-20 rounded-full bg-[#CBCEED]/40 border-2 border-[#CBCEED] flex items-center justify-center mx-auto text-[#121212] shadow-sm">
              <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
                Call Scheduled Successfully
              </span>
              <h2 className="text-3xl font-extrabold text-[#121212] mt-1">
                Thank You, {fullName || 'Valued Partner'}!
              </h2>
              <p className="text-xs text-[#717171] mt-1 max-w-md mx-auto">
                Your consultation with the <strong className="text-[#121212]">{selectedDepartment}</strong> division at SRS Co. Private Limited is confirmed.
              </p>
            </div>

            {/* Confirmation Pass Ticket */}
            <div className="bg-neutral-50 rounded-2xl border border-neutral-200/80 p-5 text-left space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200/60">
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#717171]">Reference Number</span>
                  <p className="text-sm font-mono font-extrabold text-[#121212]">{bookingRef}</p>
                </div>
                <span className="text-xs font-bold bg-[#CBCEED] text-[#121212] px-3 py-1 rounded-full">
                  Confirmed
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[#717171] block text-[11px]">Date & Time</span>
                  <p className="font-bold text-[#121212] flex items-center gap-1.5 mt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-[#121212]" />
                    {selectedDate}
                  </p>
                  <p className="text-[#717171] text-[11px] mt-0.5">{selectedTime}</p>
                </div>
                <div>
                  <span className="text-[#717171] block text-[11px]">Format / Channel</span>
                  <p className="font-bold text-[#121212] flex items-center gap-1.5 mt-0.5">
                    {callChannel === 'video' && <Video className="w-3.5 h-3.5 text-[#121212]" />}
                    {callChannel === 'phone' && <Phone className="w-3.5 h-3.5 text-[#121212]" />}
                    {callChannel === 'in_person' && <Building className="w-3.5 h-3.5 text-[#121212]" />}
                    {callChannel === 'video'
                      ? 'Google Meet Video'
                      : callChannel === 'phone'
                      ? 'Executive Direct Line'
                      : 'Headquarters Liaison'}
                  </p>
                  <p className="text-[#717171] text-[11px] mt-0.5">Invite sent to {email || 'your email'}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-neutral-200/60 text-xs text-[#717171]">
                <p>
                  Our executive team in Skardu and Islamabad has reserved this slot. Need immediate assistance? Call our corporate liaison line: <strong className="text-[#121212]">+92 300 8594123</strong>.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={buildLeadWhatsAppUrl(siteData.companyInfo.whatsapp, {
                  id: bookingRef,
                  fullName,
                  email,
                  phone,
                  department: selectedDepartment,
                  preferredDate: selectedDate,
                  preferredTime: selectedTime,
                  message: notes,
                  source: 'Book a Call',
                })}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleDownloadICS}
                className="flex-1 py-3 px-4 rounded-full border border-[#121212] text-[#121212] hover:bg-neutral-100 text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Add to Calendar (.ics)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsSuccess(false);
                  onClose();
                }}
                className="flex-1 py-3 px-4 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Done</span>
              </button>
            </div>
          </div>
        ) : (
          /* ========================================================= */
          /* 2-COLUMN BOOKING MODAL (MATCHING SCREENSHOT 3 / PROPERTIES) */
          /* ========================================================= */
          <div className="space-y-6">
            {/* Header Lockup */}
            <div className="flex items-center gap-3.5 pb-4 border-b border-neutral-100">
              <div className="w-12 h-12 rounded-2xl bg-[#121212] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#717171]">
                  SRS Co. Private Limited · Corporate Liaison
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#121212] tracking-tight">
                  Book a Call
                </h2>
              </div>
            </div>

            {/* Grid Layout: Left Calendar/Details & Right Lavender Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* ===================================================== */}
              {/* LEFT COLUMN (7 COLS): SECTORS, CALENDAR, SLOTS, PHOTOS */}
              {/* ===================================================== */}
              <div className="lg:col-span-7 space-y-6">
                {/* 1. Sector / Division Selector Pills */}
                <div>
                  <label className="block text-xs font-bold text-[#121212] uppercase tracking-wider mb-2">
                    1. Select Corporate Division
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {departments.map((dept) => {
                      const isSelected = selectedDepartment === dept.name;
                      const IconComponent = dept.icon;
                      return (
                        <button
                          key={dept.name}
                          type="button"
                          onClick={() => setSelectedDepartment(dept.name)}
                          className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                            isSelected
                              ? 'bg-[#121212] text-white shadow-sm'
                              : 'bg-neutral-100 text-[#121212] hover:bg-neutral-200'
                          }`}
                        >
                          <IconComponent className="w-3.5 h-3.5 shrink-0" />
                          <span>{dept.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Interactive Calendar (Matching Property Details Page) */}
                <div className="p-5 rounded-2xl border border-neutral-100 bg-neutral-50/70 space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#121212] uppercase tracking-wider">
                      2. Choose Date ({selectedDate})
                    </label>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={handlePrevMonth}
                        className="p-1 rounded-full hover:bg-neutral-200 text-[#121212] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextMonth}
                        className="p-1 rounded-full hover:bg-neutral-200 text-[#121212] cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
                    <div className="min-w-0">
                      {renderMonthCalendar(calendarMonth, calendarYear)}
                    </div>
                    <div className="hidden sm:block min-w-0 sm:border-l sm:border-neutral-200 sm:pl-6">
                      {renderMonthCalendar(
                        (calendarMonth + 1) % 12,
                        calendarMonth === 11 ? calendarYear + 1 : calendarYear
                      )}
                    </div>
                  </div>
                </div>

                {/* 3. Time Slot Pills */}
                <div>
                  <label className="block text-xs font-bold text-[#121212] uppercase tracking-wider mb-2">
                    3. Select Time Window (PKT / UTC+5)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.map((slot) => {
                      const isSelected = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                            isSelected
                              ? 'bg-[#121212] text-white shadow-sm'
                              : 'bg-white border border-neutral-200 text-[#121212] hover:border-[#121212]'
                          }`}
                        >
                          <Clock className="w-3.5 h-3.5" />
                          <span>{slot}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Call Format Mode */}
                <div>
                  <label className="block text-xs font-bold text-[#121212] uppercase tracking-wider mb-2">
                    4. Discussion Format
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setCallChannel('video')}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                        callChannel === 'video'
                          ? 'border-[#121212] bg-[#121212] text-white shadow-sm'
                          : 'border-neutral-200 bg-white text-[#121212] hover:border-neutral-400'
                      }`}
                    >
                      <Video className="w-4 h-4" />
                      <span>Google Meet</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCallChannel('phone')}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                        callChannel === 'phone'
                          ? 'border-[#121212] bg-[#121212] text-white shadow-sm'
                          : 'border-neutral-200 bg-white text-[#121212] hover:border-neutral-400'
                      }`}
                    >
                      <Phone className="w-4 h-4" />
                      <span>Direct Phone</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCallChannel('in_person')}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                        callChannel === 'in_person'
                          ? 'border-[#121212] bg-[#121212] text-white shadow-sm'
                          : 'border-neutral-200 bg-white text-[#121212] hover:border-neutral-400'
                      }`}
                    >
                      <Building className="w-4 h-4" />
                      <span>In-Person Office</span>
                    </button>
                  </div>
                </div>

                {/* 5. Project Visual Gallery Strip with +8 (Screenshot 3 Reference) */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#121212]">
                      SRS Facilities & Project Sites
                    </span>
                    <span className="text-[11px] text-[#717171]">Active Operations</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {corporateProjects.slice(0, 3).map((proj) => (
                      <div
                        key={proj.id}
                        onClick={() => setSelectedDepartment(proj.category)}
                        className="h-16 rounded-xl overflow-hidden cursor-pointer shadow-sm relative group"
                        title={proj.name}
                      >
                        <ImageWithFallback
                          src={proj.image || proj.gallery[0]}
                          alt={proj.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                    ))}
                    <div
                      onClick={() => setSelectedDepartment('General Executive Liaison')}
                      className="h-16 rounded-xl overflow-hidden cursor-pointer shadow-sm relative group bg-neutral-900"
                    >
                      <ImageWithFallback
                        src={corporateProjects[3]?.image || '/assets/images/project_construction_site_1794499939028.jpg'}
                        alt="More SRS projects"
                        className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-extrabold text-sm">
                        +{corporateProjects.length} More
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-[#717171] mt-2">
                    Frequently discussed: Karakoram Residencies, High-pressure HDPE extrusion specs, and Rawalpindi site visits.
                  </p>
                </div>
              </div>

              {/* ===================================================== */}
              {/* RIGHT COLUMN (5 COLS): LIGHT LAVENDER (#CBCEED) CARD  */}
              {/* ===================================================== */}
              <div className="lg:col-span-5 rounded-[28px] bg-[#CBCEED] p-6 sm:p-7 shadow-sm text-[#121212] space-y-5">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#121212]/75">
                    SRS Group Consultation
                  </span>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span className="text-2xl font-extrabold text-[#121212]">Complimentary</span>
                    <span className="text-xs font-semibold text-[#121212]/80">/ Executive Call</span>
                  </div>
                  <p className="text-xs text-[#121212]/75 mt-0.5">
                    Direct briefing with senior department heads
                  </p>
                </div>

                {/* White Summary Box */}
                <div className="rounded-2xl bg-white p-4 shadow-sm space-y-3">
                  <div className="grid grid-cols-2 gap-2 pb-2.5 border-b border-neutral-100 text-xs">
                    <div>
                      <span className="text-[9px] font-extrabold uppercase tracking-wider text-neutral-400 block">
                        DATE
                      </span>
                      <span className="font-bold text-[#121212] mt-0.5 block truncate">
                        {selectedDate}
                      </span>
                    </div>
                    <div className="border-l border-neutral-100 pl-3 min-w-0">
                      <span className="text-[9px] font-extrabold uppercase tracking-wider text-neutral-400 block">
                        TIME (PKT)
                      </span>
                      <span className="font-bold text-[#121212] mt-0.5 block truncate">
                        {selectedTime}
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] font-extrabold uppercase tracking-wider text-neutral-400 block mb-0.5">
                      DEPARTMENT
                    </span>
                    <span className="text-xs font-bold text-[#121212] block">
                      {selectedDepartment}
                    </span>
                  </div>
                </div>

                {/* Attendee Form Inputs */}
                <form onSubmit={handleFormSubmit} className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#121212]/80 mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-3.5 h-3.5 text-[#717171] absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Hasnain Ali"
                        className="w-full bg-white rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-[#121212] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#121212]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#121212]/80 mb-1">
                        Work Email *
                      </label>
                      <div className="relative">
                        <Mail className="w-3.5 h-3.5 text-[#717171] absolute left-3 top-3" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full bg-white rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-[#121212] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#121212]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#121212]/80 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <div className="relative">
                        <Phone className="w-3.5 h-3.5 text-[#717171] absolute left-3 top-3" />
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+92 300 8594123"
                          className="w-full bg-white rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-[#121212] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#121212]"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#121212]/80 mb-1">
                      Organization / Company (Optional)
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Skardu Enterprises / Overseas Client"
                      className="w-full bg-white rounded-xl px-3 py-2 text-xs font-medium text-[#121212] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#121212]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#121212]/80 mb-1">
                      Discussion Topic or Question
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Brief details about your requirement..."
                      className="w-full bg-white rounded-xl px-3 py-2 text-xs font-medium text-[#121212] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#121212] resize-none"
                    />
                  </div>

                  {/* Summary Breakdown */}
                  <div className="pt-2 border-t border-[#121212]/15 space-y-1.5 text-xs text-[#121212]">
                    <div className="flex items-center justify-between">
                      <span className="text-[#121212]/80">Duration</span>
                      <span className="font-bold">45 Minutes</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#121212]/80">Consultation Fee</span>
                      <span className="font-bold text-emerald-800">$0.00 (Free)</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-3.5 px-6 rounded-full bg-[#121212] hover:bg-black text-white text-xs font-bold transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 group disabled:opacity-70"
                  >
                    <span>{isSubmitting ? 'Confirming Call...' : 'Schedule Call'}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </form>

                <p className="text-[10px] text-center text-[#121212]/70">
                  Instant Google Meet link & ICS invite will be delivered immediately.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
