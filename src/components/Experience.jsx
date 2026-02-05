import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';

const experiences = [
  {
    title: 'Junior Developer',
    company: 'Current Position',
    location: 'On-site',
    period: 'Present',
    type: 'Full-time',
    description: 'Working on full-stack web applications using the MERN stack. Responsible for developing new features, fixing bugs, and collaborating with the team on project deliverables.',
    highlights: [
      'Building responsive web applications with React.js',
      'Developing RESTful APIs with Node.js and Express',
      'Database design and management with MongoDB',
      'Code review and maintaining code quality standards',
    ],
    current: true,
  },
  {
    title: 'React Native Developer Intern',
    company: 'ZeroVertical Lab',
    location: 'Pakistan',
    period: '3 Months',
    type: 'Internship',
    description: 'Gained hands-on experience in mobile app development using React Native. Built cross-platform applications with Firebase backend integration.',
    highlights: [
      'Developed cross-platform mobile apps using React Native',
      'Implemented Firebase Authentication and Firestore database',
      'Built responsive UI components and navigation flows',
      'Integrated REST APIs and handled async data fetching',
    ],
    current: false,
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24 px-4 bg-dark-900/50">
      <div className="max-w-4xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-sm sm:text-base">
            My professional journey in software development
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />

          {/* Experience Cards */}
          <div className="space-y-8 sm:space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title + exp.company}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative pl-10 sm:pl-20"
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute left-2 sm:left-6 top-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 sm:border-4 ${
                    exp.current
                      ? 'bg-primary border-dark-950 shadow-lg shadow-primary/50'
                      : 'bg-dark-700 border-dark-950'
                  }`}
                />

                {/* Card */}
                <div className="glass-card rounded-2xl p-5 sm:p-6 hover:border-primary/30 transition-all duration-300">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-lg sm:text-xl font-semibold text-white">{exp.title}</h3>
                        {exp.current && (
                          <span className="px-2 py-0.5 text-xs bg-primary/20 text-primary-light rounded-full">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-primary-light font-medium text-sm sm:text-base">{exp.company}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-dark-400 text-xs sm:text-sm">
                      <span className="flex items-center gap-1">
                        <FiCalendar size={14} />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <FiMapPin size={14} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-dark-300 text-sm sm:text-base mb-4">{exp.description}</p>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 text-dark-400 text-xs sm:text-sm">
                        <span className="text-primary-light mt-1.5 flex-shrink-0">▹</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {/* Type Badge */}
                  <div className="mt-4 pt-4 border-t border-dark-800">
                    <span className="inline-flex items-center gap-2 text-xs text-dark-400">
                      <FiBriefcase size={12} />
                      {exp.type}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
