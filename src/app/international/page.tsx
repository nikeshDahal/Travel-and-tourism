"use client";

import { useState, useMemo } from "react";
import { getInternationalTours } from "@/data/tours";
import { Search } from "lucide-react";
import TourCard from "@/components/TourCard";

export default function InternationalToursPage() {
  const [filterPrice, setFilterPrice] = useState(3000);
  const internationalTours = getInternationalTours();

  const filteredTours = useMemo(() => {
    return internationalTours.filter((t) => t.price <= filterPrice);
  }, [filterPrice]);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            International Packages
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our carefully curated selection of international tours
            designed for every type of traveler.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-10 flex flex-col md:flex-row gap-6 items-center border border-gray-100">
          <div className="w-full md:w-auto flex-grow">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search destinations..."
                className="pl-10 w-full border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 py-2"
              />
            </div>
          </div>
          <div className="w-full md:w-auto flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
              Max Price: ${filterPrice}
            </span>
            <input
              type="range"
              min="100"
              max="3000"
              value={filterPrice}
              onChange={(e) => setFilterPrice(parseInt(e.target.value))}
              className="w-full md:w-48 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        </div>

        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500">
              No tours found matching your criteria.
            </p>
            <button
              onClick={() => setFilterPrice(3000)}
              className="mt-4 text-blue-600 font-medium hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
