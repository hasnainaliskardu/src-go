import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  CheckCircle2,
  Calendar,
  Building2,
  Factory,
  Sprout,
  Truck,
  Headphones,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { GalleryModal } from '../components/modals/GalleryModal';
import { CorporateProject } from '../types';
import { useSiteData } from '../context/SiteDataContext';

interface ProjectDetailPageProps {
  project: CorporateProject;
  onNavigate: (path: string) => void;
  onBookMeeting: (department: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  onNavigate,
  onBookMeeting,
}) => {
  const { siteData } = useSiteData();
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const relatedProjects = siteData.projects.filter((p) =>
    project.relatedProjectSlugs.includes(p.slug)
  );

  return (
    <div className="w-full bg-white text-[#121212] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-4 pb-20 space-y-12">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-[#717171]">
          <button
            onClick={() => onNavigate('/')}
            className="hover:text-[#121212] transition-colors"
          >
            Home
          </button>
          <span>&lt;</span>
          <button
            onClick={() => onNavigate('/projects')}
            className="hover:text-[#121212] transition-colors"
          >
            Projects
          </button>
          <span>&lt;</span>
          <span className="text-[#121212] font-semibold">{project.name}</span>
        </nav>

        {/* Project Hero Header Card */}
        <div className="relative w-full rounded-[32px] overflow-hidden min-h-[460px] sm:min-h-[520px] flex flex-col justify-end p-6 sm:p-12 shadow-sm border border-neutral-100">
          <div className="absolute inset-0 z-0">
            <ImageWithFallback
              src={project.image}
              alt={project.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20" />
          </div>

          <div className="relative z-10 text-white max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
                {project.industry}
              </span>
              <span className="px-3.5 py-1 rounded-full bg-[#CBCEED] text-[#121212] text-xs font-extrabold">
                {project.status}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05]">
              {project.name}
            </h1>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
              {project.shortDescription}
            </p>

            <div className="flex items-center gap-2 text-xs text-white/80 pt-1">
              <MapPin className="w-4 h-4 text-[#CBCEED]" />
              <span>{project.location}</span>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* TWO-COLUMN DETAILS LAYOUT                                 */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Project Overview, Highlights, Gallery */}
          <div className="lg:col-span-8 space-y-12">
            {/* About Project Section */}
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
                Project Overview
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#121212]">
                Engineering Excellence & Operational Mandate
              </h2>
              <p className="text-base text-[#717171] leading-relaxed">
                {project.fullDescription}
              </p>
            </div>

            {/* Key Project Highlights */}
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
                Key Highlights
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.highlights.map((highlight, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100 flex items-start gap-3.5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-[#121212] leading-snug">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Image Gallery */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-[#717171]">
                  Visual Portfolio & Facility Gallery
                </span>
                <span className="text-xs text-neutral-400">Click to expand</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.gallery.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setGalleryIndex(idx);
                      setIsGalleryOpen(true);
                    }}
                    className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-all"
                  >
                    <ImageWithFallback
                      src={img}
                      alt={`${project.name} photo ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                  </div>
                ))}
              </div>
            </div>

            {/* Related Corporate Projects */}
            {relatedProjects.length > 0 && (
              <div className="space-y-6 pt-6 border-t border-neutral-100">
                <h3 className="text-xl font-bold text-[#121212]">
                  Inter-Connected SRS Divisions & Related Projects
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedProjects.map((rel) => (
                    <div
                      key={rel.id}
                      onClick={() => onNavigate(`/projects/${rel.slug}`)}
                      className="group p-4 rounded-2xl border border-neutral-200/80 hover:border-[#121212] bg-white transition-all cursor-pointer space-y-3"
                    >
                      <div className="h-32 rounded-xl overflow-hidden">
                        <ImageWithFallback
                          src={rel.image}
                          alt={rel.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#717171]">
                          {rel.industry}
                        </span>
                        <h4 className="text-xs font-bold text-[#121212] line-clamp-1 mt-0.5">
                          {rel.name}
                        </h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Key Specifications & Consultation Widget */}
          <div className="lg:col-span-4 sticky top-24 space-y-6">
            {/* Key Specifications Card */}
            <div className="p-6 sm:p-8 rounded-[28px] bg-[#CBCEED] space-y-6 text-[#121212]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#121212]/70 block">
                  Project Factsheet
                </span>
                <h3 className="text-xl font-extrabold text-[#121212] mt-0.5">
                  Technical Metrics
                </h3>
              </div>

              <div className="space-y-3">
                {project.specifications.map((spec, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-between text-xs"
                  >
                    <span className="text-[#717171] font-medium">{spec.label}</span>
                    <span className="font-extrabold text-[#121212] text-right">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onBookMeeting(project.industry)}
                className="w-full py-4 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Book a Call for this Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Contact Card */}
            <div className="p-6 rounded-[24px] border border-neutral-200/90 bg-white space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-[#121212]">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#121212]">SRS Corporate Headquarters</h4>
                  <p className="text-[11px] text-[#717171]">Blue Area, Islamabad</p>
                </div>
              </div>
              <p className="text-xs text-[#717171] leading-relaxed">
                Direct procurement, civil contracting, wholesale pipe orders, and farm supply arrangements can be initiated directly with our corporate liaison office.
              </p>
              <button
                onClick={() => onNavigate('/contact')}
                className="w-full py-3 rounded-full border border-[#121212] hover:bg-neutral-50 text-xs font-bold text-[#121212] transition-colors cursor-pointer"
              >
                Submit Formal RFQ / Tender
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Modal */}
      <GalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        images={project.gallery}
        initialIndex={galleryIndex}
        title={project.name}
      />
    </div>
  );
};
