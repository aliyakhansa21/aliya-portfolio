import React, { useState, useEffect } from 'react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [isMenuOpen, setIsMenuOpen] = useState(false); // STATE BARU UNTUK MENU MOBILE

    const navItems = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'projects', label: 'Portfolio' }
        // { id: 'skills', label: 'Skills' } // Anda bisa tambahkan skills jika ada di Navbar desktop
    ];

    useEffect(() => {
        const handleScroll = () => {
        setIsScrolled(window.scrollY > 50);
        
        // Detect active section
        const sections = ['home', 'about', 'skills', 'projects'];
        const current = sections.find(section => {
            const element = document.getElementById(section);
            if (element) {
            // Cek jika elemen berada di sekitar bagian atas viewport
            const rect = element.getBoundingClientRect();
            return rect.top <= 100 && rect.bottom >= 100;
            }
            return false;
        });

        if (current) setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMenuOpen(false); // Tutup menu setelah navigasi
        }
    };

    // Toggle menu
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav 
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled 
                ? 'bg-white/95 backdrop-blur-sm shadow-lg' 
                : 'bg-transparent'
            }`}
        >
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <button 
                        onClick={() => scrollToSection('home')}
                        className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-pink-500 bg-clip-text text-transparent hover:scale-105 transition-transform"
                    >
                        Aliya's Portfolio
                    </button>

                    {/* Navigation Links (Desktop) */}
                    <div className="hidden md:flex space-x-8">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                                activeSection === item.id
                                    ? 'text-blue-600'
                                    : 'text-gray-700 hover:text-blue-600'
                                }`}
                            >
                                {item.label}
                                {activeSection === item.id && (
                                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-pink-500 animate-[slideIn_0.3s_ease-out]" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* CTA Button (Desktop) */}
                    <a
                        href="mailto:aliyakamaliya21@gmail.com"
                        className="hidden md:block px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-pink-500 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300"
                    >
                        Contact Me
                    </a>

                    {/* Mobile Menu Button (Menggunakan toggleMenu) */}
                    <button 
                        onClick={toggleMenu}
                        className="md:hidden p-2 text-gray-700 hover:text-blue-600 z-50"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {/* Icon Hamburger atau Close (Conditional Rendering) */}
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* MOBILE MENU DROPDOWN */}
            <div 
                className={`md:hidden absolute w-full transition-all duration-300 ease-in-out transform origin-top ${
                    isMenuOpen 
                    ? 'max-h-screen opacity-100 scale-y-100 pt-2 pb-4 bg-white/95 backdrop-blur-sm shadow-xl' 
                    : 'max-h-0 opacity-0 scale-y-0'
                }`}
            >
                <div className="flex flex-col space-y-2 px-4">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium transition-colors ${
                                activeSection === item.id
                                    ? 'text-blue-600 bg-blue-50/70'
                                    : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                    {/* CTA Button Mobile */}
                    <a
                        href="mailto:aliyakamaliya21@gmail.com"
                        className="mt-4 block w-full text-center px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-pink-500 rounded-full hover:shadow-lg transition-all duration-300"
                    >
                        Contact Me
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;