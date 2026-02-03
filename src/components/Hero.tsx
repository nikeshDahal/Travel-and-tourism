"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  domesticHref?: string;
  internationalHref?: string;
}

export default function Hero({
  domesticHref = "/domestic",
  internationalHref = "/international",
}: HeroProps) {
  return (
    <div className="relative h-[90vh] flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=1800"
          alt="Himalayas Nepal"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <span className="inline-block py-1 px-3 rounded-full bg-yellow-400/20 border border-yellow-400/50 text-yellow-300 text-sm font-semibold mb-4 tracking-wider uppercase backdrop-blur-sm">
          Explore the Unexplored
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight mb-6 drop-shadow-lg leading-tight">
          Discover <span className="text-yellow-400">Nepal</span> & <br />
          Travel the <span className="text-blue-300">World</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl text-gray-200 mb-10 leading-relaxed font-light">
          From the heights of Everest to the beaches of Bali. We craft
          unforgettable journeys tailored just for you.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href={domesticHref}
            className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-blue-500/30 transition-all flex items-center justify-center"
          >
            Explore Nepal <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          <Link
            href={internationalHref}
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full font-bold text-lg transition-all"
          >
            International Packages
          </Link>
        </div>
      </div>
    </div>
  );
}
