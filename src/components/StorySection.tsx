import { site } from "@/lib/site";

export function StorySection() {
  return (
    <section className="bg-japi-navy">
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        {/* Heading is composed copy — edit freely. */}
        <h2 className="mb-6 font-display text-3xl text-japi-cream sm:text-4xl">
          Dulces hechos con cariño
        </h2>
        <p className="text-lg leading-relaxed text-japi-cream/90">
          {site.story}
        </p>
      </div>
    </section>
  );
}