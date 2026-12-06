'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
  FaRegCopyright,
  FaShieldAlt,
  FaCreditCard,
  FaHeadset,
  FaChevronRight,
  FaStar,
  FaUserFriends,
  FaUmbrellaBeach,
  FaMountain,
  FaTree,
  FaWater,
  FaCheckCircle,
  FaTimes,
} from 'react-icons/fa';
import {
  MdFlight,
  MdHotel,
  MdDirectionsCar,
  MdTravelExplore,
  MdTempleHindu,
} from 'react-icons/md';
import { GiMountainCave, GiWorld, GiCastle } from 'react-icons/gi';

const POLICIES: Record<string, { title: string; content: string }> = {
  'Privacy Policy': {
    title: 'Privacy Policy',
    content:
      'Travelya respects your privacy. Contact details submitted through inquiry or newsletter forms are used solely to respond to your travel requests and share requested updates. We never sell your personal information to third parties.',
  },
  'Terms & Conditions': {
    title: 'Terms & Conditions',
    content:
      'All bookings are subject to availability and supplier terms (airlines, hotels, and tour operators). Final package itineraries and pricing are confirmed at the time of booking with transparent tax and fee breakdowns.',
  },
  'Cookie Policy': {
    title: 'Cookie Policy',
    content:
      'Travelya uses essential browser storage only to ensure smooth site navigation and performance. No invasive third-party advertising trackers are used.',
  },
  Disclaimer: {
    title: 'Disclaimer',
    content:
      'Package prices shown on the website are indicative starting rates and may vary based on travel dates, season, and customization preferences. Please reach out to our team for an exact quote.',
  },
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [isHovering, setIsHovering] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<string | null>(null);
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus(`Thank you! ${newsletterEmail} has been subscribed to Travelya updates.`);
    setNewsletterEmail('');
    setTimeout(() => setNewsletterStatus(null), 5000);
  };

  const marqueeItems = [
    { text: '🌍 EXPLORE 100+ INDIAN DESTINATIONS', icon: <MdTravelExplore />, color: 'from-emerald-400 to-blue-400' },
    { text: '✈️ DOMESTIC FLIGHTS WITH BEST PRICES', icon: <MdFlight />, color: 'from-blue-400 to-cyan-400' },
    { text: '🏨 5000+ LUXURY & BUDGET HOTELS', icon: <MdHotel />, color: 'from-amber-400 to-orange-400' },
    { text: '🚗 PREMIUM CAR RENTAL SERVICES', icon: <MdDirectionsCar />, color: 'from-lime-400 to-green-400' },
    { text: '⭐ 10,000+ HAPPY CUSTOMERS', icon: <FaStar />, color: 'from-yellow-400 to-amber-400' },
    { text: '🔒 100% SECURE ONLINE BOOKING', icon: <FaShieldAlt />, color: 'from-purple-400 to-pink-400' },
    { text: '📞 24/7 CUSTOMER SUPPORT', icon: <FaHeadset />, color: 'from-rose-400 to-red-400' },
  ];

  const socialLinks = [
    { icon: <FaFacebookF />, name: 'Facebook', url: 'https://facebook.com/travelya', color: 'bg-blue-600 hover:bg-blue-700' },
    { icon: <FaTwitter />, name: 'Twitter', url: 'https://twitter.com/travelya', color: 'bg-sky-500 hover:bg-sky-600' },
    {
      icon: <FaInstagram />,
      name: 'Instagram',
      url: 'https://www.instagram.com/travelya.site?igsh=NDlodzluemdxOHdo',
      color: 'bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 hover:opacity-90',
    },
    { icon: <FaLinkedinIn />, name: 'LinkedIn', url: 'https://linkedin.com/company/travelya', color: 'bg-blue-700 hover:bg-blue-800' },
    { icon: <FaYoutube />, name: 'YouTube', url: 'https://youtube.com/travelya', color: 'bg-red-600 hover:bg-red-700' },
  ];

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Destinations', href: '/destinations' },
    { name: 'Services', href: '/services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'About Us', href: '/aboutus' },
    { name: 'Contact', href: '/contact' },
  ];

  const destinations = [
    { name: 'Goa Beaches', icon: <FaUmbrellaBeach />, tag: 'Beach', location: 'Goa', href: '/destinations?category=beach' },
    { name: 'Kashmir', icon: <FaMountain />, tag: 'Mountains', location: 'Jammu & Kashmir', href: '/destinations?category=mountain' },
    { name: 'Jaipur', icon: <GiCastle />, tag: 'Heritage', location: 'Rajasthan', href: '/destinations?category=cultural' },
    { name: 'Kerala', icon: <FaTree />, tag: 'Nature', location: 'Kerala', href: '/destinations?category=nature' },
    { name: 'Leh-Ladakh', icon: <GiMountainCave />, tag: 'Adventure', location: 'Ladakh', href: '/destinations?category=mountain' },
    { name: 'Varanasi', icon: <MdTempleHindu />, tag: 'Spiritual', location: 'UP', href: '/destinations?category=cultural' },
    { name: 'Rishikesh', icon: <FaWater />, tag: 'Adventure', location: 'Uttarakhand', href: '/destinations?category=nature' },
  ];

  const paymentMethods = [
    { name: 'Visa', color: 'text-blue-400' },
    { name: 'MasterCard', color: 'text-red-400' },
    { name: 'PayPal', color: 'text-sky-400' },
    { name: 'UPI', color: 'text-purple-400' },
    { name: 'NetBanking', color: 'text-green-400' },
    { name: 'EMI', color: 'text-orange-400' },
  ];

  const awards = [
    '🏆 Best Travel Agency 2025',
    '⭐ 4.9/5 Customer Rating',
    '🎖️ ISO 9001 Certified',
  ];

  const fixedBackgroundElements = [
    { width: 150, height: 130, top: 20, left: 15 },
    { width: 60, height: 65, top: 65, left: 90 },
    { width: 160, height: 200, top: 5, left: 70 },
    { width: 100, height: 110, top: 75, left: 5 },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
        {fixedBackgroundElements.map((el, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-emerald-400 to-blue-400"
            style={{
              width: `${el.width}px`,
              height: `${el.height}px`,
              top: `${el.top}%`,
              left: `${el.left}%`,
              filter: 'blur(40px)',
              opacity: 0.2,
            }}
          />
        ))}
      </div>

      {/* Animated Marquee */}
      <div className="relative bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-purple-500/20 py-5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/30 via-blue-400/30 to-purple-400/30 blur-2xl pointer-events-none" />

        <div
          className="marquee-container relative z-10"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className={`animate-marquee whitespace-nowrap inline-block ${isHovering ? 'pause-animation' : ''}`}>
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span key={index} className="inline-flex items-center mx-8 text-base md:text-lg font-bold group">
                <div className="relative">
                  <div className={`relative bg-gradient-to-r ${item.color} p-2.5 rounded-full`}>
                    <span className="text-lg">{item.icon}</span>
                  </div>
                </div>
                <span className="ml-3 text-gray-100">{item.text}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="relative group">
              <div className="absolute -inset-6 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none" />

              <div className="relative bg-gradient-to-br from-gray-800 via-gray-900 to-blue-900/50 backdrop-blur-sm rounded-2xl p-5 sm:p-8 border border-gray-700/50 shadow-2xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                  <div className="relative">
                    <div className="relative bg-gradient-to-br from-white to-gray-100 p-3 rounded-2xl shadow-2xl border-2 border-emerald-400/30">
                      <div className="w-14 h-14 relative overflow-hidden flex items-center justify-center">
                        {!logoError ? (
                          <Image
                            src="/logo.png"
                            alt="Travelya Logo"
                            fill
                            sizes="56px"
                            className="object-contain"
                            onError={() => setLogoError(true)}
                          />
                        ) : (
                          <MdFlight className="text-3xl text-emerald-600 -rotate-45" />
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-300 via-blue-300 to-purple-300 bg-clip-text text-transparent">
                      Travelya
                    </h2>
                    <p className="text-sm text-gray-300 mt-1 tracking-widest">EXPLORE INCREDIBLE INDIA</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {awards.map((award, index) => (
                        <span key={index} className="px-3 py-1 bg-gray-800/70 rounded-full text-xs">
                          {award}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-gray-300 leading-relaxed">
                  We specialize in creating unforgettable Indian &amp; international travel experiences with personalized itineraries, verified partners, and 24/7 support.
                </p>

                <div className="mt-8 space-y-4">
                  <a
                    href="tel:+918368273091"
                    className="group/item relative flex items-center space-x-4 p-3 rounded-xl bg-gray-800/40 hover:bg-gray-800/70 transition-colors"
                  >
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-3 rounded-full">
                      <FaPhoneAlt />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-400">Call Us</p>
                      <p className="font-bold">+91 836 827 3091</p>
                    </div>
                    <FaChevronRight className="opacity-0 group-hover/item:opacity-100 transform group-hover/item:translate-x-1 transition-all duration-300" />
                  </a>

                  <a
                    href="mailto:info@travelya.com"
                    className="group/item relative flex items-center space-x-4 p-3 rounded-xl bg-gray-800/40 hover:bg-gray-800/70 transition-colors"
                  >
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-full">
                      <FaEnvelope />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-400">Email Us</p>
                      <p className="font-bold">info@travelya.com</p>
                    </div>
                    <FaChevronRight className="opacity-0 group-hover/item:opacity-100 transform group-hover/item:translate-x-1 transition-all duration-300" />
                  </a>

                  <a
                    href="https://maps.google.com/?q=Noida+Sector+82+Pocket+12+India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/item relative flex items-center space-x-4 p-3 rounded-xl bg-gray-800/40 hover:bg-gray-800/70 transition-colors"
                  >
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-full">
                      <FaMapMarkerAlt />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-400">Visit Us</p>
                      <p className="font-bold">Noida Sector-82, Pocket-12, India</p>
                    </div>
                    <FaChevronRight className="opacity-0 group-hover/item:opacity-100 transform group-hover/item:translate-x-1 transition-all duration-300" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links & Social */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-6 pb-3 border-b-2 border-cyan-500 inline-flex items-center">
                <GiWorld className="mr-2" />
                Quick Navigation
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group/link relative p-2.5 rounded-xl transition-all duration-300 hover:translate-x-1 hover:bg-blue-500/10"
                  >
                    <div className="flex items-center space-x-2">
                      <FaChevronRight className="text-cyan-400 text-xs opacity-0 group-hover/link:opacity-100 transition-opacity" />
                      <span className="text-gray-300 group-hover/link:text-white transition-colors">
                        {link.name}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h4 className="font-bold mb-4 flex items-center">
                <FaUserFriends className="mr-2 text-cyan-400" />
                Follow Our Journey
              </h4>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={`relative ${social.color} p-3 rounded-full transform hover:scale-110 transition-all duration-300 group/social`}
                  >
                    <span className="relative z-10">{social.icon}</span>
                    <div className="pointer-events-none absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover/social:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                      {social.name}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Top Indian Destinations */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-6 pb-3 border-b-2 border-emerald-500 inline-flex items-center">
                <MdTravelExplore className="mr-2" />
                Top Indian Destinations
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {destinations.map((dest) => (
                <Link
                  key={dest.name}
                  href={dest.href}
                  className="group/dest relative p-3 rounded-xl bg-gray-800/50 hover:bg-emerald-500/20 border border-transparent hover:border-emerald-500/30 transition-all duration-300"
                >
                  <div className="relative flex items-center space-x-3 pr-14">
                    <div className="bg-gradient-to-r from-emerald-400 to-blue-400 p-2 rounded-lg text-sm shrink-0">
                      {dest.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm truncate">{dest.name}</div>
                      <div className="text-xs text-gray-400 truncate">{dest.location}</div>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 bg-gradient-to-r from-yellow-500 to-amber-500 text-black text-[10px] px-2 py-0.5 rounded-full font-bold">
                    {dest.tag}
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-green-600/20 to-emerald-600/20 backdrop-blur-sm border border-green-500/30">
              <div className="flex items-center space-x-3 mb-3">
                <div className="bg-green-500 p-3 rounded-full">
                  <FaWhatsapp className="text-xl" />
                </div>
                <div>
                  <h4 className="font-bold">Instant Support</h4>
                  <p className="text-sm text-gray-300">Get instant help on WhatsApp</p>
                </div>
              </div>
              <a
                href="https://wa.me/918368273091"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white text-center py-3 rounded-xl font-bold transition-all duration-300 hover:scale-[1.02]"
              >
                <FaWhatsapp className="inline mr-2" />
                Chat Now
              </a>
            </div>
          </div>

          {/* Newsletter & Payment */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-6 pb-3 border-b-2 border-purple-500 inline-flex items-center">
                <FaEnvelope className="mr-2" />
                Newsletter
              </h3>
            </div>

            <div className="relative p-6 rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm border border-purple-500/30">
              <p className="text-gray-300 mb-6 text-sm">
                Subscribe to get exclusive travel deals, destination guides, and special offers!
              </p>

              <form className="space-y-4" onSubmit={handleNewsletterSubmit}>
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-5 py-3.5 bg-gray-900/80 border border-purple-500/30 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3.5 rounded-full font-bold transition-all duration-300 hover:scale-[1.02] shadow-lg"
                >
                  Subscribe Now
                </button>
              </form>

              {newsletterStatus && (
                <div className="mt-4 flex items-start space-x-2 text-xs text-emerald-300 bg-emerald-950/60 border border-emerald-500/30 p-3 rounded-xl">
                  <FaCheckCircle className="mt-0.5 shrink-0" />
                  <span className="break-words min-w-0">{newsletterStatus}</span>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-gray-700">
                <h4 className="font-bold mb-4 flex items-center">
                  <FaCreditCard className="mr-2 text-purple-400" />
                  Secure Payments
                </h4>
                <div className="flex flex-wrap gap-2">
                  {paymentMethods.map((method) => (
                    <span
                      key={method.name}
                      className={`px-3 py-1.5 bg-gray-800/70 rounded-lg text-xs font-semibold ${method.color}`}
                    >
                      {method.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="relative pt-10 border-t border-gray-700/50">
          <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2 text-gray-400">
              <FaRegCopyright />
              <span>{currentYear} Travelya. All rights reserved.</span>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {Object.keys(POLICIES).map((policy) => (
                <button
                  key={policy}
                  type="button"
                  onClick={() => setActivePolicy(policy)}
                  className="text-gray-400 hover:text-emerald-300 transition-colors duration-300 text-sm cursor-pointer"
                >
                  {policy}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-3">
              {[
                { text: 'IATA', color: 'from-blue-500 to-cyan-500' },
                { text: 'ISO 9001', color: 'from-emerald-500 to-green-500' },
                { text: 'TAAI', color: 'from-amber-500 to-orange-500' },
              ].map((cert) => (
                <span
                  key={cert.text}
                  className={`px-3 py-1.5 bg-gradient-to-r ${cert.color} rounded-full text-xs font-bold`}
                >
                  {cert.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      {activePolicy && POLICIES[activePolicy] && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="bg-white text-gray-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 p-1"
            >
              <FaTimes />
            </button>
            <h3 className="text-2xl font-bold text-emerald-700 mb-3">
              {POLICIES[activePolicy].title}
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              {POLICIES[activePolicy].content}
            </p>
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-lime-500 text-white font-bold rounded-xl hover:opacity-90"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .animate-marquee {
          animation: marquee 30s linear infinite;
        }

        .pause-animation {
          animation-play-state: paused;
        }

        .marquee-container:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}</style>
    </footer>
  );
}
