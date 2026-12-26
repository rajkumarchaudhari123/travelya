'use client';

import React, { Suspense, useState } from 'react';
import Image from 'next/image';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  FaMapMarkerAlt,
  FaStar,
  FaCalendarAlt,
  FaUserFriends,
  FaSearch,
  FaFilter,
  FaUmbrellaBeach,
  FaMountain,
  FaCity,
  FaLeaf,
  FaPalette,
  FaTimes,
  FaWhatsapp,
  FaCheckCircle,
} from 'react-icons/fa';
import { GiPalmTree } from 'react-icons/gi';

interface Destination {
  id: number;
  name: string;
  category: string;
  country: string;
  rating: number;
  duration: string;
  bestFor: string;
  price: string;
  image: string;
  highlights: string[];
}

const DESTINATIONS: Destination[] = [
  {
    id: 1,
    name: 'Goa Beaches',
    category: 'beach',
    country: 'India',
    rating: 4.8,
    duration: '5-7 Days',
    bestFor: 'Couples, Beach Lovers',
    price: '₹57,999',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80',
    highlights: ['Sunset Cruises', 'Water Sports', 'Portuguese Heritage', 'Seafood'],
  },
  {
    id: 2,
    name: 'Swiss Alps',
    category: 'mountain',
    country: 'Switzerland',
    rating: 4.9,
    duration: '7-10 Days',
    bestFor: 'Adventure, Photography',
    price: '₹2,07,999',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80',
    highlights: ['Skiing', 'Mountain Trains', 'Lake Views', 'Chocolate Tours'],
  },
  {
    id: 3,
    name: 'Bali Paradise',
    category: 'beach',
    country: 'Indonesia',
    rating: 4.7,
    duration: '6-8 Days',
    bestFor: 'Honeymoon, Wellness',
    price: '₹74,999',
    image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=900&q=80',
    highlights: ['Rice Terraces', 'Temples', 'Beach Clubs', 'Spa Retreats'],
  },
  {
    id: 4,
    name: 'Tokyo Metropolis',
    category: 'city',
    country: 'Japan',
    rating: 4.6,
    duration: '5-7 Days',
    bestFor: 'Foodies, Tech Lovers',
    price: '₹1,57,999',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80',
    highlights: ['Cherry Blossoms', 'Sushi Making', 'Anime Culture', 'Shopping'],
  },
  {
    id: 5,
    name: 'Paris Romance',
    category: 'city',
    country: 'France',
    rating: 4.8,
    duration: '4-6 Days',
    bestFor: 'Couples, Art Lovers',
    price: '₹1,24,999',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=900&q=80',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'River Seine', 'French Cuisine'],
  },
  {
    id: 6,
    name: 'Maldives Luxury',
    category: 'beach',
    country: 'Maldives',
    rating: 4.9,
    duration: '7-10 Days',
    bestFor: 'Luxury, Honeymoon',
    price: '₹2,48,999',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80',
    highlights: ['Overwater Villas', 'Snorkeling', 'Spa', 'Private Beaches'],
  },
  {
    id: 7,
    name: 'Himalayan Trek',
    category: 'mountain',
    country: 'Nepal',
    rating: 4.5,
    duration: '10-14 Days',
    bestFor: 'Adventure, Trekking',
    price: '₹1,07,999',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80',
    highlights: ['Everest View', 'Mountain Villages', 'Buddhist Monasteries', 'Trekking'],
  },
  {
    id: 8,
    name: 'Dubai Luxury',
    category: 'city',
    country: 'UAE',
    rating: 4.7,
    duration: '5-7 Days',
    bestFor: 'Luxury, Shopping',
    price: '₹1,49,999',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
    highlights: ['Burj Khalifa', 'Desert Safari', 'Shopping Malls', 'Luxury Dining'],
  },
  {
    id: 9,
    name: 'Kerala Backwaters',
    category: 'nature',
    country: 'India',
    rating: 4.6,
    duration: '6-8 Days',
    bestFor: 'Family, Nature',
    price: '₹66,999',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80',
    highlights: ['Houseboat Stay', 'Ayurveda', 'Elephant Safari', 'Tea Gardens'],
  },
  {
    id: 10,
    name: 'Egypt Pyramids',
    category: 'cultural',
    country: 'Egypt',
    rating: 4.4,
    duration: '7-9 Days',
    bestFor: 'History, Culture',
    price: '₹99,999',
    image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=900&q=80',
    highlights: ['Pyramids', 'Nile Cruise', 'Museums', 'Ancient Temples'],
  },
];

function DestinationsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeCategory = searchParams.get('category') || 'all';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

  const setActiveCategory = (category: string) => {
    const url = category === 'all' ? '/destinations' : `/destinations?category=${category}`;
    router.replace(url, { scroll: false });
  };

  const categories = [
    { id: 'all', name: 'All Destinations', icon: <FaMapMarkerAlt />, count: DESTINATIONS.length },
    { id: 'beach', name: 'Beach Holidays', icon: <FaUmbrellaBeach />, count: DESTINATIONS.filter((d) => d.category === 'beach').length },
    { id: 'mountain', name: 'Mountain Getaways', icon: <FaMountain />, count: DESTINATIONS.filter((d) => d.category === 'mountain').length },
    { id: 'city', name: 'City Tours', icon: <FaCity />, count: DESTINATIONS.filter((d) => d.category === 'city').length },
    { id: 'cultural', name: 'Cultural Heritage', icon: <FaPalette />, count: DESTINATIONS.filter((d) => d.category === 'cultural').length },
    { id: 'nature', name: 'Nature & Wildlife', icon: <FaLeaf />, count: DESTINATIONS.filter((d) => d.category === 'nature').length },
  ];

  const filteredDestinations = DESTINATIONS.filter((dest) => {
    const matchesCategory = activeCategory === 'all' || dest.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      dest.name.toLowerCase().includes(q) ||
      dest.country.toLowerCase().includes(q) ||
      dest.highlights.some((h) => h.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const makeWhatsAppUrl = (destName: string) =>
    `https://wa.me/918368273091?text=${encodeURIComponent(
      `Hello Travelya! I would like to enquire about the ${destName} package.`
    )}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-emerald-600 via-lime-500 to-yellow-400 py-14 sm:py-20">
        <div className="absolute inset-0 bg-black/10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-4 sm:mb-6 leading-tight">
              Explore <span className="text-yellow-200">Destinations</span>
            </h1>
            <p className="text-base sm:text-xl md:text-2xl text-white/95 mb-2 sm:mb-4 font-light">
              Discover amazing places around the world with our curated travel experiences
            </p>
          </div>
        </div>

        <div className="absolute top-10 left-10 text-4xl opacity-20 animate-float pointer-events-none">🗺️</div>
        <div className="absolute top-20 right-20 text-3xl opacity-20 animate-float animation-delay-300 pointer-events-none">🚗</div>
        <div className="absolute bottom-20 left-1/4 text-4xl opacity-20 animate-float animation-delay-700 pointer-events-none">🌍</div>
      </section>

      {/* Search & Filter Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-lime-400 to-yellow-400 rounded-2xl blur-lg opacity-20 pointer-events-none" />
              <div className="relative bg-white rounded-2xl shadow-xl p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <div className="flex-1 relative">
                    <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search destinations, countries, or activities (e.g. Goa, Skiing, Houseboat)..."
                      className="w-full pl-12 pr-10 py-3.5 bg-gray-50 text-gray-900 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-700 p-1"
                      >
                        <FaTimes />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 flex items-center">
              <FaFilter className="mr-3 text-emerald-600" />
              Browse by Category
            </h2>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center space-x-2 sm:space-x-3 px-3.5 py-2 sm:px-5 sm:py-3 rounded-xl text-xs sm:text-sm md:text-base font-medium transition-all duration-300 transform hover:scale-105 cursor-pointer ${
                    activeCategory === category.id
                      ? 'bg-gradient-to-r from-emerald-600 to-lime-500 text-white shadow-lg'
                      : 'bg-white text-gray-700 shadow hover:shadow-lg'
                  }`}
                >
                  <span className="text-base sm:text-lg">{category.icon}</span>
                  <span>{category.name}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold ${
                      activeCategory === category.id
                        ? 'bg-white/20 text-white'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Destinations Grid */}
          <div id="destinations-grid">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8 gap-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
                {activeCategory === 'all'
                  ? 'All Destinations'
                  : categories.find((c) => c.id === activeCategory)?.name}
                <span className="text-emerald-600 ml-3">({filteredDestinations.length})</span>
              </h2>
              <div className="text-gray-600 text-sm">
                Showing {filteredDestinations.length} of {DESTINATIONS.length} destinations
              </div>
            </div>

            {filteredDestinations.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
                <FaSearch className="text-6xl text-gray-300 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-800 mb-3">No destinations found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-lime-500 text-white font-bold rounded-xl hover:opacity-90 transition-all duration-300 cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredDestinations.map((destination) => (
                  <div
                    key={destination.id}
                    className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col"
                  >
                    {/* Destination Image */}
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={destination.image}
                        alt={destination.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                      <div className="absolute top-4 left-4">
                        <span className="px-4 py-1.5 bg-white/90 backdrop-blur-sm text-emerald-700 font-bold rounded-full text-xs sm:text-sm">
                          {categories.find((c) => c.id === destination.category)?.name}
                        </span>
                      </div>

                      <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-500 to-amber-600 text-white px-4 py-1.5 rounded-xl font-bold shadow-lg text-center">
                        <div>{destination.price}</div>
                        <div className="text-[10px] opacity-90">Starting from</div>
                      </div>
                    </div>

                    {/* Destination Info */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-1">
                              {destination.name}
                            </h3>
                            <div className="flex items-center text-gray-600 text-sm">
                              <FaMapMarkerAlt className="mr-1.5 text-emerald-600" />
                              <span>{destination.country}</span>
                            </div>
                          </div>
                          <div className="flex items-center bg-yellow-50 px-2.5 py-1 rounded-lg">
                            <FaStar className="text-yellow-400 mr-1" />
                            <span className="font-bold text-gray-800">{destination.rating}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {destination.highlights.slice(0, 3).map((highlight) => (
                            <span
                              key={highlight}
                              className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium"
                            >
                              {highlight}
                            </span>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 gap-3 mb-6 text-sm text-gray-600">
                          <div className="flex items-center space-x-2">
                            <FaCalendarAlt className="text-emerald-600 shrink-0" />
                            <span>{destination.duration}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <FaUserFriends className="text-emerald-600 shrink-0" />
                            <span className="truncate">{destination.bestFor}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedDestination(destination)}
                          className="flex-1 px-4 py-3 bg-gradient-to-r from-emerald-600 to-lime-500 text-white font-bold rounded-xl hover:opacity-90 transition-all duration-300 cursor-pointer"
                        >
                          View Details
                        </button>
                        <a
                          href={makeWhatsAppUrl(destination.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-3 bg-white border-2 border-emerald-600 text-emerald-600 font-bold rounded-xl hover:bg-emerald-50 transition-all duration-300 text-center"
                        >
                          Enquire
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Featured Section */}
          <div className="mt-16 bg-gradient-to-r from-emerald-50 to-lime-50 rounded-3xl p-8 border-2 border-emerald-100">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Need Help Choosing?</h3>
                <p className="text-gray-600 mb-6">
                  Our travel experts can help you find the perfect destination based on your preferences, budget, and travel style.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="https://wa.me/918368273091?text=Hello%20Travelya!%20I%20would%20like%20a%20free%20travel%20consultation."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-lime-500 text-white font-bold rounded-xl hover:opacity-90 transition-all duration-300"
                  >
                    Get Free Consultation
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('all');
                      setSearchQuery('');
                      document.getElementById('destinations-grid')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-8 py-3 bg-white border-2 border-emerald-600 text-emerald-600 font-bold rounded-xl hover:bg-emerald-50 transition-all duration-300 cursor-pointer"
                  >
                    View All Packages
                  </button>
                </div>
              </div>
              <div className="text-center shrink-0">
                <GiPalmTree className="text-6xl text-emerald-600 mb-4 mx-auto" />
                <div className="text-3xl font-bold text-emerald-700">{DESTINATIONS.length}+</div>
                <div className="text-gray-600">Curated Destinations</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destination Details Modal */}
      {selectedDestination && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedDestination(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64">
              <Image
                src={selectedDestination.image}
                alt={selectedDestination.name}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedDestination(null)}
                aria-label="Close details"
                className="absolute top-4 right-4 bg-white/90 text-gray-800 p-2 rounded-full hover:bg-white cursor-pointer"
              >
                <FaTimes />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <h3 className="text-2xl sm:text-3xl font-bold">{selectedDestination.name}</h3>
                <p className="text-white/90 flex items-center gap-2 text-sm mt-1">
                  <FaMapMarkerAlt /> {selectedDestination.country} • {selectedDestination.duration}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-100">
                <div>
                  <div className="text-sm text-gray-500">Starting Price</div>
                  <div className="text-2xl font-bold text-emerald-700">{selectedDestination.price}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Best For</div>
                  <div className="font-semibold text-gray-800">{selectedDestination.bestFor}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Rating</div>
                  <div className="font-bold text-gray-800 flex items-center">
                    <FaStar className="text-yellow-400 mr-1" /> {selectedDestination.rating}/5
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-gray-800 mb-3">Package Highlights</h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {selectedDestination.highlights.map((item) => (
                    <div key={item} className="flex items-center space-x-2 text-gray-700">
                      <FaCheckCircle className="text-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={makeWhatsAppUrl(selectedDestination.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-emerald-600 to-lime-500 text-white font-bold rounded-xl hover:opacity-90"
                >
                  <FaWhatsapp className="text-xl" />
                  Book on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedDestination(null)}
                  className="px-6 py-3.5 border-2 border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animation-delay-300 {
          animation-delay: 300ms;
        }

        .animation-delay-700 {
          animation-delay: 700ms;
        }
      `}</style>
    </div>
  );
}

export default function DestinationsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-28 text-center text-gray-600">Loading destinations...</div>}>
      <DestinationsContent />
    </Suspense>
  );
}
