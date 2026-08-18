import { business } from "@/data/business";
import { navigation } from "@/data/navigation";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-brand-charcoal border-t border-white/5">
      <div className="section-padding-lg py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 bg-brand-red rounded-sm flex items-center justify-center">
                <span className="font-display text-white text-lg font-bold leading-none">
                  F
                </span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold tracking-wider text-brand-cream uppercase">
                  Fry N Fry
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-brand-muted font-medium">
                  Chicken
                </span>
              </div>
            </div>
            <p className="text-brand-muted text-sm leading-relaxed max-w-sm mb-6">
              Authentic crispy fried chicken in Chennai. Freshly fried,
              golden perfection — every single time.
            </p>
            <div className="flex items-center gap-2 text-sm text-brand-muted">
              <div className="flex items-center gap-1">
                <span className="text-brand-red font-semibold">{business.rating}</span>
                <span>/ 5</span>
              </div>
              <span className="text-brand-subtle">·</span>
              <span>{business.reviewCount} Google Reviews</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-cream mb-5">
              Navigate
            </h4>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-brand-muted hover:text-brand-red transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-cream mb-5">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-brand-muted">
              <li>{business.address.street}</li>
              <li>{business.address.area}</li>
              <li>
                {business.address.city}, {business.address.state}{" "}
                {business.address.pincode}
              </li>
              <li className="pt-2">
                <a
                  href={`tel:${business.phone.international.replace(/\s/g, "")}`}
                  className="hover:text-brand-red transition-colors duration-300"
                >
                  {business.phone.display}
                </a>
              </li>
              <li>{business.hours.display}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-subtle">
            © {currentYear} {business.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={business.links.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-brand-subtle hover:text-brand-red transition-colors duration-300 uppercase tracking-wider"
            >
              Google Reviews
            </a>
            <a
              href={business.links.zomato}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-brand-subtle hover:text-brand-red transition-colors duration-300 uppercase tracking-wider"
            >
              Zomato
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
