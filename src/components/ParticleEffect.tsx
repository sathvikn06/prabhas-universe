import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { MovieId } from '../data/movies';

interface ParticleEffectProps {
  theme: MovieId | string;
  accentColor: string;
}

export function ParticleEffect({ theme, accentColor }: ParticleEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: any[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const count = getParticleCount(theme);
      for (let i = 0; i < count; i++) {
        particles.push(createParticle(theme, canvas.width, canvas.height, accentColor));
      }
    };

    // Use ResizeObserver for more robust resizing based on parent container
    const resizeObserver = new ResizeObserver(() => {
       resize();
    });
    
    if (canvas.parentElement) {
       resizeObserver.observe(canvas.parentElement);
    } else {
       window.addEventListener('resize', resize);
    }
    
    resize();

    function render() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, index) => {
         updateParticle(p, theme, canvas.width, canvas.height);
         drawParticle(ctx, p, theme);
         
         if (p.life <= 0 || isOutOfBounds(p, canvas.width, canvas.height, theme)) {
            particles[index] = createParticle(theme, canvas.width, canvas.height, accentColor, true);
         }
      });

      animationFrameId = requestAnimationFrame(render);
    }

    render();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme, accentColor]);

  return (
    <motion.canvas 
      ref={canvasRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.8 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="absolute inset-0 z-0 pointer-events-none mix-blend-screen"
    />
  );
}

function getParticleCount(theme: string) {
  switch(theme) {
    case 'chatrapathi':
    case 'varsham': return 350;
    case 'kalki':
    case 'kalki_2':
    case 'saaho': return 150;
    case 'salaar':
    case 'salaar_2':
    case 'rebel': return 250;
    case 'mirchi':
    case 'chakram':
    case 'darling': return 60;
    case 'baahubali': return 150;
    case 'adavi_ramudu': return 120;
    case 'billa':
    case 'radhe_shyam':
    case 'adipurush': return 100;
    case 'pournami':
    case 'kannappa':
    case 'the_raja_saab': return 150;
    default: return 100;
  }
}

function createParticle(theme: string, w: number, h: number, accent: string, reset = false): any {
  const p = {
    x: Math.random() * w,
    y: Math.random() * h,
    vx: 0,
    vy: 0,
    size: 1,
    color: accent,
    alpha: Math.random() * 0.8 + 0.2,
    life: Math.random() * 200 + 50,
    maxLife: 250,
  };

  switch (theme) {
    case 'baahubali': // Fire embers
      p.y = reset ? h + 10 : p.y;
      p.vx = (Math.random() - 0.5) * 1.5;
      p.vy = -(Math.random() * 2.5 + 1);
      p.size = Math.random() * 3 + 1;
      p.color = Math.random() > 0.5 ? '#ffd700' : '#ffaa00';
      break;
    case 'salaar':
    case 'salaar_2':
    case 'rebel': // Sparks and ash
      p.y = reset ? h + 10 : p.y;
      p.vx = (Math.random() - 0.5) * 3;
      p.vy = -(Math.random() * 4 + 2);
      p.size = Math.random() * 2 + 0.5;
      p.color = Math.random() > 0.8 ? accent : '#555555';
      if (p.color === accent) p.size *= 2;
      break;
    case 'kalki':
    case 'kalki_2':
    case 'saaho': // Floating neon digital dust
      p.y = reset ? -10 : p.y;
      p.vx = 0;
      p.vy = Math.random() * 3 + 1;
      p.size = Math.random() * 2 + 1;
      p.color = Math.random() > 0.5 ? accent : '#ffffff';
      break;
    case 'chatrapathi':
    case 'varsham': // Rain
      p.y = reset ? -50 : p.y;
      p.vx = Math.random() * 1 + 0.5;
      p.vy = Math.random() * 15 + 20;
      p.size = Math.random() * 2 + 1; 
      p.color = theme === 'varsham' ? '#e6f2ff' : '#8eb3ca';
      p.alpha = Math.random() * 0.5 + 0.2;
      break;
    case 'mirchi':
    case 'chakram':
    case 'darling': // warm bokeh
      p.x = reset ? (Math.random() < 0.5 ? -20 : w + 20) : p.x;
      p.y = reset ? (Math.random() < 0.5 ? -20 : h + 20) : p.y;
      p.vx = (Math.random() - 0.5) * 0.8;
      p.vy = (Math.random() - 0.5) * 0.8;
      p.size = Math.random() * 25 + 10;
      p.color = Math.random() > 0.5 ? accent : '#ffffff';
      p.alpha = Math.random() * 0.2 + 0.05;
      break;
    case 'adavi_ramudu': // Falling leaves
      p.y = reset ? -20 : p.y;
      p.vx = (Math.random() - 0.5) * 2;
      p.vy = Math.random() * 2 + 1;
      p.size = Math.random() * 4 + 2;
      p.color = Math.random() > 0.5 ? '#33cc33' : '#80ff80';
      break;
    case 'billa':
    case 'radhe_shyam':
    case 'adipurush': // Gold / Luxury floating dust
      p.y = reset ? h + 10 : p.y;
      p.vx = (Math.random() - 0.5) * 1;
      p.vy = -(Math.random() * 1.5 + 0.5);
      p.size = Math.random() * 2 + 0.5;
      p.color = accent;
      break;
    case 'pournami':
    case 'kannappa':
    case 'the_raja_saab': // Magic / Moon dust
      p.x = reset ? Math.random() * w : p.x;
      p.y = reset ? Math.random() * h : p.y;
      p.vx = Math.sin(Date.now() / 1000 + p.x) * 0.5;
      p.vy = Math.cos(Date.now() / 1000 + p.y) * 0.5;
      p.size = Math.random() * 3 + 1;
      p.color = accent;
      p.alpha = Math.random() * 0.5 + 0.1;
      break;
    default: // generic stars
      p.y = reset ? h + 10 : p.y;
      p.vx = (Math.random() - 0.5) * 0.5;
      p.vy = -(Math.random() * 1 + 0.5);
      p.size = Math.random() * 1.5 + 0.5;
      p.color = accent;
  }
  return p;
}

