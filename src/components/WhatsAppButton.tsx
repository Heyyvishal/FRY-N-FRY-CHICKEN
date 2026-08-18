"use client";

import { business } from "@/data/business";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${business.phone.whatsapp}?text=${encodeURIComponent(business.whatsappMessage)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20BA5C] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/25 transition-all duration-300 hover:scale-110 animate-pulse-glow"
    >
      <MessageCircle size={26} className="text-white" />
    </a>
  );
}
