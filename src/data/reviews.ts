export interface Review {
  id: number;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Aarav Sharma",
    location: "India",
    text: "The Everest trek was life-changing. The team took care of everything seamlessly.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    location: "UK",
    text: "Loved the Chitwan safari! Seeing a rhino in the wild was amazing. Highly recommend.",
    rating: 5,
  },
  {
    id: 3,
    name: "Priya KC",
    location: "Kathmandu",
    text: "Our family trip to Thailand was perfectly organized. Great hotels and guides.",
    rating: 4,
  },
];
