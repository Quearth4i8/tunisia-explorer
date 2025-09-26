export default function CulturalHeritageTimeline() {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-96 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        <img src="https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=2940&h=1960&dpr=1" alt="Site archéologique de Dougga" className="w-full h-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="font-headlines text-5xl md:text-6xl font-semibold mb-6">Chronologie du <span className="text-primary">Patrimoine Culturel</span></h1>
            <p className="text-xl md:text-2xl font-body opacity-90">Explorez 3000 ans d'histoire tunisienne à travers les civilisations</p>
          </div>
        </div>
      </section>

      {/* Simplified timeline blocks */}
      <section className="py-20 bg-archaeological-layer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {[
            { period: "Préhistorique", year: "8000 av. J.-C.", color: "text-success", bg: "bg-success-50", img: "https://images.pixabay.com/photo/2019/07/15/18/47/tunisia-4339456_1280.jpg", 
              text: "Les premiers habitants berbères s'installent en Tunisie, développant l'agriculture et l'élevage." },
            { period: "Carthaginoise", year: "814 av. J.-C.", color: "text-primary", bg: "bg-primary-50", img: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?q=80&w=800&h=600&auto=format&fit=crop", 
              text: "Fondation de Carthage. Puissance maritime majeure en Méditerranée." },
            { period: "Romaine", year: "146 av. J.-C.", color: "text-accent", bg: "bg-accent-50", img: "https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1", 
              text: "Intégration à l'Empire romain. Construction de monuments comme l'amphithéâtre d'El Djem." },
            { period: "Islamique", year: "647 ap. J.-C.", color: "text-secondary", bg: "bg-secondary-50", img: "https://images.pixabay.com/photo/2019/07/15/18/47/tunisia-4339456_1280.jpg", 
              text: "Arrivée de l'Islam et fondation de Kairouan. Développement de l'architecture islamique." },
          ].map((item, i) => (
            <div key={i} className={`card-cultural ${item.bg}`}>
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <img src={item.img} alt={item.period} className="aspect-video rounded-lg object-cover w-full" />
                </div>
                <div>
                  <h3 className={`font-headlines text-3xl font-semibold mb-2 ${item.color}`}>{item.period}</h3>
                  <div className="text-sm font-cta mb-3">{item.year}</div>
                  <p className="text-text-secondary font-body leading-relaxed">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headlines text-4xl md:text-5xl font-semibold mb-6">Planifiez Votre Voyage Archéologique</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/regional-explorer" className="bg-white text-primary font-cta font-medium px-8 py-4 rounded-lg">Explorer les Régions</a>
            <a href="/authentic-stays-finder" className="bg-primary-600 text-white font-cta font-medium px-8 py-4 rounded-lg">Trouver un Hébergement</a>
          </div>
        </div>
      </section>
    </main>
  );
}


