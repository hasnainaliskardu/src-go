import React, { useState } from 'react';
import { ArrowUpRight, Phone, Mail, Award, CheckCircle2, X } from 'lucide-react';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { useSiteData } from '../context/SiteDataContext';
import { Agent } from '../types';

interface AgentsPageProps {
  onNavigate: (path: string) => void;
}

export const AgentsPage: React.FC<AgentsPageProps> = ({ onNavigate }) => {
  const { siteData } = useSiteData();
  const agentsList = siteData.agents;
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [consultationSent, setConsultationSent] = useState(false);

  const agent1 = agentsList[0]; // Albert Flores
  const agent2 = agentsList[1] || agentsList[0]; // Ronald Richards
  const agent3 = agentsList[2] || agentsList[0]; // Kathryn Murphy

  const handleBookConsultation = (e: React.FormEvent) => {
    e.preventDefault();
    setConsultationSent(true);
    setTimeout(() => {
      setConsultationSent(false);
      setSelectedAgent(null);
    }, 2500);
  };

  return (
    <div className="w-full bg-white text-[#121212] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-6 pb-20 space-y-16">
        {/* Breadcrumbs & Header */}
        <div>
          <div className="flex items-center gap-2 text-xs text-[#717171] mb-2">
            <button onClick={() => onNavigate('/')} className="hover:text-[#121212]">
              Home
            </button>
            <span>/</span>
            <span className="text-[#121212] font-semibold">Agents</span>
          </div>
          <span className="text-sm font-bold uppercase tracking-widest text-[#717171]">
            Our agents
          </span>
        </div>

        {/* Hero Section matching Screenshot 1 & 6 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-[#121212] leading-[0.98]">
              We
              <br />
              prioritize your
              <br />
              comfort
            </h1>
          </div>

          <div className="lg:col-span-5 space-y-6 lg:pl-6 pb-2">
            <p className="text-base sm:text-lg leading-relaxed text-[#121212]/80">
              Our team dedicated to helping you find the perfect residence in one of our modern residential complexes, strategically located in various parts of the city and valleys of Gilgit-Baltistan.
            </p>
            <div>
              <button
                onClick={() => onNavigate('/about')}
                className="px-8 py-3.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold transition-all cursor-pointer shadow-sm hover:shadow"
              >
                Discover More
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 4 CARDS ROW MATCHING SCREENSHOT 1 & 6                     */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {/* Card 1: Albert Flores */}
          <div
            onClick={() => setSelectedAgent(agent1)}
            className="group relative h-[420px] rounded-[28px] overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 bg-neutral-100 flex flex-col justify-end p-5"
          >
            <ImageWithFallback
              src={agent1.image}
              alt={agent1.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="relative z-10">
              <span className="inline-block px-5 py-2.5 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-[#121212] shadow-sm">
                {agent1.name}
              </span>
            </div>
          </div>

          {/* Card 2: Light Lavender Card (#CBCEED) "25 agents for you" */}
          <div className="h-[420px] rounded-[28px] bg-[#CBCEED] p-8 flex flex-col justify-between shadow-sm">
            <div>
              <span className="text-6xl sm:text-7xl font-extrabold text-[#121212] block tracking-tight">
                25
              </span>
              <span className="text-lg font-bold text-[#121212] mt-1 block">
                agents for you
              </span>
              <p className="text-xs text-[#121212]/75 mt-4 leading-relaxed">
                Licensed brokers, high-altitude structural architects, and legal title experts based locally in Skardu.
              </p>
            </div>

            <div>
              <button
                onClick={() => onNavigate('/contact')}
                className="w-full py-4 px-6 rounded-full bg-white hover:bg-neutral-100 text-[#121212] text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
              >
                <span>Contact us</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 3: Ronald Richards */}
          <div
            onClick={() => setSelectedAgent(agent2)}
            className="group relative h-[420px] rounded-[28px] overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 bg-neutral-100 flex flex-col justify-end p-5"
          >
            <ImageWithFallback
              src={agent2.image}
              alt={agent2.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="relative z-10">
              <span className="inline-block px-5 py-2.5 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-[#121212] shadow-sm">
                {agent2.name}
              </span>
            </div>
          </div>

          {/* Card 4: Kathryn Murphy */}
          <div
            onClick={() => setSelectedAgent(agent3)}
            className="group relative h-[420px] rounded-[28px] overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 bg-neutral-100 flex flex-col justify-end p-5"
          >
            <ImageWithFallback
              src={agent3.image}
              alt={agent3.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="relative z-10">
              <span className="inline-block px-5 py-2.5 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-[#121212] shadow-sm">
                {agent3.name}
              </span>
            </div>
          </div>
        </div>

        {/* Additional Team List & Consultation Section */}
        <div className="rounded-[28px] border border-neutral-200/90 p-8 sm:p-12 bg-neutral-50/70">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#121212]">
                Need tailored advice on investing in Skardu?
              </h3>
              <p className="text-sm text-[#717171] leading-relaxed max-w-2xl">
                Whether you are exploring luxury holiday apartments with guaranteed seasonal rental yields or seeking land deeds for private villa development, our advisory team provides complete legal due diligence and turnkey design management.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                onClick={() => onNavigate('/contact')}
                className="px-8 py-4 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold transition-all shadow-md cursor-pointer"
              >
                Schedule Private Consultation
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Agent Profile & Consultation Booking Modal */}
      {selectedAgent && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-[28px] max-w-lg w-full p-8 relative shadow-2xl overflow-hidden border border-neutral-100">
            <button
              onClick={() => setSelectedAgent(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-neutral-100 text-[#121212] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {consultationSent ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-xl font-bold text-[#121212]">Consultation Request Received</h4>
                <p className="text-xs text-[#717171]">
                  {selectedAgent.name} will contact you shortly via email/phone with property dossiers and availability details.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-sm shrink-0 border border-neutral-200">
                    <ImageWithFallback
                      src={selectedAgent.image}
                      alt={selectedAgent.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#121212]">{selectedAgent.name}</h3>
                    <p className="text-xs font-semibold text-[#717171]">{selectedAgent.designation}</p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-[#121212]">
                      <Award className="w-3.5 h-3.5 text-neutral-500" />
                      <span>{selectedAgent.experienceYears} Years Experience</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#717171] leading-relaxed">
                  {selectedAgent.bio}
                </p>

                <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[#717171]">Direct Phone</span>
                    <span className="font-bold text-[#121212]">{selectedAgent.phone}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#717171]">Email</span>
                    <span className="font-bold text-[#121212]">{selectedAgent.email}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#717171]">Active Listings</span>
                    <span className="font-bold text-[#121212]">{selectedAgent.activeListings} Developments</span>
                  </div>
                </div>

                <form onSubmit={handleBookConsultation} className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#121212] block">
                    Request Direct Callback
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Your Name & Phone / WhatsApp"
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Connect with {selectedAgent.name.split(' ')[0]}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
