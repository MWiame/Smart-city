import { motion } from 'framer-motion';
import { CheckCircle, BarChart3 } from 'lucide-react';

export default function ActionCard({ signal, isEmergencyMode }) {
  const Icon = signal.icon;
  const severityColors = {
    high: 'border-red-200/70 bg-red-50/60 text-red-600',
    medium: 'border-fuchsia-200/70 bg-fuchsia-50/60 text-fuchsia-600',
    low: 'border-violet-200/70 bg-violet-50/60 text-violet-600'
  };

  const isCritical = signal.severity === 'high';
  const vibrateAnimation = isEmergencyMode && isCritical ? {
    x: [0, -4, 4, -4, 4, 0],
    transition: { repeat: Infinity, duration: 0.5 }
  } : {};

  return (
    <motion.div 
      animate={vibrateAnimation}
      whileHover={{ y: -8, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={`rounded-3xl border p-6 backdrop-blur-xl ${severityColors[signal.severity]} relative overflow-hidden h-full shadow-lg shadow-violet-900/5 hover:shadow-2xl hover:shadow-violet-900/15 transition-all duration-300`}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-400"></div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-current opacity-10 rounded-bl-full transform translate-x-1/4 -translate-y-1/4"></div>
      
      <div className="flex items-center gap-4 mb-5 relative z-10">
        <div className="p-3 rounded-2xl bg-white/60 shadow-sm border border-white/50">
          <Icon className="w-7 h-7" />
        </div>
        <div>
          <h3 className="font-bold text-violet-950 text-lg leading-tight mb-1">{signal.type}</h3>
          <p className="text-xs uppercase tracking-wider font-bold text-violet-800/70">{signal.location}</p>
        </div>
      </div>

      <div className="space-y-4 relative z-10">
        <div className="bg-white/50 backdrop-blur-md p-4 rounded-2xl border border-white/60 shadow-sm hover:bg-white/70 transition-colors">
          <p className="text-[10px] uppercase tracking-widest text-violet-700 mb-1 font-bold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-violet-600" /> Action Citoyenne
          </p>
          <p className="text-sm text-violet-950 font-semibold">{signal.userAction}</p>
        </div>
        <div className="bg-violet-50/70 backdrop-blur-md p-4 rounded-2xl border border-violet-100/80 shadow-sm hover:bg-violet-50 transition-colors">
          <p className="text-[10px] uppercase tracking-widest text-violet-700 mb-1 font-bold flex items-center gap-2">
            <BarChart3 className="w-4 h-4" /> Réponse Système
          </p>
          <p className="text-sm text-violet-950 font-semibold">{signal.systemAction}</p>
        </div>
      </div>
    </motion.div>
  );
}
