export type Idea = {
  id: string;
  title: string;
  city: "Tokyo" | "Kyoto" | "Osaka";
  category: "food" | "activity" | "hotel";
  priceRange?: string;
  notes?: string;
  votes: number;
};

export const ideas: Idea[] = [
  {
    id: "ichiran",
    title: "Ichiran Ramen",
    city: "Tokyo",
    category: "food",
    priceRange: "¥1,000-1,500 ($6-10)",
    notes: "Famous solo ramen booths",
    votes: 3,
  },
  {
    id: "uobei",
    title: "Uobei Shibuya",
    city: "Tokyo",
    category: "food",
    priceRange: "¥2,000-3,000 ($12-18)",
    notes: "High-quality conveyor belt sushi, great value",
    votes: 2,
  },
  {
    id: "gyukatsu",
    title: "Gyukatsu Motomura",
    city: "Tokyo",
    category: "food",
    notes: "Breaded rare beef cutlet, personal grill",
    votes: 4,
  },
  {
    id: "tsukiji",
    title: "Tsukiji Outer Market",
    city: "Tokyo",
    category: "food",
    notes: "Fresh sushi, wagyu skewers, tuna bowls, matcha desserts",
    votes: 3,
  },
  {
    id: "kichi-kichi",
    title: "Kichi Kichi Omurice",
    city: "Kyoto",
    category: "food",
    notes: "Famous fluffy omelet — reservations sell out fast",
    votes: 5,
  },
  {
    id: "men-ya",
    title: "Men-ya Inoichi",
    city: "Kyoto",
    category: "food",
    priceRange: "under ¥1,500",
    notes: "Michelin-recognized ramen",
    votes: 2,
  },
  {
    id: "nishiki",
    title: "Nishiki Market",
    city: "Kyoto",
    category: "food",
    notes: "Wagyu skewers, seafood, mochi, matcha ice cream, sweets",
    votes: 2,
  },
  {
    id: "mizuno",
    title: "Mizuno",
    city: "Osaka",
    category: "food",
    notes: "Famous okonomiyaki — Michelin Guide recommended",
    votes: 3,
  },
  {
    id: "kushikatsu",
    title: "Kushikatsu Daruma",
    city: "Osaka",
    category: "food",
    notes: "Deep-fried skewers, Osaka specialty",
    votes: 2,
  },
  {
    id: "takoyaki-wanaka",
    title: "Takoyaki Wanaka",
    city: "Osaka",
    category: "food",
    notes: "Best takoyaki in Dotonbori",
    votes: 3,
  },
  {
    id: "rikuro",
    title: "Rikuro Ojisan",
    city: "Osaka",
    category: "food",
    notes: "Famous fluffy Japanese cheesecake",
    votes: 4,
  },
];
