export default function NaturalWondersGallery() {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-96 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <img src="https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=2940&h=1960&dpr=1" alt="Paysages naturels de Tunisie" className="w-full h-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="font-headlines text-5xl md:text-6xl font-semibold mb-6">Merveilles <span className="text-accent">Naturelles</span></h1>
            <p className="text-xl md:text-2xl font-body opacity-90">Du Sahara aux côtes méditerranéennes</p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Parc National d'Ichkeul", img: "https://images.pixabay.com/photo/2019/03/15/09/49/lake-4056828_1280.jpg", tag: "Parc National", rating: "★★★★★" },
              { title: "Plage de Sidi Bou Saïd", img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&h=600&auto=format&fit=crop", tag: "Plage", rating: "★★★★☆" },
              { title: "Oasis de Tozeur", img: "https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1", tag: "Oasis", rating: "★★★★★" },
              { title: "Réserve de Sidi Toui", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&h=600&auto=format&fit=crop", tag: "Réserve", rating: "★★★★☆" },
              { title: "Parc National de Boukornine", img: "https://images.pixabay.com/photo/2016/11/29/05/45/astronomy-1867616_1280.jpg", tag: "Parc National", rating: "★★★☆☆" },
              { title: "Plage de Hammamet", img: "https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1", tag: "Plage", rating: "★★★★★" },
            ].map((s) => (
              <div key={s.title} className="card-cultural">
                <div className="aspect-video mb-6 rounded-lg overflow-hidden relative">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4"><span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-cta font-medium">{s.tag}</span></div>
                </div>
                <h3 className="font-headlines text-2xl font-semibold text-text-primary mb-2">{s.title}</h3>
                <div className="text-warning mb-2">{s.rating}</div>
                <a href="#" className="btn-primary">Découvrir</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


