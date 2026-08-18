"use client";

import { business } from "@/data/business";
import { MapPin, Phone, Clock } from "lucide-react";

export default function VisitUs() {
  const whatsappUrl = `https://wa.me/${business.phone.whatsapp}?text=${encodeURIComponent(business.whatsappMessage)}`;

  return (
    <section id="visit" className="relative section-spacing overflow-hidden">
      <div className="absolute inset-0 bg-brand-black" />

      <div className="relative z-10 section-padding-lg">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="heading-accent mx-auto" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-red mb-4 font-display">
            Visit Us
          </p>
          <h2 className="font-display font-bold text-display-lg uppercase text-brand-cream">
            Find Us
            <span className="text-brand-red"> Today</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[450px] rounded-sm overflow-hidden border border-white/5">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.0!2d80.2097!3d13.0067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d5161%3A0x1!2sChennai!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(0.6) contrast(1.1) brightness(0.8)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Fry N Fry Chicken location"
              className="absolute inset-0"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-brand-cream mb-8">
              Fry N Fry Chicken
            </h3>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-brand-red/10 rounded-sm flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={18} className="text-brand-red" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-subtle mb-1.5">
                    Address
                  </p>
                  <p className="text-brand-muted leading-relaxed">
                    {business.address.street},
                    <br />
                    {business.address.area},
                    <br />
                    {business.address.city}, {business.address.state}{" "}
                    {business.address.pincode}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-brand-red/10 rounded-sm flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-brand-red" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-subtle mb-1.5">
                    Phone
                  </p>
                  <a
                    href={`tel:${business.phone.international.replace(/\s/g, "")}`}
                    className="text-brand-muted hover:text-brand-red transition-colors duration-300"
                  >
                    {business.phone.display}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-brand-red/10 rounded-sm flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-brand-red" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-subtle mb-1.5">
                    Hours
                  </p>
                  <p className="text-brand-muted">{business.hours.display}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mt-10">
              <a
                href={business.links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-brand-red hover:bg-brand-red-light text-white font-display font-semibold text-sm uppercase tracking-wider rounded-sm transition-all duration-300 hover:shadow-lg hover:shadow-brand-red/25"
              >
                Get Directions
              </a>
              <a
                href={`tel:${business.phone.international.replace(/\s/g, "")}`}
                className="px-6 py-3 border border-white/15 hover:border-white/30 text-brand-cream font-display font-medium text-sm uppercase tracking-wider rounded-sm transition-all duration-300 hover:bg-white/5"
              >
                Call Now
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-white/15 hover:border-brand-red/40 text-brand-cream font-display font-medium text-sm uppercase tracking-wider rounded-sm transition-all duration-300 hover:bg-brand-red/10"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
