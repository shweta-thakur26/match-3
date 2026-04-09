import { motion } from 'motion/react';
import { Tile as TileInterface } from '../types';
import { TILE_COLORS } from '../constants';
import { Zap, Heart, Moon, Shield, Star, Flame, Bomb, Sparkles } from 'lucide-react';

const icons = {
  Zap,
  Heart,
  Moon,
  Shield,
  Star,
  Flame,
};

interface TileProps {
  key?: string;
  tile: TileInterface;
  isSelected: boolean;
  onClick: () => void;
  isProcessing: boolean;
}

export const Tile = ({ tile, isSelected, onClick, isProcessing }: TileProps) => {
  const { gradient, glow, icon: iconName } = TILE_COLORS[tile.type];
  const Icon = icons[iconName as keyof typeof icons];

  return (
    <motion.div
      layout
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: 1, 
        opacity: 1,
        x: tile.x * 100 + '%',
        y: tile.y * 100 + '%',
      }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ 
        type: 'spring', 
        stiffness: 400, 
        damping: 30,
        layout: { duration: 0.3 }
      }}
      className="absolute w-[12.5%] h-[12.5%] p-1 cursor-pointer z-10"
      onClick={onClick}
    >
      <motion.div
        whileHover={{ scale: isProcessing ? 1 : 1.1, filter: 'brightness(1.2)' }}
        whileTap={{ scale: 0.9 }}
        animate={{
          boxShadow: isSelected ? '0 0 25px 8px rgba(255, 255, 255, 0.8)' : 'none',
          scale: isSelected ? 1.1 : 1,
        }}
        className={`w-full h-full rounded-2xl bg-gradient-to-br ${gradient} ${glow} border-2 border-white/20 flex items-center justify-center relative overflow-hidden group shadow-lg`}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-50" />
        <div className="relative z-10 drop-shadow-md">
          {tile.special === 'color-bomb' ? (
            <Sparkles className="w-3/4 h-3/4 text-white animate-bounce" />
          ) : tile.special === 'wrapped' ? (
            <Bomb className="w-3/4 h-3/4 text-white" />
          ) : (
            <Icon className="w-3/5 h-3/5 text-white" />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
