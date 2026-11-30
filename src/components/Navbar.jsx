import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Menu,
  X,
  Phone,
  Clock,
  Layers,
  ChevronDown,
  Sparkles,
  Settings,
  MapPin,
  ShieldCheck
} from 'lucide-react';

export function Navbar({
  activeTab,
  setActiveTab,
  language,
  setLanguage,
  selectedState = "All India",
  onSelectState = () => { },
  onOpenAiChat,
  compareListCount = 0,
  onOpenCompare
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredTab, setHoveredTab] = useState(null);

  const navItems = [
    { id: 'home', label: language === 'hi' ? 'होम' : 'Home' },
    { id: 'profile', label: language === 'hi' ? 'पात्रता जांच' : 'Eligibility' },
    { id: 'browse', label: language === 'hi' ? 'योजनाएं' : 'Schemes' },
    { id: 'checklist', label: language === 'hi' ? 'चेकलिस्ट' : 'Checklist' },
    { id: 'partners', label: language === 'hi' ? 'सहयोगी केंद्र' : 'Partners' },
    { id: 'about', label: language === 'hi' ? 'जानकारी' : 'About' },
  ];

  // Pill stays smoothly on hovered tab, or springs back to activeTab on leave
  const activePillId = hoveredTab ?? (navItems.some(n => n.id === activeTab) ? activeTab : null);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md shadow-[0_4px_20px_-4px_rgba(11,30,61,0.08)] border-b border-slate-200/70">
      {/* 0. Subtle 2.5px National Tricolor Accent Hairline */}
      <div className="h-[2.5px] w-full bg-gradient-to-r from-[#FF9933] via-white to-[#138808]"></div>

      {/* 1. Crisp Dark Midnight Navy Top Utility Bar */}
      <div className="bg-[#06152e] text-slate-300 text-[11px] py-1.5 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          {/* Left: Helpline & Hours */}
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="tel:1800112005"
              className="flex items-center gap-1.5 text-slate-300 hover:text-white transition"
            >
              <Phone className="w-3 h-3 text-[#EE3E23] shrink-0" />
              <span>Helpline: <strong className="font-semibold text-white tracking-wide">1800 11 2005</strong></span>
            </a>

            <div className="hidden md:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3 h-3 text-[#EE3E23] shrink-0" />
              <span>Mon - Sat · 9:00 AM - 6:00 PM</span>
            </div>
          </div>

          {/* Right: Clean Utility Links */}
          <div className="flex items-center gap-3 sm:gap-4 text-[11px] text-slate-300">
            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className="hidden sm:inline-flex items-center gap-1 text-emerald-400/90 hover:text-emerald-300 transition focus:outline-none"
            >
              <ShieldCheck className="w-3 h-3" />
              <span>DPDP Compliant</span>
            </button>
            <span className="hidden sm:inline text-slate-700">|</span>
            <button
              type="button"
              onClick={() => setActiveTab('admin')}
              className="hover:text-white transition focus:outline-none font-medium"
            >
              Admin Portal
            </button>
            <span className="text-slate-700">|</span>
            <a
              href="https://pgportal.gov.in"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              CPGRAMS
            </a>
          </div>
        </div>
      </div>

      {/* 2. Elevated Main Navigation Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-[74px] gap-3">

          {/* Brand Logo (Golden Double-Ring Circular Ashoka Emblem + Royal Wordmark) */}
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer shrink-0 select-none group"
          >
            <div className="w-11 h-11 overflow-hidden rounded-full border border-amber-700/35 ring-2 ring-amber-600/15 bg-[#EFE8DA] shadow-xs group-hover:scale-105 group-hover:ring-amber-500/35 transition-all duration-300 shrink-0 flex items-center justify-center">
              <img
                src="/images/logo.jpeg"
                alt="UdyamSathi Emblem"
                className="w-full h-full object-cover object-center scale-110"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-[20px] sm:text-[21px] tracking-tight text-[#0B1E3D] leading-none">
                Udyam<span className="text-[#EE3E23]">Sathi</span>
              </span>
              <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#9A6B38] mt-1 hidden sm:block">
                सत्यमेव जयते · National Portal
              </span>
            </div>
          </div>

          {/* FRAMER MOTION SLIDING PILL NAV CAPSULE (Inspired by SlideTabs design) */}
          <nav
            onMouseLeave={() => setHoveredTab(null)}
            className="hidden lg:flex items-center rounded-full border border-[#0B1E3D]/15 bg-[#F7F8FA] p-1 shadow-xs"
          >
            {navItems.map((item) => {
              const isPillHere = activePillId === item.id;
              const isSelectedRoute = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setHoveredTab(item.id)}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative px-4 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 focus:outline-none ${isPillHere ? 'text-white' : 'text-[#0B1E3D]'
                    }`}
                >
                  {isPillHere && (
                    <motion.span
                      layoutId="navbar-sliding-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0B1E3D] shadow-sm z-0"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isSelectedRoute && (
                      <span className={`w-1.5 h-1.5 rounded-full ${isPillHere ? 'bg-[#EE3E23]' : 'bg-[#EE3E23]'}`}></span>
                    )}
                    <span>{item.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {compareListCount > 0 && (
              <button
                type="button"
                onClick={onOpenCompare}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-blue-200 bg-blue-50 text-blue-700 text-xs font-semibold hover:bg-blue-100 transition focus:outline-none"
              >
                <Layers className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Compare ({compareListCount})</span>
              </button>
            )}

            {/* Quick Search Icon */}
            <button
              type="button"
              onClick={() => setActiveTab('browse')}
              className="hidden xl:inline-flex p-2 rounded-full text-[#182B49] hover:text-[#EE3E23] hover:bg-slate-100 transition focus:outline-none"
              title="Search Government Schemes"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Warm Cream Aesthetic State Pill */}
            <div className="relative flex items-center rounded-full border border-amber-900/15 bg-[#F7F5F0] hover:border-[#EE3E23]/40 transition-colors max-w-[122px] sm:max-w-none shadow-2xs">
              <MapPin className="w-3.5 h-3.5 text-[#EE3E23] ml-2.5 shrink-0 pointer-events-none" />
              <select
                value={selectedState}
                onChange={(e) => onSelectState(e.target.value)}
                aria-label="Select State"
                title="Switch Portal State"
                className="appearance-none bg-transparent pl-1.5 pr-6 py-1.5 text-[11px] sm:text-xs font-semibold text-[#0B1E3D] focus:outline-none cursor-pointer truncate"
              >
                <option value="All India">All India</option>
                <option value="Uttar Pradesh">Uttar Pradesh</option>
                <option value="Punjab">Punjab</option>
              </select>
              <ChevronDown className="w-3 h-3 text-[#9A6B38] right-2.5 absolute pointer-events-none" />
            </div>

            {/* Soft Language Toggle Pill */}
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200/80 text-[#0B1E3D] text-xs font-semibold transition focus:outline-none"
              title="Switch Language"
            >
              <span>{language === 'en' ? 'Eng' : 'हिन्दी'}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {/* Sleek Midnight Navy Pill CTA Button with Framer Hover */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenAiChat}
              className="group inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-[#0B1E3D] hover:bg-[#EE3E23] text-white text-xs font-semibold shadow-sm hover:shadow-md transition-colors duration-300 whitespace-nowrap focus:outline-none"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
              </span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0 group-hover:rotate-12 transition-transform duration-300" />
              <span className="sm:hidden">AI</span>
              <span className="hidden sm:inline">Ask Scheme AI</span>
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full text-[#0B1E3D] hover:bg-slate-100 border border-slate-200 transition focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer with Framer Motion Slide */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-slate-200 bg-white px-4 shadow-xl"
          >
            <div className="pt-3 pb-5 space-y-1">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition ${isActive
                      ? 'text-white bg-[#0B1E3D] font-semibold'
                      : 'text-[#182B49] hover:bg-slate-50'
                      }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('admin');
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold border border-slate-300 text-slate-700"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>Admin Desk</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setLanguage(language === 'en' ? 'hi' : 'en');
                    setMobileMenuOpen(false);
                  }}
                  className="px-4 py-2 rounded-full text-xs font-semibold bg-[#06152e] text-white"
                >
                  {language === 'en' ? 'हिन्दी' : 'English'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
