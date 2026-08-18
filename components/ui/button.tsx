import Link from "next/link";
import { cn } from "@/lib/utils";

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "line";
  className?: string;
}) {
  const styles = {
    primary:
      "bg-apple-ink text-[var(--on-ink)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] hover:opacity-90 active:scale-[0.98]",
    ghost:
      "bg-apple-white/80 text-apple-ink shadow-[inset_0_0_0_1px_rgba(128,128,128,0.22)] backdrop-blur-md hover:bg-apple-white",
    line: "text-apple-blue hover:underline underline-offset-4",
  } as const;

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-[12px] font-medium tracking-[-0.01em] transition duration-200",
        styles[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
