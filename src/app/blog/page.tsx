import BlogList from '@/components/BlogList';
import { BLOGS } from '@/data/blogs';

export const metadata = {
  title: 'Travel Blog & Guides | Himalayan Horizons',
  description: 'Expert travel tips, guides, and stories from Nepal and around the world',
};

export default function BlogPage() {
  return (
    <div className="pt-20">
      <BlogList blogs={BLOGS} />
      
      {/* SEO Content Block */}
      <div className="max-w-4xl mx-auto px-4 pb-20 text-gray-600">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Travel with Us?</h3>
        <p className="leading-relaxed">
          As a leading travel agency in Nepal, we specialize in organizing safe and affordable trekking packages to Everest, Annapurna, and Langtang regions. Our international tour packages extend to popular destinations in Southeast Asia, providing a seamless travel experience for Nepalese and international tourists alike.
        </p>
      </div>
    </div>
  );
}
