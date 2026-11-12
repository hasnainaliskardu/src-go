import React from 'react';
import { ArrowUpRight, Instagram, Facebook, MessageCircle, Mail, MapPin, Building2 } from 'lucide-react';
import { SRS_COMPANY_INFO, MOCK_CORPORATE_PROJECTS } from '../../data/mockData';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenBookCall?: (dept?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBookCall }) => {
  return (
    <footer className="w-full bg-white text-[#121212] border-t border-neutral-200/80 pt-16 pb-12 mt-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-neutral-100">
          {/* Left Column: Brand & Bio */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#121212] flex items-center justify-center text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  className="w-4 h-4 text-white"
                >
                  <polygon points="12 2 2 8.5 2 15.5 12 22 22 15.5 22 8.5 12 2" />
                  <line x1="12" y1="22" x2="12" y2="15.5" />
                  <polyline points="22 8.5 12 15.5 2 8.5" />
                  <line x1="12" y1="2" x2="12" y2="8.5" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-[#121212] leading-none">
                  SRS
                </span>
                <span className="text-[9px] font-bold tracking-widest text-[#717171] uppercase leading-tight mt-0.5">
                  Co. Private Limited
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#717171] max-w-sm">
              SRS Co. Private Limited is a diversified multi-industry corporate group operating across Real Estate Development, Civil Construction, Heavy Pipe Manufacturing, Agribusiness, Industrial Crushing Plants, and Global BPO Technology Solutions.
            </p>

            <div className="flex items-start gap-2 text-xs text-[#717171] pt-1">
              <MapPin className="w-4 h-4 text-[#121212] shrink-0 mt-0.5" />
              <span>{SRS_COMPANY_INFO.address}</span>
            </div>
          </div>

          {/* Column 2: Company Navigation */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#121212] mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-[#717171]">
              <li>
                <button
                  onClick={() => onNavigate('/')}
                  className="hover:text-[#121212] transition-colors cursor-pointer text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/about')}
                  className="hover:text-[#121212] transition-colors cursor-pointer text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/projects')}
                  className="hover:text-[#121212] transition-colors cursor-pointer text-left"
                >
                  Our Business Divisions
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/projects')}
                  className="hover:text-[#121212] transition-colors cursor-pointer text-left"
                >
                  Corporate Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/properties')}
                  className="hover:text-[#121212] transition-colors cursor-pointer text-left"
                >
                  Properties & Residencies
                </button>
              </li>
              <li>
                <button
                  onClick={() => (onOpenBookCall ? onOpenBookCall() : onNavigate('/book-meeting'))}
                  className="hover:text-[#121212] font-semibold text-[#121212] transition-colors cursor-pointer text-left"
                >
                  Book a Call
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/contact')}
                  className="hover:text-[#121212] transition-colors cursor-pointer text-left"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate Projects (All 8) */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#121212] mb-4">
              Corporate Projects
            </h4>
            <ul className="space-y-2 text-xs text-[#717171]">
              {MOCK_CORPORATE_PROJECTS.map((proj) => (
                <li key={proj.id}>
                  <button
                    onClick={() => onNavigate(`/projects/${proj.slug}`)}
                    className="hover:text-[#121212] transition-colors cursor-pointer text-left block truncate max-w-full"
                  >
                    {proj.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Inquiries & Watermark */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#121212] mb-4">
              Liaison & Channels
            </h4>
            <div className="space-y-2.5 text-xs">
              <a
                href={`mailto:${SRS_COMPANY_INFO.email}`}
                className="flex items-center justify-between p-3 rounded-2xl bg-neutral-50 hover:bg-[#CBCEED]/40 border border-neutral-100 transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#121212]" />
                  <span className="font-semibold text-[#121212]">{SRS_COMPANY_INFO.email}</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#717171] group-hover:text-[#121212]" />
              </a>

              <a
                href={`https://wa.me/${SRS_COMPANY_INFO.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-2xl bg-neutral-50 hover:bg-[#CBCEED]/40 border border-neutral-100 transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold text-[#121212]">WhatsApp Executive Desk</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#717171] group-hover:text-[#121212]" />
              </a>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="#instagram"
                className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center text-[#121212] hover:bg-[#121212] hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center text-[#121212] hover:bg-[#121212] hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar with SkarduX Watermark */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#717171]">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>© 2026 SRS Co. Private Limited. All Rights Reserved. SECP Registered.</p>
            <span className="hidden sm:inline text-neutral-300">|</span>
            <div className="flex items-center gap-1.5">
              <span>Crafted & Engineered by</span>
              <a
                href="https://skardux.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-neutral-100 hover:bg-[#CBCEED] text-[#121212] font-bold tracking-wide transition-colors group cursor-pointer"
                title="Visit SkarduX"
              >
                <span>SkarduX</span>
                <span className="text-[10px] text-neutral-500 font-normal group-hover:text-[#121212]">(skardux.com)</span>
                <ArrowUpRight className="w-3 h-3 text-[#121212] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-[#121212] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#121212] cursor-pointer">Terms & Conditions</span>
            <span className="hover:text-[#121212] cursor-pointer">Corporate Governance</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
