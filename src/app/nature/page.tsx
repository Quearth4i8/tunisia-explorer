export default function NaturePage() {
  const themes = [
    { title: "Sahara", items: ["Bivouac", "Chameaux", "Coucher de soleil" ]},
    { title: "Montagnes & Forêts", items: ["Randonnée", "VTT", "Observation d'oiseaux" ]},
    { title: "Côtes & Îles", items: ["Plongée", "Kayak", "Snorkeling" ]},
  ];

  return (
    <main>
      <section className="relative h-72 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <img src="https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1600&h=800&dpr=1" alt="Nature Tunisie" className="w-full h-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="font-headlines text-4xl md:text-5xl font-semibold">Nature & Aventures</h1>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          {themes.map((t, i) => (
            <div key={t.title} className="card-cultural" data-aos={i === 0 ? "fade-right" : i === 1 ? "fade-up" : "fade-left"}>
              <h3 className="font-headlines text-xl mb-2">{t.title}</h3>
              <ul className="list-disc pl-5 text-text-secondary">
                {t.items.map((i) => (<li key={i}>{i}</li>))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}


