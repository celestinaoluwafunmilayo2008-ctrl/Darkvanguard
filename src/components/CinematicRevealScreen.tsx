import React, { useState, useEffect } from 'react';
import { ScreenType } from '../types';
import { soundFx } from '../utils/audio';
import { GAME_IMAGES } from '../data/gameData';
import { Play, Pause, Rocket, Radio, Share2, ShieldAlert, Volume2, Maximize2 } from 'lucide-react';

interface Props {
  setScreen: (screen: ScreenType) => void;
}

export const CinematicRevealScreen: React.FC<Props> = ({ setScreen }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setPlaybackTime(t => (t >= 75 ? 0 : t + 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = () => {
    soundFx.playClick();
    setIsPlaying(!isPlaying);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `00:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:12`;
  };

  return (
    <div className="relative w-full min-h-screen pt-16 pb-28 px-4 md:px-8 max-w-7xl mx-auto space-y-8">
      {/* Cinematic Background Backdrop */}
      <div className="fixed inset-0 z-[-2]">
        <img
          src={GAME_IMAGES.cinematicReveal}
          alt="Cinematic Background"
          className="w-full h-full object-cover filter brightness-[0.25] blur-[3px]"
        />
        <div className="absolute inset-0 bg-[#121414]/85"></div>
      </div>
      <div className="fixed inset-0 z-[-1] scanlines opacity-50 pointer-events-none"></div>

      {/* Main Content (Screenshot 9) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Video Player & Telemetry (7 cols) */}
        <section className="lg:col-span-7 space-y-4">
          {/* Video Player Box */}
          <div className="relative w-full aspect-video bg-[#0c0f0f] border border-white/20 rounded-lg overflow-hidden chamfer-btn group shadow-2xl">
            <img
              src={GAME_IMAGES.cinematicReveal}
              alt="Cinematic Video Trailer"
              className={`w-full h-full object-cover transition-all duration-700 ${
                isPlaying ? 'scale-105 filter brightness-90 contrast-110' : 'filter brightness-60'
              }`}
            />

            {/* Tactical Scanlines & Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"></div>
            <div className="absolute inset-0 scanlines opacity-40 pointer-events-none"></div>

            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                onClick={togglePlay}
                className="w-20 h-20 rounded-full bg-[#ffb800]/90 hover:bg-[#ffb800] text-[#121414] flex items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-[0_0_30px_rgba(255,184,0,0.6)]"
              >
                {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
              </button>
            </div>

            {/* Targeting Reticle Brackets */}
            <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#ffb800]"></div>
            <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#ffb800]"></div>
            <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#ffb800]"></div>
            <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#ffb800]"></div>

            {/* Overlays */}
            <div className="absolute top-3 left-5 font-mono text-xs text-[#ffb800] bg-black/60 px-2 py-0.5 rounded flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-red-500 animate-ping' : 'bg-[#ffb800]'}`}></span>
              REC // {formatTime(playbackTime)}
            </div>

            <div className="absolute bottom-3 right-5 font-mono text-[10px] text-zinc-300 bg-black/60 px-2 py-0.5 rounded">
              4K UHD // HDR 60FPS
            </div>

            {/* Scrub Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
              <div
                className="h-full bg-[#ffb800] transition-all duration-300"
                style={{ width: `${(playbackTime / 75) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Telemetry Bar */}
          <div className="flex flex-wrap justify-between items-center bg-[#1c1c1c]/90 border border-white/10 px-4 py-3 rounded-lg text-xs font-mono text-[#ffb800]">
            <div className="flex gap-4">
              <span>COORDINATES: 34.0522 N, 118.2437 W</span>
              <span className="hidden sm:inline text-zinc-500">|</span>
              <span className="hidden sm:inline text-zinc-300">SAT-LINK: SECURE [GEO-SYNC]</span>
            </div>

            <div className="flex items-center gap-1.5 animate-pulse text-emerald-400">
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              <span>ENCRYPTION: ACTIVE</span>
            </div>
          </div>
        </section>

        {/* Right Column: Debrief & Actions (5 cols) */}
        <aside className="lg:col-span-5 space-y-6">
          {/* Mission Debrief Card */}
          <div className="bracket-corners bg-[#1c1c1c]/90 border border-white/15 p-6 rounded-lg backdrop-blur-md shadow-xl">
            <h2 className="font-display text-3xl text-[#ffb800] uppercase tracking-wide mb-3 border-b border-white/10 pb-2">
              MISSION DEBRIEF
            </h2>

            <p className="font-sans text-sm text-zinc-300 leading-relaxed mb-6">
              The power grid has fallen. Communications are dark. In the shadows of Sector 7, a rogue tactical faction known as 'The Vanguard' has seized the global defense mainframe. Your objective is clear: infiltrate the primary node, eliminate hostiles, and secure the nuclear payload before the countdown expires. Failure is not an option, Operative.
            </p>

            <div className="grid grid-cols-2 gap-3 font-mono text-xs mb-6">
              <div className="bg-[#121414] p-3 border border-white/10 rounded">
                <span className="text-zinc-400 block mb-1 text-[10px] uppercase">Threat Level</span>
                <span className="text-red-500 font-bold">CRITICAL [OMEGA]</span>
              </div>

              <div className="bg-[#121414] p-3 border border-white/10 rounded">
                <span className="text-zinc-400 block mb-1 text-[10px] uppercase">Asset Deployment</span>
                <span className="text-emerald-400 font-bold">IMMEDIATE (LIVE)</span>
              </div>
            </div>

            {/* Primary Action Button */}
            <button
              onClick={() => {
                soundFx.playClick();
                setScreen('shooting_range');
              }}
              className="w-full bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-display text-2xl py-4 uppercase font-bold chamfer-btn transition-all active:scale-95 shadow-[0_0_20px_rgba(255,184,0,0.4)] flex items-center justify-center gap-2"
            >
              DEPLOY NOW
              <Rocket className="w-5 h-5 text-[#121414]" />
            </button>
          </div>

          {/* Social Transmit Intel */}
          <div className="bg-[#1c1c1c]/80 border border-white/10 p-4 rounded-lg">
            <div className="font-mono text-xs text-zinc-400 mb-3 uppercase tracking-widest border-b border-white/10 pb-1 flex items-center gap-1.5">
              <Share2 className="w-3.5 h-3.5 text-[#ffb800]" />
              TRANSMIT INTEL CHANNELS
            </div>

            <div className="flex gap-2 font-mono text-xs">
              <button 
                onClick={() => soundFx.playClick()}
                className="flex-1 bg-[#121414] border border-white/10 hover:border-[#ffb800] hover:text-[#ffb800] py-2 rounded text-center transition-colors"
              >
                YOUTUBE
              </button>
              <button 
                onClick={() => soundFx.playClick()}
                className="flex-1 bg-[#121414] border border-white/10 hover:border-[#ffb800] hover:text-[#ffb800] py-2 rounded text-center transition-colors"
              >
                TIKTOK
              </button>
              <button 
                onClick={() => soundFx.playClick()}
                className="flex-1 bg-[#121414] border border-white/10 hover:border-[#ffb800] hover:text-[#ffb800] py-2 rounded text-center transition-colors"
              >
                DISCORD
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
