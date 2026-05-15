import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ThumbsUp, AlertTriangle } from 'lucide-react';

export default function TransformationCard({ t }) {
  const [feedbackState, setFeedbackState] = useState(null);

  const handleFeedback = (type) => {
    setFeedbackState(type);
    setTimeout(() => setFeedbackState(null), 3000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      className="bg-white/55 backdrop-blur-2xl rounded-3xl p-6 border border-violet-200/60 relative overflow-hidden group flex flex-col justify-between shadow-lg shadow-violet-900/5 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-900/15 hover:bg-white/70"
    >
      <div className={`absolute top-0 left-0 w-1.5 h-full ${t.status === 'completed' ? 'bg-violet-600' : 'bg-fuchsia-500 animate-pulse'}`}></div>
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-400 opacity-80"></div>
      
      <div>
        <div className="flex justify-between items-start mb-5">
          <h3 className="font-bold text-violet-950 text-lg leading-tight">{t.zone}</h3>
          <span className={`text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full font-bold shadow-sm border ${t.status === 'completed' ? 'bg-violet-100/80 text-violet-700 border-violet-200' : 'bg-white/80 text-fuchsia-700 border-fuchsia-200'}`}>
            {t.status === 'completed' ? 'Terminé' : 'En cours'}
          </span>
        </div>
        
        <div className="flex items-center gap-4 text-sm mb-6 relative">
          <div className="flex-1 text-violet-950">
            <p className="text-[10px] uppercase tracking-widest mb-1 font-bold text-violet-600/70">Avant</p>
            <p className="font-semibold bg-red-50/60 backdrop-blur-md p-3 rounded-2xl border border-red-100 shadow-sm leading-relaxed text-xs">{t.before}</p>
          </div>
          <ArrowRight className="w-5 h-5 text-violet-400/70 flex-shrink-0" />
          <div className="flex-1 text-violet-950">
            <p className="text-[10px] uppercase tracking-widest mb-1 font-bold text-violet-600/70">Après</p>
            <p className="font-semibold bg-violet-50/70 backdrop-blur-md p-3 rounded-2xl border border-violet-100 shadow-sm leading-relaxed text-xs">{t.after}</p>
          </div>
        </div>

        <div className="mb-6 bg-white/60 backdrop-blur-md p-4 rounded-2xl border border-violet-100/80 shadow-sm">
          <div className="flex justify-between text-[11px] uppercase tracking-wider mb-2 font-bold">
            <span className="text-violet-700/80">Objectif: {t.impactTarget}</span>
            <span className="text-violet-600 font-mono text-sm">{t.progress}%</span>
          </div>
          <div className="w-full bg-violet-950/10 rounded-full h-2.5 overflow-hidden shadow-inner">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: `${t.progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
              className={`h-full rounded-full ${t.status === 'completed' ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500' : 'bg-gradient-to-r from-violet-400 to-sky-400'}`}
            ></motion.div>
          </div>
        </div>
      </div>

      <div className="relative h-11 mt-2">
        <AnimatePresence mode="wait">
          {feedbackState ? (
            <motion.div 
              key="feedback-msg"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-widest font-bold text-violet-700 bg-violet-50/80 backdrop-blur-md rounded-xl border border-violet-200 shadow-sm"
            >
              Merci pour votre contribution !
            </motion.div>
          ) : (
            <motion.div 
              key="feedback-btns"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-3 h-full"
            >
              <button 
                onClick={() => handleFeedback('confirmed')}
                className="flex-1 flex items-center justify-center gap-2 bg-white/70 hover:bg-violet-50 text-violet-700 hover:text-violet-800 rounded-xl transition-all duration-300 text-xs font-bold border border-violet-100/80 shadow-sm hover:shadow hover:-translate-y-0.5"
              >
                <ThumbsUp className="w-4 h-4" />
                Confirmer
              </button>
              <button 
                onClick={() => handleFeedback('reported')}
                className="flex-1 flex items-center justify-center gap-2 bg-white/70 hover:bg-red-50 text-violet-700 hover:text-red-700 rounded-xl transition-all duration-300 text-xs font-bold border border-violet-100/80 shadow-sm hover:shadow hover:-translate-y-0.5"
              >
                <AlertTriangle className="w-4 h-4" />
                Signaler
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
