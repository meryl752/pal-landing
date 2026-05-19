"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Globe, Mail, MessageSquare, Send } from "lucide-react";

const footerLinks = {
  products: [
    { label: "Business Wallet", href: "#" },
    { label: "API for Businesses", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Forex Exchange", href: "#" },
  ],
  useCases: [
    { label: "E-commerce", href: "#" },
    { label: "Fintech", href: "#" },
    { label: "Remittance", href: "#" },
    { label: "Import-Export", href: "#" },
  ],
  developer: [
    { label: "API Document", href: "#" },
  ],
  legal: [
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ]
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Logo Section */}
        <div className="mb-16">
          <Image 
            src="/assets/Logo transparent 1.png" 
            alt="PAL Logo" 
            width={100} 
            height={32} 
            className="brightness-0 invert opacity-90 mb-4"
          />
          <h2 className="text-3xl font-black tracking-tighter">PAL.</h2>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          <div>
            <h4 className="font-bold mb-6">Products</h4>
            <ul className="space-y-4">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Use cases</h4>
            <ul className="space-y-4">
              {footerLinks.useCases.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Developer</h4>
            <ul className="space-y-4">
              {footerLinks.developer.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="space-y-4">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Follow us</h4>
            <div className="flex gap-3">
              {[Globe, Mail, MessageSquare, Send].map((Icon, i) => (
                <Link 
                  key={i} 
                  href="#" 
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-10 mb-10">
          <p className="text-[10px] text-gray-500 mb-6 leading-relaxed max-w-5xl uppercase tracking-wider font-bold">
            PAL AFRICA offers its products and services in partnership with licensed transmitters in their respective jurisdictions. All trademarks and brand names belong to their respective owners. Use of these trademarks and brand names do not represent endorsement by or association with PAL AFRICA.
          </p>
          
          <div className="space-y-2">
            <h5 className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Important information about procedures for opening a new account:</h5>
            <p className="text-[10px] text-gray-500 leading-relaxed max-w-5xl font-medium">
              To help the government fight the funding of terrorism and money laundering activities, federal law requires all financial institutions to obtain, verify, and record information that identifies each person who opens an account. What this means for you: When you open an Account, we will ask for your name, address, date of birth, and other information that will allow us to identify you. We may also ask to see a copy of your driver's license and/or International Passport.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-8">
          <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">
            © PAL Africa. {currentYear} All rights reserved
          </p>
        </div>

      </div>
    </footer>
  );
}
