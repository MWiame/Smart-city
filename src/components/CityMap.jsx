import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { CheckCircle, Maximize, Minimize } from 'lucide-react';

const DARK_MATTER_TILES = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

// Sub-component to control map viewport
const MapController = ({ isEmergencyMode, isFullscreen }) => {
  const map = useMap();
  useEffect(() => {
    if (isEmergencyMode) {
      map.flyTo([34.0617, -4.9833], 16, { animate: true, duration: 1.5 });
    } else {
      map.flyTo([34.0331, -5.0003], 13, { animate: true, duration: 1.5 });
    }
  }, [isEmergencyMode, map]);

  // Fix for map UI clipping and fullscreen toggle
  useEffect(() => {
    const timeout = setTimeout(() => {
      map.invalidateSize();
    }, 400); // Wait for CSS transitions to finish
    return () => clearTimeout(timeout);
  }, [isFullscreen, map]);

  return null;
};

export default function CityMap({ zones, onZoneSelect, selectedZoneId, isEmergencyMode }) {
  const [feedbacks, setFeedbacks] = useState(() => {
    const saved = {};
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith('feedback_zone_')) {
        saved[key.replace('feedback_zone_', '')] = localStorage.getItem(key);
      }
    });
    return saved;
  });
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleFeedback = (zoneId) => {
    localStorage.setItem(`feedback_zone_${zoneId}`, 'confirmed');
    setFeedbacks(prev => ({ ...prev, [zoneId]: 'confirmed' }));
  };

  const center = [34.0331, -5.0003]; // Fes center

  // SOS Path coordinates
  const userPos = [34.0620, -4.9825]; 
  const safeZone = [34.0680, -4.9780]; 
  const evacuationPath = [userPos, [34.0640, -4.9810], [34.0660, -4.9790], safeZone];

  const containerClasses = isFullscreen
    ? `fixed inset-4 md:inset-8 z-[100] rounded-3xl overflow-hidden border-2 shadow-[0_0_50px_rgba(0,0,0,0.5)] bg-slate-900 transition-all duration-500 ${isEmergencyMode ? 'border-red-500' : 'border-violet-400'}`
    : `w-full h-[40rem] rounded-3xl overflow-hidden border shadow-2xl relative z-0 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-18px_rgba(76,29,149,0.35)] bg-slate-900 ${isEmergencyMode ? 'border-red-500/50 shadow-red-500/30' : 'border-violet-200/70 shadow-violet-900/15'}`;

  return (
    <>
      {isFullscreen && (
        <div className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setIsFullscreen(false)}></div>
      )}
      <div className={containerClasses}>
        
        {/* Fullscreen Toggle Button */}
        <button 
          onClick={(e) => { e.stopPropagation(); setIsFullscreen(!isFullscreen); }}
          className="absolute top-4 right-4 z-[1000] bg-white/85 hover:bg-white text-violet-950 p-2.5 rounded-xl shadow-lg backdrop-blur-md transition-all border border-violet-100/70 hover:scale-105"
          title={isFullscreen ? "Réduire" : "Plein écran"}
        >
          {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
        </button>

        <MapContainer 
          center={center} 
          zoom={13} 
          style={{ height: '100%', width: '100%', zIndex: 1 }}
          zoomControl={false}
        >
          <MapController isEmergencyMode={isEmergencyMode} isFullscreen={isFullscreen} />
          
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
            url={DARK_MATTER_TILES}
          />
          
          {isEmergencyMode && (
            <>
              {/* Evacuation Route */}
              <Polyline 
                positions={evacuationPath} 
                pathOptions={{ color: '#3b82f6', dashArray: '10, 10', weight: 4 }} 
                className="animate-pulse"
              />
              {/* User Marker (Blinking) */}
              <CircleMarker 
                center={userPos} 
                radius={8} 
                pathOptions={{ color: '#3b82f6', fillColor: '#3b82f6', fillOpacity: 1 }}
                className="animate-ping"
              >
                <Popup>VOUS ÊTES ICI</Popup>
              </CircleMarker>
              {/* Safe Zone */}
              <CircleMarker 
                center={safeZone} 
                radius={10} 
                pathOptions={{ color: '#8b5cf6', fillColor: '#8b5cf6', fillOpacity: 0.8 }}
              >
                <Popup>ZONE DE SÉCURITÉ</Popup>
              </CircleMarker>
            </>
          )}

          {zones.map((zone) => {
            const isCritical = zone.state === 'Critique';
            const color = isCritical ? '#ef4444' : '#f97316';
            
            return (
              <CircleMarker
                key={zone.id}
                center={[zone.lat, zone.lng]}
                radius={selectedZoneId === zone.id ? 15 : isCritical ? 12 : 8}
                pathOptions={{
                  color: color,
                  fillColor: color,
                  fillOpacity: selectedZoneId === zone.id ? 0.65 : 0.4,
                  weight: selectedZoneId === zone.id ? 4 : 2
                }}
                eventHandlers={{
                  click: () => onZoneSelect(zone.id)
                }}
              >
                <Popup>
                  <div className="p-1">
                    <h4 className="font-bold text-violet-950 text-base mb-1">{zone.name}</h4>
                    <p className="text-sm font-medium text-red-600 mb-3">{zone.problem}</p>
                    
                    {feedbacks[zone.id] ? (
                      <div className="text-[10px] uppercase tracking-wider font-bold bg-violet-50/80 text-violet-700 p-2.5 rounded-xl flex items-center justify-center gap-1.5 border border-violet-200 shadow-sm">
                        <CheckCircle className="w-3.5 h-3.5" />
                        Amélioration confirmée
                      </div>
                    ) : (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFeedback(zone.id);
                        }}
                        className="w-full bg-white/70 hover:bg-violet-50 text-violet-700 hover:text-violet-800 transition-all duration-300 py-2.5 px-3 rounded-xl text-[10px] uppercase tracking-wider font-bold border border-violet-100/80 shadow-sm hover:shadow flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        Confirmer
                      </button>
                    )}
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </div>
    </>
  );
}
