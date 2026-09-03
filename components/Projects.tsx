'use client';

import { motion } from 'framer-motion';

export default function Projects() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="projects" className="py-24 px-6">
      <div className="text-center mb-16">
        <p className="uppercase tracking-widest text-xs text-amber mb-2">
          WHAT I'VE BUILT
        </p>
        <h2 className="section-heading gradient-text text-4xl md:text-5xl font-bold mb-4">
          Projects
        </h2>
        <p className="text-text-secondary max-w-2xl mx-auto text-center">
          From AI-powered document processing to real-time computer vision
        </p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto"
      >
        {/* Project 1 (Featured) */}
        <motion.a
          href="https://github.com/rayyankhan33"
          target="_blank"
          rel="noopener noreferrer"
          variants={item}
          className="group glass-card gradient-border md:col-span-3 flex flex-col md:flex-row gap-6 p-6 md:p-8 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-6 right-6 flex items-center gap-2">
            <span className="bg-gradient-to-r from-violet to-cyan text-white text-xs font-bold px-3 py-1 rounded-full">
              Featured
            </span>
            <span className="bg-white/5 border border-white/10 text-white text-xs px-2 py-1 rounded-full">
              2026
            </span>
          </div>
          
          <div className="md:w-1/2 rounded-xl bg-gradient-to-br from-cyan/20 to-violet/20 border border-white/5 min-h-[250px] flex items-center justify-center relative overflow-hidden group-hover:border-cyan/30 transition-colors">
            <div className="absolute inset-0 bg-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
            {/* Image Placeholder */}
            <svg className="w-16 h-16 text-cyan/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          
          <div className="md:w-1/2 flex flex-col justify-center pt-4 md:pt-0">
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan transition-colors flex items-center gap-2">
              Factory Compliance & Alert Escalation System
              <svg className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              Led end-to-end project design of a 5-module real-time computer vision pipeline. Designed a severity engine mapping violations to LOW/MEDIUM/HIGH/CRITICAL tiers, a FastAPI live dashboard with MJPEG streaming and SSE alert timelines, and a SQLite audit log with CSV export.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              {['Python', 'YOLOv8', 'OpenCV', 'FastAPI', 'SQLite'].map(tech => (
                <span key={tech} className="skill-tag text-xs border border-cyan/20 text-cyan bg-cyan/5 px-2.5 py-1 rounded-full">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.a>

        {/* Project 2 */}
        <motion.a
          href="https://github.com/rayyankhan33"
          target="_blank"
          rel="noopener noreferrer"
          variants={item}
          className="group glass-card gradient-border flex flex-col p-6 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-6 right-6 flex items-center gap-2">
             <span className="bg-white/5 border border-white/10 text-white text-xs px-2 py-1 rounded-full">
              2026
            </span>
            <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-violet" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </div>
          
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet transition-colors pr-16 mt-2">
            AI Invoice Audit System
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed mb-6 flex-grow">
            Architected and shipped a full-stack AI document auditing application — Flask REST API backend, static Tailwind frontend, and Dockerized deployment. Integrated company-policy validation, budget limits, and duplicate detection.
          </p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {['Python', 'Flask', 'Gemini API', 'Docker', 'Tailwind CSS', 'SQLite'].map(tech => (
              <span key={tech} className="skill-tag text-xs border border-violet/20 text-violet-light bg-violet/5 px-2.5 py-1 rounded-full">
                {tech}
              </span>
            ))}
          </div>
        </motion.a>

        {/* Project 3 */}
        <motion.a
          href="https://github.com/rayyankhan33"
          target="_blank"
          rel="noopener noreferrer"
          variants={item}
          className="group glass-card gradient-border flex flex-col p-6 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-6 right-6 flex items-center gap-2">
             <span className="bg-white/5 border border-white/10 text-white text-xs px-2 py-1 rounded-full">
              2025
            </span>
            <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </div>
          
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber transition-colors pr-16 mt-2">
            Personal RAG Assistant
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed mb-6 flex-grow">
            Architected a multi-turn PDF Q&A chatbot with chunked embedding, in-memory vector retrieval, and session-state caching — keeping API usage 100% within free-tier constraints.
          </p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {['Python', 'LangChain', 'Gemini 2.5 Flash', 'Streamlit'].map(tech => (
              <span key={tech} className="skill-tag text-xs border border-amber/20 text-amber bg-amber/5 px-2.5 py-1 rounded-full">
                {tech}
              </span>
            ))}
          </div>
        </motion.a>

        {/* Project 4 */}
        <motion.a
          href="https://github.com/rayyankhan33"
          target="_blank"
          rel="noopener noreferrer"
          variants={item}
          className="group glass-card gradient-border flex flex-col p-6 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-6 right-6 flex items-center gap-2">
             <span className="bg-white/5 border border-white/10 text-white text-xs px-2 py-1 rounded-full">
              2025
            </span>
            <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-rose" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </div>
          
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-rose transition-colors pr-16 mt-2">
            Social Media Feed Engine
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed mb-6 flex-grow">
            Designed a randomized BST (Treap) combining timestamp ordering with popularity ranking, scaled to 1M+ Reddit posts with a full performance dashboard.
          </p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {['Python', 'Pandas', 'Matplotlib', 'Kaggle API'].map(tech => (
              <span key={tech} className="skill-tag text-xs border border-rose/20 text-rose bg-rose/5 px-2.5 py-1 rounded-full">
                {tech}
              </span>
            ))}
          </div>
        </motion.a>
      </motion.div>
    </section>
  );
}
