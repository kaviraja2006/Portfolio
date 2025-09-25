import React from 'react';
import { Heart, Code } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Logo and Copyright */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Code size={24} className="text-orange-500" />
              <span className="text-xl font-bold">
                <span className="text-orange-500">Kavi</span>
                <span className="text-white">Raja</span>
              </span>
            </div>
            <div className="hidden md:block w-px h-6 bg-slate-700"></div>
          </div>

          {/* Made with love message */}
          <div className="flex items-center space-x-2 text-gray-400 text-sm">
            <span>Made with</span>
            <Heart size={16} className="text-red-500 animate-pulse" />
            <span>using React & Node.js</span>
          </div>

          {/* Quick Links */}
          <div className="flex items-center space-x-6">
            <button
              onClick={() => document.querySelector('#home').scrollIntoView({ behavior: 'smooth' })}
              className="text-gray-400 hover:text-orange-500 transition-colors duration-200 text-sm"
            >
              Back to Top
            </button>
            <a
              href="mailto:hello@developer.com"
              className="text-gray-400 hover:text-orange-500 transition-colors duration-200 text-sm"
            >
              Contact
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;