"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight, Star, CheckCircle } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import "swiper/css";
import "swiper/css/pagination";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[#F5F5F5] section-py">
      <div className="container-base">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="section-label justify-center">Customer Reviews</span>
          <h2 className="text-display font-bold text-gray-900">
            What Our <span className="text-[#DC2626]">Customers Say</span>
          </h2>
          <p className="text-gray-500 text-sm mt-3 max-w-lg mx-auto">
            Real feedback from real customers. We&apos;re proud of our 98% satisfaction rate.
          </p>
        </div>

        {/* Swiper carousel */}
        <div className="relative">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            autoplay={{ delay: 6000, disableOnInteraction: false }}
            pagination={{ clickable: true, el: ".testimonial-dots" }}
            navigation={{
              nextEl: ".testimonial-next",
              prevEl: ".testimonial-prev",
            }}
            loop
            slidesPerView={1}
            spaceBetween={24}
            breakpoints={{
              640:  { slidesPerView: 1 },
              768:  { slidesPerView: 2 },
              1024: { slidesPerView: 2 },
            }}
            className="pb-12"
          >
            {TESTIMONIALS.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="bg-white rounded-2xl border border-gray-100 p-7 hover:shadow-card-md transition-shadow h-full flex flex-col">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#DC2626] text-[#DC2626]" />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-gray-700 text-sm leading-relaxed flex-1 mb-5 italic">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  {/* Customer */}
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-[#DC2626] font-bold text-sm">
                        {t.name.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 text-sm truncate">{t.name}</p>
                      <p className="text-gray-400 text-xs truncate">{t.vehicle}</p>
                    </div>
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" aria-label="Verified" />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom dots */}
          <div className="testimonial-dots flex justify-center gap-2 mt-2" />

          {/* Nav buttons */}
          <button
            className="testimonial-prev absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white hover:bg-[#DC2626] border border-gray-200 hover:border-[#DC2626] rounded-full flex items-center justify-center text-gray-600 hover:text-white transition-all shadow-sm hidden sm:flex"
            aria-label="Previous"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            className="testimonial-next absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white hover:bg-[#DC2626] border border-gray-200 hover:border-[#DC2626] rounded-full flex items-center justify-center text-gray-600 hover:text-white transition-all shadow-sm hidden sm:flex"
            aria-label="Next"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Summary row */}
        <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map((i) => <Star key={i} className="w-4 h-4 fill-[#DC2626] text-[#DC2626]" />)}
          </div>
          <span className="text-gray-700 font-semibold text-sm">4.9/5</span>
          <span className="text-gray-400 text-sm">— Based on 500+ customer reviews</span>
        </div>
      </div>
    </section>
  );
}
