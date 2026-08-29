import React, { useState } from 'react';
import { UserProfile } from '../types';
import { soundFx } from '../utils/audio';
import { Shield, Check, Globe, Sparkles, User, Award, Flame, X, Lock } from 'lucide-react';

interface Props {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  isOpen: boolean;
  onClose: () => void;
}

const REGIONS = [
  { id: 'Global', name: 'Global Vanguard Server', flag: '🌐', ping: '18ms' },
  { id: 'NA', name: 'North America (US-East / West)', flag: '🇺🇸', ping: '24ms' },
  { id: 'EU', name: 'Europe (Frankfurt / London)', flag: '🇪🇺', ping: '31ms' },
  { id: 'ASIA', name: 'Asia-Pacific (Tokyo / Seoul)', flag: '🇯🇵', ping: '15ms' },
  { id: 'LATAM', name: 'Latin America (São Paulo)', flag: '🇧🇷', ping: '42ms' },
  { id: 'AFRICA', name: 'Africa (Lagos / Cape Town)', flag: '🇳🇬', ping: '38ms' },
  { id: 'ME', name: 'Middle East (Dubai / Cairo)', flag: '🇦🇪', ping: '29ms' },
];

const AVATARS = ['👑', '🦖', '⚡', '🌴', '🎯', '🥷', '👤', '🤖', '💀', '🔥'];

