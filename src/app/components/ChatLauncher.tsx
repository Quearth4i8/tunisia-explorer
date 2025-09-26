"use client";
import { useState } from "react";

export default function ChatLauncher() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-[2500] w-14 h-14 rounded-full bg-[#E6F7FB] text-primary shadow-2xl border border-primary/30 flex items-center justify-center hover:scale-105 transition-transform"
        title="Chat"
        aria-label="Ouvrir le chat"
      >
        💬
      </button>
      {open && (
        <div className="fixed inset-0 z-[2600]">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="absolute bottom-6 right-6 w-[360px] max-w-[90vw] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <div className="font-cta">Assistant</div>
              <button className="text-gray-500 hover:text-gray-700" onClick={() => setOpen(false)} aria-label="Fermer">✕</button>
            </div>
            <div className="p-4 text-sm text-text-secondary">
              Chat à venir. Cette fenêtre servira pour l'assistance et les questions.
            </div>
          </div>
        </div>
      )}
    </>
  );
}


