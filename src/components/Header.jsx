import { useMemo, useState, useEffect } from 'react';
import { Activity, Wind, Thermometer, ArrowDown, Sparkles } from 'lucide-react';
import MetricCard from './MetricCard';

export default function Header({ realCityData, isDataLoading }) {
  const [fallbackMetrics, setFallbackMetrics] = useState({ aqi: 42, wind: 12, temperature: 24 });

  useEffect(() => {
    const interval = setInterval(() => {
      setFallbackMetrics(prev => ({
        aqi: Math.max(0, prev.aqi + Math.floor(Math.random() * 5) - 2),
        wind: Math.max(0, prev.wind + Math.floor(Math.random() * 3) - 1),
        temperature: Math.max(0, prev.temperature + Math.floor(Math.random() * 3) - 1)
      }));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const metrics = useMemo(() => {
    if (!realCityData) return fallbackMetrics;

    return {
      aqi: realCityData.airQuality.aqi ?? fallbackMetrics.aqi,
      wind: realCityData.weather.windSpeed,
      temperature: realCityData.weather.temperature,
    };
  }, [fallbackMetrics, realCityData]);

  const scrollToSignals = () => {
    document.getElementById('signals-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="flex flex-col md:flex-row items-center justify-between p-6 border-b border-violet-200/50 bg-white/55 backdrop-blur-2xl sticky top-0 z-40 shadow-sm transition-all duration-300">
      <div className="flex items-center gap-3 mb-4 md:mb-0">
        <div className="relative">
          <Sparkles className="text-violet-600 w-8 h-8" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-fuchsia-500 rounded-full animate-ping"></span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-violet-950">
          Smart<span className="text-violet-600"> City</span>
        </h1>
      </div>
      
      <div className="flex flex-wrap items-center gap-4 md:gap-6 justify-center">
        <MetricCard icon={Wind} label="Qualité Air" value={isDataLoading ? '...' : metrics.aqi} unit="AQI" colorClass="text-sky-500" />
        <MetricCard icon={Activity} label="Vent" value={isDataLoading ? '...' : metrics.wind} unit="km/h" colorClass="text-violet-500" />
        <MetricCard icon={Thermometer} label="Température" value={isDataLoading ? '...' : metrics.temperature} unit="°C" colorClass="text-red-500" />
        
        <button 
          onClick={scrollToSignals}
          className="ml-2 flex items-center gap-2 bg-violet-600/90 hover:bg-violet-700 border border-violet-400/50 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 backdrop-blur-md"
        >
          Signaux <ArrowDown className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
