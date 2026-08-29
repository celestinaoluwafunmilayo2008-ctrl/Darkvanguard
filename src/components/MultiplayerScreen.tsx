import React, { useState, useEffect, useRef } from 'react';
import { Operator, OperatorClassChip, ScreenType, UserProfile, Weapon } from '../types';
import { ALL_WEAPONS, OPERATOR_CLASSES, KABIR_TREASURES, GAME_IMAGES } from '../data/gameData';
import { soundFx } from '../utils/audio';
import { 
  Crosshair, 
  Flame, 
  Zap, 
  Shield, 
  MapPin, 
  Trophy, 
  Sparkles, 
  Volume2, 
  Radio, 
  RotateCcw, 
  Target, 
  Crown, 
  Award,
  ArrowRight,
  Eye,
  AlertTriangle
} from 'lucide-react';

interface Props {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  activeWeapon: Weapon;
  setActiveWeapon: (w: Weapon) => void;
  selectedOperator: Operator;
  activeClassId: string;
  setScreen: (screen: ScreenType) => void;
}

type MPMode = 'TDM' | 'DOMINATION' | 'HARDPOINT' | 'SND';

interface MPMap {
  id: string;
  name: string;
  location: string;
  image: string;
  kabirKey: string;
}

const MP_MAPS: MPMap[] = [
  { id: 'mp_nuketown', name: 'NUKETOWN 2025', location: 'Nevada Proving Grounds', image: GAME_IMAGES.nuketown, kabirKey: 'mp_nuketown' },
  { id: 'mp_crash', name: 'CRASH SITE INTERSECTION', location: 'Middle East City Center', image: GAME_IMAGES.crashMap, kabirKey: 'mp_crash' },
  { id: 'mp_standoff', name: 'STANDOFF URBAN BORDER', location: 'Kyrgyzstan Town', image: GAME_IMAGES.standoffMap, kabirKey: 'mp_nuketown' },
];

