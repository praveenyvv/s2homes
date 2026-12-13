import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { COMPANY_INFO } from '../data/projects';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Villas & Plans', href: '#villas' },
  { label: 'Site Progress', href: '#site-progress' },
  { label: 'Growth Corridor', href: '#corridor' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <img
            src="assets/s2-logo.png"
            alt="S2 Homes Logo"
            className="h-12 w-auto object-contain"
          />
          <div className="hidden border-l border-slate-200 pl-3 sm:block">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B59449]">
              {COMPANY_INFO.tagline}
            </div>
            <div className="text-[11px] font-medium text-[#0C3B5E]">
              HMDA &amp; TG-RERA Approved
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition hover:text-[#0B5D63]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${COMPANY_INFO.contactPlaceholder.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5D63] hover:text-[#08484D]"
          >
            <Phone className="h-4 w-4" />
            <span>{COMPANY_INFO.contactPlaceholder.phone}</span>
          </a>
          <a
            href="#contact"
            className="rounded-full bg-[#0B5D63] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#08484D]"
          >
            Book Site Visit
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B5D63]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-[#0B5D63] px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              Book Site Visit
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
