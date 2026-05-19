"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Product", href: "#product" },
  { name: "Help Center", href: "#help" },
  { name: "Company", href: "#company" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  
  // Smoother scroll-based transforms
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.8)"]
  );
  
  const backdropFilter = useTransform(
    scrollY,
    [0, 100],
    ["blur(0px)", "blur(16px)"]
  );
  
  const borderBottom = useTransform(
    scrollY,
    [0, 100],
    ["1px solid rgba(0, 0, 0, 0)", "1px solid rgba(0, 0, 0, 0.05)"]
  );

  const paddingTop = useTransform(scrollY, [0, 100], ["24px", "12px"]);
  const paddingBottom = useTransform(scrollY, [0, 100], ["24px", "12px"]);
  const logoScale = useTransform(scrollY, [0, 100], [1, 0.85]);

  return (
    <motion.nav 
      style={{ backgroundColor, backdropFilter, borderBottom, paddingTop, paddingBottom }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <motion.div style={{ scale: logoScale }} className="relative w-[140px] h-[50px]">
              <Image 
                src="/assets/Logo transparent 1.png" 
                alt="PAL Logo" 
                fill
                className="object-contain transition-all duration-500"
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-semibold transition-colors duration-500 text-secondary/70 hover:text-secondary"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button 
              className="flex items-center gap-4 px-7 py-2.5 rounded-none font-semibold transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-2xl bg-secondary text-white shadow-secondary/20"
            >
              <div className="w-5 h-5 relative brightness-0 invert">
                <Image src="/apple-stroke-rounded.svg" alt="App Store" fill className="object-contain" />
              </div>
              <div className="flex flex-col items-start leading-none">
                <span className="text-[9px] opacity-60 font-bold uppercase tracking-widest">Download on</span>
                <span className="text-[12px] font-black tracking-tight">App Store</span>
              </div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden transition-colors duration-500 text-secondary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-6 right-6 rounded-3xl p-8 shadow-2xl md:hidden z-40 border bg-white/95 backdrop-blur-xl border-black/5"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-secondary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-black/5" />
              <div className="flex flex-col gap-4">
                <button 
                  className="flex items-center gap-4 bg-secondary text-white px-7 py-3 rounded-none font-semibold shadow-xl w-full"
                >
                  <div className="w-6 h-6 relative brightness-0 invert">
                    <Image src="/apple-stroke-rounded.svg" alt="App Store" fill className="object-contain" />
                  </div>
                  <div className="flex flex-col items-start leading-none">
                    <span className="text-[10px] opacity-60 font-bold uppercase tracking-widest">Download on</span>
                    <span className="text-sm font-black tracking-tight">App Store</span>
                  </div>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
