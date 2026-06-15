import React, { useState, useEffect } from 'react';
import { Clock, Calendar, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function LiveStatusWidget() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [accraDetails, setAccraDetails] = useState({
    timeString: '',
    status: 'CLOSED',
    color: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/30',
    detailMessage: 'Closed for the day'
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Accra, Ghana operates on Greenwich Mean Time (GMT / UTC+0)
    // Let's compute current GMT details
    const now = currentTime;
    const utcDay = now.getUTCDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const utcHours = now.getUTCHours();
    const utcMinutes = now.getUTCMinutes();
    const absoluteMinutes = utcHours * 60 + utcMinutes;

    // Formatting Accra Time
    const hoursFormatted = String(utcHours % 12 || 12).padStart(2, '0');
    const minutesFormatted = String(utcMinutes).padStart(2, '0');
    const ampm = utcHours >= 12 ? 'PM' : 'AM';
    const accraTimeString = `${hoursFormatted}:${minutesFormatted} ${ampm} GMT (Accra)`;

    let status = 'CLOSED';
    let color = 'text-yellow-500 bg-yellow-500/10 border-yellow-500/30';
    let detailMessage = '';

    // Monday
    if (utcDay === 1) {
      status = 'CLOSED';
      detailMessage = 'Closed today. Reopening Tuesday at 12:00 PM';
    } 
    // Tuesday - Friday
    else if (utcDay >= 2 && utcDay <= 5) {
      const openMinutes = 12 * 60; // 12:00 PM
      const closeMinutes = 19 * 60 + 30; // 7:30 PM
      if (absoluteMinutes >= openMinutes && absoluteMinutes < closeMinutes) {
        status = 'OPEN NOW';
        color = 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30';
        detailMessage = `Open until 7:30 PM (Closes in ${Math.round((closeMinutes - absoluteMinutes) / 60)} hrs)`;
      } else if (absoluteMinutes < openMinutes) {
        status = 'CLOSED';
        detailMessage = `Opens today at 12:00 PM (In ${Math.round((openMinutes - absoluteMinutes) / 60)} hrs)`;
      } else {
        status = 'CLOSED';
        detailMessage = 'Closed for the evening. Reopening tomorrow at 12:00 PM';
      }
    }
    // Saturday
    else if (utcDay === 6) {
      const openMinutes = 12 * 60; // 12:00 PM
      const closeMinutes = 20 * 60; // 8:00 PM
      if (absoluteMinutes >= openMinutes && absoluteMinutes < closeMinutes) {
        status = 'OPEN NOW';
        color = 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30';
        detailMessage = `Open until 8:00 PM (Closes in ${Math.round((closeMinutes - absoluteMinutes) / 60)} hrs)`;
      } else if (absoluteMinutes < openMinutes) {
        status = 'CLOSED';
        detailMessage = `Opens today at 12:00 PM (In ${Math.round((openMinutes - absoluteMinutes) / 60)} hrs)`;
      } else {
        status = 'CLOSED';
        detailMessage = 'Closed for the evening. Reopening Sunday at 10:00 AM';
      }
    }
    // Sunday
    else if (utcDay === 0) {
      const openMinutes = 10 * 60; // 10:00 AM
      const closeMinutes = 20 * 60; // 8:00 PM
      if (absoluteMinutes >= openMinutes && absoluteMinutes < closeMinutes) {
        status = 'OPEN NOW';
        color = 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30';
        detailMessage = `Open until 8:00 PM (Closes in ${Math.round((closeMinutes - absoluteMinutes) / 60)} hrs)`;
      } else if (absoluteMinutes < openMinutes) {
        status = 'CLOSED';
        detailMessage = `Opens today at 10:00 AM (In ${Math.round((openMinutes - absoluteMinutes) / 60)} hrs)`;
      } else {
        status = 'CLOSED';
        detailMessage = 'Closed for the week. Reopening Tuesday at 12:00 PM';
      }
    }

    setAccraDetails({
      timeString: accraTimeString,
      status,
      color,
      detailMessage
    });
  }, [currentTime]);

  const schedules = [
    { day: 'Monday', hours: 'CLOSED', active: new Date().getUTCDay() === 1 },
    { day: 'Tuesday - Friday', hours: '12:00 PM - 07:30 PM', active: new Date().getUTCDay() >= 2 && new Date().getUTCDay() <= 5 },
    { day: 'Saturday', hours: '12:00 PM - 08:00 PM', active: new Date().getUTCDay() === 6 },
    { day: 'Sunday', hours: '10:00 AM - 08:00 PM', active: new Date().getUTCDay() === 0 },
  ];

  return (
    <div className="glass-card shadow-brand-orange/5 border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-xl relative overflow-hidden" id="live-status-widget-container">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-brand-orange/10 to-brand-blue/10 blur-xl rounded-full"></div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4 mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-brand-orange/10 rounded-xl text-brand-orange border border-brand-orange/20 glow-orange">
            <Clock className="w-5.5 h-5.5 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-sans font-bold block">Dynamic Destination Clock</span>
            <p className="text-sm font-semibold text-white font-sans">{accraDetails.timeString}</p>
          </div>
        </div>
        
        <div className={`flex items-center gap-2 px-4 py-2 rounded-full border ${accraDetails.color}`}>
          <span className="relative flex h-3.5 w-3.5">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${accraDetails.status === 'OPEN NOW' ? 'bg-emerald-400' : 'bg-yellow-400'}`}></span>
            <span className={`relative inline-flex rounded-full h-3.5 w-3.5 ${accraDetails.status === 'OPEN NOW' ? 'bg-emerald-500' : 'bg-yellow-500'}`}></span>
          </span>
          <span className="text-xs font-bold tracking-wider uppercase font-sans">{accraDetails.status}</span>
        </div>
      </div>

      <div className="mb-4 relative z-10">
        <p className="text-sm text-slate-200 flex items-center gap-2">
          {accraDetails.status === 'OPEN NOW' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          )}
          <span className="font-sans font-medium">{accraDetails.detailMessage}</span>
        </p>
      </div>

      <div className="space-y-2 mt-4 pt-4 border-t border-white/[0.08] relative z-10">
        <p className="text-[10px] text-slate-400 font-sans uppercase tracking-widest mb-2 flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-brand-blue" /> Weekly Schedules
        </p>
        
        <div className="grid grid-cols-1 select-none md:grid-cols-2 gap-2 text-xs">
          {schedules.map((sched, index) => (
            <div 
              key={index} 
              className={`p-2.5 rounded-lg border transition-all ${
                sched.active 
                  ? 'bg-gradient-to-r from-brand-orange/15 to-brand-blue/15 border-brand-orange/40 text-white shadow-lg shadow-brand-orange/5 scale-[1.02]' 
                  : 'bg-white/[0.02] border-white/[0.05] text-slate-300 hover:bg-white/10'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`font-sans font-semibold ${sched.active ? 'text-brand-orange text-xs' : 'text-slate-300'}`}>{sched.day}</span>
                {sched.active && <span className="bg-brand-orange text-white text-[9px] px-1.5 py-0.5 rounded uppercase font-sans font-bold tracking-tight">Active</span>}
              </div>
              <p className="font-sans text-[11px] text-slate-400 mt-1">{sched.hours}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
