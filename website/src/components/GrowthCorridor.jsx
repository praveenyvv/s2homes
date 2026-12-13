import { Building2, GraduationCap, Map, Plane, Route, TrainFront } from 'lucide-react';

const CORRIDOR_HUBS = [
  {
    icon: Plane,
    title: 'RGI Airport & Aero Corridor',
    desc: 'Direct NH-44 & Outer Ring Road access to Shamshabad Rajiv Gandhi International Airport.',
  },
  {
    icon: Building2,
    title: 'Global Data Centers & IT',
    desc: 'Close to Microsoft Data Centers (Elkatta / Chandanvelly / Mekaguda), Amazon FC, and Adani Connex.',
  },
  {
    icon: Route,
    title: 'ORR & Regional Ring Road (RRR)',
    desc: 'Positioned right between the Outer Ring Road and the upcoming Regional Ring Road.',
  },
  {
    icon: GraduationCap,
    title: 'Universities & Institutions',
    desc: 'Proximity to Symbiosis International University, TATA Social Science University, and Heritage Valley.',
  },
  {
    icon: Building2,
    title: 'Pharma & Manufacturing',
    desc: 'Near P&G, Johnson & Johnson, Natco Pharma, Hetero Pharma, Welspun, and Kitex Garments.',
  },
  {
    icon: TrainFront,
    title: 'Rail, MMTS & Landmarks',
    desc: 'Minutes from Shadnagar & Kothur Railway Stations, Kanha Shantivanam, and Statue of Equality.',
  },
];

export default function GrowthCorridor({ onOpenModal }) {
  return (
    <section id="corridor" className="bg-[#08484D] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8D5A7]">
              South Hyderabad Investment Hub
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
              Why Shadnagar &amp; Kothur?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              All S2 Homes ventures sit along South Hyderabad&apos;s fastest-appreciating industrial,
              data-center, and educational belt off Bengaluru Highway (NH-44).
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {CORRIDOR_HUBS.map((hub) => {
                const Icon = hub.icon;
                return (
                  <div
                    key={hub.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
                  >
                    <Icon className="h-5 w-5 text-[#E8D5A7]" />
                    <h3 className="mt-3 font-serif text-lg font-semibold text-white">{hub.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{hub.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white p-3 shadow-2xl">
              <img
                src="assets/renders/sc-map-clean.jpg"
                alt="South Hyderabad Location Map"
                className="w-full rounded-xl object-contain"
              />
              <div className="mt-3 flex items-center justify-between px-1 text-xs text-slate-700">
                <span className="font-semibold">Shadnagar – Kothur Connectivity Map</span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenModal({
                      src: 'assets/renders/sc-map-clean.jpg',
                      title: 'South Hyderabad Location Highlights & Map',
                      caption: 'Connectivity across NH-44, ORR, RRR, Shadnagar, and Kothur',
                    })
                  }
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0B5D63] hover:underline"
                >
                  <Map className="h-3.5 w-3.5" />
                  Zoom Location Map
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
