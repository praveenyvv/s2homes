import { ChevronDown, Compass, Home, Maximize2 } from 'lucide-react';
import { useState } from 'react';
import { ONGOING_PROJECTS } from '../data/projects';

export default function VillaShowcase({ onOpenModal }) {
  const siliconCity = ONGOING_PROJECTS.find((p) => p.id === 'silicon-city');
  const [facing, setFacing] = useState('east');
  const [openSpec, setOpenSpec] = useState(0);

  const activePlan =
    siliconCity.villaPlans.find((p) => p.id === facing) || siliconCity.villaPlans[0];

  return (
    <section id="villas" className="border-y border-slate-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7B38]">
              Silicon City — Villas &amp; Specifications
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-slate-900 sm:text-4xl lg:text-5xl">
              200 Sq. Yds. Duplex Villa Floor Plans
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              Thoughtfully planned 1,600 Sft duplex residences (800 Sft Ground + 800 Sft First Floor)
              with East and West-facing Vaastu options.
            </p>
          </div>

          <div className="inline-flex rounded-xl bg-slate-100 p-1.5">
            {siliconCity.villaPlans.map((plan) => (
              <button
                key={plan.id}
                type="button"
                onClick={() => setFacing(plan.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  facing === plan.id
                    ? 'bg-[#0B5D63] text-white shadow-sm'
                    : 'text-slate-700 hover:text-[#0B5D63]'
                }`}
              >
                <Compass className="h-4 w-4" />
                {plan.facing}-Facing (200 Sq. Yds)
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Floor Plan Image */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-md">
              <img
                src={activePlan.image}
                alt={activePlan.label}
                className="w-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  onOpenModal({
                    src: activePlan.image,
                    title: activePlan.label,
                    caption: `Total Built-Up Area: ${activePlan.totalBuiltUp} (${activePlan.groundFloor} GF + ${activePlan.firstFloor} FF)`,
                  })
                }
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-slate-900/90 px-4 py-2 text-xs font-semibold text-white shadow-lg transition hover:bg-[#0B5D63]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Inspect Floor Plan
              </button>
            </div>

            {/* Area Breakdown Cards */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-3.5">
                <div className="text-[11px] font-semibold uppercase text-slate-500">Plot Size</div>
                <div className="mt-1 text-base font-bold text-slate-900">{activePlan.plotSize}</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-3.5">
                <div className="text-[11px] font-semibold uppercase text-slate-500">Ground Floor</div>
                <div className="mt-1 text-base font-bold text-slate-900">{activePlan.groundFloor}</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-3.5">
                <div className="text-[11px] font-semibold uppercase text-slate-500">First Floor</div>
                <div className="mt-1 text-base font-bold text-slate-900">{activePlan.firstFloor}</div>
              </div>
              <div className="rounded-xl border border-[#0B5D63]/30 bg-teal-50/70 p-3.5">
                <div className="text-[11px] font-semibold uppercase text-[#0B5D63]">Total Built-Up</div>
                <div className="mt-1 text-base font-bold text-[#08484D]">{activePlan.totalBuiltUp}</div>
              </div>
            </div>

            <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
              {activePlan.rooms.map((room) => (
                <div key={room} className="flex items-start gap-2">
                  <Home className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B5D63]" />
                  <span>{room}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Construction Specifications Accordion */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-[#FAF9F6] p-6">
              <h3 className="font-serif text-2xl font-semibold text-slate-900">
                Villa Construction Specifications
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Standard branded materials specified in the Silicon City brochure
              </p>

              <div className="mt-5 space-y-2.5">
                {siliconCity.specifications.map((spec, idx) => {
                  const isOpen = openSpec === idx;
                  return (
                    <div
                      key={spec.title}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenSpec(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50"
                      >
                        <span>{spec.title}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-slate-500 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-slate-100 px-4 py-3 text-xs leading-relaxed text-slate-600">
                          {spec.detail}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
