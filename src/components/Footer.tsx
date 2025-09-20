import React from 'react';
import { Heart, Github, Linkedin, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <Linkedin size={20} />,
      href: 'https://linkedin.com/in/samuel-emmanuel-ede-jr',
      label: 'LinkedIn'
    },
    {
      icon: <Github size={20} />,
      href: 'https://github.com/SamuelEmmauelEdeJr',
      label: 'GitHub'
    },
    {
      icon: <MessageCircle size={20} />,
      href: 'https://wa.me/231888203627',
      label: 'WhatsApp'
    }
  ];

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Samuel Emmanuel Ede, Jr.
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Aspiring Manager, Coordinator, and Data Analyst passionate about creating meaningful impact through strategic planning and data-driven insights.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
              Quick Links
            </h4>
            <nav className="flex flex-col space-y-2">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About', href: '#about' },
                { label: 'Education', href: '#education' },
                { label: 'Experience', href: '#experience' },
                { label: 'Contact', href: '#contact' }
              ].map((link) => (
                <button
                  key={link.label}
                  onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-200 text-left"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
              Get In Touch
            </h4>
            <div className="space-y-2">
              <p className="text-gray-600 dark:text-gray-400">
                <a href="mailto:edejrsamuele@gmail.com" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-200">
                  edejrsamuele@gmail.com
                </a>
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                <a href="https://wa.me/231888203627" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-200">
                  +231 888 203 627
                </a>
              </p>
            </div>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-200"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              © {currentYear} Samuel Emmanuel Ede, Jr. | Built with React, Node.js & Tailwind CSS
            </p>
            <p className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
              Made with <Heart className="text-red-500 mx-1" size={16} /> for excellence
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;