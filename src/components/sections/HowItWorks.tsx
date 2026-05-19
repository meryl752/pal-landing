"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { UserPlus, Wallet, SendHorizontal } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: 1,
    number: "01",
    title: "Create your account",
    description: "Sign up and verify your identity in seconds. Simple, fast and secure.",
    icon: UserPlus,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
    angle: -150 
  },
  {
    id: 2,
    number: "02",
    title: "Fund your account",
    description: "Top up instantly via Mobile Money or bank transfer to start your transfers.",
    icon: Wallet,
    color: "text-emerald-600",
    bgColor: "bg-emerald-100",
    angle: 0 
  },
  {
    id: 3,
    number: "03",
    title: "Send and track",
    description: "Send money to any destination and track it in real-time.",
    icon: SendHorizontal,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
    angle: 150 
  }
];

const DesignedGear = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={cn("fill-current", className)} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="gearGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.05" />
      </radialGradient>
    </defs>
    <path d="M12 15.5C13.933 15.5 15.5 13.933 15.5 12C15.5 10.067 13.933 8.5 12 8.5C10.067 8.5 8.5 10.067 8.5 12C8.5 13.933 10.067 15.5 12 15.5Z" fill="url(#gearGradient)" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z" fill="none" stroke="currentColor" strokeWidth="0.2" strokeDasharray="1 1" />
  </svg>
);

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 40, damping: 20 });
  
  const rotate = useTransform(smoothProgress, [0, 1], [-20, 20]);
  const hubScale = useTransform(smoothProgress, [0, 0.1], [0, 1]);
  const orbitDraw = useTransform(smoothProgress, [0.1, 0.9], [0, 1]);

  const titleOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);
  const titleY = useTransform(smoothProgress, [0, 0.15], [0, -50]);

  return (
    <>
      {/* DESKTOP ANIMATED GEAR TIMELINE VERSION */}
      <section id="solutions" ref={containerRef} className="hidden md:block relative h-[400vh] bg-transparent overflow-visible">
        
        {/* SILICON VALLEY STYLE HIGH-TECH BACKDROP */}
        <div className="fixed inset-0 w-full h-full -z-10 pointer-events-none overflow-hidden bg-slate-50/70 backdrop-blur-[1px]">
          {/* Subtle dot pattern */}
          <div 
            className="absolute inset-0 opacity-[0.03]" 
            style={{ 
              backgroundImage: "radial-gradient(#000 1.5px, transparent 1.5px)", 
              backgroundSize: "24px 24px" 
            }} 
          />
          
          {/* Elegant futuristic mesh lines grid */}
          <div 
            className="absolute inset-0 opacity-[0.03]" 
            style={{ 
              backgroundImage: `
                linear-gradient(to right, #000 1px, transparent 1px),
                linear-gradient(to bottom, #000 1px, transparent 1px)
              `, 
              backgroundSize: "60px 60px" 
            }} 
          />

          {/* Elegant SVG grid overlay with radial fading mask */}
          <div 
            className="absolute inset-0 opacity-10" 
            style={{
              maskImage: "radial-gradient(circle at center, black 20%, transparent 70%)",
              WebkitMaskImage: "radial-gradient(circle at center, black 20%, transparent 70%)"
            }}
          >
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#6366f1" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* BREATHTAKING GLOWING SILICON VALLEY ORBS */}
          {/* Orb 1: Lavender / Purple - Top Left */}
          <div 
            className="absolute top-[10%] left-[5%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-tr from-purple-300/20 via-indigo-300/10 to-transparent blur-[120px] animate-pulse" 
            style={{ animationDuration: "12s" }} 
          />

          {/* Orb 2: Emerald / Mint - Center Right */}
          <div 
            className="absolute top-[30%] right-[5%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-emerald-300/15 via-teal-300/10 to-transparent blur-[140px] animate-pulse" 
            style={{ animationDuration: "18s" }} 
          />

          {/* Orb 3: Blue / Cyan - Bottom Center */}
          <div 
            className="absolute bottom-[10%] left-[20%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-tr from-blue-300/20 via-cyan-300/10 to-transparent blur-[130px] animate-pulse" 
            style={{ animationDuration: "15s" }} 
          />
          
          {/* Ambient lighting overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white/95" />
        </div>

        {/* Sticky Header */}
        <div className="sticky top-0 w-full pt-20 px-6 z-50 pointer-events-none">
          <div className="max-w-7xl mx-auto text-center">
            <motion.h2 
              style={{ opacity: titleOpacity, y: titleY }}
              className="text-5xl md:text-7xl font-extralight tracking-tight text-secondary leading-none"
            >
              How it works.
            </motion.h2>
          </div>
        </div>

        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
          
          {/* Background Grid */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.01)_0%,transparent_70%)]" />
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(rgba(0,0,0,0.1) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
          </div>

          {/* Hub & Orbiting Elements */}
          <motion.div style={{ rotate }} className="relative w-full h-full flex items-center justify-center z-10">
            
            <motion.div style={{ scale: hubScale }} className="relative z-30 w-56 h-56 md:w-80 md:h-80 flex items-center justify-center">
              <DesignedGear className="absolute inset-0 w-full h-full text-secondary" />
            </motion.div>

            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 1000">
               <defs>
                 <linearGradient id="orbitGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                   <stop offset="0%" stopColor="#8B5CF6" />
                   <stop offset="50%" stopColor="#10B981" />
                   <stop offset="100%" stopColor="#3B82F6" />
                 </linearGradient>
               </defs>
               <circle cx="500" cy="500" r="350" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 6" className="text-secondary/[0.05]" />
               <motion.circle cx="500" cy="500" r="350" fill="none" stroke="url(#orbitGradient)" strokeWidth="1.5" style={{ pathLength: orbitDraw }} className="drop-shadow-[0_0_8px_rgba(59,130,246,0.2)]" />
               <motion.circle cx="500" cy="500" r="3" fill="#3B82F6" style={{ offsetPath: "path('M 500,150 a 350,350 0 1,1 0,700 a 350,350 0 1,1 0,-700')", offsetDistance: useTransform(orbitDraw, [0, 1], ["0%", "100%"]), opacity: orbitDraw }} className="shadow-[0_0_15px_#3B82F6]" />
            </svg>

            {/* Orbiting Steps */}
            {steps.map((step, i) => (
              <StepItem key={step.id} step={step} index={i} progress={smoothProgress} globalRotation={rotate} />
            ))}

          </motion.div>
        </div>
      </section>

      {/* MOBILE RESPONSIVE STATIC TIMELINE */}
      <section id="solutions-mobile" className="block md:hidden py-20 px-6 relative z-10 max-w-xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-extralight tracking-tight text-secondary leading-none">
            How it works.
          </h2>
          <p className="text-secondary/40 font-bold uppercase tracking-[0.2em] text-[10px]">
            Send money in 3 simple steps
          </p>
        </div>

        <div className="relative border-l border-secondary/10 ml-6 pl-8 space-y-12 py-4">
          {steps.map((step) => (
            <div key={step.id} className="relative space-y-3 text-left">
              {/* Step indicator dot with step number */}
              <div className={cn("absolute -left-[52px] top-0 w-10 h-10 rounded-full flex items-center justify-center font-black text-sm border border-secondary/5 shadow-sm", step.bgColor, step.color)}>
                {step.number}
              </div>
              
              <div className={cn("inline-flex items-center gap-3 px-4 py-2 rounded-xl border border-secondary/5", step.bgColor)}>
                <step.icon className={cn("w-5 h-5", step.color)} />
                <h3 className="font-bold text-secondary text-base">
                  {step.title}
                </h3>
              </div>
              <p className="text-secondary/70 text-sm leading-relaxed max-w-[280px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function StepItem({ step, index, progress, globalRotation }: { step: any, index: number, progress: any, globalRotation: any }) {
  const start = 0.2 + (index * 0.2);
  const end = start + 0.15;
  
  const distance = useTransform(progress, [start, end], [0, 350]);
  const opacity = useTransform(progress, [start, start + 0.05], [0, 1]);
  const scale = useTransform(progress, [start, start + 0.05], [0, 1]);

  const angleRad = (step.angle * Math.PI) / 180;
  const x = useTransform(distance, (d) => Math.cos(angleRad) * d);
  const y = useTransform(distance, (d) => Math.sin(angleRad) * d);

  const counterRotate = useTransform(globalRotation, (r: number) => -r);

  return (
    <motion.div className="absolute z-20 pointer-events-auto" style={{ x, y, opacity, scale, rotate: counterRotate }}>
      <div className="relative flex flex-col space-y-4">
        
        <div className="relative flex items-center">
           <span className={cn("absolute -top-16 -left-16 text-8xl md:text-[160px] font-black opacity-10 pointer-events-none select-none tracking-tighter", step.color)}>
            {step.number}
          </span>
          
          <div className={cn("relative z-10 px-6 py-5 md:px-8 md:py-6 rounded-none min-w-[180px] md:min-w-[240px] text-left border-none shadow-none", step.bgColor)}>
            <h3 className="text-lg md:text-xl font-bold text-secondary tracking-tight">
              {step.title}
            </h3>
            
            <div className={cn("absolute -top-10 -right-10 p-2 z-20 opacity-40 hover:opacity-100 transition-opacity", step.color)}>
               <step.icon className="w-12 h-12 md:w-16 md:h-16" />
            </div>
          </div>
        </div>

        <motion.div style={{ opacity: useTransform(progress, [end, end + 0.05], [0, 1]) }} className="max-w-[200px] md:max-w-[280px] text-left pl-2">
          <p className="text-secondary/70 text-sm md:text-base leading-relaxed font-medium">
            {step.description}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
