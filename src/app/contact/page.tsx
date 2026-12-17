import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Instagram,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import { CREPITE, WEEKLY_TOUR } from "@/lib/crepite-data";

export const metadata: Metadata = {
  title: "Contact & Devis — Rennes / Betton (35)",
  description:
    "Contacter Crépite (Crépite Food) à Betton & Rennes : téléphone 06 60 14 12 10, e-mail crepite.food@gmail.com, Instagram @crepite_food et Facebook. Devis food-truck et traiteur en Ille-et-Vilaine.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main id="contenu-principal" className="flex-1 bg-sand/55">
      <section className="border-b border-line-warm bg-bilig py-10 text-linen sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-wheat">
            Commandes &amp; Devis personnalisés
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-linen sm:text-5xl">
            Contacter {CREPITE.name}
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="flex flex-col justify-between rounded-3xl bg-bordeaux p-6 text-linen sm:p-8 lg:col-span-6">
            <div>
              <h2 className="font-serif text-3xl font-bold text-linen">
                Joindre {CREPITE.founderFirstName}
              </h2>
              <p className="mt-2 text-sm text-linen/80">
                Pour une demande de devis privatisation / traiteur en
                Ille-et-Vilaine ou une commande au camion.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3">
                <a
                  href={CREPITE.phone.href}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-wheat px-5 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-bilig transition-colors hover:bg-linen"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Appeler · {CREPITE.phone.display}</span>
                </a>
                <a
                  href={CREPITE.email.devisHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-linen px-5 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-bordeaux transition-colors hover:bg-sand"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{CREPITE.email.display}</span>
                </a>
                <a
                  href={CREPITE.links.googleMapsHq}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-linen/30 bg-bordeaux-dark px-4 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-linen transition-colors hover:border-wheat"
                >
                  <Navigation
                    className="h-4 w-4 shrink-0 text-wheat"
                    aria-hidden="true"
                  />
                  <span>Itinéraire Google Maps · Betton</span>
                </a>
              </div>

              <div className="mt-7 border-t border-linen/15 pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-wheat">
                  Réseaux &amp; recettes du moment
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={CREPITE.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-linen/25 bg-bordeaux-dark px-4 py-2.5 text-xs font-semibold text-linen hover:border-wheat"
                  >
                    <Instagram
                      className="h-4 w-4 text-wheat"
                      aria-hidden="true"
                    />
                    <span>Instagram {CREPITE.links.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={CREPITE.links.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-linen/25 bg-bordeaux-dark px-4 py-2.5 text-xs font-semibold text-linen hover:border-wheat"
                  >
                    <span>Facebook {CREPITE.links.facebookLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-linen/15 pt-5 text-xs text-linen/80">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-wheat" aria-hidden="true" />
                {CREPITE.address.full}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-wheat">
                <Star
                  className="h-3.5 w-3.5 fill-wheat text-wheat"
                  aria-hidden="true"
                />
                {CREPITE.rating.display}/5 ({CREPITE.rating.count} avis)
              </span>
            </div>
          </section>

          <section className="rounded-3xl border border-line-warm bg-linen p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-serif text-3xl font-bold text-bilig">
              Les 4 arrêts de la semaine
            </h2>
            <p className="mt-1.5 text-sm text-slate-warm">
              Accès direct Google Maps vers chaque emplacement du midi.
            </p>

            <ul className="mt-6 divide-y divide-line-warm">
              {WEEKLY_TOUR.map((stop) => (
                <li
                  key={stop.id}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-bordeaux">
                      {stop.dayName} {stop.serviceLabel} · {stop.timeDisplay}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-bilig">
                      {stop.spotName}
                    </p>
                    <p className="text-xs text-slate-warm">
                      {stop.street}, {stop.postalCode} {stop.city}
                    </p>
                  </div>
                  <a
                    href={stop.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-bordeaux/25 bg-sand px-3.5 py-2 text-xs font-bold text-bordeaux transition-colors hover:bg-bordeaux hover:text-linen"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Google Maps</span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-xs text-muted-warm">
              Vendredi, samedi et dimanche réservés aux{" "}
              <Link
                href="/traiteur"
                className="font-semibold text-bordeaux underline underline-offset-2"
              >
                privatisations et prestations traiteur sur devis
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
