import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-[#00ffff] font-digital overflow-x-hidden overflow-y-auto relative flex flex-col items-center justify-center p-4">
      <div className="static-noise"></div>
      <div className="scanlines"></div>

      <header className="relative z-10 mb-8 text-center screen-tear">
        <h1 className="text-4xl md:text-6xl font-pixel text-[#ff00ff] glitch-effect tracking-tighter" data-text="SYS.OP.SNAKE">
          SYS.OP.SNAKE
        </h1>
        <p className="text-[#00ffff] font-digital mt-4 tracking-[0.3em] text-xl md:text-2xl bg-[#ff00ff] text-black inline-block px-2">
          [EXEC: AUDIO_VISUAL_INTERFACE]
        </p>
      </header>

      <main className="relative z-10 flex flex-col xl:flex-row items-start justify-center gap-8 w-full max-w-7xl">
        {/* Game Area */}
        <div className="flex-1 w-full flex justify-center order-2 xl:order-1">
          <SnakeGame />
        </div>

        {/* Sidebar / Music Player */}
        <div className="w-full xl:w-96 flex flex-col gap-8 order-1 xl:order-2">
          <MusicPlayer />
          
          {/* Decorative element */}
          <div className="hidden xl:block w-full border-4 border-[#ff00ff] bg-black p-6 relative screen-tear">
            <h3 className="text-[#00ffff] font-pixel text-sm tracking-widest mb-6 border-b-2 border-[#00ffff] pb-2">SYS_DIAGNOSTICS</h3>
            <div className="space-y-4 font-digital text-2xl text-[#00ffff]">
              <div className="flex justify-between">
                <span>MEM_ALLOC</span>
                <span className="text-[#ff00ff] glitch-effect" data-text="ERR_0x9A">ERR_0x9A</span>
              </div>
              <div className="flex justify-between">
                <span>AUDIO_SUBSYS</span>
                <span className="text-white">ACTIVE</span>
              </div>
              <div className="flex justify-between">
                <span>GRID_STATUS</span>
                <span className="text-[#ff00ff] animate-pulse">UNSTABLE</span>
              </div>
              <div className="mt-8 pt-4 border-t-2 border-[#ff00ff]">
                <div className="h-4 w-full bg-black border-2 border-[#00ffff] p-0.5">
                  <div className="h-full bg-[#ff00ff] w-[88%] animate-pulse"></div>
                </div>
                <p className="mt-2 text-right text-[#00ffff]">CORRUPTION: 88%</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
