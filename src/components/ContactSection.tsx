"use client";

import { useState } from "react";
import { ArrowRight, Check, CheckCircle, Truck, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { sendContactEmail } from "@/app/actions/sendEmail";
import Image from "next/image";

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedTruck, setSelectedTruck] = useState("");

  const truckTypes = [
    "Box Truck",
    "Cargo / Sprinter Van",
    "Dry Van",
    "Flatbed",
    "Hotshot",
    "Power Only",
    "Reefer",
    "Step Deck"
  ];

  async function handleSubmit(formData: FormData) {
    if (!selectedTruck) {
      toast.error("Required Field", {
        description: "Please select a Truck Type.",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Inject the selected truck into formData
    formData.set("truckType", selectedTruck);
    
    // Call the secure Server Action
    const result = await sendContactEmail(formData);
    
    setIsSubmitting(false);

    if (result.success) {
      toast.custom((t) => (
        <div className="bg-[#FFFFFF] rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-black/5 flex items-start gap-3 w-[calc(100vw-32px)] sm:w-[360px] mx-auto">
          <div className="flex items-center justify-center w-[26px] h-[26px] rounded-full bg-[#E2F6D5] shrink-0">
            <Check className="w-4 h-4 text-[#163300]" strokeWidth={3.5} />
          </div>
          <div className="flex-1 min-w-0 pt-0.5">
            <h4 className="font-bold text-[#0E0F0C] text-sm mb-1">
              Message Sent Successfully!
            </h4>
            <p className="text-[13px] text-[#0E0F0C]/70 font-medium leading-tight">
              Our team will review your info and reach out to you shortly.
            </p>
          </div>
        </div>
      ), { 
        position: "bottom-center" 
      });
      // Reset form
      const form = document.getElementById("contactForm") as HTMLFormElement;
      if (form) form.reset();
      setSelectedTruck(""); // Reset custom dropdown
    } else {
      toast.error("Failed to send message.", {
        description: "Please try again or call us directly.",
      });
    }
  }

  return (
    <section className="relative py-24 sm:py-32 bg-[#163300] overflow-hidden" id="contact">
      {/* Background Subtle Elements */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#E2F6D5]/20 to-transparent" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#E2F6D5] opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Copy */}
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E2F6D5]/10 border border-[#E2F6D5]/20 mb-6">
            <Truck className="w-4 h-4 text-[#E2F6D5]" />
            <span className="text-xs font-bold tracking-wide text-[#E2F6D5] uppercase">Let's Connect</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#E2F6D5] leading-[1.1]">
            Talk to a Dispatcher Today
          </h2>
          
          <p className="mt-6 text-lg text-[#E2F6D5] font-medium leading-relaxed">
            Fill out the form, send us a message and one of our dispatchers will reach out to you shortly to discuss your needs.
          </p>

          <ul className="mt-10 space-y-4">
            {[
              "No contracts. No commitments. Just results.",
              "Your dispatcher is always one call away",
              "We work around your schedule and your lanes"
            ].map((benefit, i) => (
              <li key={i} className="flex items-center gap-3 text-[#E2F6D5] font-medium">
                <div className="flex items-center justify-center w-[22px] h-[22px] rounded-full bg-[#E2F6D5] shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#163300]" strokeWidth={3.5} />
                </div>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side: Image */}
        <div className="relative w-full aspect-[4/3] sm:aspect-video lg:aspect-[4/3] xl:aspect-[5/4] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
          <Image 
            src="/primeX-dispatcher.webp" 
            alt="PrimeX Dispatch Team" 
            fill 
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {/* Subtle overlay for better blending */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#163300]/40 via-transparent to-transparent pointer-events-none" />
        </div>

      </div>

      {/* Bottom Section: The Form */}
      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 mt-16 lg:mt-20">
        <div className="bg-[#E2F6D5] rounded-3xl p-6 sm:p-10 shadow-2xl relative">
          
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#163300] tracking-tight">
              Enter Your Details
            </h3>
          </div>

          <form 
            id="contactForm" 
            onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              await handleSubmit(formData);
            }} 
            className="flex flex-col gap-5"
          >
            
            {/* Truck Type Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="truckType" className="text-sm font-bold text-[#163300] pl-1">
                Truck Type <span className="text-[#163300]">*</span>
              </label>
              <div className="relative">
                <input type="hidden" name="truckType" value={selectedTruck} />
                <button 
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={`w-full h-14 px-4 pr-12 rounded-xl bg-white border border-[#163300]/20 text-left font-medium flex items-center justify-between transition-colors focus:outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300] ${!selectedTruck ? "text-[#163300]/50" : "text-[#163300]"}`}
                >
                  {selectedTruck || "Select your equipment..."}
                  <ChevronDown className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#163300]/50 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
                </button>

                <div 
                  className={`fixed inset-0 z-40 ${isDropdownOpen ? "pointer-events-auto" : "pointer-events-none"}`} 
                  onClick={() => setIsDropdownOpen(false)}
                />
                <div className={`absolute z-50 top-[calc(100%+8px)] left-0 w-full bg-white border border-[#163300]/10 rounded-xl shadow-xl overflow-hidden py-2 transition-all duration-200 ease-out origin-top ${isDropdownOpen ? "opacity-100 scale-y-100 translate-y-0" : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"}`}>
                  {truckTypes.map((truck) => (
                    <button
                      key={truck}
                      type="button"
                      onClick={() => {
                        setSelectedTruck(truck);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-3 text-left font-medium hover:bg-[#E2F6D5] transition-colors flex items-center justify-between ${selectedTruck === truck ? "bg-[#E2F6D5]/50 text-[#163300]" : "text-[#163300]"}`}
                    >
                      {truck}
                      {selectedTruck === truck && <Check className="w-4 h-4 text-[#163300]" strokeWidth={3} />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Grid for Name and Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="fullName" className="text-sm font-bold text-[#163300] pl-1">
                  Full Name <span className="text-[#163300]">*</span>
                </label>
                <input 
                  type="text" 
                  id="fullName" 
                  name="fullName" 
                  required
                  placeholder="John Doe"
                  className="w-full h-14 px-4 rounded-xl bg-white border border-[#163300]/20 text-[#163300] placeholder:text-[#163300]/40 focus:outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300] transition-colors font-medium"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-sm font-bold text-[#163300] pl-1">
                  Phone Number <span className="text-[#163300]">*</span>
                </label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  required
                  placeholder="(555) 000-0000"
                  onInput={(e) => {
                    e.currentTarget.value = e.currentTarget.value.replace(/[^0-9\s()+-]/g, '');
                  }}
                  className="w-full h-14 px-4 rounded-xl bg-white border border-[#163300]/20 text-[#163300] placeholder:text-[#163300]/40 focus:outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300] transition-colors font-medium"
                />
              </div>
            </div>

            {/* Grid for MC and Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="mcNumber" className="text-sm font-bold text-[#163300] pl-1">
                  MC / DOT Number <span className="text-[#163300]">*</span>
                </label>
                <input 
                  type="tel" 
                  inputMode="numeric"
                  id="mcNumber" 
                  name="mcNumber" 
                  required
                  placeholder="1234567"
                  onInput={(e) => {
                    e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '');
                  }}
                  className="w-full h-14 px-4 rounded-xl bg-white border border-[#163300]/20 text-[#163300] placeholder:text-[#163300]/40 focus:outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300] transition-colors font-medium"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-bold text-[#163300] pl-1">
                  Email Address <span className="text-[#163300]/60 font-normal">(Optional)</span>
                </label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="john@example.com"
                  className="w-full h-14 px-4 rounded-xl bg-white border border-[#163300]/20 text-[#163300] placeholder:text-[#163300]/40 focus:outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300] transition-colors font-medium"
                />
              </div>
            </div>

            {/* Message Area */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-sm font-bold text-[#163300] pl-1">
                Message <span className="text-[#163300]/60 font-normal">(Optional)</span>
              </label>
              <textarea 
                id="message" 
                name="message" 
                rows={3}
                placeholder="Any specific lanes or requirements?"
                className="w-full p-4 rounded-xl bg-white border border-[#163300]/20 text-[#163300] placeholder:text-[#163300]/40 focus:outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300] transition-colors font-medium resize-none"
              />
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={isSubmitting}
              className="mt-2 w-full h-14 bg-[#163300] text-[#E2F6D5] font-extrabold text-lg rounded-full hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-90 disabled:cursor-wait"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-1">
                  Sending
                  <span className="flex items-center mt-2 gap-[3px] ml-1">
                    <span className="w-1.5 h-1.5 bg-[#E2F6D5] rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-[#E2F6D5] rounded-full animate-bounce delay-150"></span>
                    <span className="w-1.5 h-1.5 bg-[#E2F6D5] rounded-full animate-bounce delay-300"></span>
                  </span>
                </span>
              ) : (
                <>
                  Send Message
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
            <p className="text-center text-xs text-[#163300]/60 font-medium mt-1">
              Your information is secure and will never be shared.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
