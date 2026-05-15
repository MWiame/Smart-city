import { motion } from 'framer-motion';

export default function MetricCard({ icon: Icon, label, value, unit, colorClass }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className={`w-5 h-5 ${colorClass}`} />
      <div className="text-sm">
        <p className="text-violet-700 text-xs font-semibold">{label}</p>
        <p className="font-mono text-violet-950 font-bold text-lg leading-tight">
          <motion.span
            key={value}
            initial={{ opacity: 0.5, y: -2 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block"
          >
            {value}
          </motion.span> <span className="text-xs text-violet-800">{unit}</span>
        </p>
      </div>
    </div>
  );
}
