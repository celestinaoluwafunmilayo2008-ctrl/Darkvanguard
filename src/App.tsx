/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BRMap, Operator, ScreenType, UserProfile, Vehicle, Weapon } from './types';
import { INITIAL_WEAPONS, OPERATORS, VEHICLES_LIST, BR_MAPS, OPERATOR_CLASSES } from './data/gameData';
import { NavigationHeader } from './components/NavigationHeader';
import { MobileBottomNav } from './components/MobileBottomNav';
import { BattleRoyaleLobbyScreen } from './components/BattleRoyaleLobbyScreen';
import { BattleRoyaleMatchScreen } from './components/BattleRoyaleMatchScreen';
import { MultiplayerScreen } from './components/MultiplayerScreen';
import { ZombieSiegeScreen } from './components/ZombieSiegeScreen';
import { TrainingGroundScreen } from './components/TrainingGroundScreen';
import { OperatorClassesScreen } from './components/OperatorClassesScreen';
import { BattlePassScreen } from './components/BattlePassScreen';
import { LevelRewardsScreen } from './components/LevelRewardsScreen';
import { OperatorsHubScreen } from './components/OperatorsHubScreen';
import { VehiclesHubScreen } from './components/VehiclesHubScreen';
import { TournamentHubScreen } from './components/TournamentHubScreen';
import { GlobalDeploymentScreen } from './components/GlobalDeploymentScreen';
import { GunsmithScreen } from './components/GunsmithScreen';
import { ShootingRangeScreen } from './components/ShootingRangeScreen';
import { StoreScreen } from './components/StoreScreen';
import { TacticalOpsScreen } from './components/TacticalOpsScreen';
import { CinematicRevealScreen } from './components/CinematicRevealScreen';
import { EngineStartupScreen } from './components/EngineStartupScreen';
import { NetworkStackScreen } from './components/NetworkStackScreen';
import { ArchitectureScreen } from './components/ArchitectureScreen';
import { MusicPlayerWidget } from './components/MusicPlayerWidget';
import { GlobalChatDrawer } from './components/GlobalChatDrawer';
import { AuthProfileModal } from './components/AuthProfileModal';

const DEFAULT_PROFILE: UserProfile = {
  username: 'GHOST_VIPER',
  clanTag: 'TF141',
  authMethod: 'google',
  region: 'North America (US-East)',
  avatar: '🎖️',
  cpPoints: 2500,
  credits: 4500,
  level: 42,
  tier: 'LEGENDARY',
  matchesWon: 14,
  totalKills: 88,
  kdRatio: 3.45
};

