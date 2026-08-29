import React, { useState } from 'react';
import { ScreenType, Weapon } from '../types';
import { soundFx } from '../utils/audio';
import { GAME_IMAGES } from '../data/gameData';
import { ShoppingCart, Star, Sparkles, Shield, Gift, Zap, Check, Lock, Award } from 'lucide-react';

interface Props {
  setScreen: (screen: ScreenType) => void;
  credits: number;
  setCredits: React.Dispatch<React.SetStateAction<number>>;
  activeWeapon: Weapon;
  setActiveWeapon: React.Dispatch<React.SetStateAction<Weapon>>;
}

export const StoreScreen: React.FC<Props> = ({ setScreen, credits, setCredits, activeWeapon, setActiveWeapon }) => {
  const [purchasedIds, setPurchasedIds] = useState<string[]>([]);
  const [spinResult, setSpinResult] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const bundles = [
    {
      id: 'b_midnight',
      title: 'MIDNIGHT BLACKOUT MYTHIC CRATE',
      price: 1200,
      image: GAME_IMAGES.urbanWarfare,
      tag: 'FEATURED MYTHIC',
      description: 'Includes AR-V7 Shadow Strike skin, Ghost Operator Voicepack, and 3x Mythic Calling Cards.',
      camoReward: 'Midnight Blackout',
    },
    {
      id: 'b_damascus',
      title: 'DAMASCUS TACTICAL VAULT',
      price: 2500,
      image: GAME_IMAGES.assaultRifleBlackout,
      tag: 'LEGENDARY',
      description: 'Unlock prestigious Damascus Steel finish across all primary assault rifles and sniper systems.',
      camoReward: 'Damascus Steel',
    },
    {
      id: 'b_cyber',
      title: 'NEON CYBER RECON DROP',
      price: 800,
      image: GAME_IMAGES.serverRoom,
      tag: 'EPIC',
      description: 'Illuminated high-contrast optic reticles, glowing suppressor muzzle flash, and HUD theme pack.',
      camoReward: 'Neon Cyber',
    },
    {
      id: 'b_gold',
      title: 'ROYAL GOLD MASTERY BUNDLE',
      price: 3000,
      image: GAME_IMAGES.warehouseCases,
      tag: 'SUPREME',
      description: 'Solid 24k gold gilded barrel and receiver plating with customized killfeed broadcast emblem.',
      camoReward: 'Royal Gold',
    },
  ];

  const handlePurchase = (bundle: typeof bundles[0]) => {
    if (purchasedIds.includes(bundle.id)) {
      soundFx.playClick();
      return;
    }

    if (credits < bundle.price) {
      soundFx.playBeep(300);
      alert(`Insufficient Credits! You have ${credits} CR, but this bundle costs ${bundle.price} CR. Earn more in the Shooting Range or Tournaments!`);
      return;
    }

    soundFx.playClaimReward();
    setCredits(c => c - bundle.price);
    setPurchasedIds(p => [...p, bundle.id]);
    setActiveWeapon(w => ({ ...w, camo: bundle.camoReward }));
  };

  const handleLuckyDraw = () => {
    if (isSpinning) return;
    if (credits < 300) {
      soundFx.playBeep(300);
      alert("Lucky Draw costs 300 Credits! Join matches to earn more.");
      return;
    }

    setIsSpinning(true);
    setCredits(c => c - 300);
    soundFx.playReload();

    const rewards = [
      '500 Bonus Credits',
      'Damascus Steel Camo',
      'Ghost Operator Emblem',
      'Tactical Holo Sight',
      '1,000 XP Booster',
      'Royal Gold Finish'
    ];

    setTimeout(() => {
      const won = rewards[Math.floor(Math.random() * rewards.length)];
      setSpinResult(won);
      setIsSpinning(false);
      soundFx.playClaimReward();
      if (won.includes('Credits')) setCredits(c => c + 500);
      if (won.includes('Damascus')) setActiveWeapon(w => ({ ...w, camo: 'Damascus Steel' }));
      if (won.includes('Gold')) setActiveWeapon(w => ({ ...w, camo: 'Royal Gold' }));
    }, 1500);
  };

  return (
    <div className="relative w-full min-h-screen pt-16 pb-28 px-4 md:px-8 max-w-7xl mx-auto space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#ffb800] uppercase mb-1">
            <ShoppingCart className="w-4 h-4" />
            TACTICAL REQUISITION // ARMORY STORE
          </div>
          <h1 className="font-display text-4xl sm:text-5xl text-zinc-100 uppercase tracking-tight">
            TACTICAL <span className="text-[#ffb800]">BLACK MARKET</span>
          </h1>
        </div>

        <div className="bg-[#1c1c1c] border border-[#ffb800]/40 px-5 py-2.5 rounded-lg flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-[#ffb800]" />
          <div>
            <div className="font-mono text-[10px] text-zinc-400">CREDIT BALANCE</div>
            <div className="font-mono text-xl text-[#ffb800] font-bold leading-none">{credits.toLocaleString()} CR</div>
          </div>
        </div>
      </div>

      {/* Lucky Draw / Wheel Section (CODM / FF Style) */}
      <div className="bracket-corners bg-[#1c1c1c]/90 border border-[#ffb800]/40 p-6 md:p-8 rounded-lg backdrop-blur-md shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="chamfer-br-tl bg-red-600 text-white font-mono text-xs font-bold px-3 py-1 uppercase">
            SPECIAL LUCKY ROULETTE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-zinc-100 uppercase mt-2">
            TACTICAL AIRDROP LUCKY DRAW
          </h2>
          <p className="font-sans text-xs sm:text-sm text-zinc-300 max-w-xl mt-1 leading-relaxed">
            Drop 300 Credits to unlock guaranteed Mythic camos, bonus credits, and legendary operator attachments with every spin.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3">
          {spinResult && (
            <div className="font-mono text-xs text-emerald-400 bg-emerald-950/80 border border-emerald-500/50 px-4 py-1.5 rounded animate-bounce">
              WON: {spinResult}!
            </div>
          )}

          <button
            onClick={handleLuckyDraw}
            disabled={isSpinning}
            className="chamfer-btn bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-display text-2xl px-10 py-4 uppercase font-bold transition-all active:scale-95 shadow-[0_0_25px_rgba(255,184,0,0.5)] flex items-center gap-2"
          >
            <Zap className="w-6 h-6" />
            {isSpinning ? 'SPINNING AIRDROP...' : 'DRAW (300 CR)'}
          </button>
        </div>
      </div>

      {/* Bundles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {bundles.map(bundle => {
          const isOwned = purchasedIds.includes(bundle.id);
          return (
            <div
              key={bundle.id}
              className="bracket-card bg-[#1c1c1c]/90 border border-white/15 rounded-lg overflow-hidden flex flex-col backdrop-blur-md hover:border-[#ffb800]/50 transition-all shadow-xl"
            >
              {/* Bundle Header Image */}
              <div className="relative h-48 bg-[#0c0f0f] overflow-hidden">
                <img
                  src={bundle.image}
                  alt={bundle.title}
                  className="w-full h-full object-cover filter brightness-75 hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c1c] via-transparent to-transparent"></div>

                <div className="absolute top-3 left-3 chamfer-br-tl bg-[#ffb800] text-[#121414] font-mono text-[10px] font-bold px-3 py-1 uppercase">
                  {bundle.tag}
                </div>

                <div className="absolute top-3 right-3 font-mono text-xs text-zinc-200 bg-black/70 px-2.5 py-1 rounded">
                  {bundle.price} CR
                </div>
              </div>

              {/* Bundle Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-display text-2xl text-zinc-100 uppercase tracking-tight mb-2">
                    {bundle.title}
                  </h3>
                  <p className="font-sans text-xs text-zinc-400 leading-relaxed">{bundle.description}</p>
                </div>

                <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                  <div className="font-mono text-xs text-[#ffb800]">
                    CAMO: <strong>{bundle.camoReward}</strong>
                  </div>

                  <button
                    onClick={() => handlePurchase(bundle)}
                    className={`px-6 py-2.5 font-display text-lg uppercase font-bold rounded transition-all active:scale-95 ${
                      isOwned
                        ? 'bg-zinc-800 text-zinc-400 cursor-default'
                        : 'bg-[#ffb800] hover:bg-amber-300 text-[#121414] shadow-lg'
                    }`}
                  >
                    {isOwned ? 'OWNED' : `UNLOCK (${bundle.price} CR)`}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
