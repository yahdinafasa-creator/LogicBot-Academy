import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { motion, AnimatePresence } from 'motion/react';
import { Download, X, Award, CheckCircle, Code2, ArrowRight } from 'lucide-react';

interface CertificateProps {
  playerName: string;
  setPlayerName: (name: string) => void;
  onClose: () => void;
}

export const Certificate: React.FC<CertificateProps> = ({ playerName, setPlayerName, onClose }) => {
  const certificateRef = useRef<HTMLDivElement>(null);
  const [localName, setLocalName] = useState('');

  const handleDownload = async () => {
    if (!certificateRef.current) return;
    
    // Temporarily hide buttons for capture
    const canvas = await html2canvas(certificateRef.current, {
      scale: 2,
      backgroundColor: '#ffffff',
      logging: false,
      useCORS: true
    });
    
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `LogicBot_Academy_Certificate_${playerName || 'Student'}.png`;
    link.href = dataUrl;
    link.click();
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (localName.trim().length > 2) {
      setPlayerName(localName.trim());
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-sky-900/60 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto flex flex-col items-center p-8 md:p-12 relative border-8 border-yellow-400"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="text-center mb-8 text-sky-900 dark:text-sky-100 italic">
          <Award className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-4xl font-black mb-2">Selamat!</h2>
          <p className="text-sky-600 dark:text-sky-400 font-bold not-italic">Kamu telah menguasai seluruh tantangan di LogicBot Academy.</p>
        </div>

        {!playerName ? (
          <form onSubmit={handleGenerate} className="w-full max-w-md bg-sky-50 dark:bg-slate-900 p-8 rounded-2xl border-2 border-sky-100 dark:border-slate-700 text-center">
            <h3 className="text-xl font-bold text-sky-900 dark:text-sky-100 mb-4 uppercase tracking-wider">Masukkan Nama Lengkapmu</h3>
            <input 
              type="text" 
              placeholder="Nama Kerenmu..."
              value={localName}
              onChange={(e) => setLocalName(e.target.value)}
              className="w-full p-4 rounded-xl border-2 border-sky-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sky-900 dark:text-sky-100 font-bold text-center focus:outline-none focus:border-blue-500 transition-colors mb-4"
              autoFocus
            />
            <p className="text-xs text-sky-400 mb-6 font-bold">Nama ini akan tercantum di piagam penghargaanmu.</p>
            
            <button
              type="submit"
              disabled={localName.trim().length < 3}
              className={`w-full py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
                localName.trim().length >= 3 
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-200 dark:shadow-none hover:bg-blue-600 border-b-4 border-blue-700 active:translate-y-1 active:border-none' 
                : 'bg-slate-300 dark:bg-slate-700 text-slate-400 cursor-not-allowed border-b-4 border-slate-400'
              }`}
            >
              Buat Piagam <ArrowRight size={20} />
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-center w-full">
            {/* The actual certificate to be captured */}
            <div 
              ref={certificateRef}
              className="w-full aspect-[1.414/1] bg-white border-[16px] border-double border-[#ca8a04] p-12 text-center flex flex-col items-center justify-center relative overflow-hidden"
              style={{ color: '#1e293b', backgroundColor: '#ffffff' }}
            >
                {/* Decorative background elements using hex for html2canvas compatibility */}
                <div className="absolute -top-20 -left-20 w-40 h-40 rounded-full opacity-50 blur-3xl" style={{ backgroundColor: '#e0f2fe' }}></div>
                <div className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full opacity-50 blur-3xl" style={{ backgroundColor: '#fef9c3' }}></div>
                
                <div className="border-4 border-[#e2e8f0] p-8 w-full h-full flex flex-col items-center justify-center">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 rounded-xl" style={{ backgroundColor: '#2563eb' }}>
                            <Code2 className="w-10 h-10 text-[#ffffff]" />
                        </div>
                        <h4 className="text-2xl font-black tracking-widest uppercase" style={{ color: '#1e293b' }}>LogicBot Academy</h4>
                    </div>

                    <h1 className="text-lg font-bold uppercase tracking-[0.3em] mb-8" style={{ color: '#64748b' }}>PIAGAM PENGHARGAAN</h1>
                    
                    <p className="text-base italic mb-4" style={{ color: '#475569' }}>Diberikan dengan bangga kepada:</p>
                    
                    <div className="w-full border-b-2 mb-8" style={{ borderColor: '#cbd5e1' }}>
                        <h2 className="text-5xl font-serif italic font-bold" style={{ color: '#0f172a' }}>{playerName}</h2>
                    </div>

                    <p className="max-w-md text-sm leading-relaxed font-medium" style={{ color: '#475569' }}>
                        Telah berhasil menyelesaikan 20 level pemrograman visual di Maze Code Explorer, 
                        menunjukkan kemampuan luar biasa dalam logika algoritma, perulangan, dan percabangan.
                    </p>

                    <div className="mt-12 flex items-center justify-between w-full px-12">
                        <div className="text-left">
                            <div className="w-32 border-b mb-2" style={{ borderColor: '#94a3b8' }}></div>
                            <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#94a3b8' }}>Kepala Sekolah Coding</p>
                        </div>
                        <div className="p-2 rounded-full border-2" style={{ backgroundColor: 'rgba(234, 179, 8, 0.1)', borderColor: 'rgba(234, 179, 8, 0.2)' }}>
                            <CheckCircle className="w-12 h-12" style={{ color: '#ca8a04' }} />
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#0f172a' }}>{new Date().toLocaleDateString('id-ID')}</p>
                            <div className="w-32 border-b mt-2 ml-auto" style={{ borderColor: '#94a3b8' }}></div>
                            <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#94a3b8' }}>Tanggal Lulus</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 flex gap-4">
                <button 
                  onClick={() => setPlayerName('')}
                  className="px-6 py-3 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-black rounded-xl hover:bg-slate-200 transition-all border-b-4 border-slate-300 dark:border-slate-800 active:translate-y-1 active:border-none uppercase text-sm"
                >
                  Ganti Nama
                </button>
                <button 
                  onClick={handleDownload}
                  className="px-8 py-3 bg-green-500 text-white font-black rounded-xl hover:bg-green-600 transition-all border-b-4 border-green-700 active:translate-y-1 active:border-none flex items-center gap-2 uppercase text-sm shadow-lg shadow-green-100 dark:shadow-none"
                >
                  <Download size={18} /> Unduh Piagam (.png)
                </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
