import React, { useState, useEffect } from 'react';
import { Operator, ScreenType, UserProfile, Weapon, ZombieTurret } from '../types';
import { ALL_WEAPONS, GAME_IMAGES, KABIR_TREASURES } from '../data/gameData';
import { soundFx } from '../utils/audio';
import { 
  Skull, 
  Flame, 
  Zap, 
  Shield, 
  Sparkles, 
  Wrench, 
  Crosshair, 
  RotateCcw, 
  Trophy, 
  ArrowRight,
  Target,
  Box,
  Cpu
} from 'lucide-react';

interface Props {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  activeWeapon: Weapon;
  selectedOperator: Operator;
  setScreen: (screen: ScreenType) => void;
}

export const ZombieSiegeScreen: React.FC<Props> = ({
  profile,
  setProfile,
  activeWeapon,
  selectedOperator,
  setScreen,
}) => {
  // Mode States
  const [inGame, setInGame] = useState<boolean>(false);
  const [nightNumber, setNightNumber] = useState<number>(1);
  const [nightTimeRemaining, setNightTimeRemaining] = useState<number>(45);
  const [baseHp, setBaseHp] = useState<number>(1000);
  const [playerHp, setPlayerHp] = useState<number>(100);
  const [aetherEssence, setAetherEssence] = useState<number>(1500);
  const [zombiesKilled, setZombiesKilled] = useState<number>(0);
  const [currentAmmo, setCurrentAmmo] = useState<number>(activeWeapon.magCapacity || 30);
  const [isReloading, setIsReloading] = useState<boolean>(false);
  const [isShooting, setIsShooting] = useState<boolean>(false);
  const [gameWon, setGameWon] = useState<boolean>(false);
  const [gameOver, setGameOver] = useState<boolean>(false);

  // Turrets Grid
  const [turrets, setTurrets] = useState<ZombieTurret[]>([
    { id: 't1', type: 'Heavy Sentry', level: 1, hp: 300, maxHp: 300, damage: 35, kills: 0, position: { x: 20, y: 70 } },
    { id: 't2', type: 'Flame', level: 1, hp: 250, maxHp: 250, damage: 45, kills: 0, position: { x: 80, y: 70 } }
  ]);

  // Mystery Box State
  const [mysteryBoxSpinning, setMysteryBoxSpinning] = useState<boolean>(false);
  const [mysteryWeaponWon, setMysteryWeaponWon] = useState<Weapon | null>(null);

  // Pack-a-Punch Level
  const [packLevel, setPackLevel] = useState<number>(1);

  // Kabir Aether Cache
  const [kabirVaultFound, setKabirVaultFound] = useState<boolean>(false);
  const [showKabirModal, setShowKabirModal] = useState<boolean>(false);
  const kabirZombie = KABIR_TREASURES['zombie_aether'];

  // Zombies active on screen
  const [zombies, setZombies] = useState<Array<{ id: number; hp: number; maxHp: number; type: 'walker' | 'warden' | 'hound'; x: number; y: number }>>([
    { id: 1, hp: 120, maxHp: 120, type: 'walker', x: 25, y: 35 },
    { id: 2, hp: 120, maxHp: 120, type: 'walker', x: 50, y: 30 },
    { id: 3, hp: 120, maxHp: 120, type: 'walker', x: 75, y: 40 },
    { id: 4, hp: 350, maxHp: 350, type: 'warden', x: 50, y: 20 },
  ]);

  const handleStartSiege = () => {
    soundFx.playMatchStart();
    setInGame(true);
    setNightNumber(1);
    setNightTimeRemaining(45);
    setBaseHp(1000);
    setPlayerHp(100);
    setAetherEssence(1500);
    setZombiesKilled(0);
    setGameWon(false);
    setGameOver(false);
    setKabirVaultFound(false);
    setPackLevel(1);
  };

  // Night Countdown and Zombie Assault Loop
  useEffect(() => {
    if (!inGame || gameOver || gameWon) return;

    const timer = setInterval(() => {
      setNightTimeRemaining(prev => {
        if (prev <= 1) {
          // Night survived!
          if (nightNumber >= 5) {
            setGameWon(true);
            soundFx.playVictory();
            setProfile(p => ({
              ...p,
              cpPoints: p.cpPoints + 1500,
              credits: p.credits + 8000,
              levelXP: p.levelXP + 15000,
              level: Math.min(300, p.level + 3)
            }));
            return 0;
          } else {
            setNightNumber(n => n + 1);
            setAetherEssence(e => e + 2000);
            soundFx.playRadioBeep();
            return 45;
          }
        }
        return prev - 1;
      });

      // Turrets auto-attack zombies
      setZombies(prev => {
        return prev.map(z => {
          const dmg = turrets.reduce((acc, t) => acc + t.damage, 0) / 4;
          const nextHp = Math.max(0, z.hp - dmg);
          if (nextHp === 0) {
            setZombiesKilled(k => k + 1);
            setAetherEssence(e => e + 120);
            return {
              id: Math.random(),
              hp: 120 + nightNumber * 40,
              maxHp: 120 + nightNumber * 40,
              type: Math.random() > 0.75 ? 'warden' : 'walker',
              x: Math.floor(Math.random() * 70) + 15,
              y: Math.floor(Math.random() * 30) + 20
            };
          }
          return { ...z, hp: nextHp };
        });
      });

      // Zombie damage to base core
      setBaseHp(prev => {
        const dmg = zombies.length * 8;
        const next = Math.max(0, prev - dmg);
        if (next === 0) {
          setGameOver(true);
          soundFx.playRadioBeep();
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [inGame, gameOver, gameWon, nightNumber, turrets, zombies.length]);

  // Shooting Action
  const handleShootZombie = (zId?: number) => {
    if (isReloading || currentAmmo <= 0 || gameOver || gameWon) return;

    soundFx.playGunfire();
    setCurrentAmmo(prev => prev - 1);
    setIsShooting(true);
    setTimeout(() => setIsShooting(false), 120);

    if (zId) {
      soundFx.playHitmarker(true);
      setZombies(prev => 
        prev.map(z => {
          if (z.id === zId) {
            const weaponDmg = (activeWeapon.baseStats.damage || 70) * packLevel;
            const nextHp = Math.max(0, z.hp - weaponDmg);
            if (nextHp === 0) {
              soundFx.playKillSound();
              setZombiesKilled(k => k + 1);
              setAetherEssence(e => e + (z.type === 'warden' ? 400 : 150));
              return {
                id: Math.random(),
                hp: 150 + nightNumber * 50,
                maxHp: 150 + nightNumber * 50,
                type: Math.random() > 0.6 ? 'warden' : 'walker',
                x: Math.floor(Math.random() * 70) + 15,
                y: Math.floor(Math.random() * 25) + 25
              };
            }
            return { ...z, hp: nextHp };
          }
          return z;
        })
      );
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

  // Repair Control Center with Wrench
  const handleRepairBase = () => {
    if (aetherEssence < 300) return;
    soundFx.playClick();
    setAetherEssence(e => e - 300);
    setBaseHp(prev => Math.min(1000, prev + 250));
  };

  // Upgrade or Build Sentry Turret
  const handleAddTurret = (type: 'Laser' | 'Flame' | 'Missile') => {
    if (aetherEssence < 800) return;
    soundFx.playClick();
    setAetherEssence(e => e - 800);
    const newTurret: ZombieTurret = {
      id: `turret_${Date.now()}`,
      type,
      level: 1,
      hp: 400,
      maxHp: 400,
      damage: type === 'Laser' ? 60 : type === 'Missile' ? 80 : 50,
      kills: 0,
      position: { x: Math.floor(Math.random() * 60) + 20, y: 65 }
    };
    setTurrets(prev => [...prev, newTurret]);
  };

  // Pack-a-Punch Machine Upgrade
  const handlePackAPunch = () => {
    if (aetherEssence < 1500 || packLevel >= 5) return;
    soundFx.playVictory();
    setAetherEssence(e => e - 1500);
    setPackLevel(p => p + 1);
  };

  // Mystery Box Spin
  const handleSpinMysteryBox = () => {
    if (aetherEssence < 950 || mysteryBoxSpinning) return;
    soundFx.playRadioBeep();
    setAetherEssence(e => e - 950);
    setMysteryBoxSpinning(true);

    setTimeout(() => {
      const randomWeapon = ALL_WEAPONS[Math.floor(Math.random() * ALL_WEAPONS.length)];
      setMysteryWeaponWon(randomWeapon);
      setMysteryBoxSpinning(false);
      soundFx.playVictory();
    }, 2000);
  };

  // Kabir Aether Cache Unlock
  const handleDiscoverKabirAether = () => {
    if (kabirVaultFound) return;
    soundFx.playVictory();
    setKabirVaultFound(true);
    setShowKabirModal(true);
    setBaseHp(1000);
    setAetherEssence(e => e + 5000);
    setProfile(p => ({
      ...p,
      cpPoints: p.cpPoints + kabirZombie.reward.cpReward,
      credits: p.credits + kabirZombie.reward.creditsReward,
      levelXP: p.levelXP + kabirZombie.reward.xpBonus
    }));
  };

  return (
    <div id="zombie-siege-hub" className="pt-20 pb-24 px-3 sm:px-6 max-w-7xl mx-auto select-none min-h-screen">
      {!inGame ? (
        /* ===================== ZOMBIE SIEGE LOBBY ===================== */
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-purple-950/90 border border-purple-500 text-purple-300 font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                  <Skull className="w-3.5 h-3.5" /> UNDEAD SIEGE NIGHT DEFENSE
                </span>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/50 text-[#ffb800] font-mono text-xs font-bold uppercase">
                  5 NIGHT SURVIVAL & SENTRY TURRETS
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl text-zinc-100 uppercase tracking-wide">
                UNDEAD <span className="text-purple-400">ZOMBIE SIEGE</span>
              </h1>
              <p className="text-zinc-400 text-sm sm:text-base mt-1 font-sans">
                Defend the Aether Teleport Core through 5 terrifying blood moon nights. Build missile turrets, Pack-a-Punch weapons, and unlock the secret <strong className="text-[#ffb800]">Kabir Aether Vault</strong>.
              </p>
            </div>

            <button
              onClick={handleStartSiege}
              className="px-8 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-display text-base tracking-wider uppercase font-bold transition-all flex items-center gap-2 shadow-[0_0_30px_rgba(168,85,247,0.4)] animate-pulse"
            >
              START NIGHT 1 SIEGE <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Feature Highlights Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-[#17151a] border border-purple-500/30 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-2xl">
                🤖
              </div>
              <h3 className="font-display text-base text-zinc-100 uppercase">Deploy Automated Turrets</h3>
              <p className="font-mono text-xs text-zinc-400">
                Place Laser, Flame, and Heavy Missile Turrets that automatically shred zombie hordes and Aether Wardens.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#17151a] border border-purple-500/30 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-2xl">
                ⚡
              </div>
              <h3 className="font-display text-base text-zinc-100 uppercase">Pack-a-Punch Tier V</h3>
              <p className="font-mono text-xs text-zinc-400">
                Upgrade your AK117, SMRS Rocket, or Flamethrower to Tier V with 5x stopping power and Aether elemental rays.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#17151a] border border-amber-500/30 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-2xl">
                🏆
              </div>
              <h3 className="font-display text-base text-[#ffb800] uppercase">Kabir Aether Vault</h3>
              <p className="font-mono text-xs text-zinc-400">
                Crack open the secret Kabir Aether Chest on Night 4 to receive 1,000 Free CP and the Mythic Purifier Flamethrower!
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* ===================== ACTIVE ZOMBIE DEFENSE ARENA ===================== */
        <div className="space-y-4">
          {/* Top Night Status Bar */}
          <div className="p-4 rounded-2xl bg-[#17151a]/95 backdrop-blur-xl border border-purple-500/30 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_0_30px_rgba(0,0,0,0.8)]">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-purple-900/50 border border-purple-500 flex items-center justify-center text-2xl animate-pulse">
                🌙
              </div>
              <div>
                <span className="font-mono text-[10px] text-purple-400 uppercase tracking-widest block font-bold">
                  SURVIVAL PHASE
                </span>
                <span className="font-display text-2xl text-zinc-100 uppercase">
                  NIGHT {nightNumber} / 5 BLOOD MOON
                </span>
              </div>
            </div>

            {/* Countdown Clock */}
            <div className="flex flex-col items-center">
              <span className="font-mono text-xs text-zinc-400">Sunrise in:</span>
              <span className="font-mono text-3xl font-bold text-amber-400">{nightTimeRemaining}s</span>
            </div>

            {/* Base Core Health & Aether Currency */}
            <div className="flex items-center gap-6">
              <div>
                <span className="font-mono text-[10px] text-zinc-400 uppercase block">Aether Teleport Core</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-3 bg-zinc-800 rounded-full overflow-hidden border border-cyan-500/30">
                    <div className="h-full bg-cyan-400 transition-all duration-300" style={{ width: `${(baseHp / 1000) * 100}%` }} />
                  </div>
                  <span className="font-mono text-xs text-cyan-300 font-bold">{baseHp} HP</span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-purple-950/80 border border-purple-500 font-mono text-xs">
                <span className="text-purple-300 block text-[10px] font-bold">AETHER ESSENCE</span>
                <span className="text-purple-100 text-base font-bold">{aetherEssence.toLocaleString()} ⚗️</span>
              </div>
            </div>
          </div>

          {/* Main 3D Zombie Combat Viewport */}
          <div className="relative h-[480px] sm:h-[520px] rounded-3xl overflow-hidden border border-purple-500/30 bg-black shadow-2xl">
            <img
              src={GAME_IMAGES.zombieSiege}
              alt="Zombie Siege Arena"
              className="w-full h-full object-cover opacity-60 filter contrast-125 brightness-75"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-purple-950/20 to-black/60 pointer-events-none" />

            {/* Interactive Zombies Targets */}
            {zombies.map(z => (
              <div
                key={z.id}
                onClick={() => handleShootZombie(z.id)}
                style={{ left: `${z.x}%`, top: `${z.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-crosshair group z-20"
              >
                <div className="flex flex-col items-center">
                  <span className="px-2 py-0.5 rounded bg-purple-950/90 border border-purple-500 font-mono text-[9px] text-purple-200 uppercase font-bold mb-1 shadow">
                    {z.type === 'warden' ? '☠️ AETHER WARDEN' : '🧟 UNDEAD WALKER'} [{Math.round(z.hp)} HP]
                  </span>
                  <div className={`w-14 h-24 rounded-t-full border-2 flex flex-col items-center justify-center text-2xl transition-all group-hover:scale-110 shadow-2xl ${
                    z.type === 'warden' ? 'bg-red-900/90 border-red-500' : 'bg-purple-900/90 border-purple-400'
                  }`}>
                    {z.type === 'warden' ? '👹' : '🧟'}
                    <div className="w-8 h-1.5 bg-black/80 rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-purple-400" style={{ width: `${(z.hp / z.maxHp) * 100}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Deployed Sentry Turrets on Floor */}
            {turrets.map(turret => (
              <div
                key={turret.id}
                style={{ left: `${turret.position.x}%`, top: `${turret.position.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-15 flex flex-col items-center pointer-events-none"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-950/90 border-2 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.6)] flex items-center justify-center text-xl animate-pulse">
                  🤖
                </div>
                <span className="font-mono text-[8px] text-cyan-300 font-bold mt-1 bg-black/80 px-1.5 rounded">
                  {turret.type} Sentry
                </span>
              </div>
            ))}

            {/* Kabir Aether Vault Golden Chest (Night 2+) */}
            {nightNumber >= 2 && !kabirVaultFound && (
              <div
                onClick={handleDiscoverKabirAether}
                className="absolute top-1/4 right-1/4 cursor-pointer z-20 animate-bounce group"
              >
                <div className="p-3 rounded-2xl bg-amber-950/90 border-2 border-[#ffb800] shadow-[0_0_35px_rgba(255,184,0,0.8)] flex flex-col items-center group-hover:scale-110 transition-transform">
                  <span className="text-3xl">🏆</span>
                  <span className="font-display text-[10px] text-[#ffb800] font-bold uppercase tracking-wider mt-1">
                    KABIR AETHER VAULT
                  </span>
                  <span className="font-mono text-[8px] text-amber-200">CLAIM 1000 CP</span>
                </div>
              </div>
            )}

            {/* Bottom Weapon Controls & Ammo */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col sm:flex-row items-center justify-between gap-3">
              {/* Turret Placement & Pack-a-Punch Action Buttons */}
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={handleRepairBase}
                  disabled={aetherEssence < 300}
                  className="px-3 py-2 rounded-xl bg-[#1e2022] hover:bg-[#25282a] border border-cyan-500/40 text-cyan-300 font-mono text-xs flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Wrench className="w-3.5 h-3.5" /> Repair Core (300 ⚗️)
                </button>

                <button
                  onClick={() => handleAddTurret('Missile')}
                  disabled={aetherEssence < 800}
                  className="px-3 py-2 rounded-xl bg-[#1e2022] hover:bg-[#25282a] border border-purple-500/40 text-purple-300 font-mono text-xs flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Cpu className="w-3.5 h-3.5" /> +Missile Turret (800 ⚗️)
                </button>

                <button
                  onClick={handlePackAPunch}
                  disabled={aetherEssence < 1500 || packLevel >= 5}
                  className="px-3 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-purple-600 text-white font-mono text-xs font-bold flex items-center gap-1.5 disabled:opacity-50 shadow-lg"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Pack-a-Punch (Tier {packLevel + 1}) (1500 ⚗️)
                </button>

                <button
                  onClick={handleSpinMysteryBox}
                  disabled={aetherEssence < 950 || mysteryBoxSpinning}
                  className="px-3 py-2 rounded-xl bg-amber-500 text-black font-mono text-xs font-bold flex items-center gap-1.5 disabled:opacity-50 shadow-lg"
                >
                  <Box className="w-3.5 h-3.5" /> {mysteryBoxSpinning ? 'SPINNING...' : 'Mystery Box (950 ⚗️)'}
                </button>
              </div>

              {/* Ammo & Fire Trigger */}
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-[#121414]/90 backdrop-blur-md border border-purple-500/30 text-right font-mono">
                  <span className="font-display text-xs text-purple-300 uppercase block">
                    {mysteryWeaponWon ? mysteryWeaponWon.name : activeWeapon.name} (Tier {packLevel})
                  </span>
                  <div className="text-xl font-bold text-zinc-100">
                    <span>{currentAmmo}</span>
                    <span className="text-xs text-zinc-500">/ {activeWeapon.magCapacity || 30}</span>
                  </div>
                </div>

                <button
                  onClick={handleReload}
                  disabled={isReloading}
                  className="px-4 py-3 rounded-xl bg-[#1e2022] hover:bg-[#25282a] border border-white/20 text-zinc-300 font-mono text-xs uppercase"
                >
                  <RotateCcw className={`w-4 h-4 ${isReloading ? 'animate-spin' : ''}`} />
                </button>

                <button
                  onClick={() => handleShootZombie()}
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-red-600 hover:from-purple-500 hover:to-red-500 text-white font-display text-lg tracking-wider uppercase font-bold shadow-[0_0_30px_rgba(168,85,247,0.5)] active:scale-95 transition-all flex items-center gap-2"
                >
                  <Crosshair className="w-5 h-5" /> FIRE
                </button>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-3 p-3 rounded-xl bg-[#151718] border border-white/10 text-center font-mono text-xs">
            <div>
              <span className="text-zinc-500 uppercase block">Zombies Eliminated</span>
              <span className="font-bold text-base text-zinc-100">{zombiesKilled}</span>
            </div>
            <div>
              <span className="text-zinc-500 uppercase block">Active Turrets</span>
              <span className="font-bold text-base text-cyan-400">{turrets.length}</span>
            </div>
            <div>
              <span className="text-zinc-500 uppercase block">Pack-a-Punch Level</span>
              <span className="font-bold text-base text-purple-400">Tier {packLevel} (x{packLevel} Dmg)</span>
            </div>
          </div>
        </div>
      )}

      {/* Kabir Aether Vault Claim Modal */}
      {showKabirModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-3xl bg-[#161819] border-2 border-[#ffb800] text-center space-y-4 shadow-[0_0_60px_rgba(255,184,0,0.4)] animate-scaleUp">
            <div className="w-16 h-16 rounded-2xl bg-[#ffb800]/20 border border-[#ffb800] mx-auto flex items-center justify-center text-3xl">
              🏆
            </div>
            <div>
              <span className="font-mono text-xs text-[#ffb800] uppercase tracking-widest font-bold block">
                ANCIENT AETHER VAULT
              </span>
              <h2 className="font-display text-2xl text-zinc-100 uppercase mt-1">
                KABIR AETHER CACHE CLAIMED!
              </h2>
            </div>

            <div className="p-4 rounded-xl bg-[#101213] border border-white/10 space-y-2 text-left font-mono text-xs">
              <div className="flex items-center justify-between text-[#ffb800]">
                <span>Free COD Points:</span>
                <span className="font-bold">+1,000 CP</span>
              </div>
              <div className="flex items-center justify-between text-purple-300">
                <span>Aether Essence:</span>
                <span className="font-bold">+5,000 ⚗️</span>
              </div>
              <div className="flex items-center justify-between text-cyan-300">
                <span>Core Repair:</span>
                <span className="font-bold">100% Fully Restored</span>
              </div>
            </div>

            <button
              onClick={() => setShowKabirModal(false)}
              className="w-full py-3 rounded-xl bg-[#ffb800] text-[#121414] font-display text-sm tracking-wider uppercase font-bold"
            >
              RESUME UNDEAD SIEGE
            </button>
          </div>
        </div>
      )}

      {/* Victory / Game Over Modal */}
      {(gameWon || gameOver) && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4">
          <div className="max-w-lg w-full p-6 rounded-3xl bg-[#151718] border-2 border-white/20 text-center space-y-5 shadow-2xl">
            <div className="w-20 h-20 rounded-3xl mx-auto flex items-center justify-center text-4xl shadow-2xl border"
              style={{
                backgroundColor: gameWon ? '#ffb80020' : '#ef444420',
                borderColor: gameWon ? '#ffb800' : '#ef4444'
              }}
            >
              {gameWon ? '🏆' : '💀'}
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-widest font-bold"
                style={{ color: gameWon ? '#ffb800' : '#ef4444' }}
              >
                {gameWon ? '5 NIGHTS SURVIVED // AETHER VICTORY' : 'CORE DESTROYED // SIEGE FAILED'}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-zinc-100 uppercase mt-1">
                {gameWon ? 'SURVIVOR SUPREME!' : 'SIEGE OVER'}
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-[#101213] border border-white/10 font-mono text-xs">
              <div>
                <span className="text-zinc-500 block">Zombies</span>
                <span className="font-bold text-lg text-zinc-100">{zombiesKilled}</span>
              </div>
              <div>
                <span className="text-zinc-500 block">Nights</span>
                <span className="font-bold text-lg text-purple-400">{nightNumber} / 5</span>
              </div>
              <div>
                <span className="text-zinc-500 block">CP Reward</span>
                <span className="font-bold text-lg text-[#ffb800]">{gameWon ? '+1,500 CP' : '+100 CP'}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleStartSiege}
                className="flex-1 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-display text-sm tracking-wider uppercase font-bold"
              >
                PLAY AGAIN
              </button>
              <button
                onClick={() => setInGame(false)}
                className="flex-1 py-3 rounded-xl bg-[#222527] hover:bg-[#2b2f31] text-zinc-200 font-display text-sm tracking-wider uppercase font-bold"
              >
                RETURN TO LOBBY
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
