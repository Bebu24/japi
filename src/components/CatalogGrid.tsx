import Image from "next/image";
import { products, categories } from "@/lib/products";
import { site } from "@/lib/site";

function waHref(label: string) {
  const msg = `Hola, quiero información sobre ${label}`;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export function CatalogGrid() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-12 text-center font-display text-3xl text-japi-navy sm:text-4xl">
          Nuestro catálogo
        </h2>

        <div className="flex flex-col gap-14">
          {categories.map((category) => {
            const items = products.filter((p) => p.category === category.id);
            if (items.length === 0) return null;

            return (
              <div key={category.id} id={category.id} className="scroll-mt-24">
                <div className="mb-6 text-center">
                  <h3 className="font-display text-2xl text-japi-rose">
                    {category.label}
                  </h3>
                  {category.blurb && (
                    <p className="mx-auto mt-1 max-w-xl text-sm text-japi-navy/60">
                      {category.blurb}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((product) => (
                    <a
                      key={product.id}
                      href={waHref(product.waLabel ?? product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col overflow-hidden rounded-2xl border border-japi-navy/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="relative aspect-square w-full overflow-hidden">
                        {product.image ? (
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-japi-cream">
                            <span className="font-display text-2xl text-japi-navy/40">
                              Japi
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col gap-2 p-5">
                        <h4 className="font-display text-xl text-japi-navy">
                          {product.name}
                        </h4>
                        {product.description && (
                          <p className="text-sm text-japi-navy/70">
                            {product.description}
                          </p>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}