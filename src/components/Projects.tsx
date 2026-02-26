import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { ChevronRight, Check, X, Maximize2, ArrowRight, Layers } from 'lucide-react';

/* 
  DATOS DE PROYECTOS (Actualizados con la data del usuario)
*/
const projectData: Project[] = [
  {
    id: 'celyn',
    title: 'Celyn Nails',
    category: 'Visual Identity & Content',
    description: 'Rediseño completo del estilo visual. Se definió una nueva paleta de color y se conservó la tipografía original para mantener la esencia de la marca. Además, se creó contenido más limpio, profesional y estético.',
    deliverables: [
      'Definición de nueva paleta de color',
      'Conservación de tipografía original',
      'Creación de contenido limpio y estético'
    ],
    mainImage: 'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828176/4_lszuib.png',
    beforeImage: 'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828177/3_fnoevs.png',
    afterImage: 'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828176/4_lszuib.png',
    gallery: [
      'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828647/IMG_1549_f05wev.jpg',
      'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828647/IMG_1548_yufbot.jpg',
      'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828646/IMG_1546_oodlhd.jpg',
      'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828646/IMG_1550_mib1zk.jpg'
    ]
  },
  {
    id: 'mexiem',
    title: 'Mexiem MX Barbacoa',
    category: 'Branding Completo',
    description: 'Desarrollo de marca gastronómica desde cero para un negocio familiar con enfoque en tradición y una fuerte identidad norteña. Logramos fusionar lo rústico con lo moderno.',
    deliverables: [
      'Naming & Logo',
      'Identidad visual',
      'Contenido para Facebook',
      'Menú digital',
      'Lanzamiento digital'
    ],
    mainImage: 'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828179/10_ocdkgd.png',
    gallery: [
      'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828180/12_s4gnca.png',
      'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828177/2_opknum.png',
      'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828176/1_vqveok.png',
      'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828178/11_btjc76.png'
    ]
  },
  {
    id: 'wild',
    title: 'Wild Estética Canina',
    category: 'Rebranding & Social',
    description: 'Rebranding, paleta visual y contenido dinámico. Creamos una identidad vibrante y amigable que conecta emocionalmente con los dueños de mascotas, resaltando el cuidado y la diversión.',
    deliverables: [
      'Desarrollo de paleta de colores vibrante',
      'Sesiones de fotos con mascotas',
      'Estrategia de contenido educativo'
    ],
    mainImage: 'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765829944/Copia_de_MOCKUPS_ubrqjl.png',
    beforeImage: 'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828179/6_bdrgwh.png',
    afterImage: 'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765829944/Copia_de_MOCKUPS_ubrqjl.png',
    gallery: [
      'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765830116/7_gxd4k0.png',
      'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828178/8_h6kp05.png',
      'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765828180/9_j2wzmk.png',
      'https://res.cloudinary.com/dsiqcrusr/image/upload/v1765829802/MOCKUPS_zs7a8b.png'
    ]
  }
];

/* --- COMPONENTES --- */

