"use client";

import { useState } from "react";
import Image from "next/image";
import { Info, DollarSign, BarChart3, Map, Percent } from "lucide-react";

const trucks = [
  {
    id: "box-truck",
    name: "Box Truck",
    rate: "$1.80 - $2.30",
    gross: "$5,000 - $7,000",
    trip: "OTR / Local",
    fee: "8% - 10%",
    image: "/trucks/box-truck.webp"
  },
  {
    id: "sprinter-cargo",
    name: "Sprinter / Cargo Van",
    rate: "$0.80 - $1.30",
    gross: "$3,000 - $4,500",
    trip: "OTR",
    fee: "12% - 15%",
    image: "/trucks/Sprinter _ Cargo Van.webp"
  },
  {
    id: "hotshot",
    name: "Hotshot",
    rate: "$2.00 - $3.30",
    gross: "$7,500 - $8,500",
    trip: "OTR / Local",
    fee: "6% - 9%",
    image: "/trucks/Hot Shot.webp"
  },
  {
    id: "flatbed",
    name: "Flatbed",
    rate: "$3.00 - $4.00",
    gross: "$8,000 - $10,000",
    trip: "OTR / Local",
    fee: "4% - 5%",
    image: "/trucks/Flate Bed.webp"
  },
  {
    id: "reefer",
    name: "Reefer",
    rate: "$3.00 - $4.00",
    gross: "$8,500 - $10,000",
    trip: "OTR / Local",
    fee: "4% - 5%",
    image: "/trucks/Reefer.webp"
  },
  {
    id: "dry-van",
    name: "Dry Van",
    rate: "$3.00 - $4.00",
    gross: "$7,500 - $9,000",
    trip: "OTR / Local",
    fee: "4% - 5%",
    image: "/trucks/Dry Van.webp"
  },
  {
    id: "power-only",
    name: "Power Only",
    rate: "$2.50 - $3.50",
    gross: "$7,000 - $9,000",
    trip: "OTR / Regional",
    fee: "5% - 6%",
    image: "/trucks/Power Only.webp"
  }
];

