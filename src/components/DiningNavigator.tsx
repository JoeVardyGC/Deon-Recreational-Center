import React, { useState, useMemo } from 'react';
import { RESTAURANTS, MENU_ITEMS } from '../data';
import { Utensils, Award, Sparkles, Filter, Check, ShoppingBag } from 'lucide-react';

export default function DiningNavigator() {
  const [activeRestaurant, setActiveRestaurant] = useState('sahara');
  const [activeCategory, setActiveCategory] = useState<'all' | 'meals' | 'drinks' | 'snacks' | 'coffee' | 'desserts'>('all');
  const [selectedDishes, setSelectedDishes] = useState<{ id: string; qty: number }[]>([]);

  const handleToggleDish = (dishId: string) => {
    const existing = selectedDishes.find(d => d.id === dishId);
    if (existing) {
      setSelectedDishes(selectedDishes.filter(d => d.id !== dishId));
    } else {
      setSelectedDishes([...selectedDishes, { id: dishId, qty: 1 }]);
    }
  };

  const updateDishQty = (dishId: string, increment: boolean) => {
    setSelectedDishes(prev => prev.map(item => {
      if (item.id === dishId) {
        return {
          ...item,
          qty: increment ? item.qty + 1 : Math.max(1, item.qty - 1)
        };
      }
      return item;
    }));
  };

  const categories = [
    { value: 'all', label: 'Full Menu' },
    { value: 'meals', label: 'Signature Dishes' },
    { value: 'snacks', label: 'Sizzling Starters' },
    { value: 'drinks', label: 'Craft Cocktails' },
    { value: 'coffee', label: 'Espresso Bar' },
    { value: 'desserts', label: 'Desserts' }
  ];

  const currentMenu = useMemo(() => {
    let items = MENU_ITEMS;
    if (activeCategory !== 'all') {
      items = items.filter(item => item.category === activeCategory);
    }
    // Filter out coffees/desserts if in restaurant mode (Sahara is mostly grills, Fuel Station has coffees/shakes, but let's keep all item pools easily switchable for high usability)
    return items;
  }, [activeCategory]);

  const diningTotal = useMemo(() => {
    return selectedDishes.reduce((sum, current) => {
      const dish = MENU_ITEMS.find(m => m.id === current.id);
      return sum + (dish ? dish.priceGHS * current.qty : 0);
    }, 0);
  }, [selectedDishes]);

  return (
    <div className="glass-card shadow-brand-blue/5 border border-white/10 rounded-2xl p-6 lg:p-8 shadow-2xl relative overflow-hidden" id="dining-navigator-component">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-orange/5 to-brand-blue/5 blur-xl rounded-full"></div>
      {/* Primary Restaurant Switcher */}
      <h2 className="text-2xl font-black text-white text-center mb-2 font-sans tracking-tight relative z-10">Our Legendary Culinary Hubs</h2>
      <p className="text-slate-400 text-center text-xs max-w-xl mx-auto mb-8 font-sans relative z-10">Fuel up on hand-crafted grills, fresh loaded burgers, giant wood-fired pizza, cold-pressed mocktails, or premium gelato in Accra.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {RESTAURANTS.map((rest) => {
          const isSelected = activeRestaurant === rest.id;
          return (
            <div 
              key={rest.id}
              onClick={() => setActiveRestaurant(rest.id)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group ${
                isSelected 
                  ? 'bg-gradient-to-br from-brand-orange/20 to-brand-blue/20 border-brand-orange shadow-lg ring-1 ring-brand-orange/30' 
                  : 'bg-white/5 border-white/5 hover:border-white/15'
              }`}
            >
              {/* Background cover image over overlay */}
              <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-30 transition-opacity">
                <img src={rest.image} alt={rest.name} className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700" referrerPolicy="no-referrer" />
              </div>
              
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-mono text-brand-orange uppercase tracking-widest font-black bg-brand-orange/10 px-2.5 py-0.5 rounded-full border border-brand-orange/20">On-Site Spot</span>
                    {isSelected && <span className="text-xs text-brand-orange animate-pulse flex items-center gap-1 font-bold">● Active View</span>}
                  </div>
                  <h3 className="text-lg font-bold text-white font-sans">{rest.name}</h3>
                  <p className="text-xs text-slate-300 font-mono italic mb-3">{rest.subtitle}</p>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">{rest.description}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {rest.tags.map((tag, idx) => (
                    <span key={idx} className="bg-white/5 border border-white/10 text-slate-300 text-[10px] px-2 py-0.5 rounded-md font-mono">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Category filtering + grid items (Left 8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-wrap gap-2 pb-4 border-b border-white/[0.08]" id="dining-categories">
            {categories.map((cat) => (
              <button 
                key={cat.value}
                onClick={() => setActiveCategory(cat.value as any)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                  activeCategory === cat.value
                    ? 'bg-brand-orange border-brand-orange text-white glow-orange shadow'
                    : 'bg-white/5 border-white/[0.08] text-slate-300 hover:bg-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[420px] overflow-y-auto pr-1">
            {currentMenu.map((item) => {
              const isSelected = selectedDishes.some(d => d.id === item.id);
              const selectedConfig = selectedDishes.find(d => d.id === item.id);

              return (
                <div 
                  key={item.id}
                  onClick={() => handleToggleDish(item.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    isSelected 
                      ? 'glass-card border-brand-orange ring-1 ring-brand-orange/40 shadow-xl scale-[1.01]' 
                      : 'bg-white/[0.03] border-white/[0.05] hover:border-white/15 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-sm font-bold text-white font-sans">{item.name}</span>
                        {item.isPopular && (
                          <span className="bg-brand-orange/20 border border-brand-orange/30 text-brand-orange text-[9px] font-mono px-1.5 py-0.5 rounded uppercase font-black">Popular</span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans mt-1">{item.description}</p>
                    </div>
                    <span className="text-sm font-black text-brand-orange font-mono shrink-0">{item.priceGHS} GHS</span>
                  </div>

                  {isSelected && selectedConfig && (
                    <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/10" onClick={(e) => e.stopPropagation()}>
                      <span className="text-[11px] text-brand-orange font-mono">Plan this on your menu</span>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => updateDishQty(item.id, false)}
                          className="w-5 h-5 bg-white/5 border border-white/10 rounded flex items-center justify-center text-slate-300 hover:bg-white/15"
                        >
                          -
                        </button>
                        <span className="text-xs font-mono font-bold text-white">{selectedConfig.qty}</span>
                        <button 
                          onClick={() => updateDishQty(item.id, true)}
                          className="w-5 h-5 bg-white/5 border border-white/10 rounded flex items-center justify-center text-slate-300 hover:bg-white/15"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Plate / Table Planner (Right 4 cols) */}
        <div className="lg:col-span-4 bg-black/40 border border-white/10 rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Utensils className="w-5 h-5 text-brand-orange" />
            <h4 className="text-sm font-bold text-white font-sans">Your Dining Platters</h4>
          </div>

          {selectedDishes.length === 0 ? (
            <div className="text-center py-10 text-slate-500 bg-white/5 border border-dashed border-white/10 rounded-xl">
              <ShoppingBag className="w-6 h-6 mx-auto stroke-slate-500 mb-2" />
              <p className="text-[11px]">Your food selector is empty.</p>
              <p className="text-[10px] text-slate-600 mt-1">Select items on the left to organize your meal budget!</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                {selectedDishes.map((selected) => {
                  const dish = MENU_ITEMS.find(m => m.id === selected.id)!;
                  return (
                    <div key={selected.id} className="flex justify-between items-center text-xs font-mono">
                      <div className="max-w-[70%]">
                        <p className="text-white font-semibold truncate">{dish.name}</p>
                        <p className="text-[10px] text-slate-400">Qty: {selected.qty} x {dish.priceGHS} GHS</p>
                      </div>
                      <span className="text-brand-orange font-bold font-mono">{selected.qty * dish.priceGHS} GHS</span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-white/10 pt-4 flex justify-between items-baseline">
                <span className="text-xs text-slate-300 font-sans">Food & Drink Budget</span>
                <span className="text-xl font-bold text-brand-orange font-mono">{diningTotal} GHS</span>
              </div>

              <button 
                onClick={() => {
                  const names = selectedDishes.map(d => {
                    const dish = MENU_ITEMS.find(m => m.id === d.id)!;
                    return `${dish.name} (x${d.qty})`;
                  }).join(', ');
                  alert(`Awesome! You planned: ${names}. This estimated bill of ${diningTotal} GHS can be settled on-site at Sahara Gold Bistro and The Fuel Station Cafe!`);
                }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-orange text-white text-xs font-bold hover:shadow-md transition-all font-sans cursor-pointer"
              >
                Confirm Dining Selections
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
