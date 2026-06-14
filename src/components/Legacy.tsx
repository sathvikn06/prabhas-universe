import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export function Legacy() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="legacy" className="relative min-h-[90vh] flex flex-col justify-center items-center overflow-hidden bg-black text-white text-center">
      {/* Background emotional ambiance */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--theme-base)] to-black" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full h-1/2 bg-[var(--theme-accent)] opacity-5 blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 px-12">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <h2 className="text-sm uppercase tracking-[0.4em] text-[var(--theme-text-secondary)] mb-8">
            The Future
          </h2>
          <p className="text-3xl md:text-5xl lg:text-7xl font-heading font-normal leading-tight tracking-wide mb-12">
            The journey doesn't end here.<br/>
            <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-500 via-white to-gray-500">
              It evolves.
            </span>
          </p>
          <div className="w-1 h-32 mx-auto bg-gradient-to-b from-[var(--theme-accent)] to-transparent opacity-50 mb-12" />
        </motion.div>
      </div>

      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1 }}
        className="absolute bottom-12 p-4 rounded-full border border-white/20 hover:border-white/50 text-white/50 hover:text-white transition-all z-20 group"
      >
        <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
      </motion.button>
    </section>
  );
}
