'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { scrollToId, setSmoothScrollLocked } from '@/lib/scroll';
import SecureCodeLogo from './SecureCodeLogo';

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'journey', label: 'Journey' },
  { id: 'research', label: 'Research' },
  { id: 'impact', label: 'Impact' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'whyme', label: 'Vision' },
  { id: 'contact', label: 'Contact' },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    if (!isMobileOpen) return;
    document.body.style.overflow = 'hidden';
    setSmoothScrollLocked(true);
    return () => {
      document.body.style.overflow = '';
      setSmoothScrollLocked(false);
    };
  }, [isMobileOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setIsMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 80);

        const sections = navItems.map((item) => ({
          id: item.id,
          el: document.getElementById(item.id),
        }));

        for (let i = sections.length - 1; i >= 0; i--) {
          const section = sections[i];
          if (section.el && section.el.getBoundingClientRect().top <= window.innerHeight / 3) {
            setActiveSection(section.id);
            break;
          }
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    scrollToId(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 pt-[env(safe-area-inset-top)] ${
          isScrolled ? 'border-b border-white/[0.06] bg-[#050505]/80 py-3 backdrop-blur-xl' : 'py-4'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <motion.button
            onClick={() => scrollTo('hero')}
            className="relative group"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="text-[15px] font-semibold tracking-tight">
              <span className="gradient-text">M</span>
              <span className="text-white/40">.</span>
              <span className="text-white/80">A</span>
            </span>
          </motion.button>

          <div className="hidden items-center gap-0.5 rounded-full border border-white/[0.07] bg-white/[0.03] px-1.5 py-1 backdrop-blur-xl lg:flex">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative rounded-full px-3 py-1.5 text-[12px] font-medium tracking-wide transition-colors duration-300 ${
                  activeSection === item.id
                    ? 'text-white'
                    : 'text-white/45 hover:text-white/80'
                }`}
                whileTap={{ scale: 0.97 }}
              >
                {activeSection === item.id && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/[0.08]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            ))}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-1.5">
              <SecureCodeLogo size={14} />
              <span className="text-[11px] text-white/45">SecureCode</span>
            </span>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2 min-h-11 min-w-11 items-center justify-center"
            data-cursor-pointer
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
          >
            <motion.span
              animate={{ rotate: isMobileOpen ? 45 : 0, y: isMobileOpen ? 7 : 0 }}
              className="block w-6 h-px bg-white/80"
            />
            <motion.span
              animate={{ opacity: isMobileOpen ? 0 : 1 }}
              className="block w-4 h-px bg-white/50"
            />
            <motion.span
              animate={{ rotate: isMobileOpen ? -45 : 0, y: isMobileOpen ? -7 : 0 }}
              className="block w-6 h-px bg-white/80"
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/90 backdrop-blur-xl lg:hidden pt-[env(safe-area-inset-top)]"
          >
            <div className="flex h-full flex-col items-center justify-center gap-5 px-6 pb-[env(safe-area-inset-bottom)]">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => scrollTo(item.id)}
                  className={`text-xl font-medium tracking-tight ${
                    activeSection === item.id ? 'text-white' : 'text-white/45'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
