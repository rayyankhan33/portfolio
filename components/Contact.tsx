"use client";

import { useState, useEffect, useRef } from 'react';

type Message = {
    id: number;
    text: string;
    sender: 'bot' | 'user';
    copyableText?: string;
};

export default function Contact() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [showOptions, setShowOptions] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const initialGreeting = "Hi! I am Rayyan’s AI agent. I specialize in XGBoost and autonomous systems. How can I help you connect with him?";

    // Auto-scroll to bottom
    useEffect(() => {
        if (messages.length > 0 || isTyping) {
            messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages, isTyping]);

    // Trigger greeting on scroll
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasStarted) {
                    setHasStarted(true);
                    typeMessage(initialGreeting, true);
                }
            },
            { threshold: 0.5 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [hasStarted]);

    const typeMessage = (text: string, showOptionsAfter: boolean = false) => {
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, { id: Date.now(), text, sender: 'bot' }]);
            if (showOptionsAfter) {
                setShowOptions(true);
            }
        }, 1500);
    };

    const handleAction = (action: 'linkedin' | 'email' | 'resume') => {
        // Hide options immediately after selection
        setShowOptions(false);

        // Add user choice
        setMessages(prev => [...prev, {
            id: Date.now(),
            text: action === 'linkedin' ? "Get LinkedIn" : action === 'email' ? "Send Email" : "Download Resume",
            sender: 'user'
        }]);

        // Reply Logic
        if (action === 'linkedin') {
            typeMessage("Opening Rayyan’s LinkedIn now...", false);

            setTimeout(() => {
                window.open('https://linkedin.com/in/rayyankhan33', '_blank');
                // Follow up after action
                setTimeout(() => {
                    typeMessage("I've opened that for you! Is there anything else you need, or would you like my other contact link?", true);
                }, 1000);
            }, 3000);

        } else if (action === 'email') {
            typeMessage("Starting a draft to Rayyan...", false);

            setTimeout(() => {
                // Navigation handled by button click directly.

                setTimeout(() => {
                    // Add manual message with copyable text
                    setMessages(prev => [...prev, {
                        id: Date.now(),
                        text: "If the link failed, copy this: rayyankhancontact1@gmail.com",
                        sender: 'bot',
                        copyableText: "rayyankhancontact1@gmail.com"
                    }]);

                    setTimeout(() => {
                        typeMessage("I've opened that for you! Is there anything else you need, or would you like my other contact link?", true);
                    }, 1500);
                }, 2000);
            }, 2000);
        } else if (action === 'resume') {
            typeMessage("Starting the download for Rayyan’s Resume...", false);

            setTimeout(() => {
                // Download handled by anchor tag click
                typeMessage("I've started that for you! Is there anything else you need?", true);
            }, 2500);
        }
    };

    return (
        <section id="contact" ref={sectionRef} className="py-24 px-6 min-h-[60vh] flex items-center justify-center relative">
            {/* Background ambience */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-transparent pointer-events-none"></div>

            <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] relative z-10">
                {/* Header */}
                <div className="p-4 bg-white/5 border-b border-white/5 flex items-center gap-3">
                    <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-electric-blue/20 flex items-center justify-center border border-electric-blue/50">
                            <svg className="w-6 h-6 text-electric-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-black"></div>
                    </div>
                    <div>
                        <h3 className="font-bold text-white text-sm">AI Assistant</h3>
                        <p className="text-xs text-electric-blue animate-pulse">Online</p>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="h-80 p-4 overflow-y-auto space-y-4 bg-black/40 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] p-3 text-sm rounded-2xl ${msg.sender === 'user'
                                ? 'bg-electric-blue text-black rounded-tr-none font-medium'
                                : 'bg-white/10 text-gray-200 rounded-tl-none border border-white/5'
                                } animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                                {msg.text}
                                {msg.copyableText && (
                                    <button
                                        onClick={() => {
                                            navigator.clipboard.writeText(msg.copyableText!);
                                            alert("Copied: " + msg.copyableText);
                                        }}
                                        className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/10 hover:bg-electric-blue hover:text-black transition-colors"
                                        title="Copy Email"
                                    >
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="p-3 rounded-2xl bg-white/10 rounded-tl-none border border-white/5 flex gap-1 items-center">
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Controls */}
                <div className="p-4 bg-white/5 border-t border-white/5 min-h-[80px] flex items-center justify-center">
                    {showOptions ? (
                        <div className="flex gap-2 justify-center flex-wrap animate-in fade-in slide-in-from-bottom-2 duration-500">
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleAction('linkedin');
                                }}
                                className="px-4 py-2 rounded-full border border-electric-blue/30 text-electric-blue hover:bg-electric-blue hover:text-black transition-all text-sm font-medium backdrop-blur-sm shadow-[0_0_15px_rgba(0,255,255,0.1)] hover:shadow-[0_0_25px_rgba(0,255,255,0.3)]"
                            >
                                Get LinkedIn
                            </button>
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    // Direct trigger as requested
                                    window.open('mailto:rayyankhancontact1@gmail.com', '_self');
                                    handleAction('email');
                                }}
                                className="px-4 py-2 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all text-sm font-medium backdrop-blur-sm"
                            >
                                Send Email
                            </button>
                            <a
                                href="/Rayyan_Khan_Resume_Final.pdf"
                                download
                                onClick={() => handleAction('resume')}
                                className="px-4 py-2 rounded-full border border-electric-blue/30 text-electric-blue hover:bg-electric-blue hover:text-black transition-all text-sm font-medium backdrop-blur-sm shadow-[0_0_15px_rgba(0,255,255,0.1)] hover:shadow-[0_0_25px_rgba(0,255,255,0.3)] cursor-pointer flex items-center justify-center"
                            >
                                Download Resume
                            </a>
                        </div>
                    ) : (
                        hasStarted && !isTyping && messages.length === 0 ? (
                            <p className="text-center text-xs text-gray-500">Initializing connection...</p>
                        ) : null
                    )}
                </div>
            </div>
        </section>
    );
}
