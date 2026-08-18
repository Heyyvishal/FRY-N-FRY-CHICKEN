/*
  ============================================================
  IMAGE CENTRALIZATION
  ============================================================
  
  Replace the placeholder URLs below with actual Fry N Fry
  Chicken photos. Keep the same keys — components reference
  these keys, never the URLs directly.
  
  For menu items, replace values in the `menu` object.
  For page sections, replace values in the `page` object.
  
  Recommended sizes:
  - Hero:        1600×900 or larger, landscape
  - Menu cards:  800×600, landscape
  - Gallery:     800×800 (square) or 800×600 (landscape)
  - Brand:       800×600
  - Offer:       1200×600
  ============================================================
*/

export const images = {
  menu: {
    menuFriedChicken:
      "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800&h=600&fit=crop&q=80",
    menuWings:
      "https://images.unsplash.com/photo-1608039829572-9b5bba1ee183?w=800&h=600&fit=crop&q=80",
    menuTenders:
      "https://images.unsplash.com/photo-1562967914-608f82629710?w=800&h=600&fit=crop&q=80",
    menuWholeChicken:
      "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&h=600&fit=crop&q=80",
    menuLegs:
      "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800&h=600&fit=crop&q=80&crop=bottom",
    menuHotWings:
      "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=800&h=600&fit=crop&q=80",
    menuGheeRice:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&h=600&fit=crop&q=80",
    menuCurry:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop&q=80",
  } as Record<string, string>,

  page: {
    hero:
      "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=1600&h=900&fit=crop&q=80",
    brand:
      "https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=800&h=600&fit=crop&q=80",
    offer:
      "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=1200&h=600&fit=crop&q=80",
    gallery1:
      "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800&h=800&fit=crop&q=80",
    gallery2:
      "https://images.unsplash.com/photo-1608039829572-9b5bba1ee183?w=800&h=600&fit=crop&q=80",
    gallery3:
      "https://images.unsplash.com/photo-1562967914-608f82629710?w=800&h=800&fit=crop&q=80",
    gallery4:
      "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&h=600&fit=crop&q=80",
    gallery5:
      "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=800&h=800&fit=crop&q=80",
    gallery6:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop&q=80",
  } as Record<string, string>,
} as const;
