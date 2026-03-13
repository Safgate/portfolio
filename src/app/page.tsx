import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { LiveProductDemo } from "@/components/sections/LiveProductDemo";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { ClientResults } from "@/components/sections/ClientResults";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <FeaturedProducts />
      <LiveProductDemo />
      <ProjectShowcase />
      <ClientResults />
      <Services />
      <Testimonials />
      <Contact />
    </main>
  );
}
