import React from 'react';
import { ChevronDown, Code, Database, Server } from 'lucide-react';

const Hero = () => {
  const handleViewWork = () => {
    document.querySelector('#portfolio').scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollDown = () => {
    document.querySelector('#about').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        {/* Profile Image Container */}
        <div className="relative inline-block mb-8">
          <div className="w-48 h-48 mx-auto relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full animate-pulse"></div>
            <div className="absolute inset-2 bg-slate-900 rounded-full flex items-center justify-center">
              <div className="w-32 h-32 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full flex items-center justify-center">
                <Code size={48} className="text-slate-900" />
              </div>
            </div>
          </div>
          
          {/* Floating Icons */}
          <div className="absolute -top-4 -right-4 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center animate-bounce">
            <Server size={20} className="text-white" />
          </div>
          <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center animate-bounce" style={{animationDelay: '0.5s'}}>
            <Database size={20} className="text-white" />
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          I'm a <span className="text-orange-500">Full Stack</span><br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400">
            MERN Developer
          </span><br />
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed">
          Crafting scalable web applications with MongoDB, Express.js, React, and Node.js. 
          Passionate about clean code, modern design, and seamless user experiences.
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {['React', 'Node.js', 'MongoDB', 'Express.js', 'GraphQL', 'REST APIs','Django'].map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-full text-sm font-medium text-gray-300 hover:border-orange-500 transition-colors duration-200"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={handleViewWork}
          className="inline-flex items-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25"
        >
          VIEW MY WORK
        </button>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <button
            onClick={handleScrollDown}
            className="animate-bounce text-gray-400 hover:text-orange-500 transition-colors duration-200"
          >
            <ChevronDown size={32} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;