export const AuthProfileModal: React.FC<Props> = ({ profile, setProfile, isOpen, onClose }) => {
  const [authTab, setAuthTab] = useState<'login' | 'edit_profile' | 'stats'>('login');
  const [usernameInput, setUsernameInput] = useState(profile.username);
  const [clanInput, setClanInput] = useState(profile.clanTag);
  const [selectedRegion, setSelectedRegion] = useState(profile.region);
  const [selectedAvatar, setSelectedAvatar] = useState(profile.avatar);
  const [loginStep, setLoginStep] = useState<'options' | 'google_success' | 'guest_success'>('options');

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playClaimReward();
    setProfile(prev => {
      const updated: UserProfile = {
        ...prev,
        username: usernameInput.trim() || 'VANGUARD_OPERATOR',
        clanTag: clanInput.trim().toUpperCase() || 'TF141',
        region: selectedRegion,
        avatar: selectedAvatar,
        loggedIn: true,
      };
      try {
        localStorage.setItem('vanguard_profile', JSON.stringify(updated));
      } catch (err) {
        console.error(err);
      }
      return updated;
    });
    onClose();
  };

  const handleGoogleLogin = () => {
    soundFx.playClaimReward();
    setLoginStep('google_success');
    setTimeout(() => {
      setProfile(prev => {
        const updated: UserProfile = {
          ...prev,
          username: usernameInput || 'GHOST_PULSE#2026',
          authProvider: 'google',
          loggedIn: true,
          cpPoints: prev.cpPoints + 1000,
        };
        try {
          localStorage.setItem('vanguard_profile', JSON.stringify(updated));
        } catch (err) {
          console.error(err);
        }
        return updated;
      });
      setAuthTab('edit_profile');
    }, 1200);
  };

  const handleGuestLogin = () => {
    soundFx.playClick();
    setLoginStep('guest_success');
    setTimeout(() => {
      setProfile(prev => ({
        ...prev,
        username: 'GUEST_RECON_' + Math.floor(1000 + Math.random() * 9000),
        authProvider: 'guest',
        loggedIn: true,
      }));
      setAuthTab('edit_profile');
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#181a1b] border border-white/15 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.9)] overflow-hidden">
        {/* Header Ribbon */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#121414] border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#ffb800]/15 border border-[#ffb800]/50 flex items-center justify-center text-xl">
              {profile.avatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-xl tracking-wide text-zinc-100 uppercase">
                  [{profile.clanTag}] {profile.username}
                </span>
                <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#ffb800]/20 text-[#ffb800] rounded">
                  {profile.rank}
                </span>
              </div>
              <p className="font-mono text-xs text-zinc-400">
                CODM & FREE FIRE MULTIVERSE ID // {profile.region} SERVER
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-white/10 bg-[#141617] px-6">
          <button
            onClick={() => {
              soundFx.playClick();
              setAuthTab('login');
            }}
            className={`py-3 px-4 font-mono text-xs uppercase font-bold tracking-wider transition-all border-b-2 flex items-center gap-2 ${
              authTab === 'login'
                ? 'border-[#ffb800] text-[#ffb800]'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            Sign In / Server
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setAuthTab('edit_profile');
            }}
            className={`py-3 px-4 font-mono text-xs uppercase font-bold tracking-wider transition-all border-b-2 flex items-center gap-2 ${
              authTab === 'edit_profile'
                ? 'border-[#ffb800] text-[#ffb800]'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            Set Codename & Tag
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setAuthTab('stats');
            }}
            className={`py-3 px-4 font-mono text-xs uppercase font-bold tracking-wider transition-all border-b-2 flex items-center gap-2 ${
              authTab === 'stats'
                ? 'border-[#ffb800] text-[#ffb800]'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            Combat Record & CP
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {authTab === 'login' && (
            <div className="space-y-6">
              <div className="p-4 rounded-lg bg-[#ffb800]/10 border border-[#ffb800]/30 flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-[#ffb800] flex-shrink-0" />
                <p className="text-xs text-zinc-200">
                  <strong className="text-[#ffb800]">Global Tactical Authentication:</strong> Connect your account with Google or Guest access to save your 5-man Battle Royale loadouts, free CP tokens, and tournament leaderboard ranks!
                </p>
              </div>

              {loginStep === 'google_success' ? (
                <div className="p-6 rounded-lg bg-emerald-950/40 border border-emerald-500/50 text-center space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-2xl font-bold">
                    ✓
                  </div>
                  <h4 className="font-display text-lg text-emerald-300">GOOGLE ACCOUNT CONNECTED!</h4>
                  <p className="font-mono text-xs text-emerald-400/80">+1,000 FREE CP BONUS CREDITED TO YOUR ACCOUNT</p>
                </div>
              ) : loginStep === 'guest_success' ? (
                <div className="p-6 rounded-lg bg-amber-950/40 border border-amber-500/50 text-center space-y-2">
                  <h4 className="font-display text-lg text-amber-300">GUEST RECON LOGGED IN</h4>
                  <p className="font-mono text-xs text-zinc-400">Ready to customize codename and deploy</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Google Login Button */}
                  <button
                    onClick={handleGoogleLogin}
                    className="p-4 rounded-lg bg-[#1c1f20] border border-white/10 hover:border-red-500/60 hover:bg-white/5 transition-all text-left group flex flex-col justify-between"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-red-600 text-sm shadow">
                        G
                      </div>
                      <div>
                        <div className="font-bold text-sm text-zinc-100 group-hover:text-red-400 transition-colors">
                          Sign in with Google
                        </div>
                        <div className="text-[10px] font-mono text-zinc-400">Instant cloud sync + 1,000 CP</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded w-fit">
                      RECOMMENDED
                    </span>
                  </button>

                  {/* Guest Login Button */}
                  <button
                    onClick={handleGuestLogin}
                    className="p-4 rounded-lg bg-[#1c1f20] border border-white/10 hover:border-[#ffb800]/60 hover:bg-white/5 transition-all text-left group flex flex-col justify-between"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-[#ffb800]/20 text-[#ffb800] flex items-center justify-center text-sm font-bold border border-[#ffb800]/40">
                        ⚡
                      </div>
                      <div>
                        <div className="font-bold text-sm text-zinc-100 group-hover:text-[#ffb800] transition-colors">
                          Play as Guest
                        </div>
                        <div className="text-[10px] font-mono text-zinc-400">Jump right into combat immediately</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-amber-400 bg-amber-950/50 px-2 py-0.5 rounded w-fit">
                      INSTANT DEPLOY
                    </span>
                  </button>
                </div>
              )}

              {/* Server Region Selector */}
              <div className="space-y-2">
                <label className="font-mono text-xs text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#ffb800]" />
                  Select Active Matchmaking Server Region:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {REGIONS.map(reg => (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedRegion(reg.name);
                      }}
                      className={`p-2.5 rounded-lg border text-left flex items-center justify-between transition-all ${
                        selectedRegion === reg.name
                          ? 'bg-[#ffb800]/15 border-[#ffb800] text-zinc-100'
                          : 'bg-[#141617] border-white/5 text-zinc-400 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{reg.flag}</span>
                        <span className="text-xs font-semibold">{reg.name}</span>
                      </div>
                      <span className="font-mono text-[10px] text-emerald-400 font-bold">
                        {reg.ping}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {authTab === 'edit_profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-5">
              {/* Preferred Codename */}
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-zinc-300 uppercase tracking-wider flex items-center justify-between">
                  <span>Preferred Codename (Like Call of Duty / Free Fire):</span>
                  <span className="text-[#ffb800] text-[10px]">Max 20 chars</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={usernameInput}
                    onChange={e => setUsernameInput(e.target.value)}
                    placeholder="e.g. KILLER_BEAN_007, GOKU_SSJ, GHOST#7741"
                    maxLength={20}
                    className="w-full px-4 py-3 bg-[#121414] border border-white/20 rounded-lg text-zinc-100 font-display text-lg tracking-wider focus:outline-none focus:border-[#ffb800] transition-colors"
                  />
                  <div className="absolute right-3 top-3.5 text-zinc-500 font-mono text-xs">
                    {usernameInput.length}/20
                  </div>
                </div>
              </div>

              {/* Clan Tag */}
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-zinc-300 uppercase tracking-wider">
                  Squad / Clan Tag:
                </label>
                <input
                  type="text"
                  value={clanInput}
                  onChange={e => setClanInput(e.target.value.toUpperCase())}
                  placeholder="e.g. TF141, Z-WAR, SHADOW, BOOYAH"
                  maxLength={6}
                  className="w-full px-4 py-2.5 bg-[#121414] border border-white/20 rounded-lg text-[#ffb800] font-mono font-bold tracking-widest focus:outline-none focus:border-[#ffb800]"
                />
              </div>

              {/* Avatar Selector */}
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-zinc-300 uppercase tracking-wider">
                  Choose Operator Avatar Icon:
                </label>
                <div className="flex flex-wrap gap-2">
                  {AVATARS.map(av => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedAvatar(av);
                      }}
                      className={`w-11 h-11 rounded-lg text-xl flex items-center justify-center transition-all ${
                        selectedAvatar === av
                          ? 'bg-[#ffb800] text-[#121414] scale-110 shadow-[0_0_12px_rgba(255,184,0,0.5)]'
                          : 'bg-[#141617] border border-white/10 hover:border-white/30 text-zinc-300'
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-display text-lg font-bold uppercase tracking-wider rounded-lg transition-all shadow-[0_0_20px_rgba(255,184,0,0.3)] flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  SAVE IDENTITY & JOIN MULTIPLAYER LOBBY
                </button>
              </div>
            </form>
          )}

          {authTab === 'stats' && (
            <div className="space-y-6">
              {/* Currency & Rank Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-[#141617] border border-[#ffb800]/30 rounded-lg text-center">
                  <span className="font-mono text-[10px] text-zinc-400 uppercase">FREE CP (COD POINTS)</span>
                  <div className="font-display text-2xl text-[#ffb800] font-bold mt-1">
                    {profile.cpPoints.toLocaleString()} CP
                  </div>
                </div>

                <div className="p-3 bg-[#141617] border border-white/10 rounded-lg text-center">
                  <span className="font-mono text-[10px] text-zinc-400 uppercase">VANGUARD CREDITS</span>
                  <div className="font-display text-2xl text-emerald-400 font-bold mt-1">
                    {profile.credits.toLocaleString()} CR
                  </div>
                </div>

                <div className="p-3 bg-[#141617] border border-white/10 rounded-lg text-center">
                  <span className="font-mono text-[10px] text-zinc-400 uppercase">K/D RATIO</span>
                  <div className="font-display text-2xl text-red-400 font-bold mt-1">
                    {profile.kdRatio}
                  </div>
                </div>

                <div className="p-3 bg-[#141617] border border-white/10 rounded-lg text-center">
                  <span className="font-mono text-[10px] text-zinc-400 uppercase">MATCHES WON</span>
                  <div className="font-display text-2xl text-cyan-400 font-bold mt-1">
                    {profile.matchesWon}
                  </div>
                </div>
              </div>

              {/* Tournament Milestones */}
              <div className="p-4 bg-[#141617] border border-white/10 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-red-500" />
                    <span className="font-display text-sm uppercase text-zinc-100">
                      Friday - Sunday Battle Royale Championship
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#ffb800] font-bold">TOP 5% GLOBAL</span>
                </div>
                <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-500 to-red-500 rounded-full w-[78%]"></div>
                </div>
                <p className="font-mono text-[11px] text-zinc-400">
                  Current Tournament Points: <strong className="text-zinc-100">4,850 PTS</strong>. Rank #122 in {profile.region}.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
