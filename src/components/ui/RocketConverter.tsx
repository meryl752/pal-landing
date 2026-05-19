"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Zap, Info, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const sendCurrencies = [
  { code: "CAD", name: "Canada", icon: "https://hatscripts.github.io/circle-flags/flags/ca.svg" },
  { code: "USD", name: "United States", icon: "https://hatscripts.github.io/circle-flags/flags/us.svg" },
  { code: "EUR", name: "Europe", icon: "https://hatscripts.github.io/circle-flags/flags/eu.svg" },
  { code: "GBP", name: "United Kingdom", icon: "https://hatscripts.github.io/circle-flags/flags/gb.svg" },
];

const receiveCurrencies = [
  { code: "XOF", name: "CFA Franc (UEMOA)", icon: "https://hatscripts.github.io/circle-flags/flags/sn.svg" },
  { code: "NGN", name: "Nigerian Naira", icon: "https://hatscripts.github.io/circle-flags/flags/ng.svg" },
  { code: "GHS", name: "Ghanaian Cedi", icon: "https://hatscripts.github.io/circle-flags/flags/gh.svg" },
  { code: "CNY", name: "Chinese Yuan", icon: "https://hatscripts.github.io/circle-flags/flags/cn.svg" },
];

const rates: Record<string, Record<string, number>> = {
  CAD: { XOF: 446.50, NGN: 950.00, GHS: 9.50, CNY: 5.30 },
  USD: { XOF: 608.20, NGN: 1450.00, GHS: 14.20, CNY: 7.20 },
  EUR: { XOF: 655.96, NGN: 1620.00, GHS: 15.80, CNY: 7.80 },
  GBP: { XOF: 772.10, NGN: 1910.00, GHS: 18.50, CNY: 9.10 },
};

