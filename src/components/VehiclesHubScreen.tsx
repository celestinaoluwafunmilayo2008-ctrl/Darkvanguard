import React, { useState } from 'react';
import { Vehicle, ScreenType } from '../types';
import { VEHICLES_LIST } from '../data/gameData';
import { soundFx } from '../utils/audio';
import { Gauge, Shield, Zap, Users, Volume2, Crosshair, Sparkles } from 'lucide-react';

interface Props {
  selectedVehicle: Vehicle;
  setSelectedVehicle: React.Dispatch<React.SetStateAction<Vehicle>>;
  setScreen: (screen: ScreenType) => void;
}

export const VehiclesHubScreen: React.FC<Props> = ({
  selectedVehicle,
  setSelectedVehicle,
  setScreen
}) => {
  const [testingSound, setTestingSound] = useState(false);

  const handleTestEngine = (v: Vehicle) => {
    setTestingSound(true);
    if (v.type === 'Supercar') soundFx.playVehicleSound('nitro');
    else if (v.type === 'Attack Helicopter') soundFx.playVehicleSound('heli');
    else if (v.type === 'Combat Horse') soundFx.playVehicleSound('horse');
    else if (v.type === 'Armored Truck') soundFx.playVehicleSound('truck');
    else soundFx.playVehicleSound('nitro');

    setTimeout(() => setTestingSound(false), 800);
  };

  const handleSelect = (v: Vehicle) => {
    soundFx.playClick();
    setSelectedVehicle(v);
    handleTestEngine(v);
  };

  return (
    <div className="pt-20 pb-24 px-4 md:px-8 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#ffb800] uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            LAND, SEA & AIR ASSAULT FLEET
          </div>
          <h1 className="font-display text-4xl md:text-5xl uppercase tracking-tight text-zinc-100">
            TACTICAL VEHICLES & JETS
          </h1>
          <p className="font-sans text-sm text-zinc-400 max-w-2xl mt-1">
            Traverse battle royale maps with <strong className="text-amber-400">Nitro Supercars</strong>, <strong className="text-amber-400">Armored War Trucks</strong>, silent <strong className="text-amber-400">Combat Horses</strong>, <strong className="text-amber-400">Quad Bikes</strong>, and aerial <strong className="text-amber-400">Attack Helicopters & Stealth Jets</strong>.
          </p>
        </div>
      </div>

      {/* Main Vehicle Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Selected Vehicle Visual Inspection Stage (6 Cols) */}
        <div className="lg:col-span-6 bg-[#141617] border border-[#ffb800]/40 rounded-xl overflow-hidden shadow-[0_0_40px_rgba(255,184,0,0.15)]">
          <div className="relative h-80 w-full overflow-hidden bg-black/40">
            <img
              src={selectedVehicle.image}
              alt={selectedVehicle.name}
              className="w-full h-full object-cover filter brightness-95 hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 text-xs font-mono font-bold uppercase rounded bg-[#ffb800] text-[#121414] shadow">
                {selectedVehicle.type}
              </span>
            </div>

            {/* Test Engine Sound Button */}
            <button
              onClick={() => handleTestEngine(selectedVehicle)}
              className="absolute bottom-4 right-4 px-4 py-2 rounded-full bg-[#121414]/90 border border-[#ffb800]/60 hover:border-[#ffb800] text-[#ffb800] shadow-lg transition-all flex items-center gap-2 font-mono text-xs"
            >
              <Volume2 className={`w-4 h-4 ${testingSound ? 'animate-ping' : ''}`} />
              REV ENGINE / NITRO
            </button>
          </div>

          <div className="p-6 space-y-5">
            <div>
              <h2 className="font-display text-3xl uppercase text-zinc-100">
                {selectedVehicle.name}
              </h2>
              <p className="font-sans text-xs text-zinc-400 leading-relaxed mt-1">
                {selectedVehicle.description}
              </p>
            </div>

            {/* Performance Gauges */}
            <div className="grid grid-cols-3 gap-3 p-4 bg-[#181a1b] border border-white/10 rounded-lg">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span className="flex items-center gap-1"><Gauge className="w-3.5 h-3.5 text-[#ffb800]" /> SPEED</span>
                  <span className="text-[#ffb800] font-bold">{selectedVehicle.speed}%</span>
                </div>
                <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden">
                  <div className="h-full bg-[#ffb800] rounded-full" style={{ width: `${selectedVehicle.speed}%` }}></div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-emerald-400" /> ARMOR</span>
                  <span className="text-emerald-400 font-bold">{selectedVehicle.armor}%</span>
                </div>
                <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${selectedVehicle.armor}%` }}></div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span className="flex items-center gap-1"><Zap className="w-3.5 h-3.5 text-cyan-400" /> AGILITY</span>
                  <span className="text-cyan-400 font-bold">{selectedVehicle.handling}%</span>
                </div>
                <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${selectedVehicle.handling}%` }}></div>
                </div>
              </div>
            </div>

            {/* Mounts & Crew Capacity */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 bg-[#181a1b] border border-white/10 rounded-lg">
                <span className="text-zinc-400 block mb-1">CREW CAPACITY:</span>
                <span className="text-zinc-100 font-bold flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#ffb800]" />
                  {selectedVehicle.capacity} Squad Members
                </span>
              </div>

              <div className="p-3 bg-[#181a1b] border border-white/10 rounded-lg">
                <span className="text-zinc-400 block mb-1">OPTIMAL TERRAIN:</span>
                <span className="text-zinc-100 font-bold truncate">
                  {selectedVehicle.terrain || 'All Battlefields'}
                </span>
              </div>
            </div>

            {/* Mounted Armament */}
            <div className="p-3 bg-red-950/20 border border-red-500/30 rounded-lg text-xs space-y-1">
              <div className="font-mono font-bold text-red-400 uppercase">
                MOUNTED WEAPONS & SPECIAL PERKS:
              </div>
              <p className="font-sans text-zinc-300">{selectedVehicle.weapons}</p>
            </div>

            <button
              onClick={() => {
                soundFx.playClaimReward();
                setScreen('battle_royale');
              }}
              className="w-full py-3.5 bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-display text-lg font-bold uppercase tracking-wider rounded-lg shadow-[0_0_25px_rgba(255,184,0,0.3)] transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <Crosshair className="w-5 h-5" />
              DEPLOY WITH THIS VEHICLE
            </button>
          </div>
        </div>

        {/* Right: Fleet Grid (6 Cols) */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {VEHICLES_LIST.map(v => {
            const isSelected = selectedVehicle.id === v.id;
            return (
              <div
                key={v.id}
                onClick={() => handleSelect(v)}
                className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden group ${
                  isSelected
                    ? 'bg-[#1c1f20] border-[#ffb800] shadow-[0_0_20px_rgba(255,184,0,0.2)]'
                    : 'bg-[#141617] border-white/10 hover:border-white/30 hover:bg-[#181a1b]'
                }`}
              >
                <div className="h-32 w-full rounded-lg overflow-hidden border border-white/10 bg-black mb-3 relative">
                  <img
                    src={v.image}
                    alt={v.name}
                    className="w-full h-full object-cover filter brightness-90 group-hover:scale-110 transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 font-mono text-[9px] text-[#ffb800] font-bold">
                    {v.type}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-base uppercase text-zinc-100 truncate">
                    {v.name}
                  </h3>
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                    <span>Speed: <strong className="text-[#ffb800]">{v.speed}%</strong></span>
                    <span>Armor: <strong className="text-emerald-400">{v.armor}%</strong></span>
                    <span>Seats: <strong className="text-cyan-400">{v.capacity}</strong></span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
