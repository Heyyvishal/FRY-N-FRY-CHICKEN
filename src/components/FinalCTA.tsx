"use client";

import { business } from "@/data/business";

export default function FinalCTA() {
  const whatsappUrl = `https://wa.me/${business.phone.whatsapp}?text=${encodeURIComponent(business.whatsappMessage)}`;

  return (
    <section className="relative section-spacing overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-brand-red" />
      <div className="absolute inset-0 bg-grain opacity-30" />

      <div className="relative z-10 section-padding-lg text-center">
        <h2 className="font-display font-bold uppercase text-display-lg text-white mb-4">
          Craving Crispy?
        </h2>
        <p className="text-white/80 text-lg max-w-lg mx-auto mb-10">
          Your next fried chicken fix is waiting at Fry N Fry Chicken.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-white text-brand-red font-display font-semibold text-base uppercase tracking-wider rounded-sm transition-all duration-300 hover:bg-brand-cream hover:shadow-xl"
          >
            Order on WhatsApp
          </a>
          <a
            href={business.links.directions}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border-2 border-white/40 hover:border-white text-white font-display font-medium text-base uppercase tracking-wider rounded-sm transition-all duration-300 hover:bg-white/10"
          >
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
