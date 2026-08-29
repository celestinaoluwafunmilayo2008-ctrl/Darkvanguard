import React, { useState } from 'react';
import { OperatorClassChip, ScreenType } from '../types';
import { OPERATOR_CLASSES } from '../data/gameData';
import { soundFx } from '../utils/audio';
import { Zap, Shield, Flame, Wind, Crosshair, Sparkles, Check, ArrowRight, Radio } from 'lucide-react';

interface Props {
  activeClassId: string;
  setActiveClassId: (id: string) => void;
  setScreen: (screen: ScreenType) => void;
}

export const OperatorClassesScreen: React.FC<Props> = ({
  activeClassId,
  setActiveClassId,
  setScreen,
}) => {
  const [selectedClass, setSelectedClass] = useState<OperatorClassChip>(
    OPERATOR_CLASSES.find(c => c.id === activeClassId) || OPERATOR_CLASSES[0]
  );
  const [previewTestActive, setPreviewTestActive] = useState<boolean>(false);
  const [testLog, setTestLog] = useState<string>('');

  const handleSelect = (chip: OperatorClassChip) => {
    soundFx.playClick();
    setSelectedClass(chip);
    setActiveClassId(chip.id);
  };

  const handleTestAbility = () => {
    soundFx.playBeep(520, 0.15);
    setPreviewTestActive(true);
    setTestLog(`⚡ [ACTIVATED] ${selectedClass.name}: ${selectedClass.activeAbility}! Triggering ${selectedClass.effectType} surge.`);

    if (selectedClass.effectType === 'fire' || selectedClass.effectType === 'flamethrower') {
      soundFx.playHitmarker(true);
    } else {
      soundFx.playRadioBeep();
    }

    setTimeout(() => {
      setPreviewTestActive(false);
      setTestLog(`✅ [READY] Cooldown completed (${selectedClass.cooldownSec}s). Passive active: ${selectedClass.passiveSkill}`);
    }, 2500);
  };

  return (
    <div id="operator-classes-hub" className="pt-20 pb-24 px-3 sm:px-6 max-w-7xl mx-auto select-none min-h-screen">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/50 text-[#ffb800] font-mono text-xs font-bold uppercase tracking-widest">
              BR & MULTIPLAYER CLASS CHIP SYSTEM
            </span>
            <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 font-mono text-xs font-bold uppercase">
              CODM x FREE FIRE
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-zinc-100 uppercase tracking-wide">
            OPERATOR <span className="text-[#ffb800]">CLASS CHIPS</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base mt-1 font-sans">
            Deploy specialized combat chips: <strong className="text-zinc-200">Igniter</strong>, <strong className="text-zinc-200">Purifier Flamethrower</strong>, <strong className="text-zinc-200">Rewind</strong>, <strong className="text-zinc-200">Defender</strong>, <strong className="text-zinc-200">Ninja</strong>, <strong className="text-zinc-200">Medic</strong> & more.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              soundFx.playClick();
              setScreen('battle_royale');
            }}
            className="px-4 py-2 rounded-lg bg-[#ffb800] text-[#121414] font-display text-sm tracking-wider uppercase font-bold hover:bg-amber-300 transition-colors flex items-center gap-2 shadow-[0_0_20px_rgba(255,184,0,0.3)]"
          >
            Deploy in BR <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid: Class Selector + Detailed Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        {/* Left: Class Chips Cards Grid (7 Cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="font-mono text-xs text-zinc-400 uppercase tracking-wider font-semibold">
              Select Combat Chip ({OPERATOR_CLASSES.length} Available)
            </span>
            <span className="font-mono text-xs text-[#ffb800]">
              Active: {OPERATOR_CLASSES.find(c => c.id === activeClassId)?.name}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {OPERATOR_CLASSES.map(chip => {
              const isEquipped = chip.id === activeClassId;
              const isInspected = chip.id === selectedClass.id;

              return (
                <div
                  key={chip.id}
                  onClick={() => handleSelect(chip)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden group ${
                    isInspected
                      ? 'bg-[#1e2022] border-[#ffb800] shadow-[0_0_25px_rgba(255,184,0,0.2)]'
                      : 'bg-[#151718] border-white/10 hover:border-white/25 hover:bg-[#181a1b]'
                  }`}
                >
                  {/* Top Bar with Icon & Role Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shadow-inner border border-white/10"
                        style={{ backgroundColor: `${chip.color}25`, borderColor: chip.color }}
                      >
                        {chip.icon}
                      </div>
                      <div>
                        <h3 className="font-display text-base text-zinc-100 uppercase tracking-wide group-hover:text-[#ffb800] transition-colors leading-tight">
                          {chip.name}
                        </h3>
                        <span 
                          className="font-mono text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded"
                          style={{ color: chip.color, backgroundColor: `${chip.color}15` }}
                        >
                          {chip.type}
                        </span>
                      </div>
                    </div>

                    {isEquipped && (
                      <span className="px-2 py-0.5 rounded bg-emerald-950/90 border border-emerald-500 text-emerald-300 font-mono text-[10px] font-bold uppercase flex items-center gap-1 shadow-[0_0_10px_rgba(16,185,129,0.3)]">
                        <Check className="w-3 h-3" /> EQUIPPED
                      </span>
                    )}
                  </div>

                  {/* Active Skill */}
                  <div className="space-y-1.5 text-left font-sans">
                    <div className="flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-[#ffb800] flex-shrink-0" />
                      <span className="font-mono text-xs text-zinc-200 font-semibold truncate">
                        {chip.activeAbility}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                      <span className="font-mono text-[11px] text-zinc-400 truncate">
                        {chip.passiveSkill}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Cooldown Pill */}
                  <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                    <span>Cooldown: <strong className="text-zinc-200">{chip.cooldownSec}s</strong></span>
                    <span className="text-[#ffb800] group-hover:underline">Inspect Details →</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed Chip Hologram & Telemetry (5 Cols) */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 bg-[#151718] border border-[#ffb800]/40 rounded-2xl p-5 shadow-[0_0_30px_rgba(0,0,0,0.8)] relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div 
              className="absolute -top-20 -right-20 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ backgroundColor: selectedClass.color }}
            />

            {/* Chip Header Visual */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span 
                    className="font-mono text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border"
                    style={{ color: selectedClass.color, borderColor: `${selectedClass.color}60`, backgroundColor: `${selectedClass.color}15` }}
                  >
                    {selectedClass.type} CLASS CHIP
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">
                    COOLDOWN: {selectedClass.cooldownSec}S
                  </span>
                </div>
                <h2 className="font-display text-3xl text-zinc-100 uppercase tracking-wide">
                  {selectedClass.name}
                </h2>
              </div>

              <div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(255,184,0,0.3)] border border-white/20"
                style={{ backgroundColor: `${selectedClass.color}30` }}
              >
                {selectedClass.icon}
              </div>
            </div>

            {/* Voice Line Transmission */}
            <div className="mt-4 p-3 rounded-lg bg-[#111213] border border-white/10 flex items-start gap-2.5">
              <Radio className="w-4 h-4 text-[#ffb800] mt-0.5 flex-shrink-0 animate-pulse" />
              <div>
                <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider block font-bold">
                  Comms Voice Line:
                </span>
                <p className="font-mono text-xs text-amber-200/90 italic">
                  "{selectedClass.voiceLine}"
                </p>
              </div>
            </div>

            {/* Tactical Breakdown */}
            <div className="mt-4 space-y-3 font-sans">
              <div className="p-3.5 rounded-xl bg-[#1a1c1d] border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-[#ffb800]">
                  <Zap className="w-4 h-4" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">
                    Active Ability: {selectedClass.activeAbility}
                  </span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed pl-6">
                  {selectedClass.description}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#1a1c1d] border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-cyan-400">
                  <Shield className="w-4 h-4" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">
                    Passive Perk: {selectedClass.passiveSkill}
                  </span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed pl-6">
                  Active continuously throughout every match in BR, Multiplayer, and Zombie Siege.
                </p>
              </div>
            </div>

            {/* Live Simulation Test Button */}
            <div className="mt-5 space-y-2">
              <button
                onClick={handleTestAbility}
                disabled={previewTestActive}
                className={`w-full py-3 rounded-xl font-display text-sm tracking-wider uppercase font-bold transition-all flex items-center justify-center gap-2 border ${
                  previewTestActive
                    ? 'bg-amber-600/50 text-amber-200 border-amber-500 animate-pulse'
                    : 'bg-[#1f2224] hover:bg-[#272b2d] text-zinc-100 border-white/20 hover:border-[#ffb800]'
                }`}
              >
                <Sparkles className="w-4 h-4 text-[#ffb800]" />
                {previewTestActive ? 'Simulating Ability Surge...' : `Test ${selectedClass.name} Ability`}
              </button>

              {testLog && (
                <div className="p-2.5 rounded bg-[#101213] border border-white/10 font-mono text-[11px] text-zinc-300 animate-fadeIn">
                  {testLog}
                </div>
              )}
            </div>

            {/* Equip As Active Button */}
            <button
              onClick={() => {
                soundFx.playHitmarker();
                setActiveClassId(selectedClass.id);
              }}
              className={`w-full mt-3 py-3 rounded-xl font-display text-sm tracking-wider uppercase font-bold transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,184,0,0.3)] ${
                activeClassId === selectedClass.id
                  ? 'bg-emerald-600 text-white border border-emerald-400'
                  : 'bg-[#ffb800] hover:bg-amber-300 text-[#121414]'
              }`}
            >
              {activeClassId === selectedClass.id ? (
                <>
                  <Check className="w-4 h-4" /> CURRENTLY ACTIVE CLASS
                </>
              ) : (
                <>
                  EQUIP {selectedClass.name} FOR ALL MODES
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
