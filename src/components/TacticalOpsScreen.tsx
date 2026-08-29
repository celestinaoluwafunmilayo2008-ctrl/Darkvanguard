import React, { useState, useEffect } from 'react';
import { ScreenType, Objective } from '../types';
import { soundFx } from '../utils/audio';
import { INITIAL_OBJECTIVES, GAME_IMAGES, INITIAL_WEAPONS } from '../data/gameData';
import { AlertTriangle, Clock, TrendingUp, CheckCircle, Crosshair, VolumeX, Shield, Award, Sparkles, ChevronRight, Lock, Eye } from 'lucide-react';

interface Props {
  setScreen: (screen: ScreenType) => void;
  credits: number;
  setCredits: React.Dispatch<React.SetStateAction<number>>;
  level: number;
  setLevel: React.Dispatch<React.SetStateAction<number>>;
}

export const TacticalOpsScreen: React.FC<Props> = ({ setScreen, credits, setCredits, level, setLevel }) => {
  const [objectives, setObjectives] = useState<Objective[]>(INITIAL_OBJECTIVES);
  const [globalProgress, setGlobalProgress] = useState(78.4);
  const [countdown, setCountdown] = useState({ hours: 48, mins: 12, secs: 5 });
  const [selectedWeapon] = useState(INITIAL_WEAPONS[0]);
  const [inspect3D, setInspect3D] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleClaimReward = (id: string) => {
    soundFx.playClaimReward();
    setObjectives(prev => prev.map(obj => {
      if (obj.id === id) {
        return { ...obj, claimed: true };
      }
      return obj;
    }));
    setCredits(c => c + 1500);
    setLevel(l => l + 1);
    setGlobalProgress(p => Math.min(100, +(p + 0.5).toFixed(1)));
  };

  const handleSimulateProgress = (id: string) => {
    soundFx.playGunshot('suppressed');
    setObjectives(prev => prev.map(obj => {
      if (obj.id === id && !obj.completed) {
        const nextVal = Math.min(obj.target, obj.current + 5);
        const isComplete = nextVal >= obj.target;
        if (isComplete) {
          soundFx.playHitmarker(true);
        }
        return {
          ...obj,
          current: nextVal,
          completed: isComplete
        };
      }
      return obj;
    }));
  };

  return (
    <div className="relative w-full min-h-screen pt-16 pb-28 px-4 md:px-8 max-w-7xl mx-auto space-y-8">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-[-2]">
        <img
          src={GAME_IMAGES.urbanWarfare}
          alt="Midnight Urban Warfare"
          className="w-full h-full object-cover filter blur-[4px] brightness-[0.25]"
        />
        <div className="absolute inset-0 bg-[#121414]/80"></div>
      </div>
      <div className="fixed inset-0 z-[-1] scanlines opacity-50 pointer-events-none"></div>

      {/* Header / Alert Banner (Screenshot 6) */}
      <section className="bracket-corners bg-[#1c1c1c]/90 border border-red-500/50 p-6 md:p-8 backdrop-blur-md rounded-lg shadow-[0_0_30px_rgba(255,0,0,0.15)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" />
            <span className="font-mono text-xs font-bold text-red-500 tracking-widest uppercase">
              LIVE EVENT ACTIVE
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl text-zinc-100 uppercase tracking-tight mb-2">
            MIDNIGHT BLACKOUT
          </h1>

          <p className="font-sans text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
            The power grid is down across Sector 7. Shadows are advancing. Complete operational daily objectives to restore main power and secure the exclusive AR-V7 Shadow Strike weapon blueprint before time expires.
          </p>
        </div>

        {/* Time Remaining Badge */}
        <div className="bg-[#121414] border border-white/20 p-4 rounded-lg flex flex-col items-center justify-center min-w-[170px] shadow-lg">
          <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest flex items-center gap-1.5 mb-1">
            <Clock className="w-3.5 h-3.5 text-[#ffb800]" />
            TIME REMAINING
          </span>
          <span className="font-mono text-2xl md:text-3xl text-[#ffb800] font-bold tracking-widest">
            {String(countdown.hours).padStart(2, '0')}:{String(countdown.mins).padStart(2, '0')}:{String(countdown.secs).padStart(2, '0')}
          </span>
        </div>
      </section>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Progress & Objectives (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Sabotage Progress */}
          <section className="bg-[#1c1c1c]/90 border border-white/15 p-6 rounded-lg backdrop-blur-md">
            <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
              <h2 className="font-display text-2xl text-[#ffb800] uppercase tracking-wide flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                SABOTAGE PROGRESS
              </h2>
              <span className="font-mono text-xs text-zinc-400">COMMUNITY LZ #09</span>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between font-mono text-xs uppercase">
                <span className="text-zinc-300">Global Contribution</span>
                <span className="text-[#ffb800] font-bold text-sm">{globalProgress}%</span>
              </div>

              {/* Segmented Bar */}
              <div className="h-5 bg-[#121414] border border-white/20 rounded p-1 flex gap-1 shadow-inner">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-full flex-1 rounded-sm transition-all duration-500 ${
                      i < Math.floor(globalProgress / 10)
                        ? 'bg-[#ffb800] shadow-[0_0_8px_rgba(255,184,0,0.6)]'
                        : i === Math.floor(globalProgress / 10)
                        ? 'bg-[#ffb800]/50 animate-pulse'
                        : 'bg-zinc-800'
                    }`}
                  />
                ))}
              </div>

              <div className="flex justify-between font-mono text-[11px] text-zinc-400 pt-1">
                <span className="text-emerald-400">Tier 1: Unlocked (Skin Camo)</span>
                <span className="text-amber-400">Tier 3: 50,000 pts (Blueprints)</span>
              </div>
            </div>
          </section>

          {/* Daily Objectives List */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <h2 className="font-display text-2xl text-zinc-100 uppercase tracking-wide flex items-center gap-2">
                <Crosshair className="w-5 h-5 text-[#ffb800]" />
                DAILY OBJECTIVES
              </h2>
              <span className="font-mono text-xs text-zinc-400">RESETS IN 12H</span>
            </div>

            <div className="space-y-3">
              {objectives.map((obj) => (
                <div
                  key={obj.id}
                  className={`bg-[#1c1c1c]/90 border p-4 rounded-lg transition-all relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                    obj.completed
                      ? 'border-emerald-500/40 bg-emerald-950/20'
                      : 'border-white/10 hover:border-[#ffb800]/50'
                  }`}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${obj.completed ? 'bg-emerald-500' : 'bg-[#ffb800]'}`}></div>

                  <div className="flex-1 pl-2">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`font-sans font-bold text-sm sm:text-base uppercase ${obj.completed ? 'text-zinc-300' : 'text-zinc-100'}`}>
                        {obj.title}
                      </h3>
                      {obj.completed && (
                        <span className="bg-emerald-950 text-emerald-400 text-[10px] font-mono px-2 py-0.5 rounded border border-emerald-500/30">
                          COMPLETE
                        </span>
                      )}
                    </div>

                    <div className="font-mono text-xs text-zinc-400 mb-2">
                      Reward: <span className="text-[#ffb800]">{obj.reward}</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-[#121414] h-2 rounded-full overflow-hidden border border-white/10 flex">
                      <div
                        className={`h-full transition-all duration-300 ${obj.completed ? 'bg-emerald-500' : 'bg-[#ffb800]'}`}
                        style={{ width: `${Math.min(100, (obj.current / obj.target) * 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Actions / Readout */}
                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <span className="font-mono text-xs font-bold text-zinc-300">
                      {obj.current}/{obj.target}
                    </span>

                    {obj.completed ? (
                      obj.claimed ? (
                        <span className="px-3 py-1.5 bg-zinc-800 text-zinc-400 rounded text-xs font-mono font-bold">
                          CLAIMED
                        </span>
                      ) : (
                        <button
                          onClick={() => handleClaimReward(obj.id)}
                          className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-[#121414] rounded text-xs font-mono font-bold uppercase tracking-wider animate-bounce shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                        >
                          CLAIM REWARD
                        </button>
                      )
                    ) : (
                      <button
                        onClick={() => handleSimulateProgress(obj.id)}
                        className="px-3 py-1.5 bg-[#121414] hover:bg-[#ffb800] hover:text-[#121414] text-zinc-300 border border-white/20 hover:border-[#ffb800] rounded text-xs font-mono transition-colors"
                      >
                        + Progress
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Event Exclusive Reward Showcase (5 cols) */}
        <div className="lg:col-span-5">
          <section className="h-full flex flex-col">
            <h2 className="font-display text-2xl text-zinc-100 uppercase tracking-wide border-b border-white/10 pb-2 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-[#ffb800]" />
              EVENT EXCLUSIVE REWARD
            </h2>

            <div className="bracket-card bg-[#1c1c1c]/90 border border-white/15 rounded-lg overflow-hidden flex-1 flex flex-col backdrop-blur-md shadow-2xl">
              {/* Top Banner Tag */}
              <div className="p-4 bg-[#121414] border-b border-white/10 flex justify-between items-center">
                <span className="chamfer-br-tl bg-[#ffb800] text-[#121414] font-mono text-xs font-bold px-3 py-1 uppercase">
                  Tier 5 Unlock
                </span>
                <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
                  LEGENDARY BLUEPRINT
                </span>
              </div>

              {/* Weapon Render Showcase */}
              <div className="relative h-60 w-full bg-[#0c0f0f] overflow-hidden flex items-center justify-center p-4 group">
                <img
                  src={selectedWeapon.image}
                  alt={selectedWeapon.name}
                  className={`max-h-full object-contain filter drop-shadow-[0_10px_20px_rgba(255,184,0,0.2)] transition-transform duration-700 ${
                    inspect3D ? 'scale-125 rotate-2' : 'group-hover:scale-105'
                  }`}
                />

                {/* Inspect Toggle */}
                <button
                  onClick={() => {
                    soundFx.playClick();
                    setInspect3D(!inspect3D);
                  }}
                  className="absolute bottom-3 right-3 bg-[#121414]/80 hover:bg-[#ffb800] hover:text-[#121414] text-zinc-300 border border-white/20 px-2.5 py-1 rounded text-[10px] font-mono flex items-center gap-1 transition-colors"
                >
                  <Eye className="w-3 h-3" />
                  {inspect3D ? 'RESET VIEW' : 'INSPECT 3D'}
                </button>

                <div className="absolute top-3 right-3 font-mono text-[9px] text-[#ffb800]/70 bg-black/60 px-2 py-0.5 rounded">
                  DV-7 'SPECTRE' // MODULAR CAL. 6.8MM
                </div>
              </div>

              {/* Weapon Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="font-display text-3xl text-zinc-100 uppercase tracking-tight mb-2">
                    AR-V7 "Shadow Strike"
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    A suppressed, high-mobility variant of the AR-V7 designed for zero-visibility operations. Features integrated thermal optics and subsonic ammunition.
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                  <div className="bg-[#121414] p-2.5 rounded border border-white/10">
                    <div className="flex justify-between text-zinc-400 mb-1">
                      <span className="uppercase text-[10px]">Damage</span>
                      <span className="text-[#ffb800] font-bold">78</span>
                    </div>
                    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-[#ffb800] w-[78%]"></div>
                    </div>
                  </div>

                  <div className="bg-[#121414] p-2.5 rounded border border-white/10">
                    <div className="flex justify-between text-zinc-400 mb-1">
                      <span className="uppercase text-[10px]">Mobility</span>
                      <span className="text-[#ffb800] font-bold">74</span>
                    </div>
                    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-[#ffb800] w-[74%]"></div>
                    </div>
                  </div>

                  <div className="bg-[#121414] p-2.5 rounded border border-white/10">
                    <div className="flex justify-between text-zinc-400 mb-1">
                      <span className="uppercase text-[10px]">Accuracy</span>
                      <span className="text-zinc-200 font-bold">68</span>
                    </div>
                    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-zinc-400 w-[68%]"></div>
                    </div>
                  </div>

                  <div className="bg-[#121414] p-2.5 rounded border border-white/10">
                    <div className="flex justify-between text-zinc-400 mb-1">
                      <span className="uppercase text-[10px]">Fire Rate</span>
                      <span className="text-zinc-200 font-bold">72</span>
                    </div>
                    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-zinc-400 w-[72%]"></div>
                    </div>
                  </div>
                </div>

                {/* Gunsmith Button */}
                <button
                  onClick={() => {
                    soundFx.playClick();
                    setScreen('gunsmith');
                  }}
                  className="w-full bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-display text-xl py-3 uppercase tracking-wider chamfer-btn font-bold transition-all active:scale-95 shadow-[0_0_15px_rgba(255,184,0,0.3)] flex items-center justify-center gap-2"
                >
                  <Crosshair className="w-5 h-5" />
                  CUSTOMIZE IN GUNSMITH
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