export default function RocketConverter() {
  const [sendAmount, setSendAmount] = useState("100");
  const [receiveAmount, setReceiveAmount] = useState("44650");
  
  const [sendCurrency, setSendCurrency] = useState(sendCurrencies[0]);
  const [receiveCurrency, setReceiveCurrency] = useState(receiveCurrencies[0]);

  const [sendDropdownOpen, setSendDropdownOpen] = useState(false);
  const [receiveDropdownOpen, setReceiveDropdownOpen] = useState(false);

  const [isSimulating, setIsSimulating] = useState(true);
  const simulationStep = useRef(0);

  const sendRef = useRef<HTMLDivElement>(null);
  const receiveRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sendRef.current && !sendRef.current.contains(event.target as Node)) {
        setSendDropdownOpen(false);
      }
      if (receiveRef.current && !receiveRef.current.contains(event.target as Node)) {
        setReceiveDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Exchange rate logic
  const currentRate = rates[sendCurrency.code][receiveCurrency.code];

  // Auto-simulation at launch
  useEffect(() => {
    if (!isSimulating) return;

    const simulationAmounts = ["100", "250", "500", "1000"];

    const interval = setInterval(() => {
      simulationStep.current = (simulationStep.current + 1) % simulationAmounts.length;
      const nextSend = simulationAmounts[simulationStep.current];
      setSendAmount(nextSend);
      const calculated = Math.round(parseFloat(nextSend) * currentRate);
      setReceiveAmount(calculated.toString());
    }, 4000);

    return () => clearInterval(interval);
  }, [isSimulating, currentRate]);

  // Recalculate when sendAmount or currencies change
  const handleSendAmountChange = (val: string) => {
    setIsSimulating(false);
    setSendAmount(val);
    if (!val || isNaN(parseFloat(val))) {
      setReceiveAmount("");
      return;
    }
    const calculated = parseFloat(val) * currentRate;
    setReceiveAmount(calculated % 1 === 0 ? calculated.toString() : calculated.toFixed(2));
  };

  const handleReceiveAmountChange = (val: string) => {
    setIsSimulating(false);
    setReceiveAmount(val);
    if (!val || isNaN(parseFloat(val))) {
      setSendAmount("");
      return;
    }
    const calculated = parseFloat(val) / currentRate;
    setSendAmount(calculated % 1 === 0 ? calculated.toString() : calculated.toFixed(2));
  };

  const selectSendCurrency = (curr: typeof sendCurrencies[0]) => {
    setIsSimulating(false);
    setSendCurrency(curr);
    setSendDropdownOpen(false);
    if (sendAmount) {
      const calculated = parseFloat(sendAmount) * rates[curr.code][receiveCurrency.code];
      setReceiveAmount(calculated % 1 === 0 ? calculated.toString() : calculated.toFixed(2));
    }
  };

  const selectReceiveCurrency = (curr: typeof receiveCurrencies[0]) => {
    setIsSimulating(false);
    setReceiveCurrency(curr);
    setReceiveDropdownOpen(false);
    if (sendAmount) {
      const calculated = parseFloat(sendAmount) * rates[sendCurrency.code][curr.code];
      setReceiveAmount(calculated % 1 === 0 ? calculated.toString() : calculated.toFixed(2));
    }
  };

  return (
    <div className="w-full max-w-[400px] md:w-[440px] bg-white rounded-[32px] p-3 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.06)] border border-black/[0.04] relative overflow-visible">
      
      {/* Upper Section: Sell/Send */}
      <div className="relative bg-slate-50/70 border border-slate-100 rounded-[24px] p-6 mb-2" ref={sendRef}>
        <label className="text-secondary/40 text-[10px] font-black uppercase tracking-widest mb-3 block">You send</label>
        <div className="flex items-center justify-between h-[50px]">
          <div className="text-3xl font-black text-secondary tracking-tight w-full">
            <input 
              type="number"
              value={sendAmount}
              onChange={(e) => handleSendAmountChange(e.target.value)}
              onFocus={() => setIsSimulating(false)}
              placeholder="0"
              className="w-full text-3xl font-black text-secondary tracking-tight bg-transparent outline-none border-none p-0 focus:ring-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
          </div>
          
          {/* Custom Send Dropdown trigger */}
          <div 
            onClick={() => setSendDropdownOpen(!sendDropdownOpen)}
            className="flex items-center gap-2 bg-white border border-slate-200/60 py-1.5 px-3.5 rounded-full cursor-pointer hover:bg-slate-50 transition-colors shrink-0 ml-4 shadow-sm"
          >
            <img src={sendCurrency.icon} alt={sendCurrency.code} className="w-5 h-5 rounded-full object-cover shadow-sm" />
            <span className="font-black text-secondary text-sm tracking-tight">{sendCurrency.code}</span>
            <ChevronDown className="w-3.5 h-3.5 text-secondary/40 transition-transform duration-200" style={{ transform: sendDropdownOpen ? "rotate(180deg)" : "rotate(0)" }} />
          </div>

          {/* Send Dropdown overlay */}
          <AnimatePresence>
            {sendDropdownOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-6 top-[75px] w-64 bg-white/95 backdrop-blur-md border border-black/[0.08] shadow-2xl rounded-2xl z-50 p-2 space-y-1"
              >
                {sendCurrencies.map((curr) => (
                  <div 
                    key={curr.code}
                    onClick={() => selectSendCurrency(curr)}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors text-sm font-semibold",
                      sendCurrency.code === curr.code ? "bg-primary/5 text-primary" : "text-secondary hover:bg-black/[0.02]"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <img src={curr.icon} alt={curr.code} className="w-5 h-5 rounded-full object-cover" />
                      <div className="flex flex-col items-start leading-none">
                        <span>{curr.code}</span>
                        <span className="text-[10px] text-secondary/40 font-bold mt-0.5">{curr.name}</span>
                      </div>
                    </div>
                    {sendCurrency.code === curr.code && <Check className="w-4 h-4 text-primary" />}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="text-secondary/30 text-xs mt-3 font-bold tracking-tight">
          {sendAmount ? `≈ ${(parseFloat(sendAmount) * 0.73).toFixed(2)} USD` : "0 USD"}
        </p>
      </div>

      {/* Simplified Live Rate Badge Pill */}
      <div className="flex justify-center -my-4 relative z-20">
        <div className="bg-[#E1F2E9] text-[#006B42] border border-[#006B42]/10 text-[9px] font-black uppercase tracking-widest py-1.5 px-4 rounded-full shadow-sm flex items-center gap-1.5">
          <Zap className="w-3 h-3 fill-current animate-pulse" />
          <span>1 {sendCurrency.code} = {currentRate} {receiveCurrency.code} • Fee: 0 {sendCurrency.code}</span>
        </div>
      </div>

      {/* Lower Section: Receive */}
      <div className="bg-slate-50/70 border border-slate-100 rounded-[24px] p-6 mt-2 relative" ref={receiveRef}>
        <label className="text-secondary/40 text-[10px] font-black uppercase tracking-widest mb-3 block">They receive</label>
        <div className="flex items-center justify-between h-[50px] relative">
          <div className="text-3xl font-black text-secondary tracking-tight w-full">
            <input 
              type="number"
              value={receiveAmount}
              onChange={(e) => handleReceiveAmountChange(e.target.value)}
              onFocus={() => setIsSimulating(false)}
              placeholder="0"
              className="w-full text-3xl font-black text-secondary tracking-tight bg-transparent outline-none border-none p-0 focus:ring-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
          </div>
          
          {/* Custom Receive Dropdown trigger */}
          <button 
            type="button"
            onClick={() => setReceiveDropdownOpen(!receiveDropdownOpen)}
            className="flex items-center gap-2 bg-white border border-slate-200/60 py-1.5 px-3.5 rounded-full cursor-pointer hover:bg-slate-50 transition-colors shrink-0 ml-4 shadow-sm font-black text-secondary text-sm tracking-tight"
          >
            <img src={receiveCurrency.icon} alt={receiveCurrency.code} className="w-5 h-5 rounded-full object-cover shadow-sm" />
            {receiveCurrency.code}
            <ChevronDown className="w-3.5 h-3.5 opacity-40 transition-transform duration-200" style={{ transform: receiveDropdownOpen ? "rotate(180deg)" : "rotate(0)" }} />
          </button>

          {/* Receive Dropdown overlay */}
          <AnimatePresence>
            {receiveDropdownOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 top-[50px] w-64 bg-white/95 backdrop-blur-md border border-black/[0.08] shadow-2xl rounded-2xl z-50 p-2 space-y-1"
              >
                {receiveCurrencies.map((curr) => (
                  <div 
                    key={curr.code}
                    onClick={() => selectReceiveCurrency(curr)}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors text-sm font-semibold text-left",
                      receiveCurrency.code === curr.code ? "bg-primary/5 text-primary" : "text-secondary hover:bg-black/[0.02]"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <img src={curr.icon} alt={curr.code} className="w-5 h-5 rounded-full object-cover" />
                      <div className="flex flex-col items-start leading-none">
                        <span>{curr.code}</span>
                        <span className="text-[10px] text-secondary/40 font-bold mt-0.5">{curr.name}</span>
                      </div>
                    </div>
                    {receiveCurrency.code === curr.code && <Check className="w-4 h-4 text-primary" />}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Main Action Button */}
      <button className="w-full bg-secondary text-white py-4 mt-3 rounded-[20px] font-black text-base transition-all shadow-xl shadow-secondary/10 hover:scale-[1.01] active:scale-[0.99]">
        Get started
      </button>
    </div>
  );
}
