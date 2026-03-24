import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Mail, X } from 'lucide-react';

/**
 * CV Modal Component - Sleek PDF viewer modal
 */
function CVModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('noureddine@example.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="glass w-full max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <FileText className="text-electric-blue" size={24} />
            <h2 className="text-xl font-bold font-inter-tight">Noureddine - Curriculum Vitae</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content - Simulated PDF Viewer */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <div className="bg-white/5 rounded-xl p-8 space-y-6">
            {/* Profile Section */}
            <div className="text-center">
              <h1 className="text-4xl font-bold font-inter-tight mb-2">NOUREDDINE</h1>
              <p className="text-electric-blue text-lg">Creative Technologist</p>
              <p className="text-gray-400 mt-2">UI/UX Designer × PC Hardware Expert × Gamer</p>
              <p className="text-gray-500 text-sm mt-1">Based in Casablanca, Morocco</p>
            </div>

            {/* Contact Info */}
            <div className="flex justify-center space-x-6 pt-4 border-t border-white/10">
              <a href="mailto:noureddine@example.com" className="text-gray-400 hover:text-electric-blue transition-colors">
                noureddine@example.com
              </a>
            </div>

            {/* Experience */}
            <div className="space-y-4 pt-6">
              <h3 className="text-xl font-bold font-inter-tight text-electric-blue">Experience</h3>
              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold">Senior UI/UX Designer</h4>
                  <p className="text-gray-400 text-sm">2022 - Present</p>
                  <p className="text-gray-500 text-sm mt-1">Leading design systems and user research for enterprise applications</p>
                </div>
                <div>
                  <h4 className="font-semibold">PC Hardware Specialist</h4>
                  <p className="text-gray-400 text-sm">2020 - Present</p>
                  <p className="text-gray-500 text-sm mt-1">Custom builds, thermal optimization, and retro-fit modifications</p>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-4 pt-6">
              <h3 className="text-xl font-bold font-inter-tight text-electric-blue">Skills</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-electric-green">Design</h4>
                  <p className="text-gray-400 text-sm">Figma, Adobe XD, Prototyping, Design Systems</p>
                </div>
                <div>
                  <h4 className="font-semibold text-electric-green">Hardware</h4>
                  <p className="text-gray-400 text-sm">PC Building, Thermal Management, Cable Management</p>
                </div>
                <div>
                  <h4 className="font-semibold text-electric-purple">Gaming</h4>
                  <p className="text-gray-400 text-sm">Competitive Setup Optimization, UI/UX for Games</p>
                </div>
                <div>
                  <h4 className="font-semibold text-electric-blue">Technical</h4>
                  <p className="text-gray-400 text-sm">React, Tailwind CSS, User Research</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end space-x-4 p-6 border-t border-white/10 bg-navy-light/50">
          <button
            onClick={handleCopyEmail}
            className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-200"
          >
            <Mail size={18} />
            <span>{copied ? 'Copied!' : 'Copy Email'}</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2 bg-electric-blue hover:bg-electric-blue/80 text-navy font-semibold rounded-lg transition-all duration-200 transform hover:scale-105">
            <Download size={18} />
            <span>Download PDF</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default CVModal;