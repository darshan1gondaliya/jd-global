import React, { useCallback, useMemo, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { ProjectCase, PROJECTS_DATA } from '../data/companyData';
import { ClientGrid } from '../components/ClientLogos';
import { PageHero } from '../components/PageHero';
import { useDialog } from '../components/useDialog';
import { PHOTOS, PROJECT_PHOTOS, webpSrcSet } from '../photos';

type CategoryFilter = 'All' | ProjectCase['category'];

// Only disciplines that have projects, so no button leads to an empty list.
const CATEGORIES: CategoryFilter[] = ['All', ...new Set(PROJECTS_DATA.map((p) => p.category))];

interface ProjectsPageProps {
  onRequestQuote: (prefillNote?: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onRequestQuote }) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectCase | null>(null);

  const closeProject = useCallback(() => setSelectedProject(null), []);
  const dialogRef = useDialog(selectedProject !== null, closeProject);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="bg-[#eef8e6] min-h-screen">
      <PageHero
        eyebrow="Engineering Track Record"
        title="Solar O&M references"
        lede="Ground-mounted plants maintained under O&M scopes from JD Electrical & Trading, with the company name and site location from each work record."
        image={PHOTOS.aerial}
        imageAlt="Illustrative aerial view of a ground-mounted solar plant"
      />
      {/* With a single discipline there is nothing to filter: it would match "All". */}
      {CATEGORIES.length > 2 && (
        <section className="bg-white border-b border-[#e1ecd8] py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="inline-flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-xl"
            >
              {CATEGORIES.map((category) => {
                const active = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(category)}
                    className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                      active
                        ? 'bg-[#0B3B78] text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Portfolio Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="bg-white border border-[#e1ecd8] rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                {PROJECT_PHOTOS[project.id] && (
                  <img
                    loading="lazy"
                    src={PROJECT_PHOTOS[project.id].src}
                    srcSet={webpSrcSet(PROJECT_PHOTOS[project.id].src)}
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                    alt={PROJECT_PHOTOS[project.id].alt}
                    className="h-44 w-full object-cover"
                  />
                )}
                <div className="space-y-4 p-6 sm:p-7 flex-1">
                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-semibold text-emerald-700">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.commissioned}</span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                    {project.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
                </div>

                <div className="mx-4 mb-4 rounded-xl border border-[#d7ebc8] bg-[#f3faee] px-4 py-3 space-y-3">
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="min-w-0">
                      <p className="font-semibold uppercase tracking-wide text-[#1f7a14]">Capacity</p>
                      <p className="mt-1 font-mono font-semibold text-[#0b2a6b] leading-snug">
                        {project.capacity}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold uppercase tracking-wide text-[#1f7a14]">Plant detail</p>
                      <p className="mt-1 font-mono font-semibold text-[#0b2a6b] leading-snug">
                        {project.annualYield}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#d7ebc8]">
                    <span className="text-xs text-[#5b6b85] font-mono">
                      {project.co2Offset}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="-my-3 py-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B3B78] hover:text-emerald-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Technical Specs</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClientGrid onRequestQuote={() => onRequestQuote()} />

      {/* Technical Specification Modal */}
      {selectedProject && (
        <div
          ref={dialogRef}
          tabIndex={-1}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 outline-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={closeProject}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-emerald-700">
                  {selectedProject.category} · {selectedProject.location}
                </p>
                <h2 id="project-modal-title" className="text-2xl font-bold text-slate-900">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeProject}
                aria-label="Close technical specifications"
                className="p-3 -m-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {selectedProject.summary}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs">
              <div>
                <p className="text-slate-500">Capacity</p>
                <p className="mt-1 font-mono font-semibold text-slate-900 tabular-nums">
                  {selectedProject.capacity}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Plant detail</p>
                <p className="mt-1 font-mono font-semibold text-emerald-700 tabular-nums">
                  {selectedProject.annualYield}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Configuration</p>
                <p className="mt-1 font-mono font-semibold text-slate-900 tabular-nums">
                  {selectedProject.co2Offset}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Client Sector</p>
                <p className="mt-1 font-semibold text-slate-900">{selectedProject.clientType}</p>
              </div>
              <div>
                <p className="text-slate-500">Engagement</p>
                <p className="mt-1 font-semibold text-slate-900">{selectedProject.commissioned}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                System Architecture
              </h3>
              <ul className="space-y-2">
                {selectedProject.architecture.map((spec) => (
                  <li
                    key={spec}
                    className="text-sm text-slate-700 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
              <p className="text-xs font-semibold text-emerald-800">Verified Outcome</p>
              <p className="mt-1 text-sm text-emerald-950 font-medium">
                {selectedProject.impactOutcome}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={closeProject}
                className="px-4 py-2.5 min-h-[40px] text-sm font-semibold text-slate-700 hover:text-slate-900 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedProject.title;
                  setSelectedProject(null);
                  onRequestQuote(`Similar to project: ${title}`);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[40px] bg-[#0B3B78] hover:bg-[#082B5C] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <span>Request Similar Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
