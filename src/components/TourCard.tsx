"use client";

import Link from "next/link";
import { Star, MapPin, Clock, ChevronRight } from "lucide-react";
import type { Tour } from "@/data/tours";

interface TourCardProps {
  tour: Tour;
}

export default function TourCard({ tour }: TourCardProps) {
  return (
    <Link href={`/tours/${tour.slug}`}>
      <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100 flex flex-col h-full transform hover:-translate-y-1">
        <div className="relative h-64 overflow-hidden">
          <img
            src={tour.image}
            alt={tour.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-white/90 backdrop-blur text-blue-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              {tour.category === "domestic" ? "Nepal" : "International"}
            </span>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
            <div className="flex items-center bg-black/50 backdrop-blur-sm rounded-lg px-2 py-1">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-white text-xs font-bold ml-1">
                {tour.rating}
              </span>
            </div>
          </div>
        </div>

        <div className="p-6 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center text-gray-500 text-xs font-medium uppercase tracking-wide">
              <MapPin className="h-3 w-3 mr-1" /> {tour.location}
            </div>
            <div className="flex items-center text-gray-500 text-xs font-medium">
              <Clock className="h-3 w-3 mr-1" /> {tour.duration}
            </div>
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
            {tour.title}
          </h3>

          <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
            {tour.description}
          </p>

          <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
            <div>
              <p className="text-xs text-gray-500">Starting from</p>
              <p className="text-xl font-bold text-blue-900">${tour.price}</p>
            </div>
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <ChevronRight className="h-5 w-5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
