import React from 'react';
import { ScreenType, UserProfile } from '../types';
import { soundFx } from '../utils/audio';
import { Volume2, VolumeX, Trophy, Crosshair, ShoppingCart, Users, Truck, MessageSquare, User, Sparkles } from 'lucide-react';

interface Props {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  credits: number;
  cpPoints: number;
  level: number;
  profile: UserProfile;
  onOpenAuth: () => void;
  onToggleChat: () => void;
  soundEnabled: boolean;
  setSoundEnabled: React.Dispatch<React.SetStateAction<boolean>>;
}

export const NavigationHeader: React.FC<Props> = ({
  currentScreen,
  setScreen,
  credits,
  cpPoints,
  level,
  profile,
  onOpenAuth,
  onToggleChat,
  soundEnabled,
  setSoundEnabled,
}) => {
  const handleNav = (screen: ScreenType) => {
    soundFx.playClick();
    setScreen(screen);
  };

  const toggleMute = () => {
    const isEnabled = soundFx.toggleSound();
    setSoundEnabled(isEnabled);
  };

  return (
    <header id="nav-header" className="fixed top-0 w-full z-50 bg-[#121414]/95 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_25px_rgba(0,0,0,0.8)] select-none">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Brand & Logo */}
        <div 
          onClick={() => handleNav('battle_royale')}
          className="flex items-center gap-2.5 cursor-pointer group flex-shrink-0"
        >
          <div className="w-9 h-9 rounded-lg bg-[#ffb800]/15 border border-[#ffb800]/60 flex items-center justify-center group-hover:border-[#ffb800] transition-colors shadow-[0_0_15px_rgba(255,184,0,0.3)]">
            <span className="text-xl">🎖️</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-display text-xl sm:text-2xl text-[#ffb800] tracking-wider uppercase leading-none group-hover:text-amber-300 transition-colors">
                DARKVANGUARD
              </span>
              <span className="px-1.5 py-0.2 rounded bg-red-950/80 border border-red-500 font-mono text-[8px] text-red-300 font-bold uppercase">
                CODM x FF
              </span>
            </div>
            <span className="font-mono text-[9px] text-zinc-400 tracking-widest leading-none hidden sm:inline">
              5-MAN BATTLE ROYALE // MULTIVERSE
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1">
          <button
            onClick={() => handleNav('battle_royale')}
            className={`px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider rounded transition-all flex items-center gap-1.5 ${
              currentScreen === 'battle_royale' || currentScreen === 'home' || currentScreen === 'global_deployment'
                ? 'bg-[#ffb800]/20 text-[#ffb800] border-b-2 border-[#ffb800] font-bold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5" />
            5-Man BR
          </button>

          <button
            onClick={() => handleNav('multiplayer')}
            className={`px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider rounded transition-all flex items-center gap-1.5 ${
              currentScreen === 'multiplayer' || currentScreen === 'multiplayer_match'
                ? 'bg-[#ffb800]/20 text-[#ffb800] border-b-2 border-[#ffb800] font-bold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
            }`}
          >
            <span className="text-xs">⚔️</span>
            5v5 MP
          </button>

          <button
            onClick={() => handleNav('zombie_siege')}
            className={`px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider rounded transition-all flex items-center gap-1.5 ${
              currentScreen === 'zombie_siege'
                ? 'bg-[#ffb800]/20 text-purple-300 border-b-2 border-purple-400 font-bold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
            }`}
          >
            <span className="text-xs">🧟</span>
            Zombie Siege
          </button>

          <button
            onClick={() => handleNav('training_ground')}
            className={`px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider rounded transition-all flex items-center gap-1.5 ${
              currentScreen === 'training_ground' || currentScreen === 'shooting_range'
                ? 'bg-[#ffb800]/20 text-cyan-300 border-b-2 border-cyan-400 font-bold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
            }`}
          >
            <span className="text-xs">🎯</span>
            Training Map
          </button>

          <button
            onClick={() => handleNav('operator_classes')}
            className={`px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider rounded transition-all flex items-center gap-1.5 ${
              currentScreen === 'operator_classes'
                ? 'bg-[#ffb800]/20 text-[#ffb800] border-b-2 border-[#ffb800] font-bold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
            }`}
          >
            <span className="text-xs">⚡</span>
            Chips (Igniter)
          </button>

          <button
            onClick={() => handleNav('battlepass')}
            className={`px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider rounded transition-all flex items-center gap-1.5 ${
              currentScreen === 'battlepass'
                ? 'bg-[#ffb800]/20 text-[#ffb800] border-b-2 border-[#ffb800] font-bold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Pass 1-200
          </button>

          <button
            onClick={() => handleNav('level_rewards')}
            className={`px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider rounded transition-all flex items-center gap-1.5 ${
              currentScreen === 'level_rewards'
                ? 'bg-[#ffb800]/20 text-cyan-400 border-b-2 border-cyan-400 font-bold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
            }`}
          >
            <Trophy className="w-3.5 h-3.5 text-cyan-400" />
            Lv 1-300
          </button>

          <button
            onClick={() => handleNav('operators')}
            className={`px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider rounded transition-all flex items-center gap-1.5 ${
              currentScreen === 'operators'
                ? 'bg-[#ffb800]/20 text-[#ffb800] border-b-2 border-[#ffb800] font-bold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            Heroes
          </button>

          <button
            onClick={() => handleNav('vehicles')}
            className={`px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider rounded transition-all flex items-center gap-1.5 ${
              currentScreen === 'vehicles'
                ? 'bg-[#ffb800]/20 text-[#ffb800] border-b-2 border-[#ffb800] font-bold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
            }`}
          >
            <Truck className="w-3.5 h-3.5 text-amber-400" />
            Fleet
          </button>

          <button
            onClick={() => handleNav('gunsmith')}
            className={`px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider rounded transition-all flex items-center gap-1.5 ${
              currentScreen === 'gunsmith'
                ? 'bg-[#ffb800]/20 text-[#ffb800] border-b-2 border-[#ffb800] font-bold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5" />
            Gunsmith
          </button>

          <button
            onClick={() => handleNav('store')}
            className={`px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider rounded transition-all flex items-center gap-1.5 ${
              currentScreen === 'store'
                ? 'bg-[#ffb800]/20 text-[#ffb800] border-b-2 border-[#ffb800] font-bold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Store
          </button>
        </nav>

        {/* Right Currency & Player Profile Cluster */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Global Chat Toggle Button */}
          <button
            onClick={() => {
              soundFx.playClick();
              onToggleChat();
            }}
            className="px-2.5 py-1.5 rounded-lg bg-[#1c1c1c] border border-white/10 hover:border-[#ffb800]/50 text-zinc-300 hover:text-[#ffb800] flex items-center gap-1.5 font-mono text-xs transition-colors"
            title="Open Global World & Squad Chat"
          >
            <MessageSquare className="w-4 h-4 text-[#ffb800]" />
            <span className="hidden md:inline font-bold">CHAT</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </button>

          {/* Free CP Points Counter */}
          <div className="flex items-center gap-1 px-2.5 py-1 bg-amber-950/40 border border-[#ffb800]/40 rounded font-mono text-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#ffb800]" />
            <span className="text-[#ffb800] font-bold">{cpPoints.toLocaleString()}</span>
            <span className="text-[10px] text-amber-300/70 hidden sm:inline">CP</span>
          </div>

          {/* Credits Counter */}
          <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 bg-[#1c1c1c] border border-white/10 rounded font-mono text-xs">
            <span className="text-zinc-400 font-bold">CR:</span>
            <span className="text-zinc-100 font-bold">{credits.toLocaleString()}</span>
          </div>

          {/* SFX Mute Switch */}
          <button
            onClick={toggleMute}
            className="w-8 h-8 rounded bg-[#1c1c1c] border border-white/10 hover:border-[#ffb800]/50 flex items-center justify-center text-zinc-300 hover:text-[#ffb800] transition-colors"
            title={soundEnabled ? 'Mute Sound Effects' : 'Unmute Sound Effects'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#ffb800]" /> : <VolumeX className="w-3.5 h-3.5 text-zinc-500" />}
          </button>

          {/* User Profile & Codename Login Pill */}
          <button
            onClick={() => {
              soundFx.playClick();
              onOpenAuth();
            }}
            className="flex items-center gap-2 p-1 bg-[#1c1c1c] hover:bg-[#25282a] border border-[#ffb800]/40 hover:border-[#ffb800] rounded-lg transition-all"
            title="Edit Profile, Codename, or Switch Login Server"
          >
            <div className="w-7 h-7 rounded bg-[#ffb800]/20 flex items-center justify-center text-base">
              {profile.avatar}
            </div>
            <div className="text-left hidden sm:flex flex-col pr-2">
              <span className="font-display text-xs text-zinc-100 uppercase leading-none truncate max-w-[100px]">
                [{profile.clanTag}] {profile.username}
              </span>
              <span className="font-mono text-[9px] text-[#ffb800] leading-none mt-0.5">
                {profile.authMethod.toUpperCase()} • {profile.region.split(' ')[0]}
              </span>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
