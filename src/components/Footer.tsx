"use client";

import Link from "next/link";
import { Mountain, Facebook, Instagram } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  const handleNavigation = (path: string) => {
    // Navigation handled by Link component
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-4">
              <Mountain className="h-6 w-6 text-white mr-2" />
              <span className="text-xl font-bold">
                Himalayan<span className="text-yellow-400">Horizons</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted partner for exploring the majestic Himalayas and the
              exotic corners of the world. Registered with Nepal Tourism Board.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link href="/" className="cursor-pointer hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/domestic"
                  className="cursor-pointer hover:text-white"
                >
                  Nepal Trekking
                </Link>
              </li>
              <li>
                <Link
                  href="/international"
                  className="cursor-pointer hover:text-white"
                >
                  International Tours
                </Link>
              </li>
              <li>
                <Link href="/blog" className="cursor-pointer hover:text-white">
                  Travel Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Destinations</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Everest Region</li>
              <li>Annapurna Circuit</li>
              <li>Thailand & Bali</li>
              <li>Dubai & Singapore</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Connect</h4>
            <div className="flex space-x-4 mb-6">
              <a
                href="#"
                className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-2 rounded-full hover:bg-pink-600 transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
            <h4 className="text-lg font-bold mb-2 text-white">Subscribe</h4>
            <div className="flex">
              <input
                type="email"
                placeholder="Email"
                className="bg-gray-800 text-white text-sm px-3 py-2 rounded-l-md w-full focus:outline-none"
              />
              <button className="bg-blue-600 px-3 py-2 rounded-r-md text-sm hover:bg-blue-700">
                Go
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2024 Himalayan Horizons Pvt. Ltd. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-white cursor-pointer">
              Terms & Conditions
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
