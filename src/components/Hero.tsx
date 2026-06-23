import Image from "next/image";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";

export function Hero() {
  return (
    <section className="bg-japi-cream">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 py-16 text-center sm:py-24">
        <Image
          src="/japi-logo.jpg"
          alt="Japi — Obleas y dulces tradicionales"
          width={180}
          height={180}
          priority
          className="rounded-full"
        />

        <h1 className="font-display text-4xl leading-tight text-japi-navy sm:text-5xl">
          Obleas y dulces tradicionales
        </h1>

        <p className="max-w-xl text-lg text-japi-navy/80">
          Dulces tradicionales para ti y para tus eventos especiales: baby
          showers, XV años, graduaciones, bautismos, bodas y festividades.
        </p>

        <WhatsAppCTA />

        <p className="text-sm font-semibold text-japi-rose">
          #diloconobleas · #pontejapi
        </p>
      </div>
    </section>
  );
}