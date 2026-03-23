import { motion } from 'motion/react';
import { Brain, Move, Target, Users } from 'lucide-react';

const pillars = [
  {
    title: "Tactical Intelligence",
    description: "Every player understands the duties and movements of all 10 outfield positions. Focus on reading the game, anticipating transitions, and making high-speed decisions.",
    icon: Brain,
    image: "https://images.unsplash.com/photo-1574629810360-7efbb1925536?auto=format&fit=crop&q=80"
  },
  {
    title: "Positional Fluidity",
    description: "Seamless, rational positional interchange during the flow of the game. The platform must train the why and when of movement, not just the how.",
    icon: Move,
    image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&q=80"
  },
  {
    title: "Technical Excellence",
    description: "Masterful ball control under pressure and a highly developed sense of spatial awareness (knowing where space is and how to use it).",
    icon: Target,
    image: "https://images.unsplash.com/photo-1518605368461-1ee7c5320673?auto=format&fit=crop&q=80"
  },
  {
    title: "Collective Pressing",
    description: "Synchronized, high-intensity, team-wide pressing and counter-pressing methodology.",
    icon: Users,
    image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&q=80"
  }
];

export function Philosophy() {
  return (
    <section id="philosophy" className="py-24 px-8 bg-[#050505] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-cinzel text-4xl md:text-5xl font-bold text-[#C5A059] mb-4">Philosophical Anchor</h2>
          <p className="font-montserrat text-gray-400 max-w-2xl mx-auto">The core pillars of the Total Football Philosophy integrated deeply into our curriculum.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-xl border border-[#C5A059]/20 hover:border-[#FF2D55]/50 transition-colors group h-80 shadow-lg"
            >
              <img 
                src={pillar.image} 
                alt={pillar.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700 mix-blend-luminosity" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <pillar.icon className="w-10 h-10 text-[#FF2D55] mb-4 group-hover:-translate-y-2 transition-transform duration-500" />
                <h3 className="font-cinzel text-xl font-bold text-white mb-3">{pillar.title}</h3>
                <p className="font-montserrat text-xs text-gray-300 leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
