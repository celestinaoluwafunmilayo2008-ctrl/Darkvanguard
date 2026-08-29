import React, { useState } from 'react';
import { BRMap, Operator, SquadMember, UserProfile, Vehicle } from '../types';
import { BR_MAPS, INITIAL_SQUAD, OPERATORS, VEHICLES_LIST } from '../data/gameData';
import { soundFx } from '../utils/audio';
import { Users, Crosshair, MapPin, Plane, Radio, Shield, Zap, Sparkles, Volume2 } from 'lucide-react';

interface Props {
  profile: UserProfile;
  selectedOperator: Operator;
  selectedVehicle: Vehicle;
  selectedMap: BRMap;
  setSelectedMap: React.Dispatch<React.SetStateAction<BRMap>>;
  onLaunchMatch: () => void;
  deploymentMethod: 'jet' | 'helicopter';
  setDeploymentMethod: React.Dispatch<React.SetStateAction<'jet' | 'helicopter'>>;
}

export const BattleRoyaleLobbyScreen: React.FC<Props> = ({
  profile,
  selectedOperator,
  selectedVehicle,
  selectedMap,
  setSelectedMap,
  onLaunchMatch,
  deploymentMethod,
  setDeploymentMethod,
}) => {
  const [squad, setSquad] = useState<SquadMember[]>(INITIAL_SQUAD);
  const [isMicMuted, setIsMicMuted] = useState(false);

  const toggleMemberReady = (idx: number) => {
    soundFx.playClick();
    setSquad(prev => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], ready: !copy[idx].ready };
      return copy;
    });
  };

  const handleTestComms = (member: SquadMember) => {
    soundFx.playRadioBeep();
    setSquad(prev => prev.map(m => m.id === member.id ? { ...m, isTalking: true } : m));
    setTimeout(() => {
      setSquad(prev => prev.map(m => m.id === member.id ? { ...m, isTalking: false } : m));
    }, 1500);
  };

  const allReady = squad.every(m => m.ready);

  return (
    <div className="pt-20 pb-24 px-4 md:px-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#ffb800] uppercase tracking-widest">
            <Users className="w-4 h-4" />
            5-MAN SQUAD SQUADRON // BATTLE ROYALE MODE
          </div>
          <h1 className="font-display text-4xl md:text-5xl uppercase tracking-tight text-zinc-100">
            5-IN-A-TEAM WARZONE LOBBY
          </h1>
          <p className="font-sans text-sm text-zinc-400 max-w-2xl mt-1">
            Form your elite 5-player squad with cross-platform voice comms, choose your drop transport (<strong className="text-amber-400">Stealth Jet</strong> or <strong className="text-amber-400">Apache Helicopter</strong>), and drop into authentic CODM & Free Fire maps.
          </p>
        </div>

        {/* Deployment Method Switcher */}
        <div className="flex bg-[#181a1b] p-1 rounded-lg border border-white/10 text-xs font-mono">
          <button
            onClick={() => {
              soundFx.playClick();
              setDeploymentMethod('jet');
            }}
            className={`px-3 py-1.5 rounded uppercase font-bold transition-all flex items-center gap-1.5 ${
              deploymentMethod === 'jet' ? 'bg-[#ffb800] text-[#121414]' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Plane className="w-3.5 h-3.5" />
            Stealth Jet HALO Drop
          </button>
          <button
            onClick={() => {
              soundFx.playClick();
              setDeploymentMethod('helicopter');
            }}
            className={`px-3 py-1.5 rounded uppercase font-bold transition-all flex items-center gap-1.5 ${
              deploymentMethod === 'helicopter' ? 'bg-[#ffb800] text-[#121414]' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Plane className="w-3.5 h-3.5" />
            Apache Helicopter Drop
          </button>
        </div>
      </div>

      {/* 5-Man Squad Slots Display */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-300 font-bold uppercase">
            <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
            SQUAD COMPOSITION (5 / 5 OPERATORS LOCKED)
          </div>
          <button
            onClick={() => {
              soundFx.playClick();
              setIsMicMuted(!isMicMuted);
            }}
            className={`px-3 py-1 rounded font-mono text-xs flex items-center gap-1.5 border transition-all ${
              isMicMuted
                ? 'bg-red-950/50 border-red-500 text-red-400'
                : 'bg-emerald-950/50 border-emerald-500 text-emerald-400'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            {isMicMuted ? 'MIC MUTED' : 'TEAM VOICE ACTIVE (OPEN)'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {squad.map((member, idx) => {
            const isUser = idx === 0;
            const op = OPERATORS.find(o => o.id === member.operatorId) || selectedOperator;
            return (
              <div
                key={member.id}
                className={`p-4 rounded-xl border transition-all relative overflow-hidden flex flex-col justify-between ${
                  member.ready
                    ? 'bg-[#181a1b] border-[#ffb800]/50 shadow-[0_0_20px_rgba(255,184,0,0.1)]'
                    : 'bg-[#141617] border-white/10 opacity-75'
                }`}
              >
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-[#ffb800] font-bold uppercase">
                    SLOT 0{idx + 1} // {member.role}
                  </span>
                  <div className="flex items-center gap-1">
                    {member.isTalking && (
                      <span className="flex items-center gap-0.5">
                        <span className="w-1 h-3 bg-emerald-400 animate-ping"></span>
                        <span className="w-1 h-2 bg-emerald-400 animate-ping delay-75"></span>
                      </span>
                    )}
                    <span className={`w-2 h-2 rounded-full ${member.ready ? 'bg-emerald-400' : 'bg-amber-500 animate-pulse'}`}></span>
                  </div>
                </div>

                {/* Avatar & Operator */}
                <div className="text-center my-3 space-y-1">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-amber-500/20 to-red-500/20 border border-[#ffb800]/40 flex items-center justify-center text-3xl shadow">
                    {isUser ? profile.avatar : member.avatar}
                  </div>
                  <h3 className="font-display text-base uppercase text-zinc-100 truncate">
                    {isUser ? `[${profile.clanTag}] ${profile.username}` : member.name}
                  </h3>
                  <div className="font-mono text-[10px] text-[#ffb800] font-semibold">
                    {isUser ? selectedOperator.name : op.name}
                  </div>
                  <div className="font-mono text-[9px] text-zinc-400">
                    LVL {member.level} • {member.rank}
                  </div>
                </div>

                {/* Comms & Ready Action */}
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <button
                    onClick={() => handleTestComms(member)}
                    className="w-full py-1 bg-[#121414] hover:bg-white/5 border border-white/10 rounded font-mono text-[10px] text-zinc-300 flex items-center justify-center gap-1 transition-colors"
                  >
                    <Radio className="w-3 h-3 text-[#ffb800]" />
                    Radio Ping Voice
                  </button>

                  <button
                    onClick={() => toggleMemberReady(idx)}
                    className={`w-full py-1.5 rounded font-mono text-xs font-bold uppercase transition-all ${
                      member.ready
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                        : 'bg-zinc-700 hover:bg-zinc-600 text-zinc-300'
                    }`}
                  >
                    {member.ready ? '✓ SQUAD READY' : 'NOT READY'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Map & Destination Selection Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-2xl uppercase text-zinc-100 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#ffb800]" />
              SELECT BATTLE ROYALE MAP
            </h3>
            <p className="font-mono text-xs text-zinc-400">
              Featuring authentic environments from CODM, Free Fire, Warzone, and Multiverse Arenas
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {BR_MAPS.map(mapItem => {
            const isSelected = selectedMap.id === mapItem.id;
            return (
              <div
                key={mapItem.id}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedMap(mapItem);
                }}
                className={`rounded-xl border overflow-hidden transition-all cursor-pointer group ${
                  isSelected
                    ? 'bg-[#1c1f20] border-[#ffb800] ring-2 ring-[#ffb800]/50 shadow-[0_0_25px_rgba(255,184,0,0.3)]'
                    : 'bg-[#141617] border-white/10 hover:border-white/30'
                }`}
              >
                <div className="h-28 w-full overflow-hidden relative bg-black">
                  <img
                    src={mapItem.image}
                    alt={mapItem.name}
                    className="w-full h-full object-cover filter brightness-90 group-hover:scale-110 transition-transform duration-500"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 font-mono text-[8px] text-[#ffb800] font-bold">
                    {mapItem.environmentType}
                  </span>
                  <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 font-mono text-[9px] text-emerald-400">
                    {mapItem.players} PLAYERS
                  </span>
                </div>

                <div className="p-3 space-y-1">
                  <h4 className="font-display text-base uppercase text-zinc-100 truncate">
                    {mapItem.name}
                  </h4>
                  <p className="font-mono text-[10px] text-zinc-400 truncate">
                    {mapItem.theme}
                  </p>
                  <div className="font-mono text-[9px] text-amber-300/80 truncate">
                    Hotspots: {mapItem.hotspots.slice(0, 2).join(', ')}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Match Launch Command Bar */}
      <div className="p-6 bg-gradient-to-r from-[#141617] via-[#1c1f20] to-[#141617] border border-[#ffb800]/50 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_40px_rgba(255,184,0,0.2)]">
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center gap-2 justify-center md:justify-start font-mono text-xs text-[#ffb800]">
            <Sparkles className="w-4 h-4" />
            READY FOR DEPLOYMENT // SERVER: {profile.region}
          </div>
          <div className="font-display text-2xl uppercase text-zinc-100">
            {selectedMap.name} • {deploymentMethod === 'jet' ? 'F-22 STEALTH JET' : 'APACHE HELICOPTER'} DROP
          </div>
          <div className="font-mono text-xs text-zinc-400">
            Assault Vehicle: <strong className="text-zinc-200">{selectedVehicle.name}</strong> • Operator: <strong className="text-[#ffb800]">{selectedOperator.name}</strong>
          </div>
        </div>

        <button
          onClick={() => {
            soundFx.playSkydiveWind();
            onLaunchMatch();
          }}
          className="w-full md:w-auto px-10 py-4 bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-display text-2xl font-bold uppercase tracking-wider rounded-lg shadow-[0_0_30px_rgba(255,184,0,0.5)] transition-all flex items-center justify-center gap-3 active:scale-95 animate-pulse"
        >
          <Crosshair className="w-6 h-6 text-[#121414]" />
          START 5-MAN BATTLE ROYALE
        </button>
      </div>
    </div>
  );
};
