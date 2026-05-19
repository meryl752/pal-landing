"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { 
  Shield, 
  Fingerprint, 
  CheckCircle2, 
  TrendingUp, 
  Wallet, 
  ArrowUpRight, 
  PieChart, 
  Lock, 
  RefreshCw, 
  Globe, 
  Send,
  ArrowRight,
  ChevronRight,
  TrendingDown
} from "lucide-react";

// Interactive iPhone mockup component rendered inside each feature card
const InteractivePhone = ({ index }: { index: number }) => {
  // Screen 1 (Transfers) animation states
  const [transferStep, setTransferStep] = useState(0);
  
  // Screen 4 (Rates) rate fluctuation
  const [rate, setRate] = useState(655.96);

  useEffect(() => {
    if (index === 1) {
      const interval = setInterval(() => {
        setTransferStep((prev) => (prev + 1) % 3);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [index]);

  useEffect(() => {
    if (index === 4) {
      const interval = setInterval(() => {
        setRate((prev) => +(prev + (Math.random() * 0.3 - 0.15)).toFixed(2));
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [index]);

  // Screen 1: Instant transfers to Africa
  const renderTransferScreen = () => {
    return (
      <div className="flex flex-col h-full bg-slate-50 text-slate-800 font-sans p-4 justify-between">
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-slate-100">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[11px] font-black tracking-tight text-secondary">PAL Send</span>
          </div>
          <span className="text-[8px] bg-primary/10 text-primary border border-primary/20 px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider">Instantané</span>
        </div>

        <AnimatePresence mode="wait">
          {transferStep === 0 && (
            <motion.div 
              key="step-input"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="flex-1 flex flex-col justify-center space-y-4 py-2"
            >
              {/* Source Card */}
              <div className="bg-slate-100/60 backdrop-blur-sm p-4 rounded-2xl border border-slate-200/60 space-y-1.5 transition-all hover:border-slate-300/60">
                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Depuis votre compte</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-black text-slate-800">1 000 CAD</span>
                  <div className="flex items-center gap-1.5 bg-slate-100 p-1 px-2 rounded-full border border-slate-200/50">
                    <img src="https://hatscripts.github.io/circle-flags/flags/ca.svg" className="w-4 h-4 rounded-full shadow-sm" />
                    <span className="text-[9px] font-black text-slate-600">CAD</span>
                  </div>
                </div>
              </div>

              {/* Pulsing Intersecting Line & Arrow */}
              <div className="flex justify-center -my-2 relative">
                <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-slate-100 to-transparent -translate-y-1/2" />
                <div className="bg-primary text-white p-2 rounded-full relative z-10 border border-white/30">
                  <ArrowRight className="w-4 h-4 text-white rotate-90" />
                </div>
              </div>

              {/* Destination Card */}
              <div className="bg-slate-100/60 backdrop-blur-sm p-4 rounded-2xl border border-slate-200/60 space-y-1.5 transition-all hover:border-slate-300/60">
                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Vers le destinataire</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-black text-primary">439 500 XOF</span>
                  <div className="flex items-center gap-1.5 bg-primary/5 p-1 px-2 rounded-full border border-primary/10">
                    <img src="https://hatscripts.github.io/circle-flags/flags/sn.svg" className="w-4 h-4 rounded-full shadow-sm" />
                    <span className="text-[9px] font-black text-primary">XOF</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[9px] text-slate-400 font-bold bg-slate-200/40 py-1.5 rounded-full border border-slate-200/40">
                <span>1 CAD = 439.5 XOF</span>
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <span className="text-emerald-500">Zéro frais cachés</span>
              </div>
            </motion.div>
          )}

          {transferStep === 1 && (
            <motion.div 
              key="step-sending"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="flex-1 flex flex-col items-center justify-center space-y-4 py-2"
            >
              <div className="relative flex items-center justify-center">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                  className="w-20 h-20 border-4 border-slate-100 border-t-primary rounded-full shadow-inner"
                />
                <Send className="w-7 h-7 text-primary absolute animate-pulse" />
              </div>
              <div className="text-center space-y-1.5">
                <p className="text-sm font-black text-slate-800">Transfert en cours...</p>
                <p className="text-[10px] text-slate-400 bg-slate-100 px-3 py-1 rounded-full inline-block font-bold">
                  Règlement immédiat via Orange Money
                </p>
              </div>
            </motion.div>
          )}

          {transferStep === 2 && (
            <motion.div 
              key="step-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center space-y-4 py-2"
            >
              {/* Checkmark bubble */}
              <div className="bg-emerald-500 p-3.5 rounded-full text-white relative">
                <CheckCircle2 className="w-9 h-9" />
                <span className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-25" />
              </div>

              {/* Transaction Receipt Card */}
              <div className="bg-slate-100/60 p-4 rounded-2xl border border-slate-200/60 w-full space-y-3">
                <div className="text-center space-y-1">
                  <p className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">Envoi Terminé</p>
                  <h4 className="text-xl font-black text-slate-800">439 500 XOF</h4>
                </div>

                <div className="border-t border-dashed border-slate-200 my-2" />

                <div className="space-y-1.5 text-[9px] font-bold text-slate-600">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Bénéficiaire</span>
                    <span className="text-slate-800">Fatou Diop</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Mode d'envoi</span>
                    <span className="text-slate-800 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500" /> Orange Money
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Temps d'exécution</span>
                    <span className="text-emerald-500 uppercase tracking-wider font-black">2 Secondes</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer actions */}
        <div className="bg-primary text-white text-center py-3 rounded-xl text-[10px] font-black tracking-widest uppercase cursor-pointer hover:bg-primary-dark transition-colors">
          {transferStep === 2 ? "Effectuer un nouvel envoi" : "Confirmer le virement"}
        </div>
      </div>
    );
  };

  // Screen 2: Bank-level security
  const renderSecurityScreen = () => {
    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-[#0a0d1a] to-[#121626] text-slate-200 font-sans p-4 justify-between relative overflow-hidden">
        {/* Futuristic grid background pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:20px_20px] opacity-10" />

        {/* Top Status */}
        <div className="flex justify-between items-center pb-3 border-b border-white/[0.08] z-10">
          <span className="text-xs font-black tracking-tight text-white flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-cyan-400" /> PAL Shield
          </span>
          <span className="text-[8px] bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider">Actif</span>
        </div>

        {/* Holographic scanner */}
        <div className="flex-1 flex flex-col items-center justify-center space-y-6 z-10 py-4">
          <div className="relative w-32 h-32 flex items-center justify-center">
            {/* Pulsing rings */}
            <motion.div 
              animate={{ scale: [1, 1.25, 1], opacity: [0.15, 0.4, 0.15] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute inset-0 border border-cyan-400/30 rounded-full"
            />
            <motion.div 
              animate={{ scale: [1, 1.45, 1], opacity: [0.1, 0.25, 0.1] }}
              transition={{ repeat: Infinity, duration: 3, delay: 1 }}
              className="absolute inset-0 border border-cyan-400/20 rounded-full"
            />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
              className="absolute inset-2 border-2 border-dashed border-cyan-500/20 rounded-full"
            />
            
            <div className="bg-cyan-950/40 border border-cyan-400/40 p-6 rounded-full text-cyan-400 shadow-2xl shadow-cyan-400/20 flex items-center justify-center relative z-10">
              <Shield className="w-12 h-12" />
            </div>
            
            {/* Scan animation line */}
            <motion.div 
              animate={{ y: [-50, 50, -50] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute w-28 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-lg shadow-cyan-400/50 z-20"
            />
          </div>

          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-1.5">
              <Fingerprint className="w-4 h-4 text-cyan-400 animate-pulse" />
              <p className="text-[11px] font-black tracking-widest text-cyan-400 uppercase">Face ID Authentifié</p>
            </div>
            <p className="text-[9px] text-slate-400 max-w-[180px] mx-auto leading-relaxed font-medium">
              Vos transactions et données bancaires sont cryptées et protégées à 100%.
            </p>
          </div>
        </div>

        {/* Security Status Cards */}
        <div className="bg-white/[0.02] border border-white/[0.06] p-3 rounded-2xl space-y-2.5 z-10">
          <div className="flex justify-between items-center text-[9px] font-black">
            <span className="text-slate-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_#10b981]" /> Chiffrement AES-256
            </span>
            <span className="text-emerald-400">Sécurisé</span>
          </div>
          <div className="h-1 bg-white/[0.05] rounded-full overflow-hidden">
            <motion.div 
              animate={{ width: ["0%", "100%"] }}
              transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
              className="h-full bg-gradient-to-r from-cyan-400 to-primary"
            />
          </div>
        </div>
      </div>
    );
  };

  // Screen 3: Smart budget management
  const renderBudgetScreen = () => {
    return (
      <div className="flex flex-col h-full bg-slate-50 text-slate-800 font-sans p-4 justify-between">
        {/* Header */}
        <div className="flex justify-between items-center pb-2 border-b border-slate-100">
          <span className="text-[11px] font-black tracking-tight text-secondary">Analyses & Budgets</span>
          <span className="text-[8px] text-slate-400 font-black uppercase tracking-wider">Mai 2026</span>
        </div>

        {/* Circular tracker */}
        <div className="flex-1 flex flex-col justify-center space-y-5 py-2">
          <div className="relative flex items-center justify-center">
            {/* Center Text */}
            <div className="absolute text-center z-10">
              <p className="text-[8px] text-slate-400 font-black uppercase tracking-widest">Dépenses</p>
              <p className="text-base font-black text-secondary">450 000 F</p>
              <p className="text-[7.5px] text-slate-400 font-bold">sur 1 000 000 F</p>
            </div>
            
            {/* SVG Donut Chart */}
            <svg className="w-28 h-28 transform -rotate-90">
              <circle 
                cx="56" 
                cy="56" 
                r="46" 
                stroke="#e2e8f0" 
                strokeWidth="8" 
                fill="transparent" 
              />
              <motion.circle 
                cx="56" 
                cy="56" 
                r="46" 
                stroke="#6941C6" 
                strokeWidth="8" 
                fill="transparent" 
                strokeDasharray="289"
                initial={{ strokeDashoffset: 289 }}
                animate={{ strokeDashoffset: 289 * (1 - 0.45) }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
              <motion.circle 
                cx="56" 
                cy="56" 
                r="46" 
                stroke="#c2410c" 
                strokeWidth="8" 
                fill="transparent" 
                strokeDasharray="289"
                initial={{ strokeDashoffset: 289 }}
                animate={{ strokeDashoffset: 289 * (1 - 0.25) }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                className="origin-center transform rotate-90"
              />
            </svg>
          </div>

          {/* Budget bars */}
          <div className="space-y-2">
            {[
              { label: "🍔 Alimentation", current: "180 000 F", max: "400 000 F", width: "45%", color: "bg-purple-600", shadow: "shadow-purple-500/10" },
              { label: "🛍️ Shopping", current: "140 000 F", max: "300 000 F", width: "46%", color: "bg-orange-600", shadow: "shadow-orange-500/10" },
              { label: "🚕 Transports", current: "60 000 F", max: "150 000 F", width: "40%", color: "bg-emerald-600", shadow: "shadow-emerald-500/10" }
            ].map((item, i) => (
              <div key={i} className="bg-slate-100/60 p-2.5 rounded-2xl border border-slate-200/50 space-y-1.5 transition-all hover:scale-[1.01]">
                <div className="flex justify-between items-center text-[8.5px] font-black text-slate-700">
                  <span>{item.label}</span>
                  <span className="text-slate-400 font-bold">{item.current} / {item.max}</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: item.width }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className={cn("h-full rounded-full", item.color)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Small prompt */}
        <div className="bg-purple-100/50 border border-purple-200/50 text-purple-600 rounded-xl p-2.5 text-center text-[8px] font-black flex items-center justify-center gap-1.5">
          <PieChart className="w-3.5 h-3.5 text-purple-500" /> Économies estimées ce mois : +55 000 F
        </div>
      </div>
    );
  };

  // Screen 4: Real-time exchange rates
  const renderRatesScreen = () => {
    return (
      <div className="flex flex-col h-full bg-slate-50 text-slate-800 font-sans p-4 justify-between">
        {/* Header */}
        <div className="flex justify-between items-center pb-2 border-b border-slate-100">
          <span className="text-[11px] font-black tracking-tight text-secondary">Taux de Change</span>
          <span className="text-[8px] bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 px-2 py-0.5 rounded-full font-black flex items-center gap-1 uppercase tracking-wider">
            <RefreshCw className="w-2.5 h-2.5 animate-spin" /> En Direct
          </span>
        </div>

        {/* Currency Pair Selector */}
        <div className="flex items-center justify-between py-2.5 bg-slate-100/60 px-3.5 rounded-2xl border border-slate-200/60">
          <div className="flex items-center gap-1.5">
            <img src="https://hatscripts.github.io/circle-flags/flags/eu.svg" className="w-4 h-4 rounded-full shadow-sm" />
            <span className="text-[10px] font-black text-slate-700">EUR</span>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-slate-300" />
          <div className="flex items-center gap-1.5">
            <img src="https://hatscripts.github.io/circle-flags/flags/sn.svg" className="w-4 h-4 rounded-full shadow-sm" />
            <span className="text-[10px] font-black text-slate-700">XOF</span>
          </div>
          <span className="text-[11px] font-black text-primary">{rate}</span>
        </div>

        {/* Graphical Representation */}
        <div className="flex-1 flex flex-col justify-end space-y-3 py-2">
          <div className="h-24 w-full relative flex items-end justify-center">
            {/* SVG Line Graph */}
            <svg className="w-full h-full" viewBox="0 0 100 50" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C11574" stopOpacity="0.25"/>
                  <stop offset="100%" stopColor="#C11574" stopOpacity="0.0"/>
                </linearGradient>
              </defs>
              {/* Shaded Area */}
              <path 
                d="M0 50 Q 20 20, 40 38 T 80 12 T 100 5 L 100 50 Z" 
                fill="url(#chart-grad)"
              />
              {/* Graphic Line */}
              <motion.path 
                d="M0 50 Q 20 20, 40 38 T 80 12 T 100 5" 
                fill="transparent" 
                stroke="#C11574" 
                strokeWidth="2"
                strokeDasharray="200"
                initial={{ strokeDashoffset: 200 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.8, ease: "easeOut" }}
              />
              {/* Pointer dot */}
              <circle cx="100" cy="5" r="2.5" fill="#C11574" className="animate-pulse" />
            </svg>
            <div className="absolute top-1 right-1 bg-pink-100/50 border border-pink-200/50 rounded px-1.5 py-0.5 text-[7px] text-pink-600 font-bold uppercase tracking-wider">
              Max : 656.12
            </div>
          </div>

          {/* Rates list */}
          <div className="space-y-2">
            {[
              { pair: "🇺🇸 USD / XOF", val: "608.20", trend: "+0.15%", up: true, flag: "us" },
              { pair: "🇨🇦 CAD / XOF", val: "446.50", trend: "+0.08%", up: true, flag: "ca" },
              { pair: "🇬🇧 GBP / XOF", val: "772.10", trend: "-0.04%", up: false, flag: "gb" }
            ].map((item, i) => (
              <div key={i} className="bg-slate-100/60 p-2.5 rounded-2xl border border-slate-200/50 flex justify-between items-center transition-all hover:scale-[1.01]">
                <div className="flex items-center gap-2">
                  <img src={`https://hatscripts.github.io/circle-flags/flags/${item.flag}.svg`} className="w-4.5 h-4.5 rounded-full shadow-sm" />
                  <div>
                    <p className="text-[10px] font-black text-slate-800">{item.pair}</p>
                    <p className="text-[7.5px] text-slate-400 font-bold uppercase tracking-wider">Taux Interbancaire</p>
                  </div>
                </div>
                <div className="text-right space-y-0.5">
                  <p className="text-[11px] font-black text-slate-800">{item.val}</p>
                  <span className={cn(
                    "text-[8px] px-1.5 py-0.5 rounded-full font-black font-sans inline-block",
                    item.up ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-rose-50 text-rose-600 border border-rose-100"
                  )}>
                    {item.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative mx-auto border-[10px] border-slate-900 bg-white rounded-[52px] shadow-2xl w-[360px] h-[560px] overflow-hidden flex flex-col select-none border-t-[14px] border-b-[14px]">
      {/* Top Speaker / Dynamic Island */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-900 rounded-full z-30 flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-slate-800 rounded-full ml-auto mr-3 border border-slate-900/10" />
      </div>

      {/* Screen container */}
      <div className="flex-1 w-full h-full relative pt-10 pb-4 px-1.5 bg-slate-50">
        {index === 1 && renderTransferScreen()}
        {index === 2 && renderSecurityScreen()}
        {index === 3 && renderBudgetScreen()}
        {index === 4 && renderRatesScreen()}
      </div>

      {/* Bottom Bar Indicator */}
      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-28 h-1 bg-slate-900/60 rounded-full z-30" />
    </div>
  );
};

const features = [
  {
    title: "The money app that works for you",
    description: "Managing money is hard, but you don't have to do it alone. Pal empowers you to save more, spend less, see everything, and take back control of your financial life.",
    image: "/assets/iphone-chatgpt.png",
    qr: "/assets/qr-code.png",
    bgColor: "bg-[#F9F5FF]",
    textColor: "text-[#6941C6]"
  },
  {
    title: "Instant transfers to Africa",
    description: "Send money in seconds to any mobile money or bank account. Enjoy the best rates with no hidden fees.",
    image: "/assets/iphone-chatgpt.png", // fallback
    qr: "/assets/qr-code.png",
    bgColor: "bg-[#F0FDF4]",
    textColor: "text-[#15803D]"
  },
  {
    title: "Bank-level security",
    description: "Your transactions and data are protected by end-to-end encryption. We use the most advanced technologies for your safety.",
    image: "/assets/iphone-chatgpt.png", // fallback
    qr: "/assets/qr-code.png",
    bgColor: "bg-[#F0F9FF]",
    textColor: "text-[#026AA2]"
  },
  {
    title: "Smart budget management",
    description: "Visualize your spending by category and set clear goals to save more effectively every month.",
    image: "/assets/iphone-chatgpt.png", // fallback
    qr: "/assets/qr-code.png",
    bgColor: "bg-[#FFF7ED]",
    textColor: "text-[#C2410C]"
  },
  {
    title: "Real-time exchange rates",
    description: "Benefit from the best market rates, updated continuously for your international transfers to over 50 countries.",
    image: "/assets/iphone-chatgpt.png", // fallback
    qr: "/assets/qr-code.png",
    bgColor: "bg-[#FDF2F8]",
    textColor: "text-[#C11574]"
  }
];

const FeatureCard = ({ feature, index }: { feature: any, index: number }) => {
  return (
    <div 
      className="sticky top-[12vh] w-full flex justify-center mb-[25vh] md:mb-[35vh]"
      style={{ zIndex: index + 1 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "relative h-auto md:h-[520px] w-full max-w-7xl rounded-[40px] flex flex-col md:grid md:grid-cols-2 shadow-none border-none overflow-hidden",
          feature.bgColor
        )}
      >
        {/* Left Side: Content */}
        <div className="p-8 md:p-16 flex flex-col justify-center items-start space-y-6 md:space-y-8 h-full z-10">
          <h3 className={cn("text-3xl md:text-5xl font-medium tracking-tight leading-[1.1] max-w-lg", feature.textColor)}>
            {feature.title}
          </h3>
          <p className="text-secondary/70 leading-relaxed font-medium text-base md:text-lg max-w-md">
            {feature.description}
          </p>
          
          {/* ENLARGED DOWNLOAD BUTTONS */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              className="flex items-center gap-5 bg-secondary text-white px-8 py-3.5 rounded-none font-semibold shadow-2xl shadow-secondary/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <div className="w-6 h-6 relative brightness-0 invert">
                <Image src="/apple-stroke-rounded.svg" alt="App Store" fill className="object-contain" />
              </div>
              <div className="flex flex-col items-start leading-none">
                <span className="text-[10px] opacity-60 font-bold uppercase tracking-widest">Download on</span>
                <span className="text-sm font-black tracking-tight">App Store</span>
              </div>
            </button>
            
            <button 
              className="flex items-center gap-5 bg-white/70 backdrop-blur-md text-secondary border border-black/5 px-8 py-3.5 rounded-none font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-xl shadow-black/5"
            >
              <div className="w-6 h-6 relative">
                <Image src="/google-play-brands-solid-full.svg" alt="Google Play" fill className="object-contain" />
              </div>
              <div className="flex flex-col items-start leading-none">
                <span className="text-[10px] opacity-60 font-bold uppercase tracking-widest">Get it on</span>
                <span className="text-sm font-black tracking-tight">Google Play</span>
              </div>
            </button>
          </div>
        </div>

        {/* Right Side: Visual */}
        <div className="relative h-[480px] md:h-full flex items-end justify-center py-8 md:py-0 overflow-hidden">
          <div className="absolute bottom-0 w-full max-w-[500px] md:max-w-[700px] h-[135%] flex items-end justify-center pointer-events-none">
            
            {/* If index is 0, use the static iphone-chatgpt mockup image. Otherwise, render our gorgeous Interactive Phone simulator! */}
            {index === 0 ? (
              <img 
                src={feature.image} 
                alt="Phone Mockup" 
                className="w-full h-full object-contain object-bottom"
              />
            ) : (
              <div className="relative z-10 w-full flex items-end justify-center pb-8 md:pb-12 pointer-events-auto">
                <InteractivePhone index={index} />
              </div>
            )}
            
            {/* QR Code Overlay - Only displayed on the first card (index === 0) */}
            {index === 0 && (
              <div className="absolute bottom-[8%] right-[5%] md:right-[10%] w-24 md:w-40 aspect-square bg-white p-4 md:p-6 rounded-none border border-black/[0.03] flex flex-col items-center justify-between z-20 pointer-events-auto">
                <img src={feature.qr} alt="QR Code" className="w-full h-auto" />
                <p className="text-[7px] md:text-[10px] font-bold text-secondary text-center mt-3 leading-tight opacity-70">
                  Scan to download the app
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function AppShowcase() {
  return (
    <section id="showcase" className="relative bg-white py-[10vh]">
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="mb-24 text-center max-w-7xl mx-auto overflow-hidden">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-[80px] font-extralight tracking-tight text-secondary leading-none"
          >
            Mobile experience reinvented.
          </motion.h2>
        </div>

        <div className="relative flex flex-col pb-[30vh] md:pb-[40vh]">
          {features.map((feature, i) => (
            <FeatureCard key={i} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