export default function App() {
  // Main Navigation State
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('battle_royale');

  // User Profile & Currency
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('darkvanguard_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return DEFAULT_PROFILE;
  });

  const [credits, setCredits] = useState<number>(profile.credits || 4500);
  const [cpPoints, setCpPoints] = useState<number>(profile.cpPoints || 2500);
  const [level, setLevel] = useState<number>(profile.level || 42);

  // Tactical Loadout & Setup States
  const [selectedOperator, setSelectedOperator] = useState<Operator>(OPERATORS[0]); // Killer Bean default
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle>(VEHICLES_LIST[0]); // Venom GT Supercar default
  const [selectedMap, setSelectedMap] = useState<BRMap>(BR_MAPS[0]); // Isolated Wasteland default
  const [activeWeapon, setActiveWeapon] = useState<Weapon>(INITIAL_WEAPONS[0]);
  const [activeClassId, setActiveClassId] = useState<string>(OPERATOR_CLASSES[0].id); // Igniter default
  const [deploymentMethod, setDeploymentMethod] = useState<'jet' | 'helicopter'>('jet');

  // Modals & Floating Drawers
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Sync profile currency
  useEffect(() => {
    setProfile(prev => ({
      ...prev,
      credits,
      cpPoints,
      level
    }));
  }, [credits, cpPoints, level]);

  const handleLaunchBRMatch = () => {
    setCurrentScreen('battle_royale_match');
  };

  const handleExitMatch = () => {
    setCurrentScreen('battle_royale');
  };

  return (
    <div className="min-h-screen bg-[#121414] text-zinc-100 font-sans selection:bg-[#ffb800] selection:text-[#121414] relative overflow-x-hidden">
      {/* Top Universal Tactical Navigation Header */}
      {currentScreen !== 'battle_royale_match' && (
        <NavigationHeader
          currentScreen={currentScreen}
          setScreen={setCurrentScreen}
          credits={credits}
          cpPoints={cpPoints}
          level={level}
          profile={profile}
          onOpenAuth={() => setIsAuthOpen(true)}
          onToggleChat={() => setIsChatOpen(!isChatOpen)}
          soundEnabled={soundEnabled}
          setSoundEnabled={setSoundEnabled}
        />
      )}

      {/* Main View Router */}
      <main className="w-full relative z-10 transition-opacity duration-300">
        {/* 1. 5-Man Squad Battle Royale Lobby */}
        {(currentScreen === 'battle_royale' || currentScreen === 'home') && (
          <BattleRoyaleLobbyScreen
            profile={profile}
            selectedOperator={selectedOperator}
            selectedVehicle={selectedVehicle}
            selectedMap={selectedMap}
            setSelectedMap={setSelectedMap}
            deploymentMethod={deploymentMethod}
            setDeploymentMethod={setDeploymentMethod}
            onLaunchMatch={handleLaunchBRMatch}
          />
        )}

        {/* 2. Active In-Game Battle Royale Match Simulation */}
        {currentScreen === 'battle_royale_match' && (
          <BattleRoyaleMatchScreen
            profile={profile}
            setProfile={setProfile}
            selectedOperator={selectedOperator}
            selectedVehicle={selectedVehicle}
            selectedMap={selectedMap}
            activeWeapon={activeWeapon}
            deploymentMethod={deploymentMethod}
            setScreen={setCurrentScreen}
            onExitMatch={handleExitMatch}
          />
        )}

        {/* 2b. 5v5 Tactical Multiplayer Screen & Match */}
        {(currentScreen === 'multiplayer' || currentScreen === 'multiplayer_match') && (
          <MultiplayerScreen
            profile={profile}
            setProfile={setProfile}
            activeWeapon={activeWeapon}
            setActiveWeapon={setActiveWeapon}
            selectedOperator={selectedOperator}
            activeClassId={activeClassId}
            setScreen={setCurrentScreen}
          />
        )}

        {/* 2c. Undead Zombie Siege Night Defense */}
        {currentScreen === 'zombie_siege' && (
          <ZombieSiegeScreen
            profile={profile}
            setProfile={setProfile}
            activeWeapon={activeWeapon}
            selectedOperator={selectedOperator}
            setScreen={setCurrentScreen}
          />
        )}

        {/* 2d. Advanced Proving Ground Training Map */}
        {currentScreen === 'training_ground' && (
          <TrainingGroundScreen
            activeWeapon={activeWeapon}
            setActiveWeapon={setActiveWeapon}
            setScreen={setCurrentScreen}
          />
        )}

        {/* 2e. Operator Class Chips Hub (Igniter, Flamethrower, Rewind, Defender, etc.) */}
        {currentScreen === 'operator_classes' && (
          <OperatorClassesScreen
            activeClassId={activeClassId}
            setActiveClassId={setActiveClassId}
            setScreen={setCurrentScreen}
          />
        )}

        {/* 2f. Season Battle Pass (Tiers 1-200) */}
        {currentScreen === 'battlepass' && (
          <BattlePassScreen
            profile={profile}
            setProfile={setProfile}
            setScreen={setCurrentScreen}
          />
        )}

        {/* 2g. Player Career Level Milestones (Level 1-300) */}
        {currentScreen === 'level_rewards' && (
          <LevelRewardsScreen
            profile={profile}
            setProfile={setProfile}
            setScreen={setCurrentScreen}
          />
        )}

        {/* 3. Multiverse Operators Hub (Killer Bean, Goku, Bad Boys, Godzilla, Ghost, DJ Alok) */}
        {currentScreen === 'operators' && (
          <OperatorsHubScreen
            selectedOperator={selectedOperator}
            setSelectedOperator={setSelectedOperator}
            setScreen={setCurrentScreen}
          />
        )}

        {/* 4. Vehicles & Jets Fleet (Supercars, Trucks, Combat Horses, Bikes, Helicopters, Jets) */}
        {currentScreen === 'vehicles' && (
          <VehiclesHubScreen
            selectedVehicle={selectedVehicle}
            setSelectedVehicle={setSelectedVehicle}
            setScreen={setCurrentScreen}
          />
        )}

        {/* 5. Friday to Sunday Weekend Tournament */}
        {currentScreen === 'tournament' && (
          <TournamentHubScreen
            setScreen={setCurrentScreen}
            credits={credits}
            setCredits={setCredits}
            cpPoints={cpPoints}
            setCpPoints={setCpPoints}
            onLaunchTournamentMatch={handleLaunchBRMatch}
          />
        )}

        {/* 6. Gunsmith Loadout Customizer */}
        {currentScreen === 'gunsmith' && (
          <GunsmithScreen
            setScreen={setCurrentScreen}
            activeWeapon={activeWeapon}
            setActiveWeapon={setActiveWeapon}
          />
        )}

        {/* 7. Shooting Range Training Ground */}
        {currentScreen === 'shooting_range' && (
          <ShootingRangeScreen
            setScreen={setCurrentScreen}
            activeWeapon={activeWeapon}
            credits={credits}
            setCredits={setCredits}
            level={level}
            setLevel={setLevel}
          />
        )}

        {/* 8. Black Market Store (CP & Credits) */}
        {currentScreen === 'store' && (
          <StoreScreen
            setScreen={setCurrentScreen}
            credits={credits}
            setCredits={setCredits}
            activeWeapon={activeWeapon}
            setActiveWeapon={setActiveWeapon}
          />
        )}

        {/* 9. Live Events / Ops */}
        {currentScreen === 'live_event' && (
          <TacticalOpsScreen
            setScreen={setCurrentScreen}
            credits={credits}
            setCredits={setCredits}
            level={level}
            setLevel={setLevel}
          />
        )}

        {/* 10. Global Deployment Dashboard */}
        {currentScreen === 'global_deployment' && (
          <GlobalDeploymentScreen setScreen={setCurrentScreen} />
        )}

        {/* 11. Cinematic Reveal */}
        {currentScreen === 'cinematic' && (
          <CinematicRevealScreen setScreen={setCurrentScreen} />
        )}

        {/* 12. Engine & Net Diagnostics */}
        {currentScreen === 'engine' && (
          <EngineStartupScreen setScreen={setCurrentScreen} />
        )}
        {currentScreen === 'network' && (
          <NetworkStackScreen setScreen={setCurrentScreen} />
        )}
        {currentScreen === 'architecture' && (
          <ArchitectureScreen setScreen={setCurrentScreen} />
        )}
      </main>

      {/* Persistent Call of Duty & Free Fire Tactical OST Jukebox */}
      {currentScreen !== 'battle_royale_match' && <MusicPlayerWidget />}

      {/* Global World & 5-Man Squad Voice Comms Drawer */}
      <GlobalChatDrawer
        profile={profile}
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

      {/* Authentication & Preferred Codename Modal */}
      <AuthProfileModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        profile={profile}
        setProfile={setProfile}
      />

      {/* Mobile Bottom Navigation Bar */}
      {currentScreen !== 'battle_royale_match' && (
        <MobileBottomNav
          currentScreen={currentScreen}
          setScreen={setCurrentScreen}
          onToggleChat={() => setIsChatOpen(!isChatOpen)}
        />
      )}
    </div>
  );
}
