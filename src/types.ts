export type ScreenType = 
  | 'home' 
  | 'battle_royale'
  | 'battle_royale_match'
  | 'multiplayer'
  | 'multiplayer_match'
  | 'zombie_siege'
  | 'training_ground'
  | 'battlepass'
  | 'level_rewards'
  | 'tournament' 
  | 'operators'
  | 'operator_classes'
  | 'vehicles'
  | 'gunsmith' 
  | 'shooting_range' 
  | 'live_event' 
  | 'store'
  | 'network' 
  | 'architecture' 
  | 'cinematic' 
  | 'engine'
  | 'global_deployment';

export interface WeaponStat {
  damage: number;
  fireRate: number;
  accuracy: number;
  mobility: number;
  range: number;
  control: number;
}

export interface Attachment {
  id: string;
  name: string;
  category: 'muzzle' | 'barrel' | 'optic' | 'stock' | 'underbarrel' | 'laser' | 'ammunition' | 'rear_grip' | 'perk';
  description: string;
  statModifiers: Partial<WeaponStat>;
  unlocked: boolean;
}

export type WeaponCategory = 'AR' | 'SMG' | 'SNIPER' | 'SHOTGUN' | 'LAUNCHER' | 'PISTOL' | 'MELEE' | 'MYTHIC_SPECIAL';

export interface Weapon {
  id: string;
  name: string;
  category: WeaponCategory;
  subTitle: string;
  description: string;
  image: string;
  baseStats: WeaponStat;
  camo: string;
  equippedAttachments: Record<string, Attachment | null>;
  tier: 'Legendary' | 'Mythic' | 'Epic' | 'Rare';
  killEffect?: string;
  specialAbility?: string;
  levelUnlock?: number;
  tierUnlock?: number;
  fireSound?: string;
  magCapacity?: number;
  bulletVelocity?: string;
}

export interface Operator {
  id: string;
  name: string;
  title: string;
  faction: string;
  image: string;
  ability: string;
  abilityDesc: string;
  voiceLine: string;
  quoteAudioKey?: string;
  unlocked: boolean;
  tier: 'Mythic' | 'Legendary' | 'Epic';
  origin: 'Killer Bean' | 'Dragon Ball Z' | 'Bad Boys' | 'Godzilla MonsterVerse' | 'Call of Duty' | 'Free Fire';
  specialPerk: string;
  hpBonus: number;
}

export interface OperatorClassChip {
  id: string;
  name: string;
  type: 'Offensive' | 'Defensive' | 'Stealth' | 'Support' | 'Mobility' | 'Heavy Trap';
  icon: string;
  activeAbility: string;
  passiveSkill: string;
  description: string;
  cooldownSec: number;
  color: string;
  voiceLine: string;
  effectType: 'fire' | 'time' | 'shield' | 'grapple' | 'invis' | 'heal' | 'catapult' | 'shock' | 'flamethrower';
}

export interface Vehicle {
  id: string;
  name: string;
  type: 'Supercar' | 'Armored Truck' | 'Combat Horse' | 'Quad Bike' | 'Attack Helicopter' | 'Stealth Jet' | 'Superbike';
  speed: number;
  armor: number;
  handling: number;
  capacity: number;
  weapons: string;
  image: string;
  description: string;
  nitroSpeed?: boolean;
  airDeploy?: boolean;
  terrain?: string;
}

export interface BRMap {
  id: string;
  name: string;
  theme: string;
  size: string;
  players: number;
  weather: string;
  hotspots: string[];
  image: string;
  description: string;
  environmentType: 'CODM Isolated' | 'Free Fire Bermuda' | 'Warzone Verdansk' | 'Godzilla Tokyo' | 'Kame Island';
  kabirVaultSpot: string;
}

export interface KabirTreasure {
  id: string;
  found: boolean;
  locationName: string;
  coordinates: { x: number; y: number };
  clue: string;
  chestRarity: 'MYTHIC_VAULT' | 'ANCIENT_GOLD' | 'AETHER_CACHE';
  reward: {
    mythicWeaponName: string;
    cpReward: number;
    creditsReward: number;
    xpBonus: number;
    armorBoost: string;
  };
}

export interface SquadMember {
  id: string;
  name: string;
  role: 'Leader' | 'Assault' | 'Sniper' | 'Heavy Demolition' | 'Support Medic';
  level: number;
  rank: string;
  ready: boolean;
  avatar: string;
  operatorId: string;
  classChipId?: string;
  isTalking?: boolean;
  voiceLine?: string;
  micActive?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: string;
  tag: string;
  country: string;
  flag: string;
  region: string;
  text: string;
  timestamp: string;
  isVoice?: boolean;
  voiceDuration?: string;
  isSelf?: boolean;
  isSquad?: boolean;
  role?: string;
}

export interface UserProfile {
  id?: string;
  username: string;
  clanTag: string;
  level: number; // 1 to 300
  levelXP: number;
  battlePassTier: number; // 1 to 200
  battlePassXP: number;
  hasPremiumPass: boolean;
  cpPoints: number; // COD Points / Free CP
  credits: number;
  rank?: 'ROOKIE' | 'VETERAN' | 'ELITE' | 'PRO' | 'MASTER' | 'GRANDMASTER' | 'LEGENDARY';
  kdRatio: number;
  matchesWon: number;
  totalKills: number;
  avatar: string;
  region: string;
  authMethod: 'google' | 'guest' | 'standard' | 'vanguard';
  authProvider?: 'google' | 'guest' | 'vanguard';
  tier?: string;
  loggedIn?: boolean;
  activeClassChipId?: string;
  claimedLevelRewards?: number[];
  claimedPassTiers?: number[];
}

export interface Objective {
  id: string;
  title: string;
  current: number;
  target: number;
  reward: string;
  icon: string;
  completed: boolean;
  claimed: boolean;
}

export interface BattlePassItem {
  tier: number; // 1 to 200
  name: string;
  type: 'weapon' | 'operator' | 'credits' | 'cp' | 'crate' | 'calling_card' | 'vehicle' | 'skin';
  image: string;
  isFree: boolean;
  unlocked: boolean;
  claimed: boolean;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';
  amount?: number;
}

export interface LevelMilestoneReward {
  level: number; // 1 to 300
  title: string;
  type: 'weapon' | 'perk' | 'crate' | 'cp' | 'credits' | 'operator' | 'prestige_badge';
  name: string;
  description: string;
  image: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';
  amount?: number;
  prestigeIcon?: string;
}

export interface TacticalMusicTrack {
  id: string;
  title: string;
  origin: 'Call of Duty: MW' | 'Call of Duty: BO' | 'Free Fire' | 'Warzone' | 'Zombie Aether' | 'Victory';
  bpm: number;
  description: string;
  genre: string;
  url?: string;
}

export interface ZombieTurret {
  id: string;
  type: 'Laser' | 'Flame' | 'Missile' | 'Heavy Sentry';
  level: number;
  hp: number;
  maxHp: number;
  damage: number;
  kills: number;
  position: { x: number; y: number };
}
