"use client"

import type { JourneyStop, MissionaryJourney } from "@/types/journey"
import { Button } from "@/components/ui/button"
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ScrollText,
  Users,
  X,
} from "lucide-react"

interface StopDetailsProps {
  journey: MissionaryJourney
  selectedStop: JourneyStop | null
  selectedCompanion: string | null
  onSelectStop: (stop: JourneyStop) => void
  onSelectCompanion: (companion: string | null) => void
}

export default function StopDetails({
  journey,
  selectedStop,
  selectedCompanion,
  onSelectStop,
  onSelectCompanion,
}: StopDetailsProps) {
  if (!selectedStop) {
    return (
      <section className="flex h-[600px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-6 text-center shadow-lg">
        <MapPin className="mb-3 h-10 w-10 text-slate-300" />
        <h2 className="text-lg text-slate-700">Select a Location</h2>
        <p className="mt-1 max-w-xs text-sm text-muted-foreground">
          Click any pin on the map to explore the scripture events, historical
          background, and companions for that stop.
        </p>
      </section>
    )
  }

  const currentIndex = journey.stops.findIndex(
    (stop) => stop.id === selectedStop.id
  )
  const hasPrevious = currentIndex > 0
  const hasNext = currentIndex >= 0 && currentIndex < journey.stops.length - 1

  const handlePrevious = () => {
    if (hasPrevious) onSelectStop(journey.stops[currentIndex - 1])
  }

  const handleNext = () => {
    if (hasNext) onSelectStop(journey.stops[currentIndex + 1])
  }

  const matchingStopsCount = selectedCompanion
    ? journey.stops.filter((stop) =>
        stop.companions.some(
          (companion) => companion.name === selectedCompanion
        )
      ).length
    : 0

  return (
    <section className="flex h-[600px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
      {selectedCompanion && (
        <div className="flex shrink-0 items-center justify-between border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-950">
          <span>
            Highlighting <strong>{selectedCompanion}</strong> (
            {matchingStopsCount} {matchingStopsCount === 1 ? "stop" : "stops"}{" "}
            on this journey)
          </span>
          <button
            type="button"
            onClick={() => onSelectCompanion(null)}
            className="inline-flex items-center gap-1 font-semibold text-amber-800 hover:text-amber-950"
          >
            Clear <X aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <header className="shrink-0 border-b border-slate-100 bg-slate-50 px-6 pt-5 pb-4">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs text-rose-600">
            Stop {selectedStop.order} of {journey.stops.length}
          </span>
          <span className="text-xs font-medium text-slate-500">
            {journey.dateRange}
          </span>
        </div>
        <h2 className="text-2xl font-bold text-slate-900">
          {selectedStop.city}
        </h2>
        <p className="flex items-center gap-1 text-sm text-slate-600">
          <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-slate-400" />
          Modern: {selectedStop.modernLocation}
        </p>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto p-6">
        <div className="space-y-5">
          <div>
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-500 uppercase">
              <BookOpen
                aria-hidden="true"
                className="h-3.5 w-3.5 text-rose-600"
              />
              Scripture Account ({selectedStop.scriptureRef})
            </div>
            <p className="text-sm leading-relaxed text-slate-800">
              {selectedStop.summary}
            </p>
          </div>

          <hr className="border-slate-200" />

          <div>
            <h3 className="mb-1.5 text-xs font-bold tracking-wider text-slate-500 uppercase">
              Historical &amp; Cultural Context
            </h3>
            <p className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
              {selectedStop.historicalContext}
            </p>
          </div>

          <hr className="border-slate-200" />

          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-500 uppercase">
                <Users
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-slate-600"
                />
                Travel Companions ({selectedStop.companions.length})
              </div>
              <span className="text-[11px] text-slate-400">
                Click name to highlight stops
              </span>
            </div>
            <div className="space-y-2.5">
              {selectedStop.companions.map((companion) => {
                const isHighlighted = selectedCompanion === companion.name

                return (
                  <div
                    key={companion.name}
                    className={`rounded-lg border p-3 transition-all ${
                      isHighlighted
                        ? "border-amber-400 bg-amber-50 shadow-sm"
                        : "border-slate-200/80 bg-slate-50/80 hover:bg-slate-100"
                    }`}
                  >
                    <div className="mb-1 flex items-center justify-between">
                      <button
                        type="button"
                        aria-pressed={isHighlighted}
                        onClick={() =>
                          onSelectCompanion(
                            isHighlighted ? null : companion.name
                          )
                        }
                        className={`cursor-pointer rounded-full px-2.5 py-1 text-sm font-bold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                          isHighlighted
                            ? "bg-amber-500 text-white hover:bg-amber-600"
                            : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                        }`}
                      >
                        {companion.name}
                      </button>
                      {isHighlighted && (
                        <span className="rounded-full bg-amber-500 px-1.5 py-0 text-[10px] text-white">
                          Highlighted on Map
                        </span>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {companion.role}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          {selectedStop.lettersWritten &&
            selectedStop.lettersWritten.length > 0 && (
              <>
                <hr className="border-slate-200" />
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-500 uppercase">
                    <ScrollText
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-amber-600"
                    />
                    Letters Written Here
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedStop.lettersWritten.map((letter) => (
                      <span
                        key={letter}
                        className="rounded-full border border-amber-200 bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-900"
                      >
                        {letter}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
        </div>
      </div>

      <footer className="flex shrink-0 items-center justify-between gap-2 border-t border-slate-100 bg-slate-50 p-3">
        <Button
          variant="outline"
          size="sm"
          onClick={handlePrevious}
          disabled={!hasPrevious}
          className="flex-1"
        >
          <ChevronLeft aria-hidden="true" className="mr-1 h-4 w-4" />
          Previous Stop
        </Button>
        <Button
          variant="default"
          size="sm"
          onClick={handleNext}
          disabled={!hasNext}
          className="flex-1 bg-slate-900 text-white hover:bg-slate-800"
        >
          Next Stop
          <ChevronRight aria-hidden="true" className="ml-1 h-4 w-4" />
        </Button>
      </footer>
    </section>
  )
}
