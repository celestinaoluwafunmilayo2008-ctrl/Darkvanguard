import { 
  Weapon, 
  Attachment, 
  Operator, 
  OperatorClassChip,
  SquadMember, 
  Objective, 
  BattlePassItem, 
  LevelMilestoneReward,
  Vehicle, 
  BRMap, 
  TacticalMusicTrack, 
  ChatMessage,
  KabirTreasure 
} from '../types';

export const GAME_IMAGES = {
  heroBattlefield: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
  urbanWarfare: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
  assaultRifleBlackout: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=800&q=80',
  tacticalHelicopter: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80',
  stealthJet: 'https://images.unsplash.com/photo-1517976487541-c167d4f40cf1?auto=format&fit=crop&w=800&q=80',
  supercar: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80',
  armoredTruck: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
  combatHorse: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=800&q=80',
  quadBike: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80',
  superbike: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
  godzillaTokyo: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
  kameIsland: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
  bermudaMap: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
  isolatedMap: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
  verdanskMap: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=800&q=80',
  zombieSiege: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
  trainingRange: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
  nuketown: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
  crashMap: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
  standoffMap: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
  kabirTreasureVault: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
};

export const ATTACHMENTS_POOL: Attachment[] = [
  // Muzzle
  { id: 'm1', name: 'Monolithic Suppressor', category: 'muzzle', description: 'Sound suppression and +15% damage range.', statModifiers: { range: 15, control: 5, mobility: -8 }, unlocked: true },
  { id: 'm2', name: 'MIP Light Flash Guard', category: 'muzzle', description: 'Hides muzzle flash, increases hip-fire bullet spread density.', statModifiers: { accuracy: 8, control: 4 }, unlocked: true },
  { id: 'm3', name: 'RTC Compensator', category: 'muzzle', description: 'Heavy recoil reduction at cost of aim down sight speed.', statModifiers: { control: 18, mobility: -10 }, unlocked: true },

  // Barrel
  { id: 'b1', name: 'MIP Extended Light Barrel', category: 'barrel', description: 'Extended barrel for bullet velocity and long distance lethality.', statModifiers: { range: 20, damage: 5, mobility: -12 }, unlocked: true },
  { id: 'b2', name: 'OWC Marksman', category: 'barrel', description: 'Heavy tactical barrel maximizing precision and weapon stability.', statModifiers: { accuracy: 22, control: 15, mobility: -15 }, unlocked: true },
  { id: 'b3', name: 'YKM Combat Short', category: 'barrel', description: 'Lightweight sprint barrel for ultra-fast ADS and aggressive CQB.', statModifiers: { mobility: 24, range: -10, control: -8 }, unlocked: true },

  // Optic
  { id: 'o1', name: 'Red Dot Sight 6', category: 'optic', description: 'Clean tactical reflex reticle with minimal sight obstruction.', statModifiers: { accuracy: 6, mobility: -2 }, unlocked: true },
  { id: 'o2', name: 'Tactical Scope 3x', category: 'optic', description: 'Medium magnification thermal-ready scope.', statModifiers: { range: 12, accuracy: 10, mobility: -8 }, unlocked: true },
  { id: 'o3', name: 'Classic Holographic Sight', category: 'optic', description: 'Target acquisition holographic framing.', statModifiers: { accuracy: 8, mobility: -4 }, unlocked: true },

  // Stock
  { id: 's1', name: 'No Stock', category: 'stock', description: 'Stripped skeleton frame for maximum movement speed.', statModifiers: { mobility: 30, control: -16, accuracy: -8 }, unlocked: true },
  { id: 's2', name: 'YKM Light Stock', category: 'stock', description: 'Balanced polymer stock for ADS movement speed.', statModifiers: { mobility: 14, control: -4 }, unlocked: true },
  { id: 's3', name: 'RTC Steady Stock', category: 'stock', description: 'Heavy padded stock for hit flinch reduction.', statModifiers: { control: 20, accuracy: 12, mobility: -14 }, unlocked: true },

  // Laser
  { id: 'l1', name: 'OWC Laser - Tactical', category: 'laser', description: 'Visible green beam dramatically decreasing ADS time and spread.', statModifiers: { accuracy: 15, mobility: 12 }, unlocked: true },
  { id: 'l2', name: 'MIP Laser 5mW', category: 'laser', description: 'High power hip fire laser with instant sprint-to-fire speed.', statModifiers: { mobility: 18, accuracy: 8 }, unlocked: true },

  // Underbarrel
  { id: 'u1', name: 'Operator Foregrip', category: 'underbarrel', description: 'Vertical stabilization grip for continuous fire control.', statModifiers: { control: 22, mobility: -8 }, unlocked: true },
  { id: 'u2', name: 'Strike Foregrip', category: 'underbarrel', description: 'Hybrid tactical grip optimizing vertical and horizontal sway.', statModifiers: { control: 14, accuracy: 10, mobility: -5 }, unlocked: true },
  { id: 'u3', name: 'Merc Foregrip', category: 'underbarrel', description: 'CQB assault grip enhancing hip-fire spread.', statModifiers: { control: 12, accuracy: 12, mobility: -6 }, unlocked: true },

  // Ammunition
  { id: 'a1', name: '50-Round Extended Mag', category: 'ammunition', description: 'High capacity drum magazine for multi-target elimination.', statModifiers: { fireRate: 4, mobility: -12, control: -5 }, unlocked: true },
  { id: 'a2', name: 'Subsonic 30-Round Fast Reload', category: 'ammunition', description: 'Suppressed rounds leaving no bullet tracers on enemy radar.', statModifiers: { mobility: 10, range: -4, damage: 4 }, unlocked: true },
  { id: 'a3', name: 'Armor Piercing OTM Rounds', category: 'ammunition', description: 'High-caliber heavy penetration rounds boosting body multiplier.', statModifiers: { damage: 16, control: -8 }, unlocked: true },

  // Rear Grip
  { id: 'r1', name: 'Granulated Grip Tape', category: 'rear_grip', description: 'Textured rubberized grip for aim stability.', statModifiers: { accuracy: 16, control: 6 }, unlocked: true },
  { id: 'r2', name: 'Stippled Grip Tape', category: 'rear_grip', description: 'Aggressive grip tape maximizing sprint-to-fire response.', statModifiers: { mobility: 16, accuracy: -6 }, unlocked: true },

  // Perk
  { id: 'p1', name: 'Sleight of Hand', category: 'perk', description: 'Ultra-fast tactical reload speed.', statModifiers: { mobility: 8, fireRate: 6 }, unlocked: true },
  { id: 'p2', name: 'FMJ (Full Metal Jacket)', category: 'perk', description: 'Maximum surface penetration through cover.', statModifiers: { damage: 10, range: 6 }, unlocked: true },
  { id: 'p3', name: 'Disable', category: 'perk', description: 'Hitting enemy legs slows their sprint speed.', statModifiers: { control: 12 }, unlocked: true },
];

