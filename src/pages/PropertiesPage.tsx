import React, { useState, useMemo } from 'react';
import {
  Search,
  MapPin,
  DollarSign,
  Star,
  Heart,
  Grid,
  Map as MapIcon,
  ArrowUpRight,
  Maximize2,
  Link2,
} from 'lucide-react';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { useSiteData } from '../context/SiteDataContext';
import { Property } from '../types';

interface PropertiesPageProps {
  onSelectProperty: (slug: string) => void;
  onNavigate: (path: string) => void;
}

export const PropertiesPage: React.FC<PropertiesPageProps> = ({
  onSelectProperty,
  onNavigate,
}) => {
  const { siteData } = useSiteData();
  const propertiesList = siteData.properties;
  const sections = siteData.sections;

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedRooms, setSelectedRooms] = useState('All');
  const [priceRange, setPriceRange] = useState<'All' | 'under20k' | '20k-30k' | 'above30k'>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [savedFavorites, setSavedFavorites] = useState<string[]>([]);
  const [selectedMapProperty, setSelectedMapProperty] = useState<Property>(propertiesList[0]);

  const activeMapProperty =
    propertiesList.find((p) => p.id === selectedMapProperty?.id) || propertiesList[0];

  // Filter Logic
  const filteredProperties = useMemo(() => {
    return propertiesList.filter((prop) => {
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        q === '' ||
        prop.name.toLowerCase().includes(q) ||
        prop.address.toLowerCase().includes(q) ||
        prop.city.toLowerCase().includes(q) ||
        prop.type.toLowerCase().includes(q) ||
        prop.slug.toLowerCase().includes(q);

      const matchesLocation =
        selectedLocation === 'All' ||
        prop.address.toLowerCase().includes(selectedLocation.toLowerCase()) ||
        prop.city.toLowerCase().includes(selectedLocation.toLowerCase());

      const matchesType = selectedType === 'All' || prop.type === selectedType;

      const matchesRooms =
        selectedRooms === 'All' ||
        (selectedRooms === 'plot' && (prop.type === 'Plot / Land' || prop.bedrooms === 0)) ||
        (selectedRooms === '2' && prop.bedrooms > 0 && prop.bedrooms <= 2) ||
        (selectedRooms === '3' && prop.bedrooms === 3) ||
        (selectedRooms === '4+' && prop.bedrooms >= 4);

      const matchesPrice =
        priceRange === 'All' ||
        (priceRange === 'under20k' && prop.numericPrice < 20000) ||
        (priceRange === '20k-30k' && prop.numericPrice >= 20000 && prop.numericPrice <= 30000) ||
        (priceRange === 'above30k' && prop.numericPrice > 30000);

      return matchesSearch && matchesLocation && matchesType && matchesRooms && matchesPrice;
    });
  }, [propertiesList, searchTerm, selectedLocation, selectedType, selectedRooms, priceRange]);

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSavedFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const availableResidentials = filteredProperties.filter((p) => !p.isUpcoming);
  const upcomingProperties = filteredProperties.filter((p) => p.isUpcoming);

  return (
    <div className="w-full bg-white text-[#121212] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-6 pb-20 space-y-12">
        {/* Page Title & Breadcrumb */}
        <div>
          <div className="flex items-center gap-2 text-xs text-[#717171] mb-2">
            <button onClick={() => onNavigate('/')} className="hover:text-[#121212] cursor-pointer">
              Home
            </button>
            <span>/</span>
            <span className="text-[#121212] font-semibold">Properties &amp; Plots</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#121212]">
                {sections.propertiesPageTitle}
              </h1>
              <p className="text-sm text-[#717171] mt-1">
                {sections.propertiesPageSubtitle}
              </p>
            </div>

            {/* View Mode Toggle: Grid vs Map */}
            <div className="flex items-center gap-1 p-1 bg-neutral-100 rounded-full border border-neutral-200 shrink-0 self-start sm:self-auto">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#121212] text-white shadow-sm'
                    : 'text-[#717171] hover:text-[#121212]'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Grid View</span>
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  viewMode === 'map'
                    ? 'bg-[#121212] text-white shadow-sm'
                    : 'text-[#717171] hover:text-[#121212]'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>Map View</span>
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* HORIZONTAL REAL ESTATE FILTERS BAR                        */}
        {/* ========================================================= */}
        <div className="p-3 rounded-[24px] bg-neutral-50 border border-neutral-200/80 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
            {/* Total Price Filter */}
            <div className="lg:col-span-3">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-[#717171] px-3 mb-1">
                Total Price Range
              </label>
              <div className="relative">
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value as any)}
                  className="w-full bg-white px-4 py-2.5 rounded-full border border-neutral-200 text-xs font-bold text-[#121212] focus:outline-none focus:border-[#121212] cursor-pointer appearance-none"
                >
                  <option value="All">All Prices ($15,000 – $50,000+)</option>
                  <option value="under20k">Under $20,000</option>
                  <option value="20k-30k">$20,000 – $30,000</option>
                  <option value="above30k">Above $30,000</option>
                </select>
                <DollarSign className="w-3.5 h-3.5 text-neutral-400 absolute right-4 top-3.5 pointer-events-none" />
              </div>
            </div>

            {/* Location Filter */}
            <div className="lg:col-span-3">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-[#717171] px-3 mb-1">
                Location / Sector
              </label>
              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full bg-white px-4 py-2.5 rounded-full border border-neutral-200 text-xs font-bold text-[#121212] focus:outline-none focus:border-[#121212] cursor-pointer appearance-none"
                >
                  <option value="All">All Regions</option>
                  <option value="Skardu">Skardu Valley</option>
                  <option value="Kachura">Upper &amp; Lower Kachura</option>
                  <option value="Shigar">Shigar Valley</option>
                  <option value="Sarfaranga">Sarfaranga Desert Enclave</option>
                  <option value="Islamabad">Islamabad / Rawalpindi</option>
                </select>
                <MapPin className="w-3.5 h-3.5 text-neutral-400 absolute right-4 top-3.5 pointer-events-none" />
              </div>
            </div>

            {/* Bedrooms / Plot Configuration Filter */}
            <div className="lg:col-span-2">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-[#717171] px-3 mb-1">
                Layout / Units
              </label>
              <select
                value={selectedRooms}
                onChange={(e) => setSelectedRooms(e.target.value)}
                className="w-full bg-white px-4 py-2.5 rounded-full border border-neutral-200 text-xs font-bold text-[#121212] focus:outline-none focus:border-[#121212] cursor-pointer appearance-none"
              >
                <option value="All">Any Layout</option>
                <option value="plot">Open Plot / Land</option>
                <option value="2">1 – 2 Bedrooms</option>
                <option value="3">3 Bedrooms</option>
                <option value="4+">4+ Bedrooms</option>
              </select>
            </div>

            {/* Property Type */}
            <div className="lg:col-span-2">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-[#717171] px-3 mb-1">
                Property Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-white px-4 py-2.5 rounded-full border border-neutral-200 text-xs font-bold text-[#121212] focus:outline-none focus:border-[#121212] cursor-pointer appearance-none"
              >
                <option value="All">All Types</option>
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Mountain Residence">Mountain Residence</option>
                <option value="Plot / Land">Plot / Land</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>

            {/* Search Input */}
            <div className="lg:col-span-2 flex flex-col justify-end">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-transparent mb-1 hidden lg:block">
                Search
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Keyword or city..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white pl-9 pr-3 py-2.5 rounded-full border border-neutral-200 text-xs text-[#121212] focus:outline-none focus:border-[#121212]"
                />
                <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-3.5" />
              </div>
            </div>
          </div>
        </div>

        {/* Results Count & Active Filters Reset */}
        <div className="flex items-center justify-between text-xs text-[#717171] px-2">
          <span>
            Showing <strong className="text-[#121212]">{filteredProperties.length}</strong> available properties
          </span>
          {(selectedLocation !== 'All' || selectedType !== 'All' || selectedRooms !== 'All' || priceRange !== 'All' || searchTerm !== '') && (
            <button
              onClick={() => {
                setSelectedLocation('All');
                setSelectedType('All');
                setSelectedRooms('All');
                setPriceRange('All');
                setSearchTerm('');
              }}
              className="text-[#121212] font-semibold underline hover:opacity-75 cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* ========================================================= */}
        {/* INTERACTIVE MAP VIEW                                      */}
        {/* ========================================================= */}
        {viewMode === 'map' && (
          <div className="rounded-[28px] overflow-hidden border border-neutral-200 bg-neutral-50 shadow-sm grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
            {/* Interactive Vector Real Estate Map */}
            <div className="lg:col-span-7 relative bg-[#eef2f5] p-6 flex flex-col justify-between overflow-hidden min-h-[400px]">
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]" />

              <div className="relative z-10 flex items-center justify-between">
                <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-neutral-200 flex items-center gap-2 text-xs font-bold text-[#121212]">
                  <MapPin className="w-3.5 h-3.5 text-[#121212]" />
                  <span>Skardu &amp; Northern Sectors</span>
                </div>
                <div className="text-[11px] font-semibold text-neutral-500 bg-white/80 px-3 py-1 rounded-full">
                  Select Pin to View Price
                </div>
              </div>

              <div className="relative z-10 my-auto w-full max-w-md mx-auto aspect-square flex items-center justify-center">
                <svg
                  viewBox="0 0 400 400"
                  className="w-full h-full drop-shadow-sm"
                  fill="none"
                >
                  <path
                    d="M 120 70 C 220 50, 310 110, 320 200 C 330 300, 240 340, 160 330 C 90 320, 50 250, 70 180 C 85 120, 70 80, 120 70 Z"
                    fill="#CBCEED"
                    fillOpacity="0.45"
                    stroke="#121212"
                    strokeWidth="1.5"
                    strokeDasharray="4 2"
                  />
                </svg>

                {filteredProperties.map((prop, idx) => {
                  const isSelected = activeMapProperty?.id === prop.id;
                  const positions = [
                    { top: '25%', left: '30%' },
                    { top: '42%', left: '50%' },
                    { top: '65%', left: '35%' },
                    { top: '55%', left: '72%' },
                    { top: '30%', left: '68%' },
                    { top: '75%', left: '55%' },
                  ];
                  const pos = positions[idx % positions.length];

                  return (
                    <button
                      key={prop.id}
                      onClick={() => setSelectedMapProperty(prop)}
                      style={{ top: pos.top, left: pos.left }}
                      className={`absolute z-20 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all transform -translate-x-1/2 -translate-y-1/2 cursor-pointer shadow-md whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#121212] text-white scale-110 ring-4 ring-[#CBCEED]'
                          : 'bg-white text-[#121212] hover:bg-neutral-100 hover:scale-105'
                      }`}
                    >
                      <span>{prop.price}</span>
                    </button>
                  );
                })}
              </div>

              <div className="relative z-10 flex items-center justify-between text-xs text-neutral-500">
                <span>SRS Verified Real Estate Holdings</span>
                <span>Clear Title &amp; Registry</span>
              </div>
            </div>

            {/* Side Property Preview Card */}
            {activeMapProperty && (
              <div className="lg:col-span-5 bg-white p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-neutral-200">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#717171]">
                      Selected Property
                    </span>
                    <div className="flex items-center gap-1 text-xs font-bold text-[#121212]">
                      <Star className="w-3.5 h-3.5 fill-[#121212] text-[#121212]" />
                      <span>{activeMapProperty.rating}</span>
                    </div>
                  </div>

                  <div className="h-60 rounded-2xl overflow-hidden relative shadow-sm">
                    <ImageWithFallback
                      src={activeMapProperty.images[0]}
                      alt={activeMapProperty.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[#121212]">
                      {activeMapProperty.type}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-extrabold text-[#121212]">
                      {activeMapProperty.name}
                    </h3>
                    <p className="text-xs text-[#717171] mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#121212]" />
                      <span>{activeMapProperty.address}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#121212] py-2 border-y border-neutral-100">
                    {activeMapProperty.bedrooms > 0 && (
                      <>
                        <span>{activeMapProperty.bedrooms} Bedrooms</span>
                        <span>·</span>
                      </>
                    )}
                    {activeMapProperty.bathrooms > 0 && (
                      <>
                        <span>{activeMapProperty.bathrooms} Bathrooms</span>
                        <span>·</span>
                      </>
                    )}
                    <span>
                      {activeMapProperty.areaSqFt.toLocaleString()} sq ft ({activeMapProperty.areaSqm} m²)
                    </span>
                  </div>

                  <p className="text-xs text-[#717171] leading-relaxed line-clamp-3">
                    {activeMapProperty.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-neutral-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#717171] block">
                      Total Purchase Price
                    </span>
                    <span className="text-2xl font-extrabold text-[#121212]">
                      {activeMapProperty.price}
                    </span>
                  </div>

                  <button
                    onClick={() => onSelectProperty(activeMapProperty.slug)}
                    className="px-6 py-3 rounded-full bg-[#121212] text-white text-xs font-bold hover:bg-black/85 transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <span>View Property</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* GRID VIEW: AVAILABLE & UPCOMING PROPERTIES                */}
        {/* ========================================================= */}
        {viewMode === 'grid' && (
          <div className="space-y-16">
            {/* Section 1: Available Properties & Plots */}
            {availableResidentials.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#121212]">
                    {sections.propertiesAvailableHeading}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {availableResidentials.map((property) => (
                    <div
                      key={property.id}
                      onClick={() => onSelectProperty(property.slug)}
                      className="group rounded-[28px] overflow-hidden border border-neutral-200/80 bg-white hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                    >
                      <div className="relative h-72 sm:h-80 overflow-hidden">
                        <ImageWithFallback
                          src={property.images[0]}
                          alt={property.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <button
                          onClick={(e) => toggleFavorite(e, property.id)}
                          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#121212] hover:bg-white shadow transition-colors cursor-pointer"
                          aria-label="Save property"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              savedFavorites.includes(property.id)
                                ? 'fill-rose-500 text-rose-500'
                                : 'text-[#121212]'
                            }`}
                          />
                        </button>
                        <div className="absolute bottom-4 left-4 flex items-center gap-2">
                          <span className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-[#121212] shadow-sm">
                            {property.type}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 sm:p-8 space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-2xl font-bold text-[#121212]">
                              {property.name}
                            </h3>
                            <p className="text-xs text-[#717171] mt-1">{property.address}</p>
                            <p className="text-[11px] font-mono text-[#717171] mt-1 flex items-center gap-1">
                              <Link2 className="w-3 h-3" />
                              <span>/property/{property.slug}</span>
                            </p>
                          </div>
                          <div className="flex items-center gap-1 text-xs font-bold text-[#121212] shrink-0 bg-neutral-100 px-2.5 py-1 rounded-full">
                            <Star className="w-3.5 h-3.5 fill-[#121212] text-[#121212]" />
                            <span>{property.rating}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 py-3 border-y border-neutral-100 text-xs">
                          <div>
                            <span className="text-neutral-400 block uppercase text-[10px] font-bold">
                              Possession / Handover
                            </span>
                            <span className="font-bold text-[#121212]">
                              {property.completionDate}
                            </span>
                          </div>
                          <div>
                            <span className="text-neutral-400 block uppercase text-[10px] font-bold">
                              Property / Plot Size
                            </span>
                            <span className="font-bold text-[#121212] flex items-center gap-1">
                              <Maximize2 className="w-3 h-3 text-[#717171]" />
                              <span>
                                {property.areaSqFt.toLocaleString()} sq ft ({property.areaSqm} m²)
                              </span>
                            </span>
                          </div>
                        </div>

                        <p className="text-xs text-[#717171] leading-relaxed line-clamp-2">
                          {property.shortDescription}
                        </p>

                        <div className="pt-2 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-neutral-400 block">
                              Total Purchase Price
                            </span>
                            <span className="text-xl font-extrabold text-[#121212]">
                              {property.price}
                            </span>
                          </div>

                          <button className="px-5 py-2.5 rounded-full bg-[#121212] group-hover:bg-black/85 text-white text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer">
                            <span>View Property</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Section 2: Upcoming Properties */}
            {upcomingProperties.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#121212]">
                    {sections.propertiesUpcomingHeading}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {upcomingProperties.map((property) => (
                    <div
                      key={property.id}
                      onClick={() => onSelectProperty(property.slug)}
                      className="group rounded-[22px] overflow-hidden border border-neutral-200/80 bg-white hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                    >
                      <div className="relative h-56 overflow-hidden">
                        <ImageWithFallback
                          src={property.images[0]}
                          alt={property.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="px-2.5 py-1 rounded-full bg-white/95 text-[10px] font-bold text-[#121212] shadow-sm">
                            {property.type}
                          </span>
                        </div>
                        <button
                          onClick={(e) => toggleFavorite(e, property.id)}
                          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#121212] hover:bg-white shadow transition-colors cursor-pointer"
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

                      <div className="p-5 space-y-2.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xl font-extrabold text-[#121212]">
                            {property.price}
                          </span>
                          <span className="text-xs font-semibold text-[#717171]">
                            {property.areaSqFt.toLocaleString()} sq ft
                          </span>
                        </div>

                        <h3 className="text-sm font-bold text-[#121212] truncate">
                          {property.name}
                        </h3>
                        <p className="text-xs text-[#717171] truncate">{property.address}</p>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          {property.bedrooms > 0 ? (
                            <>
                              <span className="px-2.5 py-1 rounded-md bg-neutral-100 text-[11px] font-medium text-neutral-700">
                                {property.bedrooms} Bed
                              </span>
                              <span className="px-2.5 py-1 rounded-md bg-neutral-100 text-[11px] font-medium text-neutral-700">
                                {property.bathrooms} Bath
                              </span>
                            </>
                          ) : (
                            <span className="px-2.5 py-1 rounded-md bg-neutral-100 text-[11px] font-medium text-neutral-700">
                              {property.areaSqm} m² Land / Space
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
