import type { Metadata } from "next";
import Image from "next/image";
import {
  Building2,
  Check,
  Heart,
  Mail,
  Phone,
  Star,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import {
  CATERING_GALLERY,
  CREPITE,
  EVENT_REVIEWS,
} from "@/lib/crepite-data";

export const metadata: Metadata = {
  title:
    "Traiteur & Privatisation Food-Truck à Rennes — Mariages, Séminaires & Anniversaires",
  description:
    "Privatisez le food-truck Crépite ou commandez vos plateaux traiteur (livraison possible) en Ille-et-Vilaine : séminaires, animations salariés, arbres de Noël, mariages, baptêmes, anniversaires. Devis personnalisé.",
  alternates: {
    canonical: "/traiteur",
  },
};

export default function TraiteurPage() {
  return (
    <main id="contenu-principal" className="flex-1">
      {/* Bloc 1 — Hero Traiteur & Privatisation bordeaux profond */}
      <section className="border-b border-line-warm bg-bordeaux py-12 text-linen sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full border border-wheat/40 bg-bordeaux-dark px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-wheat">
                Ille-et-Vilaine (35) · Food-truck &amp; Livraison
              </span>
              <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-linen sm:text-5xl">
                Privatisez {CREPITE.name} pour vos événements
              </h1>
              <p className="mt-4 text-base leading-relaxed text-linen/85">
                Que vous organisiez un séminaire d&apos;entreprise, un lendemain
                de mariage, un baptême ou un anniversaire, Mélinda vous propose
                une prestation sur-mesure : au camion ou en plateaux traiteur
                livrés.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={CREPITE.email.devisHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-wheat px-6 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-bilig transition-colors hover:bg-linen"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Demander un devis</span>
                </a>
                <a
                  href={CREPITE.phone.href}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-linen/30 bg-bordeaux-dark px-6 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-linen transition-colors hover:border-wheat"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{CREPITE.phone.display}</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-3.5 lg:col-span-6">
              <div className="relative col-span-7 aspect-[4/5] overflow-hidden rounded-3xl border border-linen/20 bg-bilig">
                <Image
                  src="/images/remorque-crepite.jpg"
                  alt={`Remorque food-truck ${CREPITE.name} privatisable pour vos événements en Ille-et-Vilaine`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 58vw, 30vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative col-span-5 aspect-[4/5] overflow-hidden rounded-3xl border border-linen/20 bg-bilig">
                <Image
                  src="/images/remorque-ballons.jpg"
                  alt={`Privatisation événementielle de la remorque bordeaux ${CREPITE.name} sous arche de ballons`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 42vw, 20vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Formats (Food-Truck vs Traiteur) & Publics (Entreprises vs Particuliers) */}
      <section className="border-b border-line-warm bg-linen py-12 sm:py-16">
        <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-line-warm bg-sand/55 p-6 sm:p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-bordeaux text-linen">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-serif text-3xl font-bold text-bilig">
                Prestations Food-Truck
              </h2>
              <p className="mt-2 text-sm text-slate-warm">
                La remorque bois &amp; paille s&apos;installe sur le lieu de
                votre réception pour un service chaud à la minute.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-bilig">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-bordeaux"
                    aria-hidden="true"
                  />
                  <span>
                    Galettes garnies originales, galettes-saucisses (option
                    saucisses végétales disponible)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-bordeaux"
                    aria-hidden="true"
                  />
                  <span>
                    Crêpes sucrées garnies et boissons servies au comptoir
                  </span>
                </li>
              </ul>
            </article>

            <article className="rounded-3xl border border-line-warm bg-sand/55 p-6 sm:p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-bilig text-wheat">
                <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-serif text-3xl font-bold text-bilig">
                Prestations Traiteur{" "}
                <span className="text-lg font-normal text-bordeaux">
                  (livraison possible)
                </span>
              </h2>
              <p className="mt-2 text-sm text-slate-warm">
                Des plateaux et boîtes prêts à installer pour vos apéritifs,
                buffets et pauses sucrées.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-bilig">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-bordeaux"
                    aria-hidden="true"
                  />
                  <span>
                    Cocktails dînatoires, plateaux de mignardises apéro, roulés
                    et chips de sarrasin
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-bordeaux"
                    aria-hidden="true"
                  />
                  <span>
                    Goûters sucrés (crêpes pliées, fruits frais, garnitures) et
                    crêpes/galettes à l&apos;unité
                  </span>
                </li>
              </ul>
            </article>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-line-warm bg-linen p-6 sm:p-7">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-bordeaux">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Entreprises &amp; Collectivités</span>
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-warm">
                Séminaires, animations salariés, pots de départ, portes
                ouvertes, arbres de Noël, repas de fin d&apos;année — devis
                personnalisé selon vos effectifs (ex. prestations jusqu&apos;à
                80 convives réalisées).
              </p>
            </article>

            <article className="rounded-3xl border border-line-warm bg-linen p-6 sm:p-7">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-bordeaux">
                <Heart className="h-4 w-4" aria-hidden="true" />
                <span>Particuliers &amp; Mariages</span>
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-warm">
                Veilles et lendemains de mariage, anniversaires, baptêmes,
                repas de famille, cousinades, EVG et EVJF en Ille-et-Vilaine.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Bloc 3 — Galerie réelle des plateaux traiteur + Vrais avis événements */}
      <section className="bg-sand/70 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-bordeaux">
                Réalisations réelles · {CREPITE.rating.display}/5 (
                {CREPITE.rating.count} avis Google)
              </p>
              <h2 className="mt-1 font-serif text-4xl font-bold text-bilig">
                Aperçu des buffets &amp; retours clients
              </h2>
            </div>
            <a
              href={CREPITE.email.devisHref}
              className="inline-flex items-center gap-2 rounded-full bg-bordeaux px-5 py-3 text-xs font-bold uppercase tracking-wider text-linen transition-colors hover:bg-bordeaux-dark"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{CREPITE.email.display}</span>
            </a>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATERING_GALLERY.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-2xl border border-line-warm bg-linen"
              >
                <div className="relative aspect-[4/5] bg-bilig">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-medium text-slate-warm">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {EVENT_REVIEWS.map((review) => (
              <article
                key={review.author}
                className="flex flex-col justify-between rounded-2xl border border-line-warm bg-linen p-6"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-wheat-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-wheat-gold text-wheat-gold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-warm">
                    « {review.quote} »
                  </p>
                </div>
                <p className="mt-4 border-t border-line-warm pt-3 text-xs font-bold text-bilig">
                  {review.author} ·{" "}
                  <span className="font-medium text-muted-warm">
                    {review.occasion} ({review.date})
                  </span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
