// Sample brands and motion styles for the live previews on /services/motion-graphics.
// Every brand here is fictional and labelled as a sample on the page; the previews are live code, not video.

export type Visual = "plate" | "chart" | "arches" | "skyline" | "rings" | "peaks";
export type Photo = { src: string; pos?: string; alt: string; credit: string; page: string; license: string };
export type Industry = {
  id: string; label: string; name: string; bg: string; fg: string; ac: string;
  head: string; accent: string; sub: string; cta: string; done: string; page2: string; page3: string; visual: Visual;
  photo: Photo; card: [string, string];
};
export type Style = { id: string; name: string; line: string };

export const INDUSTRIES: Industry[] = [
  { id: "restaurant", label: "Restaurant", name: "Ember & Oak", bg: "#1b100b", fg: "#f6e7d6", ac: "#ff6a2b", head: "Fire-cooked, every single night.", accent: "Fire-cooked,", sub: "Wood-fired plates in the old town.", cta: "Book a table", done: "Table booked", page2: "Menu", page3: "See you at eight.", visual: "plate", photo: { src: "/work/samples/restaurant.jpg", pos: "55% 50%", alt: "baker sliding a pizza into a wood-fired oven", credit: "Øyvind Holmstad", page: "https://commons.wikimedia.org/wiki/File:Pizza_baker_woman_stone_oven_2.jpg", license: "CC BY-SA 4.0" }, card: ["Tonight", "Table for two at 7:30"] },
  { id: "saas", label: "SaaS", name: "Northbeam", bg: "#0b1220", fg: "#e7edf8", ac: "#4ade80", head: "Know where every lead comes from.", accent: "every lead", sub: "Attribution without the spreadsheets.", cta: "Start free", done: "You're in", page2: "Pricing", page3: "Live in ten minutes.", visual: "chart", photo: { src: "/work/samples/saas.jpg", pos: "50% 40%", alt: "coworking space with people at laptops", credit: "Thecommondesk", page: "https://commons.wikimedia.org/wiki/File:CM_Deep_Ellum_12122018-28_(1).jpg", license: "CC BY-SA 4.0" }, card: ["Leads this week", "Paid social leads up"] },
  { id: "fashion", label: "Fashion", name: "Maison Vale", bg: "#eee5da", fg: "#1c1714", ac: "#b0412e", head: "The autumn edit is here.", accent: "autumn", sub: "Wool, linen and quiet colour.", cta: "Shop the edit", done: "Added to bag", page2: "Lookbook", page3: "Made to last.", visual: "arches", photo: { src: "/work/samples/fashion.jpg", pos: "45% 55%", alt: "tailor's shears and tape measure on a cutting table", credit: "Wolfgang Sauber", page: "https://commons.wikimedia.org/wiki/File:Tailor%C2%B4s_shop_-_Werkstatt_2.jpg", license: "CC BY-SA 3.0" }, card: ["New in", "Wool overcoat, charcoal"] },
  { id: "realestate", label: "Real estate", name: "Harbor Point", bg: "#0f1d1a", fg: "#edf3ef", ac: "#d9b46a", head: "Homes above the harbour.", accent: "harbour.", sub: "Twelve floors, every view different.", cta: "Book a viewing", done: "Viewing booked", page2: "Listings", page3: "Move in by spring.", visual: "skyline", photo: { src: "/work/samples/realestate.jpg", pos: "35% 50%", alt: "harbour warehouses lit at dusk, reflected in still water", credit: "Saffron Blaze", page: "https://commons.wikimedia.org/wiki/File:Gloucester_Docks_at_Night.jpeg", license: "CC BY-SA 3.0" }, card: ["Floor 9", "Two bed, harbour view"] },
  { id: "fitness", label: "Fitness", name: "Pulse Lab", bg: "#0e0e0e", fg: "#f2f2ee", ac: "#d6ff3a", head: "Train like you mean it.", accent: "mean it.", sub: "Small classes, real coaches.", cta: "Try a class", done: "Spot saved", page2: "Classes", page3: "See you at 6am.", visual: "rings", photo: { src: "/work/samples/fitness.jpg", pos: "50% 50%", alt: "a pile of coloured dumbbells on a gym rack", credit: "Ser Amantio di Nicolao", page: "https://commons.wikimedia.org/wiki/File:Colorful_pile_of_dumbbells_at_the_gym.jpg", license: "CC BY-SA 4.0" }, card: ["6:00 am", "Strength, 4 spots left"] },
  { id: "travel", label: "Travel", name: "Far Above", bg: "#0f2238", fg: "#f1f5f9", ac: "#ffb347", head: "See the sky properly.", accent: "properly.", sub: "Small-group stargazing trips in the Alps.", cta: "Plan a trip", done: "Trip saved", page2: "Trips", page3: "Pack something warm.", visual: "peaks", photo: { src: "/work/samples/travel.jpg", pos: "50% 30%", alt: "the Milky Way over a mountain lake at night", credit: "Giles Laurent", page: "https://commons.wikimedia.org/wiki/File:036_Milky_Way_during_Perseids_seen_from_Oeschinensee_with_water_reflections_Photo_by_Giles_Laurent.jpg", license: "CC BY-SA 4.0" }, card: ["Next departure", "Oeschinensee, August"] },
];

// The techniques Awwwards tags motion sites with, each with a live demo style.
export const STYLES: Style[] = [
  { id: "kinetic", name: "Kinetic type", line: "Headlines that rise, react and rearrange." },
  { id: "parallax", name: "Parallax depth", line: "Layers that drift with the cursor." },
  { id: "3d", name: "3D and WebGL", line: "Objects people can turn and explore." },
  { id: "scroll", name: "Scroll storytelling", line: "Your story told one scroll at a time." },
  { id: "transition", name: "Page transitions", line: "Pages that hand off instead of reloading." },
  { id: "micro", name: "Micro-interactions", line: "Buttons and forms that answer back." },
  { id: "gallery", name: "Galleries and horizontal scroll", line: "Products and work on an endless track." },
  { id: "loader", name: "Loaders and intros", line: "A first second people remember." },
];

// Hero reel: one industry per style, so the first screen already shows range.
export const REEL: [string, string][] = [
  ["fashion", "transition"], ["saas", "micro"], ["realestate", "3d"], ["travel", "parallax"],
  ["restaurant", "kinetic"], ["fitness", "scroll"], ["fashion", "gallery"], ["saas", "loader"],
];

export const PHOTO_CREDITS = INDUSTRIES.map((i) => i.photo);
