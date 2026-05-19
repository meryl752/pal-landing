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
    <div className="w-[440px] bg-[#FDFDFD] rounded-[40px] p-2 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-black/[0.05] relative overflow-visible">
      
      {/* Upper Section: Sell/Send */}
      <div className="relative bg-white border border-black/[0.1] rounded-[32px] p-8 mb-1" ref={sendRef}>
        <label className="text-secondary/40 text-xs font-bold uppercase tracking-widest mb-4 block">You send</label>
        <div className="flex items-center justify-between h-[60px]">
          <div className="text-5xl font-medium text-secondary tracking-tighter w-full">
            <input 
              type="number"
              value={sendAmount}
              onChange={(e) => handleSendAmountChange(e.target.value)}
              onFocus={() => setIsSimulating(false)}
              placeholder="0"
              className="w-full text-5xl font-medium text-secondary tracking-tighter bg-transparent outline-none border-none p-0 focus:ring-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
          </div>
          
          {/* Custom Send Dropdown trigger */}
          <div 
            onClick={() => setSendDropdownOpen(!sendDropdownOpen)}
            className="flex items-center gap-2 bg-black/[0.03] py-2 px-4 rounded-full cursor-pointer hover:bg-black/[0.06] transition-colors shrink-0 ml-4 border border-black/[0.03]"
          >
            <img src={sendCurrency.icon} alt={sendCurrency.code} className="w-6 h-6 rounded-full object-cover shadow-sm" />
            <span className="font-bold text-secondary text-lg tracking-tight">{sendCurrency.code}</span>
            <ChevronDown className="w-4 h-4 text-secondary/40 transition-transform duration-200" style={{ transform: sendDropdownOpen ? "rotate(180deg)" : "rotate(0)" }} />
          </div>

          {/* Send Dropdown overlay */}
          <AnimatePresence>
            {sendDropdownOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-8 top-[90px] w-64 bg-white/95 backdrop-blur-md border border-black/[0.08] shadow-2xl rounded-2xl z-50 p-2 space-y-1"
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
        <p className="text-secondary/30 text-sm mt-4 font-medium tracking-tight">
          {sendAmount ? `≈ ${(parseFloat(sendAmount) * 0.73).toFixed(2)} USD` : "0 USD"}
        </p>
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
                <span className="text-sm font-medium text-secondary/60">1 {sendCurrency.code} =</span>
                <span className="text-sm font-bold text-secondary tracking-tight">
                  {currentRate} {receiveCurrency.code}
                </span>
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
                <span className="text-sm font-bold text-secondary tracking-tight">2 {sendCurrency.code}</span>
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
      <div className="bg-black/[0.03] backdrop-blur-sm rounded-[32px] pt-8 pb-3 px-3 mt-1" ref={receiveRef}>
        <div className="px-5">
          <label className="text-secondary/40 text-xs font-bold uppercase tracking-widest mb-4 block">They receive</label>
          <div className="flex items-center justify-between h-[50px] mb-10 relative">
            <div className="text-4xl font-medium text-secondary tracking-tighter w-full">
              <input 
                type="number"
                value={receiveAmount}
                onChange={(e) => handleReceiveAmountChange(e.target.value)}
                onFocus={() => setIsSimulating(false)}
                placeholder="0"
                className="w-full text-4xl font-medium text-secondary tracking-tighter bg-transparent outline-none border-none p-0 focus:ring-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>
            
            {/* Custom Receive Dropdown trigger */}
            <button 
              type="button"
              onClick={() => setReceiveDropdownOpen(!receiveDropdownOpen)}
              className="bg-black/[0.05] backdrop-blur-md text-secondary/80 py-3 px-6 rounded-full font-bold text-lg flex items-center gap-2 shrink-0 ml-4 shadow-none border border-black/[0.03] hover:bg-black/[0.08]"
            >
              <img src={receiveCurrency.icon} alt={receiveCurrency.code} className="w-5 h-5 rounded-full object-cover shadow-sm" />
              {receiveCurrency.code}
              <ChevronDown className="w-4 h-4 opacity-40 transition-transform duration-200" style={{ transform: receiveDropdownOpen ? "rotate(180deg)" : "rotate(0)" }} />
            </button>

            {/* Receive Dropdown overlay */}
            <AnimatePresence>
              {receiveDropdownOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 top-[55px] w-64 bg-white/95 backdrop-blur-md border border-black/[0.08] shadow-2xl rounded-2xl z-50 p-2 space-y-1"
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
        <button className="w-full bg-secondary text-white py-5 rounded-[32px] font-bold text-xl transition-all shadow-xl shadow-secondary/10 tracking-tight hover:scale-[1.01] active:scale-[0.99]">
          Get started
        </button>
      </div>

    </div>
  );
}
