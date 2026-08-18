"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { clients, nyc } from "@/lib/content";

type Point = { x: number; y: number };

function project(lat: number, lng: number): Point {
  return {
    x: (lng + 180) * (800 / 360),
    y: (90 - lat) * (400 / 180),
  };
}

function curve(start: Point, end: Point) {
  const midX = (start.x + end.x) / 2;
  const midY = Math.min(start.y, end.y) - 46;
  return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
}

export function WorldMap() {
  const [svgMap, setSvgMap] = useState<string | null>(null);
  const origin = useMemo(() => project(nyc.lat, nyc.lng), []);

  useEffect(() => {
    let alive = true;
    import("dotted-map")
      .then(({ default: DottedMap }) => {
        const map = new DottedMap({ height: 100, grid: "diagonal" });
        const svg = map.getSVG({
          radius: 0.24,
          color: "#8e8e93",
          shape: "circle",
          backgroundColor: "transparent",
        });
        if (alive) setSvgMap(svg);
      })
      .catch(() => {
        if (alive) setSvgMap(null);
      });
    return () => {
      alive = false;
    };
  }, []);

  const lines = useMemo(
    () =>
      clients.map((c) => ({
        ...c,
        start: origin,
        end: project(c.lat, c.lng),
      })),
    [origin],
  );

  return (
    <div className="relative overflow-hidden rounded-[28px] bg-black">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_32%_42%,rgba(255,255,255,0.08),transparent_42%)]" />
      <div className="relative flex items-center justify-between border-b border-white/10 px-4 py-3">
        <p className="font-mono text-[11px] tracking-widest text-white/45">BUSTEM LAB · NEW YORK</p>
        <p className="font-mono text-[11px] text-white/35">{clients.length} brands connected</p>
      </div>
      <div className="relative">
        {svgMap ? (
          <div className="opacity-90 [&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: svgMap }} />
        ) : (
          <img src="/generated/world-dots.png" alt="" className="w-full opacity-70 grayscale" />
        )}
        <svg viewBox="0 0 800 400" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="arc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0071e3" stopOpacity="0" />
              <stop offset="50%" stopColor="#2997ff" />
              <stop offset="100%" stopColor="#0071e3" stopOpacity="0" />
            </linearGradient>
          </defs>
          {lines.map((line, i) => (
            <motion.path
              key={line.brand}
              d={curve(line.start, line.end)}
              fill="none"
              stroke="url(#arc)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.06 * i, ease: "easeOut" }}
            />
          ))}
          <circle cx={origin.x} cy={origin.y} r="5" fill="#0071e3" />
          <circle cx={origin.x} cy={origin.y} r="11" fill="#2997ff" opacity="0.28" />
          {lines.map((line) => (
            <circle key={`${line.brand}-dot`} cx={line.end.x} cy={line.end.y} r="2.5" fill="#2997ff" />
          ))}
        </svg>
        <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
          {clients.slice(0, 8).map((c) => (
            <span key={c.brand} className="border border-white/10 px-2.5 py-1 font-mono text-[10px] tracking-wide text-white/70">
              {c.brand} · {c.city}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
