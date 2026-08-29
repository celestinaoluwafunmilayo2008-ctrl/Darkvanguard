import React, { useState, useEffect } from 'react';
import { ChatMessage, UserProfile } from '../types';
import { GLOBAL_CHAT_SEED } from '../data/gameData';
import { soundFx } from '../utils/audio';
import { MessageSquare, Mic, Send, Volume2, Users, Radio, X } from 'lucide-react';

interface Props {
  profile: UserProfile;
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_CALLOUTS = [
  '🎯 Enemy squad spotted north 340!',
  '🛡️ Need armor plates & medkits!',
  '🚁 Dropping Apache Helicopter airdrop!',
  '🏎️ Get in the Supercar! Zone collapsing!',
  '💥 Use your Ultimate Ability now!',
  '🏆 Booyah! We got this victory!'
];

export const GlobalChatDrawer: React.FC<Props> = ({ profile, isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>(GLOBAL_CHAT_SEED);
  const [inputText, setInputText] = useState('');
  const [activeTab, setActiveTab] = useState<'world' | 'squad' | 'voice_log'>('world');
  const [isMicRecording, setIsMicRecording] = useState(false);

  // Simulate global incoming chat messages periodically
  useEffect(() => {
    const internationalSenders = [
      { sender: 'Manila_Sniper', flag: '🇵🇭', tag: 'PH', country: 'Philippines', region: 'Asia-Pacific', text: 'Killer Bean dual guns carried our squad to 1st place in Bermuda!' },
      { sender: 'Berlin_Recon', flag: '🇩🇪', tag: 'DE', country: 'Germany', region: 'Europe', text: 'Titan War Rig truck took 3 rocket hits and still made it into the safe circle!' },
      { sender: 'Nairobi_Viper', flag: '🇰🇪', tag: 'KE', country: 'Kenya', region: 'Africa', text: 'Who wants to squad up for Friday tournament? 10,000 CP reward is insane!' },
      { sender: 'Toronto_Ghost', flag: '🇨🇦', tag: 'CA', country: 'Canada', region: 'North America', text: 'Godzilla Atomic Blaster vaporized the enemy helicopter mid-air 🔥' }
    ];

    const timer = setInterval(() => {
      const randomSender = internationalSenders[Math.floor(Math.random() * internationalSenders.length)];
      const newMsg: ChatMessage = {
        id: 'c_' + Date.now(),
        sender: randomSender.sender,
        tag: randomSender.tag,
        country: randomSender.country,
        flag: randomSender.flag,
        region: randomSender.region,
        text: randomSender.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        role: 'Assault'
      };
      setMessages(prev => [...prev.slice(-30), newMsg]);
    }, 12000);

    return () => clearInterval(timer);
  }, []);

  if (!isOpen) return null;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    soundFx.playClick();

    const newMsg: ChatMessage = {
      id: 'c_user_' + Date.now(),
      sender: profile.username,
      tag: profile.clanTag,
      country: profile.region,
      flag: '👑',
      region: profile.region,
      text: inputText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      isSelf: true,
      isSquad: activeTab === 'squad'
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText('');
  };

  const handleQuickCallout = (callout: string) => {
    soundFx.playRadioBeep();
    const newMsg: ChatMessage = {
      id: 'c_callout_' + Date.now(),
      sender: profile.username,
      tag: profile.clanTag,
      country: profile.region,
      flag: '📻',
      region: profile.region,
      text: callout,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      isSelf: true,
      isSquad: true
    };
    setMessages(prev => [...prev, newMsg]);
  };

  const handleSimulateVoice = () => {
    soundFx.playRadioBeep();
    setIsMicRecording(true);
    setTimeout(() => {
      setIsMicRecording(false);
      const newMsg: ChatMessage = {
        id: 'c_voice_' + Date.now(),
        sender: profile.username,
        tag: profile.clanTag,
        country: profile.region,
        flag: '🎙️',
        region: profile.region,
        text: 'Voice Transmission (Encrypted Squad Radio)',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        isVoice: true,
        voiceDuration: '0:03',
        isSelf: true,
        isSquad: true
      };
      setMessages(prev => [...prev, newMsg]);
    }, 1500);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-[#141617]/95 backdrop-blur-2xl border-l border-white/15 shadow-[0_0_60px_rgba(0,0,0,0.9)] flex flex-col animate-slideLeft">
      {/* Header */}
      <div className="p-4 bg-[#121414] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-[#ffb800]/15 border border-[#ffb800]/50 flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-[#ffb800]" />
          </div>
          <div>
            <h3 className="font-display text-lg text-zinc-100 uppercase tracking-wider">
              GLOBAL COMMS
            </h3>
            <p className="font-mono text-[10px] text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              14,892 PLAYERS ONLINE WORLDWIDE
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            soundFx.playClick();
            onClose();
          }}
          className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 bg-[#181a1b] text-xs font-mono">
        <button
          onClick={() => {
            soundFx.playClick();
            setActiveTab('world');
          }}
          className={`flex-1 py-2.5 flex items-center justify-center gap-1.5 font-bold uppercase transition-all ${
            activeTab === 'world'
              ? 'text-[#ffb800] border-b-2 border-[#ffb800] bg-[#ffb800]/10'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Radio className="w-3.5 h-3.5" />
          World Chat
        </button>

        <button
          onClick={() => {
            soundFx.playClick();
            setActiveTab('squad');
          }}
          className={`flex-1 py-2.5 flex items-center justify-center gap-1.5 font-bold uppercase transition-all ${
            activeTab === 'squad'
              ? 'text-[#ffb800] border-b-2 border-[#ffb800] bg-[#ffb800]/10'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          5-Man Squad
        </button>
      </div>

      {/* Squad Voice Waveform Banner */}
      <div className="p-2.5 bg-[#121414] border-b border-white/10 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span className="font-mono text-[10px] text-zinc-300">
            SQUAD VOICE COMMS: <strong className="text-[#ffb800]">OPEN MIC (5/5)</strong>
          </span>
        </div>
        <div className="flex items-center gap-1 h-3">
          <span className="w-1 h-full bg-[#ffb800] animate-pulse"></span>
          <span className="w-1 h-2 bg-[#ffb800] animate-pulse delay-75"></span>
          <span className="w-1 h-4 bg-[#ffb800] animate-pulse delay-150"></span>
          <span className="w-1 h-2 bg-[#ffb800] animate-pulse delay-100"></span>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`p-2.5 rounded-lg border text-xs space-y-1 ${
              msg.isSelf
                ? 'bg-[#ffb800]/10 border-[#ffb800]/40 ml-4'
                : 'bg-[#181a1b] border-white/5 mr-4'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-mono">
              <div className="flex items-center gap-1.5">
                <span>{msg.flag}</span>
                <span className="font-bold text-zinc-200">
                  [{msg.tag}] {msg.sender}
                </span>
                {msg.role && (
                  <span className="text-zinc-400 bg-white/5 px-1 rounded text-[9px]">
                    {msg.role}
                  </span>
                )}
              </div>
              <span className="text-zinc-500">{msg.timestamp}</span>
            </div>

            {msg.isVoice ? (
              <div className="flex items-center gap-2 p-1.5 bg-[#121414] rounded border border-white/10 mt-1">
                <button
                  onClick={() => soundFx.playRadioBeep()}
                  className="w-6 h-6 rounded-full bg-[#ffb800] text-[#121414] flex items-center justify-center font-bold"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
                <div className="flex-1 flex items-center gap-0.5 h-2">
                  <span className="w-1 h-full bg-[#ffb800] rounded"></span>
                  <span className="w-1 h-2/3 bg-[#ffb800] rounded"></span>
                  <span className="w-1 h-full bg-[#ffb800] rounded"></span>
                  <span className="w-1 h-1/2 bg-[#ffb800] rounded"></span>
                  <span className="w-1 h-4/5 bg-[#ffb800] rounded"></span>
                </div>
                <span className="font-mono text-[9px] text-zinc-400">{msg.voiceDuration}</span>
              </div>
            ) : (
              <p className="text-zinc-300 font-sans leading-relaxed break-words">{msg.text}</p>
            )}
          </div>
        ))}
      </div>

      {/* Quick Tactical Callout Buttons */}
      <div className="px-3 py-2 bg-[#121414] border-t border-white/10 overflow-x-auto flex gap-1.5 no-scrollbar">
        {QUICK_CALLOUTS.map((callout, idx) => (
          <button
            key={idx}
            onClick={() => handleQuickCallout(callout)}
            className="px-2.5 py-1 bg-[#1c1c1c] border border-white/10 hover:border-[#ffb800]/50 hover:bg-[#ffb800]/10 rounded font-mono text-[10px] text-zinc-300 whitespace-nowrap transition-colors"
          >
            {callout}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSendMessage} className="p-3 bg-[#181a1b] border-t border-white/10 flex items-center gap-2">
        <button
          type="button"
          onClick={handleSimulateVoice}
          className={`p-2.5 rounded-lg border transition-all ${
            isMicRecording
              ? 'bg-red-600 border-red-400 text-white animate-ping'
              : 'bg-[#121414] border-white/10 text-zinc-400 hover:text-[#ffb800]'
          }`}
          title="Push to transmit voice radio message"
        >
          <Mic className="w-4 h-4" />
        </button>

        <input
          type="text"
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          placeholder={`Message ${activeTab === 'world' ? 'Global Channel' : '5-Man Squad'}...`}
          className="flex-1 px-3 py-2 bg-[#121414] border border-white/15 rounded-lg text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-[#ffb800]"
        />

        <button
          type="submit"
          className="p-2.5 rounded-lg bg-[#ffb800] hover:bg-amber-300 text-[#121414] font-bold shadow transition-all active:scale-95"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
