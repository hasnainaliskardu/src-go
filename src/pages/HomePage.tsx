import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Play,
  Star,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Heart,
  Building2,
  Factory,
  Sprout,
  Truck,
  Headphones,
  Building,
  ShieldCheck,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import {
  MOCK_PROPERTIES,
  SRS_COMPANY_INFO,
  HERO_SLIDES,
  BUSINESS_DIVISIONS,
  MOCK_CORPORATE_PROJECTS,
} from '../data/mockData';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onSelectProperty: (slug: string) => void;
  onSelectProject: (slug: string) => void;
  onOpenBookCall?: (dept?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProperty,
  onSelectProject,
  onOpenBookCall,
}) => {
  // Hero & Residentials Slider States (4-second auto-play)
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [currentResidentialIndex, setCurrentResidentialIndex] = useState(0);
  const [savedFavorites, setSavedFavorites] = useState<string[]>([]);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const currentSlide = HERO_SLIDES[currentSlideIndex];
  const featuredResidential = MOCK_PROPERTIES[currentResidentialIndex % MOCK_PROPERTIES.length];
  const upcomingList = MOCK_PROPERTIES.slice(0, 4);

  // Auto-play Hero slider every 4 seconds (satisfies 3-5s requirement)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Auto-play Residentials slider every 4 seconds (satisfies 3-5s requirement)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentResidentialIndex((prev) => (prev + 1) % MOCK_PROPERTIES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSavedFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="w-full bg-white text-[#121212]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-4 pb-20 space-y-24">
        {/* ========================================================= */}
        {/* 1. HERO SECTION: MULTI-SLIDE CAROUSEL & CORPORATE IDENTITY */}
        {/* ========================================================= */}
        <section className="relative w-full rounded-[32px] overflow-hidden min-h-[640px] lg:min-h-[760px] flex flex-col justify-between p-6 sm:p-10 lg:p-12 shadow-sm border border-neutral-100">
          {/* Active Background Slide Image with Fade Animation */}
          <div className="absolute inset-0 z-0">
            <ImageWithFallback
              key={currentSlide.image}
              src={currentSlide.image}
              alt={currentSlide.headline}
              className="w-full h-full object-cover transition-opacity duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/35" />
          </div>

          {/* Top Row: Floating Project Preview Box (Left) & Circular Badge (Right) */}
          <div className="relative z-10 flex flex-col sm:flex-row items-start justify-between gap-6">
            {/* Upper Left Floating Preview Card */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                onClick={() => onNavigate(currentSlide.projectLink)}
                className="bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl flex items-center gap-3 cursor-pointer hover:scale-[1.02] transition-transform duration-200 border border-white/40 max-w-sm"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                  <ImageWithFallback
                    src={currentSlide.image}
                    alt={currentSlide.projectTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-400 block">
                    {currentSlide.industry}
                  </span>
                  <h4 className="text-xs font-bold text-[#121212] leading-tight mt-0.5">
                    {currentSlide.projectTitle}
                  </h4>
                  <p className="text-[11px] text-[#717171] mt-1 line-clamp-1">
                    {currentSlide.description}
                  </p>
                </div>
              </div>

              {/* Slide Counter Pill */}
              <div className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white text-xs font-bold">
                <span>0{currentSlideIndex + 1}</span>
                <span className="text-white/40">/</span>
                <span>0{HERO_SLIDES.length}</span>
              </div>
            </div>

            {/* Upper Right: Circular Rotating Badge in Light Lavender (#CBCEED) */}
            <div
              onClick={() => setIsVideoModalOpen(true)}
              className="relative w-28 h-28 rounded-full bg-[#CBCEED] text-[#121212] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform shadow-lg group select-none shrink-0"
              title="Explore SRS Corporate Reel"
            >
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 w-full h-full animate-spin-slow pointer-events-none"
              >
                <path
                  id="textPath-hero-srs"
                  d="M 60, 60 m -45, 0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
                  fill="none"
                />
                <text className="text-[9.5px] font-extrabold uppercase tracking-[0.24em] fill-[#121212]">
                  <textPath href="#textPath-hero-srs">
                    SRS CO. · SHAPING TOMORROW ·
                  </textPath>
                </text>
              </svg>

              <div className="w-10 h-10 rounded-full bg-white/50 flex items-center justify-center group-hover:bg-white transition-colors z-10">
                <Play className="w-4 h-4 fill-[#121212] text-[#121212] ml-0.5" />
              </div>
            </div>
          </div>

          {/* Center Title & Corporate Tagline */}
          <div className="relative z-10 text-center text-white my-auto py-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold tracking-widest uppercase mb-4">
              Diversified Multi-Industry Group
            </span>
            <h1 className="text-6xl sm:text-8xl lg:text-[116px] font-black tracking-tight leading-none drop-shadow-md select-none">
              SRS
            </h1>
            <p className="text-xl sm:text-3xl font-extrabold tracking-tight text-white mt-3">
              SRS Co. Private Limited
            </p>
            <p className="text-sm sm:text-lg font-medium text-white/85 max-w-2xl mx-auto mt-2">
              Building Opportunities. Creating Value. Shaping Tomorrow.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
              <button
                onClick={() => onNavigate('/projects')}
                className="px-7 py-3.5 rounded-full bg-white text-[#121212] text-xs font-bold hover:bg-neutral-100 transition-all shadow-md cursor-pointer flex items-center gap-2"
              >
                <span>Explore All Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => (onOpenBookCall ? onOpenBookCall() : onNavigate('/book-meeting'))}
                className="px-7 py-3.5 rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-white text-xs font-bold hover:bg-white/30 transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Book a Call</span>
              </button>
            </div>
          </div>

          {/* Bottom Row: Navigation Arrows & Slide Dots */}
          <div className="relative z-10 flex items-center justify-between gap-4 pt-4 border-t border-white/10">
            {/* Previous / Next Slide Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevSlide}
                className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md hover:bg-white text-white hover:text-[#121212] border border-white/20 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextSlide}
                className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md hover:bg-white text-white hover:text-[#121212] border border-white/20 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="text-xs text-white/80 font-semibold hidden sm:inline pl-2">
                {currentSlide.headline}
              </span>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlideIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    currentSlideIndex === idx
                      ? 'w-10 bg-white'
                      : 'w-2.5 bg-white/40 hover:bg-white/70'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. SECTION 1: CORPORATE PROJECTS & BUSINESS DIVISIONS     */}
        {/* ========================================================= */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
                Industry Leadership & Ventures
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#121212] tracking-tight mt-1">
                Corporate Projects & Divisions
              </h2>
            </div>
            <p className="text-xs text-[#717171] max-w-md sm:text-right">
              SRS Co. Private Limited operates specialized, legally incorporated operational entities delivering end-to-end industrial capability across Pakistan.
            </p>
          </div>

          {/* 6 Business Divisions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUSINESS_DIVISIONS.map((div) => (
              <div
                key={div.id}
                onClick={() => onNavigate(div.link)}
                className="group p-6 rounded-[28px] border border-neutral-200/80 bg-white hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="h-52 rounded-2xl overflow-hidden relative shadow-sm">
                    <ImageWithFallback
                      src={div.image}
                      alt={div.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[10px] font-bold text-[#121212]">
                        {div.category}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#121212] leading-snug">
                      {div.title}
                    </h3>
                    <p className="text-xs text-[#717171] mt-2 leading-relaxed">
                      {div.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#121212]">
                    {div.projectCount}
                  </span>
                  <span className="text-xs font-bold text-[#121212] group-hover:underline flex items-center gap-1">
                    <span>Explore Division</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* 4 Signature Projects Feature Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            <div
              onClick={() => onSelectProject('construction')}
              className="group relative h-80 rounded-[24px] overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <ImageWithFallback
                src="/assets/images/project_construction_site_1794499939028.jpg"
                alt="Construction Sites"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#121212] flex items-center justify-center shadow-md group-hover:bg-[#CBCEED] transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </div>
              <div className="absolute bottom-5 left-5">
                <span className="px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-[#121212] shadow-sm">
                  Construction Sites
                </span>
              </div>
            </div>

            <div
              onClick={() => onSelectProject('pipe-factory')}
              className="group relative h-80 rounded-[24px] overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <ImageWithFallback
                src="/assets/images/project_pipe_factory_1794499938023.jpg"
                alt="Pipe Factory"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#121212] flex items-center justify-center shadow-md group-hover:bg-[#CBCEED] transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </div>
              <div className="absolute bottom-5 left-5">
                <span className="px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-[#121212] shadow-sm">
                  Pipe Factory
                </span>
              </div>
            </div>

            {/* Lavender Stat Card */}
            <div className="h-80 rounded-[24px] bg-[#CBCEED] p-8 flex flex-col justify-between shadow-sm">
              <div>
                <span className="text-5xl lg:text-6xl font-black text-[#121212] block">
                  8+
                </span>
                <span className="text-sm font-bold text-[#121212] mt-1 block">
                  Signature Corporate Projects
                </span>
                <p className="text-xs text-[#121212]/75 mt-3 leading-relaxed">
                  Spanning Real Estate, Civil Works, Pipe Extrusion, Agriculture, Industrial Mining, and Global BPO.
                </p>
              </div>

              <div>
                <button
                  onClick={() => onNavigate('/projects')}
                  className="w-full py-3.5 px-6 rounded-full bg-[#121212] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-black/85 transition-colors cursor-pointer"
                >
                  <span>Explore All Projects</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              onClick={() => onSelectProject('farm-center')}
              className="group relative h-80 rounded-[24px] overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <ImageWithFallback
                src="/assets/images/project_farm_center_1794499938035.jpg"
                alt="SRS Farm Center"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#121212] flex items-center justify-center shadow-md group-hover:bg-[#CBCEED] transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </div>
              <div className="absolute bottom-5 left-5">
                <span className="px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-[#121212] shadow-sm">
                  SRS Farm Center
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. SECTION 2: ABOUT US (ABOUT SRS CO. PRIVATE LIMITED)    */}
        {/* ========================================================= */}
        <section className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
                Corporate Mandate
              </span>
              <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#121212] leading-[1.05]">
                Quality
                <br />
                Integrity
                <br />
                Diversified Growth
              </h2>
            </div>
            <div className="lg:col-span-6 space-y-6 pt-2">
              <p className="text-base sm:text-lg leading-relaxed text-[#717171]">
                SRS Co. Private Limited is an established corporate group operating across vital sectors of Pakistan's economy. From executing high-rise civil construction and pioneering heavy industrial pipe extrusion, to modernizing commercial agriculture and delivering high-altitude luxury hospitality in Skardu, we build long-term value for clients, communities, and institutional partners.
              </p>
              <div>
                <button
                  onClick={() => onNavigate('/about')}
                  className="px-8 py-3.5 rounded-full bg-[#121212] text-white text-xs font-bold hover:bg-black/85 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Discover Our History & Governance</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. SECTION 3: CONSTRUCTION & INFRASTRUCTURE SPOTLIGHT    */}
        {/* ========================================================= */}
        <section className="rounded-[32px] overflow-hidden border border-neutral-200/90 bg-neutral-50 p-8 sm:p-12 lg:p-16 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
                Heavy Civil & Commercial Engineering
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#121212] tracking-tight leading-tight">
                Construction Sites & Infrastructure
              </h2>
              <p className="text-sm leading-relaxed text-[#717171]">
                From commercial high-rise towers in Islamabad and Rawalpindi to mountain access civil works in Gilgit-Baltistan, our construction division handles turnkey design, procurement, structural engineering, and automated tower crane operations.
              </p>

              <div className="grid grid-cols-2 gap-4 text-xs pt-2">
                <div className="p-4 rounded-xl bg-white border border-neutral-200">
                  <span className="font-extrabold text-xl text-[#121212] block">1.8M+</span>
                  <span className="text-[#717171]">Sq Ft Structural Framing</span>
                </div>
                <div className="p-4 rounded-xl bg-white border border-neutral-200">
                  <span className="font-extrabold text-xl text-[#121212] block">14+</span>
                  <span className="text-[#717171]">Active Sites Managed</span>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={() => onSelectProject('construction')}
                  className="px-6 py-3.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>Discover Construction Sites</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 h-96 rounded-2xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="/assets/images/project_construction_site_1794499939028.jpg"
                alt="SRS Construction Sites"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 5. SECTION 4: REAL ESTATE & PROPERTIES (Preserved UI)     */}
        {/* ========================================================= */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
                Residential Landmarks
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121212] mt-1">
                Available Residentials & Residencies
              </h2>
            </div>
            <div className="flex items-center gap-4">
              {/* Slider 1 / 4 Indicator and Controls */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#121212]">
                  {currentResidentialIndex + 1} <span className="text-[#717171]">/ {MOCK_PROPERTIES.length}</span>
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() =>
                      setCurrentResidentialIndex(
                        (prev) => (prev - 1 + MOCK_PROPERTIES.length) % MOCK_PROPERTIES.length
                      )
                    }
                    className="w-8 h-8 rounded-full border border-neutral-300 hover:border-[#121212] flex items-center justify-center text-[#121212] transition-colors cursor-pointer"
                    aria-label="Previous residential"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() =>
                      setCurrentResidentialIndex((prev) => (prev + 1) % MOCK_PROPERTIES.length)
                    }
                    className="w-8 h-8 rounded-full border border-neutral-300 hover:border-[#121212] flex items-center justify-center text-[#121212] transition-colors cursor-pointer"
                    aria-label="Next residential"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <button
                onClick={() => onNavigate('/properties')}
                className="px-6 py-2.5 rounded-full border border-[#121212] text-xs font-bold hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                Explore All
              </button>
            </div>
          </div>

          {/* Featured Landscape Card with Lavender Banner */}
          <div className="rounded-[28px] overflow-hidden border border-neutral-200/80 shadow-sm bg-white">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2 p-2">
              <div className="md:col-span-8 h-80 sm:h-96 rounded-2xl overflow-hidden">
                <ImageWithFallback
                  src={featuredResidential.images[0]}
                  alt={featuredResidential.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden md:grid md:col-span-4 grid-rows-2 gap-2">
                <div className="h-full rounded-2xl overflow-hidden">
                  <ImageWithFallback
                    src={featuredResidential.images[1]}
                    alt={featuredResidential.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="h-full rounded-2xl overflow-hidden">
                  <ImageWithFallback
                    src={featuredResidential.images[2]}
                    alt={featuredResidential.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Lavender Info Bar */}
            <div className="bg-[#CBCEED] p-6 sm:p-8 rounded-b-[28px] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center text-[#121212]">
              <div className="lg:col-span-4 space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#121212]">
                    {featuredResidential.name}
                  </h3>
                  <div className="flex items-center gap-1 text-xs font-bold text-[#121212]">
                    <Star className="w-3.5 h-3.5 fill-[#121212] text-[#121212]" />
                    <span>{featuredResidential.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-[#121212]/80">{featuredResidential.address}</p>

                <div className="pt-3 flex items-center gap-6 text-xs">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#121212]/60">
                      Completion date
                    </span>
                    <span className="font-bold text-[#121212] text-sm">
                      {featuredResidential.completionDate}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#121212]/60">
                      Price
                    </span>
                    <span className="font-extrabold text-[#121212] text-base">
                      {featuredResidential.price}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 text-xs sm:text-sm text-[#121212]/85 leading-relaxed">
                <p>{featuredResidential.description.slice(0, 180)}...</p>
                <button
                  onClick={() => onSelectProperty(featuredResidential.slug)}
                  className="font-bold text-[#121212] underline mt-1 block"
                >
                  Show more
                </button>
              </div>

              <div className="lg:col-span-3 flex lg:justify-end">
                <button
                  onClick={() => onSelectProperty(featuredResidential.slug)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-[#121212] text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Check availability of apartments</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 6. SECTION 5: INDUSTRIAL & MANUFACTURING (Pipe & Crusher) */}
        {/* ========================================================= */}
        <section className="space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
              Industrial Capacity
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#121212] tracking-tight mt-1">
              Industrial Manufacturing & Heavy Operations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Pipe Factory */}
            <div
              onClick={() => onSelectProject('pipe-factory')}
              className="p-8 rounded-[32px] bg-neutral-50 border border-neutral-200/80 hover:border-[#121212] transition-all cursor-pointer space-y-6 group"
            >
              <div className="h-64 rounded-2xl overflow-hidden relative shadow-sm">
                <ImageWithFallback
                  src="/assets/images/project_pipe_factory_1794499938023.jpg"
                  alt="SRS Pipe Factory"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1 rounded-full bg-white/95 text-xs font-bold text-[#121212]">
                    Manufacturing
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-[#121212]">
                  Pipe Factory — High-Density HDPE & PVC
                </h3>
                <p className="text-xs text-[#717171] leading-relaxed">
                  Automated continuous extrusion producing pressure pipes from 20mm to 630mm diameter, certified for municipal water and civil conduits.
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-bold text-[#121212]">
                  <span>45,000 Tons/Yr Throughput</span>
                  <span className="group-hover:underline flex items-center gap-1">
                    <span>View Factory Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>

            {/* Crusher Plant */}
            <div
              onClick={() => onSelectProject('crusher-plant')}
              className="p-8 rounded-[32px] bg-neutral-50 border border-neutral-200/80 hover:border-[#121212] transition-all cursor-pointer space-y-6 group"
            >
              <div className="h-64 rounded-2xl overflow-hidden relative shadow-sm">
                <ImageWithFallback
                  src="/assets/images/project_crusher_plant_1794499938479.jpg"
                  alt="SRS Crusher Plant"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1 rounded-full bg-white/95 text-xs font-bold text-[#121212]">
                    Industrial Mining
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-[#121212]">
                  Crusher Plant — Multi-Stage Stone Aggregates
                </h3>
                <p className="text-xs text-[#717171] leading-relaxed">
                  High-capacity primary jaw and secondary cone systems supplying graded structural gravel, base coarse, and washed sand for mega infrastructure.
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-bold text-[#121212]">
                  <span>350 Tons/Hr Processing</span>
                  <span className="group-hover:underline flex items-center gap-1">
                    <span>View Crusher Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 7. SECTION 6 & 7: AGRICULTURE & BPO TECHNOLOGY            */}
        {/* ========================================================= */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Agriculture & Farming */}
          <div
            onClick={() => onSelectProject('farm-center')}
            className="p-8 rounded-[32px] bg-[#CBCEED]/40 border border-[#CBCEED] hover:bg-[#CBCEED]/60 transition-all cursor-pointer space-y-6 group"
          >
            <div className="h-64 rounded-2xl overflow-hidden relative shadow-sm">
              <ImageWithFallback
                src="/assets/images/project_farm_center_1794499938035.jpg"
                alt="SRS Farm Center"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3.5 py-1 rounded-full bg-[#121212] text-xs font-bold text-white">
                  Agribusiness
                </span>
              </div>
            </div>

            <div className="space-y-3 text-[#121212]">
              <h3 className="text-2xl font-extrabold">
                SRS Farm Center — Precision Horticulture
              </h3>
              <p className="text-xs text-[#121212]/80 leading-relaxed">
                Pioneering climate-smart drip irrigation, 1,500+ acres of cultivated organic fruit orchards, and temperature-controlled post-harvest logistics in northern valleys.
              </p>
              <div className="pt-2 flex items-center justify-between text-xs font-bold">
                <span>75,000+ Fruit Bearing Trees</span>
                <span className="group-hover:underline flex items-center gap-1">
                  <span>Explore Farm Center</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>

          {/* Technology & BPO */}
          <div
            onClick={() => onSelectProject('harmayun-z-optimum-solution')}
            className="p-8 rounded-[32px] bg-neutral-50 border border-neutral-200/80 hover:border-[#121212] transition-all cursor-pointer space-y-6 group"
          >
            <div className="h-64 rounded-2xl overflow-hidden relative shadow-sm">
              <ImageWithFallback
                src="/assets/images/project_bpo_tech_office_1794499938901.jpg"
                alt="Harmayun Z Optimum Solution BPO"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3.5 py-1 rounded-full bg-[#121212] text-xs font-bold text-white">
                  Technology & BPO
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-[#121212]">
                Harmayun Z Optimum Solution BPO
              </h3>
              <p className="text-xs text-[#717171] leading-relaxed">
                Enterprise 24/7 contact center, workflow automation, and IT managed services serving leading domestic and multinational corporations.
              </p>
              <div className="pt-2 flex items-center justify-between text-xs font-bold text-[#121212]">
                <span>300+ Active Seats · 24/7 Operations</span>
                <span className="group-hover:underline flex items-center gap-1">
                  <span>View Technology Division</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 8. SECTION 8: WHY CHOOSE SRS CO. (Lavender Stats)         */}
        {/* ========================================================= */}
        <section className="rounded-[32px] bg-[#CBCEED] p-8 sm:p-12 lg:p-16 text-[#121212]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#121212]/70 block">
                  Institutional Reliability
                </span>
                <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-1">
                  Why Choose SRS Co. Private Limited
                </h3>
                <p className="text-sm leading-relaxed text-[#121212]/80 mt-3 max-w-2xl">
                  With over 25 years of multi-sector execution across Pakistan, our group combines localized engineering know-how with institutional capital governance, disciplined timelines, and sustainable stewardship.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-black/10">
                <div>
                  <div className="text-4xl sm:text-5xl font-black">6</div>
                  <div className="text-xs font-bold text-[#121212]/80 mt-1">
                    Major Industries
                  </div>
                </div>
                <div>
                  <div className="text-4xl sm:text-5xl font-black">8+</div>
                  <div className="text-xs font-bold text-[#121212]/80 mt-1">
                    Flagship Projects
                  </div>
                </div>
                <div>
                  <div className="text-4xl sm:text-5xl font-black">25+</div>
                  <div className="text-xs font-bold text-[#121212]/80 mt-1">
                    Years of Experience
                  </div>
                </div>
                <div>
                  <div className="text-4xl sm:text-5xl font-black">15K+</div>
                  <div className="text-xs font-bold text-[#121212]/80 mt-1">
                    Satisfied Clients
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-2xl bg-white shadow-sm space-y-2 text-xs">
                <ShieldCheck className="w-6 h-6 text-[#121212]" />
                <h4 className="font-bold text-sm">Regulatory Compliance</h4>
                <p className="text-neutral-600">
                  Registered with SECP, PEC (Pakistan Engineering Council), and international quality assurance bodies.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white shadow-sm space-y-2 text-xs">
                <TrendingUp className="w-6 h-6 text-[#121212]" />
                <h4 className="font-bold text-sm">Turnkey Value Delivery</h4>
                <p className="text-neutral-600">
                  Integrated supply chain utilizing in-house crushed aggregates and precision pipes to eliminate third-party delays.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 9. SECTION 10: CONTACT & CALL TO ACTION                   */}
        {/* ========================================================= */}
        <section className="rounded-[32px] bg-[#121212] text-white p-10 sm:p-16 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#CBCEED]">
            Let's Collaborate
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight max-w-3xl mx-auto">
            Ready to discuss your next construction, property, or industrial partnership?
          </h2>
          <p className="text-sm text-neutral-400 max-w-xl mx-auto">
            Schedule an executive discussion with our directors in Islamabad or Skardu to explore commercial terms, off-plan residencies, or bulk procurement.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => (onOpenBookCall ? onOpenBookCall() : onNavigate('/book-meeting'))}
              className="px-8 py-3.5 rounded-full bg-[#CBCEED] hover:bg-white text-[#121212] text-xs font-bold transition-all shadow-md cursor-pointer"
            >
              Book a Call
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

      {/* Video Drone Reel Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-[28px] max-w-3xl w-full p-8 relative shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
                  Corporate Showcase
                </span>
                <h3 className="text-xl font-bold text-[#121212]">
                  SRS Co. Private Limited — Group Operations Reel
                </h3>
              </div>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="px-4 py-1.5 rounded-full border border-neutral-200 text-xs font-bold hover:bg-neutral-100"
              >
                Close
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden aspect-video relative">
              <ImageWithFallback
                src="/assets/images/project_construction_site_1794499939028.jpg"
                alt="SRS Corporate Video Reel"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white p-6 text-center">
                <Play className="w-12 h-12 mb-3 fill-white" />
                <h4 className="text-lg font-bold">Industrial, Construction & Mountain Architecture</h4>
                <p className="text-xs text-white/80 max-w-md mt-1">
                  Aerial inspection across twin cities high-rises, extrusion facilities, and high-altitude Karakoram Residencies.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
