export type ChecklistItem = {
  id: string;
  title: string;
  notes?: string;
};

export type ChecklistGroup = {
  dueBy: string;
  items: ChecklistItem[];
};

export const checklist: ChecklistGroup[] = [
  {
    dueBy: "6+ months before",
    items: [
      { id: "flights", title: "Book flights", notes: "Zipair is cheaper even with checked bags extra" },
      { id: "tokyo-airbnb", title: "Book Tokyo Airbnb", notes: "5-person places book up fast" },
      { id: "kyoto-hotel", title: "Book Kyoto hotel" },
      { id: "osaka-hotel", title: "Book Osaka hotel" },
      { id: "hakone-hotel", title: "Book Hakone ryokan" },
    ],
  },
  {
    dueBy: "3-4 months before",
    items: [
      { id: "ghibli", title: "Ghibli Museum", notes: "Sells out almost immediately" },
      { id: "teamlab-planets", title: "teamLab Planets Tokyo" },
      { id: "teamlab-borderless", title: "teamLab Borderless" },
      { id: "usj-express", title: "Universal Studios Express Passes" },
      { id: "fuji-tour", title: "Mt. Fuji tour" },
      { id: "sushi", title: "High-end sushi reservation" },
      { id: "kobe-beef", title: "Kobe beef restaurant" },
      { id: "tea-ceremony", title: "Tea ceremony" },
    ],
  },
  {
    dueBy: "1-2 months before",
    items: [
      { id: "shinkansen", title: "Shinkansen seats", notes: "Only urgent if traveling during a holiday" },
      { id: "kimono", title: "Kimono rental" },
      { id: "popular-restaurants", title: "Popular restaurant reservations" },
      { id: "day-tours", title: "Day tours (Nara, Hiroshima, Miyajima)" },
    ],
  },
  {
    dueBy: "1-2 weeks before",
    items: [
      { id: "skytree", title: "Tokyo Skytree (optional)" },
      { id: "shibuya-sky", title: "Shibuya Sky", notes: "Sunset slots sell out first" },
      { id: "tokyo-tower", title: "Tokyo Tower" },
      { id: "osaka-aquarium", title: "Osaka Aquarium" },
      { id: "last-minute-restaurants", title: "Last-minute restaurants" },
    ],
  },
  {
    dueBy: "Before you go",
    items: [
      { id: "visa-form", title: "Fill out immigration form (Visit Japan Web)" },
      { id: "esim", title: "Get international data / e-SIM" },
      { id: "apps", title: "Download apps", notes: "Suica, Google Translate, Kuli Kuli, Stamp Quest, Smart EX, mymizu, Tabelog, Klook, Japan Travel, Airalo" },
    ],
  },
  {
    dueBy: "Packing",
    items: [
      { id: "vacuum-bags", title: "Vacuum sealed bags for big carry-on backpack" },
      { id: "cross-body", title: "Buy a cross body bag" },
    ],
  },
];
