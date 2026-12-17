import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { businessConfig, type GalleryPhoto } from '../config/business';

function GalleryTile({
  photo,
  onClick,
}: {
  photo: GalleryPhoto;
  onClick: () => void;
}) {
  const [src, setSrc] = useState(photo.src);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#1C1C1C] border border-[#2A2A2A] hover:border-red-600/70 transition-all duration-300 text-left cursor-pointer red-glow-hover"
    >
      <img
        src={src}
        onError={() => setSrc(photo.fallbackSrc)}
        alt={photo.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
      <div className="absolute top-3 right-3 h-9 w-9 rounded-full bg-[#0A0A0A]/75 border border-[#2A2A2A] flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
        <Expand className="h-4 w-4 text-red-500" />
      </div>
      <div className="absolute bottom-3.5 left-4 right-4">
        <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-red-500 mb-0.5">
          {photo.category}
        </span>
        <p className="text-sm sm:text-base font-semibold text-white">{photo.title}</p>
      </div>
    </button>
  );
}

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photos = businessConfig.gallery;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-red-500">
            Visual Showcase
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
            Fleet &amp; Goa <span className="text-red-500">Gallery</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A3A3A3]">
            Click any photo to inspect in full screen. Replace or add real Google listing photos anytime via{' '}
            <code className="text-xs text-red-400 bg-[#141414] px-1.5 py-0.5 rounded border border-[#2A2A2A]">
              src/config/business.ts
            </code>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {photos.map((photo, index) => (
            <GalleryTile
              key={photo.id}
              photo={photo}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 h-10 w-10 rounded-full bg-[#1C1C1C] border border-[#2A2A2A] flex items-center justify-center text-white hover:border-red-500 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous image"
            className="hidden sm:flex absolute left-4 h-11 w-11 rounded-full bg-[#1C1C1C] border border-[#2A2A2A] items-center justify-center text-white hover:border-red-500 cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="max-w-4xl w-full space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.title}
              className="w-full max-h-[78vh] object-contain rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A]"
            />
            <div className="flex items-center justify-between px-1">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-red-500">
                  {activePhoto.category}
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  {activePhoto.title}
                </h3>
              </div>
              <span className="text-xs text-[#A3A3A3]">
                {activeIndex + 1} / {photos.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % photos.length);
            }}
            aria-label="Next image"
            className="hidden sm:flex absolute right-4 h-11 w-11 rounded-full bg-[#1C1C1C] border border-[#2A2A2A] items-center justify-center text-white hover:border-red-500 cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
