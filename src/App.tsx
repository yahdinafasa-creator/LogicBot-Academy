import React, { useState, useEffect } from 'react';
import { MazeGame } from './components/MazeGame';
import { BlocklyComponent } from './components/BlocklyComponent';
import { Certificate } from './components/Certificate';
import { Credits } from './components/Credits';
import { LEVELS } from './constants';
import { GameStatus } from './types';
import { Lightbulb, Code2, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [userCode, setUserCode] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('maze_dark_mode') === 'true';
  });
  const [showCertificate, setShowCertificate] = useState(false);
  const [showCredits, setShowCredits] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [isDevMode, setIsDevMode] = useState(false);

  const [showDevModal, setShowDevModal] = useState(false);
  const [devPassword, setDevPassword] = useState('');

  const [unlockedLevels, setUnlockedLevels] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('maze_unlocked_levels');
      return saved ? JSON.parse(saved) : [1];
    } catch (e) {
      return [1];
    }
  });

  const currentLevel = LEVELS[currentLevelIndex];

  useEffect(() => {
    localStorage.setItem('maze_unlocked_levels', JSON.stringify(unlockedLevels));
  }, [unlockedLevels]);

  useEffect(() => {
    localStorage.setItem('maze_dark_mode', String(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleLevelChange = (index: number) => {
    if (isDevMode || unlockedLevels.includes(LEVELS[index].id)) {
      setCurrentLevelIndex(index);
      setGameStatus('reset');
      setTimeout(() => setGameStatus('playing'), 50);
    }
  };

  const toggleDevMode = () => {
    if (isDevMode) {
      setIsDevMode(false);
      return;
    }
    setShowDevModal(true);
  };

  const handleDevAuth = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (devPassword === 'admin123') {
      setIsDevMode(true);
      setShowDevModal(false);
      setDevPassword('');
    } else {
      alert('Password Salah!');
    }
  };

  const unlockAllLevels = () => {
    setUnlockedLevels(LEVELS.map(l => l.id));
    alert('Semua level berhasil dibuka!');
  };

  const handleRestart = () => {
    setCurrentLevelIndex(0);
    setGameStatus('reset');
    setShowCredits(false);
    setPlayerName('');
    setTimeout(() => setGameStatus('playing'), 50);
  };

  const handleNextLevel = () => {
    const nextIndex = currentLevelIndex + 1;
    if (nextIndex < LEVELS.length) {
      const nextLevelId = LEVELS[nextIndex].id;
      if (!unlockedLevels.includes(nextLevelId)) {
        setUnlockedLevels([...unlockedLevels, nextLevelId]);
      }
      setCurrentLevelIndex(nextIndex);
      setGameStatus('reset');
      setTimeout(() => setGameStatus('playing'), 50);
    } else {
      // Game completed!
      setShowCertificate(true);
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans overflow-hidden transition-colors duration-300 ${isDarkMode ? 'dark bg-slate-900 text-white' : 'bg-sky-50 text-slate-900'}`}>
      {/* Header: Level Progress & Title */}
      <header className="bg-white dark:bg-slate-800 border-b-4 border-sky-100 dark:border-slate-700 px-6 py-3 flex items-center justify-between shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <div className="bg-yellow-400 p-2 rounded-xl shadow-inner">
            <Lightbulb className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-sky-900 dark:text-sky-100 tracking-tight">LogicBot Academy</h1>
            <p className="text-xs font-bold text-sky-400 dark:text-sky-300 uppercase tracking-widest">Mission: Level {currentLevel.id}</p>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-1.5 bg-sky-50 dark:bg-slate-900 p-2 rounded-2xl border-2 border-sky-100 dark:border-slate-700">
            <div className="flex gap-1">
              {LEVELS.map((level, idx) => (
                <div 
                  key={level.id}
                onClick={() => (isDevMode || unlockedLevels.includes(level.id)) && handleLevelChange(idx)}
                className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
                  currentLevelIndex === idx 
                    ? 'w-6 h-3 bg-blue-500 animate-pulse' 
                    : (isDevMode || unlockedLevels.includes(level.id)) 
                      ? 'bg-green-500 shadow-sm' 
                        : 'bg-white border-2 border-sky-200 dark:bg-slate-800 dark:border-slate-600'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-black text-sky-800 dark:text-sky-200 ml-2">{unlockedLevels.length} / {LEVELS.length}</span>
          </div>
          
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-yellow-400 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <div className="flex gap-1 lg:hidden items-center">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-1.5 rounded-lg bg-sky-50 dark:bg-slate-700 text-sky-600 dark:text-yellow-400 mr-2"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <div className="flex gap-1 overflow-x-auto max-w-[120px] bg-sky-50 dark:bg-slate-900 p-1 rounded-xl">
            {LEVELS.map((level, idx) => (
              <button
                key={level.id}
                onClick={() => handleLevelChange(idx)}
                disabled={!isDevMode && !unlockedLevels.includes(level.id)}
                className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-black shrink-0 ${
                  currentLevelIndex === idx 
                    ? 'bg-blue-500 text-white' 
                    : (isDevMode || unlockedLevels.includes(level.id))
                      ? 'bg-white dark:bg-slate-800 text-sky-400'
                      : 'bg-gray-200 dark:bg-slate-700 text-gray-400 opacity-50'
                }`}
              >
                {level.id}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Viewport: Split Screen */}
      <main className="flex-1 flex flex-col md:flex-row p-4 lg:p-6 gap-6 overflow-hidden">
        {/* Left Pane: Game Maze */}
        <section className="w-full md:w-[400px] bg-white dark:bg-slate-800 rounded-[2rem] border-8 border-sky-100 dark:border-slate-700 shadow-2xl overflow-hidden flex flex-col">
          <div className="bg-sky-50 dark:bg-slate-900 px-6 py-3 border-b-2 border-sky-100 dark:border-slate-700 shrink-0">
            <h3 className="text-sky-900 dark:text-sky-100 font-black text-center uppercase text-sm tracking-widest">Maze Navigator</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar bg-white dark:bg-slate-800">
            <MazeGame 
              level={currentLevel}
              status={gameStatus}
              userCode={userCode}
              onStatusChange={setGameStatus}
              onNextLevel={handleNextLevel}
            />
            {isDevMode && (
              <div className="mt-4 p-4 bg-orange-100 dark:bg-orange-900/30 border-2 border-orange-200 dark:border-orange-800 rounded-2xl">
                <p className="text-orange-800 dark:text-orange-200 font-black text-xs uppercase mb-2">Dev Tools</p>
                <button 
                  onClick={unlockAllLevels}
                  className="w-full py-2 bg-orange-500 text-white font-bold rounded-lg text-sm shadow-[0_3px_0_#c2410c]"
                >
                  UNLOCK SEMUA LEVEL
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Right Pane: Workspace */}
        <section className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-900 rounded-[2rem] border-8 border-sky-100 dark:border-slate-700 shadow-2xl overflow-hidden relative">
          <div className="flex border-b-2 border-sky-100 dark:border-slate-700 bg-sky-50 dark:bg-slate-800 shrink-0">
            <div className="px-8 py-3 bg-white dark:bg-slate-900 border-r-2 border-sky-100 dark:border-slate-700 font-black text-sky-600 dark:text-sky-400 text-sm">WORKSPACE</div>
            <div className="px-8 py-3 text-sky-400 dark:text-sky-600 font-bold opacity-60 text-sm">PYTHON VIEW</div>
          </div>
          <div className="flex-1 min-h-[400px]">
             <BlocklyComponent 
               availableBlocks={currentLevel.availableBlocks}
               onCodeChange={setUserCode}
               isDarkMode={isDarkMode}
             />
          </div>
           {/* Footer Status */}
          <div className="bg-white dark:bg-slate-800 p-3 px-6 flex justify-between items-center border-t-2 border-sky-100 dark:border-slate-700 shrink-0">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${gameStatus === 'running' ? 'bg-orange-400 animate-ping' : 'bg-green-400'}`}></div>
              <span className="text-[10px] font-black text-sky-700 dark:text-sky-300 tracking-wider uppercase">
                System {gameStatus === 'running' ? 'Active' : 'Ready'}
              </span>
            </div>
            <div className="text-[10px] font-bold text-sky-300 dark:text-sky-500 uppercase tracking-widest">
              MISSION IN PROGRESS
            </div>
          </div>
        </section>
      </main>

      {/* Footer / Status Bar */}
      <footer className="bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 px-6 py-2 flex items-center justify-between text-[11px] text-gray-400 font-medium shrink-0">
        <div>Dibuat untuk pembelajaran logika dasar pemrograman</div>
        <div className="flex gap-4 items-center">
          <span>{unlockedLevels.length}/{LEVELS.length} Level Terbuka</span>
          <button 
            onClick={toggleDevMode}
            className={`px-2 py-0.5 rounded font-black text-[9px] border transition-colors ${
              isDevMode 
                ? 'bg-orange-500 border-orange-600 text-white' 
                : 'bg-gray-100 dark:bg-slate-700 border-gray-200 dark:border-slate-600 text-gray-400'
            }`}
          >
            DEV
          </button>
        </div>
      </footer>

      {showDevModal && (
        <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-2xl max-w-sm w-full border-4 border-orange-400"
          >
            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 uppercase tracking-wider">Developer Access</h3>
            <form onSubmit={handleDevAuth}>
              <input 
                autoFocus
                type="password" 
                placeholder="Enter Password..."
                value={devPassword}
                onChange={(e) => setDevPassword(e.target.value)}
                className="w-full p-4 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-bold mb-4 focus:outline-none focus:border-orange-500"
              />
              <div className="flex gap-2">
                <button 
                  type="button"
                  onClick={() => setShowDevModal(false)}
                  className="flex-1 py-3 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold rounded-xl"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-orange-500 text-white font-bold rounded-xl shadow-[0_4px_0_#c2410c] active:translate-y-1 active:shadow-none transition-all"
                >
                  OK
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {showCertificate && (
        <Certificate 
          playerName={playerName} 
          setPlayerName={setPlayerName} 
          onClose={() => {
            setShowCertificate(false);
            if (currentLevelIndex === LEVELS.length - 1) {
              setShowCredits(true);
            }
          }} 
        />
      )}

      {showCredits && (
        <Credits 
          playerName={playerName}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}


