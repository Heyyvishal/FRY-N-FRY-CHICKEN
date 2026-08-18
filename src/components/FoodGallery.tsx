"use client";

import { images } from "@/data/images";
import Image from "next/image";

const galleryItems = [
  { key: "gallery1", alt: "Crispy fried chicken", span: "sm:col-span-1 sm:row-span-2" },
  { key: "gallery2", alt: "Chicken wings", span: "sm:col-span-1" },
  { key: "gallery3", alt: "Golden chicken tenders", span: "sm:col-span-1" },
  { key: "gallery4", alt: "Whole fried chicken", span: "sm:col-span-1 sm:row-span-2" },
  { key: "gallery5", alt: "Hot wings platter", span: "sm:col-span-1" },
  { key: "gallery6", alt: "Chicken curry with rice", span: "sm:col-span-1" },
];

export default function FoodGallery() {
  return (
    <section className="relative section-spacing overflow-hidden">
      <div className="absolute inset-0 bg-brand-black" />

      <div className="relative z-10 section-padding-lg">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="heading-accent mx-auto" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-red mb-4 font-display">
            Food Gallery
          </p>
          <h2 className="font-display font-bold text-display-lg uppercase text-brand-cream">
            Feast Your
            <span className="text-brand-red"> Eyes</span>
          </h2>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[240px]">
          {galleryItems.map((item) => {
            const imgSrc = images.page[item.key as keyof typeof images.page];
            return (
              <div
                key={item.key}
                className={`group relative overflow-hidden rounded-sm ${item.span}`}
              >
                <Image
                  src={imgSrc}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-brand-red/0 group-hover:bg-brand-red/20 transition-colors duration-500" />
                {/* Border on hover */}
                <div className="absolute inset-0 border-0 border-brand-red/0 group-hover:border-2 group-hover:border-brand-red/40 transition-all duration-500 rounded-sm" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
