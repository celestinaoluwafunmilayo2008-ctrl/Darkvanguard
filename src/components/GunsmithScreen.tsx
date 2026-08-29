import React, { useState } from 'react';
import { ScreenType, Weapon, Attachment, WeaponStat, Operator } from '../types';
import { soundFx } from '../utils/audio';
import { INITIAL_WEAPONS, ATTACHMENTS_POOL, CAMO_LIST, OPERATORS } from '../data/gameData';
import { Crosshair, Shield, Sparkles, Check, RefreshCw, Eye, Sliders, ChevronRight, User, Play } from 'lucide-react';

interface Props {
  setScreen: (screen: ScreenType) => void;
  activeWeapon: Weapon;
  setActiveWeapon: React.Dispatch<React.SetStateAction<Weapon>>;
}

export const GunsmithScreen: React.FC<Props> = ({ setScreen, activeWeapon, setActiveWeapon }) => {
  const [selectedSlot, setSelectedSlot] = useState<string | null>('muzzle');
  const [activeTab, setActiveTab] = useState<'gunsmith' | 'camo' | 'operator'>('gunsmith');
  const [selectedOperator, setSelectedOperator] = useState<Operator>(OPERATORS[0]);
  const [previewRotated, setPreviewRotated] = useState(false);

  const attachmentCategories: Array<{ key: Attachment['category']; label: string }> = [
    { key: 'muzzle', label: 'MUZZLE' },
    { key: 'barrel', label: 'BARREL' },
    { key: 'optic', label: 'OPTIC' },
    { key: 'stock', label: 'STOCK' },
    { key: 'laser', label: 'LASER' },
    { key: 'underbarrel', label: 'UNDERBARREL' },
    { key: 'ammunition', label: 'AMMUNITION' },
    { key: 'rear_grip', label: 'REAR GRIP' },
    { key: 'perk', label: 'PERK' },
  ];

  // Calculate dynamic stats
  const calculateStats = (): WeaponStat => {
    const stats = { ...activeWeapon.baseStats };
    (Object.values(activeWeapon.equippedAttachments) as (Attachment | null)[]).forEach(att => {
      if (att && att.statModifiers) {
        if (att.statModifiers.damage) stats.damage = Math.min(100, Math.max(10, stats.damage + att.statModifiers.damage));
        if (att.statModifiers.fireRate) stats.fireRate = Math.min(100, Math.max(10, stats.fireRate + att.statModifiers.fireRate));
        if (att.statModifiers.accuracy) stats.accuracy = Math.min(100, Math.max(10, stats.accuracy + att.statModifiers.accuracy));
        if (att.statModifiers.mobility) stats.mobility = Math.min(100, Math.max(10, stats.mobility + att.statModifiers.mobility));
        if (att.statModifiers.range) stats.range = Math.min(100, Math.max(10, stats.range + att.statModifiers.range));
        if (att.statModifiers.control) stats.control = Math.min(100, Math.max(10, stats.control + att.statModifiers.control));
      }
    });
    return stats;
  };

  const currentStats = calculateStats();

  const handleEquipAttachment = (category: string, attachment: Attachment | null) => {
    soundFx.playReload();
    setActiveWeapon(prev => ({
      ...prev,
      equippedAttachments: {
        ...prev.equippedAttachments,
        [category]: attachment
      }
    }));
  };

  const handleSetCamo = (camoName: string) => {
    soundFx.playClaimReward();
    setActiveWeapon(prev => ({ ...prev, camo: camoName }));
  };

  const getEquippedCount = () => {
    return Object.values(activeWeapon.equippedAttachments).filter(Boolean).length;
  };

  return (
    <div className="relative w-full min-h-screen pt-16 pb-28 px-4 md:px-8 max-w-7xl mx-auto space-y-6">
      {/* Top Header & Weapon Select */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="chamfer-br-tl bg-[#ffb800] text-[#121414] font-mono text-[10px] font-bold px-2 py-0.5 uppercase">
              {activeWeapon.tier}
            </span>
            <span className="font-mono text-xs text-[#ffb800] font-bold">{activeWeapon.category} // MODULAR PLATFORM</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl text-zinc-100 uppercase tracking-tight">
            {activeWeapon.name}
          </h1>
        </div>

        {/* Weapon Selection Dropdown Buttons */}
        <div className="flex flex-wrap gap-2">
          {INITIAL_WEAPONS.map(w => (
            <button
              key={w.id}
              onClick={() => {
                soundFx.playClick();
                setActiveWeapon(w);
              }}
              className={`px-3 py-1.5 rounded font-mono text-xs uppercase font-bold transition-all ${
                activeWeapon.id === w.id
                  ? 'bg-[#ffb800] text-[#121414] shadow-[0_0_12px_rgba(255,184,0,0.4)]'
                  : 'bg-[#1c1c1c] text-zinc-400 border border-white/10 hover:text-zinc-200'
              }`}
            >
              {w.name.split('"')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Gunsmith Main Showcase Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: 3D Weapon Workbench & Stats (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Weapon Showcase Workbench */}
          <div className="relative bg-[#0c0f0f] border border-white/15 rounded-xl h-72 sm:h-96 flex items-center justify-center p-6 overflow-hidden shadow-2xl">
            {/* Grid Backdrop */}
            <div className="absolute inset-0 tactical-grid opacity-40"></div>
            <div className="absolute inset-0 scanlines opacity-30 pointer-events-none"></div>

            {/* Corner Targeting HUD */}
            <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#ffb800]"></div>
            <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#ffb800]"></div>
            <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#ffb800]"></div>
            <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#ffb800]"></div>

            {/* Weapon Main Image */}
            <img
              src={activeWeapon.image}
              alt={activeWeapon.name}
              className={`max-h-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] transition-all duration-500 ${
                previewRotated ? 'rotate-[-8deg] scale-110' : 'hover:scale-105'
              }`}
            />

            {/* Live Camo Tag */}
            <div className="absolute top-4 left-4 font-mono text-xs text-zinc-300 bg-[#121414]/90 border border-white/15 px-3 py-1 rounded backdrop-blur-md">
              CAMO: <span className="text-[#ffb800] font-bold">{activeWeapon.camo}</span>
            </div>

            {/* Attachments Counter Badge */}
            <div className="absolute top-4 right-4 font-mono text-xs text-[#ffb800] bg-[#121414]/90 border border-[#ffb800]/40 px-3 py-1 rounded backdrop-blur-md">
              ATTACHMENTS: <strong className="text-zinc-100">{getEquippedCount()}/9</strong>
            </div>

            {/* Inspect / Rotate button */}
            <button
              onClick={() => {
                soundFx.playClick();
                setPreviewRotated(!previewRotated);
              }}
              className="absolute bottom-4 right-4 bg-[#121414]/80 hover:bg-[#ffb800] hover:text-[#121414] text-zinc-300 border border-white/20 px-3 py-1.5 rounded font-mono text-xs flex items-center gap-1.5 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              {previewRotated ? 'RESET WORKBENCH' : 'INSPECT 3D'}
            </button>
          </div>

          {/* Stats Readout Table */}
          <div className="bg-[#1c1c1c]/90 border border-white/15 p-6 rounded-lg backdrop-blur-md space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="font-display text-2xl text-zinc-100 uppercase tracking-wide">WEAPON ATTRIBUTES</span>
              <span className="font-mono text-xs text-[#ffb800]">REAL-TIME TELEMETRY</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-xs">
              {/* Damage */}
              <div className="bg-[#121414] p-3 rounded border border-white/10">
                <div className="flex justify-between text-zinc-400 mb-1">
                  <span>DAMAGE</span>
                  <span className="text-[#ffb800] font-bold text-sm">{currentStats.damage}</span>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#ffb800] transition-all" style={{ width: `${currentStats.damage}%` }}></div>
                </div>
              </div>

              {/* Fire Rate */}
              <div className="bg-[#121414] p-3 rounded border border-white/10">
                <div className="flex justify-between text-zinc-400 mb-1">
                  <span>FIRE RATE</span>
                  <span className="text-[#ffb800] font-bold text-sm">{currentStats.fireRate}</span>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#ffb800] transition-all" style={{ width: `${currentStats.fireRate}%` }}></div>
                </div>
              </div>

              {/* Accuracy */}
              <div className="bg-[#121414] p-3 rounded border border-white/10">
                <div className="flex justify-between text-zinc-400 mb-1">
                  <span>ACCURACY</span>
                  <span className="text-[#ffb800] font-bold text-sm">{currentStats.accuracy}</span>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#ffb800] transition-all" style={{ width: `${currentStats.accuracy}%` }}></div>
                </div>
              </div>

              {/* Mobility */}
              <div className="bg-[#121414] p-3 rounded border border-white/10">
                <div className="flex justify-between text-zinc-400 mb-1">
                  <span>MOBILITY</span>
                  <span className="text-[#ffb800] font-bold text-sm">{currentStats.mobility}</span>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#ffb800] transition-all" style={{ width: `${currentStats.mobility}%` }}></div>
                </div>
              </div>

              {/* Range */}
              <div className="bg-[#121414] p-3 rounded border border-white/10">
                <div className="flex justify-between text-zinc-400 mb-1">
                  <span>RANGE</span>
                  <span className="text-[#ffb800] font-bold text-sm">{currentStats.range}</span>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#ffb800] transition-all" style={{ width: `${currentStats.range}%` }}></div>
                </div>
              </div>

              {/* Control */}
              <div className="bg-[#121414] p-3 rounded border border-white/10">
                <div className="flex justify-between text-zinc-400 mb-1">
                  <span>CONTROL</span>
                  <span className="text-[#ffb800] font-bold text-sm">{currentStats.control}</span>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#ffb800] transition-all" style={{ width: `${currentStats.control}%` }}></div>
                </div>
              </div>
            </div>

            {/* Test in Firing Range Button */}
            <button
              onClick={() => {
                soundFx.playClick();
                setScreen('shooting_range');
              }}
              className="w-full bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-display text-xl py-3.5 uppercase font-bold chamfer-btn transition-all active:scale-95 shadow-[0_0_20px_rgba(255,184,0,0.3)] flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5" />
              TEST BUILD IN FIRING RANGE
            </button>
          </div>
        </div>

        {/* Right Column: Customization Tabs (Gunsmith, Camo, Operator) (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Tab Selector */}
          <div className="flex bg-[#1c1c1c] p-1 rounded-lg border border-white/10 font-mono text-xs">
            <button
              onClick={() => { soundFx.playClick(); setActiveTab('gunsmith'); }}
              className={`flex-1 py-2 rounded uppercase font-bold transition-colors ${
                activeTab === 'gunsmith' ? 'bg-[#ffb800] text-[#121414]' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              ATTACHMENTS
            </button>
            <button
              onClick={() => { soundFx.playClick(); setActiveTab('camo'); }}
              className={`flex-1 py-2 rounded uppercase font-bold transition-colors ${
                activeTab === 'camo' ? 'bg-[#ffb800] text-[#121414]' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              CAMO / SKINS
            </button>
            <button
              onClick={() => { soundFx.playClick(); setActiveTab('operator'); }}
              className={`flex-1 py-2 rounded uppercase font-bold transition-colors ${
                activeTab === 'operator' ? 'bg-[#ffb800] text-[#121414]' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              OPERATOR
            </button>
          </div>

          {/* TAB 1: 9-SLOT ATTACHMENTS */}
          {activeTab === 'gunsmith' && (
            <div className="space-y-4">
              {/* Category selector */}
              <div className="grid grid-cols-3 gap-1.5 font-mono text-[11px]">
                {attachmentCategories.map(({ key, label }) => {
                  const isEquipped = !!activeWeapon.equippedAttachments[key];
                  const isSelected = selectedSlot === key;
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedSlot(key);
                      }}
                      className={`p-2 rounded border text-left flex flex-col justify-between transition-all ${
                        isSelected
                          ? 'bg-[#121414] border-[#ffb800] text-[#ffb800] shadow-[0_0_10px_rgba(255,184,0,0.2)]'
                          : isEquipped
                          ? 'bg-[#1c1c1c] border-emerald-500/50 text-zinc-200'
                          : 'bg-[#1c1c1c] border-white/10 text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      <span className="font-bold truncate">{label}</span>
                      <span className="text-[9px] mt-1">
                        {isEquipped ? activeWeapon.equippedAttachments[key]?.name.split(' ')[0] : 'EMPTY'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Attachments in Selected Category */}
              {selectedSlot && (
                <div className="bg-[#1c1c1c]/90 border border-white/15 p-4 rounded-lg space-y-3">
                  <div className="flex justify-between items-center border-b border-white/10 pb-2">
                    <span className="font-mono text-xs text-[#ffb800] font-bold uppercase">
                      AVAILABLE {selectedSlot.toUpperCase()} ATTACHMENTS
                    </span>
                    <button
                      onClick={() => handleEquipAttachment(selectedSlot, null)}
                      className="text-[10px] font-mono text-red-400 hover:underline"
                    >
                      CLEAR SLOT
                    </button>
                  </div>

                  <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                    {ATTACHMENTS_POOL.filter(a => a.category === selectedSlot).map(att => {
                      const isEquipped = activeWeapon.equippedAttachments[selectedSlot]?.id === att.id;
                      return (
                        <div
                          key={att.id}
                          onClick={() => handleEquipAttachment(selectedSlot, isEquipped ? null : att)}
                          className={`p-3 rounded border cursor-pointer transition-all ${
                            isEquipped
                              ? 'bg-[#121414] border-emerald-500'
                              : 'bg-[#121414]/50 border-white/10 hover:border-white/30'
                          }`}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <span className="font-mono text-xs text-zinc-100 font-bold">{att.name}</span>
                            {isEquipped && (
                              <span className="bg-emerald-950 text-emerald-400 font-mono text-[9px] px-1.5 py-0.5 rounded border border-emerald-500">
                                EQUIPPED
                              </span>
                            )}
                          </div>
                          <p className="font-sans text-[11px] text-zinc-400 leading-snug">{att.description}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: CAMO / SKINS */}
          {activeTab === 'camo' && (
            <div className="bg-[#1c1c1c]/90 border border-white/15 p-5 rounded-lg space-y-4">
              <div className="font-mono text-xs text-[#ffb800] uppercase font-bold border-b border-white/10 pb-2">
                SELECT WEAPON FINISH
              </div>

              <div className="grid grid-cols-2 gap-3">
                {CAMO_LIST.map(camo => {
                  const isSelected = activeWeapon.camo === camo.name;
                  return (
                    <div
                      key={camo.id}
                      onClick={() => handleSetCamo(camo.name)}
                      className={`p-3 rounded border cursor-pointer transition-all flex items-center gap-3 ${
                        isSelected
                          ? 'bg-[#121414] border-[#ffb800] shadow-[0_0_15px_rgba(255,184,0,0.3)]'
                          : 'bg-[#121414]/60 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <div
                        className="w-8 h-8 rounded border"
                        style={{ backgroundColor: camo.color, borderColor: camo.border }}
                      />
                      <div>
                        <div className="font-mono text-xs text-zinc-100 font-bold">{camo.name}</div>
                        <div className="font-mono text-[9px] text-[#ffb800]">MASTERY UNLOCKED</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: OPERATOR */}
          {activeTab === 'operator' && (
            <div className="bg-[#1c1c1c]/90 border border-white/15 p-5 rounded-lg space-y-4">
              <div className="font-mono text-xs text-[#ffb800] uppercase font-bold border-b border-white/10 pb-2">
                DEPLOYED OPERATOR PROFILE
              </div>

              <div className="space-y-3">
                {OPERATORS.map(op => {
                  const isSelected = selectedOperator.id === op.id;
                  return (
                    <div
                      key={op.id}
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedOperator(op);
                      }}
                      className={`p-3 rounded border cursor-pointer transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-[#121414] border-[#ffb800] shadow-[0_0_15px_rgba(255,184,0,0.3)]'
                          : 'bg-[#121414]/60 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <div>
                        <div className="font-display text-lg text-zinc-100 uppercase">{op.name}</div>
                        <div className="font-mono text-xs text-[#ffb800]">{op.title}</div>
                        <div className="font-sans text-[11px] text-zinc-400 mt-1">
                          Ability: <strong className="text-zinc-200">{op.ability}</strong>
                        </div>
                      </div>

                      <span className={`text-[10px] font-mono px-2 py-1 rounded ${
                        isSelected ? 'bg-[#ffb800] text-[#121414] font-bold' : 'text-zinc-400'
                      }`}>
                        {isSelected ? 'ACTIVE' : 'SELECT'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
