"use client"

import dynamic from "next/dynamic"
import type { JourneyStop, MissionaryJourney } from "@/src/types/journey"

const JourneyMap = dynamic(() => import("@/src/components/map/JourneyMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[600px] w-full animate-pulse items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-500 dark:border-slate-800 dark:bg-slate-900">
      Loading historical map...
    </div>
  ),
})

interface MapWrapperProps {
  journey: MissionaryJourney
  selectedStop: JourneyStop | null
  selectedCompanion: string | null
  isReviewMode: boolean
  isDarkMode?: boolean
  onSelectStop: (stop: JourneyStop) => void
}

export default function MapWrapper(props: MapWrapperProps) {
  return <JourneyMap {...props} />
}
