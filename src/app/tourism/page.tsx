"use client";
import { useState, useMemo } from "react";
import { regionsData, type Region } from "../data/regionsData";
import Link from "next/link";

export default function TourismPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Use the new regions data
  const cities = regionsData;

  const filteredCities = useMemo(() => {
    return cities.filter(region => {
      const matchesSearch = region.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           region.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || region.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Pagination logic
  const totalPages = Math.ceil(filteredCities.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCities = filteredCities.slice(startIndex, endIndex);

  // Reset page when filters change
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const themes = [
    { title: "Plages & Resorts", copy: "Les plus belles plages et hôtels pour chiller au soleil." },
    { title: "Festivals", copy: "Musique, culture et événements à ne pas rater." },
    { title: "Shopping", copy: "Souks, artisanat, centres commerciaux." },
  ];

  return (
    <main>
      <section className="relative h-72 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <img src="/tourism.jpg" alt="Tourisme Tunisie" className="w-full h-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="font-headlines text-4xl md:text-5xl font-semibold text-white drop-shadow-lg">Explore Tunisia, Live the Adventure!</h1>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-6 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search Input */}
            <div className="relative flex-1">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
              </div>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Rechercher une région, ville ou site..." 
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 transition-all"
              />
            </div>
            
            {/* All Categories Filter Button */}
            <button 
              onClick={() => handleCategoryChange("all")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-cta transition-colors ${
                selectedCategory === "all" 
                  ? "bg-emerald-500 text-white" 
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18"/>
                <path d="M7 12h10"/>
                <path d="M10 18h4"/>
              </svg>
              Toutes les Régions
            </button>
            
            {/* Category Filter Buttons */}
            <div className="flex gap-2">
              <button 
                onClick={() => handleCategoryChange("Balnéaire")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-cta transition-colors ${
                  selectedCategory === "Balnéaire" 
                    ? "bg-emerald-500 text-white" 
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 20h20"/>
                  <path d="M4 18l3-8 5-2 5 2 3 8"/>
                </svg>
                Balnéaire
              </button>
              <button 
                onClick={() => handleCategoryChange("Forestier")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-cta transition-colors ${
                  selectedCategory === "Forestier" 
                    ? "bg-emerald-500 text-white" 
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20"/>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
                Forestier
              </button>
              <button 
                onClick={() => handleCategoryChange("Saharien")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-cta transition-colors ${
                  selectedCategory === "Saharien" 
                    ? "bg-emerald-500 text-white" 
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Saharien
              </button>
            </div>
            
            {/* Refresh Button */}
            <button 
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setCurrentPage(1);
              }}
              className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
                <path d="M21 3v5h-5"/>
                <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
                <path d="M3 21v-5h5"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headlines text-3xl font-semibold mb-6">
            Régions à découvrir 
            {filteredCities.length !== cities.length && (
              <span className="text-lg font-normal text-gray-500 ml-2">
                ({filteredCities.length} sur {cities.length})
              </span>
            )}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedCities.map((region) => (
              <Link key={region.id} href={`/regions/${region.id}`} className="block">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col cursor-pointer" data-aos="fade-up">
                {/* Header Image with Weather Widget */}
                <div className="relative">
                  <img src={region.image} alt={region.name} className="w-full h-48 object-cover" />
                  {/* Weather Widget Overlay */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md">
                    <div className="text-sm font-medium text-gray-700">{region.name}</div>
                    <div className="text-2xl font-bold text-orange-500">{region.weather}</div>
                    <div className="text-xs text-gray-600">{region.weatherDesc}</div>
                  </div>
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {region.category}
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Title simplified (no icon) */}
                  <h3 className="font-headlines text-xl font-semibold text-gray-800 mb-3">{region.name}</h3>
                  
                  {/* Description */}
                  <p className="text-gray-600 font-body text-sm leading-relaxed mb-4">{region.description}</p>
                  
                  {/* Points of Interest */}
                  <div className="mb-6">
                    <h4 className="font-headlines text-sm font-semibold text-gray-800 mb-3">Points d'Intérêt</h4>
                    <ul className="space-y-2">
                      {region.pointsOfInterest.slice(0, 3).map((point, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className={`w-4 h-4 ${region.iconColor} rounded-full flex items-center justify-center`}>
                            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                              <polyline points="20,6 9,17 4,12"/>
                            </svg>
                          </div>
                          {point}
                        </li>
                      ))}
                      {region.pointsOfInterest.length > 3 && (
                        <li className="text-sm text-gray-500 italic">
                          +{region.pointsOfInterest.length - 3} autres sites
                        </li>
                      )}
                    </ul>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-auto">
                    <div className="flex-1 bg-emerald-500 text-white px-4 py-2 rounded-lg font-cta text-sm font-medium text-center">
                      Détails
                    </div>
                    {region.buttons.map((button, index) => (
                      <div 
                        key={index}
                        className={`flex-1 ${button.color} text-white px-4 py-2 rounded-lg font-cta text-sm font-medium text-center`}
                      >
                        {button.text}
                      </div>
                    ))}
                  </div>
                </div>
                </div>
              </Link>
            ))}
          </div>
          
          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-12 gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Précédent
              </button>
              
              <div className="flex gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      currentPage === page
                        ? "bg-emerald-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Suivant
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Seasonal Recommendations Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-headlines text-3xl font-semibold text-gray-800 mb-4">
              Recommandations <span className="text-emerald-600">Saisonnières</span>
            </h2>
            <p className="text-gray-600 font-body text-lg">
              Découvrez les meilleures expériences selon la saison pour optimiser votre voyage
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Spring Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow text-center" data-aos="fade-up">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green-600">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                </div>
              </div>
              <h3 className="font-headlines text-lg font-semibold text-gray-800 mb-2">Printemps</h3>
              <p className="text-sm text-gray-500 mb-4">Mars - Mai</p>
              <ul className="space-y-2 text-center">
                <li className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Températures idéales (18-25°C)
                </li>
                <li className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Floraison dans le Nord
                </li>
                <li className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Parfait pour la randonnée
                </li>
              </ul>
            </div>

            {/* Summer Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow text-center" data-aos="fade-up">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-orange-600">
                    <circle cx="12" cy="12" r="5"/>
                    <line x1="12" y1="1" x2="12" y2="3"/>
                    <line x1="12" y1="21" x2="12" y2="23"/>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                    <line x1="1" y1="12" x2="3" y2="12"/>
                    <line x1="21" y1="12" x2="23" y2="12"/>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                  </svg>
                </div>
              </div>
              <h3 className="font-headlines text-lg font-semibold text-gray-800 mb-2">Été</h3>
              <p className="text-sm text-gray-500 mb-4">Juin - Août</p>
              <ul className="space-y-2 text-center">
                <li className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  Plages du Sahel
                </li>
                <li className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  Festivals culturels
                </li>
                <li className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  Éviter le Sud (trop chaud)
                </li>
              </ul>
            </div>

            {/* Autumn Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow text-center" data-aos="fade-up">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-600">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                  </svg>
                </div>
              </div>
              <h3 className="font-headlines text-lg font-semibold text-gray-800 mb-2">Automne</h3>
              <p className="text-sm text-gray-500 mb-4">Septembre - Novembre</p>
              <ul className="space-y-2 text-center">
                <li className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  Températures agréables
                </li>
                <li className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  Idéal pour le Sud
                </li>
                <li className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  Récolte des dattes
                </li>
              </ul>
            </div>

            {/* Winter Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow text-center" data-aos="fade-up">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-600">
                    <path d="M2 12h20"/>
                    <path d="M12 2v20"/>
                    <path d="M20 8l-8 4 8 4"/>
                    <path d="M4 8l8 4-8 4"/>
                  </svg>
                </div>
              </div>
              <h3 className="font-headlines text-lg font-semibold text-gray-800 mb-2">Hiver</h3>
              <p className="text-sm text-gray-500 mb-4">Décembre - Février</p>
              <ul className="space-y-2 text-center">
                <li className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  Sahara accessible
                </li>
                <li className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  Moins de touristes
                </li>
                <li className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  Tarifs avantageux
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


