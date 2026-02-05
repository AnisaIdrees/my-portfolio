import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 sm:py-12 px-4 border-t border-dark-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-0.5">
            <span className="text-2xl font-bold text-white">Anisa</span>
            <span className="text-2xl font-bold gradient-text">.</span>
          </a>

          {/* Social Links */}
          <div className="flex items-center gap-4">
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
                className="w-10 h-10 flex items-center justify-center text-dark-400 hover:text-primary-light hover:bg-dark-800 rounded-lg transition-all duration-200"
                aria-label={label}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-dark-400 text-sm flex items-center gap-1 justify-center flex-wrap">
              <span>&copy; {currentYear} Anisa Idrees. Built with</span>
              <FiHeart className="text-primary-light" size={14} />
              <span>using React & Tailwind CSS</span>
            </p>
          </div>

          {/* Back to Top */}
          <a
            href="#"
            className="text-dark-500 hover:text-primary-light text-sm transition-colors"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
