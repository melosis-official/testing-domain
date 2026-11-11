import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CarGallery({ gallery = [], fallbackImage, carTitle, available }) {
  const slides =
    gallery && gallery.length > 0
      ? gallery
      : [{ url: fallbackImage, caption: 'Showroom View' }];

  const [activeIndex, setActiveIndex] = useState(0);
  const currentSlide = slides[activeIndex] || slides[0];

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-4">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gray-200 bg-[#09090B] shadow-md">
        <img
          src={currentSlide.url}
          alt={`${carTitle} - ${currentSlide.caption}`}
          width="960"
          height="600"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = '/images/hero-showroom.jpg';
          }}
          className="h-full w-full object-cover transition-opacity duration-300"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />

        {/* Status Pill */}
        <span
          className={`absolute top-4 left-4 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wider uppercase backdrop-blur-md ${
            available
              ? 'border border-emerald-400/30 bg-emerald-950/80 text-emerald-300'
              : 'border border-rose-400/30 bg-zinc-900/85 text-rose-300'
          }`}
        >
          {available ? 'Available for Delivery' : 'Sold Out'}
        </span>

        {/* Caption & Controls */}
        <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4">
          <p className="rounded-lg bg-black/65 px-3 py-1.5 text-xs font-medium text-gray-100 backdrop-blur-sm">
            {currentSlide.caption} ({activeIndex + 1}/{slides.length})
          </p>

          {slides.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous vehicle image"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next vehicle image"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Thumbnails */}
      {slides.length > 1 && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`${slide.url}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${slide.caption}`}
                aria-pressed={isActive}
                className={`group relative aspect-[16/10] overflow-hidden rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#C5A46D] ring-2 ring-[#C5A46D]/60'
                    : 'border-gray-200 opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={slide.url}
                  alt={slide.caption}
                  width="240"
                  height="150"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/hero-showroom.jpg';
                  }}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

