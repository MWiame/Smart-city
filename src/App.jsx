import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertOctagon, Wind, VolumeX, Zap, Map as MapIcon, ShieldAlert, Navigation2 } from 'lucide-react';
import Header from './components/Header';
import ActionCard from './components/ActionCard';
import TransformationCard from './components/TransformationCard';
import CityMap from './components/CityMap';
import { fetchRealCityData } from './services/realTimeData';

const CITY_ZONES = [
  {
    id: 1,
    name: 'Bab boujloud Fés',
    lat: 34.0617,
    lng: -4.9833,
    problem: 'Surcharge Trafic & Bruit',
    state: 'Critique',
    signal: {
      id: 1,
      type: 'Trafic Saturé',
      icon: VolumeX,
      severity: 'high',
      userAction: 'Évitez l\'entrée principale de la Médina.',
      systemAction: 'Redirection des taxis vers les parkings périphériques.',
      location: 'Bab Boujloud ',
    }
  },
  {
    id: 2,
    name: 'Avenue Hassan II',
    lat: 34.0416,
    lng: -4.9984,
    problem: 'Pic de Pollution',
    state: 'À surveiller',
    signal: {
      id: 2,
      type: 'Qualité Air Médiocre',
      icon: Wind,
      severity: 'medium',
      userAction: 'Réduisez vos déplacements en voiture.',
      systemAction: 'Limitation de vitesse, brumisateurs activés.',
      location: 'Avenue Hassan II',
    }
  },
  {
    id: 3,
    name: 'Quartier Narjiss',
    lat: 34.0150,
    lng: -4.9850,
    problem: 'Surcharge Électrique',
    state: 'À surveiller',
    signal: {
      id: 3,
      type: 'Surcharge Électrique',
      icon: Zap,
      severity: 'low',
      userAction: 'Réduisez la climatisation en heure de pointe.',
      systemAction: 'Activation des batteries de secours solaires.',
      location: 'Quartier Narjiss',
    }
  },
  {
    id: 4,
    name: 'Place Seffarine',
    lat: 34.0638,
    lng: -4.9734,
    problem: 'Nuisances Sonores',
    state: 'À surveiller',
    signal: {
      id: 4,
      type: 'Bruit Métallique Intense',
      icon: VolumeX,
      severity: 'medium',
      userAction: 'Zones de repos recommandées à 200m.',
      systemAction: 'Monitoring acoustique des ateliers en cours.',
      location: 'Place Seffarine',
    }
  },
  {
    id: 5,
    name: 'Gare de Fès',
    lat: 34.0456,
    lng: -5.0039,
    problem: 'Embouteillage Majeur',
    state: 'Critique',
    signal: {
      id: 5,
      type: 'Blocage Total',
      icon: AlertOctagon,
      severity: 'high',
      userAction: 'Empruntez les déviations par le Boulevard Allal Ben Abdellah.',
      systemAction: 'Feux tricolores synchronisés en mode évacuation.',
      location: 'Gare de Fès',
    }
  },
  {
    id: 6,
    name: 'Borj Nord',
    lat: 34.0667,
    lng: -4.9814,
    problem: 'Risque Incendie',
    state: 'Critique',
    signal: {
      id: 6,
      type: 'Vents Chauds & Sécheresse',
      icon: ShieldAlert,
      severity: 'high',
      userAction: 'Interdiction formelle de barbecues dans les collines.',
      systemAction: 'Patrouilles de pompiers prépositionnées.',
      location: 'Collines Borj Nord',
    }
  },
  {
    id: 7,
    name: 'Fès el-Bali (Centre)',
    lat: 34.0645,
    lng: -4.9729,
    problem: 'Faiblesse Infrastructure',
    state: 'À surveiller',
    signal: {
      id: 7,
      type: 'Alerte Affaissement',
      icon: MapIcon,
      severity: 'low',
      userAction: 'Signalez toute fissure anormale sur les murs anciens.',
      systemAction: 'Scanners géologiques activés sur le secteur.',
      location: 'Quartier Al Karaouiyine',
    }
  }
];

