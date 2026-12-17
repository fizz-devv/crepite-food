import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarHeart,
  MapPin,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { WeeklyTour } from "@/components/WeeklyTour";
import {
  CREPITE,
  buildFoodEstablishmentJsonLd,
} from "@/lib/crepite-data";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const jsonLd = buildFoodEstablishmentJsonLd();

  return (
    <main id="contenu-principal" className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Bloc 1 — Hero éditorial breton (lin chaud + bordeaux remorque + Mélinda) */}
      <section className="border-b border-line-warm bg-linen py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-line-warm bg-sand px-3.5 py-1.5 text-xs font-semibold text-bilig">
                <span className="flex items-center gap-0.5 text-wheat-gold">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-wheat-gold text-wheat-gold"
                      aria-hidden="true"
                    />
                  ))}
                </span>
                <span>
                  {CREPITE.rating.display}/5 · {CREPITE.rating.count}{" "}
                  {CREPITE.rating.source}
                </span>
              </div>

              <h1 className="mt-5 font-serif text-5xl font-bold leading-[1.03] tracking-tight text-bilig sm:text-6xl">
                Crêpes &amp; galettes{" "}
                <span className="italic text-bordeaux">originales</span>,{" "}
                cuisinées maison.
              </h1>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-warm">
                Installée en région rennaise depuis {CREPITE.launchedDisplay},
                Mélinda prépare au camion des galettes garnies et crêpes maison
                à base de produits frais et locaux — et accompagne vos{" "}
                <strong className="font-semibold text-bilig">
                  événements privés &amp; d&apos;entreprise
                </strong>{" "}
                en Ille-et-Vilaine.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/traiteur"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-bordeaux px-6 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-linen transition-colors hover:bg-bordeaux-dark"
                >
                  <span>Privatiser / Traiteur</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/tournee"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-bordeaux/30 bg-sand px-6 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-bordeaux transition-colors hover:border-bordeaux hover:bg-bordeaux hover:text-linen"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Où trouver le camion</span>
                </Link>
              </div>

              <p className="mt-5 text-xs font-medium text-muted-warm">
                Galettes dès 8&nbsp;€ · Formule Menu 14&nbsp;€ · Tournée lun.–jeu.
                midi &amp; privatisations sur devis
              </p>
            </div>

            {/* Composition 3 vraies photos : remorque bordeaux, auvent paille et galette La Louison */}
            <div className="grid grid-cols-12 gap-3.5 lg:col-span-6">
              <div className="relative col-span-12 aspect-[3/2] overflow-hidden rounded-3xl border border-line-warm bg-bilig shadow-sm">
                <Image
                  src="/images/melinda-crepite.webp"
                  alt={`Mélinda devant sa remorque bordeaux ${CREPITE.name} Food-Truck Crêpes et Galettes`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative col-span-6 aspect-[4/3] overflow-hidden rounded-2xl border border-line-warm bg-bilig shadow-sm">
                <Image
                  src="/images/remorque-crepite.jpg"
                  alt={`Remorque bois et paille ${CREPITE.name} ouverte en service à Rennes`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative col-span-6 aspect-[4/3] overflow-hidden rounded-2xl border border-line-warm bg-bilig shadow-sm">
                <Image
                  src="/images/galette-louison.jpg"
                  alt={`Galette de sarrasin maison La Louison — patates douces rôties, gorgonzola, noix et jambon serrano — ${CREPITE.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Deux univers complémentaires : Tournée midi & Traiteur événementiel */}
      <section className="border-b border-line-warm bg-sand/75 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="flex flex-col justify-between rounded-3xl border border-line-warm bg-linen p-6 sm:p-8">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-bordeaux text-linen">
                  <Truck className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-bordeaux">
                  Pause déjeuner · Lundi au jeudi
                </p>
                <h2 className="mt-1.5 font-serif text-3xl font-bold text-bilig">
                  Au food-truck chaque midi
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-warm">
                  Galettes de sarrasin originales, galettes-saucisses et crêpes
                  sucrées préparées minute sur les pôles d&apos;entreprises de
                  Cesson-Sévigné, Rennes et Saint-Grégoire.
                </p>
              </div>
              <Link
                href="/galettes-crepes"
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-bordeaux hover:underline"
              >
                <span>Découvrir nos spécialités</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>

            <article className="flex flex-col justify-between rounded-3xl bg-bilig p-6 text-linen sm:p-8">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-wheat text-bilig">
                  <CalendarHeart className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-wheat">
                  Entreprises &amp; Particuliers · Ille-et-Vilaine
                </p>
                <h2 className="mt-1.5 font-serif text-3xl font-bold text-linen">
                  Traiteur &amp; privatisations sur-mesure
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-linen/80">
                  Déplacement du camion ou livraison de plateaux traiteur :
                  séminaires, pots de départ, arbres de Noël, lendemains de
                  mariage, anniversaires et baptêmes.
                </p>
              </div>
              <Link
                href="/traiteur"
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-wheat hover:underline"
              >
                <span>Voir les formules événements</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Bloc 3 — Planning de la semaine en direct */}
      <section className="bg-linen py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-bordeaux">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Rennes Métropole</span>
              </p>
              <h2 className="mt-1 font-serif text-4xl font-bold text-bilig">
                La tournée de la semaine
              </h2>
            </div>
            <Link
              href="/tournee"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-bordeaux underline decoration-wheat-gold decoration-2 underline-offset-4 hover:text-bordeaux-dark"
            >
              <span>Horaires &amp; moyens de paiement</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7">
            <WeeklyTour compact />
          </div>
        </div>
      </section>
    </main>
  );
}
