"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { CheckCircle2, Truck } from "lucide-react";

// The delay before each notification appears (relative to when the previous one finished)
const SEQUENCE = [
  { delay: 25 * 1000 },  // 1st waits 25s
  { delay: 90 * 1000 },  // 2nd waits 90s after 1st disappears
  { delay: 120 * 1000 }, // 3rd waits 2 mins (120s) after 2nd disappears
  { delay: 120 * 1000 }, // 4th waits 2 mins (120s) after 3rd disappears
  { delay: 120 * 1000 }, // 5th waits 2 mins (120s) after 4th disappears
];

const NOTIFICATIONS = [
  {
    id: 1,
    name: "William",
    action: "Booked a load 6 hours ago",
    route: "Rocky Mount, NC → Dallas, TX",
    status: "Booked",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Duke3&backgroundColor=ffffff", // Reused from reviews
  },
  {
    id: 2,
    name: "David",
    action: "Completed a delivery 8 hours ago",
    route: "Chicago, IL → Atlanta, GA",
    status: "Delivered",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?backgroundColor=ffffff&accessories=eyepatch,round&eyes=default,happy,xDizzy,hearts&mouth=smile&seed=Aiden", // Reused from reviews
  },
  {
    id: 3,
    name: "Sarah",
    action: "Booked a load 11 hours ago",
    route: "Miami, FL → New York, NY",
    status: "Booked",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?backgroundColor=ffffff&accessories=round&eyebrows=default&eyes=default&mouth=smile&seed=Valentina", // Reused female avatar from reviews
  },
  {
    id: 4,
    name: "Richard",
    action: "Completed a delivery 14 hours ago",
    route: "Houston, TX → Phoenix, AZ",
    status: "Delivered",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?backgroundColor=ffffff&accessories=round&eyebrows=default&eyes=default&hairColor=2c1b18&mouth=smile&seed=Christopher", // Reused from reviews
  },
  {
    id: 5,
    name: "Jessica",
    action: "Booked a load 18 hours ago",
    route: "Seattle, WA → Denver, CO",
    status: "Booked",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?backgroundColor=ffffff&accessories=round&eyebrows=default&eyes=default&hairColor=2c1b18&mouth=smile&seed=Robert", // Reused female avatar from reviews
  }
];

export default function LiveActivityToasts() {
  const [activeToast, setActiveToast] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let isMounted = true;
    audioRef.current = new Audio("/notification.mp3");
    audioRef.current.volume = 0.6;

    // Create a randomized order for the 5 notifications
    const shuffledIndices = [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5);

    const runSequence = async () => {
      for (let i = 0; i < shuffledIndices.length; i++) {
        if (!isMounted) break;
        
        const randomToastIndex = shuffledIndices[i];

        // 1. Wait for the required delay before showing this notification
        await new Promise(resolve => setTimeout(resolve, SEQUENCE[i].delay));
        if (!isMounted) break;

        // 2. Show the notification
        setActiveToast(randomToastIndex);
        setIsVisible(true);

        // Play the audio
        if (audioRef.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.play().catch(() => {
            console.log("Audio blocked - user hasn't clicked page yet.");
          });
        }

        // 3. Keep it visible on the screen for EXACTLY 9 SECONDS
        await new Promise(resolve => setTimeout(resolve, 9000));
        if (!isMounted) break;

        // 4. Hide the notification
        setIsVisible(false);

        // Wait 1 second for the CSS fade-out animation to finish before starting the next delay counter
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    };

    runSequence();

    return () => {
      isMounted = false;
    };
  }, []);

  const currentData = activeToast !== null ? NOTIFICATIONS[activeToast] : null;

  return (
    <div 
      className={`fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[100] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        isVisible ? "translate-y-0 opacity-100 scale-100" : "translate-y-12 opacity-0 scale-95 pointer-events-none"
      }`}
    >
      {currentData && (
        <div className="bg-[#FFFFFF] rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-black/5 flex items-center gap-4 w-[320px] md:w-[360px]">
          
          {/* Avatar */}
          <div className="relative shrink-0 w-12 h-12 rounded-full overflow-hidden border border-black/10 bg-white">
            <Image 
              src={currentData.avatar} 
              alt={currentData.name} 
              fill 
              className="object-cover"
              unoptimized 
            />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-0.5">
              <h4 className="font-bold text-[#0E0F0C] text-sm truncate pr-2">
                {currentData.name}
              </h4>
              
              {/* Status Badge */}
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#163300] text-[#E2F6D5] text-[10px] font-bold uppercase tracking-wider shrink-0">
                {currentData.status === "Booked" ? (
                  <Truck className="w-2.5 h-2.5" />
                ) : (
                  <CheckCircle2 className="w-2.5 h-2.5" />
                )}
                {currentData.status}
              </span>
            </div>
            
            <p className="text-[13px] text-[#0E0F0C]/70 font-medium leading-tight mb-1">
              {currentData.action}
            </p>
            <p className="text-xs font-bold text-[#163300] truncate">
              {currentData.route}
            </p>
          </div>

        </div>
      )}
    </div>
  );
}
