import React, { useState } from 'react';
import { BattlePassTier, ScreenType, UserProfile } from '../types';
import { BATTLE_PASS_TIERS_200, GAME_IMAGES } from '../data/gameData';
import { soundFx } from '../utils/audio';
import { 
  Crown, 
  Sparkles, 
  Check, 
  Lock, 
  Gift, 
  ChevronRight, 
  ChevronLeft, 
  Zap, 
  ArrowRight,
  ShieldAlert,
  Coins
} from 'lucide-react';

interface Props {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  setScreen: (screen: ScreenType) => void;
}

export const BattlePassScreen: React.FC<Props> = ({
  profile,
  setProfile,
  setScreen,
}) => {
  // Active tier range view: 1-50, 51-100, 101-150, 151-200
  const [activeRange, setActiveRange] = useState<'1-50' | '51-100' | '101-150' | '151-200'>('1-50');
  const [selectedTierDetail, setSelectedTierDetail] = useState<BattlePassTier | null>(null);
  const [claimFeedback, setClaimFeedback] = useState<string>('');

  const currentTier = profile.battlePassTier || 1;
  const isPremium = profile.hasBattlePass;

  // Filter tiers according to active range
  const [startTier, endTier] = activeRange.split('-').map(Number);
  const visibleTiers = BATTLE_PASS_TIERS_200.filter(
    t => t.tier >= startTier && t.tier <= endTier
  );

  // Upgrade to Premium Pass
  const handleUpgradeToPremium = () => {
    if (profile.cpPoints < 2000 && !isPremium) {
      soundFx.playRadioBeep();
      setClaimFeedback('⚠️ Insufficient CP! Win matches or crack Kabir Treasure Vaults to earn CP.');
      return;
    }

    soundFx.playVictory();
    setProfile(p => ({
      ...p,
      hasBattlePass: true,
      cpPoints: isPremium ? p.cpPoints : p.cpPoints - 2000,
      credits: p.credits + 5000,
      levelXP: p.levelXP + 10000
    }));
    setClaimFeedback('🎉 BATTLE PASS PREMIUM UNLOCKED! All 200 Tier rewards now claimable.');
  };

  // Skip +5 Tiers for CP
  const handleSkipTiers = () => {
    if (profile.cpPoints < 500) {
      soundFx.playRadioBeep();
      setClaimFeedback('⚠️ 500 CP required to boost +5 Tiers.');
      return;
    }
    soundFx.playVictory();
    setProfile(p => ({
      ...p,
      cpPoints: p.cpPoints - 500,
      battlePassTier: Math.min(200, p.battlePassTier + 5),
      levelXP: p.levelXP + 5000
    }));
    setClaimFeedback(`⚡ BOOSTER ACTIVATED: Jumped to Tier ${Math.min(200, currentTier + 5)}!`);
  };

  // Claim All Unlocked Tiers
  const handleClaimAll = () => {
    soundFx.playVictory();
    const claimableTiers = BATTLE_PASS_TIERS_200.filter(t => t.tier <= currentTier);
    
    let addedCp = 0;
    let addedCr = 0;

    claimableTiers.forEach(t => {
      if (t.freeReward.cpBonus) addedCp += t.freeReward.cpBonus;
      if (t.freeReward.creditsBonus) addedCr += t.freeReward.creditsBonus;
      if (isPremium) {
        if (t.premiumReward.cpBonus) addedCp += t.premiumReward.cpBonus;
        if (t.premiumReward.creditsBonus) addedCr += t.premiumReward.creditsBonus;
      }
    });

    setProfile(p => ({
      ...p,
      cpPoints: p.cpPoints + addedCp,
      credits: p.credits + addedCr,
      levelXP: p.levelXP + claimableTiers.length * 200
    }));

    setClaimFeedback(`🎁 ALL CLAIMABLE REWARDS SECURED: +${addedCp} CP, +${addedCr} CR added to vault!`);
  };

  return (
    <div id="battle-pass-hub" className="pt-20 pb-24 px-3 sm:px-6 max-w-7xl mx-auto select-none min-h-screen">
      {/* Top Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-amber-500/30 bg-gradient-to-r from-[#1b1915] via-[#151718] to-[#1a1814] p-6 sm:p-8 shadow-[0_0_50px_rgba(255,184,0,0.15)]">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/50 text-[#ffb800] font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5" /> SEASON 9: SHADOW RECKONING
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500 text-emerald-300 font-mono text-xs font-bold uppercase">
                200 TIERS TOTAL
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl text-zinc-100 uppercase tracking-wide">
              BATTLE PASS <span className="text-[#ffb800]">TIER {currentTier}</span> / 200
            </h1>
            <p className="text-zinc-400 text-sm sm:text-base mt-1 font-sans max-w-2xl">
              Progress through all 200 tiers to unlock <strong className="text-zinc-200">Goku Ultra Instinct</strong>, <strong className="text-zinc-200">Godzilla Atomic Cannon</strong>, <strong className="text-zinc-200">AK117 Starry Night</strong>, and over 15,000 Free CP.
            </p>

            {/* Current Tier Progress Bar */}
            <div className="mt-4 flex items-center gap-3">
              <div className="w-48 sm:w-64 h-3 bg-zinc-800 rounded-full overflow-hidden border border-amber-500/30">
                <div 
                  className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all duration-500 shadow-[0_0_10px_rgba(255,184,0,0.5)]" 
                  style={{ width: `${(currentTier / 200) * 100}%` }} 
                />
              </div>
              <span className="font-mono text-xs text-amber-300 font-bold">{((currentTier / 200) * 100).toFixed(1)}% Completed</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <button
              onClick={handleClaimAll}
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display text-xs tracking-wider uppercase font-bold transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
            >
              <Gift className="w-4 h-4" /> Claim All Unlocked
            </button>

            <button
              onClick={handleSkipTiers}
              className="px-4 py-3 rounded-xl bg-[#222527] hover:bg-[#2b2f31] border border-white/10 text-amber-300 font-mono text-xs uppercase flex items-center justify-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5" /> Skip +5 Tiers (500 CP)
            </button>

            {!isPremium ? (
              <button
                onClick={handleUpgradeToPremium}
                className="px-6 py-3 rounded-xl bg-[#ffb800] text-[#121414] font-display text-sm tracking-wider uppercase font-bold hover:bg-amber-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,184,0,0.4)] animate-pulse"
              >
                <Crown className="w-4 h-4" /> UNLOCK PREMIUM (2000 CP)
              </button>
            ) : (
              <div className="px-4 py-3 rounded-xl bg-amber-500/20 border border-amber-400 text-[#ffb800] font-mono text-xs font-bold uppercase flex items-center justify-center gap-1.5">
                <Check className="w-4 h-4" /> PREMIUM PASS ACTIVE
              </div>
            )}
          </div>
        </div>

        {claimFeedback && (
          <div className="mt-4 p-3 rounded-xl bg-black/60 border border-[#ffb800]/50 font-mono text-xs text-amber-200 animate-fadeIn">
            {claimFeedback}
          </div>
        )}
      </div>

      {/* Range Filter Tabs (1-50, 51-100, 101-150, 151-200) */}
      <div className="flex items-center justify-between gap-2 mt-6 overflow-x-auto pb-2">
        <div className="flex items-center gap-2">
          {(['1-50', '51-100', '101-150', '151-200'] as const).map(range => (
            <button
              key={range}
              onClick={() => {
                soundFx.playClick();
                setActiveRange(range);
              }}
              className={`px-4 py-2 rounded-xl font-mono text-xs font-bold uppercase transition-all flex items-center gap-1.5 ${
                activeRange === range
                  ? 'bg-[#ffb800] text-[#121414] shadow-[0_0_15px_rgba(255,184,0,0.3)]'
                  : 'bg-[#151718] border border-white/10 text-zinc-400 hover:text-zinc-200 hover:bg-[#1c1f20]'
              }`}
            >
              <span>Tiers {range}</span>
            </button>
          ))}
        </div>

        <span className="font-mono text-xs text-zinc-400">
          Showing {visibleTiers.length} Tiers
        </span>
      </div>

      {/* 200 Tiers Horizontal Visual Track */}
      <div className="mt-4 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-3">
          {visibleTiers.map(tier => {
            const isUnlocked = tier.tier <= currentTier;
            const isCurrent = tier.tier === currentTier;

            return (
              <div
                key={tier.tier}
                onClick={() => setSelectedTierDetail(tier)}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                  isCurrent
                    ? 'bg-[#221f15] border-[#ffb800] shadow-[0_0_25px_rgba(255,184,0,0.3)] ring-1 ring-[#ffb800]'
                    : isUnlocked
                    ? 'bg-[#151718] border-white/20 hover:border-white/40'
                    : 'bg-[#111213] border-white/5 opacity-75 hover:opacity-100'
                }`}
              >
                {/* Tier Number & Lock Icon */}
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-[11px] font-bold ${isCurrent ? 'text-[#ffb800]' : 'text-zinc-400'}`}>
                    T-{tier.tier}
                  </span>
                  {isUnlocked ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-zinc-600" />
                  )}
                </div>

                {/* Premium Reward Center Icon */}
                <div className="my-3 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-xl bg-black/50 border border-white/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    {tier.premiumReward.icon}
                  </div>
                  <span className="font-display text-[10px] text-zinc-200 uppercase tracking-tight text-center mt-1.5 truncate max-w-full font-bold">
                    {tier.premiumReward.name}
                  </span>
                  <span 
                    className="font-mono text-[8px] uppercase tracking-wider font-semibold"
                    style={{
                      color: tier.premiumReward.tier === 'MYTHIC' ? '#ef4444' : tier.premiumReward.tier === 'LEGENDARY' ? '#ffb800' : '#a855f7'
                    }}
                  >
                    {tier.premiumReward.tier}
                  </span>
                </div>

                {/* Free Reward Bottom Strip */}
                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-zinc-400">
                  <span className="text-cyan-400">FREE:</span>
                  <span className="truncate max-w-[60px]">{tier.freeReward.name}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Tier Inspection Modal */}
      {selectedTierDetail && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-3xl bg-[#161819] border-2 border-[#ffb800] space-y-4 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <span className="font-mono text-xs text-[#ffb800] uppercase font-bold">BATTLE PASS TIER {selectedTierDetail.tier}</span>
                <h3 className="font-display text-xl text-zinc-100 uppercase mt-0.5">REWARD BREAKDOWN</h3>
              </div>
              <button
                onClick={() => setSelectedTierDetail(null)}
                className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 flex items-center justify-center font-mono text-sm"
              >
                ✕
              </button>
            </div>

            {/* Premium Track Item */}
            <div className="p-4 rounded-2xl bg-amber-950/20 border border-[#ffb800]/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#ffb800] uppercase font-bold">👑 PREMIUM PASS TRACK</span>
                <span className="font-mono text-[10px] text-amber-300 font-bold">{selectedTierDetail.premiumReward.tier}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-black/50 border border-[#ffb800]/50 flex items-center justify-center text-2xl">
                  {selectedTierDetail.premiumReward.icon}
                </div>
                <div>
                  <h4 className="font-display text-base text-zinc-100 uppercase">{selectedTierDetail.premiumReward.name}</h4>
                  <span className="font-mono text-xs text-zinc-400">{selectedTierDetail.premiumReward.type}</span>
                </div>
              </div>
            </div>

            {/* Free Track Item */}
            <div className="p-4 rounded-2xl bg-cyan-950/20 border border-cyan-500/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-cyan-400 uppercase font-bold">🎁 FREE TRACK</span>
                <span className="font-mono text-[10px] text-cyan-300 font-bold">{selectedTierDetail.freeReward.tier}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-black/50 border border-cyan-500/50 flex items-center justify-center text-2xl">
                  {selectedTierDetail.freeReward.icon}
                </div>
                <div>
                  <h4 className="font-display text-base text-zinc-100 uppercase">{selectedTierDetail.freeReward.name}</h4>
                  <span className="font-mono text-xs text-zinc-400">{selectedTierDetail.freeReward.type}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedTierDetail(null)}
              className="w-full py-3 rounded-xl bg-[#ffb800] text-[#121414] font-display text-sm tracking-wider uppercase font-bold"
            >
              CLOSE INSPECTOR
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
