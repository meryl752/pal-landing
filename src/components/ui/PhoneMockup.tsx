"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface PhoneMockupProps {
  children?: React.ReactNode;
  className?: string;
}

export default function PhoneMockup({ children, className }: PhoneMockupProps) {
  return (
    <div className={cn("relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-2xl", className)}>
      {/* Power Button */}
      <div className="h-[32px] w-[3px] bg-gray-800 absolute -start-[17px] top-[72px] rounded-s-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[124px] rounded-s-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[178px] rounded-s-lg"></div>
      <div className="h-[64px] w-[3px] bg-gray-800 absolute -end-[17px] top-[142px] rounded-e-lg"></div>
      
      {/* Screen */}
      <div className="rounded-[2rem] overflow-hidden w-full h-full bg-white relative">
        {/* Dynamic Island */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-b-2xl z-50 flex items-center justify-center">
          <div className="w-12 h-1 bg-white/10 rounded-full"></div>
        </div>
        
        {/* Content */}
        <div className="w-full h-full overflow-hidden">
          {children || (
            <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex flex-col p-6">
              <div className="mt-12 space-y-4">
                <div className="h-8 w-3/4 bg-primary/20 rounded-lg animate-pulse"></div>
                <div className="h-4 w-full bg-secondary/5 rounded-lg animate-pulse"></div>
                <div className="h-4 w-5/6 bg-secondary/5 rounded-lg animate-pulse"></div>
              </div>
              
              <div className="mt-auto space-y-4">
                <div className="h-40 w-full bg-white rounded-2xl shadow-sm border border-secondary/5 p-4 flex flex-col justify-between">
                   <div className="flex justify-between items-center">
                      <div className="w-10 h-10 rounded-full bg-primary/10"></div>
                      <div className="w-20 h-4 bg-secondary/5 rounded-full"></div>
                   </div>
                   <div className="h-8 w-full bg-secondary/10 rounded-lg"></div>
                </div>
                <div className="h-14 w-full bg-primary rounded-xl shadow-lg shadow-primary/20"></div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Reflection effect */}
      <div className="absolute inset-0 rounded-[2rem] pointer-events-none bg-gradient-to-tr from-white/10 via-transparent to-transparent z-40"></div>
    </div>
  );
}
