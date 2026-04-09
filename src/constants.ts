import { TileType } from './types';

export const GRID_SIZE = 8;
export const TILE_TYPES: TileType[] = ['blue', 'pink', 'purple', 'green', 'yellow', 'red'];

export const TILE_COLORS: Record<TileType, { gradient: string; glow: string; icon: string; color: string }> = {
  blue: {
    gradient: 'from-blue-400 to-blue-600',
    glow: 'shadow-[0_0_15px_rgba(59,130,246,0.6)]',
    icon: 'Zap',
    color: '#3b82f6',
  },
  pink: {
    gradient: 'from-pink-400 to-pink-600',
    glow: 'shadow-[0_0_15px_rgba(236,72,153,0.6)]',
    icon: 'Heart',
    color: '#ec4899',
  },
  purple: {
    gradient: 'from-purple-400 to-purple-600',
    glow: 'shadow-[0_0_15px_rgba(168,85,247,0.6)]',
    icon: 'Moon',
    color: '#a855f7',
  },
  green: {
    gradient: 'from-green-400 to-green-600',
    glow: 'shadow-[0_0_15px_rgba(34,197,94,0.6)]',
    icon: 'Shield',
    color: '#22c55e',
  },
  yellow: {
    gradient: 'from-yellow-300 to-yellow-500',
    glow: 'shadow-[0_0_15px_rgba(234,179,8,0.6)]',
    icon: 'Star',
    color: '#eab308',
  },
  red: {
    gradient: 'from-red-400 to-red-600',
    glow: 'shadow-[0_0_15px_rgba(239,68,68,0.6)]',
    icon: 'Flame',
    color: '#ef4444',
  },
};

export const SOUNDS = {
  swap: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  match: 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3',
  combo: 'https://assets.mixkit.co/active_storage/sfx/2014/2014-preview.mp3',
  gameover: 'https://assets.mixkit.co/active_storage/sfx/2015/2015-preview.mp3',
  special: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3',
};

export const LEVELS = [
  { id: 1, targetScore: 1000, moves: 30, unlocked: true, stars: 0 },
  { id: 2, targetScore: 2500, moves: 25, unlocked: false, stars: 0 },
  { id: 3, targetScore: 5000, moves: 20, unlocked: false, stars: 0 },
  { id: 4, targetScore: 7500, moves: 25, unlocked: false, stars: 0 },
  { id: 5, targetScore: 10000, moves: 30, unlocked: false, stars: 0 },
  { id: 6, targetScore: 15000, moves: 35, unlocked: false, stars: 0 },
];
