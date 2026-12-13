import { Camera, Maximize2 } from 'lucide-react';
import { SITE_PHOTOS } from '../data/projects';

export default function SiteProgressGallery({ onOpenModal }) {
  return (
    <section id="site-progress" className="bg-[#FAF9F6] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#9A7B38]">
              <Camera className="h-4 w-4" /> Real On-Ground Development
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-slate-900 sm:text-4xl lg:text-5xl">
              Silicon City Site Progress
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              Actual site photographs showing the completed grand entrance arch, CC internal roads,
              avenue plantation, checkered footpaths, streetlights, and plot demarcation stones.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SITE_PHOTOS.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => onOpenModal(photo)}
              className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className={`overflow-hidden ${index === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
              <div className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-slate-900 opacity-0 shadow transition group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="font-serif text-xl font-semibold">{photo.title}</h3>
                <p className="mt-1 text-xs text-slate-200">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
