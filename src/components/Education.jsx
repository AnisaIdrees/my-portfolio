import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiBook, FiAward } from 'react-icons/fi';

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4">
      <div className="max-w-4xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Education</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card rounded-2xl p-6 sm:p-8 hover:border-primary/30 transition-all duration-300"
        >
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            {/* Icon */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <FiBook className="text-primary-light" size={28} />
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white mb-1">Intermediate</h3>
                  <p className="text-primary-light font-medium">CS</p>
                </div>
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-accent-green/10 text-accent-green rounded-full text-xs sm:text-sm w-fit">
                  <FiAward size={14} />
                  Present
                </span>
              </div>

              <p className="text-dark-400 text-sm sm:text-base leading-relaxed">
                Completed intermediate education with a focus on science and mathematics,
                building a strong foundation for pursuing a career in technology and software development.
              </p>

              {/* Skills gained */}
              <div className="mt-4 pt-4 border-t border-dark-800">
                <p className="text-dark-500 text-xs mb-2">Relevant Subjects:</p>
                <div className="flex flex-wrap gap-2">
                  {['Mathematics', 'Physics', 'Computer Science', 'English'].map((subject) => (
                    <span
                      key={subject}
                      className="px-3 py-1 bg-dark-800 text-dark-300 rounded-lg text-xs sm:text-sm"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Continuous Learning Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 sm:mt-8 text-center"
        >
          <p className="text-dark-400 text-sm sm:text-base">
            Continuously learning and growing through{' '}
            <span className="text-primary-light">online courses</span>,{' '}
            <span className="text-primary-light">documentation</span>, and{' '}
            <span className="text-primary-light">hands-on projects</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
