import Hero from "@/components/Hero";
import TourCard from "@/components/TourCard";
import BlogList from "@/components/BlogList";
import { TOURS } from "@/data/tours";
import { BLOGS } from "@/data/blogs";
import { Globe, Users, Shield, Star, ArrowRight, Mountain } from "lucide-react";

export default function Home() {
  const popularTours = TOURS.slice(0, 3);

  return (
    <main>
      {/* Hero Section */}
      <Hero domesticHref="/domestic" internationalHref="/international" />

      {/* Features/Trust Section */}
      <div className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="p-4">
            <Globe className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h4 className="font-bold">Diverse Destinations</h4>
            <p className="text-sm text-gray-500">Nepal & International</p>
          </div>
          <div className="p-4">
            <Users className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h4 className="font-bold">Expert Guides</h4>
            <p className="text-sm text-gray-500">Local & Experienced</p>
          </div>
          <div className="p-4">
            <Shield className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h4 className="font-bold">Safe Travel</h4>
            <p className="text-sm text-gray-500">100% Secure Booking</p>
          </div>
          <div className="p-4">
            <Star className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h4 className="font-bold">Top Rated</h4>
            <p className="text-sm text-gray-500">4.9/5 Average Rating</p>
          </div>
        </div>
      </div>

      {/* Popular Tours Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">
                Popular Packages
              </h2>
              <p className="text-gray-600 mt-2">
                Best selling tours from Nepal and around the world.
              </p>
            </div>
            <a
              href="/domestic"
              className="hidden sm:flex text-blue-600 font-bold items-center hover:underline"
            >
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </div>

      {/* Testimonial Banner */}
      <div className="py-20 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
          <Mountain className="h-96 w-96" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <Star className="h-10 w-10 text-yellow-400 mx-auto mb-6 fill-current" />
          <h2 className="text-3xl md:text-5xl font-bold mb-8 italic">
            "The trip of a lifetime. The attention to detail provided by
            Himalayan Horizons was unmatched."
          </h2>
          <p className="font-bold text-xl">- James Anderson, Australia</p>
          <p className="text-blue-300 text-sm">Travelled to EBC, Oct 2024</p>
        </div>
      </div>

      {/* Latest Blogs Preview */}
      <BlogList blogs={BLOGS} />
    </main>
  );
}
