"use client";

import { business } from "@/data/business";
import { images } from "@/data/images";
import Image from "next/image";
import { Flame } from "lucide-react";

export default function SpecialOffer() {
  const whatsappUrl = `https://wa.me/${business.phone.whatsapp}?text=${encodeURIComponent("Hi! I saw the offer — Buy 2 Fried Legs, Get 1 Hot Wings Free. I'd like to place an order.")}`;

  return (
    <section className="relative section-spacing overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src={images.page.offer}
          alt="Special offer at Fry N Fry Chicken"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-brand-black/85" />
        <div className="absolute inset-0 bg-brand-red/10" />
      </div>

      <div className="relative z-10 section-padding-lg">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-red/20 border border-brand-red/30 rounded-sm mb-8">
            <Flame size={16} className="text-brand-red" />
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-red font-display">
              Limited Time Offer
            </span>
          </div>

          {/* Offer */}
          <h2 className="font-display font-bold uppercase text-display-lg text-brand-cream mb-2">
            {business.offer.title}
          </h2>
          <h2 className="font-display font-bold uppercase text-display-lg text-brand-red mb-8">
            {business.offer.subtitle}
          </h2>

          <p className="text-brand-muted text-lg max-w-xl mx-auto mb-10">
            Grab this exclusive deal at our Chennai outlet. Fresh, crispy, and
            irresistible — only at Fry N Fry Chicken.
          </p>

          {/* CTA */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 bg-brand-red hover:bg-brand-red-light text-white font-display font-semibold text-base uppercase tracking-wider rounded-sm transition-all duration-300 hover:shadow-xl hover:shadow-brand-red/30"
          >
            Claim Offer on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
