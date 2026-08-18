"use client";

import { Star, MapPin, Clock } from "lucide-react";
import { business } from "@/data/business";
import { images } from "@/data/images";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={images.page.hero}
          alt="Crispy golden fried chicken"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          quality={85}
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-brand-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding-lg w-full pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="flex items-center gap-3 mb-8 animate-fade-in">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-red/20 border border-brand-red/30 rounded-sm">
              <Star size={14} className="fill-brand-red text-brand-red" />
              <span className="text-sm font-semibold text-brand-cream">
                {business.rating}
              </span>
            </div>
            <span className="text-sm text-brand-muted">
              {business.reviewCount} Google Reviews
            </span>
            <span className="hidden sm:inline text-brand-subtle">·</span>
            <span className="hidden sm:inline text-sm text-brand-muted">
              {business.category}
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-bold uppercase mb-6 animate-slide-up">
            <span className="block text-display-xl text-brand-cream">
              Crispy.
            </span>
            <span className="block text-display-xl text-brand-cream">
              Bold.
            </span>
            <span className="block text-display-xl text-brand-red">
              Unforgettable.
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-brand-muted max-w-xl mb-10 leading-relaxed animate-slide-up"
            style={{ animationDelay: "0.15s" }}>
            Freshly fried chicken, crafted with authentic Chennai flavours.
            Golden crunch in every bite.
          </p>

          {/* Info chips */}
          <div className="flex flex-wrap items-center gap-4 mb-10 animate-slide-up"
            style={{ animationDelay: "0.25s" }}>
            <div className="flex items-center gap-2 text-sm text-brand-muted">
              <MapPin size={15} className="text-brand-red" />
              <span>Chennai</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-brand-subtle" />
            <div className="flex items-center gap-2 text-sm text-brand-muted">
              <Clock size={15} className="text-brand-red" />
              <span>{business.hours.display}</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-brand-subtle" />
            <span className="text-sm text-brand-muted">{business.priceRange}</span>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 animate-slide-up"
            style={{ animationDelay: "0.35s" }}>
            <a
              href="#menu"
              className="group px-8 py-4 bg-brand-red hover:bg-brand-red-light text-white font-display font-semibold text-base uppercase tracking-wider rounded-sm transition-all duration-300 hover:shadow-xl hover:shadow-brand-red/25 flex items-center gap-2"
            >
              Explore Menu
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href={business.links.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-white/20 hover:border-white/40 text-brand-cream font-display font-medium text-base uppercase tracking-wider rounded-sm transition-all duration-300 hover:bg-white/5"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
        <div className="w-5 h-8 border-2 border-brand-cream/30 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-brand-cream/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