export const ALL_WEAPONS: Weapon[] = [
  // ===================== ASSAULT RIFLES (AR) =====================
  {
    id: 'ak117_starry',
    name: 'AK117 - STARRY NIGHT',
    category: 'AR',
    subTitle: 'High Fire Rate 5.45mm Rapid Assault Rifle',
    description: 'CODM favorite high-rate-of-fire assault rifle with celestial blue muzzle flash, laser accuracy, and insane mid-range DPS.',
    image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 79, fireRate: 88, accuracy: 72, mobility: 75, range: 64, control: 70 },
    camo: 'Starry Constellation Mythic',
    tier: 'Mythic',
    levelUnlock: 1,
    tierUnlock: 1,
    killEffect: 'Supernova Black Hole implosion with galaxy spiral',
    specialAbility: 'Rapid Fire Trigger increases RPM by 10% after 3 consecutive hits',
    magCapacity: 48,
    equippedAttachments: {
      muzzle: ATTACHMENTS_POOL[0],
      barrel: ATTACHMENTS_POOL[3],
      optic: ATTACHMENTS_POOL[6],
      stock: ATTACHMENTS_POOL[10],
      ammunition: ATTACHMENTS_POOL[16]
    }
  },
  {
    id: 'ak47_wrath_gold',
    name: 'AK47 - WRATH GOLD & BLACK',
    category: 'AR',
    subTitle: 'Heavy 7.62x39mm Devastating Stopping Power',
    description: 'The legendary Kalashnikov in 24-Karat gold with dragon engraving. Unrivaled headshot damage multiplier across long ranges.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 88, fireRate: 58, accuracy: 69, mobility: 68, range: 78, control: 62 },
    camo: 'Wrath Black & Gold',
    tier: 'Legendary',
    levelUnlock: 15,
    tierUnlock: 10,
    killEffect: 'Golden Dragon Flame incinerating the fallen foe',
    specialAbility: 'Grux Combo Barrel reduces horizontal recoil by 35%',
    magCapacity: 40,
    equippedAttachments: {}
  },
  {
    id: 'm4_court_jester',
    name: 'M4 - COURT JESTER',
    category: 'AR',
    subTitle: 'Ultra-Stable 5.56mm Standard Issue Carbine',
    description: 'Zero recoil laser beam with animated neon jester aesthetics. Perfect for beginner to tournament level precision tracking.',
    image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 74, fireRate: 76, accuracy: 84, mobility: 78, range: 68, control: 86 },
    camo: 'Court Jester Mythic',
    tier: 'Legendary',
    levelUnlock: 5,
    tierUnlock: 5,
    killEffect: 'Neon Confetti & Laughing Skull hologram',
    specialAbility: 'Tactical Marksman barrel eliminates initial kick',
    magCapacity: 50,
    equippedAttachments: {}
  },
  {
    id: 'grau_vandal',
    name: 'GRAU 5.56 - VANDAL VOID',
    category: 'AR',
    subTitle: 'Lightweight Versatile Multi-Range Rifle',
    description: 'High mobility assault rifle with cleanest iron sights in Call of Duty history. Dominates mid-range engagements effortlessly.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 78, fireRate: 80, accuracy: 80, mobility: 82, range: 72, control: 80 },
    camo: 'Void Purple Dark Matter',
    tier: 'Legendary',
    levelUnlock: 35,
    tierUnlock: 25,
    killEffect: 'Dark Matter disintegration vortex',
    specialAbility: 'Archangel Barrel gives 100% clean reflex iron sight',
    magCapacity: 60,
    equippedAttachments: {}
  },
  {
    id: 'drh_wicked_claw',
    name: 'DR-H - WICKED CLAW',
    category: 'AR',
    subTitle: 'Heavy Caliber 7.62 OTM Lethal Rifle',
    description: 'With specialized OTM ammunition, the DR-H achieves a devastating 3-shot kill anywhere on the upper torso.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 90, fireRate: 64, accuracy: 70, mobility: 70, range: 74, control: 66 },
    camo: 'Wicked Demon Bone',
    tier: 'Legendary',
    levelUnlock: 45,
    tierUnlock: 35,
    killEffect: 'Chains of Hades pulling target underground',
    specialAbility: 'OTM 30-round mag guarantees upper-chest 38 base damage',
    magCapacity: 30,
    equippedAttachments: {}
  },
  {
    id: 'kilo141_demonsong',
    name: 'KILO 141 - DEMONSONG',
    category: 'AR',
    subTitle: 'Heavy Metal Melodic Assault Weapon',
    description: 'Mythic rifle forged with demonic guitar riffs and blood-red magma glow. Exceptional sustained damage at long distances.',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 82, fireRate: 75, accuracy: 82, mobility: 73, range: 80, control: 78 },
    camo: 'Demonsong Crimson Mythic',
    tier: 'Mythic',
    levelUnlock: 60,
    tierUnlock: 50,
    killEffect: 'Hellfire guitar solo with magma eruptions',
    specialAbility: '100-round drum mag transforms rifle into mobile LMG',
    magCapacity: 100,
    equippedAttachments: {}
  },
  {
    id: 'as_val_double_edge',
    name: 'AS VAL - DOUBLE EDGE',
    category: 'AR',
    subTitle: 'Integrally Suppressed 9x39mm Armor Piercer',
    description: 'Silent assassin weapon with native integral suppressor and lightning fast rate of fire. Shreds enemies in close quarter ambushes.',
    image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 84, fireRate: 92, accuracy: 66, mobility: 86, range: 60, control: 58 },
    camo: 'Double Edge Damascus',
    tier: 'Epic',
    levelUnlock: 25,
    tierUnlock: 20,
    killEffect: 'Subsonic vapor trail and silent collapse',
    specialAbility: 'Integrated suppressor keeps player off radar at all times',
    magCapacity: 35,
    equippedAttachments: {}
  },

  // ===================== LAUNCHERS (HEAVY EXPLOSIVE) =====================
  {
    id: 'smrs_heavy',
    name: 'SMRS HEAVY ROCKET LAUNCHER',
    category: 'LAUNCHER',
    subTitle: 'Single-Tube 84mm High-Explosive Rocket',
    description: 'CODM unguided rocket launcher. Deals catastrophic blast damage that obliterates enemy squads and fortifications in one shot.',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 100, fireRate: 15, accuracy: 65, mobility: 40, range: 90, control: 30 },
    camo: 'Hazard Toxic Green',
    tier: 'Epic',
    levelUnlock: 12,
    tierUnlock: 15,
    killEffect: 'Thermobaric shockwave with debris blast',
    specialAbility: 'Destroys enemy scorestreaks and vehicles in 1 hit',
    magCapacity: 1,
    equippedAttachments: {}
  },
  {
    id: 'fhj18_lockon',
    name: 'FHJ-18 DUAL LOCK-ON MISSILE',
    category: 'LAUNCHER',
    subTitle: 'Thermal Tracking Anti-Air & Anti-Vehicle System',
    description: 'Locks onto helicopters, stealth jets, VTOLs, and enemy supercars with smart fire-and-forget heatseeking missiles.',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 96, fireRate: 20, accuracy: 95, mobility: 45, range: 98, control: 80 },
    camo: 'Titanium Cyberpunk',
    tier: 'Legendary',
    levelUnlock: 30,
    tierUnlock: 30,
    killEffect: 'Smart EMP detonation disabling enemy electronics',
    specialAbility: 'Automatic radar lock-on within 200m radius',
    magCapacity: 2,
    equippedAttachments: {}
  },
  {
    id: 'thumper_40mm',
    name: 'THUMPER (M79 40MM GRENADE LAUNCHER)',
    category: 'LAUNCHER',
    subTitle: 'Break-Action High-Mobility 40mm Cannon',
    description: 'Compact shoulder cannon firing bouncing fragmentation shells. Devastating for clearing rooms and flushing enemies behind covers.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 92, fireRate: 35, accuracy: 70, mobility: 65, range: 70, control: 50 },
    camo: 'Bumblebee Striker',
    tier: 'Rare',
    levelUnlock: 40,
    tierUnlock: 40,
    killEffect: 'Cluster firework airburst',
    specialAbility: 'Bounces off walls to hit blind angles',
    magCapacity: 1,
    equippedAttachments: {}
  },

  // ===================== PISTOLS & HANDGUNS =====================
  {
    id: 'deagle_50gs',
    name: '.50 GS DESERT EAGLE (CALIBER .50)',
    category: 'PISTOL',
    subTitle: 'Heavy Action-Express Magnum Handgun',
    description: 'The heavyweight king of sidearms. One shot to the head delivers an instant 105 damage knockout.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 85, fireRate: 45, accuracy: 78, mobility: 92, range: 62, control: 50 },
    camo: 'Platinum Mirror Chrome',
    tier: 'Legendary',
    levelUnlock: 8,
    tierUnlock: 8,
    killEffect: 'Kinetic shatter sending enemy airborne',
    specialAbility: 'Akimbo Dual Wield perk option for double firepower',
    magCapacity: 8,
    equippedAttachments: {}
  },
  {
    id: 'renetti_burst',
    name: 'RENETTI 3-ROUND BURST PISTOL',
    category: 'PISTOL',
    subTitle: 'Rapid 9mm Tactical Burst Handgun',
    description: 'Fires deadly 3-round bursts with surgical precision. Out-duels full-auto SMGs when aimed with precision.',
    image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 72, fireRate: 82, accuracy: 80, mobility: 95, range: 55, control: 72 },
    camo: 'Cyber Neon Green',
    tier: 'Epic',
    levelUnlock: 20,
    tierUnlock: 18,
    killEffect: 'Tri-laser flash disintegration',
    specialAbility: 'Burst Mod trigger delivers 3 bullets in 0.08s',
    magCapacity: 15,
    equippedAttachments: {}
  },
  {
    id: 'killer_bean_gold_duals',
    name: 'KILLER BEAN DUAL GOLD DEAGLES',
    category: 'PISTOL',
    subTitle: '.50 AE Twin Solid Gold Handguns',
    description: 'Custom 24K solid gold twin handguns wielded by the Shadow Assassin. Deadly at point-blank with full-auto bullet-time backflip hipfire.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 95, fireRate: 88, accuracy: 76, mobility: 98, range: 60, control: 70 },
    camo: '24K Solid Gold Assassin',
    tier: 'Mythic',
    levelUnlock: 100,
    tierUnlock: 80,
    killEffect: 'Golden Coffee Bean explosion with slow-mo sound wave',
    specialAbility: 'Enables 360-degree aerial bullet-time somersault',
    magCapacity: 16,
    equippedAttachments: {}
  },
  {
    id: 'mw11_classic',
    name: 'MW11 (.45 ACP OPERATOR)',
    category: 'PISTOL',
    subTitle: 'Classic Single-Action Tactical Pistol',
    description: 'Ultra fast trigger response, crisp iron sight, and high mobility for quick sidearm swaps when your primary runs dry.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 68, fireRate: 65, accuracy: 75, mobility: 96, range: 48, control: 80 },
    camo: 'Dark Night Blackout',
    tier: 'Rare',
    levelUnlock: 1,
    tierUnlock: 1,
    killEffect: 'Smoke puff takedown',
    specialAbility: 'Lightweight trigger allows 600 RPM click speed',
    magCapacity: 12,
    equippedAttachments: {}
  },

  // ===================== SNIPER RIFLES =====================
  {
    id: 'dlq33_zealot',
    name: 'DL Q33 - ZEALOT',
    category: 'SNIPER',
    subTitle: '.408 CheyTac Bolt-Action Supreme Sniper',
    description: 'The undisputed quickscope champion in Call of Duty: Mobile. One-shot kill from chest up at any distance on the map.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 98, fireRate: 28, accuracy: 96, mobility: 62, range: 98, control: 72 },
    camo: 'Zealot Mythic Shadow',
    tier: 'Mythic',
    levelUnlock: 1,
    tierUnlock: 1,
    killEffect: 'Dark Angel Wings impaling target into obsidian crystals',
    specialAbility: 'OWC Light Suppressor preserves 1-shot kill range',
    magCapacity: 8,
    equippedAttachments: {}
  },
  {
    id: 'arctic50_foxfire',
    name: 'ARCTIC .50 - FOXFIRE',
    category: 'SNIPER',
    subTitle: '.50 BMG Semi-Automatic Anti-Materiel Rifle',
    description: 'Semi-automatic powerhouse. Allows rapid consecutive sniper shots without unscoping between rounds.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 94, fireRate: 48, accuracy: 90, mobility: 55, range: 95, control: 60 },
    camo: 'Foxfire Kitsune Flame',
    tier: 'Legendary',
    levelUnlock: 28,
    tierUnlock: 22,
    killEffect: 'Nine-tailed fox fire spirit consume',
    specialAbility: 'Stopping Power mag enables 1-shot anywhere on torso',
    magCapacity: 10,
    equippedAttachments: {}
  },
  {
    id: 'locus_cosmos',
    name: 'LOCUS - COSMOS',
    category: 'SNIPER',
    subTitle: 'Fast-Bolt High-Mobility Precision Sniper',
    description: 'Ultra fast aim-down-sight speed with neon galaxy cosmos wrap. Loved by aggressive trickshotters and tournament pros.',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 95, fireRate: 32, accuracy: 92, mobility: 70, range: 94, control: 68 },
    camo: 'Cosmos Animated Nebula',
    tier: 'Legendary',
    levelUnlock: 50,
    tierUnlock: 45,
    killEffect: 'Nebula starburst with orbiting asteroid dust',
    specialAbility: 'Skeleton stock grants +20% sprint-to-fire speed',
    magCapacity: 6,
    equippedAttachments: {}
  },
  {
    id: 'rytec_amr_nautilus',
    name: 'RYTEC AMR - NAUTILUS EXPLOSIVE',
    category: 'SNIPER',
    subTitle: '25mm Thermite & High-Explosive Payload Rifle',
    description: 'Fires explosive 25mm armor-piercing payload shells that detonate on impact, destroying vehicles and cover alike.',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 99, fireRate: 35, accuracy: 88, mobility: 48, range: 99, control: 52 },
    camo: 'Abyssal Nautilus Gold',
    tier: 'Legendary',
    levelUnlock: 75,
    tierUnlock: 65,
    killEffect: 'Underwater sea-depth whirlpool crushing target',
    specialAbility: 'Thermite payload deals 5 seconds continuous burn',
    magCapacity: 5,
    equippedAttachments: {}
  },

  // ===================== SHOTGUNS =====================
  {
    id: 'krm262_point_blank',
    name: 'KRM-262 - POINT BLANK',
    category: 'SHOTGUN',
    subTitle: '12-Gauge Pump-Action CQB Dominator',
    description: 'Tight pellet spread and immense close-range stopping power. The #1 shotgun for Free Fire and CODM Battle Royale rushers.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 98, fireRate: 38, accuracy: 74, mobility: 84, range: 45, control: 58 },
    camo: 'Point Blank Cyber Red',
    tier: 'Legendary',
    levelUnlock: 10,
    tierUnlock: 12,
    killEffect: 'Blood red blast shockwave',
    specialAbility: 'Marauder Suppressor tightens pellet spread by 25%',
    magCapacity: 8,
    equippedAttachments: {}
  },
  {
    id: 'hs0405_skeet',
    name: 'HS0405 - LEVER ACTION SKEET',
    category: 'SHOTGUN',
    subTitle: '10-Gauge Heavy Lever Action Monster',
    description: 'Iconic Terminator-style flip cocking. Delivers 280 damage in a single blast at point-blank range for instant squad wipes.',
    image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 100, fireRate: 30, accuracy: 70, mobility: 86, range: 48, control: 52 },
    camo: 'Skeet Carbon Gold',
    tier: 'Epic',
    levelUnlock: 42,
    tierUnlock: 38,
    killEffect: 'Pellet fragmentation shatter',
    specialAbility: 'Flip cocking animation speeds up sprint recovery',
    magCapacity: 6,
    equippedAttachments: {}
  },
  {
    id: 'jak12_dragons_breath',
    name: "JAK-12 - DRAGON'S BREATH",
    category: 'SHOTGUN',
    subTitle: 'Full-Auto 20-Round Drum Incendiary Shotgun',
    description: 'Fully automatic drum-fed shotgun spewing white-hot incendiary pellets that ignite targets on fire continuously.',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 86, fireRate: 72, accuracy: 60, mobility: 68, range: 42, control: 64 },
    camo: "Dragon's Fury Incendiary",
    tier: 'Legendary',
    levelUnlock: 85,
    tierUnlock: 75,
    killEffect: 'Dragon fire tornado consuming the enemy body',
    specialAbility: 'Incendiary pellets ignite enemy armor and disable heal',
    magCapacity: 20,
    equippedAttachments: {}
  },

  // ===================== MELEE WEAPONS =====================
  {
    id: 'karambit_damascus',
    name: 'KARAMBIT - DAMASCUS BLADE',
    category: 'MELEE',
    subTitle: 'Curved Tactical Indonesian Tiger Claw',
    description: 'Aerodynamic spinning curve blade forged in Damascus steel. Provides 100% maximum sprint speed and instant silent takedowns.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 95, fireRate: 90, accuracy: 98, mobility: 100, range: 15, control: 90 },
    camo: 'Damascus Cosmic Wave',
    tier: 'Legendary',
    levelUnlock: 1,
    tierUnlock: 1,
    killEffect: 'Neon slice trajectory with blue plasma severance',
    specialAbility: 'Spin flip inspection animation gives +10% slide distance',
    magCapacity: 1,
    equippedAttachments: {}
  },
  {
    id: 'shadow_katana_oni',
    name: 'SHADOW KATANA - ONI BLOOD',
    category: 'MELEE',
    subTitle: 'Razor-Sharp Japanese Samurai Sword',
    description: 'Extended melee range capable of slicing through multiple enemies in a single sweeping horizontal strike.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 100, fireRate: 75, accuracy: 95, mobility: 96, range: 25, control: 85 },
    camo: 'Oni Blood Ruby',
    tier: 'Mythic',
    levelUnlock: 65,
    tierUnlock: 55,
    killEffect: 'Crimson cherry blossom petal cyclone',
    specialAbility: 'Deflects 20% incoming bullet damage while sprinting',
    magCapacity: 1,
    equippedAttachments: {}
  },
  {
    id: 'butterfly_knife_slaughter',
    name: 'BUTTERFLY KNIFE - SLAUGHTER',
    category: 'MELEE',
    subTitle: 'Balisong Folding Tactical Blade',
    description: 'Rapid trick-flipping balisong with crimson marble pattern. Instantly cuts through enemy flak jackets.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 92, fireRate: 94, accuracy: 96, mobility: 100, range: 18, control: 92 },
    camo: 'Crimson Slaughter Marble',
    tier: 'Epic',
    levelUnlock: 32,
    tierUnlock: 28,
    killEffect: 'Blood splatter flash',
    specialAbility: 'Rapid triple-stab combo on double tap',
    magCapacity: 1,
    equippedAttachments: {}
  },
  {
    id: 'kali_sticks_shock',
    name: 'KALI STICKS - SHOCK SURGE',
    category: 'MELEE',
    subTitle: 'Dual High-Voltage Filipino Arnis Batons',
    description: 'Twin electrified batons delivering rapid-fire blunt force concussions with 10,000 volts of arc lightning.',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 90, fireRate: 98, accuracy: 92, mobility: 98, range: 20, control: 94 },
    camo: 'High-Voltage Arc Lightning',
    tier: 'Legendary',
    levelUnlock: 55,
    tierUnlock: 48,
    killEffect: 'Tesla coil electric shock electrocution',
    specialAbility: 'Stuns enemy movement for 1 second on hit',
    magCapacity: 1,
    equippedAttachments: {}
  },

  // ===================== MYTHIC & CROSSOVER SPECIALS =====================
  {
    id: 'godzilla_blaster',
    name: 'GODZILLA ATOMIC BLASTER',
    category: 'MYTHIC_SPECIAL',
    subTitle: 'Kaiju Radioactive Plasma Cannon',
    description: 'Unleashes concentrated atomic breath energy with devastating armor-piercing radiation and area-of-effect seismic shockwaves.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 100, fireRate: 50, accuracy: 88, mobility: 60, range: 95, control: 78 },
    camo: 'Radioactive Neon Cyan',
    tier: 'Mythic',
    levelUnlock: 120,
    tierUnlock: 100,
    killEffect: 'Titan Nuclear Obliteration & Blue Plasma Column',
    specialAbility: 'Destroys vehicles in 2 continuous beam bursts',
    magCapacity: 50,
    equippedAttachments: {}
  },
  {
    id: 'goku_ki_pulse',
    name: 'SAIYAN KI-PLASMA RIFLE',
    category: 'MYTHIC_SPECIAL',
    subTitle: 'Super Saiyan Energy Core Emitter',
    description: 'Fires high-velocity golden Ki projectiles that track near targets and detonate with Kamehameha energy flares upon impact.',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 96, fireRate: 85, accuracy: 90, mobility: 86, range: 85, control: 84 },
    camo: 'Super Saiyan Golden Aura',
    tier: 'Mythic',
    levelUnlock: 150,
    tierUnlock: 120,
    killEffect: 'Instant Golden Ki Ascension Vaporization',
    specialAbility: 'Infinite ammo charge with 1.5s Ki gather cooldown',
    magCapacity: 60,
    equippedAttachments: {}
  },
  {
    id: 'purifier_flamethrower',
    name: 'PURIFIER FLAMETHROWER PRO',
    category: 'MYTHIC_SPECIAL',
    subTitle: 'High-Pressure Napalm Inferno Torch',
    description: 'Projects a continuous 2000-degree wall of flame that melts armor, overrides Kinetic shields, and sweeps enemy squads instantly.',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
    baseStats: { damage: 98, fireRate: 95, accuracy: 70, mobility: 80, range: 35, control: 88 },
    camo: 'Napalm Dragon Core',
    tier: 'Mythic',
    levelUnlock: 90,
    tierUnlock: 90,
    killEffect: 'Incinerated Ash Dissolution',
    specialAbility: 'Leaves flaming ground patches that burn for 8 seconds',
    magCapacity: 100,
    equippedAttachments: {}
  }
];

