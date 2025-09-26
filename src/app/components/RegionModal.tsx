"use client";
import { useEffect } from "react";
import { Region } from "../data/regionsData";

interface RegionModalProps {
  region: Region | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function RegionModal({ region, isOpen, onClose }: RegionModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !region) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="relative h-64">
          <img 
            src={region.image} 
            alt={region.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
          
          {/* Weather Widget */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-4 py-3 shadow-lg">
            <div className="text-sm font-medium text-gray-700">{region.name}</div>
            <div className="text-2xl font-bold text-orange-500">{region.weather}</div>
            <div className="text-xs text-gray-600">{region.weatherDesc}</div>
          </div>
          
          {/* Category Badge */}
          <div className="absolute bottom-4 left-4 bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-medium">
            {region.category}
          </div>
        </div>
        
        {/* Content */}
        <div className="p-8 max-h-[calc(90vh-16rem)] overflow-y-auto">
          {/* Title Section */}
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-16 h-16 ${region.iconColor} rounded-xl flex items-center justify-center text-white text-2xl shadow-lg`}>
              {region.icon}
            </div>
            <div>
              <h2 className="font-headlines text-3xl font-bold text-gray-800">{region.name}</h2>
              <p className="text-gray-600 font-body">{region.bestTimeToVisit}</p>
            </div>
          </div>
          
          {/* Description */}
          <div className="mb-8">
            <p className="text-gray-700 font-body text-lg leading-relaxed">{region.description}</p>
          </div>
          
          {/* Grid Layout for Information */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Points of Interest */}
            <div>
              <h3 className="font-headlines text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Points d'Intérêt
              </h3>
              <ul className="space-y-3">
                {region.pointsOfInterest.map((point, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-700">
                    <div className={`w-5 h-5 ${region.iconColor} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <polyline points="20,6 9,17 4,12"/>
                      </svg>
                    </div>
                    <span className="font-body">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Activities */}
            <div>
              <h3 className="font-headlines text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20"/>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
                Activités
              </h3>
              <ul className="space-y-3">
                {region.activities.map((activity, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-700">
                    <div className={`w-5 h-5 ${region.iconColor} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <polyline points="20,6 9,17 4,12"/>
                      </svg>
                    </div>
                    <span className="font-body">{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Highlights */}
            <div>
              <h3 className="font-headlines text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                Points Forts
              </h3>
              <ul className="space-y-3">
                {region.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-700">
                    <div className={`w-5 h-5 ${region.iconColor} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <polyline points="20,6 9,17 4,12"/>
                      </svg>
                    </div>
                    <span className="font-body">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Local Cuisine */}
            <div>
              <h3 className="font-headlines text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                Gastronomie Locale
              </h3>
              <ul className="space-y-3">
                {region.localCuisine.map((dish, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-700">
                    <div className={`w-5 h-5 ${region.iconColor} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <polyline points="20,6 9,17 4,12"/>
                      </svg>
                    </div>
                    <span className="font-body">{dish}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Practical Information */}
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-headlines text-lg font-semibold text-gray-800 mb-3">Hébergement</h4>
              <ul className="space-y-2">
                {region.accommodation.map((acc, index) => (
                  <li key={index} className="text-gray-600 text-sm">• {acc}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-headlines text-lg font-semibold text-gray-800 mb-3">Transport</h4>
              <ul className="space-y-2">
                {region.transportation.map((transport, index) => (
                  <li key={index} className="text-gray-600 text-sm">• {transport}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-headlines text-lg font-semibold text-gray-800 mb-3">Événements Culturels</h4>
              <ul className="space-y-2">
                {region.culturalEvents.map((event, index) => (
                  <li key={index} className="text-gray-600 text-sm">• {event}</li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
            {region.buttons.map((button, index) => (
              <button 
                key={index}
                className={`flex-1 ${button.color} text-white px-6 py-3 rounded-lg font-cta text-sm font-medium hover:opacity-90 transition-opacity`}
              >
                {button.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

