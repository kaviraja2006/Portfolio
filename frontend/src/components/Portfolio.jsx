import React, { useState } from 'react';
import { ExternalLink, Github, Filter } from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const projects = [
    {
      id: 1,
      title: 'Stylux-AI',
      category: ['WEB APP', 'API'],
      tags: ['React', 'Python', 'MongoDB',"OpenRouter"],
      image: '/assets/images/stylux ai.png',
      liveUrl: 'https://stylux-ai.vercel.app/',
      githubUrl: 'https://github.com/kaviraja2006/STYLUX-AI.git',
      description: 'An AI-powered fashion assistant that recommends personalized outfits tailored to your occasion, local climate, and unique skin tone. It analyzes contextual factors and style preferences to curate looks that enhance your appearance and confidence. This smart wardrobe companion ensures you’re always dressed appropriately, stylishly, and effortlessly.'
    },
    {
      id: 2,
      title: 'Teamer',
      category: 'REAL-TIME',
      tags: ['React', 'Socket.io', 'Express', 'MongoDB','GraphQL'],
      image: '/assets/images/Teamer.png',
      liveUrl: 'https://teamerwork.netlify.app/',
      githubUrl: 'https://github.com/kalviumcommunity/S81_KaviRaja-M_Capstone_Teamer.git',
      description: "Teamer is a team collaboration app that goes beyond real-time chat. It lets teams create groups, assign and track tasks, visualize member performance with graphs, and even handle payments for freelancing projects."
    },
    {
      id: 3,
      title: 'Docu-Genie',
      category: ['WEB APP','API'],
      tags: ['React', 'Node.js', 'MongoDB','OpenRouter'],
      image: '/assets/images/Docugenie (2).png',
      liveUrl: 'https://docugenie-ai.netlify.app/',
      githubUrl: 'https://github.com/kalviumcommunity/S81-DOCU-GENIE.git',
      description: 'An AI chatbot that intelligently analyzes any text document (pdf,docx,etc.), providing clear explanations and concise answers to your queries. It simplifies complex content, highlights key insights, and helps you grasp the document’s meaning quickly and efficiently.'
    }
  ];

  const categories = ['ALL', 'WEB APP', 'REAL-TIME', 'API'];

  const filteredProjects = activeFilter === 'ALL'
    ? projects
    : projects.filter(project =>
        Array.isArray(project.category)
          ? project.category.includes(activeFilter)
          : project.category === activeFilter
      );

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            My <span className="text-orange-500">Portfolio</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
            Showcasing a diverse range of full-stack projects built with modern technologies 
            and best practices in web development
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  activeFilter === category
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                    : 'bg-slate-800 text-gray-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-orange-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Links Overlay */}
                <div className="absolute inset-0 flex items-center justify-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white hover:bg-orange-600 transition-colors duration-200"
                  >
                    <ExternalLink size={20} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center text-white hover:bg-slate-600 transition-colors duration-200"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-orange-500 bg-orange-500/10 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-200">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 bg-slate-700 text-gray-300 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex items-center justify-between">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 font-medium text-sm transition-colors duration-200"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-white font-medium text-sm transition-colors duration-200"
                  >
                    <Github size={16} />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105">
            <Filter size={20} />
            VIEW ALL PROJECTS
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;