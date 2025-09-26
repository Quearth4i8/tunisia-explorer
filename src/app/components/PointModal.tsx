"use client";
import { useEffect, useState } from "react";
import { CATEGORY_COLOR, type MapPoint } from "../data/mapTypes";

type Props = {
  point: MapPoint | null;
  onClose: () => void;
};

export default function PointModal({ point, onClose }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(true); }, []);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => { if (e.key === "Escape") handleClose(); };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  if (!point) return null;

  function handleClose() {
    setShow(false);
    setTimeout(() => onClose(), 180);
  }

  return (
    <div className={`fixed inset-0 z-[3000] flex items-center justify-center transition-opacity duration-200 ${show ? "opacity-100" : "opacity-0"}`}>
      <div className="absolute inset-0 bg-black/50 cursor-pointer" onClick={handleClose} />
      <div
        role="dialog"
        aria-modal="true"
        className={`relative bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-lg mx-4 transition-transform duration-200 ${show ? "scale-100" : "scale-95"}`}
      >
        <button onClick={handleClose} aria-label="Fermer" className="absolute right-3 top-3 text-gray-500 hover:text-gray-700 cursor-pointer">✕</button>
        <div className="p-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white" style={{background: CATEGORY_COLOR[point.category]}}>
              {point.number}
            </div>
            <h3 className="font-headlines text-xl text-text-primary">{point.name}</h3>
          </div>
          <div className="text-sm text-text-secondary">
            Catégorie: <span className="font-cta" style={{color: CATEGORY_COLOR[point.category]}}>{point.category}</span>
          </div>
          <div className="text-sm text-text-secondary">Coordonnées: {point.lat.toFixed(4)}, {point.lng.toFixed(4)}</div>
          <p className="text-text-secondary">
            Description: Informations à venir pour {point.name}. Ce lieu fait partie de la sélection « Points d'intérêt ».
          </p>
        </div>
      </div>
    </div>
  );
}


