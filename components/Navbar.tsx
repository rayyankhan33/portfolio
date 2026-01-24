import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <Link href="/" className="text-xl font-bold tracking-tighter bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
                    MRK
                </Link>
                <div className="hidden md:flex gap-8">
                    {['Home', 'Projects', 'Skills', 'Contact'].map((item) => (
                        <Link
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-sm font-medium text-gray-300 hover:text-electric-blue transition-colors duration-300 uppercase tracking-wide"
                        >
                            {item}
                        </Link>
                    ))}
                </div>
                <div className="md:hidden">
                    {/* Mobile menu placeholder - can be expanded later */}
                    <span className="text-electric-blue">///</span>
                </div>
            </div>
        </nav>
    );
}
