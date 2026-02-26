import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Camera } from 'lucide-react';

export interface PhotoItem {
  id: string;
  url: string;
  category: string;
  alt: string;
}

const photos: PhotoItem[] = [
  { id: '01', url: 'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765824025/IMG_9373_djwwbl.jpg', category: 'all', alt: 'Ecos Urbanos' },
  { id: '02', url: 'https://res.cloudinary.com/daodpqxe4/image/upload/v1765819725/beb%C3%A9_1_tnrxz6.jpg', category: 'all', alt: 'Primer Aliento' },
  { id: '03', url: 'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765822615/IMG_0197_rvj3xc.jpg', category: 'all', alt: 'Geometría de Luz' },
  { id: '04', url: 'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765824018/DSCF2674_biw5md.jpg', category: 'all', alt: 'Instinto Natural' },
  { id: '05', url: 'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765822620/IMG_0373_m8qtrs.jpg', category: 'all', alt: 'Refugios de Autor' },
];

const Photography: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);
  const [isPeeking, setIsPeeking] = useState(false);
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (selectedPhoto) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedPhoto]);

  const handlePointerDown = (photo: PhotoItem) => {
    pressTimer.current = setTimeout(() => {
      setIsPeeking(true);
      setSelectedPhoto(photo);
    }, 200);
  };

  const handlePointerUpOrLeave = () => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
    if (isPeeking) {
      setIsPeeking(false);
      setSelectedPhoto(null);
    }
  };

  const handleClick = (photo: PhotoItem) => {
    if (!isPeeking) {
      setSelectedPhoto(photo);
    }
  };

  return (
    <div className={`py-40 min-h-screen relative overflow-hidden transition-colors duration-500 ${isDark ? 'bg-dark-bg' : 'bg-white'}`}>
      {/* Editorial Background Elements */}
      <div className={`absolute top-0 right-0 p-10 opacity-5 pointer-events-none transition-all duration-500 ${isDark ? '' : 'brightness-0'}`}>
        <span className="text-[20vw] font-serif italic leading-none select-none">Concept</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Editorial Header */}
        <div className={`flex flex-col md:flex-row items-baseline justify-between mb-32 border-b pb-10 transition-colors duration-500 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-6xl md:text-9xl font-serif italic tracking-tighter transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>
              Visual <span className="font-sans not-italic font-bold text-neon-pink">Stories</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-right mt-6 md:mt-0"
          >
            <p className="text-sm font-bold uppercase tracking-[0.6em] text-neon-blue mb-2">Editorial Selection</p>
            <p className={`font-light max-w-xs ml-auto italic transition-colors duration-500 ${isDark ? 'text-white/40' : 'text-black/40'}`}>
              Cinco momentos que definen nuestra visión creativa.
            </p>
          </motion.div>
        </div>

        {/* Editorial Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          {/* Photo 1: Large Vertical - Left */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8 group relative cursor-pointer"
            onPointerDown={() => handlePointerDown(photos[0])}
            onPointerUp={handlePointerUpOrLeave}
            onPointerLeave={handlePointerUpOrLeave}
            onClick={() => handleClick(photos[0])}
          >
            <div className="relative overflow-hidden rounded-sm aspect-[16/10]">
              <img src={photos[0].url} alt={photos[0].alt} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className={`absolute inset-0 transition-colors duration-500 ${isDark ? 'bg-black/20 group-hover:bg-black/0' : 'bg-white/10 group-hover:bg-white/0'}`} />
            </div>
            <div className="mt-8 flex items-baseline gap-6">
              <span className="text-neon-pink font-serif italic text-4xl">01</span>
              <div>
                <span className={`font-display font-bold text-2xl uppercase tracking-[0.2em] transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>{photos[0].alt}</span>
                <p className={`text-xs uppercase tracking-widest mt-2 transition-colors duration-500 ${isDark ? 'text-white/30' : 'text-black/30'}`}>Urban Architecture Study</p>
              </div>
            </div>
          </motion.div>

          {/* Photo 2: Smaller Vertical - Right Offset */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-4 md:mt-32 group relative cursor-pointer"
            onPointerDown={() => handlePointerDown(photos[1])}
            onPointerUp={handlePointerUpOrLeave}
            onPointerLeave={handlePointerUpOrLeave}
            onClick={() => handleClick(photos[1])}
          >
            <div className="relative overflow-hidden rounded-sm aspect-[3/4]">
              <img src={photos[1].url} alt={photos[1].alt} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </div>
            <div className="mt-8">
              <span className="text-neon-blue font-serif italic text-3xl block mb-2">02</span>
              <span className={`font-display font-bold text-xl uppercase tracking-widest transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>{photos[1].alt}</span>
            </div>
          </motion.div>

          {/* Photo 3: Wide Horizontal - Full Width with Overlap Feel */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-12 group relative cursor-pointer md:my-20"
            onPointerDown={() => handlePointerDown(photos[2])}
            onPointerUp={handlePointerUpOrLeave}
            onPointerLeave={handlePointerUpOrLeave}
            onClick={() => handleClick(photos[2])}
          >
            <div className="relative overflow-hidden rounded-sm aspect-[21/9]">
              <img src={photos[2].url} alt={photos[2].alt} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </div>
            <div className="absolute -top-10 right-10 hidden md:block">
               <span className="text-neon-lime font-serif italic text-[120px] leading-none opacity-20">03</span>
            </div>
            <div className="mt-8 flex items-center justify-between border-t pt-8 transition-colors duration-500 border-white/10">
              <span className={`font-display font-bold text-3xl uppercase tracking-[0.3em] transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>{photos[2].alt}</span>
              <div className={`h-px flex-grow mx-12 transition-colors duration-500 ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />
              <span className={`text-xs uppercase tracking-[0.5em] transition-colors duration-500 ${isDark ? 'text-white/40' : 'text-black/40'}`}>Light Geometry</span>
            </div>
          </motion.div>

          {/* Photo 4 & 5: Asymmetric Pair */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-5 group relative cursor-pointer"
            onPointerDown={() => handlePointerDown(photos[3])}
            onPointerUp={handlePointerUpOrLeave}
            onPointerLeave={handlePointerUpOrLeave}
            onClick={() => handleClick(photos[3])}
          >
            <div className="relative overflow-hidden rounded-sm aspect-square">
              <img src={photos[3].url} alt={photos[3].alt} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </div>
            <div className="mt-8">
              <span className={`font-serif italic text-3xl mr-4 transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>04</span>
              <span className={`font-display font-bold text-xl uppercase tracking-widest transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>{photos[3].alt}</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-7 group relative cursor-pointer md:-mt-20"
            onPointerDown={() => handlePointerDown(photos[4])}
            onPointerUp={handlePointerUpOrLeave}
            onPointerLeave={handlePointerUpOrLeave}
            onClick={() => handleClick(photos[4])}
          >
            <div className="relative overflow-hidden rounded-sm aspect-[16/9]">
              <img src={photos[4].url} alt={photos[4].alt} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </div>
            <div className="mt-8 text-right">
              <span className={`font-display font-bold text-2xl uppercase tracking-[0.2em] transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>{photos[4].alt}</span>
              <span className={`font-serif italic text-3xl ml-6 transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>05</span>
              <p className={`text-xs uppercase tracking-widest mt-2 transition-colors duration-500 ${isDark ? 'text-white/30' : 'text-black/30'}`}>Interior Design Narrative</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-3xl"
            onClick={() => !isPeeking && setSelectedPhoto(null)}
          >
            <div className="relative max-w-[90vw] max-h-[90vh] w-full h-full flex items-center justify-center p-4">
               <motion.img 
                 initial={{ scale: 0.9, opacity: 0 }}
                 animate={{ scale: isPeeking ? 1.05 : 1, opacity: 1 }}
                 exit={{ scale: 0.9, opacity: 0 }}
                 src={selectedPhoto.url} 
                 alt={selectedPhoto.alt}
                 className="max-w-full max-h-full object-contain shadow-2xl"
                 draggable={false}
               />
               <div className="absolute bottom-10 left-0 right-0 text-center">
                  <span className="text-white font-serif italic text-3xl tracking-tighter">
                     {selectedPhoto.alt}
                  </span>
               </div>
               {!isPeeking && (
                 <button 
                   onClick={(e) => {
                     e.stopPropagation();
                     setSelectedPhoto(null);
                   }}
                   className="absolute top-10 right-10 p-4 text-white/50 hover:text-white transition-colors"
                 >
                   <X size={32} />
                 </button>
               )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Photography;
