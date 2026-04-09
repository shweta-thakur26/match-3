import { Tile as TileComponent } from './Tile';
import { Tile as TileType } from '../types';
import { GRID_SIZE } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

interface BoardProps {
  grid: TileType[][];
  selectedTile: { x: number; y: number } | null;
  onTileClick: (x: number, y: number) => void;
  isProcessing: boolean;
  shake: boolean;
  floatingScores: { id: string; x: number; y: number; score: number }[];
}

export const Board = ({ grid, selectedTile, onTileClick, isProcessing, shake, floatingScores }: BoardProps) => {
  return (
    <motion.div
      animate={shake ? { x: [-10, 10, -10, 10, 0], y: [-5, 5, -5, 5, 0] } : {}}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="relative aspect-square w-full bg-white/5 backdrop-blur-xl rounded-2xl md:rounded-3xl p-2 md:p-3 border-2 md:border-4 border-white/10 shadow-2xl overflow-hidden touch-none"
    >
      <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 opacity-5 pointer-events-none">
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
          <div key={i} className="border border-white" />
        ))}
      </div>

      <div className="relative w-full h-full">
        <AnimatePresence mode="popLayout">
          {grid.flat().filter(Boolean).map((tile) => (
            <TileComponent
              key={tile.id}
              tile={tile}
              isSelected={selectedTile?.x === tile.x && selectedTile?.y === tile.y}
              onClick={() => onTileClick(tile.x, tile.y)}
              isProcessing={isProcessing}
            />
          ))}
        </AnimatePresence>

        {/* Floating Scores */}
        <AnimatePresence>
          {floatingScores.map((fs) => (
            <motion.div
              key={fs.id}
              initial={{ opacity: 0, scale: 0.5, y: fs.y * 12.5 + '%', x: fs.x * 12.5 + '%' }}
              animate={{ opacity: 1, scale: 1.2, y: (fs.y * 12.5 - 15) + '%' }}
              exit={{ opacity: 0, scale: 2, y: (fs.y * 12.5 - 30) + '%' }}
              className="absolute z-50 pointer-events-none font-display font-black text-2xl md:text-3xl text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]"
              style={{ left: fs.x * 12.5 + '%', top: fs.y * 12.5 + '%' }}
            >
              +{fs.score}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
