"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BOOK } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-16 md:px-8 lg:grid-cols-12 lg:pt-24">
        <div className="lg:col-span-7">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-apple-white/80 px-3 py-1 text-[11px] text-apple-muted shadow-[inset_0_0_0_1px_rgba(128,128,128,0.18)] backdrop-blur">
            <span className="flex -space-x-1.5">
              <img src="/original/FtfZ1aSizWhSaDwjXrRT2ihSnuw.png" alt="" className="h-4 w-4 rounded-full object-cover" />
              <img src="/original/eJ35gQrotT8FyiponSmuMLiImSg.png" alt="" className="h-4 w-4 rounded-full object-cover" />
              <img src="/original/uzBLS1y1Lmk9O2ZgCcxgriwfHvg.png" alt="" className="h-4 w-4 rounded-full object-cover" />
            </span>
            Protecting Top eCom Brands
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="display text-balance text-[40px] leading-[1.04] text-apple-ink sm:text-[56px] lg:text-[64px]"
          >
            Find and Takedown <span className="text-apple-blue">Copycats & Infringers</span>
          </motion.h1>
          <ul className="mt-8 max-w-lg space-y-2.5 text-[15px] leading-relaxed text-apple-muted">
            {[
              "See exactly who's stealing your sales right now",
              "Find out how much revenue you're losing every month",
              "Get a clear path to shut them down quick",
            ].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Button href={BOOK} className="h-12 px-6 text-[15px]">
              Book a Call + Show Me Who’s Stealing My Sales
              <span className="ml-1 grid h-6 w-6 place-items-center rounded-full bg-white/15">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Button>
            <Button href={BOOK} variant="line" className="text-[15px]">
              Get a FREE 360° Threat Report
            </Button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-[28px] bg-[#111] ring-1 ring-black/10 lg:col-span-5"
        >
          <img
            src="/original/Is81dPHVpQiW2SRQJeKBEExvOVM.png"
            alt="Oliver Brocato, founder of Bustem"
            className="aspect-[4/5] w-full object-cover object-top"
          />
          <div className="flex items-center justify-between px-5 py-3.5 text-[12px] text-white/55">
            <span>GET UR SCAN BELOW</span>
            <a href="https://x.com/oliver__b1" className="text-white/80">
              @oliverbrocato
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
