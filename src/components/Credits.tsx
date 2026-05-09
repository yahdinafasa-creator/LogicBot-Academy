import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCcw, Github, Award, Heart, Code2, Rocket } from 'lucide-react';

interface CreditsProps {
  onRestart: () => void;
  playerName: string;
}

export const Credits: React.FC<CreditsProps> = ({ onRestart, playerName }) => {
  return (
    <div className="fixed inset-0 z-[120] bg-slate-900 flex flex-col items-center p-4 md:p-8 overflow-y-auto">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-blue-500 rounded-full blur-3xl opacity-20"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-purple-500 rounded-full blur-3xl opacity-20"
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full text-center relative z-10 my-auto py-8"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block mb-8 bg-yellow-400 p-6 rounded-[2.5rem] shadow-2xl relative"
        >
          <Award className="w-20 h-20 text-white" />
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="absolute -top-2 -right-2 bg-blue-500 text-white p-2 rounded-full border-4 border-slate-900"
          >
            <Rocket size={20} />
          </motion.div>
        </motion.div>

        <h1 className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tighter">
          MISI SELESAI!
        </h1>
        
        <p className="text-xl text-blue-300 font-bold mb-12 uppercase tracking-[0.2em]">
          Hebat sekali, {playerName || 'Pahlawan Logic'}!
        </p>

        <div className="space-y-12 mb-16">
          <div className="space-y-2">
            <p className="text-slate-400 font-black text-sm uppercase tracking-widest">Mastermind Developer</p>
            <h2 className="text-4xl font-black text-white group cursor-default">
              yhdnfs
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            <div className="space-y-1">
              <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">Built with</p>
              <div className="flex items-center gap-2 text-sky-400 font-black">
                 <Code2 size={16} /> <span>REACT + VITE</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">UI Engine</p>
              <div className="flex items-center gap-2 text-purple-400 font-black">
                 <span>TAILWIND CSS</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">Animations</p>
              <div className="flex items-center gap-2 text-pink-400 font-black">
                 <span>MOTION</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button 
            onClick={onRestart}
            className="group relative w-full md:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl transition-all shadow-[0_8px_0_#1e40af] active:translate-y-1 active:shadow-none overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-3 uppercase tracking-widest">
              Kembali ke Level 1 <RefreshCcw className="group-hover:rotate-180 transition-transform duration-500" size={20} />
            </span>
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-blue-400 to-transparent opacity-0 group-hover:opacity-20 transform -translate-x-full group-hover:translate-x-full transition-all duration-700"
            />
          </button>
        </div>

        <p className="mt-16 text-slate-500 font-medium flex items-center justify-center gap-2">
          Dibuat dengan <Heart className="text-pink-500 fill-pink-500 animate-pulse" size={14} /> untuk pendidikan Indonesia
        </p>
      </motion.div>
    </div>
  );
};
