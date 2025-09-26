type HostelDetail = {
  name: string;
  city: string;
  images: string[];
  facilities: string[];
  contact: { address?: string; phone?: string; email?: string };
};

const DB: Record<string, HostelDetail> = {
  "ccv-zoueraa": {
    name: "Centre de Camping et de Vacances Zoueraa",
    city: "Béja",
    images: [
      "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?q=80&w=800&auto=format&fit=crop",
    ],
    facilities: ["Tentes (50 lits)", "Petit-déjeuner", "Déjeuner", "Pique-nique", "Dîner", "Parking"],
    contact: { address: "Ouechtéta, Béja 9000", phone: "+216 97 218 046" },
  },
  "cj-beja": {
    name: "Auberge de Jeunesse Béja (placeholder)",
    city: "Béja",
    images: ["https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?q=80&w=800&auto=format&fit=crop"],
    facilities: ["Dortoirs", "Cuisine", "Salle commune"],
    contact: { address: "Béja", phone: "+216 00 000 000" },
  },
};

import { use } from "react";

export default function HostelDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const data = DB[slug];
  if (!data) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-20">
        <h1 className="font-headlines text-3xl mb-4">Auberge introuvable</h1>
      </main>
    );
  }

  return (
    <main>
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="font-headlines text-4xl font-semibold mb-2">{data.name}</h1>
          <div className="text-text-secondary mb-6">{data.city}</div>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {data.images.map((src, i) => (
              <img key={i} src={src} alt={data.name} className="rounded-lg object-cover w-full aspect-video" data-aos="fade-up" data-aos-delay={`${i * 100}`} />
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card-cultural" data-aos="fade-right">
              <h3 className="font-headlines text-xl mb-2">Équipements</h3>
              <ul className="list-disc pl-5 text-text-secondary">
                {data.facilities.map((f) => (<li key={f}>{f}</li>))}
              </ul>
            </div>
            <div className="card-cultural" data-aos="fade-left">
              <h3 className="font-headlines text-xl mb-2">Contact</h3>
              <div className="text-text-secondary space-y-1">
                {data.contact.address && <div>📍 {data.contact.address}</div>}
                {data.contact.phone && <div>📞 {data.contact.phone}</div>}
                {data.contact.email && <div>✉️ {data.contact.email}</div>}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


