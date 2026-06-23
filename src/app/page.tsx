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
      <SiteHeader />
      <main>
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