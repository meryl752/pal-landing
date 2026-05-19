"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import RocketConverter from "@/components/ui/RocketConverter";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-48 pb-32 overflow-hidden flex items-center justify-center bg-[#E1F2E9]">
      {/* Background Decorative */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#E1F2E9]" />
        <div className="absolute top-[-5%] right-[-5%] w-[80%] h-[80%] bg-white blur-[120px] rounded-full opacity-60" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[60%] h-[60%] bg-[#006B42]/15 blur-[100px] rounded-full opacity-60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-tr from-[#006B42]/5 via-transparent to-white/20 pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23006B42' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start"
          >
            <div className="w-full">
              <TextGenerateEffect 
                words="Send money from Canada to Africa with ease"
                className="text-5xl md:text-[80px] font-extralight tracking-tight text-secondary leading-[1.05] mb-8"
                highlightWords={["Canada", "Africa"]}
              />

              <p className="text-xl md:text-2xl text-secondary/60 leading-relaxed mb-10 max-w-xl font-medium">
                Fast, secure, and transparent transfers. Track your
                transactions in real-time.
              </p>
            </div>

            {/* DOWNLOAD BUTTONS */}
            <div className="flex flex-wrap gap-4 mb-12">
              <button 
                className="flex items-center gap-4 bg-secondary text-white px-7 py-2.5 rounded-none font-semibold shadow-2xl shadow-secondary/20 cursor-pointer"
              >
                <div className="w-5 h-5 relative brightness-0 invert">
                  <Image src="/apple-stroke-rounded.svg" alt="App Store" fill className="object-contain" />
                </div>
                <div className="flex flex-col items-start leading-none">
                  <span className="text-[9px] opacity-60 font-bold uppercase tracking-widest">Download on</span>
                  <span className="text-[12px] font-black tracking-tight">App Store</span>
                </div>
              </button>
              
              <button 
                className="flex items-center gap-4 bg-white/70 backdrop-blur-md text-secondary border border-black/5 px-7 py-2.5 rounded-none font-semibold cursor-pointer shadow-xl shadow-black/5"
              >
                <div className="w-5 h-5 relative">
                  <Image src="/google-play-brands-solid-full.svg" alt="Google Play" fill className="object-contain" />
                </div>
                <div className="flex flex-col items-start leading-none">
                  <span className="text-[9px] opacity-60 font-bold uppercase tracking-widest">Get it on</span>
                  <span className="text-[12px] font-black tracking-tight">Google Play</span>
                </div>
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-6 pt-6 border-t border-black/5 w-fit">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -4, scale: 1.1 }}
                    className="w-12 h-12 rounded-full border-4 border-white bg-white overflow-hidden shadow-sm relative z-0 hover:z-10 transition-all duration-300"
                  >
                    <img
                      src={`https://i.pravatar.cc/150?u=${i + 40}`}
                      alt="User"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1 text-primary">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-sm font-bold text-secondary tracking-tight">
                  <span className="text-primary font-black">+10,000</span> users trust us
                </p>
              </div>
            </div>
          </motion.div>

          <div className="relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative"
            >
              <motion.div 
                initial={{ opacity: 0, rotate: 0, x: 0 }}
                animate={{ opacity: 0.4, rotate: -6, x: -40, y: 10 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute inset-0 z-0 pointer-events-none scale-100 origin-center"
              >
                <RocketConverter />
              </motion.div>
              
              <div className="relative z-10">
                <RocketConverter />
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
