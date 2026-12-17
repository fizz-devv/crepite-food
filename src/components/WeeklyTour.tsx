"use client";

import { useEffect, useState } from "react";
import { Clock, Navigation } from "lucide-react";
import { WEEKLY_TOUR, type TourStop } from "@/lib/crepite-data";

interface TourStatus {
  activeStopId: string | null;
  nextStopId: string;
  headline: string;
}

function getParisNow() {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = formatter.formatToParts(new Date());
  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  const weekday =
    weekdayMap[parts.find((p) => p.type === "weekday")?.value ?? "Mon"] ?? 1;
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return { weekday, minutes: hour * 60 + minute };
}

function computeStatus(stops: TourStop[]): TourStatus {
  const { weekday, minutes } = getParisNow();

  for (const stop of stops) {
    const start = stop.startHour * 60 + stop.startMinute;
    const end = stop.endHour * 60 + stop.endMinute;
    if (stop.dayOfWeek === weekday && minutes >= start && minutes <= end) {
      return {
        activeStopId: stop.id,
        nextStopId: stop.id,
        headline: `En service maintenant — ${stop.spotName} (${stop.city})`,
      };
    }
  }

  let bestStop = stops[0];
  let bestDelta = Infinity;
  for (const stop of stops) {
    let dayDiff = stop.dayOfWeek - weekday;
    const start = stop.startHour * 60 + stop.startMinute;
    if (dayDiff < 0 || (dayDiff === 0 && start <= minutes)) {
      dayDiff += 7;
    }
    const delta = dayDiff * 1440 + (start - minutes);
    if (delta < bestDelta) {
      bestDelta = delta;
      bestStop = stop;
    }
  }

  return {
    activeStopId: null,
    nextStopId: bestStop.id,
    headline: `Prochain service — ${bestStop.dayName} ${bestStop.timeDisplay} à ${bestStop.city}`,
  };
}

export function WeeklyTour({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<TourStatus | null>(null);

  useEffect(() => {
    setStatus(computeStatus(WEEKLY_TOUR));
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-bordeaux px-5 py-3.5 text-linen">
        <div className="flex items-center gap-2.5">
          <span
            className={`h-2.5 w-2.5 shrink-0 rounded-full ${
              status?.activeStopId
                ? "animate-pulse bg-emerald-400"
                : "bg-wheat"
            }`}
            aria-hidden="true"
          />
          <p className="text-sm font-medium">
            {status?.headline ??
              "Tournée du lundi au jeudi midi — Rennes, Cesson-Sévigné & Saint-Grégoire"}
          </p>
        </div>
        <span className="text-xs text-wheat">
          Ven.–Dim. : privatisations &amp; traiteur
        </span>
      </div>

      <div
        className={`grid grid-cols-1 gap-4 ${
          compact ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2"
        }`}
      >
        {WEEKLY_TOUR.map((stop) => {
          const isOpen = status?.activeStopId === stop.id;
          const isNext = !isOpen && status?.nextStopId === stop.id;

          return (
            <article
              key={stop.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                isOpen
                  ? "border-bordeaux bg-linen shadow-sm"
                  : isNext
                    ? "border-wheat-gold bg-linen"
                    : "border-line-warm bg-linen/90"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-bordeaux">
                    {stop.dayName} {stop.serviceLabel}
                  </span>
                  {isOpen ? (
                    <span className="rounded-full bg-emerald-700 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      Ouvert
                    </span>
                  ) : isNext ? (
                    <span className="rounded-full bg-wheat px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-bilig">
                      Prochain
                    </span>
                  ) : null}
                </div>

                <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-bilig">
                  <Clock
                    className="h-3.5 w-3.5 text-wheat-gold"
                    aria-hidden="true"
                  />
                  <span>{stop.timeDisplay}</span>
                </p>

                <h3 className="mt-2 font-serif text-2xl font-bold leading-snug text-bilig">
                  {stop.spotName}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-warm">
                  {stop.street}, {stop.postalCode} {stop.city}
                </p>
              </div>

              <a
                href={stop.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-bordeaux/25 bg-sand px-4 py-2.5 text-xs font-bold text-bordeaux transition-colors hover:bg-bordeaux hover:text-linen"
              >
                <Navigation className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Itinéraire Google Maps</span>
              </a>
            </article>
          );
        })}
      </div>
    </div>
  );
}
