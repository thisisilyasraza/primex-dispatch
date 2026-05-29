"use client";

import { useEffect, useState, useRef } from "react";
import { ClipboardList, Search, ThumbsUp, FileText, Truck, CircleDollarSign } from "lucide-react";

function AnimatedCard({ children, index }: { children: React.ReactNode, index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "50px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      className={`h-full transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {children}
    </div>
  );
}

export default function WorkProcessSection() {
  const steps = [
    {
      title: "You Tell Us About Your Truck",
      description: "Carrier shares their truck type, preferred lanes, and rate expectations and the current zip code. The more we know about you, the better we can match you with the right loads from day one.",
      icon: ClipboardList
    },
    {
      title: "We Find the Right Load",
      description: "Our dispatchers search and negotiate to find a load that matches exactly what you need. We try to give carrier the best possible rate if the rate isn't right, we keep looking.",
      icon: Search
    },
    {
      title: "You Approve the Load",
      description: "We send you the load details. You decide if it works for you. No pressure, no rush. We only move forward when you approve the load.",
      icon: ThumbsUp
    },
    {
      title: "We Handle the Paperwork",
      description: "Once you approve the load, We take care of broker communication, rate confirmations, and all the back and forth.",
      icon: FileText
    },
    {
      title: "You Pick Up and Deliver",
      description: "Once the load is booked, you pick up and deliver. We stay available throughout the entire journey, Anytime you need us, we're here.",
      icon: Truck
    },
    {
      title: "You Get Paid Your Way",
      description: "Once the load is delivered, you get paid through your preferred payment method. Whether it's factoring, Zelle, or a voided check. We make sure the payment process is smooth and works the way you want it to.",
      icon: CircleDollarSign
    }
  ];

  return (
    <section id="how-it-works" className="w-full bg-[#FFFFFF] py-24 px-6 sm:px-8 border-b border-black/5 overflow-hidden sm:overflow-visible">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0E0F0C] tracking-tight mb-4 px-2">
            Our 6 Steps Dispatch Work Process
          </h2>
          <p className="text-[#0E0F0C]/70 text-lg md:text-xl max-w-2xl mx-auto font-medium px-4">
            We handle the heavy lifting so you can focus on driving. Here is how we keep your trucks moving.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-8 md:gap-x-8 md:gap-y-12 pt-4 max-w-sm sm:max-w-none mx-auto">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <AnimatedCard key={i} index={i}>
                <div 
                  className="relative h-full bg-[#FFFFFF] rounded-lg border border-black/5 p-6 sm:p-8 flex flex-col items-start text-left shadow-[0_12px_45px_rgba(0,0,0,0.12)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.16)] hover:-translate-y-2 transition-all duration-300 mt-4 sm:mt-0"
                >
                  {/* Number Badge (Always Top Right) */}
                  <div className="absolute -top-5 -right-3 sm:-right-5 w-12 h-12 bg-[#163300] rounded-lg shadow-lg flex items-center justify-center z-10 border border-[#163300]/20">
                    <span className="text-2xl font-black text-[#E2F6D5]">{i + 1}</span>
                  </div>

                  {/* Icon Box */}
                  <div className="mb-6 p-3 rounded-lg bg-[#E2F6D5] text-[#163300] inline-flex">
                    <Icon className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0E0F0C] mb-3 tracking-wide">
                    {step.title}
                  </h3>
                  
                  <p className="text-sm sm:text-base font-medium text-[#0E0F0C]/70 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
