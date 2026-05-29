"use client";

import { useEffect, useState, useRef } from "react";
import { Truck, Package, CheckCircle, DollarSign } from "lucide-react";

function CountUp({ end, duration = 2000, prefix = "", suffix = "" }: { end: number, duration?: number, prefix?: string, suffix?: string }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    
    if (nodeRef.current) observer.observe(nodeRef.current);
    
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // easeOutExpo for smooth deceleration
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeOut * end));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [end, duration, isVisible]);

  return (
    <span ref={nodeRef}>
      {prefix}
      {Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(count)}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const stats = [
    { description: "Carriers Trusting Us Every Day", value: 40, suffix: "+", icon: Truck },
    { description: "Loads Successfully Booked", value: 7000, suffix: "+", icon: Package },
    { description: "Success Rate On Every Load", value: 98, suffix: "%", icon: CheckCircle },
    { description: "Revenue Generated for Our Carriers", value: 9000000, prefix: "$", suffix: "+", icon: DollarSign }
  ];

  return (
    <section id="about" className="w-full bg-[#163300] py-24 px-4 border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#E2F6D5] tracking-tight mb-4">
            What We Have Done for <span className="text-[#E2F6D5]">Carriers</span>
          </h2>
          <p className="text-[#E2F6D5]/80 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Real numbers from real growth. We deliver results that keep your trucks moving and your business profitable.
          </p>
        </div>
        
        {/* On desktop: 4 per line. On laptop/tablet: 2 per line */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div 
                key={i} 
                className="bg-[#E2F6D5] rounded-lg p-4 sm:p-6 shadow-2xl flex items-center gap-4 border border-black/10 hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="bg-[#163300] text-[#E2F6D5] p-2.5 sm:p-3 rounded-lg shadow-inner flex-shrink-0">
                  <Icon className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={2} />
                </div>
                
                <div className="flex flex-col pr-2">
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-[#0E0F0C] mb-0.5 tracking-tight font-sans leading-none">
                    <CountUp end={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </h3>
                  
                  <p className="text-xs sm:text-sm font-bold text-[#0E0F0C]/70 leading-tight mt-1">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
