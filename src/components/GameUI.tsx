import { GameStats } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, RotateCcw, Pause, Play, Trophy } from 'lucide-react';

interface GameUIProps {
  stats: GameStats;
  isMuted: boolean;
  setIsMuted: (m: boolean) => void;
  onReset: () => void;
  onPause: () => void;
  isPaused: boolean;
}

export const GameUI = ({ stats, isMuted, setIsMuted, onReset, onPause, isPaused }: GameUIProps) => {
  const progress = Math.min((stats.score / stats.targetScore) * 100, 100);

  return (
    <div className="w-full flex flex-col gap-2 md:gap-3">
      <div className="bg-white/10 backdrop-blur-xl p-3 md:p-4 rounded-2xl md:rounded-3xl border border-white/10 shadow-xl">
        <div className="flex justify-between items-center mb-2 md:mb-3">
          <div>
            <div className="text-[8px] md:text-[10px] uppercase tracking-[0.2em] text-white/60 font-bold">Level {stats.level}</div>
            <motion.span
              key={stats.score}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              className="text-2xl md:text-3xl font-black"
            >
              {stats.score.toLocaleString()}
            </motion.span>
          </div>

          <div className="flex flex-col items-center bg-white/10 px-3 md:px-4 py-1 rounded-xl md:rounded-2xl border border-white/10">
            <span className="text-[8px] md:text-[10px] uppercase tracking-[0.2em] text-white/60 font-bold">Moves</span>
            <span className={`text-xl md:text-2xl font-black ${stats.moves <= 5 ? 'text-red-400 animate-pulse' : 'text-white'}`}>
              {stats.moves}
            </span>
          </div>

          <div className="flex gap-1 md:gap-2">
            <button onClick={() => setIsMuted(!isMuted)} className="p-1.5 md:p-2 bg-white/5 rounded-lg md:rounded-xl hover:bg-white/10 active:scale-90 transition-all">
              {isMuted ? <VolumeX className="w-4 h-4 md:w-5 md:h-5 text-white/40" /> : <Volume2 className="w-4 h-4 md:w-5 md:h-5 text-white" />}
            </button>
            <button onClick={onPause} className="p-1.5 md:p-2 bg-white/5 rounded-lg md:rounded-xl hover:bg-white/10 active:scale-90 transition-all">
              {isPaused ? <Play className="w-4 h-4 md:w-5 md:h-5 text-green-400" /> : <Pause className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" />}
            </button>
            <button onClick={onReset} className="p-1.5 md:p-2 bg-white/5 rounded-lg md:rounded-xl hover:bg-white/10 active:scale-90 transition-all">
              <RotateCcw className="w-4 h-4 md:w-5 md:h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="relative h-3 md:h-4 bg-black/20 rounded-full overflow-hidden border border-white/5">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]"
          />
          <div className="absolute inset-0 flex justify-around items-center px-2 pointer-events-none">
            <Trophy className={`w-2 h-2 md:w-3 md:h-3 ${progress >= 40 ? 'text-yellow-400' : 'text-white/20'}`} />
            <Trophy className={`w-2 h-2 md:w-3 md:h-3 ${progress >= 70 ? 'text-yellow-400' : 'text-white/20'}`} />
            <Trophy className={`w-2 h-2 md:w-3 md:h-3 ${progress >= 100 ? 'text-yellow-400' : 'text-white/20'}`} />
          </div>
        </div>
      </div>
    </div>
  );
};
