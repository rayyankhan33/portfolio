const projects = [
    {
        title: "TORCS-AI-Car-Control",
        desc: "Developed a high-performance autonomous driving agent using XGBoost regressors to predict real-time steering, acceleration, and braking.",
        techs: ["Python", "ML", "TORCS"],
        link: "https://github.com/rayyankhan33/TORCS-AI-Car-Control",
        featured: true
    },
    {
        title: "Personal RAG Assistant",
        desc: "High-performance RAG system using LangChain & Gemini 2.5 Flash. features a custom batch engine with intelligent rate-limiting to prevent 429 errors.",
        techs: ["LangChain", "Gemini 2.5", "Streamlit", "Vector DB"],
        link: "https://github.com/rayyankhan33/personal-rag-bot-",
        variant: "pulse"
    },
    {
        title: "Blood-Donation-Management-System",
        desc: "A comprehensive MERN-stack application designed to streamline blood donation workflows. Features include real-time inventory tracking, user authentication, and automated donor matching.",
        techs: ["MongoDB", "Express", "React", "Node.js", "JavaScript"],
        link: "https://github.com/rayyankhan33/Blood-Donation-Management-System"
    },
    {
        title: "Space-Shooter-ASM",
        desc: "A retro space shooter game built entirely in x86 Assembly (MASM/Irvine32). Demonstrates deep understanding of computer architecture, memory management, and hardware-level interrupts.",
        techs: ["x86 Assembly", "MASM", "Low-level"],
        link: "https://github.com/rayyankhan33/Space-Shooter-ASM",
        variant: "matrix"
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-20 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                    <span className="bg-gradient-to-r from-electric-blue to-purple-500 bg-clip-text text-transparent">
                        Projects
                    </span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => {
                        const isFeatured = project.featured;

                        return (
                            <a
                                key={idx}
                                href={project.link || "#"}
                                target={project.link ? "_blank" : undefined}
                                rel={project.link ? "noopener noreferrer" : undefined}
                                className={`group relative p-8 rounded-2xl bg-white/5 border transition-all duration-300 hover:-translate-y-2 overflow-hidden block
                                ${isFeatured
                                        ? "border-electric-blue shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:shadow-[0_0_30px_rgba(0,255,255,0.4)]"
                                        : project.variant === "matrix"
                                            ? "border-green-500/30 hover:border-green-500 hover:shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                                            : project.variant === "pulse"
                                                ? "border-electric-blue/30 shadow-[0_0_10px_rgba(0,255,255,0.1)] hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] animate-pulse"
                                                : "border-white/10 hover:border-electric-blue/50"
                                    }
                            `}
                            >
                                <div className={`absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100
                                    ${project.variant === "matrix"
                                        ? "bg-green-500/5"
                                        : project.variant === "pulse"
                                            ? "bg-electric-blue/5"
                                            : "bg-gradient-to-b from-electric-blue/5 to-transparent"
                                    }
                                `}></div>

                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className={`text-2xl font-semibold transition-colors ${project.variant === "matrix" ? "text-green-400 font-mono tracking-tighter" :
                                                project.variant === "pulse" ? "text-white group-hover:text-electric-blue" :
                                                    "text-white group-hover:text-electric-blue"
                                            }`}>
                                            {project.variant === "matrix" ? "> " + project.title : project.title}
                                        </h3>
                                        {isFeatured && (
                                            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-black bg-electric-blue rounded-full">
                                                Featured
                                            </span>
                                        )}
                                        {project.variant === "pulse" && (
                                            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-electric-blue border border-electric-blue rounded-full bg-electric-blue/10 whitespace-nowrap animate-pulse">
                                                API Rate-Limit Managed
                                            </span>
                                        )}
                                        {project.variant === "matrix" && (
                                            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-green-500 border border-green-500 rounded font-mono animate-pulse">
                                                SYS.ASM
                                            </span>
                                        )}
                                    </div>

                                    <p className="text-gray-400 mb-6 leading-relaxed">
                                        {project.desc}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.techs.map((tech) => (
                                            <span key={tech} className={`px-3 py-1 text-xs font-medium rounded-full border 
                                                ${project.variant === "matrix"
                                                    ? "bg-green-900/20 text-green-400 border-green-500/30 font-mono"
                                                    : "bg-electric-blue/10 text-electric-blue border-electric-blue/20"
                                                }
                                            `}>
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </a>
                        )
                    })}
                </div>
            </div>
        </section>
    );
}
