'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  FaCar,
  FaHotel,
  FaMapMarkerAlt,
  FaStar,
  FaCheckCircle,
  FaPhone,
  FaEnvelope,
  FaShieldAlt,
  FaTags,
  FaArrowLeft,
  FaArrowRight,
  FaUmbrellaBeach,
  FaMountain,
  FaSpa,
  FaRupeeSign,
  FaCalendarAlt,
  FaUserFriends,
  FaBus,
  FaTrain,
  FaWhatsapp,
} from 'react-icons/fa';
import {
  MdFamilyRestroom,
  MdNaturePeople,
  MdSupportAgent,
  MdTempleHindu,
} from 'react-icons/md';
import {
  GiRiver,
  GiCampingTent,
  GiWorld,
} from 'react-icons/gi';
import { TbBuildingCastle, TbBeach } from 'react-icons/tb';

export default function TravelAgencyPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    message: '',
  });
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const sliderImages = [
    'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1614181081801-f241632a4d49?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&q=80',
  ];

  const tourCategories = [
    {
      icon: <FaUmbrellaBeach />,
      title: 'Beach Vacations',
      count: '12+ Tours',
      color: 'from-blue-500 to-cyan-500',
      destinations: 'Goa, Andaman, Puri',
      href: '/destinations?category=beach',
    },
    {
      icon: <FaMountain />,
      title: 'Mountain Trekking',
      count: '15+ Tours',
      color: 'from-emerald-500 to-green-600',
      destinations: 'Himalayas, Ladakh, Sikkim',
      href: '/destinations?category=mountain',
    },
    {
      icon: <MdFamilyRestroom />,
      title: 'Family Packages',
      count: '18+ Tours',
      color: 'from-purple-500 to-pink-500',
      destinations: 'Kerala, Mysore, Ooty',
      href: '/destinations?category=nature',
    },
    {
      icon: <FaSpa />,
      title: 'Wellness Retreats',
      count: '8+ Tours',
      color: 'from-teal-500 to-blue-500',
      destinations: 'Rishikesh, Kerala, Goa',
      href: '/destinations?category=nature',
    },
    {
      icon: <MdNaturePeople />,
      title: 'Wildlife Safari',
      count: '10+ Tours',
      color: 'from-red-500 to-orange-500',
      destinations: 'Ranthambore, Jim Corbett',
      href: '/destinations?category=nature',
    },
    {
      icon: <MdTempleHindu />,
      title: 'Heritage & Culture',
      count: '14+ Tours',
      color: 'from-amber-500 to-yellow-500',
      destinations: 'Agra, Jaipur, Varanasi',
      href: '/destinations?category=cultural',
    },
  ];

  const destinations = [
    {
      name: 'Taj Mahal, Agra',
      price: '₹8,999',
      duration: '3D/2N',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      icon: <TbBuildingCastle />,
      tag: 'Heritage',
    },
    {
      name: 'Goa Beaches',
      price: '₹12,499',
      duration: '5D/4N',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      icon: <TbBeach />,
      tag: 'Beach',
    },
    {
      name: 'Kashmir Valley',
      price: '₹15,999',
      duration: '6D/5N',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      icon: <FaMountain />,
      tag: 'Mountains',
    },
    {
      name: 'Jaipur Heritage',
      price: '₹9,499',
      duration: '4D/3N',
      image: 'https://images.unsplash.com/photo-1614181081801-f241632a4d49?auto=format&fit=crop&w=800&q=80',
      rating: 4.7,
      icon: <TbBuildingCastle />,
      tag: 'Heritage',
    },
    {
      name: 'Kerala Backwaters',
      price: '₹14,999',
      duration: '5D/4N',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      icon: <GiRiver />,
      tag: 'Nature',
    },
    {
      name: 'Leh-Ladakh',
      price: '₹18,499',
      duration: '7D/6N',
      image: 'https://images.unsplash.com/photo-1502085671122-2d218cd434e6?auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      icon: <GiCampingTent />,
      tag: 'Adventure',
    },
  ];

  const galleryImages = [
    {
      img: 'https://images.unsplash.com/photo-1665680878111-9d14f3745a9e?auto=format&fit=crop&w=900&q=80',
      title: 'Varanasi Ghats',
      location: 'Uttar Pradesh',
    },
    {
      img: 'https://images.unsplash.com/photo-1597040663342-45b6af3d91a5?auto=format&fit=crop&w=900&q=80',
      title: 'Darjeeling Tea Gardens',
      location: 'West Bengal',
    },
    {
      img: 'https://images.unsplash.com/photo-1614181081801-f241632a4d49?auto=format&fit=crop&w=900&q=80',
      title: 'Jaipur Royal Heritage',
      location: 'Rajasthan',
    },
    {
      img: 'https://images.unsplash.com/photo-1617653202545-931490e8d7e7?auto=format&fit=crop&w=900&q=80',
      title: 'Andaman Islands',
      location: 'Andaman & Nicobar',
    },
    {
      img: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80',
      title: 'Taj Mahal, Agra',
      location: 'Uttar Pradesh',
    },
    {
      img: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80',
      title: 'Rishikesh Adventure',
      location: 'Uttarakhand',
    },
  ];

  const services = [
    {
      icon: <FaCar />,
      title: 'Flight Booking',
      desc: 'Best deals on domestic flights with 24/7 support',
      features: ['Domestic Flights', 'Lowest Price Guarantee', '24/7 Support'],
    },
    {
      icon: <FaHotel />,
      title: 'Hotel Reservation',
      desc: 'Luxury and budget stays across India with best price guarantee',
      features: ['5000+ Hotels', 'Best Price', 'Flexible Booking'],
    },
    {
      icon: <FaCar />,
      title: 'Car Rental',
      desc: 'Convenient transportation at your destination with insurance included',
      features: ['All Cities', 'Insurance Included', '24/7 Support'],
    },
    {
      icon: <FaTrain />,
      title: 'Train Tickets',
      desc: 'IRCTC authorized booking with instant confirmation',
      features: ['IRCTC Authorized', 'Instant Confirmation', 'All Classes'],
    },
    {
      icon: <FaBus />,
      title: 'Bus Tickets',
      desc: 'Private and government bus bookings across India',
      features: ['All Routes', 'Live Tracking', 'Safe Travel'],
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Tour Packages',
      desc: 'Customized itineraries for every traveler with expert guides',
      features: ['Custom Itineraries', 'Expert Guides', 'All Inclusive'],
    },
  ];

  const whyChooseUs = [
    { icon: <FaShieldAlt />, title: 'Secure Booking', desc: '100% secure payments with SSL encryption and data protection' },
    { icon: <FaTags />, title: 'Best Price Guarantee', desc: 'We offer the most competitive prices for all Indian destinations' },
    { icon: <MdSupportAgent />, title: '24/7 Customer Support', desc: 'Hindi/English speaking support team available round the clock' },
    { icon: <FaUserFriends />, title: 'Expert Guides', desc: 'Local experts who know the hidden gems of every destination' },
    { icon: <FaCalendarAlt />, title: 'Flexible Dates', desc: 'Easy rescheduling and cancellation options available' },
    { icon: <FaRupeeSign />, title: 'No Hidden Charges', desc: 'Transparent pricing with all taxes and fees included upfront' },
  ];

  const stats = [
    { value: '15+', label: 'Years in Indian Tourism', icon: <FaCalendarAlt /> },
    { value: '10,000+', label: 'Happy Travelers', icon: <FaUserFriends /> },
    { value: '50+', label: 'Indian Destinations', icon: <FaMapMarkerAlt /> },
    { value: '4.9/5', label: 'Customer Rating', icon: <FaStar /> },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === sliderImages.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? sliderImages.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === sliderImages.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [sliderImages.length]);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySubmitted(true);
    setInquiryForm({ name: '', email: '', phone: '', destination: '', message: '' });
    setTimeout(() => setInquirySubmitted(false), 5000);
  };

  return (
    <div className="pt-[88px]">
      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden">
        <div className="relative min-h-[540px] md:h-[680px] lg:h-[760px] flex items-center overflow-hidden">
          {sliderImages.map((img, index) => (
            <div
              key={img}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${img})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />
              </div>
            </div>
          ))}

          {/* Slider Arrows */}
          <button
            type="button"
            onClick={prevSlide}
            className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/35 backdrop-blur-sm text-white p-2.5 md:p-3 rounded-full transition z-30 cursor-pointer"
            aria-label="Previous slide"
          >
            <FaArrowLeft className="text-lg md:text-xl" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/35 backdrop-blur-sm text-white p-2.5 md:p-3 rounded-full transition z-30 cursor-pointer"
            aria-label="Next slide"
          >
            <FaArrowRight className="text-lg md:text-xl" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-30">
            {sliderImages.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentSlide(index)}
                className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-300 cursor-pointer ${
                  index === currentSlide ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Hero Content - Above slide overlay */}
          <div className="relative w-full py-12 pb-16 md:py-0 z-20">
            <div className="container mx-auto px-10 sm:px-14 lg:px-8">
              <div className="max-w-4xl mx-auto text-center text-white">
                <div className="mb-5">
                  <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <GiWorld className="text-xl" />
                    <span className="text-sm md:text-base font-medium">Explore Incredible India</span>
                  </div>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight drop-shadow-lg">
                  Discover The Beauty of
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 mt-2">
                    Incredible India
                  </span>
                </h1>

                <p className="text-base sm:text-lg md:text-xl mb-6 md:mb-8 text-white/95 max-w-2xl mx-auto px-2">
                  Experience the diversity of Indian culture, heritage, and landscapes with personalized travel experiences
                </p>

                <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
                  <a
                    href="https://wa.me/918368273091?text=Hello%20Travelya!%20I%20want%20to%20book%20an%20Indian%20tour%20package."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-yellow-500 to-amber-600 text-white font-bold rounded-full hover:from-yellow-600 hover:to-amber-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    <FaCar className="mr-2 transition-transform duration-300 group-hover:scale-110" />
                    Book Your Indian Tour
                  </a>
                  <Link
                    href="/destinations"
                    className="inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 bg-white/20 backdrop-blur-sm border-2 border-white/60 text-white font-bold rounded-full hover:bg-white/30 hover:border-white transition-all duration-300 transform hover:scale-105"
                  >
                    <FaMapMarkerAlt className="mr-2" />
                    Explore Destinations
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-emerald-600 via-lime-500 to-yellow-400 text-white py-6 md:py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <div className="bg-white/20 p-2 rounded-full">{stat.icon}</div>
                </div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-xs sm:text-sm md:text-base opacity-95">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Indian Tour Categories */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 md:mb-4">
              Explore Indian Tourism
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
              Discover perfect vacations across diverse Indian landscapes and cultures
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {tourCategories.map((category) => (
              <Link
                key={category.title}
                href={category.href}
                className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-white p-4 md:p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div
                  className={`inline-flex p-3 md:p-4 rounded-full bg-gradient-to-r ${category.color} text-white text-xl md:text-2xl mb-3 md:mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                >
                  {category.icon}
                </div>
                <h3 className="font-bold text-gray-800 text-sm md:text-base mb-1">{category.title}</h3>
                <p className="text-xs md:text-sm text-emerald-700 font-semibold mb-1">{category.count}</p>
                <p className="text-xs text-gray-500">{category.destinations}</p>
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-emerald-400 rounded-xl md:rounded-2xl transition-all duration-300 pointer-events-none" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Indian Destinations */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-12 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                Popular Indian Destinations
              </h2>
              <p className="text-gray-600 text-sm md:text-base">
                Handpicked packages across India&apos;s most loved getaways
              </p>
            </div>
            <Link
              href="/destinations"
              className="inline-flex items-center font-bold text-emerald-700 hover:text-emerald-800"
            >
              View All Destinations <FaArrowRight className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest) => (
              <div
                key={dest.name}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-white/90 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full inline-flex items-center gap-1.5">
                    {dest.icon}
                    {dest.tag}
                  </span>
                  <span className="absolute top-3 right-3 bg-gradient-to-r from-yellow-500 to-amber-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                    {dest.price}
                  </span>
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                    <span className="text-sm font-semibold">{dest.duration}</span>
                    <span className="inline-flex items-center text-sm font-bold">
                      <FaStar className="text-yellow-400 mr-1" /> {dest.rating}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-800">{dest.name}</h3>
                  <a
                    href={`https://wa.me/918368273091?text=${encodeURIComponent(
                      `Hello Travelya! I'm interested in the ${dest.name} (${dest.duration}) package.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-lime-500 text-white text-sm font-bold rounded-xl hover:opacity-90 transition-opacity"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 md:py-16 bg-gradient-to-r from-emerald-50 via-lime-50 to-yellow-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 md:mb-4">
              Our Travel Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
              Comprehensive travel solutions across India
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl md:rounded-2xl p-5 md:p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div className="text-3xl md:text-4xl">
                    <div className="inline-flex p-2.5 md:p-3 rounded-xl bg-gradient-to-r from-emerald-500 to-lime-500 text-white">
                      {service.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
                    <p className="text-gray-600 text-sm md:text-base">{service.desc}</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, idx) => (
                      <span key={idx} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Indian Gallery Preview Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-12 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                Incredible India Gallery
              </h2>
              <p className="text-gray-600 text-sm md:text-base">
                Glimpses of unforgettable journeys curated by Travelya
              </p>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center font-bold text-emerald-700 hover:text-emerald-800"
            >
              Open Full Gallery <FaArrowRight className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {galleryImages.map((item) => (
              <Link
                key={item.title}
                href="/gallery"
                className="group relative h-40 sm:h-52 md:h-64 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all"
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <div className="font-bold text-sm md:text-base">{item.title}</div>
                  <div className="text-xs text-yellow-200">{item.location}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-12 md:py-16 bg-gradient-to-r from-emerald-50 via-lime-50 to-yellow-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 md:mb-4">
              Why Choose Travelya
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
              We&apos;re committed to making your Indian journey unforgettable
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-10 md:mb-12">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl md:rounded-2xl p-5 md:p-6 border border-emerald-100 hover:border-emerald-300 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex items-start space-x-4">
                  <div className="text-2xl md:text-3xl text-emerald-600">{item.icon}</div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm md:text-base">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-emerald-600 via-lime-500 to-yellow-400 rounded-xl md:rounded-2xl p-6 md:p-8 text-white">
            <div className="flex flex-col lg:flex-row items-center">
              <div className="lg:w-2/3 lg:pr-8 mb-6 lg:mb-0">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">Ready to Explore India?</h3>
                <p className="text-white/95 mb-6 text-sm md:text-base">
                  Let our travel experts create a personalized Indian itinerary just for you.
                  From Himalayan treks to beach vacations, we handle everything.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://wa.me/918368273091?text=Hello%20Travelya!%20I'm%20interested%20in%20your%20travel%20packages.%20Could%20you%20please%20provide%20more%20information?"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-white text-emerald-700 hover:bg-emerald-50 font-bold py-3 px-6 rounded-full transition-all transform hover:scale-105 text-sm md:text-base"
                  >
                    Get Free Consultation
                  </a>
                  <a
                    href="tel:+918368273091"
                    className="inline-flex items-center justify-center bg-transparent border-2 border-white hover:bg-white/20 font-bold py-3 px-6 rounded-full transition-all text-sm md:text-base"
                  >
                    Call Now: +91 836 827 3091
                  </a>
                </div>
              </div>
              <div className="lg:w-1/3">
                <div className="bg-white/20 p-5 md:p-6 rounded-xl backdrop-blur-sm">
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold mb-2">4.9/5</div>
                    <div className="text-base md:text-lg mb-3">Customer Rating</div>
                    <div className="flex justify-center text-yellow-300 text-lg md:text-xl">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className="mx-1" />
                      ))}
                    </div>
                    <div className="text-sm mt-2 opacity-90">Based on 5000+ reviews</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 md:py-16 bg-gradient-to-r from-emerald-50 via-lime-50 to-yellow-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 md:mb-4">
              Plan Your Indian Journey
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
              Get in touch with our travel experts to plan your perfect Indian adventure
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {/* Contact Info */}
            <div>
              <div className="bg-white rounded-xl md:rounded-2xl p-5 md:p-6 shadow-lg border border-emerald-100">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>

                <div className="space-y-5">
                  <a href="tel:+918368273091" className="flex items-start space-x-4 hover:opacity-80">
                    <div className="bg-emerald-100 p-3 rounded-full">
                      <FaPhone className="text-emerald-600 text-lg md:text-xl" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-base md:text-lg">Call Us</h4>
                      <p className="text-gray-600 text-sm md:text-base">+91 836 827 3091</p>
                      <p className="text-gray-500 text-xs md:text-sm">Mon-Sun, 9 AM - 9 PM</p>
                    </div>
                  </a>

                  <a href="mailto:info@travelya.com" className="flex items-start space-x-4 hover:opacity-80">
                    <div className="bg-emerald-100 p-3 rounded-full">
                      <FaEnvelope className="text-emerald-600 text-lg md:text-xl" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-base md:text-lg">Email Us</h4>
                      <p className="text-gray-600 text-sm md:text-base">info@travelya.com</p>
                      <p className="text-gray-500 text-xs md:text-sm">Response within 2 hours</p>
                    </div>
                  </a>

                  <div className="flex items-start space-x-4">
                    <div className="bg-emerald-100 p-3 rounded-full">
                      <FaMapMarkerAlt className="text-emerald-600 text-lg md:text-xl" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-base md:text-lg">Visit Us</h4>
                      <p className="text-gray-600 text-sm md:text-base">Noida Sector-82, Pocket-12</p>
                      <p className="text-gray-500 text-xs md:text-sm">Uttar Pradesh, India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-gradient-to-r from-emerald-600 to-lime-500 rounded-xl md:rounded-2xl p-5 md:p-6 text-white">
                <h4 className="font-bold text-lg md:text-xl mb-4">Quick Contact</h4>
                <p className="text-white/90 mb-6 text-sm md:text-base">
                  Prefer instant help? Call or WhatsApp us now!
                </p>
                <a
                  href="https://wa.me/918368273091"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-white text-emerald-700 hover:bg-emerald-50 font-bold py-3 px-6 rounded-full transition-all transform hover:scale-105"
                >
                  <FaWhatsapp className="mr-2" />
                  WhatsApp Now
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-xl md:rounded-2xl p-5 md:p-6 shadow-lg border border-emerald-100">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">Send Your Inquiry</h3>

              {inquirySubmitted ? (
                <div className="text-center py-12">
                  <FaCheckCircle className="text-5xl text-emerald-600 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Inquiry Sent Successfully!</h4>
                  <p className="text-gray-600 mb-6 text-sm md:text-base">
                    Our travel expert will get in touch with you within 2 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setInquirySubmitted(false)}
                    className="px-6 py-2.5 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2 text-sm md:text-base">Full Name</label>
                    <input
                      type="text"
                      required
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                      className="w-full p-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm md:text-base"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 text-sm md:text-base">Email Address</label>
                    <input
                      type="email"
                      required
                      value={inquiryForm.email}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                      className="w-full p-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm md:text-base"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 text-sm md:text-base">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={inquiryForm.phone}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                      className="w-full p-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm md:text-base"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 text-sm md:text-base">Travel Destination</label>
                    <select
                      required
                      value={inquiryForm.destination}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, destination: e.target.value })}
                      className="w-full p-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm md:text-base"
                    >
                      <option value="">Select Destination</option>
                      <option value="North India">North India</option>
                      <option value="South India">South India</option>
                      <option value="East India">East India</option>
                      <option value="West India">West India</option>
                      <option value="Custom Itinerary">Custom Itinerary</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 text-sm md:text-base">Message</label>
                    <textarea
                      rows={3}
                      required
                      value={inquiryForm.message}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                      className="w-full p-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm md:text-base"
                      placeholder="Tell us about your travel plans, dates, and preferences..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-500 to-lime-500 hover:from-emerald-600 hover:to-lime-600 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-[1.02] text-sm md:text-base cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
