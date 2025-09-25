import React, { useState } from 'react';
import { Award, Trophy, Code, Users, GitBranch, Calendar, ArrowLeft } from 'lucide-react';

const Achievements = () => {
  const [flipped, setFlipped] = useState(false);
  const achievements = [
    {
      category: 'Leet code',
      icon: Award,
      title: 'Solved 80+ problems',
      year: '2025',
      description: 'Got 50 days and 100 days of code badges in leetcode and solved 80+ problems in various topics like arrays, linked list, trees, graphs, dynamic programming etc.'
    },
    {
      category: 'HACKATHON',
      icon: Trophy,
      title: 'Best Full Stack Solution',
      year: '2025',
      description: "1. Kalvium Hackathon – Selected as a finalist while leading the team as a backend developer. Built an AI-powered clothing outfit suggestion chatbot. - 2. BITS Hackathon – Participated as a frontend developer in a team project where we developed a movie ticket booking application."
    },
    {
      category: 'SPEAKING',
      icon: Calendar,
      title: 'British English Council',
      year: '2025',
      description: 'Got the highest score of C1-Advanced-505 in "Core Skills Test" and B2-Upper Intermediate-408 in "Speaking test"'
    }
  ];

  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Achievements & <span className="text-orange-500">Recognition</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Showcasing certifications, hackathons, leetcode achievements,
            and professional milestones that define my journey as a developer
          </p>
        </div>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`group bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-orange-500/50 hover:bg-slate-800/80 transition-all duration-300 hover:transform hover:scale-105 ${achievement.category === 'HACKATHON' && flipped ? 'flip-card' : ''}`}
            >
              {achievement.category === 'HACKATHON' && flipped ? (
                <div className="w-full h-full relative flex flex-col items-center justify-center">
                  {/* Back icon in top left */}
                  <button
                    type="button"
                    className="absolute top-4 left-4 p-2 rounded-full hover:bg-orange-100/10 focus:outline-none"
                    onClick={() => setFlipped(false)}
                    aria-label="Go back"
                  >
                    <ArrowLeft size={28} className="text-orange-500" />
                  </button>
                  {/* Certification image links */}
                  <div className="flex flex-col items-center justify-center gap-6 mt-8">
                    <a
                      href="https://drive.google.com/file/d/13l41zZYNWVSJdEseH1AYUQ4FYe-ayOaL/view?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center"
                    >
                      <span className="text-base font-semibold text-orange-500 mb-2">Kalvium Certification</span>
                      <img
                        src="https://drive.google.com/uc?export=view&id=13l41zZYNWVSJdEseH1AYUQ4FYe-ayOaL"
                        alt="Kalvium Certification"
                        className="w-64 h-auto rounded-lg shadow-lg border border-orange-200"
                        onError={e => { e.target.style.display = 'none'; }}
                      />
                    </a>
                    <a
                      href="https://drive.google.com/file/d/1qSH9JhXtjkkZb36jB4RXU9pLONhV5xnl/view?usp=drive_link"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center"
                    >
                      <span className="text-base font-semibold text-orange-500 mb-2">BITS Hackathon</span>
                      <img
                        src="https://drive.google.com/uc?export=view&id=1qSH9JhXtjkkZb36jB4RXU9pLONhV5xnl"
                        alt="BITS Hackathon"
                        className="w-64 h-auto rounded-lg shadow-lg border border-orange-200"
                        onError={e => { e.target.style.display = 'none'; }}
                      />
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  {/* Category Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-orange-500 bg-orange-500/10 px-3 py-1 rounded-full">
                      {achievement.category}
                    </span>
                    <span className="text-sm text-gray-400 font-medium">
                      {achievement.year}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-500/30 transition-colors duration-200">
                    <achievement.icon size={24} className="text-orange-500" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-500 transition-colors duration-200">
                    {achievement.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed">
                    {achievement.description}
                  </p>

                  {/* See Certifications link for Hackathon card */}
                  {achievement.category === 'HACKATHON' && (
                    <button
                      type="button"
                      className="inline-block mt-4 text-orange-500 hover:text-orange-400 font-semibold underline text-sm"
                      onClick={() => setFlipped(true)}
                    >
                      See Certifications
                    </button>
                  )}

                  {/* Hover Effect Line */}
                  <div className="w-0 h-0.5 bg-gradient-to-r from-orange-500 to-pink-500 group-hover:w-full transition-all duration-300 mt-4"></div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="mt-20 bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl p-8 border border-slate-700">
          <div className="grid grid-cols-3 gap-8 justify-center items-center">
            <div className="flex flex-col items-center justify-center">
              <div className="text-4xl font-bold text-orange-500 mb-2">2</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Certifications</div>
            </div>
            <div className="flex flex-col items-center justify-center">
              <div className="text-4xl font-bold text-orange-500 mb-2">2</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Hackathon participated</div>
            </div>
            <div className="flex flex-col items-center justify-center">
              <div className="text-4xl font-bold text-orange-500 mb-2">80+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">leetcode problems</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;