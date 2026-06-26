import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { StorySection } from "@/components/StorySection";
import { CatalogGrid } from "@/components/CatalogGrid";
import { LocationsSection } from "@/components/LocationsSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-japi-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <StorySection />
        <CatalogGrid />
        <LocationsSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}