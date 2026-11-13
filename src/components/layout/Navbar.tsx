import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Building2,
  Factory,
  Sprout,
  Truck,
  Building,
  Headphones,
  CalendarCheck,
} from 'lucide-react';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { useSiteData } from '../../context/SiteDataContext';
import { UserProfile, CorporateProject } from '../../types';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  user?: UserProfile | null;
  onOpenAuth?: () => void;
  onOpenBookCall?: (dept?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenBookCall,
}) => {
  const { siteData } = useSiteData();
  const corporateProjects = siteData.projects;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const [projectsDropdownOpen, setProjectsDropdownOpen] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<CorporateProject | null>(
    corporateProjects[0] || null
  );
  const activeHoveredProject =
    corporateProjects.find((p) => p.id === hoveredProject?.id) || corporateProjects[0];
  const dropdownTriggerRef = useRef<HTMLDivElement>(null);
  const dropdownPanelRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLinkClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    setProjectsDropdownOpen(false);
  };

  const handleBookCallClick = () => {
    setMobileMenuOpen(false);
    setProjectsDropdownOpen(false);
    onOpenBookCall?.();
  };

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setProjectsDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setProjectsDropdownOpen(false);
    }, 250);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const inTrigger = dropdownTriggerRef.current?.contains(target);
      const inPanel = dropdownPanelRef.current?.contains(target);
      if (!inTrigger && !inPanel) {
        setProjectsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getIndustryIcon = (industry: string) => {
    switch (industry) {
      case 'Construction':
        return <Building2 className="w-3.5 h-3.5" />;
      case 'Manufacturing':
        return <Factory className="w-3.5 h-3.5" />;
      case 'Agriculture':
        return <Sprout className="w-3.5 h-3.5" />;
      case 'Industrial':
        return <Truck className="w-3.5 h-3.5" />;
      case 'Technology':
        return <Headphones className="w-3.5 h-3.5" />;
      default:
        return <Building className="w-3.5 h-3.5" />;
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-neutral-100 transition-all duration-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 py-3.5 flex items-center justify-between relative">
        {/* Brand Logo & Wordmark */}
        <button
          onClick={() => handleLinkClick('/')}
          className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
        >
          {siteData.companyInfo.logoUrl ? (
            <img
              src={siteData.companyInfo.logoUrl}
              alt={siteData.companyInfo.fullName}
              className="h-9 sm:h-10 w-auto max-w-[170px] object-contain transition-transform group-hover:scale-[1.02] duration-200"
            />
          ) : (
            <>
              <div className="w-9 h-9 rounded-xl bg-[#121212] flex items-center justify-center text-white transition-transform group-hover:scale-105 duration-200 shadow-sm">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  className="w-4 h-4 text-white"
                >
                  <polygon points="12 2 2 8.5 2 15.5 12 22 22 15.5 22 8.5 12 2" />
                  <line x1="12" y1="22" x2="12" y2="15.5" />
                  <polyline points="22 8.5 12 15.5 2 8.5" />
                  <line x1="12" y1="2" x2="12" y2="8.5" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-[#121212] leading-none">
                  {siteData.companyInfo.name || 'SRS'}
                </span>
                <span className="text-[9px] font-bold tracking-widest text-[#717171] uppercase leading-tight mt-0.5">
                  Co. Private Limited
                </span>
              </div>
            </>
          )}
        </button>

        {/* Desktop Navigation Links & Action Buttons */}
        <div className="hidden lg:flex items-center gap-7">
          <nav className="flex items-center gap-6 text-[14px] font-semibold text-[#717171]">
            <button
              onClick={() => handleLinkClick('/')}
              className={`transition-colors cursor-pointer hover:text-[#121212] whitespace-nowrap ${
                currentPath === '/' ? 'text-[#121212] font-bold' : ''
              }`}
            >
              Home
            </button>

            {/* Interactive Mega Dropdown Trigger for Projects (Position 2 right after Home) */}
            <div
              className="relative"
              ref={dropdownTriggerRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                onClick={() => setProjectsDropdownOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 transition-colors cursor-pointer hover:text-[#121212] whitespace-nowrap py-2 ${
                  currentPath.startsWith('/projects') ? 'text-[#121212] font-bold' : ''
                }`}
              >
                <span>Projects</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    projectsDropdownOpen ? 'rotate-180 text-[#121212]' : ''
                  }`}
                />
              </button>
            </div>

            {/* About Us (Position 3) */}
            <button
              onClick={() => handleLinkClick('/about')}
              className={`transition-colors cursor-pointer hover:text-[#121212] whitespace-nowrap ${
                currentPath === '/about' ? 'text-[#121212] font-bold' : ''
              }`}
            >
              About Us
            </button>

            {/* Properties (Position 4) */}
            <button
              onClick={() => handleLinkClick('/properties')}
              className={`transition-colors cursor-pointer hover:text-[#121212] whitespace-nowrap ${
                currentPath.startsWith('/properties') || currentPath.startsWith('/property/')
                  ? 'text-[#121212] font-bold'
                  : ''
              }`}
            >
              Properties
            </button>

            {/* Contact Us link */}
            <button
              onClick={() => handleLinkClick('/contact')}
              className={`transition-colors cursor-pointer hover:text-[#121212] whitespace-nowrap ${
                currentPath === '/contact' ? 'text-[#121212] font-bold' : ''
              }`}
            >
              Contact Us
            </button>
          </nav>

          {/* Right Header Actions: Book a Call & Contact Us (Matching Size) */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={handleBookCallClick}
              className="px-5 py-2.5 text-xs font-bold text-[#121212] bg-white border border-[#121212]/25 hover:border-[#121212] hover:bg-neutral-50 rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Book a Call</span>
            </button>

            <button
              onClick={() => handleLinkClick('/contact')}
              className="px-5 py-2.5 text-xs font-bold text-white bg-[#121212] hover:bg-black/85 rounded-full transition-all duration-200 cursor-pointer shadow-sm hover:shadow flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Mega Dropdown Panel — Anchored cleanly within the max-w-[1400px] header container */}
        {projectsDropdownOpen && activeHoveredProject && (
          <div
            ref={dropdownPanelRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="hidden lg:block absolute top-full right-12 pt-1.5 z-50 w-[min(820px,calc(100vw-6rem))]"
          >
            <div className="bg-white rounded-[28px] border border-neutral-200/90 shadow-2xl p-6 grid grid-cols-12 gap-6 animate-in fade-in slide-in-from-top-2 duration-200">
              {/* Left Column: Projects List */}
              <div className="col-span-7 pr-4 border-r border-neutral-100 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 mb-2 border-b border-neutral-100">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#717171]">
                      SRS Corporate Projects ({corporateProjects.length})
                    </span>
                    <button
                      onClick={() => handleLinkClick('/projects')}
                      className="text-[11px] font-bold text-[#121212] hover:underline cursor-pointer"
                    >
                      View All ↗
                    </button>
                  </div>

                  <div className="space-y-1 max-h-[380px] overflow-y-auto pr-1">
                    {corporateProjects.map((project) => {
                      const isHovered = activeHoveredProject.id === project.id;
                      return (
                        <button
                          key={project.id}
                          onMouseEnter={() => setHoveredProject(project)}
                          onClick={() => handleLinkClick(`/projects/${project.slug}`)}
                          className={`w-full text-left p-2.5 rounded-xl transition-all flex items-center justify-between group cursor-pointer ${
                            isHovered
                              ? 'bg-neutral-100/90 text-[#121212] shadow-sm'
                              : 'hover:bg-neutral-50 text-[#121212]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs shrink-0 transition-colors ${
                                isHovered
                                  ? 'bg-[#121212] text-white'
                                  : 'bg-neutral-100 text-[#717171] group-hover:bg-neutral-200'
                              }`}
                            >
                              {getIndustryIcon(project.industry)}
                            </div>
                            <div>
                              <span className="text-xs font-bold block leading-snug line-clamp-1">
                                {project.name}
                              </span>
                              <span className="text-[10px] text-[#717171] block leading-tight">
                                {project.category}
                              </span>
                            </div>
                          </div>
                          <ArrowUpRight
                            className={`w-3.5 h-3.5 text-neutral-400 shrink-0 transition-transform ${
                              isHovered
                                ? 'text-[#121212] translate-x-0.5 -translate-y-0.5'
                                : 'opacity-0 group-hover:opacity-100'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] text-[#717171]">
                  <span>Spanning 6 National Industries</span>
                  <span className="font-semibold text-[#121212]">ISO 9001:2015 Compliant</span>
                </div>
              </div>

              {/* Right Column: Dynamic Project Preview Card */}
              <div className="col-span-5 bg-neutral-50 rounded-2xl p-4 flex flex-col justify-between border border-neutral-200/60">
                <div className="space-y-3">
                  <div className="h-40 rounded-xl overflow-hidden relative shadow-sm">
                    <ImageWithFallback
                      src={activeHoveredProject.image}
                      alt={activeHoveredProject.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[10px] font-bold text-[#121212] shadow-sm">
                        {activeHoveredProject.industry}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-extrabold text-[#121212] leading-snug">
                      {activeHoveredProject.name}
                    </h4>
                    <p className="text-[11px] text-[#717171] mt-1 leading-relaxed line-clamp-3">
                      {activeHoveredProject.shortDescription}
                    </p>
                  </div>

                  <div className="text-[10px] text-neutral-500 flex items-center justify-between pt-1 border-t border-neutral-200/60">
                    <span>{activeHoveredProject.location.split(',')[0]}</span>
                    <span className="font-semibold text-emerald-800">{activeHoveredProject.status.split('/')[0]}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleLinkClick(`/projects/${activeHoveredProject.slug}`)}
                  className="mt-3 w-full py-2.5 px-4 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <span>Explore Project Detail</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#121212] hover:bg-neutral-100 rounded-full cursor-pointer focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-100 bg-white px-6 py-6 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-3 text-base font-semibold text-[#717171]">
            <button
              onClick={() => handleLinkClick('/')}
              className={`text-left py-2 hover:text-[#121212] ${
                currentPath === '/' ? 'text-[#121212] font-bold' : ''
              }`}
            >
              Home
            </button>

            {/* Mobile Expandable Accordion for Projects (Position 2) */}
            <div className="border-y border-neutral-100 py-2">
              <button
                onClick={() => setMobileProjectsOpen(!mobileProjectsOpen)}
                className="w-full flex items-center justify-between text-left py-1 text-[#121212] font-semibold"
              >
                <span>Projects ({corporateProjects.length})</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileProjectsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileProjectsOpen && (
                <div className="pl-3 pt-2 space-y-2 border-l-2 border-neutral-200 mt-2">
                  <button
                    onClick={() => handleLinkClick('/projects')}
                    className="text-left text-xs font-bold text-[#121212] py-1 block underline"
                  >
                    View All Projects Directory →
                  </button>
                  {corporateProjects.map((proj) => (
                    <button
                      key={proj.id}
                      onClick={() => handleLinkClick(`/projects/${proj.slug}`)}
                      className="text-left text-xs text-[#717171] hover:text-[#121212] py-1.5 block w-full truncate"
                    >
                      {proj.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* About Us (Position 3) */}
            <button
              onClick={() => handleLinkClick('/about')}
              className={`text-left py-2 hover:text-[#121212] ${
                currentPath === '/about' ? 'text-[#121212] font-bold' : ''
              }`}
            >
              About Us
            </button>

            {/* Properties (Position 4) */}
            <button
              onClick={() => handleLinkClick('/properties')}
              className={`text-left py-2 hover:text-[#121212] ${
                currentPath.startsWith('/properties') ? 'text-[#121212] font-bold' : ''
              }`}
            >
              Properties
            </button>

            {/* Contact Us (Position 5) */}
            <button
              onClick={() => handleLinkClick('/contact')}
              className={`text-left py-2 hover:text-[#121212] ${
                currentPath === '/contact' ? 'text-[#121212] font-bold' : ''
              }`}
            >
              Contact Us
            </button>

            <div className="pt-4 border-t border-neutral-100 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleBookCallClick}
                className="flex-1 py-3 px-5 text-xs font-bold text-center text-[#121212] bg-white border border-[#121212]/25 hover:border-[#121212] rounded-full flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                <span>Book a Call</span>
              </button>
              <button
                onClick={() => handleLinkClick('/contact')}
                className="flex-1 py-3 px-5 text-xs font-bold text-center text-white bg-[#121212] rounded-full shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
