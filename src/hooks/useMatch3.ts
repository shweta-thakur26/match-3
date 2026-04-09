import { useState, useCallback, useEffect, useRef } from 'react';
import { Tile, TileType, GameStats, SpecialType } from '../types';
import { GRID_SIZE, TILE_TYPES, LEVELS, SOUNDS } from '../constants';
import confetti from 'canvas-confetti';

const generateId = () => Math.random().toString(36).substring(2, 9);

const createTile = (x: number, y: number, type?: TileType, special?: SpecialType): Tile => ({
  id: generateId(),
  type: type || TILE_TYPES[Math.floor(Math.random() * TILE_TYPES.length)],
  x,
  y,
  special,
});

export const useMatch3 = () => {
  const [grid, setGrid] = useState<Tile[][]>([]);
  const [stats, setStats] = useState<GameStats>({ 
    score: 0, 
    moves: 0, 
    combo: 0, 
    level: 1, 
    targetScore: 0, 
    stars: 0 
  });
  const [selectedTile, setSelectedTile] = useState<{ x: number; y: number } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [floatingScores, setFloatingScores] = useState<{ id: string; x: number; y: number; score: number }[]>([]);
  const [shake, setShake] = useState(false);
  const [isGameActive, setIsGameActive] = useState(true);
  const [sessionId, setSessionId] = useState<string | null>(null);

  const audioRefs = useRef<Record<string, HTMLAudioElement>>({});

  useEffect(() => {
    Object.entries(SOUNDS).forEach(([key, url]) => {
      audioRefs.current[key] = new Audio(url as string);
    });
  }, []);

  const playSound = useCallback((sound: string) => {
    if (!isMuted && audioRefs.current[sound]) {
      const audio = audioRefs.current[sound];
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
  }, [isMuted]);

  const initLevel = useCallback((levelId: number) => {
    const level = LEVELS.find(l => l.id === levelId) || LEVELS[0];
    let newGrid: Tile[][] = [];
    for (let y = 0; y < GRID_SIZE; y++) {
      newGrid[y] = [];
      for (let x = 0; x < GRID_SIZE; x++) {
        let type: TileType;
        do {
          type = TILE_TYPES[Math.floor(Math.random() * TILE_TYPES.length)];
        } while (
          (x >= 2 && newGrid[y][x - 1]?.type === type && newGrid[y][x - 2]?.type === type) ||
          (y >= 2 && newGrid[y - 1][x]?.type === type && newGrid[y - 2][x]?.type === type)
        );
        newGrid[y][x] = createTile(x, y, type);
      }
    }
    setGrid(newGrid);
    setStats({ 
      score: 0, 
      moves: level.moves, 
      combo: 0, 
      level: level.id, 
      targetScore: level.targetScore, 
      stars: 0 
    });
    setIsProcessing(false);
    setSelectedTile(null);
    setIsGameActive(true);
  }, []);

  const findMatches = useCallback((currentGrid: Tile[][]) => {
    const matches: { x: number; y: number; type: TileType }[][] = [];
    for (let y = 0; y < GRID_SIZE; y++) {
      let x = 0;
      while (x < GRID_SIZE) {
        let matchLen = 1;
        while (x + matchLen < GRID_SIZE && currentGrid[y][x + matchLen]?.type === currentGrid[y][x]?.type) {
          matchLen++;
        }
        if (matchLen >= 3) {
          const match = [];
          for (let i = 0; i < matchLen; i++) {
            match.push({ x: x + i, y, type: currentGrid[y][x].type });
          }
          matches.push(match);
        }
        x += matchLen;
      }
    }
    for (let x = 0; x < GRID_SIZE; x++) {
      let y = 0;
      while (y < GRID_SIZE) {
        let matchLen = 1;
        while (y + matchLen < GRID_SIZE && currentGrid[y + matchLen][x]?.type === currentGrid[y][x]?.type) {
          matchLen++;
        }
        if (matchLen >= 3) {
          const match = [];
          for (let i = 0; i < matchLen; i++) {
            match.push({ x, y: y + i, type: currentGrid[y][x].type });
          }
          matches.push(match);
        }
        y += matchLen;
      }
    }
    return matches;
  }, []);

  const getTilesToClear = useCallback((matches: { x: number; y: number; type: TileType }[][], currentGrid: Tile[][]) => {
    const toClear = new Set<string>();
    const specialsToCreate: { x: number; y: number; type: TileType; special: SpecialType }[] = [];

    matches.forEach(match => {
      match.forEach(m => toClear.add(`${m.x},${m.y}`));
      if (match.length === 4) {
        const isHorizontal = match[0].y === match[1].y;
        const target = match[Math.floor(match.length / 2)];
        specialsToCreate.push({ ...target, special: isHorizontal ? 'striped-v' : 'striped-h' });
      } else if (match.length >= 5) {
        const target = match[Math.floor(match.length / 2)];
        specialsToCreate.push({ ...target, special: 'color-bomb' });
      }
    });

    const horizontalMatches = matches.filter(m => m[0].y === m[1].y);
    const verticalMatches = matches.filter(m => m[0].x === m[1].x);
    horizontalMatches.forEach(hMatch => {
      verticalMatches.forEach(vMatch => {
        const intersection = hMatch.find(h => vMatch.some(v => v.x === h.x && v.y === h.y));
        if (intersection) {
          specialsToCreate.push({ ...intersection, special: 'wrapped' });
        }
      });
    });

    const finalToClear = new Set<string>(toClear);
    const processSpecial = (x: number, y: number) => {
      const tile = currentGrid[y][x];
      if (!tile?.special) return;
      if (tile.special === 'striped-h') {
        for (let i = 0; i < GRID_SIZE; i++) finalToClear.add(`${i},${y}`);
      } else if (tile.special === 'striped-v') {
        for (let i = 0; i < GRID_SIZE; i++) finalToClear.add(`${x},${i}`);
      } else if (tile.special === 'wrapped') {
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && nx < GRID_SIZE && ny >= 0 && ny < GRID_SIZE) finalToClear.add(`${nx},${ny}`);
          }
        }
      } else if (tile.special === 'color-bomb') {
        const color = TILE_TYPES[Math.floor(Math.random() * TILE_TYPES.length)];
        for (let ty = 0; ty < GRID_SIZE; ty++) {
          for (let tx = 0; tx < GRID_SIZE; tx++) {
            if (currentGrid[ty][tx]?.type === color) finalToClear.add(`${tx},${ty}`);
          }
        }
      }
    };
    Array.from(toClear).forEach(coord => {
      const [x, y] = coord.split(',').map(Number);
      processSpecial(x, y);
    });

    return { coords: Array.from(finalToClear).map(c => {
      const [x, y] = c.split(',').map(Number);
      return { x, y };
    }), specialsToCreate };
  }, []);

  const processMatches = useCallback(async (currentGrid: Tile[][], comboCount = 0) => {
    const matches = findMatches(currentGrid);
    if (matches.length === 0) {
      setIsProcessing(false);
      return;
    }
    setIsProcessing(true);
    const { coords, specialsToCreate } = getTilesToClear(matches, currentGrid);
    playSound(comboCount > 0 ? 'combo' : 'match');
    if (specialsToCreate.length > 0) playSound('special');

    if (coords.length >= 3) {
      confetti({ particleCount: Math.min(coords.length * 2, 50), spread: 70, origin: { y: 0.6 }, colors: ['#00f3ff', '#ff00ff', '#bc13fe'] });
      if (coords.length >= 6 || comboCount > 0) {
        setShake(true);
        setTimeout(() => setShake(false), 300);
      }
    }

    const points = coords.length * 10 * (comboCount + 1);
    setStats(prev => {
      const newScore = prev.score + points;
      const progress = newScore / prev.targetScore;
      let stars = 0;
      if (progress >= 1) stars = 3;
      else if (progress >= 0.7) stars = 2;
      else if (progress >= 0.4) stars = 1;
      return { ...prev, score: newScore, combo: comboCount + 1, stars };
    });
    
    const midPoint = coords[Math.floor(coords.length / 2)];
    const newFloatingScore = { id: generateId(), x: midPoint.x, y: midPoint.y, score: points };
    setFloatingScores(prev => [...prev, newFloatingScore]);
    setTimeout(() => setFloatingScores(prev => prev.filter(s => s.id !== newFloatingScore.id)), 1000);

    const nextGrid = currentGrid.map(row => [...row]);
    coords.forEach(({ x, y }) => { nextGrid[y][x] = null as any; });
    specialsToCreate.forEach(s => { nextGrid[s.y][s.x] = createTile(s.x, s.y, s.type, s.special); });

    setTimeout(() => {
      const cascadedGrid = nextGrid.map(row => [...row]);
      for (let x = 0; x < GRID_SIZE; x++) {
        let emptySlots = 0;
        for (let y = GRID_SIZE - 1; y >= 0; y--) {
          if (cascadedGrid[y][x] === null) emptySlots++;
          else if (emptySlots > 0) {
            cascadedGrid[y + emptySlots][x] = { ...cascadedGrid[y][x], y: y + emptySlots };
            cascadedGrid[y][x] = null as any;
          }
        }
        for (let y = 0; y < emptySlots; y++) {
          cascadedGrid[y][x] = createTile(x, y);
        }
      }
      setGrid(cascadedGrid);
      setTimeout(() => processMatches(cascadedGrid, comboCount + 1), 400);
    }, 300);
  }, [findMatches, getTilesToClear, playSound]);

  const swapTiles = useCallback(async (x1: number, y1: number, x2: number, y2: number) => {
    if (!isGameActive || isProcessing || stats.moves <= 0) return;
    setIsProcessing(true);
    playSound('swap');
    const nextGrid = grid.map(row => [...row]);
    const tile1 = { ...nextGrid[y1][x1], x: x2, y: y2 };
    const tile2 = { ...nextGrid[y2][x2], x: x1, y: y1 };
    nextGrid[y1][x1] = tile2;
    nextGrid[y2][x2] = tile1;
    setGrid(nextGrid);
    const matches = findMatches(nextGrid);
    if (matches.length > 0) {
      setStats(prev => ({ ...prev, moves: prev.moves - 1 }));
      setTimeout(() => processMatches(nextGrid, 0), 300);
    } else {
      setTimeout(() => { setGrid(grid.map(row => [...row])); setIsProcessing(false); }, 300);
    }
  }, [grid, isProcessing, stats.moves, isGameActive, findMatches, processMatches, playSound]);

  const handleTileClick = (x: number, y: number) => {
    if (!isGameActive || isProcessing || stats.moves <= 0) return;
    if (!selectedTile) setSelectedTile({ x, y });
    else {
      const dx = Math.abs(x - selectedTile.x);
      const dy = Math.abs(y - selectedTile.y);
      if ((dx === 1 && dy === 0) || (dx === 0 && dy === 1)) {
        swapTiles(selectedTile.x, selectedTile.y, x, y);
        setSelectedTile(null);
      } else setSelectedTile({ x, y });
    }
  };

  const disableGame = () => setIsGameActive(false);
  const enableGame = () => setIsGameActive(true);

  return {
    grid, stats, selectedTile, isProcessing, isMuted, floatingScores, shake, sessionId,
    setIsMuted, initLevel, handleTileClick, disableGame, enableGame, setSessionId
  };
};
