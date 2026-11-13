import React, { useState, useEffect } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  MapPin,
  Check,
} from 'lucide-react';
import { CorporateProject, BusinessDivision } from '../../types';
import { ImagePickerField } from './ImagePickerField';

interface ProjectsTabProps {
  projects: CorporateProject[];
  divisions: BusinessDivision[];
  onAddProject: (project: CorporateProject) => Promise<void>;
  onUpdateProject: (project: CorporateProject) => Promise<void>;
  onDeleteProject: (id: string) => Promise<void>;
  onUpdateDivisions: (divisions: BusinessDivision[]) => Promise<void>;
}

function makeEmptyProject(): CorporateProject {
  const uid = Date.now();
  return {
    id: `proj-${uid}`,
    slug: `new-project-${uid}`,
    name: 'New Construction & Infrastructure Venture',
    category: 'Civil & Commercial Infrastructure',
    industry: 'Construction',
    shortDescription: 'Turnkey civil and commercial engineering venture across Pakistan.',
    fullDescription:
      'Detailed operational overview for the new corporate project managed by SRS Co. Private Limited.',
    image: '/assets/images/project_construction_site_1794499939028.jpg',
    gallery: [
      '/assets/images/project_construction_site_1794499939028.jpg',
      '/assets/images/project_crusher_plant_1794499938479.jpg',
    ],
    location: 'Islamabad / Rawalpindi, Pakistan',
    status: 'Active Phase',
    highlights: [
      'ISO 9001:2015 compliant engineering supervision',
      'End-to-end materials supply from in-house SRS plants',
    ],
    specifications: [
      { label: 'Scope', value: 'Turnkey Execution' },
      { label: 'Workforce', value: '120+ Specialists' },
    ],
    relatedProjectSlugs: ['construction', 'pipe-factory'],
  };
}

