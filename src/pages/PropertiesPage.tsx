import React, { useState, useMemo } from 'react';
import {
  Search,
  MapPin,
  DollarSign,
  Home,
  SlidersHorizontal,
  Star,
  Heart,
  Grid,
  Map as MapIcon,
  ChevronRight,
  ArrowUpRight,
  Check,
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
      // Search
      const matchesSearch =
        searchTerm === '' ||
        prop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prop.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prop.type.toLowerCase().includes(searchTerm.toLowerCase());

      // Location
      const matchesLocation =
        selectedLocation === 'All' ||
        prop.address.toLowerCase().includes(selectedLocation.toLowerCase()) ||
        prop.city.toLowerCase().includes(selectedLocation.toLowerCase());

      // Type
      const matchesType = selectedType === 'All' || prop.type === selectedType;

      // Rooms
      const matchesRooms =
        selectedRooms === 'All' ||
        (selectedRooms === '2' && prop.bedrooms <= 2) ||
        (selectedRooms === '3' && prop.bedrooms === 3) ||
        (selectedRooms === '4+' && prop.bedrooms >= 4);

      // Price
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
            <button onClick={() => onNavigate('/')} className="hover:text-[#121212]">
              Home
            </button>
            <span>/</span>
            <span className="text-[#121212] font-semibold">Properties</span>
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
        {/* HORIZONTAL PROPERTY FILTERS BAR (Matching Screenshot 7)   */}
        {/* ========================================================= */}
        <div className="p-3 rounded-[24px] bg-neutral-50 border border-neutral-200/80 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
            {/* Price Filter */}
            <div className="lg:col-span-3">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-[#717171] px-3 mb-1">
                Price Range
              </label>
              <div className="relative">
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value as any)}
                  className="w-full bg-white px-4 py-2.5 rounded-full border border-neutral-200 text-xs font-bold text-[#121212] focus:outline-none focus:border-[#121212] cursor-pointer appearance-none"
                >
                  <option value="All">All Prices ($15,000 – $40,000+)</option>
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
                Location
              </label>
              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full bg-white px-4 py-2.5 rounded-full border border-neutral-200 text-xs font-bold text-[#121212] focus:outline-none focus:border-[#121212] cursor-pointer appearance-none"
                >
                  <option value="All">All Regions (Skardu Valley)</option>
                  <option value="Kachura">Upper & Lower Kachura</option>
                  <option value="Shigar">Shigar Valley</option>
                  <option value="Sarfaranga">Sarfaranga Desert Enclave</option>
                  <option value="Shangrila">Shangrila Plateau</option>
                </select>
                <MapPin className="w-3.5 h-3.5 text-neutral-400 absolute right-4 top-3.5 pointer-events-none" />
              </div>
            </div>

            {/* Rooms Filter */}
            <div className="lg:col-span-2">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-[#717171] px-3 mb-1">
                Bedrooms
              </label>
              <select
                value={selectedRooms}
                onChange={(e) => setSelectedRooms(e.target.value)}
                className="w-full bg-white px-4 py-2.5 rounded-full border border-neutral-200 text-xs font-bold text-[#121212] focus:outline-none focus:border-[#121212] cursor-pointer appearance-none"
              >
                <option value="All">Any Rooms</option>
                <option value="2">1 – 2 Beds</option>
                <option value="3">3 Beds</option>
                <option value="4+">4+ Beds</option>
              </select>
            </div>

            {/* Property Type */}
            <div className="lg:col-span-2">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-[#717171] px-3 mb-1">
                Type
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
              </select>
            </div>

            {/* Search Input / Reset */}
            <div className="lg:col-span-2 flex flex-col justify-end">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-transparent mb-1 hidden lg:block">
                Action
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Keyword search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white pl-9 pr-3 py-2.5 rounded-full border border-neutral-200 text-xs text-[#121212] focus:outline-none focus:border-[#121212]"
                />
                <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-3.5" />
              </div>
            </div>
          </div>
        </div>

        {/* Results Count & Active Filters Pills */}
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
              className="text-[#121212] font-semibold underline hover:opacity-75"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* ========================================================= */}
        {/* INTERACTIVE MAP VIEW (Matching Screenshot 5)              */}
        {/* ========================================================= */}
        {viewMode === 'map' && (
          <div className="rounded-[28px] overflow-hidden border border-neutral-200 bg-neutral-50 shadow-sm grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
            {/* Interactive Vector Real Estate Map */}
            <div className="lg:col-span-7 relative bg-[#eef2f5] p-6 flex flex-col justify-between overflow-hidden min-h-[400px]">
              {/* Map Background Graphic / Topographic contours */}
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]" />

              {/* Top Map Location Badge */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-neutral-200 flex items-center gap-2 text-xs font-bold text-[#121212]">
                  <MapPin className="w-3.5 h-3.5 text-[#121212]" />
                  <span>Skardu Valley, Gilgit-Baltistan</span>
                </div>
                <div className="text-[11px] font-semibold text-neutral-500 bg-white/80 px-3 py-1 rounded-full">
                  Interactive Pin Selection
                </div>
              </div>

              {/* Stylized Vector Map Polygon & Interactive Price Pins (Screenshot 5) */}
              <div className="relative z-10 my-auto w-full max-w-md mx-auto aspect-square flex items-center justify-center">
                {/* Freeform Region Shape (from reference Screenshot 5) */}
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

                {/* Floating Interactive Map Price Markers */}
                {filteredProperties.map((prop, idx) => {
                  const isSelected = activeMapProperty?.id === prop.id;
                  // Calculate mock layout positions around the region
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
                      className={`absolute z-20 px-3 py-1.5 rounded-full text-xs font-bold transition-all transform -translate-x-1/2 -translate-y-1/2 cursor-pointer shadow-md ${
                        isSelected
                          ? 'bg-[#121212] text-white scale-110 ring-4 ring-[#CBCEED]'
                          : 'bg-white text-[#121212] hover:bg-neutral-100 hover:scale-105'
                      }`}
                    >
                      <span>from ${prop.pricePerNight} / night</span>
                    </button>
                  );
                })}
              </div>

              {/* Map Footer Note */}
              <div className="relative z-10 flex items-center justify-between text-xs text-neutral-500">
                <span>Indus & Shigar River Confluence</span>
                <span>Elevation: 2,228 m</span>
              </div>
            </div>

            {/* Side Property Preview Card (Matching Screenshot 5) */}
            {activeMapProperty && (
              <div className="lg:col-span-5 bg-white p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-neutral-200">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#717171]">
                      Selected Residence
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

                  <div className="flex items-center gap-4 text-xs font-semibold text-[#121212] py-2 border-y border-neutral-100">
                    <span>{activeMapProperty.bedrooms} Bedrooms</span>
                    <span>·</span>
                    <span>{activeMapProperty.bathrooms} Bathrooms</span>
                    <span>·</span>
                    <span>{activeMapProperty.areaSqm} m² ({activeMapProperty.areaSqFt} sq ft)</span>
                  </div>

                  <p className="text-xs text-[#717171] leading-relaxed line-clamp-3">
                    {activeMapProperty.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-neutral-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#717171] block">
                      Starting from
                    </span>
                    <span className="text-2xl font-extrabold text-[#121212]">
                      ${activeMapProperty.pricePerNight}
                      <span className="text-xs font-normal text-[#717171]"> / night</span>
                    </span>
                  </div>

                  <button
                    onClick={() => onSelectProperty(activeMapProperty.slug)}
                    className="px-6 py-3 rounded-full bg-[#121212] text-white text-xs font-bold hover:bg-black/85 transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <span>Show details</span>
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
            {/* Section 1: Available Residentials */}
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
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              savedFavorites.includes(property.id)
                                ? 'fill-rose-500 text-rose-500'
                                : 'text-[#121212]'
                            }`}
                          />
                        </button>
                        <div className="absolute bottom-4 left-4">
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
                          </div>
                          <div className="flex items-center gap-1 text-xs font-bold text-[#121212] shrink-0 bg-neutral-100 px-2.5 py-1 rounded-full">
                            <Star className="w-3.5 h-3.5 fill-[#121212] text-[#121212]" />
                            <span>{property.rating}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 py-3 border-y border-neutral-100 text-xs">
                          <div>
                            <span className="text-neutral-400 block uppercase text-[10px] font-bold">
                              Completion Date
                            </span>
                            <span className="font-bold text-[#121212]">
                              {property.completionDate}
                            </span>
                          </div>
                          <div>
                            <span className="text-neutral-400 block uppercase text-[10px] font-bold">
                              Nightly Rate
                            </span>
                            <span className="font-bold text-[#121212]">
                              from ${property.pricePerNight} / night
                            </span>
                          </div>
                        </div>

                        <p className="text-xs text-[#717171] leading-relaxed line-clamp-2">
                          {property.shortDescription}
                        </p>

                        <div className="pt-2 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-neutral-400 block">
                              Purchase Price
                            </span>
                            <span className="text-xl font-extrabold text-[#121212]">
                              {property.price}
                            </span>
                          </div>

                          <button className="px-5 py-2.5 rounded-full bg-[#121212] group-hover:bg-black/85 text-white text-xs font-bold transition-colors flex items-center gap-2">
                            <span>Check Availability</span>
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
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
