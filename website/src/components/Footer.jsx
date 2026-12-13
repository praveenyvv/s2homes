import { COMPANY_INFO, ONGOING_PROJECTS } from '../data/projects';

export default function Footer() {
  return (
    <footer className="bg-[#062E32] py-12 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-white/10 pb-10 md:grid-cols-3">
          <div>
            <div className="inline-flex items-center gap-3 rounded-xl bg-white/95 px-3 py-2">
              <img src="assets/s2-logo.png" alt="S2 Homes" className="h-10 w-auto object-contain" />
            </div>
            <div className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D5A7]">
              {COMPANY_INFO.tagline}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              HMDA &amp; TG-RERA approved villa plots and duplex villas across Shadnagar and Kothur,
              South Hyderabad.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Active Projects</h4>
            <ul className="mt-3 space-y-2 text-xs">
              {ONGOING_PROJECTS.map((p) => (
                <li key={p.id}>
                  <a href="#projects" className="hover:text-[#E8D5A7]">
                    {p.name} — {p.approval}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Offices</h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-400">
              {COMPANY_INFO.offices.map((o) => (
                <li key={o.title}>
                  <span className="font-semibold text-slate-200">{o.title}:</span> {o.address}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-[11px] text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} S2 Homes Hyderabad. All rights reserved.</p>
          <p>
            Brochure &amp; layout details are conceptual references; verify final LP &amp; RERA documents at booking.
          </p>
        </div>
      </div>
    </footer>
  );
}
