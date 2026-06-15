import React, { useState } from 'react';
import { FileText, CheckCircle2, Copy, Printer, RefreshCw, Landmark, ShieldCheck } from 'lucide-react';

interface SignedWaiver {
  waiverCode: string;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  signedDate: string;
  emergencyContact: string;
  emergencyPhone: string;
}

export default function DigitalWaiver() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  
  // Rules check
  const [rulesChecked, setRulesChecked] = useState({
    helmets: false,
    lifejackets: false,
    liability: false,
    instruction: false
  });

  const [signature, setSignature] = useState('');
  const [isSigned, setIsSigned] = useState(false);
  const [activeWaiver, setActiveWaiver] = useState<SignedWaiver | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!rulesChecked.helmets || !rulesChecked.lifejackets || !rulesChecked.liability || !rulesChecked.instruction) {
      alert('You must review and agree to all safety guidelines before submitting.');
      return;
    }

    if (!signature.trim()) {
      alert('Please type your legal signature name to sign the document.');
      return;
    }

    // Generate certified ticket
    const randomCode = `DRC-WAV-${Math.floor(100000 + Math.random() * 900000)}`;
    const today = new Date().toLocaleDateString('en-GH', { year: 'numeric', month: 'long', day: 'numeric' });

    const waiverObj: SignedWaiver = {
      waiverCode: randomCode,
      fullName,
      email,
      phone,
      dob,
      signedDate: today,
      emergencyContact: emergencyName,
      emergencyPhone: emergencyPhone
    };

    setActiveWaiver(waiverObj);
    setIsSigned(true);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setDob('');
    setEmergencyName('');
    setEmergencyPhone('');
    setRulesChecked({
      helmets: false,
      lifejackets: false,
      liability: false,
      instruction: false
    });
    setSignature('');
    setIsSigned(false);
    setActiveWaiver(null);
  };

  return (
    <div className="glass-card shadow-brand-orange/5 border border-white/10 rounded-2xl p-6 lg:p-8 shadow-2xl relative overflow-hidden" id="digital-waiver-component">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-orange/5 to-brand-blue/5 blur-xl rounded-full"></div>
      {!isSigned ? (
        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="flex items-center gap-3 border-b border-white/[0.08] pb-4">
            <div className="p-3 bg-brand-orange/15 text-brand-orange border border-brand-orange/20 rounded-xl glow-orange">
              <FileText className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white font-sans">Digital Safety Waiver</h3>
              <p className="text-xs text-slate-400 font-sans">Save time at check-in by completing your waiver online.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Full Name (Legal)</label>
              <input 
                type="text" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. John Kojo Addo" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange" 
                required
              />
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange" 
                required
              />
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 uppercase tracking-widest mb-1.5 font-mono">WhatsApp Number</label>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +233 50..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange" 
                required
              />
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Date of Birth</label>
              <input 
                type="date" 
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-brand-orange" 
                required
              />
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Emergency Contact Person</label>
              <input 
                type="text" 
                value={emergencyName}
                onChange={(e) => setEmergencyName(e.target.value)}
                placeholder="Name" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange" 
                required
              />
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Emergency Person Phone</label>
              <input 
                type="tel" 
                value={emergencyPhone}
                onChange={(e) => setEmergencyPhone(e.target.value)}
                placeholder="Phone" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange" 
                required
              />
            </div>
          </div>

          {/* Safety rules checkboxes */}
          <div className="bg-black/40 border border-white/5 rounded-xl p-4 space-y-3">
            <span className="text-[11px] font-bold text-brand-orange uppercase tracking-widest block font-mono">Risk Acceptance Rules</span>
            
            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-300">
              <input 
                type="checkbox" 
                checked={rulesChecked.helmets}
                onChange={(e) => setRulesChecked({ ...rulesChecked, helmets: e.target.checked })}
                className="mt-0.5 rounded text-brand-orange focus:ring-brand-orange text-[10px]"
              />
              <span>I acknowledge that wearing full safety helmets and seatbelts is absolutely MANDATORY on Go Karts and Quad Bikes.</span>
            </label>

            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-300">
              <input 
                type="checkbox" 
                checked={rulesChecked.lifejackets}
                onChange={(e) => setRulesChecked({ ...rulesChecked, lifejackets: e.target.checked })}
                className="mt-0.5 rounded text-brand-orange focus:ring-brand-orange text-[10px]"
              />
              <span>I acknowledge that life vests are required for Pool Kayaking and that I must follow on-site Lifeguard instructions.</span>
            </label>

            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-300">
              <input 
                type="checkbox" 
                checked={rulesChecked.liability}
                onChange={(e) => setRulesChecked({ ...rulesChecked, liability: e.target.checked })}
                className="mt-0.5 rounded text-brand-orange focus:ring-brand-orange text-[10px]"
              />
              <span>I hereby release Deon Recreational Centre, its staff, and organizers from liabilities regarding damage or personal injury.</span>
            </label>

            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-300">
              <input 
                type="checkbox" 
                checked={rulesChecked.instruction}
                onChange={(e) => setRulesChecked({ ...rulesChecked, instruction: e.target.checked })}
                className="mt-0.5 rounded text-brand-orange focus:ring-brand-orange text-[10px]"
              />
              <span>I confirm all information entered here is legally true, and that I can listen to and follow Marshals directions.</span>
            </label>
          </div>

          {/* Signature panel */}
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Legal Signature Validation</label>
              <input 
                type="text" 
                value={signature}
                onChange={(e) => setSignature(e.target.value)}
                placeholder="Type your full name to formally certify your signature" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500 font-mono italic focus:outline-none focus:border-brand-orange" 
                required
              />
            </div>
            
            <p className="text-[10px] text-slate-500 font-sans leading-relaxed">By clicking the "Certify & Submit Waiver" button, you establish an electronic signature that carries the equivalent legal mandate of an ink signature under Ghanaian General Law.</p>
          </div>

          <button 
            type="submit" 
            className="w-full py-3.5 bg-gradient-to-r from-brand-orange to-brand-blue text-white rounded-xl text-xs font-bold tracking-wider hover:opacity-95 transition-all shadow-lg font-sans uppercase cursor-pointer"
          >
            Certify & Submit Safety Waiver
          </button>
        </form>
      ) : (
        activeWaiver && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex p-3 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20 mb-2">
                <ShieldCheck className="w-8 h-8 animate-bounce" />
              </div>
              <h3 className="text-xl font-bold text-white font-sans">Active Waiver Confirmed</h3>
              <p className="text-xs text-emerald-400 font-mono">Receipt code: {activeWaiver.waiverCode}</p>
            </div>

            {/* Simulated printable ticket design */}
            <div className="bg-gradient-to-b from-brand-charcoal via-black/40 to-brand-charcoal border border-brand-orange/40 rounded-2xl relative overflow-hidden p-6 shadow-xl" id="certified-waiver-ticket">
              {/* background watermark logo */}
              <div className="absolute right-[-40px] bottom-[-40px] text-white/5 rotate-12 select-none pointer-events-none">
                <Landmark className="w-56 h-56" />
              </div>

              <div className="border-b border-white/10 pb-4 mb-4 flex justify-between items-start">
                <div>
                  <h4 className="text-xs font-black text-brand-orange uppercase tracking-widest font-mono">DRC ACCRA CO-WAV</h4>
                  <p className="text-lg font-black text-white font-sans">Deon Certified Safety Pass</p>
                </div>
                <span className="bg-emerald-500 text-black text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider font-mono">Approved</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
                <div>
                  <p className="text-slate-500 text-[10px] uppercase">Signee Name</p>
                  <p className="text-white font-bold truncate mt-0.5">{activeWaiver.fullName}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-[10px] uppercase">Registered Email</p>
                  <p className="text-white font-bold truncate mt-0.5">{activeWaiver.email}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-[10px] uppercase">Ghana Contact</p>
                  <p className="text-white font-bold mt-0.5">{activeWaiver.phone}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-[10px] uppercase">Birthdate</p>
                  <p className="text-white font-bold mt-0.5">{activeWaiver.dob}</p>
                </div>
              </div>

              <div className="border-t border-dashed border-white/10 my-4 pt-4 grid grid-cols-2 gap-4 text-xs font-mono">
                <div>
                  <p className="text-slate-500 text-[10px] uppercase">Emergency Contact</p>
                  <p className="text-white font-bold mt-0.5">{activeWaiver.emergencyContact} ({activeWaiver.emergencyPhone})</p>
                </div>
                <div>
                  <p className="text-slate-500 text-[10px] uppercase">Signed Signature Date</p>
                  <p className="text-emerald-400 font-bold mt-0.5">{activeWaiver.signedDate}</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/5 text-center bg-white/5 rounded-xl p-3">
                <span className="text-[10px] text-slate-400 block mb-1 uppercase font-mono">Present this waiver code on your phone checkout:</span>
                <span className="text-lg font-black font-mono tracking-wider text-white select-all bg-black/60 px-4 py-1.5 rounded-lg border border-white/10 inline-block">{activeWaiver.waiverCode}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(activeWaiver.waiverCode);
                  alert('Waiver code copied successfully! Present this code to check-in.');
                }}
                className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/15 text-slate-300 text-xs font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2 font-mono"
              >
                <Copy className="w-4 h-4" /> Copy Safety Code
              </button>
              
              <button 
                onClick={() => {
                  window.print();
                }}
                className="flex-1 py-2.5 rounded-xl bg-brand-orange text-white text-xs font-semibold hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 font-mono"
              >
                <Printer className="w-4 h-4" /> Print Waiver PDF
              </button>

              <button 
                onClick={handleReset}
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all flex items-center justify-center"
                title="Fill a New Waiver"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}
