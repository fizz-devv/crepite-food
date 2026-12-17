import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Instagram, Phone } from "lucide-react";
import { CREPITE, SPECIALTIES } from "@/lib/crepite-data";

export const metadata: Metadata = {
  title: "Galettes, Crêpes Maison & Plateaux — Rennes / Betton",
  description:
    "Découvrez la cuisine maison de Crépite : galettes de sarrasin aux recettes originales, galettes-saucisses (option végétale), crêpes sucrées garnies, plateaux mignardises apéro et goûters sucrés à Rennes.",
  alternates: {
    canonical: "/galettes-crepes",
  },
};

export default function GalettesCrepesPage() {
  return (
    <main id="contenu-principal" className="flex-1">
      {/* Bloc 1 — En-tête + photo réelle goûter crêpes & buffet */}
      <section className="border-b border-line-warm bg-bilig py-10 text-linen sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-wheat">
                Produits frais &amp; locaux · Fait maison
              </p>
              <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-linen sm:text-5xl">
                Galettes de sarrasin &amp; crêpes originales
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-linen/80">
                Chaque recette est cuisinée maison avec des ingrédients frais et
                locaux. La carte du camion se renouvelle régulièrement au fil
                des saisons.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-linen/15 bg-bilig-soft">
                <Image
                  src="/images/plateau-crepes-gouter.jpg"
                  alt={`Plateaux de crêpes sucrées pliées, brochettes de fruits frais et garnitures — ${CREPITE.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Les 3 piliers vérifiés (sans inventer de tarifs non publiés) */}
      <section className="border-b border-line-warm bg-linen py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SPECIALTIES.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-3xl border border-line-warm bg-sand/55 p-6 sm:p-7"
              >
                <div>
                  <span className="inline-block rounded-full bg-bordeaux px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-linen">
                    {item.tag}
                  </span>
                  <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-bilig">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-warm">
                    {item.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-line-warm pt-4 text-sm text-bilig">
                    {item.highlights.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-bordeaux"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bloc 3 — Ardoise du moment & galerie réelle */}
      <section className="bg-sand/65 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-3xl border border-line-warm bg-linen p-6 sm:p-8 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-3.5 lg:col-span-6">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-line-warm bg-bilig">
                <Image
                  src="/images/plateau-apero-galettes.jpg"
                  alt={`Mini-galettes garnies de crèmes et mousses maison — ${CREPITE.name}`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-line-warm bg-bilig">
                <Image
                  src="/images/buffet-traiteur.jpg"
                  alt={`Roulés de galettes, mini-blinis et chips de sarrasin maison — ${CREPITE.name}`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-bordeaux">
                Recettes &amp; tarifs de la semaine
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-bilig sm:text-4xl">
                L&apos;ardoise évolue chaque semaine
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-warm">
                Pour découvrir les recettes originales du moment, les
                suggestions de saison ou commander des crêpes et galettes à
                l&apos;unité, suivez{" "}
                <strong className="font-semibold text-bilig">
                  {CREPITE.links.instagramHandle}
                </strong>{" "}
                ou appelez directement Mélinda.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={CREPITE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-bordeaux px-5 py-3 text-xs font-bold uppercase tracking-wider text-linen transition-colors hover:bg-bordeaux-dark"
                >
                  <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Voir sur {CREPITE.links.instagramHandle}</span>
                </a>
                <a
                  href={CREPITE.phone.href}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-bordeaux/25 bg-sand px-5 py-3 text-xs font-bold uppercase tracking-wider text-bordeaux transition-colors hover:bg-bordeaux hover:text-linen"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{CREPITE.phone.display}</span>
                </a>
                <Link
                  href="/traiteur"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-3 text-xs font-bold uppercase tracking-wider text-bilig hover:text-bordeaux"
                >
                  <span>Devis événements</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
