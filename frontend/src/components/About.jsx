import React from 'react';
import { Download, Code2, Database, Server, Smartphone, Globe, Shield } from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'React.js', icon: Code2, level: 95 },
    { name: 'Node.js', icon: Server, level: 90 },
    { name: 'MongoDB', icon: Database, level: 85 },
    { name: 'Express.js', icon: Globe, level: 90 },
    { name: 'REST APIs', icon: Smartphone, level: 92 },
    { name: 'GraphQL', icon: Code2, level: 80 },
    { name: 'Authentication', icon: Shield, level: 88 },
    { name: 'Deployment', icon: Server, level: 85 }
  ];

  const handleDownloadResume = () => {
  // Download the actual resume from the public folder
  const link = document.createElement('a');
  link.href = '/assets/kaviraja.pdf'; // Public folder path for Vite/React
  link.download = 'KavirajaResume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  };

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                I'm a Full Stack Developer,{' '}
                <span className="text-orange-500">MERN Specialist</span>{' '}
              </h2>
              
              <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                <p>
                  I’m a passionate full-stack web developer who loves building modern, user-friendly applications with the MERN stack. 
                  I enjoy transforming ideas into functional, scalable solutions that not only work smoothly but also look great.
                </p>
                
                <p>
                  My strengths include developing responsive frontends with React, building secure and efficient backends with Node.js and Express, and managing data effectively using MongoDB. 
                  I’m always curious to learn new tools, frameworks, and best practices to stay on top of the latest trends in web development.
                </p>
                
                <p>
                  When I’m not coding, I spend time exploring new technologies, 
                  contributing to personal projects, and improving my skills to grow as a developer.
                </p>
              </div>
            </div>

            <button
              onClick={handleDownloadResume}
              className="inline-flex items-center gap-3 px-6 py-3 bg-transparent border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              <Download size={20} />
              DOWNLOAD RESUME
            </button>
          </div>

          {/* Right Column - Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-8">Technical Skills</h3>
            
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name} className="group flex items-center gap-3 p-3 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors duration-200">
                  <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center group-hover:bg-orange-500/30 transition-colors duration-200">
                    <skill.icon size={18} className="text-orange-500" />
                  </div>
                  <span className="text-white font-medium text-lg">{skill.name}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-slate-700">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500 mb-1">3</div>
                <div className="text-sm text-gray-400">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500 mb-1">80+</div>
                <div className="text-sm text-gray-400">Problems solved in leetcode</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500 mb-1">3</div>
                <div className="text-sm text-gray-400">Hackathons participated</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;