const ProjectModal: React.FC<{ project: Project; onClose: () => void; isDark: boolean }> = ({ project, onClose, isDark }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={`absolute inset-0 backdrop-blur-md transition-opacity duration-300 ${isDark ? 'bg-black/90' : 'bg-white/90'}`}
        onClick={onClose}
      />

      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className={`relative w-full max-w-6xl h-full md:h-[90vh] md:rounded-3xl shadow-2xl overflow-hidden flex flex-col z-10 border ${isDark ? 'bg-dark-bg border-white/10' : 'bg-white border-black/10'}`}
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className={`absolute top-6 right-6 z-50 p-2 rounded-full transition-all duration-300 transform hover:rotate-90 ${isDark ? 'bg-white/10 text-white hover:bg-neon-pink' : 'bg-black/10 text-black hover:bg-neon-pink hover:text-white'}`}
        >
          <X size={24} />
        </button>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="relative h-[40vh] md:h-[50vh] w-full group">
            <img 
              src={project.afterImage || project.mainImage} 
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
            />
            <div className={`absolute inset-0 bg-gradient-to-t flex flex-col justify-end p-8 md:p-12 ${isDark ? 'from-dark-bg via-dark-bg/40 to-transparent' : 'from-white via-white/40 to-transparent'}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="inline-block bg-neon-pink text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4 shadow-lg">
                  {project.category}
                </span>
                <h2 className={`text-4xl md:text-6xl lg:text-7xl font-serif italic leading-none ${isDark ? 'text-white' : 'text-black'}`}>
                  {project.title}
                </h2>
              </motion.div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto p-6 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-4 space-y-8">
                <div className="lg:sticky lg:top-8 space-y-8">
                  <div>
                    <h3 className="font-bold text-neon-blue uppercase tracking-widest text-sm mb-3 flex items-center gap-2">
                      <Layers size={16} /> El Desafío
                    </h3>
                    <p className={`font-light text-lg leading-relaxed italic ${isDark ? 'text-white/70' : 'text-black/70'}`}>
                      {project.description}
                    </p>
                  </div>

                  <div className={`p-6 rounded-2xl border transition-colors duration-500 ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
                    <h3 className={`font-bold uppercase tracking-widest text-sm mb-4 border-b pb-3 ${isDark ? 'text-neon-pink border-white/10' : 'text-neon-pink border-black/10'}`}>
                      Entregables Clave
                    </h3>
                    <ul className="space-y-3">
                      {project.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start text-sm group">
                          <span className="bg-neon-pink/20 text-neon-pink rounded-full p-1 mr-3 group-hover:bg-neon-pink group-hover:text-white transition-colors duration-300">
                             <Check size={12} />
                          </span>
                          <span className={`mt-0.5 ${isDark ? 'text-white/80' : 'text-black/80'}`}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <h3 className={`font-serif italic text-2xl mb-6 flex items-center gap-2 border-b pb-2 ${isDark ? 'text-white border-white/10' : 'text-black border-black/10'}`}>
                  <Maximize2 size={20} className="text-neon-blue" /> Galería Visual
                </h3>
                
                {project.gallery && project.gallery.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {project.gallery.map((imgUrl, index) => (
                      <motion.div 
                        key={index} 
                        whileHover={{ scale: 1.02 }}
                        className="relative rounded-xl overflow-hidden shadow-sm group"
                      >
                        <img 
                          src={imgUrl} 
                          alt={`Detalle ${project.title} ${index + 1}`}
                          className="w-full aspect-[4/3] object-cover"
                          loading="lazy" 
                        />
                        <div className="absolute inset-0 bg-neon-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <p className="text-white/40 italic">Galería en construcción.</p>
                )}

                {project.beforeImage && (
                    <div className={`rounded-2xl p-6 text-center shadow-inner border ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
                      <p className="text-neon-pink font-serif italic text-xl mb-4">Transformación Antes / Ahora</p>
                      <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <span className={`block text-xs uppercase tracking-widest ${isDark ? 'text-white/40' : 'text-black/40'}`}>Antes</span>
                            <img src={project.beforeImage} className="rounded-lg shadow-sm w-full h-auto" alt="Antes" />
                          </div>
                          <div className="space-y-2">
                            <span className="block text-xs uppercase tracking-widest text-neon-blue font-bold">Ahora</span>
                            <img src={project.afterImage} className="rounded-lg shadow-md w-full h-auto" alt="Ahora" />
                          </div>
                      </div>
                    </div>
                )}
              </div>
            </div>
          </div>
          
          <div className={`p-8 text-center mt-12 border-t ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
            <button 
               onClick={onClose}
               className="text-neon-pink hover:text-neon-blue font-bold text-sm uppercase tracking-widest transition-colors"
            >
              Cerrar Proyecto
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ProjectCard: React.FC<{ project: Project; onOpen: (p: Project) => void; isDark: boolean }> = ({ project, onOpen, isDark }) => {
  const [showBefore, setShowBefore] = useState(false);
  const hasComparison = !!project.beforeImage && !!project.afterImage;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.03 }}
      className={`rounded-2xl overflow-hidden border transition-all duration-500 flex flex-col h-full group ${isDark ? 'bg-dark-surface border-white/5 hover:border-neon-pink/30 hover:shadow-[0_0_30px_rgba(255,43,214,0.15)]' : 'bg-white border-black/5 hover:border-neon-pink/30 shadow-lg hover:shadow-[0_0_30px_rgba(255,43,214,0.1)]'}`}
    >
      <div 
        className="relative aspect-[4/3] overflow-hidden bg-white/5 cursor-pointer"
        onClick={() => onOpen(project)}
      >
        {hasComparison ? (
          <>
            <img 
              src={showBefore ? project.beforeImage : project.afterImage} 
              alt={`${project.title} ${showBefore ? 'Antes' : 'Ahora'}`}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
            <div className="absolute top-4 right-4 flex bg-black/80 backdrop-blur rounded-full p-1 shadow-md z-30" onClick={(e) => e.stopPropagation()}>
              <button 
                onClick={() => setShowBefore(true)}
                className={`px-3 py-1 text-[10px] font-bold rounded-full transition-colors ${showBefore ? 'bg-neon-pink text-white' : 'text-white/60 hover:bg-white/10'}`}
              >
                ANTES
              </button>
              <button 
                onClick={() => setShowBefore(false)}
                className={`px-3 py-1 text-[10px] font-bold rounded-full transition-colors ${!showBefore ? 'bg-neon-pink text-white' : 'text-white/60 hover:bg-white/10'}`}
              >
                AHORA
              </button>
            </div>
          </>
        ) : (
          <img 
            src={project.mainImage} 
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}
        
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center z-10">
           <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
              <span className="bg-white text-black px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg flex items-center gap-2 hover:bg-neon-pink hover:text-white transition-colors">
                Ver Detalles <Maximize2 size={14} />
              </span>
           </div>
        </div>

        <div className="absolute top-4 left-4 pointer-events-none z-20">
          <span className="bg-neon-blue text-white text-[10px] tracking-widest px-3 py-1 uppercase font-bold rounded shadow-sm">
            {project.category}
          </span>
        </div>
      </div>

      <div className="p-8 flex flex-col flex-1 relative">
        <h3 className={`text-2xl font-serif italic mb-3 transition-colors cursor-pointer group-hover:text-neon-pink ${isDark ? 'text-white' : 'text-black'}`} onClick={() => onOpen(project)}>
          {project.title}
        </h3>
        <p className={`font-light mb-6 leading-relaxed text-sm line-clamp-3 italic ${isDark ? 'text-white/60' : 'text-black/60'}`}>
          {project.description}
        </p>
        
        <div className={`mt-auto pt-6 border-t flex justify-between items-center ${isDark ? 'border-white/10' : 'border-black/10'}`}>
          <button 
            onClick={() => onOpen(project)}
            className="text-neon-blue font-bold text-xs tracking-widest uppercase flex items-center hover:text-neon-pink transition-colors group/btn"
          >
            Explorar Proyecto <ArrowRight size={14} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const Projects: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className={`py-32 relative transition-colors duration-500 ${isDark ? 'bg-dark-bg' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b pb-10 transition-colors duration-500 ${isDark ? 'border-white/10' : 'border-black/10'}">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.5em] text-neon-pink mb-4">Portafolio</h2>
            <h3 className={`text-5xl md:text-7xl font-serif italic transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>
              Proyectos <span className="font-sans not-italic font-bold text-neon-blue">Destacados</span>
            </h3>
            <p className={`mt-6 font-light max-w-xl italic text-lg ${isDark ? 'text-white/40' : 'text-black/40'}`}>
              Cada marca comienza con un concepto claro. Aquí algunos proyectos donde convertimos ideas en identidad.
            </p>
          </div>
          <div className="hidden md:block">
            <span className="flex items-center text-neon-pink font-bold text-sm uppercase tracking-widest cursor-pointer hover:text-neon-blue transition-colors">
               Descubre más <ChevronRight size={16} className="ml-1" />
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projectData.map(project => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onOpen={setSelectedProject}
              isDark={isDark}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
            isDark={isDark}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
