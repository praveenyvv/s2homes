import { X, ZoomIn, ZoomOut } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ImageModal({ item, onClose }) {
  const [zoomed, setZoomed] = useState(false);
  const [activeSrc, setActiveSrc] = useState('');
  const [activeTitle, setActiveTitle] = useState('');
  const [activeCaption, setActiveCaption] = useState('');

  useEffect(() => {
    if (item) {
      setActiveSrc(item.src);
      setActiveTitle(item.title);
      setActiveCaption(item.caption || '');
      setZoomed(false);
    }
  }, [item]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!item) return null;

  const gallery = item.gallery || [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-slate-900 shadow-2xl ring-1 ring-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 text-white">
          <div>
            <h3 className="font-serif text-lg font-semibold tracking-wide sm:text-xl">
              {activeTitle}
            </h3>
            {activeCaption && <p className="text-xs text-slate-300">{activeCaption}</p>}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/20"
            >
              {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              {zoomed ? 'Fit View' : 'Zoom In'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="rounded-lg bg-white/10 p-1.5 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-slate-950 p-4">
          <img
            src={activeSrc}
            alt={activeTitle}
            className={`mx-auto rounded-lg transition-transform duration-300 ${
              zoomed
                ? 'w-[160%] max-w-none cursor-zoom-out'
                : 'max-h-[70vh] w-auto cursor-zoom-in object-contain'
            }`}
            onClick={() => setZoomed((z) => !z)}
          />
        </div>

        {gallery.length > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2 border-t border-white/10 bg-slate-900/95 px-4 py-3">
            {gallery.map((g) => {
              const isSelected = g.src === activeSrc;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    setActiveSrc(g.src);
                    setActiveTitle(`${item.projectName || ''} — ${g.label}`.replace(/^ — /, ''));
                    setActiveCaption(g.caption || '');
                    setZoomed(false);
                  }}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? 'border-[#E8D5A7] bg-[#0B5D63] text-white'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <img
                    src={g.src}
                    alt={g.label}
                    className="h-6 w-8 rounded object-cover"
                  />
                  <span>{g.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
