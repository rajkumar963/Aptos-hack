import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Proposals', href: '#proposals', external: true },
    { name: 'News', href: '#articles', external: false },
    { name: 'Docs', href: '#docs', external: true },
    { name: 'Audit', href: '#audits', external: true },
    { name: 'Media Kit', href: '#media-kit', external: false },
    { name: 'Partners', href: '#partners', external: false },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6  ${
        isScrolled 
          ? 'bg-slate-900/95 backdrop-blur-xl border-b border-slate-800/50 shadow-lg shadow-slate-900/50' 
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-cyan-400/25 transition-all duration-300 group-hover:scale-110">
              <span className="text-slate-900 font-black text-xl">F</span>
            </div>
            <span className="text-2xl font-black text-white group-hover:text-cyan-400 transition-colors duration-300">FanFi</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-cyan-400 transition-all duration-300 flex items-center space-x-1 font-medium hover:scale-105"
                  >
                    <span>{link.name}</span>
                    {link.external && <ExternalLink size={14} />}
                  </a>
                ) : (
                  <Link
                    to={link.href}
                    className="text-slate-300 hover:text-cyan-400 transition-all duration-300 font-medium hover:scale-105"
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Buttons */}
          {/* <div className="hidden lg:flex items-center space-x-4">
            <a
              href="https://app.beefy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-900 rounded-xl font-bold hover:shadow-xl hover:shadow-cyan-400/30 transform hover:-translate-y-1 hover:scale-105 transition-all duration-300"
            >
              Launch App
            </a>
            <a
              href="https://docs.beefy.finance"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-slate-600 text-slate-300 rounded-xl hover:border-cyan-400 hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-400/20 transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 font-medium backdrop-blur-sm bg-slate-800/30"
            >
              View Docs
            </a>
          </div> */}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-slate-300 hover:text-cyan-400 transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-4 pb-4 border-t border-slate-700"
          >
            <nav className="flex flex-col space-y-4 mt-4">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-300 hover:text-cyan-400 transition-colors duration-200 flex items-center space-x-1"
                    >
                      <span>{link.name}</span>
                      {link.external && <ExternalLink size={14} />}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-slate-300 hover:text-cyan-400 transition-colors duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="flex flex-col space-y-2 pt-4">
                <a
                  href="https://app.beefy.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-900 rounded-lg font-semibold text-center"
                >
                  Launch App
                </a>
                <a
                  href="https://docs.beefy.finance"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 border border-slate-600 text-slate-300 rounded-lg text-center"
                >
                  View Docs
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;