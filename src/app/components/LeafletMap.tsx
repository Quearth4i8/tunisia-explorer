"use client";
import dynamic from "next/dynamic";
import { useMemo } from "react";
import "leaflet/dist/leaflet.css";
import type { MapPoint } from "../data/mapTypes";
import { CATEGORY_COLOR } from "../data/mapTypes";

type Props = {
  points?: MapPoint[];
  center?: [number, number];
  zoom?: number;
  height?: number;
};

const defaultPoints: MapPoint[] = [
  { name: "Bizerte", lat: 37.2746, lng: 9.8739, number: 11, category: "Balnéaire" },
  { name: "Mahdia", lat: 35.5047, lng: 11.0622, number: 51, category: "Balnéaire" },
  { name: "Nabeul / Hammamet", lat: 36.4513, lng: 10.735, number: 63, category: "Balnéaire" },
  { name: "Djerba / Médenine", lat: 33.8076, lng: 10.8451, number: 55, category: "Balnéaire" },
  { name: "Monastir", lat: 35.7643, lng: 10.8113, number: 84, category: "Balnéaire" },
  { name: "Grand Tunis", lat: 36.8188, lng: 10.166, number: 99, category: "Balnéaire" },
  { name: "Béja", lat: 36.7256, lng: 9.1817, number: 7, category: "Forestier" },
  { name: "Jendouba", lat: 36.954, lng: 8.758, number: 23, category: "Forestier" },
  { name: "Zaghouan", lat: 36.4025, lng: 10.1429, number: 103, category: "Forestier" },
  { name: "Gabès", lat: 33.8815, lng: 10.0982, number: 15, category: "Saharien" },
  { name: "Gafsa", lat: 34.426, lng: 8.7841, number: 19, category: "Saharien" },
  { name: "Kébili / Douz", lat: 33.7072, lng: 8.9715, number: 43, category: "Saharien" },
  { name: "Tataouine", lat: 32.9297, lng: 10.4518, number: 91, category: "Saharien" },
  { name: "Tozeur", lat: 33.9197, lng: 8.1335, number: 95, category: "Saharien" },
];

export const categoryColor: Record<Props["points"][number]["category"], string> = CATEGORY_COLOR;

export default function LeafletMap({ points = defaultPoints, center = [34.0, 9.5], zoom = 6.3, height = 640 }: Props) {
  // Dynamically import to avoid SSR issues
  const Map = useMemo(
    () =>
      dynamic(async () => {
        const L = await import("react-leaflet");
        const { MapContainer, TileLayer, Tooltip, Marker } = L;
        const React = await import("react");
        const { useEffect, useRef } = React;
        const { DivIcon } = await import("leaflet");

        function NumberMarker({ p }: { p: Point }) {
          const color = categoryColor[p.category];
          const html = `\n            <div style="width:28px;height:28px;border-radius:50%;background:${color};\n              display:flex;align-items:center;justify-content:center;\n              color:#0b2542;font-weight:800;font-size:12px;\n              box-shadow:0 2px 6px rgba(0,0,0,0.2);border:2px solid #fff">${p.number}</div>`;
          const icon = new DivIcon({ html, className: "", iconSize: [28, 28], iconAnchor: [14, 14] });
          return (
            <Marker position={[p.lat, p.lng]} icon={icon}>
              <Tooltip direction="top" offset={[0, -12]} opacity={1} permanent={false}>
                {p.name}
              </Tooltip>
            </Marker>
          );
        }

        return function MapInner() {
          const mapRef = useRef<any>(null);
          return (
            <div className="relative">
              <MapContainer
                center={center as [number, number]}
                zoom={zoom}
                style={{ height, width: "100%" }}
                scrollWheelZoom={false}
                minZoom={6.5}
                maxZoom={9}
                whenCreated={(map) => {
                  mapRef.current = map;
                  setTimeout(() => map.invalidateSize(), 0);
                }}
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
                {points.map((p) => (
                  <NumberMarker key={`${p.name}-${p.number}`} p={p} />
                ))}
              </MapContainer>
              {/* Left list legend of numbers and their meaning (disabled to avoid duplication; shown from page sidebar) */}
              <div className="hidden absolute left-3 top-3 bottom-3 w-64 overflow-hidden">
                <div className="h-full overflow-y-auto bg-white/90 backdrop-blur rounded-lg shadow-md border border-surface">
                  <div className="px-3 py-2 sticky top-0 bg-white/90 border-b border-surface font-cta text-sm text-text-primary">Repères et libellés</div>
                  <ul className="divide-y divide-surface">
                    {points
                      .slice()
                      .sort((a,b)=>a.number-b.number)
                      .map((p) => (
                        <li key={`${p.name}-${p.number}`} className="px-3 py-2 text-sm flex items-center gap-2">
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full font-bold text-[11px] border border-white" style={{background: categoryColor[p.category], color: '#0b2542'}}>{p.number}</span>
                          <span className="text-text-secondary truncate" title={`${p.number} · ${p.name}`}>{p.name}</span>
                        </li>
                      ))}
                  </ul>
                  <div className="px-3 py-2 text-xs text-text-secondary border-t border-surface flex gap-3">
                    <span className="flex items-center gap-1"><span style={{background:categoryColor["Forestier"],width:10,height:10,borderRadius:999,display:"inline-block"}}></span>Forestier</span>
                    <span className="flex items-center gap-1"><span style={{background:categoryColor["Balnéaire"],width:10,height:10,borderRadius:999,display:"inline-block"}}></span>Balnéaire</span>
                    <span className="flex items-center gap-1"><span style={{background:categoryColor["Saharien"],width:10,height:10,borderRadius:999,display:"inline-block"}}></span>Saharien</span>
                  </div>
                </div>
              </div>
              {/* Legend bottom-right */}
              <div className="absolute right-3 bottom-3 bg-white/90 backdrop-blur rounded-lg px-3 py-2 shadow-md border border-surface text-sm">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><span style={{background:categoryColor["Forestier"],width:12,height:12,borderRadius:999,display:"inline-block"}}></span>Forestier</span>
                  <span className="flex items-center gap-1"><span style={{background:categoryColor["Balnéaire"],width:12,height:12,borderRadius:999,display:"inline-block"}}></span>Balnéaire</span>
                  <span className="flex items-center gap-1"><span style={{background:categoryColor["Saharien"],width:12,height:12,borderRadius:999,display:"inline-block"}}></span>Saharien</span>
                </div>
              </div>
            </div>
          );
        };
      }, { ssr: false }),
    []
  );

  return (
    <div className="rounded-archaeological overflow-hidden border border-surface">
      <Map />
    </div>
  );
}


