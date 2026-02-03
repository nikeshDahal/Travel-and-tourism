"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Blog } from "@/data/blogs";

interface BlogListProps {
  blogs: Blog[];
}

export default function BlogList({ blogs }: BlogListProps) {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Travel Guides & Tips
          </h2>
          <p className="mt-4 text-gray-600">
            Expert advice for your next adventure in Nepal and beyond.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div key={blog.id} className="group cursor-pointer">
              <div className="relative h-48 w-full overflow-hidden rounded-lg mb-4">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="text-blue-600 text-xs font-bold uppercase tracking-wide mb-2">
                {blog.category}
              </div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                {blog.title}
              </h3>
              <p className="text-gray-500 text-sm mb-4">{blog.date}</p>
              <Link
                href={`/blog/${blog.slug}`}
                className="text-blue-600 font-medium text-sm flex items-center group-hover:underline"
              >
                Read Article <ArrowRight className="ml-1 h-3 w-3" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
