import React from 'react';
import { ArrowUpRight, Instagram, Facebook, MessageCircle, Mail, MapPin } from 'lucide-react';
import { SRC_COMPANY_INFO } from '../../data/mockData';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full bg-white text-[#121212] border-t border-neutral-200/80 pt-16 pb-12 mt-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-neutral-100">
          {/* Left Column: Brand & Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#121212] flex items-center justify-center text-white">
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
              <span className="text-xl font-extrabold tracking-tight text-[#121212]">
                SRC
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#717171] max-w-sm">
              SRC develops and curates ultra-luxury architectural residences, mountain chalets, and scenic residential complexes across the breathtaking landscapes of Skardu and Gilgit-Baltistan.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#717171] pt-2">
              <MapPin className="w-4 h-4 text-[#121212]" />
              <span>{SRC_COMPANY_INFO.address}</span>
            </div>
          </div>

          {/* Middle Column: Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#121212] mb-5">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm text-[#717171]">
              <li>
                <button
                  onClick={() => onNavigate('/')}
                  className="hover:text-[#121212] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/about')}
                  className="hover:text-[#121212] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/properties')}
                  className="hover:text-[#121212] transition-colors cursor-pointer"
                >
                  Properties
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/agents')}
                  className="hover:text-[#121212] transition-colors cursor-pointer"
                >
                  Agents
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/contact')}
                  className="hover:text-[#121212] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/404')}
                  className="hover:text-[#121212] transition-colors cursor-pointer text-xs text-neutral-400"
                >
                  404 Preview
                </button>
              </li>
            </ul>
          </div>

          {/* Right Column: Connect & Channels */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#121212] mb-5">
              Direct Inquiries
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${SRC_COMPANY_INFO.email}`}
                className="flex items-center justify-between p-3 rounded-2xl bg-neutral-50 hover:bg-[#CBCEED]/30 border border-neutral-100 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#121212]" />
                  <span className="font-medium text-[#121212]">{SRC_COMPANY_INFO.email}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#717171] group-hover:text-[#121212] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={`https://wa.me/${SRC_COMPANY_INFO.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-2xl bg-neutral-50 hover:bg-[#CBCEED]/30 border border-neutral-100 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span className="font-medium text-[#121212]">WhatsApp Concierge</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#717171] group-hover:text-[#121212] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Social Channels */}
            <div className="flex items-center gap-4 mt-6">
              <a
                href="#instagram"
                className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-[#121212] hover:bg-[#121212] hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-[#121212] hover:bg-[#121212] hover:text-white transition-colors"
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
            <p>© 2026 SRC. All Rights Reserved. Built for Skardu, Gilgit-Baltistan, Pakistan.</p>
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
            <span className="hover:text-[#121212] cursor-pointer">Terms of Service</span>
            <span className="hover:text-[#121212] cursor-pointer">Deed & Title Verification</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
