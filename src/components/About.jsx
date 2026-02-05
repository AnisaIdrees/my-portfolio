import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiCode, FiServer, FiSmartphone, FiZap } from 'react-icons/fi';

const highlights = [
  {
    icon: FiCode,
    title: 'Frontend Development',
    description: 'Building responsive UIs with React.js and modern CSS frameworks',
  },
  {
    icon: FiSmartphone,
    title: 'Mobile Development',
    description: 'Cross-platform mobile apps with React Native & Firebase',
  },
  {
    icon: FiServer,
    title: 'Backend Development',
    description: 'Creating robust APIs with Node.js and Express',
  },
  {
    icon: FiZap,
    title: 'API Integration',
    description: 'Seamless integration of RESTful APIs and async data handling',
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 px-4 bg-dark-900/50">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4 sm:space-y-6"
          >
            <p className="text-dark-200 text-base sm:text-lg leading-relaxed">
              I'm a <span className="text-primary-light font-medium">Full Stack Developer</span> with
              hands-on industry experience gained through my journey from intern to professional developer.
            </p>
            <p className="text-dark-300 text-base sm:text-lg leading-relaxed">
              I completed a <span className="text-white font-medium">3-month internship</span> at{' '}
              <span className="text-primary-light font-medium">ZeroVertical Lab</span>, where I worked on
              real-world projects and learned industry best practices. This experience shaped my approach
              to writing clean, scalable, and maintainable code.
            </p>
            <p className="text-dark-300 text-base sm:text-lg leading-relaxed">
              Currently working as a <span className="text-white font-medium">Junior Developer</span>,
              I continue to grow my skills in frontend and backend development, API integration, and
              building production-ready applications.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 sm:pt-6">
              {[
                { value: '3+', label: 'Months Experience' },
                { value: '10+', label: 'Projects Completed' },
                { value: '5+', label: 'Technologies' },
              ].map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-dark-400 text-xs sm:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className="glass-card card-shine p-4 sm:p-5 rounded-xl hover:border-primary/30 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="text-primary-light" size={20} />
                </div>
                <h3 className="text-white font-semibold mb-1 sm:mb-2 text-sm sm:text-base">{item.title}</h3>
                <p className="text-dark-400 text-xs sm:text-sm">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