export default function TruckRatesSection() {
  const [activeTruckId, setActiveTruckId] = useState(trucks[0].id);
  
  const activeTruck = trucks.find(t => t.id === activeTruckId) || trucks[0];

  return (
    <section id="services" className="relative w-full bg-[#163300] py-24 px-6 sm:px-8 overflow-hidden">
      {/* Subtle brand gradient from top */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#E2F6D5]/5 to-transparent pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#E2F6D5] tracking-tight mb-6 px-2">
            Choose Your Truck, <span className="text-[#E2F6D5]">See What We Offer</span>
          </h2>
          
          {/* Negotiable Note Badge */}
          <div className="inline-flex items-center gap-2 bg-[#E2F6D5]/10 text-[#E2F6D5] border border-[#E2F6D5]/20 px-4 py-2 sm:px-6 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold mx-auto max-w-full text-left sm:text-center shadow-lg">
            <Info className="w-5 h-5 shrink-0" />
            <span>Please Note: Our dispatch fee is negotiable and may vary depending on the age of your MC authority.</span>
          </div>
        </div>

        {/* Truck Selection Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12 sm:mb-16">
          {trucks.map((truck) => {
            const isActive = activeTruckId === truck.id;
            return (
              <button
                key={truck.id}
                onClick={() => setActiveTruckId(truck.id)}
                className={`px-3 py-2 sm:px-6 sm:py-3 rounded-full text-xs sm:text-base font-bold transition-all duration-300 border-2 ${
                  isActive 
                    ? "bg-[#E2F6D5] text-[#163300] border-[#E2F6D5] shadow-[0_0_20px_rgba(226,246,213,0.2)]" 
                    : "bg-transparent text-[#E2F6D5] border-white/10 hover:border-[#E2F6D5]/50 hover:bg-white/5"
                }`}
              >
                {truck.name}
              </button>
            );
          })}
        </div>

        {/* Single Unified Card */}
        <div className="relative max-w-5xl mx-auto bg-[#163300] rounded-lg shadow-2xl overflow-visible mt-8 border border-white/10">
          
          {/* Title Badge (overlapping top-left like process cards) */}
          <div className="absolute -top-5 left-6 sm:left-8 bg-[#163300] border border-[#E2F6D5]/20 rounded-lg shadow-lg px-5 py-2.5 z-10">
            <span className="text-base sm:text-lg font-bold text-[#E2F6D5]">{activeTruck.name}</span>
          </div>

          {/* Card Body: Stats + Image */}
          <div className="flex flex-col-reverse lg:flex-row items-stretch rounded-lg overflow-hidden">
            
            {/* Left: Stats */}
            <div className="w-full lg:w-1/2 p-6 sm:p-8 pt-10 sm:pt-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Rate Per Mile */}
              <div className="bg-[#E2F6D5] rounded-lg p-4 border border-black/5 shadow-[0_10px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:shadow-[0_15px_50px_rgba(0,0,0,0.1)] transition-all">
                <div className="flex items-center gap-2 mb-2">
                  <div className="bg-[#163300] text-[#E2F6D5] p-1.5 rounded-md shadow-inner">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-semibold text-[#0E0F0C]/60 uppercase tracking-widest">Rate Per Mile</span>
                </div>
                <span className="text-lg sm:text-xl font-bold text-[#0E0F0C] whitespace-nowrap">{activeTruck.rate}</span>
              </div>

              {/* Weekly Gross */}
              <div className="bg-[#E2F6D5] rounded-lg p-4 border border-black/5 shadow-[0_10px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:shadow-[0_15px_50px_rgba(0,0,0,0.1)] transition-all">
                <div className="flex items-center gap-2 mb-2">
                  <div className="bg-[#163300] text-[#E2F6D5] p-1.5 rounded-md shadow-inner">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-semibold text-[#0E0F0C]/60 uppercase tracking-widest">Weekly Gross</span>
                </div>
                <span className="text-lg sm:text-xl font-bold text-[#0E0F0C] whitespace-nowrap">{activeTruck.gross}</span>
              </div>

              {/* Trip OTR */}
              <div className="bg-[#E2F6D5] rounded-lg p-4 border border-black/5 shadow-[0_10px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:shadow-[0_15px_50px_rgba(0,0,0,0.1)] transition-all">
                <div className="flex items-center gap-2 mb-2">
                  <div className="bg-[#163300] text-[#E2F6D5] p-1.5 rounded-md shadow-inner">
                    <Map className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-semibold text-[#0E0F0C]/60 uppercase tracking-widest">Trip Types</span>
                </div>
                <span className="text-base sm:text-lg font-bold text-[#0E0F0C] whitespace-nowrap">{activeTruck.trip}</span>
              </div>

              {/* Our Fee */}
              <div className="bg-[#E2F6D5] rounded-lg p-4 border border-black/5 shadow-[0_10px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:shadow-[0_15px_50px_rgba(0,0,0,0.1)] transition-all">
                <div className="flex items-center gap-2 mb-2">
                  <div className="bg-[#163300] text-[#E2F6D5] p-1.5 rounded-md shadow-inner">
                    <Percent className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-semibold text-[#0E0F0C]/60 uppercase tracking-widest">Our Fee</span>
                </div>
                <span className="text-lg sm:text-xl font-bold text-[#0E0F0C] whitespace-nowrap">{activeTruck.fee}</span>
              </div>

              </div>
            </div>

            {/* Right: Truck Image */}
            <div className="w-full lg:w-1/2 relative h-[280px] lg:h-auto bg-[#E2F6D5] flex items-center justify-center">
              <Image 
                src={activeTruck.image} 
                alt={activeTruck.name} 
                fill 
                className="object-contain p-2 hover:scale-105 transition-transform duration-500"
                priority
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
