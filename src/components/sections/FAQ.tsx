"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "How do I send money from Canada?",
    answer: "Simply create a PAL account, verify your identity, add funds via Interac e-Transfer or card, then choose your recipient and the amount to send."
  },
  {
    question: "Which countries can I send money to?",
    answer: "We currently cover over 50 countries in Africa, including Nigeria, Ghana, Senegal, Côte d'Ivoire, Cameroon, and many more."
  },
  {
    question: "Are there fees for sending money?",
    answer: "PAL offers very competitive exchange rates and minimal transfer fees, often much lower than those of traditional banks."
  },
  {
    question: "How long does a transfer take?",
    answer: "Most of our transfers are instant or take less than 15 minutes to reach the recipient's bank account or mobile money wallet."
  },
  {
    question: "Is my personal information secure?",
    answer: "Yes, we use bank-level encryption and follow strict regulatory guidelines to ensure your data and funds are always protected."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-48 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-16 lg:gap-24">
          
          {/* Left Column: Title */}
          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-extralight text-secondary tracking-tight leading-tight mb-6">
                Common <br />
                questions.
              </h2>
              <p className="text-lg text-secondary/40 font-medium max-w-sm leading-relaxed">
                Everything you need to know about our services, security, and global transfer network.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Accordion */}
          <div className="flex flex-col border-t border-black/10">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="border-b border-black/10"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between py-8 md:py-10 text-left group"
                >
                  <span className={cn(
                    "text-lg md:text-xl font-bold tracking-tight transition-all duration-300",
                    openIndex === index ? "text-primary" : "text-secondary group-hover:text-secondary/60"
                  )}>
                    {faq.question}
                  </span>
                  <motion.div 
                    animate={{ rotate: openIndex === index ? 45 : 0 }}
                    className={cn(
                      "shrink-0 ml-8 transition-colors duration-300",
                      openIndex === index ? "text-primary" : "text-secondary/20"
                    )}
                  >
                    <Plus className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pr-12">
                        <p className="text-base md:text-lg leading-relaxed text-secondary/50 font-medium max-w-2xl">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
