"use client";
import { useState } from "react";

export default function HomeAboutToggle() {
  const [open, setOpen] = useState(false);
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-center justify-between bg-archaeological-layer px-4 py-3 rounded-xl border border-surface hover:shadow transition-all"
        >
          <span className="font-headlines text-lg text-text-primary">À propos de Tunisia Explorer</span>
          <span className="text-text-secondary">{open ? "— réduire" : "+ développer"}</span>
        </button>
        {open && (
          <div className="mt-4 bg-white rounded-xl border border-surface p-5 shadow-cultural-subtle">
            <p className="text-text-secondary">
              Tunisia Explorer est un projet communautaire dédié à mettre en valeur les sites touristiques,
              le patrimoine archéologique et la nature de la Tunisie. Nous centralisons des infos utiles
              pour préparer vos voyages et découvrir des expériences authentiques.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}


