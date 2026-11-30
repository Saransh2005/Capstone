import React, { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Sparkles, 
  FileCheck2, 
  BookOpen, 
  CheckSquare, 
  MapPin, 
  HelpCircle, 
  ArrowRight, 
  ShieldCheck, 
  Scale, 
  Search, 
  Filter, 
  CheckCircle2, 
  Layers, 
  Printer, 
  Award,
  Users,
  Coins,
  Compass,
  Landmark,
  Briefcase,
  Hammer,
  Store,
  Utensils,
  ChevronRight,
  Server,
  Wifi,
  WifiOff,
  ExternalLink,
  PhoneCall,
  Clock,
  Check
} from 'lucide-react';

import { translations } from './data/locales';
import { INITIAL_SCHEMES } from './data/schemes';
import { INITIAL_PARTNERS } from './data/partners';
import { evaluateAllSchemes } from './services/eligibilityEngine';
import { getSchemes, getPartners, checkBackendStatus, resetDatabaseApi } from './services/api';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProfileForm } from './components/ProfileForm';
import { SchemeCard } from './components/SchemeCard';
import { WhatIfSimulator } from './components/WhatIfSimulator';
import { SchemeDetailModal } from './components/SchemeDetailModal';
import { SchemeComparisonModal } from './components/SchemeComparisonModal';
import { ReadinessChecklist } from './components/ReadinessChecklist';
import { PartnerLocator } from './components/PartnerLocator';
import { AIAssistantChat } from './components/AIAssistantChat';
import { AdminPanel } from './components/AdminPanel';
import { SummaryPrintView } from './components/SummaryPrintView';
import { AboutDisclaimerView } from './components/AboutDisclaimerView';

const TAB_TO_PATH = {
  home: "/home",
  profile: "/eligibility",
  results: "/results",
  browse: "/schemes",
  checklist: "/checklist",
  partners: "/partners",
  about: "/about",
  admin: "/admin",
  print: "/print"
};

const PATH_TO_TAB = {
  "/": "home",
  "/home": "home",
  "/eligibility": "profile",
  "/profile": "profile",
  "/results": "results",
  "/scheme": "browse",
  "/schemes": "browse",
  "/checklist": "checklist",
  "/partners": "partners",
  "/about": "about",
  "/admin": "admin",
  "/print": "print"
};

