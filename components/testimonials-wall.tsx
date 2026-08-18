"use client";

import { cn } from "@/lib/utils";
import { testimonials } from "@/lib/content";

function Verified() {
  return (
    <svg viewBox="0 0 22 22" className="h-[18px] w-[18px] shrink-0" aria-label="Verified">
      <path
        fill="#1d9bf0"
        d="M20.396 11c-.018-.646-.215-1.275-.57-1.816.352-.555.529-1.21.529-1.89 0-1.89-1.538-3.42-3.43-3.42-.68 0-1.334.178-1.89.53A3.4 3.4 0 0 0 11 1.604a3.4 3.4 0 0 0-3.036 1.8 3.4 3.4 0 0 0-1.89-.53c-1.892 0-3.43 1.53-3.43 3.42 0 .68.177 1.335.53 1.89A3.4 3.4 0 0 0 1.604 11c.018.646.215 1.275.57 1.816A3.4 3.4 0 0 0 1.644 14.7c0 1.892 1.538 3.43 3.43 3.43.68 0 1.334-.178 1.89-.529A3.4 3.4 0 0 0 11 20.396a3.4 3.4 0 0 0 3.036-1.796 3.4 3.4 0 0 0 1.89.53c1.892 0 3.43-1.538 3.43-3.43 0-.68-.177-1.334-.53-1.89.356-.54.553-1.17.57-1.816z"
      />
      <path
        fill="#fff"
        d="M9.55 13.16 6.98 10.6l-1.13 1.13 3.7 3.7 6.36-6.36-1.13-1.13z"
      />
    </svg>
  );
}

function Quote({ text }: { text: string }) {
  const parts = text.split(/(Bustem|Slack|Amazon|TikTok|Shopify)/g);
  return (
    <p className="dark-quote mt-3 text-[15px] leading-[1.55] text-neutral-700">
      {parts.map((part, i) =>
        ["Bustem", "Slack", "Amazon", "TikTok", "Shopify"].includes(part) ? (
          <span key={`${part}-${i}`} className="font-medium text-[#1d9bf0]">
            {part}
          </span>
        ) : (
          <span key={`${part}-${i}`}>{part}</span>
        ),
      )}
    </p>
  );
}

function Card({ item }: { item: (typeof testimonials)[number] }) {
  return (
    <article className="t-card group/card rounded-2xl bg-white p-5 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.18)]">
      <div className="flex items-center gap-3">
        <img src={item.avatar} alt="" className="h-10 w-10 rounded-full object-cover ring-1 ring-black/5" />
        <div className="min-w-0">
          <div className="flex items-center gap-1">
            <p className="t-name truncate text-[15px] font-semibold tracking-tight text-neutral-950">{item.name}</p>
            <Verified />
          </div>
          <p className="text-[13px] text-neutral-400">{item.handle}</p>
        </div>
      </div>
      <Quote text={item.quote} />
    </article>
  );
}

function Column({
  items,
  duration,
  reverse,
  className,
}: {
  items: typeof testimonials;
  duration: string;
  reverse?: boolean;
  className?: string;
}) {
  const loop = [...items, ...items, ...items];
  return (
    <div className={cn("group flex flex-col overflow-hidden", className)}>
      <div
        className="flex flex-col gap-5 py-2 animate-testimonial-up group-hover:[animation-play-state:paused]"
        style={{
          animationDuration: duration,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {loop.map((item, i) => (
          <Card key={`${item.name}-${i}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export function TestimonialsWall() {
  const colA = [testimonials[0], testimonials[3], testimonials[5]];
  const colB = [testimonials[1], testimonials[4], testimonials[2]];
  const colC = [testimonials[2], testimonials[0], testimonials[4]];
  const colD = [testimonials[5], testimonials[1], testimonials[3]];

  return (
    <section className="t-section relative w-full bg-apple-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="t-title text-center text-3xl font-bold tracking-tight text-neutral-950 md:text-[40px]">
          What Our Customers Say
        </h2>
        <p className="t-sub mx-auto mt-3 max-w-xl text-center text-[15px] text-neutral-500">
          Here's what some of our users have to say about Bustem.
        </p>
      </div>

      <div className="relative mx-auto mt-12 h-[49rem] max-w-7xl overflow-hidden px-5 md:px-8">
        <div className="t-fade-top pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-white to-transparent" />
        <div className="t-fade-bot pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-white to-transparent" />
        <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-3 xl:grid-cols-4">
          <Column items={colA} duration="36s" />
          <Column items={colB} duration="44s" reverse className="hidden md:flex" />
          <Column items={colC} duration="40s" className="hidden md:flex" />
          <Column items={colD} duration="48s" reverse className="hidden xl:flex" />
        </div>
      </div>
    </section>
  );
}
