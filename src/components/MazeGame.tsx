import React, { useEffect, useRef, useState } from 'react';
import { Direction, LevelConfig, Position, GameStatus } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw, ChevronRight, AlertCircle, Trophy } from 'lucide-react';

interface MazeGameProps {
  level: LevelConfig;
  status: GameStatus;
  userCode: string;
  onStatusChange: (status: GameStatus) => void;
  onNextLevel: () => void;
}

export const MazeGame: React.FC<MazeGameProps> = ({ level, status, userCode, onStatusChange, onNextLevel }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [playerPos, setPlayerPos] = useState<Position>(level.startPos);
  const [playerDir, setPlayerDir] = useState<Direction>(level.startDir);
  const [executionError, setExecutionError] = useState<string | null>(null);
  const isExecutingRef = useRef(false);
  
  const playerRef = useRef({ pos: level.startPos, dir: level.startDir });

  // Reset player when level changes or manually reset
  useEffect(() => {
    isExecutingRef.current = false;
    setPlayerPos(level.startPos);
    setPlayerDir(level.startDir);
    playerRef.current = { pos: level.startPos, dir: level.startDir };
    setExecutionError(null);
  }, [level, status === 'reset']);

  // Draw maze
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / 10;
    
    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Grid with Vibrant Theme Colors
    for (let y = 0; y < 10; y++) {
      for (let x = 0; x < 10; x++) {
        const val = level.grid[y][x];
        
        if (val === 0) {
          ctx.fillStyle = '#065f46'; // Emerald 800
        } else {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'; // Road
        }
        
        // Use rounded cells for a toy-like feel
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(x * size + 2, y * size + 2, size - 4, size - 4, 6);
        } else {
            ctx.rect(x * size + 2, y * size + 2, size - 4, size - 4);
        }
        ctx.fill();

        if (val === 3) {
          // Finish Flag
          const cx = x * size + size/2;
          const cy = y * size + size/2;
          
          ctx.fillStyle = '#f43f5e'; // Rose 500
          ctx.beginPath();
          ctx.moveTo(cx, cy - size/3);
          ctx.lineTo(cx + size/4, cy - size/4);
          ctx.lineTo(cx, cy - size/6);
          ctx.closePath();
          ctx.fill();
          
          ctx.strokeStyle = '#9f1239';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(cx, cy - size/3);
          ctx.lineTo(cx, cy + size/4);
          ctx.stroke();
        }
      }
    }

    // Draw Player (Robot)
    const px = playerPos.x * size + size/2;
    const py = playerPos.y * size + size/2;
    
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate((playerDir * 90 * Math.PI) / 180);
    
    // Robot head/body
    ctx.shadowBlur = 8;
    ctx.shadowColor = 'rgba(0,0,0,0.1)';
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.arc(0, 0, size/2.5, 0, Math.PI * 2);
    ctx.fill();
    
    // Eyes
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(-size/8, -size/10, size/12, 0, Math.PI * 2);
    ctx.arc(size/8, -size/10, size/12, 0, Math.PI * 2);
    ctx.fill();
    
    // Direction antenna
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -size/3);
    ctx.lineTo(0, -size/2);
    ctx.stroke();
    
    ctx.restore();

  }, [level, playerPos, playerDir]);

  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const runCode = async () => {
    if (status === 'running') return;
    isExecutingRef.current = true;
    onStatusChange('running');
    setExecutionError(null);

    // Refresh state
    playerRef.current = { pos: level.startPos, dir: level.startDir };
    setPlayerPos(level.startPos);
    setPlayerDir(level.startDir);

    const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;

    const checkStatus = () => {
      if (!isExecutingRef.current) throw new Error("Stopped");
    };

    const moveForward = async () => {
      checkStatus();
      if (isFinished()) return; // Stop if already won
      const { pos, dir } = playerRef.current;
      let nextX = pos.x;
      let nextY = pos.y;

      if (dir === 0) nextY--;
      else if (dir === 1) nextX++;
      else if (dir === 2) nextY++;
      else if (dir === 3) nextX--;

      // Check bounds and walls
      if (nextX < 0 || nextX >= 10 || nextY < 0 || nextY >= 10 || level.grid[nextY][nextX] === 0) {
        setExecutionError("Ups! Kamu menabrak dinding.");
        throw new Error("Collision");
      }

      playerRef.current.pos = { x: nextX, y: nextY };
      setPlayerPos({ x: nextX, y: nextY });
      await delay(400);
      checkStatus();
      
      if (isFinished()) {
        isExecutingRef.current = false;
        onStatusChange('win');
        throw new Error("Finished"); // Break execution path
      }
    };

    const turnLeft = async () => {
      checkStatus();
      if (isFinished()) return;
      playerRef.current.dir = ((playerRef.current.dir + 3) % 4) as Direction;
      setPlayerDir(playerRef.current.dir);
      await delay(400);
      checkStatus();
    };

    const turnRight = async () => {
      checkStatus();
      if (isFinished()) return;
      playerRef.current.dir = ((playerRef.current.dir + 1) % 4) as Direction;
      setPlayerDir(playerRef.current.dir);
      await delay(400);
      checkStatus();
    };

    const isPath = (relativeDir: string) => {
      const { pos, dir } = playerRef.current;
      let checkDir = dir;
      if (relativeDir === 'left') checkDir = (dir + 3) % 4;
      else if (relativeDir === 'right') checkDir = (dir + 1) % 4;

      let tx = pos.x;
      let ty = pos.y;
      if (checkDir === 0) ty--;
      else if (checkDir === 1) tx++;
      else if (checkDir === 2) ty++;
      else if (checkDir === 3) tx--;

      if (tx < 0 || tx >= 10 || ty < 0 || ty >= 10) return false;
      return level.grid[ty][tx] !== 0;
    };

    const isFinished = () => {
      return playerRef.current.pos.x === level.finishPos.x && playerRef.current.pos.y === level.finishPos.y;
    };

    try {
      const script = new AsyncFunction('moveForward', 'turnLeft', 'turnRight', 'isPath', 'isFinished', userCode);
      await script(moveForward, turnLeft, turnRight, isPath, isFinished);
      
      checkStatus();
      if (isFinished()) {
        isExecutingRef.current = false;
        onStatusChange('win');
      } else {
        isExecutingRef.current = false;
        onStatusChange('fail');
        setExecutionError("Misi gagal! Kamu belum sampai tujuan.");
      }
    } catch (e: any) {
      isExecutingRef.current = false;
      if (e.message === "Stopped") {
        return;
      }
      if (e.message === "Finished") {
        // Success case handled inside moveForward
        return;
      }
      if (e.message !== "Collision") {
        console.error(e);
        setExecutionError("Terdapat kesalahan dalam kodemu.");
      }
      onStatusChange('fail');
    }
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex gap-3 shrink-0">
        <button
          onClick={() => onStatusChange('reset')}
          className="flex-1 py-3 bg-rose-500 text-white font-black rounded-xl shadow-[0_4px_0_#be123c] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
        >
          <RotateCcw size={18} /> RESET
        </button>
        <button
          onClick={runCode}
          disabled={status === 'running'}
          className={`flex-[2] py-3 bg-green-500 text-white font-black rounded-xl shadow-[0_4px_0_#15803d] flex items-center justify-center gap-2 active:translate-y-1 active:shadow-none transition-all ${
            status === 'running' ? 'opacity-50 pointer-events-none' : ''
          }`}
        >
          {status === 'running' ? 'EXECUTING...' : 'RUN MISSION'} <Play size={18} fill="currentColor" />
        </button>
      </div>
      
      <div className="bg-emerald-700 p-2 rounded-2xl shadow-inner aspect-square w-full max-w-[400px] mx-auto border-4 border-emerald-800">
        <canvas 
          ref={canvasRef} 
          width={400} 
          height={400} 
          className="w-full h-full rounded-xl"
        />
      </div>

      <div className="p-4 bg-sky-50 dark:bg-slate-900 rounded-2xl border-2 border-sky-100 dark:border-slate-700">
        <p className="text-sky-800 dark:text-sky-200 font-bold text-sm leading-relaxed">
          <span className="text-sky-400 dark:text-sky-500 uppercase text-[10px] font-black block mb-1">Misi Petunjuk:</span>
          {level.hint}
        </p>
      </div>
      
      <AnimatePresence>
        {executionError && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 min-w-[300px] bg-red-600 text-white p-4 rounded-xl shadow-2xl flex items-center gap-3 z-50 px-6"
          >
            <AlertCircle size={24} />
            <span className="text-sm font-bold">{executionError}</span>
          </motion.div>
        )}
        
        {status === 'win' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-sky-900/40 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white dark:bg-slate-800 rounded-[3rem] p-12 text-center shadow-2xl border-8 border-yellow-400 max-w-sm"
            >
              <div className="text-8xl mb-4">🏆</div>
              <h2 className="text-4xl font-black text-sky-900 dark:text-sky-100 mb-2">Great Job!</h2>
              <p className="text-sky-600 dark:text-sky-400 font-bold mb-8">Kamu berhasil menyelesaikan Misi {level.id}!</p>
              <button
                onClick={onNextLevel}
                className="w-full py-4 bg-green-500 text-white font-black text-xl rounded-2xl shadow-[0_6px_0_#15803d] hover:brightness-110 active:translate-y-1 active:shadow-none transition-all"
              >
                NEXT LEVEL
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

