import React, { useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  X,
  Save,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Link2,
  Copy,
  Check,
  RefreshCw,
} from 'lucide-react';
import { Property, PropertyUnit } from '../../types';
import { ImagePickerField } from './ImagePickerField';

interface PropertiesTabProps {
  properties: Property[];
  onAdd: (property: Property) => Promise<void>;
  onUpdate: (property: Property) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

function slugifyName(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function makeEmptyProperty(): Property {
  const uid = Date.now();
  const defaultName = 'New Karakoram Residence';
  return {
    id: `prop-${uid}`,
    slug: `${slugifyName(defaultName)}-${String(uid).slice(-4)}`,
    name: defaultName,
    address: 'Upper Kachura Boulevard, Skardu',
    city: 'Skardu',
    region: 'Gilgit-Baltistan',
    price: '$25,000',
    numericPrice: 25000,
    pricePerNight: 2500,
    rating: 4.9,
    reviewsCount: 12,
    completionDate: 'Q4 2026',
    description:
      'Prime real estate property developed by SRS & Co (Pvt) Ltd featuring verified ownership title, full utilities, and modern architectural standards.',
    shortDescription: 'Verified SRS real estate listing with clear ownership title & payment plan.',
    type: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 1150,
    areaSqm: 106.8,
    isUpcoming: false,
    isAvailable: true,
    featured: true,
    images: [
      '/assets/images/hero_modern_architecture_1794461372619.jpg',
      '/assets/images/interior_luxury_living_1794461372943.jpg',
      '/assets/images/interior_bedroom_suite_1794461397484.jpg',
    ],
    units: [
      {
        id: `unit-${uid}-1`,
        name: 'Unit 101',
        type: 'Standard Allocation',
        pricePerNight: 25000,
        available: true,
        bedrooms: 2,
        bathrooms: 2,
        areaSqFt: 1150,
        features: ['Verified Title', 'Utilities Ready'],
      },
    ],
    amenities: ['Verified Registry Title', 'Utilities & Power Backup', '24/7 Security', 'Gated Sector Access'],
    coordinates: { lat: 35.2971, lng: 75.6333 },
    cleaningFee: 0,
    taxRate: 0.02,
    weeklyDiscountPercent: 0,
  };
}

export const PropertiesTab: React.FC<PropertiesTabProps> = ({
  properties,
  onAdd,
  onUpdate,
  onDelete,
}) => {
  const [search, setSearch] = useState('');
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [slugLockedManual, setSlugLockedManual] = useState(false);
  const [amenitiesText, setAmenitiesText] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = properties.filter((p) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.address.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q) ||
      p.slug.toLowerCase().includes(q)
    );
  });

  const openEditor = (prop: Property, creating = false) => {
    setIsCreating(creating);
    setSlugLockedManual(!creating);
    setEditingProperty(JSON.parse(JSON.stringify(prop)));
    setAmenitiesText(prop.amenities.join(', '));
  };

  const handleCopyPropertyUrl = (slug: string, id: string) => {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://srspakistan.com';
    const fullUrl = `${origin}/property/${slug}`;
    navigator.clipboard?.writeText(fullUrl).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleNameChange = (nextName: string) => {
    if (!editingProperty) return;
    if (isCreating && !slugLockedManual) {
      const generated = slugifyName(nextName);
      setEditingProperty({
        ...editingProperty,
        name: nextName,
        slug: generated || `property-${Date.now()}`,
      });
    } else {
      setEditingProperty({ ...editingProperty, name: nextName });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProperty) return;

    const cleanSlug =
      slugifyName(editingProperty.slug) ||
      slugifyName(editingProperty.name) ||
      `property-${Date.now()}`;

    const cleanImages = editingProperty.images.filter((url) => url.trim().length > 0);
    const finalized: Property = {
      ...editingProperty,
      slug: cleanSlug,
      images:
        cleanImages.length > 0
          ? cleanImages
          : ['/assets/images/hero_modern_architecture_1794461372619.jpg'],
      amenities: amenitiesText
        .split(',')
        .map((a) => a.trim())
        .filter(Boolean),
    };

    if (isCreating) {
      await onAdd(finalized);
    } else {
      await onUpdate(finalized);
    }
    setEditingProperty(null);
  };

  const handleUnitChange = (index: number, patch: Partial<PropertyUnit>) => {
    if (!editingProperty) return;
    const nextUnits = editingProperty.units.map((u, i) => (i === index ? { ...u, ...patch } : u));
    setEditingProperty({ ...editingProperty, units: nextUnits });
  };

  const handleAddUnit = () => {
    if (!editingProperty) return;
    const isPlot = editingProperty.type === 'Plot / Land';
    setEditingProperty({
      ...editingProperty,
      units: [
        ...editingProperty.units,
        {
          id: `unit-${Date.now()}`,
          name: isPlot
            ? `Plot #${editingProperty.units.length + 1}`
            : `Unit ${editingProperty.units.length + 101}`,
          type: isPlot ? 'Corner / Standard Plot' : 'Executive Residence',
          pricePerNight: editingProperty.numericPrice,
          available: true,
          bedrooms: editingProperty.bedrooms,
          bathrooms: editingProperty.bathrooms,
          areaSqFt: editingProperty.areaSqFt,
          features: ['Verified Title'],
        },
      ],
    });
  };

  const handleRemoveUnit = (idx: number) => {
    if (!editingProperty || editingProperty.units.length <= 1) return;
    setEditingProperty({
      ...editingProperty,
      units: editingProperty.units.filter((_, i) => i !== idx),
    });
  };

  const previewSlug = editingProperty
    ? slugifyName(editingProperty.slug) || slugifyName(editingProperty.name) || 'property-slug'
    : '';

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-neutral-200">
        <div>
          <h2 className="text-lg font-extrabold text-[#121212]">
            Properties Portfolio ({properties.length})
          </h2>
          <p className="text-xs text-[#717171]">
            List apartments, plots/land, villas, or commercial properties. URLs auto-generate from property name.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search properties or URL..."
              className="pl-9 pr-4 py-2 rounded-full border border-neutral-200 text-xs bg-neutral-50 focus:bg-white focus:outline-none focus:border-[#121212]"
            />
          </div>

          <button
            type="button"
            onClick={() => openEditor(makeEmptyProperty(), true)}
            className="px-5 py-2.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Property</span>
          </button>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((prop) => {
          const isPlot = prop.type === 'Plot / Land' || (prop.bedrooms === 0 && prop.bathrooms === 0);
          return (
            <div
              key={prop.id}
              className="bg-white rounded-2xl border border-neutral-200 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-44 relative bg-neutral-100">
                  <img
                    src={prop.images[0]}
                    alt={prop.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-full bg-white/95 text-[10px] font-bold text-[#121212]">
                      {prop.type}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        prop.isUpcoming
                          ? 'bg-[#CBCEED] text-[#121212]'
                          : 'bg-[#121212] text-white'
                      }`}
                    >
                      {prop.isUpcoming ? 'Upcoming' : 'Available'}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="text-base font-extrabold text-[#121212]">{prop.name}</h3>
                    <p className="text-xs text-[#717171] flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="truncate">{prop.address}</span>
                    </p>
                  </div>

                  {/* Direct Property URL Pill */}
                  <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-neutral-50 border border-neutral-200/80 text-[11px]">
                    <span className="flex items-center gap-1.5 font-mono text-[#121212] truncate">
                      <Link2 className="w-3 h-3 text-[#717171] shrink-0" />
                      <span className="truncate">/property/{prop.slug}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyPropertyUrl(prop.slug, prop.id)}
                      className="px-2 py-1 rounded-md bg-white border border-neutral-200 hover:border-[#121212] text-[10px] font-bold text-[#121212] flex items-center gap-1 shrink-0 cursor-pointer"
                      title="Copy Full Property URL"
                    >
                      {copiedId === prop.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-xs py-2.5 border-y border-neutral-100">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#717171] block">
                        Total Price
                      </span>
                      <span className="font-extrabold text-[#121212] text-sm tabular-nums">
                        {prop.price}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-[#717171] block">
                        Area Size
                      </span>
                      <span className="font-bold text-[#121212] tabular-nums">
                        {prop.areaSqFt.toLocaleString()} sq ft ({prop.areaSqm} m²)
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-[11px] font-semibold text-[#717171] tabular-nums">
                    {!isPlot && (
                      <>
                        <span className="flex items-center gap-1">
                          <BedDouble className="w-3.5 h-3.5" /> {prop.bedrooms} Beds
                        </span>
                        <span className="flex items-center gap-1">
                          <Bath className="w-3.5 h-3.5" /> {prop.bathrooms} Baths
                        </span>
                      </>
                    )}
                    <span className="flex items-center gap-1">
                      <Maximize2 className="w-3.5 h-3.5" /> {prop.units.length}{' '}
                      {prop.units.length === 1 ? 'Unit / Plot' : 'Units / Plots'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditor(prop, false)}
                  className="flex-1 py-2 rounded-full bg-neutral-100 hover:bg-[#CBCEED] text-[#121212] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>

                {confirmDeleteId === prop.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={async () => {
                        await onDelete(prop.id);
                        setConfirmDeleteId(null);
                      }}
                      className="px-3 py-2 rounded-full bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2.5 py-2 rounded-full bg-neutral-100 text-[#121212] text-[11px] font-bold cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(prop.id)}
                    className="p-2 rounded-full border border-neutral-200 hover:border-rose-500 hover:text-rose-600 text-[#717171] cursor-pointer transition-colors"
                    title="Delete Property"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Property Edit / Create Modal */}
      {editingProperty && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white rounded-[28px] max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-neutral-200">
            <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-neutral-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#717171]">
                  {isCreating ? 'New Real Estate Listing' : 'Edit Real Estate Listing'}
                </span>
                <h3 className="text-xl font-extrabold text-[#121212]">
                  {editingProperty.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingProperty(null)}
                className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 sm:p-8 overflow-y-auto space-y-6">
              {/* Basic Identity + Auto-Slug URL */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">
                    Property Title / Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProperty.name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="e.g. Karakoram Vista Residential Plot"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-bold focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-[#121212]">
                      URL Slug (Auto-Generated) *
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setSlugLockedManual(false);
                        setEditingProperty({
                          ...editingProperty,
                          slug: slugifyName(editingProperty.name) || `property-${Date.now()}`,
                        });
                      }}
                      className="text-[10px] font-bold text-[#121212] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className="w-2.5 h-2.5" />
                      <span>Generate from Name</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    required
                    value={editingProperty.slug}
                    onChange={(e) => {
                      setSlugLockedManual(true);
                      setEditingProperty({ ...editingProperty, slug: e.target.value });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-mono focus:outline-none focus:border-[#121212]"
                  />
                </div>

                {/* Live Public Property URL Bar */}
                <div className="sm:col-span-2 p-3.5 rounded-2xl bg-[#CBCEED]/35 border border-[#CBCEED] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="text-xs min-w-0">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#121212]/70 block">
                      Live Shareable Property Link
                    </span>
                    <span className="font-mono font-bold text-[#121212] break-all">
                      https://srspakistan.com/property/{previewSlug}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyPropertyUrl(previewSlug, 'editor-preview')}
                    className="px-3.5 py-2 rounded-full bg-[#121212] text-white text-[11px] font-bold flex items-center gap-1.5 shrink-0 self-start sm:self-auto cursor-pointer"
                  >
                    {copiedId === 'editor-preview' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#CBCEED]" />
                        <span>Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#121212] mb-1">Full Address / Sector *</label>
                  <input
                    type="text"
                    required
                    value={editingProperty.address}
                    onChange={(e) =>
                      setEditingProperty({ ...editingProperty, address: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                  />
                </div>
              </div>

              {/* Pricing, City, Type, Completion */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">
                    Total Purchase Price Label
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProperty.price}
                    onChange={(e) => {
                      const raw = e.target.value;
                      const parsed = Number(raw.replace(/[^0-9.]/g, ''));
                      setEditingProperty({
                        ...editingProperty,
                        price: raw,
                        ...(parsed > 0 ? { numericPrice: parsed } : {}),
                      });
                    }}
                    placeholder="$25,536"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-bold focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">
                    Numeric Total Price ($)
                  </label>
                  <input
                    type="number"
                    required
                    value={editingProperty.numericPrice}
                    onChange={(e) =>
                      setEditingProperty({ ...editingProperty, numericPrice: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs tabular-nums focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">
                    Booking Token Deposit ($)
                  </label>
                  <input
                    type="number"
                    required
                    value={editingProperty.pricePerNight}
                    onChange={(e) =>
                      setEditingProperty({
                        ...editingProperty,
                        pricePerNight: Number(e.target.value),
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs tabular-nums focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">
                    Possession / Completion Date
                  </label>
                  <input
                    type="text"
                    value={editingProperty.completionDate}
                    onChange={(e) =>
                      setEditingProperty({ ...editingProperty, completionDate: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Property Type</label>
                  <select
                    value={editingProperty.type}
                    onChange={(e) => {
                      const nextType = e.target.value as Property['type'];
                      setEditingProperty({
                        ...editingProperty,
                        type: nextType,
                        ...(nextType === 'Plot / Land' ? { bedrooms: 0, bathrooms: 0 } : {}),
                      });
                    }}
                    className="w-full px-3 py-2.5 rounded-xl border border-neutral-200 text-xs bg-white focus:outline-none focus:border-[#121212]"
                  >
                    <option value="Apartment">Apartment</option>
                    <option value="Villa">Villa</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Mountain Residence">Mountain Residence</option>
                    <option value="Plot / Land">Plot / Land</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">City</label>
                  <input
                    type="text"
                    value={editingProperty.city}
                    onChange={(e) => setEditingProperty({ ...editingProperty, city: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">
                    Bedrooms (0 for Plot)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={editingProperty.bedrooms}
                    onChange={(e) =>
                      setEditingProperty({ ...editingProperty, bedrooms: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-neutral-200 text-xs tabular-nums focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">
                    Bathrooms (0 for Plot)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={editingProperty.bathrooms}
                    onChange={(e) =>
                      setEditingProperty({ ...editingProperty, bathrooms: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-neutral-200 text-xs tabular-nums focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Area (Sq Ft)</label>
                  <input
                    type="number"
                    value={editingProperty.areaSqFt}
                    onChange={(e) => {
                      const sqFt = Number(e.target.value);
                      setEditingProperty({
                        ...editingProperty,
                        areaSqFt: sqFt,
                        areaSqm: Number((sqFt * 0.0929).toFixed(1)),
                      });
                    }}
                    className="w-full px-3 py-2.5 rounded-xl border border-neutral-200 text-xs tabular-nums focus:outline-none focus:border-[#121212]"
                  />
                </div>
              </div>

              {/* Status Toggles */}
              <div className="flex flex-wrap gap-6 p-4 rounded-2xl bg-neutral-50 border border-neutral-200">
                <label className="flex items-center gap-2 text-xs font-bold text-[#121212] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!editingProperty.isUpcoming}
                    onChange={(e) =>
                      setEditingProperty({ ...editingProperty, isUpcoming: !e.target.checked })
                    }
                    className="w-4 h-4 accent-[#121212]"
                  />
                  <span>Ready / Available for Purchase</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-bold text-[#121212] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingProperty.featured)}
                    onChange={(e) =>
                      setEditingProperty({ ...editingProperty, featured: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#121212]"
                  />
                  <span>Featured on Homepage Showcase</span>
                </label>
              </div>

              {/* Descriptions */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">
                    Short Summary (Listing Card)
                  </label>
                  <input
                    type="text"
                    value={editingProperty.shortDescription}
                    onChange={(e) =>
                      setEditingProperty({ ...editingProperty, shortDescription: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">
                    Full Property &amp; Investment Description
                  </label>
                  <textarea
                    rows={3}
                    value={editingProperty.description}
                    onChange={(e) =>
                      setEditingProperty({ ...editingProperty, description: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">
                    Features &amp; Infrastructure (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={amenitiesText}
                    onChange={(e) => setAmenitiesText(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                  />
                </div>
              </div>

              {/* Gallery Images */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#121212]">
                    Property Photos ({editingProperty.images.length})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProperty({
                        ...editingProperty,
                        images: [
                          ...editingProperty.images,
                          '/assets/images/interior_luxury_living_1794461372943.jpg',
                        ],
                      })
                    }
                    className="px-3 py-1.5 rounded-full bg-neutral-100 hover:bg-[#CBCEED] text-[#121212] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Photo Slot
                  </button>
                </div>

                <div className="space-y-3">
                  {editingProperty.images.map((img, i) => (
                    <div key={i} className="relative">
                      <ImagePickerField
                        label={i === 0 ? 'Primary Cover Photo' : `Gallery Photo ${i + 1}`}
                        value={img}
                        onChange={(nextUrl) => {
                          const nextImgs = [...editingProperty.images];
                          nextImgs[i] = nextUrl;
                          setEditingProperty({ ...editingProperty, images: nextImgs });
                        }}
                      />
                      {editingProperty.images.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setEditingProperty({
                              ...editingProperty,
                              images: editingProperty.images.filter((_, idx) => idx !== i),
                            })
                          }
                          className="absolute top-0 right-0 text-[11px] text-rose-600 font-bold hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Units / Plots Management */}
              <div className="space-y-3 pt-2 border-t border-neutral-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#121212]">
                    Available Units / Plots ({editingProperty.units.length})
                  </span>
                  <button
                    type="button"
                    onClick={handleAddUnit}
                    className="px-3 py-1.5 rounded-full bg-neutral-100 hover:bg-[#CBCEED] text-[#121212] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Unit / Plot
                  </button>
                </div>

                <div className="space-y-2.5">
                  {editingProperty.units.map((unit, uIdx) => (
                    <div
                      key={unit.id}
                      className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 p-3 rounded-2xl bg-neutral-50 border border-neutral-200 items-end"
                    >
                      <div>
                        <label className="block text-[10px] font-bold text-[#717171] mb-1">
                          Unit / Plot No.
                        </label>
                        <input
                          type="text"
                          value={unit.name}
                          onChange={(e) => handleUnitChange(uIdx, { name: e.target.value })}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-neutral-200 bg-white text-xs font-bold"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-[10px] font-bold text-[#717171] mb-1">
                          Category / Dimensions
                        </label>
                        <input
                          type="text"
                          value={unit.type}
                          onChange={(e) => handleUnitChange(uIdx, { type: e.target.value })}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-neutral-200 bg-white text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#717171] mb-1">
                          Total Price ($)
                        </label>
                        <input
                          type="number"
                          value={unit.pricePerNight}
                          onChange={(e) =>
                            handleUnitChange(uIdx, { pricePerNight: Number(e.target.value) })
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg border border-neutral-200 bg-white text-xs tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#717171] mb-1">
                          Area (Sq Ft)
                        </label>
                        <input
                          type="number"
                          value={unit.areaSqFt}
                          onChange={(e) =>
                            handleUnitChange(uIdx, { areaSqFt: Number(e.target.value) })
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg border border-neutral-200 bg-white text-xs tabular-nums"
                        />
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleRemoveUnit(uIdx)}
                          disabled={editingProperty.units.length <= 1}
                          className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 disabled:opacity-30 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={() => setEditingProperty(null)}
                  className="px-6 py-2.5 rounded-full border border-neutral-300 text-xs font-bold text-[#121212] hover:bg-neutral-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{isCreating ? 'Publish Property' : 'Save Property'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
