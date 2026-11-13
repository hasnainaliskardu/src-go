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

export const SectionsCompanyTab: React.FC<SectionsCompanyTabProps> = ({
  sections,
  companyInfo,
  onSaveSections,
  onSaveCompanyInfo,
}) => {
  const [secDraft, setSecDraft] = useState<HomeSectionsContent>(sections);
  const [compDraft, setCompDraft] = useState<CompanyInfo>(companyInfo);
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

  return (
    <form onSubmit={handleSaveAll} className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-neutral-200">
        <div>
          <h2 className="text-lg font-extrabold text-[#121212]">
            Homepage Sections, About Copy & Corporate Contact
          </h2>
          <p className="text-xs text-[#717171]">
            Edit Construction spotlight, Corporate Mandate, Why Choose SRS stats, About Us page, and corporate contact channels.
          </p>
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shrink-0"
        >
          {saved ? <Check className="w-4 h-4 text-[#CBCEED]" /> : <Save className="w-4 h-4" />}
          <span>{saved ? 'All Sections Saved' : 'Save All Changes'}</span>
        </button>
      </div>

      {/* Construction & Infrastructure Spotlight */}
      <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
          1. Construction & Infrastructure Spotlight (Homepage)
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={secDraft.constructionEyebrow}
                  onChange={(e) =>
                    setSecDraft({ ...secDraft, constructionEyebrow: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">Button Label</label>
                <input
                  type="text"
                  value={secDraft.constructionCtaLabel}
                  onChange={(e) =>
                    setSecDraft({ ...secDraft, constructionCtaLabel: e.target.value })
                  }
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
                onChange={(e) =>
                  setSecDraft({ ...secDraft, constructionDescription: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#121212] mb-1">
                  Stat 1 Number
                </label>
                <input
                  type="text"
                  value={secDraft.constructionStat1Value}
                  onChange={(e) =>
                    setSecDraft({ ...secDraft, constructionStat1Value: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#121212] mb-1">
                  Stat 1 Label
                </label>
                <input
                  type="text"
                  value={secDraft.constructionStat1Label}
                  onChange={(e) =>
                    setSecDraft({ ...secDraft, constructionStat1Label: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#121212] mb-1">
                  Stat 2 Number
                </label>
                <input
                  type="text"
                  value={secDraft.constructionStat2Value}
                  onChange={(e) =>
                    setSecDraft({ ...secDraft, constructionStat2Value: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#121212] mb-1">
                  Stat 2 Label
                </label>
                <input
                  type="text"
                  value={secDraft.constructionStat2Label}
                  onChange={(e) =>
                    setSecDraft({ ...secDraft, constructionStat2Label: e.target.value })
                  }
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

      {/* Corporate Mandate & Why Choose SRS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
            2. Corporate Mandate (Home About Block)
          </h3>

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
            <label className="block text-xs font-bold text-[#121212] mb-1">Narrative Copy</label>
            <textarea
              rows={4}
              value={secDraft.mandateDescription}
              onChange={(e) => setSecDraft({ ...secDraft, mandateDescription: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
            3. Why Choose SRS & Lavender Statistics
          </h3>

          <div>
            <label className="block text-xs font-bold text-[#121212] mb-1">Section Title</label>
            <input
              type="text"
              value={secDraft.whyTitle}
              onChange={(e) => setSecDraft({ ...secDraft, whyTitle: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
            />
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

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-[11px] font-bold text-[#121212] mb-1">
                Highlight Card 1 Title
              </label>
              <input
                type="text"
                value={secDraft.whyCard1Title}
                onChange={(e) => setSecDraft({ ...secDraft, whyCard1Title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#121212] mb-1">
                Highlight Card 2 Title
              </label>
              <input
                type="text"
                value={secDraft.whyCard2Title}
                onChange={(e) => setSecDraft({ ...secDraft, whyCard2Title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA & About Page */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
            4. Bottom Call-to-Action & About Us Page
          </h3>
          <div>
            <label className="block text-xs font-bold text-[#121212] mb-1">Bottom CTA Headline</label>
            <input
              type="text"
              value={secDraft.ctaHeadline}
              onChange={(e) => setSecDraft({ ...secDraft, ctaHeadline: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#121212] mb-1">About Hero Headline</label>
            <input
              type="text"
              value={secDraft.aboutHeroHeadline}
              onChange={(e) => setSecDraft({ ...secDraft, aboutHeroHeadline: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold"
            />
          </div>
          <ImagePickerField
            label="About Us Hero Photo"
            value={secDraft.aboutHeroImage}
            onChange={(url) => setSecDraft({ ...secDraft, aboutHeroImage: url })}
          />
        </div>

        {/* Corporate Contact Details */}
        <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
            5. Corporate Contact & Headquarters Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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

          <div>
            <label className="block text-xs font-bold text-[#121212] mb-1">Footer Company Bio</label>
            <textarea
              rows={3}
              value={compDraft.description}
              onChange={(e) => setCompDraft({ ...compDraft, description: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
            />
          </div>
        </div>
      </div>
    </form>
  );
};