export const INITIAL_WEAPONS = ALL_WEAPONS;

// ===================== BR OPERATOR CLASSES (CHIPS) =====================
export const OPERATOR_CLASSES: OperatorClassChip[] = [
  {
    id: 'class_igniter',
    name: 'IGNITER',
    type: 'Offensive',
    icon: '🔥',
    activeAbility: 'Flame Jet & Tar Surge',
    passiveSkill: 'Fire Proof (70% explosion/burn reduction + 10% speed in fire)',
    description: 'Emits a burning fuel ring and leaves a fiery trail that damages pursuers and increases your squad sprint speed by 20%.',
    cooldownSec: 40,
    color: '#ff5722',
    voiceLine: 'Igniter ready! Burning the battlefield down to ashes!',
    effectType: 'fire'
  },
  {
    id: 'class_flamethrower',
    name: 'PURIFIER FLAMETHROWER',
    type: 'Offensive',
    icon: '🌋',
    activeAbility: 'Superheated Napalm Stream',
    passiveSkill: 'Thermal Vision (Highlights enemies through smoke)',
    description: 'Equips a high-velocity operator flamethrower melting player armor and vehicle hulls in seconds.',
    cooldownSec: 45,
    color: '#f97316',
    voiceLine: 'Flamethrower primed. Turning this zone into pure hellfire!',
    effectType: 'flamethrower'
  },
  {
    id: 'class_rewind',
    name: 'REWIND',
    type: 'Defensive',
    icon: '⏳',
    activeAbility: 'Quantum Chrono-Glitch',
    passiveSkill: 'Emergency Temporal Slip (Auto-resets HP on fatal blow)',
    description: 'Instantly teleports you back 5 seconds in time to your previous location, restoring 50 HP and breaking enemy lock-ons.',
    cooldownSec: 35,
    color: '#06b6d4',
    voiceLine: 'Rewinding timeline! You never saw me coming!',
    effectType: 'time'
  },
  {
    id: 'class_defender',
    name: 'DEFENDER',
    type: 'Defensive',
    icon: '🛡️',
    activeAbility: 'Transform Flash Shield',
    passiveSkill: 'Reinforced (20% bullet resistance except headshots)',
    description: 'Deploys a bulletproof barrier shield that triggers a blinding flashbang wave facing forward for 4 seconds.',
    cooldownSec: 40,
    color: '#3b82f6',
    voiceLine: 'Defender shield deployed! Eyes forward and blind them!',
    effectType: 'shield'
  },
  {
    id: 'class_ninja',
    name: 'NINJA',
    type: 'Stealth',
    icon: '🥷',
    activeAbility: 'Tactical Grappling Hook',
    passiveSkill: 'Dead Silence (100% silent sprinting and vaulting)',
    description: 'Fires a high-tensile grappling hook pulling you up to cliffs, rooftops, and towers with zero footstep audio.',
    cooldownSec: 25,
    color: '#a855f7',
    voiceLine: 'Ninja in position. Silent death from above.',
    effectType: 'grapple'
  },
  {
    id: 'class_poltergeist',
    name: 'POLTERGEIST',
    type: 'Stealth',
    icon: '👻',
    activeAbility: 'Active Camouflage Invisibility',
    passiveSkill: 'Void Walker (Move 20% faster while cloaked)',
    description: 'Bends light waves to become nearly 100% invisible for 12 seconds, allowing supreme flanking and escaping ambushes.',
    cooldownSec: 50,
    color: '#ec4899',
    voiceLine: 'Poltergeist cloak activated. Now you see me... now you dont.',
    effectType: 'invis'
  },
  {
    id: 'class_medic',
    name: 'MEDIC',
    type: 'Support',
    icon: '💚',
    activeAbility: 'Medical Master Healing Ring',
    passiveSkill: 'Medic Aura (Revive downed squadmates in 1.5 seconds)',
    description: 'Deploys a localized medical nanobot station healing you and all nearby 5-man squadmates back to max health in 5 seconds.',
    cooldownSec: 35,
    color: '#10b981',
    voiceLine: 'Medical station online! Get inside the ring and heal up!',
    effectType: 'heal'
  },
  {
    id: 'class_airborne',
    name: 'AIRBORNE',
    type: 'Mobility',
    icon: '🚀',
    activeAbility: 'Squad Catapult Ejection Device',
    passiveSkill: 'Lightweight Wingsuit (Glides 40% further and faster)',
    description: 'Plants a pneumatic launch catapult that ejects your whole 5-man squad 300 meters into the sky to redeploy glide.',
    cooldownSec: 55,
    color: '#eab308',
    voiceLine: 'Airborne catapult planted! Everyone prepare for high-altitude glide!',
    effectType: 'catapult'
  },
  {
    id: 'class_trapmaster',
    name: 'TRAP MASTER',
    type: 'Heavy Trap',
    icon: '⚡',
    activeAbility: 'Electric Tripwire Grid',
    passiveSkill: 'Territory Speed (Squad runs faster near triggered traps)',
    description: 'Sets high-voltage invisible tripwires that shock enemies, revealing their position and draining their health over time.',
    cooldownSec: 30,
    color: '#e11d48',
    voiceLine: 'Trap wires set! Step into my web and get shocked!',
    effectType: 'shock'
  }
];

