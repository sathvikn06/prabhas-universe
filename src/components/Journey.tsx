import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const TIMELINE_EVENTS = [
  { year: "1979", title: "The Beginning", desc: "Born into a family with deep cinematic roots." },
  { year: "2002", title: "Eeshwar", desc: "Film debut marking the origin of an acting journey." },
  { year: "2004", title: "Varsham", desc: "First major breakthrough, establishing extreme romantic-action hero potential." },
  { year: "2005", title: "Chatrapathi", desc: "Solidified the 'Mass' image under SS Rajamouli's direction." },
  { year: "2013", title: "Mirchi", desc: "A colossal hit redefining style and mass appeal." },
  { year: "2015", title: "Baahubali: The Beginning", desc: "Initiated a Pan-India tsunami." },
  { year: "2017", title: "Baahubali: The Conclusion", desc: "Shattered all box-office records, becoming a global icon." },
  { year: "2023", title: "Salaar", desc: "A ruthless return to raw action and box office dominance." },
  { year: "2024", title: "Kalki 2898 AD", desc: "Pioneering the future of Indian sci-fi cinema." }
];

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section id="journey" ref={containerRef} className="py-32 relative overflow-hidden bg-[var(--theme-base)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-[0.2em] mb-4">Life Journey</h2>
          <div className="w-24 h-1 bg-[var(--theme-accent)] mx-auto opacity-50" />
        </motion.div>

        <div className="relative border-l border-[var(--theme-surface)] ml-4 md:ml-1/2">
          {TIMELINE_EVENTS.map((event, index) => {
            const isEven = index % 2 === 0;
            return (
              <TimelineEvent 
                key={event.year} 
                event={event} 
                isEven={isEven} 
                index={index} 
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TimelineEvent({ event, isEven, index }: { event: any, isEven: boolean, index: number, key?: React.Key }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className={`relative pl-8 md:pl-0 pb-16 md:w-1/2 ${isEven ? 'md:ml-auto md:pl-12 md:text-left' : 'md:mr-auto md:pr-12 md:text-right md:-ml-[1px]'}`}
    >
      {/* Node pin */}
      <div className={`absolute top-0 w-4 h-4 rounded-full bg-[var(--theme-accent)] shadow-[0_0_15px_var(--theme-accent)] left-[-8.5px] md:left-auto ${isEven ? 'md:left-[-8px]' : 'md:right-[-8px]'}`} />
      
      <div className="flex flex-col gap-2">
        <span className="text-[var(--theme-accent)] text-lg md:text-xl font-mono tracking-widest font-semibold">
          {event.year}
        </span>
        <h3 className="text-xl md:text-2xl font-bold text-[var(--theme-text-primary)] uppercase tracking-wide">
          {event.title}
        </h3>
        <p className="text-[var(--theme-text-secondary)] text-sm md:text-base leading-relaxed max-w-md">
          {event.desc}
        </p>
      </div>
    </motion.div>
  );
}
