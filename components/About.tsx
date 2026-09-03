'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { number: '5+', label: 'Production Projects', accent: 'violet' },
  { number: '10+', label: 'Students Mentored', accent: 'cyan' },
  { number: '6+', label: 'Tech Stacks', accent: 'amber' },
  { number: '2026', label: 'Graduating', accent: 'rose' }
];

const focusAreas = [
  'AI/ML Engineering',
  'Technical Project Management',
  'Full-Stack Development',
  'Computer Vision',
  'RAG Systems',
  'Agile/Scrum'
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const getAccentColor = (accent: string) => {
    switch (accent) {
      case 'violet': return 'text-violet';
      case 'cyan': return 'text-cyan';
      case 'amber': return 'text-amber';
      case 'rose': return 'text-rose';
      default: return 'text-violet';
    }
  };

  const getAccentBorder = (accent: string) => {
    switch (accent) {
      case 'violet': return 'from-violet to-transparent';
      case 'cyan': return 'from-cyan to-transparent';
      case 'amber': return 'from-amber to-transparent';
      case 'rose': return 'from-rose to-transparent';
      default: return 'from-violet to-transparent';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="py-24 px-6 relative w-full overflow-hidden" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-xs tracking-widest text-violet-light uppercase font-semibold block mb-2">
            Get to know me
          </span>
          <h2 className="section-heading gradient-text gradient-text-violet">
            About Me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <p className="text-text-secondary leading-relaxed text-lg">
              Results-driven Computer Science graduate with hands-on experience in <span className="text-white font-medium">technical project management</span>, <span className="text-white font-medium">agile delivery</span>, and <span className="text-white font-medium">AI/software engineering</span>. Proven ability to manage full project lifecycles—from client requirement gathering and solution scoping to sprint execution and stakeholder reporting—using tools such as Jira, Trello, and Notion.
            </p>
            <p className="text-text-secondary leading-relaxed text-lg">
              Experienced working with <span className="text-white font-medium">MERN, AI/ML, and REST API</span> tech stacks. Strong communicator able to bridge technical and business discussions, prepare solution proposals, and coordinate cross-functional teams for on-time, within-scope delivery.
            </p>

            <div className="flex flex-wrap gap-3 mt-4">
              {focusAreas.map((area, index) => (
                <span key={index} className="skill-tag">
                  {area}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-2 gap-4 sm:gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card p-6 relative overflow-hidden group flex flex-col items-center justify-center text-center"
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${getAccentBorder(stat.accent)} opacity-70 group-hover:opacity-100 transition-opacity duration-300`} />
                <h3 className={`text-4xl font-bold mb-2 ${getAccentColor(stat.accent)}`}>
                  {stat.number}
                </h3>
                <p className="text-sm text-text-secondary font-medium uppercase tracking-wider">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