// ===================== MULTIVERSE OPERATORS =====================
export const OPERATORS: Operator[] = [
  {
    id: 'killer_bean',
    name: 'KILLER BEAN',
    title: 'Shadow Assassin & Coffee Mercenary',
    faction: 'Shadow Agency Rogue',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    ability: 'Bullet-Time Akimbo Barrage',
    abilityDesc: 'Enters 360-degree aerial acrobatics with slow-mo bullet-time, auto-locking onto 5 enemy targets with dual gold pistols.',
    voiceLine: 'Let me put it in a language you can understand: So long!',
    unlocked: true,
    tier: 'Mythic',
    origin: 'Killer Bean',
    specialPerk: '360° backflip dodge with 50% evasion',
    hpBonus: 25
  },
  {
    id: 'goku_ssj',
    name: 'SON GOKU (SUPER SAIYAN)',
    title: 'Universe 7 Earth Defender',
    faction: 'Z-Fighters Multiverse',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
    ability: 'Kamehameha Wave & Instant Transmission',
    abilityDesc: 'Charges legendary golden Ki energy and releases a beam that pierces through walls and vaporizes vehicle armor.',
    voiceLine: 'Hey! I heard you are pretty strong! Lets fight!',
    unlocked: true,
    tier: 'Mythic',
    origin: 'Dragon Ball Z',
    specialPerk: 'Instant Transmission teleport on double-tap dash',
    hpBonus: 35
  },
  {
    id: 'mike_lowrey',
    name: 'MIKE LOWREY (BAD BOYS)',
    title: 'Miami Narcotics Tactical Unit',
    faction: 'Miami Metro PD',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
    ability: 'Miami Shootout Adrenaline Surge',
    abilityDesc: 'Double fire rate and zero recoil for 8 seconds while playing 90s hip-hop beats in the squad radio.',
    voiceLine: 'We ride together, we die together. Bad Boys for life.',
    unlocked: true,
    tier: 'Legendary',
    origin: 'Bad Boys',
    specialPerk: '+30% Supercar top speed and handling',
    hpBonus: 20
  },
  {
    id: 'godzilla_titan',
    name: 'GODZILLA (ALPHA TITAN)',
    title: 'King of the Monsters',
    faction: 'MonsterVerse Titans',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    ability: 'Atomic Breath Ground Zero',
    abilityDesc: 'Spines glow bright neon blue before firing a continuous atomic death ray that shatters terrain and airdrops.',
    voiceLine: '*DEAFENING ANCIENT TITAN ALPHA ROAR*',
    unlocked: true,
    tier: 'Mythic',
    origin: 'Godzilla MonsterVerse',
    specialPerk: '+50 Base Health and immunity to flashbangs',
    hpBonus: 50
  },
  {
    id: 'ghost_stealth',
    name: 'SIMON "GHOST" RILEY',
    title: 'Task Force 141 Ghost Operator',
    faction: 'Task Force 141',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    ability: 'Apex Predator Recon & Dead Silence',
    abilityDesc: 'Reveals all enemy heartbeats on radar within 100m and grants 100% silent sprinting and climbing.',
    voiceLine: 'Stay frosty. Targets spotted, moving in for the breach.',
    unlocked: true,
    tier: 'Legendary',
    origin: 'Call of Duty',
    specialPerk: 'Ghost Radar Immunity to enemy UAVs and recon drones',
    hpBonus: 20
  },
  {
    id: 'dj_alok',
    name: 'DJ ALOK',
    title: 'Free Fire Global Ambassador',
    faction: 'Free Fire All-Stars',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    ability: 'Drop The Beat Acoustic Aura',
    abilityDesc: 'Generates a 5m rhythmic aura that increases squad movement speed by 15% and restores 5 HP/sec for 10 seconds.',
    voiceLine: 'Feel the rhythm, let the energy take over!',
    unlocked: true,
    tier: 'Legendary',
    origin: 'Free Fire',
    specialPerk: 'Shared healing aura to all 5 squadmates',
    hpBonus: 20
  }
];

