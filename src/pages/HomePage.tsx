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
import { useSiteData } from '../context/SiteDataContext';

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
  const { siteData } = useSiteData();
  const { hero, sections, divisions, properties, projects } = siteData;
  const heroSlides = hero.slides.length > 0 ? hero.slides : [];

  // Hero & Residentials Slider States (4-second auto-play)
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [currentResidentialIndex, setCurrentResidentialIndex] = useState(0);
  const [savedFavorites, setSavedFavorites] = useState<string[]>([]);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const safeSlideIndex = heroSlides.length > 0 ? currentSlideIndex % heroSlides.length : 0;
  const currentSlide = heroSlides[safeSlideIndex] || {
    id: 'fallback',
    headline: hero.heroSubtitle,
    subtitle: hero.heroTagline,
    industry: hero.badgeText,
    image: '/assets/images/hero_modern_architecture_1794461372619.jpg',
    projectLink: '/about',
    projectTitle: hero.heroSubtitle,
    description: hero.heroTagline,
  };
  const featuredResidential =
    properties.length > 0 ? properties[currentResidentialIndex % properties.length] : null;

  const constructionProject = projects.find((p) => p.slug === 'construction') || projects[0];
  const pipeFactoryProject = projects.find((p) => p.slug === 'pipe-factory') || projects[1];
  const farmProject = projects.find((p) => p.slug === 'farm-center') || projects[2];
  const crusherProject = projects.find((p) => p.slug === 'crusher-plant') || projects[3];
  const bpoProject = projects.find((p) => p.slug === 'harmayun-z-optimum-solution') || projects[7] || projects[0];

  // Auto-play Hero slider every 4 seconds (satisfies 3-5s requirement)
  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  // Auto-play Residentials slider every 4 seconds (satisfies 3-5s requirement)
  useEffect(() => {
    if (properties.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentResidentialIndex((prev) => (prev + 1) % properties.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [properties.length]);

  const handlePrevSlide = () => {
    if (heroSlides.length === 0) return;
    setCurrentSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNextSlide = () => {
    if (heroSlides.length === 0) return;
    setCurrentSlideIndex((prev) => (prev + 1) % heroSlides.length);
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
                <span>{String(safeSlideIndex + 1).padStart(2, '0')}</span>
                <span className="text-white/40">/</span>
                <span>{String(Math.max(1, heroSlides.length)).padStart(2, '0')}</span>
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
                    {hero.circularBadgeText}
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
            <div className="flex flex-col items-center mb-3">
              <svg
                viewBox="0 0 120 68"
                className="w-16 sm:w-20 h-auto mb-2.5 drop-shadow-[0_4px_14px_rgba(201,167,75,0.45)]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M60 4 L62 10 L68 10 L63 14 L65 20 L60 16 L55 20 L57 14 L52 10 L58 10 Z"
                  fill="#D4AF37"
                />
                <circle cx="24" cy="22" r="3" fill="#D4AF37" />
                <circle cx="40" cy="14" r="3" fill="#D4AF37" />
                <circle cx="80" cy="14" r="3" fill="#D4AF37" />
                <circle cx="96" cy="22" r="3" fill="#D4AF37" />
                <path
                  d="M22 28 C34 40 42 40 42 20 C48 34 54 34 60 22 C66 34 72 34 78 20 C78 40 86 40 98 28 L91 54 C72 48 48 48 29 54 Z"
                  fill="#C9A74B"
                />
                <path
                  d="M31 58 C48 52 72 52 89 58"
                  stroke="#F3DF9C"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <span className="inline-block px-4 py-1.5 rounded-full bg-black/40 border border-[#C9A74B]/55 backdrop-blur-md text-[11px] font-bold tracking-widest uppercase text-[#F3DF9C]">
                {hero.badgeText}
              </span>
            </div>
            <h1 className="text-6xl sm:text-8xl lg:text-[116px] font-black tracking-tight leading-none drop-shadow-md select-none">
              {hero.heroTitle}
            </h1>
            <p className="text-xl sm:text-3xl font-extrabold tracking-tight text-white mt-3">
              {hero.heroSubtitle}
            </p>
            <p className="text-sm sm:text-lg font-medium text-white/85 max-w-2xl mx-auto mt-2">
              {hero.heroTagline}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
              <button
                onClick={() => onNavigate('/projects')}
                className="px-7 py-3.5 rounded-full bg-white text-[#121212] text-xs font-bold hover:bg-neutral-100 transition-all shadow-md cursor-pointer flex items-center gap-2"
              >
                <span>{hero.primaryCtaLabel || 'Explore All Projects'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => (onOpenBookCall ? onOpenBookCall() : onNavigate('/book-meeting'))}
                className="px-7 py-3.5 rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-white text-xs font-bold hover:bg-white/30 transition-all cursor-pointer flex items-center gap-2"
              >
                <span>{hero.secondaryCtaLabel || 'Book a Call'}</span>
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
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlideIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    safeSlideIndex === idx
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
                {sections.divisionsEyebrow}
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#121212] tracking-tight mt-1">
                {sections.divisionsHeading}
              </h2>
            </div>
            <p className="text-xs text-[#717171] max-w-md sm:text-right">
              {sections.divisionsDescription}
            </p>
          </div>

          {/* 6 Business Divisions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {divisions.map((div) => (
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
            {constructionProject && (
              <div
                onClick={() => onSelectProject(constructionProject.slug)}
                className="group relative h-80 rounded-[24px] overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <ImageWithFallback
                  src={constructionProject.image}
                  alt={constructionProject.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#121212] flex items-center justify-center shadow-md group-hover:bg-[#CBCEED] transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
                <div className="absolute bottom-5 left-5">
                  <span className="px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-[#121212] shadow-sm">
                    {constructionProject.name}
                  </span>
                </div>
              </div>
            )}

            {pipeFactoryProject && (
              <div
                onClick={() => onSelectProject(pipeFactoryProject.slug)}
                className="group relative h-80 rounded-[24px] overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <ImageWithFallback
                  src={pipeFactoryProject.image}
                  alt={pipeFactoryProject.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#121212] flex items-center justify-center shadow-md group-hover:bg-[#CBCEED] transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
                <div className="absolute bottom-5 left-5">
                  <span className="px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-[#121212] shadow-sm">
                    {pipeFactoryProject.name}
                  </span>
                </div>
              </div>
            )}

            {/* Lavender Stat Card */}
            <div className="h-80 rounded-[24px] bg-[#CBCEED] p-8 flex flex-col justify-between shadow-sm">
              <div>
                <span className="text-5xl lg:text-6xl font-black text-[#121212] block">
                  {projects.length}+
                </span>
                <span className="text-sm font-bold text-[#121212] mt-1 block">
                  {sections.divisionsStatLabel}
                </span>
                <p className="text-xs text-[#121212]/75 mt-3 leading-relaxed">
                  {sections.divisionsStatDescription}
                </p>
              </div>

              <div>
                <button
                  onClick={() => onNavigate('/projects')}
                  className="w-full py-3.5 px-6 rounded-full bg-[#121212] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-black/85 transition-colors cursor-pointer"
                >
                  <span>{sections.divisionsCtaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {farmProject && (
              <div
                onClick={() => onSelectProject(farmProject.slug)}
                className="group relative h-80 rounded-[24px] overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <ImageWithFallback
                  src={farmProject.image}
                  alt={farmProject.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#121212] flex items-center justify-center shadow-md group-hover:bg-[#CBCEED] transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
                <div className="absolute bottom-5 left-5">
                  <span className="px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-[#121212] shadow-sm">
                    {farmProject.name}
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. SECTION 2: ABOUT US (ABOUT SRS CO. PRIVATE LIMITED)    */}
        {/* ========================================================= */}
        <section className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
                {sections.mandateEyebrow}
              </span>
              <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#121212] leading-[1.05] whitespace-pre-line">
                {sections.mandateHeading}
              </h2>
            </div>
            <div className="lg:col-span-6 space-y-6 pt-2">
              <p className="text-base sm:text-lg leading-relaxed text-[#717171]">
                {sections.mandateDescription}
              </p>
              <div>
                <button
                  onClick={() => onNavigate('/about')}
                  className="px-8 py-3.5 rounded-full bg-[#121212] text-white text-xs font-bold hover:bg-black/85 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>{sections.mandateCtaLabel}</span>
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
                {sections.constructionEyebrow}
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#121212] tracking-tight leading-tight">
                {sections.constructionTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#717171]">
                {sections.constructionDescription}
              </p>

              <div className="grid grid-cols-2 gap-4 text-xs pt-2">
                <div className="p-4 rounded-xl bg-white border border-neutral-200">
                  <span className="font-extrabold text-xl text-[#121212] block">{sections.constructionStat1Value}</span>
                  <span className="text-[#717171]">{sections.constructionStat1Label}</span>
                </div>
                <div className="p-4 rounded-xl bg-white border border-neutral-200">
                  <span className="font-extrabold text-xl text-[#121212] block">{sections.constructionStat2Value}</span>
                  <span className="text-[#717171]">{sections.constructionStat2Label}</span>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={() => onSelectProject(constructionProject?.slug || 'construction')}
                  className="px-6 py-3.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>{sections.constructionCtaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 h-96 rounded-2xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src={sections.constructionImage}
                alt={sections.constructionTitle}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 5. SECTION 4: REAL ESTATE & PROPERTIES (Preserved UI)     */}
        {/* ========================================================= */}
        {featuredResidential && (
          <section className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
                  {sections.residentialsEyebrow}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121212] mt-1">
                  {sections.residentialsHeading}
                </h2>
              </div>
              <div className="flex items-center gap-4">
                {/* Slider Indicator and Controls */}
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#121212]">
                    {(currentResidentialIndex % properties.length) + 1}{' '}
                    <span className="text-[#717171]">/ {properties.length}</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() =>
                        setCurrentResidentialIndex(
                          (prev) => (prev - 1 + properties.length) % properties.length
                        )
                      }
                      className="w-8 h-8 rounded-full border border-neutral-300 hover:border-[#121212] flex items-center justify-center text-[#121212] transition-colors cursor-pointer"
                      aria-label="Previous residential"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        setCurrentResidentialIndex((prev) => (prev + 1) % properties.length)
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
                      src={featuredResidential.images[1] || featuredResidential.images[0]}
                      alt={featuredResidential.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="h-full rounded-2xl overflow-hidden">
                    <ImageWithFallback
                      src={featuredResidential.images[2] || featuredResidential.images[0]}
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

                  <div className="pt-3 flex flex-wrap items-center gap-6 text-xs">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#121212]/60">
                        Total Price
                      </span>
                      <span className="font-extrabold text-[#121212] text-base">
                        {featuredResidential.price}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#121212]/60">
                        Area Size
                      </span>
                      <span className="font-bold text-[#121212] text-sm">
                        {featuredResidential.areaSqFt.toLocaleString()} sq ft ({featuredResidential.areaSqm} m²)
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#121212]/60">
                        Possession
                      </span>
                      <span className="font-bold text-[#121212] text-sm">
                        {featuredResidential.completionDate}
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
                    <span>{sections.residentialsCtaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ========================================================= */}
        {/* 6. SECTION 5: INDUSTRIAL & MANUFACTURING (Pipe & Crusher) */}
        {/* ========================================================= */}
        <section className="space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
              {sections.industrialEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#121212] tracking-tight mt-1">
              {sections.industrialHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Pipe Factory */}
            {pipeFactoryProject && (
              <div
                onClick={() => onSelectProject(pipeFactoryProject.slug)}
                className="p-8 rounded-[32px] bg-neutral-50 border border-neutral-200/80 hover:border-[#121212] transition-all cursor-pointer space-y-6 group"
              >
                <div className="h-64 rounded-2xl overflow-hidden relative shadow-sm">
                  <ImageWithFallback
                    src={pipeFactoryProject.image}
                    alt={pipeFactoryProject.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1 rounded-full bg-white/95 text-xs font-bold text-[#121212]">
                      {pipeFactoryProject.industry}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-[#121212]">
                    {pipeFactoryProject.name}
                  </h3>
                  <p className="text-xs text-[#717171] leading-relaxed">
                    {pipeFactoryProject.shortDescription}
                  </p>
                  <div className="pt-2 flex items-center justify-between text-xs font-bold text-[#121212]">
                    <span>{pipeFactoryProject.specifications[0]?.value || '45,000 Tons/Yr Throughput'}</span>
                    <span className="group-hover:underline flex items-center gap-1">
                      <span>View {pipeFactoryProject.category}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Crusher Plant */}
            {crusherProject && (
              <div
                onClick={() => onSelectProject(crusherProject.slug)}
                className="p-8 rounded-[32px] bg-neutral-50 border border-neutral-200/80 hover:border-[#121212] transition-all cursor-pointer space-y-6 group"
              >
                <div className="h-64 rounded-2xl overflow-hidden relative shadow-sm">
                  <ImageWithFallback
                    src={crusherProject.image}
                    alt={crusherProject.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1 rounded-full bg-white/95 text-xs font-bold text-[#121212]">
                      {crusherProject.industry}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-[#121212]">
                    {crusherProject.name}
                  </h3>
                  <p className="text-xs text-[#717171] leading-relaxed">
                    {crusherProject.shortDescription}
                  </p>
                  <div className="pt-2 flex items-center justify-between text-xs font-bold text-[#121212]">
                    <span>{crusherProject.specifications[0]?.value || '350 Tons/Hr Processing'}</span>
                    <span className="group-hover:underline flex items-center gap-1">
                      <span>View {crusherProject.category}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ========================================================= */}
        {/* 7. SECTION 6 & 7: AGRICULTURE & BPO TECHNOLOGY            */}
        {/* ========================================================= */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Agriculture & Farming */}
          {farmProject && (
            <div
              onClick={() => onSelectProject(farmProject.slug)}
              className="p-8 rounded-[32px] bg-[#CBCEED]/40 border border-[#CBCEED] hover:bg-[#CBCEED]/60 transition-all cursor-pointer space-y-6 group"
            >
              <div className="h-64 rounded-2xl overflow-hidden relative shadow-sm">
                <ImageWithFallback
                  src={farmProject.image}
                  alt={farmProject.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1 rounded-full bg-[#121212] text-xs font-bold text-white">
                    {farmProject.industry}
                  </span>
                </div>
              </div>

              <div className="space-y-3 text-[#121212]">
                <h3 className="text-2xl font-extrabold">
                  {farmProject.name}
                </h3>
                <p className="text-xs text-[#121212]/80 leading-relaxed">
                  {farmProject.shortDescription}
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-bold">
                  <span>{farmProject.specifications[1]?.value || '75,000+ Fruit Bearing Trees'}</span>
                  <span className="group-hover:underline flex items-center gap-1">
                    <span>Explore Farm Center</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Technology & BPO */}
          {bpoProject && (
            <div
              onClick={() => onSelectProject(bpoProject.slug)}
              className="p-8 rounded-[32px] bg-neutral-50 border border-neutral-200/80 hover:border-[#121212] transition-all cursor-pointer space-y-6 group"
            >
              <div className="h-64 rounded-2xl overflow-hidden relative shadow-sm">
                <ImageWithFallback
                  src={bpoProject.image}
                  alt={bpoProject.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1 rounded-full bg-[#121212] text-xs font-bold text-white">
                    {bpoProject.industry}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-[#121212]">
                  {bpoProject.name}
                </h3>
                <p className="text-xs text-[#717171] leading-relaxed">
                  {bpoProject.shortDescription}
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-bold text-[#121212]">
                  <span>{bpoProject.specifications[0]?.value || '300+ Active Seats · 24/7 Operations'}</span>
                  <span className="group-hover:underline flex items-center gap-1">
                    <span>View Technology Division</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* ========================================================= */}
        {/* 8. SECTION 8: WHY CHOOSE SRS CO. (Lavender Stats)         */}
        {/* ========================================================= */}
        <section className="rounded-[32px] bg-[#CBCEED] p-8 sm:p-12 lg:p-16 text-[#121212]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#121212]/70 block">
                  {sections.whyEyebrow}
                </span>
                <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-1">
                  {sections.whyTitle}
                </h3>
                <p className="text-sm leading-relaxed text-[#121212]/80 mt-3 max-w-2xl">
                  {sections.whyDescription}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-black/10">
                {sections.whyStats.map((stat, idx) => (
                  <div key={idx}>
                    <div className="text-4xl sm:text-5xl font-black">{stat.value}</div>
                    <div className="text-xs font-bold text-[#121212]/80 mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-2xl bg-white shadow-sm space-y-2 text-xs">
                <ShieldCheck className="w-6 h-6 text-[#121212]" />
                <h4 className="font-bold text-sm">{sections.whyCard1Title}</h4>
                <p className="text-neutral-600">{sections.whyCard1Description}</p>
              </div>
              <div className="p-5 rounded-2xl bg-white shadow-sm space-y-2 text-xs">
                <TrendingUp className="w-6 h-6 text-[#121212]" />
                <h4 className="font-bold text-sm">{sections.whyCard2Title}</h4>
                <p className="text-neutral-600">{sections.whyCard2Description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 9. SECTION 10: CONTACT & CALL TO ACTION                   */}
        {/* ========================================================= */}
        <section className="rounded-[32px] bg-[#121212] text-white p-10 sm:p-16 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#CBCEED]">
            {sections.ctaEyebrow}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight max-w-3xl mx-auto">
            {sections.ctaHeadline}
          </h2>
          <p className="text-sm text-neutral-400 max-w-xl mx-auto">
            {sections.ctaDescription}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => (onOpenBookCall ? onOpenBookCall() : onNavigate('/book-meeting'))}
              className="px-8 py-3.5 rounded-full bg-[#CBCEED] hover:bg-white text-[#121212] text-xs font-bold transition-all shadow-md cursor-pointer"
            >
              {sections.ctaPrimaryLabel || 'Book a Call'}
            </button>
            <button
              onClick={() => onNavigate('/contact')}
              className="px-8 py-3.5 rounded-full border border-white/40 text-white text-xs font-bold hover:bg-white/10 transition-colors cursor-pointer"
            >
              {sections.ctaSecondaryLabel || 'Contact Corporate Liaison'}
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
                  {hero.videoModalEyebrow}
                </span>
                <h3 className="text-xl font-bold text-[#121212]">
                  {hero.videoModalTitle}
                </h3>
              </div>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="px-4 py-1.5 rounded-full border border-neutral-200 text-xs font-bold hover:bg-neutral-100 cursor-pointer"
              >
                Close
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden aspect-video relative">
              <ImageWithFallback
                src={hero.videoModalImage}
                alt={hero.videoModalTitle}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white p-6 text-center">
                <Play className="w-12 h-12 mb-3 fill-white" />
                <h4 className="text-lg font-bold">{hero.videoModalOverlayHeading}</h4>
                <p className="text-xs text-white/80 max-w-md mt-1">
                  {hero.videoModalOverlaySubheading}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
