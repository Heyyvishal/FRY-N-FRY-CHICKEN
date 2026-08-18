export const business = {
  name: "Fry N Fry Chicken",
  shortName: "Fry N Fry",
  tagline: "Crispy. Bold. Unforgettable.",
  category: "Fried Chicken Takeaway",
  location: "Chennai",
  rating: 4.9,
  reviewCount: 83,
  priceRange: "₹1–200 per person",
  address: {
    full: "Metro Junction, 8th Ave, Zaffarkhanpet, Towards Ashok Nagar, Chennai, Greater Chennai, Tamil Nadu 600083",
    street: "Metro Junction, 8th Ave",
    area: "Zaffarkhanpet, Towards Ashok Nagar",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600083",
  },
  phone: {
    display: "097910 70607",
    international: "+91 97910 70607",
    whatsapp: "919791070607",
  },
  hours: {
    status: "Open",
    closesAt: "2 AM",
    display: "Open · Closes 2 AM",
  },
  description:
    "Indulge in the authentic flavors of Chennai with Fry N Fry Chicken. Experience the crispy crunch and golden perfection of our freshly fried chicken, crafted with traditional techniques. Our diverse menu features whole chicken, wings, and tenders.",
  offer: {
    title: "BUY 2 FRIED LEGS",
    subtitle: "GET 1 HOT WINGS FREE",
  },
  whatsappMessage:
    "Hi Fry N Fry Chicken, I found you online and would like to know more about your menu.",
  links: {
    directions:
      "https://www.google.com/maps/search/Fry+N+Fry+Chicken+Metro+Junction+8th+Ave+Zaffarkhanpet+Ashok+Nagar+Chennai+600083",
    googleReviews:
      "https://www.google.com/maps/search/Fry+N+Fry+Chicken+Metro+Junction+8th+Ave+Zaffarkhanpet+Ashok+Nagar+Chennai+600083",
    zomato: "#", // TODO: Replace with actual Zomato listing URL when available
  },
} as const;
