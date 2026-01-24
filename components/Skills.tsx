export default function Skills() {
    return (
        <section id="skills" className="py-24 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                    <span className="bg-gradient-to-r from-purple-500 to-electric-blue bg-clip-text text-transparent">
                        Technical Arsenal
                    </span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(180px,auto)]">

                    {/* 1. AI & Machine Learning (Large - Spans 2 cols) */}
                    <div className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-electric-blue/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(0,255,255,0.15)] p-8 flex flex-col justify-between">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-electric-blue/10 rounded-full blur-[80px] -mr-16 -mt-16 pointer-events-none"></div>

                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-3 h-3 rounded-full bg-electric-blue animate-pulse"></div>
                                <h3 className="text-2xl font-bold text-white">Machine Learning & AI</h3>
                            </div>
                            <p className="text-gray-400 max-w-md mb-6">
                                Building intelligent agents and predictive models using state-of-the-art frameworks.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {['XGBoost', 'PyTorch', 'Scikit-learn', 'Neural Networks', 'Data Science'].map(tech => (
                                    <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-sm text-electric-blue group-hover:bg-electric-blue/10 transition-colors">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Decorative Neural Node Visual */}
                        <div className="absolute bottom-6 right-6 md:right-12 opacity-30 group-hover:opacity-60 transition-opacity">
                            <svg width="120" height="120" viewBox="0 0 100 100" fill="none" className="animate-[spin_10s_linear_infinite]">
                                <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" className="text-electric-blue" strokeDasharray="5 5" />
                                <circle cx="50" cy="50" r="20" className="fill-electric-blue/30" />
                                <circle cx="20" cy="20" r="4" className="fill-white" />
                                <circle cx="80" cy="80" r="4" className="fill-white" />
                                <circle cx="80" cy="20" r="4" className="fill-white" />
                                <circle cx="20" cy="80" r="4" className="fill-white" />
                                <path d="M20 20 L80 80 M80 20 L20 80" stroke="currentColor" strokeWidth="0.5" className="text-electric-blue" />
                            </svg>
                        </div>
                    </div>

                    {/* 2. Low-Level Engineering (Tall/Medium - Spans 1 col, 2 rows) */}
                    <div className="md:col-span-1 md:row-span-2 group relative overflow-hidden rounded-3xl bg-black/40 backdrop-blur-md border border-white/10 hover:border-green-500/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(34,197,94,0.2)] p-8 flex flex-col">
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50"></div>

                        <div className="relative z-10 h-full flex flex-col">
                            <div className="mb-6">
                                <h3 className="text-xl font-bold text-white mb-1">Low-Level Engineering</h3>
                                <p className="text-gray-400 text-sm">Hardware-level optimization.</p>
                            </div>

                            <div className="font-mono text-xs text-green-400 bg-black/60 p-4 rounded-lg border border-green-500/20 mb-6 flex-grow overflow-hidden select-none">
                                <p className="opacity-50">; x86 Assembly</p>
                                <p>section .text</p>
                                <p>&nbsp;&nbsp;global _start</p>
                                <p>_start:</p>
                                <p>&nbsp;&nbsp;mov eax, 1</p>
                                <p>&nbsp;&nbsp;mov ebx, 0</p>
                                <p>&nbsp;&nbsp;int 0x80</p>
                                <br />
                                <p className="text-blue-400">// C++ Pointer Magic</p>
                                <p>void* ptr = &mem;</p>
                                <p>unsafe_op(ptr);</p>
                                <span className="inline-block w-2 h-4 bg-green-500 animate-pulse mt-2"></span>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {['x86 Assembly', 'C++', 'Memory Mgmt'].map(tech => (
                                    <span key={tech} className="px-2 py-1 bg-green-900/20 border border-green-500/30 rounded text-xs text-green-400">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 3. Full-Stack Web (Medium - Spans 1 col) */}
                    <div className="md:col-span-1 group relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-electric-blue/50 transition-all duration-500 hover:-translate-y-1 p-6">
                        <h3 className="text-xl font-bold text-white mb-4">Full-Stack Dev</h3>
                        <div className="flex flex-wrap gap-2 mb-4">
                            <div className="p-2 bg-black/30 rounded-lg border border-white/5">
                                <span className="text-electric-blue font-bold">MERN</span>
                            </div>
                            <span className="text-gray-400 text-sm flex items-center">Stack</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {['Next.js', 'React', 'Node.js', 'Tailwind'].map(tech => (
                                <span key={tech} className="px-2 py-1 bg-white/5 rounded text-xs text-gray-300">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* 4. Education (Small - Spans 1 col) */}
                    <div className="md:col-span-1 group relative overflow-hidden rounded-3xl bg-gradient-to-br from-electric-blue/10 to-purple-500/10 backdrop-blur-md border border-white/10 hover:border-electric-blue/50 transition-all duration-500 hover:-translate-y-1 p-6 flex flex-col justify-center">
                        <p className="text-xs text-electric-blue uppercase tracking-widest font-bold mb-2">Education</p>
                        <h3 className="text-2xl font-bold text-white">FAST-NUCES</h3>
                        <p className="text-gray-400 text-sm mt-1">BS Computer Science</p>
                        {/*<p className="text-gray-500 text-xs mt-4">2022 - 2026</p>*/}
                    </div>
                </div>
            </div>
        </section>
    );
}
