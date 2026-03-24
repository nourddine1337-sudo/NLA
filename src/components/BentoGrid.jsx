import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, Cpu, Gamepad2 } from 'lucide-react';

/**
 * Bento Grid Component - Value proposition cards
 */
function BentoGrid() {
  const cards = [
    {
      id: 1,
      title: 'UI/UX Design',
      description: 'Crafting interfaces with methodologies like M106.',
      icon: PenTool,
      color: 'electric-blue',
      gradient: 'from-electric-blue/20 to-electric-blue/5',
      borderColor: 'border-electric-blue/30',
      iconColor: 'text-electric-blue',
    },
    {
      id: 2,
      title: 'PC Hardware',
      description: 'Custom builds, thermal optimization & retro-fits (GTX 1070 to modern setups).',
      icon: Cpu,
      color: 'electric-green',
      gradient: 'from-electric-green/20 to-electric-green/5',
      borderColor: 'border-electric-green/30',
      iconColor: 'text-electric-green',
    },
    {
      id: 3,
      title: 'Gaming & Performance',
      description: 'Competitive setups & UI for immersive experiences (GTA RP, NFS).',
      icon: Gamepad2,
      color: 'electric-purple',
      gradient: 'from-electric-purple/20 to-electric-purple/5',
      borderColor: 'border-electric-purple/30',
      iconColor: 'text-electric-purple',
    },
  ];

  return (
    <section id="expertise" className="py-24 px-6 relative">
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
              My Expertise
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Bridging the gap between design, hardware, and gaming performance
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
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
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
              className={`glass rounded-2xl p-8 border ${card.borderColor} bg-gradient-to-br ${card.gradient} hover:border-opacity-60 transition-all duration-300 group`}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-white/5 ${card.iconColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <card.icon size={28} />
              </div>

              {/* Content */}
              <h3 className={`text-2xl font-bold font-inter-tight ${card.iconColor} mb-3`}>
                {card.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {card.description}
              </p>

              {/* Decorative Element */}
              <div className={`mt-6 w-12 h-1 rounded-full bg-gradient-to-r ${card.gradient.replace('from-', 'from-').replace('/20', '')} opacity-50 group-hover:opacity-100 transition-opacity duration-300`}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BentoGrid;