import { CheckCircle2, Download, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function BrochureModal({ project, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setName('');
    setPhone('');
  }, [project]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = project.brochureUrl;
    link.download = `${project.id}-brochure.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    triggerDownload();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg border border-white/10 border-t-2 border-t-[#D4AF63] bg-[#061816] p-8 text-white shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/15 text-slate-300 transition hover:border-[#D4AF63] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF63]">
          <span className="h-[1px] w-7 bg-[#D4AF63]" />
          <span>Download {project.name} Brochure</span>
        </div>

        <h3 className="mt-4 font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
          Let&apos;s Start Your <br />
          <span className="italic text-[#D4AF63]">Dream Journey.</span>
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Share your details and our team will reach out within 24 hours with everything you need
          to know.
        </p>

        {submitted ? (
          <div className="mt-8 border border-[#D4AF63]/30 bg-white/5 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#D4AF63]" />
            <p className="mt-3 text-sm font-medium text-white">
              Thank you, {name}! Your <strong>{project.name}</strong> brochure download has started.
            </p>
            <a
              href={project.brochureUrl}
              download
              className="mt-4 inline-flex items-center gap-2 bg-[#E5C16C] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-950 transition hover:bg-[#edd086]"
            >
              <Download className="h-4 w-4" />
              Download PDF Again
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Full Name"
              className="w-full border border-white/15 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-slate-400 focus:border-[#D4AF63] focus:outline-none"
            />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number"
              className="w-full border border-white/15 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-slate-400 focus:border-[#D4AF63] focus:outline-none"
            />
            <button
              type="submit"
              className="mt-2 w-full bg-[#E5C16C] px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-950 transition hover:bg-[#edd086]"
            >
              Submit &amp; Download Brochure
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
