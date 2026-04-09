import { useState, useEffect } from 'react';
import { useMatch3 } from './hooks/useMatch3';
import { Board } from './components/Board';
import { GameUI } from './components/GameUI';
import { Screens } from './components/Screens';
import { GameState } from './types';
import { motion } from 'motion/react';
import { LEVELS } from './constants';
import { api } from './services/api';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('loading');
  const [unlockedUpTo, setUnlockedUpTo] = useState<number>(1);
  const [isSyncing, setIsSyncing] = useState(false);

  const {
    grid, stats, selectedTile, isProcessing, isMuted, floatingScores, shake, sessionId,
    setIsMuted, initLevel, handleTileClick, disableGame, enableGame, setSessionId
  } = useMatch3();

  // Initialize player and fetch progress on mount
  useEffect(() => {
    const init = async () => {
      try {
        await api.initPlayer();
        const progress = await api.getProgress();
        if (progress) {
          setUnlockedUpTo(progress.unlockedLevels);
        }
      } catch (error) {
        console.error('Failed to initialize player:', error);
      } finally {
        setGameState('start');
      }
    };
    init();
  }, []);

  // Level complete when score >= target
  useEffect(() => {
    if (gameState === 'playing' && !isProcessing && stats.score >= stats.targetScore) {
      const handleComplete = async () => {
        setGameState('level-complete');
        disableGame();
        
        try {
          setIsSyncing(true);
          // End session on backend
          if (sessionId) {
            const movesUsed = (LEVELS.find(l => l.id === stats.level)?.moves || 0) - stats.moves;
            await api.endSession(sessionId, stats.score, movesUsed, true);
          }
          
          // Update progress on backend
          const updatedProgress = await api.updateProgress(stats.level, stats.score, stats.stars, true);
          if (updatedProgress) {
            setUnlockedUpTo(updatedProgress.unlockedLevels);
          }
        } catch (error) {
          console.error('Failed to sync progress:', error);
        } finally {
          setIsSyncing(false);
        }
      };
      handleComplete();
    }
  }, [stats.score, stats.targetScore, gameState, isProcessing, stats.level, sessionId, disableGame, stats.moves, stats.stars]);

  // Game over when moves = 0 and score < target
  useEffect(() => {
    if (gameState === 'playing' && stats.moves <= 0 && !isProcessing && stats.score < stats.targetScore) {
      const handleGameOver = async () => {
        setGameState('gameover');
        disableGame();

        try {
          if (sessionId) {
            const movesUsed = (LEVELS.find(l => l.id === stats.level)?.moves || 0);
            await api.endSession(sessionId, stats.score, movesUsed, false);
          }
        } catch (error) {
          console.error('Failed to end session:', error);
        }
      };
      handleGameOver();
    }
  }, [stats.moves, isProcessing, gameState, stats.score, stats.targetScore, disableGame, sessionId, stats.level]);

  const handleStart = () => setGameState('level-select');
  
  const handleSelectLevel = async (id: number) => {
    if (id <= unlockedUpTo) {
      try {
        setGameState('loading');
        const session = await api.startSession(id);
        if (session) {
          setSessionId(session._id);
        }
        initLevel(id);
        setGameState('playing');
        enableGame();
      } catch (error) {
        console.error('Failed to start session:', error);
        // Fallback to local play if backend fails
        initLevel(id);
        setGameState('playing');
        enableGame();
      }
    }
  };

  const handleRestart = async () => {
    try {
      setGameState('loading');
      const session = await api.startSession(stats.level);
      if (session) {
        setSessionId(session._id);
      }
      initLevel(stats.level);
      setGameState('playing');
      enableGame();
    } catch (error) {
      console.error('Failed to restart session:', error);
      initLevel(stats.level);
      setGameState('playing');
      enableGame();
    }
  };

  const handleNextLevel = () => {
    const next = stats.level + 1;
    if (next <= unlockedUpTo) {
      handleSelectLevel(next);
    } else {
      setGameState('level-select');
    }
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center overflow-hidden p-4">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-300/20 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
      </div>

      <Screens
        state={gameState}
        stats={stats}
        onStart={handleStart}
        onRestart={handleRestart}
        onResume={() => { setGameState('playing'); enableGame(); }}
        onSelectLevel={handleSelectLevel}
        onNextLevel={handleNextLevel}
        unlockedUpTo={unlockedUpTo}
      />

      {gameState !== 'start' && gameState !== 'level-select' && gameState !== 'loading' && (
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center w-full max-w-lg gap-3 md:gap-4 px-2">
          <GameUI stats={stats} isMuted={isMuted} setIsMuted={setIsMuted}
            onReset={handleRestart} onPause={() => { setGameState('paused'); disableGame(); }}
            isPaused={gameState === 'paused'} />
          <div className="w-full aspect-square max-h-[calc(100vh-180px)] md:max-h-[calc(100vh-200px)]">
            <Board grid={grid} selectedTile={selectedTile} onTileClick={handleTileClick}
              isProcessing={isProcessing} shake={shake} floatingScores={floatingScores} />
          </div>
          <div className="text-white/50 text-[8px] md:text-[10px] font-black uppercase tracking-widest flex gap-1 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Candy Engine v2.0
            {isSyncing && <span className="ml-2 text-blue-400">Syncing...</span>}
          </div>
        </motion.div>
      )}
    </div>
  );
}