export const ProjectsTab: React.FC<ProjectsTabProps> = ({
  projects,
  divisions,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  onUpdateDivisions,
}) => {
  const [subTab, setSubTab] = useState<'projects' | 'divisions'>('projects');
  const [editingProject, setEditingProject] = useState<CorporateProject | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [highlightsText, setHighlightsText] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [divisionDraft, setDivisionDraft] = useState<BusinessDivision[]>(divisions);
  const [divSaved, setDivSaved] = useState(false);

  useEffect(() => {
    setDivisionDraft(divisions);
  }, [divisions]);

  const openEditor = (proj: CorporateProject, creating = false) => {
    setIsCreating(creating);
    setEditingProject(JSON.parse(JSON.stringify(proj)));
    setHighlightsText(proj.highlights.join('\n'));
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    const cleanSlug =
      editingProject.slug.trim() ||
      editingProject.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    const finalized: CorporateProject = {
      ...editingProject,
      slug: cleanSlug,
      highlights: highlightsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      gallery:
        editingProject.gallery.length > 0
          ? editingProject.gallery.filter((g) => g.trim().length > 0)
          : [editingProject.image],
    };

    if (isCreating) {
      await onAddProject(finalized);
    } else {
      await onUpdateProject(finalized);
    }
    setEditingProject(null);
  };

  const handleSaveDivisions = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdateDivisions(divisionDraft);
    setDivSaved(true);
    setTimeout(() => setDivSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header & Mode Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-neutral-200">
        <div>
          <h2 className="text-lg font-extrabold text-[#121212]">
            Projects, Construction & Business Divisions
          </h2>
          <p className="text-xs text-[#717171]">
            Manage construction sites, industrial factories, residencies, and the 6 homepage corporate divisions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center p-1 bg-neutral-100 rounded-full border border-neutral-200">
            <button
              type="button"
              onClick={() => setSubTab('projects')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                subTab === 'projects' ? 'bg-[#121212] text-white' : 'text-[#717171]'
              }`}
            >
              Projects ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('divisions')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                subTab === 'divisions' ? 'bg-[#121212] text-white' : 'text-[#717171]'
              }`}
            >
              Divisions ({divisionDraft.length})
            </button>
          </div>

          {subTab === 'projects' && (
            <button
              type="button"
              onClick={() => openEditor(makeEmptyProject(), true)}
              className="px-5 py-2.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Project</span>
            </button>
          )}
        </div>
      </div>

      {/* Sub-view 1: Corporate Projects List */}
      {subTab === 'projects' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="bg-white rounded-2xl border border-neutral-200 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-40 relative bg-neutral-100">
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[10px] font-bold text-[#121212]">
                    {proj.industry}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#717171] block">
                      {proj.category}
                    </span>
                    <h3 className="text-base font-extrabold text-[#121212] mt-0.5">{proj.name}</h3>
                  </div>
                  <p className="text-xs text-[#717171] line-clamp-2 leading-relaxed">
                    {proj.shortDescription}
                  </p>
                  <p className="text-[11px] text-[#121212] font-semibold flex items-center gap-1 pt-1">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">{proj.location}</span>
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditor(proj, false)}
                  className="flex-1 py-2 rounded-full bg-neutral-100 hover:bg-[#CBCEED] text-[#121212] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit Project</span>
                </button>

                {confirmDeleteId === proj.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={async () => {
                        await onDeleteProject(proj.id);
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
                    onClick={() => setConfirmDeleteId(proj.id)}
                    className="p-2 rounded-full border border-neutral-200 hover:border-rose-500 hover:text-rose-600 text-[#717171] cursor-pointer transition-colors"
                    title="Delete Project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sub-view 2: Business Divisions Editor */}
      {subTab === 'divisions' && (
        <form onSubmit={handleSaveDivisions} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {divisionDraft.map((div, idx) => (
              <div
                key={div.id}
                className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-4"
              >
                <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#121212]">
                    Division #{idx + 1} · {div.category}
                  </span>
                </div>

                <ImagePickerField
                  label="Division Card Cover Image"
                  value={div.image}
                  onChange={(url) =>
                    setDivisionDraft((prev) =>
                      prev.map((d, i) => (i === idx ? { ...d, image: url } : d))
                    )
                  }
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#121212] mb-1">
                      Division Title
                    </label>
                    <input
                      type="text"
                      value={div.title}
                      onChange={(e) =>
                        setDivisionDraft((prev) =>
                          prev.map((d, i) => (i === idx ? { ...d, title: e.target.value } : d))
                        )
                      }
                      className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs font-bold focus:outline-none focus:border-[#121212]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#121212] mb-1">
                      Capacity / Project Count Badge
                    </label>
                    <input
                      type="text"
                      value={div.projectCount}
                      onChange={(e) =>
                        setDivisionDraft((prev) =>
                          prev.map((d, i) =>
                            i === idx ? { ...d, projectCount: e.target.value } : d
                          )
                        )
                      }
                      className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={div.description}
                    onChange={(e) =>
                      setDivisionDraft((prev) =>
                        prev.map((d, i) => (i === idx ? { ...d, description: e.target.value } : d))
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-7 py-3 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              {divSaved ? <Check className="w-4 h-4 text-[#CBCEED]" /> : <Save className="w-4 h-4" />}
              <span>{divSaved ? 'Divisions Saved' : 'Save Business Divisions'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Project Edit / Create Modal */}
      {editingProject && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white rounded-[28px] max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-neutral-200">
            <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-neutral-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#717171]">
                  {isCreating ? 'New Corporate Project' : 'Edit Corporate Project'}
                </span>
                <h3 className="text-xl font-extrabold text-[#121212]">{editingProject.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProject.name}
                    onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-bold focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">URL Slug *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.slug}
                    onChange={(e) => setEditingProject({ ...editingProject, slug: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs font-mono focus:outline-none focus:border-[#121212]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Industry *</label>
                  <select
                    value={editingProject.industry}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        industry: e.target.value as CorporateProject['industry'],
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs bg-white focus:outline-none focus:border-[#121212]"
                  >
                    <option value="Construction">Construction</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Manufacturing">Manufacturing</option>
                    <option value="Agriculture">Agriculture</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Technology">Technology</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Category *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.category}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, category: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Location</label>
                  <input
                    type="text"
                    value={editingProject.location}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, location: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#121212] mb-1">Status Badge</label>
                  <input
                    type="text"
                    value={editingProject.status}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, status: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                  />
                </div>
              </div>

              <ImagePickerField
                label="Primary Project Hero Image"
                value={editingProject.image}
                onChange={(url) => setEditingProject({ ...editingProject, image: url })}
              />

              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">
                  Short Description (Card & Dropdown Summary)
                </label>
                <textarea
                  rows={2}
                  value={editingProject.shortDescription}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, shortDescription: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">
                  Full Project Overview
                </label>
                <textarea
                  rows={4}
                  value={editingProject.fullDescription}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, fullDescription: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#121212] mb-1">
                  Key Highlights (One bullet per line)
                </label>
                <textarea
                  rows={4}
                  value={highlightsText}
                  onChange={(e) => setHighlightsText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-[#121212]"
                />
              </div>

              {/* Technical Specifications */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#121212]">
                    Technical Metrics / Factsheet
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProject({
                        ...editingProject,
                        specifications: [
                          ...editingProject.specifications,
                          { label: 'New Metric', value: 'TBD' },
                        ],
                      })
                    }
                    className="px-3 py-1.5 rounded-full bg-neutral-100 hover:bg-[#CBCEED] text-[#121212] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Metric
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {editingProject.specifications.map((spec, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center gap-2 p-2.5 rounded-xl bg-neutral-50 border border-neutral-200"
                    >
                      <input
                        type="text"
                        value={spec.label}
                        onChange={(e) => {
                          const next = [...editingProject.specifications];
                          next[sIdx] = { ...next[sIdx], label: e.target.value };
                          setEditingProject({ ...editingProject, specifications: next });
                        }}
                        placeholder="Label"
                        className="w-1/2 px-2.5 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={spec.value}
                        onChange={(e) => {
                          const next = [...editingProject.specifications];
                          next[sIdx] = { ...next[sIdx], value: e.target.value };
                          setEditingProject({ ...editingProject, specifications: next });
                        }}
                        placeholder="Value"
                        className="w-1/2 px-2.5 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs font-bold"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setEditingProject({
                            ...editingProject,
                            specifications: editingProject.specifications.filter(
                              (_, i) => i !== sIdx
                            ),
                          })
                        }
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="px-6 py-2.5 rounded-full border border-neutral-300 text-xs font-bold text-[#121212] hover:bg-neutral-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{isCreating ? 'Create Project' : 'Save Project'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
