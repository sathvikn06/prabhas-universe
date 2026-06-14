import { useScroll, useVelocity, useSpring, useTransform } from 'motion/react';

export function useCinematicScroll() {
  const { scrollY, scrollYProgress } = useScroll();
  
  // Track scroll velocity
  const scrollVelocity = useVelocity(scrollY);
  
  // Smooth the velocity to prevent jitter
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
    mass: 0.5
  });

  // Derived cinematic transformations
  const skewY = useTransform(smoothVelocity, [-2000, 2000], [-3, 3]);
  const scaleDown = useTransform(smoothVelocity, [-2000, 0, 2000], [0.97, 1, 0.97]);
  const stretchBackground = useTransform(smoothVelocity, [-2000, 0, 2000], [1.1, 1, 1.1]);
  const opacityFade = useTransform(smoothVelocity, [-2000, 0, 2000], [0.8, 1, 0.8]);

  // Helper to generate dynamic parallax offsets
  const getParallaxY = (multiplier: number) => {
     return useTransform(scrollY, (y) => y * multiplier);
  };

  return {
    scrollY,
    scrollYProgress,
    smoothVelocity,
    skewY,
    scaleDown,
    stretchBackground,
    opacityFade,
    getParallaxY
  };
}
