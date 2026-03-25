import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Terminal } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'ERR_FILE_01',
    artist: 'UNKNOWN_ENTITY',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '6:12',
  },
  {
    id: 2,
    title: 'CORRUPTED_SECTOR',
    artist: 'SYS_ADMIN',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '7:05',
  },
  {
    id: 3,
    title: 'VOID_NOISE',
    artist: 'NULL_PTR',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '5:44',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(err => {
        console.error("Audio playback failed:", err);
        setIsPlaying(false);
      });
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnded = () => {
    handleNext();
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-black border-4 border-[#00ffff] p-6 relative screen-tear">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />

      <div className="flex items-center justify-between mb-6 relative z-10 border-b-2 border-[#ff00ff] pb-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-[#ff00ff] flex items-center justify-center border-2 border-white">
            <Terminal className="text-black w-8 h-8" />
          </div>
          <div>
            <h3 className="text-[#00ffff] font-pixel text-xs md:text-sm tracking-wide truncate w-48 glitch-effect" data-text={currentTrack.title}>{currentTrack.title}</h3>
            <p className="text-white text-lg font-digital mt-1">{currentTrack.artist}</p>
          </div>
        </div>
        <button 
          onClick={toggleMute}
          className="text-[#00ffff] hover:text-[#ff00ff] hover:bg-white p-1 transition-none border-2 border-transparent hover:border-[#ff00ff]"
        >
          {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 relative z-10">
        <div className="h-4 w-full bg-black border-2 border-[#ff00ff] p-0.5">
          <div 
            className="h-full bg-[#00ffff] relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-0 w-1 h-full bg-white"></div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-8 relative z-10">
        <button 
          onClick={handlePrev}
          className="text-[#ff00ff] hover:text-black hover:bg-[#00ffff] p-2 border-2 border-transparent hover:border-white transition-none"
        >
          <SkipBack className="w-8 h-8" />
        </button>
        
        <button 
          onClick={togglePlayPause}
          className="text-black bg-[#00ffff] hover:bg-[#ff00ff] hover:text-white p-4 border-4 border-white transition-none"
        >
          {isPlaying ? (
            <Pause className="w-10 h-10" />
          ) : (
            <Play className="w-10 h-10 ml-1" />
          )}
        </button>
        
        <button 
          onClick={handleNext}
          className="text-[#ff00ff] hover:text-black hover:bg-[#00ffff] p-2 border-2 border-transparent hover:border-white transition-none"
        >
          <SkipForward className="w-8 h-8" />
        </button>
      </div>
      
      {/* Visualizer bars (fake) */}
      {isPlaying && (
        <div className="absolute bottom-0 left-0 w-full h-12 flex items-end justify-center space-x-1 opacity-50 pointer-events-none">
          {[...Array(24)].map((_, i) => (
            <div 
              key={i}
              className="w-3 bg-[#ff00ff] border-t-2 border-white"
              style={{ 
                height: `${Math.random() * 100}%`,
                animation: `glitch-anim-1 ${0.2 + Math.random()}s infinite linear alternate-reverse`
              }}
            ></div>
          ))}
        </div>
      )}
    </div>
  );
}
