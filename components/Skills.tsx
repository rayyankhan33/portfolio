'use client';

import { motion } from 'framer-motion';

export default function Skills() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="uppercase tracking-widest text-xs text-violet-light mb-2">
            WHAT I KNOW
          </p>
          <h2 className="section-heading gradient-text text-4xl md:text-5xl font-bold mb-4">
            Skills & Expertise
          </h2>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Card 1: Project Management (Large) */}
          <motion.div variants={item} className="glass-card gradient-border md:col-span-2 md:row-span-2 p-6 md:p-8 flex flex-col group relative overflow-hidden">
            {/* Decorative SVG */}
            <div className="absolute right-0 top-0 opacity-5 pointer-events-none text-violet">
              <svg width="200" height="200" viewBox="0 0 100 100" fill="currentColor">
                <rect x="10" y="20" width="20" height="60" rx="4" />
                <rect x="40" y="35" width="20" height="45" rx="4" />
                <rect x="70" y="10" width="20" height="70" rx="4" />
              </svg>
            </div>
            
            <div className="flex items-center gap-3 mb-4 z-10">
              <div className="w-3 h-3 rounded-full bg-violet glow-dot"></div>
              <h3 className="text-xl md:text-2xl font-bold text-white">Project Management & SDLC</h3>
            </div>
            <p className="text-text-secondary mb-6 z-10">
              End-to-end project lifecycle management with agile methodologies
            </p>
            <div className="flex flex-wrap gap-2 mt-auto z-10">
              {['Agile/Scrum', 'Sprint Planning', 'Requirements Gathering', 'Risk Management', 'Project Roadmapping', 'Stakeholder Communication', 'Solution Scoping', 'Resource Planning', 'SDLC'].map(skill => (
                <span key={skill} className="skill-tag text-sm bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-white/80 hover:bg-violet/10 hover:border-violet/30 hover:text-violet-light transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 2: PM & Collaboration Tools */}
          <motion.div variants={item} className="glass-card gradient-border md:col-span-1 md:row-span-1 p-6 flex flex-col group">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-cyan glow-dot"></div>
              <h3 className="text-lg font-bold text-white">PM & Collaboration Tools</h3>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              {['Jira', 'Trello', 'Notion', 'Google Workspace', 'MS Office', 'GitHub'].map(skill => (
                <span key={skill} className="skill-tag text-sm bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-white/80 hover:bg-cyan/10 hover:border-cyan/30 hover:text-cyan-light transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Technical Stack */}
          <motion.div variants={item} className="glass-card gradient-border md:col-span-1 md:row-span-1 p-6 flex flex-col group">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-amber glow-dot"></div>
              <h3 className="text-lg font-bold text-white">Technical Stack</h3>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              {['Python', 'JavaScript', 'React.js', 'Node.js', 'Next.js', 'FastAPI', 'REST APIs', 'Docker'].map(skill => (
                <span key={skill} className="skill-tag text-sm bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-white/80 hover:bg-amber/10 hover:border-amber/30 hover:text-amber-light transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 4: AI & Machine Learning */}
          <motion.div variants={item} className="glass-card gradient-border md:col-span-1 p-6 flex flex-col group">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-rose glow-dot"></div>
              <h3 className="text-lg font-bold text-white">AI & Machine Learning</h3>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              {['LLM Integration', 'RAG Pipelines', 'Computer Vision', 'YOLOv8', 'OpenCV', 'LangChain'].map(skill => (
                <span key={skill} className="skill-tag text-sm bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-white/80 hover:bg-rose/10 hover:border-rose/30 hover:text-rose-light transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 5: Databases & Infrastructure */}
          <motion.div variants={item} className="glass-card gradient-border md:col-span-1 p-6 flex flex-col group">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-cyan glow-dot"></div>
              <h3 className="text-lg font-bold text-white">Databases & Infrastructure</h3>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              {['MongoDB', 'SQLite', 'SQL Server', 'Linux (Ubuntu)', 'Git/GitHub'].map(skill => (
                <span key={skill} className="skill-tag text-sm bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-white/80 hover:bg-cyan/10 hover:border-cyan/30 hover:text-cyan-light transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 6: Documentation & Reporting (Wide) */}
          <motion.div variants={item} className="glass-card gradient-border md:col-span-2 p-6 flex flex-col group">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-violet glow-dot"></div>
              <h3 className="text-lg font-bold text-white">Documentation & Reporting</h3>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              {['Technical Specification Writing', 'Project Proposals', 'Performance Dashboards', 'Scope of Work', 'Process Improvement'].map(skill => (
                <span key={skill} className="skill-tag text-sm bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-white/80 hover:bg-violet/10 hover:border-violet/30 hover:text-violet-light transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
