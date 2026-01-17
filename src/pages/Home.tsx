import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ChatWidget from '../chat/ChatWidget';

const Home: React.FC = () => {
  const featuredCollections = [
    {
      title: 'New Arrivals',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1000',
      link: '/category/new-arrivals',
    },
    {
      title: 'Bestsellers',
      image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&q=80&w=1000',
      link: '/category/bestsellers',
    },
    {
      title: 'Seasonal Collection',
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1000',
      link: '/category/seasonal',
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="relative h-[600px] bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=2000)' }}>
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">Discover Beautiful Stationery</h1>
            <p className="text-xl mb-8">Crafting moments of joy with premium paper goods and thoughtful gifts</p>
            <Link
              to="/category/new-arrivals"
              className="inline-flex items-center bg-white text-gray-900 px-6 py-3 rounded-md hover:bg-gray-100"
            >
              Shop New Arrivals
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Collections */}
      <section>
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredCollections.map((collection) => (
            <Link
              key={collection.title}
              to={collection.link}
              className="group relative h-64 overflow-hidden rounded-lg"
            >
              <img
                src={collection.image}
                alt={collection.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <h3 className="text-white text-2xl font-semibold">{collection.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-indigo-100 rounded-2xl p-12">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Join Our Newsletter</h2>
          <p className="text-gray-600 mb-8">
            Subscribe to receive updates about new products, special offers, and creative inspiration.
          </p>
          <form className="flex max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-l-md border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <button
              type="submit"
              className="bg-indigo-600 text-white px-6 py-3 rounded-r-md hover:bg-indigo-700"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
      <ChatWidget/>
    </div>
  );
};

export default Home;