function updateParticle(p: any, theme: string, w: number, h: number) {
  p.x += p.vx;
  p.y += p.vy;
  p.life -= 1;

  if (theme === 'baahubali' || theme === 'salaar' || theme === 'salaar_2' || theme === 'rebel') {
    // flicker effect
    p.alpha = (Math.random() * 0.3 + 0.5) * (p.life / p.maxLife);
  } else if (theme === 'adavi_ramudu') {
    // swooping leaf effect
    p.x += Math.sin(p.life / 20) * 1.5;
  } else if (theme === 'pournami' || theme === 'kannappa' || theme === 'the_raja_saab') {
    p.alpha = Math.abs(Math.sin(p.life / 10)) * 0.8;
  } else if (theme !== 'chatrapathi' && theme !== 'varsham') {
    if (p.life < 50) {
       p.alpha = Math.max(0, p.alpha - 0.02);
    }
  }
}

function drawParticle(ctx: CanvasRenderingContext2D, p: any, theme: string) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, p.alpha);
  ctx.fillStyle = p.color;
  
  if (theme === 'chatrapathi' || theme === 'varsham') {
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x - p.vx * 1.5, p.y - p.vy * 1.5); // draw streak for rain
    ctx.strokeStyle = p.color;
    ctx.lineWidth = 1;
    ctx.stroke();
  } else if (theme === 'kalki' || theme === 'kalki_2' || theme === 'saaho') {
    ctx.fillRect(p.x, p.y, p.size, p.size * 2.5); // vertical lines for digi rain
  } else if (theme === 'adavi_ramudu') {
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.size, p.size / 2, p.x, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function isOutOfBounds(p: any, w: number, h: number, theme: string) {
  if (theme === 'kalki' || theme === 'chatrapathi' || theme === 'varsham' || theme === 'kalki_2' || theme === 'saaho' || theme === 'adavi_ramudu') {
    return p.y > h + 50 || p.x > w + 50;
  }
  if (theme === 'mirchi' || theme === 'chakram' || theme === 'darling') {
     return p.x < -100 || p.x > w + 100 || p.y < -100 || p.y > h + 100;
  }
  return p.y < -50 || p.x < -50 || p.x > w + 50;
}
