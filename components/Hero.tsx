'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const ParticleField = dynamic(() => import('./ParticleField'), { ssr: false });

const roles = ['AI Engineer', 'Technical Project Manager', 'Full-Stack Developer', 'Product Designer'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;
    const pauseTime = isDeleting ? 200 : 2000;

    if (!isDeleting && text === currentRole) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseTime);
      return () => clearTimeout(timeout);
    }
    if (isDeleting && text === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setText(isDeleting
        ? currentRole.substring(0, text.length - 1)
        : currentRole.substring(0, text.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#030014]">
      <ParticleField />
      
      {/* Ambient gradient backgrounds */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-violet/20 rounded-full blur-[120px] opacity-30 pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-cyan/15 rounded-full blur-[100px] opacity-25 pointer-events-none" />
      
      <div className="text-center z-10 px-4 max-w-5xl mx-auto relative mt-20">
        {/* Role badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-light shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-pulse" />
          <span className="text-sm font-medium text-cyan-light tracking-wide min-w-[120px] text-left inline-block">
            {text}<span className="inline-block w-[2px] h-4 bg-cyan-light ml-[2px] align-middle animate-[pulse_1s_infinite]" />
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 tracking-tight text-white"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-light via-cyan-light to-violet-light bg-[length:200%_auto] animate-[gradient_4s_linear_infinite]">
            M. Rayyan Khan
          </span>
        </motion.h1>

        {/* Summary */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-text-secondary mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          Results-driven Computer Science graduate with hands-on experience in{' '}
          <span className="text-white font-semibold">technical project management</span>,{' '}
          <span className="text-white font-semibold">agile delivery</span>, and{' '}
          <span className="text-white font-semibold">AI/software engineering</span>.{' '}
          I bridge the gap between complex algorithms and functional code — from AI-powered document processing to real-time computer vision systems.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <a
            href="#projects"
            className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-violet to-cyan text-white font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(124,58,237,0.4)] hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              View Projects
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan to-violet opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </a>
          <a
            href="/Rayyan_Khan_Resume.pdf"
            download
            className="group px-8 py-4 rounded-full border border-white/20 text-white/80 font-medium text-lg hover:border-violet-light/50 hover:text-white hover:bg-white/5 transition-all duration-300 flex items-center gap-2"
          >
            Download Resume
            <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-violet-light"
          />
        </div>
      </motion.div>
    </section>
  );
}