export function App() {
  const [language, setLanguage] = useState("en");
  const t = translations[language] || translations.en;

  const location = useLocation();
  const navigate = useNavigate();
  const normalizedPath = location.pathname.replace(/\/+$/, "").toLowerCase() || "/";
  const activeTab = PATH_TO_TAB[normalizedPath] || "home";

  // Redirect unknown URLs cleanly to /home
  useEffect(() => {
    if (!PATH_TO_TAB[normalizedPath]) {
      navigate("/home", { replace: true });
    }
  }, [normalizedPath, navigate]);

  const setActiveTab = (tabId) => {
    const targetPath = TAB_TO_PATH[tabId] || "/home";
    navigate(targetPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const [selectedState, setSelectedState] = useState("All India"); // "All India" | "Uttar Pradesh" | "Punjab"
  const [includeCentralInState, setIncludeCentralInState] = useState(false); // Default: strictly show selected State schemes only
  
  // Schemes and Partners state (v3 cache keys include expanded UP & Punjab datasets)
  const [schemes, setSchemes] = useState(() => {
    const saved = localStorage.getItem("udyamsathi_schemes_v3");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_SCHEMES;
  });

  const [partners, setPartners] = useState(() => {
    const saved = localStorage.getItem("udyamsathi_partners_v3");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_PARTNERS;
  });

  // User Profile
  const [userProfile, setUserProfile] = useState({
    social_category: "SC",
    gender: "female",
    age: 29,
    business_stage: "new",
    sector: "manufacturing",
    annual_income: 220000,
    state: "Uttar Pradesh",
    district: "Lucknow",
    location_type: "rural",
    support_needed: "loan",
    udyam_registered: true,
    disability_status: false,
    is_artisan: false,
    existing_default: false,
    education: "12th_pass"
  });

  const [originalProfile, setOriginalProfile] = useState({ ...userProfile });

  // Document checklist ticks
  const [checkedDocs, setCheckedDocs] = useState({
    id_proof: true,
    caste_cert: true,
    udyam_reg: true,
    bank_statement: true
  });

  // Modal & Drawers
  const [selectedEvaluationForDetail, setSelectedEvaluationForDetail] = useState(null);
  const [selectedSchemeForChecklist, setSelectedSchemeForChecklist] = useState(null);
  const [compareList, setCompareList] = useState([]); // array of scheme IDs
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [isAiChatOpen, setIsAiChatOpen] = useState(false);

  // Results & Browse Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBenefitType, setFilterBenefitType] = useState("all");
  const [filterAgency, setFilterAgency] = useState("all");

  // Save to localStorage when schemes or partners change
  useEffect(() => {
    localStorage.setItem("udyamsathi_schemes_v3", JSON.stringify(schemes));
  }, [schemes]);

  useEffect(() => {
    localStorage.setItem("udyamsathi_partners_v3", JSON.stringify(partners));
  }, [partners]);

  // Global State Selector Sync
  const handleStateChange = (newState) => {
    setSelectedState(newState);
    if (newState === "Uttar Pradesh") {
      setUserProfile(prev => ({ ...prev, state: "Uttar Pradesh", district: "Lucknow" }));
    } else if (newState === "Punjab") {
      setUserProfile(prev => ({ ...prev, state: "Punjab", district: "Ludhiana" }));
    }
  };

  // State-aware Visual & Copy Configuration (using user's custom photos in public/images/)
  const stateVisuals = useMemo(() => {
    if (selectedState === "Uttar Pradesh") {
      return {
        heroVideo: "/images/noida.mp4",
        heroImg: "/images/hero-up.jpg",
        heroFallback: "/images/hero-architecture.jpg",
        heroLine1: "Welcome to Uttar Pradesh",
        heroLine2: "ODOP & Udyam Scheme Portal",
        heroSubtitle: "Empowering ODOP artisans, SC/ST, Women & young founders across all 75 districts of Uttar Pradesh.",
        stripText: "Showing exclusive Uttar Pradesh State Schemes (ODOP Margin Money, CM YUVA, Vishwakarma Shram Samman & UPKVIB).",
        poster1: {
          img: "/images/up1.jpeg",
          alt: "Uttar Pradesh — Agra Taj Heritage & ODOP Crafts",
          title: "UP One District One Product",
          subtitle: "Up to ₹20L Margin Money Across 75 Districts",
          action: () => {
            setUserProfile(prev => ({ ...prev, state: "Uttar Pradesh", sector: "manufacturing" }));
            setActiveTab("results");
          }
        },
        poster2: {
          img: "/images/up2.jpeg",
          alt: "Uttar Pradesh — Kashi Dawn & Gramodyog",
          title: "CM YUVA & Gramodyog",
          subtitle: "Interest-Free Loans up to ₹5L – ₹10L (UPKVIB)",
          action: () => {
            setUserProfile(prev => ({ ...prev, state: "Uttar Pradesh", location_type: "rural" }));
            setActiveTab("results");
          }
        },
        poster3: {
          img: "/images/up3.jpeg",
          alt: "Varanasi Ghats — UP Artisan Empowerment",
          title: "Vishwakarma Shram Samman",
          subtitle: "Free Training + ₹15k Toolkits for UP Artisans",
          action: () => {
            setUserProfile(prev => ({ ...prev, state: "Uttar Pradesh", is_artisan: true }));
            setActiveTab("results");
          }
        }
      };
    }

    if (selectedState === "Punjab") {
      return {
        heroVideo: "/images/punjab.mp4",
        heroImg: "/images/hero-punjab.jpg",
        heroFallback: "/images/hero-architecture.jpg",
        heroLine1: "Welcome to Punjab Apna",
        heroLine2: "Karobar & MSME Portal",
        heroSubtitle: "Accelerating micro-enterprises, SC/Women founders & agro-industries across all 23 districts of Punjab.",
        stripText: "Showing exclusive Punjab State Schemes (IBDP Interest Subsidy, PSCFC & BACKFINCO Concessional Loans).",
        poster1: {
          img: "/images/poster-punjab.jpg",
          alt: "Punjab — Harmandir Sahib Apna Karobar Heritage",
          title: "Punjab IBDP & Apna Karobar",
          subtitle: "5% Interest Subvention & 100% Duty Exemptions",
          action: () => {
            setUserProfile(prev => ({ ...prev, state: "Punjab", udyam_registered: true }));
            setActiveTab("results");
          }
        },
        poster2: {
          img: "/images/poster-udyami.jpg",
          alt: "Atmanirbhar Udyami — Punjab Artisans & MSMEs",
          title: "BACKFINCO & BC Support",
          subtitle: "5%–6% p.a. Loans up to ₹10L for BC & Minorities",
          action: () => {
            setUserProfile(prev => ({ ...prev, state: "Punjab", social_category: "OBC" }));
            setActiveTab("results");
          }
        },
        poster3: {
          img: "/images/Statue of Unity,.jpeg",
          alt: "Statue of Unity — PSCFC SC Empowerment",
          title: "PSCFC SC Self-Employment",
          subtitle: "Concessional Loans up to ₹15L + Direct Subsidy",
          action: () => {
            setUserProfile(prev => ({ ...prev, state: "Punjab", social_category: "SC" }));
            setActiveTab("results");
          }
        }
      };
    }

    // "All India" (Common / Central Schemes Edition)
    return {
      heroVideo: "/images/bg.mp4",
      heroImg: "/images/hero-architecture.jpg",
      heroFallback: "https://images.unsplash.com/photo-1597040663342-45b6af3d91a5?q=80&w=2000&auto=format&fit=crop",
      heroLine1: "Welcome to the National",
      heroLine2: "Scheme & Enterprise Portal",
      heroSubtitle: "The most transparent guide to starting, funding, and scaling marginalized enterprises across India.",
      stripText: "Showing PAN-India Common Central Schemes (Stand-Up India, PMMY Mudra, PMEGP, PM Vishwakarma, CGTMSE & more).",
      poster1: {
        img: "/images/india.jpeg",
        alt: "Incredible India Heritage Architecture & Peacock",
        title: "National Artisan Mission",
        subtitle: "PM Vishwakarma 18 Trades & Common Grants",
        action: () => {
          setUserProfile(prev => ({ ...prev, is_artisan: true }));
          setActiveTab("results");
        }
      },
      poster2: {
        img: "/images/india1.jpeg",
        alt: "INDIA Taj Mahal Agra Poster",
        title: "PAN-India Central Schemes",
        subtitle: "14 Common National Schemes (PMMY, PMEGP, CGTMSE)",
        action: () => setActiveTab("browse")
      },
      poster3: {
        img: "/images/Statue of Unity,.jpeg",
        alt: "Statue of Unity — Ek Bharat Shreshtha Bharat",
        title: "Inclusive Growth & Unity",
        subtitle: "Stand-Up India & SC/ST/Women Capital Support",
        action: () => {
          setUserProfile(prev => ({ ...prev, social_category: "SC" }));
          setActiveTab("results");
        }
      }
    };
  }, [selectedState]);

  // Backend Status (MERN API)
  const [backendStatus, setBackendStatus] = useState({ status: 'checking' });

  // Sync with Express MERN Backend on mount
  useEffect(() => {
    let isMounted = true;
    async function initBackend() {
      const status = await checkBackendStatus();
      if (isMounted) setBackendStatus(status);
      if (status.status === 'online') {
        const remoteSchemes = await getSchemes();
        if (isMounted && remoteSchemes?.length) {
          setSchemes(remoteSchemes);
        }
        const remotePartners = await getPartners();
        if (isMounted && remotePartners?.length) {
          setPartners(remotePartners);
        }
      }
    }
    initBackend();
    return () => { isMounted = false; };
  }, []);

  // Compute live deterministic evaluations whenever profile or schemes change
  const evaluations = useMemo(() => {
    return evaluateAllSchemes(schemes, userProfile);
  }, [schemes, userProfile]);

  // Filtered evaluations for results & browse tabs:
  // - If "All India" (Central): strictly show ONLY Common/Central schemes (!s.applicableStates)
  // - If a State ("Uttar Pradesh" or "Punjab") is selected: strictly show ONLY that State's schemes unless user toggles includeCentralInState
  const filteredEvaluations = useMemo(() => {
    const filtered = evaluations.filter(ev => {
      const s = ev.scheme;
      const isStateSpecific = Array.isArray(s.applicableStates) && s.applicableStates.length > 0;

      if (selectedState === "All India") {
        // Central view: show Common/National schemes only
        if (isStateSpecific) return false;
      } else {
        // State view ("Uttar Pradesh" or "Punjab")
        const matchesThisState = isStateSpecific && s.applicableStates.includes(selectedState);
        if (includeCentralInState) {
          // Show selected state schemes + common central schemes
          if (isStateSpecific && !matchesThisState) return false;
        } else {
          // Strict State-only view
          if (!matchesThisState) return false;
        }
      }

      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesName = s.name.toLowerCase().includes(q) || (s.name_hi && s.name_hi.includes(q));
        const matchesAgency = s.agency.toLowerCase().includes(q);
        const matchesTarget = s.target_group.toLowerCase().includes(q);
        if (!matchesName && !matchesAgency && !matchesTarget) return false;
      }
      if (filterBenefitType !== "all" && s.benefit_type !== filterBenefitType) return false;
      if (filterAgency !== "all" && !s.agency.toLowerCase().includes(filterAgency.toLowerCase())) return false;
      return true;
    });

    if (selectedState !== "All India") {
      return [...filtered].sort((a, b) => {
        const aIsState = Array.isArray(a.scheme.applicableStates) && a.scheme.applicableStates.includes(selectedState) ? 1 : 0;
        const bIsState = Array.isArray(b.scheme.applicableStates) && b.scheme.applicableStates.includes(selectedState) ? 1 : 0;
        return bIsState - aIsState;
      });
    }
    return filtered;
  }, [evaluations, selectedState, includeCentralInState, searchQuery, filterBenefitType, filterAgency]);

  // Compare toggles
  const handleToggleCompare = (schemeId) => {
    if (compareList.includes(schemeId)) {
      setCompareList(prev => prev.filter(id => id !== schemeId));
    } else {
      if (compareList.length >= 3) {
        alert("You can compare up to 3 schemes simultaneously.");
        return;
      }
      setCompareList(prev => [...prev, schemeId]);
    }
  };

  const schemesToCompare = schemes.filter(s => compareList.includes(s.id));

  // If in Print Mode, render clean print layout
  if (activeTab === "print") {
    return (
      <SummaryPrintView
        profile={userProfile}
        evaluations={evaluations}
        checkedDocs={checkedDocs}
        partners={partners}
        onBack={() => setActiveTab("results")}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] selection:bg-[#EE3E23] selection:text-white max-w-full overflow-x-hidden">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        language={language}
        setLanguage={setLanguage}
        selectedState={selectedState}
        onSelectState={handleStateChange}
        t={t}
        onOpenAiChat={() => setIsAiChatOpen(true)}
        compareListCount={compareList.length}
        onOpenCompare={() => setShowCompareModal(true)}
      />

      {/* Main Content Area (Consistent max-w-6xl alignment across all inner tabs) */}
      <main className={`flex-1 w-full overflow-x-hidden ${activeTab === "home" ? "" : "max-w-6xl mx-auto px-4 sm:px-6 py-8"}`}>
        
        {/* VIEW 1: HOME PAGE (Full-bleed matching EGovt layout) */}
        {activeTab === "home" && (
          <div className="w-full animate-fadeIn">
            
            {/* 1. FULL-BLEED ARCHITECTURAL HERO (State-Aware Video/Image) */}
            <section className="relative w-full min-h-[480px] sm:min-h-[560px] flex items-center bg-[#071326] overflow-hidden">
              {stateVisuals.heroVideo ? (
                <motion.video
                  key={stateVisuals.heroVideo}
                  src={stateVisuals.heroVideo}
                  poster={stateVisuals.heroImg}
                  autoPlay
                  loop
                  muted
                  playsInline
                  initial={{ opacity: 0.35, scale: 1.03 }}
                  animate={{ opacity: 0.9, scale: 1 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              ) : (
                <motion.img 
                  key={stateVisuals.heroImg}
                  src={stateVisuals.heroImg}
                  alt={`${selectedState} Heritage Architecture`}
                  initial={{ opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 0.9, scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  onError={(e) => {
                    e.currentTarget.src = stateVisuals.heroFallback;
                  }}
                />
              )}
              {/* Layered Atmospheric Midnight Navy & Vignette Scrim */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#071326]/90 via-[#0B1E3D]/55 to-[#0B1E3D]/15 pointer-events-none"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#071326]/70 via-transparent to-[#071326]/25 pointer-events-none"></div>

              {/* Hero Text Container */}
              <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 pt-12 pb-28 sm:pb-32">
                <motion.div
                  key={selectedState + "-hero"}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-2xl space-y-5"
                >
                  {selectedState !== "All India" && (
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] font-semibold uppercase tracking-wider shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-[#EE3E23] animate-pulse" />
                      <MapPin className="w-3 h-3 text-[#FF8A75]" />
                      <span>{selectedState} Regional Edition</span>
                    </span>
                  )}

                  <h1 className="text-3xl sm:text-[44px] lg:text-[50px] font-extrabold text-white leading-[1.12] tracking-tight drop-shadow-sm">
                    {stateVisuals.heroLine1}
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-amber-200">
                      {stateVisuals.heroLine2}
                    </span>
                  </h1>

                  <p className="max-w-xl text-xs sm:text-[15px] text-slate-100/90 leading-relaxed font-normal">
                    {stateVisuals.heroSubtitle}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3.5">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => setActiveTab("profile")}
                      className="px-7 py-3 rounded-full bg-[#EE3E23] hover:bg-[#d63219] text-white text-xs sm:text-sm font-semibold transition shadow-lg shadow-[#EE3E23]/30 cursor-pointer"
                    >
                      Discover More
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => setActiveTab("browse")}
                      className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-medium text-white transition cursor-pointer"
                    >
                      Browse {selectedState === "All India" ? "All" : selectedState} Schemes →
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* 2. FULL-BLEED CORAL-RED SECTION WITH SINGLE UNIFIED 6-COLUMN FLOATING BAR */}
            <section className="w-full bg-gradient-to-r from-[#EE3E23] via-[#e34227] to-[#EE3E23] pb-12 sm:pb-14">
              <div className="max-w-6xl mx-auto px-4 sm:px-6">
                
                {/* Single Unified Floating Crisp Bar overlapping Hero */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="-mt-16 sm:-mt-20 relative z-20 bg-white rounded-2xl shadow-[0_20px_50px_rgba(11,30,61,0.18)] border border-slate-200/80 overflow-hidden grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-100"
                >
                  
                  {/* Col 1: SC & ST Founders */}
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => {
                      setUserProfile(prev => ({ ...prev, social_category: "SC" }));
                      setActiveTab("results");
                    }}
                    className="py-7 px-4 flex flex-col items-center justify-center text-center hover:bg-[#F7F5F0]/70 transition-colors group cursor-pointer"
                  >
                    <Landmark className="w-10 h-10 text-[#EE3E23] stroke-[1.35] mb-3 group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-xs sm:text-[13px] font-semibold text-[#0B1E3D] leading-snug">
                      SC &amp; ST
                      <br />
                      Founders
                    </span>
                  </motion.button>

                  {/* Col 2: Women Entrepreneurs */}
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => {
                      setUserProfile(prev => ({ ...prev, gender: "female" }));
                      setActiveTab("results");
                    }}
                    className="py-7 px-4 flex flex-col items-center justify-center text-center hover:bg-[#F7F5F0]/70 transition-colors group cursor-pointer"
                  >
                    <Briefcase className="w-10 h-10 text-[#EE3E23] stroke-[1.35] mb-3 group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-xs sm:text-[13px] font-semibold text-[#0B1E3D] leading-snug">
                      Women
                      <br />
                      Entrepreneurs
                    </span>
                  </motion.button>

                  {/* Col 3: Traditional Artisans */}
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => {
                      setUserProfile(prev => ({ ...prev, is_artisan: true }));
                      setActiveTab("results");
                    }}
                    className="py-7 px-4 flex flex-col items-center justify-center text-center hover:bg-[#F7F5F0]/70 transition-colors group cursor-pointer"
                  >
                    <Hammer className="w-10 h-10 text-[#EE3E23] stroke-[1.35] mb-3 group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-xs sm:text-[13px] font-semibold text-[#0B1E3D] leading-snug">
                      Traditional
                      <br />
                      Artisans
                    </span>
                  </motion.button>

                  {/* Col 4: Street Vendors */}
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => {
                      setUserProfile(prev => ({ ...prev, business_stage: "existing" }));
                      setActiveTab("results");
                    }}
                    className="py-7 px-4 flex flex-col items-center justify-center text-center hover:bg-[#F7F5F0]/70 transition-colors group cursor-pointer"
                  >
                    <Store className="w-10 h-10 text-[#EE3E23] stroke-[1.35] mb-3 group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-xs sm:text-[13px] font-semibold text-[#0B1E3D] leading-snug">
                      Street Vendors
                      <br />
                      &amp; Micro Units
                    </span>
                  </motion.button>

                  {/* Col 5: Food Processing */}
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => {
                      setUserProfile(prev => ({ ...prev, sector: "manufacturing" }));
                      setActiveTab("results");
                    }}
                    className="py-7 px-4 flex flex-col items-center justify-center text-center hover:bg-[#F7F5F0]/70 transition-colors group cursor-pointer"
                  >
                    <Utensils className="w-10 h-10 text-[#EE3E23] stroke-[1.35] mb-3 group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-xs sm:text-[13px] font-semibold text-[#0B1E3D] leading-snug">
                      Food &amp;
                      <br />
                      ODOP Grant
                    </span>
                  </motion.button>

                  {/* Col 6: Credit Guarantee */}
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => {
                      setFilterBenefitType("guarantee");
                      setActiveTab("browse");
                    }}
                    className="py-7 px-4 flex flex-col items-center justify-center text-center hover:bg-[#F7F5F0]/70 transition-colors group cursor-pointer"
                  >
                    <Scale className="w-10 h-10 text-[#EE3E23] stroke-[1.35] mb-3 group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-xs sm:text-[13px] font-semibold text-[#0B1E3D] leading-snug">
                      Credit
                      <br />
                      Guarantee
                    </span>
                  </motion.button>

                </motion.div>

                {/* Centered Caption + Translucent Pill inside the Coral-Red Band */}
                <div className="pt-8 sm:pt-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
                  <p className="text-xs sm:text-[13px] text-white/95 font-normal">
                    {stateVisuals.stripText}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => setActiveTab("results")}
                    className="px-5 py-1.5 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#0B1E3D] border border-white/30 text-xs font-semibold transition cursor-pointer shrink-0"
                  >
                    Let&apos;s explore more →
                  </motion.button>
                </div>

              </div>
            </section>

            {/* 3. EXPLORE LOCAL SERVICES, PROGRAMS & INITIATIVES (Atmospheric Video + Frosted Glass Cards) */}
            <section className="relative w-full bg-[#081529] py-20 sm:py-24 overflow-hidden">
              {/* Scenic Translucent Motion Background Video */}
              <video
                src="/images/bg2.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover object-center opacity-75 pointer-events-none"
              />
              {/* Atmospheric Dark Frosted Glass Overlay so video motion & white cards both glow cleanly */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#081529]/75 via-[#0b1d38]/55 to-[#081529]/85 backdrop-blur-[1.5px] pointer-events-none"></div>

              <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
                
                {/* Section Header + Pill CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF8A75]">
                      Institutional Facilitation Network
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-bold text-white leading-tight mt-1.5">
                      Let&apos;s explore local services,
                      <br />
                      programs &amp; initiatives.
                    </h2>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => setActiveTab("partners")}
                    className="self-start sm:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EE3E23] hover:bg-white text-white hover:text-[#0B1E3D] text-xs font-bold transition-all duration-300 shadow-lg cursor-pointer"
                  >
                    <span>Explore All Services</span>
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </motion.div>

                {/* 3 Elevated Glassmorphic Photo Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
                  
                  {/* Card 1: Service Departments */}
                  <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -7 }}
                    onClick={() => setActiveTab("partners")}
                    className="group cursor-pointer rounded-2xl bg-white/95 backdrop-blur-md overflow-hidden shadow-2xl border border-white/60 transition-shadow duration-300 flex flex-col"
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-slate-200">
                      <img 
                        src="/images/hero-architecture.jpg" 
                        alt="District Industries Centres"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-[#0B1E3D] shadow-xs">
                        DIC &amp; MSME-DFO
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="font-bold text-base text-[#0B1E3D] group-hover:text-[#EE3E23] transition-colors">
                          Service Departments
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          District Industries Centres &amp; regional MSME facilitation desks for DPR &amp; subsidy appraisal.
                        </p>
                      </div>
                      <div className="pt-2 border-t border-slate-100 flex items-center text-xs font-bold text-[#EE3E23]">
                        <span>Locate District Offices</span>
                        <ChevronRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.div>

                  {/* Card 2: Application Readiness */}
                  <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -7 }}
                    onClick={() => setActiveTab("checklist")}
                    className="group cursor-pointer rounded-2xl bg-white/95 backdrop-blur-md overflow-hidden shadow-2xl border border-white/60 transition-shadow duration-300 flex flex-col"
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-slate-200">
                      <img 
                        src="/images/artisan.jpg" 
                        alt="Document Readiness & Verification"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-[#0B1E3D] shadow-xs">
                        100% Bank-Ready
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="font-bold text-base text-[#0B1E3D] group-hover:text-[#EE3E23] transition-colors">
                          Application Readiness
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          Interactive verification checklists, caste/domicile docs &amp; Udyam steps before bank visits.
                        </p>
                      </div>
                      <div className="pt-2 border-t border-slate-100 flex items-center text-xs font-bold text-[#EE3E23]">
                        <span>Open Document Checklist</span>
                        <ChevronRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.div>

                  {/* Card 3: Bank & CSC Desks */}
                  <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.23, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -7 }}
                    onClick={() => setActiveTab("partners")}
                    className="group cursor-pointer rounded-2xl bg-white/95 backdrop-blur-md overflow-hidden shadow-2xl border border-white/60 transition-shadow duration-300 flex flex-col"
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-slate-200">
                      <img 
                        src="/images/bank.jpg" 
                        alt="Lead Bank Desks & CSC Facilitation"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-[#0B1E3D] shadow-xs">
                        SLBC &amp; CSC Network
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="font-bold text-base text-[#0B1E3D] group-hover:text-[#EE3E23] transition-colors">
                          Bank &amp; CSC Desks
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          Direct directory of Lead Banks (SBI, PNB, PSB, Canara) &amp; Digital Seva Kendras near you.
                        </p>
                      </div>
                      <div className="pt-2 border-t border-slate-100 flex items-center text-xs font-bold text-[#EE3E23]">
                        <span>Find Nearest Bank</span>
                        <ChevronRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.div>

                </div>

              </div>
            </section>

            {/* 3.5. NATIONAL HERITAGE & ENTERPRISE EDITORIAL GALLERY (Warm Cream Poster Aesthetic) */}
            <section className="w-full bg-[#F7F5F0] py-16 sm:py-20 border-t border-amber-900/10">
              <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B46E41]">
                      Ek Bharat · Shreshtha Bharat · Atmanirbhar Bharat
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#11223E] leading-snug mt-1">
                      Pillars of National Unity &amp; Enterprise
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab("browse")}
                    className="self-start sm:self-auto px-6 py-2.5 rounded-full border border-[#0B1E3D]/25 bg-white text-[#0B1E3D] hover:bg-[#0B1E3D] hover:text-white text-xs font-semibold transition-all duration-200 shadow-xs cursor-pointer"
                  >
                    Explore All Schemes →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
                  {[stateVisuals.poster1, stateVisuals.poster2, stateVisuals.poster3].map((poster, idx) => (
                    <motion.div
                      key={poster.img + idx}
                      initial={{ opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -6 }}
                      onClick={poster.action}
                      className="group cursor-pointer flex flex-col items-center text-center"
                    >
                      <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300 bg-[#F7F5F0] border border-[#0B1E3D]/10">
                        <img
                          src={poster.img}
                          alt={poster.alt}
                          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                        />
                      </div>
                      <div className="mt-4 space-y-1">
                        <h3 className="text-sm font-bold text-[#0B1E3D] group-hover:text-[#EE3E23] transition-colors">
                          {poster.title}
                        </h3>
                        <p className="text-xs text-slate-600">
                          {poster.subtitle}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* 4. MEET NATIONAL LEADERSHIP SECTION (Clean White Editorial Layout matching bottom of reference) */}
            <section className="w-full bg-white py-16 sm:py-20 border-t border-slate-100">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
                
                {/* Left Editorial Text */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="md:col-span-6 space-y-5"
                >
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F5F0] border border-[#0B1E3D]/10 text-[11px] font-semibold uppercase tracking-wider text-[#0B1E3D]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EE3E23]" />
                    Atmanirbhar Bharat Sankalp
                  </span>

                  <h2 className="text-2xl sm:text-4xl font-bold text-[#0B1E3D] leading-tight tracking-tight">
                    Meet National Vision for
                    <br />
                    Grassroots Entrepreneurs
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed border-l-2 border-[#EE3E23] pl-4">
                    &ldquo;Our government&apos;s commitment is to empower the last person standing in the queue. Through Stand-Up India, PM Vishwakarma, and PM SVANidhi, we are transforming job seekers into proud wealth and job creators across every village and town of India.&rdquo;
                  </p>

                  <div className="pt-1">
                    <div className="font-bold text-sm text-[#0B1E3D]">
                      Shri Narendra Modi
                    </div>
                    <div className="text-xs text-slate-500">
                      Hon&apos;ble Prime Minister of India
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => setActiveTab("profile")}
                      className="px-6 py-2.5 rounded-full bg-[#EE3E23] hover:bg-[#d63219] text-white text-xs font-semibold transition shadow-sm cursor-pointer"
                    >
                      Check Eligibility
                    </motion.button>

                    <button
                      type="button"
                      onClick={() => setIsAiChatOpen(true)}
                      className="px-4 py-2 rounded-full text-xs font-semibold text-[#0B1E3D] hover:bg-slate-100 hover:text-[#EE3E23] transition cursor-pointer"
                    >
                      Ask Scheme AI →
                    </button>
                  </div>
                </motion.div>

                {/* Right Clean Portrait Photo */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="md:col-span-6 relative"
                >
                  <div className="relative max-w-md mx-auto md:ml-auto">
                    <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#FF9933]/15 via-transparent to-[#138808]/15 blur-xl pointer-events-none" />
                    <div className="relative rounded-2xl bg-slate-100 overflow-hidden shadow-xl border border-[#0B1E3D]/10 aspect-square">
                      <img 
                        src="/images/modi1.jpg"
                        alt="Shri Narendra Modi, Prime Minister of India"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, duration: 0.45 }}
                      className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/95 backdrop-blur-md shadow-lg border border-[#0B1E3D]/10 absolute -bottom-4 -left-4"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-[#138808] animate-pulse" />
                      <span className="text-[11px] font-bold text-[#0B1E3D]">
                        Atmanirbhar Bharat Mission
                      </span>
                    </motion.div>
                  </div>
                </motion.div>
              
              </div>
            </section>

            {/* 5. MINIMALIST TRUST & ARCHITECTURE STRIP */}
            <section className="w-full bg-[#F7F8FA] py-10 border-t border-slate-200/70">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-6 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#EE3E23]" />
                  <span><strong>100% Deterministic Engine</strong> · Honest Unknown Handling</span>
                </div>
                <div className="flex items-center gap-2">
                  <Scale className="w-4 h-4 text-[#0B1E3D]" />
                  <span><strong>DPDP Act 2023 Compliant</strong> · Zero Aadhaar Stored</span>
                </div>
                <div className="flex items-center gap-2">
                  <Server className="w-4 h-4 text-emerald-600" />
                  <span>
                    {backendStatus.status === 'online'
                      ? 'MERN API Online (Express + MongoDB Seed Mode)'
                      : 'Client Rule Engine Ready (SIH26092)'}
                  </span>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* VIEW 2: PROFILE FORM */}
        {activeTab === "profile" && (
          <div className="animate-fadeIn">
            <ProfileForm
              profile={userProfile}
              setProfile={setUserProfile}
              language={language}
              onComplete={() => {
                setOriginalProfile({ ...userProfile });
                setActiveTab("results");
              }}
            />
          </div>
        )}

        {/* VIEW 3: MATCHED RESULTS DASHBOARD */}
        {activeTab === "results" && (
          <div className="space-y-4 sm:space-y-6 animate-fadeIn">
            {/* Top Results Overview Bar */}
            <div className="bg-white p-5 sm:p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#EE3E23] mb-1">
                  <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Evaluation Results</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#11223E] leading-snug">
                  {selectedState === "All India"
                    ? "Common Central Scheme Matches"
                    : `${selectedState} Scheme Matches`}
                </h2>
                <div className="flex flex-wrap items-center gap-1.5 mt-2 text-xs">
                  <span className="px-2.5 py-0.5 bg-[#EE3E23]/10 border border-[#EE3E23]/25 text-[#EE3E23] font-semibold text-[11px]">
                    {selectedState === "All India"
                      ? "Central / Common Schemes Only"
                      : includeCentralInState
                        ? `${selectedState} + Central Schemes`
                        : `${selectedState} State Schemes Only`}
                  </span>
                  {selectedState !== "All India" && (
                    <button
                      type="button"
                      onClick={() => setIncludeCentralInState(v => !v)}
                      className="px-2.5 py-0.5 border border-slate-300 bg-white hover:bg-slate-50 text-[#11223E] text-[11px] font-semibold transition focus:outline-none"
                    >
                      {includeCentralInState ? "Show State Only" : "+ Also Include Central Common"}
                    </button>
                  )}
                  <span className="font-semibold text-[#11223E] ml-1">Profile:</span>
                  <span className="bg-slate-100 text-[#11223E] px-2 py-0.5 font-medium text-[11px]">
                    {userProfile.social_category || "Any"}
                  </span>
                  <span className="bg-slate-100 text-[#11223E] px-2 py-0.5 font-medium text-[11px] capitalize">
                    {userProfile.gender || "Any"}
                  </span>
                  <span className="bg-slate-100 text-[#11223E] px-2 py-0.5 font-medium text-[11px] capitalize">
                    {userProfile.business_stage || "Any"}
                  </span>
                  <button
                    onClick={() => setActiveTab("profile")}
                    className="text-[#EE3E23] hover:underline font-semibold ml-1 text-[11px] focus:outline-none"
                  >
                    (Edit Profile)
                  </button>
                </div>
              </div>

              {/* Action Buttons: Export & Compare */}
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                {compareList.length > 0 && (
                  <button
                    onClick={() => setShowCompareModal(true)}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 bg-[#0B1E3D] hover:bg-[#15315e] text-white text-xs font-semibold transition shadow-xs text-center focus:outline-none"
                  >
                    <Layers className="w-4 h-4 shrink-0" />
                    <span>Compare ({compareList.length})</span>
                  </button>
                )}

                <button
                  onClick={() => setActiveTab("print")}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 border border-slate-300 bg-white text-[#11223E] hover:bg-slate-50 text-xs font-semibold transition shadow-xs text-center focus:outline-none"
                >
                  <Printer className="w-4 h-4 text-[#EE3E23] shrink-0" />
                  <span>Download PDF</span>
                </button>
              </div>
            </div>

            {/* What-If Live Simulator Component */}
            <WhatIfSimulator
              profile={userProfile}
              setProfile={setUserProfile}
              originalProfile={originalProfile}
              onReset={() => setUserProfile({ ...originalProfile })}
            />

            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 bg-white p-3.5 border border-slate-200">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search schemes or agencies..."
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 text-xs focus:outline-none focus:border-[#0B1E3D] bg-[#F7F8FA]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <Filter className="w-3.5 h-3.5" />
                  <span>Filter:</span>
                </div>
                <select
                  value={filterBenefitType}
                  onChange={(e) => setFilterBenefitType(e.target.value)}
                  className="flex-1 sm:flex-none px-3 py-2 border border-slate-200 bg-white text-xs font-medium text-[#11223E] focus:outline-none focus:border-[#0B1E3D]"
                >
                  <option value="all">All Benefit Types</option>
                  <option value="loan">Loan / Credit</option>
                  <option value="subsidy">Subsidy & Grant</option>
                  <option value="training">Skill & Toolkit</option>
                  <option value="guarantee">Credit Guarantee</option>
                </select>
              </div>
            </div>

            {/* Scheme Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredEvaluations.map((ev) => (
                <SchemeCard
                  key={ev.schemeId}
                  evaluation={ev}
                  isComparing={compareList.includes(ev.schemeId)}
                  onToggleCompare={handleToggleCompare}
                  onSelectDetail={(val) => setSelectedEvaluationForDetail(val)}
                  onSelectChecklist={(scheme) => {
                    setSelectedSchemeForChecklist(scheme);
                    setActiveTab("checklist");
                  }}
                />
              ))}
            </div>

            {filteredEvaluations.length === 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center text-slate-500">
                <Search className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <h3 className="text-sm sm:text-base font-bold text-slate-800">No schemes matched your current filter</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Try clearing your search query or reset What-If simulation parameters.
                </p>
              </div>
            )}
          </div>
        )}

        {/* VIEW 4: BROWSE ALL SCHEMES DIRECTORY */}
        {activeTab === "browse" && (
          <div className="space-y-4 sm:space-y-6 animate-fadeIn">
            <div className="bg-white p-5 sm:p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#EE3E23] mb-1">
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  <span>Scheme Repository</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#11223E] leading-snug">
                  {selectedState === "All India"
                    ? "Browse Central (Common) Government Schemes"
                    : `Browse ${selectedState} State Schemes`}
                </h2>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <p className="text-xs text-slate-500">
                    {selectedState === "All India"
                      ? "Showing common PAN-India Central initiatives across all states."
                      : includeCentralInState
                        ? `Showing ${selectedState} schemes along with PAN-India Central schemes.`
                        : `Showing schemes specific to ${selectedState} only.`}
                  </p>
                  {selectedState !== "All India" && (
                    <button
                      type="button"
                      onClick={() => setIncludeCentralInState(v => !v)}
                      className="px-2.5 py-0.5 border border-[#EE3E23]/30 bg-[#EE3E23]/5 hover:bg-[#EE3E23]/10 text-[#EE3E23] text-[11px] font-semibold transition focus:outline-none"
                    >
                      {includeCentralInState ? "State Only" : "+ Include Central Schemes"}
                    </button>
                  )}
                </div>
              </div>

              <button
                onClick={() => setActiveTab("profile")}
                className="w-full sm:w-auto px-6 py-2.5 bg-[#EE3E23] hover:bg-[#d63219] text-white text-xs font-semibold transition shadow-xs text-center focus:outline-none"
              >
                Match With My Profile
              </button>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 bg-white p-3.5 border border-slate-200">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by scheme name or keywords..."
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 text-xs focus:outline-none focus:border-[#0B1E3D] bg-[#F7F8FA]"
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={filterBenefitType}
                  onChange={(e) => setFilterBenefitType(e.target.value)}
                  className="w-full sm:w-auto px-3 py-2 border border-slate-200 bg-white text-xs font-medium text-[#11223E] focus:outline-none focus:border-[#0B1E3D]"
                >
                  <option value="all">All Benefits</option>
                  <option value="loan">Loans</option>
                  <option value="subsidy">Subsidies</option>
                  <option value="training">Training</option>
                  <option value="guarantee">Guarantees</option>
                </select>
              </div>
            </div>

            {/* Scheme Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredEvaluations.map((ev) => (
                <SchemeCard
                  key={ev.schemeId}
                  evaluation={ev}
                  isComparing={compareList.includes(ev.schemeId)}
                  onToggleCompare={handleToggleCompare}
                  onSelectDetail={(val) => setSelectedEvaluationForDetail(val)}
                  onSelectChecklist={(scheme) => {
                    setSelectedSchemeForChecklist(scheme);
                    setActiveTab("checklist");
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* VIEW 5: READINESS CHECKLIST */}
        {activeTab === "checklist" && (
          <div className="animate-fadeIn">
            <ReadinessChecklist
              selectedScheme={selectedSchemeForChecklist || schemes[0]}
              schemes={schemes}
              onSelectScheme={(scheme) => setSelectedSchemeForChecklist(scheme)}
              checkedDocs={checkedDocs}
              setCheckedDocs={setCheckedDocs}
              onPrintReport={() => setActiveTab("print")}
            />
          </div>
        )}

        {/* VIEW 6: PARTNER LOCATOR */}
        {activeTab === "partners" && (
          <div className="animate-fadeIn">
            <PartnerLocator
              partners={partners}
              schemes={schemes}
              userProfile={userProfile}
              globalState={selectedState}
            />
          </div>
        )}

        {/* VIEW 7: ABOUT & ETHICS DISCLAIMER */}
        {activeTab === "about" && (
          <div className="animate-fadeIn">
            <AboutDisclaimerView />
          </div>
        )}

        {/* VIEW 8: ADMIN VERIFICATION & RULE MANAGEMENT */}
        {activeTab === "admin" && (
          <div className="animate-fadeIn">
            <AdminPanel
              schemes={schemes}
              setSchemes={setSchemes}
              partners={partners}
              setPartners={setPartners}
              backendStatus={backendStatus}
              onResetDefaults={async () => {
                const res = await resetDatabaseApi();
                const restoredSchemes = res?.schemes?.length ? res.schemes : INITIAL_SCHEMES;
                const restoredPartners = res?.partners?.length ? res.partners : INITIAL_PARTNERS;
                setSchemes(restoredSchemes);
                setPartners(restoredPartners);
                localStorage.setItem("udyamsathi_schemes_v3", JSON.stringify(restoredSchemes));
                localStorage.setItem("udyamsathi_partners_v3", JSON.stringify(restoredPartners));
              }}
            />
          </div>
        )}

      </main>

      {/* Floating Compare Drawer Bar - Mobile-Responsive Layout */}
      {compareList.length > 0 && (
        <div className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 z-40 bg-slate-900 text-white p-3 sm:px-5 sm:py-3 rounded-2xl shadow-2xl border border-slate-700 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-4 max-w-lg animate-slideUp">
          <div className="flex items-center justify-between sm:justify-start gap-2">
            <div className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-orange-400 shrink-0" />
              <span className="text-xs font-bold">{compareList.length} of 3 Schemes Selected</span>
            </div>
            <button
              onClick={() => setCompareList([])}
              className="text-[11px] text-slate-400 hover:text-white sm:hidden"
            >
              Clear
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowCompareModal(true)}
              className="w-full sm:w-auto px-4 py-2 sm:py-1.5 bg-orange-600 hover:bg-orange-700 rounded-xl text-xs font-bold transition shadow-xs text-center"
            >
              Open Comparison
            </button>
            <button
              onClick={() => setCompareList([])}
              className="hidden sm:inline text-xs text-slate-400 hover:text-white"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Scheme Detail Modal */}
      {selectedEvaluationForDetail && (
        <SchemeDetailModal
          evaluation={selectedEvaluationForDetail}
          onClose={() => setSelectedEvaluationForDetail(null)}
          onOpenChecklist={(scheme) => {
            setSelectedSchemeForChecklist(scheme);
            setActiveTab("checklist");
          }}
        />
      )}

      {/* Scheme Comparison Modal */}
      {showCompareModal && (
        <SchemeComparisonModal
          schemes={schemesToCompare}
          onClose={() => setShowCompareModal(false)}
          onRemoveScheme={(schemeId) => handleToggleCompare(schemeId)}
        />
      )}

      {/* Grounded AI Assistant Drawer */}
      <AIAssistantChat
        isOpen={isAiChatOpen}
        onClose={() => setIsAiChatOpen(false)}
        schemes={schemes}
        userProfile={userProfile}
        language={language}
      />

      {/* Global Footer */}
      <Footer setActiveTab={setActiveTab} t={t} />
    </div>
  );
}

export default App;
