export default function AuthenticStaysFinder() {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-96 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <img src="https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=2940&h=1960&dpr=1" alt="Maison d'hôtes traditionnelle" className="w-full h-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="font-headlines text-5xl md:text-6xl font-semibold mb-6">Séjours <span className="text-primary">Authentiques</span></h1>
            <p className="text-xl md:text-2xl font-body opacity-90">Vivez des expériences uniques au cœur de la culture tunisienne</p>
          </div>
        </div>
      </section>

      {/* Search (static UI) */}
      <section className="py-12 bg-white shadow-cultural-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-archaeological-layer rounded-archaeological p-8">
            <h2 className="font-headlines text-3xl font-semibold text-text-primary mb-8 text-center">Trouvez Votre Hébergement Idéal</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <select className="input-cultural"><option>Toutes les régions</option></select>
              <input type="date" className="input-cultural" />
              <input type="date" className="input-cultural" />
            </div>
            <div className="grid md:grid-cols-4 gap-6 mb-6">
              <select className="input-cultural"><option>Tous types</option></select>
              <select className="input-cultural"><option>Tous budgets</option></select>
              <select className="input-cultural"><option>Toutes expériences</option></select>
              <select className="input-cultural"><option>2 voyageurs</option></select>
            </div>
            <div className="text-center">
              <button className="btn-primary text-lg px-12">Rechercher</button>
            </div>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-8">
          {[
            { title: "Dar El Medina", place: "Sidi Bou Saïd, Nord", price: "180 TND", img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=800&h=600&auto=format&fit=crop" },
            { title: "Riad Carthage", place: "Médina de Tunis, Grand Tunis", price: "250 TND", img: "https://images.pixabay.com/photo/2019/07/15/18/47/tunisia-4339456_1280.jpg" },
            { title: "Oasis Camp", place: "Douz, Sud", price: "320 TND", img: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1" },
          ].map((a) => (
            <div key={a.title} className="card-cultural group">
              <div className="aspect-video mb-6 rounded-lg overflow-hidden">
                <img src={a.img} alt={a.title} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-headlines text-xl font-semibold text-text-primary mb-2">{a.title}</h3>
              <p className="text-text-secondary text-sm">{a.place}</p>
              <div className="flex justify-between items-center pt-4 border-t border-surface mt-4">
                <div>
                  <span className="text-2xl font-bold text-text-primary">{a.price}</span>
                  <span className="text-text-secondary text-sm">/nuit</span>
                </div>
                <button className="btn-primary">Réserver</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}


