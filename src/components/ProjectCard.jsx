import React, { useState } from 'react';
import { X, Github, ExternalLink, Calendar, Users, Target } from 'lucide-react';

const ProjectCard = ({ project }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
        {/* Card */}
        <div 
            onClick={() => setIsOpen(true)}
            className="group bg-white p-6 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 cursor-pointer transform hover:-translate-y-2"
        >
            {/* Project Image/Thumbnail */}
            <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-pink-100 rounded-xl mb-4 flex items-center justify-center overflow-hidden">
                <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {project.icon || '🚀'}
                </div>
            </div>

            <h3 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-blue-600 transition-colors">
            {project.title}
            </h3>
            
            <p className="text-gray-600 mb-4 line-clamp-2">
            {project.description}
            </p>
            
            {/* Tech Stack Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.slice(0, 3).map((tech, index) => (
                    <span 
                    key={index} 
                    className="text-xs font-semibold px-3 py-1 bg-gradient-to-r from-blue-50 to-pink-50 text-blue-600 rounded-full border border-blue-100"
                    >
                    {tech}
                    </span>
                ))}
                {project.techStack.length > 3 && (
                    <span className="text-xs font-semibold px-3 py-1 bg-gray-100 text-gray-600 rounded-full">
                    +{project.techStack.length - 3} more
                    </span>
                )}
            </div>
            
            <div className="text-sm text-blue-600 font-medium group-hover:underline">
            Lihat Detail →
            </div>
        </div>

        {/* Modal */}
        {isOpen && (
            <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
            onClick={() => setIsOpen(false)}
            >
                <div 
                    className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-[slideUp_0.3s_ease-out]"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Modal Header */}
                    <div className="sticky top-0 bg-white border-b border-gray-100 px-8 py-6 flex items-start justify-between rounded-t-3xl">
                        <div className="flex-1">
                            <h2 className="text-3xl font-bold text-gray-800 mb-2">
                            {project.title}
                            </h2>
                            <p className="text-gray-600">{project.tagline || project.description}</p>
                        </div>
                        <button 
                            onClick={() => setIsOpen(false)}
                            className="ml-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <X className="w-6 h-6 text-gray-600" />
                        </button>
                    </div>

                    {/* Modal Content */}
                    <div className="px-8 py-6">
                        {/* Project Image */}
                        <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-pink-100 rounded-2xl mb-6 flex items-center justify-center">
                            <div className="text-8xl">
                            {project.icon || '🚀'}
                        </div>
                    </div>

                    {/* Project Details */}
                    <div className="space-y-6">
                        {/* Description */}
                        <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                                <Target className="w-5 h-5 text-blue-600" />
                                Deskripsi Proyek
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                {project.fullDescription || project.description}
                            </p>
                        </div>

                        {/* Key Features */}
                        {project.features && (
                        <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3">
                            ✨ Key Features
                            </h3>
                            <ul className="space-y-2">
                            {project.features.map((feature, index) => (
                                <li key={index} className="flex items-start gap-3 text-gray-700">
                                    <span className="text-pink-500 mt-1">▸</span>
                                    <span>{feature}</span>
                                </li>
                            ))}
                            </ul>
                        </div>
                        )}

                        {/* Tech Stack */}
                        <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3">
                                🛠️ Tech Stack
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {project.techStack.map((tech, index) => (
                                <span 
                                    key={index} 
                                    className="px-4 py-2 bg-gradient-to-r from-blue-50 to-pink-50 text-blue-700 rounded-lg border border-blue-100 font-medium text-sm"
                                >
                                    {tech}
                                </span>
                                ))}
                            </div>
                        </div>

                        {/* Project Stats */}
                        <div className="grid grid-cols-2 gap-4">
                            {project.duration && (
                                <div className="p-4 bg-gray-50 rounded-xl">
                                    <div className="flex items-center gap-2 text-gray-600 mb-1">
                                        <Calendar className="w-4 h-4" />
                                        <span className="text-sm font-medium">Duration</span>
                                    </div>
                                    <p className="text-gray-800 font-semibold">{project.duration}</p>
                                </div>
                            )}
                            {project.team && (
                                <div className="p-4 bg-gray-50 rounded-xl">
                                    <div className="flex items-center gap-2 text-gray-600 mb-1">
                                        <Users className="w-4 h-4" />
                                        <span className="text-sm font-medium">Team</span>
                                    </div>
                                    <p className="text-gray-800 font-semibold">{project.team}</p>
                                </div>
                            )}
                        </div>

                        {/* Challenges & Solutions */}
                        {project.challenges && (
                        <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3">
                            💡 Challenges & Solutions
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                            {project.challenges}
                            </p>
                        </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-4 pt-4">
                            <a 
                                href={project.liveLink} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 text-white bg-gradient-to-r from-blue-600 to-pink-500 rounded-xl hover:shadow-lg transition-all duration-300 font-medium"
                            >
                                <ExternalLink className="w-5 h-5" />
                                Live Demo
                            </a>
                            <a 
                                href={project.githubLink} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 text-gray-700 border-2 border-gray-300 rounded-xl hover:border-blue-600 hover:text-blue-600 transition-all duration-300 font-medium"
                            >
                                <Github className="w-5 h-5" />
                                GitHub Repo
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        )}

        <style jsx>{`
            @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
            }
            @keyframes slideUp {
            from { 
                opacity: 0;
                transform: translateY(20px);
            }
            to { 
                opacity: 1;
                transform: translateY(0);
            }
            }
            @keyframes slideIn {
            from { width: 0; }
            to { width: 100%; }
            }
        `}</style>
        </>
    );
};

export default ProjectCard;