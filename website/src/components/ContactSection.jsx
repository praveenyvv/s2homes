import { Building, CheckCircle2, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { useState } from 'react';
import { COMPANY_INFO, ONGOING_PROJECTS } from '../data/projects';

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    project: 'Silicon City',
    date: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-[#FAF9F6] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7B38]">
              Visit &amp; Connect
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">
              Schedule a Private Site Visit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Speak with our property advisors for plot availability, pricing, RERA/HMDA
              documentation, or a guided tour of Silicon City, Dream City, and Platinum Pride.
            </p>

            <div className="mt-8 space-y-4">
              {COMPANY_INFO.offices.map((office) => (
                <div
                  key={office.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0B5D63]">
                    <Building className="h-4 w-4" />
                    <span>{office.title}</span>
                  </div>
                  <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-slate-600">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span>{office.address}</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${COMPANY_INFO.contactPlaceholder.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#0B5D63] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#08484D]"
              >
                <Phone className="h-3.5 w-3.5" />
                {COMPANY_INFO.contactPlaceholder.phone}
              </a>
              <a
                href={`mailto:${COMPANY_INFO.contactPlaceholder.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 hover:border-[#0B5D63]"
              >
                <Mail className="h-3.5 w-3.5" />
                {COMPANY_INFO.contactPlaceholder.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-10">
              {submitted ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#0B5D63]" />
                  <h3 className="mt-4 font-serif text-3xl font-semibold text-slate-900">
                    Site Visit Request Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                    Thank you, <strong>{form.name || 'Guest'}</strong>. Our S2 Homes team will
                    reach out shortly regarding <strong>{form.project}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-full bg-[#0B5D63] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#08484D]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <MessageSquare className="h-4 w-4 text-[#0B5D63]" />
                    <span>Request Brochure, Pricing or Site Visit</span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[#0B5D63] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[#0B5D63] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Select Project
                      </label>
                      <select
                        value={form.project}
                        onChange={(e) => setForm({ ...form, project: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-[#0B5D63] focus:outline-none"
                      >
                        {ONGOING_PROJECTS.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name} ({p.type})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Preferred Visit Date
                      </label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[#0B5D63] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Notes / Plot Size Preference
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="E.g., Looking for 200 sq. yd. East-facing plot or duplex villa..."
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[#0B5D63] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#0B5D63] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#08484D]"
                  >
                    Confirm Site Visit Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
