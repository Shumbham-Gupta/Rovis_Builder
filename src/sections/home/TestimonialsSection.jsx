import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Star, Quote, CheckCircle, ExternalLink } from 'lucide-react';
import { siteData } from '../../data/siteData';

export default function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-white dark:bg-[#0B0F17] transition-colors border-t border-rovis-border dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Google Trust Badge */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-0.5 w-6 bg-rovis-accent" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
                Customer Confidence
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary dark:text-white">
              WHAT OUR CLIENTS SAY
            </h2>
            <p className="text-sm text-rovis-muted mt-2 max-w-xl">
              Authentic feedback and verified experiences from homeowners and property investors across Prayagraj.
            </p>
          </div>

          {/* Google Rating Trust Card */}
          <div className="bg-rovis-bg dark:bg-[#121722] p-5 rounded-2xl border border-rovis-border dark:border-gray-800 flex items-center gap-5 shadow-sm flex-shrink-0">
            <div className="flex flex-col items-center justify-center pr-4 border-r border-rovis-border dark:border-gray-700">
              <div className="flex items-baseline gap-1 text-2xl font-serif font-bold text-rovis-primary dark:text-white">
                <span>{siteData.company.googleRating}</span>
                <Star className="w-5 h-5 fill-amber-400 text-amber-400 inline" />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-rovis-muted font-bold mt-0.5">
                Google Rating
              </span>
            </div>

            <div>
              <div className="flex text-amber-400 gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs font-semibold text-rovis-primary dark:text-gray-200">
                {siteData.company.reviewCount} Verified Client Reviews
              </span>
            </div>
          </div>
        </div>

        {/* Swiper Carousel */}
        <div className="testimonials-carousel">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {siteData.testimonials.map((test) => (
              <SwiperSlide key={test.id} className="h-auto">
                <div className="h-full bg-rovis-bg dark:bg-[#121721] p-8 rounded-2xl border border-rovis-border dark:border-gray-800 flex flex-col justify-between hover:border-rovis-accent/40 transition-colors shadow-sm">
                  <div>
                    {/* Top Quote & Rating */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex text-amber-400 gap-1">
                        {[...Array(test.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400" />
                        ))}
                      </div>
                      <Quote className="w-8 h-8 text-rovis-accent/30" />
                    </div>

                    {/* Quote Text */}
                    <p className="text-xs sm:text-sm text-rovis-text dark:text-gray-300 leading-relaxed italic">
                      "{test.quote}"
                    </p>
                  </div>

                  {/* Author Meta */}
                  <div className="mt-8 pt-4 border-t border-rovis-border/60 dark:border-gray-800/80 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-rovis-primary dark:text-white">
                        {test.author}
                      </h4>
                      <p className="text-[11px] text-rovis-muted">{test.location}</p>
                    </div>
                    <span className="text-[10px] font-semibold text-rovis-accent bg-rovis-gold-light dark:bg-rovis-accent/10 px-2.5 py-1 rounded-full uppercase">
                      {test.source}
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
