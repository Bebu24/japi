import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="font-display text-6xl text-japi-rose">Japi</h1>
      <p className="max-w-md text-japi-navy/80">{site.fullName}</p>
      <WhatsAppCTA />
    </main>
  );
}