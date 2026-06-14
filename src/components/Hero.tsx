import React from 'react';
import { motion, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useCinematicScroll } from '../hooks/useCinematicScroll';

export function Hero() {
  const { scrollY, getParallaxY, skewY, opacityFade } = useCinematicScroll();
  const y1 = getParallaxY(0.3);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Cinematic Background Elements */}
      <motion.div 
        style={{ scale: opacityFade }}
        className="absolute inset-0 z-0 bg-[var(--theme-base)] overflow-hidden flex items-center justify-center pointer-events-none"
      >
        
        {/* Abstract Particle/Light Layers using CSS radial gradients */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute w-[150vw] h-[150vh] rounded-full blur-[100px] opacity-10"
          animate={{
            background: [
              "radial-gradient(circle, var(--theme-accent) 0%, transparent 40%)",
              "radial-gradient(circle, var(--theme-accent) 0%, transparent 50%)",
              "radial-gradient(circle, var(--theme-accent) 0%, transparent 40%)",
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Subtle grid/texture overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-20" />
      </motion.div>

      <motion.div 
        style={{ y: y1, opacity, skewY }}
        className="relative z-10 flex flex-col items-center text-center px-4"
      >
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-[var(--theme-accent)] uppercase tracking-[0.5em] text-xs md:text-sm font-semibold mb-6 max-w-lg mx-auto"
        >
          The Journey of a Legend
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-9xl font-bold uppercase tracking-widest font-heading drop-shadow-2xl text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 mb-8"
          style={{ lineHeight: 1.1 }}
        >
          PRABHAS<br/>UNIVERSE
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-12 md:mt-24"
        >
          <p className="text-[var(--theme-text-secondary)] text-sm uppercase tracking-widest mb-4">Initialize Sequence</p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="mx-auto text-[var(--theme-accent)]" size={32} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
