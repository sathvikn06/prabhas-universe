import React, { useState, useRef, useEffect } from 'react';
import { motion, MotionValue } from 'motion/react';
import YouTube, { YouTubeProps, YouTubePlayer } from 'react-youtube';
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize, RotateCcw, RotateCw, Lightbulb, LightbulbOff } from 'lucide-react';
import { MovieId } from '../data/movies';
import { useTheme } from '../context/ThemeContext';

function formatTime(seconds: number) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

interface CinematicVideoPlayerProps {
  theme: MovieId | string;
  baseColor: string;
  accentColor: string;
  skewY: MotionValue<number>;
  videoId?: string;
  thumbnail?: string;
}

export function CinematicVideoPlayer({ theme, baseColor, accentColor, skewY, videoId, thumbnail }: CinematicVideoPlayerProps) {
  const { cinemaModePlayerId, setCinemaModePlayerId } = useTheme();
  const reactId = React.useId();
  const playerId = videoId || reactId;
  const isCinemaMode = cinemaModePlayerId === playerId;

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPseudoFullscreen, setIsPseudoFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoStats, setVideoStats] = useState<any>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let interval: any;
    if (isPlaying && playerRef.current) {
      interval = setInterval(() => {
        if (playerRef.current) {
          setCurrentTime(playerRef.current.getCurrentTime() || 0);
          setDuration(playerRef.current.getDuration() || 0);
        }
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPseudoFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (videoId) {
      fetch(`/api/youtube/video/${videoId}`)
        .then(res => res.json())
        .then(data => {
          if (!data.error) {
            setVideoStats(data);
          }
        })
        .catch(console.error);
    }
  }, [videoId]);

  useEffect(() => {
    if (isPseudoFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isPseudoFullscreen]);

  // Decide presentation style based on theme
  let FrameWrapper = DefaultFrame;
  if (['baahubali', 'adipurush', 'raghavendra'].includes(theme)) {
    FrameWrapper = StoneWallFrame;
  } else if (['salaar', 'salaar_2', 'rebel'].includes(theme)) {
    FrameWrapper = IndustrialMetalFrame;
  } else if (['kalki', 'kalki_2', 'saaho'].includes(theme)) {
    FrameWrapper = HologramFrame;
  } else if (['chatrapathi', 'varsham'].includes(theme)) {
    FrameWrapper = StormyOceanPortalFrame;
  } else if (['billa', 'mr_perfect', 'radhe_shyam'].includes(theme)) {
    FrameWrapper = LuxuryDigitalDisplay;
  }

  const onPlayerReady: YouTubeProps['onReady'] = (event) => {
    playerRef.current = event.target;
  };

  const onPlayerStateChange: YouTubeProps['onStateChange'] = (event) => {
    // 1 = playing, 2 = paused
    if (event.data === 1) setIsPlaying(true);
    else if (event.data === 2 || event.data === 0) setIsPlaying(false);
  };

  const handlePlayPause = () => {
    if (!playerRef.current) return;
    if (isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      if (!hasStarted) setHasStarted(true);
      playerRef.current.playVideo();
    }
  };

  const handleMuteToggle = () => {
    if (!playerRef.current) return;
    if (isMuted) {
      playerRef.current.unMute();
      setIsMuted(false);
    } else {
      playerRef.current.mute();
      setIsMuted(true);
    }
  };

  const handleFullscreenToggle = () => {
    if (!containerRef.current) return;
    
    if (isPseudoFullscreen) {
      setIsPseudoFullscreen(false);
      return;
    }

    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        containerRef.current.requestFullscreen().catch(err => {
          console.error(`Error attempting to enable fullscreen: ${err.message}`);
          setIsPseudoFullscreen(true);
        });
      } else {
        setIsPseudoFullscreen(true);
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  const handleSeek = (seconds: number) => {
    if (!playerRef.current) return;
    const currentTime = playerRef.current.getCurrentTime();
    playerRef.current.seekTo(currentTime + seconds, true);
  };

  const handleSeekClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!playerRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    const targetTime = percentage * duration;
    playerRef.current.seekTo(targetTime, true);
    setCurrentTime(targetTime);
  };

  const handleCinemaModeToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCinemaMode) {
      setCinemaModePlayerId(null);
    } else {
      setCinemaModePlayerId(playerId);
      setTimeout(() => {
        containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  };

  return (
    <section className={`relative py-12 md:py-24 ${isCinemaMode ? 'z-[60]' : 'z-10'} flex items-center justify-center overflow-hidden w-full transition-all duration-700`}>
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={(isCinemaMode || isFullscreen || isPseudoFullscreen) ? { skewY: 0 } : { skewY }}
        ref={containerRef as any}
        className={`w-full ${(isFullscreen || isPseudoFullscreen) ? (isPseudoFullscreen ? 'fixed inset-0 z-[100] w-screen h-screen m-0 max-w-none bg-black' : 'max-w-none h-screen m-0') : (isCinemaMode ? 'max-w-[95vw] md:max-w-7xl aspect-video mx-auto scale-105' : 'max-w-6xl aspect-video mx-6')} relative flex items-center justify-center will-change-transform group transition-all duration-700`}
      >
        <FrameWrapper baseColor={baseColor} accentColor={accentColor} isPlaying={isPlaying || isFullscreen || isPseudoFullscreen}>
          {videoId ? (
            <div className="w-full h-full relative bg-black">
              <YouTube
                videoId={videoId}
                className="w-full h-full pointer-events-none"
                iframeClassName="w-full h-full"
                opts={{
                  width: '100%',
                  height: '100%',
                  playerVars: {
                    autoplay: 0,
                    controls: 0,
                    modestbranding: 1,
                    rel: 0,
                    showinfo: 0,
                    disablekb: 1,
                  },
                }}
                onReady={onPlayerReady}
                onStateChange={onPlayerStateChange}
              />
              {!hasStarted && thumbnail && (
                 <div className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 z-10" style={{ backgroundImage: `url(${thumbnail})` }} />
              )}
              {/* Overlay for catching clicks instead of iframe */}
              <div 
                 className="absolute inset-0 z-20 cursor-pointer flex flex-col justify-end"
                 onClick={handlePlayPause}
              >
                 <div className={`absolute inset-0 bg-black/50 flex items-center justify-center transition-opacity duration-500 ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
                    <div 
                      className="w-24 h-24 border-2 rounded-full flex items-center justify-center transition-transform duration-500 hover:scale-110 bg-black/50 backdrop-blur-sm" 
                      style={{ borderColor: accentColor, color: accentColor }}
                    >
                      {isPlaying ? (
                        <Pause className="w-10 h-10 fill-current" />
                      ) : (
                        <Play className="w-10 h-10 fill-current ml-2" />
                      )}
                    </div>
                 </div>

                 {/* Custom Controls Bar */}
                 <div className={`w-full p-6 bg-gradient-to-t from-black via-black/80 to-transparent transition-opacity duration-500 flex flex-col gap-4 ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`} onClick={e => e.stopPropagation()}>
                    {videoStats && (
                      <div className="font-mono text-sm opacity-80 truncate uppercase tracking-widest font-semibold drop-shadow-md" style={{ color: accentColor }}>
                        {videoStats.snippet?.title} • {Number(videoStats.statistics?.viewCount).toLocaleString()} VIEWS
                      </div>
                    )}
                    <div className="flex items-center gap-6">
                      <button 
                        onClick={handlePlayPause}
                        className="w-10 h-10 flex items-center justify-center hover:bg-white/10 transition-colors rounded-full"
                        style={{ color: accentColor }}
                      >
                        {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
                      </button>
                      
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleSeek(-10); }}
                        className="w-10 h-10 flex items-center justify-center hover:bg-white/10 transition-colors rounded-full"
                        style={{ color: accentColor }}
                        title="Rewind 10s"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>

                      <button 
                        onClick={(e) => { e.stopPropagation(); handleSeek(10); }}
                        className="w-10 h-10 flex items-center justify-center hover:bg-white/10 transition-colors rounded-full"
                        style={{ color: accentColor }}
                        title="Forward 10s"
                      >
                        <RotateCw className="w-4 h-4" />
                      </button>

                      <div className="text-xs font-mono opacity-80 min-w-12 text-center" style={{ color: accentColor }}>
                         {formatTime(currentTime)}
                      </div>

                      <div 
                        className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden relative cursor-pointer hidden md:block hover:h-2 transition-all"
                        onClick={handleSeekClick}
                      >
                         <div 
                           className="absolute top-0 left-0 bottom-0 bg-current transition-all duration-300 ease-linear shadow-[0_0_10px_currentColor]" 
                           style={{ color: accentColor, width: `${duration ? (currentTime / duration) * 100 : 0}%` }} 
                         />
                      </div>

                      <div className="text-xs font-mono opacity-80 min-w-12 text-center hidden md:block" style={{ color: accentColor }}>
                         {formatTime(duration)}
                      </div>

                      <button 
                        onClick={handleMuteToggle}
                        className="w-10 h-10 flex items-center justify-center hover:bg-white/10 transition-colors rounded-full"
                        style={{ color: accentColor }}
                      >
                        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                      </button>
                      <button 
                        onClick={handleCinemaModeToggle}
                        className="w-10 h-10 flex items-center justify-center hover:bg-white/10 transition-colors rounded-full"
                        style={{ color: accentColor }}
                        title={isCinemaMode ? "Exit Cinema Mode" : "Cinema Mode"}
                      >
                        {isCinemaMode ? <LightbulbOff className="w-5 h-5" /> : <Lightbulb className="w-5 h-5" />}
                      </button>
                      
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleFullscreenToggle(); }}
                        className="w-10 h-10 flex items-center justify-center hover:bg-white/10 transition-colors rounded-full"
                        style={{ color: accentColor }}
                      >
                        {(isFullscreen || isPseudoFullscreen) ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
                      </button>
                    </div>
                 </div>
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-black/80">
              <div className="text-center z-10 group cursor-pointer drop-shadow-2xl">
                <div 
                  className="w-20 h-20 border-2 rounded-full mx-auto mb-4 flex items-center justify-center transition-transform duration-500 bg-black/50 backdrop-blur-sm opacity-50" 
                  style={{ borderColor: accentColor, color: accentColor }}
                >
                   <Play className="w-8 h-8 fill-current ml-2" />
                </div>
                <p className="uppercase tracking-[0.3em] text-xs font-semibold text-white/50">
                  Data Not Found
                </p>
              </div>
            </div>
          )}
        </FrameWrapper>
      </motion.div>
    </section>
  );
}

function DefaultFrame({ children, baseColor, accentColor, isPlaying }: any) {
  return (
    <div 
       className={`w-full h-full relative overflow-hidden border border-white/10 rounded-md shadow-2xl transition-all duration-1000 ${isPlaying ? 'shadow-none border-transparent' : ''}`}
       style={{
         background: `linear-gradient(135deg, ${baseColor}, black)`
       }}
    >
      <div 
        className={`absolute inset-0 transition-opacity duration-1000 pointer-events-none ${isPlaying ? 'opacity-0' : 'opacity-20'}`}
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, black 2px, black 4px)',
          backgroundSize: '100% 4px',
          boxShadow: `inset 0 0 100px 20px ${baseColor}`
        }}
      />
      {children}
    </div>
  );
}

function StoneWallFrame({ children, baseColor, isPlaying }: any) {
  return (
    <div className={`w-full h-full relative transition-all duration-1000 rounded-sm bg-[#1a1612] ${isPlaying ? 'border-[#1a1612] p-0' : 'border-[8px] border-[#3d3329] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] p-2'}`}>
      {/* Stone texture simulation */}
      <div className={`absolute inset-0 mix-blend-multiply transition-opacity duration-1000 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGZpbHRlciBpZD0ibiI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNSIgbnVtT2N0YXZlcz0iMiIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgZmlsdGVyPSJ1cmwoI24pIiBvcGFjaXR5PSIwLjUiLz48L3N2Zz4=')] ${isPlaying ? 'opacity-0' : 'opacity-30'}`} />
      <div className={`absolute inset-2 border border-[#806b52] pointer-events-none transition-opacity duration-1000 ${isPlaying ? 'opacity-0' : 'opacity-50'}`} />
      <div className="w-full h-full relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-b transition-opacity duration-1000 from-black/80 via-transparent to-black/80 pointer-events-none ${isPlaying ? 'opacity-0' : 'opacity-100'}`} />
        {children}
      </div>
    </div>
  );
}

function IndustrialMetalFrame({ children, baseColor, isPlaying }: any) {
  return (
    <div className={`w-full h-full relative transition-all duration-1000 rounded-md bg-[#0d0d0d] ${isPlaying ? 'border-transparent' : 'border-[12px] border-[#1a1a1a] shadow-[0_0_50px_rgba(204,0,0,0.1)]'}`}>
      <div className={`absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxjaXJjbGUgY3g9IjEiIGN5PSIxIiByPSIxIiBmaWxsPSIjZmZmIi8+PC9zdmc+')] mix-blend-overlay transition-opacity duration-1000 ${isPlaying ? 'opacity-0' : 'opacity-10'}`} />
      {/* Scratches/grime */}
      <div className={`absolute inset-0 border border-[#333333] border-dashed transition-opacity duration-1000 ${isPlaying ? 'opacity-0 border-[0px]' : 'opacity-100 border-[4px]'}`} />
      <div className="w-full h-full relative overflow-hidden">
        {children}
      </div>
    </div>
  );
}

function HologramFrame({ children, accentColor, isPlaying }: any) {
  return (
    <div className={`w-full h-full relative rounded-2xl overflow-hidden backdrop-blur-sm transition-all duration-1000 border ${isPlaying ? 'bg-black border-transparent' : 'bg-black/40 border-white/5'}`}>
      {/* Holographic glow and scanlines */}
      <div className={`absolute inset-0 transition-opacity duration-1000 pointer-events-none ${isPlaying ? 'opacity-0' : 'opacity-100'}`} style={{ boxShadow: `inset 0 0 100px 10px ${accentColor}40` }} />
      <div 
        className={`absolute inset-0 mix-blend-screen pointer-events-none transition-opacity duration-1000 ${isPlaying ? 'opacity-0' : 'opacity-30'}`}
        style={{
          backgroundImage: 'linear-gradient(0deg, transparent 50%, rgba(255, 255, 255, 0.1) 50%)',
          backgroundSize: '100% 4px',
        }}
      />
      {!isPlaying && (
        <motion.div 
          animate={{ y: ["-10%", "100%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="absolute w-full h-1 blur-sm mix-blend-screen top-0 pointer-events-none"
          style={{ backgroundColor: accentColor }}
        />
      )}
      <div className="w-full h-full relative overflow-hidden">
        {children}
      </div>
    </div>
  );
}

function StormyOceanPortalFrame({ children, baseColor, isPlaying }: any) {
  return (
    <div className={`w-full h-full relative rounded-full overflow-hidden shadow-[0_0_100px_rgba(0,24,41,0.8)] border border-[#7da4c4]/30 scale-[0.8] aspect-square mx-auto md:scale-100 md:aspect-auto md:rounded-3xl transition-all duration-1000 ${isPlaying ? 'border-transparent shadow-none scale-100 rounded-none md:rounded-none' : ''}`}>
      {/* Fluid / water distortion vibe */}
      <div className={`absolute inset-0 bg-[#001829] transition-opacity duration-1000 ${isPlaying ? 'opacity-100' : 'opacity-80'}`} />
      <div 
         className={`absolute inset-[-50%] blur-2xl animate-pulse transition-opacity duration-1000 pointer-events-none ${isPlaying ? 'opacity-0' : 'opacity-20'}`}
         style={{ background: `radial-gradient(circle, ${baseColor} 0%, transparent 70%)` }}
      />
      <div className={`w-full h-full relative overflow-hidden backdrop-blur-sm transition-all duration-1000 border ${isPlaying ? 'm-0 md:m-0 w-full h-full border-transparent rounded-none' : 'rounded-3xl border-white/10 m-4 md:m-0 w-[calc(100%-2rem)] md:w-full md:h-full'}`}>
         {children}
      </div>
    </div>
  );
}

function LuxuryDigitalDisplay({ children, accentColor, isPlaying }: any) {
  return (
    <div className={`w-full h-full relative transition-all duration-1000 bg-gradient-to-b from-[#111] to-black rounded-lg border-2 ${isPlaying ? 'p-0 border-transparent' : 'p-4'}`} style={{ borderColor: isPlaying ? 'transparent' : accentColor }}>
      <div className={`absolute top-1 left-1 w-2 h-2 rounded-full blur-[1px] transition-opacity duration-1000 ${isPlaying ? 'opacity-0' : 'opacity-100'}`} style={{ backgroundColor: accentColor }} />
      <div className={`absolute bottom-1 right-1 w-2 h-2 rounded-full blur-[1px] transition-opacity duration-1000 ${isPlaying ? 'opacity-0' : 'opacity-100'}`} style={{ backgroundColor: accentColor }} />
      <div className={`w-full h-full relative bg-black rounded-sm overflow-hidden transition-all duration-1000 border ${isPlaying ? 'shadow-none border-transparent' : 'border-white/10 shadow-inner'}`}>
         <div className={`absolute top-0 w-full h-32 bg-gradient-to-b from-white/5 to-transparent pointer-events-none transition-opacity duration-1000 ${isPlaying ? 'opacity-0' : 'opacity-100'}`} />
         {children}
      </div>
    </div>
  );
}
