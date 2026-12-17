import Image from "next/image";
import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { CREPITE, NAV_ITEMS } from "@/lib/crepite-data";

export function Footer() {
  return (
    <footer className="border-t border-line-warm bg-bilig pb-24 text-linen/85 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-wheat/40 bg-bordeaux">
                <Image
                  src="/images/logo-crepite-bordeaux.jpg"
                  alt={`Logo ${CREPITE.name}`}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <div>
                <p className="font-serif text-2xl font-bold text-linen">
                  {CREPITE.name}
                </p>
                <p className="text-xs tracking-wide text-wheat">
                  Food-truck &amp; Traiteur · Rennes / Betton (35)
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-linen/70">
              Crêpes et galettes aux recettes originales maison, préparées avec
              des produits frais et locaux pour vos déjeuners en région rennaise
              et vos événements privés ou professionnels.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-wheat">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-linen/75 transition-colors hover:text-wheat"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/mentions-legales"
                  className="text-linen/75 transition-colors hover:text-wheat"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-wheat">
              Contact direct
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={CREPITE.phone.href}
                  className="inline-flex items-center gap-2.5 font-semibold text-linen hover:text-wheat"
                >
                  <Phone className="h-4 w-4 text-wheat-gold" aria-hidden="true" />
                  <span>{CREPITE.phone.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={CREPITE.email.href}
                  className="inline-flex items-center gap-2.5 text-linen/80 hover:text-wheat"
                >
                  <Mail className="h-4 w-4 text-wheat-gold" aria-hidden="true" />
                  <span>{CREPITE.email.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={CREPITE.links.googleMapsHq}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 text-linen/80 hover:text-wheat"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-wheat-gold"
                    aria-hidden="true"
                  />
                  <span>{CREPITE.address.full}</span>
                </a>
              </li>
              <li className="flex items-center gap-4 pt-1">
                <a
                  href={CREPITE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-wheat hover:underline"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{CREPITE.links.instagramHandle}</span>
                </a>
                <a
                  href={CREPITE.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-wheat hover:underline"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-linen/10 pt-6 text-xs text-linen/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {CREPITE.name} — {CREPITE.legalName} (
            {CREPITE.address.city}, 35)
          </p>
          <p>
            SIREN {CREPITE.siren} · {CREPITE.rcs}
          </p>
        </div>
      </div>
    </footer>
  );
}
