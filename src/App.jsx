import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import Projects from './components/Projects';
import CVModal from './components/CVModal';

/**
 * Main App Component - Hybrid Portfolio
 */
function App() {
  const [isCVOpen, setIsCVOpen] = useState(false);

  return (
    <div className="bg-navy min-h-screen text-white overflow-x-hidden">
      {/* Navigation */}
      <Navigation onOpenCV={() => setIsCVOpen(true)} />

      {/* Main Content */}
      <main>
        <Hero onOpenCV={() => setIsCVOpen(true)} />
        <BentoGrid />
        <Projects />
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500 text-sm">
            © 2024 Noureddine. Crafted with passion in Casablanca.
          </p>
        </div>
      </footer>

      {/* CV Modal */}
      <AnimatePresence>
        {isCVOpen && <CVModal isOpen={isCVOpen} onClose={() => setIsCVOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

export default App;