// ===================== KABIR TREASURE MAP LOCATIONS =====================
export const KABIR_TREASURES: Record<string, KabirTreasure> = {
  map_isolated: {
    id: 'kabir_isolated',
    found: false,
    locationName: 'Docks Underground Vault (Isolated)',
    coordinates: { x: 42, y: 78 },
    clue: 'Search beneath the rusted cranes at Docks behind the red shipping containers near the shoreline bunker.',
    chestRarity: 'MYTHIC_VAULT',
    reward: {
      mythicWeaponName: 'AK117 - STARRY NIGHT & GODZILLA BLASTER',
      cpReward: 1000,
      creditsReward: 5000,
      xpBonus: 10000,
      armorBoost: 'Level 3 Kinetic Overcharge (250 Armor)'
    }
  },
  map_bermuda: {
    id: 'kabir_bermuda',
    found: false,
    locationName: 'Clock Tower Secret Crypt (Bermuda)',
    coordinates: { x: 55, y: 35 },
    clue: 'Climb the spiral staircase inside Clock Tower and locate the golden Kabir seal hidden on the north wall.',
    chestRarity: 'ANCIENT_GOLD',
    reward: {
      mythicWeaponName: 'KILLER BEAN DUAL GOLD DEAGLES',
      cpReward: 800,
      creditsReward: 4000,
      xpBonus: 8500,
      armorBoost: 'Chrono Golden Forcefield'
    }
  },
  map_verdansk: {
    id: 'kabir_verdansk',
    found: false,
    locationName: 'Downtown Bank Vault (Verdansk)',
    coordinates: { x: 62, y: 58 },
    clue: 'Keycard access required inside the Downtown Bank executive basement vault room.',
    chestRarity: 'MYTHIC_VAULT',
    reward: {
      mythicWeaponName: 'KILO 141 - DEMONSONG (100 Round Drum)',
      cpReward: 1200,
      creditsReward: 6000,
      xpBonus: 12000,
      armorBoost: 'Heavy Juggernaut Plating'
    }
  },
  map_godzilla_tokyo: {
    id: 'kabir_godzilla_tokyo',
    found: false,
    locationName: 'Atomic Footprint Cavern (Tokyo)',
    coordinates: { x: 48, y: 50 },
    clue: 'Inside the glowing radioactive crater center where the Kaiju blast crystalizes the asphalt.',
    chestRarity: 'MYTHIC_VAULT',
    reward: {
      mythicWeaponName: 'GODZILLA ATOMIC BLASTER + PURIFIER',
      cpReward: 1500,
      creditsReward: 7500,
      xpBonus: 15000,
      armorBoost: 'Titan Radioactive Shield'
    }
  },
  map_kame_island: {
    id: 'kabir_kame_island',
    found: false,
    locationName: 'Shenron Dragon Shrine (Kame Island)',
    coordinates: { x: 70, y: 30 },
    clue: 'Behind the waterfall reef near Master Roshi turtle house where the 7 dragon balls glow.',
    chestRarity: 'ANCIENT_GOLD',
    reward: {
      mythicWeaponName: 'SAIYAN KI-PLASMA RIFLE',
      cpReward: 2000,
      creditsReward: 10000,
      xpBonus: 20000,
      armorBoost: 'Super Saiyan God Aura Barrier'
    }
  },
  mp_nuketown: {
    id: 'kabir_nuketown',
    found: false,
    locationName: 'Nuketown Yellow House Bunker',
    coordinates: { x: 50, y: 50 },
    clue: 'Inside the secret fallout shelter hatch behind the yellow backyard mannequin display.',
    chestRarity: 'ANCIENT_GOLD',
    reward: {
      mythicWeaponName: 'DL Q33 - ZEALOT SNIPER',
      cpReward: 500,
      creditsReward: 2500,
      xpBonus: 5000,
      armorBoost: 'Tactical Flak Jacket'
    }
  },
  mp_crash: {
    id: 'kabir_crash',
    found: false,
    locationName: 'Downed Chopper Cockpit (Crash)',
    coordinates: { x: 45, y: 55 },
    clue: 'Inside the smoking wreckage of the crashed helicopter at the center intersection.',
    chestRarity: 'ANCIENT_GOLD',
    reward: {
      mythicWeaponName: 'M4 - COURT JESTER',
      cpReward: 500,
      creditsReward: 2500,
      xpBonus: 5000,
      armorBoost: 'Crash Rescue Armor'
    }
  },
  zombie_aether: {
    id: 'kabir_zombie_aether',
    found: false,
    locationName: 'Aether Control Room Basement',
    coordinates: { x: 50, y: 40 },
    clue: 'Unlocks during Night 4 when the Blood Moon rises behind the Pack-a-Punch machine.',
    chestRarity: 'AETHER_CACHE',
    reward: {
      mythicWeaponName: 'PURIFIER FLAMETHROWER & RAY GUN',
      cpReward: 1000,
      creditsReward: 5000,
      xpBonus: 10000,
      armorBoost: 'Aether Juggernog Tier V'
    }
  }
};

