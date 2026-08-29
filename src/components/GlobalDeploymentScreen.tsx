import React from 'react';
import { ScreenType } from '../types';
import { soundFx } from '../utils/audio';
import { GAME_IMAGES } from '../data/gameData';
import { Swords, Radio, Shield, Globe, Smartphone, Play, Zap, Terminal, Trophy, ChevronRight } from 'lucide-react';

interface Props {
  setScreen: (screen: ScreenType) => void;
}

export const GlobalDeploymentScreen: React.FC<Props> = ({ setScreen }) => {
  const handleAction = (screen: ScreenType) => {
    soundFx.playClick();
    setScreen(screen);
  };

  return (
    <div className="relative w-full min-h-screen pt-16 pb-24 overflow-x-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-[-1] scanlines opacity-40"></div>
      <div className="fixed inset-0 pointer-events-none z-[-2] bg-[#121414]"></div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 space-y-12">
        {/* Hero Section */}
        <section className="relative min-h-[520px] md:min-h-[580px] rounded-xl overflow-hidden border border-white/15 bg-[#1c1c1c]/90 flex items-center justify-center p-6 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.7)]">
          {/* Gritty Cinematic Warfare Image */}
          <div className="absolute inset-0 z-0">
            <img
              src={GAME_IMAGES.heroBattlefield}
              alt="Battlefield at Night"
              className="w-full h-full object-cover filter brightness-[0.4] contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121414] via-[#1c1c1c]/50 to-transparent"></div>
            <div className="absolute inset-0 scanlines opacity-30"></div>
          </div>

          {/* Targeting Corner Brackets */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#ffb800] pointer-events-none"></div>
          <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[#ffb800] pointer-events-none"></div>
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[#ffb800] pointer-events-none"></div>
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#ffb800] pointer-events-none"></div>

          {/* Hero Content */}
          <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center gap-6">
            {/* System Online Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#ffb800] bg-[#ffb800]/10 backdrop-blur-md rounded-sm">
              <Radio className="w-4 h-4 text-[#ffb800] animate-pulse" />
              <span className="font-mono text-xs font-bold text-[#ffb800] tracking-widest uppercase">
                SYSTEM ONLINE // THEATER READY
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-zinc-100 uppercase tracking-tight drop-shadow-[0_4px_15px_rgba(0,0,0,0.8)]">
              GLOBAL DEPLOYMENT <span className="text-[#ffb800]">ACTIVE</span>
            </h1>

            {/* Tactical Mission Briefing */}
            <p className="font-sans text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto border-l-4 border-[#ffb800] pl-4 text-left bg-[#1c1c1c]/70 p-4 backdrop-blur-md rounded-r-md">
              Join the next generation of tactical combat. Playable in-browser and across all devices. Engage in high-stakes operations where precision is survival.
            </p>

            {/* Primary Action Button */}
            <div className="mt-4 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={() => handleAction('shooting_range')}
                className="relative group bg-[#ffb800] text-[#121414] font-display text-2xl md:text-3xl px-10 py-4 chamfer-btn hover:bg-amber-300 transition-all duration-300 active:scale-95 shadow-[0_0_25px_rgba(255,184,0,0.4)] flex items-center gap-3 uppercase font-bold"
              >
                <Swords className="w-6 h-6 text-[#121414]" />
                ENTER BATTLEFIELD
              </button>

              <button
                onClick={() => handleAction('cinematic')}
                className="bg-[#1c1c1c]/80 hover:bg-zinc-800 text-zinc-200 border border-white/20 font-mono text-sm uppercase px-6 py-4 chamfer-btn transition-colors flex items-center gap-2"
              >
                <Play className="w-4 h-4 text-[#ffb800]" />
                Mission Briefing
              </button>
            </div>
          </div>
        </section>

        {/* Quick Launch Operations Bar */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
          <div 
            onClick={() => handleAction('tournament')}
            className="bg-[#1c1c1c]/80 border border-white/10 hover:border-[#ffb800]/50 p-4 rounded-lg cursor-pointer transition-all hover:-translate-y-1 group"
          >
            <div className="flex justify-between items-start mb-2">
              <Trophy className="w-6 h-6 text-[#ffb800] group-hover:scale-110 transition-transform" />
              <span className="font-mono text-[10px] text-[#ffb800] bg-[#ffb800]/10 px-2 py-0.5 rounded">S04</span>
            </div>
            <div className="font-display text-xl text-zinc-100 uppercase">Blackout Tourney</div>
            <div className="font-mono text-xs text-zinc-400">10,000 CR Prize Pool</div>
          </div>

          <div 
            onClick={() => handleAction('live_event')}
            className="bg-[#1c1c1c]/80 border border-red-500/30 hover:border-red-500 p-4 rounded-lg cursor-pointer transition-all hover:-translate-y-1 group"
          >
            <div className="flex justify-between items-start mb-2">
              <Zap className="w-6 h-6 text-red-500 group-hover:scale-110 transition-transform animate-pulse" />
              <span className="font-mono text-[10px] text-red-400 bg-red-900/30 px-2 py-0.5 rounded">LIVE</span>
            </div>
            <div className="font-display text-xl text-zinc-100 uppercase">Midnight Sabotage</div>
            <div className="font-mono text-xs text-zinc-400">78.4% Grid Restored</div>
          </div>

          <div 
            onClick={() => handleAction('gunsmith')}
            className="bg-[#1c1c1c]/80 border border-white/10 hover:border-[#ffb800]/50 p-4 rounded-lg cursor-pointer transition-all hover:-translate-y-1 group"
          >
            <div className="flex justify-between items-start mb-2">
              <Terminal className="w-6 h-6 text-[#ffb800] group-hover:scale-110 transition-transform" />
              <span className="font-mono text-[10px] text-emerald-400 bg-emerald-900/30 px-2 py-0.5 rounded">CUSTOM</span>
            </div>
            <div className="font-display text-xl text-zinc-100 uppercase">9-Slot Gunsmith</div>
            <div className="font-mono text-xs text-zinc-400">AR-V7 & Sniper Builds</div>
          </div>

          <div 
            onClick={() => handleAction('engine')}
            className="bg-[#1c1c1c]/80 border border-white/10 hover:border-[#ffb800]/50 p-4 rounded-lg cursor-pointer transition-all hover:-translate-y-1 group"
          >
            <div className="flex justify-between items-start mb-2">
              <Globe className="w-6 h-6 text-[#ffb800] group-hover:scale-110 transition-transform" />
              <span className="font-mono text-[10px] text-sky-400 bg-sky-900/30 px-2 py-0.5 rounded">SYS_AUTH</span>
            </div>
            <div className="font-display text-xl text-zinc-100 uppercase">Engine Diagnostics</div>
            <div className="font-mono text-xs text-zinc-400">Socket & Registry</div>
          </div>
        </section>

        {/* Operational Capabilities Grid (Screenshots 1 & 2) */}
        <section className="bg-[#1c1c1c]/60 border border-white/10 p-6 md:p-10 rounded-xl">
          <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-[#ffb800] rounded-sm"></div>
              <h2 className="font-display text-3xl md:text-4xl uppercase text-zinc-100 tracking-wider">
                OPERATIONAL CAPABILITIES
              </h2>
            </div>
            <span className="font-mono text-xs text-[#ffb800]">SYS_VER 4.2.0</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Capability 1 */}
            <div className="bracket-card bg-[#121414]/90 border border-white/10 p-6 group hover:bg-[#1c1c1c] transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded bg-[#ffb800]/10 border border-[#ffb800]/30 flex items-center justify-center text-[#ffb800] group-hover:bg-[#ffb800] group-hover:text-[#121414] transition-colors">
                  <Smartphone className="w-6 h-6" />
                </div>
                <span className="font-mono text-xs text-[#ffb800] font-bold">01 // NET</span>
              </div>
              <h3 className="font-display text-2xl text-zinc-100 uppercase mb-2">CROSS-PLATFORM PLAY</h3>
              <p className="font-sans text-sm text-zinc-400 leading-relaxed">
                Access your operator account from any browser, tablet, or mobile device. Seamless synchronization ensures your tactical stats are always live on the frontline.
              </p>
            </div>

            {/* Capability 2 */}
            <div className="bracket-card bg-[#121414]/90 border border-white/10 p-6 group hover:bg-[#1c1c1c] transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded bg-[#ffb800]/10 border border-[#ffb800]/30 flex items-center justify-center text-[#ffb800] group-hover:bg-[#ffb800] group-hover:text-[#121414] transition-colors">
                  <Shield className="w-6 h-6" />
                </div>
                <span className="font-mono text-xs text-[#ffb800] font-bold">02 // SEC</span>
              </div>
              <h3 className="font-display text-2xl text-zinc-100 uppercase mb-2">SECURE PROTOCOLS</h3>
              <p className="font-sans text-sm text-zinc-400 leading-relaxed">
                Multi-factor authentication, cryptographic state replication, and client-side anti-cheat protection guard your weapon blueprints and operational integrity.
              </p>
            </div>

            {/* Capability 3 */}
            <div className="bracket-card bg-[#121414]/90 border border-white/10 p-6 group hover:bg-[#1c1c1c] transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded bg-[#ffb800]/10 border border-[#ffb800]/30 flex items-center justify-center text-[#ffb800] group-hover:bg-[#ffb800] group-hover:text-[#121414] transition-colors">
                  <Globe className="w-6 h-6" />
                </div>
                <span className="font-mono text-xs text-[#ffb800] font-bold">03 // GEO</span>
              </div>
              <h3 className="font-display text-2xl text-zinc-100 uppercase mb-2">GLOBAL SERVERS</h3>
              <p className="font-sans text-sm text-zinc-400 leading-relaxed">
                Sub-15ms connection nodes distributed strategically across US, EU, and Asia theaters for uncompromised reaction times and tick rate stability.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-400 font-mono text-xs">
          <div className="flex items-center gap-2 text-zinc-200">
            <Terminal className="w-4 h-4 text-[#ffb800]" />
            <span className="font-display text-xl text-[#ffb800]">DARKVANGUARD</span>
          </div>

          <div className="flex items-center gap-6">
            <button onClick={() => soundFx.playClick()} className="hover:text-[#ffb800] transition-colors uppercase">LEGAL</button>
            <button onClick={() => soundFx.playClick()} className="hover:text-[#ffb800] transition-colors uppercase">COMMUNITY</button>
            <button onClick={() => soundFx.playClick()} className="hover:text-[#ffb800] transition-colors uppercase">STATUS</button>
            <button onClick={() => soundFx.playClick()} className="hover:text-[#ffb800] transition-colors uppercase">SUPPORT</button>
          </div>

          <div>
            © 2026 DARKVANGUARD COMMAND. ALL RIGHTS RESERVED. UNCLASSIFIED.
          </div>
        </footer>
      </div>
    </div>
  );
};
