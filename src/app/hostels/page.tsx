import Link from "next/link";

type Hostel = { slug: string; name: string; city: string };

const hostels: Hostel[] = [
  { slug: "ccv-zoueraa", name: "CCV Zoueraa", city: "Béja" },
  { slug: "cj-beja", name: "CJ Béja", city: "Béja" },
  { slug: "cj-tunis", name: "CJ Tunis (placeholder)", city: "Tunis" },
];

export default function HostelsPage() {
  return (
    <main>
      <section className="py-12 bg-archaeological-layer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-headlines text-4xl font-semibold mb-6">Auberges de Jeunesse</h1>
          <div className="grid md:grid-cols-3 gap-6">
            {hostels.map((h) => (
              <div key={h.slug} className="card-cultural" data-aos="fade-up">
                <div className="aspect-video rounded-lg overflow-hidden mb-4 bg-archaeological-layer" />
                <h3 className="font-headlines text-xl mb-1">{h.name}</h3>
                <div className="text-text-secondary text-sm mb-3">{h.city}</div>
                <Link href={`/hostels/${h.slug}`} className="btn-primary inline-block">Voir la fiche</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


