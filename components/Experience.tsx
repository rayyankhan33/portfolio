'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';

const experiences = [
  {
    company: 'Genesys Research Lab — FAST-NUCES',
    role: 'AI/Software Intern (Technical Project Management & Engineering)',
    location: 'Islamabad, PK',
    duration: 'Jul 2026 — Present',
    isPresent: true,
    accent: 'cyan',
    accentClass: 'bg-cyan text-cyan border-cyan/30',
    dotGlow: 'shadow-[0_0_15px_rgba(6,182,212,0.6)]',
    points: [
      'Managed end-to-end development lifecycle of an Intelligent Invoice Processing system: led requirement gathering, defined technical specifications, coordinated module-level tasks, and tracked sprint progress on a Jira board',
      'Translated business requirements into detailed solution architecture and system design documentation',
      'Designed a hybrid discrepancy-resolution engine combining rule-based accounting logic with an LLM API for contextual reasoning',
      'Maintained stakeholder communication and produced process improvement proposals reducing manual data-entry through multi-OCR pipeline automation'
    ],
    skills: ['Jira', 'Python', 'FastAPI', 'LLM APIs', 'OCR', 'Agile/Scrum']
  },
  {
    company: 'Self-Employed',
    role: 'Freelance Tutor — Physics & Chemistry',
    location: 'Remote',
    duration: '2023 — 2025',
    isPresent: false,
    accent: 'amber',
    accentClass: 'bg-amber text-amber border-amber/30',
    dotGlow: 'shadow-[0_0_15px_rgba(245,158,11,0.6)]',
    points: [
      'Independently managed scheduling, client communication, and progress tracking across 10+ international students in multiple time zones',
      'Improved average exam scores by 12% through structured lesson plans, showcasing an outcome-driven approach'
    ],
    skills: ['Stakeholder Management', 'Time Management', 'Client Communication']
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative w-full overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:text-left"
        >
          <span className="text-xs tracking-widest text-cyan uppercase font-semibold block mb-2">
            Where I've worked
          </span>
          <h2 className="section-heading gradient-text gradient-text-cyan">
            Experience
          </h2>
        </motion.div>

        <div className="relative">
          {/* Central Timeline Line */}
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-violet via-cyan to-amber opacity-30 rounded-full hidden sm:block" />
          
          <div className="absolute left-[20px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-violet via-cyan to-amber opacity-30 rounded-full sm:hidden" />

          <div className="flex flex-col gap-12 md:gap-24 relative">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div key={index} className="relative flex flex-col md:flex-row items-center md:justify-between w-full">
                  {/* Glowing Dot (Desktop) */}
                  <div className={`hidden md:block absolute left-1/2 top-8 w-3 h-3 rounded-full -translate-x-1/2 -translate-y-1/2 z-10 ${exp.accentClass.split(' ')[0]} ${exp.dotGlow}`} />

                  {/* Desktop Layout - Left Side Content or Spacer */}
                  <div className="w-full md:w-[45%] flex justify-end">
                    {isLeft && (
                      <ExperienceCard exp={exp} isLeft={isLeft} />
                    )}
                  </div>

                  {/* Desktop Layout - Right Side Content or Spacer */}
                  <div className="w-full md:w-[45%] flex justify-start mt-8 md:mt-0 relative">
                     {/* Glowing Dot (Mobile) */}
                    <div className={`md:hidden absolute left-[20px] top-8 w-3 h-3 rounded-full -translate-x-1/2 -translate-y-1/2 z-10 ${exp.accentClass.split(' ')[0]} ${exp.dotGlow}`} />
                    
                    {!isLeft && (
                      <ExperienceCard exp={exp} isLeft={isLeft} />
                    )}
                    
                    {/* Render left items on the right for mobile */}
                    {isLeft && (
                       <div className="md:hidden w-full">
                           <ExperienceCard exp={exp} isLeft={false} />
                       </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ exp, isLeft }: { exp: any, isLeft: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className={`glass-card p-6 md:p-8 w-full border-t-[3px] border-l-0 border-r-0 border-b-0 ${exp.accentClass.split(' ')[2].replace('/30', '')}`}
      style={{
          borderTopColor: exp.accent === 'cyan' ? '#06b6d4' : '#f59e0b'
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
            {exp.role}
          </h3>
          <h4 className={`text-lg font-medium ${exp.accentClass.split(' ')[1]}`}>
            {exp.company}
          </h4>
        </div>
        <div className="flex flex-col items-start sm:items-end flex-shrink-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-semibold text-text-secondary">
              {exp.duration}
            </span>
            {exp.isPresent && (
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
            )}
          </div>
          <span className="text-sm text-text-secondary/70">
            {exp.location}
          </span>
        </div>
      </div>

      <ul className="space-y-3 mb-6">
        {exp.points.map((point: string, i: number) => (
          <li key={i} className="text-text-secondary text-sm md:text-base leading-relaxed flex items-start">
            <span className={`mr-3 mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${exp.accentClass.split(' ')[0]}`} />
            {point}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {exp.skills.map((skill: string, i: number) => (
          <span key={i} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
