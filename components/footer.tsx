import { solutions } from "@/lib/content";

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-black/5 bg-apple-white px-5 pt-16 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <img src="/original/kFNJq2nL2be2ttCfCdyobmvNI.png" alt="" className="logo-mark h-7 w-7" />
            <span className="text-[15px] font-semibold tracking-tight">Bustem</span>
          </div>
          <p className="mt-4 text-sm text-apple-muted">DMCA takedown & brand protection for eCom brands.</p>
          <div className="mt-4 flex gap-3 text-xs text-apple-muted">
            <a href="https://x.com/Bustem__">X</a>
            <a href="https://www.youtube.com/@BustemAI">YouTube</a>
            <a href="https://bustem.com">Trustpilot</a>
            <a href="https://bustem.com">Product Hunt</a>
            <a href="https://bustem.com">G2</a>
          </div>
        </div>
        <div>
          <p className="mb-3 text-[11px] font-medium uppercase tracking-widest text-apple-muted">Solutions</p>
          <div className="grid gap-2 text-[13px] text-apple-muted">
            {solutions.slice(0, 9).map(([label, href]) => (
              <a key={label} href={href} className="hover:text-apple-ink">
                {label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 text-[11px] font-medium uppercase tracking-widest text-apple-muted">More</p>
          <div className="grid gap-2 text-[13px] text-apple-muted">
            {solutions.slice(9).map(([label, href]) => (
              <a key={label} href={href} className="hover:text-apple-ink">
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="text-[13px] text-apple-muted">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-widest">Company</p>
          <div className="grid gap-2">
            <a href="https://bustem.com">Home</a>
            <a href="https://bustem.com/blog">Blog</a>
            <a href="https://bustem.com/company/privacy-policy">Privacy Policy</a>
            <a href="https://bustem.com/company/terms-conditions">Terms & Conditions</a>
            <a href="https://bustem.com/careers">Careers</a>
            <a href="https://bustem.com/about">About</a>
            <a href="https://bustem.com/#faqs">FAQ’s</a>
            <a href="https://bustem.com/company/dispute-report">Dispute a Report</a>
          </div>
          <p className="mt-6">
            <a href="mailto:support@bustem.co">support@bustem.co</a>
          </p>
          <p className="mt-2">131 Continental Dr, Suite 305</p>
          <p>Newark, DE 19713</p>
          <p className="mt-2">646-632-9921</p>
        </div>
      </div>
      <p className="mx-auto mt-16 max-w-6xl text-xs text-apple-muted">© Bustem 2026</p>
      <div className="bustem-mark-wrap mx-auto mt-8 max-w-[1400px] text-center">
        <p className="bustem-mark">Bustem</p>
      </div>
    </footer>
  );
}
