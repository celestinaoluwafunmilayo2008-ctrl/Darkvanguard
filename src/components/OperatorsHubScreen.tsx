import React, { useState } from 'react';
import { Operator, ScreenType } from '../types';
import { OPERATORS } from '../data/gameData';
import { soundFx } from '../utils/audio';
import { Shield, Sparkles, Volume2, Check, Zap, Flame, Award, Crosshair } from 'lucide-react';

interface Props {
  selectedOperator: Operator;
  setSelectedOperator: React.Dispatch<React.SetStateAction<Operator>>;
  setScreen: (screen: ScreenType) => void;
}

export const OperatorsHubScreen: React.FC<Props> = ({
  selectedOperator,
  setSelectedOperator,
  setScreen
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'crossover' | 'codm_ff'>('all');
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);

  const filteredOperators = OPERATORS.filter(op => {
    if (activeTab === 'crossover') {
      return ['Killer Bean', 'Dragon Ball Z', 'Bad Boys', 'Godzilla MonsterVerse'].includes(op.origin);
    }
    if (activeTab === 'codm_ff') {
      return ['Call of Duty', 'Free Fire'].includes(op.origin);
    }
    return true;
  });

  const handlePlayVoice = (op: Operator) => {
    setIsPlayingVoice(true);
    soundFx.playOperatorSpecial(op.quoteAudioKey || 'radio');
    setTimeout(() => setIsPlayingVoice(false), 1200);
  };

  const handleSelect = (op: Operator) => {
    soundFx.playClick();
    setSelectedOperator(op);
    soundFx.playOperatorSpecial(op.quoteAudioKey || 'radio');
  };

  return (
    <div className="pt-20 pb-24 px-4 md:px-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#ffb800] uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            MULTIVERSE CROSSOVER COMBATANTS
          </div>
          <h1 className="font-display text-4xl md:text-5xl uppercase tracking-tight text-zinc-100">
            OPERATORS & HERO ROSTER
          </h1>
          <p className="font-sans text-sm text-zinc-400 max-w-2xl mt-1">
            Deploy as iconic legends: <strong className="text-amber-400">Killer Bean</strong>, <strong className="text-amber-400">Son Goku</strong>, <strong className="text-amber-400">Bad Boys</strong>, <strong className="text-amber-400">Godzilla</strong>, <strong className="text-amber-400">Ghost</strong>, and <strong className="text-amber-400">DJ Alok</strong> with unique Battle Royale ultimate skills.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex bg-[#181a1b] p-1 rounded-lg border border-white/10 text-xs font-mono">
          <button
            onClick={() => {
              soundFx.playClick();
              setActiveTab('all');
            }}
            className={`px-3 py-1.5 rounded uppercase font-bold transition-all ${
              activeTab === 'all' ? 'bg-[#ffb800] text-[#121414]' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            All ({OPERATORS.length})
          </button>
          <button
            onClick={() => {
              soundFx.playClick();
              setActiveTab('crossover');
            }}
            className={`px-3 py-1.5 rounded uppercase font-bold transition-all ${
              activeTab === 'crossover' ? 'bg-[#ffb800] text-[#121414]' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Crossovers (Bean/Goku/BadBoys/Godzilla)
          </button>
          <button
            onClick={() => {
              soundFx.playClick();
              setActiveTab('codm_ff');
            }}
            className={`px-3 py-1.5 rounded uppercase font-bold transition-all ${
              activeTab === 'codm_ff' ? 'bg-[#ffb800] text-[#121414]' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            CODM & Free Fire
          </button>
        </div>
      </div>

      {/* Main Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: 3D-Style Selected Operator Stage (5 Cols) */}
        <div className="lg:col-span-5 bg-[#141617] border border-[#ffb800]/40 rounded-xl overflow-hidden shadow-[0_0_40px_rgba(255,184,0,0.15)] relative">
          <div className="relative h-96 w-full overflow-hidden bg-gradient-to-t from-[#141617] via-transparent to-black/60">
            <img
              src={selectedOperator.image}
              alt={selectedOperator.name}
              className="w-full h-full object-cover object-top filter brightness-90 hover:scale-105 transition-transform duration-700"
            />
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              <span className="px-2.5 py-1 text-xs font-mono font-bold uppercase rounded bg-[#ffb800] text-[#121414] shadow">
                {selectedOperator.origin}
              </span>
              <span className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded bg-red-950/80 border border-red-500 text-red-300">
                {selectedOperator.tier} TIER
              </span>
            </div>

            {/* Voice Line Trigger */}
            <button
              onClick={() => handlePlayVoice(selectedOperator)}
              className="absolute bottom-4 right-4 p-3 rounded-full bg-[#121414]/90 border border-[#ffb800]/60 hover:border-[#ffb800] text-[#ffb800] hover:scale-110 shadow-lg transition-all flex items-center gap-2 font-mono text-xs"
              title="Hear Operator Voice Line"
            >
              <Volume2 className={`w-4 h-4 ${isPlayingVoice ? 'animate-ping' : ''}`} />
              <span className="hidden sm:inline">VOICE LINE</span>
            </button>
          </div>

          {/* Details */}
          <div className="p-6 space-y-4">
            <div>
              <div className="font-mono text-xs text-[#ffb800] uppercase tracking-wider">
                {selectedOperator.faction}
              </div>
              <h2 className="font-display text-3xl uppercase text-zinc-100 mt-0.5">
                {selectedOperator.name}
              </h2>
              <p className="font-mono text-xs text-zinc-400">{selectedOperator.title}</p>
            </div>

            {/* Voice Line Quote Box */}
            <div className="p-3 bg-[#181a1b] border-l-2 border-[#ffb800] rounded-r text-xs italic text-amber-200/90 font-serif">
              {selectedOperator.voiceLine}
            </div>

            {/* Active Ultimate Ability */}
            <div className="p-4 bg-[#181a1b] border border-white/10 rounded-lg space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#ffb800] uppercase">
                <Zap className="w-4 h-4 text-[#ffb800]" />
                ULTIMATE: {selectedOperator.ability}
              </div>
              <p className="font-sans text-xs text-zinc-300 leading-relaxed">
                {selectedOperator.abilityDesc}
              </p>
            </div>

            {/* Passive Combat Perk */}
            <div className="p-3 bg-emerald-950/20 border border-emerald-500/30 rounded-lg text-xs space-y-1">
              <div className="font-mono font-bold text-emerald-400 uppercase flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                PASSIVE: {selectedOperator.specialPerk}
              </div>
              <div className="font-mono text-[11px] text-emerald-300/80">
                + {selectedOperator.hpBonus} HP Base Health Bonus
              </div>
            </div>

            {/* Deploy with this operator CTA */}
            <button
              onClick={() => {
                soundFx.playClaimReward();
                setScreen('battle_royale');
              }}
              className="w-full py-3.5 bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-display text-lg font-bold uppercase tracking-wider rounded-lg shadow-[0_0_25px_rgba(255,184,0,0.3)] transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <Crosshair className="w-5 h-5" />
              DEPLOY WITH {selectedOperator.name}
            </button>
          </div>
        </div>

        {/* Right: Roster Grid (7 Cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredOperators.map(op => {
            const isSelected = selectedOperator.id === op.id;
            return (
              <div
                key={op.id}
                onClick={() => handleSelect(op)}
                className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden group ${
                  isSelected
                    ? 'bg-[#1c1f20] border-[#ffb800] shadow-[0_0_20px_rgba(255,184,0,0.2)]'
                    : 'bg-[#141617] border-white/10 hover:border-white/30 hover:bg-[#181a1b]'
                }`}
              >
                <div className="flex gap-4 items-start">
                  <div className="w-20 h-24 rounded-lg overflow-hidden border border-white/10 bg-black flex-shrink-0 relative">
                    <img
                      src={op.image}
                      alt={op.name}
                      className="w-full h-full object-cover filter brightness-90 group-hover:scale-110 transition-transform duration-500"
                    />
                    <span className="absolute bottom-0 inset-x-0 bg-black/80 text-center font-mono text-[8px] text-[#ffb800] font-bold py-0.5">
                      {op.origin}
                    </span>
                  </div>

                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-zinc-300 font-bold uppercase">
                        {op.tier}
                      </span>
                      {isSelected && (
                        <span className="flex items-center gap-1 font-mono text-[10px] text-[#ffb800] font-bold">
                          <Check className="w-3.5 h-3.5" /> EQUIPPED
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-lg uppercase text-zinc-100 leading-none">
                      {op.name}
                    </h3>
                    <p className="font-mono text-[10px] text-zinc-400">{op.title}</p>

                    <div className="pt-1 flex items-center gap-1 text-[11px] font-mono text-amber-300/90 truncate">
                      <Zap className="w-3 h-3 text-[#ffb800] flex-shrink-0" />
                      {op.ability}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
