"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const VisualContainer = ({ children, className, align = "center" }: { children: React.ReactNode, className?: string, align?: "left" | "right" | "center" }) => (
  <div className={cn(
    "relative w-full flex items-center justify-center",
    align === "left" ? "lg:justify-start" : align === "right" ? "lg:justify-end" : "lg:justify-center",
    className
  )}>
    {children}
  </div>
);

const WhiteCard = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className={cn(
      "z-10 w-full max-w-[440px] bg-secondary/[0.03] p-10 md:p-12 rounded-[48px] shadow-none border-none",
      className
    )}
  >
    {children}
  </motion.div>
);

export default function Features() {
  const [flagIndex, setFlagIndex] = useState(0);
  const [txIndex, setTxIndex] = useState(0);
  const [balance, setBalance] = useState(0);
  
  const sources = [
     { flag: "ca", code: "CAD" },
     { flag: "us", code: "USD" },
     { flag: "eu", code: "EUR" },
     { flag: "cn", code: "CNY" }
   ];
   const destinations = [
     { flag: "sn", code: "XOF" },
     { flag: "ng", code: "NGN" },
     { flag: "ci", code: "XOF" },
     { flag: "gh", code: "GHS" }
   ];

  useEffect(() => {
    const timer = setInterval(() => {
      setFlagIndex((prev) => (prev + 1) % sources.length);
      setTxIndex((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const target = 4250000;
    const duration = 2000;
    const startTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setBalance(Math.floor(progress * target));
      
      if (progress < 1) requestAnimationFrame(animate);
    };
    
    requestAnimationFrame(animate);
  }, []);

  return (
    <section id="product" className="py-48 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-48">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl font-extralight tracking-tight text-secondary leading-none"
          >
            Everything you need, <br />
            in a single application.
          </motion.h2>
        </div>

        {/* Feature 1: Multi-country payments (Visual Left, Text Right) */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-40">
          <div className="order-2 lg:order-1 flex justify-center lg:justify-start w-full">
            <VisualContainer align="left">
              <WhiteCard>
                <div className="space-y-6">
                  {[
                    { country: "Nigeria", label: "Supplier Payment", amount: "-$1,240", color: "text-primary" },
                    { country: "Ghana", label: "Inventory", amount: "-$850", color: "text-secondary" },
                    { country: "Senegal", label: "Logistics", amount: "-$420", color: "text-secondary" }
                  ].map((tx, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ 
                        opacity: txIndex >= i ? 1 : 0.05, 
                        x: txIndex >= i ? 0 : -10 
                      }}
                      className="flex items-center justify-between border-b border-black/[0.03] pb-4"
                    >
                      <div>
                        <p className="text-[10px] font-black text-secondary/20 uppercase tracking-widest mb-1">{tx.country}</p>
                        <p className="text-lg font-bold text-secondary">{tx.label}</p>
                      </div>
                      <p className={cn("text-xl font-black", tx.color)}>{tx.amount}</p>
                    </motion.div>
                  ))}
                </div>
              </WhiteCard>
            </VisualContainer>
          </div>

          <div className="order-1 lg:order-2 flex justify-end">
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              whileInView={{ opacity: 1, x: 0 }}
              className="text-center lg:text-left w-full max-w-lg lg:ml-auto"
            >
              <h2 className="text-4xl md:text-6xl font-extralight tracking-tight text-secondary mb-6 leading-tight">
                Multi-country <br />
                payments.
              </h2>
              <p className="text-xl text-secondary/50 leading-relaxed font-medium">
                Pay your suppliers in one click in Nigeria, Ghana, Cameroon and across the entire WAEMU region.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Feature 2: Multi-currency wallet (Text Left, Visual Right) */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-40">
          <div className="order-1 flex justify-start">
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              whileInView={{ opacity: 1, x: 0 }}
              className="text-center lg:text-left w-full max-w-lg lg:mr-auto"
            >
              <h2 className="text-4xl md:text-6xl font-extralight tracking-tight text-secondary mb-6 leading-tight">
                Multi-currency <br />
                wallet.
              </h2>
              <p className="text-xl text-secondary/50 leading-relaxed font-medium">
                Exchange and store FCFA, Naira, Cedis and more in a single secure account.
              </p>
            </motion.div>
          </div>

          <div className="order-2 flex justify-center lg:justify-end w-full">
            <VisualContainer align="right">
              <WhiteCard>
                <div className="space-y-8">
                  <div className="text-center">
                    <p className="text-xs text-secondary/20 uppercase tracking-[0.3em] font-black mb-2">Total Balance</p>
                    <p className="text-3xl md:text-4xl font-black text-secondary tracking-tighter">
                      {balance.toLocaleString()}
                    </p>
                    <p className="text-base font-bold text-primary mt-2">FCFA</p>
                  </div>
                  <div className="flex justify-center gap-3">
                    {["XOF", "NGN", "GHS", "KES"].map((curr, i) => (
                      <div key={curr} className={cn(
                        "px-4 py-2 text-xs font-black rounded-none border transition-all",
                        i === 0 ? "bg-primary text-white border-primary" : "text-secondary/20 border-secondary/10"
                      )}>
                        {curr}
                      </div>
                    ))}
                  </div>
                </div>
              </WhiteCard>
            </VisualContainer>
          </div>
        </div>

        {/* Feature 4: Diaspora transfers (Visual Left, Text Right) */}
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 flex justify-center lg:justify-start w-full">
            <VisualContainer align="left">
              <WhiteCard>
                <div className="space-y-10">
                  <div className="space-y-8">
                    <div className="flex items-center gap-6">
                      <AnimatePresence mode="wait">
                        <motion.img 
                          key={`src-flag-${flagIndex}`}
                          src={`https://hatscripts.github.io/circle-flags/flags/${sources[flagIndex].flag}.svg`}
                          className="w-14 h-14 rounded-full shadow-md border border-black/5 object-cover"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.3 }}
                        />
                      </AnimatePresence>
                      <div className="flex-1">
                        <p className="text-[10px] font-black text-secondary/20 uppercase tracking-[0.3em]">Source</p>
                        <p className="text-xl font-bold text-secondary">{sources[flagIndex].code} Account</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <AnimatePresence mode="wait">
                        <motion.img 
                          key={`dst-flag-${flagIndex}`}
                          src={`https://hatscripts.github.io/circle-flags/flags/${destinations[flagIndex].flag}.svg`}
                          className="w-14 h-14 rounded-full shadow-md border border-black/5 object-cover"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.3 }}
                        />
                      </AnimatePresence>
                      <div className="flex-1">
                        <p className="text-[10px] font-black text-secondary/20 uppercase tracking-[0.3em]">Destination</p>
                        <p className="text-xl font-bold text-secondary">{destinations[flagIndex].code} Wallet</p>
                      </div>
                    </div>
                  </div>
                  <div className="pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] text-secondary/20 font-black uppercase tracking-[0.3em]">Delivery Status</span>
                      <span className="text-xs text-primary font-black uppercase">Instant Transfer</span>
                    </div>
                    <div className="h-1.5 w-full bg-secondary/5 rounded-none overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="h-full bg-primary"
                      />
                    </div>
                  </div>
                </div>
              </WhiteCard>
            </VisualContainer>
          </div>

          <div className="order-1 lg:order-2 flex justify-end">
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              whileInView={{ opacity: 1, x: 0 }}
              className="text-center lg:text-left w-full max-w-lg lg:ml-auto"
            >
              <h2 className="text-4xl md:text-6xl font-extralight tracking-tight text-secondary mb-6 leading-tight">
                Diaspora <br />
                transfers.
              </h2>
              <p className="text-xl text-secondary/50 leading-relaxed font-medium">
                From Canada, USA, Europe or China, send money directly to Africa.
              </p>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
