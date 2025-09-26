"use client";
import { useMemo, useState } from "react";
import HeroCarousel from "./components/HeroCarousel";
import HomeMap from "./components/HomeMap";
import { homeMapData } from "./data/homeMapData";
import { CATEGORY_COLOR, type MapPoint, type Category } from "./data/mapTypes";
import LiveWidgets from "./components/LiveWidgets";
import PointModal from "./components/PointModal";
import ChatLauncher from "./components/ChatLauncher";

export default function Home() {
  const [query, setQuery] = useState("");
  const [enabledCats, setEnabledCats] = useState<Record<Category, boolean>>({ Balnéaire: true, Forestier: true, Saharien: true });

  const filtered: MapPoint[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    return homeMapData.filter((p) => enabledCats[p.category] && (q === "" || p.name.toLowerCase().includes(q)));
  }, [query, enabledCats]);

  const mapCenterZoom = useMemo(() => {
    if (filtered.length === 0) return { center: [34.0, 9.5] as [number, number], zoom: 7.2 };
    const first = filtered[0];
    return { center: [first.lat, first.lng] as [number, number], zoom: 8 };
  }, [filtered]);

  const toggleCat = (cat: Category) => setEnabledCats((prev) => ({ ...prev, [cat]: !prev[cat] }));
  const [selectedPoint, setSelectedPoint] = useState<MapPoint | null>(null);
  return (
    <main>
      {/* Hero */}
      <HeroCarousel />
      
      {/* AI Hero Button */}
      <div className="absolute top-24 right-4 z-20">
        <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-full font-cta text-sm hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1 .34-6.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
            <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0-.34-6.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>
          </svg>
          Planifier mon voyage
        </button>
      </div>

      {/* Quick Access */}
      <section id="main-sections" className="py-16 bg-archaeological-layer border-t border-gray-200/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-headlines text-4xl md:text-5xl font-semibold text-text-primary mb-6">Accès rapide</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6">
              <a href="/tourism" className="card-cultural text-center group transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg" data-aos="fade-up">
                <div className="mb-2 flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-text-primary/80 group-hover:text-text-primary transition-colors"><path d="M2 20h20"/><path d="M4 18l3-8 5-2 5 2 3 8"/><path d="M9 13l1 5"/><path d="M15 13l-1 5"/></svg>
                </div>
                <div className="font-cta">Tourisme</div>
              </a>
              <a href="/archaeology" className="card-cultural text-center group transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg" data-aos="fade-up">
                <div className="mb-2 flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-text-primary/80 group-hover:text-text-primary transition-colors"><path d="M3 20h18"/><path d="M6 20V9l6-4 6 4v11"/><path d="M10 20v-6h4v6"/></svg>
                </div>
                <div className="font-cta">Archéologie</div>
              </a>
              <a href="/nature" className="card-cultural text-center group transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg" data-aos="fade-up">
                <div className="mb-2 flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-text-primary/80 group-hover:text-text-primary transition-colors"><path d="M12 2v20"/><path d="M7 12h10"/><path d="M5 18h14"/></svg>
                </div>
                <div className="font-cta">Nature</div>
              </a>
              <a href="/hostels" className="card-cultural text-center group transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg" data-aos="fade-up">
                <div className="mb-2 flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-text-primary/80 group-hover:text-text-primary transition-colors"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>
                </div>
                <div className="font-cta">Auberges</div>
              </a>
              <a href="/universities" className="card-cultural text-center group transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg" data-aos="fade-up">
                <div className="mb-2 flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-text-primary/80 group-hover:text-text-primary transition-colors"><path d="M2 7l10-4 10 4-10 4-10-4z"/><path d="M6 10v5c0 2 3 3 6 3s6-1 6-3v-5"/></svg>
                </div>
                <div className="font-cta">Universités</div>
              </a>
              <a href="/utilities" className="card-cultural text-center group transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg" data-aos="fade-up">
                <div className="mb-2 flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-text-primary/80 group-hover:text-text-primary transition-colors"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                </div>
                <div className="font-cta">Utilitaires</div>
              </a>
            </div>
          </div>
          {/* Full-bleed Interactive Map */}
          <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 border-t border-gray-200/30" data-aos="fade-up">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-5 gap-8 items-start">
                <div className="lg:col-span-2" data-aos="fade-up" data-aos-delay="80">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-gray-200/50">
                    <div className="mb-4">
                      <h3 className="font-headlines text-2xl font-semibold text-text-primary mb-1">Carte de la Tunisie</h3>
                      <p className="text-sm text-text-secondary">Cliquez sur les marqueurs pour plus d'informations</p>
                    </div>
                    <div className="rounded-xl overflow-hidden shadow-lg">
                      <HomeMap points={filtered} center={mapCenterZoom.center} zoom={mapCenterZoom.zoom} />
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-3 space-y-6" data-aos="fade-up" data-aos-delay="120">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
                    <div className="text-center mb-6">
                      <h3 className="font-headlines text-3xl font-semibold text-text-primary mb-3">Points d'intérêt</h3>
                      <p className="text-text-secondary">Explorez et filtrez par nom ou catégorie</p>
                    </div>
                    
                    <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center mb-6">
                      <div className="relative flex-1">
                        <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Rechercher un lieu (ex: Hammamet)" className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all" />
                        {query && (
                          <button onClick={()=>setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm transition-colors">✕</button>
                        )}
                      </div>
                      <div className="flex gap-2">
                        {(["Balnéaire","Forestier","Saharien"] as const).map((cat)=>{
                          const active = enabledCats[cat];
                          return (
                            <button key={cat} onClick={()=>toggleCat(cat)} className={`px-4 py-2.5 rounded-xl text-sm font-cta border transition-all cursor-pointer hover:scale-105`} style={{
                              background: active ? CATEGORY_COLOR[cat] : "#ffffff",
                              color: active ? "#0b2542" : "#334155",
                              borderColor: active ? "transparent" : "#E5E7EB"
                            }}>
                              {cat}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {(["Balnéaire","Forestier","Saharien"] as const).map((cat) => {
                        const items = filtered.filter(p=>p.category===cat).sort((a,b)=>a.number-b.number);
                        return (
                          <div key={cat} className="bg-white/60 backdrop-blur-sm rounded-xl border border-gray-200/30 shadow-md hover:shadow-lg transition-all duration-300">
                            <div className="px-4 py-3 border-b border-gray-100">
                              <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full" style={{background:CATEGORY_COLOR[cat]}}></div>
                                <h4 className="font-cta font-semibold text-text-primary">{cat}</h4>
                                <span className="ml-auto text-xs text-text-secondary bg-gray-100 px-2 py-1 rounded-full">{items.length}</span>
                              </div>
                            </div>
                            <div className="max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                              <div className="p-2">
                                {items.map((p)=> (
                                  <button onClick={()=>setSelectedPoint(p)} key={`${p.number}-${p.name}`} className="w-full text-left flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50/50 transition-colors group cursor-pointer">
                                    <div className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs text-white shadow-sm flex-shrink-0" style={{background: CATEGORY_COLOR[p.category]}}>
                                      {p.number}
                                    </div>
                                    <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors truncate" title={p.name}>
                                      {p.name}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    
                    <div className="mt-6 text-center">
                      <a href="/tourism" className="inline-flex items-center gap-2 bg-white text-text-primary px-6 py-3 rounded-xl font-cta font-medium border border-gray-300 hover:bg-gray-50 transition-all hover:scale-105 shadow-sm">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M2 20h20"/>
                          <path d="M4 18l3-8 5-2 5 2 3 8"/>
                          <path d="M9 13l1 5"/>
                          <path d="M15 13l-1 5"/>
                        </svg>
                        Explorer plus de lieux
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal for point details */}
      {selectedPoint && (
        <PointModal point={selectedPoint} onClose={()=>setSelectedPoint(null)} />
      )}

      {/* Featured Must-Visit */}
      <section className="py-16 bg-white border-t border-gray-200/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-headlines text-4xl md:text-5xl font-semibold text-text-primary mb-3">À ne pas manquer</h2>
            <p className="text-text-secondary">Spots & auberges incontournables pour ta prochaine aventure</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[{
              title: 'Carthage', href: '/archaeology', img: '/carthage.jpg',
              desc: 'Vestiges antiques au bord de la mer.'
            },{
              title: 'CCV Zoueraa (Béja)', href: '/hostels/ccv-zoueraa', img: 'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?q=80&w=800&auto=format&fit=crop',
              desc: 'Camping nature proche forêt et mer.'
            },{
              title: 'Dougga', href: '/regions/beja', img: 'https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1',
              desc: 'Site UNESCO en pleine nature.'
            }].map((c, i) => (
              <a key={c.title} href={c.href} className="card-cultural block" data-aos="fade-up" data-aos-delay={`${i*120}`}>
                <div className="aspect-video mb-4 rounded-lg overflow-hidden">
                  <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-headlines text-xl mb-1">{c.title}</h3>
                <p className="text-text-secondary text-sm">{c.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Category cards */}
      <section className="py-20 bg-gray-50/50 border-t border-gray-200/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <h2 className="font-headlines text-4xl md:text-5xl font-semibold text-text-primary">
                Explorez par <span className="text-gradient-cultural">Catégorie</span>
              </h2>
              <button className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/90 to-purple-600/90 text-white px-3 py-1.5 rounded-full font-cta text-sm hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg backdrop-blur-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1 .34-6.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
                  <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0-.34-6.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>
                </svg>
                IA
              </button>
            </div>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto font-body">
              Chaque aspect de la Tunisie révèle une facette unique de son identité culturelle millénaire
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card-cultural" data-aos="fade-up" data-aos-delay="0" data-aos-duration="700" data-aos-easing="ease-out-cubic" data-aos-offset="120">
              <div className="aspect-video mb-6 rounded-lg overflow-hidden">
                <img src="https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1" alt="Site archéologique de Dougga" className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center mb-4">
                <h3 className="font-headlines text-2xl font-semibold text-text-primary">Patrimoine Archéologique</h3>
              </div>
              <p className="text-text-secondary mb-6 font-body leading-relaxed">
                Découvrez 3000 ans d'histoire à travers Carthage, Dougga, El Djem et d'autres trésors.
              </p>
              <a href="/cultural-heritage-timeline" className="btn-primary w-full text-center">Explorer l'Histoire</a>
            </div>
            <div className="card-cultural" data-aos="fade-up" data-aos-delay="200" data-aos-duration="700" data-aos-easing="ease-out-cubic" data-aos-offset="120">
              <div className="aspect-video mb-6 rounded-lg overflow-hidden">
                <img src="/sahara2.jpg" alt="Dunes du Sahara" className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center mb-4">
                <h3 className="font-headlines text-2xl font-semibold text-text-primary">Merveilles Naturelles</h3>
              </div>
              <p className="text-text-secondary mb-6 font-body leading-relaxed">
                Du Sahara aux côtes méditerranéennes, explorez la diversité naturelle.
              </p>
              <a href="/natural-wonders-gallery" className="btn-accent w-full text-center">Découvrir la Nature</a>
            </div>
            <div className="card-cultural" data-aos="fade-up" data-aos-delay="400" data-aos-duration="700" data-aos-easing="ease-out-cubic" data-aos-offset="120">
              <div className="aspect-video mb-6 rounded-lg overflow-hidden">
                <img src="/sejour.jpg" alt="Maison d'hôtes traditionnelle" className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center mb-4">
                <h3 className="font-headlines text-2xl font-semibold text-text-primary">Séjours Authentiques</h3>
              </div>
              <p className="text-text-secondary mb-6 font-body leading-relaxed">
                Vivez des expériences uniques dans des maisons d'hôtes et hébergements de charme.
              </p>
              <a href="/authentic-stays-finder" className="btn-secondary w-full text-center">Trouver un Hébergement</a>
            </div>
          </div>
        </div>
      </section>

      {/* Fun Facts / Tips */}
      <section className="py-16 bg-archaeological-layer relative overflow-hidden border-t border-gray-200/30">
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{backgroundImage: "radial-gradient(circle at 20% 20%, #00B4D8 2px, transparent 2px), radial-gradient(circle at 80% 60%, #F59E0B 2px, transparent 2px)", backgroundSize: "120px 120px"}}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-10">
            <h2 className="font-headlines text-3xl md:text-4xl font-semibold text-text-primary">Conseils rapides</h2>
            <p className="text-text-secondary">Astuces utiles pour profiter au mieux de votre séjour</p>
            <div className="mt-6">
              <button className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-cta font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1 .34-6.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
                  <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0-.34-6.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>
                </svg>
                Obtenir plus de conseils IA
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{
              title: 'Did you know?', text: 'Dougga est classée UNESCO et figure parmi les mieux préservés d\'Afrique du Nord.', icon: '🏛️'
            },{
              title: 'Transport Tip', text: 'Prends le TGM pour aller de Tunis à La Marsa — rapide et pas cher.', icon: '🚆'
            },{
              title: 'Beach Hack', text: 'Matin tôt ou fin de journée pour des plages moins bondées et de belles lumières.', icon: '🏖️'
            },{
              title: 'Money Tip', text: 'Change officiel recommandé. Garde un peu de cash pour les souks.', icon: '💳'
            }].map((f, i) => (
              <div key={f.title} className="group bg-white/90 backdrop-blur rounded-xl border border-surface p-5 shadow-cultural-subtle hover:shadow-lg transition-all duration-300 hover:-translate-y-1" data-aos="fade-up" data-aos-delay={`${i*120}`}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl shadow" style={{background: i%2===0? '#E6F7FB' : '#FFF7E6', color: '#0b2542'}}>{f.icon}</div>
                  <h3 className="font-headlines text-lg text-text-primary">{f.title}</h3>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LiveWidgets />


      {/* Floating chat launcher */}
      <ChatLauncher />
    </main>
  );
}
