import React, { useState } from 'react';
import {
  CalendarCheck,
  Clock,
  Building,
  User,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle2,
  Calendar,
  Download,
  ShieldCheck,
  ChevronLeft,
  MessageCircle,
} from 'lucide-react';
import { MeetingBooking } from '../types';
import { useSiteData } from '../context/SiteDataContext';
import { buildLeadWhatsAppUrl } from '../utils/notifications';

interface BookMeetingPageProps {
  onNavigate: (path: string) => void;
  preselectedDepartment?: string;
}

export const BookMeetingPage: React.FC<BookMeetingPageProps> = ({
  onNavigate,
  preselectedDepartment = 'General Business Enquiry',
}) => {
  const { siteData, addBooking } = useSiteData();
  const sections = siteData.sections;
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [department, setDepartment] = useState(preselectedDepartment);
  const [subject, setSubject] = useState('Executive Partnership & Project Consultation');
  const [preferredDate, setPreferredDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [preferredTime, setPreferredTime] = useState('11:00 AM – 12:00 PM');
  const [meetingMode, setMeetingMode] = useState<'in_person' | 'virtual'>('in_person');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<MeetingBooking | null>(null);

  const departments = [
    'Real Estate',
    'Construction',
    'Pipe Factory',
    'SRS Farm Center',
    'Crusher Plant',
    'Karakoram Residency',
    'BPO & Technology',
    'General Business Enquiry',
  ];

  const timeSlots = [
    '10:00 AM – 11:00 AM',
    '11:00 AM – 12:00 PM',
    '02:00 PM – 03:00 PM',
    '03:30 PM – 04:30 PM',
    '05:00 PM – 06:00 PM',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const created = await addBooking({
      id: `SRS-MTG-${Math.floor(100000 + Math.random() * 900000)}`,
      fullName,
      email,
      phone,
      companyName,
      department,
      subject,
      preferredDate,
      preferredTime,
      message,
      status: 'Confirmed',
      source: 'Book a Meeting',
      channel: meetingMode === 'virtual' ? 'video' : 'in_person',
    });

    setIsSubmitting(false);
    setConfirmedBooking(created);
  };

  return (
    <div className="w-full bg-white text-[#121212] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-4 pb-20 space-y-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#717171]">
          <button
            onClick={() => onNavigate('/')}
            className="hover:text-[#121212] transition-colors"
          >
            Home
          </button>
          <span>&lt;</span>
          <span className="text-[#121212] font-semibold">Book a Meeting</span>
        </nav>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
              {sections.meetingPageEyebrow}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#121212] mt-1">
              {sections.meetingPageTitle}
            </h1>
            <p className="text-sm text-[#717171] mt-1">
              {sections.meetingPageSubtitle}
            </p>
          </div>
        </div>

        {/* Confirmation Screen */}
        {confirmedBooking ? (
          <div className="max-w-2xl mx-auto p-8 sm:p-12 rounded-[32px] bg-neutral-50 border border-neutral-200 shadow-sm text-center space-y-6 animate-in fade-in">
            <div className="w-16 h-16 rounded-full bg-[#CBCEED]/50 border-2 border-[#CBCEED] flex items-center justify-center mx-auto text-[#121212]">
              <CheckCircle2 className="w-9 h-9 stroke-[2.2]" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
                Meeting Scheduled
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#121212] mt-1">
                Your Consultation is Registered
              </h2>
              <p className="text-xs text-[#717171] mt-1">
                Reference ID:{' '}
                <span className="font-mono font-bold text-[#121212]">
                  {confirmedBooking.id}
                </span>
              </p>
            </div>

            {/* Appointment Details Box */}
            <div className="p-6 rounded-2xl bg-white border border-neutral-200 text-left space-y-3 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                <span className="font-bold text-[#121212] text-sm">
                  {confirmedBooking.department} Division
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#CBCEED] text-[#121212] font-bold text-[10px]">
                  {confirmedBooking.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[#717171] block">Client Name</span>
                  <span className="font-bold text-[#121212] mt-0.5 block">
                    {confirmedBooking.fullName}
                  </span>
                </div>
                <div>
                  <span className="text-[#717171] block">Company</span>
                  <span className="font-bold text-[#121212] mt-0.5 block">
                    {confirmedBooking.companyName || 'Private Investor'}
                  </span>
                </div>
                <div>
                  <span className="text-[#717171] block">Date</span>
                  <span className="font-bold text-[#121212] mt-0.5 block">
                    {confirmedBooking.preferredDate}
                  </span>
                </div>
                <div>
                  <span className="text-[#717171] block">Time Window</span>
                  <span className="font-bold text-[#121212] mt-0.5 block">
                    {confirmedBooking.preferredTime}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-neutral-100 text-[#717171]">
                <span>Subject: </span>
                <strong className="text-[#121212]">{confirmedBooking.subject}</strong>
              </div>
            </div>

            <p className="text-xs text-[#717171] max-w-md mx-auto">
              Our executive desk will dispatch an invitation pack and calendar hold to{' '}
              <strong className="text-[#121212]">{confirmedBooking.email}</strong>.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={buildLeadWhatsAppUrl(siteData.companyInfo.whatsapp, {
                  id: confirmedBooking.id,
                  fullName: confirmedBooking.fullName,
                  email: confirmedBooking.email,
                  phone: confirmedBooking.phone,
                  department: confirmedBooking.department,
                  subject: confirmedBooking.subject,
                  preferredDate: confirmedBooking.preferredDate,
                  preferredTime: confirmedBooking.preferredTime,
                  message: confirmedBooking.message,
                  source: 'Book a Meeting',
                })}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3.5 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-xs font-bold text-white flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </a>
              <button
                onClick={() => window.print()}
                className="flex-1 py-3.5 rounded-full border border-neutral-300 hover:border-[#121212] text-xs font-bold text-[#121212] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Print Appointment Pass</span>
              </button>
              <button
                onClick={() => onNavigate('/')}
                className="flex-1 py-3.5 rounded-full bg-[#121212] hover:bg-black/85 text-xs font-bold text-white transition-all cursor-pointer"
              >
                Return to Homepage
              </button>
            </div>
          </div>
        ) : (
          /* ========================================================= */
          /* TWO-COLUMN BOOKING FORM (Matching Property Booking UI)    */
          /* ========================================================= */
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
          >
            {/* Left Column: Form Fields */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-6">
              {/* Personal Information */}
              <div className="p-6 sm:p-8 rounded-[28px] bg-neutral-50 border border-neutral-200/80 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#717171] block">
                  1. Your Profile & Contact Details
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Hasnain Ali"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. corporate@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +92 300 8594123"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1.5">
                      Company / Organization (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. SkarduX Holdings"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
                    />
                  </div>
                </div>
              </div>

              {/* Department & Purpose Selection */}
              <div className="p-6 sm:p-8 rounded-[28px] bg-neutral-50 border border-neutral-200/80 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#717171] block">
                  2. Business Division & Meeting Agenda
                </span>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-2">
                      Select Business Department *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {departments.map((dep) => {
                        const isSelected = department === dep;
                        return (
                          <button
                            key={dep}
                            type="button"
                            onClick={() => setDepartment(dep)}
                            className={`p-3 rounded-xl text-xs font-bold text-left transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#121212] text-white shadow-sm'
                                : 'bg-white border border-neutral-200 text-[#717171] hover:text-[#121212]'
                            }`}
                          >
                            {dep}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1.5">
                      Meeting Subject / Objective *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Exploring wholesale pipe procurement / off-plan apartment acquisition"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1.5">
                      Additional Notes / Brief
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Specify project requirements, quantity estimates, or questions for our directors..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
                    />
                  </div>
                </div>
              </div>

              {/* Date & Time Slot Selection */}
              <div className="p-6 sm:p-8 rounded-[28px] bg-neutral-50 border border-neutral-200/80 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#717171] block">
                  3. Preferred Schedule & Format
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1.5">
                      Meeting Format
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setMeetingMode('in_person')}
                        className={`p-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          meetingMode === 'in_person'
                            ? 'bg-[#121212] text-white'
                            : 'bg-white border border-neutral-200 text-[#717171]'
                        }`}
                      >
                        In-Person Office
                      </button>
                      <button
                        type="button"
                        onClick={() => setMeetingMode('virtual')}
                        className={`p-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          meetingMode === 'virtual'
                            ? 'bg-[#121212] text-white'
                            : 'bg-white border border-neutral-200 text-[#717171]'
                        }`}
                      >
                        Virtual Video Call
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-sm font-semibold text-[#121212] focus:outline-none cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#121212] mb-2">
                    Available Time Slots (PKT)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {timeSlots.map((slot) => {
                      const isSelected = preferredTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setPreferredTime(slot)}
                          className={`p-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                            isSelected
                              ? 'bg-[#121212] text-white shadow-sm'
                              : 'bg-white border border-neutral-200 text-[#717171] hover:text-[#121212]'
                          }`}
                        >
                          <Clock className="w-3.5 h-3.5" />
                          <span>{slot}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Lavender Summary Card */}
            <div className="lg:col-span-5 xl:col-span-4 sticky top-24 space-y-4">
              <div className="rounded-[28px] bg-[#CBCEED] p-6 sm:p-8 shadow-sm space-y-6 text-[#121212]">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#121212]/70 block">
                    Session Summary
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#121212] mt-0.5">
                    Consultation Brief
                  </h3>
                </div>

                <div className="p-4 rounded-2xl bg-white space-y-3 text-xs">
                  <div>
                    <span className="text-neutral-400 block text-[10px] font-bold uppercase">
                      Selected Division
                    </span>
                    <span className="font-extrabold text-[#121212] text-sm">
                      {department}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-neutral-100">
                    <span className="text-neutral-400 block text-[10px] font-bold uppercase">
                      Format
                    </span>
                    <span className="font-bold text-[#121212]">
                      {meetingMode === 'in_person'
                        ? 'Headquarters (Islamabad / Skardu)'
                        : 'Private Google Meet / Zoom Conference'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-100">
                    <div>
                      <span className="text-neutral-400 block text-[10px] font-bold uppercase">
                        Date
                      </span>
                      <span className="font-bold text-[#121212]">{preferredDate}</span>
                    </div>
                    <div>
                      <span className="text-neutral-400 block text-[10px] font-bold uppercase">
                        Time
                      </span>
                      <span className="font-bold text-[#121212]">{preferredTime}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-[#121212]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-800" />
                    <span>Direct access to Senior Project Engineers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-800" />
                    <span>Comprehensive technical and commercial dossiers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-800" />
                    <span>NDA & confidentiality protocol assured</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-[#121212] hover:bg-black/85 disabled:opacity-75 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Registering Consultation...</span>
                  ) : (
                    <span>Confirm Consultation</span>
                  )}
                </button>

                <p className="text-[11px] text-center text-[#121212]/70">
                  Complimentary executive advisory session
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