// ===================== MAPS LIST =====================
export const BR_MAPS: BRMap[] = [
  {
    id: 'map_isolated',
    name: 'ISOLATED ARCHIPELAGO (CODM)',
    theme: 'Call of Duty Classic Tactical Island',
    size: '8x8 KM',
    players: 100,
    weather: 'Clear Tactical Noon / Low Wind',
    hotspots: ['Docks', 'Black Market', 'Countdown Missile Silo', 'Sakura Blossom', 'Sanitarium Hospital'],
    image: GAME_IMAGES.isolatedMap,
    description: 'Iconic Call of Duty: Mobile battle royale archipelago featuring industrial military zones, underground bunkers, and wide vehicle combat zones.',
    environmentType: 'CODM Isolated',
    kabirVaultSpot: 'Docks Underground Vault'
  },
  {
    id: 'map_bermuda',
    name: 'BERMUDA 2.0 (CLOCK TOWER)',
    theme: 'Free Fire Premier Battle Royale',
    size: '6x6 KM',
    players: 50,
    weather: 'Tropical Sunny / Humid Mist',
    hotspots: ['Clock Tower', 'Peak Mountain', 'Pochinok Village', 'Hangar Airfield', 'Bimasakti Strip'],
    image: GAME_IMAGES.bermudaMap,
    description: 'The legendary Free Fire tropical battle island with high verticality, ziplines, dense foliage, and intense CQB hot drops at Clock Tower.',
    environmentType: 'Free Fire Bermuda',
    kabirVaultSpot: 'Clock Tower Secret Crypt'
  },
  {
    id: 'map_verdansk',
    name: 'VERDANSK WARZONE DOWNTOWN',
    theme: 'Warzone High-Intensity Urban Warzone',
    size: '9x9 KM',
    players: 150,
    weather: 'Overcast Military Fog',
    hotspots: ['Downtown Skyscraper Core', 'Verdansk Stadium', 'Superstore Airdrop', 'Military Airport', 'Gulag Arena'],
    image: GAME_IMAGES.verdanskMap,
    description: 'Sprawling Eastern European metropolis with deep vertical rooftop sniper battles, subway networks, and high-speed armored truck convoys.',
    environmentType: 'Warzone Verdansk',
    kabirVaultSpot: 'Downtown Bank Vault'
  },
  {
    id: 'map_godzilla_tokyo',
    name: 'TOKYO GODZILLA GROUND ZERO',
    theme: 'Kaiju Destruction & Cyberpunk Ruins',
    size: '5x5 KM',
    players: 60,
    weather: 'Radioactive Neon Rain & Thunder',
    hotspots: ['Atomic Impact Crater', 'Shinjuku Neon Tower', 'Shattered Rainbow Bridge', 'Kaiju Footprint Lake', 'Apex Cyber Lab'],
    image: GAME_IMAGES.godzillaTokyo,
    description: 'Post-apocalyptic Tokyo shattered by Godzilla with glowing atomic radiation zones, fallen skyscrapers serving as ramps, and monster airdrops.',
    environmentType: 'Godzilla Tokyo',
    kabirVaultSpot: 'Atomic Footprint Cavern'
  },
  {
    id: 'map_kame_island',
    name: 'KAME ISLAND & MARTIAL ARTS ARENA',
    theme: 'Dragon Ball Z Tropical Outpost',
    size: '6x6 KM',
    players: 50,
    weather: 'Vibrant Azure Skies & Golden Sun',
    hotspots: ['Master Roshi Kame House', 'World Martial Arts Ring', 'Capsule Corp HQ', 'Korin Tower Summit', 'Shenron Shrine'],
    image: GAME_IMAGES.kameIsland,
    description: 'Exotic tropical islands and mystical martial arts rings with glowing Ki power-up obelisks and high-altitude cloud glides.',
    environmentType: 'Kame Island',
    kabirVaultSpot: 'Shenron Dragon Shrine'
  }
];

// ===================== VEHICLES & FLEET =====================
export const VEHICLES_LIST: Vehicle[] = [
  {
    id: 'v_supercar',
    name: 'VENOM GT APEX SUPERCAR',
    type: 'Supercar',
    speed: 100,
    armor: 55,
    handling: 95,
    capacity: 2,
    weapons: 'Twin Turbo Nitro Afterburner + Smoke Screen',
    image: GAME_IMAGES.supercar,
    description: 'Ultra high-speed sports vehicle reaching 340 km/h with nitro boost. Perfect for swift zone rotations and escaping airdrop crossfires.',
    nitroSpeed: true,
    terrain: 'Paved roads & flat plains'
  },
  {
    id: 'v_armored_truck',
    name: 'TITAN 6X6 ARMORED WAR RIG',
    type: 'Armored Truck',
    speed: 68,
    armor: 98,
    handling: 60,
    capacity: 5,
    weapons: '.50 Cal Roof Turret + Reinforced Ram Bumper',
    image: GAME_IMAGES.armoredTruck,
    description: 'Heavy military battle truck designed for the entire 5-man fireteam. Ram through enemy roadblocks and withstand rocket strikes.',
    nitroSpeed: false,
    terrain: 'All terrain (rocks, mud, sand, water)'
  },
  {
    id: 'v_combat_horse',
    name: 'TACTICAL COMBAT WAR HORSE',
    type: 'Combat Horse',
    speed: 78,
    armor: 65,
    handling: 90,
    capacity: 2,
    weapons: 'Silent Gallop Stealth + Drive-by Akimbo Shooting',
    image: GAME_IMAGES.combatHorse,
    description: 'Silent biological steed capable of climbing steep 80-degree mountain peaks with zero engine noise. Carry sidearms and jump over obstacles.',
    nitroSpeed: false,
    terrain: 'Steep mountains, cliffs, dense forests'
  },
  {
    id: 'v_quad_bike',
    name: 'SHADOW VIPER QUAD BIKE (ATV)',
    type: 'Quad Bike',
    speed: 88,
    armor: 45,
    handling: 92,
    capacity: 2,
    weapons: 'High-Traction Mud Tires + Front Bumper Blades',
    image: GAME_IMAGES.quadBike,
    description: 'Agile all-terrain 4x4 quad bike for blitzing through jungle trails and rocky ravines in seconds.',
    nitroSpeed: true,
    terrain: 'Off-road trails, dunes, swamps'
  },
  {
    id: 'v_superbike',
    name: 'NEON NINJA SUPERBIKE 1000RR',
    type: 'Superbike',
    speed: 98,
    armor: 40,
    handling: 96,
    capacity: 2,
    weapons: 'Nitro Boost + Wheelie Jump',
    image: GAME_IMAGES.superbike,
    description: 'Blistering fast superbike slicing through traffic and tight alleyways at lightning speeds.',
    nitroSpeed: true,
    terrain: 'Highways and open plains'
  },
  {
    id: 'v_helicopter',
    name: 'AH-64 APACHE COMBAT HELICOPTER',
    type: 'Attack Helicopter',
    speed: 85,
    armor: 85,
    handling: 75,
    capacity: 5,
    weapons: 'Hydra 70 Rockets + 30mm Chain Gun + Flare Countermeasures',
    image: GAME_IMAGES.tacticalHelicopter,
    description: 'Multi-crew airborne gunship offering commanding aerial surveillance, squad insertions, and rocket salvos against ground armor.',
    nitroSpeed: false,
    airDeploy: true,
    terrain: 'Air superiority'
  },
  {
    id: 'v_stealth_jet',
    name: 'F-22 RAPTOR STEALTH COMBAT JET',
    type: 'Stealth Jet',
    speed: 100,
    armor: 80,
    handling: 88,
    capacity: 1,
    weapons: 'Dual 20mm Vulcan Cannons + AIM-120 AMRAAM Missiles + Afterburners',
    image: GAME_IMAGES.stealthJet,
    description: 'Supersonic multirole stealth fighter executing high-speed precision bombing runs, dogfights, and HALO jump squad drops.',
    nitroSpeed: true,
    airDeploy: true,
    terrain: 'High-altitude airspace'
  }
];

