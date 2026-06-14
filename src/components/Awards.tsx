import React from 'react';
import { motion } from 'motion/react';

export function Awards() {
  return (
    <section id="awards" className="relative py-32 bg-[#020202] text-white overflow-hidden min-h-[70vh] flex items-center">
      {/* Cinematic reflections & golden lighting */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full opacity-10 blur-[100px] bg-amber-500/20 mix-blend-screen" />
        <div className="absolute -top-64 -right-64 w-[500px] h-[500px] rounded-full opacity-20 blur-[150px] bg-yellow-600/30" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
        >
          <p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold mb-4">Honor & Glory</p>
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-heading font-bold uppercase tracking-widest text-[#f0f0f0] drop-shadow-xl">
            Trophy Hall
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-24 text-left">
          <AwardDisplay 
             title="The National Phenomenon" 
             desc="Redefined Indian cinema's box office potential across all territories." 
             delay={0.2}
          />
          <AwardDisplay 
             title="Global Recognition" 
             desc="Premiered on international screens, shattering borders." 
             delay={0.4}
          />
          <AwardDisplay 
             title="Unmatched Legacy" 
             desc="First South Indian actor to have a majestic wax statue at Madame Tussauds, Bangkok." 
             delay={0.6}
          />
        </div>
      </div>
    </section>
  );
}

function AwardDisplay({ title, desc, delay }: { title: string, desc: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay }}
      className="p-8 border border-white/5 bg-white/[0.02] backdrop-blur-md rounded-sm relative group hover:border-amber-500/30 transition-colors"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <h3 className="text-xl md:text-2xl font-bold uppercase tracking-wide text-amber-500 mb-4 font-heading">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  )
}
