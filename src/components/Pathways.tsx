import { Shield, Video, Target, Users, Brain, Apple, HeartPulse, Settings, LineChart, Briefcase, Binoculars, Dumbbell, GraduationCap, Share2 } from 'lucide-react';

const coachPathway = [
  { category: "Foundation", courses: ["NIA Safeguarding (4 Weeks)", "NIA First Aid (4 Weeks)", "NIA Introduction to Football (8 Weeks)"] },
  { category: "License Pathway", courses: ["NIA C License (4 Months)", "NIA B License (6 Months)", "NIA Youth Elite Badge (4 Months)", "NIA A License (8 Months)", "NIA Pro License (13 Months)"] },
  { category: "Coaching Specializations", duration: "Flexible/Modular", courses: ["GK Coach", "Video Analyst", "Physical Conditioning", "Set Piece Specialist", "Youth Development", "Tactical Analyst", "Sports Psychologist", "Nutrition Specialist", "Rehabilitation Coach", "Technical Skills", "Opposition Analyst", "Performance Analyst", "Strength & Conditioning"] },
  { category: "Advanced Courses", duration: "6+ Months (Screened Entry)", courses: ["Technical Director", "Scout", "Head of Scouting", "Sports Science Director", "Football Operations", "Data Analytics", "Recruitment Strategist", "Performance Director", "Club Doctor", "Medical Director", "Academy Manager", "Sporting Director", "Head of Player Dev", "Match Delegate", "Football Admin", "Competition Manager"] }
];

const playerPathway = [
  { category: "Amateur to Pro", courses: ["CF (Centre Forward)", "CDM (Defensive Mid)", "CM (Centre Mid)", "CB (Centre Back)", "Full Back", "GK (Goalkeeper)"], focus: "2-Year Intensive Programs (Total Football focus for all)" },
  { category: "Advanced Player Learning", courses: ["Agent Relations", "Education vs Talent", "Media Relations", "Public Relations", "Financial Literacy", "Personal Branding", "Contract Negotiation", "Mental Performance", "Injury Prevention", "Nutrition & Recovery", "Leadership Development", "Career Transition", "Investment Strategies", "Charitable Foundation", "Broadcasting & Punditry", "Coaching Transition"], focus: "Modular / Life Skills" }
];

const getCourseIcon = (courseName: string) => {
  const name = courseName.toLowerCase();
  if (name.includes('gk')) return Shield;
  if (name.includes('video')) return Video;
  if (name.includes('physical') || name.includes('strength')) return Dumbbell;
  if (name.includes('set piece')) return Target;
  if (name.includes('youth') || name.includes('player dev')) return Users;
  if (name.includes('analyst') || name.includes('data') || name.includes('performance')) return LineChart;
  if (name.includes('psychologist')) return Brain;
  if (name.includes('nutrition')) return Apple;
  if (name.includes('rehabilitation') || name.includes('medical') || name.includes('doctor')) return HeartPulse;
  if (name.includes('technical')) return Settings;
  if (name.includes('scout') || name.includes('recruitment')) return Binoculars;
  if (name.includes('director') || name.includes('admin') || name.includes('manager') || name.includes('operations') || name.includes('delegate')) return Briefcase;
  return GraduationCap;
};

const getCourseImage = (courseName: string) => {
  const name = courseName.toLowerCase();
  if (name.includes('gk')) return 'https://images.unsplash.com/photo-1552318965-6e6141a1d812?auto=format&fit=crop&w=400&q=80';
  if (name.includes('video') || name.includes('analyst') || name.includes('data') || name.includes('performance')) return 'https://images.unsplash.com/photo-1551280336-c0437c53ebc7?auto=format&fit=crop&w=400&q=80';
  if (name.includes('physical') || name.includes('strength')) return 'https://images.unsplash.com/photo-1508344928928-7137b2fde033?auto=format&fit=crop&w=400&q=80';
  if (name.includes('set piece')) return 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=400&q=80';
  if (name.includes('youth') || name.includes('player dev')) return 'https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=400&q=80';
  if (name.includes('psychologist')) return 'https://images.unsplash.com/photo-1528716321680-815a8cdb8cbe?auto=format&fit=crop&w=400&q=80';
  if (name.includes('nutrition')) return 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80';
  if (name.includes('rehabilitation') || name.includes('medical') || name.includes('doctor')) return 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=400&q=80';
  if (name.includes('technical')) return 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&w=400&q=80';
  if (name.includes('scout') || name.includes('recruitment')) return 'https://images.unsplash.com/photo-1519315901367-934a50a56687?auto=format&fit=crop&w=400&q=80';
  if (name.includes('director') || name.includes('admin') || name.includes('manager') || name.includes('operations') || name.includes('delegate')) return 'https://images.unsplash.com/photo-1431324155629-1a6107629b36?auto=format&fit=crop&w=400&q=80';
  return 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=400&q=80';
};

