"use client"

import { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';

export function FlashSale() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 24,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-accent py-4">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Zap className="h-8 w-8 text-white animate-bounce" />
          <h2 className="font-headline text-2xl font-bold text-white">FLASH SALE ENDING SOON!</h2>
        </div>
        
        <div className="flex items-center gap-6">
          <p className="text-white/80 font-medium hidden sm:block">Up to 60% OFF on selected items</p>
          <div className="flex items-center gap-2">
            {[
              { label: 'HRS', value: timeLeft.hours },
              { label: 'MIN', value: timeLeft.minutes },
              { label: 'SEC', value: timeLeft.seconds }
            ].map((unit, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="bg-white text-accent rounded p-2 min-w-[50px] text-center font-bold text-xl">
                  {unit.value.toString().padStart(2, '0')}
                </div>
                <span className="text-[10px] text-white font-bold mt-1">{unit.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}