import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code, Sun, Moon, Github, Linkedin, Mail } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavigationProps {
  scrolled: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const Navigation: React.FC<NavigationProps> = ({ scrolled, mobileMenuOpen, setMobileMenuOpen }) => {
  const { theme, toggleTheme } = useTheme();
  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <motion.header 
      className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10 dark:bg-black/80 dark:border-white/10 light:bg-white/80 light:border-black/10' : 'bg-transparent'}`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center h-16">
        {/* Logo */}
        <motion.div 
          className="flex items-center space-x-2 text-2xl font-bold"
          whileHover={{ scale: 1.05 }}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center">
            <Code size={16} className="text-white" />
          </div>
          <span className="hidden sm:inline-block">DevPortfolio</span>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              className="text-gray-400 hover:text-white transition-colors relative group dark:text-gray-400 dark:hover:text-white light:text-gray-600 light:hover:text-black"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform" />
            </motion.a>
          ))}

          {/* Theme Toggle - Desktop */}
          <motion.button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-all text-gray-400 hover:text-white dark:text-gray-400 dark:hover:text-white light:text-gray-600 light:hover:text-black"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>

          {/* Social Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.a
              href="https://github.com"
              className="text-gray-400 hover:text-white transition-colors dark:text-gray-400 dark:hover:text-white light:text-gray-600 light:hover:text-black"
              whileHover={{ scale: 1.1 }}
            >
              <Github size={20} />
            </motion.a>
            <motion.a
              href="https://linkedin.com"
              className="text-gray-400 hover:text-white transition-colors dark:text-gray-400 dark:hover:text-white light:text-gray-600 light:hover:text-black"
              whileHover={{ scale: 1.1 }}
            >
              <Linkedin size={20} />
            </motion.a>
            <motion.a
              href="mailto:hello@example.com"
              className="text-gray-400 hover:text-white transition-colors dark:text-gray-400 dark:hover:text-white light:text-gray-600 light:hover:text-black"
              whileHover={{ scale: 1.1 }}
            >
              <Mail size={20} />
            </motion.a>
          </div>
        </nav>

        {/* Mobile Actions */}
        <div className="md:hidden flex items-center space-x-3">
          {/* Theme Toggle - Mobile */}
          <motion.button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-all text-gray-400 hover:text-white dark:text-gray-400 dark:hover:text-white light:text-gray-600 light:hover:text-black"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>

          {/* Mobile Menu Button */}
          <motion.button
            className="p-2 text-gray-400 hover:text-white transition-colors dark:text-gray-400 dark:hover:text-white light:text-gray-600 light:hover:text-black"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileHover={{ scale: 1.1 }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="md:hidden absolute top-full inset-x-0 bg-black/95 border-b border-white/10 dark:bg-black/95 dark:border-white/10 light:bg-white/95 light:border-black/10"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="container mx-auto px-6 py-6 flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-lg text-gray-300 hover:text-white transition-colors dark:text-gray-300 dark:hover:text-white light:text-gray-700 light:hover:text-black"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              {/* Theme Toggle - Mobile Menu */}
              <motion.button
                onClick={toggleTheme}
                className="flex items-center justify-center gap-3 px-4 py-3 bg-white/5 hover:bg-white/10 rounded-full text-gray-300 transition-colors dark:text-gray-300 light:text-gray-700"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
              </motion.button>
              
              {/* Social Icons in Mobile Menu */}
              <div className="flex items-center justify-center space-x-6 pt-4 border-t border-white/10 dark:border-white/10 light:border-black/10">
                <motion.a
                  href="https://github.com"
                  className="text-gray-400 hover:text-white transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <Github size={24} />
                </motion.a>
                <motion.a
                  href="https://linkedin.com"
                  className="text-gray-400 hover:text-white transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <Linkedin size={24} />
                </motion.a>
                <motion.a
                  href="mailto:hello@example.com"
                  className="text-gray-400 hover:text-white transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <Mail size={24} />
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navigation;