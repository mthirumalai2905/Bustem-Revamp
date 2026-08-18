"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme";
import { BOOK, LOGIN } from "@/lib/utils";
import { nav } from "@/lib/content";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50">
      <a
        href={BOOK}
        className="flex items-center justify-center gap-2 bg-[#1d1d1f] px-4 py-2 text-center text-[12px] text-white/85"
      >
        <span>Don’t Let Copycats Eat Your Q3 Revenue.</span>
        <span className="font-medium text-[#2997ff] underline decoration-current/30 underline-offset-4">
          Get a FREE 360° Threat Report
        </span>
      </a>
      <header className="border-b border-black/5 bg-apple-white/75 backdrop-blur-2xl">
        <div className="mx-auto flex h-[52px] max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
          <Link href="/" className="flex items-center gap-2">
            <img src="/original/kFNJq2nL2be2ttCfCdyobmvNI.png" alt="Bustem" className="logo-mark h-6 w-6 rounded-[6px]" />
            <span className="text-[15px] font-semibold tracking-tight text-apple-ink">Bustem</span>
          </Link>

          <nav className="hidden items-center lg:flex">
            {nav.map((item) => (
              <div key={item.label} className="group relative">
                <button className="flex items-center gap-1 rounded-full px-3 py-1.5 text-[12px] text-apple-ink/75 hover:bg-black/[0.05] hover:text-apple-ink">
                  {item.label}
                  <ChevronDown className="h-3 w-3 opacity-40" />
                </button>
                <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100">
                  <div className="min-w-52 rounded-2xl bg-apple-white/95 p-1.5 shadow-apple ring-1 ring-black/10 backdrop-blur-xl">
                    {item.items.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        className="block rounded-xl px-3 py-2 text-[12px] text-apple-muted hover:bg-black/[0.05] hover:text-apple-ink"
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <a href="https://bustem.com/careers" className="rounded-full px-3 py-1.5 text-[12px] text-apple-ink/75 hover:bg-black/[0.05]">
              Careers
            </a>
            <a href="https://bustem.com/blog" className="rounded-full px-3 py-1.5 text-[12px] text-apple-ink/75 hover:bg-black/[0.05]">
              Blog
            </a>
          </nav>

          <div className="flex items-center gap-1">
            <div className="hidden items-center gap-2 sm:flex">
              <Button href={BOOK}>Get a 360° Threat Scan</Button>
              <Button href={LOGIN} variant="ghost">
                Login
              </Button>
            </div>
            <ThemeToggle />
            <button className="lg:hidden text-apple-ink" onClick={() => setOpen((v) => !v)} aria-label="Menu">
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <div className="border-t border-black/5 bg-apple-white px-5 py-4 lg:hidden">
            {nav.map((item) => (
              <a key={item.label} href={item.href} className="block py-2 text-sm text-apple-ink">
                {item.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-2">
              <Button href={BOOK}>Get a 360° Threat Scan</Button>
              <Button href={LOGIN} variant="ghost">
                Login
              </Button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
