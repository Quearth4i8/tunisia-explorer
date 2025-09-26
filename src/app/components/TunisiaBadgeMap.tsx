"use client";

import React from "react";

type Marker = {
  x: number;
  y: number;
  label: string;
  color: string;
};

// Simple stylized Tunisia silhouette with three color regions and numbered markers
export default function TunisiaBadgeMap() {
  const forest = "#8BC34A"; // forestier
  const balnea = "#4FC3F7"; // balnéaire
  const sahara = "#F5C17C"; // saharien
  const text = "#0b2542";

  const markers: Marker[] = [
    { x: 175, y: 60, label: "11", color: balnea }, // Bizerte
    { x: 180, y: 72, label: "12", color: balnea },
    { x: 170, y: 95, label: "63", color: balnea }, // Nabeul area
    { x: 200, y: 130, label: "51", color: balnea }, // Mahdia
    { x: 195, y: 155, label: "84", color: balnea }, // Monastir
    { x: 160, y: 205, label: "71", color: balnea }, // Sfax
    { x: 120, y: 235, label: "55", color: balnea }, // Médenine/Djerba coast
    { x: 90, y: 275, label: "91", color: sahara }, // Tataouine
    { x: 95, y: 220, label: "43", color: sahara }, // Kébili
    { x: 110, y: 180, label: "19", color: sahara }, // Gafsa
    { x: 130, y: 140, label: "37", color: forest }, // Kasserine
    { x: 120, y: 110, label: "47", color: forest }, // Le Kef
    { x: 145, y: 100, label: "7", color: forest }, // Béja
    { x: 155, y: 120, label: "31", color: forest }, // Kairouan
    { x: 165, y: 90, label: "99", color: balnea }, // Grand Tunis
  ];

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 220 320" className="w-full h-full">
        {/* Card background */}
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="rgba(0,0,0,0.15)" />
          </filter>
        </defs>

        <rect x="2" y="2" width="216" height="316" rx="16" ry="16" fill="#ffffff" filter="url(#shadow)" />

        {/* Simplified Tunisia silhouette split into three tourism colors */}
        {/* North (forest/balnéaire mix) */}
        <path d="M120 18c-12 3-24 8-32 18-6 8-7 16-12 22-6 7-18 10-22 18-6 12 6 24 2 34-4 8-14 12-16 22-2 11 9 19 18 22 14 5 28-3 42-2 18 1 36 10 52 6 10-3 18-12 20-22 2-8-2-18-1-26 1-8 8-14 10-22 4-16-8-34-22-42-10-6-25-9-39-8z" fill={forest} />

        {/* East coast (balnéaire) overlay */}
        <path d="M168 64c8 10 12 20 12 32 0 10-4 21-6 30-2 8-2 16 1 24 4 10 14 17 14 28 0 10-10 18-18 22-10 6-24 10-34 7-10-2-18-10-26-16-6-5-14-8-22-8 12-10 28-7 42-6 10 1 20-2 28-8 7-6 10-16 10-26s-3-20-2-30c1-10 7-19 11-29z" fill={balnea} opacity="0.85" />

        {/* South (saharien) */}
        <path d="M94 170c-10 2-18 10-24 18-6 9-10 20-12 30-3 14-6 28-4 42 2 14 10 26 20 36 8 8 20 16 33 16 11 0 22-4 30-12 9-9 13-22 14-35 0-14-3-28-8-40-5-12-12-22-20-32-6-8-16-24-29-23z" fill={sahara} />

        {/* Markers */}
        {markers.map((m, i) => (
          <g key={i} transform={`translate(${m.x}, ${m.y})`}>
            <circle r="12" fill={m.color} stroke="#ffffff" strokeWidth="2" />
            <text x="0" y="5" textAnchor="middle" fontSize="10" fontWeight="700" fill={text}>
              {m.label}
            </text>
          </g>
        ))}

        {/* Legend */}
        <g transform="translate(12,286)">
          <rect x="0" y="0" width="196" height="22" rx="6" fill="#F0F8FF" />
          <g transform="translate(10,11)">
            <circle r="5" fill={forest} />
            <text x="10" y="4" fontSize="8" fill={text}>Tourisme forestier</text>
          </g>
          <g transform="translate(90,11)">
            <circle r="5" fill={balnea} />
            <text x="10" y="4" fontSize="8" fill={text}>Tourisme balnéaire</text>
          </g>
          <g transform="translate(170,11)">
            <circle r="5" fill={sahara} />
            <text x="10" y="4" fontSize="8" fill={text}>Saharien</text>
          </g>
        </g>
      </svg>
    </div>
  );
}


