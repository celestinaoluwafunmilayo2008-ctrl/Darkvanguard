import React, { useState, useEffect, useRef } from 'react';
import { ScreenType, Weapon } from '../types';
import { soundFx } from '../utils/audio';
import { GAME_IMAGES } from '../data/gameData';
import { Crosshair, RotateCcw, Award, Zap, Shield, Sparkles, Volume2, Trophy } from 'lucide-react';

interface Props {
  setScreen: (screen: ScreenType) => void;
  activeWeapon: Weapon;
  credits: number;
  setCredits: React.Dispatch<React.SetStateAction<number>>;
  level: number;
  setLevel: React.Dispatch<React.SetStateAction<number>>;
}

interface Target {
  id: number;
  x: number; // percentage
  y: number; // percentage
  size: number;
  isHeadshot: boolean;
  active: boolean;
  distance: number;
}

export const ShootingRangeScreen: React.FC<Props> = ({
  setScreen,
  activeWeapon,
  credits,
  setCredits,
  level,
  setLevel,
}) => {
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [headshots, setHeadshots] = useState(0);
  const [shotsFired, setShotsFired] = useState(0);
  const [shotsHit, setShotsHit] = useState(0);
  const [ammo, setAmmo] = useState(30);
  const [maxAmmo] = useState(30);
  const [isReloading, setIsReloading] = useState(false);
  const [hitFeedback, setHitFeedback] = useState<{ text: string; x: number; y: number; id: number } | null>(null);
  const [targets, setTargets] = useState<Target[]>([
    { id: 1, x: 25, y: 35, size: 60, isHeadshot: false, active: true, distance: 15 },
    { id: 2, x: 50, y: 40, size: 48, isHeadshot: false, active: true, distance: 30 },
    { id: 3, x: 75, y: 32, size: 40, isHeadshot: false, active: true, distance: 50 },
  ]);

  const rangeAreaRef = useRef<HTMLDivElement>(null);

  // Target respawn cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setTargets(prev =>
        prev.map(t => {
          if (!t.active) {
            return {
              ...t,
              active: true,
              x: Math.floor(15 + Math.random() * 70),
              y: Math.floor(25 + Math.random() * 45),
            };
          }
          return t;
        })
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleReload = () => {
    if (isReloading || ammo === maxAmmo) return;
    setIsReloading(true);
    soundFx.playReload();
    setTimeout(() => {
      setAmmo(maxAmmo);
      setIsReloading(false);
    }, 1200);
  };

  const handleShootTarget = (e: React.MouseEvent, target: Target, isHead: boolean) => {
    e.stopPropagation();
    if (ammo <= 0) {
      soundFx.playBeep(300);
      handleReload();
      return;
    }

    setAmmo(a => a - 1);
    setShotsFired(s => s + 1);
    setShotsHit(h => h + 1);

    const soundType = activeWeapon.category === 'SNIPER' ? 'sniper' : activeWeapon.category === 'SHOTGUN' ? 'shotgun' : 'rifle';
    soundFx.playGunshot(soundType);
    soundFx.playHitmarker(isHead);

    const points = isHead ? 150 : 50;
    const finalPoints = points * Math.max(1, Math.floor(combo / 3));

    setScore(s => s + finalPoints);
    setCombo(c => c + 1);
    if (isHead) setHeadshots(h => h + 1);

    // Reward credits periodically on milestones
    if (score + finalPoints > 1000 && score <= 1000) {
      setCredits(c => c + 250);
      soundFx.playClaimReward();
    }

    // Hide target
    setTargets(prev => prev.map(t => t.id === target.id ? { ...t, active: false } : t));

    // Show floating hit text
    if (rangeAreaRef.current) {
      const rect = rangeAreaRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setHitFeedback({
        text: isHead ? `CRITICAL +${finalPoints}` : `HIT +${finalPoints}`,
        x,
        y,
        id: Date.now()
      });
      setTimeout(() => setHitFeedback(null), 600);
    }
  };

  const handleMiss = () => {
    if (ammo <= 0) {
      soundFx.playBeep(300);
      handleReload();
      return;
    }
    setAmmo(a => a - 1);
    setShotsFired(s => s + 1);
    setCombo(0);
    const soundType = activeWeapon.category === 'SNIPER' ? 'sniper' : activeWeapon.category === 'SHOTGUN' ? 'shotgun' : 'rifle';
    soundFx.playGunshot(soundType);
  };

  const accuracyPercent = shotsFired > 0 ? Math.round((shotsHit / shotsFired) * 100) : 100;

  return (
    <div className="relative w-full min-h-screen pt-16 pb-28 px-4 md:px-8 max-w-7xl mx-auto space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#ffb800] uppercase mb-1">
            <Crosshair className="w-4 h-4" />
            LIVE FIRING RANGE // {activeWeapon.name}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl text-zinc-100 uppercase tracking-tight">
            TACTICAL SHOOTING <span className="text-[#ffb800]">RANGE</span>
          </h1>
        </div>

        {/* Score Readout Panel */}
        <div className="flex items-center gap-4 font-mono">
          <div className="bg-[#1c1c1c] border border-white/10 px-4 py-2 rounded">
            <div className="text-[10px] text-zinc-400 uppercase">Score</div>
            <div className="text-xl text-[#ffb800] font-bold">{score.toLocaleString()}</div>
          </div>
          <div className="bg-[#1c1c1c] border border-white/10 px-4 py-2 rounded">
            <div className="text-[10px] text-zinc-400 uppercase">Combo</div>
            <div className="text-xl text-emerald-400 font-bold">{combo}x</div>
          </div>
          <div className="bg-[#1c1c1c] border border-white/10 px-4 py-2 rounded">
            <div className="text-[10px] text-zinc-400 uppercase">Accuracy</div>
            <div className="text-xl text-zinc-200 font-bold">{accuracyPercent}%</div>
          </div>
        </div>
      </div>

      {/* Main Shooting Range Area */}
      <div
        ref={rangeAreaRef}
        onClick={handleMiss}
        className="relative w-full h-[420px] sm:h-[500px] bg-[#0c0f0f] border-2 border-white/20 rounded-xl overflow-hidden cursor-crosshair select-none shadow-2xl"
      >
        {/* Gritty Urban/Warehouse Range Scene */}
        <img
          src={GAME_IMAGES.warehouseCases}
          alt="Firing Range Backdrop"
          className="w-full h-full object-cover filter brightness-[0.4] contrast-125 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none"></div>
        <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none"></div>
        <div className="absolute inset-0 scanlines opacity-30 pointer-events-none"></div>

        {/* Pop-up Targets */}
        {targets.map(target => (
          target.active && (
            <div
              key={target.id}
              style={{
                left: `${target.x}%`,
                top: `${target.y}%`,
                width: `${target.size}px`,
                height: `${target.size * 1.5}px`,
              }}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center transition-transform hover:scale-105 active:scale-95"
            >
              {/* Target Silhouette */}
              <div
                onClick={(e) => handleShootTarget(e, target, true)}
                className="w-full h-1/3 bg-red-600 border-2 border-white rounded-t-full flex items-center justify-center cursor-pointer shadow-[0_0_10px_rgba(255,0,0,0.8)]"
                title="HEADSHOT (+150)"
              >
                <span className="font-mono text-[9px] text-white font-bold">HEAD</span>
              </div>
              <div
                onClick={(e) => handleShootTarget(e, target, false)}
                className="w-full h-2/3 bg-zinc-800 border-2 border-white/60 rounded-b-md flex flex-col items-center justify-center cursor-pointer hover:bg-zinc-700"
                title="BODY (+50)"
              >
                <div className="w-3/4 h-3/4 border border-[#ffb800] flex items-center justify-center">
                  <span className="font-mono text-[8px] text-[#ffb800]">{target.distance}m</span>
                </div>
              </div>
            </div>
          )
        ))}

        {/* Floating Hit Text */}
        {hitFeedback && (
          <div
            style={{ left: hitFeedback.x, top: hitFeedback.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 font-display text-2xl text-[#ffb800] drop-shadow-[0_0_8px_rgba(0,0,0,1)] pointer-events-none animate-bounce"
          >
            {hitFeedback.text}
          </div>
        )}

        {/* Bottom HUD Overlay: Ammo & Reload */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end pointer-events-none">
          {/* Weapon Status */}
          <div className="bg-[#121414]/90 border border-white/20 p-3 rounded backdrop-blur-md flex items-center gap-3 pointer-events-auto">
            <img src={activeWeapon.image} alt={activeWeapon.name} className="h-10 object-contain" />
            <div>
              <div className="font-mono text-xs text-zinc-100 font-bold">{activeWeapon.name}</div>
              <div className="font-mono text-[10px] text-[#ffb800]">{activeWeapon.camo}</div>
            </div>
          </div>

          {/* Magazine & Reload Counter */}
          <div className="bg-[#121414]/90 border border-white/20 p-3 rounded backdrop-blur-md flex items-center gap-4 pointer-events-auto">
            <div className="text-right">
              <div className="font-display text-4xl text-[#ffb800] leading-none">
                {ammo} <span className="text-zinc-500 text-2xl">/ {maxAmmo}</span>
              </div>
              <div className="font-mono text-[10px] text-zinc-400">
                {isReloading ? 'RELOADING...' : 'CAL. 6.8MM SUBSONIC'}
              </div>
            </div>

            <button
              onClick={handleReload}
              disabled={isReloading}
              className="chamfer-btn bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-mono text-xs font-bold px-4 py-2 uppercase transition-all active:scale-95 shadow-md flex items-center gap-1.5"
            >
              <RotateCcw className={`w-3.5 h-3.5 ${isReloading ? 'animate-spin' : ''}`} />
              RELOAD (R)
            </button>
          </div>
        </div>
      </div>

      {/* Range Controls & Gunsmith Quick Nav */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => {
            soundFx.playClick();
            setScreen('gunsmith');
          }}
          className="bg-[#1c1c1c] hover:bg-zinc-800 text-zinc-200 border border-white/15 p-4 rounded-lg flex items-center justify-between font-mono text-xs uppercase"
        >
          <span>Modify Attachments in Gunsmith</span>
          <Crosshair className="w-4 h-4 text-[#ffb800]" />
        </button>

        <button
          onClick={() => {
            soundFx.playClick();
            setScore(0);
            setCombo(0);
            setShotsFired(0);
            setShotsHit(0);
            setAmmo(maxAmmo);
          }}
          className="bg-[#1c1c1c] hover:bg-zinc-800 text-zinc-200 border border-white/15 p-4 rounded-lg flex items-center justify-between font-mono text-xs uppercase"
        >
          <span>Reset Range Targets</span>
          <RotateCcw className="w-4 h-4 text-zinc-400" />
        </button>

        <button
          onClick={() => {
            soundFx.playClick();
            setScreen('tournament');
          }}
          className="bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-display text-lg p-4 rounded-lg flex items-center justify-between uppercase font-bold shadow-[0_0_15px_rgba(255,184,0,0.3)]"
        >
          <span>Join Tournament S04</span>
          <Trophy className="w-5 h-5 text-[#121414]" />
        </button>
      </div>
    </div>
  );
};
