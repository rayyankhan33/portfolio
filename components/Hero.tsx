"use client";

import { useEffect, useState } from "react";

export default function Hero() {
    const texts = [
        "AI & Machine Learning",
        "Systems Optimization",
        "Full Stack Dev",
        "Low-Level Architect"
    ];

    const [index, setIndex] = useState(0);
    const [fade, setFade] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setFade(false);
            setTimeout(() => {
                setIndex((prev) => (prev + 1) % texts.length);
                setFade(true);
            }, 500); // 0.5s fade out
        }, 3000); // 3 seconds interval

        return () => clearInterval(interval);
    }, [texts.length]);

    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-electric-blue/5 via-background to-background pointer-events-none"></div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/20 rounded-full blur-3xl opacity-20 animate-pulse pointer-events-none"></div>

            <div className="text-center z-10 px-4 relative">
                <div className="mb-4 inline-block px-3 py-1 border border-electric-blue/30 rounded-full bg-electric-blue/5 backdrop-blur-sm min-w-[200px] h-[32px] flex items-center justify-center overflow-hidden relative">
                    {/* Fixed width for stability */}
                    <span
                        className={`text-electric-blue text-xs tracking-[0.2em] uppercase font-bold transition-all duration-500 transform ${fade ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                            }`}
                    >
                        {texts[index]}
                    </span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                    <span className="bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
                        M. Rayyan Khan
                    </span>
                </h1>

                <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed">
                    Computer Science student at <strong className="text-white">FAST-NUCES</strong> with a focus on AI and Autonomous Systems. I bridge the gap between complex algorithms and functional code, having developed everything from ML-based car controllers to x86 Assembly games.
                </p>

                <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                    <a
                        href="#projects"
                        className="group relative px-8 py-3 rounded-full bg-electric-blue text-black font-semibold hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(0,255,255,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] overflow-hidden"
                    >
                        <span className="relative z-10">View Projects</span>
                    </a>

                    <a
                        href="#contact"
                        className="px-8 py-3 rounded-full border border-gray-700 text-gray-300 hover:border-electric-blue hover:text-electric-blue transition-colors duration-300"
                    >
                        Contact Me
                    </a>
                </div>
            </div>
        </section>
    );
}
