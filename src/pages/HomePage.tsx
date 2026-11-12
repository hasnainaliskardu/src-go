import React, { useState } from 'react';
import { ArrowUpRight, Play, Star, ChevronLeft, ChevronRight, CheckCircle2, Heart } from 'lucide-react';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { MOCK_PROPERTIES, SRC_COMPANY_INFO } from '../data/mockData';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onSelectProperty: (slug: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectProperty }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [savedFavorites, setSavedFavorites] = useState<string[]>([]);

  const heroProperty = MOCK_PROPERTIES[0]; // 786 SW 123th Ave
  const featuredResidential = MOCK_PROPERTIES[1]; // Green Valley Residential
  const upcomingList = MOCK_PROPERTIES.slice(2, 6);

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSavedFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="w-full bg-white text-[#121212]">
      {/* Container wrapper matching reference card architecture */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-4 pb-16 space-y-20">
        {/* ========================================================= */}
        {/* SECTION 1: HERO SECTION                                   */}
        {/* ========================================================= */}
        <section className="relative w-full rounded-[28px] overflow-hidden min-h-[640px] lg:min-h-[740px] flex flex-col justify-between p-6 sm:p-10 lg:p-12 shadow-sm">
          {/* Hero Background Image */}
          <div className="absolute inset-0 z-0">
            <ImageWithFallback
              src="/src/assets/images/hero_modern_architecture_1794461372619.jpg"
              alt="SRC Luxury Architecture Skardu"
              className="w-full h-full object-cover"
            />
            {/* Subtle atmospheric overlay for maximum legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30" />
          </div>

          {/* Top Row: Floating Architectural Thumbnails (Left) & Circular Video Element (Right) */}
          <div className="relative z-10 flex flex-col sm:flex-row items-start justify-between gap-6">
            {/* Upper Left Floating Preview Card & Thumbnails */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Main Floating Info Card */}
              <div
                onClick={() => onSelectProperty(heroProperty.slug)}
                className="bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl flex items-center gap-3 cursor-pointer hover:scale-[1.02] transition-transform duration-200 border border-white/40 max-w-xs"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                  <ImageWithFallback
                    src="/src/assets/images/architecture_mountain_terrace_1794461397688.jpg"
                    alt={heroProperty.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#121212] leading-tight">
                    {heroProperty.name}
                  </h4>
                  <div className="mt-1 flex items-center gap-3 text-[11px] text-[#717171]">
                    <div>
                      <span className="block text-[9px] uppercase tracking-wider text-neutral-400">
                        Completion date
                      </span>
                      <span className="font-semibold text-neutral-800">
                        {heroProperty.completionDate}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase tracking-wider text-neutral-400">
                        Draw total
                      </span>
                      <span className="font-bold text-neutral-900">
                        {heroProperty.drawTotal || heroProperty.price}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Companion Thumbnail 1 */}
              <div
                onClick={() => onSelectProperty(heroProperty.slug)}
                className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg border-2 border-white/80 cursor-pointer hover:scale-105 transition-transform hidden sm:block"
              >
                <ImageWithFallback
                  src="/src/assets/images/architecture_green_valley_1794461373979.jpg"
                  alt="SRC Project"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Companion Thumbnail 2 */}
              <div
                onClick={() => onSelectProperty(heroProperty.slug)}
                className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg border-2 border-white/80 cursor-pointer hover:scale-105 transition-transform hidden md:block"
              >
                <ImageWithFallback
                  src="/src/assets/images/interior_luxury_living_1794461372943.jpg"
                  alt="SRC Living"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Upper Right: Circular Video Play Badge in Light Lavender (#CBCEED) */}
            <div
              onClick={() => setIsVideoModalOpen(true)}
              className="relative w-28 h-28 rounded-full bg-[#CBCEED] text-[#121212] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform shadow-lg group select-none shrink-0"
              title="Watch Architectural Drone Tour"
            >
              {/* Rotating Circular SVG Text */}
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 w-full h-full animate-spin-slow pointer-events-none"
              >
                <path
                  id="textPath-hero"
                  d="M 60, 60 m -45, 0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
                  fill="none"
                />
                <text className="text-[10px] font-bold uppercase tracking-[0.22em] fill-[#121212]">
                  <textPath href="#textPath-hero">
                    74% is completed · 74% is completed ·
                  </textPath>
                </text>
              </svg>

              {/* Center Play Icon */}
              <div className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center group-hover:bg-white transition-colors z-10">
                <Play className="w-4 h-4 fill-[#121212] text-[#121212] ml-0.5" />
              </div>
            </div>
          </div>

          {/* Center / Bottom: Oversized Title & Subtitle */}
          <div className="relative z-10 text-center text-white my-auto py-12">
            <h1 className="text-7xl sm:text-9xl lg:text-[140px] font-extrabold tracking-tight leading-none drop-shadow-md select-none">
              SRC
            </h1>
            <p className="text-lg sm:text-2xl font-medium tracking-tight text-white/90 mt-2">
              Modern Properties for Your Life.
            </p>
          </div>

          {/* Bottom Slider Dots / Navigation Indicators */}
          <div className="relative z-10 flex items-center justify-center gap-2">
            {[0, 1, 2].map((idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlide === idx ? 'w-10 bg-white' : 'w-3 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 2: ABOUT US (Quality, Comfort, Sustainability)   */}
        {/* ========================================================= */}
        <section className="space-y-12">
          {/* Two-column Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#121212] leading-[1.05]">
                Quality
                <br />
                Comfort
                <br />
                Sustainability
              </h2>
            </div>
            <div className="lg:col-span-6 space-y-6 pt-2">
              <p className="text-base sm:text-lg leading-relaxed text-[#717171]">
                Our company offers the best modern residential complexes and bespoke alpine villas in different parts of Skardu and the greater Gilgit-Baltistan region. We utilize advanced earthquake-resistant construction technologies, passive solar heating, and clean architectural design solutions. We are responsible for uncompromising quality, durability, and your long-term comfort.
              </p>
              <div>
                <button
                  onClick={() => onNavigate('/about')}
                  className="px-8 py-3.5 rounded-full bg-[#121212] text-white text-sm font-semibold hover:bg-black/85 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Discover More</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 4 Cards Gallery (Matching Screenshot 8) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Riviera Residential */}
            <div
              onClick={() => onSelectProperty('786-sw-123th-ave')}
              className="group relative h-80 rounded-[24px] overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <ImageWithFallback
                src="/src/assets/images/architecture_mountain_terrace_1794461397688.jpg"
                alt="Riviera Residential"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {/* Top-Right Arrow Circle */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#121212] flex items-center justify-center shadow-md group-hover:bg-[#CBCEED] transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </div>
              {/* Bottom Pill Label */}
              <div className="absolute bottom-5 left-5">
                <span className="px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-[#121212] shadow-sm">
                  Riviera Residential
                </span>
              </div>
            </div>

            {/* Card 2: Norwood Estate */}
            <div
              onClick={() => onSelectProperty('green-valley-residential')}
              className="group relative h-80 rounded-[24px] overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <ImageWithFallback
                src="/src/assets/images/architecture_green_valley_1794461373979.jpg"
                alt="Norwood Estate"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#121212] flex items-center justify-center shadow-md group-hover:bg-[#CBCEED] transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </div>
              <div className="absolute bottom-5 left-5">
                <span className="px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-[#121212] shadow-sm">
                  Norwood Estate
                </span>
              </div>
            </div>

            {/* Card 3: Lavender Stat & View More Card (#CBCEED) */}
            <div className="h-80 rounded-[24px] bg-[#CBCEED] p-8 flex flex-col justify-between shadow-sm">
              <div>
                <span className="text-5xl lg:text-6xl font-extrabold text-[#121212] block">
                  +145
                </span>
                <span className="text-sm font-semibold text-[#121212] mt-1 block">
                  Objects & Units Available
                </span>
              </div>

              <div>
                <button
                  onClick={() => onNavigate('/properties')}
                  className="w-full py-3.5 px-6 rounded-full bg-[#121212] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-black/85 transition-colors cursor-pointer"
                >
                  <span>View more</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Card 4: Sunny Island Residential */}
            <div
              onClick={() => onSelectProperty('sarfaranga-dunes-estate')}
              className="group relative h-80 rounded-[24px] overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <ImageWithFallback
                src="/src/assets/images/hero_modern_architecture_1794461372619.jpg"
                alt="Sunny Island Residential"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#121212] flex items-center justify-center shadow-md group-hover:bg-[#CBCEED] transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </div>
              <div className="absolute bottom-5 left-5">
                <span className="px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-[#121212] shadow-sm">
                  Sunny Island Residential
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 3: ADVANTAGES / STATISTICS (#CBCEED Lavender)    */}
        {/* ========================================================= */}
        <section className="rounded-[28px] bg-[#CBCEED] p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content & Stats Grid */}
            <div className="lg:col-span-8 space-y-12">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-4">
                  <h3 className="text-2xl font-bold tracking-tight text-[#121212]">
                    Advantages
                  </h3>
                </div>
                <div className="sm:col-span-8">
                  <p className="text-sm sm:text-base leading-relaxed text-[#121212]">
                    The developer has been on the market for over 25 years and you can definitely trust us. We offer modern housing for any budget and needs. Check out the available offers and find your dream home.
                  </p>
                </div>
              </div>

              {/* 4 Large Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-8 pt-6 border-t border-black/10">
                <div>
                  <div className="text-4xl sm:text-6xl font-extrabold text-[#121212] tracking-tight">
                    16
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[#121212]/80 mt-1">
                    Complexes
                  </div>
                </div>

                <div>
                  <div className="text-4xl sm:text-6xl font-extrabold text-[#121212] tracking-tight">
                    1247
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[#121212]/80 mt-1">
                    Objects
                  </div>
                </div>

                <div>
                  <div className="text-4xl sm:text-6xl font-extrabold text-[#121212] tracking-tight">
                    25+
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[#121212]/80 mt-1">
                    Years of experience
                  </div>
                </div>

                <div>
                  <div className="text-4xl sm:text-6xl font-extrabold text-[#121212] tracking-tight">
                    15K
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[#121212]/80 mt-1">
                    Satisfied Customers
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: 2 Stacked Architectural Images */}
            <div className="lg:col-span-4 space-y-4">
              <div className="h-44 rounded-2xl overflow-hidden shadow-md">
                <ImageWithFallback
                  src="/src/assets/images/architecture_mountain_terrace_1794461397688.jpg"
                  alt="SRC Architecture Advantage"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-44 rounded-2xl overflow-hidden shadow-md">
                <ImageWithFallback
                  src="/src/assets/images/architecture_green_valley_1794461373979.jpg"
                  alt="SRC Architecture Advantage"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 4: AVAILABLE RESIDENTIALS (Featured Card)         */}
        {/* ========================================================= */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121212]">
              Available Residentials
            </h2>
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold text-[#121212]">
                1 <span className="text-[#717171] font-normal">/ 16</span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onNavigate('/properties')}
                  className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-[#121212] hover:bg-neutral-100 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('/properties')}
                  className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-[#121212] hover:bg-neutral-100 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={() => onNavigate('/properties')}
                className="hidden sm:inline-block px-5 py-2 rounded-full border border-[#121212] text-xs font-semibold text-[#121212] hover:bg-neutral-50 transition-colors"
              >
                Explore All
              </button>
            </div>
          </div>

          {/* Featured Landscape Card with Lavender Banner */}
          <div className="rounded-[28px] overflow-hidden border border-neutral-100 shadow-sm bg-white">
            {/* Top Image Banner */}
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

            {/* Bottom Lavender Info Bar (Matching Screenshot 7) */}
            <div className="bg-[#CBCEED] p-6 sm:p-8 rounded-b-[28px] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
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
        {/* SECTION 5: UPCOMING PROPERTIES PREVIEW                    */}
        {/* ========================================================= */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121212]">
              Upcoming Properties
            </h2>
            <button
              onClick={() => onNavigate('/properties')}
              className="px-5 py-2 rounded-full border border-[#121212] text-xs font-semibold text-[#121212] hover:bg-neutral-50 transition-colors"
            >
              Explore All
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingList.map((property) => (
              <div
                key={property.id}
                onClick={() => onSelectProperty(property.slug)}
                className="group rounded-[22px] overflow-hidden border border-neutral-100 bg-white hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                {/* Image Container with Favorite Icon */}
                <div className="relative h-56 overflow-hidden">
                  <ImageWithFallback
                    src={property.images[0]}
                    alt={property.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    onClick={(e) => toggleFavorite(e, property.id)}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#121212] hover:bg-white shadow transition-colors cursor-pointer"
                    aria-label="Save to favorites"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        savedFavorites.includes(property.id)
                          ? 'fill-rose-500 text-rose-500'
                          : 'text-[#121212]'
                      }`}
                    />
                  </button>
                </div>

                {/* Content Details matching Screenshot 7 */}
                <div className="p-5 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xl font-extrabold text-[#121212]">
                      {property.price}
                    </span>
                    <span className="text-xs font-semibold text-[#717171]">
                      {property.areaSqm} m²
                    </span>
                  </div>

                  <p className="text-xs text-[#717171] truncate">{property.address}</p>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="px-2.5 py-1 rounded-md bg-neutral-100 text-[11px] font-medium text-neutral-700">
                      {property.bedrooms} bedroom
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-neutral-100 text-[11px] font-medium text-neutral-700">
                      {property.bathrooms} bathroom
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Video Drone Showcase Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-[28px] max-w-3xl w-full p-8 relative shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
                  Architectural Progress
                </span>
                <h3 className="text-xl font-bold text-[#121212]">
                  74% Completed — Upper Kachura Complex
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
                src="/src/assets/images/hero_modern_architecture_1794461372619.jpg"
                alt="Video Progress Tour"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white p-6 text-center">
                <Play className="w-12 h-12 mb-3 fill-white" />
                <h4 className="text-lg font-bold">Drone Flight & Construction Progress</h4>
                <p className="text-xs text-white/80 max-w-md mt-1">
                  Structural stone framing and European triple-pane thermal glazing finalized. Interior fitouts underway for handover in Q4.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
