"use client";
import { use, useState } from "react";
import { regionsData, type Region } from "../../data/regionsData";
import { notFound } from "next/navigation";

interface RegionPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function RegionPage({ params }: RegionPageProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { slug } = use(params);
  
  // Find the region by slug
  const region = regionsData.find(r => r.id === slug);
  
  if (!region) {
    notFound();
  }

  // Mock gallery images (you can replace with real images)
  const galleryImages = [
    region.image,
    "/tourism.jpg",
    "/beach.jpg",
    "/nature1.jpg",
    "/sahara2.jpg",
    "/sejour.jpg"
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-black/60" />
        <img src={region.image} alt={region.name} className="w-full h-full object-cover" />
        
        {/* Floating Elements */}
        <div className="absolute top-8 left-8">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 border border-white/20">
            <span className="text-white text-sm font-medium">Gouvernorat de {region.name.split(' ')[0]}</span>
          </div>
        </div>
        
        <div className="absolute top-8 right-8">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 border border-white/20">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white text-sm font-medium">Ouvert</span>
            </div>
          </div>
        </div>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl">
            <div className="flex flex-col items-center gap-6 mb-8">
              <div className={`w-20 h-20 ${region.iconColor} rounded-2xl flex items-center justify-center text-white text-3xl shadow-2xl border-4 border-white/20`}>
                {region.icon}
              </div>
              <div>
                <h1 className="font-headlines text-5xl md:text-6xl font-bold text-white drop-shadow-2xl mb-3">
                  {region.name}
                </h1>
                <div className="flex items-center justify-center gap-4">
                  <span className="bg-emerald-500/90 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                    {region.category}
                  </span>
                  <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                    {region.bestTimeToVisit}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="bg-white/15 backdrop-blur-md rounded-xl px-6 py-4 border border-white/20">
                <div className="text-3xl font-bold text-white">{region.weather}</div>
                <div className="text-sm text-white/80">{region.weatherDesc}</div>
              </div>
              <div className="bg-white/15 backdrop-blur-md rounded-xl px-6 py-4 border border-white/20">
                <div className="text-lg font-semibold text-white">{region.pointsOfInterest.length}</div>
                <div className="text-sm text-white/80">Sites d'intérêt</div>
              </div>
              <div className="bg-white/15 backdrop-blur-md rounded-xl px-6 py-4 border border-white/20">
                <div className="text-lg font-semibold text-white">{region.activities.length}</div>
                <div className="text-sm text-white/80">Activités</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="opacity-70">
              <path d="M7 13l3 3 3-3"/>
              <path d="M7 6l3 3 3-3"/>
            </svg>
          </div>
        </div>
      </section>

      {/* Navigation Breadcrumb */}
      <section className="py-6 bg-gradient-to-r from-gray-50 to-gray-100 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-3 text-sm">
            <a href="/" className="flex items-center gap-2 text-gray-600 hover:text-emerald-600 transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              </svg>
              Accueil
            </a>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
              <path d="M9 18l6-6-6-6"/>
            </svg>
            <a href="/tourism" className="flex items-center gap-2 text-gray-600 hover:text-emerald-600 transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              Régions
            </a>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
              <path d="M9 18l6-6-6-6"/>
            </svg>
            <span className="text-gray-800 font-semibold flex items-center gap-2">
              <div className={`w-6 h-6 ${region.iconColor} rounded-lg flex items-center justify-center text-white text-xs`}>
                {region.icon}
              </div>
              {region.name}
            </span>
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Description */}
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-1 w-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"></div>
                  <h2 className="font-headlines text-4xl font-bold text-gray-800">À propos de {region.name}</h2>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-sm border border-gray-100">
                  <p className="text-gray-700 font-body text-lg leading-relaxed mb-8">{region.description}</p>
                  
                  {/* Best Time to Visit */}
                  <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-xl p-6 border-l-4 border-emerald-500">
                    <h3 className="font-headlines text-xl font-semibold text-gray-800 mb-3 flex items-center gap-3">
                      <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                          <line x1="16" y1="2" x2="16" y2="6"/>
                          <line x1="8" y1="2" x2="8" y2="6"/>
                          <line x1="3" y1="10" x2="21" y2="10"/>
                        </svg>
                      </div>
                      Meilleure période de visite
                    </h3>
                    <p className="text-gray-700 font-body text-lg font-medium">{region.bestTimeToVisit}</p>
                  </div>
                </div>
              </div>

              {/* Points of Interest */}
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-1 w-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"></div>
                  <h2 className="font-headlines text-4xl font-bold text-gray-800">Points d'Intérêt</h2>
                </div>
          <div className="grid md:grid-cols-2 gap-6">
                  {region.pointsOfInterest.map((point, index) => (
                    <div key={index} className="group flex items-start gap-4 p-6 bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-100 hover:border-emerald-200 hover:shadow-lg transition-all duration-300">
                      <div className={`w-8 h-8 ${region.iconColor} rounded-xl flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform`}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                          <polyline points="20,6 9,17 4,12"/>
                        </svg>
                      </div>
                      <div>
                        <span className="text-gray-800 font-body font-medium group-hover:text-emerald-700 transition-colors">{point}</span>
                        {point.includes('UNESCO') && (
                          <div className="mt-2">
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                              </svg>
                              UNESCO
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activities */}
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-1 w-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"></div>
                  <h2 className="font-headlines text-4xl font-bold text-gray-800">Activités</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {region.activities.map((activity, index) => (
                    <div key={index} className="group flex items-center gap-4 p-5 bg-white border-2 border-gray-100 rounded-xl hover:border-emerald-300 hover:shadow-md transition-all duration-300">
                      <div className={`w-6 h-6 ${region.iconColor} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                          <polyline points="20,6 9,17 4,12"/>
                        </svg>
                      </div>
                      <span className="text-gray-700 font-body font-medium group-hover:text-emerald-700 transition-colors">{activity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gallery Section */}
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-1 w-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"></div>
                  <h2 className="font-headlines text-4xl font-bold text-gray-800">Galerie</h2>
                </div>
                
                {/* Main Image */}
                <div className="mb-6 relative group">
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                    <img 
                      src={galleryImages[selectedImageIndex]} 
                      alt={`${region.name} - Image ${selectedImageIndex + 1}`}
                      className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  {/* Image Counter */}
                  <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                    {selectedImageIndex + 1} / {galleryImages.length}
                  </div>
                </div>
                
                {/* Thumbnail Grid */}
                <div className="grid grid-cols-6 gap-3">
                  {galleryImages.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`relative overflow-hidden rounded-xl aspect-square group transition-all duration-300 ${
                        selectedImageIndex === index 
                          ? 'ring-4 ring-emerald-500 shadow-lg scale-105' 
                          : 'hover:scale-105 hover:shadow-md'
                      }`}
                    >
                      <img 
                        src={image} 
                        alt={`${region.name} - Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      {selectedImageIndex === index && (
                        <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
                          <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                              <polyline points="20,6 9,17 4,12"/>
                            </svg>
                          </div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Highlights */}
              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-6 mb-8 border border-emerald-200">
                <h3 className="font-headlines text-xl font-semibold text-gray-800 mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  Points Forts
                </h3>
                <ul className="space-y-4">
                  {region.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-700 group">
                      <div className={`w-6 h-6 ${region.iconColor} rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform`}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                          <polyline points="20,6 9,17 4,12"/>
                        </svg>
                      </div>
                      <span className="font-body text-sm font-medium group-hover:text-emerald-700 transition-colors">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Local Cuisine */}
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 mb-8 border border-orange-200">
                <h3 className="font-headlines text-xl font-semibold text-gray-800 mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                      <line x1="3" y1="6" x2="21" y2="6"/>
                      <path d="M16 10a4 4 0 0 1-8 0"/>
                    </svg>
                  </div>
                  Gastronomie Locale
                </h3>
                <ul className="space-y-3">
                  {region.localCuisine.map((dish, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-700 group">
                      <div className="w-2 h-2 bg-orange-500 rounded-full group-hover:scale-125 transition-transform"></div>
                      <span className="font-body text-sm font-medium group-hover:text-orange-700 transition-colors">{dish}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cultural Events */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 mb-8 border border-purple-200">
                <h3 className="font-headlines text-xl font-semibold text-gray-800 mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M12 2a3 3 0 0 0-3 3c0 1.5 1.5 3 3 3s3-1.5 3-3c0-1.5-1.5-3-3-3z"/>
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
                    </svg>
                  </div>
                  Événements Culturels
                </h3>
                <ul className="space-y-3">
                  {region.culturalEvents.map((event, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-700 group">
                      <div className="w-2 h-2 bg-purple-500 rounded-full group-hover:scale-125 transition-transform"></div>
                      <span className="font-body text-sm font-medium group-hover:text-purple-700 transition-colors">{event}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Practical Info */}
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <h3 className="font-headlines text-xl font-semibold text-gray-800 mb-4">Informations Pratiques</h3>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Hébergement</h4>
                  <ul className="space-y-1">
                    {region.accommodation.map((acc, index) => (
                      <li key={index} className="text-gray-600 text-sm">• {acc}</li>
                    ))}
                  </ul>
                </div>
                
                      <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Transport</h4>
                  <ul className="space-y-1">
                    {region.transportation.map((transport, index) => (
                      <li key={index} className="text-gray-600 text-sm">• {transport}</li>
                    ))}
                        </ul>
                      </div>
              </div>

              {/* Detailed Accommodation Information */}
              {region.accommodationDetails && (
                <div className="bg-emerald-50 rounded-xl p-6 mb-8">
                  <h3 className="font-headlines text-xl font-semibold text-gray-800 mb-6">Centres d'Hébergement Détaillés</h3>
                  
                  {Object.entries(region.accommodationDetails).map(([key, accommodation]) => (
                    <div key={key} className="mb-8 last:mb-0">
                      <div className="bg-white rounded-lg p-6 shadow-sm">
                        <h4 className="font-headlines text-lg font-semibold text-gray-800 mb-3">{accommodation.name}</h4>
                        
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-600 mb-1"><strong>Capacité:</strong> {accommodation.capacity}</p>
                            <p className="text-sm text-gray-600 mb-1"><strong>Adresse:</strong> {accommodation.location}</p>
                            <p className="text-sm text-gray-600 mb-1"><strong>Téléphone:</strong> {accommodation.phone}</p>
                            {accommodation.email && (
                              <p className="text-sm text-gray-600 mb-1"><strong>Email:</strong> {accommodation.email}</p>
                            )}
                          </div>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-4">
                          <div>
                            <h5 className="font-semibold text-gray-800 mb-2 text-sm">Services</h5>
                            <ul className="space-y-1">
                              {accommodation.services.map((service, index) => (
                                <li key={index} className="text-gray-600 text-xs">• {service}</li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h5 className="font-semibold text-gray-800 mb-2 text-sm">Activités</h5>
                            <ul className="space-y-1">
                              {accommodation.activities.map((activity, index) => (
                                <li key={index} className="text-gray-600 text-xs">• {activity}</li>
                              ))}
                            </ul>
                          </div>
                          
                      <div>
                            {accommodation.nearbyAttractions && (
                              <>
                                <h5 className="font-semibold text-gray-800 mb-2 text-sm">Attractions Proches</h5>
                                <ul className="space-y-1">
                                  {accommodation.nearbyAttractions.map((attraction, index) => (
                                    <li key={index} className="text-gray-600 text-xs">• {attraction}</li>
                                  ))}
                                </ul>
                              </>
                            )}
                            {accommodation.culturalEvents && (
                              <>
                                <h5 className="font-semibold text-gray-800 mb-2 text-sm">Événements</h5>
                                <ul className="space-y-1">
                                  {accommodation.culturalEvents.map((event, index) => (
                                    <li key={index} className="text-gray-600 text-xs">• {event}</li>
                                  ))}
                        </ul>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  </div>
                )}
              </div>
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 via-emerald-100 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-1 w-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"></div>
              <h2 className="font-headlines text-5xl font-bold text-gray-800">Réservez votre séjour</h2>
              <div className="h-1 w-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"></div>
            </div>
            <p className="text-gray-600 font-body text-xl max-w-2xl mx-auto">Découvrez {region.name} avec nos offres spéciales et créez des souvenirs inoubliables</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Package 1 */}
            <div className="group bg-white rounded-2xl shadow-xl p-8 border border-gray-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <h3 className="font-headlines text-2xl font-bold text-gray-800 mb-2">Découverte</h3>
                <div className="text-4xl font-bold text-emerald-600 mb-2">150 DT</div>
                <p className="text-gray-500 text-sm">Par personne</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">2 jours / 1 nuit</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">Visite guidée des sites principaux</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">Transport inclus</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">Petit déjeuner</span>
                </li>
              </ul>
              <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl">
                Réserver maintenant
              </button>
            </div>

            {/* Package 2 - Popular */}
            <div className="group bg-white rounded-2xl shadow-2xl p-8 border-2 border-emerald-500 relative hover:-translate-y-2 transition-all duration-300">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                ⭐ Populaire
              </div>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <h3 className="font-headlines text-2xl font-bold text-gray-800 mb-2">Exploration</h3>
                <div className="text-4xl font-bold text-emerald-600 mb-2">280 DT</div>
                <p className="text-gray-500 text-sm">Par personne</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">3 jours / 2 nuits</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">Visite complète de la région</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">Transport et guide inclus</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">Pension complète</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">Activités culturelles</span>
                </li>
              </ul>
              <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl">
                Réserver maintenant
              </button>
            </div>

            {/* Package 3 */}
            <div className="group bg-white rounded-2xl shadow-xl p-8 border border-gray-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <h3 className="font-headlines text-2xl font-bold text-gray-800 mb-2">Immersion</h3>
                <div className="text-4xl font-bold text-emerald-600 mb-2">450 DT</div>
                <p className="text-gray-500 text-sm">Par personne</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">5 jours / 4 nuits</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">Expérience complète</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">Hébergement de luxe</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">Tous les repas inclus</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">Guide privé</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <span className="font-medium">Activités exclusives</span>
                </li>
              </ul>
              <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl">
                Réserver maintenant
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}