const TRANSFORMATIONS = [
  {
    id: 1,
    zone: 'Place des Alaouites',
    status: 'completed',
    before: 'Zone minérale, fort îlot de chaleur (42°C en été).',
    after: 'Espace vert planté avec fontaines traditionnelles.',
    impactTarget: 'Température -4°C',
    progress: 100
  },
  {
    id: 2,
    zone: 'Bords de l\'Oued Fès',
    status: 'in-progress',
    before: 'Nuisances olfactives, pollution concentrée.',
    after: 'Aménagement écologique et filtrage naturel de l\'eau.',
    impactTarget: 'Qualité eau +50%',
    progress: 65
  },
  {
    id: 3,
    zone: 'Jardins Jnan Sbil',
    status: 'completed',
    before: 'Système d\'irrigation vétuste et forte perte d\'eau.',
    after: 'Arrosage goutte-à-goutte connecté piloté par IA.',
    impactTarget: 'Économie d\'eau +45%',
    progress: 100
  },
  {
    id: 4,
    zone: 'Médina - Éclairage',
    status: 'in-progress',
    before: 'Ruelles sombres, insécurité nocturne.',
    after: 'Éclairage intelligent à LED avec détection de mouvement.',
    impactTarget: 'Consommation Élec. -60%',
    progress: 40
  },
  {
    id: 5,
    zone: 'Marché Central',
    status: 'in-progress',
    before: 'Accumulation massive de déchets organiques.',
    after: 'Hub de tri sélectif et compostage automatisé.',
    impactTarget: 'Déchets résiduels -80%',
    progress: 85
  },
  {
    id: 6,
    zone: 'Boulevard Mohammed V',
    status: 'completed',
    before: 'Espace 100% routier, aucune piste cyclable.',
    after: 'Voie verte protégée et installation de stations vélos.',
    impactTarget: 'Mobilité douce +300%',
    progress: 100
  }
];

