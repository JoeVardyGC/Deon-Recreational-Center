import React, { useState, useEffect, useMemo } from 'react';
import { 
  motion, 
  AnimatePresence 
} from 'motion/react';
import { 
  Compass, MapPin, Phone, Mail, MessageSquare, Calendar, Flame, Zap, Award, 
  ShieldCheck, Activity, Coffee, Utensils, ChevronRight, Search, FileText, 
  Menu, X, Check, Clock, Sparkles, Camera, Map, Info, HelpCircle, ThumbsUp, 
  CalendarRange, Heart, ArrowUpRight, CheckCircle2, ChevronDown, Award as Laurel, 
  Users, MapPin as PinIcon, ArrowRight, Instagram, Facebook, RefreshCw, Eye,
  Plus, Minus
} from 'lucide-react';
import { 
  ACTIVITIES, 
  PACKAGES, 
  GALLERY_ITEMS, 
  FAQS, 
  VISITOR_GUIDELINES,
  MENU_ITEMS,
  RESTAURANTS 
} from './data';
import LiveStatusWidget from './components/LiveStatusWidget';
import CostCalculator from './components/CostCalculator';
import DigitalWaiver from './components/DigitalWaiver';
import EventPlanner from './components/EventPlanner';
import { SelectedItem } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeLinkId, setActiveLinkId] = useState('hero-section');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedActivityModal, setSelectedActivityModal] = useState<any>(null);
  const [selectedServiceDetails, setSelectedServiceDetails] = useState<any>(null);
  const [activeGalleryFilter, setActiveGalleryFilter] = useState('all');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [faqSearch, setFaqSearch] = useState('');
  const [selectedFaqCategory, setSelectedFaqCategory] = useState('all');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activitiesLoading, setActivitiesLoading] = useState(true);
  const [galleryLoading, setGalleryLoading] = useState(true);
  const [heroImageIndex, setHeroImageIndex] = useState(0);
  const [pricingCategory, setPricingCategory] = useState('all');

  // Lifted controlled states for calculation and inquiry
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const [visitorName, setVisitorName] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  // Apply general package preset to the calculator state
  const applyPackagePreset = (includedActivities: string[], targetAudience: string) => {
    const isKids = targetAudience.toLowerCase().includes('kids');
    const newSelected: SelectedItem[] = includedActivities.map(id => ({
      activityId: id,
      qtyAdults: isKids ? 0 : 1,
      qtyKids: isKids ? 1 : 0
    }));
    setSelectedItems(newSelected);
  };

  // States specifically for individuals pricing pop up within modal
  const [modalQtyAdults, setModalQtyAdults] = useState(1);
  const [modalQtyKids, setModalQtyKids] = useState(0);

  // Sync modal counters when an activity is selected
  useEffect(() => {
    if (selectedActivityModal) {
      const existing = selectedItems.find(item => item.activityId === selectedActivityModal.id);
      if (existing) {
        setModalQtyAdults(existing.qtyAdults);
        setModalQtyKids(existing.qtyKids);
      } else {
        setModalQtyAdults(1);
        setModalQtyKids(0);
      }
    }
  }, [selectedActivityModal, selectedItems]);


  const heroImages = useMemo(() => [
    "https://res.cloudinary.com/dtwjyqmep/image/upload/v1781536793/488652289_1483688449676087_4598272398674714259_n_axssnk.jpg",
    "https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536804/499939778_1528714715173460_5700492525801496480_n_e85b8h.jpg",
    "https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536804/499939778_1528714715173460_5700492525801496480_n_e85b8h.jpg",
    "https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536793/499864630_1528719035173028_5603559692771877000_n_tvmkrg.jpg",
    "https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536793/488259842_1483614936350105_7312916134344523880_n_e0ug1b.jpg",
    "https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781539909/253542777_1029660131187188_7216421173733769462_n_1_lmk1h8.jpg"
  ], []);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [heroImages]);

  // Initial loading state simulation (feel premium)
  useEffect(() => {
    const actTimeout = setTimeout(() => {
      setActivitiesLoading(false);
    }, 1200);

    const galTimeout = setTimeout(() => {
      setGalleryLoading(false);
    }, 1600);

    return () => {
      clearTimeout(actTimeout);
      clearTimeout(galTimeout);
    };
  }, []);

  // Trigger brief gallery skeleton loader when filter switches to give feedback
  useEffect(() => {
    setGalleryLoading(true);
    const timer = setTimeout(() => {
      setGalleryLoading(false);
    }, 650);
    return () => clearTimeout(timer);
  }, [activeGalleryFilter]);

  // Track scrolling to display scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter FAQ items
  const filteredFaqs = useMemo(() => {
    return FAQS.filter(faq => {
      const matchesCategory = selectedFaqCategory === 'all' || faq.category === selectedFaqCategory;
      const matchesSearch = faq.q.toLowerCase().includes(faqSearch.toLowerCase()) || 
                            faq.a.toLowerCase().includes(faqSearch.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [faqSearch, selectedFaqCategory]);

  // Filter gallery photo items
  const filteredGallery = useMemo(() => {
    if (activeGalleryFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter(item => item.category === activeGalleryFilter);
  }, [activeGalleryFilter]);

  // Smooth scroll handler with offset for sticky header
  const scrollToSection = (sectionId: string) => {
    setActiveTab('home'); // Ensure we are on the home view
    setActiveLinkId(sectionId);
    setMobileMenuOpen(false);

    // Wait a brief delay for state change to mount if on other tabs
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      } else {
        // Fallback for top
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      }
    }, 50);
  };

  const navLinks = [
    { id: 'hero-section', label: 'Home', tab: 'home', icon: '🏠' },
    { id: 'discover-section', label: 'Discover', tab: 'home', icon: '✨' },
    { id: 'activities-section', label: 'Services', tab: 'services', icon: '🏎️' },
    { id: 'pricing-section', label: 'Pricing', tab: 'home', icon: '₵' },
    { id: 'events-section', label: 'Parties', tab: 'home', icon: '🎉' },
    { id: 'gallery-section', label: 'Gallery', tab: 'home', icon: '📸' }
  ];

  const handleNavClick = (link: { id: string; label: string; tab: string }) => {
    setMobileMenuOpen(false);
    setActiveTab(link.tab);
    setActiveLinkId(link.id);
    if (link.tab === 'services') {
      setSelectedServiceDetails(null);
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    } else {
      scrollToSection(link.id);
    }
  };



  return (
    <div className="min-h-screen ambient-grid bg-brand-charcoal text-white font-sans antialiased selection:bg-brand-orange selection:text-white">
      
      {/* ==================== 1. TRANSPARENT NAVIGATION HEADER (STICKY) ==================== */}
      <header className="sticky top-0 z-40 w-full transition-all duration-300 bg-brand-charcoal/80 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <div 
            onClick={() => scrollToSection('hero-section')} 
            className="flex items-center gap-2 cursor-pointer group selection:bg-none"
          >
            <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 shadow-lg transition-transform group-hover:scale-105 overflow-hidden p-1">
              <img 
                src="https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781539909/253542777_1029660131187188_7216421173733769462_n_1_lmk1h8.jpg" 
                alt="Deon Recreational Centre Logo" 
                className="w-full h-full object-cover rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="font-heading text-lg font-black tracking-tight text-white group-hover:text-brand-orange transition-colors">DRC</span>
              <span className="hidden md:inline-block text-[14px] text-slate-400 pl-2 border-l border-white/10 ml-2 uppercase tracking-widest font-sans font-bold not-italic" style={{ fontWeight: 'bold' }}>Deon Recreational Centre</span>
            </div>
          </div>

          {/* Desktop Navigation Links (Responsive) */}
          <nav className="hidden lg:flex items-center gap-1.5 p-1 bg-white/[0.03] border border-white/5 rounded-2xl backdrop-blur-md">
            {navLinks.map((link, index) => {
              const isLinkActive = activeTab === link.tab && (link.tab === 'services' || activeLinkId === link.id);
              
              const isHome = index === 0;
              const isDiscover = index === 1;
              const isServices = index === 2;
              const isPricing = index === 3;
              const isParties = index === 4;
              const isGallery = index === 5;

              const buttonClassOverride = isHome 
                ? 'rounded-[34px]' 
                : isPricing 
                ? 'font-normal' 
                : '';
                
              const spanClassOverride = (isHome || isDiscover || isServices || isParties || isGallery)
                ? 'font-normal'
                : '';

              return (
                <button 
                  key={link.id}
                  onClick={() => handleNavClick(link)} 
                  className={`px-3 py-2 text-xs transition-all duration-300 cursor-pointer flex items-center gap-1 relative ${
                    isHome || isPricing ? buttonClassOverride : 'font-bold'
                  } ${
                    isLinkActive 
                      ? 'bg-brand-orange text-black shadow-[0_0_10px_rgba(251,176,59,0.25)] font-black scale-102 border border-brand-orange/10' 
                      : 'text-slate-300 hover:text-white hover:bg-white/5 hover:border-white/10 border border-transparent'
                  }`}
                  style={{
                    fontWeight: isPricing ? 'normal' : undefined
                  }}
                >
                  <span 
                    className={spanClassOverride}
                    style={{
                      fontWeight: (isHome || isDiscover || isServices || isParties || isGallery) ? 'normal' : undefined
                    }}
                  >
                    {link.label}
                  </span>
                  {isLinkActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-black block animate-pulse"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Header Action Custom Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button 
              onClick={() => {
                setActiveTab('home');
                setTimeout(() => scrollToSection('calculator-wrapper'), 100);
              }}
              style={{ fontWeight: 'normal' }}
              className="px-5 py-2.5 bg-gradient-to-r from-brand-orange via-amber-500 to-brand-orange bg-[size:200%_auto] hover:bg-[right_center] text-black font-sans text-xs uppercase tracking-widest rounded-full transition-all duration-500 flex items-center gap-2 cursor-pointer shadow-[0_0_12px_-3px_rgba(251,176,59,0.25)] hover:shadow-[0_0_15px_-1px_rgba(251,176,59,0.35)] hover:scale-105 active:scale-95 border border-brand-orange/20"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-black animate-ping"></span>
              Book Now
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white transition-all"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-brand-charcoal border-b border-white/10"
              id="mobile-drawer"
            >
              <div className="px-4 py-5 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {navLinks.map((link) => {
                    const isLinkActive = activeTab === link.tab && (link.tab === 'services' || activeLinkId === link.id);
                    return (
                      <button 
                        key={link.id}
                        onClick={() => handleNavClick(link)}
                        className={`p-3.5 border rounded-xl icon-button text-left text-xs font-black tracking-wide flex items-center justify-between transition-all duration-300 cursor-pointer ${
                          isLinkActive
                            ? 'bg-brand-orange border-brand-orange text-black shadow-[0_0_12px_rgba(251,176,59,0.18)]'
                            : 'bg-white/[0.02] border-white/5 text-slate-300 hover:bg-white/[0.06] hover:text-white'
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="text-sm shrink-0">{link.icon}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-white/5 flex gap-2.5">
                  <button 
                    onClick={() => scrollToSection('calculator-wrapper')}
                    className="flex-1 py-3 bg-brand-orange text-black border border-brand-orange/40 rounded-xl text-[11px] font-black uppercase tracking-wider text-center cursor-pointer shadow-lg active:scale-95 transition-all duration-300"
                  >
                    🟢 BOOK EXPERIENCE
                  </button>
                  <a 
                    href="https://wa.me/233505516716" 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 py-3 bg-[#0a192f] border border-white/10 hover:border-white text-white rounded-xl text-[11px] font-black uppercase tracking-wider text-center block cursor-pointer transition-all duration-300"
                  >
                    💬 WHATSAPP CHAT
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {activeTab === 'home' ? (
        <>
          {/* ==================== 2. HERO SECTION (100vh) ==================== */}
          <section 
        className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden" 
        id="hero-section"
      >
        {/* Full-bleed 5-Image Background Carousel */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.img 
              key={heroImageIndex}
              src={heroImages[heroImageIndex]} 
              alt="Deon Recreational Centre Active Scene" 
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 0.50, scale: 1.01 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 1.0, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/20 via-brand-charcoal/10 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal/15 via-transparent to-brand-charcoal/15 z-10"></div>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setHeroImageIndex(idx)}
              className={`h-1.5 rounded-full cursor-pointer transition-all duration-300 ${idx === heroImageIndex ? 'w-8 bg-brand-yellow' : 'w-2 bg-white/20 hover:bg-white/40'}`}
              title={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side Content & Headline */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-orange/15 text-brand-orange border border-brand-orange/30 text-[10px] font-mono font-bold uppercase tracking-widest mx-auto lg:mx-0 glow-pulse-yellow">
              <Flame className="w-3.5 h-3.5 animate-pulse text-brand-orange" />
              <span>Accra's #1 Outdoor Adventure Oasis</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] font-heading text-white">
              Unleash <span className="gradient-text">Pure Thrills</span> <br />& Outdoor Joy
            </h1>
            
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 font-sans leading-relaxed">
              Experience the fast rush of pro Go-Karts, rugged trail quad biking, and magnificent poolside dining. Bring the whole family for unforgettable memory-making!
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-slate-300 font-sans transition-all hover:bg-white/[0.08] hover:border-brand-orange/20 cursor-default">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
              <span className="font-sans">📍 Sakumono • Lashibi Road, Greater Accra</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <button 
                onClick={() => scrollToSection('activities-section')}
                className="px-8 py-4.5 bg-brand-orange hover:bg-white text-black rounded-[38px] shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer glow-orange hover:-translate-y-1"
              >
                <Compass className="w-4 h-4 animate-spin-slow text-black" />
                <span className="font-bold text-black flex items-center">Explore Attractions</span>
              </button>
              
              <button 
                onClick={() => scrollToSection('pricing-section')}
                className="px-8 py-4.5 bg-brand-charcoal border border-white/15 hover:bg-white/[0.07] hover:border-[#FBB03B]/60 font-sans text-xs uppercase tracking-wider rounded-[38px] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:-translate-y-1"
              >
                <CalendarRange className="w-4 h-4 text-brand-orange" />
                <span className="font-bold">Check Pricing</span>
              </button>
            </div>

            {/* Quick Stats Grid in Hero (Section 1 Stats list) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-white/10 text-left">
              <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-xl">
                <p className="text-lg font-black text-white font-heading mt-1">10+ Activities</p>
                <p className="text-[10px] text-slate-400 font-sans uppercase tracking-wider">Fast & Fun</p>
              </div>
              <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-xl">
                <p className="text-lg font-black text-brand-orange font-heading mt-1">2 Restaurants</p>
                <p className="text-[10px] text-slate-400 font-sans uppercase tracking-wider">Grills & Cafe</p>
              </div>
              <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-xl">
                <p className="text-lg font-black text-white font-heading mt-1">Event Friendly</p>
                <p className="text-[10px] text-slate-400 font-sans uppercase tracking-wider">Fully Serviced</p>
              </div>
              <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-xl">
                <p className="text-lg font-black text-[#00d404] font-heading mt-1">Family Spot</p>
                <p className="text-[10px] text-slate-400 font-sans uppercase tracking-wider">All Ages Safe</p>
              </div>
            </div>
          </div>

          {/* Right Column Operational Indicator (Live Status Bar slot widget) */}
          <div className="lg:col-span-5 bg-black/40 border border-white/10 rounded-2xl p-6 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 blur-xl rounded-full"></div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-pulse"></span>
              <span className="text-xs font-sans font-normal text-white uppercase tracking-widest">DRC Live Activity Desk</span>
            </div>
            
            <LiveStatusWidget />
          </div>
        </div>
      </section>



      {/* ==================== 4. SECTION 2: DISCOVER DRC ==================== */}
      <section 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-16" 
        id="discover-section"
      >
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange border border-brand-orange/20 text-[10px] font-sans font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-brand-orange" />
            <span className="font-sans">DRC Premium Experience</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white font-heading tracking-tight">
            Where Adventure <span className="gradient-text">Comes Alive</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans max-w-2xl mx-auto">
            At DRC, we pair raw adrenaline with immaculate safety. From premium racing and aerial ziplines to high-energy basketball courts and delicious poolside dining, escape with us.
          </p>
        </div>

        {/* 4-Column Card Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { 
              title: "High-Octane Rides", 
              desc: "Take control of our powerful pro Go-Karts or race wild muddy loops on 4x4 rugged ATVs.", 
              color: "border-brand-orange/20 shadow-brand-orange/5 hover:border-brand-orange/40",
              icon: <Flame className="w-6 h-6 text-brand-orange" />,
              iconBg: "bg-brand-orange/15 shadow-[0_0_15px_rgba(251,176,59,0.12)]"
            },
            { 
              title: "Water Adventures", 
              desc: "Cool down and master pool kayaking or plunge down dynamic loops in the multi-depth pool.", 
              color: "border-sky-500/25 shadow-sky-550/5 hover:border-sky-500/40",
              icon: <Compass className="w-6 h-6 text-sky-400" />,
              iconBg: "bg-sky-500/15 shadow-[0_0_15px_rgba(56,189,248,0.2)]"
            },
            { 
              title: "Sports Activities", 
              desc: "Challenge your friends to high-intensity FIBA basketball, tennis matches, or master compound bows.", 
              color: "border-purple-500/25 shadow-purple-500/5 hover:border-purple-500/40",
              icon: <Activity className="w-6 h-6 text-purple-400" />,
              iconBg: "bg-purple-500/15 shadow-[0_0_15px_rgba(192,132,252,0.2)]"
            },
            { 
              title: "Events & Celebrations", 
              desc: "Fulfill perfect company retreats, birthday parties, and gatherings with catering and sound rigs.", 
              color: "border-emerald-500/25 shadow-emerald-500/5 hover:border-emerald-500/40",
              icon: <Sparkles className="w-6 h-6 text-emerald-400" />,
              iconBg: "bg-emerald-500/15 shadow-[0_0_15px_rgba(52,211,153,0.2)]"
            }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className={`p-8 bg-gradient-to-b from-white/[0.03] to-[#00050d] border rounded-3xl space-y-4 hover:bg-white/[0.05] transition-all duration-400 hover:scale-[1.03] shadow-2xl relative group overflow-hidden ${item.color}`}
            >
              {/* Radial gradient glow background */}
              <div className="absolute inset-0 bg-radial from-white/[0.01] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none duration-500"></div>
              
              <div className={`p-3.5 rounded-2xl w-fit ${item.iconBg} transition-transform duration-300 group-hover:scale-110`}>
                {item.icon}
              </div>
              
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-white font-heading group-hover:text-brand-orange transition-colors duration-300">{item.title}</h3>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* ==================== 5. SECTION 3: FEATURED ACTIVITIES ==================== */}
      <section 
        className="bg-black/30 border-t border-b border-white/5 py-20" 
        id="activities-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold text-brand-orange uppercase tracking-widest font-sans">Our Attractions</span>
              <h2 className="text-3xl sm:text-5xl font-black text-white font-heading">Interactive Park Playgrounds</h2>
              <p className="text-xs text-slate-400 max-w-xl">Every activity is fully supervised by certified safety marshals with professional-grade gear provided.</p>
            </div>
            
            <button 
              onClick={() => scrollToSection('pricing-section')}
              className="text-xs font-bold text-brand-orange hover:text-white transition-all flex items-center gap-1.5 uppercase font-mono tracking-widest"
            >
              <span>Compare Activity Rates</span>
              <ArrowUpRight className="w-4 h-4 text-brand-orange" />
            </button>
          </div>

          {/* Grid Layout (3-Column Desktop - 9 Featured Activity Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activitiesLoading ? (
              Array.from({ length: 6 }).map((_, idx) => (
                <div 
                  key={`act-skeleton-${idx}`}
                  className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xl border border-white/5 p-0"
                >
                  <div className="relative h-52 bg-white/[0.02] border-b border-white/5 overflow-hidden">
                    {/* Shimmer sweep */}
                    <div className="absolute inset-0 shimmer-skele"></div>
                    <div className="absolute top-4 right-4 w-16 h-7 rounded-full bg-white/[0.04] border border-white/5"></div>
                    <div className="absolute bottom-4 left-4 w-24 h-5 rounded-md bg-white/[0.04] border border-white/5"></div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      {/* Title shimmer */}
                      <div className="h-6 w-2/3 rounded-lg bg-white/[0.04] shimmer-skele"></div>
                      {/* Paragraph text lines */}
                      <div className="space-y-1.5 pt-1.5">
                        <div className="h-3 w-full rounded bg-white/[0.03] shimmer-skele-light"></div>
                        <div className="h-3 w-[92%] rounded bg-white/[0.03] shimmer-skele-light"></div>
                        <div className="h-3 w-[78%] rounded bg-white/[0.03] shimmer-skele-light"></div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/[0.04] flex items-center justify-between">
                      <div className="space-y-1.5">
                        <div className="h-3 w-20 rounded bg-white/[0.03] shimmer-skele-light"></div>
                        <div className="h-3 w-28 rounded bg-white/[0.03] shimmer-skele-light"></div>
                      </div>

                      <div className="h-9 w-28 rounded-xl bg-white/[0.04] border border-white/5 shimmer-skele"></div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              ACTIVITIES.slice(0, 9).map((act) => (
                <div 
                  key={act.id}
                  onClick={() => setSelectedActivityModal(act)}
                  className="group glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xl border border-white/5 hover:border-brand-orange/30 transition-all duration-300 cursor-pointer"
                >
                  <div className="relative h-52 overflow-hidden bg-slate-900">
                    <img 
                      src={act.image} 
                      alt={act.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/85 backdrop-blur-md text-brand-orange text-xs font-mono font-bold border border-brand-orange/20 shadow-md">
                      ₵{act.priceGHS}
                    </div>
                    <div className="absolute bottom-4 left-4 inline-flex px-2 py-0.5 rounded-md bg-brand-charcoal/85 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-slate-300 border border-white/10">
                      {act.category}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <h3 className="text-lg font-black text-white font-heading group-hover:text-brand-orange transition-colors">{act.name}</h3>
                      <p className="text-xs text-slate-350 font-sans leading-relaxed line-clamp-3">{act.description}</p>
                    </div>

                    <div className="pt-4 border-t border-white/[0.04] flex items-center justify-between">
                      <div className="text-[10px] font-mono text-slate-400 space-y-0.5">
                        <p>Age limits: {act.minAge}+</p>
                        <p>Vibe: {act.safetyLevel}</p>
                      </div>

                      <div 
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold font-sans text-slate-300 group-hover:bg-brand-orange group-hover:text-white group-hover:border-brand-orange transition-all flex items-center gap-1 hover:scale-[1.05]"
                      >
                        <span>Learn More</span>
                        <ChevronRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      </section>

      {/* ==================== 6. SECTION 4: PRICING PREVIEW ==================== */}
      <section 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-16" 
        id="pricing-section"
      >
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-brand-orange uppercase tracking-widest font-mono">Interactive Cost Sheet</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-heading">Official Rates & Packages</h2>
          <p className="text-sm text-slate-400">Select curated entry packages or combine any of the 24 single activities inside our smart pricing calculator.</p>
        </div>

        {/* Dynamic Entry Packages Layout Column (Adult vs Kids Side-by-Side Comparison) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Column A: Adults */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3">
              <span className="text-xl">🧑</span>
              <div>
                <h3 className="text-lg font-bold text-white font-sans">Adult Entry Packages</h3>
                <p className="text-xs text-slate-400">Specially crafted for adult exploration, speed & recreation</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PACKAGES.filter(p => p.targetAudience === 'Adult').map((pkg) => (
                <div 
                  key={pkg.id}
                  className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-brand-blue/30 hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-[10px] font-bold text-white bg-brand-blue/10 border border-brand-blue/15 px-2 py-0.5 rounded-full font-mono uppercase tracking-wider">{pkg.badge}</span>
                      <span className="text-xl font-black text-brand-orange font-mono">₵{pkg.priceGHS}</span>
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-white font-sans">{pkg.name}</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{pkg.description}</p>
                    </div>
                    <ul className="text-[10px] text-slate-300 space-y-1.5 pt-2 border-t border-white/[0.04]">
                      {pkg.features.slice(0, 3).map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-1.5">
                          <Check className="w-3 h-3 text-emerald-400 mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button 
                    onClick={() => {
                      applyPackagePreset(pkg.includedActivities, pkg.targetAudience);
                      scrollToSection('calculator-wrapper');
                    }}
                    className="w-full py-2 rounded-xl bg-white/5 hover:bg-brand-blue hover:text-white border border-white/10 hover:border-brand-blue text-[10px] font-bold uppercase font-mono tracking-wider transition-all duration-300 cursor-pointer text-center text-slate-300"
                  >
                    SELECT
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Column B: Kids */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3">
              <span className="text-xl">🧒</span>
              <div>
                <h3 className="text-lg font-bold text-white font-sans">Kids Entry Packages</h3>
                <p className="text-xs text-slate-400">Specially configured safety-assured passes for children under 12</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PACKAGES.filter(p => p.targetAudience.includes('Kids')).map((pkg) => (
                <div 
                  key={pkg.id}
                  className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-brand-orange/30 hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-[10px] font-bold text-white bg-brand-orange/10 border border-brand-orange/15 px-2 py-0.5 rounded-full font-mono uppercase tracking-wider">{pkg.badge}</span>
                      <span className="text-xl font-black text-brand-orange font-mono">₵{pkg.priceGHS}</span>
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-white font-sans">{pkg.name}</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{pkg.description}</p>
                    </div>
                    <ul className="text-[10px] text-slate-300 space-y-1.5 pt-2 border-t border-white/[0.04]">
                      {pkg.features.slice(0, 3).map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-1.5">
                          <Check className="w-3 h-3 text-emerald-400 mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button 
                    onClick={() => {
                      applyPackagePreset(pkg.includedActivities, pkg.targetAudience);
                      scrollToSection('calculator-wrapper');
                    }}
                    className="w-full py-2 rounded-xl bg-white/5 hover:bg-brand-orange hover:text-white border border-white/10 hover:border-brand-orange text-[10px] font-bold uppercase font-mono tracking-wider transition-all duration-300 cursor-pointer text-center text-slate-300"
                  >
                    SELECT
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Single Activities Section */}
        <div className="space-y-8 pt-8 border-t border-white/[0.05]">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-xl font-black text-white font-heading">Single Activity Rate Sheet</h3>
              <p className="text-xs text-slate-400">Choose from all 24 high-fidelity single rides, courts and pools.</p>
            </div>
            
            {/* Category tabs */}
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: 'All 24 Listed' },
                { id: 'racing', label: '🏎️ Racing' },
                { id: 'adventure', label: '🌲 Adventure' },
                { id: 'water', label: '🏊 Pools' },
                { id: 'sports', label: '🎯 Sports' },
                { id: 'leisure', label: '🎈 Leisure' }
              ].map((category) => (
                <button
                  key={category.id}
                  onClick={() => setPricingCategory(category.id)}
                  className={`px-3 py-1.5 text-[10px] font-mono font-bold uppercase rounded-lg border transition-all duration-300 cursor-pointer ${
                    pricingCategory === category.id
                      ? 'bg-brand-orange/15 text-brand-orange border-brand-orange/30'
                      : 'bg-white/[0.02] text-slate-400 border-white/[0.06] hover:text-white hover:border-white/20'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" id="pricing-preview-list">
            {ACTIVITIES.filter(act => pricingCategory === 'all' || act.category === pricingCategory).map((act) => (
              <div 
                key={act.id}
                onClick={() => setSelectedActivityModal(act)}
                className="bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-brand-orange/30 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 group shadow-lg hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
              >
                {/* Large Preview Image */}
                <div className="relative h-44 overflow-hidden bg-slate-950 border-b border-white/[0.04]">
                  <img 
                    src={act.image} 
                    alt={act.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    referrerPolicy="no-referrer" 
                  />
                  {/* Category overlay */}
                  <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-md bg-black/80 backdrop-blur-md text-[10px] uppercase tracking-wider text-slate-300 border border-white/10">
                    {act.category}
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-start gap-1">
                      <span className="font-extrabold text-white text-sm block group-hover:text-brand-orange transition-colors">
                        {act.name}
                      </span>
                    </div>
                    
                    {/* Description excerpt */}
                    <p className="text-[10px] text-slate-400 font-sans leading-relaxed line-clamp-2">
                      {act.description}
                    </p>
                  </div>

                  {/* Metadata and Price footer */}
                  <div className="pt-3 border-t border-white/[0.04] flex items-center justify-between">
                    <div className="text-[9px] font-mono text-slate-400 space-y-0.5">
                      <p>⏱️ {act.duration}</p>
                      <p>👤 Age {act.minAge}+</p>
                    </div>

                    <span className="font-mono font-extrabold text-brand-orange bg-brand-orange/10 px-2.5 py-1 rounded-lg border border-brand-orange/15 shadow-sm text-right text-xs">
                      ₵{act.priceGHS}
                    </span>
                  </div>

                  {/* Select Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedActivityModal(act);
                    }}
                    className="w-full py-2 bg-white/5 hover:bg-brand-orange hover:text-black border border-white/10 hover:border-brand-orange text-[10px] font-bold uppercase font-mono tracking-wider rounded-xl transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>SELECT</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Unified Cost Calculator attached directly inside the rates session */}
        <div id="calculator-wrapper" className="pt-12 border-t border-white/[0.05]">
          <div className="max-w-4xl mx-auto space-y-4">
            <CostCalculator 
              onPreviewActivity={setSelectedActivityModal} 
              selectedItems={selectedItems}
              setSelectedItems={setSelectedItems}
              visitorName={visitorName}
              setVisitorName={setVisitorName}
              visitDate={visitDate}
              setVisitDate={setVisitDate}
              phoneNumber={phoneNumber}
              setPhoneNumber={setPhoneNumber}
            />
          </div>
        </div>
      </section>



      {/* ==================== 9. SECTION 7: EVENTS & GROUP BOOKINGS ==================== */}
      <section 
        className="bg-black/30 border-t border-b border-white/5 py-20" 
        id="events-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-brand-orange uppercase tracking-widest font-mono">Let Us Host You</span>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-heading">Celebrate With Us</h2>
            <p className="text-xs text-slate-400">Make your next special occasion legendary. Perfect setups with custom stage setups, safety waivers, and personal hosts.</p>
          </div>

          <div className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: '🎂 Birthday Parties', desc: 'Custom party zones, reserved pool dining, birthday kart racing flags, and tailored snacks box for small champions.' },
              { title: '🏢 Corporate Team Building', desc: 'Go-Kart racing tournaments with custom winner medals, ATV mud challenges, and VIP Sahara Bistro catered lunches.' },
              { title: '🏫 School Excursions', desc: 'Secure closed-venue student passes, specialized child-safe sports, learning, archery instruction, and full supervision.' },
              { title: '💍 Private Gatherings', desc: 'Full park privatization available for wedding receptions, custom premium music rigs, and catering by certified chefs.' },
              { title: '🎓 Graduation Parties', desc: 'Celebrate high goals on the basketball courts with pool kayak access, and milkshakes at the Fuel Cafe.' }
            ].map((evt, idx) => (
              <div key={idx} className="p-5 bg-white/[0.02] border border-white/5 hover:border-white/10 rounded-2xl space-y-2 transition-all duration-350">
                <h4 className="text-base font-bold text-brand-orange font-sans">{evt.title}</h4>
                <p className="text-xs text-slate-400 font-sans leading-relaxed pl-5">{evt.desc}</p>
              </div>
            ))}
          </div>

          {/* Interactive Event Builder Form */}
          <div className="max-w-4xl mx-auto w-full pt-8">
            <EventPlanner />
          </div>

        </div>
      </section>

      {/* ==================== 10. SECTION 8: PHOTO GALLERY (PINTEREST MASONRY) ==================== */}
      <section 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-10" 
        id="gallery-section"
      >
        <div className="text-center space-y-3">
          <span className="text-xs font-bold text-brand-orange uppercase tracking-widest font-mono">Precious Park Captures</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-heading">DRC Photo Gallery</h2>
          <p className="text-xs text-slate-400 max-w-2xl mx-autoClient">Filter categories and tap any active image to inspect details in full crisp resolution lightboxes.</p>
        </div>

        {/* Categories Tab selectors */}
        <div className="flex flex-wrap justify-center gap-1.5 border-b border-white/5 pb-6">
          {[
            { value: 'all', label: 'All Photos' },
            { value: 'racing', label: '🏎️ Racing' },
            { value: 'zipline', label: '🪂 Zipline' },
            { value: 'pool', label: '🏊 Pool' },
            { value: 'horse riding', label: '🐎 Horse Riding' },
            { value: 'events', label: '🎉 Events' },
            { value: 'dining', label: '🍽️ Dining' }
          ].map((item) => (
            <button 
              key={item.value}
              onClick={() => setActiveGalleryFilter(item.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                activeGalleryFilter === item.value 
                  ? 'bg-brand-orange border-brand-orange text-white text-semibold shadow-lg'
                  : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Pinterest Masonry Grid */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4" id="pinterest-masonry-gallery">
          {galleryLoading ? (
            [
              "h-48", "h-64", "h-72", "h-52",
              "h-60", "h-44", "h-64", "h-56"
            ].map((heightClass, idx) => (
              <div 
                key={`gal-skeleton-${idx}`}
                className={`break-inside-avoid bg-[#00152B]/40 border border-white/5 rounded-xl overflow-hidden relative ${heightClass} flex flex-col justify-end p-4`}
              >
                <div className="absolute inset-0 shimmer-skele"></div>
                <div className="space-y-2 relative z-10 w-full">
                  <div className="h-4 w-1/3 rounded-md bg-white/[0.04] shimmer-skele-light"></div>
                  <div className="h-3 w-3/4 rounded-md bg-white/[0.04] shimmer-skele-light"></div>
                </div>
              </div>
            ))
          ) : (
            filteredGallery.map((item) => (
              <div 
                key={item.id}
                onClick={() => setLightboxImage(item.imageUrl)}
                className="break-inside-avoid bg-brand-charcoal border border-white/10 rounded-xl overflow-hidden cursor-pointer group shadow-md transition-all hover:border-brand-orange/50 hover:shadow-xl relative"
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                  <span className="text-[10px] text-brand-orange font-mono uppercase tracking-widest">{item.category}</span>
                  <h4 className="text-xs font-extrabold text-white font-sans mt-0.5">{item.title}</h4>
                </div>
              </div>
            ))
          )}
        </div>
      </section>



      {/* ==================== 12. SECTION 10: FINAL CTA BANNER ==================== */}
      <section 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" 
        id="cta-conclusion"
      >
        <div className="bg-gradient-to-br from-brand-charcoal via-slate-900 to-black rounded-3xl p-8 md:p-14 border border-white/10 text-center space-y-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/5 blur-3xl rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-blue/5 blur-3xl rounded-full"></div>

          <div className="space-y-4 max-w-2xl mx-auto relative z-10">
            <span className="text-xs font-black font-mono text-brand-orange uppercase tracking-widest bg-brand-orange/10 border border-brand-orange/15 px-3 py-1 rounded-full">
              Your Unforgettable Day Awaits
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-heading">
              Ready For Your Next Adventure?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              Book your experience today and create unforgettable memories with family and friends at Accra’s premiere escape location. Full safety kits and marshals on standby!
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 relative z-10">
            <button 
              onClick={() => scrollToSection('calculator-wrapper')}
              className="px-6 py-4 bg-brand-orange hover:bg-brand-orange/90 font-bold font-sans text-xs uppercase tracking-wider rounded-xl shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 text-white glow-orange cursor-pointer"
            >
              <Compass className="w-4 h-4 animate-spin-slow" />
              <span>🟠 Book Now</span>
            </button>

            <a 
              href="https://wa.me/233505516716" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-4 bg-emerald-500 hover:bg-emerald-600 font-bold font-sans text-xs uppercase tracking-wider text-black rounded-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
            >
              <svg className="w-4.5 h-4.5 fill-current text-black shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413"/>
              </svg>
              <span>WhatsApp Us</span>
            </a>

            <a 
              href="https://maps.google.com/?q=5.6310,0.0123" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold font-sans text-xs uppercase tracking-wider rounded-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-brand-orange" />
              <span>📍 Get Directions</span>
            </a>
          </div>
        </div>
      </section>

      </>
      ) : activeTab === 'services' ? (
        <section className="min-h-[calc(100vh-80px)] py-12 relative overflow-hidden animate-fadeIn" id="services-main-view">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {selectedServiceDetails ? (
              <ServiceDetailsView 
                act={selectedServiceDetails} 
                onBack={() => setSelectedServiceDetails(null)} 
                onCalculate={() => {
                  setActiveTab('home');
                  setTimeout(() => scrollToSection('calculator-wrapper'), 100);
                }}
              />
            ) : (
              <ServicesExplorerView 
                onSelectService={(act: any) => setSelectedServiceDetails(act)} 
              />
            )}
          </div>
        </section>
      ) : null}

      {/* ==================== 13. FOOTER ==================== */}
      <footer className="bg-black/95 border-t border-white/10 pt-16 pb-8" id="footer-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 text-xs border-b border-white/5 pb-12 mb-8">
          
          {/* Left Brand Details */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 shrink-0 p-0.5 overflow-hidden">
                <img 
                  src="https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781539909/253542777_1029660131187188_7216421173733769462_n_1_lmk1h8.jpg" 
                  alt="Deon Recreational Centre Logo Footer" 
                  className="w-full h-full object-cover rounded-md"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-sm font-black text-white font-heading uppercase tracking-tight">DRC | Deon Recreational Centre</p>
            </div>
            
            <p className="text-slate-400 font-sans leading-relaxed">
              Accra's Ultimate Outdoor Adventure Hub. Experience adrenaline, family fun, sports, dining, and unforgettable moments all in one destination.
            </p>

            <p className="text-slate-500 font-mono text-[10px] leading-snug">
              📍 Address Coordinate Pin: JWXW+3V8, Sakumono, Lashibi, Accra, Ghana
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-widest font-mono">Quick Links</h4>
            <ul className="space-y-1.5 font-sans">
              {[
                { label: 'Attractions & Activities', id: 'activities-section' },
                { label: 'Value Pricing Preview', id: 'pricing-section' },
                { label: 'Events & Corporate Hires', id: 'events-section' }
              ].map((link, i) => (
                <li key={i}>
                  <button 
                    onClick={() => scrollToSection(link.id)} 
                    className="text-slate-400 hover:text-brand-orange transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-widest font-mono">Contact Details</h4>
            
            <div className="space-y-2 font-sans text-slate-400">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-orange shrink-0" />
                <a href="tel:+233505516716" className="hover:text-white">+233 50 551 6716</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-orange shrink-0" />
                <a href="mailto:info@drcghana.com" className="hover:text-white">info@drcghana.com</a>
              </p>
              <p className="flex items-center gap-2 text-emerald-400 font-bold">
                <svg className="w-4 h-4 fill-current text-emerald-400 shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413"/>
                </svg>
                <a href="https://wa.me/233505516716" target="_blank" rel="noreferrer" className="underline hover:text-white">Chat with Team</a>
              </p>
            </div>

            <div className="pt-2">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">DRC Ghana Official</span>
              <p className="text-slate-400 mt-1">drcghana.com</p>
            </div>
          </div>

          {/* Sched summary column */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-widest font-mono">Schedule</h4>
            <div className="space-y-1 font-sans text-slate-400 text-[11px]">
              <p className="flex justify-between text-rose-500 font-bold"><span>Monday:</span> <span>CLOSED</span></p>
              <p className="flex justify-between"><span>Tue - Fri:</span> <span>12 PM - 7:30 PM</span></p>
              <p className="flex justify-between"><span>Saturday:</span> <span>12 PM - 8 PM</span></p>
              <p className="flex justify-between"><span>Sunday:</span> <span>10 AM - 8 PM</span></p>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-slate-500 font-sans">
          <p>© {new Date().getFullYear()} Deon Recreational Centre (DRC). All rights reserved.</p>
          <p className="font-mono">Premium Designed by AI Studio Build Platform</p>
        </div>
      </footer>

      {/* Button Scroll to Top handler */}
      {showScrollTop && (
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 bg-brand-charcoal text-white border border-white/10 p-3 rounded-full hover:bg-white/5 hover:border-brand-orange/40 shadow-2xl transition-all hover:scale-105 active:scale-95"
          title="Scroll up"
          id="scroll-to-top-button"
        >
          <X className="w-4 h-4 -rotate-90 text-brand-orange" />
        </button>
      )}

      {/* ==================== 14. PHOTO LIGHTBOX MODAL ==================== */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md"
            onClick={() => setLightboxImage(null)}
            id="lightbox-overlay"
          >
            <div className="relative max-w-4xl w-full max-h-[85vh] overflow-hidden rounded-2xl flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <img 
                src={lightboxImage} 
                alt="Enlarged gallery capture" 
                className="max-w-full max-h-[80vh] object-contain rounded-xl border border-white/15" 
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black/80 text-white rounded-full transition-colors border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== 15. IMMERSIVE DETAIL MODAL FOR ACTIVITIES ==================== */}
      <AnimatePresence>
        {selectedActivityModal && (() => {
          const isRacing = selectedActivityModal.category === 'racing';
          const unitPrice = selectedActivityModal.priceGHS;
          const kidsDiscount = isRacing ? 1.0 : 0.85;
          const discountedKidsPrice = Math.round(unitPrice * kidsDiscount);

          const totalAdultsCost = modalQtyAdults * unitPrice;
          const totalKidsCost = modalQtyKids * discountedKidsPrice;
          const totalCost = totalAdultsCost + totalKidsCost;

          const isAlreadyInBuilder = selectedItems.some(item => item.activityId === selectedActivityModal.id);

          const handleSaveModalConfig = () => {
            const existingIndex = selectedItems.findIndex(item => item.activityId === selectedActivityModal.id);
            if (existingIndex > -1) {
              const updatedList = [...selectedItems];
              updatedList[existingIndex] = {
                activityId: selectedActivityModal.id,
                qtyAdults: modalQtyAdults,
                qtyKids: modalQtyKids
              };
              setSelectedItems(updatedList);
            } else {
              setSelectedItems([
                ...selectedItems,
                {
                  activityId: selectedActivityModal.id,
                  qtyAdults: modalQtyAdults,
                  qtyKids: modalQtyKids
                }
              ]);
            }
            setSelectedActivityModal(null);
            setTimeout(() => {
              const el = document.getElementById('calculator-wrapper');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }, 150);
          };

          const handleRemoveModalConfig = () => {
            setSelectedItems(selectedItems.filter(item => item.activityId !== selectedActivityModal.id));
            setSelectedActivityModal(null);
          };

          return (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
              onClick={() => setSelectedActivityModal(null)}
              id="activity-detail-modal-overlay"
            >
              <motion.div 
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-[#000E22] border-2 border-brand-orange/40 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
                id="activity-detail-modal"
              >
                {/* Header Image Accent */}
                <div className="relative h-44 border-b border-white/5">
                  <img 
                    src={selectedActivityModal.image} 
                    alt={selectedActivityModal.name} 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000E22] via-transparent to-transparent"></div>
                  
                  <button 
                    onClick={() => setSelectedActivityModal(null)}
                    className="absolute top-4 right-4 p-2.5 bg-black/70 hover:bg-[#FBB03B] hover:text-black text-white rounded-full transition-all border border-white/20 active:scale-95 z-20 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-4 left-4">
                    <span className="text-[10px] text-black bg-[#FBB03B] border border-[#FBB03B]/30 font-mono font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {selectedActivityModal.category}
                    </span>
                    <h3 className="text-xl font-black text-white font-heading mt-1">{selectedActivityModal.name}</h3>
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  {/* Mini-description */}
                  <div className="space-y-2">
                    <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                      {selectedActivityModal.description}
                    </p>
                    <div className="flex gap-4 text-[10px] text-slate-400 font-mono">
                      <span>⏱️ Duration: <strong className="text-white">{selectedActivityModal.duration}</strong></span>
                      <span>👤 Min Age: <strong className="text-white">{selectedActivityModal.minAge}+ Yrs</strong></span>
                    </div>
                  </div>

                  {/* Pricing and Booking Configurator Interface requested by user */}
                  <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4.5 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                      <span className="text-xs font-bold text-brand-orange uppercase tracking-wider font-mono">Configure Individuals Booking</span>
                      <span className="text-[10px] text-slate-400 font-mono">₵{unitPrice} GHS/pax</span>
                    </div>

                    <div className="space-y-4">
                      {/* Adults counter */}
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-xs font-bold text-white font-sans block">Adults (Standard)</span>
                          <span className="text-[10px] text-slate-400 font-mono">₵{unitPrice} GHS each</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <button 
                            type="button"
                            onClick={() => setModalQtyAdults(prev => Math.max(0, prev - 1))}
                            className="w-7 h-7 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-slate-300 hover:bg-white/15 transition-all cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-mono font-black text-white w-6 text-center">{modalQtyAdults}</span>
                          <button 
                            type="button"
                            onClick={() => setModalQtyAdults(prev => prev + 1)}
                            className="w-7 h-7 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-slate-300 hover:bg-brand-orange hover:text-black transition-all cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Kids counter */}
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs font-bold text-white font-sans block">Kids (Under 12)</span>
                            {!isRacing && (
                              <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/15">
                                -15%
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono">
                            ₵{discountedKidsPrice} GHS each
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <button 
                            type="button"
                            onClick={() => setModalQtyKids(prev => Math.max(0, prev - 1))}
                            className="w-7 h-7 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-slate-300 hover:bg-white/15 transition-all cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-mono font-black text-white w-6 text-center">{modalQtyKids}</span>
                          <button 
                            type="button"
                            onClick={() => setModalQtyKids(prev => prev + 1)}
                            className="w-7 h-7 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-slate-300 hover:bg-brand-orange hover:text-black transition-all cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Cost Breakdown */}
                    <div className="border-t border-white/[0.06] pt-3 mt-3 space-y-1.5 text-[11px] font-mono text-slate-400">
                      <div className="flex justify-between">
                        <span>Adults total ({modalQtyAdults} pax)</span>
                        <span className="text-white">{totalAdultsCost} GHS</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Kids total ({modalQtyKids} pax)</span>
                        <span className="text-white">{totalKidsCost} GHS</span>
                      </div>
                      <div className="flex justify-between items-baseline pt-2 border-t border-dashed border-white/5 text-xs">
                        <span className="text-white font-bold font-sans">Estimated Service Price</span>
                        <span className="text-brand-orange text-lg font-black">{totalCost} GHS</span>
                      </div>
                    </div>
                  </div>

                  {/* Buttons and validation */}
                  <div className="pt-2 flex flex-col gap-2.5">
                    <button 
                      onClick={handleSaveModalConfig}
                      disabled={modalQtyAdults === 0 && modalQtyKids === 0}
                      className={`w-full py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider shadow-lg transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer ${
                        modalQtyAdults === 0 && modalQtyKids === 0
                          ? 'bg-white/5 text-slate-500 border border-transparent cursor-not-allowed'
                          : 'bg-gradient-to-r from-brand-orange to-amber-500 hover:scale-[1.01] text-black active:scale-[0.98]'
                      }`}
                    >
                      <span>⚡ {isAlreadyInBuilder ? 'Update Selection in Builder' : 'Add to Adventure Builder'}</span>
                    </button>

                    {isAlreadyInBuilder && (
                      <button 
                        onClick={handleRemoveModalConfig}
                        className="w-full py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/15 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        <span>🗑️ Remove attraction from booking</span>
                      </button>
                    )}
                    
                    <button 
                      onClick={() => setSelectedActivityModal(null)}
                      className="w-full py-2 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Close Rate Window
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>



    </div>
  );
}

function ServicesExplorerView({ onSelectService }: { onSelectService: (act: any) => void }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Services 🎢' },
    { id: 'racing', label: 'Racing 🏎️' },
    { id: 'adventure', label: 'Adventure 🌲' },
    { id: 'water', label: 'Water Sports 🚣' },
    { id: 'sports', label: 'Sports Courts 🏀' },
    { id: 'leisure', label: 'Leisure & Kids 🎠' }
  ];

  const filtered = useMemo(() => {
    return ACTIVITIES.filter(act => {
      const matchesCategory = category === 'all' || act.category === category;
      const matchesSearch = act.name.toLowerCase().includes(search.toLowerCase()) || 
                            act.description.toLowerCase().includes(search.toLowerCase()) ||
                            act.category.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  return (
    <div className="space-y-8">
      {/* Services Title block */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/15 text-brand-orange border border-brand-orange/30 text-[10px] font-mono font-bold uppercase tracking-widest leading-none">
          <Zap className="w-3 h-3 text-brand-orange animate-pulse" />
          <span>DRC Official Directory</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-white font-heading tracking-tight leading-none animate-fadeIn">
          Our Premium <span className="gradient-text">Park Services</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto font-sans leading-relaxed">
          From high-speed asphalt kart loops to trail quad biking and pool side cocktails, view precise details, ages, safety protocol and rates for any adventure.
        </p>
      </div>

      {/* Dynamic Search & Category filters bar */}
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search our recreational services (e.g., Go Kart, Bumper Cars, Kayak)..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 bg-black/40 border border-white/10 rounded-2xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 font-sans transition-all"
          />
        </div>

        {/* Scrollable touch categories for ultimate mobile convenience */}
        <div className="overflow-x-auto pb-2 scrollbar-none flex gap-2.5 w-full touch-pan-x">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`px-4.5 py-2.5 rounded-xl text-xs font-black tracking-wide shrink-0 transition-all duration-300 border cursor-pointer ${
                category === cat.id 
                  ? 'bg-brand-orange text-black border-brand-orange shadow-[0_0_10px_rgba(251,176,59,0.2)] scale-102' 
                  : 'bg-white/[0.02] border-white/5 text-slate-300 hover:bg-white/[0.08] hover:text-white hover:border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of service cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-16 bg-white/[0.01] border border-white/5 rounded-2xl space-y-2">
            <p className="text-slate-400 text-xs font-mono">No matching park services found.</p>
            <button onClick={() => { setSearch(''); setCategory('all'); }} className="text-brand-orange font-bold text-xs hover:underline">Clear search filters</button>
          </div>
        ) : (
          filtered.map((act) => (
            <div 
              key={act.id}
              onClick={() => onSelectService(act)}
              className="group glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xl border border-white/5 hover:border-brand-orange/30 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-56 overflow-hidden bg-slate-900">
                <img 
                  src={act.image} 
                  alt={act.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/85 backdrop-blur-md text-brand-orange text-xs font-mono font-bold border border-brand-orange/20 shadow-md">
                  ₵{act.priceGHS}
                </div>
                <div className="absolute bottom-4 left-4 inline-flex px-2.5 py-0.5 rounded-md bg-brand-charcoal/85 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-slate-300 border border-white/10">
                  {act.category}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-xl font-extrabold text-white font-heading group-hover:text-brand-orange transition-colors">{act.name}</h3>
                  <p className="text-xs text-slate-350 font-sans leading-relaxed line-clamp-3">{act.description}</p>
                </div>

                <div className="pt-4 border-t border-white/[0.04] flex items-center justify-between">
                  <div className="text-[10px] font-mono text-slate-400 space-y-0.5">
                    <p>Age limits: {act.minAge}+</p>
                    <p>Vibe: {act.safetyLevel}</p>
                  </div>

                  <div 
                    className="px-4 py-2 bg-brand-orange/10 border border-brand-orange/20 text-brand-orange group-hover:bg-brand-orange group-hover:text-black rounded-xl text-xs font-bold font-sans transition-all duration-300 flex items-center gap-1 active:scale-95"
                  >
                    <span>View Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function ServiceDetailsView({ act, onBack, onCalculate }: { act: any, onBack: () => void, onCalculate: () => void }) {
  return (
    <div className="space-y-10 animate-fadeIn">
      {/* Back button and breadcrumb */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="px-4.5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-orange/40 rounded-xl text-xs font-black text-slate-200 hover:text-white flex items-center gap-2 transition-all duration-300 cursor-pointer shadow-md"
        >
          <ArrowRight className="w-4 h-4 rotate-180" />
          <span>Back to All Services</span>
        </button>

        <div className="text-xs text-slate-400 font-mono hidden sm:block">
          DRC • Services • <span className="text-brand-orange">{act.name}</span>
        </div>
      </div>

      {/* Main double column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Image & Sub Gallery */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative h-96 sm:h-[480px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <img 
              src={act.image} 
              alt={act.name} 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
            />
            {/* Ambient gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"></div>
            
            <div className="absolute bottom-6 left-6 right-6 space-y-2">
              <span className="text-[10px] text-black bg-[#FBB03B] border border-[#FBB03B]/30 font-mono font-black px-3 py-1 rounded-full uppercase tracking-wider">
                {act.category}
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-white font-heading">{act.name}</h2>
            </div>
          </div>

          {/* Sub Gallery */}
          {act.additionalImages && act.additionalImages.length > 0 && (
            <div className="space-y-3">
              <span className="text-xs font-mono text-brand-orange font-bold uppercase tracking-widest block font-sans">Expanded Live Gallery</span>
              <div className="grid grid-cols-2 gap-4">
                {act.additionalImages.map((imgUrl: string, idx: number) => (
                  <div 
                    key={idx}
                    className="relative h-44 rounded-2xl overflow-hidden border border-white/5 hover:border-brand-orange/40 bg-white/[0.01] cursor-pointer group shadow-xl transition-all duration-300 hover:scale-[1.02]"
                  >
                    <img 
                      src={imgUrl} 
                      alt="" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-black/90 text-[10px] font-mono px-3 py-1.5 rounded-lg border border-white/10 text-white font-bold uppercase">
                        🔍 LIVE PHOTO
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Detailed Info Specs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#000B18]/60 backdrop-blur-3xl border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#FBB03B] font-mono">Service Profile</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">{act.fullDescription || act.description}</p>
            </div>

            {/* Params Grid */}
            <div className="grid grid-cols-3 gap-4 bg-white/[0.02] border border-white/5 rounded-2xl p-4 text-center">
              <div>
                <span className="text-slate-400 text-[10px] block uppercase tracking-wider font-mono">Rate per session</span>
                <span className="text-[#FBB03B] font-black font-mono text-xs sm:text-sm block mt-0.5">₵{act.priceGHS}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block uppercase tracking-wider font-mono">Duration</span>
                <span className="text-white font-bold block text-xs sm:text-sm mt-0.5">{act.duration}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block uppercase tracking-wider font-mono">Minimum Age</span>
                <span className="text-white font-bold block text-xs sm:text-sm mt-0.5">{act.minAge}+ Yrs</span>
              </div>
            </div>

            {/* Quick specifications */}
            <div className="space-y-3.5 pt-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-300 py-2 border-b border-white/5">
                <span className="text-slate-400">Intensity Level:</span>
                <span className="text-brand-orange uppercase font-bold">{act.safetyLevel || 'High Adrenaline'}</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-300 py-2 border-b border-white/5">
                <span className="text-slate-400">Safety Marshals:</span>
                <span className="text-emerald-400 font-bold">Included</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-300 py-2 border-b border-white/5">
                <span className="text-slate-400">Provided Gear:</span>
                <span className="text-white font-bold">Standard Helmet & Harness</span>
              </div>
            </div>

            {/* Actions button */}
            <div className="pt-4 space-y-3.5">
              <button
                onClick={onCalculate}
                className="w-full py-4 bg-gradient-to-r from-brand-orange via-amber-500 to-brand-orange bg-[size:200%_auto] hover:bg-[right_center] font-black uppercase text-xs tracking-widest rounded-full text-black shadow-[0_0_12px_rgba(251,176,59,0.2)] hover:shadow-[0_0_18px_rgba(251,176,59,0.3)] transition-all duration-500 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01] active:scale-95"
              >
                <span>Calculate Cost & Book</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/233505516716?text=Hi%20DRC%20Ghana!%20I%20am%20interested%20in%20planning%20an%20adventure%20for%20${encodeURIComponent(act.name)}.%20Please%20provide%20slots.`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 bg-[#0a192f] border border-white/5 hover:border-white text-white font-black uppercase text-xs tracking-widest rounded-full transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01] active:scale-95 block text-center"
              >
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
