import React, { useState } from 'react';
import { Sparkles, Users, Calendar, Mail, FileCheck, ArrowRight, Gift, Building2, Ticket } from 'lucide-react';

interface EventType {
  id: string;
  name: string;
  icon: any;
  desc: string;
  pricePerHead: number;
}

export default function EventPlanner() {
  const [selectedType, setSelectedType] = useState('birthday');
  const [guestCount, setGuestCount] = useState(25);
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [customRequest, setCustomRequest] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const eventTypes: EventType[] = [
    { id: 'birthday', name: 'Birthday Parties', icon: Gift, desc: 'Make milestones unforgettable with private balloon kart races, reserved pools, and catered wood-fired pizza.', pricePerHead: 140 },
    { id: 'corporate', name: 'Corporate Building', icon: Building2, desc: 'Foster collaboration with private GP grand-prix racing, ATV time trials, and exclusive executive buffet dining.', pricePerHead: 250 },
    { id: 'school', name: 'School Excursions', icon: Ticket, desc: 'A secure, educational and incredibly fun experience with specialized marshals, team sports, and pool slide access.', pricePerHead: 80 },
    { id: 'private', name: 'Private VIP Celebrations', icon: Sparkles, desc: 'Custom layout takeovers for anniversaries, graduation parties, live bands, and custom poolside catering options.', pricePerHead: 300 }
  ];

  const currentType = eventTypes.find(t => t.id === selectedType)!;
  const estimatedCost = guestCount * currentType.pricePerHead;

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleSendWhatsAppInquiry = () => {
    const header = `*Deon Event Inquiry Form*%0A%0A`;
    const details = `*Client Name:* ${clientName}%0A*Email:* ${email}%0A*Phone:* ${phone}%0A*Event Date:* ${eventDate || 'TBD'}%0A%0A`;
    const eventDetails = `*Event Category:* ${currentType.name}%0A*Estimated Guests:* ${guestCount} Pax%0A*Estimated Package Cost:* ${estimatedCost} GHS%0A*Custom Notes:* ${customRequest || 'None'}`;
    const fullText = header + details + eventDetails;
    const whatsappUrl = `https://wa.me/233505516716?text=${fullText}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="glass-card shadow-brand-blue/5 border border-white/10 rounded-2xl p-6 lg:p-8 shadow-2xl relative overflow-hidden" id="event-planner-component">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-orange/5 to-brand-blue/5 blur-xl rounded-full"></div>
      {!submitted ? (
        <form onSubmit={handleInquirySubmit} className="space-y-6 relative z-10">
          <div className="flex items-center gap-3 border-b border-white/[0.08] pb-4">
            <div className="p-3 bg-brand-orange/15 text-brand-orange border border-brand-orange/20 rounded-xl glow-orange">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white font-sans">Group & Event Bookings</h3>
              <p className="text-xs text-slate-400 font-sans">Plan bespoke events, company bonding, birthdays or school tours.</p>
            </div>
          </div>

          {/* Grid Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {eventTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = selectedType === type.id;
              return (
                <div 
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    isSelected 
                      ? 'glass-card border-brand-orange ring-1 ring-brand-orange/40 shadow-xl scale-[1.01]' 
                      : 'bg-white/[0.03] border-white/[0.05] hover:border-white/15 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex gap-3 items-start">
                    <div className={`p-2.5 rounded-lg shrink-0 ${isSelected ? 'bg-brand-orange text-white' : 'bg-white/5 text-slate-400'}`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white font-sans">{type.name}</h4>
                      <p className="text-xs text-slate-400 font-sans mt-0.5 leading-relaxed">{type.desc}</p>
                      <p className="text-[11px] text-brand-orange font-mono mt-2">Starts at {type.pricePerHead} GHS <span className="text-slate-500 font-normal">/ Guest</span></p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mt-6 bg-black/30 border border-white/5 p-5 rounded-xl">
            {/* Guest list scale (Left 7 cols) */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-slate-300 font-mono uppercase tracking-widest">Select Estimated Guest Size</span>
                <span className="text-sm font-bold text-brand-orange font-mono">{guestCount} Guests</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="300" 
                step="5"
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full accent-brand-orange bg-white/10 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>Min: 10 Pax</span>
                <span>Mid: 150 Pax</span>
                <span>Max: 300+ Pax</span>
              </div>
            </div>

            {/* Price Preview (Right 4 cols) */}
            <div className="lg:col-span-4 glass-card border border-white/10 p-4 rounded-xl text-center space-y-1 shadow-md">
              <span className="text-[10px] uppercase text-slate-400 tracking-widest font-mono">Estimated Setup</span>
              <p className="text-2xl font-black text-brand-orange font-mono leading-none">{estimatedCost.toLocaleString()} GHS</p>
              <p className="text-[9px] text-slate-500 font-sans mt-1">Includes custom decor & marshals</p>
            </div>
          </div>

          {/* Form details */}
          <div className="space-y-4 pt-2">
            <span className="text-xs font-bold text-brand-orange uppercase tracking-widest block font-mono">Step 2: Enter Primary Organizer Details</span>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Your Full Name</label>
                <input 
                  type="text" 
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Sandra Boateng" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-orange"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sandra@company.com.gh" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-orange"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 uppercase tracking-widest mb-1.5 font-mono">WhatsApp Phone</label>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +233..." 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-orange"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Planned Event Date</label>
                <input 
                  type="date" 
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-orange"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Catering or Specific Team Requests</label>
                <input 
                  type="text" 
                  value={customRequest}
                  onChange={(e) => setCustomRequest(e.target.value)}
                  placeholder="e.g. Double GP racing, Vegetarian buffet options" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-orange"
                />
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full py-3.5 bg-gradient-to-r from-brand-orange to-brand-blue text-white rounded-[35px] text-xs font-black uppercase tracking-wider hover:opacity-95 shadow-lg active:scale-95 transition-all font-sans cursor-pointer"
          >
            Submit Custom Event Plan
          </button>
        </form>
      ) : (
        <div className="text-center py-10 space-y-5">
          <div className="inline-flex p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full mb-2">
            <FileCheck className="w-10 h-10 animate-bounce" />
          </div>
          <h3 className="text-2xl font-black text-white font-sans">Custom Event Plan Registered!</h3>
          
          <div className="max-w-md mx-auto bg-black/40 border border-white/15 p-5 rounded-2xl text-left space-y-3 font-mono text-xs text-slate-300">
            <h4 className="text-brand-orange font-bold font-sans text-sm">Organizing Review Summary</h4>
            <p><span className="text-slate-500">Host Organiser:</span> <span className="text-white font-bold">{clientName}</span></p>
            <p><span className="text-slate-500">Event Date:</span> <span className="text-white font-bold">{eventDate}</span></p>
            <p><span className="text-slate-500">Category:</span> <span className="text-white font-bold">{currentType.name}</span></p>
            <p><span className="text-slate-500">Estimated Scale:</span> <span className="text-white font-bold">{guestCount} Guests ({estimatedCost.toLocaleString()} GHS)</span></p>
            <p className="text-[10px] text-slate-400 leading-relaxed italic pt-2 border-t border-white/10 font-sans">"Thank you! Our Deon events team will contact you within 2 hours to design the catering, secure private racing lanes, and schedule your custom itinerary!"</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4">
            <button 
              onClick={handleSendWhatsAppInquiry}
              className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 text-black rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all font-sans cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" /> Send details via WhatsApp
            </button>
            <button 
              onClick={() => {
                setSubmitted(false);
                setClientName('');
                setEventDate('');
                setCustomRequest('');
              }}
              className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-xs hover:bg-white/10 transition-all font-sans"
            >
              Configure Another Event
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
