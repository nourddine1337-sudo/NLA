import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight } from 'lucide-react';

/**
 * Navigation Component - Sticky header with CV button
 */
function Navigation({ onOpenCV }) {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", damping: 20, stiffness: 100 }}
      className="fixed top-0 left-0 right-0 z-40 glass-light border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-electric-blue to-electric-purple rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl font-inter-tight">N</span>
            </div>
            <span className="text-white font-semibold text-lg hidden sm:inline">Noureddine</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-gray-300 hover:text-electric-blue transition-colors duration-200">About</a>
            <a href="#expertise" className="text-gray-300 hover:text-electric-green transition-colors duration-200">Expertise</a>
            <a href="#projects" className="text-gray-300 hover:text-electric-purple transition-colors duration-200">Projects</a>
          </div>

          {/* CV Button */}
          <button
            onClick={onOpenCV}
            className="flex items-center space-x-2 px-4 py-2 bg-electric-blue/10 hover:bg-electric-blue/20 border border-electric-blue/30 rounded-lg transition-all duration-200 group"
          >
            <FileText size={18} className="text-electric-blue group-hover:scale-110 transition-transform duration-200" />
            <span className="text-electric-blue font-medium hidden sm:inline">View Resume</span>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

export default Navigation;