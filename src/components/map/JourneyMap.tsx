"use client"

import { useEffect } from "react"
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

import type { JourneyStop, MissionaryJourney } from "@/types/journey"

interface JourneyMapProps {
  journey: MissionaryJourney
  selectedStop: JourneyStop | null
  selectedCompanion: string | null
  isReviewMode: boolean
  onSelectStop: (stop: JourneyStop) => void
}

function createNumberedIcon(
  order: number,
  color: string,
  isSelected: boolean,
  companionMatch: "none" | "match" | "dimmed"
) {
  const size = isSelected || companionMatch === "match" ? 34 : 28
  const opacity = companionMatch === "dimmed" ? 0.35 : 1
  const border =
    companionMatch === "match"
      ? "3px solid #f59e0b"
      : isSelected
        ? "3px solid #ffffff"
        : "2px solid #ffffff"
  const boxShadow =
    companionMatch === "match"
      ? "0 0 0 4px rgba(245, 158, 11, 0.45), 0 4px 10px rgba(0,0,0,0.3)"
      : isSelected
        ? `0 0 0 3px ${color}66, 0 4px 10px rgba(0,0,0,0.3)`
        : "0 2px 6px rgba(0,0,0,0.3)"

  return L.divIcon({
    className: "custom-numbered-marker",
    html: `
      <div style="
        background-color: ${color};
        opacity: ${opacity};
        width: ${size}px;
        height: ${size}px;
        border-radius: 9999px;
        border: ${border};
        box-shadow: ${boxShadow};
        color: #ffffff;
        font-weight: 700;
        font-size: ${isSelected || companionMatch === "match" ? "14px" : "12px"};
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
      ">
        ${order}
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  })
}

function FitBounds({ coordinates }: { coordinates: [number, number][] }) {
  const map = useMap()

  useEffect(() => {
    if (coordinates.length > 0) {
      const bounds = L.latLngBounds(coordinates)
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 7 })
    }
  }, [coordinates, map])

  return null
}

function FlyToStop({ stop }: { stop: JourneyStop | null }) {
  const map = useMap()

  useEffect(() => {
    if (stop?.coordinates) {
      map.flyTo(stop.coordinates, 7, { duration: 1.2 })
    }
  }, [stop, map])

  return null
}

export default function JourneyMap({
  journey,
  selectedStop,
  selectedCompanion,
  isReviewMode,
  onSelectStop,
}: JourneyMapProps) {
  const routeCoordinates = journey.stops
    .filter((stop) => stop.coordinates)
    .map((stop) => stop.coordinates)

  const centerPosition: [number, number] = [36.2, 33.5]

  return (
    <div className="h-[600px] w-full overflow-hidden rounded-xl border border-slate-200 shadow-lg dark:border-slate-800">
      <MapContainer
        center={centerPosition}
        zoom={6}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='Tiles &copy; Esri &mdash; Sources: Esri, HERE, Garmin, USGS, Intermap, INCREMENT P, NRCan, Esri Japan, METI, Esri China (Hong Kong), Esri Korea, Esri (Thailand), NGCC, <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, and the GIS User Community'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
        />

        <FitBounds coordinates={routeCoordinates} />
        <FlyToStop stop={selectedStop} />

        <Polyline
          positions={routeCoordinates}
          pathOptions={{
            color: journey.color,
            weight: 4,
            opacity: 0.85,
            dashArray: "6, 6",
          }}
        />

        {journey.stops.map((stop) => {
          if (!stop.coordinates) return null
          const isSelected = selectedStop?.id === stop.id

          let companionMatch: "none" | "match" | "dimmed" = "none"
          if (selectedCompanion) {
            companionMatch = stop.companions.some(
              (companion) => companion.name === selectedCompanion
            )
              ? "match"
              : "dimmed"
          }

          return (
            <Marker
              key={stop.id}
              position={stop.coordinates}
              icon={createNumberedIcon(
                stop.order,
                journey.color,
                isSelected,
                companionMatch
              )}
              zIndexOffset={isSelected || companionMatch === "match" ? 1000 : 0}
              eventHandlers={{
                click: () => onSelectStop(stop),
              }}
            >
              <Popup>
                <div className="text-xs font-semibold text-slate-900">
                  {isReviewMode
                    ? `Stop #${stop.order} (Hidden)`
                    : `${stop.order}. ${stop.city}`}
                </div>
                <div className="text-[11px] text-slate-500">
                  {stop.scriptureRef}
                </div>
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>
    </div>
  )
}
