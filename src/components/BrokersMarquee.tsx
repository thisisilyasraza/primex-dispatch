"use client";

import LogoLoop from "./LogoLoop";

export default function BrokersMarquee() {
  const logos = [
    {
      name: "TQL",
      node: (
        <svg viewBox="0 0 250 60" className="h-8 md:h-10 lg:h-12 w-auto fill-current">
          <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="55" fontWeight="900" fontFamily="sans-serif" letterSpacing="-2">TQL</text>
        </svg>
      )
    },
    {
      name: "C.H. Robinson",
      node: (
        <svg viewBox="0 0 450 60" className="h-7 md:h-8 lg:h-10 w-auto fill-current">
          <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="42" fontWeight="900" fontFamily="sans-serif">C.H. ROBINSON</text>
        </svg>
      )
    },
    {
      name: "Landstar",
      node: (
        <svg viewBox="0 0 350 60" className="h-7 md:h-9 lg:h-11 w-auto fill-current">
          <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="48" fontWeight="900" fontFamily="sans-serif" letterSpacing="-1">LANDSTAR</text>
        </svg>
      )
    },
    {
      name: "King of Freight",
      node: (
        <svg viewBox="0 0 500 60" className="h-6 md:h-8 lg:h-9 w-auto fill-current">
          <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="38" fontWeight="900" fontFamily="sans-serif">KING OF FREIGHT</text>
        </svg>
      )
    }
  ];

  return (
    <section className="w-full bg-[#FFFFFF] py-12 md:py-16 border-y border-black/5 overflow-hidden flex flex-col items-center">
      <p className="text-xs sm:text-sm font-bold text-[#0E0F0C]/60 uppercase tracking-widest mb-8 md:mb-10 text-center px-4">
        Trusted by the industry's top freight brokers
      </p>
      
      {/* React Bits Logo Loop */}
      <div className="w-full max-w-7xl mx-auto px-4">
        <LogoLoop 
          logos={logos}
          speed={40}
          direction="left"
          logoHeight={60}
          gap={20}
          fadeOut={true}
          fadeOutColor="#FFFFFF"
          renderItem={(item, key) => {
            return (
              <div key={key} className="flex items-center justify-center text-[#0E0F0C] opacity-80 hover:opacity-100 transition-opacity">
                {(item as any).node}
              </div>
            );
          }}
        />
      </div>
    </section>
  );
}
