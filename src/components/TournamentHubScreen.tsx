import React, { useState, useEffect } from 'react';
import { ScreenType, SquadMember } from '../types';
import { soundFx } from '../utils/audio';
import { INITIAL_SQUAD, GAME_IMAGES } from '../data/gameData';
import { Trophy, Clock, Users, Star, Award, CheckCircle2, Shield, ShoppingCart, UserPlus, X, Sparkles, Crosshair, Key } from 'lucide-react';

interface Props {
  setScreen: (screen: ScreenType) => void;
  credits: number;
  setCredits: React.Dispatch<React.SetStateAction<number>>;
  cpPoints?: number;
  setCpPoints?: React.Dispatch<React.SetStateAction<number>>;
  onLaunchTournamentMatch?: () => void;
}

export const TournamentHubScreen: React.FC<Props> = ({
  setScreen,
  credits,
  setCredits,
  cpPoints = 2500,
  setCpPoints,
  onLaunchTournamentMatch
}) => {
  // Live Countdown state (Fri - Sun Tournament)
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    mins: 45,
    secs: 22,
  });

  const [squad, setSquad] = useState<SquadMember[]>(INITIAL_SQUAD);
  const [isRegistered, setIsRegistered] = useState(false);
  const [showSquadModal, setShowSquadModal] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [customRoomCode, setCustomRoomCode] = useState('');
  const [activeRoomMessage, setActiveRoomMessage] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, mins: 59, secs: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRegisterSquad = () => {
    if (isRegistered) {
      soundFx.playClick();
      setShowSquadModal(true);
      return;
    }

    setIsRegistered(true);
    soundFx.playClaimReward();
    if (setCpPoints) {
      setCpPoints(prev => prev + 500);
    }
    setShowSquadModal(true);
  };

  const handleToggleReady = (id: string) => {
    soundFx.playClick();
    setSquad(prev => prev.map(m => m.id === id ? { ...m, ready: !m.ready } : m));
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;
    soundFx.playClick();
    const newMember: SquadMember = {
      id: `s_${Date.now()}`,
      name: newMemberName.trim().toUpperCase(),
      role: 'Assault',
      level: Math.floor(Math.random() * 30) + 20,
      rank: 'MASTER',
      ready: true,
      avatar: '🎖️',
      operatorId: 'killer_bean'
    };
    setSquad(prev => [...prev.slice(0, 4), newMember]);
    setNewMemberName('');
  };

  const handleJoinCustomRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customRoomCode.trim()) return;
    soundFx.playClaimReward();
    setActiveRoomMessage(`CONNECTED TO TOURNAMENT LOBBY [${customRoomCode.toUpperCase()}]. READY FOR 5-MAN DROP!`);
  };

  return (
    <div className="relative w-full min-h-screen pt-20 pb-28 px-4 md:px-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Background Server Room Image */}
      <div className="fixed inset-0 z-[-2]">
        <img
          src={GAME_IMAGES.serverRoom}
          alt="Server Room Backdrop"
          className="w-full h-full object-cover filter brightness-[0.25] blur-[2px]"
        />
        <div className="absolute inset-0 bg-[#121414]/85"></div>
      </div>
      <div className="fixed inset-0 z-[-1] scanlines opacity-40 pointer-events-none"></div>

      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
            <span className="font-mono text-xs text-red-500 font-bold tracking-widest uppercase">
              LIVE WEEKEND EVENT // FRIDAY 00:00 UTC - SUNDAY 23:59 UTC
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl text-zinc-100 uppercase tracking-tight">
            WEEKEND CHAMPIONSHIP: <span className="text-[#ffb800]">WIN FREE CP & REWARDS</span>
          </h1>
          <p className="font-sans text-sm text-zinc-400 max-w-2xl mt-1">
            Compete in 5-in-a-team Battle Royale lobbies across all maps to win <strong className="text-[#ffb800]">10,000 Free CP (COD Points)</strong>, Mythic Godzilla Blasters, and Killer Bean Dual Pistols.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              soundFx.playClaimReward();
              if (onLaunchTournamentMatch) onLaunchTournamentMatch();
              else setScreen('battle_royale');
            }}
            className="px-6 py-3.5 bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-display text-xl uppercase font-bold rounded-lg shadow-[0_0_30px_rgba(255,184,0,0.5)] flex items-center gap-2 active:scale-95 animate-pulse"
          >
            <Crosshair className="w-5 h-5 text-[#121414]" />
            DEPLOY IN TOURNAMENT BR
          </button>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Countdown & Registration Action (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          {/* Countdown Card */}
          <div className="bracket-corners bg-[#1c1c1c]/90 border border-white/15 p-6 md:p-8 backdrop-blur-md rounded-xl shadow-xl">
            <div className="flex items-center justify-center gap-2 font-mono text-xs text-[#ffb800] tracking-widest uppercase mb-6">
              <Clock className="w-4 h-4 text-[#ffb800] animate-spin" />
              TIME REMAINING IN WEEKEND TOURNAMENT
            </div>

            <div className="flex items-center justify-center gap-3 sm:gap-6 text-center">
              <div className="flex flex-col">
                <span className="font-display text-5xl sm:text-7xl text-[#ffb800] leading-none">
                  {String(timeLeft.days).padStart(2, '0')}
                </span>
                <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-widest mt-1">DAYS</span>
              </div>
              <span className="font-display text-4xl text-zinc-600">:</span>
              <div className="flex flex-col">
                <span className="font-display text-5xl sm:text-7xl text-[#ffb800] leading-none">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-widest mt-1">HRS</span>
              </div>
              <span className="font-display text-4xl text-zinc-600">:</span>
              <div className="flex flex-col">
                <span className="font-display text-5xl sm:text-7xl text-[#ffb800] leading-none">
                  {String(timeLeft.mins).padStart(2, '0')}
                </span>
                <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-widest mt-1">MIN</span>
              </div>
              <span className="font-display text-4xl text-zinc-600">:</span>
              <div className="flex flex-col">
                <span className="font-display text-5xl sm:text-7xl text-zinc-300 leading-none">
                  {String(timeLeft.secs).padStart(2, '0')}
                </span>
                <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-widest mt-1">SEC</span>
              </div>
            </div>
          </div>

          {/* Custom Tournament Room Code Creator / Joiner */}
          <div className="bg-[#1c1c1c]/90 border border-white/15 p-6 rounded-xl backdrop-blur-md space-y-3">
            <h3 className="font-display text-xl text-zinc-100 uppercase tracking-wide flex items-center gap-2">
              <Key className="w-5 h-5 text-[#ffb800]" />
              CUSTOM ROOM CODE MATCHMAKING
            </h3>
            <p className="font-mono text-xs text-zinc-400">
              Host or join private Friday-Sunday custom lobbies with friends from any part of the world!
            </p>

            <form onSubmit={handleJoinCustomRoom} className="flex gap-2">
              <input
                type="text"
                placeholder="ENTER ROOM CODE (e.g. ROOM-7741)..."
                value={customRoomCode}
                onChange={e => setCustomRoomCode(e.target.value)}
                className="flex-1 px-4 py-2.5 bg-[#121414] border border-white/20 rounded-lg text-zinc-100 font-mono text-xs tracking-wider focus:outline-none focus:border-[#ffb800]"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-mono text-xs font-bold uppercase rounded-lg transition-colors"
              >
                JOIN ROOM
              </button>
            </form>

            {activeRoomMessage && (
              <div className="p-3 rounded bg-emerald-950/60 border border-emerald-500/50 text-emerald-400 font-mono text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                {activeRoomMessage}
              </div>
            )}
          </div>

          {/* Squad Up Action Card */}
          <div className="bg-[#1c1c1c]/90 border border-white/15 p-6 rounded-xl backdrop-blur-md">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="font-display text-2xl text-zinc-100 uppercase tracking-wide mb-1 flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#ffb800]" />
                  5-Man Squad Registration
                </h3>
                <p className="font-sans text-sm text-zinc-400 max-w-sm">
                  Register your 5-operator team for free to unlock tournament brackets and multiplier XP.
                </p>
              </div>

              <button
                onClick={handleRegisterSquad}
                className={`px-8 py-4 font-display text-xl uppercase font-bold transition-all duration-300 rounded-lg w-full sm:w-auto shadow-lg active:scale-95 flex items-center justify-center gap-2 ${
                  isRegistered
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-[#121414]'
                    : 'bg-[#ffb800] hover:bg-amber-300 text-[#121414] shadow-[0_0_20px_rgba(255,184,0,0.3)]'
                }`}
              >
                {isRegistered ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    SQUAD REGISTERED (5/5)
                  </>
                ) : (
                  'REGISTER SQUAD (FREE)'
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Prizes & Rewards Pool (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          {/* Rewards Pool Card */}
          <div className="bracket-corners bg-[#1c1c1c]/90 border border-white/15 p-6 backdrop-blur-md rounded-xl shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs text-[#ffb800] uppercase tracking-widest">
              <span className="flex items-center gap-2">
                <Star className="w-4 h-4" />
                WEEKEND TOURNAMENT PRIZE POOL
              </span>
              <span className="text-emerald-400 font-bold">10,000 FREE CP + 25,000 CR</span>
            </div>

            <ul className="space-y-3">
              {/* 1st Place */}
              <li className="flex items-center justify-between bg-[#121414]/90 p-4 border-l-4 border-[#ffb800] rounded-r">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded bg-[#ffb800]/20 flex items-center justify-center text-[#ffb800] text-2xl font-bold">
                    🥇
                  </div>
                  <div>
                    <div className="font-display text-xl text-zinc-100 uppercase">1ST PLACE (CHAMPION)</div>
                    <div className="font-mono text-xs text-[#ffb800]">10,000 Free CP + Godzilla Atomic Blaster (Mythic)</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-lg text-[#ffb800] font-bold">10,000 CP</div>
                  <div className="font-mono text-[10px] text-emerald-400">+ Champion Trophy</div>
                </div>
              </li>

              {/* 2nd Place */}
              <li className="flex items-center justify-between bg-[#121414]/70 p-4 border-l-4 border-white/40 rounded-r">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded bg-white/10 flex items-center justify-center text-zinc-300 text-2xl">
                    🥈
                  </div>
                  <div>
                    <div className="font-display text-xl text-zinc-300 uppercase">2ND PLACE</div>
                    <div className="font-mono text-xs text-zinc-300">5,000 Free CP + Killer Bean Dual Gold Pistols</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-lg text-zinc-200 font-bold">5,000 CP</div>
                  <div className="font-mono text-[10px] text-zinc-400">+ 10,000 CR</div>
                </div>
              </li>

              {/* 3rd Place */}
              <li className="flex items-center justify-between bg-[#121414]/50 p-4 border-l-4 border-amber-800 rounded-r">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded bg-amber-900/20 flex items-center justify-center text-amber-500 text-2xl">
                    🥉
                  </div>
                  <div>
                    <div className="font-display text-xl text-zinc-400 uppercase">3RD PLACE</div>
                    <div className="font-mono text-xs text-zinc-400">2,500 Free CP + Goku Saiyan Skin</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-base text-zinc-400 font-bold">2,500 CP</div>
                </div>
              </li>
            </ul>

            <div className="mt-4 pt-3 border-t border-white/10 text-center">
              <button
                onClick={() => {
                  soundFx.playClick();
                  setScreen('store');
                }}
                className="font-mono text-xs text-[#ffb800]/90 hover:text-[#ffb800] tracking-widest uppercase hover:underline flex items-center justify-center gap-1.5 mx-auto"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                EXCHANGE CP POINTS IN BLACK MARKET STORE
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Squad Management Modal */}
      {showSquadModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#1c1c1c] border border-[#ffb800]/50 w-full max-w-lg p-6 rounded-xl shadow-2xl relative">
            <button
              onClick={() => setShowSquadModal(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-100"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-[#ffb800]" />
              <h3 className="font-display text-2xl text-zinc-100 uppercase">5-MAN SQUAD TOURNAMENT ROSTER</h3>
            </div>

            <p className="font-sans text-xs text-zinc-400 mb-6">
              Manage your 5-operator fireteam. Teammates can be invited globally with voice comms enabled.
            </p>

            <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
              {squad.map((member) => (
                <div key={member.id} className="flex items-center justify-between bg-[#121414] p-3 rounded-lg border border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{member.avatar}</span>
                    <div>
                      <div className="font-mono text-sm text-zinc-100 font-bold">{member.name}</div>
                      <div className="font-mono text-xs text-zinc-400">{member.role} • LVL {member.level}</div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleReady(member.id)}
                    className={`px-3 py-1 font-mono text-xs rounded uppercase font-bold transition-colors ${
                      member.ready 
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-500' 
                        : 'bg-zinc-800 text-zinc-400 border border-white/10'
                    }`}
                  >
                    {member.ready ? 'READY' : 'SET READY'}
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddMember} className="flex gap-2">
              <input
                type="text"
                placeholder="INVITE GLOBAL OPERATOR TAG..."
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                className="flex-1 bg-[#121414] border border-white/20 rounded px-3 py-2 font-mono text-xs text-zinc-100 focus:outline-none focus:border-[#ffb800]"
              />
              <button
                type="submit"
                className="bg-[#ffb800] text-[#121414] font-mono text-xs font-bold px-4 py-2 rounded hover:bg-amber-300 uppercase"
              >
                <UserPlus className="w-4 h-4 inline mr-1" /> Add
              </button>
            </form>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => {
                  soundFx.playClick();
                  setShowSquadModal(false);
                }}
                className="bg-[#ffb800] text-[#121414] font-display text-lg px-6 py-2 uppercase font-bold rounded-lg shadow"
              >
                CONFIRM SQUAD & SAVE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