export default function App() {
  const [isEmergencyMode, setIsEmergencyMode] = useState(false);
  const [selectedZoneId, setSelectedZoneId] = useState(null);
  const [realCityData, setRealCityData] = useState(null);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [dataError, setDataError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadRealCityData = async () => {
      try {
        setDataError(null);
        const data = await fetchRealCityData();
        if (isMounted) setRealCityData(data);
      } catch (error) {
        if (isMounted) setDataError(error.message);
      } finally {
        if (isMounted) setIsDataLoading(false);
      }
    };

    loadRealCityData();
    const interval = setInterval(loadRealCityData, 10 * 60 * 1000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const cityZones = useMemo(() => {
    if (!realCityData) return CITY_ZONES;

    return CITY_ZONES.map((zone) => {
      if (zone.id !== 2) return zone;

      return {
        ...zone,
        problem: realCityData.airQuality.label,
        state: realCityData.airQuality.severity === 'high' ? 'Critique' : 'À surveiller',
        signal: {
          ...zone.signal,
          type: realCityData.airQuality.label,
          severity: realCityData.airQuality.severity,
          userAction: `AQI réel: ${realCityData.airQuality.aqi ?? 'N/A'} | PM2.5: ${realCityData.airQuality.pm25 ?? 'N/A'} µg/m³.`,
          systemAction: `Données météo réelles: ${realCityData.weather.temperature}°C, vent ${realCityData.weather.windSpeed} km/h.`,
        },
      };
    });
  }, [realCityData]);

  const displayedSignals = useMemo(() => {
    if (selectedZoneId) {
      return cityZones.filter(z => z.id === selectedZoneId).map(z => z.signal);
    }
    return cityZones.map(z => z.signal);
  }, [cityZones, selectedZoneId]);

  return (
    <div className={`min-h-screen transition-colors duration-700 font-sans selection:bg-violet-500/30 ${isEmergencyMode ? 'bg-red-50/80' : 'bg-transparent'} text-violet-950 relative overflow-x-hidden`}>

      <AnimatePresence>
        {isEmergencyMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-0 bg-red-900/10 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      <div className="relative z-10">
        <Header realCityData={realCityData} isDataLoading={isDataLoading} />

        <main className="max-w-6xl mx-auto p-6 md:p-8 md:pt-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6 bg-white/45 border border-violet-200/60 rounded-[2rem] p-6 shadow-xl shadow-violet-900/5 backdrop-blur-2xl"
          >
            <div>
              <h2 className="text-4xl font-extrabold text-violet-950 mb-2 tracking-tight drop-shadow-sm">Smart City</h2>
              <p className="text-violet-800/80 font-medium text-lg">Tableau de bord intelligent pour surveiller la ville en temps réel.</p>
              <p className="mt-3 inline-flex items-center rounded-full border border-violet-200/80 bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-wide text-violet-700">
                {dataError ? 'Mode simulation partiel' : isDataLoading ? 'Connexion aux APIs...' : `Données réelles: ${realCityData.source}`}
              </p>
            </div>

            <button
              onClick={() => setIsEmergencyMode(!isEmergencyMode)}
              className={`flex items-center gap-2 px-7 py-3.5 border rounded-2xl transition-all duration-300 group font-bold shadow-lg z-10 backdrop-blur-md ${isEmergencyMode
                ? 'bg-red-600/90 text-white border-red-500/50 shadow-[0_0_30px_rgba(239,68,68,0.6)] animate-pulse'
                : 'bg-white/60 hover:bg-white/90 text-red-600 border-violet-200/70 hover:-translate-y-1 hover:shadow-xl animate-[pulse_3s_ease-in-out_infinite]'
                }`}
            >
              <AlertOctagon className={`w-5 h-5 ${!isEmergencyMode ? 'group-hover:scale-110 transition-transform' : 'animate-ping'}`} />
              <span className="tracking-wide">{isEmergencyMode ? 'ANNULER L\'ALERTE' : 'Déclencher S.O.S'}</span>
            </button>
          </motion.div>

          <div id="signals-section" className="flex justify-between items-end mb-6 scroll-mt-32">
            <h3 className="text-xl font-extrabold text-violet-950 flex items-center gap-2 tracking-tight">
              <ShieldAlert className="w-6 h-6 text-violet-600" />
              Signaux Actifs
            </h3>
            {selectedZoneId && (
              <button
                onClick={() => setSelectedZoneId(null)}
                className="text-xs font-bold uppercase tracking-wider bg-white/70 hover:bg-white text-violet-800 px-4 py-2 rounded-xl border border-violet-200/70 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 backdrop-blur-md"
              >
                Toutes les zones
              </button>
            )}
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16 items-stretch min-h-[240px]">
            <AnimatePresence mode="popLayout">
              {displayedSignals.map((signal, idx) => (
                <motion.div
                  key={signal.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, type: "spring", stiffness: 220, damping: 22 }}
                  className="h-full"
                >
                  <ActionCard signal={signal} isEmergencyMode={isEmergencyMode} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Always Visible Map Section */}
          <div className="bg-white/50 backdrop-blur-2xl border border-violet-200/60 rounded-[2rem] p-8 shadow-2xl shadow-violet-900/10 mb-12 transition-colors duration-500 relative z-10 hover:shadow-[0_24px_50px_-18px_rgba(76,29,149,0.24)]">
            <div className="flex items-center justify-between mb-8 border-b border-violet-200/50 pb-4">
              <div className="flex items-center gap-3">
                <Navigation2 className={`w-7 h-7 ${isEmergencyMode ? 'text-red-600 animate-bounce' : 'text-violet-600'}`} />
                <h2 className={`text-2xl font-extrabold tracking-tight ${isEmergencyMode ? 'text-red-900' : 'text-violet-950'}`}>
                  {isEmergencyMode ? 'SUIVI DE L\'ÉVACUATION EN COURS' : 'Smart City : Vue Interactive'}
                </h2>
              </div>
            </div>
            <CityMap
              zones={cityZones}
              onZoneSelect={setSelectedZoneId}
              selectedZoneId={selectedZoneId}
              isEmergencyMode={isEmergencyMode}
            />
            {!isEmergencyMode && (
              <p className="text-xs text-violet-800/60 font-semibold mt-4 text-center tracking-wide uppercase">
                Cliquez sur un cercle pour filtrer les signaux relatifs à cette zone.
              </p>
            )}
          </div>

          <AnimatePresence mode="wait">
            {!isEmergencyMode ? (
              <motion.div
                key="normal-mode"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {/* Section Moteur Smart City */}
                <div className="bg-white/50 backdrop-blur-2xl border border-violet-200/60 rounded-[2rem] p-8 shadow-2xl shadow-violet-900/10 hover:shadow-[0_24px_50px_-18px_rgba(76,29,149,0.24)] transition-all duration-500">
                  <div className="flex items-center gap-3 mb-8 border-b border-violet-200/50 pb-4">
                    <MapIcon className="text-violet-600 w-7 h-7" />
                    <h2 className="text-2xl font-extrabold text-violet-950 tracking-tight">Moteur Smart City</h2>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8 items-stretch">
                    {TRANSFORMATIONS.map((t, idx) => (
                      <motion.div
                        key={t.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: idx * 0.08, duration: 0.55, type: "spring", stiffness: 180, damping: 18 }}
                      >
                        <TransformationCard t={t} />
                      </motion.div>
                    ))}
                  </div>
                </div>

              </motion.div>
            ) : (
              <motion.div
                key="emergency-instructions"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4, type: "spring" }}
                className="bg-white/80 backdrop-blur-2xl border-2 border-red-500/50 rounded-[2rem] p-8 shadow-2xl shadow-red-500/20 relative overflow-hidden"
              >
                {/* Warning Stripes */}
                <div className="absolute top-0 left-0 w-full h-2 bg-[repeating-linear-gradient(45deg,#ef4444,#ef4444_10px,#ffffff_10px,#ffffff_20px)] opacity-60"></div>

                <div className="flex items-center gap-4 mb-8 border-b border-red-200/50 pb-5 mt-2">
                  <ShieldAlert className="text-red-600 w-10 h-10 animate-pulse" />
                  <h2 className="text-3xl font-extrabold text-red-950 tracking-tight">Directives de Sécurité - Évacuation Bab Bou Jeloud</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-red-50/80 backdrop-blur-md p-6 rounded-3xl border border-red-200 shadow-sm relative overflow-hidden hover:-translate-y-1 transition-transform">
                    <div className="absolute right-0 top-0 w-20 h-20 bg-red-100 rounded-bl-full opacity-60"></div>
                    <h3 className="font-extrabold text-red-900 text-lg flex items-center gap-3 mb-4">
                      <span className="bg-red-500 text-white rounded-xl w-8 h-8 flex items-center justify-center text-sm shadow-md">1</span>
                      Évacuez par la porte nord
                    </h3>
                    <p className="text-red-800 font-medium relative z-10 leading-relaxed">Ne vous dirigez pas vers l'entrée principale. Restez calme et suivez le flux vers la porte nord dégagée.</p>
                  </div>
                  <div className="bg-red-50/80 backdrop-blur-md p-6 rounded-3xl border border-red-200 shadow-sm relative overflow-hidden hover:-translate-y-1 transition-transform">
                    <div className="absolute right-0 top-0 w-20 h-20 bg-blue-100 rounded-bl-full opacity-60"></div>
                    <h3 className="font-extrabold text-red-900 text-lg flex items-center gap-3 mb-4">
                      <span className="bg-blue-500 text-white rounded-xl w-8 h-8 flex items-center justify-center text-sm shadow-md">2</span>
                      Suivez le chemin balisé sur la carte
                    </h3>
                    <p className="text-red-800 font-medium relative z-10 leading-relaxed">Un chemin d'évacuation bleu en pointillé vous guide sur la carte ci-dessus. Rejoignez la Zone de Sécurité (cercle vert).</p>
                  </div>
                  <div className="bg-violet-50/80 backdrop-blur-md p-6 rounded-3xl border border-violet-200 md:col-span-2 flex items-center gap-5 shadow-sm animate-pulse" style={{ animationDuration: '3s' }}>
                    <div className="bg-violet-600 p-4 rounded-2xl text-white shadow-lg">
                      <ShieldAlert className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-violet-950 text-xl mb-1.5">
                        Assistance envoyée (Arrivée estimée : 4 min)
                      </h3>
                      <p className="text-violet-800 font-medium text-lg">Les pompiers et la police touristique ont été dépêchés sur les lieux. Restez en groupe.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </main>
      </div>
    </div>
  );
}
