"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Matter from "matter-js";
import Image from "next/image";

const flags = [
  "ng","gh","ke","sn","ci","cm","bj","tg","ml","bf",
  "gn","rw","za","ma","eg","tz","ug","ga","et","ao",
  "mg","cd","tn","dz","zw","zm","bw","na","mz","mu",
  "lr","sl","ne","td","cg","mw","sz","ls","gm","cv",
  "km","dj","er","so","sd","ly","mr","gw","gq","sc",
];

const R = 42;
const LERP = 0.3;

export default function SupportedCountries() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sphereRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const { Engine, Bodies, Composite, Mouse, MouseConstraint } = Matter;

    const engine = Engine.create({
      gravity: { y: 0.6 },
      positionIterations: 10,
      velocityIterations: 8,
    });
    engine.enableSleeping = true;
    const world = engine.world;

    const W = el.clientWidth;
    const H = el.clientHeight;

    const T = 100;
    const s: Matter.IChamferableBodyDefinition = { isStatic: true, friction: 1, restitution: 0.02 };
    Composite.add(world, [
      Bodies.rectangle(W / 2, H + T / 2, W + T, T, s),   // ground
      Bodies.rectangle(-T / 2, H / 2, T, H * 2, s),       // left
      Bodies.rectangle(W + T / 2, H / 2, T, H * 2, s),    // right
    ]);

    const bodies = flags.map((_, i) =>
      Bodies.circle(
        R + Math.random() * (W - R * 2),
        -R - (i * 30),
        R,
        {
          restitution: 0.08,
          friction: 0.6,
          frictionAir: 0.03,
          density: 0.001,
          inertia: Infinity,
          inverseInertia: 0,
          slop: 0.05,
          sleepThreshold: 25,
        }
      )
    );
    Composite.add(world, bodies);

    const mouse = Mouse.create(el);
    const mc = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.1, damping: 0.1, render: { visible: false } },
    });
    mouse.element.removeEventListener("wheel", (mouse as any).mousewheel);
    mouse.element.removeEventListener("DOMMouseScroll", (mouse as any).mousewheel);
    Composite.add(world, mc);

    Matter.Events.on(mc, "startdrag", () => {
      bodies.forEach(b => Matter.Sleeping.set(b, false));
    });

    const vx = new Float64Array(flags.length);
    const vy = new Float64Array(flags.length);
    for (let i = 0; i < flags.length; i++) {
      vx[i] = bodies[i].position.x;
      vy[i] = bodies[i].position.y;
    }

    let raf = 0;
    let visible = true;

    const tick = () => {
      if (visible) {
        Engine.update(engine, 16.667);
        for (let i = 0; i < bodies.length; i++) {
          vx[i] += (bodies[i].position.x - vx[i]) * LERP;
          vy[i] += (bodies[i].position.y - vy[i]) * LERP;
          const node = sphereRefs.current[i];
          if (node) {
            node.style.transform = `translate3d(${vx[i] - R}px,${vy[i] - R}px,0)`;
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const obs = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    obs.observe(el);

    return () => { obs.disconnect(); cancelAnimationFrame(raf); Engine.clear(engine); };
  }, []);

  return (
    <section className="pt-32 pb-0 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-8xl font-extralight tracking-tighter text-secondary leading-none mb-8"
        >
          Send money across <br />
          Africa with confidence.
        </motion.h2>
        <p className="text-xl text-secondary/40 max-w-2xl mx-auto font-medium mb-12">
          Transfer funds to {flags.length} African countries, directly via our app.
        </p>

        {/* DOWNLOAD BUTTONS ADDED HERE */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 relative z-30">
          <button 
            className="flex items-center gap-4 bg-secondary text-white px-7 py-2.5 rounded-none font-semibold shadow-2xl shadow-secondary/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <div className="w-5 h-5 relative brightness-0 invert">
              <Image src="/apple-stroke-rounded.svg" alt="App Store" width={20} height={20} className="object-contain" />
            </div>
            <div className="flex flex-col items-start leading-none">
              <span className="text-[9px] opacity-60 font-bold uppercase tracking-widest">Download on</span>
              <span className="text-[12px] font-black tracking-tight">App Store</span>
            </div>
          </button>
          
          <button 
            className="flex items-center gap-4 bg-white/70 backdrop-blur-md text-secondary border border-black/5 px-7 py-2.5 rounded-none font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-xl shadow-black/5"
          >
            <div className="w-5 h-5 relative">
              <Image src="/google-play-brands-solid-full.svg" alt="Google Play" width={20} height={20} className="object-contain" />
            </div>
            <div className="flex flex-col items-start leading-none">
              <span className="text-[9px] opacity-60 font-bold uppercase tracking-widest">Get it on</span>
              <span className="text-[12px] font-black tracking-tight">Google Play</span>
            </div>
          </button>
        </div>
      </div>

      <div ref={containerRef} className="hidden md:block relative w-full h-[450px] z-20">
        {flags.map((code, i) => (
          <div
            key={code}
            ref={(node) => { sphereRefs.current[i] = node; }}
            className="absolute top-0 left-0 will-change-transform cursor-grab active:cursor-grabbing"
            style={{ width: R * 2, height: R * 2 }}
          >
            <div
              className="w-full h-full rounded-full bg-cover bg-center"
              style={{
                backgroundImage: `url(https://hatscripts.github.io/circle-flags/flags/${code}.svg)`,
                filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.08))",
              }}
            />
          </div>
        ))}
        <div className="absolute bottom-0 left-0 w-full h-px bg-secondary/10" />
      </div>

      {/* MOBILE FLAG GRID (STABLE, COMPACT, NO OVERLAPPING) */}
      <div className="block md:hidden w-full px-6 pb-20 relative z-20 text-center">
        <div className="flex flex-wrap justify-center gap-3.5 max-w-sm mx-auto">
          {flags.slice(0, 15).map((code) => (
            <div 
              key={code} 
              className="w-12 h-12 rounded-full border border-black/5 shadow-sm bg-cover bg-center shrink-0"
              style={{
                backgroundImage: `url(https://hatscripts.github.io/circle-flags/flags/${code}.svg)`
              }}
            />
          ))}
          <div className="w-12 h-12 rounded-full bg-slate-100 border border-black/5 flex items-center justify-center font-bold text-xs text-secondary shrink-0">
            +{flags.length - 15}
          </div>
        </div>
        <div className="w-full h-px bg-secondary/10 mt-16" />
      </div>
    </section>
  );
}
