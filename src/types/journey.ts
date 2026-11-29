export interface JourneyStop {
  id: string
  order: number
  city: string
  modernLocation: string
  coordinates: [number, number] // [latitude, longitude]
  scriptureRef: string
  summary: string
  historicalContext: string
  companions: string[]
  lettersWritten?: string[]
}

export interface MissionaryJourney {
  id: string
  title: string
  dateRange: string
  color: string
  stops: JourneyStop[]
}
