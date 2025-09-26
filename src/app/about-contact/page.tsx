export default function AboutContactPage() {
  return (
    <main>
      <section className="py-12 bg-archaeological-layer" data-aos="fade-up">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="font-headlines text-4xl font-semibold mb-4">À propos</h1>
          <p className="text-text-secondary font-body mb-6">
            Projet guide jeune pour explorer la Tunisie: tourisme, archéologie, nature, auberges, universités et infos pratiques.
          </p>
          <h2 className="font-headlines text-2xl font-semibold mb-2">Contact</h2>
          <div className="card-cultural">
            <form className="space-y-4">
              <input className="input-cultural" placeholder="Votre nom" />
              <input className="input-cultural" placeholder="Email" />
              <textarea className="input-cultural h-32" placeholder="Votre message" />
              <button type="button" className="btn-primary">Envoyer (placeholder)</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}


