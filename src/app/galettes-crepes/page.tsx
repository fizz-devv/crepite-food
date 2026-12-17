import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Instagram, Leaf, Phone } from "lucide-react";
import {
  BOISSONS_CARTE,
  CREPES_CARTE,
  CREPITE,
  FORMULE_MENU,
  GALETTES_CARTE,
} from "@/lib/crepite-data";

export const metadata: Metadata = {
  title: "La Carte — Galettes Sarrasin, Crêpes Froment & Boissons",
  description:
    "Carte saisonnière de Crépite à Rennes : galettes de sarrasin maison dès 8 € (La Basile, La Gabin, La Gaspard, La Louison), crêpes froment dès 3,50 €, cidre Le Lamballais, bière Skumenn et Formule Menu à 14 €.",
  alternates: {
    canonical: "/galettes-crepes",
  },
};

export default function GalettesCrepesPage() {
  return (
    <main id="contenu-principal" className="flex-1">
      {/* Bloc 1 — En-tête + Formule Menu 14 € */}
      <section className="border-b border-line-warm bg-bilig py-10 text-linen sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-wheat">
                Carte Automne · Produits frais &amp; locaux
              </p>
              <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-linen sm:text-5xl">
                Galettes de sarrasin &amp; crêpes maison
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-linen/80">
                Des recettes originales préparées minute au camion. La carte
                évolue au rythme des saisons — retrouvez les suggestions du
                moment sur{" "}
                <a
                  href={CREPITE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-wheat underline underline-offset-2"
                >
                  {CREPITE.links.instagramHandle}
                </a>
                .
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-wheat/30 bg-bordeaux p-6 text-linen shadow-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-wheat">
                    {FORMULE_MENU.title}
                  </p>
                  <p className="font-serif text-4xl font-bold text-wheat">
                    {FORMULE_MENU.price}
                  </p>
                </div>
                <p className="mt-2 text-base font-semibold text-linen">
                  {FORMULE_MENU.composition}
                </p>
                <p className="mt-1 text-xs text-linen/75">
                  Boisson au choix : {FORMULE_MENU.drinksNote}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Galettes Sarrasin (transcrites de la Carte Automne) + photo réelle La Louison */}
      <section className="border-b border-line-warm bg-linen py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-bordeaux">
                    Salé · Blé noir
                  </p>
                  <h2 className="mt-1 font-serif text-4xl font-bold text-bilig">
                    Galettes Sarrasin
                  </h2>
                </div>
                <p className="inline-flex items-center gap-1.5 rounded-full border border-line-warm bg-sand px-3 py-1 text-xs font-semibold text-slate-warm">
                  <Leaf
                    className="h-3.5 w-3.5 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>Adaptables en version végé sur demande</span>
                </p>
              </div>

              <ul className="mt-6 divide-y divide-line-warm rounded-3xl border border-line-warm bg-sand/45 px-5 sm:px-7">
                {GALETTES_CARTE.map((item) => (
                  <li key={item.name} className="py-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-2xl font-bold text-bilig">
                        {item.name}
                      </h3>
                      <span className="shrink-0 font-serif text-2xl font-bold text-bordeaux">
                        {item.price}
                      </span>
                    </div>
                    {item.description ? (
                      <p className="mt-1 text-sm text-slate-warm">
                        {item.description}
                      </p>
                    ) : null}
                    {item.note ? (
                      <p className="mt-1.5 text-xs font-medium text-muted-warm">
                        {item.note}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
              <figure className="overflow-hidden rounded-3xl border border-line-warm bg-sand/50">
                <div className="relative aspect-[4/5] bg-bilig">
                  <Image
                    src="/images/galette-louison.jpg"
                    alt="Galette de sarrasin La Louison : patates douces rôties au miel, gorgonzola, noix concassées et jambon serrano — Crépite"
                    fill
                    priority
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-medium text-slate-warm">
                  <strong className="text-bilig">La Louison</strong> — patates
                  douces au miel, gorgonzola, noix &amp; serrano
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-3xl border border-line-warm bg-sand/50">
                <div className="relative aspect-[4/4] bg-bilig">
                  <Image
                    src="/images/crepe-framboises.jpg"
                    alt="Crêpe froment maison garnie — Crépite Food à Rennes"
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-medium text-slate-warm">
                  <strong className="text-bilig">Crêpes froment</strong> —
                  pâte maison &amp; garnitures gourmandes
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 3 — Crêpes Froment & Boissons locales */}
      <section className="bg-sand/65 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-line-warm bg-linen p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-bordeaux">
                Sucré · Fait maison
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-bilig">
                Crêpes Froment
              </h2>

              <ul className="mt-5 divide-y divide-line-warm">
                {CREPES_CARTE.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-bilig">
                        {item.name}
                      </p>
                      {item.note ? (
                        <p className="text-xs text-muted-warm">{item.note}</p>
                      ) : null}
                    </div>
                    <span className="shrink-0 font-serif text-xl font-bold text-bordeaux">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="flex flex-col justify-between rounded-3xl border border-line-warm bg-linen p-6 sm:p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-bordeaux">
                  Sélection bretonne &amp; bio
                </p>
                <h2 className="mt-1 font-serif text-3xl font-bold text-bilig">
                  Boissons
                </h2>

                <ul className="mt-5 divide-y divide-line-warm">
                  {BOISSONS_CARTE.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-baseline justify-between gap-4 py-3.5"
                    >
                      <p className="text-sm font-semibold text-bilig">
                        {item.name}
                      </p>
                      <span className="shrink-0 font-serif text-xl font-bold text-bordeaux">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-line-warm pt-5">
                <a
                  href={CREPITE.phone.href}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-bordeaux px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-linen transition-colors hover:bg-bordeaux-dark"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{CREPITE.phone.display}</span>
                </a>
                <a
                  href={CREPITE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-bordeaux/25 bg-sand px-4 py-2.5 text-xs font-bold text-bordeaux transition-colors hover:bg-bordeaux hover:text-linen"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{CREPITE.links.instagramHandle}</span>
                </a>
                <Link
                  href="/traiteur"
                  className="inline-flex items-center justify-center gap-1 rounded-full px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-bilig hover:text-bordeaux"
                >
                  <span>Devis traiteur</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
