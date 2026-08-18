"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { business } from "@/data/business";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const whatsappUrl = `https://wa.me/${business.phone.whatsapp}?text=${encodeURIComponent(business.whatsappMessage)}`;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-brand-black/95 backdrop-blur-md border-b border-white/5 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="section-padding flex items-center justify-between">
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-10 h-10 bg-brand-red rounded-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <span className="font-display text-white text-lg font-bold leading-none">
                  F
                </span>
              </div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-semibold tracking-wider text-brand-cream uppercase">
                Fry N Fry
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-brand-muted font-medium">
                Chicken
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-brand-muted hover:text-brand-cream transition-colors duration-300 tracking-wide uppercase"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-brand-red hover:bg-brand-red-light text-white text-sm font-semibold tracking-wide uppercase rounded-sm transition-all duration-300 hover:shadow-lg hover:shadow-brand-red/25"
            >
              Order / Enquire
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden relative z-50 p-2 text-brand-cream"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-brand-black/98 backdrop-blur-lg transition-all duration-500 lg:hidden ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navigation.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-3xl font-display font-semibold text-brand-cream hover:text-brand-red transition-colors duration-300 uppercase tracking-wider"
              style={{
                transitionDelay: isOpen ? `${index * 75}ms` : "0ms",
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? "translateY(0)" : "translateY(20px)",
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="mt-4 px-8 py-3 bg-brand-red text-white font-semibold tracking-wide uppercase rounded-sm text-lg transition-all duration-300"
          >
            Order / Enquire
          </a>
        </div>
      </div>
    </>
  );
}
