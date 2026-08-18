"use client";

import { menuItems } from "@/data/menu";
import { images } from "@/data/images";
import Image from "next/image";

export default function SignatureMenu() {
  return (
    <section id="menu" className="relative section-spacing overflow-hidden">
      <div className="absolute inset-0 bg-brand-black" />

      <div className="relative z-10 section-padding-lg">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="heading-accent mx-auto" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-red mb-4 font-display">
            Signature Menu
          </p>
          <h2 className="font-display font-bold text-display-lg uppercase text-brand-cream">
            Taste the
            <span className="text-brand-red"> Difference</span>
          </h2>
        </div>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {menuItems.map((item) => {
            const imgSrc = images.menu[item.imageKey as keyof typeof images.menu];
            return (
              <div
                key={item.id}
                className="group relative bg-brand-card border border-white/5 rounded-sm overflow-hidden transition-all duration-500 hover:border-brand-red/30 hover:shadow-2xl hover:shadow-brand-red/5 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={imgSrc}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 via-transparent to-transparent" />
                  {/* Index */}
                  <span className="absolute top-4 left-4 font-display text-xs font-semibold tracking-widest text-brand-cream/50 uppercase">
                    {String(item.id).padStart(2, "0")}
                  </span>
                  {/* Category tag */}
                  <span className="absolute top-4 right-4 px-2.5 py-1 bg-brand-red/90 text-white text-[10px] font-bold uppercase tracking-wider rounded-sm">
                    {item.category}
                  </span>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-brand-cream group-hover:text-brand-red transition-colors duration-300">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-brand-muted leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>

                {/* Hover accent line */}
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-red transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