// ===================== 1 TO 300 LEVEL MILESTONES GENERATOR =====================
export const generateLevelRewards = (): LevelMilestoneReward[] => {
  const rewards: LevelMilestoneReward[] = [];
  const milestones = [
    { lvl: 1, name: 'AK117 & M4 Base Unlock', title: 'Rookie Soldier', type: 'weapon' as const, rarity: 'Common' as const, desc: 'Base starter arsenal unlocked.' },
    { lvl: 10, name: 'KRM-262 Shotgun & 500 CP', title: 'Veteran Scout', type: 'weapon' as const, rarity: 'Rare' as const, desc: 'CQB pump shotgun + Free COD Points.' },
    { lvl: 25, name: 'AS VAL & Ninja Class Chip', title: 'Specialist Vanguard', type: 'operator' as const, rarity: 'Epic' as const, desc: 'Integrally suppressed rifle & Ninja chip.' },
    { lvl: 50, name: 'PRESTIGE 1: Bronze Skull Badge + 1000 CP', title: 'Prestige 1 Commander', type: 'prestige_badge' as const, rarity: 'Epic' as const, desc: 'Prestige Tier 1 unlocked with golden aura.', prestigeIcon: '🥉' },
    { lvl: 75, name: 'Rytec AMR Explosive Sniper', title: 'Longshot Assassin', type: 'weapon' as const, rarity: 'Legendary' as const, desc: 'High-caliber 25mm explosive payload sniper.' },
    { lvl: 100, name: 'PRESTIGE 2: Silver Phoenix Badge + Killer Bean Duals', title: 'Prestige 2 Master', type: 'prestige_badge' as const, rarity: 'Legendary' as const, desc: 'Prestige Tier 2 + Killer Bean Gold Dual Handguns.', prestigeIcon: '🥈' },
    { lvl: 125, name: 'Titan War Rig Golden Skin & 2,500 CP', title: 'Heavy Fleet Captain', type: 'crate' as const, rarity: 'Legendary' as const, desc: 'Armored War Rig custom golden flame skin.' },
    { lvl: 150, name: 'PRESTIGE 3: Gold Dragon Badge + Saiyan Ki Rifle', title: 'Prestige 3 Grandmaster', type: 'prestige_badge' as const, rarity: 'Mythic' as const, desc: 'Prestige Tier 3 + Super Saiyan Ki-Plasma Rifle.', prestigeIcon: '🥇' },
    { lvl: 175, name: 'Purifier Flamethrower Pro Blueprint', title: 'Inferno Overlord', type: 'weapon' as const, rarity: 'Mythic' as const, desc: 'Max napalm pressure flamethrower unlock.' },
    { lvl: 200, name: 'PRESTIGE 4: Diamond Eagle Badge + Godzilla Blaster', title: 'Prestige 4 Legend', type: 'prestige_badge' as const, rarity: 'Mythic' as const, desc: 'Prestige Tier 4 + Kaiju Atomic Breath Cannon.', prestigeIcon: '💎' },
    { lvl: 225, name: '10,000 Free CP + 50,000 Vanguard Credits', title: 'Black Market Tycoon', type: 'cp' as const, rarity: 'Mythic' as const, desc: 'Massive currency jackpot for lucky spins.' },
    { lvl: 250, name: 'PRESTIGE 5: Master Obsidian Crown Badge', title: 'Prestige 5 Demigod', type: 'prestige_badge' as const, rarity: 'Mythic' as const, desc: 'Obsidian crown badge with flaming HUD borders.', prestigeIcon: '👑' },
    { lvl: 275, name: 'Multiverse All-Stars Operator Crate (10x)', title: 'Multiverse Champion', type: 'crate' as const, rarity: 'Mythic' as const, desc: '10x guaranteed Mythic operator drop crates.' },
    { lvl: 300, name: 'PRESTIGE MAX (LVL 300): God of War Sovereign Wings', title: 'LVL 300 SUPREME SOVEREIGN', type: 'prestige_badge' as const, rarity: 'Mythic' as const, desc: 'Ultimate Level 300 pinnacle achievement with animated sovereign title and infinite CP multiplier.', prestigeIcon: '⚡👑⚡' },
  ];

  // Fill in all 300 levels systematically
  for (let i = 1; i <= 300; i++) {
    const special = milestones.find(m => m.lvl === i);
    if (special) {
      rewards.push({
        level: i,
        title: special.title,
        type: special.type,
        name: special.name,
        description: special.desc,
        image: '🎖️',
        rarity: special.rarity,
        prestigeIcon: special.prestigeIcon
      });
    } else {
      const isCpLevel = i % 5 === 0;
      const isWeaponXp = i % 2 === 0;
      rewards.push({
        level: i,
        title: `Level ${i} Reward`,
        type: isCpLevel ? 'cp' : isWeaponXp ? 'credits' : 'crate',
        name: isCpLevel ? `${50 * (Math.floor(i / 10) + 1)} Free CP` : `${200 * i} Vanguard Credits & XP Card`,
        description: `Achieve Level ${i} in Battle Royale, Multiplayer, or Zombie Siege to claim.`,
        image: isCpLevel ? '💰' : '💎',
        rarity: i > 200 ? 'Legendary' : i > 100 ? 'Epic' : i > 50 ? 'Rare' : 'Common'
      });
    }
  }
  return rewards;
};

export const LEVEL_MILESTONES: LevelMilestoneReward[] = generateLevelRewards();

