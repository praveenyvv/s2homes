import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/projects';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#07373B] text-white">
      <div className="absolute inset-0">
        <img
          src="assets/site-photos/sc-arch-front.jpg"
          alt="Silicon City Grand Entrance Arch by S2 Homes"
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#062E32]/95 via-[#07373B]/85 to-[#07373B]/60" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C8A253]/40 bg-[#C8A253]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#E8D5A7]">
              <ShieldCheck className="h-4 w-4 text-[#E8D5A7]" />
              <span>HMDA &amp; TG-RERA Approved Developments</span>
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Premium Villa Plots &amp; Duplex Villas in{' '}
              <span className="text-[#E8D5A7]">South Hyderabad</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Positioned along the high-growth Shadnagar &amp; Kothur corridor between ORR and RRR.
              Explore clear-title gated communities with own-land ownership and modern infrastructure.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#E8D5A7]" /> Clear Title &amp; Spot Registration
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#E8D5A7]" /> Own-Land Developments
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#E8D5A7]" /> Shadnagar &amp; Kothur
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8A253] px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg transition hover:bg-[#d8b467]"
              >
                Explore 3 Active Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#site-progress"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                View Real Site Progress
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-md shadow-2xl">
              <img
                src="assets/renders/sc-villa-clean.jpg"
                alt="Silicon City Luxury Duplex Villas"
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
              <div className="flex items-center justify-between px-3 py-3 text-xs text-slate-200">
                <div>
                  <span className="font-semibold text-[#E8D5A7]">Featured: Silicon City</span> — 200 Sq. Yds. Villas &amp; Plots
                </div>
                <a href="#villas" className="font-semibold text-white underline underline-offset-4 hover:text-[#E8D5A7]">
                  Floor Plans
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-16 grid grid-cols-2 gap-4 rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md sm:grid-cols-3 lg:grid-cols-5">
          {COMPANY_INFO.stats.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <div className="font-serif text-3xl font-bold text-[#E8D5A7] sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-200">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
