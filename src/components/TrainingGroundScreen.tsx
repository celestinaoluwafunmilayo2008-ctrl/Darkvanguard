import React, { useState, useEffect } from 'react';
import { ScreenType, Weapon, WeaponCategory } from '../types';
import { ALL_WEAPONS, GAME_IMAGES } from '../data/gameData';
import { soundFx } from '../utils/audio';
import { 
  Crosshair, 
  RotateCcw, 
  Sparkles, 
  Target, 
  Zap, 
  Shield, 
  Activity, 
  Clock, 
  Flame, 
  Sliders, 
  Check, 
  ArrowRight,
  RefreshCw
} from 'lucide-react';

interface Props {
  activeWeapon: Weapon;
  setActiveWeapon: (w: Weapon) => void;
  setScreen: (screen: ScreenType) => void;
}

interface BulletImpact {
  id: number;
  x: number;
  y: number;
  isHeadshot: boolean;
  damage: number;
}

export const TrainingGroundScreen: React.FC<Props> = ({
  activeWeapon,
  setActiveWeapon,
  setScreen,
}) => {
  // Weapon Category Filter
  const [selectedCat, setSelectedCat] = useState<WeaponCategory | 'ALL'>('ALL');

  // Training Ground Distance Mode (25m CQB, 50m Assault, 100m Precision, 200m Sniper)
  const [targetDistance, setTargetDistance] = useState<'25m' | '50m' | '100m' | '200m'>('50m');
  const [targetsMoving, setTargetsMoving] = useState<boolean>(true);
  const [unlimitedAmmo, setUnlimitedAmmo] = useState<boolean>(true);
  const [bulletTimeSlowMo, setBulletTimeSlowMo] = useState<boolean>(false);

  // Live Gun State
  const [currentAmmo, setCurrentAmmo] = useState<number>(activeWeapon.magCapacity || 30);
  const [isReloading, setIsReloading] = useState<boolean>(false);
  const [totalShotsFired, setTotalShotsFired] = useState<number>(0);
  const [totalHits, setTotalHits] = useState<number>(0);
  const [headshots, setHeadshots] = useState<number>(0);
  const [totalDamageDealt, setTotalDamageDealt] = useState<number>(0);
  const [dps, setDps] = useState<number>(0);

  // Bullet decals on wall
  const [bulletImpacts, setBulletImpacts] = useState<BulletImpact[]>([]);

  // Moving Target Positions
  const [targetPos, setTargetPos] = useState<{ x: number; y: number }>({ x: 50, y: 45 });

  // Filtered weapons
  const filteredWeapons = selectedCat === 'ALL'
    ? ALL_WEAPONS
    : ALL_WEAPONS.filter(w => w.category === selectedCat);

  // Moving Target Animation Loop
  useEffect(() => {
    if (!targetsMoving) return;
    const interval = setInterval(() => {
      setTargetPos({
        x: Math.floor(Math.sin(Date.now() / 800) * 25) + 50,
        y: Math.floor(Math.cos(Date.now() / 1200) * 10) + 45
      });
    }, 50);
    return () => clearInterval(interval);
  }, [targetsMoving]);

  // Recalculate DPS
  useEffect(() => {
    const timer = setInterval(() => {
      setDps(Math.round(totalDamageDealt / Math.max(1, totalShotsFired / 3)));
    }, 1000);
    return () => clearInterval(timer);
  }, [totalDamageDealt, totalShotsFired]);

  // Shooting Mechanism
  const handleShootAtCoordinates = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isReloading) return;

    if (!unlimitedAmmo && currentAmmo <= 0) {
      handleReload();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    soundFx.playGunfire();
    if (!unlimitedAmmo) {
      setCurrentAmmo(prev => prev - 1);
    }
    setTotalShotsFired(s => s + 1);

    // Check if hit the moving target silhouette
    const deltaX = Math.abs(clickX - targetPos.x);
    const deltaY = Math.abs(clickY - targetPos.y);

    const hit = deltaX < 8 && deltaY < 18;
    const isHead = hit && clickY < targetPos.y - 6;

    if (hit) {
      soundFx.playHitmarker(isHead);
      setTotalHits(h => h + 1);
      if (isHead) setHeadshots(hs => hs + 1);

      const baseDmg = activeWeapon.baseStats.damage || 75;
      const finalDmg = isHead ? Math.round(baseDmg * 1.75) : baseDmg;
      setTotalDamageDealt(d => d + finalDmg);

      const newImpact: BulletImpact = {
        id: Date.now() + Math.random(),
        x: clickX,
        y: clickY,
        isHeadshot: isHead,
        damage: finalDmg
      };

      setBulletImpacts(prev => [...prev.slice(-25), newImpact]);
    } else {
      // Wall impact decal
      const wallImpact: BulletImpact = {
        id: Date.now() + Math.random(),
        x: clickX,
        y: clickY,
        isHeadshot: false,
        damage: 0
      };
      setBulletImpacts(prev => [...prev.slice(-25), wallImpact]);
    }
  };

  const handleReload = () => {
    if (isReloading) return;
    setIsReloading(true);
    soundFx.playReload();
    setTimeout(() => {
      setCurrentAmmo(activeWeapon.magCapacity || 30);
      setIsReloading(false);
    }, 1100);
  };

  const handleResetMetrics = () => {
    soundFx.playClick();
    setTotalShotsFired(0);
    setTotalHits(0);
    setHeadshots(0);
    setTotalDamageDealt(0);
    setBulletImpacts([]);
  };

  return (
    <div id="training-ground-hub" className="pt-20 pb-24 px-3 sm:px-6 max-w-7xl mx-auto select-none min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 font-mono text-xs font-bold uppercase tracking-widest">
              ADVANCED WEAPON TRAINING MAP
            </span>
            <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/50 text-[#ffb800] font-mono text-xs font-bold uppercase">
              RECOIL TEST & DPS LAB
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-zinc-100 uppercase tracking-wide">
            TRAINING <span className="text-cyan-400">PROVING GROUND</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base mt-1 font-sans">
            Test recoil groupings, damage drop-off ranges, bullet spread, and rapid weapon swaps across <strong className="text-zinc-200">{ALL_WEAPONS.length} weapons</strong>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleResetMetrics}
            className="px-4 py-2 rounded-xl bg-[#1e2022] hover:bg-[#25282a] border border-white/10 text-zinc-300 font-mono text-xs uppercase flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Telemetry
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setScreen('gunsmith');
            }}
            className="px-4 py-2 rounded-xl bg-[#ffb800] text-[#121414] font-display text-xs tracking-wider uppercase font-bold hover:bg-amber-300 transition-colors"
          >
            Customize Attachments
          </button>
        </div>
      </div>

      {/* Main Grid: Range Canvas (8 Cols) + Weapon Arsenal Selector (4 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        {/* Left: Interactive Target Shooting Range (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Controls Bar: Distance, Movement, Unlimited Ammo */}
          <div className="p-3 rounded-2xl bg-[#151718] border border-white/10 flex flex-wrap items-center justify-between gap-2">
            {/* Distance Mode */}
            <div className="flex items-center gap-1">
              <span className="font-mono text-[10px] text-zinc-400 uppercase mr-1">Range:</span>
              {(['25m', '50m', '100m', '200m'] as const).map(dist => (
                <button
                  key={dist}
                  onClick={() => {
                    soundFx.playClick();
                    setTargetDistance(dist);
                  }}
                  className={`px-2.5 py-1 rounded font-mono text-xs font-bold transition-all ${
                    targetDistance === dist
                      ? 'bg-cyan-500 text-black shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                      : 'bg-[#1e2022] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {dist}
                </button>
              ))}
            </div>

            {/* Target Moving & Unlimited Ammo Toggles */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setTargetsMoving(!targetsMoving)}
                className={`px-3 py-1 rounded font-mono text-xs transition-all flex items-center gap-1 ${
                  targetsMoving ? 'bg-amber-500/20 text-[#ffb800] border border-amber-500/50' : 'bg-[#1e2022] text-zinc-500'
                }`}
              >
                <Activity className="w-3.5 h-3.5" /> Moving Target: {targetsMoving ? 'ON' : 'OFF'}
              </button>

              <button
                onClick={() => setUnlimitedAmmo(!unlimitedAmmo)}
                className={`px-3 py-1 rounded font-mono text-xs transition-all flex items-center gap-1 ${
                  unlimitedAmmo ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' : 'bg-[#1e2022] text-zinc-500'
                }`}
              >
                <Zap className="w-3.5 h-3.5" /> Unlimited Ammo
              </button>
            </div>
          </div>

          {/* Interactive Range Viewport */}
          <div
            onClick={handleShootAtCoordinates}
            className="relative h-[440px] sm:h-[480px] rounded-3xl overflow-hidden border-2 border-cyan-500/30 bg-black cursor-crosshair shadow-[0_0_40px_rgba(0,0,0,0.9)] select-none"
          >
            {/* Range Background */}
            <img
              src={GAME_IMAGES.trainingRange}
              alt="Training Map"
              className="w-full h-full object-cover opacity-60 filter contrast-125 brightness-75 pointer-events-none"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60 pointer-events-none" />

            {/* Target Distance Grid Overlay Lines */}
            <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4 border border-white/5 opacity-40">
              <span className="font-mono text-[10px] text-cyan-400 font-bold">GRID DISTANCE: {targetDistance.toUpperCase()}</span>
              <div className="w-full h-px bg-cyan-500/20" />
              <div className="w-full h-px bg-cyan-500/20" />
              <span className="font-mono text-[10px] text-right text-zinc-500">BALLISTIC VELOCITY: 980 M/S</span>
            </div>

            {/* Moving Target Silhouette */}
            <div
              style={{ left: `${targetPos.x}%`, top: `${targetPos.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20 flex flex-col items-center"
            >
              {/* Target Head & Rings */}
              <div className="w-8 h-8 rounded-full bg-red-600/90 border-2 border-yellow-400 flex items-center justify-center text-[10px] font-bold text-white shadow-[0_0_15px_rgba(239,68,68,0.8)]">
                🎯
              </div>
              {/* Target Torso */}
              <div className="w-14 h-24 rounded-b-xl bg-zinc-800/90 border-2 border-yellow-400/80 mt-1 flex flex-col items-center justify-center text-xs font-mono text-zinc-300">
                <span className="text-[9px] text-yellow-300 font-bold">100%</span>
                <span className="text-[8px] text-zinc-400">CHEST</span>
              </div>
              <span className="font-mono text-[9px] text-yellow-400 font-bold mt-1 bg-black/80 px-2 py-0.5 rounded">
                STEEL SILHOUETTE ({targetDistance})
              </span>
            </div>

            {/* Bullet Impact Decals */}
            {bulletImpacts.map(impact => (
              <div
                key={impact.id}
                style={{ left: `${impact.x}%`, top: `${impact.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30 flex flex-col items-center animate-fadeIn"
              >
                <div className={`w-3.5 h-3.5 rounded-full border shadow-lg ${
                  impact.isHeadshot 
                    ? 'bg-yellow-400 border-white animate-ping' 
                    : impact.damage > 0 ? 'bg-red-500 border-yellow-300' : 'bg-zinc-400 border-black'
                }`} />
                {impact.damage > 0 && (
                  <span className={`font-mono text-[10px] font-bold mt-1 px-1 rounded ${
                    impact.isHeadshot ? 'bg-yellow-500 text-black' : 'bg-red-950 text-red-200'
                  }`}>
                    {impact.damage} {impact.isHeadshot ? 'HEADSHOT' : ''}
                  </span>
                )}
              </div>
            ))}

            {/* Weapon & Ammo HUD Overlay at Bottom */}
            <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-auto">
              <div className="p-3 rounded-2xl bg-[#121414]/90 backdrop-blur-md border border-white/10 font-mono">
                <span className="font-display text-sm text-[#ffb800] uppercase block">{activeWeapon.name}</span>
                <div className="text-xl font-bold text-zinc-100 flex items-center gap-1">
                  <span>{unlimitedAmmo ? '∞' : currentAmmo}</span>
                  <span className="text-xs text-zinc-500">/ {activeWeapon.magCapacity || 30}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!unlimitedAmmo && (
                  <button
                    onClick={handleReload}
                    disabled={isReloading}
                    className="px-4 py-3 rounded-2xl bg-[#1e2022] hover:bg-[#25282a] border border-white/20 text-zinc-300 font-mono text-xs uppercase flex items-center gap-1.5"
                  >
                    <RotateCcw className={`w-4 h-4 ${isReloading ? 'animate-spin' : ''}`} />
                  </button>
                )}

                <div className="px-6 py-3 rounded-2xl bg-cyan-500/20 border border-cyan-400 text-cyan-300 font-mono text-xs uppercase font-bold flex items-center gap-2">
                  <Crosshair className="w-4 h-4 text-cyan-400 animate-spin" /> CLICK ANYWHERE TO FIRE
                </div>
              </div>
            </div>
          </div>

          {/* Real-Time Telemetry Stats Dashboard */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-4 rounded-2xl bg-[#151718] border border-white/10 text-center font-mono text-xs">
            <div>
              <span className="text-zinc-500 uppercase block">Shots Fired</span>
              <span className="font-bold text-lg text-zinc-100">{totalShotsFired}</span>
            </div>
            <div>
              <span className="text-zinc-500 uppercase block">Hit Accuracy</span>
              <span className="font-bold text-lg text-cyan-400">
                {totalShotsFired > 0 ? `${Math.round((totalHits / totalShotsFired) * 100)}%` : '0%'}
              </span>
            </div>
            <div>
              <span className="text-zinc-500 uppercase block">Headshots</span>
              <span className="font-bold text-lg text-yellow-400">{headshots}</span>
            </div>
            <div>
              <span className="text-zinc-500 uppercase block">Total Damage</span>
              <span className="font-bold text-lg text-red-400">{totalDamageDealt.toLocaleString()}</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-zinc-500 uppercase block">Estimated DPS</span>
              <span className="font-bold text-lg text-[#ffb800]">{dps} DPS</span>
            </div>
          </div>
        </div>

        {/* Right: Instant Weapon Arsenal Switcher (4 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="font-mono text-xs text-zinc-400 uppercase tracking-wider font-semibold">
              Weapon Arsenal ({filteredWeapons.length})
            </span>
          </div>

          {/* Category Tabs Pill Filter */}
          <div className="flex flex-wrap gap-1">
            {(['ALL', 'AR', 'LAUNCHER', 'PISTOL', 'SNIPER', 'SHOTGUN', 'MELEE', 'MYTHIC_SPECIAL'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedCat(cat);
                }}
                className={`px-2.5 py-1 rounded font-mono text-[10px] font-bold uppercase transition-all ${
                  selectedCat === cat
                    ? 'bg-[#ffb800] text-black shadow'
                    : 'bg-[#181a1b] text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {cat.replace('_', ' ')}
              </button>
            ))}
          </div>

          {/* Weapons Scroll List */}
          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {filteredWeapons.map(weapon => {
              const isEquipped = weapon.id === activeWeapon.id;

              return (
                <div
                  key={weapon.id}
                  onClick={() => {
                    soundFx.playClick();
                    setActiveWeapon(weapon);
                    setCurrentAmmo(weapon.magCapacity || 30);
                  }}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 group ${
                    isEquipped
                      ? 'bg-[#1e2022] border-[#ffb800] shadow-[0_0_20px_rgba(255,184,0,0.2)]'
                      : 'bg-[#151718] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-black/50 border border-white/10 flex items-center justify-center text-xl flex-shrink-0">
                      {weapon.category === 'LAUNCHER' ? '🚀' : weapon.category === 'SNIPER' ? '🎯' : weapon.category === 'SHOTGUN' ? '💥' : weapon.category === 'MELEE' ? '🗡️' : weapon.category === 'PISTOL' ? '🔫' : '🎖️'}
                    </div>
                    <div className="text-left">
                      <h4 className="font-display text-xs text-zinc-100 uppercase group-hover:text-[#ffb800] transition-colors leading-tight">
                        {weapon.name}
                      </h4>
                      <span className="font-mono text-[10px] text-zinc-400 block">
                        {weapon.camo} • {weapon.tier}
                      </span>
                    </div>
                  </div>

                  {isEquipped ? (
                    <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500 text-emerald-300 font-mono text-[9px] font-bold uppercase flex items-center gap-1">
                      <Check className="w-3 h-3" /> EQUIPPED
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] text-zinc-500 group-hover:text-zinc-300">
                      Equip →
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
