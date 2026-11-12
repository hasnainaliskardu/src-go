import React from 'react';
import { ArrowUpRight, Award, Compass, ShieldCheck, Leaf, Mountain, Sparkles } from 'lucide-react';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { SRC_COMPANY_INFO, MOCK_AGENTS } from '../data/mockData';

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
            About SRC
          </span>
        </div>

        {/* Hero Section */}
        <section className="relative w-full rounded-[28px] overflow-hidden min-h-[500px] flex flex-col justify-end p-8 sm:p-12 shadow-sm">
          <div className="absolute inset-0 z-0">
            <ImageWithFallback
              src="/src/assets/images/architecture_mountain_terrace_1794461397688.jpg"
              alt="SRC Mountain Heritage"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          </div>

          <div className="relative z-10 text-white max-w-3xl space-y-4">
            <span className="px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold tracking-wide uppercase">
              Founded in Skardu · 2001
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05]">
              Redefining luxury alpine living across the Karakoram.
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              At SRC, we engineer contemporary residential landmarks that honor the pristine natural topography of Gilgit-Baltistan while delivering world-class architectural sophistication, thermal performance, and investment returns.
            </p>
          </div>
        </section>

        {/* Section 2: Mission & Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 sm:p-12 rounded-[28px] bg-neutral-50 border border-neutral-200/70 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#121212] text-white flex items-center justify-center">
              <Compass className="w-6 h-6 stroke-[1.8]" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#121212]">Our Mission</h3>
            <p className="text-sm text-[#717171] leading-relaxed">
              To pioneer sustainable, bioclimatic residential developments in Skardu that harmonize modern Scandinavian architecture with centuries-old Balti stonemasonry—providing homeowners and holiday guests unmatched serenity, thermal durability, and community connection.
            </p>
          </div>

          <div className="p-8 sm:p-12 rounded-[28px] bg-[#CBCEED] space-y-4 text-[#121212]">
            <div className="w-12 h-12 rounded-2xl bg-[#121212] text-white flex items-center justify-center">
              <Mountain className="w-6 h-6 stroke-[1.8]" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#121212]">Our Vision</h3>
            <p className="text-sm text-[#121212]/85 leading-relaxed">
              To position Skardu as the premier destination for high-altitude luxury living in Asia, where pristine glacial air, towering granite peaks, and five-star smart residences converge in perfect equilibrium.
            </p>
          </div>
        </section>

        {/* Section 3: The 3 Core Pillars */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
              Design Philosophy
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#121212] tracking-tight">
              Quality, Comfort, Sustainability
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-[24px] bg-neutral-50 border border-neutral-100 space-y-3">
              <Award className="w-8 h-8 text-[#121212]" />
              <h4 className="text-xl font-bold text-[#121212]">Uncompromising Quality</h4>
              <p className="text-xs text-[#717171] leading-relaxed">
                Earthquake-engineered reinforced structures, premium German triple glazing, and natural granite exteriors designed to endure Himalayan climates for generations.
              </p>
            </div>

            <div className="p-8 rounded-[24px] bg-neutral-50 border border-neutral-100 space-y-3">
              <Sparkles className="w-8 h-8 text-[#121212]" />
              <h4 className="text-xl font-bold text-[#121212]">Bespoke Comfort</h4>
              <p className="text-xs text-[#717171] leading-relaxed">
                Geothermal underfloor heating, automated smart ventilation, private cantilevered spa decks, and five-star concierge services tailored to each resident.
              </p>
            </div>

            <div className="p-8 rounded-[24px] bg-neutral-50 border border-neutral-100 space-y-3">
              <Leaf className="w-8 h-8 text-[#121212]" />
              <h4 className="text-xl font-bold text-[#121212]">Sustainable Stewardship</h4>
              <p className="text-xs text-[#717171] leading-relaxed">
                Integrated solar microgrids, closed-loop greywater recycling, organic apricot orchard landscaping, and 100% locally quarried stone that minimizes ecological footprint.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Statistics Banner */}
        <section className="rounded-[28px] bg-[#CBCEED] p-10 sm:p-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-[#121212]">
            <div>
              <span className="text-4xl sm:text-6xl font-extrabold block">16+</span>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider mt-1 block">
                Residential Projects
              </span>
            </div>
            <div>
              <span className="text-4xl sm:text-6xl font-extrabold block">1,247+</span>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider mt-1 block">
                Units & Properties
              </span>
            </div>
            <div>
              <span className="text-4xl sm:text-6xl font-extrabold block">25+</span>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider mt-1 block">
                Years in Architecture
              </span>
            </div>
            <div>
              <span className="text-4xl sm:text-6xl font-extrabold block">15K+</span>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider mt-1 block">
                Happy Customers
              </span>
            </div>
          </div>
        </section>

        {/* Section 5: Meet Leadership */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
                Leadership
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#121212] tracking-tight">
                Meet Our Leadership Team
              </h2>
            </div>
            <button
              onClick={() => onNavigate('/agents')}
              className="px-5 py-2.5 rounded-full border border-[#121212] text-xs font-bold hover:bg-neutral-50 transition-colors"
            >
              View All 25 Agents
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {MOCK_AGENTS.slice(0, 3).map((agent) => (
              <div
                key={agent.id}
                onClick={() => onNavigate('/agents')}
                className="group p-5 rounded-[24px] border border-neutral-100 bg-white hover:shadow-lg transition-all cursor-pointer space-y-4"
              >
                <div className="h-64 rounded-2xl overflow-hidden">
                  <ImageWithFallback
                    src={agent.image}
                    alt={agent.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#121212]">{agent.name}</h4>
                  <p className="text-xs text-[#717171]">{agent.designation}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to action */}
        <section className="rounded-[28px] bg-[#121212] text-white p-10 sm:p-16 text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Ready to explore your mountain home in Skardu?
          </h2>
          <p className="text-sm text-neutral-400 max-w-xl mx-auto">
            Schedule a private walkthrough or inquire about current off-plan opportunities and seasonal rental yields with our senior partners.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('/properties')}
              className="px-8 py-3.5 rounded-full bg-white text-[#121212] text-xs font-bold hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              Browse Properties
            </button>
            <button
              onClick={() => onNavigate('/contact')}
              className="px-8 py-3.5 rounded-full border border-white/40 text-white text-xs font-bold hover:bg-white/10 transition-colors cursor-pointer"
            >
              Contact Concierge
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
