"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Mountain } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent =
    (pathname === "/" || pathname.startsWith("/tours")) && !scrolled;
  const isSolid = !isTransparent;

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Domestic Tours", href: "/domestic" },
    { name: "Intl. Tours", href: "/international" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${isSolid ? "bg-white shadow-lg py-2" : "bg-transparent py-4"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex-shrink-0 flex items-center cursor-pointer"
          >
            <div
              className={`p-2 rounded-lg ${isSolid ? "bg-blue-600" : "bg-white/20 backdrop-blur-sm"}`}
            >
              <Mountain className="h-6 w-6 text-white" />
            </div>
            <span
              className={`ml-2 text-2xl font-bold ${isSolid ? "text-blue-900" : "text-white drop-shadow-md"}`}
            >
              Himalayan
              <span className={isSolid ? "text-blue-600" : "text-yellow-400"}>
                Horizons
              </span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-yellow-500 ${
                  pathname === link.href
                    ? "text-yellow-500 font-bold"
                    : isSolid
                      ? "text-gray-700"
                      : "text-white/90 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex">
            <Link
              href="/contact"
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-lg ${
                isSolid
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-white text-blue-900 hover:bg-yellow-400 hover:text-blue-900"
              }`}
            >
              Book a Trip
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={isSolid ? "text-gray-800" : "text-white"}
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-xl absolute w-full top-full left-0 border-t">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${
                  pathname === link.href
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="w-full mt-4 bg-blue-600 text-white px-3 py-3 rounded-md font-medium text-center block"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
