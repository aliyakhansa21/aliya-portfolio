import React from 'react';

const SkillCard = ({ title, level }) => {
    return (
        <div className="group relative p-6 bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                            {title}
                        </h3>
                        <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                            {getIconForSkill(title)}
                        </span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                    {level}
                    </p>                    
                <div className="mt-4 h-1 w-0 bg-gradient-to-r from-blue-600 to-pink-500 rounded-full group-hover:w-full transition-all duration-500"></div>
            </div>
        </div>
    );
    };

    const getIconForSkill = (skill) => {
    const icons = {
        'Next.js': '⚡',
        'Tailwind CSS': '🎨',
        'React.js': '⚛️',
        'Laravel': '📕',
        'JavaScript (ES6+)': '🟨',
        'Git & GitHub': '🔧',
        'Figma': '🎯',
    };
    return icons[skill] || '💻';
};

export default SkillCard;