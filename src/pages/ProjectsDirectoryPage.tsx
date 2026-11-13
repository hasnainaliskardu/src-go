import React, { useState } from 'react';
import { ArrowUpRight, MapPin, Building2, Factory, Sprout, Truck, Headphones, Building } from 'lucide-react';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { useSiteData } from '../context/SiteDataContext';

interface ProjectsDirectoryPageProps {
  onNavigate: (path: string) => void;
  onSelectProject: (slug: string) => void;
}

export const ProjectsDirectoryPage: React.FC<ProjectsDirectoryPageProps> = ({
  onNavigate,
  onSelectProject,
}) => {
  const { siteData } = useSiteData();
  const projectsList = siteData.projects;
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const industries = [
    'All',
    'Real Estate',
    'Construction',
    'Manufacturing',
    'Agriculture',
    'Industrial',
    'Technology',
  ];

  const filteredProjects =
    activeFilter === 'All'
      ? projectsList
      : projectsList.filter((p) => p.industry === activeFilter);

  return (
    <div className="w-full bg-white text-[#121212] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-6 pb-20 space-y-12">
        {/* Breadcrumb */}
        <div>
          <div className="flex items-center gap-2 text-xs text-[#717171] mb-2">
            <button onClick={() => onNavigate('/')} className="hover:text-[#121212]">
              Home
            </button>
            <span>/</span>
            <span className="text-[#121212] font-semibold">Projects</span>
          </div>
          <span className="text-sm font-bold uppercase tracking-widest text-[#717171]">
            SRS Portfolio
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#121212] mt-1">
            Corporate Projects & Operations
          </h1>
          <p className="text-sm text-[#717171] mt-2 max-w-2xl leading-relaxed">
            SRS Co. Private Limited drives national scale developments across six vital industries. Explore our active construction sites, industrial factories, agricultural centers, and high-altitude residencies.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-neutral-100">
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setActiveFilter(ind)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeFilter === ind
                  ? 'bg-[#121212] text-white shadow-sm'
                  : 'bg-neutral-100 text-[#717171] hover:text-[#121212] hover:bg-neutral-200'
              }`}
            >
              {ind} {ind === 'All' ? `(${projectsList.length})` : ''}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project.slug)}
              className="group rounded-[28px] overflow-hidden border border-neutral-200/80 bg-white hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-[#121212] shadow-sm">
                    {project.industry}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="px-3 py-1 rounded-full bg-[#121212]/80 backdrop-blur-sm text-[10px] font-semibold text-white">
                    {project.status.split('/')[0]}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#717171] block">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-[#121212] mt-1 leading-snug">
                    {project.name}
                  </h3>
                  <p className="text-xs text-[#717171] mt-2 line-clamp-2 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-[#717171]">
                    <MapPin className="w-3.5 h-3.5 text-[#121212]" />
                    <span className="truncate max-w-[170px]">{project.location.split(',')[0]}</span>
                  </div>

                  <span className="text-xs font-bold text-[#121212] group-hover:underline flex items-center gap-1">
                    <span>View Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
