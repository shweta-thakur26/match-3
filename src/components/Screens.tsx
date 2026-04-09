import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw, Trophy, Pause, Star, ChevronRight, Lock, Home } from 'lucide-react';
import { GameState, GameStats } from '../types';
import { LEVELS } from '../constants';

interface ScreenProps {
  state: GameState;
  stats: GameStats;
  onStart: () => void;
  onRestart: () => void;
  onResume: () => void;
  onSelectLevel: (id: number) => void;
  onNextLevel: () => void;
  unlockedUpTo: number;
}

export const Screens = ({ state, stats, onStart, onRestart, onResume, onSelectLevel, onNextLevel, unlockedUpTo }: ScreenProps) => {
  return (
    <AnimatePresence mode="wait">
      {/* LOADING SCREEN */}
      {state === 'loading' && (
        <motion.div
          key="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-20 h-20 md:w-28 md:h-28 border-4 border-white/30 border-t-white rounded-full shadow-xl"
          />
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-widest mt-8 animate-pulse drop-shadow-lg">
            LOADING...
          </h2>
        </motion.div>
      )}

      {/* START SCREEN */}
      {state === 'start' && (
        <motion.div
          key="start"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 p-6"
        >
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="text-center mb-12 md:mb-20"
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter drop-shadow-[0_15px_30px_rgba(0,0,0,0.3)]">
              CANDY<br />MATCH
            </h1>
            <p className="text-white/80 font-bold tracking-[0.3em] md:tracking-[0.5em] text-xs md:text-sm mt-4">
              PREMIUM EDITION
            </p>
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 25px 40px rgba(0,0,0,0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onStart}
            className="bg-white text-purple-600 px-12 md:px-16 py-4 md:py-6 rounded-full text-2xl md:text-3xl font-black shadow-2xl flex items-center gap-3 transition-all"
          >
            <Play className="w-6 h-6 md:w-8 md:h-8 fill-current" />
            PLAY
          </motion.button>
        </motion.div>
      )}

      {/* LEVEL SELECT SCREEN */}
      {state === 'level-select' && (
        <motion.div
          key="level-select"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          className="fixed inset-0 z-50 flex flex-col items-center bg-gradient-to-br from-slate-800 to-slate-900 p-4 md:p-6 overflow-y-auto"
        >
          <h2 className="text-3xl md:text-5xl font-black text-white mt-8 md:mt-12 mb-8 md:mb-12 tracking-tight drop-shadow-lg">
            SELECT LEVEL
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6 w-full max-w-3xl pb-12">
            {LEVELS.map((level) => {
              const isUnlocked = level.id <= unlockedUpTo;
              return (
                <motion.button
                  key={level.id}
                  whileHover={isUnlocked ? { scale: 1.05, y: -5 } : {}}
                  whileTap={isUnlocked ? { scale: 0.95 } : {}}
                  onClick={() => isUnlocked && onSelectLevel(level.id)}
                  className={`relative aspect-square rounded-2xl md:rounded-3xl flex flex-col items-center justify-center gap-1 md:gap-2 border-2 md:border-4 transition-all duration-200 ${
                    isUnlocked
                      ? 'bg-gradient-to-br from-amber-400 to-orange-500 border-yellow-300 shadow-xl hover:shadow-2xl'
                      : 'bg-black/40 border-white/10 opacity-50 cursor-not-allowed'
                  }`}
                >
                  {!isUnlocked && <Lock className="absolute top-2 right-2 md:top-4 md:right-4 w-4 h-4 md:w-6 md:h-6 text-white/60" />}
                  <span className="text-3xl md:text-5xl font-black text-white drop-shadow-md">{level.id}</span>
                  <div className="flex gap-1">
                    {[1, 2, 3].map((s) => (
                      <Star key={s} className={`w-3 h-3 md:w-5 md:h-5 ${level.stars >= s ? 'text-yellow-300 fill-yellow-300' : 'text-white/30'}`} />
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* LEVEL COMPLETE SCREEN */}
      {state === 'level-complete' && (
        <motion.div
          key="level-complete"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            className="relative w-full max-w-sm md:max-w-md bg-gradient-to-br from-white via-amber-50 to-yellow-100 rounded-3xl p-5 md:p-8 shadow-2xl border-4 border-yellow-400"
          >
            <div className="flex justify-center mb-3 md:mb-4">
              <Trophy className="w-10 h-10 md:w-14 md:h-14 text-amber-600" />
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-center text-amber-600 mb-1">FANTASTIC!</h2>
            <p className="text-center text-gray-500 font-bold mb-4">LEVEL {stats.level} COMPLETE</p>
            <div className="flex justify-center gap-2 mb-6">
              {[1, 2, 3].map((s) => (
                <Star key={s} className={`w-10 h-10 ${stats.stars >= s ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
              ))}
            </div>
            <div className="text-center bg-white/60 rounded-xl py-2 mb-5">
              <p className="text-amber-700 text-[10px] font-black">YOUR SCORE</p>
              <p className="text-3xl md:text-5xl font-black text-amber-800">{stats.score.toLocaleString()}</p>
            </div>
            <div className="flex flex-col gap-3">
              <button onClick={onNextLevel} className="bg-green-500 text-white py-3 rounded-xl text-lg font-black flex items-center justify-center gap-2">
                NEXT LEVEL <ChevronRight className="w-5 h-5" />
              </button>
              <button onClick={onRestart} className="bg-gray-200 text-gray-700 py-2 rounded-lg font-bold flex items-center justify-center gap-2">
                <RotateCcw className="w-4 h-4" /> REPLAY
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* GAME OVER SCREEN */}
      {state === 'gameover' && (
        <motion.div
          key="gameover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
        >
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-[2rem] p-6 w-full max-w-md shadow-2xl border-4 border-red-400">
            <h2 className="text-3xl md:text-5xl font-black text-center text-red-600 mb-4">GAME OVER</h2>
            <div className="text-center bg-red-50 rounded-2xl py-3 mb-8">
              <p className="text-red-500 text-xs font-bold uppercase">Final Score</p>
              <p className="text-4xl md:text-5xl font-black text-red-700">{stats.score.toLocaleString()}</p>
            </div>
            <div className="flex flex-col gap-3">
              <button onClick={onRestart} className="bg-red-500 text-white py-4 rounded-2xl text-xl font-bold flex items-center justify-center gap-2">
                <RotateCcw className="w-5 h-5" /> TRY AGAIN
              </button>
              <button onClick={onStart} className="bg-gray-200 text-gray-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2">
                <Home className="w-5 h-5" /> MAIN MENU
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* PAUSED SCREEN */}
      {state === 'paused' && (
        <motion.div
          key="paused"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        >
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white/90 rounded-3xl p-6 w-full max-w-sm shadow-2xl">
            <h2 className="text-3xl font-black text-center text-gray-800 mb-8">PAUSED</h2>
            <div className="flex flex-col gap-3">
              <button onClick={onResume} className="bg-purple-600 text-white py-4 rounded-2xl text-xl font-bold flex items-center justify-center gap-2">
                <Play className="w-5 h-5 fill-current" /> RESUME
              </button>
              <button onClick={onRestart} className="bg-gray-200 text-gray-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2">
                <RotateCcw className="w-5 h-5" /> RESTART
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
