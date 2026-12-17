import { ExternalLink, Quote, Star } from 'lucide-react';
import { businessConfig } from '../config/business';

export function Reviews() {
  const { reviews, reviewsSectionMeta, googleMapsUrl } = businessConfig;

  return (
    <section
      id="reviews"
      className="py-20 sm:py-24 bg-[#141414] border-y border-[#2A2A2A]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-red-500">
              Customer Trust
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
              Traveler <span className="text-red-500">Reviews</span>
            </h2>
            <p className="text-sm sm:text-base text-[#A3A3A3]">
              {reviewsSectionMeta.reviewPromptText}
            </p>
            {reviewsSectionMeta.showSampleBadge && (
              <p className="text-xs text-[#A3A3A3]/80 italic">
                {reviewsSectionMeta.note}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="rounded-2xl bg-[#1C1C1C] border border-[#2A2A2A] px-5 py-3 flex items-center gap-3">
              <div className="flex items-center gap-1 text-red-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-red-500 text-red-500" />
                ))}
              </div>
              <div className="text-sm">
                <span className="font-bold text-white">{reviewsSectionMeta.overallRating}</span>
                <span className="text-[#A3A3A3]"> / 5.0 Demo Rating</span>
              </div>
            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 hover:bg-red-500 px-4 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white transition-all red-glow-hover"
            >
              Google Business Profile
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl bg-[#1C1C1C] border border-[#2A2A2A] hover:border-red-600/60 p-6 transition-all duration-300 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-red-500 text-red-500"
                      />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-red-600/50" />
                </div>

                <p className="text-sm sm:text-base text-[#E5E5E5] leading-relaxed">
                  “{review.text}”
                </p>
              </div>

              <div className="pt-4 border-t border-[#2A2A2A] flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-white">{review.author}</h3>
                  <p className="text-xs text-[#A3A3A3]">{review.location}</p>
                </div>
                <span className="rounded-full bg-[#141414] border border-[#2A2A2A] px-3 py-1 text-[11px] font-medium text-red-400">
                  {review.tripType}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
