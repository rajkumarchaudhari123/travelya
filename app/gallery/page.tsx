'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const images = [
  { src: '/galley.jpg', title: 'Beach Escape', location: 'Goa Coastline' },
  { src: '/gallery.jpg', title: 'Mountain Adventure', location: 'Himalayas' },
  { src: '/gallery1.jpg', title: 'City Lights', location: 'Urban Escapes' },
  { src: '/gallery2.jpg', title: 'Desert Safari', location: 'Rajasthan Dunes' },
  { src: '/gallery3.jpg', title: 'Island Paradise', location: 'Andaman Islands' },
  { src: '/gallery4.jpg', title: 'Snow Trek', location: 'Kashmir & Ladakh' },
  { src: '/gallery5.jpg', title: 'Cultural Tour', location: 'Heritage India' },
  { src: '/gallery6.jpg', title: 'Nature Walk', location: 'Kerala & Hills' },
  { src: '/gallery7.jpg', title: 'Historical Sites', location: 'Royal Monuments' },
];

export default function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % images.length));
      if (e.key === 'ArrowLeft')
        setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <div className="min-h-screen pt-24 sm:pt-28 px-4 sm:px-6 pb-16 bg-gradient-to-br from-emerald-50 via-lime-50 to-yellow-50">
      <div className="container mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="text-center mb-10 sm:mb-14">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-emerald-700 mb-3 sm:mb-4">
            📸 Travelya Gallery
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
            Explore our beautiful travel moments, destinations, and unforgettable journeys. Click any photo to view it full screen.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {images.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="group relative h-72 overflow-hidden rounded-3xl shadow-xl bg-white cursor-pointer text-left focus:outline-none focus:ring-4 focus:ring-emerald-400"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                className="object-cover transform group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition duration-500" />

              <div className="absolute bottom-5 left-6 right-6 text-white">
                <h3 className="text-lg font-bold tracking-wide">{item.title}</h3>
                <p className="text-xs text-yellow-200 mt-0.5">{item.location}</p>
                <div className="mt-2 w-12 h-1 bg-gradient-to-r from-yellow-400 to-emerald-400 rounded-full" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full cursor-pointer"
          >
            <FaTimes className="text-xl" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
            }}
            aria-label="Previous image"
            className="absolute left-2 sm:left-8 top-1/2 -translate-y-1/2 z-10 text-white bg-black/50 hover:bg-black/75 p-2.5 sm:p-3 rounded-full cursor-pointer"
          >
            <FaChevronLeft className="text-lg sm:text-xl" />
          </button>

          <div
            className="max-w-4xl w-full flex flex-col items-center px-2 sm:px-12"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[selectedIndex].src}
              alt={images[selectedIndex].title}
              width={1600}
              height={900}
              sizes="90vw"
              className="max-h-[72vh] sm:max-h-[78vh] w-auto h-auto rounded-2xl shadow-2xl object-contain"
            />
            <div className="text-center text-white mt-4">
              <h3 className="text-lg sm:text-xl font-bold">{images[selectedIndex].title}</h3>
              <p className="text-xs sm:text-sm text-gray-300">
                {images[selectedIndex].location} ({selectedIndex + 1} / {images.length})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % images.length);
            }}
            aria-label="Next image"
            className="absolute right-2 sm:right-8 top-1/2 -translate-y-1/2 z-10 text-white bg-black/50 hover:bg-black/75 p-2.5 sm:p-3 rounded-full cursor-pointer"
          >
            <FaChevronRight className="text-lg sm:text-xl" />
          </button>
        </div>
      )}
    </div>
  );
}
