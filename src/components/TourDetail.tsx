"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  CheckCircle,
  Star,
  MapPin,
  Clock,
  Phone,
  Shield,
} from "lucide-react";
import type { Tour } from "@/data/tours";
import { REVIEWS } from "@/data/reviews";

interface TourDetailProps {
  tour: Tour;
}

export default function TourDetail({ tour }: TourDetailProps) {
  const [activeTab, setActiveTab] = useState("overview");

  if (!tour) return null;

  return (
    <div className="animate-fade-in pt-16">
      {/* Detail Hero */}
      <div className="relative h-[60vh]">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 text-white bg-gradient-to-t from-black/80 to-transparent">
          <div className="max-w-7xl mx-auto">
            <Link
              href={
                tour.category === "domestic" ? "/domestic" : "/international"
              }
              className="text-white/80 hover:text-white flex items-center mb-4 text-sm font-semibold uppercase tracking-wider"
            >
              <ChevronRight className="h-4 w-4 rotate-180 mr-1" /> Back to Tours
            </Link>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {tour.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-sm md:text-base">
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-yellow-400 mr-2" />{" "}
                {tour.location}
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-yellow-400 mr-2" />{" "}
                {tour.duration}
              </div>
              <div className="flex items-center">
                <Star className="h-5 w-5 text-yellow-400 mr-2" /> {tour.rating}{" "}
                ({tour.reviews} reviews)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Info */}
        <div className="lg:col-span-2">
          {/* Tabs */}
          <div className="flex border-b border-gray-200 mb-8 overflow-x-auto">
            {["overview", "itinerary", "reviews"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-6 text-sm font-bold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === "overview" && (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  About this trip
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {tour.description}
                </p>
              </div>

              <div className="bg-blue-50 rounded-xl p-8 border border-blue-100">
                <h3 className="text-xl font-bold text-blue-900 mb-4">
                  Highlights
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tour.highlights.map((h, i) => (
                    <div key={i} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "itinerary" && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Daily Itinerary
              </h3>
              <div className="relative border-l-2 border-gray-200 ml-3 space-y-8 pl-8">
                {tour.itinerary.map((item, index) => (
                  <div key={index} className="relative">
                    <span className="absolute -left-[41px] top-0 h-6 w-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold ring-4 ring-white">
                      {item.day}
                    </span>
                    <h4 className="text-lg font-bold text-gray-900">
                      {item.title}
                    </h4>
                    <p className="text-gray-500 mt-1">
                      Detailed activities for day {item.day} would be described
                      here, including meals, transport, and accommodation
                      details.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Traveler Reviews
              </h3>
              {REVIEWS.map((review) => (
                <div key={review.id} className="bg-gray-50 p-6 rounded-xl">
                  <div className="flex items-center mb-3">
                    <div className="h-10 w-10 bg-blue-200 rounded-full flex items-center justify-center text-blue-700 font-bold mr-3">
                      {review.name[0]}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">
                        {review.name}
                      </div>
                      <div className="text-xs text-gray-500">
                        {review.location}
                      </div>
                    </div>
                    <div className="ml-auto flex text-yellow-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 italic">"{review.text}"</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Booking Form */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
            <div className="mb-6">
              <span className="text-sm text-gray-500">Starting from</span>
              <div className="flex items-end">
                <span className="text-3xl font-bold text-blue-900">
                  ${tour.price}
                </span>
                <span className="text-gray-500 mb-1 ml-1">/ person</span>
              </div>
            </div>

            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Booking inquiry sent! We will contact you on WhatsApp.");
              }}
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Travel Date
                </label>
                <input
                  type="date"
                  className="w-full rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 px-4 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Travelers
                </label>
                <select className="w-full rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 px-4 py-2">
                  {[1, 2, 3, 4, 5, 6, "7+"].map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </div>

              <div className="pt-4 space-y-3">
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-lg shadow-blue-500/30 flex items-center justify-center"
                >
                  Request Booking
                </button>
                <a
                  href="https://wa.me/9779800000000"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center"
                >
                  <Phone className="h-5 w-5 mr-2" /> Chat on WhatsApp
                </a>
              </div>
            </form>

            <p className="text-xs text-center text-gray-400 mt-4">
              <Shield className="h-3 w-3 inline mr-1" /> Best Price Guarantee •
              No Hidden Fees
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
