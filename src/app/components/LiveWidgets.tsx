"use client";
import { useEffect, useState } from "react";

type Weather = { tempC: number; description: string; code: number } | null;
type Rates = { eur: number; usd: number } | null;

export default function LiveWidgets() {
  const [weather, setWeather] = useState<Weather>(null);
  const [rates, setRates] = useState<Rates>(null);
  const [now, setNow] = useState<string>("");
  const [lastUpdate, setLastUpdate] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setNow(now.toLocaleString());
      setLastUpdate(now.toLocaleTimeString());
    };
    updateTime();
    const t = setInterval(updateTime, 60000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    // Simple, no-key demo public APIs; replace with real keys if needed
    fetch("https://api.open-meteo.com/v1/forecast?latitude=36.8&longitude=10.18&current=temperature_2m,weather_code&timezone=Africa%2FTunis")
      .then((r) => r.json())
      .then((d) => {
        const temp = d?.current?.temperature_2m;
        const code = d?.current?.weather_code;
        const desc = codeToText(code);
        if (typeof temp === "number") setWeather({ tempC: Math.round(temp), description: desc, code: code });
      })
      .catch(() => {});

    fetch("https://api.exchangerate.host/latest?base=TND&symbols=EUR,USD")
      .then((r) => r.json())
      .then((d) => setRates({ eur: d?.rates?.EUR, usd: d?.rates?.USD }))
      .catch(() => {});
  }, []);

  const getWeatherIcon = (code?: number) => {
    if (code == null) return "☀️";
    if ([0].includes(code)) return "☀️";
    if ([1,2,3].includes(code)) return "⛅";
    if ([45,48].includes(code)) return "🌫️";
    if ([51,53,55,56,57,61,63,65,66,67].includes(code)) return "🌧️";
    if ([71,73,75,77,85,86].includes(code)) return "❄️";
    if ([95,96,99].includes(code)) return "⛈️";
    return "🌤️";
  };

  return (
    <section className="py-16 bg-white border-t border-gray-200/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card-cultural">
            <div className="flex items-center gap-4 mb-2">
              <div className="text-2xl animate-pulse">{getWeatherIcon(weather?.code)}</div>
              <div className="font-cta text-lg">Tunis — Météo</div>
            </div>
            {weather ? (
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold">{weather.tempC}°C</div>
                <div className="text-text-secondary">{weather.description}</div>
              </div>
            ) : (
              <div className="text-text-secondary">Chargement…</div>
            )}
            <div className="text-xs text-text-secondary mt-2">Dernière mise à jour: {lastUpdate}</div>
          </div>
          <div className="card-cultural">
            <div className="flex items-center gap-4 mb-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-primary"><path d="M3 10h18"/><path d="M7 6h10"/><rect x="3" y="10" width="18" height="10" rx="2"/></svg>
              <div className="font-cta text-lg">Taux de change (1 TND)</div>
            </div>
            {rates ? (
              <div className="space-y-1 text-text-secondary">
                <div>EUR: {rates.eur?.toFixed(3)}</div>
                <div>USD: {rates.usd?.toFixed(3)}</div>
              </div>
            ) : (
              <div className="text-text-secondary">Chargement…</div>
            )}
            <div className="text-xs text-text-secondary mt-2">Dernière mise à jour: {lastUpdate}</div>
          </div>
          <div className="card-cultural">
            <div className="flex items-center gap-4 mb-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-primary animate-spin" style={{animationDuration: '2s'}}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              <div className="font-cta text-lg">Heure locale</div>
            </div>
            <div className="text-text-secondary">{now || "—"}</div>
            <div className="text-xs text-text-secondary mt-2">Mise à jour en temps réel</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function codeToText(code?: number): string {
  if (code == null) return "Conditions inconnues";
  if ([0].includes(code)) return "Ciel dégagé";
  if ([1,2,3].includes(code)) return "Partiellement nuageux";
  if ([45,48].includes(code)) return "Brume / brouillard";
  if ([51,53,55,56,57,61,63,65,66,67].includes(code)) return "Pluie";
  if ([71,73,75,77,85,86].includes(code)) return "Neige";
  if ([95,96,99].includes(code)) return "Orage";
  return "Météo variable";
}


