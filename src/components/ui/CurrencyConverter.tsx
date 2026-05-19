"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, RefreshCw, Info, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("1000");
  const [isFocused, setIsFocused] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const rate = 401.52;
  const result = (parseFloat(amount) || 0) * rate;

  // Simulation d'une mise à jour de taux
  useEffect(() => {
    const timer = setInterval(() => {
      setIsLoading(true);
      setTimeout(() => setIsLoading(false), 800);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative group">
      {/* Aura de fond subtile */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 via-accent/10 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-[420px] bg-white border border-secondary/5 rounded-[2.5rem] p-2 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] overflow-hidden"
      >
        {/* Header Interne */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <RefreshCw className={cn("w-4 h-4 text-primary", isLoading && "animate-spin")} />
            </div>
            <span className="text-xs font-bold text-secondary/40 uppercase tracking-widest">Taux en direct</span>
          </div>
          <div className="flex items-center gap-1 bg-secondary/5 px-3 py-1.5 rounded-full border border-secondary/5">
            <ShieldCheck className="w-3.5 h-3.5 text-primary" />
            <span className="text-[10px] font-bold text-secondary/60">Sécurisé par PAL Cloud</span>
          </div>
        </div>

        {/* Zone de Saisie */}
        <div className="p-4 space-y-2">
          {/* Bloc ENVOI */}
          <div 
            className={cn(
              "relative p-6 rounded-[2rem] transition-all duration-300 border",
              isFocused === "send" 
                ? "bg-white border-primary shadow-xl shadow-primary/5" 
                : "bg-muted/30 border-transparent hover:bg-muted/50"
            )}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-secondary/40 uppercase tracking-tighter">Vous envoyez</span>
              <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-secondary/5 cursor-pointer hover:scale-105 transition-transform">
                <span className="text-lg">🇨🇦</span>
                <span className="font-bold text-sm text-secondary">CAD</span>
              </div>
            </div>
            <input
              type="number"
              value={amount}
              onFocus={() => setIsFocused("send")}
              onBlur={() => setIsFocused(null)}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-transparent text-4xl font-black text-secondary focus:outline-none placeholder:text-secondary/10"
              placeholder="0"
            />
          </div>

          {/* Connecteur Visuel */}
          <div className="relative h-4 flex justify-center items-center">
            <div className="absolute inset-y-0 left-12 w-0.5 bg-gradient-to-b from-primary/20 to-transparent" />
            <div className="z-10 bg-white p-2 rounded-full border border-secondary/5 shadow-lg group-hover:rotate-180 transition-transform duration-500">
              <ArrowDown className="w-4 h-4 text-primary" />
            </div>
          </div>

          {/* Bloc RECEPTION */}
          <div 
            className={cn(
              "relative p-6 rounded-[2rem] transition-all duration-300 border",
              isFocused === "receive" 
                ? "bg-white border-primary shadow-xl shadow-primary/5" 
                : "bg-muted/30 border-transparent"
            )}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-secondary/40 uppercase tracking-tighter">Ils reçoivent</span>
              <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-secondary/5 cursor-pointer hover:scale-105 transition-transform">
                <span className="text-lg">🌍</span>
                <span className="font-bold text-sm text-secondary">XOF</span>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-secondary">
                {result.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </span>
              <span className="text-xl font-bold text-secondary/20">CFA</span>
            </div>
          </div>
        </div>

        {/* Détails de la transaction */}
        <div className="px-8 py-6 space-y-4 bg-muted/20 border-t border-secondary/5">
          <div className="flex justify-between text-sm">
            <div className="flex items-center gap-1.5 text-secondary/40 font-medium">
              Taux garanti (24h) <Info className="w-3.5 h-3.5" />
            </div>
            <div className="font-bold text-secondary">1 CAD = {rate} XOF</div>
          </div>
          
          <div className="flex justify-between text-sm">
            <div className="flex items-center gap-1.5 text-secondary/40 font-medium">
              Frais de transfert <Zap className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-secondary/30 line-through text-xs">4.99 CAD</span>
              <span className="font-bold text-primary">GRATUIT</span>
            </div>
          </div>

          <button className="w-full relative group/btn">
            <div className="absolute inset-0 bg-primary rounded-2xl blur-lg opacity-20 group-hover/btn:opacity-40 transition-opacity" />
            <div className="relative bg-secondary text-white py-5 rounded-2xl font-bold text-lg overflow-hidden flex items-center justify-center gap-3 transition-transform active:scale-[0.98]">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
              Continuer vers l'envoi
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowDown className="-rotate-90 w-5 h-5" />
              </motion.div>
            </div>
          </button>
        </div>
      </motion.div>

      {/* Badges de confiance flottants */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-12 -top-6 bg-white p-4 rounded-2xl shadow-xl border border-secondary/5 flex items-center gap-3 z-20 hidden md:flex"
      >
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
          <Zap className="w-6 h-6 text-emerald-500 fill-emerald-500" />
        </div>
        <div>
          <p className="text-[10px] font-black text-secondary/30 uppercase">Vitesse</p>
          <p className="text-xs font-bold text-secondary">Arrivée en 2 min</p>
        </div>
      </motion.div>
    </div>
  );
}
