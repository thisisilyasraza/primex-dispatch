"use client";

import { useEffect, useState } from "react";
import { Mail } from "lucide-react";

export default function FloatingCallButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      let isAtContact = false;
      const contactSection = document.getElementById("contact");
      
      if (contactSection) {
        // Get the distance of the contact section from the top of the viewport
        const rect = contactSection.getBoundingClientRect();
        // If the contact section is visible in the viewport, hide the button
        if (rect.top <= window.innerHeight) {
          isAtContact = true;
        }
      }

      // Show button after scrolling down 300px, but hide it if we reached the contact form
      if (window.scrollY > 300 && !isAtContact) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <button
      onClick={scrollToContact}
      className={`fixed bottom-6 left-6 z-[90] sm:hidden flex items-center justify-center w-14 h-14 bg-[#163300] text-[#E2F6D5] rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all duration-300 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
      }`}
      aria-label="Scroll to Contact Form"
    >
      <Mail className="w-6 h-6" />
    </button>
  );
}
