import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bustem | DMCA Takedown & Brand Protection Services",
  description:
    "Stop copycats with Bustem. Our DMCA takedown service removes infringing websites, counterfeit products, and fake ads—protecting your brand reputation and revenue.",
  icons: {
    icon: "/original/kFNJq2nL2be2ttCfCdyobmvNI.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("bustem-theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased text-apple-ink bg-apple-bg`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
