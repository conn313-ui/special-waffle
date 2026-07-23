export type ItineraryItem = {
  title: string;
  notes?: string;
};

export type ItineraryDay = {
  day: number;
  city: string;
  summary: string;
  items: ItineraryItem[];
};

export const itinerary: ItineraryDay[] = [
  {
    day: 1,
    city: "Tokyo",
    summary: "Land + settle in",
    items: [
      { title: "Land in Tokyo" },
      { title: "Check into Airbnb" },
      { title: "Explore the neighborhood" },
      { title: "Dinner + conbini run" },
    ],
  },
  {
    day: 2,
    city: "Tokyo",
    summary: "Shibuya & Harajuku",
    items: [
      { title: "Shibuya Crossing" },
      { title: "Hachiko Statue" },
      { title: "Meiji Shrine" },
      { title: "Harajuku" },
      { title: "Shibuya Sky at sunset", notes: "Sunset slots sell out first — book ahead" },
    ],
  },
  {
    day: 3,
    city: "Tokyo",
    summary: "Akihabara & games",
    items: [
      { title: "Akihabara" },
      { title: "Pokemon Center" },
      { title: "Arcades" },
      { title: "teamLab Planets", notes: "Sells out — book 3-4 months ahead" },
      { title: "Late-night karaoke" },
    ],
  },
  {
    day: 4,
    city: "Tokyo",
    summary: "Tokyo DisneySea",
    items: [{ title: "Tokyo DisneySea (full day)" }],
  },
  {
    day: 5,
    city: "Tokyo",
    summary: "Tsukiji, Ginza & Tower",
    items: [
      { title: "Tsukiji Outer Market", notes: "Sushi, wagyu skewers, tuna bowls, matcha desserts" },
      { title: "Ginza" },
      { title: "Tokyo Tower" },
      { title: "Golden Gai nightlife" },
    ],
  },
  {
    day: 6,
    city: "Kyoto",
    summary: "Arrive + Fushimi Inari",
    items: [
      { title: "Shinkansen to Kyoto", notes: "~2h15m from Tokyo" },
      { title: "Check into hotel" },
      { title: "Fushimi Inari Shrine" },
      { title: "Gion" },
    ],
  },
  {
    day: 7,
    city: "Kyoto",
    summary: "Bamboo Forest & Kinkaku-ji",
    items: [
      { title: "Bamboo Forest" },
      { title: "Monkey Park" },
      { title: "Kinkaku-ji" },
      { title: "Tea ceremony", notes: "Book 3-4 months ahead" },
    ],
  },
  {
    day: 8,
    city: "Kyoto",
    summary: "Markets & alleys",
    items: [
      { title: "Nishiki Market", notes: "Wagyu skewers, seafood, mochi, matcha ice cream" },
      { title: "Philosopher's Path" },
      { title: "Pontocho Alley" },
    ],
  },
  {
    day: 9,
    city: "Nara",
    summary: "Day trip from Kyoto",
    items: [
      { title: "Deer Park" },
      { title: "Todai-ji Temple" },
      { title: "Mochi shops" },
      { title: "Return to Kyoto" },
    ],
  },
  {
    day: 10,
    city: "Osaka",
    summary: "Castle & Dotonbori",
    items: [
      { title: "Osaka Castle" },
      { title: "Kuromon Market" },
      { title: "Dotonbori" },
    ],
  },
  {
    day: 11,
    city: "Osaka",
    summary: "Universal Studios Japan",
    items: [
      { title: "Universal Studios Japan", notes: "Book Express Passes 3-4 months ahead" },
      { title: "Super Nintendo World" },
    ],
  },
  {
    day: 12,
    city: "Hakone",
    summary: "Mt. Fuji & onsen",
    items: [
      { title: "Travel to Hakone" },
      { title: "Lake Ashi cruise" },
      { title: "Ropeway" },
      { title: "Ryokan stay" },
      { title: "Private onsen" },
      { title: "Kaiseki dinner" },
    ],
  },
  {
    day: 13,
    city: "Tokyo",
    summary: "Free day / shopping",
    items: [
      { title: "Shibuya" },
      { title: "Don Quijote" },
      { title: "Uniqlo" },
      { title: "Pokemon Center" },
      { title: "Last-minute souvenirs" },
    ],
  },
  {
    day: 14,
    city: "Tokyo",
    summary: "Fly home",
    items: [
      { title: "Breakfast" },
      { title: "Check out" },
      { title: "Train to Narita (NRT) or Haneda (HND)" },
      { title: "Fly home" },
    ],
  },
];
