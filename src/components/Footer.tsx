import { site } from "@/lib/site";

export function Footer() {
  const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    site.whatsappDefaultMessage
  )}`;

  return (
    <footer className="bg-japi-navy text-japi-cream">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="font-display text-2xl">{site.name}</span>
          <p className="text-sm text-japi-cream/80">{site.fullName}</p>

          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="text-sm hover:underline">
            WhatsApp: {site.whatsappDisplay}
          </a>

          <a
            href={site.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-japi-cream/10 transition-colors hover:bg-japi-cream/20"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9.8 0 1.6.1 1.6.1v2.4h-1.2c-1.2 0-1.6.8-1.6 1.5V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z" />
            </svg>
          </a>

          <p className="text-sm font-semibold text-japi-rose">
            #diloconobleas · #pontejapi
          </p>

          <p className="mt-4 text-xs text-japi-cream/60">
            © {new Date().getFullYear()} {site.name}. Cuautitlán Izcalli, Edo. de
            México.
          </p>
        </div>
      </div>
    </footer>
  );
}