"use client";

import { Star, Quote } from "lucide-react";
import { reviews } from "@/data/reviews";
import { business } from "@/data/business";

export default function GoogleReviews() {
  return (
    <section id="reviews" className="relative section-spacing overflow-hidden">
      <div className="absolute inset-0 bg-brand-charcoal" />

      <div className="relative z-10 section-padding-lg">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="heading-accent mx-auto" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-red mb-4 font-display">
            {reviews.source}
          </p>
          <h2 className="font-display font-bold text-display-lg uppercase text-brand-cream">
            What People
            <span className="text-brand-red"> Say</span>
          </h2>
        </div>

        {/* Rating Hero */}
        <div className="text-center mb-16">
          <div className="inline-flex flex-col items-center">
            <div className="flex gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={28}
                  className="fill-brand-red text-brand-red"
                />
              ))}
            </div>
            <div className="font-display text-6xl md:text-7xl font-bold text-brand-cream">
              {reviews.rating}
            </div>
            <div className="text-brand-muted mt-2">
              Based on{" "}
              <span className="text-brand-cream font-semibold">
                {reviews.totalReviews}
              </span>{" "}
              Google Reviews
            </div>
          </div>
        </div>

        {/* Review Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.snippets.map((review, index) => (
            <div
              key={index}
              className="relative p-8 bg-brand-card border border-white/5 rounded-sm transition-all duration-500 hover:border-brand-red/20"
            >
              {/* Quote icon */}
              <Quote
                size={32}
                className="text-brand-red/20 mb-4"
              />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-brand-red text-brand-red"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-brand-muted leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Source */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-red" />
                <span className="text-xs text-brand-subtle uppercase tracking-wider">
                  Google Review
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <a
            href={business.links.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 border border-white/15 hover:border-brand-red/40 text-brand-cream font-display font-medium text-sm uppercase tracking-wider rounded-sm transition-all duration-300 hover:bg-brand-red/10"
          >
            View All Google Reviews
            <span className="text-brand-red">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
