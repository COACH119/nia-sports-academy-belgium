import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-24 px-8 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C5A059]/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-cinzel text-4xl md:text-5xl font-bold text-[#C5A059] mb-6">The Brussels Standard</h2>
          <div className="w-16 h-1 bg-[#FF2D55] mb-8"></div>
          
          <p className="font-montserrat text-gray-300 leading-relaxed mb-6 text-lg">
            Established in 2020 in the heart of Europe, <strong className="text-white">NIA Sports Academy</strong> is a premier football education platform. We bridge the gap between amateur passion and professional excellence.
          </p>
          <p className="font-montserrat text-gray-300 leading-relaxed mb-8 text-lg">
            Rooted in the Total Football philosophy, our curriculum is designed to forge elite coaches and players who understand the game at a molecular level. Positional fluidity, tactical intelligence, and technical mastery are not just taught; they are ingrained.
          </p>
          
          <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
            <div>
              <h4 className="font-cinzel text-2xl text-white font-bold mb-2">2020</h4>
              <p className="font-montserrat text-sm text-[#C5A059] uppercase tracking-wider">Established</p>
            </div>
            <div>
              <h4 className="font-cinzel text-2xl text-white font-bold mb-2">Elite</h4>
              <p className="font-montserrat text-sm text-[#C5A059] uppercase tracking-wider">Standard</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-[500px] rounded-2xl overflow-hidden border border-[#C5A059]/30 shadow-2xl shadow-[#FF2D55]/10 group"
        >
          <img 
            src="https://images.unsplash.com/photo-1551280857-2b9bbe5240f5?auto=format&fit=crop&q=80" 
            alt="Football Tactics" 
            className="w-full h-full object-cover mix-blend-luminosity opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"></div>
          <div className="absolute bottom-8 left-8 right-8">
            <p className="font-cormorant text-2xl text-white italic">"The brain moving faster than the ball."</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
