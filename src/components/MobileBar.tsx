import Link from "next/link";
import { CalendarDays, Phone } from "lucide-react";
import { CREPITE } from "@/lib/crepite-data";

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-warm bg-linen/95 px-3 py-2.5 shadow-lg backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={CREPITE.phone.href}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-bordeaux px-4 py-3 text-xs font-bold uppercase tracking-wider text-linen"
        >
          <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <Link
          href="/traiteur"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-bordeaux/30 bg-sand px-4 py-3 text-xs font-bold uppercase tracking-wider text-bordeaux"
        >
          <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Privatiser</span>
        </Link>
      </div>
    </div>
  );
}
