"use client"

import { useState } from "react"
import MapWrapper from "@/components/map/MapWrapper"
import StopDetails from "@/components/sidebar/StopDetails"
import journeysData from "@/data/journeys.json"
import type { JourneyStop, MissionaryJourney } from "@/types/journey"
import { ChevronDown } from "lucide-react"

const journeys = journeysData as MissionaryJourney[]
const initialJourney = journeys[0]

if (!initialJourney) {
  throw new Error("No missionary journeys are available.")
}

export default function Home() {
  const [journey, setJourney] = useState(initialJourney)
  const [selectedStop, setSelectedStop] = useState<JourneyStop | null>(
    initialJourney.stops[0] ?? null
  )
  const [selectedCompanion, setSelectedCompanion] = useState<string | null>(
    null
  )

  const handleJourneyChange = (journeyId: string) => {
    const nextJourney = journeys.find((item) => item.id === journeyId)
    if (!nextJourney) {
      throw new Error(`Unknown missionary journey: ${journeyId}`)
    }

    setJourney(nextJourney)
    setSelectedStop(nextJourney.stops[0] ?? null)
    setSelectedCompanion(null)
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              The Missionary Journeys of Paul
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              An interactive historical explorer of Paul&apos;s travels,
              letters, and companions.
            </p>
          </div>
          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Journey
            <div className="relative">
              <select
                value={journey.id}
                onChange={(event) => handleJourneyChange(event.target.value)}
                className="w-full appearance-none rounded-md border border-slate-300 bg-white px-3 py-2 pr-10 text-slate-900 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
              >
                {journeys.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-slate-500"
              />
            </div>
          </label>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(320px,0.7fr)]">
          <MapWrapper
            journey={journey}
            selectedStop={selectedStop}
            selectedCompanion={selectedCompanion}
            isReviewMode={false}
            onSelectStop={setSelectedStop}
          />
          <StopDetails
            journey={journey}
            selectedStop={selectedStop}
            selectedCompanion={selectedCompanion}
            onSelectStop={setSelectedStop}
            onSelectCompanion={setSelectedCompanion}
          />
        </div>
      </div>
    </main>
  )
}
