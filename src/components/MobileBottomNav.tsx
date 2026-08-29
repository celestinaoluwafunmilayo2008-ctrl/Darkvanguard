import React from 'react';
import { ScreenType } from '../types';
import { soundFx } from '../utils/audio';
import { Crosshair, Users, Truck, Trophy, ShoppingCart, MessageSquare } from 'lucide-react';

interface Props {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  onToggleChat: () => void;
}

export const MobileBottomNav: React.FC<Props> = ({ currentScreen, setScreen, onToggleChat }) => {
  const handleNav = (screen: ScreenType) => {
    soundFx.playClick();
    setScreen(screen);
  };

  return (
    <nav className="xl:hidden fixed bottom-0 left-0 w-full z-40 bg-[#141617]/95 backdrop-blur-2xl border-t border-white/10 h-16 px-1 flex justify-around items-center shadow-[0_-4px_25px_rgba(0,0,0,0.8)] select-none">
      <button
        onClick={() => handleNav('battle_royale')}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
          currentScreen === 'battle_royale' || currentScreen === 'home'
            ? 'text-[#ffb800] border-t-2 border-[#ffb800]'
            : 'text-zinc-500 hover:text-zinc-300'
        }`}
      >
        <Crosshair className="w-4 h-4 mb-0.5" />
        <span className="font-mono text-[8px] tracking-wider uppercase font-semibold">BR 5-MAN</span>
      </button>

      <button
        onClick={() => handleNav('multiplayer')}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
          currentScreen === 'multiplayer' || currentScreen === 'multiplayer_match'
            ? 'text-[#ffb800] border-t-2 border-[#ffb800]'
            : 'text-zinc-500 hover:text-zinc-300'
        }`}
      >
        <span className="text-sm">⚔️</span>
        <span className="font-mono text-[8px] tracking-wider uppercase font-semibold">5v5 MP</span>
      </button>

      <button
        onClick={() => handleNav('zombie_siege')}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
          currentScreen === 'zombie_siege'
            ? 'text-purple-400 border-t-2 border-purple-400'
            : 'text-zinc-500 hover:text-zinc-300'
        }`}
      >
        <span className="text-sm">🧟</span>
        <span className="font-mono text-[8px] tracking-wider uppercase font-semibold">ZOMBIE</span>
      </button>

      <button
        onClick={() => handleNav('operator_classes')}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
          currentScreen === 'operator_classes'
            ? 'text-[#ffb800] border-t-2 border-[#ffb800]'
            : 'text-zinc-500 hover:text-zinc-300'
        }`}
      >
        <span className="text-sm">⚡</span>
        <span className="font-mono text-[8px] tracking-wider uppercase font-semibold">CHIPS</span>
      </button>

      <button
        onClick={() => handleNav('battlepass')}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
          currentScreen === 'battlepass'
            ? 'text-[#ffb800] border-t-2 border-[#ffb800]'
            : 'text-zinc-500 hover:text-zinc-300'
        }`}
      >
        <Trophy className="w-4 h-4 mb-0.5 text-amber-400" />
        <span className="font-mono text-[8px] tracking-wider uppercase font-semibold">PASS 1-200</span>
      </button>

      <button
        onClick={() => {
          soundFx.playClick();
          onToggleChat();
        }}
        className="flex flex-col items-center justify-center flex-1 py-1 text-zinc-500 hover:text-[#ffb800] transition-all"
      >
        <MessageSquare className="w-4 h-4 mb-0.5 text-emerald-400" />
        <span className="font-mono text-[8px] tracking-wider uppercase font-semibold">CHAT</span>
      </button>
    </nav>
  );
};
