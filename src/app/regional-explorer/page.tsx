export default function RegionalExplorer() {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-96 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <img src="https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=2940&h=1960&dpr=1" alt="Paysage tunisien" className="w-full h-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="font-headlines text-4xl md:text-6xl font-semibold mb-6">
              Explorez la Tunisie par <span className="text-primary">Région</span>
            </h1>
            <p className="text-xl md:text-2xl font-body opacity-90">
              Découvrez chaque région à travers ses trésors culturels, naturels et ses expériences authentiques
            </p>
          </div>
        </div>
      </section>

      {/* Regions grid (simplified) */}
      <section className="py-20 bg-archaeological-layer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Béja", img: "https://images.pixabay.com/photo/2019/07/15/18/47/tunisia-4339456_1280.jpg", desc: "Forêts de chênes-lièges, Dougga et barrages." },
              { title: "Tunisie Centrale", img: "https://images.pixabay.com/photo/2019/07/15/18/47/tunisia-4339456_1280.jpg", desc: "Kairouan, El Djem et montagnes de l'Atlas." },
              { title: "Tunisie du Sud", img: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1", desc: "Sahara, oasis de Tozeur et villages berbères." },
              { title: "Sahel Tunisien", img: "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?q=80&w=800&h=600&auto=format&fit=crop", desc: "Sousse, Monastir, Mahdia et plages dorées." },
              { title: "Cap Bon", img: "https://images.pixabay.com/photo/2019/08/15/14/43/tunisia-4408528_1280.jpg", desc: "Nabeul, Hammamet, poterie et vignobles." },
              { title: "Île de Djerba", img: "https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1", desc: "Traditions, synagogues historiques et plages." },
            ].map((r) => (
              <div key={r.title} className="card-cultural group" data-aos="fade-up">
                <div className="aspect-video mb-6 rounded-lg overflow-hidden">
                  <img src={r.img} alt={r.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-headlines text-2xl font-semibold text-text-primary mb-2">{r.title}</h3>
                <p className="text-text-secondary font-body leading-relaxed mb-4">{r.desc}</p>
                <div className="flex gap-3">
                  <a href={r.title === "Béja" ? "/regions/beja" : "/regional-explorer"} className="btn-primary flex-1 text-center text-sm">Découvrir</a>
                  <a href="/cultural-heritage-timeline" className="btn-secondary flex-1 text-center text-sm">Patrimoine</a>
                  <a href="/natural-wonders-gallery" className="btn-accent flex-1 text-center text-sm">Nature</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


