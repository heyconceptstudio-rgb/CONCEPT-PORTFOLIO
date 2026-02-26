/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Photography from './components/Photography';
import Projects from './components/Projects';
import Reels from './components/Reels';
import { 
  Sun, 
  Moon, 
  Mail, 
  Phone, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  ArrowRight, 
  X,
  Camera,
  Video,
  Layers,
  Zap,
  Palette,
  ExternalLink
} from 'lucide-react';

// --- Types ---

// --- Data ---

const SERVICES = [
  { title: "Branding", icon: <Palette className="w-8 h-8" />, desc: "Identidad visual que cuenta una historia única." },
  { title: "Rebranding", icon: <Layers className="w-8 h-8" />, desc: "Evolución estratégica para marcas establecidas." },
  { title: "Gestión de Redes", icon: <Zap className="w-8 h-8" />, desc: "Contenido que conecta y genera comunidad." },
  { title: "Producción Audiovisual", icon: <Video className="w-8 h-8" />, desc: "Video y fotografía de alto impacto visual." },
  { title: "Dirección Creativa", icon: <Camera className="w-8 h-8" />, desc: "Visión artística para proyectos integrales." },
];

// --- Components ---

// --- Constants ---
const LOGO_URL = "https://res.cloudinary.com/daodpqxe4/image/upload/v1772083990/2_buhr3p.png";
const ISOTYPE_URL = "https://res.cloudinary.com/daodpqxe4/image/upload/v1772083900/4_te1dxk.png";

const Navbar = ({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-transparent">
      <div className="flex items-center gap-2">
        <img 
          src={LOGO_URL} 
          alt="Concept Logo" 
          className={`h-8 md:h-10 w-auto object-contain transition-all duration-500 ${isDark ? 'brightness-100' : 'brightness-0'}`}
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="flex items-center gap-6">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-white/10 dark:hover:bg-white/10 transition-colors"
          aria-label="Toggle Theme"
        >
          {isDark ? <Sun className="w-5 h-5 text-neon-lime" /> : <Moon className="w-5 h-5 text-neon-blue" />}
        </button>
        <a href="#contact" className="hidden md:block text-sm font-semibold uppercase tracking-widest hover:text-neon-pink transition-colors dark:text-white text-dark-bg">
          Contacto
        </a>
      </div>
    </nav>
  );
};

