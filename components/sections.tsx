"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Shield, Slack, Timer, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow, Section } from "@/components/ui/section";
import { Reveal, Surface } from "@/components/ui/reveal";
import { WorldMap } from "@/components/world-map";
import { BOOK } from "@/lib/utils";
import { faqs, logos, platforms } from "@/lib/content";

export function LogoCloud() {
  const row = [...logos, ...logos];
  return (
    <Section className="py-8 md:py-12">
      <p className="mb-8 text-center text-sm text-apple-muted">
        Trusted by <span className="font-semibold text-apple-ink">160+</span> leading eCommerce brands
      </p>
      <div className="mask-fade overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-14">
          {row.map((logo, i) => (
            <img
              key={`${logo.src}-${i}`}
              src={logo.src}
              alt={logo.alt}
              className="h-5 w-auto max-w-[92px] object-contain opacity-50 grayscale"
            />
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Costs() {
  return (
    <Section id="costs">
      <Reveal className="mx-auto max-w-3xl text-center">
        <Eyebrow>See the Real Cost of Copycats</Eyebrow>
        <h2 className="display text-3xl text-apple-ink md:text-5xl">The Real Costs of Copycats</h2>
        <p className="mt-4 text-[17px] text-apple-muted">Copycats aren’t just annoying, they’re bleeding your brand dry.</p>
      </Reveal>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        <Surface>
          <div className="p-7">
            <div className="mb-5 space-y-3 rounded-2xl bg-apple-bg p-4">
              <div className="rounded-xl bg-apple-white p-3">
                <p className="text-xs text-apple-muted">Monica R</p>
                <p className="text-sm">You sent me the wrong product. I’ve attached a photo.</p>
              </div>
              <div className="rounded-xl bg-apple-white p-3">
                <p className="text-xs text-apple-muted">Jordan M</p>
                <p className="text-sm">Ordered this and never got it. Total waste of money.</p>
              </div>
            </div>
            <h3 className="text-lg font-semibold tracking-tight">Destroyed Reputation</h3>
            <p className="mt-2 text-sm leading-relaxed text-apple-muted">
              Customers don’t blame scammers. They blame you. Bad reviews pile up, support tickets flood in, and trust vanishes overnight.
            </p>
          </div>
        </Surface>
        <Surface delay={0.08}>
          <div className="p-7">
            <div className="mb-5 rounded-2xl bg-apple-bg p-5">
              <p className="text-xs text-apple-muted">Expected earnings</p>
              <p className="display text-3xl">$46,308</p>
              <p className="mt-1 text-sm text-red-500">-21,420.00$</p>
            </div>
            <h3 className="text-lg font-semibold tracking-tight">Stolen Revenue</h3>
            <p className="mt-2 text-sm leading-relaxed text-apple-muted">
              Every fake sale is money gone. Brands lose <b className="text-apple-ink">8–15% of revenue</b> to copycats, cutting into growth and long-term profit.
            </p>
          </div>
        </Surface>
        <Surface delay={0.16} className="overflow-hidden">
          <div className="p-7">
            <img src="/generated/hero-still.png" alt="" className="mb-5 h-36 w-full rounded-2xl object-cover" />
            <h3 className="text-lg font-semibold tracking-tight">Bleeding Ad Spend & SEO</h3>
            <p className="mt-2 text-sm leading-relaxed text-apple-muted">
              Copycats bid on your keywords, driving up CPM's and CPC's. They flood Google with clones and bury your rankings. You spend more, get less.
            </p>
          </div>
        </Surface>
      </div>
    </Section>
  );
}

export function Product() {
  return (
    <Section id="product">
      <Reveal className="mx-auto max-w-3xl text-center">
        <Eyebrow>AI Detection. Human Enforcement. Zero Mercy.</Eyebrow>
        <h2 className="display text-3xl text-apple-ink md:text-5xl">AI Detection. Human Enforcement. Zero Mercy.</h2>
      </Reveal>
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <Surface className="group overflow-hidden">
          <img src="/original/Q1fdFXmCsfS6L9yNqRKBCxQQNNg.png" alt="Bustem dashboard" className="w-full object-cover" />
          <div className="p-7">
            <h3 className="text-xl font-semibold tracking-tight">AI-Powered Detection</h3>
            <p className="mt-2 text-sm text-apple-muted">
              We scan billions of sites, marketplaces, and platforms daily. Image recognition, keyword sweeps, reverse searches, copycats can’t hide.
            </p>
          </div>
        </Surface>
        <div className="grid gap-6">
          <Surface delay={0.08} className="grid gap-4 p-7 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold tracking-tight">Human Verification</h3>
              <p className="mt-2 text-sm text-apple-muted">
                AI flags listings, humans confirm. Our expert enforcement team cuts the noise and false alarms so only real infringers get through.
              </p>
              <div className="mt-5 flex gap-2">
                <span className="border border-red-900/20 px-4 py-2 text-sm text-red-800">Decline</span>
                <span className="border border-emerald-900/20 px-4 py-2 text-sm text-emerald-800">Approve</span>
              </div>
            </div>
            <img src="/original/5FGNb8DUr57GDMXGEKdvnHwPDw.png" alt="Flagged product" className="h-40 w-full rounded-2xl object-cover md:h-full" />
          </Surface>
          <Surface delay={0.14} className="grid gap-4 p-7 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold tracking-tight">You Stay in Control</h3>
              <p className="mt-2 text-sm text-apple-muted">
                Nothing moves without your approval. Review flagged cases in seconds, approve, and we strike. No mistakes, no friendly fire.
              </p>
            </div>
            <img src="/original/ItPnL2g3ozVWvltH2JUNJhSO0zc.png" alt="Original product" className="h-40 w-full rounded-2xl object-cover md:h-full" />
          </Surface>
        </div>
      </div>
      <Surface delay={0.1} className="mt-6 overflow-hidden p-7 md:flex md:items-center md:gap-8">
        <img src="/generated/dashboard-mock.png" alt="Enforcement command center" className="mb-5 h-48 w-full rounded-2xl object-cover md:mb-0 md:h-56 md:w-80" />
        <div>
          <h3 className="text-xl font-semibold tracking-tight">Specialists Finish the Job</h3>
          <p className="mt-2 max-w-2xl text-sm text-apple-muted">
            DMCA takedowns, domain seizures, host shutdowns, payment processor lockouts. We don’t stop until the infringer is deleted.
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-widest text-red-500">This site has been taken down</p>
        </div>
      </Surface>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {[
          ["100K+", "Fakes Crushed", "From fake sites to TikTok Shop sellers, 100k+ takedowns."],
          ["$1M+", "Sales Reclaimed", "We track real dollars saved, real ROI, not vanity metrics."],
          ["160+", "Brands Protected", "Protecting everything from Startups to 9-figure giants."],
        ].map(([stat, label, copy], i) => (
          <Surface key={label} delay={i * 0.08} className="p-7">
            <p className="display text-4xl">{stat}</p>
            <p className="mt-2 font-semibold tracking-tight">{label}</p>
            <p className="mt-1 text-sm text-apple-muted">{copy}</p>
          </Surface>
        ))}
      </div>
    </Section>
  );
}

export function ClientsMap() {
  return (
    <div className="bg-apple-stage text-[#efe8dc]">
      <Section id="clients">
        <Reveal className="mb-12 max-w-3xl">
          <p className="kicker mb-5 text-white/50">New York command center</p>
          <h2 className="display text-3xl md:text-5xl">
            160+ brands, one hub in <span className="gradient-text">New York</span>
          </h2>
          <p className="mt-4 text-[17px] text-white/55">
            Every client on this map traces back to Bustem HQ. Live enforcement, routed from NYC to every marketplace on earth.
          </p>
        </Reveal>
        <Reveal>
          <WorldMap />
        </Reveal>
      </Section>
    </div>
  );
}

export function Comparison() {
  const cards = [
    { title: "Virtual Assistant", copy: "VAs don’t know IP law or platform loopholes." },
    { title: "In-house team", copy: "Already stretched thin. No bandwidth or expertise." },
    { title: "Lawyers", copy: "$500/hr to fill out forms. Costly, slow, and still lose to scammers." },
  ];
  return (
    <Section>
      <Reveal>
        <h2 className="display text-center text-3xl text-apple-ink md:text-5xl">
          Don't Even Think About Comparing Us to VA
        </h2>
        <p className="mt-3 text-center text-sm text-apple-muted">Price · Experience · Speed · Scalability</p>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {cards.map((card, i) => (
          <Surface key={card.title} delay={i * 0.08} className="p-7">
            <p className="text-[11px] font-medium uppercase tracking-widest text-apple-muted">vs</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">{card.title}</h3>
            <p className="mt-3 text-sm text-apple-muted">{card.copy}</p>
          </Surface>
        ))}
      </div>
    </Section>
  );
}

export function Platforms() {
  return (
    <Section>
      <Reveal>
        <h2 className="display text-center text-3xl text-apple-ink md:text-5xl">Supporting All Major Platforms</h2>
      </Reveal>
      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {platforms.map((p) => (
          <span
            key={p}
            className="rounded-full bg-apple-white px-4 py-2 text-[13px] text-apple-ink/80 shadow-sm ring-1 ring-black/10"
          >
            {p}
          </span>
        ))}
      </div>
      <p className="mt-5 text-center text-sm text-apple-muted">+ full coverage on 147 more!</p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          [Shield, "Boutique Approach", "Direct access to Oliver (founder), CTO, COO, and lead agent in Slack, no faceless software."],
          [Check, "No Annuals, No Lock-Ins", "Stay because we deliver, not because you're trapped in a contract. If we don't crush it, walk anytime."],
          [Timer, "24/7 Monitoring", "Copycats don’t sleep. Neither do we. Our scanners nuke infringers across every major platform, 24/7."],
          [Zap, "500% ROI Guarantee", "See how much you're losing and how much we're putting back in your pocket. If we can’t deliver at least 5x ROI, you shouldn’t work with us."],
          [ArrowUpRight, "Week & Month Reports", "Crystal-clear reports weekly and monthly on takedowns, wins, stats and financial impact in Slack."],
          [Slack, "Slack Support", "No tickets. No “3-5 business days.” We’re in Slack with you, responding within 30 minutes."],
        ].map(([Icon, title, copy], i) => (
          <Surface key={title as string} delay={(i % 3) * 0.06} className="p-7">
            <Icon className="mb-4 h-5 w-5 text-apple-blue" />
            <h3 className="font-semibold tracking-tight">{title as string}</h3>
            <p className="mt-2 text-sm text-apple-muted">{copy as string}</p>
          </Surface>
        ))}
      </div>
    </Section>
  );
}

export function Path() {
  const steps = [
    {
      title: "Call with Brand Protection Expert",
      copy: "Quick call to map threats, gameplan and show exactly how we’ll defend your brand. Optional if you’re ready to dive in.",
      img: "/original/AIxZKKpo2WQTIukBRmEjhEpOIM.png",
    },
    {
      title: "Onboard and Sign Contract",
      copy: "Complete a simple Power of Attorney and short intake. Takes <30 minutes, then we’re ready to strike.",
      img: "/original/zGQuNOpUslccxfhmLXyP4Qq4L0.png",
    },
    {
      title: "Dedicated Slack Channel",
      copy: "Dedicated channel with our team: real-time alerts, rapid responses, weekly summaries and direct access to leadership.",
      img: "/original/b3equiSA4xmpyl0cbynSIFI4TUs.png",
    },
    {
      title: "Access to Dedicated Dashboard",
      copy: "Full visibility. Track takedowns, success rates, and real financial impact, all inside our platform.",
      img: "/original/1uYIPNqr3elILIek7MmAYj6gAw.png",
    },
  ];
  return (
    <Section id="path">
      <Reveal>
        <h2 className="display text-center text-3xl text-apple-ink md:text-5xl">The Path to Your First Takedown</h2>
      </Reveal>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {steps.map((s, i) => (
          <Surface key={s.title} delay={(i % 2) * 0.08} className="group overflow-hidden">
            <div className="overflow-hidden">
              <img src={s.img} alt="" className="h-52 w-full object-cover object-top" />
            </div>
            <div className="p-7">
              <p className="text-xs font-medium text-apple-blue">0{i + 1}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm text-apple-muted">{s.copy}</p>
            </div>
          </Surface>
        ))}
      </div>
    </Section>
  );
}

export function Founder() {
  return (
    <Section>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="grid overflow-hidden rounded-[32px] bg-black text-white lg:grid-cols-[0.9fr_1.1fr]"
      >
        <img src="/original/kLEHJwqZiJ1YfdSRdZtrOM3GA.png" alt="Oliver Brocato" className="h-full min-h-[420px] w-full object-cover" />
        <div className="p-8 md:p-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/40">Oliver Brocato · Founder | CEO</p>
          <p className="display mt-5 text-2xl leading-snug md:text-3xl">
            I know how painful it is when copycats steal your sales and destroy your brand trust.
          </p>
          <p className="mt-5 text-white/65">I scaled Tabs Chocolate from $0 to $11M and had to find every kind of attack along the way:</p>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li>- Counterfeits flooding from China</li>
            <li>- Scammers cloning our site overnight</li>
            <li>- Bad actors hijacking our ads</li>
            <li>- Copycats multiplying nonstop</li>
          </ul>
          <p className="mt-5 text-white/75">That's why I built Bustem - so founders don't have to fight this war alone.</p>
          <p className="mt-3 text-xl font-semibold tracking-tight text-[#2997ff]">
            Let me show you how we protect your brand and crush copycats before they cost you millions.
          </p>
          <div className="mt-8">
            <Button href={BOOK}>Book a Call with the Founder</Button>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="faqs">
      <Reveal>
        <h2 className="display text-center text-3xl text-apple-ink md:text-5xl">Frequently Asked Questions</h2>
      </Reveal>
      <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-[28px] bg-apple-white shadow-apple">
        {faqs.map((item, i) => (
          <button
            key={item.q}
            onClick={() => setOpen(i === open ? -1 : i)}
            className="block w-full border-b border-black/[0.05] px-7 py-5 text-left last:border-0 hover:bg-apple-bg/60"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="font-semibold tracking-tight">{item.q}</p>
              <span className="text-apple-muted transition-transform duration-300" style={{ transform: open === i ? "rotate(45deg)" : "none" }}>
                +
              </span>
            </div>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.p
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden text-sm leading-relaxed text-apple-muted"
                >
                  <span className="mt-3 block pb-1">{item.a}</span>
                </motion.p>
              )}
            </AnimatePresence>
          </button>
        ))}
      </div>
    </Section>
  );
}

export function Scan() {
  return (
    <Section id="scan">
      <Surface lift={false} className="overflow-hidden p-7 md:p-12">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <Eyebrow>Free 15-Min 360° Threat Report</Eyebrow>
            <h2 className="display text-3xl text-apple-ink md:text-4xl">FREE 360° Threat Scan</h2>
            <ul className="mt-6 space-y-3 text-sm text-apple-muted">
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 text-apple-blue" /> We pull live results on the call
              </li>
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 text-apple-blue" /> We estimate your lost revenue
              </li>
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 text-apple-blue" /> See how our software + team shut them down
              </li>
            </ul>
            <p className="mt-4 text-sm text-apple-muted">Keep the report even if you don't hire us.</p>
            <div className="mt-8">
              <Button href={BOOK} className="px-6 py-3.5">
                Book your event
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </div>
          </div>
          <iframe
            title="Book a free brand protection strategy call"
            src={BOOK}
            className="min-h-[520px] w-full rounded-2xl border border-black/8 bg-white"
          />
        </div>
      </Surface>
    </Section>
  );
}

export function FloatingBook() {
  return (
    <motion.a
      href={BOOK}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.08, y: -3 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[#1d1d1f] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
      aria-label="Book a call"
    >
      <Timer className="h-5 w-5" />
    </motion.a>
  );
}
