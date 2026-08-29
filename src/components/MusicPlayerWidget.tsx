import React, { useState, useEffect } from 'react';
import { TACTICAL_MUSIC_TRACKS } from '../data/gameData';
import { soundFx } from '../utils/audio';
import { Play, Pause, SkipForward, Disc3, Radio } from 'lucide-react';

export const MusicPlayerWidget: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.3);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const currentTrack = TACTICAL_MUSIC_TRACKS[currentTrackIndex];

  useEffect(() => {
    soundFx.setMusicVol(volume);
  }, [volume]);

  const togglePlay = () => {
    soundFx.playClick();
    if (isPlaying) {
      soundFx.stopMusic();
      setIsPlaying(false);
    } else {
      soundFx.startMusic(currentTrack.id);
      setIsPlaying(true);
    }
  };

  const handleNextTrack = () => {
    soundFx.playClick();
    const nextIdx = (currentTrackIndex + 1) % TACTICAL_MUSIC_TRACKS.length;
    setCurrentTrackIndex(nextIdx);
    if (isPlaying) {
      soundFx.startMusic(TACTICAL_MUSIC_TRACKS[nextIdx].id);
    }
  };

  const handleSelectTrack = (idx: number) => {
    soundFx.playClick();
    setCurrentTrackIndex(idx);
    soundFx.startMusic(TACTICAL_MUSIC_TRACKS[idx].id);
    setIsPlaying(true);
  };

  return (
    <div className="fixed bottom-20 right-4 z-40">
      {/* Expanded Tracklist Menu */}
      {isExpanded && (
        <div className="mb-2 p-3 bg-[#181a1b]/95 backdrop-blur-xl border border-white/15 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] w-80 animate-fadeIn space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#ffb800] uppercase">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              CODM & FF TACTICAL OST JUKEBOX
            </div>
            <span className="text-[10px] font-mono text-zinc-400">5 THEMES</span>
          </div>

          <div className="space-y-1.5 max-h-48 overflow-y-auto">
            {TACTICAL_MUSIC_TRACKS.map((trk, idx) => (
              <button
                key={trk.id}
                onClick={() => handleSelectTrack(idx)}
                className={`w-full p-2 rounded-lg text-left transition-all flex items-center justify-between ${
                  currentTrackIndex === idx
                    ? 'bg-[#ffb800]/20 border border-[#ffb800]/60 text-zinc-100'
                    : 'bg-[#121414] hover:bg-white/5 border border-transparent text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <div>
                  <div className="font-display text-xs tracking-wider flex items-center gap-1.5">
                    {currentTrackIndex === idx && isPlaying && (
                      <span className="w-2 h-2 rounded-full bg-[#ffb800] animate-ping"></span>
                    )}
                    {trk.title}
                  </div>
                  <div className="font-mono text-[9px] text-zinc-500">{trk.genre} // {trk.bpm} BPM</div>
                </div>
                <span className="font-mono text-[10px] font-bold text-[#ffb800]">{trk.origin}</span>
              </button>
            ))}
          </div>

          {/* Volume Control */}
          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400 font-mono">
            <span>OST VOL</span>
            <input
              type="range"
              min="0"
              max="0.8"
              step="0.05"
              value={volume}
              onChange={e => setVolume(parseFloat(e.target.value))}
              className="w-36 accent-[#ffb800]"
            />
            <span className="text-[#ffb800] font-bold">{Math.round(volume * 100)}%</span>
          </div>
        </div>
      )}

      {/* Floating Mini Player Pill */}
      <div className="flex items-center gap-2 p-1.5 bg-[#121414]/95 backdrop-blur-xl border border-[#ffb800]/40 hover:border-[#ffb800] rounded-full shadow-[0_0_25px_rgba(0,0,0,0.8)] transition-all">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 px-3 py-1 text-left group"
          title="Click to view full tactical soundtrack list"
        >
          <div className={`w-7 h-7 rounded-full bg-[#ffb800]/15 flex items-center justify-center ${isPlaying ? 'animate-spin' : ''}`}>
            <Disc3 className="w-4 h-4 text-[#ffb800]" />
          </div>
          <div className="hidden sm:flex flex-col max-w-[140px]">
            <span className="font-display text-xs text-zinc-200 truncate group-hover:text-[#ffb800] transition-colors">
              {currentTrack.title}
            </span>
            <span className="font-mono text-[9px] text-[#ffb800]">
              {isPlaying ? 'PLAYING OST ♫' : 'OST PAUSED'}
            </span>
          </div>
        </button>

        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="w-8 h-8 rounded-full bg-[#ffb800] hover:bg-amber-300 text-[#121414] flex items-center justify-center font-bold shadow transition-all active:scale-95"
          title={isPlaying ? 'Pause Tactical Music' : 'Play Tactical Music'}
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
        </button>

        {/* Next Track Button */}
        <button
          onClick={handleNextTrack}
          className="w-7 h-7 rounded-full bg-[#1c1c1c] border border-white/10 hover:border-[#ffb800]/50 text-zinc-300 hover:text-[#ffb800] flex items-center justify-center transition-colors"
          title="Next Theme"
        >
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
