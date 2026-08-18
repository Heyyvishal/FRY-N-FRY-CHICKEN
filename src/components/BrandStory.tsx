"use client";

import { business } from "@/data/business";
import { images } from "@/data/images";
import Image from "next/image";

export default function BrandStory() {
  return (
    <section id="about" className="relative section-spacing overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 bg-brand-charcoal" />

      <div className="relative z-10 section-padding-lg">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <span className="heading-accent" />
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-red mb-4 font-display">
              Our Story
            </p>
            <h2 className="font-display font-bold text-display-lg uppercase text-brand-cream mb-8">
              The Art of
              <br />
              <span className="text-brand-red">Fried Chicken</span>
            </h2>
            <p className="text-brand-muted text-lg leading-relaxed mb-6">
              {business.description}
            </p>
            <p className="text-brand-muted leading-relaxed">
              From our kitchen to your hands — every piece is fried fresh,
              ensuring that signature crunch and golden perfection that defines
              the Fry N Fry experience.
            </p>

            {/* Stats */}
            <div className="flex gap-10 mt-10 pt-10 border-t border-white/10">
              <div>
                <div className="font-display text-3xl font-bold text-brand-cream">
                  {business.rating}
                </div>
                <div className="text-sm text-brand-muted mt-1">Google Rating</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-brand-cream">
                  {business.reviewCount}+
                </div>
                <div className="text-sm text-brand-muted mt-1">Happy Customers</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-brand-cream">
                  8
                </div>
                <div className="text-sm text-brand-muted mt-1">Menu Items</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src={images.page.brand}
                alt="Fry N Fry Chicken — freshly fried chicken"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={80}
              />
              {/* Accent overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/40 via-transparent to-transparent" />
            </div>
            {/* Decorative border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-brand-red/20 rounded-sm -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
