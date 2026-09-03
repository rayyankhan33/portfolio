'use client';

import { motion } from 'framer-motion';

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="certifications" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <p className="uppercase tracking-widest text-xs text-cyan mb-4">Achievements</p>
        <h2 className="section-heading gradient-text-cyan">Certifications & Activities</h2>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Card 1 */}
        <motion.div variants={itemVariants} className="glass-card gradient-border p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-light to-violet"></div>
          
          <svg className="w-12 h-12 text-violet mb-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="6"/>
            <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
          </svg>

          <h3 className="text-xl font-bold text-white mb-2">AI for Everyone</h3>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm text-violet-light">DeepLearning.AI</span>
            <span className="px-3 py-1 text-xs bg-violet/10 text-violet-light border border-violet/20 rounded-full">2025</span>
          </div>
          <p className="text-text-secondary text-sm">Comprehensive course covering AI fundamentals, strategy, and organizational impact</p>
        </motion.div>

        {/* Card 2 */}
        <motion.div variants={itemVariants} className="glass-card gradient-border p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-light to-amber"></div>
          
          <svg className="w-12 h-12 text-amber mb-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
            <path d="M4 22h16"/>
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
            <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
          </svg>

          <h3 className="text-xl font-bold text-white mb-2">Speed Programming Competition</h3>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm text-amber-light">FAST-NUCES</span>
            <span className="px-3 py-1 text-xs bg-amber/10 text-amber-light border border-amber/20 rounded-full">2024</span>
          </div>
          <p className="text-text-secondary text-sm">Algorithmic problem-solving under timed conditions, 3-person team</p>
        </motion.div>

      </motion.div>
    </section>
  );
}
