import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Layers, Wrench, Palette } from 'lucide-react';

/**
 * Projects Component - Featured projects showcase
 */
function Projects() {
  const projects = [
    {
      id: 1,
      title: 'LinkUp Pro',
      category: 'UI/UX Design',
      description: 'B2B plumbing & construction management dashboard with intuitive workflows and real-time analytics.',
      icon: Layers,
      color: 'electric-blue',
      tags: ['Figma', 'React', 'Dashboard'],
    },
    {
      id: 2,
      title: 'Custom Loop Beast',
      category: 'PC Hardware',
      description: 'High-performance PC build with custom cable management, liquid cooling, and optimized airflow design.',
      icon: Wrench,
      color: 'electric-green',
      tags: ['Custom Loop', 'Cable Management', 'Thermal Optimization'],
    },
    {
      id: 3,
      title: 'Speed UI Kit',
      category: 'Hybrid',
      description: 'Custom HUD design for racing and roleplay servers, blending gaming aesthetics with functional information display.',
      icon: Palette,
      color: 'electric-purple',
      tags: ['Gaming UI', 'HUD Design', 'GTA RP'],
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-inter-tight mb-4">
            <span className="bg-gradient-to-r from-electric-blue via-electric-green to-electric-purple bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A curated selection of work spanning design, hardware, and gaming
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15,
                type: "spring",
                damping: 20
              }}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3 }
              }}
              className="group glass rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              {/* Card Image Placeholder */}
              <div className={`h-48 bg-gradient-to-br ${
                project.color === 'electric-blue' ? 'from-electric-blue/20 to-navy' :
                project.color === 'electric-green' ? 'from-electric-green/20 to-navy' :
                'from-electric-purple/20 to-navy'
              } flex items-center justify-center relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 left-0 w-full h-full" style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                    backgroundSize: '32px 32px'
                  }}></div>
                </div>
                
                {/* Icon */}
                <div className={`w-20 h-20 rounded-2xl bg-white/5 ${project.color === 'electric-blue' ? 'text-electric-blue' : project.color === 'electric-green' ? 'text-electric-green' : 'text-electric-purple'} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <project.icon size={40} />
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/10">
                  <span className={`text-xs font-medium ${project.color === 'electric-blue' ? 'text-electric-blue' : project.color === 'electric-green' ? 'text-electric-green' : 'text-electric-purple'}`}>
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold font-inter-tight group-hover:text-electric-blue transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View Project Link */}
                <a
                  href="#"
                  className="inline-flex items-center space-x-2 text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200 group/link"
                >
                  <span>View Project</span>
                  <ExternalLink size={14} className="group-hover/link:translate-x-0.5 transition-transform duration-200" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;