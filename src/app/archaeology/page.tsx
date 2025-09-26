export default function ArchaeologyPage() {
  const sites = [
    { name: "Carthage", fact: "Saviez-vous ? Carthage rivalisait avec Rome jusqu'en 146 av. J.-C.", img: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?q=80&w=800&auto=format&fit=crop" },
    { name: "Dougga", fact: "Dougga est l'un des sites romains les mieux préservés d'Afrique du Nord.", img: "https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1" },
    { name: "El Jem", fact: "Amphithéâtre pouvant accueillir ~35 000 spectateurs !", img: "https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1" },
    { name: "Kerkouane", fact: "Ville punique classée UNESCO, unique par son plan urbain.", img: "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <main>
      <section className="relative h-72 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <img src="https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?q=80&w=1600&auto=format&fit=crop" alt="Archéologie Tunisie" className="w-full h-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="font-headlines text-4xl md:text-5xl font-semibold">Trésors Archéologiques</h1>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sites.map((s, idx) => (
            <div key={s.name} className="card-cultural" data-aos={idx % 3 === 0 ? "fade-right" : idx % 3 === 1 ? "fade-up" : "fade-left"}>
              <div className="aspect-video rounded-lg overflow-hidden mb-4">
                <img src={s.img} alt={s.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-headlines text-xl mb-2">{s.name}</h3>
              <p className="text-text-secondary font-body mb-2">Brève description du site (placeholder).</p>
              <div className="bg-primary-50 text-primary text-sm rounded p-3">{s.fact}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}


