import React from 'react';
import { ArrowUpRight, Award, Compass, ShieldCheck, Leaf, Mountain, Sparkles, Building2, Factory, Sprout, Truck, Headphones } from 'lucide-react';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { SRS_COMPANY_INFO, BUSINESS_DIVISIONS } from '../data/mockData';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-white text-[#121212] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-6 pb-20 space-y-20">
        {/* Breadcrumbs */}
        <div>
          <div className="flex items-center gap-2 text-xs text-[#717171] mb-2">
            <button onClick={() => onNavigate('/')} className="hover:text-[#121212]">
              Home
            </button>
            <span>/</span>
            <span className="text-[#121212] font-semibold">About Us</span>
          </div>
          <span className="text-sm font-bold uppercase tracking-widest text-[#717171]">
            About SRS Co. Private Limited
          </span>
        </div>

        {/* Hero Section */}
        <section className="relative w-full rounded-[32px] overflow-hidden min-h-[500px] flex flex-col justify-end p-8 sm:p-12 shadow-sm border border-neutral-100">
          <div className="absolute inset-0 z-0">
            <ImageWithFallback
              src="/assets/images/project_construction_site_1794499939028.jpg"
              alt="SRS Co. Private Limited Corporate Heritage"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
          </div>

          <div className="relative z-10 text-white max-w-3xl space-y-4">
            <span className="px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold tracking-wide uppercase">
              Incorporated · 2001 · Multi-Industry Group
            </span>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.05]">
              Building Opportunities. Creating Value. Shaping Tomorrow.
            </h1>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              SRS Co. Private Limited operates as an integrated multi-industry group spanning Real Estate Development, Civil Construction, Heavy Pipe Extrusion, Precision Agribusiness, Industrial Mining & Crushing, and Global BPO Services across Pakistan.
            </p>
          </div>
        </section>

        {/* Section 2: Mission & Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 sm:p-12 rounded-[28px] bg-neutral-50 border border-neutral-200/70 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#121212] text-white flex items-center justify-center">
              <Compass className="w-6 h-6 stroke-[1.8]" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#121212]">Our Corporate Mission</h3>
            <p className="text-sm text-[#717171] leading-relaxed">
              To deliver resilient, future-ready infrastructure and industrial excellence through ethical leadership, strict quality control, and localized socio-economic empowerment across all our operating business sectors.
            </p>
          </div>

          <div className="p-8 sm:p-12 rounded-[28px] bg-[#CBCEED] space-y-4 text-[#121212]">
            <div className="w-12 h-12 rounded-2xl bg-[#121212] text-white flex items-center justify-center">
              <Mountain className="w-6 h-6 stroke-[1.8]" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#121212]">Our Group Vision</h3>
            <p className="text-sm text-[#121212]/85 leading-relaxed">
              To be recognized nationally and internationally as Pakistan's most trusted, multi-industry corporate partner—setting benchmarks in sustainable construction, industrial manufacturing, and knowledge economy innovation.
            </p>
          </div>
        </section>

        {/* Section 3: The 6 Operating Divisions */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
              Operational Scope
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#121212] tracking-tight">
              Our 6 Business Divisions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS_DIVISIONS.map((div) => (
              <div
                key={div.id}
                onClick={() => onNavigate(div.link)}
                className="p-6 rounded-[24px] bg-neutral-50 border border-neutral-100 hover:border-[#121212] transition-all cursor-pointer space-y-3 group"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-white text-[10px] font-bold text-[#121212]">
                    {div.category}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#121212]" />
                </div>
                <h4 className="text-lg font-bold text-[#121212]">{div.title}</h4>
                <p className="text-xs text-[#717171] leading-relaxed line-clamp-3">
                  {div.description}
                </p>
                <span className="text-[11px] font-semibold text-[#121212] block pt-2 border-t border-neutral-200/60">
                  {div.projectCount}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Statistics Banner */}
        <section className="rounded-[28px] bg-[#CBCEED] p-10 sm:p-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-[#121212]">
            <div>
              <span className="text-4xl sm:text-6xl font-black block">6</span>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider mt-1 block">
                Operating Sectors
              </span>
            </div>
            <div>
              <span className="text-4xl sm:text-6xl font-black block">8+</span>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider mt-1 block">
                Flagship Projects
              </span>
            </div>
            <div>
              <span className="text-4xl sm:text-6xl font-black block">25+</span>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider mt-1 block">
                Years of Track Record
              </span>
            </div>
            <div>
              <span className="text-4xl sm:text-6xl font-black block">15K+</span>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider mt-1 block">
                Corporate Clients
              </span>
            </div>
          </div>
        </section>

        {/* Section 5: Corporate Governance & Safety */}
        <section className="p-8 sm:p-12 rounded-[28px] border border-neutral-200/90 bg-neutral-50/70 space-y-6">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
              Institutional Governance
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-[#121212]">
              Commitment to Safety, Compliance, & Sustainability
            </h3>
            <p className="text-sm text-[#717171] leading-relaxed">
              SRS Co. Private Limited operates with comprehensive statutory compliance under the Companies Act and relevant industry regulatory bodies. Our construction sites maintain strict OSHA-aligned HSE protocols, our pipe factory adheres to PSQCA standards, and our agricultural division prioritizes ecological water management.
            </p>
          </div>
        </section>

        {/* Call to action */}
        <section className="rounded-[28px] bg-[#121212] text-white p-10 sm:p-16 text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Explore Strategic Business Partnerships
          </h2>
          <p className="text-sm text-neutral-400 max-w-xl mx-auto">
            Connect directly with SRS Co. Private Limited executive directors for joint ventures, bulk procurement, or real estate opportunities.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('/book-meeting')}
              className="px-8 py-3.5 rounded-full bg-[#CBCEED] hover:bg-white text-[#121212] text-xs font-bold transition-colors cursor-pointer"
            >
              Book a Corporate Meeting
            </button>
            <button
              onClick={() => onNavigate('/contact')}
              className="px-8 py-3.5 rounded-full border border-white/40 text-white text-xs font-bold hover:bg-white/10 transition-colors cursor-pointer"
            >
              Contact Corporate Liaison
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
