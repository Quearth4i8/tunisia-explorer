"use client";
import { useEffect, useState } from "react";

type Slide = {
  image: string;
  title: string;
  tagline: string;
};

const slides: Slide[] = [
  {
    image: "/beach.jpg",
    title: "Plages de Tunisie",
    tagline: "Eaux turquoises, sable fin et villes côtières vibrantes.",
  },
  {
    image: "/beach1.jpg",
    title: "Ambiance Méditerranéenne",
    tagline: "Stations balnéaires, pêche traditionnelle et couchers de soleil dorés.",
  },
  {
    image: "/nature1.jpg",
    title: "Nature & Aventure",
    tagline: "Oasis, dunes et forêts — de l'exploration au grand air.",
  },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const current = slides[index];

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">
      <div className="absolute inset-0">
        {slides.map((s, i) => (
          <img
            key={s.image}
            src={s.image}
            alt={s.title}
            className={`w-full h-full object-cover absolute inset-0 transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/25 to-black/10" />
      </div>
      
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center text-white max-w-4xl px-4">
          <h1 className="font-headlines text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.6)] transition-opacity duration-1000">
            {current.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-body text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)] transition-opacity duration-1000">
            {current.tagline}
          </p>
          <div className="h-2" />
        </div>
      </div>
      
      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === index ? "bg-white shadow-lg" : "bg-white/50 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
