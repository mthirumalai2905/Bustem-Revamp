import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Footer } from "@/components/footer";
import { TestimonialsWall } from "@/components/testimonials-wall";
import {
  ClientsMap,
  Comparison,
  Costs,
  Faq,
  FloatingBook,
  Founder,
  LogoCloud,
  Path,
  Platforms,
  Product,
  Scan,
} from "@/components/sections";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <LogoCloud />
      <Costs />
      <Product />
      <ClientsMap />
      <Comparison />
      <Platforms />
      <TestimonialsWall />
      <Path />
      <Founder />
      <Faq />
      <Scan />
      <Footer />
      <FloatingBook />
    </main>
  );
}
