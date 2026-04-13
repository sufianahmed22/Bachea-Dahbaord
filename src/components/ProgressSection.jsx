import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';

export default function ProgressSection() {
  const { user } = useSelector((s) => s.dashboard);

  const progress = Math.min(Math.max(user.xp || 0, 0), 100);
  const nextLevelXP = 500; // You can make this dynamic later

  return (
    <div className="relative bg-gradient-to-br from-emerald-950 via-cyan-950 to-slate-950 rounded-3xl p-8 border border-emerald-500/30 overflow-hidden">
      {/* Subtle animated background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(at_50%_30%,rgba(16,185,129,0.15),transparent_70%)]" />

      <div className="relative z-10">
        <div className="flex justify-between items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
              <div className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-[9px] uppercase tracking-[2px] font-medium text-emerald-400">
                Journey Progress
              </span>
            </div>

            <div className="mt-3">
              <div className="text-5xl font-bold font-mono tabular-nums tracking-tighter text-white">
                {progress} 
                <span className="text-4xl text-emerald-400/70"> %</span>
              </div>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-emerald-300 text-xl font-semibold">Level 12</span>
                <span className="text-gray-500 text-sm">•</span>
                <span className="text-gray-400 text-sm">Next level in {nextLevelXP - (progress * 5)} XP</span>
              </div>
            </div>
          </div>

          {/* Floating Fire Emoji with enhanced animation */}
          <motion.div
            initial={{ scale: 0.5, rotate: -15, opacity: 0 }}
            animate={{ 
              scale: 1, 
              rotate: [ -15, 15, -15 ],
              opacity: 1 
            }}
            transition={{ 
              type: 'spring', 
              stiffness: 180, 
              damping: 15,
              rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }}
            className="text-7xl drop-shadow-[0_10px_30px_rgb(234,179,8)]"
          >
            🔥
          </motion.div>
        </div>

        {/* Creative Progress Bar */}
        <div className="mt-5">
          <div className="h-3 bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 shadow-inner">
            <motion.div
              initial={{ width: 0, scaleX: 0.8 }}
              animate={{ width: `${progress}%`, scaleX: 1 }}
              transition={{ duration: 1.8, ease: [0.34, 1.56, 0.64, 1] }}
              className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400 relative"
            >
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shine_2s_infinite]" />
            </motion.div>
          </div>

          {/* Progress labels */}
          <div className="flex justify-between text-xs text-gray-400 mt-2 font-mono">
            <div>Level 12</div>
            <div className="text-emerald-400">Level 13</div>
          </div>
        </div>
      </div>

      {/* Decorative corner elements */}
      <div className="absolute top-4 right-4 w-px h-12 bg-gradient-to-b from-transparent via-emerald-400/30 to-transparent" />
      <div className="absolute bottom-4 left-4 w-12 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
    </div>
  );
}