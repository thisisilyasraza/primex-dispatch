"use client";

import { useRef } from "react";
import Image from "next/image";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Marcus T.",
    role: "Flatbed — Georgia",
    content: "I have been running flatbed for 3 years and always did everything myself. My friend told me to try these guys out and it was the best decision I made.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Duke3&backgroundColor=ffffff",
  },
  {
    id: 2,
    name: "Michael",
    role: "Box Truck — Illinois",
    content: "I was paying 12% to my last dispatcher and getting garbage loads. I switched here and I'm paying less AND making more per mile. I am happy with their service and team behavior.",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?backgroundColor=ffffff&accessories=eyepatch,round&eyes=default,happy,xDizzy,hearts&mouth=smile&seed=Aiden",
  },
  {
    id: 3,
    name: "Stephanie",
    role: "Sprinter — Florida",
    content: "Honestly, I am so happy I found Primex. The team is always there whenever I need anything and I have never faced a single issue since I started working with them.",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?backgroundColor=ffffff&accessories=round&eyebrows=default&eyes=default&mouth=smile&seed=Valentina",
  },
  {
    id: 4,
    name: "Carlos",
    role: "Hotshot — Texas",
    content: "John is my personal dispatcher and he knows exactly what I like. He doesn't send me anything I wouldn't run. Sometimes he already knows before I even say anything. Thank you, John!",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?backgroundColor=ffffff&accessories=round&eyebrows=default&eyes=default&hairColor=2c1b18&mouth=smile&seed=Christopher",
  },
  {
    id: 5,
    name: "Sandra",
    role: "Box Truck — North Carolina",
    content: "I have been working with Primex for 3 months now and the loads they find me are always good. never had a bad load or a low rate since i joined. they really understand what i want and always deliver. so happy with them.",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?backgroundColor=ffffff&accessories=round&eyebrows=default&eyes=default&hairColor=2c1b18&mouth=smile&seed=Robert",
  },
  {
    id: 6,
    name: "Mike",
    role: "Dry Van — Texas",
    content: "My personal dispatcher sends me load options every day and I just pick what I like. I love that about them. My experience with Primex is great. Thank You!",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?backgroundColor=ffffff&accessories=round&eyebrows=default&eyes=default&hairColor=2c1b18&mouth=smile&seed=Leah",
  }
];

export default function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const firstChild = scrollRef.current.children[0] as HTMLElement;
      // Scroll by one card's width + the gap (24px)
      const scrollAmount = firstChild ? firstChild.offsetWidth + 24 : 400; 
      scrollRef.current.scrollBy({ 
        left: direction === "left" ? -scrollAmount : scrollAmount, 
        behavior: "smooth" 
      });
    }
  };

  return (
    <section className="w-full bg-[#FFFFFF] py-24 px-6 sm:px-8 relative overflow-hidden border-b border-black/5">
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-[#E2F6D5]/40 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-12 md:mb-16 text-center flex flex-col items-center justify-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0E0F0C] tracking-tight mb-4">
              What Our <span className="text-[#0E0F0C]">Drivers</span> Say
            </h2>
            <p className="text-lg md:text-xl text-[#0E0F0C]/80 font-medium">
              Don't just take our word for it. Here is what real carriers and owner-operators think about working with Primex Dispatch.
            </p>
          </div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {testimonials.map((testimonial, index) => {
            const isEven = index % 2 === 0;
            
            // Alternating colors
            const bgColor = isEven ? "bg-[#163300]" : "bg-[#E2F6D5]";
            const textColor = isEven ? "text-[#E2F6D5]" : "text-[#163300]";
            const textMuted = isEven ? "text-[#E2F6D5]/70" : "text-[#163300]/70";
            const starColor = isEven ? "fill-[#E2F6D5] text-[#E2F6D5]" : "fill-[#163300] text-[#163300]";
            
            return (
              <div 
                key={testimonial.id} 
                className={`w-full md:w-[calc(50%_-_12px)] lg:w-[calc(33.333%_-_16px)] flex-none snap-start snap-always rounded-3xl p-8 flex flex-col border border-black/5 h-[450px] lg:h-[480px] ${bgColor} ${textColor}`}
              >
                {/* Avatar */}
                <div className={`relative shrink-0 w-16 h-16 rounded-full overflow-hidden border-2 mb-8 bg-white ${isEven ? 'border-[#E2F6D5]/20' : 'border-[#163300]/20'}`}>
                  <Image 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    fill 
                    className="object-cover"
                    unoptimized 
                  />
                </div>

                {/* Testimonial Text */}
                <p className="text-base lg:text-lg font-semibold leading-relaxed mb-6 flex-grow">
                  "{testimonial.content}"
                </p>

                {/* Author Info (Pushed to bottom) */}
                <div className="flex flex-col mt-auto">
                  <div className="flex items-center gap-1.5 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${starColor}`} />
                    ))}
                  </div>
                  <h3 className="font-bold text-lg mb-0.5">{testimonial.name}</h3>
                  <p className={`text-sm font-semibold tracking-wide ${textMuted}`}>{testimonial.role}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Buttons (Bottom) */}
        <div className="flex justify-center items-center gap-4 mt-12">
          <button 
            onClick={() => scroll("left")}
            className="w-12 h-12 rounded-full bg-[#E2F6D5] border border-[#163300]/20 flex items-center justify-center text-[#163300] hover:bg-[#d0edbd] active:scale-95 transition-all"
            aria-label="Previous testimonial"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => scroll("right")}
            className="w-12 h-12 rounded-full bg-[#163300] border border-[#163300] text-[#E2F6D5] flex items-center justify-center hover:bg-[#204a00] active:scale-95 transition-all"
            aria-label="Next testimonial"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
      
      {/* Required custom CSS to hide scrollbar across browsers */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}
