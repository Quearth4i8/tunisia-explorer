"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/tourism", label: "Régions" },
  { href: "/archaeology", label: "Archéologie" },
  { href: "/nature", label: "Nature" },
  { href: "/hostels", label: "Auberges" },
  { href: "/universities", label: "Universités" },
  { href: "/utilities", label: "Utilitaires" },
];

export default function NavBar() {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  function updateIndicator() {
    const idx = links.findIndex((l) => isActive(l.href));
    const el = itemRefs.current[idx];
    const container = containerRef.current;
    if (!el || !container) return;
    const rect = el.getBoundingClientRect();
    const crect = container.getBoundingClientRect();
    setIndicator({ left: rect.left - crect.left, width: rect.width });
  }

  useLayoutEffect(() => {
    updateIndicator();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    // ensure after hydration/layout
    const id = setTimeout(updateIndicator, 0);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const onResize = () => updateIndicator();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div ref={containerRef} className="hidden md:flex items-center space-x-6 font-cta relative pb-2">
      {links.map((l, i) => {
        const active = isActive(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            ref={(el) => (itemRefs.current[i] = el)}
            className={`relative pb-0 transition-colors ${active ? "text-blue-600 font-medium" : "text-text-secondary hover:text-blue-600"}`}
          >
            {l.label}
          </Link>
        );
      })}
      {indicator && (
        <span
          className="absolute bottom-0 h-0.5 bg-blue-600 rounded-full transition-all duration-300 ease-out shadow-[0_0_0_1px_rgba(0,0,0,0.02)]"
          style={{ left: indicator.left, width: indicator.width }}
        />
      )}
    </div>
  );
}


