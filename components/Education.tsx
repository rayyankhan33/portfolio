'use client';

import { motion } from 'framer-motion';

export default function Education() {
  const courses = [
    'Software Engineering',
    'Software Project Management',
    'Data Structures & Algorithms',
    'Artificial Intelligence',
    'Database Systems',
    'Operating Systems',
    'Compiler Construction'
  ];

  return (
    <section id="education" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <p className="uppercase tracking-widest text-xs text-amber mb-4">Academic Background</p>
        <h2 className="section-heading gradient-text-violet">Education</h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card gradient-border relative overflow-hidden p-8 md:p-12"
      >
        {/* Left accent line */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-violet to-cyan"></div>
        
        {/* Academic cap decorative SVG */}
        <div className="absolute top-8 right-8 opacity-5">
          <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12l10-6 10 6-10 6z" />
            <path d="M22 12v6c0 1.1-.9 2-2 2h-4" />
            <path d="M6 14.5V20c0 1.1.9 2 2 2h8" />
          </svg>
        </div>

        <div className="relative z-10">
          <h3 className="text-2xl font-bold text-white mb-2">National University of Computing and Emerging Sciences (FAST-NUCES)</h3>
          <p className="text-lg text-violet-light mb-2">Bachelor of Science in Computer Science</p>
          <p className="text-sm text-text-secondary mb-6">Islamabad, PK • 2022 — 2026</p>

          <div className="h-px bg-white/5 my-6 w-full"></div>

          <h4 className="text-sm uppercase tracking-wider text-text-secondary mb-4">Relevant Coursework</h4>
          <div className="flex flex-wrap gap-2">
            {courses.map((course, index) => (
              <span key={index} className="skill-tag">
                {course}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
