import Image from "next/image";
import { site } from "@/lib/site";

function mapsUrl(name: string, address: string) {
  const query = encodeURIComponent(`${name}, ${address}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function LocationsSection() {
  return (
    <section className="bg-japi-cream">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-3 text-center font-display text-3xl text-japi-navy sm:text-4xl">
          Dónde encontrarnos
        </h2>
        <p className="mb-10 text-center text-japi-navy/70">
          Encuentra nuestros productos en estos puntos de venta.
        </p>

        <div className="flex flex-wrap justify-center gap-5">
          {site.pointsOfSale.map((place) => (
            <article
              key={place.name}
              className="w-full rounded-2xl border border-japi-navy/10 bg-white p-5 sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)]"
            >
              <div className="flex items-center gap-3">
                {place.logo ? (
                  <Image
                    src={place.logo}
                    alt={place.name}
                    width={48}
                    height={48}
                    className="h-12 w-12 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-japi-rose/10 font-display text-lg text-japi-rose">
                    {place.name.charAt(0)}
                  </div>
                )}
                <h3 className="font-display text-lg leading-tight text-japi-navy">
                  {place.name}
                </h3>
              </div>

              <p className="mt-3 text-sm text-japi-navy/70">{place.address}</p>

              <a
                href={mapsUrl(place.name, place.address)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-semibold text-japi-rose hover:underline"
              >
                Cómo llegar →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}