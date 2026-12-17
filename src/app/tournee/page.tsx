import type { Metadata } from "next";
import Link from "next/link";
import { CreditCard, Instagram, MapPin, Phone } from "lucide-react";
import { WeeklyTour } from "@/components/WeeklyTour";
import { CREPITE } from "@/lib/crepite-data";

export const metadata: Metadata = {
  title: "Tournée & Emplacements — Rennes, Cesson-Sévigné, Saint-Grégoire",
  description:
    "Où trouver le food-truck Crépite cette semaine ? Lundi midi Cesson-Sévigné ViaSilva, mardi Rennes La Ruche, mercredi Saint-Grégoire Safege SUEZ, jeudi Rennes Initia Cleunay. Itinéraires Google Maps directs.",
  alternates: {
    canonical: "/tournee",
  },
};

export default function TourneePage() {
  return (
    <main id="contenu-principal" className="flex-1 bg-sand/50">
      <section className="border-b border-line-warm bg-bilig py-10 text-linen sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-wheat">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Rennes Métropole · Lundi au jeudi midi</span>
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-linen sm:text-5xl">
            Planning &amp; lieux de passage
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-linen/75">
            Retrouvez la remorque {CREPITE.name} quatre midis par semaine autour
            de Rennes, avec itinéraire Google Maps en un clic.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <WeeklyTour />

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-line-warm bg-linen p-6 sm:p-8">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-bordeaux">
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              <span>Moyens de paiement acceptés</span>
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {CREPITE.paymentMethods.map((method) => (
                <li
                  key={method}
                  className="rounded-full border border-line-warm bg-sand px-3.5 py-1.5 text-xs font-semibold text-bilig"
                >
                  {method}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-muted-warm">
              Les emplacements pouvant exceptionnellement évoluer lors
              d&apos;événements privés ou de jours fériés, vérifiez les actualités
              de la semaine sur{" "}
              <a
                href={CREPITE.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-bordeaux underline underline-offset-2"
              >
                Instagram {CREPITE.links.instagramHandle}
              </a>
              .
            </p>
          </article>

          <article className="flex flex-col justify-between rounded-3xl bg-bordeaux p-6 text-linen sm:p-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-wheat">
                Vendredi, Samedi &amp; Dimanche
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-linen">
                Privatisations &amp; commandes traiteur
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-linen/80">
                La remorque se déplace en Ille-et-Vilaine pour vos séminaires,
                mariages, baptêmes ou anniversaires.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/traiteur"
                className="inline-flex items-center justify-center rounded-full bg-wheat px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-bilig transition-colors hover:bg-linen"
              >
                Voir l&apos;offre traiteur
              </Link>
              <a
                href={CREPITE.phone.href}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-linen/30 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-linen transition-colors hover:border-wheat"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{CREPITE.phone.display}</span>
              </a>
              <a
                href={CREPITE.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-linen/30 px-4 py-2.5 text-xs font-semibold text-wheat hover:border-wheat"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{CREPITE.links.instagramHandle}</span>
              </a>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
