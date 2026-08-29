import React, { useState } from 'react';
import { ScreenType } from '../types';
import { soundFx } from '../utils/audio';
import { GAME_IMAGES } from '../data/gameData';
import { Code, Terminal, Layers, Box, Cpu, Play, CheckCircle2, ArrowRight, ShieldAlert, Activity, Sparkles } from 'lucide-react';

interface Props {
  setScreen: (screen: ScreenType) => void;
}

export const ArchitectureScreen: React.FC<Props> = ({ setScreen }) => {
  const [activeLoopNode, setActiveLoopNode] = useState<number>(3); // Default to Input & Logic
  const [isSimulatingLoop, setIsSimulatingLoop] = useState(false);

  const triggerLoopSimulation = () => {
    soundFx.playClick();
    setIsSimulatingLoop(true);
    let step = 1;
    const interval = setInterval(() => {
      setActiveLoopNode(step);
      soundFx.playTick();
      step++;
      if (step > 4) {
        clearInterval(interval);
        setIsSimulatingLoop(false);
        soundFx.playClaimReward();
      }
    }, 450);
  };

  return (
    <div className="relative w-full min-h-screen pt-16 pb-28 px-4 md:px-8 max-w-7xl mx-auto space-y-10">
      {/* Background Ambience */}
      <div className="fixed inset-0 tactical-grid opacity-60 pointer-events-none z-[-2]"></div>
      <div className="fixed inset-0 scanlines opacity-40 pointer-events-none z-[-1]"></div>

      {/* Hero Header */}
      <header className="border-l-4 border-[#ffb800] pl-6 relative">
        <div className="font-mono text-xs text-[#ffb800] tracking-widest uppercase mb-1">
          ARCHITECTURE // DOCUMENTATION // C# &amp; UNREAL
        </div>
        <h1 className="font-display text-4xl sm:text-6xl text-zinc-100 uppercase tracking-tight">
          UNITY &amp; UNREAL <span className="text-[#ffb800]">ENGINE CORE</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-zinc-300 max-w-3xl mt-2 leading-relaxed">
          Technical architecture overview for mobile tactical shooter development. Highlighting core networking, input systems, and fundamental scripting pipelines required for high-performance 60/120 FPS deployment.
        </p>
      </header>

      {/* Bento Grid: Namespaces & Controller Architecture */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Essential Namespaces (4 cols) */}
        <div className="lg:col-span-4 bg-[#1c1c1c]/90 border border-white/15 rounded-lg overflow-hidden backdrop-blur-md flex flex-col justify-between">
          <div className="bg-[#121414] border-b border-white/10 p-3 flex items-center justify-between">
            <span className="font-mono text-xs text-[#ffb800] font-bold uppercase tracking-widest">
              SYS.NAMESPACES
            </span>
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-zinc-600"></div>
              <div className="w-2 h-2 rounded-full bg-zinc-600"></div>
              <div className="w-2 h-2 rounded-full bg-[#ffb800] animate-pulse"></div>
            </div>
          </div>

          <div className="p-6 space-y-4 flex-1">
            <p className="font-sans text-xs text-zinc-400">
              Core dependencies injected across all singleton managers and mobile gameplay scripts.
            </p>

            <ul className="space-y-2.5 font-mono text-xs">
              <li 
                onClick={() => soundFx.playClick()}
                className="bg-[#121414] border border-white/10 hover:border-[#ffb800] p-3 rounded flex items-center gap-3 cursor-pointer transition-colors"
              >
                <Layers className="w-4 h-4 text-[#ffb800]" />
                <span className="text-zinc-200">UnityEngine.Networking</span>
              </li>

              <li 
                onClick={() => soundFx.playClick()}
                className="bg-[#121414] border border-white/10 hover:border-[#ffb800] p-3 rounded flex items-center gap-3 cursor-pointer transition-colors"
              >
                <Activity className="w-4 h-4 text-[#ffb800]" />
                <span className="text-zinc-200">Cinemachine.VirtualCamera</span>
              </li>

              <li 
                onClick={() => soundFx.playClick()}
                className="bg-[#121414] border border-white/10 hover:border-[#ffb800] p-3 rounded flex items-center gap-3 cursor-pointer transition-colors"
              >
                <Terminal className="w-4 h-4 text-[#ffb800]" />
                <span className="text-zinc-200">UnityEngine.InputSystem</span>
              </li>

              <li 
                onClick={() => soundFx.playClick()}
                className="bg-[#121414] border border-white/10 hover:border-[#ffb800] p-3 rounded flex items-center gap-3 cursor-pointer transition-colors opacity-70"
              >
                <Cpu className="w-4 h-4 text-zinc-400" />
                <span className="text-zinc-400">Unity.Entities [DOTS/ECS]</span>
              </li>
            </ul>
          </div>

          <div className="p-4 bg-[#121414] border-t border-white/10 text-right">
            <span className="font-mono text-[10px] text-zinc-500">ASSEMBLY: Vanguard.Core.dll</span>
          </div>
        </div>

        {/* Controller Architecture Schematic (8 cols) */}
        <div className="lg:col-span-8 bracket-card bg-[#1c1c1c]/90 border border-white/15 p-1 rounded-lg overflow-hidden backdrop-blur-md relative flex flex-col shadow-2xl">
          <div className="absolute top-3 left-4 z-10 bg-[#ffb800] text-[#121414] font-mono text-xs font-bold px-3 py-1 chamfer-br-tl uppercase">
            ARCH.DIAGRAM // CONTROLLER
          </div>

          <div className="w-full h-full min-h-[320px] bg-[#0c0f0f] relative overflow-hidden flex items-center justify-center p-4 pt-12">
            <img
              src={GAME_IMAGES.controllerSchematic}
              alt="Character Controller Architecture"
              className="w-full h-full object-cover opacity-75 filter contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f0f] via-transparent to-transparent"></div>

            {/* Live Readout Overlay */}
            <div className="absolute bottom-4 left-4 bg-[#121414]/90 border border-white/15 p-3 rounded font-mono text-xs text-[#ffb800] space-y-1 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>STATE: KINEMATIC CONTROLLER</span>
              </div>
              <div className="text-zinc-300">GRAV_MULT: 1.5f | MAX_SPEED: 7.2 m/s</div>
              <div className="text-zinc-400">INTERPOLATION: HERMITE ON</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scripting Pipeline :: PlayerLoop Flowchart */}
      <section className="bg-[#1c1c1c]/90 border border-white/15 p-6 md:p-8 rounded-lg backdrop-blur-md">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 border-b border-white/10 pb-4">
          <div>
            <h2 className="font-display text-3xl text-zinc-100 uppercase tracking-wide flex items-center gap-3">
              <Activity className="w-6 h-6 text-[#ffb800]" />
              SCRIPTING PIPELINE <span className="text-zinc-400 font-light">:: PLAYERLOOP</span>
            </h2>
            <p className="font-sans text-xs text-zinc-400 mt-1">
              Fixed frame execution cycle for deterministic hit-scanning and networked physics.
            </p>
          </div>

          <button
            onClick={triggerLoopSimulation}
            disabled={isSimulatingLoop}
            className="chamfer-btn bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-mono text-xs font-bold px-4 py-2 uppercase flex items-center gap-1.5 active:scale-95"
          >
            <Play className="w-3.5 h-3.5" />
            {isSimulatingLoop ? 'EXECUTING LOOP...' : 'SIMULATE TICK'}
          </button>
        </div>

        {/* 4 Connected Nodes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {/* Node 1: Init */}
          <div
            onClick={() => { soundFx.playClick(); setActiveLoopNode(1); }}
            className={`p-5 rounded-lg border transition-all cursor-pointer relative overflow-hidden ${
              activeLoopNode === 1
                ? 'bg-[#121414] border-[#ffb800] shadow-[0_0_20px_rgba(255,184,0,0.3)]'
                : 'bg-[#121414]/60 border-white/10 hover:border-white/30'
            }`}
          >
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${activeLoopNode === 1 ? 'bg-[#ffb800]' : 'bg-zinc-700'}`}></div>
            <div className="font-mono text-xs text-[#ffb800] font-bold mb-2">01 // INITIALIZATION</div>
            <h3 className="font-display text-xl text-zinc-100 uppercase mb-2">BOOTSTRAP</h3>
            <div className="font-mono text-xs text-zinc-400 space-y-1">
              <div>• Awake()</div>
              <div>• OnEnable()</div>
              <div>• Start()</div>
            </div>
          </div>

          {/* Node 2: Physics */}
          <div
            onClick={() => { soundFx.playClick(); setActiveLoopNode(2); }}
            className={`p-5 rounded-lg border transition-all cursor-pointer relative overflow-hidden ${
              activeLoopNode === 2
                ? 'bg-[#121414] border-[#ffb800] shadow-[0_0_20px_rgba(255,184,0,0.3)]'
                : 'bg-[#121414]/60 border-white/10 hover:border-white/30'
            }`}
          >
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${activeLoopNode === 2 ? 'bg-[#ffb800]' : 'bg-zinc-700'}`}></div>
            <div className="font-mono text-xs text-[#ffb800] font-bold mb-2">02 // PHYSICS</div>
            <h3 className="font-display text-xl text-zinc-100 uppercase mb-2">FIXED STEP</h3>
            <div className="font-mono text-xs text-zinc-400 space-y-1">
              <div>• FixedUpdate()</div>
              <div>• Physics Raycasts</div>
              <div>• OnCollisionEnter()</div>
            </div>
          </div>

          {/* Node 3: Input & Logic */}
          <div
            onClick={() => { soundFx.playClick(); setActiveLoopNode(3); }}
            className={`p-5 rounded-lg border transition-all cursor-pointer relative overflow-hidden ${
              activeLoopNode === 3
                ? 'bg-[#121414] border-[#ffb800] shadow-[0_0_20px_rgba(255,184,0,0.3)]'
                : 'bg-[#121414]/60 border-white/10 hover:border-white/30'
            }`}
          >
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${activeLoopNode === 3 ? 'bg-[#ffb800]' : 'bg-zinc-700'}`}></div>
            <div className="font-mono text-xs text-[#ffb800] font-bold mb-2">03 // INPUT &amp; LOGIC</div>
            <h3 className="font-display text-xl text-[#ffb800] uppercase mb-2">PER-FRAME</h3>
            <div className="font-mono text-xs text-zinc-300 space-y-1">
              <div>• Update()</div>
              <div>• Coroutines &amp; ADS</div>
              <div>• Weapon Recoil Graph</div>
            </div>
          </div>

          {/* Node 4: Rendering */}
          <div
            onClick={() => { soundFx.playClick(); setActiveLoopNode(4); }}
            className={`p-5 rounded-lg border transition-all cursor-pointer relative overflow-hidden ${
              activeLoopNode === 4
                ? 'bg-[#121414] border-[#ffb800] shadow-[0_0_20px_rgba(255,184,0,0.3)]'
                : 'bg-[#121414]/60 border-white/10 hover:border-white/30'
            }`}
          >
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${activeLoopNode === 4 ? 'bg-[#ffb800]' : 'bg-zinc-700'}`}></div>
            <div className="font-mono text-xs text-[#ffb800] font-bold mb-2">04 // CAMERA &amp; UI</div>
            <h3 className="font-display text-xl text-zinc-100 uppercase mb-2">POST-RENDER</h3>
            <div className="font-mono text-xs text-zinc-400 space-y-1">
              <div>• LateUpdate()</div>
              <div>• Camera Post-FX</div>
              <div>• HUD Reticle Draw</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Comparison Table */}
      <section className="bg-[#1c1c1c]/90 border border-white/15 p-6 md:p-8 rounded-lg backdrop-blur-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-display text-2xl text-zinc-100 uppercase tracking-wide">
            INFRASTRUCTURE COMPARISON <span className="text-[#ffb800]">TECH_STACK.CFG</span>
          </h2>
          <span className="font-mono text-xs text-emerald-400">READY FOR PUBLISH</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/20 font-mono text-xs text-zinc-400">
                <th className="py-3 px-4 uppercase">Component</th>
                <th className="py-3 px-4 uppercase text-[#ffb800] bg-[#121414]/50">Unity Target (C#)</th>
                <th className="py-3 px-4 uppercase text-[#ffb800] bg-[#121414]/50">Unreal Engine 5</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr className="hover:bg-white/5">
                <td className="py-3.5 px-4 font-mono font-bold text-zinc-200">Game Engine</td>
                <td className="py-3.5 px-4 text-zinc-300 bg-[#121414]/30">Universal Render Pipeline (URP), 60 FPS mobile build</td>
                <td className="py-3.5 px-4 text-zinc-300 bg-[#121414]/30">Lumen &amp; Nanite, high-fidelity console/PC parity</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="py-3.5 px-4 font-mono font-bold text-zinc-200">Networking</td>
                <td className="py-3.5 px-4 text-zinc-300 bg-[#121414]/30">Photon Fusion / Mirror with client-side rollback</td>
                <td className="py-3.5 px-4 text-zinc-300 bg-[#121414]/30">Native Unreal Replication + Epic Online Services (EOS)</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="py-3.5 px-4 font-mono font-bold text-zinc-200">Backend &amp; DB</td>
                <td className="py-3.5 px-4 text-zinc-300 bg-[#121414]/30" colSpan={2}>
                  PlayFab Matchmaking, AWS GameLift Fleets, Firebase Tournament State
                </td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="py-3.5 px-4 font-mono font-bold text-zinc-200">3D Assets &amp; Rig</td>
                <td className="py-3.5 px-4 text-zinc-300 bg-[#121414]/30" colSpan={2}>
                  Low-poly optimized weapon meshes (under 15k tris), modular attachment sockets, 60fps skeletal anims
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
