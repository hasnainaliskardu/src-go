import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2, Clock, Building2 } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { buildLeadWhatsAppUrl } from '../utils/notifications';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const { siteData, addBooking } = useSiteData();
  const { companyInfo, sections } = siteData;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [division, setDivision] = useState('General Corporate Affairs');
  const [subject, setSubject] = useState('Commercial Partnership Inquiry');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('');

  const divisions = [
    'General Corporate Affairs',
    ...siteData.divisions.map((d) => d.title),
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const created = await addBooking({
      fullName: name,
      email,
      phone,
      department: division,
      subject,
      preferredDate: new Date().toISOString().split('T')[0],
      preferredTime: 'Contact Inquiry',
      message,
      status: 'Pending',
      source: 'Contact Inquiry',
      channel: 'in_person',
    });

    setLastWhatsappUrl(
      buildLeadWhatsAppUrl(companyInfo.whatsapp, {
        id: created.id,
        fullName: name,
        email,
        phone,
        department: division,
        subject,
        message,
        source: 'Contact Inquiry',
      })
    );
    setIsSubmitting(false);
    setIsSuccess(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="w-full bg-white text-[#121212] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-6 pb-20 space-y-16">
        {/* Breadcrumb */}
        <div>
          <div className="flex items-center gap-2 text-xs text-[#717171] mb-2">
            <button onClick={() => onNavigate('/')} className="hover:text-[#121212]">
              Home
            </button>
            <span>/</span>
            <span className="text-[#121212] font-semibold">Contact Us</span>
          </div>
          <span className="text-sm font-bold uppercase tracking-widest text-[#717171]">
            {sections.contactEyebrow}
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#121212] mt-1">
            {sections.contactHeadline}
          </h1>
          <p className="text-sm text-[#717171] mt-2 max-w-2xl leading-relaxed">
            {sections.contactDescription}
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact Details & Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-[28px] bg-neutral-50 border border-neutral-200/80 space-y-6">
              <h3 className="text-xl font-bold text-[#121212]">{sections.contactOfficeHeading}</h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#121212] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#121212] block">Principal Office</span>
                    <span className="text-[#717171] leading-relaxed">
                      {companyInfo.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#121212] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#121212] block">Direct Board Line</span>
                    <a
                      href={`tel:${companyInfo.phone}`}
                      className="text-[#717171] hover:text-[#121212]"
                    >
                      {companyInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#121212] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#121212] block">Executive Secretariat</span>
                    <a
                      href={`mailto:${companyInfo.email}`}
                      className="text-[#717171] hover:text-[#121212]"
                    >
                      {companyInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#121212] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#121212] block">Business Hours</span>
                    <span className="text-[#717171]">
                      {sections.contactBusinessHours}
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Pill Card */}
              <a
                href={`https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl bg-[#CBCEED]/40 border border-[#CBCEED] flex items-center justify-between text-[#121212] hover:bg-[#CBCEED]/60 transition-colors group block"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-emerald-600" />
                  <div>
                    <span className="text-xs font-bold block">{sections.contactWhatsappTitle}</span>
                    <span className="text-[11px] text-neutral-600">
                      {sections.contactWhatsappSubtitle}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold underline">Chat Now</span>
              </a>
            </div>

            {/* Book a Meeting CTA Card */}
            <div className="p-6 rounded-[28px] border border-neutral-200/90 bg-neutral-50/70 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#717171] block">
                {sections.contactSchedulerEyebrow}
              </span>
              <h4 className="text-base font-bold text-[#121212]">
                {sections.contactSchedulerTitle}
              </h4>
              <p className="text-xs text-[#717171] leading-relaxed">
                {sections.contactSchedulerDescription}
              </p>
              <button
                onClick={() => onNavigate('/book-meeting')}
                className="w-full py-3 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold transition-all cursor-pointer"
              >
                Open Meeting Scheduler →
              </button>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-[28px] border border-neutral-200 shadow-sm">
            {isSuccess ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in">
                <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
                <h3 className="text-2xl font-bold text-[#121212]">{sections.contactSuccessTitle}</h3>
                <p className="text-sm text-[#717171] max-w-md mx-auto">
                  {sections.contactSuccessMessage}
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  {lastWhatsappUrl && (
                    <a
                      href={lastWhatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-7 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Copy on WhatsApp</span>
                    </a>
                  )}
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="px-8 py-3 rounded-full bg-[#121212] text-white text-xs font-bold hover:bg-black/85 cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#121212] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Hasnain Ali"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-[#121212]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#121212] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. hasnain@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-[#121212]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#121212] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+92 300 1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-[#121212]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#121212] mb-1.5">
                      Relevant Business Division *
                    </label>
                    <select
                      value={division}
                      onChange={(e) => setDivision(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-[#121212] bg-white cursor-pointer"
                    >
                      {divisions.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. RFQ for HDPE pipes / Civil tender inquiry / Off-plan booking"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-[#121212]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1.5">
                    Your Message / Detailed Specifications *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Provide details regarding project location, required quantities, delivery timelines, or partnership structure..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-[#121212]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-[#121212] hover:bg-black/85 disabled:opacity-75 text-white text-xs font-extrabold uppercase tracking-wider transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Transmitting to Division...' : 'Submit Corporate Enquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
