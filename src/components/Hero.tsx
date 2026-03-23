import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center px-8 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1518605368461-1ee7c5320673?auto=format&fit=crop&q=80" 
          alt="Football Stadium" 
          className="w-full h-full object-cover opacity-30 mix-blend-luminosity" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1128]/80 via-[#050505]/90 to-[#050505]"></div>
      </div>
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#FF2D55] via-transparent to-transparent blur-3xl"></div>
      
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-cinzel text-5xl md:text-7xl lg:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-[#C5A059] mb-6 leading-tight drop-shadow-2xl"
        >
          TOTAL FOOTBALL<br />REIMAGINED
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-cormorant text-xl md:text-3xl text-gray-300 mb-10 italic max-w-3xl mx-auto drop-shadow-md"
        >
          A premier, modern, and comprehensive football education platform rooted in European excellence and tactical sophistication.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <a href="#signup" className="px-8 py-4 bg-[#FF2D55] hover:bg-[#d41b3f] text-white font-montserrat font-bold tracking-widest text-sm transition-all uppercase border border-[#FF2D55] text-center shadow-[0_0_20px_rgba(255,45,85,0.3)] hover:shadow-[0_0_30px_rgba(255,45,85,0.5)]">
            Join The Academy
          </a>
          <a href="#about" className="px-8 py-4 bg-transparent hover:bg-[#C5A059]/10 text-[#C5A059] font-montserrat font-bold tracking-widest text-sm transition-all uppercase border border-[#C5A059] text-center">
            Discover Our Vision
          </a>
        </motion.div>
      </div>
    </section>
  );
}
