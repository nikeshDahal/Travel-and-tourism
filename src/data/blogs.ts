export interface Blog {
  id: number;
  title: string;
  date: string;
  category: string;
  image: string;
  slug: string;
}

export const BLOGS: Blog[] = [
  {
    id: 1,
    title: "Best Time to Trek Everest Base Camp",
    date: "Oct 12, 2025",
    category: "Trekking",
    image:
      "https://images.unsplash.com/photo-1533130061792-649d45df8c2d?auto=format&fit=crop&q=80&w=600",
    slug: "best-time-everest-trek",
  },
  {
    id: 2,
    title: "5 Hidden Gems in Bali You Must Visit",
    date: "Sep 28, 2025",
    category: "Travel Tips",
    image:
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&q=80&w=600",
    slug: "hidden-gems-bali",
  },
  {
    id: 3,
    title: "Packing List for Nepal: Winter Edition",
    date: "Sep 15, 2025",
    category: "Guides",
    image:
      "https://images.unsplash.com/photo-1626264104257-231362086e10?auto=format&fit=crop&q=80&w=600",
    slug: "packing-list-nepal-winter",
  },
];
