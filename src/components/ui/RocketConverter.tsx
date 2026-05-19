"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Zap, Info } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const currencies = [
  { code: "CAD", name: "Canada", icon: "/canadian-maple-leaf-brands-solid-full.svg" },
  { code: "XOF", name: "WAEMU", icon: "/earth-africa-solid-full.svg" },
  { code: "NGN", name: "Nigeria", icon: "/earth-africa-solid-full.svg" },
  { code: "GHS", name: "Ghana", icon: "/earth-africa-solid-full.svg" },
];

const simulationData = [
  { send: "100", receive: "40,100", currency: "XOF" },
  { send: "250", receive: "100,250", currency: "XOF" },
  { send: "500", receive: "200,500", currency: "XOF" },
];

export default function RocketConverter() {
  const [amount, setAmount] = useState("100");
  const [simStep, setSimStep] = useState(0);

  // SIMULATION LOGIC
  useEffect(() => {
    const interval = setInterval(() => {
      setSimStep((prev) => {
        const next = (prev + 1) % simulationData.length;
        setAmount(simulationData[next].send);
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-[440px] bg-[#FDFDFD] rounded-[40px] p-2 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-black/[0.05] relative overflow-hidden">
      
      {/* Upper Section: Sell/Send */}
      <div className="relative bg-white border border-black/[0.1] rounded-[32px] p-8 mb-1">
        <label className="text-secondary/40 text-xs font-bold uppercase tracking-widest mb-4 block">You send</label>
        <div className="flex items-center justify-between h-[60px]">
          <div className="text-5xl font-medium text-secondary tracking-tighter w-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={amount}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="block"
              >
                {amount}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="flex items-center gap-2 bg-black/[0.03] py-2 px-4 rounded-full cursor-pointer hover:bg-black/[0.06] transition-colors shrink-0 ml-4">
            <div className="w-6 h-6 relative brightness-0">
               <Image src={currencies[0].icon} alt="CAD" fill className="object-contain" />
            </div>
            <span className="font-bold text-secondary text-lg tracking-tight">CAD</span>
            <ChevronDown className="w-4 h-4 text-secondary/40" />
          </div>
        </div>
        <p className="text-secondary/30 text-sm mt-4 font-medium tracking-tight">0 $US</p>
      </div>

      {/* TRANSACTION INFO BREAKDOWN */}
      <div className="relative px-8 py-6 my-[-16px] z-10">
        <div className="absolute left-12 top-0 bottom-0 w-[2px] border-l-2 border-dotted border-black/[0.08]" />
        
        <div className="flex flex-col gap-5 relative">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-black/[0.03] flex items-center justify-center z-10">
              <span className="text-[10px] font-black text-secondary/40">1</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] font-bold text-secondary/30 uppercase tracking-wider">Exchange Rate</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-sm font-medium text-secondary/60">1 CAD =</span>
                <span className="text-sm font-bold text-secondary tracking-tight">401 XOF</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-black/[0.03] flex items-center justify-center z-10">
              <Info className="w-3.5 h-3.5 text-secondary/40" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] font-bold text-secondary/30 uppercase tracking-wider">Our Fee</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-sm font-bold text-secondary tracking-tight">2 CAD</span>
                <span className="text-[11px] font-medium text-secondary/40">(Fixed)</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-black/[0.03] flex items-center justify-center z-10">
              <Zap className="w-3.5 h-3.5 text-primary fill-current" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] font-bold text-secondary/30 uppercase tracking-wider">Delivery Speed</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-sm font-black text-primary tracking-tight">Instantly</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Section: Receive */}
      <div className="bg-black/[0.03] backdrop-blur-sm rounded-[32px] pt-8 pb-3 px-3 mt-1">
        <div className="px-5">
          <label className="text-secondary/40 text-xs font-bold uppercase tracking-widest mb-4 block">They receive</label>
          <div className="flex items-center justify-between h-[50px] mb-10">
            <div className="text-4xl font-medium text-secondary tracking-tighter w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={simulationData[simStep].receive}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="block"
                >
                  {simulationData[simStep].receive}
                </motion.span>
              </AnimatePresence>
            </div>
            <button className="bg-black/[0.05] backdrop-blur-md text-secondary/80 py-3 px-6 rounded-full font-bold text-lg flex items-center gap-2 shrink-0 ml-4 shadow-none border-none">
              {simulationData[simStep].currency}
              <ChevronDown className="w-4 h-4 opacity-40" />
            </button>
          </div>
        </div>

        {/* Main Action Button - WIDER AND MORE ROUNDED */}
        <button className="w-full bg-secondary text-white py-5 rounded-[32px] font-bold text-xl transition-all shadow-xl shadow-secondary/10 tracking-tight">
          Get started
        </button>
      </div>

    </div>
  );
}
