import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { SiVercel, SiFirebase, SiNetlify, SiGit, SiGithub, SiPostman, SiFigma } from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';

const tools = [
  { name: 'VS Code', icon: VscCode, color: '#007ACC', description: 'Code Editor' },
  { name: 'Git', icon: SiGit, color: '#F05032', description: 'Version Control' },
  { name: 'GitHub', icon: SiGithub, color: '#ffffff', description: 'Code Hosting' },
  { name: 'Vercel', icon: SiVercel, color: '#ffffff', description: 'Deployment' },
  { name: 'Firebase', icon: SiFirebase, color: '#FFCA28', description: 'Backend Services' },
  { name: 'Netlify', icon: SiNetlify, color: '#00C7B7', description: 'Deployment' },
  { name: 'Postman', icon: SiPostman, color: '#FF6C37', description: 'API Testing' },
  { name: 'Figma', icon: SiFigma, color: '#F24E1E', description: 'Design' },
];

export default function Tools() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 bg-dark-900/50">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Tools & <span className="gradient-text">Platforms</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-sm sm:text-base">
            Software and platforms I use daily in my workflow
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Tools Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="glass-card rounded-xl p-4 sm:p-6 text-center hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-3 sm:mb-4 bg-dark-800 rounded-xl flex items-center justify-center group-hover:bg-dark-700 transition-colors">
                <tool.icon
                  size={24}
                  style={{ color: tool.color }}
                  className="group-hover:scale-110 transition-transform sm:w-7 sm:h-7"
                />
              </div>
              <h3 className="text-white font-medium text-sm sm:text-base mb-1">{tool.name}</h3>
              <p className="text-dark-500 text-xs">{tool.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
