import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, Maximize2, X } from 'lucide-react';

interface ReelItem {
  id: string;
  url: string;
  title: string;
  category: string;
}

const reelsData: ReelItem[] = [
  {
    id: '01',
    url: 'https://res.cloudinary.com/daodpqxe4/video/upload/v1772117466/ScreenRecording_02-26-2026_8-32-39_a.m._1_qv3oja.mov',
    title: 'Día del Estudiante x Degas Café',
    category: 'Event Coverage'
  },
  {
    id: '02',
    url: 'https://res.cloudinary.com/daodpqxe4/video/upload/v1772117541/ScreenRecording_02-26-2026_8-30-47_a.m._1_nvbvgb.mov',
    title: 'Degas Café',
    category: 'Brand Experience'
  },
  {
    id: '03',
    url: 'https://res.cloudinary.com/daodpqxe4/video/upload/v1772117557/ScreenRecording_02-26-2026_8-31-17_a.m._1_sutyzm.mov',
    title: 'Fortuna Café',
    category: 'Product Showcase'
  }
];

const ReelCard: React.FC<{ reel: ReelItem; isDark: boolean; onExpand: (reel: ReelItem) => void }> = ({ reel, isDark, onExpand }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative group rounded-2xl overflow-hidden border transition-all duration-500 aspect-[9/16] ${isDark ? 'bg-dark-surface border-white/5 hover:border-neon-pink/30' : 'bg-white border-black/5 hover:border-neon-pink/30 shadow-lg'}`}
    >
      <video
        ref={videoRef}
        src={reel.url}
        loop
        muted={isMuted}
        playsInline
        className="w-full h-full object-cover"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

      {/* Controls Overlay */}
      <div className="absolute inset-0 flex flex-col justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex justify-end gap-2">
          <button 
            onClick={toggleMute}
            className="p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-neon-pink transition-colors"
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <button 
            onClick={() => onExpand(reel)}
            className="p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-neon-blue transition-colors"
          >
            <Maximize2 size={18} />
          </button>
        </div>

        <div className="flex items-end justify-between">
          <div className="flex-1">
            <span className="text-neon-pink text-[10px] font-bold uppercase tracking-widest mb-1 block">
              {reel.category}
            </span>
            <h4 className="text-white text-xl font-serif italic leading-tight">
              {reel.title}
            </h4>
          </div>
          <button 
            onClick={togglePlay}
            className="p-4 bg-white text-black rounded-full hover:bg-neon-lime transition-all transform hover:scale-110 shadow-xl"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>
        </div>
      </div>

      {/* Static Info (Visible when not hovering) */}
      <div className="absolute bottom-6 left-6 group-hover:opacity-0 transition-opacity duration-300">
        <span className="text-neon-pink text-[10px] font-bold uppercase tracking-widest mb-1 block">
          {reel.category}
        </span>
        <h4 className="text-white text-xl font-serif italic leading-tight">
          {reel.title}
        </h4>
      </div>
    </motion.div>
  );
};

const Reels: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const [expandedReel, setExpandedReel] = useState<ReelItem | null>(null);

  return (
    <section id="reels" className={`py-32 relative transition-colors duration-500 ${isDark ? 'bg-dark-bg' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`flex flex-col md:flex-row justify-between items-end mb-20 border-b pb-10 transition-colors duration-500 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.5em] text-neon-blue mb-4">Motion Content</h2>
            <h3 className={`text-5xl md:text-7xl font-serif italic transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>
              Creative <span className="font-sans not-italic font-bold text-neon-pink">Reels</span>
            </h3>
            <p className={`mt-6 font-light max-w-xl italic text-lg ${isDark ? 'text-white/40' : 'text-black/40'}`}>
              Capturando la esencia de cada marca a través del movimiento y la narrativa visual.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reelsData.map(reel => (
            <ReelCard 
              key={reel.id} 
              reel={reel} 
              isDark={isDark} 
              onExpand={setExpandedReel}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Player Modal */}
      <AnimatePresence>
        {expandedReel && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 md:p-10"
          >
            <button 
              onClick={() => setExpandedReel(null)}
              className="absolute top-10 right-10 z-[160] p-4 text-white/50 hover:text-white transition-colors"
            >
              <X size={40} />
            </button>

            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative h-full aspect-[9/16] max-w-full rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.2)]"
            >
              <video 
                src={expandedReel.url} 
                autoPlay 
                loop 
                controls 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Reels;
