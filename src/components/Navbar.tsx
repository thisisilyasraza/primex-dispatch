"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Menu, X, Clock } from "lucide-react";
import { useCallAction, phoneNumber } from "@/hooks/useCallAction";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState(true);
  const { handleCall } = useCallAction();

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Background Blur Overlay for Mobile Menu */}
      <div 
        className={`fixed inset-0 bg-background/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ease-in-out ${isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <header className="fixed top-0 left-0 w-full z-50 flex flex-col">
        {/* Announcement Bar */}
        {isAnnouncementVisible && (
          <div className="bg-[#2e471a] text-[#E2F6D5] py-3 px-4 text-xs sm:text-sm font-medium tracking-wide flex items-center justify-center border-b border-white/5 relative">
            <div className="flex items-start sm:items-center justify-center gap-1.5 sm:gap-2 pr-4 sm:pr-0 mx-auto max-w-[85%] sm:max-w-none text-center">
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-80 shrink-0 mt-[2px] sm:mt-0" />
              <span className="leading-tight">Dispatch Operations: Monday – Friday, 8:00 AM to 4:00 PM EST</span>
            </div>
            <button 
              onClick={() => setIsAnnouncementVisible(false)}
              className="absolute right-4 md:right-8 p-1 hover:bg-white/10 rounded-full transition-colors flex items-center justify-center shrink-0"
              aria-label="Close announcement"
            >
              <X className="w-4 h-4 opacity-80" />
            </button>
          </div>
        )}

        <nav className="relative w-full bg-[#163300] border-b border-[#2e471a] md:border-none px-6 md:px-8 py-3.5 md:py-4 flex items-center justify-between">
        {/* Logo Section */}
        <Link 
          href="/" 
          className="flex items-center gap-1 md:gap-2"
          onClick={(e) => {
            if (window.location.pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <div 
            className="h-10 md:h-12 aspect-square bg-[#E2F6D5]" 
            style={{ 
              WebkitMaskImage: "url('/Primex Logo.svg')", 
              WebkitMaskSize: "contain", 
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskPosition: "center" 
            }} 
          />
          <span className="text-xl md:text-2xl font-bold text-[#E2F6D5] tracking-tight whitespace-nowrap">PrimeX</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          <button onClick={() => {
            if (window.location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              window.location.href = '/';
            }
          }} className="text-[#E2F6D5] font-bold hover:text-white hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 text-sm tracking-wide cursor-pointer">Home</button>
          <button onClick={() => document.getElementById('how-it-works')?.scrollIntoView({behavior:'smooth'})} className="text-[#E2F6D5] font-bold hover:text-white hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 text-sm tracking-wide cursor-pointer">How it Works</button>
          <button onClick={() => document.getElementById('services')?.scrollIntoView({behavior:'smooth'})} className="text-[#E2F6D5] font-bold hover:text-white hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 text-sm tracking-wide cursor-pointer">Services</button>
          <button onClick={() => document.getElementById('about')?.scrollIntoView({behavior:'smooth'})} className="text-[#E2F6D5] font-bold hover:text-white hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 text-sm tracking-wide cursor-pointer">About</button>
        </div>

        <div className="flex items-center gap-4">
          {/* Mobile Menu Icon */}
          <button 
            className="md:hidden relative w-10 h-10 flex items-center justify-center text-[#E2F6D5] hover:bg-white/5 rounded-md transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className={`absolute w-6 h-6 transition-all duration-300 transform ${isMobileMenuOpen ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"}`} />
            <X className={`absolute w-6 h-6 transition-all duration-300 transform ${isMobileMenuOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"}`} />
          </button>

          {/* Call Button (Hidden on Mobile) */}
          <button
            onClick={handleCall}
            className="hidden md:flex items-center gap-2 bg-[#E2F6D5] text-[#163300] px-6 py-2.5 rounded-full font-bold hover:brightness-110 transition-all cursor-pointer"
          >
            <Phone className="w-4 h-4" fill="currentColor" stroke="none" />
            <span>{phoneNumber}</span>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`absolute top-full left-0 w-full bg-[#163300] border-t border-white/5 p-4 flex flex-col gap-4 md:hidden shadow-2xl transition-all duration-300 ease-in-out transform origin-top ${isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"}`}>
          <div className="flex flex-col gap-1 pb-4 border-b border-white/5">
            <button onClick={() => { setIsMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="w-full text-left text-[#E2F6D5] font-bold text-lg py-3 px-4 rounded-lg hover:bg-white/5 hover:translate-x-1 active:scale-[0.98] transition-all duration-200">Home</button>
            <button onClick={() => { setIsMobileMenuOpen(false); document.getElementById('how-it-works')?.scrollIntoView({behavior:'smooth'})}} className="w-full text-left text-[#E2F6D5] font-bold text-lg py-3 px-4 rounded-lg hover:bg-white/5 hover:translate-x-1 active:scale-[0.98] transition-all duration-200">How it Works</button>
            <button onClick={() => { setIsMobileMenuOpen(false); document.getElementById('services')?.scrollIntoView({behavior:'smooth'})}} className="w-full text-left text-[#E2F6D5] font-bold text-lg py-3 px-4 rounded-lg hover:bg-white/5 hover:translate-x-1 active:scale-[0.98] transition-all duration-200">Services</button>
            <button onClick={() => { setIsMobileMenuOpen(false); document.getElementById('about')?.scrollIntoView({behavior:'smooth'})}} className="w-full text-left text-[#E2F6D5] font-bold text-lg py-3 px-4 rounded-lg hover:bg-white/5 hover:translate-x-1 active:scale-[0.98] transition-all duration-200">About</button>
          </div>
          <button
            onClick={handleCall}
            className="flex items-center justify-center gap-2 bg-[#E2F6D5] text-[#163300] px-6 py-3 rounded-full font-bold hover:brightness-110 transition-all cursor-pointer"
          >
            <Phone className="w-4 h-4" fill="currentColor" stroke="none" />
            <span>{phoneNumber}</span>
          </button>
        </div>
      </nav>
      </header>
    </>
  );
}
