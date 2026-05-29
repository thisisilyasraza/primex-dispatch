"use client";

import Navbar from "@/components/Navbar";
import BrokersMarquee from "@/components/BrokersMarquee";
import StatsSection from "@/components/StatsSection";
import WorkProcessSection from "@/components/WorkProcessSection";
import TruckRatesSection from "@/components/TruckRatesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import FaqSection from "@/components/FaqSection";
import FloatingCallButton from "@/components/FloatingCallButton";
import Image from "next/image";
import { ArrowRight, Package, TrendingUp, Headphones } from "lucide-react";
import { motion } from "framer-motion";
import { useCallAction, phoneNumber } from "@/hooks/useCallAction";

export default function Home() {
  const { handleCall } = useCallAction();

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen relative bg-background flex flex-col selection:bg-primex-lime selection:text-black">
      <Navbar />
      <FloatingCallButton />
      
      {/* Hero Section */}
      <section className="relative w-full flex-1 flex items-center justify-center pt-40 pb-16 min-h-screen overflow-hidden bg-[#163300]">
        
        <div className="relative z-10 w-[95%] max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left: Content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.h1 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-[#E2F6D5] leading-[1.05]"
            >
              We Give Carriers the <span className="text-[#E2F6D5]">Loads</span> They Actually Want
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg md:text-xl text-[#E2F6D5]/80 max-w-lg font-medium mt-8"
            >
              Every carrier is different. Our dispatchers listen to your needs and find loads that match your preferred rates, lanes, and schedule.
            </motion.p>
            
            {/* CTA Button using the solid design from the navbar */}
            <motion.button 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onClick={scrollToContact}
              className="mt-6 sm:mt-8 px-6 py-3.5 sm:px-8 sm:py-4 bg-[#E2F6D5] text-[#163300] font-bold text-base sm:text-lg rounded-full hover:brightness-110 transition-[filter] duration-300 flex items-center gap-2 sm:gap-3 group cursor-pointer"
            >
              Talk to a Dispatcher
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>

          {/* Right: Image */}
          <div className="relative flex justify-center w-full mt-12 lg:mt-0">
            {/* Image Wrapper (so floating cards are relative to the image bounds) */}
            <div className="relative w-[75%] sm:w-full mx-auto max-w-[280px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-[480px]">
              
              {/* Solid Background Shadow (Offset right and down, reduced offset) */}
              <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 w-full h-full bg-navbar rounded-sm z-0" />

              <div className="relative z-10 w-full aspect-[9/10] rounded-sm overflow-hidden">
                <Image
                  src="/Driver Hero.jpg"
                  alt="Primex Dispatch Driver"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating Card 1: Active Load (Top Left) */}
              <div className="absolute -top-4 sm:top-4 -left-6 sm:-left-8 lg:-left-16 z-20 bg-[#E2F6D5] rounded-lg p-2.5 sm:p-3 shadow-2xl flex items-center gap-3 w-max border border-black/10">
                <div className="bg-[#163300] text-[#E2F6D5] p-2 rounded-lg shadow-inner">
                  <Package className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="flex flex-col pr-2 sm:pr-4">
                  <span className="text-xs sm:text-sm font-extrabold text-[#0E0F0C] leading-tight">Miami, FL → Chicago, IL</span>
                  <span className="text-[10px] sm:text-xs font-bold text-[#0E0F0C]/70 mt-0.5">Load Secured</span>
                </div>
              </div>

              {/* Floating Card 2: Weekly Growth (Centered Right) */}
              <div className="absolute top-1/2 -translate-y-1/2 -right-6 sm:-right-8 lg:-right-12 z-20 bg-[#E2F6D5] rounded-lg p-2.5 sm:p-3 shadow-2xl flex flex-col gap-1.5 border border-black/10 w-max">
                <div className="flex items-center gap-2">
                  <div className="bg-[#163300] text-[#E2F6D5] p-1.5 sm:p-2 rounded-lg shadow-inner">
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <span className="text-[10px] sm:text-xs text-[#0E0F0C]/70 font-bold">Weekly Gross</span>
                </div>
                <div className="flex items-baseline gap-2 mt-0.5 pl-1">
                  <span className="text-lg sm:text-2xl font-extrabold text-[#0E0F0C]">+$8,450</span>
                  <span className="text-[10px] sm:text-xs font-bold text-[#E2F6D5] bg-[#163300] px-1.5 py-0.5 rounded shadow-inner">+14%</span>
                </div>
              </div>

              {/* Floating Card 3: 24/7 Support (Bottom Left) */}
              <div className="absolute -bottom-6 sm:bottom-8 -left-6 sm:-left-8 lg:-left-12 z-20 bg-[#E2F6D5] rounded-lg p-2.5 sm:p-3 shadow-2xl flex items-center gap-2.5 w-max border border-black/10">
                <div className="bg-[#163300] text-[#E2F6D5] p-1.5 sm:p-2 rounded-lg shadow-inner">
                  <Headphones className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="flex flex-col pr-1 sm:pr-4">
                  <span className="text-xs sm:text-sm font-extrabold text-[#0E0F0C] leading-none">24/7 Support</span>
                  <span className="text-[10px] sm:text-[11px] font-bold text-[#0E0F0C]/70 mt-1">Always Online</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Brokers Marquee Section */}
      <BrokersMarquee />

      {/* Stats Section */}
      <StatsSection />
      
      {/* Work Process Section */}
      <WorkProcessSection />
      
      {/* Truck Rates Section */}
      <TruckRatesSection />
      
      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Contact Section */}
      <ContactSection />
      
      {/* FAQs Section */}
      <FaqSection />
      
      {/* Simple Footer */}
      <footer className="w-full bg-[#163300] py-8 text-center border-t border-[#E2F6D5]/10">
        <p className="text-[#E2F6D5]/60 text-sm font-medium">
          Copyright © PrimeX Dispatch 2026. All rights reserved.
        </p>
      </footer>
      
    </main>
  );
}
