import React, { useState, useEffect } from 'react';
import { ScreenType } from '../types';
import { soundFx } from '../utils/audio';
import { GAME_IMAGES } from '../data/gameData';
import { Activity, Radio, Cpu, Network, ArrowRight, ShieldCheck, Gauge, Zap, CheckCircle } from 'lucide-react';

interface Props {
  setScreen: (screen: ScreenType) => void;
}

export const NetworkStackScreen: React.FC<Props> = ({ setScreen }) => {
  const [inTraffic, setInTraffic] = useState(14.2);
  const [outTraffic, setOutTraffic] = useState(8.4);
  const [ping, setPing] = useState(18);
  const [activeStep, setActiveStep] = useState<number>(1);
  const [simulatedPackets, setSimulatedPackets] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setInTraffic(+(12 + Math.random() * 4).toFixed(1));
      setOutTraffic(+(7 + Math.random() * 3).toFixed(1));
      setPing(Math.floor(15 + Math.random() * 6));
      setSimulatedPackets(prev => [...prev.slice(-24), Math.floor(Math.random() * 80) + 20]);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const pipelineSteps = [
    { id: 1, title: 'Input Sample', desc: 'Captures 120Hz touch/keyboard inputs with sub-frame microsecond timestamps.' },
    { id: 2, title: 'Client Prediction', desc: 'Simulates physics locally for zero apparent latency on weapon aiming & movement.' },
    { id: 3, title: 'Server Recon', desc: 'Authoritative server validates kinematics, checks raycasts, and resolves collisions.' },
    { id: 4, title: 'State Correct', desc: 'Smoothly interpolates any prediction divergence via Hermite spline blending.' },
  ];

  return (
    <div className="relative w-full min-h-screen pt-16 pb-28 px-4 md:px-8 max-w-7xl mx-auto space-y-8">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-[-2]">
        <img
          src={GAME_IMAGES.serverRoom}
          alt="Tactical Command Center"
          className="w-full h-full object-cover filter blur-[8px] brightness-[0.25]"
        />
        <div className="absolute inset-0 bg-[#121414]/85"></div>
      </div>
      <div className="fixed inset-0 z-[-1] scanlines opacity-50 pointer-events-none"></div>

      {/* Page Title (Screenshot 7) */}
      <section className="border-b-2 border-[#ffb800]/30 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1 font-mono text-xs text-[#ffb800]">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>DARKVANGUARD // NET_STACK v4.2.0</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl text-zinc-100 uppercase">
            NETWORK_STACK // <span className="text-[#ffb800]">MULTIPLAYER CORE</span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 bg-[#1c1c1c] border border-white/10 rounded font-mono text-xs flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-zinc-400">RTT:</span>
            <span className="text-[#ffb800] font-bold">{ping} ms</span>
          </div>
          <div className="px-3 py-1.5 bg-[#1c1c1c] border border-white/10 rounded font-mono text-xs text-zinc-300">
            TICK: <strong className="text-[#ffb800]">128 Hz</strong>
          </div>
        </div>
      </section>

      {/* 1. SYNCHRONIZATION PIPELINE */}
      <section className="bracket-card bg-[#1c1c1c]/90 border border-white/15 p-6 rounded-lg backdrop-blur-md shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-display text-2xl text-[#ffb800] uppercase tracking-wide flex items-center gap-2">
            <Network className="w-5 h-5" />
            SYNCHRONIZATION PIPELINE
          </h2>
          <span className="font-mono text-xs text-zinc-400">ROLLBACK READY</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pipelineSteps.map((step) => (
            <div
              key={step.id}
              onClick={() => {
                soundFx.playClick();
                setActiveStep(step.id);
              }}
              className={`p-4 rounded border cursor-pointer transition-all ${
                activeStep === step.id
                  ? 'bg-[#121414] border-[#ffb800] border-l-4 border-l-[#ffb800] shadow-[0_0_15px_rgba(255,184,0,0.2)]'
                  : 'bg-[#121414]/60 border-white/10 border-l-2 border-l-zinc-700 hover:border-l-[#ffb800]'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-mono text-xs text-[#ffb800] font-bold">0{step.id} // STAGE</span>
                {activeStep === step.id && <span className="w-2 h-2 rounded-full bg-[#ffb800] animate-pulse"></span>}
              </div>
              <h3 className="font-mono text-sm text-zinc-100 font-bold mb-2 uppercase">{step.title}</h3>
              <p className="font-sans text-xs text-zinc-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. LATENCY MITIGATION & 3. LIVE TRAFFIC */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Latency Mitigation (8 cols) */}
        <section className="lg:col-span-8 bracket-card bg-[#1c1c1c]/90 border border-white/15 p-6 rounded-lg backdrop-blur-md">
          <h2 className="font-display text-2xl text-[#ffb800] uppercase tracking-wide mb-6 flex items-center gap-2">
            <Gauge className="w-5 h-5" />
            LATENCY MITIGATION
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Card 1 */}
            <div className="bg-[#121414] border border-white/10 p-5 rounded relative overflow-hidden group hover:border-[#ffb800]/50 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <Activity className="w-6 h-6 text-zinc-400 group-hover:text-[#ffb800] transition-colors" />
                <div className="w-2 h-2 rounded-full bg-[#ffb800] animate-pulse"></div>
              </div>
              <h3 className="font-mono text-sm text-zinc-100 font-bold uppercase">Lag Comp</h3>
              <p className="font-mono text-xs text-[#ffb800] mt-1">Rewind 200ms</p>
              <p className="font-sans text-[11px] text-zinc-400 mt-2">
                Rolls back historical client positions during raycast hit-scan registration.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#121414] border border-white/10 p-5 rounded relative overflow-hidden group hover:border-[#ffb800]/50 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <Cpu className="w-6 h-6 text-zinc-400 group-hover:text-[#ffb800] transition-colors" />
                <div className="w-2 h-2 rounded-full bg-[#ffb800] animate-pulse"></div>
              </div>
              <h3 className="font-mono text-sm text-zinc-100 font-bold uppercase">Interpolation</h3>
              <p className="font-mono text-xs text-[#ffb800] mt-1">Hermite Spline</p>
              <p className="font-sans text-[11px] text-zinc-400 mt-2">
                Cubic spline curve smoothing avoids visual hitching during entity updates.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#121414] border border-white/10 p-5 rounded relative overflow-hidden group hover:border-[#ffb800]/50 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <Radio className="w-6 h-6 text-zinc-400 group-hover:text-[#ffb800] transition-colors" />
                <div className="w-2 h-2 rounded-full bg-[#ffb800] animate-pulse"></div>
              </div>
              <h3 className="font-mono text-sm text-zinc-100 font-bold uppercase">Snap Buffer</h3>
              <p className="font-mono text-xs text-[#ffb800] mt-1">Jitter 15ms</p>
              <p className="font-sans text-[11px] text-zinc-400 mt-2">
                De-jitter buffer stabilizes packet arrival timing across unstable 4G/5G connections.
              </p>
            </div>
          </div>
        </section>

        {/* Live Traffic Monitor (4 cols) */}
        <section className="lg:col-span-4 bracket-card bg-[#1c1c1c]/90 border border-white/15 p-6 rounded-lg backdrop-blur-md flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-display text-2xl text-[#ffb800] uppercase tracking-wide">TRAFFIC MON</h2>
            <span className="font-mono text-[10px] text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span> ONLINE
            </span>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end border-b border-white/10 pb-2 font-mono">
              <span className="text-zinc-400 text-xs">INBOUND (SERVER → CLIENT)</span>
              <span className="text-zinc-100 font-bold text-lg">{inTraffic} kb/s</span>
            </div>

            <div className="flex justify-between items-end border-b border-white/10 pb-2 font-mono">
              <span className="text-zinc-400 text-xs">OUTBOUND (USER → SERVER)</span>
              <span className="text-zinc-100 font-bold text-lg">{outTraffic} kb/s</span>
            </div>

            {/* Real-time Simulated Wave Graph */}
            <div className="h-16 w-full bg-[#121414] border border-white/10 rounded p-1 flex items-end gap-1">
              {simulatedPackets.map((val, idx) => (
                <div
                  key={idx}
                  className="flex-1 bg-[#ffb800] rounded-t-sm transition-all duration-300"
                  style={{ height: `${val}%`, opacity: 0.3 + (idx / simulatedPackets.length) * 0.7 }}
                />
              ))}
            </div>

            <div className="flex justify-between font-mono text-[10px] text-zinc-500">
              <span>LOSS: 0.00%</span>
              <span>ENCRYPTION: AES-GCM-256</span>
            </div>
          </div>
        </section>
      </div>

      {/* 4. BANDWIDTH OPTIMIZATION */}
      <section className="bracket-card bg-[#1c1c1c]/90 border border-white/15 p-6 rounded-lg backdrop-blur-md">
        <h2 className="font-display text-2xl text-[#ffb800] uppercase tracking-wide mb-6 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          BANDWIDTH OPTIMIZATION
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-4 p-5 border border-white/10 bg-[#121414] rounded">
            <div className="w-10 h-10 rounded bg-[#ffb800]/10 flex items-center justify-center text-[#ffb800] shrink-0">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-mono text-sm text-zinc-100 font-bold mb-1 uppercase">Delta Compression</h3>
              <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                Transmitting only changed entity properties relative to the last acknowledged tick snapshot, reducing overall payload footprint by ~40%.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 border border-white/10 bg-[#121414] rounded">
            <div className="w-10 h-10 rounded bg-[#ffb800]/10 flex items-center justify-center text-[#ffb800] shrink-0">
              <Radio className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-mono text-sm text-zinc-100 font-bold mb-1 uppercase">Interest Management</h3>
              <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                Spatial quadtree partitioning to cull irrelevant entity updates for clients situated outside immediate visual and audio engagement range.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
