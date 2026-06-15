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
  Users, MapPin as PinIcon, ArrowRight, Instagram, Facebook, RefreshCw, Eye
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
import DiningNavigator from './components/DiningNavigator';
import EventPlanner from './components/EventPlanner';
import VipZone from './components/VipZone';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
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

  const heroImages = useMemo(() => [
    "https://images.unsplash.com/photo-1605548230624-8d2d0419c517?auto=format&fit=crop&q=80&w=1600", // Go-karts
    "https://images.unsplash.com/photo-1531145100785-1d3710204787?auto=format&fit=crop&q=80&w=1600", // Quad bikes
    "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1600", // Kayaking
    "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=1600", // Zipline
    "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=1600"  // Archery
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
    { id: 'dining-section', label: 'Dining', tab: 'home', icon: '🍽️' },
    { id: 'vip-section', label: 'VIP Passport', tab: 'home', icon: '🎖️' },
    { id: 'events-section', label: 'Parties', tab: 'home', icon: '🎉' },
    { id: 'gallery-section', label: 'Gallery', tab: 'home', icon: '📸' },
    { id: 'plan-section', label: 'Plan Visit', tab: 'home', icon: '📍' }
  ];

  const handleNavClick = (link: { id: string; label: string; tab: string }) => {
    setMobileMenuOpen(false);
    setActiveTab(link.tab);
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
              <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
                {/* Green leaves at the top representing nature and laurel branches */}
                <path d="M50,26 C49,19 45,13 38,9 C43,13 46,19 47,26" fill="#208A3E" />
                <path d="M50,26 C51,19 55,13 62,9 C57,13 54,19 53,26" fill="#208A3E" />
                <path d="M47,20 C45,17 41,14 34,12 C39,15 42,18 43,21" fill="#208A3E" />
                <path d="M53,20 C55,17 59,14 66,12 C61,15 58,18 57,21" fill="#208A3E" />
                <path d="M49,26 L50,11" stroke="#208A3E" strokeWidth="1.5" strokeLinecap="round" />
                
                {/* Red (d) loop capsule turned Yellow */}
                <path d="M37.5,43 C37.5,35 29.5,35 29.5,43 C29.5,51 37.5,51 37.5,43 Z" fill="#FBB03B" />
                <path d="M37.5,43 L37.5,75 M37.5,75 C37.5,82 25,82 25,75 C25,60 37.5,60 37.5,55" stroke="#012B5C" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
                
                {/* Deep Blue (r) central column */}
                <rect x="41.5" y="34" width="17" height="42" rx="8.5" fill="#012B5C" />
                
                {/* Yellow (c) loop capsule */}
                <path d="M70.5,43 C70.5,35 62.5,35 62.5,43 C62.5,51 70.5,51 70.5,43 Z" fill="#FBB03B" />
                <path d="M59.5,55 C59.5,68 76.5,68 76.5,75 M76.5,75 C76.5,82 64,82 64,75" stroke="#012B5C" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <span className="font-heading text-lg font-black tracking-tight text-white group-hover:text-brand-orange transition-colors">DRC</span>
              <span className="hidden md:inline-block text-xs font-mono text-slate-400 pl-2 border-l border-white/10 ml-2 uppercase tracking-widest">Deon Recreational Centre</span>
            </div>
          </div>

          {/* Desktop Navigation Links (Responsive) */}
          <nav className="hidden lg:flex items-center gap-1 font-sans">
            {navLinks.map((link) => (
              <button 
                key={link.id}
                onClick={() => handleNavClick(link)} 
                className={`px-2.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === link.tab 
                    ? 'bg-brand-orange text-white shadow-md' 
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Header Action Custom Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button 
              onClick={() => {
                setActiveTab('home');
                setTimeout(() => scrollToSection('calculator-wrapper'), 100);
              }}
              className="px-4.5 py-2.5 hover:bg-brand-orange/10 bg-brand-orange/5 text-brand-orange border border-brand-orange/20 font-sans text-xs font-bold uppercase tracking-wider rounded-[28px] transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-lg active:scale-95"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              Book Now
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white"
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
                  {navLinks.map((link) => (
                    <button 
                      key={link.id}
                      onClick={() => handleNavClick(link)}
                      className={`p-3 border rounded-xl text-left text-xs font-bold transition-all duration-200 ${
                        activeTab === link.tab
                          ? 'bg-brand-orange border-brand-orange text-white'
                          : 'bg-white/[0.02] border-white/5 text-slate-300 hover:bg-brand-orange/10'
                      }`}
                    >
                      {link.label} {link.icon}
                    </button>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/5 flex gap-2.5">
                  <button 
                    onClick={() => scrollToSection('calculator-wrapper')}
                    className="flex-1 py-3 bg-brand-orange/10 text-brand-orange border border-brand-orange/20 rounded-xl text-[11px] font-black uppercase tracking-wider text-center"
                  >
                    🟢 BOOK EXPERIENCE
                  </button>
                  <a 
                    href="https://wa.me/233505516716" 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 text-black rounded-xl text-[11px] font-black uppercase tracking-wider text-center block"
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
              animate={{ opacity: 0.35, scale: 1.01 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 1.0, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/50 via-brand-charcoal/20 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal/30 via-transparent to-brand-charcoal/30 z-10"></div>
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

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-slate-300 font-mono transition-all hover:bg-white/[0.08] hover:border-brand-orange/20 cursor-default">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
              <span>📍 Sakumono • Lashibi Road, Greater Accra</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <button 
                onClick={() => scrollToSection('activities-section')}
                className="px-8 py-4.5 bg-brand-orange hover:bg-white hover:text-black font-extrabold font-sans text-xs uppercase tracking-wider rounded-[38px] shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-white glow-orange hover:-translate-y-1"
              >
                <Compass className="w-4 h-4 animate-spin-slow" />
                <span>Explore Attractions</span>
              </button>
              
              <button 
                onClick={() => scrollToSection('plan-section')}
                className="px-8 py-4.5 bg-brand-charcoal border border-white/15 hover:bg-white/[0.07] hover:border-[#FBB03B]/60 font-extrabold font-sans text-xs uppercase tracking-wider rounded-[38px] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:-translate-y-1"
              >
                <CalendarRange className="w-4 h-4 text-brand-orange" />
                <span>Plan Your Visit</span>
              </button>
            </div>

            {/* Quick Stats Grid in Hero (Section 1 Stats list) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-white/10 text-left">
              <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-xl">
                <p className="text-lg font-black text-white font-heading mt-1">10+ Activities</p>
                <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Fast & Fun</p>
              </div>
              <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-xl">
                <p className="text-lg font-black text-brand-orange font-heading mt-1">2 Restaurants</p>
                <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Grills & Cafe</p>
              </div>
              <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-xl">
                <p className="text-lg font-black text-white font-heading mt-1">Event Friendly</p>
                <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Fully Serviced</p>
              </div>
              <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-xl">
                <p className="text-lg font-black text-emerald-400 font-heading mt-1">Family Spot</p>
                <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">All Ages Safe</p>
              </div>
            </div>
          </div>

          {/* Right Column Operational Indicator (Live Status Bar slot widget) */}
          <div className="lg:col-span-5 bg-black/40 border border-white/10 rounded-2xl p-6 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 blur-xl rounded-full"></div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-pulse"></span>
              <span className="text-xs font-mono font-bold text-white uppercase tracking-widest">DRC Live Activity Desk</span>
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
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange border border-brand-orange/20 text-[10px] font-mono font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-brand-orange" />
            <span>DRC Premium Experience</span>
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
              iconBg: "bg-brand-orange/15 shadow-[0_0_15px_rgba(251,176,59,0.2)]"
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
              <span className="text-xs font-bold text-brand-orange uppercase tracking-widest font-mono">Our Attractions</span>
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
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12" 
        id="pricing-section"
      >
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-brand-orange uppercase tracking-widest font-mono">Interactive Cost Sheet</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-heading">Plan Your Adventure</h2>
          <p className="text-xs text-slate-400">Preview estimates for single activities or combine them inside our smart pricing calculator.</p>
        </div>

        {/* Dynamic Activity Pricing List cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="pricing-preview-list">
          {[
            { name: "🏎️ Go Kart Racing", price: "₵130 - ₵150", link: "gokart" },
            { name: "🏍️ Quad Bike Adventure", price: "₵320 - ₵350", link: "quadbiking" },
            { name: "🏎️ Kids Kart Racing", price: "₵100 - ₵110", link: "kidsmaster" },
            { name: "🪂 High Flying Zipline", price: "₵45 - ₵55", link: "zipline" },
            { name: "🚣 Pool Kayaking", price: "₵65 - ₵75", link: "kayaking" },
            { name: "🚗 Bumper Cars", price: "₵65 - ₵75", link: "bumpercars" },
            { name: "🏹 Combat Archery", price: "₵40", link: "archery" },
            { name: "🛼 Roller Skating", price: "₵40", link: "skating" },
            { name: "🐎 Horseback Riding", price: "₵40", link: "horseback" },
            { name: "🏀 Basketball Court", price: "₵30", link: "basketball" },
            { name: "🎾 Tennis & Badminton", price: "₵25 - ₵40", link: "tennis" },
            { name: "🎪 Trampoline Zone", price: "₵15", link: "trampoline" }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="p-4 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-white/15 rounded-xl flex items-center justify-between text-xs transition-all duration-300"
            >
              <span className="font-bold text-white font-sans">{item.name}</span>
              <span className="font-mono font-extrabold text-brand-orange bg-brand-orange/10 px-2.5 py-1 rounded-lg border border-brand-orange/15 shadow-sm text-right">
                {item.price}
              </span>
            </div>
          ))}
        </div>

        {/* Central Dynamic CTA to Budget Calculator */}
        <div className="pt-6 text-center">
          <button 
            onClick={() => scrollToSection('calculator-wrapper')}
            className="px-6 py-4 bg-gradient-to-r from-brand-orange to-brand-blue hover:opacity-90 font-bold uppercase font-mono tracking-wider text-xs rounded-[32px] shadow-2xl flex items-center gap-2 mx-auto"
            id="build-budget-cta"
          >
            <span>🧮 Build Your Budget</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>
      </section>

      {/* ==================== 7. SECTION 5: INTERACTIVE BUDGET CALCULATOR ==================== */}
      <section 
        className="bg-black/40 border-t border-b border-white/5 py-20" 
        id="calculator-wrapper"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-brand-orange uppercase tracking-widest font-mono">Dynamic Estimations</span>
            <h2 className="text-3xl font-black text-white font-heading">Interactive Budget Calculator</h2>
            <p className="text-xs text-slate-400">Select go karts, ziplines, ATVs, and pools. Configure Adults & Kids counts to preview estimated rates on the fly.</p>
          </div>

          {/* Embed the modified robust calculator */}
          <CostCalculator />
        </div>
      </section>

      {/* ==================== 8. SECTION 6: BUDGET FOOD & DRINKS ==================== */}
      <section 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" 
        id="dining-section"
      >
        <DiningNavigator />
      </section>

      {/* ==================== 8.5 SECTION 6.5: VIP PASSPORT PROMPT ==================== */}
      <section 
        className="bg-black/45 border-t border-b border-white/5 py-20" 
        id="vip-section"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <VipZone />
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

      {/* ==================== 11. SECTION 9: PLAN YOUR VISIT ==================== */}
      <section 
        className="bg-black/30 border-t border-b border-white/5 py-20" 
        id="plan-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-brand-orange uppercase tracking-widest font-mono">Visitor Checklist</span>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-heading">Plan Your Visit</h2>
            <p className="text-xs text-slate-400">Read address coordinates, operating hours schedules, safety guidelines, and complete the digital waiver online.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Address coordinate card + Hours (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Address details */}
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 space-y-4 shadow-xl">
                <h3 className="text-sm font-black uppercase tracking-widest text-white font-sans flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-brand-orange" />
                  <span>📍 Address Guidelines</span>
                </h3>
                <div className="space-y-2 text-xs leading-relaxed font-sans">
                  <p className="font-extrabold text-white text-sm">Deon Recreational Centre (DRC)</p>
                  <p className="text-slate-350">JWXW+3V8, Sakumono, Lashibi, Accra, Ghana</p>
                  <p className="text-brand-orange font-bold font-mono">☎️ +233 50 551 6716</p>
                  <p className="text-slate-400 text-[11px] font-mono mt-2">
                    💡 Spot the foliage gateway structure next to Sakumono beach-road connections!
                  </p>
                </div>
              </div>

              {/* Operating Hours visualizer */}
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 space-y-4 shadow-xl">
                <h3 className="text-sm font-black uppercase tracking-widest text-white font-sans flex items-center gap-2">
                  <Clock className="w-5 h-5 text-brand-orange" />
                  <span>Operating Hours</span>
                </h3>
                
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between py-1.5 border-b border-white/5 text-rose-400 font-bold">
                    <span>Monday</span>
                    <span>Closed</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5 text-slate-300">
                    <span>Tuesday - Friday</span>
                    <span>12:00 PM - 7:30 PM</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5 text-slate-300">
                    <span>Saturday</span>
                    <span>12:00 PM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between py-1.5 text-slate-300">
                    <span>Sunday</span>
                    <span>10:00 AM - 8:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Secure Parking Callout */}
              <div className="bg-white/[0.01] border border-white/[0.05] rounded-xl p-5 text-xs text-slate-400 space-y-1.5">
                <p className="font-extrabold text-white flex items-center gap-1">
                  <span>🚗 Free Guarded Parking</span>
                </p>
                <p className="leading-relaxed">
                  We maintain massive, gated, and secure client parking lots monitored continuously by safety patrolmen completely free of charge.
                </p>
              </div>

            </div>

            {/* Safety Guidelines checklist and FAQ collapse (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* FAQ Accordions collapsing with inline search filters */}
              <div className="space-y-4" id="contact-section">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <h3 className="text-base font-extrabold text-white font-heading">Visitor FAQs</h3>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={faqSearch}
                      onChange={(e) => setFaqSearch(e.target.value)}
                      placeholder="Search question..." 
                      className="bg-white/5 border border-white/10 rounded-xl pl-8 pr-4 py-1.5 text-xs text-white focus:outline-none focus:border-brand-orange w-48 font-mono"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredFaqs.slice(0, 4).map((faq, idx) => (
                    <div key={idx} className="p-4 bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 rounded-xl space-y-2">
                      <p className="text-xs font-bold text-white flex gap-1.5 items-start">
                        <span className="text-brand-orange text-xs">Q.</span>
                        <span>{faq.q}</span>
                      </p>
                      <p className="text-[11px] text-slate-350 pl-4 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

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
              <MessageSquare className="w-4 h-4 fill-black text-black" />
              <span>💬 WhatsApp Us</span>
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
                <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
                  {/* Green leaves */}
                  <path d="M50,26 C49,19 45,13 38,9 C43,13 46,19 47,26" fill="#208A3E" />
                  <path d="M50,26 C51,19 55,13 62,9 C57,13 54,19 53,26" fill="#208A3E" />
                  <path d="M47,20 C45,17 41,14 34,12 C39,15 42,18 43,21" fill="#208A3E" />
                  <path d="M53,20 C55,17 59,14 66,12 C61,15 58,18 57,21" fill="#208A3E" />
                  <path d="M49,26 L50,11" stroke="#208A3E" strokeWidth="1.5" strokeLinecap="round" />
                  
                  {/* Red (d) loop capsule turned Yellow */}
                  <path d="M37.5,43 C37.5,35 29.5,35 29.5,43 C29.5,51 37.5,51 37.5,43 Z" fill="#FBB03B" />
                  <path d="M37.5,43 L37.5,75 M37.5,75 C37.5,82 25,82 25,75 C25,60 37.5,60 37.5,55" stroke="#012B5C" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
                  
                  {/* Deep Blue (r) central column */}
                  <rect x="41.5" y="34" width="17" height="42" rx="8.5" fill="#012B5C" />
                  
                  {/* Yellow (c) loop capsule */}
                  <path d="M70.5,43 C70.5,35 62.5,35 62.5,43 C62.5,51 70.5,51 70.5,43 Z" fill="#FBB03B" />
                  <path d="M59.5,55 C59.5,68 76.5,68 76.5,75 M76.5,75 C76.5,82 64,82 64,75" stroke="#012B5C" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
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
                { label: 'Budget Food & Drinks', id: 'dining-section' },
                { label: 'Events & Corporate Hires', id: 'events-section' },
                { label: 'Visitor Guides & waivers', id: 'plan-section' },
                { label: 'Support & FAQs', id: 'plan-section' }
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
                <MessageSquare className="w-4 h-4 text-emerald-450 fill-emerald-500 shrink-0" />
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
              <p className="flex justify-between text-yellow-600 font-bold"><span>Monday:</span> <span>CLOSED</span></p>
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
        {selectedActivityModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-lg flex items-center justify-center p-4"
            onClick={() => setSelectedActivityModal(null)}
            id="activity-detail-modal-overlay"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-[#000B18]/80 backdrop-blur-3xl border-2 border-[#012B5C] rounded-3xl max-w-lg w-full overflow-hidden shadow-[inset_0_1px_3px_rgba(255,255,255,0.15),_0_25px_60px_-15px_rgba(1,43,92,0.7),_0_0_30px_rgba(1,43,92,0.3)] relative"
              onClick={(e) => e.stopPropagation()}
              id="activity-detail-modal"
            >
              <div className="relative h-56 border-b border-[#012B5C]/40">
                <img 
                  src={selectedActivityModal.image} 
                  alt={selectedActivityModal.name} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => setSelectedActivityModal(null)}
                  className="absolute top-4 right-4 p-2.5 bg-black/70 hover:bg-[#FBB03B] hover:text-black text-white rounded-full transition-all border border-white/20 active:scale-95"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="absolute inset-0 bg-gradient-to-t from-[#000B18] via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="text-[10px] text-black bg-[#FBB03B] border border-[#FBB03B]/30 font-mono font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {selectedActivityModal.category}
                  </span>
                  <h3 className="text-xl font-black text-white font-heading mt-1">{selectedActivityModal.name}</h3>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <p className="text-xs text-slate-300 leading-relaxed font-sans">{selectedActivityModal.fullDescription || selectedActivityModal.description}</p>

                {/* Additional activity photos (Two more pictures requested by the user, with custom Premium Glassmorphism, tilt hover states & border glow) */}
                {selectedActivityModal.additionalImages && selectedActivityModal.additionalImages.length > 0 && (
                  <div className="space-y-2.5 pt-1">
                    <span className="text-[10px] font-mono text-brand-yellow font-bold uppercase tracking-widest block">Activity Gallery</span>
                    <div className="grid grid-cols-2 gap-3.5">
                      {selectedActivityModal.additionalImages.map((imgUrl: string, idx: number) => (
                        <div 
                          key={idx} 
                          className={`relative h-28 rounded-xl overflow-hidden border border-[#012B5C] bg-[#00152B]/60 group cursor-pointer shadow-md transition-all duration-500 hover:scale-[1.04] hover:shadow-[#012B5C]/50 hover:border-[#FBB03B]/40 ${idx === 0 ? 'hover:-rotate-2' : 'hover:rotate-2'}`}
                          onClick={() => setLightboxImage(imgUrl)}
                          title="Click to zoom photo"
                        >
                          <img 
                            src={imgUrl} 
                            alt={`${selectedActivityModal.name} preview picture ${idx + 1}`} 
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                            <span className="bg-black/95 text-[10px] font-mono px-2.5 py-1.5 rounded-lg text-white border border-[#012B5C] tracking-widest font-black uppercase scale-90 group-hover:scale-100 transition-transform duration-300">
                              🔍 VIEW
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-3 bg-[#012B5C]/20 border border-[#012B5C]/35 rounded-2xl p-3.5 text-center text-xs font-mono backdrop-blur-sm shadow-inner">
                  <div>
                    <span className="text-slate-400 text-[10px] block uppercase tracking-wider">Price</span>
                    <span className="text-brand-yellow font-black font-mono text-sm block mt-0.5">₵{selectedActivityModal.priceGHS}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block uppercase tracking-wider">Duration</span>
                    <span className="text-white font-semibold block mt-0.5">{selectedActivityModal.duration}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block uppercase tracking-wider">Min Age</span>
                    <span className="text-white font-semibold block mt-0.5">{selectedActivityModal.minAge}+ Yrs</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 flex justify-between items-center text-xs font-sans">
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                    <Clock className="w-4 h-4 text-brand-green" />
                    <span>Rating: {selectedActivityModal.safetyLevel}</span>
                  </div>

                  <button 
                    onClick={() => {
                      setSelectedActivityModal(null);
                      scrollToSection('calculator-wrapper');
                    }}
                    className="px-4.5 py-2.5 bg-gradient-to-r from-[#FBB03B] via-yellow-400 to-[#FBB03B] hover:opacity-95 text-black rounded-xl text-xs font-extrabold uppercase tracking-wider shadow-lg transition-all active:scale-95 duration-200"
                  >
                    Calculate Cost
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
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
        <div className="overflow-x-auto pb-2 scrollbar-none flex gap-2 w-full touch-pan-x">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold font-sans tracking-wide shrink-0 transition-all border cursor-pointer ${
                category === cat.id 
                  ? 'bg-brand-orange text-white border-brand-orange glow-orange animate-pulse' 
                  : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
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
                    className="px-4 py-2 bg-brand-orange text-white rounded-xl text-xs font-bold font-sans transition-all flex items-center gap-1 active:scale-95"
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
          className="px-4 py-2 hover:bg-white/5 border border-white/5 rounded-xl text-xs font-bold text-slate-300 hover:text-white flex items-center gap-2 transition-all cursor-pointer"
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
            <div className="pt-4 space-y-3">
              <button
                onClick={onCalculate}
                className="w-full py-4 bg-brand-orange hover:bg-white hover:text-black font-black uppercase text-xs tracking-wider rounded-[32px] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-white glow-orange shadow-lg"
              >
                <span>Calculate Cost</span>
              </button>

              <a
                href={`https://wa.me/233505516716?text=Hi%20DRC%20Ghana!%20I%20am%20interested%20in%20planning%20an%20adventure%20for%20${encodeURIComponent(act.name)}.%20Please%20provide%2520slots.`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 bg-brand-charcoal hover:bg-white/[0.08] border border-white/10 font-bold uppercase text-xs tracking-wider rounded-[32px] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-slate-200 block text-center"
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
