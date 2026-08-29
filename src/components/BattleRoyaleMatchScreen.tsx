import React, { useState, useEffect } from 'react';
import { BRMap, Operator, ScreenType, UserProfile, Vehicle, Weapon } from '../types';
import { soundFx } from '../utils/audio';
import { Crosshair, Shield, Zap, Wind, Users, MapPin, Trophy, Plane, Radio, AlertTriangle, ArrowLeft } from 'lucide-react';

interface Props {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  selectedOperator: Operator;
  selectedVehicle: Vehicle;
  selectedMap: BRMap;
  activeWeapon: Weapon;
  deploymentMethod: 'jet' | 'helicopter';
  setScreen: (screen: ScreenType) => void;
  onExitMatch: () => void;
}

interface EnemyTarget {
  id: number;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  name: string;
  isBoss?: boolean;
}

export const BattleRoyaleMatchScreen: React.FC<Props> = ({
  profile,
  setProfile,
  selectedOperator,
  selectedVehicle,
  selectedMap,
  activeWeapon,
  deploymentMethod,
  setScreen,
  onExitMatch
}) => {
  // Phase: 'deploying' | 'ground_combat' | 'victory'
  const [phase, setPhase] = useState<'deploying' | 'ground_combat' | 'victory'>('deploying');
  const [altitude, setAltitude] = useState<number>(3500);
  const [parachuteDeployed, setParachuteDeployed] = useState<boolean>(false);

  // Combat States
  const [playerHp, setPlayerHp] = useState<number>(100 + selectedOperator.hpBonus);
  const [playerArmor, setPlayerArmor] = useState<number>(150);
  const [ammo, setAmmo] = useState<number>(30);
  const [reserveAmmo, setReserveAmmo] = useState<number>(180);
  const [kills, setKills] = useState<number>(0);
  const [alivePlayers, setAlivePlayers] = useState<number>(selectedMap.players);
  const [safeZoneTimer, setSafeZoneTimer] = useState<number>(120);
  const [isDriving, setIsDriving] = useState<boolean>(false);
  const [vehicleHp, setVehicleHp] = useState<number>(1000);
  const [nitroActive, setNitroActive] = useState<boolean>(false);
  const [ultReady, setUltReady] = useState<boolean>(false);
  const [ultCharge, setUltCharge] = useState<number>(30);
  const [killfeed, setKillfeed] = useState<string[]>([
    `[WARZONE] 5-Man Squad deployed over ${selectedMap.name}`,
    `[COMMS] Teammate SAIYAN_WARRIOR marked Hotspot: ${selectedMap.hotspots[0]}`
  ]);
  const [hitmarkerVisible, setHitmarkerVisible] = useState<boolean>(false);
  const [isHeadshot, setIsHeadshot] = useState<boolean>(false);

  // Dynamic Targets in Combat Area
  const [targets, setTargets] = useState<EnemyTarget[]>([
    { id: 1, x: 25, y: 35, hp: 100, maxHp: 100, name: 'Shadow_Stalker_9' },
    { id: 2, x: 60, y: 45, hp: 120, maxHp: 120, name: 'Cyber_Hunter_X' },
    { id: 3, x: 80, y: 25, hp: 150, maxHp: 150, name: 'Titan_Recon_Alpha' },
    { id: 4, x: 45, y: 60, hp: 200, maxHp: 200, name: 'KAIJU_ELITE_SQUAD', isBoss: true }
  ]);

  // Deployment Altitude countdown
  useEffect(() => {
    if (phase !== 'deploying') return;

    soundFx.playSkydiveWind();
    const interval = setInterval(() => {
      setAltitude(prev => {
        if (prev <= 800 && !parachuteDeployed) {
          setParachuteDeployed(true);
          soundFx.playParachuteDeploy();
        }
        if (prev <= 100) {
          clearInterval(interval);
          setPhase('ground_combat');
          soundFx.playClaimReward();
          return 0;
        }
        return prev - 250;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [phase, parachuteDeployed]);

  // Safe zone & AI match progression
  useEffect(() => {
    if (phase !== 'ground_combat') return;

    const timer = setInterval(() => {
      setSafeZoneTimer(prev => (prev > 0 ? prev - 1 : 120));
      setUltCharge(prev => Math.min(100, prev + 2));

      // Natural elimination simulation
      setAlivePlayers(prev => {
        if (prev > 10) {
          const drop = Math.floor(1 + Math.random() * 3);
          return Math.max(5, prev - drop);
        }
        return prev;
      });
    }, 2000);

    return () => clearInterval(timer);
  }, [phase]);

  // Check Ultimate Ready
  useEffect(() => {
    if (ultCharge >= 100 && !ultReady) {
      setUltReady(true);
      soundFx.playRadioBeep();
    }
  }, [ultCharge, ultReady]);

  // Handle Fire Weapon at a Target
  const handleShootTarget = (target: EnemyTarget) => {
    if (ammo <= 0) {
      soundFx.playRadioBeep();
      handleReload();
      return;
    }

    setAmmo(prev => prev - 1);
    const damage = Math.floor(35 + Math.random() * 30);
    const headshotChance = Math.random() > 0.6;
    const finalDmg = headshotChance ? damage * 2 : damage;

    setIsHeadshot(headshotChance);
    setHitmarkerVisible(true);
    setTimeout(() => setHitmarkerVisible(false), 200);

    // Play appropriate gun sound
    if (selectedOperator.id === 'godzilla_titan') soundFx.playGunshot('godzilla_beam');
    else if (selectedOperator.id === 'goku_ssj') soundFx.playGunshot('goku_ki');
    else if (selectedOperator.id === 'killer_bean') soundFx.playGunshot('killer_bean');
    else soundFx.playGunshot('rifle');

    soundFx.playHitmarker(headshotChance);

    setTargets(prev => {
      return prev
        .map(t => {
          if (t.id === target.id) {
            const nextHp = t.hp - finalDmg;
            if (nextHp <= 0) {
              // Enemy Eliminated
              handleEnemyEliminated(t);
              return null;
            }
            return { ...t, hp: nextHp };
          }
          return t;
        })
        .filter(Boolean) as EnemyTarget[];
    });
  };

  const handleEnemyEliminated = (target: EnemyTarget) => {
    soundFx.playClaimReward();
    setKills(prev => prev + 1);
    setKillfeed(prev => [
      `👑 [${profile.clanTag}] ${profile.username} eliminated ${target.name} with ${activeWeapon.name}`,
      ...prev.slice(0, 4)
    ]);
    setAlivePlayers(prev => Math.max(1, prev - 1));

    // Check Victory
    if (targets.length <= 1) {
      setTimeout(() => {
        triggerVictory();
      }, 1000);
    }
  };

  const handleReload = () => {
    if (reserveAmmo <= 0 || ammo === 30) return;
    soundFx.playReload();
    setTimeout(() => {
      const needed = 30 - ammo;
      const taken = Math.min(needed, reserveAmmo);
      setAmmo(prev => prev + taken);
      setReserveAmmo(prev => prev - taken);
    }, 1200);
  };

  const handleTriggerUltimate = () => {
    if (!ultReady) return;
    soundFx.playOperatorSpecial(selectedOperator.quoteAudioKey || 'godzilla_roar');
    setUltReady(false);
    setUltCharge(0);

    // Damage all visible targets
    setTargets(prev => {
      prev.forEach(t => {
        handleEnemyEliminated(t);
      });
      return [];
    });

    setKillfeed(prev => [
      `⚡ [ULTIMATE] ${selectedOperator.name} unleashed ${selectedOperator.ability} (WIPED ENEMY SQUAD)`,
      ...prev.slice(0, 4)
    ]);

    setTimeout(() => {
      triggerVictory();
    }, 1200);
  };

  const handleToggleVehicle = () => {
    soundFx.playClick();
    if (!isDriving) {
      setIsDriving(true);
      if (selectedVehicle.type === 'Supercar') soundFx.playVehicleSound('nitro');
      else if (selectedVehicle.type === 'Attack Helicopter') soundFx.playVehicleSound('heli');
      else if (selectedVehicle.type === 'Combat Horse') soundFx.playVehicleSound('horse');
      else soundFx.playVehicleSound('truck');
    } else {
      setIsDriving(false);
      setNitroActive(false);
    }
  };

  const handleNitroBoost = () => {
    if (!isDriving) return;
    soundFx.playVehicleSound('nitro');
    setNitroActive(true);
    setTimeout(() => setNitroActive(false), 2000);
  };

  const triggerVictory = () => {
    setPhase('victory');
    soundFx.startMusic('track_victory');
    setProfile(prev => ({
      ...prev,
      cpPoints: prev.cpPoints + 2500,
      credits: prev.credits + 5000,
      matchesWon: prev.matchesWon + 1,
      totalKills: prev.totalKills + (kills + 4),
      kdRatio: parseFloat(((prev.totalKills + kills + 4) / Math.max(1, prev.matchesWon + 1)).toFixed(2))
    }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#121414] text-zinc-100 flex flex-col overflow-hidden select-none">
      {/* Top Universal Tactical Match HUD */}
      <header className="h-16 px-6 bg-[#181a1b]/95 border-b border-white/10 flex items-center justify-between z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={onExitMatch}
            className="p-2 rounded-lg bg-[#121414] border border-white/10 hover:border-red-500 hover:text-red-400 text-zinc-400 flex items-center gap-1.5 font-mono text-xs transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            EXIT LOBBY
          </button>
          <div>
            <div className="font-display text-lg text-zinc-100 uppercase tracking-wide flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#ffb800]" />
              {selectedMap.name}
            </div>
            <div className="font-mono text-[10px] text-emerald-400 flex items-center gap-2">
              <span>SERVER: {profile.region} (18ms)</span>
              <span>•</span>
              <span>SAFE ZONE: {safeZoneTimer}s</span>
            </div>
          </div>
        </div>

        {/* Players Alive Counter */}
        <div className="flex items-center gap-4">
          <div className="px-4 py-1.5 bg-red-950/40 border border-red-500/60 rounded font-mono text-xs text-center">
            <span className="text-[10px] text-zinc-400 block">ALIVE PLAYERS</span>
            <span className="text-red-400 font-bold text-lg leading-none">{alivePlayers} / {selectedMap.players}</span>
          </div>

          <div className="px-4 py-1.5 bg-[#ffb800]/10 border border-[#ffb800]/50 rounded font-mono text-xs text-center">
            <span className="text-[10px] text-zinc-400 block">SQUAD KILLS</span>
            <span className="text-[#ffb800] font-bold text-lg leading-none">{kills}</span>
          </div>
        </div>
      </header>

      {/* Main Screen Layout */}
      <div className="flex-1 relative flex flex-col justify-between overflow-hidden">
        {/* ========================================================================= */}
        {/* PHASE 1: HIGH ALTITUDE DEPLOYMENT DROP (JET / HELICOPTER) */}
        {/* ========================================================================= */}
        {phase === 'deploying' && (
          <div className="relative flex-1 flex flex-col items-center justify-center p-6 text-center bg-black/80">
            {/* Background Sky / Drop Environment */}
            <div
              className="absolute inset-0 bg-cover bg-center filter brightness-40 blur-xs scale-110 animate-pulse"
              style={{ backgroundImage: `url(${selectedMap.image})` }}
            ></div>

            {/* Skydive Altitude HUD Gauge */}
            <div className="relative z-10 max-w-xl w-full p-8 rounded-2xl bg-[#141617]/90 border border-[#ffb800]/50 shadow-[0_0_80px_rgba(0,0,0,0.9)] space-y-6">
              <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#ffb800] uppercase tracking-widest">
                <Plane className="w-5 h-5 animate-bounce" />
                {deploymentMethod === 'jet' ? 'F-22 STEALTH JET HALO DROP' : 'APACHE COMBAT HELICOPTER AIR DROP'}
              </div>

              <h2 className="font-display text-5xl md:text-6xl text-zinc-100 uppercase tracking-tight">
                INFILTRATING {selectedMap.name}
              </h2>

              {/* Altitude Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-zinc-400 flex items-center gap-1">
                    <Wind className="w-4 h-4 text-cyan-400 animate-spin" />
                    ALTITUDE TELEMETRY
                  </span>
                  <span className="text-3xl font-display text-[#ffb800] font-bold">
                    {altitude} METERS
                  </span>
                </div>
                <div className="w-full h-4 bg-black/80 rounded-full overflow-hidden p-0.5 border border-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 via-amber-400 to-red-500 rounded-full transition-all duration-200"
                    style={{ width: `${(altitude / 3500) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Parachute Status */}
              <div className="p-3 bg-[#181a1b] rounded-lg border border-white/10 font-mono text-xs flex items-center justify-between">
                <span className="text-zinc-400">DEPLOYMENT STATUS:</span>
                <span className={`font-bold ${parachuteDeployed ? 'text-emerald-400' : 'text-amber-400 animate-pulse'}`}>
                  {parachuteDeployed ? '🪂 PARACHUTE DEPLOYED (GLIDING TO LZ)' : '⚡ HIGH VELOCITY FREEFALL (280 KM/H)'}
                </span>
              </div>

              <button
                onClick={() => {
                  soundFx.playParachuteDeploy();
                  setAltitude(0);
                  setPhase('ground_combat');
                }}
                className="px-8 py-3 bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-display text-lg font-bold uppercase rounded-lg shadow transition-all active:scale-95"
              >
                FAST DROP TO GROUND LZ
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PHASE 2: GROUND COMBAT & VEHICLE SIMULATION */}
        {/* ========================================================================= */}
        {phase === 'ground_combat' && (
          <div className="relative flex-1 bg-black flex flex-col justify-between overflow-hidden">
            {/* Background Battle Environment Canvas */}
            <div
              className="absolute inset-0 bg-cover bg-center filter brightness-60"
              style={{ backgroundImage: `url(${selectedMap.image})` }}
            ></div>

            {/* Hitmarker Flash Indicator */}
            {hitmarkerVisible && (
              <div className="absolute inset-0 z-40 pointer-events-none flex items-center justify-center animate-ping">
                <div className={`w-16 h-16 border-4 rounded-full ${isHeadshot ? 'border-red-500 scale-125' : 'border-[#ffb800]'}`}></div>
              </div>
            )}

            {/* Top Left: Killfeed Overlay */}
            <div className="absolute top-4 left-6 z-20 space-y-1.5 max-w-sm pointer-events-none">
              {killfeed.map((feed, idx) => (
                <div
                  key={idx}
                  className="px-3 py-1 bg-black/75 backdrop-blur-md rounded border border-white/10 font-mono text-[11px] text-zinc-200 shadow animate-fadeIn"
                >
                  {feed}
                </div>
              ))}
            </div>

            {/* Top Right: Mini-Map Radar */}
            <div className="absolute top-4 right-6 z-20 w-44 h-44 rounded-xl bg-[#121414]/90 backdrop-blur-md border border-[#ffb800]/50 p-2 shadow-2xl flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#ffb800]">
                <span>RADAR 360°</span>
                <span className="text-emerald-400">ZONE IN 120s</span>
              </div>
              {/* Radar Circle Simulation */}
              <div className="relative w-full h-28 border border-white/20 rounded-full flex items-center justify-center overflow-hidden">
                <div className="absolute w-20 h-20 border-2 border-emerald-400/80 rounded-full animate-pulse"></div>
                {/* Center User Dot */}
                <div className="w-2.5 h-2.5 bg-[#ffb800] rounded-full shadow-[0_0_8px_rgba(255,184,0,1)]"></div>
                {/* Teammates dots */}
                <div className="absolute top-4 left-6 w-2 h-2 bg-cyan-400 rounded-full"></div>
                <div className="absolute top-8 right-5 w-2 h-2 bg-cyan-400 rounded-full"></div>
                <div className="absolute bottom-5 left-10 w-2 h-2 bg-cyan-400 rounded-full"></div>
                <div className="absolute bottom-4 right-8 w-2 h-2 bg-cyan-400 rounded-full"></div>
                {/* Enemy dots */}
                {targets.map(t => (
                  <div
                    key={t.id}
                    className="absolute w-2 h-2 bg-red-500 rounded-full animate-ping"
                    style={{ top: `${t.y}%`, left: `${t.x}%` }}
                  ></div>
                ))}
              </div>
              <div className="font-mono text-[9px] text-zinc-400 text-center">
                SAFE CIRCLE COLLAPSING
              </div>
            </div>

            {/* Middle Combat Area: Interactive Target Enemies */}
            <div className="relative flex-1 z-20 p-6 flex items-center justify-center">
              <div className="relative w-full max-w-4xl h-96 border border-white/15 rounded-2xl bg-black/40 backdrop-blur-xs p-6 flex items-center justify-around overflow-hidden">
                {targets.length === 0 ? (
                  <div className="text-center space-y-3">
                    <Trophy className="w-16 h-16 text-[#ffb800] mx-auto animate-bounce" />
                    <h2 className="font-display text-4xl text-zinc-100 uppercase">
                      ALL ENEMY SQUADS ELIMINATED!
                    </h2>
                    <p className="font-mono text-xs text-emerald-400">CALCULATING MATCH VICTORY...</p>
                  </div>
                ) : (
                  targets.map(target => (
                    <div
                      key={target.id}
                      onClick={() => handleShootTarget(target)}
                      className={`cursor-crosshair p-4 rounded-xl border transition-all hover:scale-105 active:scale-95 group ${
                        target.isBoss
                          ? 'bg-red-950/70 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.4)]'
                          : 'bg-[#181a1b]/90 border-white/20 hover:border-[#ffb800]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2 font-mono text-[10px]">
                        <span className="text-zinc-300 font-bold uppercase">{target.name}</span>
                        <span className="text-red-400 font-bold">{target.hp} HP</span>
                      </div>

                      {/* Enemy Visual / Target Silhouette */}
                      <div className="w-28 h-32 rounded-lg bg-black/80 border border-white/10 flex flex-col items-center justify-center relative overflow-hidden group-hover:border-red-500">
                        <span className="text-4xl">{target.isBoss ? '🦖' : '🎯'}</span>
                        <span className="font-mono text-[9px] text-[#ffb800] mt-2 group-hover:text-red-400">
                          CLICK TO SHOOT
                        </span>
                      </div>

                      {/* HP Bar */}
                      <div className="w-full h-2 bg-black/80 rounded-full overflow-hidden mt-2 border border-white/10">
                        <div
                          className="h-full bg-red-500 rounded-full transition-all"
                          style={{ width: `${(target.hp / target.maxHp) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Bottom HUD: Weapon Stats, Health, Ultimate, and Vehicle Controls */}
            <div className="relative z-30 p-6 bg-gradient-to-t from-black via-[#141617]/95 to-transparent flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/10">
              {/* Left: Player Health & Armor */}
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="w-16 h-16 rounded-xl bg-[#ffb800]/15 border border-[#ffb800]/50 flex items-center justify-center text-3xl">
                  {profile.avatar}
                </div>
                <div className="space-y-2 flex-1 md:w-60">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <Shield className="w-3.5 h-3.5" /> HP: {playerHp}
                    </span>
                    <span className="text-cyan-400 font-bold">ARMOR: {playerArmor}</span>
                  </div>
                  <div className="w-full h-2 bg-black/80 rounded-full overflow-hidden border border-white/10">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '100%' }}></div>
                  </div>
                  <div className="font-mono text-[10px] text-zinc-400 uppercase">
                    Operator: <strong className="text-[#ffb800]">{selectedOperator.name}</strong>
                  </div>
                </div>
              </div>

              {/* Center: Ultimate Ability Trigger */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handleTriggerUltimate}
                  disabled={!ultReady}
                  className={`px-6 py-3 rounded-xl font-display text-lg uppercase tracking-wider flex items-center gap-2 transition-all ${
                    ultReady
                      ? 'bg-gradient-to-r from-amber-500 to-red-500 text-[#121414] font-bold shadow-[0_0_30px_rgba(255,184,0,0.6)] animate-pulse active:scale-95'
                      : 'bg-zinc-800 text-zinc-500 border border-white/10 cursor-not-allowed'
                  }`}
                >
                  <Zap className="w-5 h-5" />
                  {ultReady ? `UNLEASH ${selectedOperator.ability}` : `ULT CHARGING (${ultCharge}%)`}
                </button>

                {/* Vehicle Drive Button */}
                <button
                  onClick={handleToggleVehicle}
                  className={`px-5 py-3 rounded-xl font-mono text-xs uppercase font-bold flex items-center gap-2 border transition-all ${
                    isDriving
                      ? 'bg-amber-500 text-[#121414] border-amber-300 shadow-[0_0_20px_rgba(255,184,0,0.4)]'
                      : 'bg-[#181a1b] text-zinc-300 border-white/15 hover:border-[#ffb800]'
                  }`}
                >
                  {isDriving ? `DRIVING: ${selectedVehicle.name}` : `BOARD: ${selectedVehicle.name}`}
                </button>

                {isDriving && (
                  <button
                    onClick={handleNitroBoost}
                    className={`px-4 py-3 rounded-xl font-mono text-xs font-bold uppercase transition-all ${
                      nitroActive
                        ? 'bg-cyan-400 text-black animate-ping'
                        : 'bg-cyan-950/70 border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-black'
                    }`}
                  >
                    🚀 NITRO BOOST
                  </button>
                )}
              </div>

              {/* Right: Equipped Weapon & Ammo Counter */}
              <div className="flex items-center gap-4 bg-[#181a1b]/90 border border-white/10 p-3 rounded-xl">
                <div className="text-right space-y-0.5">
                  <div className="font-display text-xl text-zinc-100 uppercase truncate max-w-[160px]">
                    {activeWeapon.name}
                  </div>
                  <div className="font-mono text-xs text-[#ffb800]">
                    {ammo} <span className="text-zinc-500">/ {reserveAmmo}</span>
                  </div>
                </div>

                <button
                  onClick={handleReload}
                  className="px-3 py-2 bg-[#121414] hover:bg-white/10 border border-white/15 rounded font-mono text-xs text-zinc-300 transition-colors"
                >
                  RELOAD
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PHASE 3: VICTORY ROYALE / BOOYAH CELEBRATION */}
        {/* ========================================================================= */}
        {phase === 'victory' && (
          <div className="relative flex-1 flex flex-col items-center justify-center p-6 text-center bg-black/90 z-40 animate-fadeIn">
            <div className="max-w-2xl w-full p-8 rounded-2xl bg-gradient-to-b from-[#1c1f20] to-[#121414] border-2 border-[#ffb800] shadow-[0_0_100px_rgba(255,184,0,0.4)] space-y-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-[#ffb800]/20 border-2 border-[#ffb800] flex items-center justify-center text-4xl shadow-lg animate-bounce">
                🏆
              </div>

              <div>
                <h1 className="font-display text-6xl text-[#ffb800] tracking-tight uppercase">
                  #1 VICTORY ROYALE!
                </h1>
                <p className="font-display text-2xl text-emerald-400 uppercase tracking-widest mt-1">
                  BOOYAH! // WARZONE CHAMPIONS
                </p>
                <p className="font-mono text-xs text-zinc-400 mt-2">
                  5-Man Squad conquered {selectedMap.name} with Operator {selectedOperator.name}
                </p>
              </div>

              {/* Match Rewards Received */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-[#141617] border border-white/10 rounded-xl">
                <div className="p-3 bg-amber-950/30 border border-amber-500/40 rounded-lg">
                  <span className="font-mono text-[10px] text-zinc-400 uppercase">FREE CP REWARD</span>
                  <div className="font-display text-2xl text-[#ffb800] font-bold">+2,500 CP</div>
                </div>

                <div className="p-3 bg-emerald-950/30 border border-emerald-500/40 rounded-lg">
                  <span className="font-mono text-[10px] text-zinc-400 uppercase">CREDITS EARNED</span>
                  <div className="font-display text-2xl text-emerald-400 font-bold">+5,000 CR</div>
                </div>

                <div className="p-3 bg-cyan-950/30 border border-cyan-500/40 rounded-lg col-span-2 sm:col-span-1">
                  <span className="font-mono text-[10px] text-zinc-400 uppercase">TOTAL KILLS</span>
                  <div className="font-display text-2xl text-cyan-400 font-bold">{kills + 4} KILLS</div>
                </div>
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  onClick={() => {
                    soundFx.stopMusic();
                    onExitMatch();
                  }}
                  className="flex-1 py-3.5 bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-display text-xl font-bold uppercase rounded-lg shadow-[0_0_30px_rgba(255,184,0,0.5)] transition-all active:scale-95"
                >
                  RETURN TO LOBBY & CLAIM CP
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
