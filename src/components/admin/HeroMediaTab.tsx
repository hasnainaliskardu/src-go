import React, { useState, useEffect } from 'react';
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Save,
  Check,
  Sparkles,
} from 'lucide-react';
import { SiteHeroConfig, HeroSlide } from '../../types';
import { ImagePickerField } from './ImagePickerField';

interface HeroMediaTabProps {
  hero: SiteHeroConfig;
  onSave: (nextHero: SiteHeroConfig) => Promise<void>;
}

export const HeroMediaTab: React.FC<HeroMediaTabProps> = ({ hero, onSave }) => {
  const [draft, setDraft] = useState<SiteHeroConfig>(hero);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(hero);
  }, [hero]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleSlideChange = (index: number, patch: Partial<HeroSlide>) => {
    setDraft((prev) => ({
      ...prev,
      slides: prev.slides.map((s, i) => (i === index ? { ...s, ...patch } : s)),
    }));
  };

  const handleAddSlide = () => {
    const newSlide: HeroSlide = {
      id: `slide-${Date.now()}`,
      headline: 'New Corporate Highlight',
      subtitle: 'Delivering Excellence Across Pakistan',
      industry: 'Corporate Showcase',
      image: '/assets/images/hero_modern_architecture_1794461372619.jpg',
      projectLink: '/projects',
      projectTitle: 'Featured SRS Initiative',
      description: 'Brief summary shown on the floating hero preview card.',
    };
    setDraft((prev) => ({ ...prev, slides: [...prev.slides, newSlide] }));
  };

  const handleMoveSlide = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= draft.slides.length) return;
    const nextSlides = [...draft.slides];
    const [moved] = nextSlides.splice(index, 1);
    nextSlides.splice(target, 0, moved);
    setDraft((prev) => ({ ...prev, slides: nextSlides }));
  };

  const handleRemoveSlide = (index: number) => {
    if (draft.slides.length <= 1) return;
    setDraft((prev) => ({
      ...prev,
      slides: prev.slides.filter((_, i) => i !== index),
    }));
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      {/* Top Action Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-neutral-200">
        <div>
          <h2 className="text-lg font-extrabold text-[#121212]">Hero Branding, Circular Badge & Slides</h2>
          <p className="text-xs text-[#717171]">
            Customize the homepage hero headlines, rotating lavender badge, showcase reel modal, and background slides.
          </p>
        </div>
        <button
          type="submit"
          className="px-6 py-2.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors shrink-0"
        >
          {savedNotice ? <Check className="w-4 h-4 text-[#CBCEED]" /> : <Save className="w-4 h-4" />}
          <span>{savedNotice ? 'Changes Saved' : 'Save Hero & Slides'}</span>
        </button>
      </div>

      {/* Central Typography & Circular Badge */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
            Hero Headline & Central Branding
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Top Eyebrow Badge</label>
              <input
                type="text"
                value={draft.badgeText}
                onChange={(e) => setDraft({ ...draft, badgeText: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-medium focus:outline-none focus:border-[#121212]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Large Display Headline</label>
              <input
                type="text"
                value={draft.heroTitle}
                onChange={(e) => setDraft({ ...draft, heroTitle: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-bold focus:outline-none focus:border-[#121212]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Company Title</label>
              <input
                type="text"
                value={draft.heroSubtitle}
                onChange={(e) => setDraft({ ...draft, heroSubtitle: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-medium focus:outline-none focus:border-[#121212]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">
                Circular Rotating Lavender Badge Text
              </label>
              <input
                type="text"
                value={draft.circularBadgeText}
                onChange={(e) => setDraft({ ...draft, circularBadgeText: e.target.value })}
                placeholder="SRS CO. · SHAPING TOMORROW ·"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-bold focus:outline-none focus:border-[#121212]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#121212] mb-1">Corporate Tagline</label>
            <input
              type="text"
              value={draft.heroTagline}
              onChange={(e) => setDraft({ ...draft, heroTagline: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-medium focus:outline-none focus:border-[#121212]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Primary Hero Button</label>
              <input
                type="text"
                value={draft.primaryCtaLabel || ''}
                onChange={(e) => setDraft({ ...draft, primaryCtaLabel: e.target.value })}
                placeholder="Explore All Projects"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-bold focus:outline-none focus:border-[#121212]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Secondary Hero Button</label>
              <input
                type="text"
                value={draft.secondaryCtaLabel || ''}
                onChange={(e) => setDraft({ ...draft, secondaryCtaLabel: e.target.value })}
                placeholder="Book a Call"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-bold focus:outline-none focus:border-[#121212]"
              />
            </div>
          </div>
        </div>

        {/* Corporate Video Showcase Modal Config */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-neutral-200 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#121212]">
              Video Showcase Modal
            </h3>
            <span className="text-[11px] font-semibold text-[#717171]">Badge Click Popup</span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Modal Eyebrow</label>
              <input
                type="text"
                value={draft.videoModalEyebrow}
                onChange={(e) => setDraft({ ...draft, videoModalEyebrow: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Modal Title</label>
              <input
                type="text"
                value={draft.videoModalTitle}
                onChange={(e) => setDraft({ ...draft, videoModalTitle: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Overlay Heading</label>
              <input
                type="text"
                value={draft.videoModalOverlayHeading}
                onChange={(e) => setDraft({ ...draft, videoModalOverlayHeading: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#121212] mb-1">Overlay Subheading</label>
              <input
                type="text"
                value={draft.videoModalOverlaySubheading}
                onChange={(e) => setDraft({ ...draft, videoModalOverlaySubheading: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
              />
            </div>
          </div>

          <ImagePickerField
            label="Video Showcase Cover Photo"
            value={draft.videoModalImage}
            onChange={(url) => setDraft({ ...draft, videoModalImage: url })}
          />
        </div>
      </div>

      {/* Hero Background Carousel Slides */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold text-[#121212]">
              Hero Carousel Slides ({draft.slides.length})
            </h3>
            <p className="text-xs text-[#717171]">
              Slides rotate automatically every 4 seconds on the homepage.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddSlide}
            className="px-4 py-2 rounded-full bg-[#CBCEED] hover:bg-[#b9bce8] text-[#121212] text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Hero Slide</span>
          </button>
        </div>

        <div className="space-y-4">
          {draft.slides.map((slide, idx) => (
            <div
              key={slide.id}
              className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#121212] text-white text-xs font-bold flex items-center justify-center tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-extrabold text-[#121212]">{slide.headline}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleMoveSlide(idx, -1)}
                    disabled={idx === 0}
                    className="p-2 rounded-lg border border-neutral-200 hover:border-[#121212] disabled:opacity-30 cursor-pointer"
                    title="Move Up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveSlide(idx, 1)}
                    disabled={idx === draft.slides.length - 1}
                    className="p-2 rounded-lg border border-neutral-200 hover:border-[#121212] disabled:opacity-30 cursor-pointer"
                    title="Move Down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveSlide(idx)}
                    disabled={draft.slides.length <= 1}
                    className="p-2 rounded-lg border border-neutral-200 hover:border-rose-500 hover:text-rose-600 disabled:opacity-30 cursor-pointer"
                    title="Delete Slide"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-6 space-y-3">
                  <ImagePickerField
                    label="Slide Background Image"
                    value={slide.image}
                    onChange={(url) => handleSlideChange(idx, { image: url })}
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#121212] mb-1">
                        Division / Industry Label
                      </label>
                      <input
                        type="text"
                        value={slide.industry}
                        onChange={(e) => handleSlideChange(idx, { industry: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#121212] mb-1">
                        Target Link Path
                      </label>
                      <input
                        type="text"
                        value={slide.projectLink}
                        onChange={(e) => handleSlideChange(idx, { projectLink: e.target.value })}
                        placeholder="/projects/construction"
                        className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#121212] mb-1">
                        Bottom Bar Slide Headline
                      </label>
                      <input
                        type="text"
                        value={slide.headline}
                        onChange={(e) => handleSlideChange(idx, { headline: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold focus:outline-none focus:border-[#121212]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#121212] mb-1">
                        Floating Card Title
                      </label>
                      <input
                        type="text"
                        value={slide.projectTitle}
                        onChange={(e) => handleSlideChange(idx, { projectTitle: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold focus:outline-none focus:border-[#121212]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#121212] mb-1">
                      Floating Card Short Description
                    </label>
                    <textarea
                      rows={2}
                      value={slide.description}
                      onChange={(e) => handleSlideChange(idx, { description: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Save Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          className="px-7 py-3 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-[#CBCEED]" />
          <span>Save All Hero Changes</span>
        </button>
      </div>
    </form>
  );
};
