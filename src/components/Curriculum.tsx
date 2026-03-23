import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ChevronLeft, Lock, PlayCircle } from 'lucide-react';
import { curriculumData } from '../data/curriculumData';
import { useFirebase } from './FirebaseProvider';

export function Curriculum() {
  const { user, profile, markModuleComplete, saveAssessmentAnswers, submitMilestone } = useFirebase();
  const [selectedModule, setSelectedModule] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showAssessment, setShowAssessment] = useState(false);

  const handleModuleComplete = async (moduleId: number) => {
    if (user) {
      await markModuleComplete(moduleId);
    }
    setSelectedModule(null);
  };

  const handleAssessmentSubmit = async () => {
    if (user) {
      await saveAssessmentAnswers(answers);
    }
    alert("Assessment submitted successfully.");
  };

  const handleMilestoneSubmit = async () => {
    if (user) {
      await submitMilestone();
    }
    alert("Milestone dossier submitted successfully.");
  };

  const completedModules = profile?.completedModules || [];
  const isAssessmentUnlocked = completedModules.length === curriculumData.modules.length;

  return (
    <section id="curriculum" className="py-24 px-8 bg-[#050505] relative min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-cinzel text-4xl md:text-5xl font-bold text-[#C5A059] mb-4">Weekly Content Engine</h2>
          <p className="font-montserrat text-gray-400 max-w-2xl mx-auto">Elite, structurally rigid Total Football education. 15 Modules. 1 Milestone.</p>
        </div>

        <AnimatePresence mode="wait">
          {selectedModule === null && !showAssessment ? (
            <motion.div 
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {curriculumData.modules.map((mod, index) => {
                const isCompleted = completedModules.includes(mod.id);
                const isLocked = index > 0 && !completedModules.includes(curriculumData.modules[index - 1].id);

                return (
                  <motion.div 
                    key={mod.id}
                    whileHover={!isLocked ? { y: -5, scale: 1.02 } : {}}
                    className={`bg-[#0A1128]/50 border ${isCompleted ? 'border-[#C5A059]' : 'border-white/10'} p-6 cursor-pointer relative overflow-hidden group transition-colors`}
                    onClick={() => !isLocked && setSelectedModule(mod.id)}
                  >
                    {isCompleted && (
                      <div className="absolute top-4 right-4 text-[#C5A059]">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                    )}
                    {isLocked && (
                      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-10 text-center px-4">
                        <Lock className="w-8 h-8 text-gray-400 mb-2" />
                        <span className="font-montserrat text-xs text-gray-400 tracking-widest uppercase">
                          {!user ? "Sign in to unlock" : "Complete previous module"}
                        </span>
                      </div>
                    )}
                    <div className="text-[#FF2D55] mb-4 opacity-50 group-hover:opacity-100 transition-opacity">
                      <PlayCircle className="w-10 h-10" />
                    </div>
                    <h3 className="font-cormorant text-xl text-white font-bold mb-2 line-clamp-2">{mod.title}</h3>
                    <p className="font-montserrat text-xs text-gray-400 uppercase tracking-widest">Module {mod.id}</p>
                  </motion.div>
                );
              })}

              {/* Assessment Card */}
              <motion.div 
                whileHover={isAssessmentUnlocked ? { y: -5, scale: 1.02 } : {}}
                className={`bg-[#FF2D55]/10 border ${isAssessmentUnlocked ? 'border-[#FF2D55] cursor-pointer' : 'border-white/10 opacity-50 cursor-not-allowed'} p-6 relative overflow-hidden col-span-1 md:col-span-2 lg:col-span-3 mt-8`}
                onClick={() => isAssessmentUnlocked && setShowAssessment(true)}
              >
                {!isAssessmentUnlocked && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-10">
                    <Lock className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="font-montserrat text-xs text-gray-400 tracking-widest uppercase">Complete all modules to unlock assessment</span>
                  </div>
                )}
                <h3 className="font-cinzel text-2xl text-[#FF2D55] font-bold mb-2">Weekly Assessment & Milestone</h3>
                <p className="font-montserrat text-sm text-gray-300">15 Questions • Practical Submission</p>
              </motion.div>
            </motion.div>
          ) : selectedModule !== null ? (
            <motion.div
              key="module-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto"
            >
              <button 
                onClick={() => setSelectedModule(null)}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 font-montserrat text-sm tracking-widest uppercase"
              >
                <ChevronLeft className="w-4 h-4" /> Back to Modules
              </button>

              {curriculumData.modules.filter(m => m.id === selectedModule).map((mod) => {
                const index = mod.id - 1;
                return (
                  <div key={mod.id} className="bg-[#0A1128]/30 border border-white/5 p-8 md:p-12 relative">
                    <h3 className="font-cormorant text-3xl md:text-4xl text-white mb-8 font-bold italic">{mod.title}</h3>
                    <div className="font-montserrat text-gray-300 leading-relaxed text-sm md:text-base text-justify mb-12 whitespace-pre-line">
                      {mod.content}
                    </div>

                    {index % 2 === 0 && index / 2 < curriculumData.images.length && (
                      <div className="my-12 border border-[#C5A059]/30 bg-black/50 p-16 flex items-center justify-center text-center">
                        <p className="font-montserrat text-[#C5A059] italic">{curriculumData.images[index / 2]}</p>
                      </div>
                    )}

                    {index < curriculumData.proTips.length && (
                      <div className="my-8 border-l-4 border-[#FF2D55] bg-[#FF2D55]/10 p-6">
                        <p className="font-montserrat text-[#FF2D55] font-semibold text-sm md:text-base">{curriculumData.proTips[index]}</p>
                      </div>
                    )}

                    {index < curriculumData.practicalTips.length && (
                      <div className="my-8 border-l-4 border-gray-400 bg-gray-800/50 p-6">
                        <p className="font-montserrat text-gray-300 font-semibold text-sm md:text-base">{curriculumData.practicalTips[index]}</p>
                      </div>
                    )}

                    <div className="mt-16 text-center">
                      <button 
                        onClick={() => handleModuleComplete(mod.id)}
                        className="px-8 py-4 bg-[#C5A059] hover:bg-[#b08d4a] text-black font-montserrat font-bold tracking-widest text-sm transition-all uppercase"
                      >
                        {completedModules.includes(mod.id) ? 'Module Completed' : 'Mark as Complete'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="assessment-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto"
            >
              <button 
                onClick={() => setShowAssessment(false)}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 font-montserrat text-sm tracking-widest uppercase"
              >
                <ChevronLeft className="w-4 h-4" /> Back to Modules
              </button>

              <div className="bg-[#0A1128] border border-[#C5A059] p-8 md:p-12 mb-16">
                <h3 className="font-cinzel text-3xl text-[#C5A059] mb-8 font-bold text-center">Weekly Assessment</h3>
                <div className="space-y-12">
                  {curriculumData.mcqs.map((mcq) => (
                    <div key={mcq.id} className="border-b border-white/10 pb-8">
                      <p className="font-montserrat text-white font-semibold mb-4">{mcq.question}</p>
                      <div className="space-y-3">
                        {mcq.options.map((opt, optIdx) => (
                          <label key={optIdx} className="flex items-start gap-3 cursor-pointer group">
                            <div className="relative flex items-center justify-center mt-0.5">
                              <input 
                                type="checkbox" 
                                className="peer sr-only"
                                checked={answers[mcq.id] === optIdx}
                                onChange={() => setAnswers(prev => ({ ...prev, [mcq.id]: optIdx }))}
                              />
                              <div className="w-5 h-5 border border-gray-500 rounded-sm peer-checked:bg-[#FF2D55] peer-checked:border-[#FF2D55] transition-colors"></div>
                              <CheckCircle2 className="absolute w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                            </div>
                            <span className="font-montserrat text-sm text-gray-400 group-hover:text-gray-200 transition-colors">{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-12 text-center">
                  <button 
                    onClick={handleAssessmentSubmit}
                    className="px-8 py-4 border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-black font-montserrat font-bold tracking-widest text-sm transition-all uppercase"
                  >
                    Submit Assessment
                  </button>
                </div>
              </div>

              {/* The Milestone */}
              <div className="border-2 border-[#FF2D55] bg-[#FF2D55]/5 p-8 md:p-12 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF2D55] to-transparent"></div>
                <h3 className="font-cinzel text-4xl text-white mb-4 font-bold uppercase tracking-widest">{curriculumData.milestone.title}</h3>
                <p className="font-montserrat text-[#C5A059] text-lg mb-8 font-semibold">{curriculumData.milestone.subtitle}</p>
                <p className="font-montserrat text-gray-300 leading-relaxed max-w-2xl mx-auto mb-8">
                  {curriculumData.milestone.description}
                </p>
                <button 
                  onClick={handleMilestoneSubmit}
                  className="px-12 py-4 bg-[#C5A059] hover:bg-[#b08d4a] text-black font-montserrat font-bold tracking-widest text-sm transition-all uppercase"
                >
                  Submit Dossier
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
