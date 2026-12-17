import type { Metadata } from "next";
import { CREPITE } from "@/lib/crepite-data";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales de ${CREPITE.name} (${CREPITE.legalName}, SIREN ${CREPITE.siren}, ${CREPITE.address.full}).`,
  alternates: {
    canonical: "/mentions-legales",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function MentionsLegalesPage() {
  return (
    <main id="contenu-principal" className="flex-1 bg-linen py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-bold text-bilig">
          Mentions légales
        </h1>

        <div className="mt-8 space-y-6 rounded-3xl border border-line-warm bg-sand/50 p-6 text-sm leading-relaxed text-slate-warm sm:p-8">
          <section>
            <h2 className="font-serif text-2xl font-bold text-bilig">
              Éditeur du site
            </h2>
            <ul className="mt-3 space-y-1.5">
              <li>
                <strong className="text-bilig">Dénomination :</strong>{" "}
                {CREPITE.legalName} ({CREPITE.name} / {CREPITE.brandAlt})
              </li>
              <li>
                <strong className="text-bilig">Forme juridique :</strong>{" "}
                {CREPITE.legalForm}
              </li>
              <li>
                <strong className="text-bilig">Dirigeante :</strong>{" "}
                {CREPITE.founder}
              </li>
              <li>
                <strong className="text-bilig">Siège social :</strong>{" "}
                {CREPITE.address.full}
              </li>
              <li>
                <strong className="text-bilig">SIREN / SIRET :</strong>{" "}
                {CREPITE.siren} / {CREPITE.siret} ({CREPITE.rcs})
              </li>
              <li>
                <strong className="text-bilig">Code NAF :</strong> {CREPITE.naf}
              </li>
              <li>
                <strong className="text-bilig">Téléphone :</strong>{" "}
                <a
                  href={CREPITE.phone.href}
                  className="font-semibold text-bordeaux underline"
                >
                  {CREPITE.phone.display}
                </a>
              </li>
              <li>
                <strong className="text-bilig">E-mail :</strong>{" "}
                <a
                  href={CREPITE.email.href}
                  className="font-semibold text-bordeaux underline"
                >
                  {CREPITE.email.display}
                </a>
              </li>
            </ul>
          </section>

          <section className="border-t border-line-warm pt-6">
            <h2 className="font-serif text-2xl font-bold text-bilig">
              Hébergement
            </h2>
            <p className="mt-2">
              Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis
              (vercel.com).
            </p>
          </section>

          <section className="border-t border-line-warm pt-6">
            <h2 className="font-serif text-2xl font-bold text-bilig">
              Données personnelles &amp; cookies
            </h2>
            <p className="mt-2">
              Ce site vitrine ne dépose aucun cookie publicitaire ni traceur
              tiers. Les échanges effectués par téléphone, SMS ou e-mail sont
              utilisés exclusivement pour répondre à vos demandes de commandes
              ou de devis événementiels.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
