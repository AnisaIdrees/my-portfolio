import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FiExternalLink, FiGithub, FiFolder } from 'react-icons/fi';

const projects = {
  client: [
    {
      title: 'E-Commerce Dashboard',
      description: 'Full-stack admin dashboard for managing products, orders, and analytics with real-time updates.',
      features: ['Product Management', 'Order Tracking', 'Analytics Dashboard', 'User Authentication'],
      tech: ['React.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      github: '#',
      live: '#',
    },
    {
      title: 'Restaurant Management System',
      description: 'Comprehensive system for restaurant operations including table booking, menu management, and billing.',
      features: ['Table Reservations', 'Menu CRUD', 'Order Processing', 'Invoice Generation'],
      tech: ['React.js', 'Express.js', 'PostgreSQL', 'Redux'],
      github: '#',
      live: '#',
    },
    {
      title: 'Healthcare Portal',
      description: 'Patient management system with appointment scheduling and medical records.',
      features: ['Appointment Booking', 'Patient Records', 'Doctor Dashboard', 'Notifications'],
      tech: ['React.js', 'Node.js', 'MongoDB', 'GraphQL'],
      github: '#',
      live: '#',
    },
  ],
  personal: [
    {
      title: 'Task Management App',
      description: 'Kanban-style task manager with drag-and-drop functionality and team collaboration features.',
      features: ['Drag & Drop', 'Team Boards', 'Task Labels', 'Due Dates'],
      tech: ['React.js', 'Firebase', 'Tailwind CSS', 'Context API'],
      github: '#',
      live: '#',
    },
    {
      title: 'Weather Dashboard',
      description: 'Beautiful weather app with location-based forecasts and interactive weather maps.',
      features: ['Current Weather', '7-Day Forecast', 'Location Search', 'Weather Maps'],
      tech: ['React.js', 'OpenWeather API', 'Chart.js', 'CSS3'],
      github: '#',
      live: '#',
    },
    {
      title: 'Blog Platform',
      description: 'Full-featured blog with markdown support, comments, and user authentication.',
      features: ['Markdown Editor', 'Comments', 'User Profiles', 'Search'],
      tech: ['Next.js', 'MongoDB', 'NextAuth', 'Tailwind CSS'],
      github: '#',
      live: '#',
    },
  ],
};

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeTab, setActiveTab] = useState('client');

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 px-4">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-sm sm:text-base">
            A selection of projects that showcase my skills and experience
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Tab Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center gap-2 sm:gap-4 mb-8 sm:mb-12"
        >
          {['client', 'personal'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium text-sm sm:text-base transition-all duration-200 ${
                activeTab === tab
                  ? 'bg-primary text-white shadow-lg shadow-primary/25'
                  : 'bg-dark-800 text-dark-300 hover:bg-dark-700 hover:text-white'
              }`}
            >
              {tab === 'client' ? 'Client Projects' : 'Personal Projects'}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects[activeTab].map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300 group flex flex-col"
            >
              {/* Project Header */}
              <div className="p-5 sm:p-6 pb-0">
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <FiFolder className="text-primary-light" size={20} />
                  </div>
                  <div className="flex gap-2 sm:gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-dark-400 hover:text-primary-light transition-colors p-1"
                      aria-label="View on GitHub"
                    >
                      <FiGithub size={18} />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-dark-400 hover:text-primary-light transition-colors p-1"
                      aria-label="View live demo"
                    >
                      <FiExternalLink size={18} />
                    </a>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 group-hover:text-primary-light transition-colors">
                  {project.title}
                </h3>
                <p className="text-dark-400 text-xs sm:text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>

              {/* Features */}
              <div className="px-5 sm:px-6 mb-4">
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs text-dark-300 bg-dark-800 px-2 py-1 rounded"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mt-auto px-5 sm:px-6 py-4 border-t border-dark-800">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs text-primary-light font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