export default function App() {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => setIsDark(!isDark);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 ${isDark ? 'bg-dark-bg text-white' : 'bg-white text-dark-bg'}`}>
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      {/* --- Hero Section --- */}
      <section className="relative min-h-[110vh] flex flex-col items-center justify-center text-center px-6 py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-pink/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] animate-pulse delay-700" />
          
          {/* Decorative Isotype */}
          <motion.img 
            src={ISOTYPE_URL}
            alt="Isotype Background"
            initial={{ opacity: 0, rotate: -20, scale: 0.5 }}
            animate={{ opacity: isDark ? 0.05 : 0.1, rotate: 0, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] max-w-[600px] pointer-events-none select-none transition-all duration-500 animate-float ${isDark ? '' : 'brightness-0 opacity-10'}`}
            referrerPolicy="no-referrer"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <motion.img 
            src={ISOTYPE_URL}
            alt="Concept Isotype"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className={`h-16 md:h-24 mx-auto mb-8 animate-float transition-all duration-500 ${isDark ? 'drop-shadow-[0_0_20px_rgba(255,43,214,0.6)]' : 'brightness-0'}`}
            referrerPolicy="no-referrer"
          />
          <h1 className={`text-6xl md:text-9xl font-serif italic tracking-tighter mb-8 leading-none transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>
            Todo empieza con un <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-pink via-neon-blue to-neon-lime animate-gradient-x font-sans not-italic font-bold">
              concepto.
            </span>
          </h1>
          <p className={`text-xl md:text-3xl max-w-3xl mx-auto mb-12 font-light italic transition-colors duration-500 ${isDark ? 'text-white/60' : 'text-black/60'}`}>
            Donde la estrategia se encuentra con la dirección creativa para elevar tu marca.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#projects" 
              className="btn-primary"
            >
              Ver Proyectos <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href="#contact" 
              className="btn-secondary"
            >
              Conecta con nosotros
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className={`w-6 h-10 border-2 rounded-full flex justify-center p-1 transition-colors duration-500 ${isDark ? 'border-white/20' : 'border-black/20'}`}>
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-2 bg-neon-lime rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* --- About Section (Minimalist Redesign) --- */}
      <section className="py-40 px-6 max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-bold uppercase tracking-[0.6em] text-neon-pink mb-12">Nuestra Esencia</h2>
          <p className={`text-4xl md:text-7xl font-serif italic mb-12 leading-tight tracking-tighter transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>
            Construimos conceptos que dan <span className="font-sans not-italic font-bold text-neon-blue">identidad</span>, dirección y propósito.
          </p>
          <div className={`w-24 h-px mx-auto mb-12 transition-colors duration-500 ${isDark ? 'bg-white/20' : 'bg-black/20'}`} />
          <p className={`text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed font-light italic transition-colors duration-500 ${isDark ? 'text-white/40' : 'text-black/40'}`}>
            Concept Creative Studio es un espacio donde la estrategia se encuentra con la estética. Creemos que detrás de cada gran marca hay personas increíbles con historias que merecen ser contadas con intención.
          </p>
        </motion.div>
      </section>

      {/* --- Projects Section --- */}
      <Projects isDark={isDark} />

      {/* --- Photography Section --- */}
      <Photography isDark={isDark} />

      {/* --- Reels Section --- */}
      <Reels isDark={isDark} />

      {/* --- Services Section --- */}
      <section className={`py-24 px-6 transition-colors duration-500 ${isDark ? 'bg-white/5' : 'bg-black/5'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-sm font-bold uppercase tracking-[0.6em] text-neon-pink mb-6">Expertise</h2>
            <h3 className={`text-5xl md:text-8xl font-serif italic transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>Nuestros <span className={`font-sans not-italic font-bold transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>Servicios</span></h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className={`p-10 rounded-3xl border transition-all duration-500 group ${isDark ? 'bg-dark-surface border-white/5 hover:border-neon-blue/30' : 'bg-white border-black/5 hover:border-neon-blue/30 shadow-lg'}`}
              >
                <div className={`mb-6 p-4 rounded-2xl inline-block transition-colors duration-300
                  ${i % 3 === 0 ? 'bg-neon-pink/10 text-neon-pink group-hover:bg-neon-pink group-hover:text-white' : 
                    i % 3 === 1 ? 'bg-neon-blue/10 text-neon-blue group-hover:bg-neon-blue group-hover:text-white' : 
                    'bg-neon-lime/10 text-neon-lime group-hover:bg-neon-lime group-hover:text-black'}`}>
                  {service.icon}
                </div>
                <h4 className={`text-2xl font-display font-bold mb-4 transition-colors duration-500 ${isDark ? 'text-white' : 'text-black'}`}>{service.title}</h4>
                <p className={`leading-relaxed transition-colors duration-500 ${isDark ? 'text-white/60' : 'text-black/60'}`}>{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-5xl mx-auto rounded-[3rem] overflow-hidden relative p-12 md:p-20 text-center">
          <div className={`absolute inset-0 blur-3xl -z-10 transition-all duration-500 ${isDark ? 'bg-gradient-to-br from-neon-pink/20 via-neon-blue/20 to-neon-lime/20' : 'bg-neon-pink/40'}`} />
          <div className={`absolute inset-0 backdrop-blur-xl -z-10 border rounded-[3rem] transition-all duration-500 ${isDark ? 'bg-dark-surface/80 border-white/10' : 'bg-neon-pink border-neon-pink'}`} />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-4xl md:text-7xl font-display font-bold mb-8 leading-tight tracking-tighter ${isDark ? 'text-white' : 'text-black'}`}>
              Todo empieza con un <span className={isDark ? 'text-neon-pink' : 'text-white'}>concepto</span>
            </h2>
            <p className={`text-xl mb-4 max-w-2xl mx-auto ${isDark ? 'text-white/70' : 'text-black/80'}`}>
              Cuéntanos qué estás buscando, construyamos algo que conecte.
            </p>
            <p className={`text-2xl font-display font-bold mb-12 italic tracking-widest ${isDark ? 'text-neon-blue' : 'text-white'}`}>
              THIS IS CONCEPT.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <a 
                href="mailto:hey.conceptstudio@gmail.com?subject=Quiero crear algo con Concept&body=Hola Concept Creative Studio,%0D%0A%0D%0AEstoy interesado/a en desarrollar un proyecto con ustedes. Me gustaría recibir información sobre sus servicios y contarles qué tengo en mente.%0D%0A%0D%0AGracias."
                className={`w-full md:w-auto px-10 py-4 backdrop-blur-md border font-medium rounded-full flex items-center justify-center gap-3 transition-all duration-500 group ${isDark ? 'bg-white/5 border-white/10 text-white hover:bg-white hover:text-black' : 'bg-black/10 border-black/10 text-black hover:bg-black hover:text-white'}`}
              >
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" /> CORREO
              </a>
              <a 
                href="https://wa.me/528333665876?text=Hola%20Concept%20👋%20Todo%20empieza%20con%20un%20concepto…%20y%20quiero%20crear%20el%20mío.%20Me%20gustaría%20saber%20más%20sobre%20sus%20servicios%20y%20cómo%20pueden%20ayudarme%20con%20mi%20proyecto"
                target="_blank"
                rel="noreferrer"
                className={`w-full md:w-auto px-10 py-4 backdrop-blur-md border font-medium rounded-full flex items-center justify-center gap-3 transition-all duration-500 group ${isDark ? 'bg-white/5 border-white/10 text-white hover:bg-[#25D366] hover:border-[#25D366]' : 'bg-black/10 border-black/10 text-black hover:bg-[#25D366] hover:border-[#25D366] hover:text-white'}`}
              >
                <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" /> WHATSAPP
              </a>
              <a 
                href="tel:+528331725338"
                className={`w-full md:w-auto px-10 py-4 backdrop-blur-md border font-medium rounded-full flex items-center justify-center gap-3 transition-all duration-500 group ${isDark ? 'bg-white/5 border-white/10 text-white hover:border-neon-blue hover:text-neon-blue' : 'bg-black/10 border-black/10 text-black hover:border-black hover:bg-black hover:text-white'}`}
              >
                <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" /> LLAMADA
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className={`py-20 px-6 border-t transition-colors duration-500 ${isDark ? 'border-white/5 bg-dark-bg' : 'border-black/5 bg-white'}`}>
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          {/* Logo & Isotype Combo */}
          <div className="mb-12 flex flex-col items-center">
            <motion.img 
              src={ISOTYPE_URL} 
              alt="Concept Isotype Footer" 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`h-16 mb-6 transition-all duration-500 ${isDark ? 'drop-shadow-[0_0_15px_rgba(255,43,214,0.3)]' : 'brightness-0'}`} 
              referrerPolicy="no-referrer"
            />
            <img 
              src={LOGO_URL} 
              alt="Concept Logo Footer" 
              className={`h-8 mb-4 transition-all duration-500 ${isDark ? '' : 'brightness-0'}`} 
              referrerPolicy="no-referrer"
            />
            <p className={`text-lg font-serif italic tracking-tight transition-colors duration-500 ${isDark ? 'text-white/60' : 'text-black/60'}`}>
              “Todo empieza con un concepto.”
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-8 mb-16">
            <a 
              href="https://www.instagram.com/hey.conceptstudio?igsh=MTZwZjljOGczcGZkaQ==" 
              target="_blank" 
              rel="noreferrer"
              className={`group flex flex-col items-center gap-2 transition-all`}
            >
              <div className={`p-4 rounded-full transition-all duration-300 ${isDark ? 'bg-white/5 group-hover:bg-neon-pink group-hover:text-white' : 'bg-black/5 group-hover:bg-neon-pink group-hover:text-white'}`}>
                <Instagram className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity duration-300">Instagram</span>
            </a>
            <a 
              href="https://www.facebook.com/share/1AppezVVsg/?mibextid=wwXIfr" 
              target="_blank" 
              rel="noreferrer"
              className={`group flex flex-col items-center gap-2 transition-all`}
            >
              <div className={`p-4 rounded-full transition-all duration-300 ${isDark ? 'bg-white/5 group-hover:bg-neon-blue group-hover:text-white' : 'bg-black/5 group-hover:bg-neon-blue group-hover:text-white'}`}>
                <Facebook className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity duration-300">Facebook</span>
            </a>
          </div>

          {/* Divider */}
          <div className={`w-full h-px mb-12 transition-colors duration-500 ${isDark ? 'bg-white/5' : 'bg-black/5'}`} />

          {/* Copyright & Info */}
          <div className="flex flex-col items-center gap-4">
            <div className={`flex flex-wrap justify-center gap-x-8 gap-y-2 text-[10px] font-bold uppercase tracking-[0.2em] ${isDark ? 'text-white/30' : 'text-black/30'}`}>
              <a href="#" className="hover:text-neon-pink transition-colors">Aviso de Privacidad</a>
              <a href="#" className="hover:text-neon-blue transition-colors">Términos y Condiciones</a>
              <a href="#projects" className="hover:text-neon-lime transition-colors">Portafolio</a>
            </div>
            <div className={`text-xs font-light tracking-widest transition-colors duration-500 ${isDark ? 'text-white/20' : 'text-black/20'}`}>
              © {new Date().getFullYear()} CONCEPT CREATIVE STUDIO. TODOS LOS DERECHOS RESERVADOS.
            </div>
            <div className={`mt-4 text-[9px] font-bold tracking-[0.5em] ${isDark ? 'text-neon-pink/40' : 'text-neon-pink/60'}`}>
              THIS IS CONCEPT.
            </div>
          </div>
        </div>
      </footer>

      {/* --- Modals & Overlays --- */}
    </div>
  );
}
