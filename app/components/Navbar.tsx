'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { FiMenu, FiX, FiChevronDown, FiPhone } from 'react-icons/fi';
import { MdFlight, MdHotel, MdDirectionsCar, MdPalette } from 'react-icons/md';
import { GiWorld, GiMountainCave, GiModernCity, GiPalmTree } from 'react-icons/gi';
import { TbBuildingCastle } from 'react-icons/tb';

const WHATSAPP_BOOK_URL =
  'https://wa.me/918368273091?text=Hello%20Travelya!%20I%20want%20to%20book%20a%20travel%20package.%20Please%20share%20details.';

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    {
      name: 'Destinations',
      href: '/destinations',
      dropdown: [
        { name: 'All Destinations', href: '/destinations?category=all', icon: <MdFlight />, color: 'text-yellow-600' },
        { name: 'Beach Holidays', href: '/destinations?category=beach', icon: <GiPalmTree />, color: 'text-blue-500' },
        { name: 'Mountain Getaways', href: '/destinations?category=mountain', icon: <GiMountainCave />, color: 'text-emerald-600' },
        { name: 'Cultural Heritage', href: '/destinations?category=cultural', icon: <TbBuildingCastle />, color: 'text-purple-600' },
        { name: 'City Tours', href: '/destinations?category=city', icon: <GiModernCity />, color: 'text-cyan-600' },
      ],
    },
    {
      name: 'Services',
      href: '/services',
      dropdown: [
        { name: 'Flight Booking', href: '/services?service=flight', icon: <MdFlight />, color: 'text-sky-600' },
        { name: 'Hotel Reservation', href: '/services?service=hotel', icon: <MdHotel />, color: 'text-amber-600' },
        { name: 'Car Rental', href: '/services?service=car', icon: <MdDirectionsCar />, color: 'text-lime-600' },
        { name: 'Tour Packages', href: '/services?service=tour', icon: <GiWorld />, color: 'text-green-600' },
        { name: 'Visa Assistance', href: '/services?service=visa', icon: '📝', color: 'text-rose-600' },
        { name: 'Travel Insurance', href: '/services?service=insurance', icon: '🛡️', color: 'text-teal-600' },
      ],
    },
    { name: 'Gallery', href: '/gallery' },
    { name: 'About', href: '/aboutus' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-gradient-to-r from-emerald-700/95 via-lime-700/95 to-yellow-600/95 backdrop-blur-xl shadow-2xl py-3'
            : 'bg-gradient-to-r from-emerald-500 via-lime-500 to-yellow-400 py-4 shadow-xl'
        }`}
      >
        <div className="container mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex items-center justify-between gap-2">
            {/* Logo -> Home */}
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center space-x-2 sm:space-x-3 group cursor-pointer min-w-0"
            >
              <div className="relative shrink-0">
                <div className="absolute -inset-3 bg-gradient-to-r from-emerald-400 via-yellow-300 to-lime-400 rounded-full blur-xl opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />
                <div className="relative bg-gradient-to-br from-white via-emerald-50 to-yellow-50 p-2 sm:p-2.5 rounded-2xl shadow-2xl transform transition-all duration-500 group-hover:scale-105 group-hover:rotate-3 border-2 border-white/30">
                  {!logoError ? (
                    <div className="w-8 h-8 sm:w-10 sm:h-10 relative flex items-center justify-center overflow-hidden">
                      <Image
                        src="/logo.png"
                        alt="Travelya Logo"
                        fill
                        sizes="40px"
                        className="object-contain"
                        onError={() => setLogoError(true)}
                      />
                    </div>
                  ) : (
                    <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center">
                      <MdFlight className="text-2xl sm:text-3xl text-emerald-600 transform -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                    </div>
                  )}
                </div>
                <div className="hidden sm:block absolute -top-2 -right-2 text-xs font-bold bg-gradient-to-r from-yellow-400 to-amber-500 text-white px-2 py-0.5 rounded-full animate-bounce">
                  ✨
                </div>
              </div>

              <div className="flex flex-col min-w-0">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white drop-shadow-md truncate">
                  Travelya
                </span>
                <span className="hidden sm:block text-[11px] font-semibold tracking-widest text-yellow-100">
                  EXPLORE • DREAM • DISCOVER
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <div
                    key={link.name}
                    className="relative group"
                    onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setActiveDropdown(null)}
                      className={`relative px-4 py-2.5 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-1.5 overflow-hidden ${
                        isActive
                          ? 'bg-white/25 text-white border border-white/40 shadow-md'
                          : 'text-white/95 hover:text-white hover:bg-white/15 border border-transparent hover:border-white/30'
                      }`}
                    >
                      <span className="relative drop-shadow-sm">{link.name}</span>
                      {link.dropdown && (
                        <FiChevronDown
                          className={`relative transform transition-transform duration-300 ${
                            activeDropdown === link.name ? 'rotate-180' : ''
                          }`}
                        />
                      )}
                    </Link>

                    {/* Desktop Dropdown */}
                    {link.dropdown && activeDropdown === link.name && (
                      <div className="absolute left-0 pt-2 w-72 z-50">
                        <div className="bg-gradient-to-br from-emerald-50 via-lime-50 to-yellow-50 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/60 overflow-hidden">
                          <div className="bg-gradient-to-r from-emerald-600 via-lime-600 to-yellow-500 p-4 text-white">
                            <div className="flex items-center space-x-2">
                              {link.name === 'Destinations' ? (
                                <GiWorld className="text-xl" />
                              ) : (
                                <MdPalette className="text-xl" />
                              )}
                              <span className="font-bold">{link.name}</span>
                            </div>
                          </div>

                          <div className="p-2">
                            {link.dropdown.map((item) => (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setActiveDropdown(null)}
                                className="group/item flex items-center space-x-4 px-4 py-3 rounded-xl hover:bg-white hover:shadow-md transition-all duration-200"
                              >
                                <div
                                  className={`text-2xl ${item.color} transform group-hover/item:scale-110 transition-transform duration-200`}
                                >
                                  {item.icon}
                                </div>
                                <div className="flex-1">
                                  <span className="font-semibold text-gray-800 group-hover/item:text-emerald-700">
                                    {item.name}
                                  </span>
                                </div>
                                <div className="opacity-0 group-hover/item:opacity-100 transition-opacity duration-200">
                                  <div className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-emerald-400 rounded-full" />
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop Book Now */}
            <div className="hidden xl:flex items-center">
              <a
                href={WHATSAPP_BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group inline-flex items-center"
              >
                <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 rounded-full blur-lg opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300" />
                <div className="relative bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 text-white font-bold px-6 py-2.5 rounded-2xl transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl border-2 border-white/30">
                  <span className="flex items-center space-x-2.5 drop-shadow-sm">
                    <MdFlight className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                    <span className="tracking-wider">BOOK NOW</span>
                  </span>
                  <div className="absolute -top-2 -right-2 text-xs bg-white text-amber-600 px-1.5 py-0.5 rounded-full font-bold shadow">
                    ✈️
                  </div>
                </div>
              </a>
            </div>

            {/* Mobile Actions */}
            <div className="xl:hidden flex items-center space-x-2 sm:space-x-3 shrink-0">
              <a
                href={WHATSAPP_BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group inline-flex items-center"
              >
                <div className="relative bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 text-white font-bold px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border-2 border-white/30 shadow-lg hover:scale-105 transition-transform">
                  <span className="flex items-center space-x-1 sm:space-x-1.5 text-xs sm:text-sm">
                    <MdFlight className="-rotate-45" />
                    <span className="tracking-wide">BOOK</span>
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="relative bg-white/15 backdrop-blur-md p-2.5 rounded-xl border border-white/30 hover:border-white/50 transition-all duration-300"
              >
                {isMenuOpen ? (
                  <FiX className="text-2xl text-white" />
                ) : (
                  <FiMenu className="text-2xl text-white" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`xl:hidden overflow-hidden transition-all duration-500 ${
              isMenuOpen ? 'max-h-[750px] opacity-100 mt-4' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="bg-gradient-to-br from-emerald-700/95 via-lime-700/95 to-yellow-600/95 backdrop-blur-xl rounded-2xl p-4 border border-white/30 shadow-2xl space-y-1">
              {navLinks.map((link) => {
                const isExpanded = mobileDropdown === link.name;
                return (
                  <div key={link.name}>
                    <div className="flex items-center justify-between">
                      <Link
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex-1 text-white font-semibold px-4 py-3 rounded-xl hover:bg-white/20 transition-all"
                      >
                        {link.name}
                      </Link>
                      {link.dropdown && (
                        <button
                          type="button"
                          onClick={() =>
                            setMobileDropdown(isExpanded ? null : link.name)
                          }
                          aria-label={`Toggle ${link.name} submenu`}
                          className="p-3 text-white hover:bg-white/20 rounded-xl transition-all"
                        >
                          <FiChevronDown
                            className={`transform transition-transform duration-300 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {link.dropdown && isExpanded && (
                      <div className="pl-4 pr-2 pb-2 space-y-1">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => {
                              setIsMenuOpen(false);
                              setMobileDropdown(null);
                            }}
                            className="flex items-center space-x-3 px-4 py-2 rounded-lg text-sm text-white/90 hover:bg-white/20 transition-all"
                          >
                            <span>{item.icon}</span>
                            <span>{item.name}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="mt-4 pt-4 border-t border-white/30 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:+918368273091"
                  className="flex items-center justify-center space-x-2 bg-white/15 backdrop-blur-md text-white py-3 px-4 rounded-xl border border-white/30 hover:bg-white/25 transition-all font-semibold"
                >
                  <FiPhone />
                  <span>Call Us</span>
                </a>
                <a
                  href={WHATSAPP_BOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 text-white py-3 px-4 rounded-xl font-bold shadow-lg border border-white/30 hover:opacity-95 transition-all"
                >
                  <MdFlight className="-rotate-45" />
                  <span>BOOK NOW</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
