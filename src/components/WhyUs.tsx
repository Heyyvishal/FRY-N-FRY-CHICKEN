"use client";

import { Flame, Sparkles, Leaf, UtensilsCrossed } from "lucide-react";

const features = [
  {
    icon: Flame,
    title: "Freshly Fried",
    description:
      "Every piece is fried fresh to order, ensuring maximum crunch and flavour in every bite.",
  },
  {
    icon: Sparkles,
    title: "Crispy & Golden",
    description:
      "Signature golden-brown crust that delivers the satisfying crunch our customers love.",
  },
  {
    icon: Leaf,
    title: "Authentic Chennai Flavours",
    description:
      "Traditional techniques and bold seasonings rooted in the vibrant food culture of Chennai.",
  },
  {
    icon: UtensilsCrossed,
    title: "Chicken Specialists",
    description:
      "From whole chicken to wings, legs, and tenders — we focus on what we do best.",
  },
];

export default function WhyUs() {
  return (
    <section className="relative section-spacing overflow-hidden">
      <div className="absolute inset-0 bg-brand-charcoal" />

      <div className="relative z-10 section-padding-lg">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="heading-accent mx-auto" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-red mb-4 font-display">
            Why Fry N Fry
          </p>
          <h2 className="font-display font-bold text-display-lg uppercase text-brand-cream">
            Built Different
          </h2>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative p-8 bg-brand-card/50 border border-white/5 rounded-sm transition-all duration-500 hover:border-brand-red/20 hover:bg-brand-card"
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-brand-red/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-brand-red/20 transition-colors duration-300">
                  <Icon size={22} className="text-brand-red" />
                </div>

                {/* Content */}
                <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-brand-cream mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover accent */}
                <div className="absolute top-0 left-0 w-0 h-0.5 bg-brand-red transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