// ===================== 1 TO 200 BATTLE PASS TIERS GENERATOR =====================
export const generateBattlePassTiers = (): BattlePassItem[] => {
  const tiers: BattlePassItem[] = [];
  const keyMilestones = [
    { t: 1, name: 'AK117 - Starry Night (Mythic)', free: true, type: 'weapon' as const, rarity: 'Mythic' as const },
    { t: 10, name: 'Son Goku (Super Saiyan)', free: true, type: 'operator' as const, rarity: 'Mythic' as const },
    { t: 20, name: 'Venom GT Supercar "Gold Flame"', free: false, type: 'vehicle' as const, rarity: 'Legendary' as const },
    { t: 30, name: '1,000 Free CP Points', free: true, type: 'cp' as const, rarity: 'Epic' as const },
    { t: 40, name: 'DL Q33 - Zealot Sniper', free: false, type: 'weapon' as const, rarity: 'Legendary' as const },
    { t: 50, name: 'Killer Bean (Shadow Assassin)', free: true, type: 'operator' as const, rarity: 'Mythic' as const },
    { t: 60, name: 'AH-64 Apache Gunship "Valkyrie"', free: false, type: 'vehicle' as const, rarity: 'Legendary' as const },
    { t: 75, name: 'Purifier Flamethrower Pro', free: false, type: 'weapon' as const, rarity: 'Mythic' as const },
    { t: 90, name: 'Mike Lowrey (Bad Boys Miami)', free: true, type: 'operator' as const, rarity: 'Legendary' as const },
    { t: 100, name: 'GODZILLA ATOMIC BLASTER (MYTHIC)', free: false, type: 'weapon' as const, rarity: 'Mythic' as const },
    { t: 120, name: 'Titan War Rig 6x6 "Aether Molten"', free: false, type: 'vehicle' as const, rarity: 'Mythic' as const },
    { t: 140, name: '3,000 Free CP Points Vault', free: true, type: 'cp' as const, rarity: 'Legendary' as const },
    { t: 160, name: 'F-22 Raptor "Stealth Phantom"', free: false, type: 'vehicle' as const, rarity: 'Mythic' as const },
    { t: 180, name: 'Shadow Katana - Oni Blood', free: false, type: 'weapon' as const, rarity: 'Mythic' as const },
    { t: 200, name: 'TIER 200 SUPREME: Multiverse Sovereign Crown & 10,000 CP', free: false, type: 'skin' as const, rarity: 'Mythic' as const }
  ];

  for (let i = 1; i <= 200; i++) {
    const special = keyMilestones.find(k => k.t === i);
    if (special) {
      tiers.push({
        tier: i,
        name: special.name,
        type: special.type,
        image: '🎁',
        isFree: special.free,
        unlocked: i <= 24, // user has reached tier 24 initially
        claimed: i <= 5,
        rarity: special.rarity
      });
    } else {
      const isFree = i % 2 === 1;
      const isCp = i % 10 === 0;
      tiers.push({
        tier: i,
        name: isCp ? `${200 * Math.floor(i / 10)} CP Points` : `Tier ${i} Tactical Crate & XP`,
        type: isCp ? 'cp' : 'crate',
        image: isCp ? '💰' : '📦',
        isFree,
        unlocked: i <= 24,
        claimed: i <= 5,
        rarity: i > 150 ? 'Legendary' : i > 75 ? 'Epic' : i > 25 ? 'Rare' : 'Common'
      });
    }
  }
  return tiers;
};

export const BATTLE_PASS_TIERS: BattlePassItem[] = generateBattlePassTiers();

// ===================== SQUAD =====================
export const INITIAL_SQUAD: SquadMember[] = [
  { id: 's1', name: 'OPERATOR_VIPER (You)', role: 'Leader', level: 142, rank: 'LEGENDARY', ready: true, avatar: '👑', operatorId: 'killer_bean', classChipId: 'class_igniter', isTalking: false, micActive: true },
  { id: 's2', name: 'SAIYAN_WARRIOR', role: 'Assault', level: 150, rank: 'GRANDMASTER', ready: true, avatar: '⚡', operatorId: 'goku_ssj', classChipId: 'class_flamethrower', isTalking: false, micActive: true },
  { id: 's3', name: 'MIAMI_DETECTIVE', role: 'Support Medic', level: 128, rank: 'MASTER', ready: true, avatar: '🌴', operatorId: 'mike_lowrey', classChipId: 'class_medic', isTalking: false, micActive: true },
  { id: 's4', name: 'TITAN_KAIJU', role: 'Heavy Demolition', level: 160, rank: 'LEGENDARY', ready: true, avatar: '🦖', operatorId: 'godzilla_titan', classChipId: 'class_defender', isTalking: false, micActive: true },
  { id: 's5', name: 'CYBER_GHOST_141', role: 'Sniper', level: 135, rank: 'GRANDMASTER', ready: true, avatar: '🎯', operatorId: 'ghost_stealth', classChipId: 'class_ninja', isTalking: false, micActive: true },
];

// ===================== TACTICAL MUSIC TRACKS =====================
export const TACTICAL_MUSIC_TRACKS: TacticalMusicTrack[] = [
  {
    id: 'track_mw',
    title: 'Modern Warfare - 141 Infiltration',
    origin: 'Call of Duty: MW',
    bpm: 128,
    description: 'High-octane tactical military snares, heavy war drums, and dark adrenaline synth pulses.',
    genre: 'Military Orchestral'
  },
  {
    id: 'track_bo',
    title: 'Black Ops II - Adrenaline Rush',
    origin: 'Call of Duty: BO',
    bpm: 135,
    description: 'Dark cyberpunk electronic beats, heavy bass drops, and industrial distortion.',
    genre: 'Cyberpunk Action'
  },
  {
    id: 'track_ff',
    title: 'Free Fire - Drop The Beat Electro (Alok)',
    origin: 'Free Fire',
    bpm: 130,
    description: 'DJ Alok festival energy EDM synth leads with upbeat tropical basslines.',
    genre: 'Battle Electro EDM'
  },
  {
    id: 'track_wz',
    title: 'Warzone - Final Circle Showdown',
    origin: 'Warzone',
    bpm: 140,
    description: 'Tense cinematic brass, urgent ticking clock telemetry, and heart-pounding sub-bass.',
    genre: 'Cinematic Thriller'
  },
  {
    id: 'track_zombie',
    title: 'Undead Siege - 115 Aether Requiem',
    origin: 'Zombie Aether',
    bpm: 150,
    description: 'Heavy metal electric guitars, haunting choir, and pounding double-bass drums.',
    genre: 'Gothic Metal'
  },
  {
    id: 'track_victory',
    title: 'Victory Anthem - Booyah! / Mission Won',
    origin: 'Victory',
    bpm: 125,
    description: 'Triumphant brass fanfare, victory celebration chords, and heroic military choir.',
    genre: 'Victory Fanfare'
  }
];

export const GLOBAL_CHAT_SEED: ChatMessage[] = [
  { id: 'c1', sender: 'TokyoDrifter_99', tag: 'JP', country: 'Japan', flag: '🇯🇵', region: 'Asia-Pacific', text: 'Anyone want to find the Kabir Treasure Vault in Tokyo Godzilla map? I have the coords!', timestamp: '12:04:18', role: 'Sniper' },
  { id: 'c2', sender: 'Lagos_Ghost_NG', tag: 'NG', country: 'Nigeria', flag: '🇳🇬', region: 'Africa', text: 'Weekend tournament is live! Top 3 gets 10,000 Free CP! Let’s assemble squad.', timestamp: '12:04:25', role: 'Leader' },
  { id: 'c3', sender: 'SaoPaulo_Striker', tag: 'BR', country: 'Brazil', flag: '🇧🇷', region: 'Latin America', text: 'Equipped Igniter + AK117 Starry Night and wiped whole team in Clock Tower! 🔥', timestamp: '12:04:32', role: 'Assault' },
  { id: 'c4', sender: 'LondonSniper_UK', tag: 'GB', country: 'United Kingdom', flag: '🇬🇧', region: 'Europe', text: 'Deploying in Apache Helicopter right now, mic is on guys!', timestamp: '12:04:40', isVoice: true, voiceDuration: '0:04', role: 'Sniper' },
  { id: 'c5', sender: 'NewYork_Vanguard', tag: 'US', country: 'United States', flag: '🇺🇸', region: 'North America', text: 'Zombie Siege Night 5 is insane, build missile turrets near Pack-a-Punch!', timestamp: '12:04:48', role: 'Heavy Demolition' },
  { id: 'c6', sender: 'Seoul_Shadow', tag: 'KR', country: 'South Korea', flag: '🇰🇷', region: 'Asia-Pacific', text: 'Level 300 milestone rewards are crazy! Diamond prestige unlocked.', timestamp: '12:04:55', role: 'Support Medic' }
];

export const INITIAL_OBJECTIVES: Objective[] = [
  {
    id: 'obj_1',
    title: 'Discover Kabir Treasure Map in BR or Multiplayer Match',
    current: 1,
    target: 1,
    reward: '2,500 Free CP + Mythic Airdrop Weapon',
    icon: 'map',
    completed: true,
    claimed: false
  },
  {
    id: 'obj_2',
    title: 'Eliminate 25 Enemies with AK117, AK47, or SMRS Launcher',
    current: 21,
    target: 25,
    reward: 'AK117 Starry Camo + 1,000 CP',
    icon: 'crosshair',
    completed: false,
    claimed: false
  },
  {
    id: 'obj_3',
    title: 'Survive to Night 5 in Undead Zombie Siege',
    current: 4,
    target: 5,
    reward: 'Aether Crystal Camo & 2,000 Credits',
    icon: 'skull',
    completed: false,
    claimed: false
  },
  {
    id: 'obj_4',
    title: 'Reach Battle Pass Tier 50 & Player Level 150',
    current: 42,
    target: 50,
    reward: 'Super Saiyan Ki-Plasma Rifle Blueprint',
    icon: 'trophy',
    completed: false,
    claimed: false
  }
];
