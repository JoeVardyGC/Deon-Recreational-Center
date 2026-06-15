import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Zap, Flame, Shield, Compass, Heart, Share2, Sparkles, Download, RefreshCw, Trophy, CreditCard } from 'lucide-react';

export default function VipZone() {
  const [visitorName, setVisitorName] = useState('');
  const [cohort, setCohort] = useState('Speed Demon 🏎️');
  const [themeColor, setThemeColor] = useState('yellow'); // 'red' | 'blue' | 'yellow' | 'emerald'
  const [generated, setGenerated] = useState(false);
  const [serialCode, setSerialCode] = useState('');
  const [glintPosition, setGlintPosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const cohorts = [
    { value: 'Speed Demon 🏎️', desc: 'Masters of the Go-Kart circuit and ATV trails', icon: Flame },
    { value: 'Oasis Relaxer 🏊', desc: 'Chill pool swimmers and master kayakers', icon: Heart },
    { value: 'Zipline Navigator 🪂', desc: 'Adventurers conquering high-flying loops', icon: Compass },
    { value: 'Combat Archery Elite 🏹', desc: 'Marksmen of the tactical combat zone', icon: Trophy },
  ];

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName.trim()) return;

    // Generate custom serial tag
    const stamp = Date.now().toString().slice(-6);
    const prefix = cohort.split(' ')[0].toUpperCase().slice(0, 3);
    setSerialCode(`DRC-${prefix}-${stamp}`);
    setGenerated(true);

    // Dynamic click feedback synth audio chirp (purely client-side)
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContext) {
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
        
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      }
    } catch (err) {
      // Ignored if blocked by safety or audio rules
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setGlintPosition({ x, y });
  };

  const getThemeClass = () => {
    switch (themeColor) {
      case 'red':
        return {
          bg: 'from-[#000B18]/90 via-[#3D2900]/70 to-black/90',
          border: 'border-[#FBB03B]/50 focus:border-[#FBB03B]',
          glow: 'shadow-[#FBB03B]/30',
          badge: 'bg-[#FBB03B] text-black font-black',
          text: 'text-[#FBB03B]',
          accent: '#FBB03B',
        };
      case 'blue':
        return {
          bg: 'from-[#000B18]/90 via-[#012B5C]/50 to-black/80',
          border: 'border-[#012B5C]/60 focus:border-[#3B82F6]',
          glow: 'shadow-[#012B5C]/40',
          badge: 'bg-[#012B5C] text-white border border-white/10',
          text: 'text-sky-400',
          accent: '#012B5C',
        };
      case 'yellow':
        return {
          bg: 'from-[#000B18]/95 via-[#3D2900]/70 to-black/90',
          border: 'border-[#FBB03B]/40 focus:border-[#FBB03B]',
          glow: 'shadow-[#FBB03B]/20',
          badge: 'bg-[#FBB03B] text-black font-black',
          text: 'text-[#FBB03B]',
          accent: '#FBB03B',
        };
      case 'emerald':
        return {
          bg: 'from-[#000B18]/90 via-[#053014]/60 to-black/90',
          border: 'border-[#208A3E]/40 focus:border-[#208A3E]',
          glow: 'shadow-[#208A3E]/20',
          badge: 'bg-[#208A3E] text-white',
          text: 'text-[#208A3E]',
          accent: '#208A3E',
        };
      default:
        return {
          bg: 'from-[#000B18]/90 via-slate-900/80 to-black/90',
          border: 'border-white/10',
          glow: 'shadow-[#012B5C]/20',
          badge: 'bg-white/10 text-white',
          text: 'text-white',
          accent: '#012B5C',
        };
    }
  };

  const scheme = getThemeClass();

  return (
    <div className="glass-card border border-white/10 rounded-2xl p-6 lg:p-8 shadow-2xl relative overflow-hidden" id="vip-zone-customizer">
      <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-[#012B5C]/15 to-[#FBB03B]/10 blur-2xl rounded-full"></div>
      
      <div className="flex items-center gap-3 border-b border-white/[0.08] pb-4 mb-6">
        <div className="p-3 bg-[#FBB03B]/10 text-[#FBB03B] border border-[#FBB03B]/20 rounded-xl">
          <CreditCard className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white font-sans flex items-center gap-2">
            <span>DRC Digital VIP Passport</span>
            <span className="text-[9px] bg-[#FBB03B]/25 text-[#FFDAB9] border border-[#FBB03B]/30 px-2 py-0.5 rounded-full font-mono uppercase tracking-widest leading-none">Custom Pass</span>
          </h3>
          <p className="text-xs text-slate-400">Generate your companion digital entrance card and download snapshot instantly</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side: Form configurer */}
        <div className="lg:col-span-5 space-y-5">
          {!generated ? (
            <form onSubmit={handleGenerate} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-slate-400 text-xs font-mono uppercase tracking-wider block">Explorer Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Michael Mensah"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  maxLength={25}
                  className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-[#FBB03B] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:ring-0 transition-all font-sans"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 text-xs font-mono uppercase tracking-wider block">Select Your Adventure Cohort</label>
                <div className="space-y-2">
                  {cohorts.map((c) => {
                    const CohortIcon = c.icon;
                    return (
                      <button
                        key={c.value}
                        type="button"
                        onClick={() => setCohort(c.value)}
                        className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-start gap-2.5 ${cohort === c.value ? 'bg-[#012B5C]/25 text-white border-[#012B5C]' : 'bg-white/[0.01] hover:bg-white/[0.03] text-slate-300 border-white/5'}`}
                      >
                        <span className={`p-1.5 rounded-lg ${cohort === c.value ? 'bg-[#012B5C]/40 text-[#FBB03B]' : 'bg-white/5 text-slate-400'}`}>
                          <CohortIcon className="w-3.5 h-3.5" />
                        </span>
                        <div>
                          <p className="text-xs font-black font-sans leading-none">{c.value}</p>
                          <p className="text-[10px] text-slate-400 mt-1 font-sans">{c.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 text-xs font-mono uppercase tracking-wider block">Passport Hologram Theme</label>
                <div className="flex gap-3">
                  {[
                    { style: 'red', colorCode: 'bg-[#FBB03B]', label: 'Gold Circuit' },
                    { style: 'blue', colorCode: 'bg-[#012B5C]', label: 'Dune Blue' },
                    { style: 'yellow', colorCode: 'bg-[#FBB03B]', label: 'Gold Crown' },
                    { style: 'emerald', colorCode: 'bg-[#208A3E]', label: 'Eco Loop' }
                  ].map((color) => (
                    <button
                      key={color.style}
                      type="button"
                      onClick={() => setThemeColor(color.style)}
                      className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition-transform scale-100 active:scale-90 ${color.colorCode} ${themeColor === color.style ? 'border-white scale-110 shadow-lg' : 'border-transparent hover:scale-105'}`}
                      title={color.label}
                    />
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-[#FBB03B] to-[#012B5C] text-white hover:opacity-95 rounded-xl text-xs font-extrabold uppercase tracking-wider shadow-lg shadow-[#012B5C]/20 transition-all font-mono"
              >
                Assemble Passport Card ✨
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="p-3 bg-[#012B5C]/10 border border-[#012B5C]/25 rounded-xl text-xs text-slate-350 leading-relaxed font-sans flex items-start gap-2">
                <span className="text-lg">🎖️</span>
                <p>
                  <strong>Ready to Rock!</strong> Show this digital passport card on-site to our desk marshals to track high-score loops and claims.
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setGenerated(false)}
                  className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 border border-white/10 font-mono"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Customize New</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    alert('Screenshot Ready! In the production app, this leverages html2canvas to render an offline PNG packet stored in local files. Tap your system crop to store immediately!');
                  }}
                  className="flex-1 py-2.5 bg-[#FBB03B] text-black font-extrabold rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 border border-[#FBB03B]/20 hover:bg-[#FBB03B]/90 shadow-lg shadow-[#FBB03B]/10 font-mono"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Ticket</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: High Fidelity interactive 3D Passport Visualizer Card */}
        <div className="lg:col-span-7 flex justify-center">
          <AnimatePresence mode="wait">
            {!generated ? (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-sm aspect-[1.58/1] rounded-2xl border border-white/5 bg-black/40 flex flex-col items-center justify-center p-6 text-center text-xs space-y-2 text-slate-500"
              >
                <Sparkles className="w-8 h-8 text-slate-600 animate-pulse" />
                <p className="font-mono uppercase tracking-widest text-[10px] text-slate-400">Card Preview Dock</p>
                <p className="max-w-[200px] leading-relaxed">Enter your tracker details on the left to materialize your premium hologram pass.</p>
              </motion.div>
            ) : (
              <motion.div
                key="passport-card"
                ref={cardRef}
                onMouseMove={handleMouseMove}
                initial={{ opacity: 0, rotateY: -30, scale: 0.9 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', damping: 15, stiffness: 100 }}
                style={{ perspective: 1000 }}
                className={`w-full max-w-sm aspect-[1.58/1] rounded-2xl bg-gradient-to-br ${scheme.bg} border-2 ${scheme.border} p-4.5 flex flex-col justify-between overflow-hidden shadow-2xl relative ${scheme.glow}`}
              >
                {/* 3D dynamic reflection glint overlay effect */}
                <div 
                  className="absolute pointer-events-none inset-0 w-full h-full mix-blend-overlay opacity-30 bg-radial-gradient"
                  style={{
                    background: `radial-gradient(circle 90px at ${glintPosition.x}px ${glintPosition.y}px, rgba(255,255,255,0.7), transparent)`
                  }}
                />

                {/* Passport Card Top Row */}
                <div className="flex justify-between items-start relative z-10">
                  <div className="flex items-center gap-2">
                    {/* Tiny SVG Logo */}
                    <div className="w-7 h-7 rounded-md bg-white/5 border border-white/10 shrink-0 p-0.5 overflow-hidden">
                      <svg viewBox="0 0 100 100" className="w-[100%] h-[100%]" fill="none">
                        <path d="M50,26 C49,19 45,13 38,9 C43,13 46,19 47,26" fill="#208A3E" />
                        <path d="M50,26 C51,19 55,13 62,9 C57,13 54,19 53,26" fill="#208A3E" />
                        <path d="M49,26 L50,11" stroke="#208A3E" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M37.5,43 C37.5,35 29.5,35 29.5,43 Z" fill="#FBB03B" />
                        <path d="M37.5,43 L37.5,75" stroke="#012B5C" strokeWidth="8" strokeLinecap="round" />
                        <rect x="41.5" y="34" width="17" height="42" rx="8.5" fill="#012B5C" />
                        <path d="M70.5,43 C70.5,35 62.5,35 62.5,43 Z" fill="#FBB03B" />
                        <path d="M59.5,55 L76.5,75" stroke="#012B5C" strokeWidth="8" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black text-white font-heading uppercase tracking-wide leading-none">Deon Rec Centre</h4>
                      <span className="text-[7px] font-mono text-slate-400 tracking-wider">OFFICIAL ADVENTURER PASS</span>
                    </div>
                  </div>

                  <span className={`text-[8px] font-mono font-black uppercase px-2 py-0.5 rounded-full ${scheme.badge}`}>
                    VIP MEMBER
                  </span>
                </div>

                {/* Customer Core Specifications Row */}
                <div className="grid grid-cols-12 gap-3 items-end relative z-10">
                  <div className="col-span-8 space-y-1.5">
                    <div>
                      <p className="text-[7px] font-mono text-slate-500 uppercase tracking-wider">Hologram Holder</p>
                      <p className="text-sm font-black text-white font-sans tracking-wide truncate">{visitorName}</p>
                    </div>

                    <div className="flex gap-4">
                      <div>
                        <p className="text-[7px] font-mono text-slate-500 uppercase tracking-wider">Adventure Cohort</p>
                        <p className="text-[10px] font-extrabold text-slate-300 font-sans leading-none">{cohort}</p>
                      </div>
                      <div>
                        <p className="text-[7px] font-mono text-slate-500 uppercase tracking-wider">Auth Status</p>
                        <span className={`text-[9px] font-bold font-mono uppercase flex items-center gap-0.5 ${scheme.text}`}>
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-current animate-ping"></span>
                          VERIFIED
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* QR/Barcode Simulation with crisp custom SVG Lines */}
                  <div className="col-span-4 flex flex-col items-center">
                    <div className="bg-white/95 rounded p-1 border border-white/10 flex flex-col items-center shadow-inner w-16 h-10 justify-center">
                      <svg viewBox="0 0 100 40" className="w-full h-full" fill="none">
                        <rect x="5" y="5" width="4" height="30" fill="black" />
                        <rect x="11" y="5" width="2" height="30" fill="black" />
                        <rect x="15" y="5" width="6" height="30" fill="black" />
                        <rect x="23" y="5" width="3" height="30" fill="black" />
                        <rect x="29" y="5" width="1" height="30" fill="black" />
                        <rect x="33" y="5" width="5" height="30" fill="black" />
                        <rect x="41" y="5" width="2" height="30" fill="black" />
                        <rect x="45" y="5" width="4" height="30" fill="black" />
                        <rect x="51" y="5" width="1" height="30" fill="black" />
                        <rect x="55" y="5" width="7" height="30" fill="black" />
                        <rect x="65" y="5" width="3" height="30" fill="black" />
                        <rect x="71" y="5" width="5" height="30" fill="black" />
                        <rect x="78" y="5" width="2" height="30" fill="black" />
                        <rect x="82" y="5" width="4" height="30" fill="black" />
                        <rect x="88" y="5" width="6" height="30" fill="black" />
                      </svg>
                    </div>
                    <span className="text-[7.5px] font-mono text-slate-400 mt-1 uppercase scale-90">{serialCode}</span>
                  </div>
                </div>

                {/* Bottom Watermark */}
                <div className="absolute right-3 top-10 opacity-5 border-2 border-white rounded-full w-20 h-20 flex items-center justify-center text-[10px] uppercase font-mono font-bold rotate-12 pointer-events-none select-none">
                  DEON RESORT
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
