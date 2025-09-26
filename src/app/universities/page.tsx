export default function UniversitiesPage() {
  const unis = [
    { name: "Université de Tunis", link: "https://www.utm.rnu.tn", desc: "Pluridisciplinaire, cœur académique de la capitale." },
    { name: "Université de Sfax", link: "https://www.uss.rnu.tn", desc: "Sciences, ingénierie et santé au sud du pays." },
    { name: "Université de Sousse", link: "https://www.uc.rnu.tn", desc: "Tourisme, économie et gestion." },
    { name: "Université de Carthage", link: "https://www.ucar.rnu.tn", desc: "Architecture, ingénierie, économie." },
  ];

  return (
    <main>
      <section className="py-12 bg-archaeological-layer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-headlines text-4xl font-semibold mb-6">Universités en Tunisie</h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {unis.map((u) => (
              <div key={u.name} className="card-cultural" data-aos="fade-up">
                <h3 className="font-headlines text-xl mb-2">{u.name}</h3>
                <p className="text-text-secondary font-body mb-3">{u.desc}</p>
                <a href={u.link} target="_blank" rel="noopener" className="btn-secondary inline-block">Site officiel</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


