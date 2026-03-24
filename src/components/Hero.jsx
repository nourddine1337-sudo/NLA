import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';

/**
 * Hero Component - Main landing section with glitch effect
 */
function Hero({ onOpenCV }) {
  const [glitchActive, setGlitchActive] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setGlitchActive(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center pt-16 px-6 relative overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-electric-purple/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-12 items-center relative z-10">
        {/* Left Content - 60% */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-3 space-y-8"
        >
          {/* Name with Glitch Effect */}
          <div className="relative">
            <h1 className={`text-6xl md:text-8xl font-black font-inter-tight tracking-tight ${glitchActive ? 'glitch' : ''}`}>
              <span className="bg-gradient-to-r from-electric-blue via-electric-green to-electric-purple bg-clip-text text-transparent">
                NOUREDDINE
              </span>
            </h1>
            {/* Glitch layers */}
            {glitchActive && (
              <>
                <h1 className="absolute top-0 left-0 text-6xl md:text-8xl font-black font-inter-tight tracking-tight text-electric-blue/50 translate-x-0.5"></h1>
                <h1 className="absolute top-0 left-0 text-6xl md:text-8xl font-black font-inter-tight tracking-tight text-electric-purple/50 -translate-x-0.5"></h1>
              </>
            )}
          </div>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-300 font-light">
            Creative Technologist <span className="text-electric-blue">|</span>{' '}
            <span className="text-electric-blue">Designer</span> ×{' '}
            <span className="text-electric-green">Hardware Master</span>
          </p>

          {/* Location Tag */}
          <div className="flex items-center space-x-2 text-gray-400">
            <MapPin size={18} className="text-electric-blue" />
            <span>Based in Casablanca</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={onOpenCV}
              className="group flex items-center space-x-2 px-8 py-4 bg-electric-blue hover:bg-electric-blue/80 text-navy font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg shadow-electric-blue/25"
            >
              <span>View Resume</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
            <a
              href="#projects"
              className="flex items-center space-x-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all duration-200 backdrop-blur-sm"
            >
              <span>Latest Work</span>
            </a>
          </div>
        </motion.div>

        {/* Right Visual - 40% */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, type: "spring", damping: 15 }}
          className="lg:col-span-2 flex justify-center lg:justify-end"
        >
          {/* Futuristic Card with Animated Border */}
          <div className="relative w-72 h-96 md:w-80 md:h-[450px]">
            {/* Animated gradient border container */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-electric-blue via-electric-green to-electric-purple opacity-50 animate-pulse-slow"></div>
            </div>
            
            {/* Glass card */}
            <div className="glass rounded-2xl p-6 h-full flex flex-col justify-between border border-white/10 relative z-10">
              {/* Top Section */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-electric-blue animate-pulse"></div>
                  <span className="text-electric-blue text-sm font-medium">UI/UX Designer</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-electric-green animate-pulse" style={{ animationDelay: '0.3s' }}></div>
                  <span className="text-electric-green text-sm font-medium">Hardware Expert</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-electric-purple animate-pulse" style={{ animationDelay: '0.6s' }}></div>
                  <span className="text-electric-purple text-sm font-medium">Gaming Enthusiast</span>
                </div>
              </div>

              {/* Center Visual */}
              <div className="flex-1 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-electric-blue/20 via-electric-green/20 to-electric-purple/20 border-2 border-white/10 flex items-center justify-center relative">
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-white/20 animate-spin" style={{ animationDuration: '20s' }}></div>
                  <span className="text-4xl font-bold font-inter-tight bg-gradient-to-br from-electric-blue to-electric-purple bg-clip-text text-transparent">N</span>
                </div>
              </div>

              {/* Bottom Stats */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="glass-light rounded-lg p-2">
                  <p className="text-electric-blue font-bold text-lg">5+</p>
                  <p className="text-gray-400 text-xs">Years Exp</p>
                </div>
                <div className="glass-light rounded-lg p-2">
                  <p className="text-electric-green font-bold text-lg">50+</p>
                  <p className="text-gray-400 text-xs">Projects</p>
                </div>
                <div className="glass-light rounded-lg p-2">
                  <p className="text-electric-purple font-bold text-lg">100%</p>
                  <p className="text-gray-400 text-xs">Passion</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;