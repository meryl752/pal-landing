"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export default function Testimonials() {
  // Rotate Charly Alain's three testimonials dynamically
  const charlyQuotes = [
    "It's very reliable and I really liked it. The only thing I'm waiting for is the ability to create a payment link.",
    "Nothing to say! It’s next-level perfection! Fast transactions and a simple, easy-to-navigate interface.",
    "This transfer app is very useful. We pay our suppliers directly almost everywhere, It's Good ."
  ];
  const [charlyIndex, setCharlyIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCharlyIndex((prev) => (prev + 1) % charlyQuotes.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-20 relative z-20">
        <div className="text-center space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-[80px] font-extralight tracking-tight text-secondary leading-none"
          >
            We have the proof.
          </motion.h2>
          <p className="text-secondary/40 font-bold uppercase tracking-[0.2em] text-xs">
            Join over 50,000 businesses and individuals using PAL
          </p>
        </div>
      </div>

      {/* Bento Grid Layout - 4 Columns */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        
        {/* Card 1: Stat (Green) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-1 md:col-span-1 bg-[#e2f3d6] text-[#1c441b] rounded-[32px] p-8 flex flex-col justify-between h-[360px] cursor-pointer group hover:scale-[1.01] transition-transform duration-300"
        >
          <div>
            <h3 className="text-5xl font-black tracking-tight mb-2">10 000+</h3>
            <p className="text-base font-semibold leading-snug opacity-90 max-w-[200px]">
              heures sauvées chaque année sur les transferts
            </p>
          </div>
          <div className="flex justify-between items-end">
            <span className="font-black text-sm uppercase tracking-wider">Cushman & Wakefield</span>
            <div className="bg-[#1c441b] text-[#e2f3d6] p-2 rounded-full transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </motion.div>

        {/* Card 2: Quote (Blue) - Jean Luc Gbra */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-1 md:col-span-1 bg-[#d2e5f5] text-[#183c5c] rounded-[32px] p-8 flex flex-col justify-between h-[360px] cursor-pointer group hover:scale-[1.01] transition-transform duration-300"
        >
          <div>
            <p className="text-sm md:text-base font-semibold leading-snug tracking-tight mb-4 opacity-90">
              "I just made a transfer to Wema Bank Nigeria. The process was fast and very smooth."
            </p>
          </div>
          <div className="flex justify-between items-end">
            <div>
              <span className="text-[10px] font-black text-[#183c5c]/40 uppercase tracking-widest block leading-none mb-1">CEO, Wema Group</span>
              <span className="text-lg font-black tracking-tight leading-none">Jean Luc Gbra</span>
            </div>
            <div className="text-[#183c5c] opacity-60 transform group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </motion.div>

        {/* Card 3: Photo Testimonial (Evrard Egbohou - White) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-2 md:col-span-2 bg-[#f9fafb] border border-black/[0.04] rounded-[32px] p-8 flex flex-col md:flex-row gap-6 h-auto md:h-[360px] cursor-pointer hover:scale-[1.01] transition-transform duration-300 justify-between"
        >
          <div className="w-full md:w-[45%] h-56 md:h-full relative rounded-2xl overflow-hidden shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80" 
              alt="Evrard Egbohou"
              className="w-full h-full object-cover"
            />
            {/* Dark banner badge */}
            <div className="absolute bottom-4 left-4 right-4 bg-[#0a0f1d]/90 backdrop-blur-sm p-3 rounded-xl text-white">
              <p className="text-xs font-black">Evrard Egbohou</p>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">ShopAfrica Founder</p>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between py-2">
            <p className="text-slate-700 font-medium leading-relaxed text-sm md:text-base">
              "It's a great app, especially for traders doing business in Nigeria. I highly recommend it. It's cool."
            </p>
            <div className="flex items-center gap-2 pt-4 self-end">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Partenaire</span>
              <img src="https://logo.clearbit.com/shopify.com" className="h-6 w-auto object-contain filter grayscale opacity-75" alt="Shopify" />
            </div>
          </div>
        </motion.div>

        {/* Card 4: Photo Testimonial (Léonie Tchomgoue - Soft Purple/Grey) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 md:col-span-2 bg-[#e6eaf3] text-[#1b3252] rounded-[32px] p-8 flex flex-col md:flex-row gap-6 h-auto md:h-[360px] cursor-pointer hover:scale-[1.01] transition-transform duration-300 justify-between"
        >
          <div className="w-full md:w-[45%] h-56 md:h-full relative rounded-2xl overflow-hidden shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80" 
              alt="Léonie Tchomgoue"
              className="w-full h-full object-cover"
            />
            {/* Dark banner badge */}
            <div className="absolute bottom-4 left-4 right-4 bg-[#0a0f1d]/90 backdrop-blur-sm p-3 rounded-xl text-white">
              <p className="text-xs font-black">Léonie Tchomgoue</p>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">GlobalTrade Director</p>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between py-2">
            <p className="text-[#1b3252] font-medium leading-relaxed text-sm md:text-base">
              "We used to walk for miles just to send money, but with Pal, you can do it all from home!"
            </p>
            <div className="flex items-center gap-2 pt-4 self-end">
              <span className="text-[#1b3252]/40 text-xs font-bold uppercase tracking-wider">Technologie</span>
              <img src="https://logo.clearbit.com/stripe.com" className="h-6 w-auto object-contain filter grayscale opacity-75" alt="Stripe" />
            </div>
          </div>
        </motion.div>

        {/* Card 5: Stat (Pink) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-1 md:col-span-1 bg-[#fceaf0] text-[#591a32] rounded-[32px] p-8 flex flex-col justify-between h-[360px] cursor-pointer group hover:scale-[1.01] transition-transform duration-300"
        >
          <div>
            <h3 className="text-5xl font-black tracking-tight mb-2">60%</h3>
            <p className="text-base font-semibold leading-snug opacity-90 max-w-[200px]">
              de réduction sur les frais de transaction comparé aux banques traditionnelles
            </p>
          </div>
          <div className="flex justify-between items-end">
            <span className="font-black text-sm uppercase tracking-wider">InvestPlus</span>
            <div className="bg-[#591a32] text-[#fceaf0] p-2 rounded-full transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </motion.div>

        {/* Card 6: Stat (Yellow) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-1 md:col-span-1 bg-[#fff6be] text-[#403611] rounded-[32px] p-8 flex flex-col justify-between h-[360px] cursor-pointer group hover:scale-[1.01] transition-transform duration-300"
        >
          <div>
            <h3 className="text-5xl font-black tracking-tight mb-2">7 500</h3>
            <p className="text-base font-semibold leading-snug opacity-90 max-w-[200px]">
              transferts instantanés initiés avec succès chaque jour
            </p>
          </div>
          <div className="flex justify-between items-end">
            <span className="font-black text-sm uppercase tracking-wider">AfroVentures</span>
            <div className="bg-[#403611] text-[#fff6be] p-2 rounded-full transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </motion.div>

        {/* Card 7: Stat (Light Blue) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-1 md:col-span-1 bg-[#dcecfc] text-[#1b3252] rounded-[32px] p-8 flex flex-col justify-between h-[360px] cursor-pointer group hover:scale-[1.01] transition-transform duration-300"
        >
          <div>
            <h3 className="text-5xl font-black tracking-tight mb-2">3x</h3>
            <p className="text-base font-semibold leading-snug opacity-90 max-w-[200px]">
              plus rapide que les services classiques pour créditer les wallets
            </p>
          </div>
          <div className="flex justify-between items-end">
            <span className="font-black text-sm uppercase tracking-wider">DevStudio</span>
            <div className="bg-[#1b3252] text-[#dcecfc] p-2 rounded-full transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </motion.div>

        {/* Card 8: Stat (Light Green/Yellow) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-1 md:col-span-1 bg-[#eaf6db] text-[#2e4a1a] rounded-[32px] p-8 flex flex-col justify-between h-[360px] cursor-pointer group hover:scale-[1.01] transition-transform duration-300"
        >
          <div>
            <h3 className="text-4xl font-black tracking-tight mb-2 leading-none">Zéro</h3>
            <h3 className="text-4xl font-black tracking-tight mb-2 leading-none">délai</h3>
            <p className="text-base font-semibold leading-snug opacity-95 max-w-[200px] mt-2">
              sur le règlement des factures de nos fournisseurs locaux
            </p>
          </div>
          <div className="flex justify-between items-end">
            <span className="font-black text-sm uppercase tracking-wider">InvestWest</span>
            <div className="bg-[#2e4a1a] text-[#eaf6db] p-2 rounded-full transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </motion.div>

        {/* Card 9: Photo Testimonial (Charly Alain - White with rotating testimonials) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-2 md:col-span-2 bg-[#f9fafb] border border-black/[0.04] rounded-[32px] p-8 flex flex-col md:flex-row gap-6 h-auto md:h-[360px] cursor-pointer hover:scale-[1.01] transition-transform duration-300 justify-between overflow-hidden"
        >
          <div className="w-full md:w-[45%] h-56 md:h-full relative rounded-2xl overflow-hidden shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80" 
              alt="Charly Alain"
              className="w-full h-full object-cover"
            />
            {/* Dark banner badge */}
            <div className="absolute bottom-4 left-4 right-4 bg-[#0a0f1d]/90 backdrop-blur-sm p-3 rounded-xl text-white">
              <p className="text-xs font-black">Charly Alain</p>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">TechCorp CTO</p>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between py-2 min-h-[140px] md:min-h-0">
            <div className="flex-1 flex items-center">
              <AnimatePresence mode="wait">
                <motion.p 
                  key={charlyIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="text-slate-700 font-medium leading-relaxed text-sm md:text-base italic"
                >
                  "{charlyQuotes[charlyIndex]}"
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="flex justify-between items-center pt-4 self-stretch border-t border-slate-100 mt-2">
              <div className="flex gap-1.5">
                {charlyQuotes.map((_, i) => (
                  <span 
                    key={i} 
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === charlyIndex ? "bg-primary w-3" : "bg-slate-200"}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2 self-end">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Intégration</span>
                <img src="https://logo.clearbit.com/github.com" className="h-6 w-auto object-contain filter grayscale opacity-75" alt="GitHub" />
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
