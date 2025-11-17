import React from 'react';
import { Linkedin, Github, Mail, Heart } from 'lucide-react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-pink-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
            <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-3 bg-gradient-to-r from-blue-400 to-pink-400 bg-clip-text text-transparent">
                Let's Work Together!
            </h3>
            <p className="text-gray-300 text-lg mb-8">
                Reach me at this link email or through my social media channels.
            </p>
            
            {/* Social Links */}
            <div className="flex justify-center items-center gap-6 mb-8">
                <a 
                href="https://linkedin.com/in/aliya-khansa-kamaliya" 
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 bg-white/10 backdrop-blur-sm rounded-full hover:bg-blue-600 transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
                >
                <Linkedin className="w-6 h-6" />
                </a>

                <a 
                href="https://github.com/aliyakhansa21" 
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 bg-white/10 backdrop-blur-sm rounded-full hover:bg-gray-700 transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
                >
                <Github className="w-6 h-6" />
                
                </a>
                <a 
                href="mailto:aliyakamaliya21@gmail.com"
                className="group p-4 bg-white/10 backdrop-blur-sm rounded-full hover:bg-pink-600 transition-all duration-300 hover:scale-110"
                aria-label="Email"
                >
                <Mail className="w-6 h-6" />
                </a>
            </div>

            {/* Email Button */}
            <a
                href="mailto:aliyakamaliya21@gmail.com"
                className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-pink-500 text-white rounded-full font-medium hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
                aliyakamaliya21@gmail.com
            </a>
            </div>

            {/* Divider */}
            <div className="border-t border-white/10 my-8"></div>

            {/* Bottom Section */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p className="flex items-center gap-2">
                Dibuat dengan <Heart className="w-4 h-4 text-pink-500 animate-pulse" /> 
                menggunakan Next.js & Tailwind CSS
            </p>
            <p>
                © 2025 Portfolio Aliya Khansa Kamaliya. All rights reserved.
            </p>
            </div>

            {/* Back to Top Button */}
            <button
            onClick={scrollToTop}
            className="absolute right-8 bottom-8 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-blue-600 transition-all duration-300 group"
            aria-label="Back to top"
            >
            <svg 
                className="w-6 h-6 group-hover:-translate-y-1 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
            </button>
        </div>
        </footer>
    );
};

export default Footer;