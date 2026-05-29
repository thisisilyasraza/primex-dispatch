"use client";

import { toast } from "sonner";
import { Check } from "lucide-react";
import * as React from "react";

export const phoneNumber = "(713) 364-8559";
export const phoneLink = "tel:+17133648559";

export function useCallAction() {
  const handleCall = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    
    // Check if on mobile (width < 768px typically)
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      window.location.href = phoneLink;
    } else {
      // On desktop, copy to clipboard and toast
      navigator.clipboard.writeText(phoneNumber);
      toast.custom((t) => (
        <div className="bg-[#FFFFFF] rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-black/5 flex items-start gap-3 w-[calc(100vw-32px)] sm:w-[360px] mx-auto">
          <div className="flex items-center justify-center w-[26px] h-[26px] rounded-full bg-[#E2F6D5] shrink-0">
            <Check className="w-4 h-4 text-[#163300]" strokeWidth={3.5} />
          </div>
          <div className="flex-1 min-w-0 pt-0.5">
            <h4 className="font-bold text-[#0E0F0C] text-sm mb-1">
              Number Copied!
            </h4>
            <p className="text-[13px] text-[#0E0F0C]/70 font-medium leading-tight">
              {phoneNumber} is now in your clipboard.
            </p>
          </div>
        </div>
      ), { 
        position: "bottom-center" 
      });
    }
  };

  return { handleCall };
}
