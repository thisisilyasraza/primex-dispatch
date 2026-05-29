"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "Do you have any contracts?",
    answer: "No. We don't have any contracts. You are free to work with us or leave anytime you want."
  },
  {
    question: "Do you work with new MC?",
    answer: "Yes we work with new MC. We will get you loads from day one and make sure your truck stays moving from the very start."
  },
  {
    question: "Are you available on weekends?",
    answer: "Yes our support team is available 7 days a week. You can reach us whenever you need us and we will always be there for you."
  },
  {
    question: "Will I have a dedicated dispatcher?",
    answer: "Yes. You will have one dedicated dispatcher assigned to your truck from day one."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#FFFFFF] py-24 px-6 sm:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <h2 className="text-5xl md:text-6xl font-black text-[#0E0F0C] tracking-tighter mb-12 uppercase">
          FAQS
        </h2>
        
        {/* FAQ List */}
        <div className="flex flex-col border-t border-black/10">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div key={index} className="border-b border-black/10">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full py-6 sm:py-8 flex items-center justify-between text-left focus:outline-none group cursor-pointer"
                >
                  <span className="text-lg sm:text-xl font-bold text-[#163300] group-hover:opacity-80 transition-opacity pr-8">
                    {faq.question}
                  </span>
                  <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center transition-colors duration-300 ${isOpen ? 'bg-[#163300] text-[#E2F6D5]' : 'bg-[#163300]/5 text-[#0E0F0C] group-hover:bg-[#163300]/10'}`}>
                    <motion.div
                      initial={false}
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </motion.div>
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 sm:pb-8 pr-12">
                        <p className="text-[#0E0F0C]/70 text-base sm:text-lg font-medium leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