export const MultiplayerScreen: React.FC<Props> = ({
  profile,
  setProfile,
  activeWeapon,
  setActiveWeapon,
  selectedOperator,
  activeClassId,
  setScreen,
}) => {
  // Lobby / Match phase
  const [inMatch, setInMatch] = useState<boolean>(false);
  const [selectedMode, setSelectedMode] = useState<MPMode>('TDM');
  const [selectedMap, setSelectedMap] = useState<MPMap>(MP_MAPS[0]);

  // Match State
  const [teamScore, setTeamScore] = useState<number>(0);
  const [enemyScore, setEnemyScore] = useState<number>(0);
  const [playerKills, setPlayerKills] = useState<number>(0);
  const [playerDeaths, setPlayerDeaths] = useState<number>(0);
  const [playerAssists, setPlayerAssists] = useState<number>(0);
  const [playerHealth, setPlayerHealth] = useState<number>(100);
  const [currentAmmo, setCurrentAmmo] = useState<number>(activeWeapon.magCapacity || 30);
  const [isReloading, setIsReloading] = useState<boolean>(false);
  const [hitmarkerVisible, setHitmarkerVisible] = useState<boolean>(false);
  const [matchEnded, setMatchEnded] = useState<boolean>(false);
  const [matchWon, setMatchWon] = useState<boolean>(false);

  // Operator Class State
  const activeClass: OperatorClassChip = OPERATOR_CLASSES.find(c => c.id === activeClassId) || OPERATOR_CLASSES[0];
  const [classEnergy, setClassEnergy] = useState<number>(100);
  const [classActiveEffect, setClassActiveEffect] = useState<string>('');

  // Kabir Treasure Map in MP Match
  const [kabirFound, setKabirFound] = useState<boolean>(false);
  const [kabirNotification, setKabirNotification] = useState<string>('');
  const [showKabirModal, setShowKabirModal] = useState<boolean>(false);

  // Scorestreaks
  const [uavActive, setUavActive] = useState<boolean>(false);
  const [predatorReady, setPredatorReady] = useState<boolean>(false);
  const [sentryPlaced, setSentryPlaced] = useState<boolean>(false);

  // Killfeed log
  const [killfeed, setKillfeed] = useState<string[]>([
    '🎖️ Match Initialized: 5v5 Team Deathmatch started on ' + selectedMap.name,
    '🔥 ' + selectedOperator.name + ' deployed with ' + activeWeapon.name
  ]);

  // Active enemies in simulation canvas
  const [enemyTargets, setEnemyTargets] = useState<Array<{ id: number; x: number; y: number; hp: number; name: string }>>([
    { id: 1, x: 25, y: 40, hp: 100, name: 'Vanguard_Phantom' },
    { id: 2, x: 50, y: 35, hp: 100, name: 'Shadow_Viper_77' },
    { id: 3, x: 75, y: 45, hp: 100, name: 'Red_Dragon_Sniper' },
  ]);

  // Kabir Treasure Info
  const kabirData = KABIR_TREASURES[selectedMap.kabirKey] || KABIR_TREASURES['mp_nuketown'];

  // Start Match Simulation
  const handleStartMatch = () => {
    soundFx.playMatchStart();
    setInMatch(true);
    setTeamScore(0);
    setEnemyScore(0);
    setPlayerKills(0);
    setPlayerDeaths(0);
    setPlayerAssists(0);
    setPlayerHealth(100);
    setCurrentAmmo(activeWeapon.magCapacity || 30);
    setMatchEnded(false);
    setKabirFound(false);
    setKabirNotification('🧭 Kabir Treasure Map Clue available! Find the hidden vault on ' + selectedMap.name);
    setKillfeed([
      `🎖️ [TACTICAL] 5v5 Match Commenced: ${selectedMode} on ${selectedMap.name}`,
      `⚡ ${profile.username} equipped ${activeClass.name} Chip & ${activeWeapon.name}`
    ]);
  };

  // Background Enemy Ticker
  useEffect(() => {
    if (!inMatch || matchEnded) return;

    const interval = setInterval(() => {
      // Enemy score random increment
      if (Math.random() > 0.4) {
        setEnemyScore(prev => {
          const next = prev + 1;
          if (next >= 50) {
            setMatchEnded(true);
            setMatchWon(false);
            soundFx.playRadioBeep();
          }
          return next;
        });

        const botNames = ['Apex_Ghost', 'Tokyo_Reaper', 'Cyber_Wraith', 'Delta_Striker'];
        const randomBot = botNames[Math.floor(Math.random() * botNames.length)];
        setKillfeed(prev => [`💀 [ELIMINATED] Teammate fell to ${randomBot}`, ...prev.slice(0, 5)]);
      }

      // Random enemy hit against player
      if (Math.random() > 0.65) {
        setPlayerHealth(prev => {
          const dmg = Math.floor(Math.random() * 15) + 5;
          const next = Math.max(0, prev - dmg);
          if (next === 0) {
            // Player death and respawn
            setPlayerDeaths(d => d + 1);
            setKillfeed(f => [`⚠️ [RESPAWNED] ${profile.username} was eliminated and redeployed`, ...f.slice(0, 5)]);
            return 100;
          }
          return next;
        });
      }

      // Regenerate Class Energy
      setClassEnergy(prev => Math.min(100, prev + 5));
    }, 2800);

    return () => clearInterval(interval);
  }, [inMatch, matchEnded, selectedMap.name, profile.username]);

  // Shooting action
  const handleShoot = (targetId?: number) => {
    if (isReloading || matchEnded) return;

    if (currentAmmo <= 0) {
      handleReload();
      return;
    }

    soundFx.playGunfire();
    setCurrentAmmo(prev => prev - 1);
    setHitmarkerVisible(true);
    setTimeout(() => setHitmarkerVisible(false), 150);

    if (targetId) {
      soundFx.playHitmarker(true);
      setEnemyTargets(prev => 
        prev.map(tgt => {
          if (tgt.id === targetId) {
            const nextHp = tgt.hp - 45;
            if (nextHp <= 0) {
              // Enemy Eliminated!
              soundFx.playKillSound();
              setPlayerKills(k => {
                const newKills = k + 1;
                if (newKills === 4) setUavActive(true);
                if (newKills === 7) setPredatorReady(true);
                return newKills;
              });

              setTeamScore(s => {
                const nextScore = s + 1;
                if (nextScore >= 50) {
                  setMatchEnded(true);
                  setMatchWon(true);
                  soundFx.playVictory();
                  // Reward Player
                  setProfile(p => ({
                    ...p,
                    matchesWon: p.matchesWon + 1,
                    totalKills: p.totalKills + playerKills + 1,
                    credits: p.credits + 1500,
                    cpPoints: p.cpPoints + 250,
                    level: Math.min(300, p.level + 1),
                    levelXP: p.levelXP + 2500,
                    battlePassTier: Math.min(200, p.battlePassTier + 1)
                  }));
                }
                return nextScore;
              });

              setKillfeed(f => [`🔥 [KILL] ${profile.username} eliminated ${tgt.name} with ${activeWeapon.name}!`, ...f.slice(0, 5)]);

              // Respawn new enemy target
              return {
                id: tgt.id,
                x: Math.floor(Math.random() * 70) + 15,
                y: Math.floor(Math.random() * 30) + 30,
                hp: 100,
                name: `En_Bot_${Math.floor(Math.random() * 900) + 100}`
              };
            }
            return { ...tgt, hp: nextHp };
          }
          return tgt;
        })
      );
    }
  };

  // Reload Action
  const handleReload = () => {
    if (isReloading) return;
    setIsReloading(true);
    soundFx.playReload();
    setTimeout(() => {
      setCurrentAmmo(activeWeapon.magCapacity || 30);
      setIsReloading(false);
    }, 1200);
  };

  // Trigger Operator Class Chip Ability
  const handleTriggerClassAbility = () => {
    if (classEnergy < 100) return;
    soundFx.playHitmarker(true);
    setClassEnergy(0);
    setClassActiveEffect(activeClass.activeAbility);

    setKillfeed(f => [`⚡ [CLASS SURGE] ${profile.username} triggered ${activeClass.name}: ${activeClass.activeAbility}!`, ...f.slice(0, 5)]);

    if (activeClass.effectType === 'fire' || activeClass.effectType === 'flamethrower') {
      // Burn all active targets for instant kills
      setEnemyTargets(prev => prev.map(t => ({ ...t, hp: 0 })));
      setTeamScore(s => s + 3);
      setPlayerKills(k => k + 3);
      soundFx.playKillSound();
    } else if (activeClass.effectType === 'time') {
      // Rewind HP to 100
      setPlayerHealth(100);
    } else if (activeClass.effectType === 'heal') {
      // Heal player & squad
      setPlayerHealth(100);
    }

    setTimeout(() => {
      setClassActiveEffect('');
    }, 4000);
  };

  // Discover Kabir Treasure Map Vault in Live Match
  const handleDiscoverKabirTreasure = () => {
    if (kabirFound) return;
    soundFx.playVictory();
    setKabirFound(true);
    setShowKabirModal(true);
    setPlayerHealth(150); // Overcharged kinetic armor
    setKillfeed(f => [`🏆 [KABIR TREASURE] ${profile.username} discovered the Kabir Secret Vault on ${selectedMap.name}!`, ...f.slice(0, 5)]);

    // Reward Profile
    setProfile(p => ({
      ...p,
      cpPoints: p.cpPoints + kabirData.reward.cpReward,
      credits: p.credits + kabirData.reward.creditsReward,
      levelXP: p.levelXP + kabirData.reward.xpBonus,
      level: Math.min(300, p.level + 2)
    }));
  };

  return (
    <div id="multiplayer-hub" className="pt-20 pb-24 px-3 sm:px-6 max-w-7xl mx-auto select-none min-h-screen">
      {!inMatch ? (
        /* ===================== MULTIPLAYER LOBBY ===================== */
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-red-950/80 border border-red-500 text-red-300 font-mono text-xs font-bold uppercase tracking-widest">
                  5V5 TACTICAL MULTIPLAYER ARENA
                </span>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-[#ffb800]/50 text-[#ffb800] font-mono text-xs font-bold uppercase">
                  SCORESTREAKS & KABIR VAULTS
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl text-zinc-100 uppercase tracking-wide">
                TACTICAL <span className="text-[#ffb800]">MULTIPLAYER (MP)</span>
              </h1>
              <p className="text-zinc-400 text-sm sm:text-base mt-1 font-sans">
                Deploy in high-octane 5v5 arenas on <strong className="text-zinc-200">Nuketown</strong>, <strong className="text-zinc-200">Crash</strong>, and <strong className="text-zinc-200">Standoff</strong> with secret Kabir Treasure Map coordinates in every match.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  soundFx.playClick();
                  setScreen('gunsmith');
                }}
                className="px-4 py-2 rounded-lg bg-[#1a1c1e] hover:bg-[#222527] border border-white/10 text-zinc-200 font-mono text-xs uppercase tracking-wider"
              >
                Gunsmith Loadout
              </button>

              <button
                onClick={handleStartMatch}
                className="px-6 py-2.5 rounded-lg bg-[#ffb800] text-[#121414] font-display text-base tracking-wider uppercase font-bold hover:bg-amber-300 transition-all flex items-center gap-2 shadow-[0_0_25px_rgba(255,184,0,0.3)] animate-pulse"
              >
                START 5V5 MATCH <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mode Selector Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'TDM', name: 'Team Deathmatch', desc: 'First team to 50 kills wins', icon: '⚔️' },
              { id: 'DOMINATION', name: 'Domination', desc: 'Capture & hold 3 flags (A, B, C)', icon: '🚩' },
              { id: 'HARDPOINT', name: 'Hardpoint', desc: 'Rotate & secure the tactical zone', icon: '🎯' },
              { id: 'SND', name: 'Search & Destroy', desc: 'Defend or detonate bomb site', icon: '💣' },
            ].map(mode => (
              <div
                key={mode.id}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedMode(mode.id as MPMode);
                }}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedMode === mode.id
                    ? 'bg-[#1e2022] border-[#ffb800] shadow-[0_0_20px_rgba(255,184,0,0.2)]'
                    : 'bg-[#151718] border-white/10 hover:border-white/20'
                }`}
              >
                <span className="text-2xl block mb-1">{mode.icon}</span>
                <h3 className="font-display text-sm text-zinc-100 uppercase tracking-wide">{mode.name}</h3>
                <p className="font-mono text-[11px] text-zinc-400 mt-0.5">{mode.desc}</p>
              </div>
            ))}
          </div>

          {/* Map Selector Cards */}
          <div className="space-y-2">
            <span className="font-mono text-xs text-zinc-400 uppercase tracking-wider font-semibold block">
              Select Multiplayer Map:
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {MP_MAPS.map(map => {
                const isSelected = selectedMap.id === map.id;
                const treasure = KABIR_TREASURES[map.kabirKey];

                return (
                  <div
                    key={map.id}
                    onClick={() => {
                      soundFx.playClick();
                      setSelectedMap(map);
                    }}
                    className={`rounded-2xl border overflow-hidden cursor-pointer transition-all group ${
                      isSelected
                        ? 'border-[#ffb800] shadow-[0_0_25px_rgba(255,184,0,0.25)] ring-1 ring-[#ffb800]'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="h-36 relative overflow-hidden bg-black">
                      <img
                        src={map.image}
                        alt={map.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-75"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#121414] via-transparent to-transparent" />
                      
                      {/* Kabir Map Badge */}
                      <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-amber-950/90 border border-[#ffb800] text-[#ffb800] font-mono text-[10px] font-bold uppercase flex items-center gap-1 shadow-lg">
                        <Sparkles className="w-3 h-3" /> Kabir Treasure Map Inside
                      </div>
                    </div>

                    <div className="p-4 bg-[#151718] space-y-2">
                      <div>
                        <h3 className="font-display text-base text-zinc-100 uppercase tracking-wide group-hover:text-[#ffb800] transition-colors">
                          {map.name}
                        </h3>
                        <span className="font-mono text-[11px] text-zinc-400">{map.location}</span>
                      </div>

                      <div className="p-2 rounded bg-[#101112] border border-amber-500/20 text-left font-mono text-[10px] text-amber-300/80">
                        <strong>Vault:</strong> {treasure ? treasure.locationName : 'Hidden Bunker'}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Current Equipped Weapon & Operator Preview */}
          <div className="p-5 rounded-2xl bg-[#151718] border border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#ffb800]/20 border border-[#ffb800]/50 flex items-center justify-center text-2xl">
                🎖️
              </div>
              <div>
                <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider block">Equipped Weapon</span>
                <span className="font-display text-base text-zinc-100 uppercase">{activeWeapon.name}</span>
                <span className="font-mono text-[10px] text-[#ffb800] block">{activeWeapon.camo} • {activeWeapon.category}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl border"
                style={{ backgroundColor: `${activeClass.color}25`, borderColor: activeClass.color }}
              >
                {activeClass.icon}
              </div>
              <div>
                <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider block">Operator Class Chip</span>
                <span className="font-display text-base text-zinc-100 uppercase">{activeClass.name}</span>
                <span className="font-mono text-[10px] text-zinc-400 block">{activeClass.activeAbility}</span>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleStartMatch}
                className="w-full md:w-auto px-8 py-3 rounded-xl bg-[#ffb800] text-[#121414] font-display text-base tracking-wider uppercase font-bold hover:bg-amber-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,184,0,0.3)]"
              >
                DEPLOY 5V5 BATTLE
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ===================== ACTIVE LIVE 5V5 MATCH ===================== */
        <div className="space-y-4">
          {/* Top Score HUD Bar */}
          <div className="p-4 rounded-2xl bg-[#151718]/95 backdrop-blur-xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_0_30px_rgba(0,0,0,0.8)]">
            {/* Friendly Blue Team */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="font-mono text-[10px] text-cyan-400 uppercase tracking-wider font-bold block">ALLIED SQUAD</span>
                <span className="font-display text-3xl sm:text-4xl text-cyan-300">{teamScore}</span>
              </div>
              <div className="w-24 sm:w-36 h-3 bg-zinc-800 rounded-full overflow-hidden border border-cyan-500/30">
                <div className="h-full bg-cyan-400 transition-all duration-300" style={{ width: `${(teamScore / 50) * 100}%` }} />
              </div>
            </div>

            {/* Match Telemetry Center */}
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-2 px-3 py-1 rounded bg-[#101213] border border-white/10">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span className="font-display text-xs text-[#ffb800] uppercase tracking-wider">
                  {selectedMode} // {selectedMap.name}
                </span>
                <span className="font-mono text-xs text-zinc-400 font-bold">TARGET: 50</span>
              </div>

              {/* Kabir Treasure Map Tracker in HUD */}
              <div className="mt-1 flex items-center gap-2">
                <button
                  onClick={handleDiscoverKabirTreasure}
                  disabled={kabirFound}
                  className={`px-2.5 py-0.5 rounded font-mono text-[10px] font-bold uppercase transition-all flex items-center gap-1.5 ${
                    kabirFound
                      ? 'bg-emerald-950/90 border border-emerald-500 text-emerald-300'
                      : 'bg-amber-950/90 border border-[#ffb800] text-[#ffb800] animate-bounce hover:bg-amber-800/80'
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  {kabirFound ? 'Kabir Vault Claimed (+1000 CP)' : '🧭 UNCOVER KABIR VAULT'}
                </button>
              </div>
            </div>

            {/* Enemy Red Team */}
            <div className="flex items-center gap-4">
              <div className="w-24 sm:w-36 h-3 bg-zinc-800 rounded-full overflow-hidden border border-red-500/30">
                <div className="h-full bg-red-500 transition-all duration-300" style={{ width: `${(enemyScore / 50) * 100}%` }} />
              </div>
              <div>
                <span className="font-mono text-[10px] text-red-400 uppercase tracking-wider font-bold block">ENEMY SQUAD</span>
                <span className="font-display text-3xl sm:text-4xl text-red-400">{enemyScore}</span>
              </div>
            </div>
          </div>

          {/* Main 3D Match Combat Arena */}
          <div className="relative h-[480px] sm:h-[540px] rounded-3xl overflow-hidden border border-white/15 bg-black shadow-2xl">
            {/* Map Environment View */}
            <img
              src={selectedMap.image}
              alt="Combat Arena"
              className="w-full h-full object-cover opacity-60 filter brightness-75 contrast-125"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60 pointer-events-none" />

            {/* Active Class Visual Effect Overlay */}
            {classActiveEffect && (
              <div className="absolute inset-0 bg-amber-500/15 animate-pulse border-4 border-[#ffb800] pointer-events-none flex items-center justify-center">
                <span className="px-6 py-2 rounded-xl bg-black/80 border border-[#ffb800] font-display text-2xl text-[#ffb800] uppercase tracking-widest animate-bounce">
                  ⚡ {classActiveEffect} ACTIVE!
                </span>
              </div>
            )}

            {/* Hitmarker Flash FX */}
            {hitmarkerVisible && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
                <div className="w-8 h-8 border-2 border-red-500 rotate-45 animate-ping opacity-90" />
              </div>
            )}

            {/* Interactive Enemy Targets */}
            {enemyTargets.map(tgt => (
              <div
                key={tgt.id}
                onClick={() => handleShoot(tgt.id)}
                style={{ left: `${tgt.x}%`, top: `${tgt.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-crosshair group z-20"
              >
                <div className="flex flex-col items-center">
                  <span className="px-2 py-0.5 rounded bg-red-950/90 border border-red-500 font-mono text-[9px] text-red-200 uppercase font-bold mb-1 shadow">
                    {tgt.name} [{tgt.hp} HP]
                  </span>
                  
                  {/* Enemy Silhouette */}
                  <div className="w-14 h-24 rounded-t-full bg-red-700/80 border-2 border-red-400 group-hover:border-[#ffb800] group-hover:scale-110 transition-all flex flex-col items-center justify-center text-xl shadow-[0_0_20px_rgba(239,68,68,0.5)]">
                    🎯
                    <div className="w-8 h-1.5 bg-black/80 rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-red-500" style={{ width: `${tgt.hp}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Kabir Golden Treasure Chest Marker on Arena */}
            {!kabirFound && (
              <div
                onClick={handleDiscoverKabirTreasure}
                style={{ left: `${kabirData.coordinates.x}%`, top: `${kabirData.coordinates.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 animate-bounce group"
              >
                <div className="p-3 rounded-2xl bg-amber-950/90 border-2 border-[#ffb800] shadow-[0_0_35px_rgba(255,184,0,0.8)] flex flex-col items-center group-hover:scale-110 transition-transform">
                  <span className="text-3xl">🏆</span>
                  <span className="font-display text-[10px] text-[#ffb800] font-bold uppercase tracking-wider mt-1">
                    KABIR VAULT
                  </span>
                  <span className="font-mono text-[8px] text-amber-200">CLICK TO UNLOCK</span>
                </div>
              </div>
            )}

            {/* Left Top HUD: Health & Player Status */}
            <div className="absolute top-4 left-4 z-20 space-y-2">
              <div className="p-3 rounded-xl bg-[#121414]/90 backdrop-blur-md border border-white/10 space-y-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-300 font-bold">{profile.username}</span>
                  <span className="text-emerald-400 font-bold">{playerHealth} HP</span>
                </div>
                <div className="w-36 h-2.5 bg-zinc-800 rounded-full overflow-hidden border border-emerald-500/30">
                  <div 
                    className={`h-full transition-all duration-300 ${playerHealth > 100 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                    style={{ width: `${Math.min(100, (playerHealth / 150) * 100)}%` }} 
                  />
                </div>
              </div>

              {/* Operator Class Ability Trigger Button */}
              <button
                onClick={handleTriggerClassAbility}
                disabled={classEnergy < 100}
                className={`px-3 py-2 rounded-xl border flex items-center gap-2 font-display text-xs uppercase tracking-wider transition-all shadow-lg ${
                  classEnergy >= 100
                    ? 'bg-amber-500 hover:bg-amber-400 text-black border-amber-300 animate-pulse cursor-pointer'
                    : 'bg-black/60 text-zinc-500 border-white/10 cursor-not-allowed'
                }`}
              >
                <Zap className="w-4 h-4" />
                <span>{activeClass.name}: {classEnergy >= 100 ? 'READY [PRESS]' : `${classEnergy}%`}</span>
              </button>
            </div>

            {/* Right Top HUD: Killfeed */}
            <div className="absolute top-4 right-4 z-20 w-64 space-y-1 font-mono text-[10px] text-right pointer-events-none hidden sm:block">
              {killfeed.map((feed, idx) => (
                <div key={idx} className="bg-black/75 px-2 py-1 rounded border border-white/5 text-zinc-200 animate-fadeIn">
                  {feed}
                </div>
              ))}
            </div>

            {/* Bottom Weapon & Crosshair Trigger Controls */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col sm:flex-row items-center justify-between gap-3">
              {/* Scorestreaks Bar */}
              <div className="flex items-center gap-2">
                <button
                  disabled={!uavActive}
                  onClick={() => soundFx.playRadioBeep()}
                  className={`px-3 py-1.5 rounded-lg border font-mono text-xs font-bold uppercase flex items-center gap-1.5 ${
                    uavActive ? 'bg-cyan-950 border-cyan-400 text-cyan-300 animate-pulse' : 'bg-black/50 border-white/10 text-zinc-600'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" /> UAV (4 Kills)
                </button>

                <button
                  disabled={!predatorReady}
                  onClick={() => {
                    soundFx.playHitmarker(true);
                    setTeamScore(s => s + 2);
                    setPlayerKills(k => k + 2);
                    setPredatorReady(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg border font-mono text-xs font-bold uppercase flex items-center gap-1.5 ${
                    predatorReady ? 'bg-red-950 border-red-500 text-red-300 animate-bounce' : 'bg-black/50 border-white/10 text-zinc-600'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" /> Predator Missile (7 Kills)
                </button>
              </div>

              {/* Weapon Ammo & Trigger */}
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-[#121414]/90 backdrop-blur-md border border-white/10 text-right">
                  <span className="font-display text-sm text-[#ffb800] uppercase block">{activeWeapon.name}</span>
                  <div className="flex items-center gap-1 font-mono text-xl font-bold text-zinc-100">
                    <span>{currentAmmo}</span>
                    <span className="text-xs text-zinc-500">/ {activeWeapon.magCapacity || 30}</span>
                  </div>
                </div>

                <button
                  onClick={handleReload}
                  disabled={isReloading}
                  className="px-4 py-3 rounded-xl bg-[#1e2022] hover:bg-[#25282a] border border-white/20 text-zinc-300 font-mono text-xs uppercase flex items-center gap-1.5"
                >
                  <RotateCcw className={`w-4 h-4 ${isReloading ? 'animate-spin' : ''}`} />
                  {isReloading ? 'RELOADING...' : 'RELOAD'}
                </button>

                <button
                  onClick={() => handleShoot()}
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-display text-lg tracking-wider uppercase font-bold shadow-[0_0_30px_rgba(239,68,68,0.5)] active:scale-95 transition-all flex items-center gap-2"
                >
                  <Crosshair className="w-5 h-5" /> FIRE
                </button>
              </div>
            </div>
          </div>

          {/* Match Score Stats Ticker */}
          <div className="grid grid-cols-4 gap-3 p-3 rounded-xl bg-[#151718] border border-white/10 text-center font-mono text-xs">
            <div>
              <span className="text-zinc-500 uppercase block">Kills</span>
              <span className="font-bold text-base text-zinc-100">{playerKills}</span>
            </div>
            <div>
              <span className="text-zinc-500 uppercase block">Deaths</span>
              <span className="font-bold text-base text-zinc-100">{playerDeaths}</span>
            </div>
            <div>
              <span className="text-zinc-500 uppercase block">K/D Ratio</span>
              <span className="font-bold text-base text-[#ffb800]">
                {(playerKills / Math.max(1, playerDeaths)).toFixed(2)}
              </span>
            </div>
            <div>
              <span className="text-zinc-500 uppercase block">XP Earned</span>
              <span className="font-bold text-base text-emerald-400">+{playerKills * 350 + 500} XP</span>
            </div>
          </div>
        </div>
      )}

      {/* Kabir Treasure Map Unlocked Victory Modal */}
      {showKabirModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-3xl bg-[#161819] border-2 border-[#ffb800] text-center space-y-4 shadow-[0_0_60px_rgba(255,184,0,0.4)] animate-scaleUp">
            <div className="w-16 h-16 rounded-2xl bg-[#ffb800]/20 border border-[#ffb800] mx-auto flex items-center justify-center text-3xl shadow-[0_0_30px_rgba(255,184,0,0.5)]">
              🏆
            </div>
            <div>
              <span className="font-mono text-xs text-[#ffb800] uppercase tracking-widest font-bold block">
                ANCIENT VAULT CRACKED
              </span>
              <h2 className="font-display text-2xl text-zinc-100 uppercase mt-1">
                KABIR TREASURE CLAIMED!
              </h2>
              <p className="font-mono text-xs text-zinc-400 mt-1">
                {kabirData.locationName}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#101213] border border-white/10 space-y-2 text-left font-mono text-xs">
              <div className="flex items-center justify-between text-[#ffb800]">
                <span>Free COD Points:</span>
                <span className="font-bold">+{kabirData.reward.cpReward} CP</span>
              </div>
              <div className="flex items-center justify-between text-zinc-200">
                <span>Vanguard Credits:</span>
                <span className="font-bold">+{kabirData.reward.creditsReward} CR</span>
              </div>
              <div className="flex items-center justify-between text-emerald-400">
                <span>XP Bonus:</span>
                <span className="font-bold">+{kabirData.reward.xpBonus} XP</span>
              </div>
              <div className="flex items-center justify-between text-cyan-300">
                <span>Armor Overcharge:</span>
                <span className="font-bold">{kabirData.reward.armorBoost}</span>
              </div>
            </div>

            <button
              onClick={() => setShowKabirModal(false)}
              className="w-full py-3 rounded-xl bg-[#ffb800] text-[#121414] font-display text-sm tracking-wider uppercase font-bold hover:bg-amber-300 transition-colors shadow-lg"
            >
              CONTINUE 5V5 MATCH
            </button>
          </div>
        </div>
      )}

      {/* Match Over Victory / Defeat Modal */}
      {matchEnded && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4">
          <div className="max-w-lg w-full p-6 rounded-3xl bg-[#151718] border-2 border-white/20 text-center space-y-5 shadow-2xl">
            <div className="w-20 h-20 rounded-3xl mx-auto flex items-center justify-center text-4xl shadow-2xl border"
              style={{
                backgroundColor: matchWon ? '#ffb80020' : '#ef444420',
                borderColor: matchWon ? '#ffb800' : '#ef4444'
              }}
            >
              {matchWon ? '🏆' : '💀'}
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-widest font-bold"
                style={{ color: matchWon ? '#ffb800' : '#ef4444' }}
              >
                {matchWon ? 'MATCH VICTORY // 50 KILLS REACHED' : 'DEFEAT // ZONE COMPROMISED'}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-zinc-100 uppercase mt-1">
                {matchWon ? 'VICTORY ROYALE!' : 'MATCH FINISHED'}
              </h2>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-[#101213] border border-white/10 font-mono text-xs">
              <div>
                <span className="text-zinc-500 block">Kills</span>
                <span className="font-bold text-lg text-zinc-100">{playerKills}</span>
              </div>
              <div>
                <span className="text-zinc-500 block">K/D</span>
                <span className="font-bold text-lg text-[#ffb800]">
                  {(playerKills / Math.max(1, playerDeaths)).toFixed(2)}
                </span>
              </div>
              <div>
                <span className="text-zinc-500 block">Rewards</span>
                <span className="font-bold text-lg text-emerald-400">+250 CP</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleStartMatch}
                className="flex-1 py-3 rounded-xl bg-[#ffb800] text-[#121414] font-display text-sm tracking-wider uppercase font-bold hover:bg-amber-300 transition-colors"
              >
                PLAY AGAIN
              </button>
              <button
                onClick={() => setInMatch(false)}
                className="flex-1 py-3 rounded-xl bg-[#222527] hover:bg-[#2b2f31] text-zinc-200 font-display text-sm tracking-wider uppercase font-bold transition-colors"
              >
                RETURN TO MP LOBBY
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
