import React, { useState } from 'react';
import { LevelMilestoneReward, ScreenType, UserProfile } from '../types';
import { LEVEL_REWARDS_300 } from '../data/gameData';
import { soundFx } from '../utils/audio';
import { 
  Trophy, 
  Award, 
  Sparkles, 
  Check, 
  Lock, 
  Gift, 
  ChevronRight, 
  Zap, 
  ShieldCheck,
  Star,
  Coins
} from 'lucide-react';

interface Props {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  setScreen: (screen: ScreenType) => void;
}

type PrestigeDivision = 'BRONZE' | 'SILVER' | 'GOLD' | 'DIAMOND' | 'MASTER' | 'SOVEREIGN';

export const LevelRewardsScreen: React.FC<Props> = ({
  profile,
  setProfile,
  setScreen,
}) => {
  const [selectedDivision, setSelectedDivision] = useState<PrestigeDivision>('BRONZE');
  const [claimToast, setClaimToast] = useState<string>('');

  const playerLevel = profile.level || 1;

  // Filter levels according to selected Prestige Division
  const divisionRanges: Record<PrestigeDivision, { min: number; max: number; label: string; color: string }> = {
    BRONZE: { min: 1, max: 50, label: 'Bronze Recruit (Lv 1-50)', color: '#cd7f32' },
    SILVER: { min: 51, max: 100, label: 'Silver Specialist (Lv 51-100)', color: '#c0c0c0' },
    GOLD: { min: 101, max: 150, label: 'Gold Vanguard (Lv 101-150)', color: '#ffd700' },
    DIAMOND: { min: 151, max: 200, label: 'Diamond Elite (Lv 151-200)', color: '#00e5ff' },
    MASTER: { min: 201, max: 250, label: 'Master Commander (Lv 201-250)', color: '#a855f7' },
    SOVEREIGN: { min: 251, max: 300, label: 'Sovereign Legend (Lv 251-300)', color: '#ef4444' },
  };

  const currentRange = divisionRanges[selectedDivision];
  const visibleRewards = LEVEL_REWARDS_300.filter(
    r => r.level >= currentRange.min && r.level <= currentRange.max
  );

  // Claim All Unlocked Level Milestone Rewards
  const handleClaimAllMilestones = () => {
    soundFx.playVictory();
    const unlocked = LEVEL_REWARDS_300.filter(r => r.level <= playerLevel);
    
    let totalCp = 0;
    let totalCr = 0;

    unlocked.forEach(r => {
      if (r.cpReward) totalCp += r.cpReward;
      if (r.creditsReward) totalCr += r.creditsReward;
    });

    setProfile(p => ({
      ...p,
      cpPoints: p.cpPoints + totalCp,
      credits: p.credits + totalCr,
      levelXP: p.levelXP + unlocked.length * 100
    }));

    setClaimToast(`🎖️ CLAIMED LEVEL REWARDS: +${totalCp} CP & +${totalCr} CR credited!`);
  };

  return (
    <div id="level-progression-hub" className="pt-20 pb-24 px-3 sm:px-6 max-w-7xl mx-auto select-none min-h-screen">
      {/* Top Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-cyan-500/30 bg-gradient-to-r from-[#121920] via-[#151718] to-[#121920] p-6 sm:p-8 shadow-[0_0_50px_rgba(6,182,212,0.15)]">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded bg-cyan-950/90 border border-cyan-500 text-cyan-300 font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5" /> PLAYER PROGRESSION SYSTEM
              </span>
              <span className="px-2.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/50 text-[#ffb800] font-mono text-xs font-bold uppercase">
                LEVEL 1 TO 300
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl text-zinc-100 uppercase tracking-wide">
              PLAYER <span className="text-cyan-400">LEVEL {playerLevel}</span> / 300
            </h1>
            <p className="text-zinc-400 text-sm sm:text-base mt-1 font-sans max-w-2xl">
              Advance your career rank from Level 1 Recruit to Level 300 Sovereign Legend. Unlock iconic guns like <strong className="text-zinc-200">AK117</strong>, <strong className="text-zinc-200">AK47</strong>, <strong className="text-zinc-200">DL Q33</strong>, and over 20,000 CP in milestone payouts.
            </p>

            {/* Level XP Progress Bar */}
            <div className="mt-4 flex items-center gap-3">
              <div className="w-48 sm:w-64 h-3 bg-zinc-800 rounded-full overflow-hidden border border-cyan-500/30">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-400 transition-all duration-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]" 
                  style={{ width: `${(playerLevel / 300) * 100}%` }} 
                />
              </div>
              <span className="font-mono text-xs text-cyan-300 font-bold">{((playerLevel / 300) * 100).toFixed(1)}% Completed</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <button
              onClick={handleClaimAllMilestones}
              className="px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-display text-sm tracking-wider uppercase font-bold transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(6,182,212,0.4)]"
            >
              <Gift className="w-4 h-4" /> Claim All Unlocked Levels
            </button>
          </div>
        </div>

        {claimToast && (
          <div className="mt-4 p-3 rounded-xl bg-black/60 border border-cyan-500/50 font-mono text-xs text-cyan-200 animate-fadeIn">
            {claimToast}
          </div>
        )}
      </div>

      {/* Prestige Division Selector Tabs */}
      <div className="flex items-center gap-2 mt-6 overflow-x-auto pb-2">
        {(Object.keys(divisionRanges) as PrestigeDivision[]).map(div => {
          const info = divisionRanges[div];
          const isSelected = selectedDivision === div;

          return (
            <button
              key={div}
              onClick={() => {
                soundFx.playClick();
                setSelectedDivision(div);
              }}
              className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold uppercase transition-all whitespace-nowrap flex items-center gap-2 border ${
                isSelected
                  ? 'bg-[#1e2022] border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'bg-[#151718] border-white/10 text-zinc-400 hover:text-zinc-200 hover:bg-[#1a1c1d]'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: info.color }} />
              <span>{info.label}</span>
            </button>
          );
        })}
      </div>

      {/* Level Milestones Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleRewards.map(reward => {
          const isReached = reward.level <= playerLevel;
          const isCurrent = reward.level === playerLevel;

          return (
            <div
              key={reward.level}
              className={`p-4 rounded-2xl border transition-all relative overflow-hidden flex items-start justify-between gap-3 ${
                isCurrent
                  ? 'bg-[#152026] border-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.3)] ring-1 ring-cyan-400'
                  : isReached
                  ? 'bg-[#151718] border-white/20'
                  : 'bg-[#111213] border-white/5 opacity-70'
              }`}
            >
              <div className="flex items-start gap-3">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 border border-white/10"
                  style={{ backgroundColor: `${currentRange.color}20` }}
                >
                  {reward.icon}
                </div>

                <div className="text-left space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-cyan-300">
                      LEVEL {reward.level}
                    </span>
                    <span className="font-mono text-[9px] px-1.5 py-0.2 rounded bg-black/50 text-zinc-400 uppercase">
                      {reward.type}
                    </span>
                  </div>

                  <h3 className="font-display text-sm text-zinc-100 uppercase leading-snug">
                    {reward.rewardName}
                  </h3>

                  <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400">
                    {reward.cpReward && (
                      <span className="text-[#ffb800] font-bold">+{reward.cpReward} CP</span>
                    )}
                    {reward.creditsReward && (
                      <span className="text-zinc-300">+{reward.creditsReward} CR</span>
                    )}
                  </div>
                </div>
              </div>

              <div>
                {isReached ? (
                  <span className="px-2 py-0.5 rounded bg-emerald-950/90 border border-emerald-500 text-emerald-300 font-mono text-[9px] font-bold uppercase flex items-center gap-1">
                    <Check className="w-3 h-3" /> UNLOCKED
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-500 font-mono text-[9px] font-bold uppercase flex items-center gap-1">
                    <Lock className="w-3 h-3" /> LOCKED
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
