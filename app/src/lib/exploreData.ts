export type ExploreSpot = {
  title: string;
  city: string;
  description: string;
  tag?: string;
};

export const ANIME_SPOTS: ExploreSpot[] = [
  {
    title: "Akihabara",
    city: "Tokyo",
    description:
      "Tokyo's electronics-and-otaku district — multi-floor anime/game stores, arcades, maid cafes, figure shops. Already on Day 3, but it's easy to lose a whole afternoon here.",
    tag: "Must-see",
  },
  {
    title: "Mandarake Complex, Akihabara",
    city: "Tokyo",
    description:
      "8 floors of used manga, anime cels, retro toys, and collectibles. One of the best-known secondhand otaku shops in the country.",
  },
  {
    title: "Nakano Broadway",
    city: "Tokyo",
    description:
      "A retro shopping arcade packed with vintage manga, rare figures, and collector shops — less touristy than Akihabara, more of a local otaku institution.",
  },
  {
    title: "Otome Road, Ikebukuro",
    city: "Tokyo",
    description:
      "The female-fandom counterpart to Akihabara — anime cafes, otome game shops, and Animate's flagship store nearby.",
  },
  {
    title: "Ghibli Museum, Mitaka",
    city: "Tokyo",
    description:
      "Already on your booking checklist — sells out almost immediately, so lock in tickets early. A whimsical, only-in-Japan Studio Ghibli experience.",
    tag: "Book ahead",
  },
  {
    title: "Pokémon Center",
    city: "Tokyo",
    description: "Already on Day 3 — official Pokémon merch, exclusive plushies, photo spots.",
  },
  {
    title: "Kyoto International Manga Museum",
    city: "Kyoto",
    description:
      "A former elementary school turned manga library/museum — tens of thousands of volumes you can actually sit and read, plus manga-history exhibits.",
  },
  {
    title: "Den Den Town (Nipponbashi)",
    city: "Osaka",
    description:
      "Osaka's answer to Akihabara — anime, retro games, and figure shops spread along a long shopping street, with a more laid-back vibe.",
  },
  {
    title: "Super Nintendo World, USJ",
    city: "Osaka",
    description:
      "Already on Day 11 — a fully-built Mario Kart-world theme park zone inside Universal Studios Japan.",
  },
];

export const NIGHTLIFE_SPOTS: ExploreSpot[] = [
  {
    title: "Golden Gai",
    city: "Tokyo",
    description:
      "Already on Day 5 — a tiny maze of 200+ micro-bars in Shinjuku, most seating under 10 people, each with its own theme and regulars.",
    tag: "Already planned",
  },
  {
    title: "Omoide Yokocho",
    city: "Tokyo",
    description:
      "Also called 'Piss Alley' — narrow smoky lanes of tiny yakitori stalls right by Shinjuku Station. Order skewers, stand at the counter, talk to strangers.",
  },
  {
    title: "Shibuya nightlife",
    city: "Tokyo",
    description:
      "Clubs, izakayas, and karaoke boxes radiating out from the Crossing — Womb and Sound Museum Vision are well-known clubs if anyone wants to dance.",
  },
  {
    title: "Shinjuku Ni-chome",
    city: "Tokyo",
    description:
      "Tokyo's LGBTQ+ nightlife district — one of the highest densities of queer bars in the world, tucked into a few blocks east of Shinjuku Station. Welcoming and fun even just to wander.",
  },
  {
    title: "Karaoke (Big Echo / Karaoke Kan)",
    city: "Tokyo",
    description:
      "Private room karaoke is a Tokyo classic — the Shibuya Karaoke Kan is the one from Lost in Translation. Cheaper late at night.",
  },
  {
    title: "Pontocho Alley",
    city: "Kyoto",
    description:
      "Already on Day 8 — a narrow lantern-lit alley along the river with everything from traditional teahouses to modern cocktail bars.",
    tag: "Already planned",
  },
  {
    title: "Gion after dark",
    city: "Kyoto",
    description:
      "Already on Day 6 — Kyoto's geisha district; quieter and more atmospheric at night. A few exclusive bars, but great for a slow wander either way.",
    tag: "Already planned",
  },
  {
    title: "Dotonbori",
    city: "Osaka",
    description:
      "Already on Day 10 — neon signs, canal-side bars, and Osaka's best late-night street food. The city's nightlife center.",
    tag: "Already planned",
  },
  {
    title: "Namba / Shinsaibashi bar-hopping",
    city: "Osaka",
    description:
      "The blocks just off Dotonbori are dense with small bars and standing izakayas — good for a low-key crawl after dinner.",
  },
];
