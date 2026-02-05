import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiArrowDown, FiGithub, FiLinkedin, FiMail, FiTerminal } from 'react-icons/fi';
import { SiReact, SiNodedotjs, SiMongodb, SiFirebase, SiTypescript, SiTailwindcss } from 'react-icons/si';

const roles = ['Full Stack Developer', 'React Native Developer', 'MERN Stack Developer'];

const floatingIcons = [
  { Icon: SiReact, color: '#61DAFB', delay: 0 },
  { Icon: SiNodedotjs, color: '#339933', delay: 0.5 },
  { Icon: SiMongodb, color: '#47A248', delay: 1 },
  { Icon: SiFirebase, color: '#FFCA28', delay: 1.5 },
  { Icon: SiTypescript, color: '#3178C6', delay: 2 },
  { Icon: SiTailwindcss, color: '#06B6D4', delay: 2.5 },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentRole.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 pt-16 sm:pt-0"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-dark-950" />
      <div className="absolute inset-0 hero-gradient" />

      {/* Animated grid */}
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-primary/30 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 right-1/4 w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-accent/25 rounded-full blur-[100px]"
        />
      </div>

      {/* Floating tech icons - hidden on mobile */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden lg:block">
        {floatingIcons.map(({ Icon, color, delay }, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{
              opacity: [0.2, 0.5, 0.2],
              y: [0, -30, 0],
              x: [0, 10, 0],
            }}
            transition={{
              duration: 6,
              delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute"
            style={{
              top: `${20 + (index * 12)}%`,
              left: index % 2 === 0 ? `${5 + (index * 3)}%` : 'auto',
              right: index % 2 !== 0 ? `${5 + (index * 3)}%` : 'auto',
            }}
          >
            <Icon size={32} style={{ color, opacity: 0.4 }} />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-green"></span>
              </span>
              <span className="text-dark-200 text-xs sm:text-sm font-medium">Open to Work</span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-dark-400 text-base sm:text-lg mb-2"
            >
              Hello, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-shadow"
            >
              <span className="text-white">Anisa</span>{' '}
              <span className="gradient-text">Idrees</span>
            </motion.h1>

            {/* Typing Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-6 h-10 sm:h-12"
            >
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-primary-light">
                {displayText}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="inline-block w-0.5 h-6 sm:h-8 bg-primary-light ml-1 align-middle"
                />
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-dark-400 text-base sm:text-lg mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Passionate developer crafting modern web & mobile applications.
              Former intern at <span className="text-primary-light font-medium">ZeroVertical Lab</span>,
              turning ideas into elegant, scalable solutions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8"
            >
              <a
                href="#projects"
                className="btn-glow w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-light hover:to-primary text-white rounded-xl font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <span>View My Work</span>
                <FiArrowDown className="rotate-[-90deg]" size={18} />
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 glass-card hover:border-primary/50 text-dark-200 hover:text-white rounded-xl font-semibold transition-all duration-300 hover:-translate-y-1"
              >
                Let's Talk
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center justify-center lg:justify-start gap-4"
            >
              <span className="text-dark-500 text-sm hidden sm:block">Find me on</span>
              {[
                { icon: FiGithub, href: 'https://github.com/AnisaIdrees', label: 'GitHub' },
                { icon: FiLinkedin, href: 'https://www.linkedin.com/in/anisa-idrees-398173320/', label: 'LinkedIn' },
                { icon: FiMail, href: 'mailto:anisaidrees191@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 text-dark-400 hover:text-white glass-card rounded-xl hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Code Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md">
              {/* Glow effect behind card */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-2xl transform scale-95" />

              {/* Terminal Card */}
              <div className="relative glass-card rounded-2xl overflow-hidden border border-dark-700/50">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-dark-800/80 border-b border-dark-700/50">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-dark-400 text-xs font-mono flex items-center justify-center gap-1">
                      <FiTerminal size={12} />
                      anisa.js
                    </span>
                  </div>
                </div>

                {/* Code Content */}
                <div className="p-5 font-mono text-sm">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                  >
                    <p className="text-dark-500">// Welcome to my portfolio</p>
                    <p className="mt-3">
                      <span className="text-purple-400">const</span>{' '}
                      <span className="text-blue-400">developer</span>{' '}
                      <span className="text-white">=</span>{' '}
                      <span className="text-yellow-400">{'{'}</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-cyan-400">name</span>
                      <span className="text-white">:</span>{' '}
                      <span className="text-green-400">"Anisa Idrees"</span>
                      <span className="text-white">,</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-cyan-400">role</span>
                      <span className="text-white">:</span>{' '}
                      <span className="text-green-400">"Full Stack Dev"</span>
                      <span className="text-white">,</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-cyan-400">skills</span>
                      <span className="text-white">:</span>{' '}
                      <span className="text-yellow-400">[</span>
                    </p>
                    <p className="pl-8">
                      <span className="text-green-400">"React"</span>
                      <span className="text-white">,</span>{' '}
                      <span className="text-green-400">"Node.js"</span>
                      <span className="text-white">,</span>
                    </p>
                    <p className="pl-8">
                      <span className="text-green-400">"React Native"</span>
                      <span className="text-white">,</span>
                    </p>
                    <p className="pl-8">
                      <span className="text-green-400">"MongoDB"</span>
                      <span className="text-white">,</span>{' '}
                      <span className="text-green-400">"Firebase"</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-yellow-400">]</span>
                      <span className="text-white">,</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-cyan-400">available</span>
                      <span className="text-white">:</span>{' '}
                      <span className="text-orange-400">true</span>
                    </p>
                    <p>
                      <span className="text-yellow-400">{'}'}</span>
                      <span className="text-white">;</span>
                    </p>
                  </motion.div>
                </div>

                {/* Terminal Footer */}
                <div className="px-5 pb-4">
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex items-center gap-2 text-dark-500 text-xs font-mono"
                  >
                    <span className="text-accent-green">▶</span>
                    <span>Ready to build something amazing...</span>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 text-dark-500 hover:text-primary-light transition-colors hidden sm:flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="p-2 glass-card rounded-full"
        >
          <FiArrowDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  );
}
