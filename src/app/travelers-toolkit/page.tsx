export default function TravelersToolkit() {
  return (
    <main>
      {/* Hero */}
      <section className="relative py-20 bg-archaeological-layer overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-primary text-3xl">✓</span>
            </div>
          </div>
          <h1 className="font-headlines text-4xl md:text-6xl font-semibold text-text-primary mb-6">
            Guide Pratique du <span className="text-gradient-cultural">Voyageur</span>
          </h1>
          <p className="text-xl md:text-2xl text-text-secondary max-w-4xl mx-auto font-body leading-relaxed">
            Ressources essentielles: urgences, change, météo, transports et services de confiance
          </p>
        </div>
      </section>

      {/* Quick emergency bar */}
      <section className="bg-error text-white py-4 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-4 text-center font-cta">
          <span>Urgences: 197</span>
          <span>Pompier: 198</span>
          <span>SAMU: 190</span>
          <span>Tourisme: 1948</span>
        </div>
      </section>

      {/* Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card-cultural text-center">
            <h3 className="font-headlines text-lg font-semibold text-text-primary mb-2">Météo Tunis</h3>
            <div className="text-3xl font-bold text-warning">24°C</div>
            <div className="text-text-secondary">Ensoleillé</div>
          </div>
          <div className="card-cultural text-center">
            <h3 className="font-headlines text-lg font-semibold text-text-primary mb-2">Taux de Change</h3>
            <div className="text-accent font-bold">1 EUR = 3,32 TND</div>
          </div>
          <div className="card-cultural text-center">
            <h3 className="font-headlines text-lg font-semibold text-text-primary mb-2">Heure Locale</h3>
            <div className="text-2xl font-bold text-secondary">CET (UTC+1)</div>
          </div>
          <div className="card-cultural text-center">
            <h3 className="font-headlines text-lg font-semibold text-text-primary mb-2">Transports</h3>
            <div className="text-success font-medium">Service normal</div>
          </div>
        </div>
      </section>
    </main>
  );
}


