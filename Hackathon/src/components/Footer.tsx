import { Link } from 'react-router-dom';
import { Github, Twitter, BookOpen, ExternalLink } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { name: 'Twitter', icon: <Twitter className="w-5 h-5" />, href: 'https://twitter.com/beefyfinance' },
    { name: 'GitHub', icon: <Github className="w-5 h-5" />, href: 'https://github.com/beefyfinance' },
    { name: 'Medium', icon: <BookOpen className="w-5 h-5" />, href: 'https://medium.com/beefyfinance' }
  ];

  const links = [
    { name: 'Launch App', href: 'https://app.beefy.com', external: true },
    { name: 'Documentation', href: 'https://docs.beefy.finance', external: true },
    { name: 'Governance', href: 'https://vote.beefy.finance', external: true },
    { name: 'Audit', href: 'https://github.com/beefyfinance/beefy-audits', external: true }
  ];

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-lg flex items-center justify-center">
                <span className="text-slate-900 font-bold text-lg">F</span>
              </div>
              <span className="text-xl font-bold text-white">FanFi</span>
            </Link>
            <p className="text-slate-400 mb-6 max-w-md">
              The multichain yield optimizer that helps you earn the highest APYs 
              with safety and efficiency across 36+ blockchains.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-slate-800 text-slate-400 rounded-lg hover:bg-slate-700 hover:text-cyan-400 transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.name}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center space-x-1"
                    >
                      <span>{link.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-slate-400 hover:text-cyan-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/articles" className="text-slate-400 hover:text-cyan-400 transition-colors">
                  News & Articles
                </Link>
              </li>
              <li>
                <Link to="/media-kit" className="text-slate-400 hover:text-cyan-400 transition-colors">
                  Media Kit
                </Link>
              </li>
              <li>
                <a 
                  href="#partners" 
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Partners
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 text-sm">
            © 2025 FanFi. Built with passion and love.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;