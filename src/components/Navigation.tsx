import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { MOVIE_UNIVERSES } from '../data/movies';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Menu, X, Search } from 'lucide-react';

export function Navigation() {
  const { activeUniverse, setActiveUniverse, searchQuery, setSearchQuery, cinemaModePlayerId } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Journey', href: '#journey' },
    { label: 'Multiverse', href: '#movies' },
    { label: 'Characters', href: '#characters' },
    { label: 'Awards', href: '#awards' },
    { label: 'Legacy', href: '#legacy' },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[var(--theme-surface)]/90 backdrop-blur-md py-4' : 'bg-transparent py-6'
      } ${cinemaModePlayerId ? 'opacity-10 pointer-events-none' : 'opacity-100'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {activeUniverse !== 'home' ? (
          <button 
            onClick={() => { setActiveUniverse('home'); window.scrollTo(0,0); }}
            className="flex items-center gap-2 text-[var(--theme-accent)] hover:opacity-80 transition-opacity font-bold uppercase tracking-widest text-sm"
          >
            <ArrowLeft size={18} />
            <span>Back to Universe</span>
          </button>
        ) : (
          <a href="#" className="text-xl md:text-2xl font-bold tracking-[0.3em] font-heading text-[var(--theme-text-primary)]">
            PRABHAS
          </a>
        )}

        {/* Desktop Nav */}
        {activeUniverse === 'home' && (
          <nav className="hidden md:flex items-center gap-8">
            <AnimatePresence>
              {!searchOpen && navLinks.map((link) => (
                <motion.a
                  key={link.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, display: 'none' }}
                  href={link.href}
                  className="text-xs uppercase tracking-[0.15em] hover:text-[var(--theme-accent)] text-[var(--theme-text-secondary)] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </AnimatePresence>
            
            <div className="relative flex items-center">
               {searchOpen && (
                 <motion.input
                   initial={{ width: 0, opacity: 0 }}
                   animate={{ width: 200, opacity: 1 }}
                   exit={{ width: 0, opacity: 0 }}
                   type="text"
                   placeholder="Search..."
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   className="absolute right-8 bg-black/50 border border-white/20 text-[var(--theme-text-primary)] px-4 py-1.5 rounded-full text-sm outline-none focus:border-[var(--theme-accent)] transition-colors backdrop-blur-md"
                   autoFocus
                 />
               )}
               <button 
                 onClick={() => {
                   setSearchOpen(!searchOpen);
                   if (searchOpen) setSearchQuery('');
                 }}
                 className="text-[var(--theme-text-primary)] hover:text-[var(--theme-accent)] transition-colors z-10"
               >
                 {searchOpen ? <X size={20} /> : <Search size={20} />}
               </button>
            </div>
          </nav>
        )}

        {/* Mobile Nav Elements */}
        {activeUniverse === 'home' && (
          <div className="flex md:hidden items-center gap-4">
             <button 
               onClick={() => {
                 setSearchOpen(!searchOpen);
                 if (searchOpen) setSearchQuery('');
               }}
               className="text-[var(--theme-text-primary)]"
             >
               {searchOpen ? <X size={20} /> : <Search size={20} />}
             </button>
            <button 
              className="text-[var(--theme-text-primary)]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        )}
      </div>

      {/* Mobile Search Bar */}
      <AnimatePresence>
        {searchOpen && activeUniverse === 'home' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-[var(--theme-surface)]/95 backdrop-blur-xl border-b border-[var(--theme-base)] px-6"
          >
            <div className="py-4">
               <input
                 type="text"
                 placeholder="Search movies or characters..."
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full bg-black/50 border border-white/20 text-[var(--theme-text-primary)] px-4 py-3 rounded-md text-sm outline-none focus:border-[var(--theme-accent)] transition-colors"
                 autoFocus
               />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && activeUniverse === 'home' && !searchOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-[var(--theme-surface)]/95 backdrop-blur-xl border-b border-[var(--theme-base)]"
          >
            <nav className="flex flex-col py-6 px-6 gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm uppercase tracking-widest hover:text-[var(--theme-accent)] text-[var(--theme-text-primary)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
