export interface MenuItem {
  id: number;
  name: string;
  category: string;
  description: string;
  imageKey: string;
}

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Fried Chicken",
    category: "Signature",
    description: "Golden, crispy perfection — our signature fried chicken freshly made to order.",
    imageKey: "menuFriedChicken",
  },
  {
    id: 2,
    name: "Chicken Wings",
    category: "Popular",
    description: "Crispy, flavourful wings that keep you coming back for more.",
    imageKey: "menuWings",
  },
  {
    id: 3,
    name: "Chicken Tenders",
    category: "Classic",
    description: "Tender, juicy chicken strips with a satisfying golden crunch.",
    imageKey: "menuTenders",
  },
  {
    id: 4,
    name: "Whole Chicken",
    category: "Feast",
    description: "A whole fried chicken — perfect for sharing with family and friends.",
    imageKey: "menuWholeChicken",
  },
  {
    id: 5,
    name: "Fried Chicken Legs",
    category: "Bestseller",
    description: "Juicy chicken legs fried to crispy, golden-brown perfection.",
    imageKey: "menuLegs",
  },
  {
    id: 6,
    name: "Hot Wings",
    category: "Spicy",
    description: "Bold, fiery wings for those who like their chicken with real heat.",
    imageKey: "menuHotWings",
  },
  {
    id: 7,
    name: "Ghee Rice",
    category: "Sides",
    description: "Aromatic rice cooked in rich ghee — the perfect companion to our chicken.",
    imageKey: "menuGheeRice",
  },
  {
    id: 8,
    name: "Chicken Curry",
    category: "Classic",
    description: "Flavourful, slow-simmered chicken curry with authentic Chennai taste.",
    imageKey: "menuCurry",
  },
];
