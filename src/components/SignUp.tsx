import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { AlertCircle } from 'lucide-react';

export function SignUp() {
  const [role, setRole] = useState('player');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const level = formData.get('level') as string;

    try {
      // Basic validation
      if (!name || name.trim().length < 2) {
        throw new Error("Please enter a valid full name.");
      }
      
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error("Please enter a valid email address.");
      }

      if (!level) {
        throw new Error("Please select your current level.");
      }

      // Simulate API call
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // Simulate a server-side validation error
          if (email.toLowerCase() === 'test@example.com') {
            reject(new Error("This email address is already registered."));
          } else if (Math.random() < 0.05) { // 5% chance of random network error
            reject(new Error("Network error. Please check your connection and try again."));
          } else {
            resolve(true);
          }
        }, 1500);
      });

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="signup" className="py-24 px-8 bg-gradient-to-b from-[#0A1128] to-[#050505] relative">
      <div className="max-w-5xl mx-auto bg-[#050505] border border-[#C5A059]/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative z-10">
        
        {/* Image Section */}
        <div className="md:w-2/5 relative hidden md:block overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&q=80" 
            alt="Football Player" 
            className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-60 hover:scale-105 transition-transform duration-1000" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#050505]"></div>
          <div className="absolute bottom-10 left-10 right-0">
            <h3 className="font-cinzel text-3xl font-bold text-white mb-2">Commit To<br/>Excellence</h3>
          </div>
        </div>

        {/* Form Section */}
        <div className="md:w-3/5 p-10 md:p-16 relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF2D55] opacity-5 blur-3xl rounded-full"></div>
          
          <h2 className="font-cinzel text-3xl font-bold text-white mb-2">Join The Academy</h2>
          <p className="font-montserrat text-sm text-gray-400 mb-8">Register your interest for the upcoming intake.</p>
          
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#FF2D55]/10 border border-[#FF2D55] p-8 rounded-lg text-center"
            >
              <h3 className="font-cinzel text-2xl text-[#FF2D55] mb-3">Application Received</h3>
              <p className="font-montserrat text-gray-300">Our recruitment team will review your profile and contact you shortly.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="flex gap-4 mb-8">
                <button 
                  type="button" 
                  onClick={() => setRole('player')} 
                  className={`flex-1 py-3 font-cinzel text-sm font-bold transition-all border rounded-md ${role === 'player' ? 'bg-[#FF2D55] border-[#FF2D55] text-white shadow-[0_0_15px_rgba(255,45,85,0.3)]' : 'bg-transparent border-white/20 text-gray-400 hover:border-[#C5A059]'}`}
                >
                  PLAYER
                </button>
                <button 
                  type="button" 
                  onClick={() => setRole('coach')} 
                  className={`flex-1 py-3 font-cinzel text-sm font-bold transition-all border rounded-md ${role === 'coach' ? 'bg-[#FF2D55] border-[#FF2D55] text-white shadow-[0_0_15px_rgba(255,45,85,0.3)]' : 'bg-transparent border-white/20 text-gray-400 hover:border-[#C5A059]'}`}
                >
                  COACH
                </button>
              </div>
              
              <div className="space-y-4">
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-md text-sm font-montserrat"
                  >
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p>{error}</p>
                  </motion.div>
                )}
                <div>
                  <input type="text" name="name" required placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 font-montserrat text-white placeholder-gray-500 focus:outline-none focus:border-[#C5A059] focus:bg-white/10 transition-colors" />
                </div>
                <div>
                  <input type="email" name="email" required placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 font-montserrat text-white placeholder-gray-500 focus:outline-none focus:border-[#C5A059] focus:bg-white/10 transition-colors" />
                </div>
                <div>
                  <select name="level" required defaultValue="" className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 font-montserrat text-gray-400 focus:outline-none focus:border-[#C5A059] focus:bg-white/10 transition-colors appearance-none">
                    <option value="" disabled>Select Current Level</option>
                    <option value="amateur">Amateur / Grassroots</option>
                    <option value="semi-pro">Semi-Professional</option>
                    <option value="pro">Professional</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-[#C5A059] hover:bg-[#b08d4a] text-black font-montserrat font-bold tracking-widest text-sm py-4 rounded-md transition-colors uppercase mt-8 shadow-[0_0_20px_rgba(197,160,89,0.2)] hover:shadow-[0_0_25px_rgba(197,160,89,0.4)] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  "Submit Application"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
