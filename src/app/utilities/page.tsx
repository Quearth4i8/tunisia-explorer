export default function UtilitiesPage() {
  const emergency = [
    { label: "Police Secours", value: "197" },
    { label: "Pompiers", value: "198" },
    { label: "SAMU", value: "190" },
    { label: "Tourisme", value: "1948" },
  ];
  const transport = [
    { label: "Tunis → Métro léger", value: "TRANSTU" },
    { label: "Train", value: "SNCFT" },
    { label: "TGM", value: "La Marsa ↔ Tunis" },
  ];
  const tips = [
    { title: "SIM & Internet", copy: "Ooredoo, Orange, TT — recharge facile dans tout le pays." },
    { title: "Argent", copy: "TND — change officiel conseillé, paiements carte en ville." },
    { title: "Météo", copy: "Soleil la plupart de l'année, prévoir veste en hiver au nord." },
  ];

  return (
    <main>
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          <div className="card-cultural" data-aos="fade-right">
            <h3 className="font-headlines text-xl mb-2">Urgences</h3>
            <ul className="text-text-secondary space-y-2">
              {emergency.map((e) => (<li key={e.label} className="flex justify-between"><span>{e.label}</span><span className="font-cta">{e.value}</span></li>))}
            </ul>
          </div>
          <div className="card-cultural" data-aos="fade-up">
            <h3 className="font-headlines text-xl mb-2">Transports</h3>
            <ul className="text-text-secondary space-y-2">
              {transport.map((t) => (<li key={t.label} className="flex justify-between"><span>{t.label}</span><span className="font-cta">{t.value}</span></li>))}
            </ul>
          </div>
          <div className="card-cultural" data-aos="fade-left">
            <h3 className="font-headlines text-xl mb-2">Conseils Rapides</h3>
            <ul className="list-disc pl-5 text-text-secondary">
              {tips.map((t) => (<li key={t.title}><span className="font-cta text-text-primary">{t.title}:</span> {t.copy}</li>))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}


