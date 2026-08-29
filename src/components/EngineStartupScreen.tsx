import React, { useState, useEffect } from 'react';
import { ScreenType } from '../types';
import { soundFx } from '../utils/audio';
import { GAME_IMAGES } from '../data/gameData';
import { Terminal, Cpu, ShieldCheck, Database, RefreshCw, Activity, CheckCircle, Wifi, Play } from 'lucide-react';

interface Props {
  setScreen: (screen: ScreenType) => void;
}

export const EngineStartupScreen: React.FC<Props> = ({ setScreen }) => {
  const [engineProgress, setEngineProgress] = useState(64);
  const [assetProgress, setAssetProgress] = useState(90);
  const [socketProgress, setSocketProgress] = useState(45);
  const [cloudProgress, setCloudProgress] = useState(15);
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    '[KERNEL] Vanguard Core v4.2.0 initialized',
    '[NETWORK] Direct UDP socket handshake established on port 3000',
    '[SHADER] Compiling 248 tactical shaders for mobile target',
    '[PHYSICS] Kinematic ragdoll and hit registration loaded',
    '[AUTH] Token signature verified by Vanguard Master Server'
  ]);

  // Run real-time diagnostic cycle
  const runDiagnostics = () => {
    soundFx.playClick();
    setIsDiagnosticRunning(true);
    setEngineProgress(10);
    setAssetProgress(30);
    setSocketProgress(10);
    setCloudProgress(5);

    const interval = setInterval(() => {
      setEngineProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDiagnosticRunning(false);
          soundFx.playClaimReward();
          setLogs(l => [...l, '[SYS_COMPLETE] All tactical subsystems 100% operational. LZ Ready!']);
          return 100;
        }
        soundFx.playTick();
        return prev + 5;
      });

      setAssetProgress(p => Math.min(100, p + 8));
      setSocketProgress(p => Math.min(100, p + 7));
      setCloudProgress(p => Math.min(100, p + 9));
    }, 120);
  };

  return (
    <div className="relative w-full min-h-screen pt-16 pb-28 px-4 md:px-8 max-w-5xl mx-auto flex flex-col items-center justify-center">
      {/* Gritty Industrial Background Image */}
      <div className="fixed inset-0 z-[-2]">
        <img
          src={GAME_IMAGES.warehouseCases}
          alt="Tactical Command Center"
          className="w-full h-full object-cover filter blur-[10px] brightness-[0.25]"
        />
        <div className="absolute inset-0 bg-[#121414]/80"></div>
      </div>
      <div className="fixed inset-0 z-[-1] scanlines opacity-40 pointer-events-none"></div>

      {/* Header / Identity */}
      <div className="text-center space-y-2 mb-8 mt-4">
        <h1 className="font-display text-4xl sm:text-6xl text-[#ffb800] tracking-tighter drop-shadow-[0_0_15px_rgba(255,184,0,0.5)] uppercase">
          DARKVANGUARD
        </h1>
        <p className="font-mono text-xs text-zinc-400 flex items-center justify-center gap-2 uppercase tracking-widest">
          <Terminal className="w-4 h-4 text-[#ffb800]" />
          INITIATING COMBAT DEPLOYMENT SEQUENCE
        </p>
      </div>

      {/* Central Circular Progress Ring (Screenshot 3 & 5) */}
      <div className="relative w-56 h-56 sm:w-64 sm:h-64 mb-10 flex items-center justify-center">
        <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Background track */}
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="4"
          />
          {/* Active progress */}
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="#ffb800"
            strokeWidth="5"
            strokeDasharray="276.46"
            strokeDashoffset={276.46 - (276.46 * engineProgress) / 100}
            strokeLinecap="round"
            className="transition-all duration-300 ease-out"
          />
        </svg>

        {/* Inner Readout */}
        <div className="text-center flex flex-col items-center z-10">
          <span className="font-display text-5xl sm:text-6xl text-[#ffb800] leading-none drop-shadow-[0_0_10px_rgba(255,184,0,0.6)]">
            {engineProgress}%
          </span>
          <span className="font-mono text-xs text-zinc-400 mt-2 tracking-widest uppercase font-bold">
            ENGINE_STARTUP
          </span>
          <span className="font-mono text-[10px] text-emerald-400 mt-1">
            {engineProgress === 100 ? 'READY FOR COMBAT' : 'COMPILING ASSETS'}
          </span>
        </div>

        {/* Targeting HUD Brackets */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#ffb800] pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#ffb800] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#ffb800] pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#ffb800] pointer-events-none"></div>
      </div>

      {/* Sub-process Modules (Bento Grid) */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {/* Process 1: ASSET_REGISTRY */}
        <div className="bracket-card bg-[#1c1c1c]/80 backdrop-blur-md border border-white/10 p-4 relative overflow-hidden rounded">
          <div className="flex justify-between items-center mb-3">
            <span className="font-mono text-xs text-zinc-200 uppercase font-bold">ASSET_REGISTRY</span>
            <span className="font-mono text-xs text-[#ffb800] font-bold animate-pulse">{assetProgress}%</span>
          </div>

          <div className="h-2 bg-[#121414] w-full rounded-sm overflow-hidden flex gap-0.5 p-0.5 border border-white/10 mb-2">
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className={`h-full flex-1 transition-colors ${
                  i < Math.floor(assetProgress / 10) ? 'bg-[#ffb800]' : 'bg-zinc-800'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1 font-mono text-[10px] text-zinc-400">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span className="uppercase">LOADED (2,410 MESHES)</span>
          </div>
        </div>

        {/* Process 2: SECURE_SOCKET */}
        <div className="bracket-card bg-[#1c1c1c]/80 backdrop-blur-md border border-white/10 p-4 relative overflow-hidden rounded">
          <div className="flex justify-between items-center mb-3">
            <span className="font-mono text-xs text-zinc-200 uppercase font-bold">SECURE_SOCKET</span>
            <span className="font-mono text-xs text-[#ffb800] font-bold">{socketProgress}%</span>
          </div>

          <div className="h-2 bg-[#121414] w-full rounded-sm overflow-hidden flex gap-0.5 p-0.5 border border-white/10 mb-2">
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className={`h-full flex-1 transition-colors ${
                  i < Math.floor(socketProgress / 10) ? 'bg-[#ffb800]' : 'bg-zinc-800'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1 font-mono text-[10px] text-amber-400">
            <RefreshCw className={`w-3.5 h-3.5 ${isDiagnosticRunning ? 'animate-spin' : ''}`} />
            <span className="uppercase">ESTABLISHING 128-TICK</span>
          </div>
        </div>

        {/* Process 3: CLOUD_STATE */}
        <div className="bracket-card bg-[#1c1c1c]/80 backdrop-blur-md border border-white/10 p-4 relative overflow-hidden rounded">
          <div className="flex justify-between items-center mb-3">
            <span className="font-mono text-xs text-zinc-200 uppercase font-bold">CLOUD_STATE</span>
            <span className="font-mono text-xs text-[#ffb800] font-bold">{cloudProgress}%</span>
          </div>

          <div className="h-2 bg-[#121414] w-full rounded-sm overflow-hidden flex gap-0.5 p-0.5 border border-white/10 mb-2">
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className={`h-full flex-1 transition-colors ${
                  i < Math.floor(cloudProgress / 10) ? 'bg-[#ffb800]' : 'bg-zinc-800'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1 font-mono text-[10px] text-zinc-400">
            <Database className="w-3.5 h-3.5 text-zinc-400" />
            <span className="uppercase">{cloudProgress === 100 ? 'SYNCHRONIZED' : 'QUEUED'}</span>
          </div>
        </div>
      </div>

      {/* Terminal Real-Time Console Output */}
      <div className="w-full bg-[#121414] border border-white/10 rounded-lg p-4 font-mono text-xs text-zinc-300 space-y-1 mb-8 shadow-inner">
        <div className="text-[10px] text-[#ffb800] uppercase tracking-widest border-b border-white/10 pb-1 mb-2 flex justify-between items-center">
          <span>// REAL-TIME ENGINE KERNEL LOG</span>
          <span className="animate-pulse">● LIVE</span>
        </div>
        {logs.slice(-4).map((log, idx) => (
          <div key={idx} className="text-zinc-400 flex items-start gap-2">
            <span className="text-[#ffb800]">&gt;</span>
            <span>{log}</span>
          </div>
        ))}
      </div>

      {/* Action Triggers */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={runDiagnostics}
          disabled={isDiagnosticRunning}
          className="chamfer-btn bg-[#ffb800] text-[#121414] font-display text-xl px-8 py-3 uppercase font-bold hover:bg-amber-300 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,184,0,0.3)] flex items-center gap-2"
        >
          <Activity className="w-5 h-5" />
          {isDiagnosticRunning ? 'CALIBRATING...' : 'RUN BENCHMARK'}
        </button>

        <button
          onClick={() => {
            soundFx.playClick();
            setScreen('shooting_range');
          }}
          className="chamfer-btn bg-[#1c1c1c] text-zinc-200 border border-white/20 font-mono text-sm px-6 py-3 uppercase hover:bg-zinc-800 transition-colors flex items-center gap-2"
        >
          <Play className="w-4 h-4 text-[#ffb800]" />
          Launch Combat Range
        </button>
      </div>

      {/* Verified Status Banner */}
      <div className="mt-8 px-6 py-2 border border-[#ffb800]/50 bg-[#ffb800]/10 rounded font-mono text-xs text-[#ffb800] flex items-center gap-2 shadow-[0_0_15px_rgba(255,184,0,0.15)]">
        <span className="w-2.5 h-2.5 bg-[#ffb800] rounded-full animate-pulse"></span>
        <span className="font-bold tracking-wider">SYS_AUTH: VERIFIED // SECURE TUNNEL ACTIVE</span>
      </div>
    </div>
  );
};
