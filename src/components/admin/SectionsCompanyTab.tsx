import React, { useState, useEffect } from 'react';
import { Save, Check } from 'lucide-react';
import { HomeSectionsContent, CompanyInfo } from '../../types';
import { ImagePickerField } from './ImagePickerField';

interface SectionsCompanyTabProps {
  sections: HomeSectionsContent;
  companyInfo: CompanyInfo;
  onSaveSections: (next: HomeSectionsContent) => Promise<void>;
  onSaveCompanyInfo: (next: CompanyInfo) => Promise<void>;
}

type SectionEditorView = 'logo_brand' | 'home' | 'about' | 'contact' | 'directory_pages';

export const SectionsCompanyTab: React.FC<SectionsCompanyTabProps> = ({
  sections,
  companyInfo,
  onSaveSections,
  onSaveCompanyInfo,
}) => {
  const [secDraft, setSecDraft] = useState<HomeSectionsContent>(sections);
  const [compDraft, setCompDraft] = useState<CompanyInfo>(companyInfo);
  const [activeSubTab, setActiveSubTab] = useState<SectionEditorView>('logo_brand');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSecDraft(sections);
  }, [sections]);

  useEffect(() => {
    setCompDraft(companyInfo);
  }, [companyInfo]);

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveSections(secDraft);
    await onSaveCompanyInfo(compDraft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const subTabs: { id: SectionEditorView; label: string }[] = [
    { id: 'logo_brand', label: '1. Brand Logo & Contact Info' },
    { id: 'home', label: '2. Home Page Sections' },
    { id: 'about', label: '3. About Us Page' },
    { id: 'contact', label: '4. Contact Us Page' },
    { id: 'directory_pages', label: '5. Properties, Projects & Meeting' },
  ];

  return (
    <form onSubmit={handleSaveAll} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-neutral-200">
        <div>
          <h2 className="text-lg font-extrabold text-[#121212]">
            All Website Pages, Sections &amp; Logo Sync
          </h2>
          <p className="text-xs text-[#717171]">
            Upload your PNG logo (syncs automatically to Header, Footer &amp; Admin) and edit every title, subtitle, paragraph, stat, and image across all pages.
          </p>
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shrink-0 self-start sm:self-auto"
        >
          {saved ? <Check className="w-4 h-4 text-[#CBCEED]" /> : <Save className="w-4 h-4" />}
          <span>{saved ? 'All Changes Saved' : 'Save All Changes'}</span>
        </button>
      </div>

      {/* Sub-navigation Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {subTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveSubTab(tab.id)}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              activeSubTab === tab.id
                ? 'bg-[#121212] text-white'
                : 'bg-white border border-neutral-200 text-[#717171] hover:text-[#121212]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ========================================================= */}
      {/* 1. BRAND LOGO & COMPANY DETAILS                           */}
      {/* ========================================================= */}
      {activeSubTab === 'logo_brand' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
                Company Logo (Header, Footer &amp; Admin)
              </h3>
              <p className="text-xs text-[#717171] mt-1">
                Upload a transparent PNG, SVG, or WebP logo. Once saved, it updates across Header, Footer, and Admin immediately.
              </p>
            </div>

            <ImagePickerField
              label="Primary Brand Logo (PNG / SVG)"
              value={compDraft.logoUrl || ''}
              onChange={(url) => setCompDraft({ ...compDraft, logoUrl: url })}
              preserveTransparency={true}
              allowClear={true}
              hideLibrary={true}
              accept=".png,.svg,.webp,.jpg,.jpeg,image/png,image/svg+xml,image/webp,image/jpeg"
              helperText="Transparent PNG supported"
            />

            <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#717171]">Live Header Preview:</span>
              {compDraft.logoUrl ? (
                <img
                  src={compDraft.logoUrl}
                  alt={compDraft.fullName}
                  className="h-9 w-auto max-w-[160px] object-contain"
                />
              ) : (
                <span className="text-xs font-extrabold text-[#121212]">
                  {compDraft.name || 'SRS'} · {compDraft.shortName || 'SRS Co.'} (Monogram)
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
              Corporate Contact &amp; Headquarters Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Short Brand Name</label>
                <input
                  type="text"
                  value={compDraft.name}
                  onChange={(e) => setCompDraft({ ...compDraft, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Company Legal Name</label>
                <input
                  type="text"
                  value={compDraft.fullName}
                  onChange={(e) => setCompDraft({ ...compDraft, fullName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Corporate Email</label>
                <input
                  type="email"
                  value={compDraft.email}
                  onChange={(e) => setCompDraft({ ...compDraft, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Board Phone Line</label>
                <input
                  type="text"
                  value={compDraft.phone}
                  onChange={(e) => setCompDraft({ ...compDraft, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Executive WhatsApp</label>
                <input
                  type="text"
                  value={compDraft.whatsapp}
                  onChange={(e) => setCompDraft({ ...compDraft, whatsapp: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Headquarters Address</label>
                <input
                  type="text"
                  value={compDraft.address}
                  onChange={(e) => setCompDraft({ ...compDraft, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Company Overview Bio</label>
              <textarea
                rows={3}
                value={compDraft.description}
                onChange={(e) => setCompDraft({ ...compDraft, description: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. HOME PAGE SECTIONS                                     */}
      {/* ========================================================= */}
      {activeSubTab === 'home' && (
        <div className="space-y-6">
          {/* Divisions & Ventures Section Header */}
          <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
              A. Corporate Projects &amp; Divisions Section
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Eyebrow Label</label>
                <input
                  type="text"
                  value={secDraft.divisionsEyebrow}
                  onChange={(e) => setSecDraft({ ...secDraft, divisionsEyebrow: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Main Heading</label>
                <input
                  type="text"
                  value={secDraft.divisionsHeading}
                  onChange={(e) => setSecDraft({ ...secDraft, divisionsHeading: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Section Right Paragraph</label>
              <textarea
                rows={2}
                value={secDraft.divisionsDescription}
                onChange={(e) => setSecDraft({ ...secDraft, divisionsDescription: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Lavender Stat Card Title</label>
                <input
                  type="text"
                  value={secDraft.divisionsStatLabel}
                  onChange={(e) => setSecDraft({ ...secDraft, divisionsStatLabel: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Lavender Stat Description</label>
                <input
                  type="text"
                  value={secDraft.divisionsStatDescription}
                  onChange={(e) => setSecDraft({ ...secDraft, divisionsStatDescription: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Stat Button Label</label>
                <input
                  type="text"
                  value={secDraft.divisionsCtaLabel}
                  onChange={(e) => setSecDraft({ ...secDraft, divisionsCtaLabel: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
            </div>
          </div>

          {/* Corporate Mandate */}
          <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
              B. Corporate Mandate Section (Home About Block)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={secDraft.mandateEyebrow}
                  onChange={(e) => setSecDraft({ ...secDraft, mandateEyebrow: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Button Label</label>
                <input
                  type="text"
                  value={secDraft.mandateCtaLabel}
                  onChange={(e) => setSecDraft({ ...secDraft, mandateCtaLabel: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">
                  Display Heading (Line breaks preserved)
                </label>
                <textarea
                  rows={3}
                  value={secDraft.mandateHeading}
                  onChange={(e) => setSecDraft({ ...secDraft, mandateHeading: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Narrative Paragraph</label>
                <textarea
                  rows={3}
                  value={secDraft.mandateDescription}
                  onChange={(e) => setSecDraft({ ...secDraft, mandateDescription: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
            </div>
          </div>

          {/* Construction Spotlight */}
          <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
              C. Construction &amp; Infrastructure Spotlight
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#121212] mb-1">Eyebrow</label>
                    <input
                      type="text"
                      value={secDraft.constructionEyebrow}
                      onChange={(e) => setSecDraft({ ...secDraft, constructionEyebrow: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#121212] mb-1">Button Label</label>
                    <input
                      type="text"
                      value={secDraft.constructionCtaLabel}
                      onChange={(e) => setSecDraft({ ...secDraft, constructionCtaLabel: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Section Title</label>
                  <input
                    type="text"
                    value={secDraft.constructionTitle}
                    onChange={(e) => setSecDraft({ ...secDraft, constructionTitle: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={secDraft.constructionDescription}
                    onChange={(e) => setSecDraft({ ...secDraft, constructionDescription: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#121212] mb-1">Stat 1 Number</label>
                    <input
                      type="text"
                      value={secDraft.constructionStat1Value}
                      onChange={(e) => setSecDraft({ ...secDraft, constructionStat1Value: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#121212] mb-1">Stat 1 Label</label>
                    <input
                      type="text"
                      value={secDraft.constructionStat1Label}
                      onChange={(e) => setSecDraft({ ...secDraft, constructionStat1Label: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#121212] mb-1">Stat 2 Number</label>
                    <input
                      type="text"
                      value={secDraft.constructionStat2Value}
                      onChange={(e) => setSecDraft({ ...secDraft, constructionStat2Value: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#121212] mb-1">Stat 2 Label</label>
                    <input
                      type="text"
                      value={secDraft.constructionStat2Label}
                      onChange={(e) => setSecDraft({ ...secDraft, constructionStat2Label: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                    />
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6">
                <ImagePickerField
                  label="Construction Spotlight Photo"
                  value={secDraft.constructionImage}
                  onChange={(url) => setSecDraft({ ...secDraft, constructionImage: url })}
                />
              </div>
            </div>
          </div>

          {/* Residentials & Industrial Section Headers */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
                D. Residentials Showcase Section
              </h3>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={secDraft.residentialsEyebrow}
                  onChange={(e) => setSecDraft({ ...secDraft, residentialsEyebrow: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Section Heading</label>
                <input
                  type="text"
                  value={secDraft.residentialsHeading}
                  onChange={(e) => setSecDraft({ ...secDraft, residentialsHeading: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">CTA Button Text</label>
                <input
                  type="text"
                  value={secDraft.residentialsCtaLabel}
                  onChange={(e) => setSecDraft({ ...secDraft, residentialsCtaLabel: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
                E. Industrial Operations Header
              </h3>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={secDraft.industrialEyebrow}
                  onChange={(e) => setSecDraft({ ...secDraft, industrialEyebrow: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Section Heading</label>
                <input
                  type="text"
                  value={secDraft.industrialHeading}
                  onChange={(e) => setSecDraft({ ...secDraft, industrialHeading: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
              <p className="text-[11px] text-[#717171]">
                Individual cards below (Pipe Factory, Crusher Plant, Farm Center, BPO) can be edited inside Projects &amp; Divisions.
              </p>
            </div>
          </div>

          {/* Why Choose SRS & Bottom CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
                F. Why Choose SRS &amp; Statistics
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Eyebrow</label>
                  <input
                    type="text"
                    value={secDraft.whyEyebrow}
                    onChange={(e) => setSecDraft({ ...secDraft, whyEyebrow: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Section Title</label>
                  <input
                    type="text"
                    value={secDraft.whyTitle}
                    onChange={(e) => setSecDraft({ ...secDraft, whyTitle: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Summary</label>
                <textarea
                  rows={2}
                  value={secDraft.whyDescription}
                  onChange={(e) => setSecDraft({ ...secDraft, whyDescription: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {secDraft.whyStats.map((stat, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1.5">
                    <input
                      type="text"
                      value={stat.value}
                      onChange={(e) => {
                        const next = [...secDraft.whyStats];
                        next[idx] = { ...next[idx], value: e.target.value };
                        setSecDraft({ ...secDraft, whyStats: next });
                      }}
                      className="w-full px-2 py-1 rounded-lg bg-white border border-neutral-200 text-xs font-black tabular-nums"
                    />
                    <input
                      type="text"
                      value={stat.label}
                      onChange={(e) => {
                        const next = [...secDraft.whyStats];
                        next[idx] = { ...next[idx], label: e.target.value };
                        setSecDraft({ ...secDraft, whyStats: next });
                      }}
                      className="w-full px-2 py-1 rounded-lg bg-white border border-neutral-200 text-[11px]"
                    />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold text-[#121212]">Highlight Card 1</label>
                  <input
                    type="text"
                    value={secDraft.whyCard1Title}
                    onChange={(e) => setSecDraft({ ...secDraft, whyCard1Title: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-xl border border-neutral-200 text-xs font-bold"
                  />
                  <textarea
                    rows={2}
                    value={secDraft.whyCard1Description}
                    onChange={(e) => setSecDraft({ ...secDraft, whyCard1Description: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-xl border border-neutral-200 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold text-[#121212]">Highlight Card 2</label>
                  <input
                    type="text"
                    value={secDraft.whyCard2Title}
                    onChange={(e) => setSecDraft({ ...secDraft, whyCard2Title: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-xl border border-neutral-200 text-xs font-bold"
                  />
                  <textarea
                    rows={2}
                    value={secDraft.whyCard2Description}
                    onChange={(e) => setSecDraft({ ...secDraft, whyCard2Description: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-xl border border-neutral-200 text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
                G. Homepage Bottom Call-to-Action Banner
              </h3>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={secDraft.ctaEyebrow}
                  onChange={(e) => setSecDraft({ ...secDraft, ctaEyebrow: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Headline</label>
                <input
                  type="text"
                  value={secDraft.ctaHeadline}
                  onChange={(e) => setSecDraft({ ...secDraft, ctaHeadline: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Description</label>
                <textarea
                  rows={3}
                  value={secDraft.ctaDescription}
                  onChange={(e) => setSecDraft({ ...secDraft, ctaDescription: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Primary Button</label>
                  <input
                    type="text"
                    value={secDraft.ctaPrimaryLabel}
                    onChange={(e) => setSecDraft({ ...secDraft, ctaPrimaryLabel: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Secondary Button</label>
                  <input
                    type="text"
                    value={secDraft.ctaSecondaryLabel}
                    onChange={(e) => setSecDraft({ ...secDraft, ctaSecondaryLabel: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 3. ABOUT US PAGE                                          */}
      {/* ========================================================= */}
      {activeSubTab === 'about' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
              About Us — Hero Banner
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Top Badge Text</label>
                  <input
                    type="text"
                    value={secDraft.aboutHeroBadge}
                    onChange={(e) => setSecDraft({ ...secDraft, aboutHeroBadge: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Hero Headline</label>
                  <input
                    type="text"
                    value={secDraft.aboutHeroHeadline}
                    onChange={(e) => setSecDraft({ ...secDraft, aboutHeroHeadline: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Hero Description</label>
                  <textarea
                    rows={3}
                    value={secDraft.aboutHeroDescription}
                    onChange={(e) => setSecDraft({ ...secDraft, aboutHeroDescription: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                  />
                </div>
              </div>
              <div className="lg:col-span-6">
                <ImagePickerField
                  label="About Us Hero Image"
                  value={secDraft.aboutHeroImage}
                  onChange={(url) => setSecDraft({ ...secDraft, aboutHeroImage: url })}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
                Mission &amp; Vision Cards
              </h3>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Mission Title</label>
                <input
                  type="text"
                  value={secDraft.aboutMissionTitle}
                  onChange={(e) => setSecDraft({ ...secDraft, aboutMissionTitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Mission Body</label>
                <textarea
                  rows={3}
                  value={secDraft.aboutMissionBody}
                  onChange={(e) => setSecDraft({ ...secDraft, aboutMissionBody: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Vision Title</label>
                <input
                  type="text"
                  value={secDraft.aboutVisionTitle}
                  onChange={(e) => setSecDraft({ ...secDraft, aboutVisionTitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Vision Body</label>
                <textarea
                  rows={3}
                  value={secDraft.aboutVisionBody}
                  onChange={(e) => setSecDraft({ ...secDraft, aboutVisionBody: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
                Divisions, Governance &amp; Bottom CTA
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Divisions Eyebrow</label>
                  <input
                    type="text"
                    value={secDraft.aboutDivisionsEyebrow}
                    onChange={(e) => setSecDraft({ ...secDraft, aboutDivisionsEyebrow: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Divisions Heading</label>
                  <input
                    type="text"
                    value={secDraft.aboutDivisionsHeading}
                    onChange={(e) => setSecDraft({ ...secDraft, aboutDivisionsHeading: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Governance Eyebrow</label>
                  <input
                    type="text"
                    value={secDraft.aboutGovernanceEyebrow}
                    onChange={(e) => setSecDraft({ ...secDraft, aboutGovernanceEyebrow: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Governance Title</label>
                  <input
                    type="text"
                    value={secDraft.aboutGovernanceTitle}
                    onChange={(e) => setSecDraft({ ...secDraft, aboutGovernanceTitle: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Governance Paragraph</label>
                <textarea
                  rows={3}
                  value={secDraft.aboutGovernanceBody}
                  onChange={(e) => setSecDraft({ ...secDraft, aboutGovernanceBody: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">About Bottom CTA Headline</label>
                <input
                  type="text"
                  value={secDraft.aboutCtaHeadline}
                  onChange={(e) => setSecDraft({ ...secDraft, aboutCtaHeadline: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">About Bottom CTA Description</label>
                <textarea
                  rows={2}
                  value={secDraft.aboutCtaDescription}
                  onChange={(e) => setSecDraft({ ...secDraft, aboutCtaDescription: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Primary Button</label>
                  <input
                    type="text"
                    value={secDraft.aboutCtaPrimaryLabel}
                    onChange={(e) => setSecDraft({ ...secDraft, aboutCtaPrimaryLabel: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Secondary Button</label>
                  <input
                    type="text"
                    value={secDraft.aboutCtaSecondaryLabel}
                    onChange={(e) => setSecDraft({ ...secDraft, aboutCtaSecondaryLabel: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. CONTACT US PAGE                                        */}
      {/* ========================================================= */}
      {activeSubTab === 'contact' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
              Contact Page Header &amp; Office Box
            </h3>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Eyebrow</label>
              <input
                type="text"
                value={secDraft.contactEyebrow}
                onChange={(e) => setSecDraft({ ...secDraft, contactEyebrow: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Main Headline</label>
              <input
                type="text"
                value={secDraft.contactHeadline}
                onChange={(e) => setSecDraft({ ...secDraft, contactHeadline: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Intro Paragraph</label>
              <textarea
                rows={3}
                value={secDraft.contactDescription}
                onChange={(e) => setSecDraft({ ...secDraft, contactDescription: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Office Card Title</label>
                <input
                  type="text"
                  value={secDraft.contactOfficeHeading}
                  onChange={(e) => setSecDraft({ ...secDraft, contactOfficeHeading: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Business Hours</label>
                <input
                  type="text"
                  value={secDraft.contactBusinessHours}
                  onChange={(e) => setSecDraft({ ...secDraft, contactBusinessHours: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
              WhatsApp Box, Scheduler Card &amp; Confirmation Copy
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">WhatsApp Card Title</label>
                <input
                  type="text"
                  value={secDraft.contactWhatsappTitle}
                  onChange={(e) => setSecDraft({ ...secDraft, contactWhatsappTitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">WhatsApp Subtitle</label>
                <input
                  type="text"
                  value={secDraft.contactWhatsappSubtitle}
                  onChange={(e) => setSecDraft({ ...secDraft, contactWhatsappSubtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Meeting Card Eyebrow</label>
              <input
                type="text"
                value={secDraft.contactSchedulerEyebrow}
                onChange={(e) => setSecDraft({ ...secDraft, contactSchedulerEyebrow: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Meeting Card Title</label>
              <input
                type="text"
                value={secDraft.contactSchedulerTitle}
                onChange={(e) => setSecDraft({ ...secDraft, contactSchedulerTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Meeting Card Description</label>
              <textarea
                rows={2}
                value={secDraft.contactSchedulerDescription}
                onChange={(e) => setSecDraft({ ...secDraft, contactSchedulerDescription: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Form Success Headline</label>
              <input
                type="text"
                value={secDraft.contactSuccessTitle}
                onChange={(e) => setSecDraft({ ...secDraft, contactSuccessTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Form Success Message</label>
              <textarea
                rows={2}
                value={secDraft.contactSuccessMessage}
                onChange={(e) => setSecDraft({ ...secDraft, contactSuccessMessage: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 5. PROPERTIES, PROJECTS & BOOK MEETING PAGES              */}
      {/* ========================================================= */}
      {activeSubTab === 'directory_pages' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
              Properties Directory Page
            </h3>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Page Title</label>
              <input
                type="text"
                value={secDraft.propertiesPageTitle}
                onChange={(e) => setSecDraft({ ...secDraft, propertiesPageTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Page Subtitle</label>
              <textarea
                rows={3}
                value={secDraft.propertiesPageSubtitle}
                onChange={(e) => setSecDraft({ ...secDraft, propertiesPageSubtitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Available Section Heading</label>
              <input
                type="text"
                value={secDraft.propertiesAvailableHeading}
                onChange={(e) => setSecDraft({ ...secDraft, propertiesAvailableHeading: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Upcoming Section Heading</label>
              <input
                type="text"
                value={secDraft.propertiesUpcomingHeading}
                onChange={(e) => setSecDraft({ ...secDraft, propertiesUpcomingHeading: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
              Projects Directory Page
            </h3>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Eyebrow Label</label>
              <input
                type="text"
                value={secDraft.projectsPageEyebrow}
                onChange={(e) => setSecDraft({ ...secDraft, projectsPageEyebrow: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Page Title</label>
              <input
                type="text"
                value={secDraft.projectsPageTitle}
                onChange={(e) => setSecDraft({ ...secDraft, projectsPageTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Page Subtitle</label>
              <textarea
                rows={4}
                value={secDraft.projectsPageSubtitle}
                onChange={(e) => setSecDraft({ ...secDraft, projectsPageSubtitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
              Book a Meeting Page
            </h3>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Eyebrow Label</label>
              <input
                type="text"
                value={secDraft.meetingPageEyebrow}
                onChange={(e) => setSecDraft({ ...secDraft, meetingPageEyebrow: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Page Title</label>
              <input
                type="text"
                value={secDraft.meetingPageTitle}
                onChange={(e) => setSecDraft({ ...secDraft, meetingPageTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Page Subtitle</label>
              <textarea
                rows={4}
                value={secDraft.meetingPageSubtitle}
                onChange={(e) => setSecDraft({ ...secDraft, meetingPageSubtitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
              />
            </div>
          </div>
        </div>
      )}
    </form>
  );
};
