import { CheckCircle2, Download, MapPin, Maximize2, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ONGOING_PROJECTS } from '../data/projects';

export default function OngoingProjects({ onOpenModal, onDownloadBrochure }) {
  const [activeId, setActiveId] = useState(ONGOING_PROJECTS[0].id);
  const project = ONGOING_PROJECTS.find((p) => p.id === activeId) || ONGOING_PROJECTS[0];
  const [viewIndex, setViewIndex] = useState(0);

  useEffect(() => {
    setViewIndex(0);
  }, [activeId]);

  const gallery = project.gallery || [];
  const activeMedia = gallery[viewIndex] || {
    label: project.name,
    src: project.layoutImage,
    fit: 'contain',
    caption: project.location,
  };

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7B38]">
              Active HMDA &amp; TG-RERA Ventures
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-slate-900 sm:text-4xl lg:text-5xl">
              Current Projects by S2 Homes
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              Explore our three flagship HMDA &amp; RERA approved developments in Shadnagar and Kothur,
              complete with layout plans, official LP/RERA numbers, and downloadable brochures.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-2 rounded-2xl bg-slate-100 p-1.5">
            {ONGOING_PROJECTS.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    active
                      ? 'bg-[#0B5D63] text-white shadow-sm'
                      : 'text-slate-700 hover:bg-white hover:text-[#0B5D63]'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Project Detail Card */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Visual / Layout Preview with In-Frame Switcher */}
            <div className="flex flex-col justify-between border-b border-slate-200 bg-slate-50 p-4 sm:p-6 lg:col-span-6 lg:border-b-0 lg:border-r">
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B5D63] px-3 py-1 text-xs font-semibold text-white">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#E8D5A7]" />
                      {project.approval}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
                      {project.type}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({
                        src: activeMedia.src,
                        title: `${project.name} — ${activeMedia.label}`,
                        caption: activeMedia.caption || project.location,
                        projectName: project.name,
                        gallery,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-xs transition hover:border-[#0B5D63] hover:text-[#0B5D63]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Zoom
                  </button>
                </div>

                {/* Main Image Stage — clean aspect ratio, no black bars */}
                <div
                  onClick={() =>
                    onOpenModal({
                      src: activeMedia.src,
                      title: `${project.name} — ${activeMedia.label}`,
                      caption: activeMedia.caption || project.location,
                      projectName: project.name,
                      gallery,
                    })
                  }
                  className="group relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <img
                    src={activeMedia.src}
                    alt={`${project.name} - ${activeMedia.label}`}
                    className={`h-full w-full transition duration-300 group-hover:scale-[1.02] ${
                      activeMedia.fit === 'cover' ? 'object-cover' : 'object-contain p-2'
                    }`}
                  />
                </div>
              </div>

              {/* In-Frame Image Switcher (2–3 named images for this project) */}
              {gallery.length > 0 && (
                <div className="mt-4">
                  <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Switch View in Frame
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {gallery.map((item, idx) => {
                      const selected = idx === viewIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setViewIndex(idx)}
                          className={`flex flex-col items-start overflow-hidden rounded-xl border p-1.5 text-left transition ${
                            selected
                              ? 'border-[#0B5D63] bg-white ring-2 ring-[#0B5D63]/20'
                              : 'border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white'
                          }`}
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-100">
                            <img
                              src={item.src}
                              alt={item.label}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <span
                            className={`mt-1.5 line-clamp-1 text-[11px] font-semibold ${
                              selected ? 'text-[#0B5D63]' : 'text-slate-700'
                            }`}
                          >
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Project Details */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9A7B38]">
                    {project.status}
                  </span>
                  <span className="rounded-md bg-teal-50 px-2.5 py-1 text-xs font-semibold text-[#0B5D63]">
                    {project.plotSizes}
                  </span>
                </div>

                <h3 className="mt-2 font-serif text-3xl font-bold text-slate-900">
                  {project.name}{' '}
                  <span className="font-sans text-base font-normal text-slate-500">
                    — {project.subtitle}
                  </span>
                </h3>

                <p className="mt-2 flex items-start gap-2 text-sm text-slate-600">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5D63]" />
                  <span>{project.location}</span>
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">{project.summary}</p>

                {/* Approval Identifiers */}
                <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      HMDA Layout Permit
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-slate-900">{project.lpNumber}</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      RERA Registration
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-slate-900">{project.reraNumber}</div>
                  </div>
                </div>

                {/* Key Connectivity */}
                <div className="mt-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Location Highlights
                  </h4>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {project.highlights.map((h) => (
                      <div
                        key={h.label}
                        className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2 text-xs"
                      >
                        <span className="font-medium text-slate-700">{h.label}</span>
                        <span className="font-bold text-[#0B5D63]">{h.distance}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div className="mt-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Key Amenities &amp; Infrastructure
                  </h4>
                  <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {project.amenities.slice(0, 8).map((amenity) => (
                      <div key={amenity} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0B5D63]" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={() => onDownloadBrochure(project)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B5D63] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#08484D]"
                >
                  <Download className="h-4 w-4" />
                  Download Brochure (PDF)
                </button>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C8A253]/20 px-5 py-2.5 text-sm font-semibold text-[#7A5B1E] transition hover:bg-[#C8A253]/30"
                >
                  Enquire About {project.name}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
