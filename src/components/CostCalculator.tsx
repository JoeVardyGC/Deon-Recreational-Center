import React, { useMemo } from 'react';
import { ACTIVITIES, PACKAGES } from '../data';
import { Calculator, Plus, Minus, Send, Sparkles, MessageSquare, Check, RefreshCw } from 'lucide-react';
import { SelectedItem } from '../types';

interface CostCalculatorProps {
  onPreviewActivity?: (activity: any) => void;
  selectedItems: SelectedItem[];
  setSelectedItems: React.Dispatch<React.SetStateAction<SelectedItem[]>>;
  visitorName: string;
  setVisitorName: (value: string) => void;
  visitDate: string;
  setVisitDate: (value: string) => void;
  phoneNumber: string;
  setPhoneNumber: (value: string) => void;
}

export default function CostCalculator({ 
  onPreviewActivity,
  selectedItems,
  setSelectedItems,
  visitorName,
  setVisitorName,
  visitDate,
  setVisitDate,
  phoneNumber,
  setPhoneNumber
}: CostCalculatorProps) {
  // Toggle selection
  const handleToggleActivity = (activityId: string) => {
    const existing = selectedItems.find(item => item.activityId === activityId);
    if (existing) {
      setSelectedItems(selectedItems.filter(item => item.activityId !== activityId));
    } else {
      setSelectedItems([...selectedItems, { activityId, qtyAdults: 1, qtyKids: 0 }]);
    }
  };

  // Adjust quantities
  const updateQty = (activityId: string, type: 'Adults' | 'Kids', increment: boolean) => {
    setSelectedItems(prev => prev.map(item => {
      if (item.activityId === activityId) {
        const field = type === 'Adults' ? 'qtyAdults' : 'qtyKids';
        const current = item[field];
        const updated = increment ? current + 1 : Math.max(0, current - 1);
        
        // Ensure at least 1 overall traveler if selected
        const otherField = type === 'Adults' ? 'qtyKids' : 'qtyAdults';
        if (updated === 0 && item[otherField] === 0) {
          return item; // prevent 0 for both if selected
        }
        return { ...item, [field]: updated };
      }
      return item;
    }));
  };

  // Reset calculator
  const handleReset = () => {
    setSelectedItems([]);
    setVisitorName('');
    setVisitDate('');
    setPhoneNumber('');
  };

  // Apply a flyer package preset to the calculator
  const applyPackagePreset = (includedActivities: string[], targetAudience: string) => {
    const isKids = targetAudience.toLowerCase().includes('kids');
    const newSelected: SelectedItem[] = includedActivities.map(id => ({
      activityId: id,
      qtyAdults: isKids ? 0 : 1,
      qtyKids: isKids ? 1 : 0
    }));
    setSelectedItems(newSelected);
  };

  // Calculations
  const calculations = useMemo(() => {
    let subtotal = 0;
    let totalItems = 0;
    const detailsList = selectedItems.map(item => {
      const act = ACTIVITIES.find(a => a.id === item.activityId)!;
      const adultCost = item.qtyAdults * act.priceGHS;
      
      // Calculate kids cost. (Offer special 15% discount for kids under 12 on non-racing activities for premium park warmth)
      const kidsDiscount = act.category !== 'racing' ? 0.85 : 1.0;
      const kidsCost = Math.round(item.qtyKids * act.priceGHS * kidsDiscount);
      
      const itemTotal = adultCost + kidsCost;
      subtotal += itemTotal;
      totalItems += item.qtyAdults + item.qtyKids;

      return {
        name: act.name,
        qtyAdults: item.qtyAdults,
        qtyKids: item.qtyKids,
        adultCost,
        kidsCost,
        total: itemTotal,
        unitPrice: act.priceGHS
      };
    });

    // Check smart package upsell matches
    const selectedIds = selectedItems.map(i => i.activityId);
    let recommendation = null;

    // Smart logic: if you picked go-kart, prompt the OnTrack Kart Special!
    if (selectedIds.includes('gokart')) {
      const pkg = PACKAGES.find(p => p.id === 'ontrack120');
      if (pkg) {
        recommendation = {
          pkg,
          reason: 'You selected Go-Karting! Upgrade to the "OnTrack Kart Special" package to experience our flagship asphalt single-rider karts with general entry included.'
        };
      }
    } else if (selectedIds.includes('bouncycastle') || selectedIds.includes('trampoline')) {
      const pkg = PACKAGES.find(p => p.id === 'kids100');
      if (pkg) {
        recommendation = {
          pkg,
          reason: 'Planning a kid’s adventure? The "Kids Play Ultimate Pass" combines Bouncy Castle, Bumper Cars, and Trampoline access for just 100 GHS!'
        };
      }
    } else if (selectedIds.includes('regularpool') || selectedIds.includes('vipswimming')) {
      const pkg = PACKAGES.find(p => p.id === 'chill70');
      if (pkg) {
        recommendation = {
          pkg,
          reason: 'Planning refreshing pool games? Reach for the "Chill Pool Pass" for full-day resort swimming access!'
        };
      }
    }

    return {
      detailsList,
      subtotal,
      totalItems,
      recommendation
    };
  }, [selectedItems]);

  // Form link to WhatsApp
  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedItems.length === 0) {
      alert('Please select at least one activity to calculate and book.');
      return;
    }

    const messageHeader = `*DRC Adventure Quote Inquiry*%0A%0A`;
    const customerInfo = `*Name:* ${visitorName || 'Guest'}%0A*Date of Visit:* ${visitDate || 'TBD'}%0A*Total Players:* ${calculations.totalItems}%0A%0A`;
    
    let activitiesText = `*Activities Selected:*%0A`;
    calculations.detailsList.forEach(item => {
      activitiesText += `- ${item.name} (Adults: ${item.qtyAdults}, Kids: ${item.qtyKids}) — *${item.total} GHS*%0A`;
    });

    const summaryText = `%0A*Estimated Grand Total:* ${calculations.subtotal} GHS%0A%0A_Sent via DRC Premium Estimator_`;

    const fullText = messageHeader + customerInfo + activitiesText + summaryText;
    const whatsappUrl = `https://wa.me/233505516716?text=${fullText}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="glass-card shadow-brand-blue/5 border border-white/10 rounded-2xl p-6 lg:p-8 shadow-2xl relative overflow-hidden" id="cost-calculator-component">
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-brand-orange/5 to-brand-blue/5 blur-xl rounded-full"></div>
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/[0.08] relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-brand-orange/15 text-brand-orange border border-brand-orange/20 rounded-xl">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white font-sans">Adventure Price Builder</h3>
            <p className="text-xs text-slate-400">Design your customized day and calculate prices instantly</p>
          </div>
        </div>

        {selectedItems.length > 0 && (
          <button 
            onClick={handleReset} 
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300 hover:bg-white/10 transition-all font-mono"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Clear All
          </button>
        )}
      </div>

      {/* Quick preset package selector at the top of the session */}
      <div className="mb-6 p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-3 relative z-10 shadow-inner">
        <div className="flex items-center gap-2 text-xs font-bold text-brand-orange uppercase tracking-wider font-mono">
          <Sparkles className="w-4 h-4 text-brand-orange animate-pulse" />
          <span>Select an Official DRC Package Preset:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {PACKAGES.map(pkg => (
            <button
              key={pkg.id}
              type="button"
              onClick={() => applyPackagePreset(pkg.includedActivities, pkg.targetAudience)}
              className="px-3 py-2 rounded-xl text-xs font-mono font-bold border bg-white/[0.03] border-white/10 hover:border-brand-orange/50 hover:bg-brand-orange/10 text-slate-200 hover:text-brand-orange transition-all duration-300 cursor-pointer flex items-center gap-1.5 focus:ring-1 focus:ring-brand-orange/40"
            >
              <span>{pkg.badge}</span>
              <span className="text-slate-400">|</span>
              <span>{pkg.name.replace(' Package', '').replace(' Entry', '').replace(' Day Pass', '')}</span>
              <span className="text-brand-orange font-black font-sans ml-1">₵{pkg.priceGHS}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Step 1: Select Activities (Left Side, taking 7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-xs font-bold text-brand-orange uppercase tracking-widest block font-mono">Step 1: Choose Activities</span>
            <span className="text-[10px] text-slate-400 font-mono">Adjust individuals & quantities per service</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[480px] overflow-y-auto pr-2 custom-scroll">
            {ACTIVITIES.map((act) => {
              const isSelected = selectedItems.some(i => i.activityId === act.id);
              const selectedConfig = selectedItems.find(i => i.activityId === act.id);

              return (
                <div 
                  key={act.id} 
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected 
                      ? 'glass-card border-brand-orange ring-1 ring-brand-orange/40 shadow-xl scale-[1.01]' 
                      : 'bg-white/[0.03] border-white/[0.05] hover:border-white/15 hover:bg-white/[0.05]'
                  }`}
                  onClick={() => !isSelected && handleToggleActivity(act.id)}
                >
                  <div className="flex gap-3 justify-between items-start">
                    <div className="flex gap-2.5 items-center">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-white/10">
                        <img src={act.image} alt={act.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h2 className="text-sm font-bold text-white font-sans">{act.name}</h2>
                          {onPreviewActivity && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onPreviewActivity(act);
                              }}
                              className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-white/5 border border-white/10 hover:border-brand-orange hover:bg-brand-orange/10 hover:text-brand-orange transition-all duration-300 cursor-pointer"
                            >
                              Info ℹ️
                            </button>
                          )}
                        </div>
                        <p className="text-xs text-brand-orange font-mono font-bold">{act.priceGHS} GHS <span className="text-slate-400 font-normal">/ {act.duration}</span></p>
                      </div>
                    </div>
                    
                    <button 
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleActivity(act.id);
                      }}
                      className={`p-1.5 rounded-full border transition-all flex items-center justify-center ${
                        isSelected 
                          ? 'bg-brand-orange text-white border-brand-orange glow-orange' 
                          : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                      }`}
                    >
                      {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Qty selectors inside card when selected */}
                  {isSelected && selectedConfig && (
                    <div className="mt-3 pt-3 border-t border-white/[0.08] flex flex-col gap-2.5" onClick={(e) => e.stopPropagation()}>
                      {/* Adults count */}
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-slate-350 font-sans">Adults (Standard)</span>
                        <div className="flex items-center gap-2">
                          <button 
                            type="button"
                            onClick={() => updateQty(act.id, 'Adults', false)}
                            className="w-6.5 h-6.5 bg-white/10 border border-white/10 rounded-lg flex items-center justify-center text-slate-200 hover:bg-brand-orange hover:text-white transition-all shadow"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono font-bold text-white w-5 text-center">{selectedConfig.qtyAdults}</span>
                          <button 
                            type="button"
                            onClick={() => updateQty(act.id, 'Adults', true)}
                            className="w-6.5 h-6.5 bg-white/10 border border-white/10 rounded-lg flex items-center justify-center text-slate-200 hover:bg-brand-orange hover:text-white transition-all shadow"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {/* Kids count with descriptive elements */}
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-xs text-slate-350 font-sans">Kids (Under 12)</span>
                          {act.category !== 'racing' && (
                            <span className="text-[10px] text-emerald-400 block font-mono">15% Kid Discount</span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <button 
                            type="button"
                            onClick={() => updateQty(act.id, 'Kids', false)}
                            className="w-6.5 h-6.5 bg-white/10 border border-white/10 rounded-lg flex items-center justify-center text-slate-200 hover:bg-brand-orange hover:text-white transition-all shadow"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono font-bold text-white w-5 text-center">{selectedConfig.qtyKids}</span>
                          <button 
                            type="button"
                            onClick={() => updateQty(act.id, 'Kids', true)}
                            className="w-6.5 h-6.5 bg-white/10 border border-white/10 rounded-lg flex items-center justify-center text-slate-200 hover:bg-brand-orange hover:text-white transition-all shadow"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 2: Live Summary & Booking (Right Side, taking 5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-black/40 border border-white/[0.08] rounded-2xl p-5 space-y-4 shadow-xl">
            <span className="text-xs font-bold text-brand-orange uppercase tracking-widest block font-mono">Step 2: Live Cost Summary</span>
            
            {/* Selected items receipt-style list */}
            {calculations.detailsList.length === 0 ? (
              <div className="text-center py-8 text-slate-500 border border-dashed border-white/10 rounded-xl bg-white/5">
                <Calculator className="w-8 h-8 mx-auto stroke-slate-500 mb-2 animate-bounce" />
                <p className="text-xs font-sans">No attractions selected yet</p>
                <p className="text-[11px] text-slate-600 mt-1 font-sans">Tap activities on the left to start calculating</p>
              </div>
            ) : (
              <div className="space-y-3 font-mono text-xs text-slate-300 border-b border-white/[0.08] pb-4 max-h-[160px] overflow-y-auto custom-scroll pr-1">
                {calculations.detailsList.map((item, idx) => (
                  <div key={idx} className="flex justify-between">
                    <div>
                      <p className="text-white font-bold font-sans">{item.name}</p>
                      <p className="text-[10px] text-slate-400 font-sans">
                        {item.qtyAdults > 0 && `${item.qtyAdults} Adult`}
                        {item.qtyAdults > 0 && item.qtyKids > 0 && ' & '}
                        {item.qtyKids > 0 && `${item.qtyKids} Kid`}
                      </p>
                    </div>
                    <span className="text-brand-orange font-bold font-mono">{item.total} GHS</span>
                  </div>
                ))}
              </div>
            )}

            {/* Calculations metrics */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs text-slate-400 font-sans">
                <span>Total Participants</span>
                <span className="font-mono text-white">{calculations.totalItems} Pax</span>
              </div>
              <div className="flex justify-between items-baseline border-t border-white/[0.08] pt-3">
                <span className="text-sm font-bold text-white font-sans">Estimated Total</span>
                <span className="text-2xl font-black text-brand-orange tracking-tight font-sans">{calculations.subtotal} GHS</span>
              </div>
            </div>

            {/* Premium Package Recommendations Spot */}
            {calculations.recommendation && (
              <div className="bg-gradient-to-r from-brand-orange/10 to-brand-blue/10 border border-brand-orange/30 rounded-xl p-3 flex gap-2.5 items-start relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-orange/5 animate-pulse select-none pointer-events-none"></div>
                <Sparkles className="w-5 h-5 text-brand-orange shrink-0 mt-0.5 animate-pulse relative z-10" />
                <div className="relative z-10">
                  <p className="text-xs font-bold text-white flex items-center gap-1.5 font-sans">
                    Smart Option: {calculations.recommendation.pkg.name} ({calculations.recommendation.pkg.priceGHS} GHS)
                  </p>
                  <p className="text-[10px] text-slate-300 mt-1 font-sans leading-relaxed">{calculations.recommendation.reason}</p>
                </div>
              </div>
            )}
          </div>

          {/* Quick Details & Call to Action Form */}
          <form onSubmit={handleWhatsAppBooking} className="bg-black/20 border border-white/5 rounded-2xl p-5 space-y-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono">Step 3: Instant Booking Quote</span>
            
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] text-slate-400 uppercase tracking-wider mb-1 font-mono">Your Full Name</label>
                <input 
                  type="text" 
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="e.g. Ama Mensah" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange"
                  required={selectedItems.length > 0}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-400 uppercase tracking-wider mb-1 font-mono">Date of Visit</label>
                  <input 
                    type="date" 
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-orange"
                    required={selectedItems.length > 0}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 uppercase tracking-wider mb-1 font-mono">WhatsApp Number</label>
                  <input 
                    type="tel" 
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="e.g. +233..." 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-2.5 mt-2">
              {selectedItems.length > 0 && (
                <button 
                  type="button"
                  onClick={handleReset} 
                  className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[47px] bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/40 text-[11px] font-black font-sans uppercase shrink-0 cursor-pointer active:scale-95 transition-all duration-200 text-red-400"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Clear All</span>
                </button>
              )}
              <button 
                type="submit"
                disabled={selectedItems.length === 0}
                className={`flex-1 py-2.5 px-5 rounded-[59px] font-black font-sans text-[11px] flex items-center justify-center gap-2 transition-all shadow-md uppercase tracking-wider duration-300 ${
                  selectedItems.length > 0 
                    ? 'bg-emerald-500 hover:bg-emerald-450 text-black hover:shadow-emerald-500/20 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer' 
                    : 'bg-white/5 border border-white/5 text-slate-500 cursor-not-allowed'
                }`}
              >
                <svg className="w-3.5 h-3.5 fill-current text-black shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413"/>
                </svg>
                <span>BOOK ADVENTURE</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