export function Pathways() {
  const handleShare = (courseName: string) => {
    console.log(`Share action triggered for: ${courseName}`);
    // Placeholder for future share modal or functionality
  };

  return (
    <section id="pathways" className="py-24 px-8 bg-gradient-to-b from-[#050505] to-[#0A1128] relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-cinzel text-4xl md:text-5xl font-bold text-[#C5A059] mb-4">Educational Pathways</h2>
          <p className="font-montserrat text-gray-400 max-w-2xl mx-auto">A clear hierarchy for elite coaches and players.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Coach Pathway */}
          <div>
            <h3 className="font-cinzel text-3xl font-bold text-white mb-8 border-b border-[#FF2D55] pb-4 inline-block">Coach Education</h3>
            <div className="space-y-8">
              {coachPathway.map((section, idx) => (
                <div key={idx} className="bg-[#050505] border border-white/10 p-6">
                  <h4 className="font-cormorant text-2xl text-[#C5A059] mb-4 font-bold">{section.category}</h4>
                  {section.category === "Coaching Specializations" || section.category === "Advanced Courses" ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                      {section.courses.map((course, cIdx) => {
                        const Icon = getCourseIcon(course);
                        return (
                          <div key={cIdx} className="flex flex-col h-56 bg-[#050505] border border-[#C5A059]/20 hover:border-[#FF2D55] transition-all duration-500 rounded-xl overflow-hidden group shadow-lg">
                            <div className="h-32 relative overflow-hidden bg-[#0A1128]">
                              <img 
                                src={getCourseImage(course)} 
                                alt={course} 
                                className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-700 mix-blend-luminosity" 
                                referrerPolicy="no-referrer" 
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent"></div>
                              <div className="absolute top-3 right-3 bg-[#050505]/80 p-2 rounded-full border border-[#C5A059]/30 backdrop-blur-md group-hover:border-[#FF2D55] group-hover:bg-[#FF2D55]/10 transition-colors duration-500">
                                <Icon className="w-5 h-5 text-[#C5A059] group-hover:text-[#FF2D55] transition-colors duration-500" />
                              </div>
                            </div>
                            <div className="flex-1 p-4 flex items-center justify-between bg-gradient-to-b from-[#050505] to-[#0A1128] border-t border-white/5 relative z-10">
                              <div className="flex flex-col justify-center pr-2">
                                <h5 className="font-cinzel text-white font-bold text-sm leading-tight mb-1 group-hover:text-[#FF2D55] transition-colors line-clamp-2">{course}</h5>
                                <p className="font-montserrat text-[10px] text-[#C5A059] uppercase tracking-wider">{section.duration}</p>
                              </div>
                              <button 
                                onClick={() => handleShare(course)}
                                className="p-2 rounded-full bg-white/5 hover:bg-[#FF2D55]/20 text-gray-400 hover:text-[#FF2D55] transition-colors border border-white/10 hover:border-[#FF2D55]/50 flex-shrink-0"
                                aria-label={`Share ${course}`}
                              >
                                <Share2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {section.courses.map((course, cIdx) => (
                        <span key={cIdx} className="text-xs font-montserrat bg-white/5 text-gray-300 px-3 py-1 border border-white/10">
                          {course}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Player Pathway */}
          <div>
            <h3 className="font-cinzel text-3xl font-bold text-white mb-8 border-b border-[#FF2D55] pb-4 inline-block">Player Development</h3>
            <div className="space-y-8">
              {playerPathway.map((section, idx) => (
                <div key={idx} className="bg-[#050505] border border-white/10 p-6">
                  <h4 className="font-cormorant text-2xl text-[#C5A059] mb-2 font-bold">{section.category}</h4>
                  <p className="font-montserrat text-sm text-[#FF2D55] mb-4 uppercase tracking-wider">{section.focus}</p>
                  <div className="flex flex-wrap gap-2">
                    {section.courses.map((course, cIdx) => (
                      <span key={cIdx} className="text-xs font-montserrat bg-white/5 text-gray-300 px-3 py-1 border border-white/10">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
