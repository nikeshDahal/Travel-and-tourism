export interface Tour {
  id: string;
  slug: string;
  title: string;
  category: "domestic" | "international";
  location: string;
  duration: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  highlights: string[];
  itinerary: Array<{ day: number; title: string }>;
}

export const TOURS: Tour[] = [
  // DOMESTIC (NEPAL)
  {
    id: "nepal-ebc",
    slug: "everest-base-camp-trek",
    title: "Everest Base Camp Trek",
    category: "domestic",
    location: "Solukhumbu, Nepal",
    duration: "14 Days",
    price: 1350,
    rating: 4.9,
    reviews: 124,
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=1000",
    description:
      "Experience the legendary trek to the base of the world's highest peak. Witness Sherpa culture, ancient monasteries, and breathtaking Himalayan panoramas.",
    highlights: [
      "Kalapatthar Viewpoint (5,545m)",
      "Namche Bazaar",
      "Tengboche Monastery",
      "Khumbu Glacier",
    ],
    itinerary: [
      { day: 1, title: "Arrival in Kathmandu" },
      { day: 2, title: "Flight to Lukla & Trek to Phakding" },
      { day: 8, title: "Reach Everest Base Camp" },
      { day: 14, title: "Departure" },
    ],
  },
  {
    id: "nepal-chitwan",
    slug: "chitwan-jungle-safari",
    title: "Chitwan Jungle Safari",
    category: "domestic",
    location: "Chitwan, Nepal",
    duration: "3 Days",
    price: 250,
    rating: 4.7,
    reviews: 85,
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&q=80&w=1000",
    description:
      "Explore the lush jungles of Chitwan National Park. Spot one-horned rhinos, Royal Bengal tigers, and exotic bird species.",
    highlights: [
      "Elephant/Jeep Safari",
      "Tharu Cultural Dance",
      "Canoeing in Rapti River",
      "Bird Watching",
    ],
    itinerary: [
      { day: 1, title: "Arrival & Village Tour" },
      { day: 2, title: "Full Day Jungle Activities" },
      { day: 3, title: "Departure" },
    ],
  },
  {
    id: "nepal-pokhara",
    slug: "pokhara-lake-city-tour",
    title: "Pokhara Lake City Tour",
    category: "domestic",
    location: "Pokhara, Nepal",
    duration: "4 Days",
    price: 300,
    rating: 4.8,
    reviews: 210,
    image:
      "https://images.unsplash.com/photo-1540206276207-35f6916c87e1?auto=format&fit=crop&q=80&w=1000",
    description:
      "Relax in the city of lakes. Enjoy boating on Phewa Lake, stunning views of Machhapuchhre, and adventure sports.",
    highlights: [
      "Phewa Lake Boating",
      "Sarangkot Sunrise",
      "World Peace Pagoda",
      "Davis Falls",
    ],
    itinerary: [
      { day: 1, title: "Drive to Pokhara" },
      { day: 2, title: "Sarangkot & City Tour" },
      { day: 3, title: "Leisure & Boating" },
      { day: 4, title: "Return to Kathmandu" },
    ],
  },
  // INTERNATIONAL
  {
    id: "intl-bali",
    slug: "bali-honeymoon-package",
    title: "Bali Honeymoon Escape",
    category: "international",
    location: "Bali, Indonesia",
    duration: "6 Days",
    price: 850,
    rating: 4.9,
    reviews: 340,
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1000",
    description:
      "A romantic getaway to the Island of Gods. Pristine beaches, lush rice terraces, and vibrant culture await.",
    highlights: [
      "Ubud Swing",
      "Nusa Penida Island",
      "Uluwatu Temple",
      "Kuta Beach Sunset",
    ],
    itinerary: [
      { day: 1, title: "Arrival in Denpasar" },
      { day: 2, title: "Ubud Tour & Swing" },
      { day: 3, title: "Nusa Penida Day Trip" },
      { day: 6, title: "Departure" },
    ],
  },
  {
    id: "intl-thailand",
    slug: "thailand-beach-bliss",
    title: "Thailand Beach Bliss",
    category: "international",
    location: "Phuket & Krabi, Thailand",
    duration: "7 Days",
    price: 700,
    rating: 4.6,
    reviews: 190,
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80&w=1000",
    description:
      "Experience the crystal clear waters of the Andaman Sea. Island hopping, snorkeling, and vibrant nightlife.",
    highlights: [
      "Phi Phi Island Tour",
      "James Bond Island",
      "Patong Nightlife",
      "Railay Beach",
    ],
    itinerary: [
      { day: 1, title: "Arrival in Phuket" },
      { day: 2, title: "Phi Phi Island Tour" },
      { day: 4, title: "Ferry to Krabi" },
      { day: 7, title: "Departure" },
    ],
  },
];

export function getTourBySlug(slug: string): Tour | undefined {
  return TOURS.find((tour) => tour.slug === slug);
}

export function getDomesticTours(): Tour[] {
  return TOURS.filter((tour) => tour.category === "domestic");
}

export function getInternationalTours(): Tour[] {
  return TOURS.filter((tour) => tour.category === "international");
}
