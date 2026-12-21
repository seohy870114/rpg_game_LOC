const SKILL_VFX_MAP = {
  // 기본
  slash: { kind: 'slash_arc', c1: '#ecf0f1', c2: '#f39c12', c3: '#ffffff', count: 1, scale: 0.9, duration: 24 },
  first_aid: { kind: 'heal_aura', c1: '#2ecc71', c2: '#a8ff78', c3: '#ffffff', count: 10, scale: 0.9, duration: 34 },

  // 검사
  sword_double: { kind: 'slash_arc', c1: '#74b9ff', c2: '#00cec9', c3: '#ffffff', count: 2, scale: 1.05, duration: 28 },
  sword_wave: { kind: 'vacuum_wave', c1: '#00d2d3', c2: '#3498db', c3: '#ffffff', count: 2, scale: 1.1, duration: 32 },
  sword_quick: { kind: 'flash_cut', c1: '#f1c40f', c2: '#e74c3c', c3: '#ffffff', count: 1, scale: 1.25, duration: 30, flash: true },
  sword_storm: { kind: 'slash_arc', c1: '#00d2d3', c2: '#f1c40f', c3: '#ffffff', count: 7, scale: 1.25, duration: 38 },
  sword_ultimate: { kind: 'sword_rain', c1: '#f1c40f', c2: '#00d2d3', c3: '#ffffff', count: 8, scale: 1.2, duration: 42, flash: true },
  sword_god: { kind: 'sword_rain', c1: '#ffeaa7', c2: '#f39c12', c3: '#00ffff', count: 14, scale: 1.5, duration: 50, flash: true, rune: true },

  // 마법사
  fireball: { kind: 'fire_blast', c1: '#ff6b35', c2: '#f7931e', c3: '#fff275', count: 14, scale: 1.0, duration: 34 },
  chain_lightning: { kind: 'lightning', c1: '#00d2d3', c2: '#74b9ff', c3: '#ffffff', count: 3, scale: 1.15, duration: 32, flash: true },
  frost_nova: { kind: 'ice_burst', c1: '#74b9ff', c2: '#00d2d3', c3: '#ffffff', count: 8, scale: 1.15, duration: 38 },
  meteor_strike: { kind: 'meteor', c1: '#e74c3c', c2: '#f39c12', c3: '#ffeaa7', count: 18, scale: 1.35, duration: 46, flash: true },
  absolute_zero: { kind: 'ice_burst', c1: '#00a8ff', c2: '#dff9fb', c3: '#ffffff', count: 14, scale: 1.45, duration: 46, flash: true },
  supernova: { kind: 'supernova', c1: '#ff9ff3', c2: '#00d2d3', c3: '#feca57', count: 16, scale: 1.55, duration: 54, flash: true },

  // 도적
  poison_stab: { kind: 'poison_fog', c1: '#2ecc71', c2: '#a3cb38', c3: '#c4e538', count: 12, scale: 0.95, duration: 32 },
  shadow_assault: { kind: 'slash_arc', c1: '#8e44ad', c2: '#2c3e50', c3: '#e056fd', count: 3, scale: 1.15, duration: 30 },
  stealth_strike: { kind: 'flash_cut', c1: '#ff4757', c2: '#8e44ad', c3: '#ffffff', count: 2, scale: 1.2, duration: 30 },
  thousand_daggers: { kind: 'dagger_barrage', c1: '#a29bfe', c2: '#dfe6e9', c3: '#e056fd', count: 12, scale: 1.2, duration: 38 },
  deadly_fog: { kind: 'poison_fog', c1: '#6c5ce7', c2: '#00b894', c3: '#a29bfe', count: 20, scale: 1.35, duration: 42 },
  zero_kill: { kind: 'flash_cut', c1: '#e84393', c2: '#6c5ce7', c3: '#ffffff', count: 4, scale: 1.45, duration: 46, flash: true },

  // 전사
  berserk_strike: { kind: 'earth_smash', c1: '#e74c3c', c2: '#f39c12', c3: '#ffffff', count: 8, scale: 1.0, duration: 30 },
  earth_crush: { kind: 'earth_smash', c1: '#d35400', c2: '#e67e22', c3: '#f1c40f', count: 12, scale: 1.2, duration: 36 },
  battle_cry: { kind: 'supernova', c1: '#e74c3c', c2: '#ff7675', c3: '#fdcb6e', count: 10, scale: 1.15, duration: 34 },
  gigantic_break: { kind: 'slash_arc', c1: '#ff4757', c2: '#ffa502', c3: '#ffffff', count: 3, scale: 1.35, duration: 34 },
  whirlwind_axe: { kind: 'slash_arc', c1: '#e74c3c', c2: '#f39c12', c3: '#ffeaa7', count: 8, scale: 1.35, duration: 40 },
  titan_annihilation: { kind: 'earth_smash', c1: '#ff3838', c2: '#ff9f1a', c3: '#fff200', count: 20, scale: 1.6, duration: 50, flash: true },

  // 흑마법사
  dark_bolt: { kind: 'vacuum_wave', c1: '#8e44ad', c2: '#2d144b', c3: '#e056fd', count: 3, scale: 1.0, duration: 30 },
  life_drain: { kind: 'dark_vortex', c1: '#e84393', c2: '#8e44ad', c3: '#ff7675', count: 10, scale: 1.05, duration: 38, drain: true },
  soul_shackle: { kind: 'dark_vortex', c1: '#9b59b6', c2: '#341f97', c3: '#d2b4de', count: 12, scale: 1.15, duration: 38, rune: true },
  curse_decay: { kind: 'dark_vortex', c1: '#6c5ce7', c2: '#00b894', c3: '#e056fd', count: 14, scale: 1.25, duration: 42, drain: true, rune: true },
  abyss_blackhole: { kind: 'dark_vortex', c1: '#2c003e', c2: '#9b59b6', c3: '#00d2d3', count: 18, scale: 1.45, duration: 48, drain: true, rune: true, flash: true },
  death_harvest: { kind: 'slash_arc', c1: '#8e44ad', c2: '#ff4757', c3: '#f5f6fa', count: 5, scale: 1.45, duration: 46, drain: true, flash: true },
  abyss_eclipse: { kind: 'supernova', c1: '#4a0072', c2: '#ff3838', c3: '#e056fd', count: 20, scale: 1.65, duration: 54, drain: true, rune: true, flash: true },

  // 탱커 기사
  shield_bash: { kind: 'earth_smash', c1: '#3498db', c2: '#f1c40f', c3: '#ffffff', count: 8, scale: 0.95, duration: 28 },
  iron_will: { kind: 'shield_dome', c1: '#3498db', c2: '#74b9ff', c3: '#ffffff', count: 10, scale: 1.05, duration: 36 },
  holy_retribution: { kind: 'holy_pillar', c1: '#f1c40f', c2: '#3498db', c3: '#ffffff', count: 10, scale: 1.15, duration: 36 },
  taunt_counter: { kind: 'slash_arc', c1: '#f39c12', c2: '#3498db', c3: '#ffffff', count: 3, scale: 1.15, duration: 32 },
  aegis_fortress: { kind: 'shield_dome', c1: '#f1c40f', c2: '#00d2d3', c3: '#ffffff', count: 14, scale: 1.25, duration: 40 },
  shield_burst: { kind: 'supernova', c1: '#f1c40f', c2: '#3498db', c3: '#ffffff', count: 14, scale: 1.35, duration: 42 },
  immortal_sanctuary: { kind: 'holy_pillar', c1: '#ffeaa7', c2: '#00d2d3', c3: '#ffffff', count: 16, scale: 1.45, duration: 48, flash: true },

  // 힐러
  holy_smite: { kind: 'holy_pillar', c1: '#f9ca24', c2: '#f6e58d', c3: '#ffffff', count: 8, scale: 1.0, duration: 32 },
  holy_heal: { kind: 'heal_aura', c1: '#f1c40f', c2: '#2ecc71', c3: '#ffffff', count: 14, scale: 1.15, duration: 38 },
  divine_blessing: { kind: 'holy_pillar', c1: '#ffeaa7', c2: '#2ecc71', c3: '#ffffff', count: 12, scale: 1.15, duration: 36 },
  shine_blast: { kind: 'supernova', c1: '#f1c40f', c2: '#ffeaa7', c3: '#ffffff', count: 14, scale: 1.25, duration: 40 },
  divine_judgment: { kind: 'holy_pillar', c1: '#f39c12', c2: '#ffeaa7', c3: '#ffffff', count: 16, scale: 1.4, duration: 44, flash: true },
  sanctuary_heal: { kind: 'heal_aura', c1: '#ffeaa7', c2: '#00d2d3', c3: '#ffffff', count: 18, scale: 1.35, duration: 44 },
  genesis_miracle: { kind: 'supernova', c1: '#ffeaa7', c2: '#00d2d3', c3: '#ff9ff3', count: 20, scale: 1.55, duration: 52, flash: true },

  // 흑기사
  dark_blade: { kind: 'slash_arc', c1: '#6c5ce7', c2: '#c0392b', c3: '#ffffff', count: 2, scale: 1.1, duration: 30 },
  abyss_shield: { kind: 'shield_dome', c1: '#8e44ad', c2: '#2d144b', c3: '#e056fd', count: 12, scale: 1.1, duration: 36 },
  soul_crush: { kind: 'earth_smash', c1: '#8e44ad', c2: '#e84393', c3: '#ffffff', count: 12, scale: 1.2, duration: 36, drain: true },
  hell_flame: { kind: 'fire_blast', c1: '#2d144b', c2: '#e74c3c', c3: '#ff9ff3', count: 16, scale: 1.3, duration: 40 },
  chaos_execution: { kind: 'flash_cut', c1: '#c0392b', c2: '#8e44ad', c3: '#ffffff', count: 4, scale: 1.4, duration: 42, flash: true },
  immortal_darkness: { kind: 'heal_aura', c1: '#9b59b6', c2: '#f1c40f', c3: '#e84393', count: 16, scale: 1.3, duration: 42 },
  god_slayer_strike: { kind: 'flash_cut', c1: '#ff3838', c2: '#6c5ce7', c3: '#ffeaa7', count: 6, scale: 1.6, duration: 50, drain: true, flash: true },
  abyss_apocalypse: { kind: 'supernova', c1: '#1e002e', c2: '#ff3838', c3: '#f1c40f', count: 22, scale: 1.7, duration: 56, rune: true, flash: true },

  // 특수 무기 기본 공격 이펙트
  weapon_lightning: { kind: 'lightning', c1: '#00ffff', c2: '#f1c40f', c3: '#ffffff', count: 4, scale: 1.3, duration: 32, flash: true },
  weapon_chronos: { kind: 'flash_cut', c1: '#f1c40f', c2: '#00d2d3', c3: '#ffffff', count: 4, scale: 1.4, duration: 32, flash: true },

  // 적/보스 전용 스킬 이펙트
  enemy_acid: { kind: 'poison_fog', c1: '#2ecc71', c2: '#badc58', c3: '#ffffff', count: 12, scale: 1.0, duration: 32 },
  enemy_slash: { kind: 'slash_arc', c1: '#ff7675', c2: '#d63031', c3: '#ffffff', count: 2, scale: 1.0, duration: 28 },
  enemy_bite: { kind: 'dagger_barrage', c1: '#ff6b6b', c2: '#ee5253', c3: '#ffffff', count: 6, scale: 1.0, duration: 28 },
  enemy_drain: { kind: 'dark_vortex', c1: '#c0392b', c2: '#8e44ad', c3: '#ff7675', count: 10, scale: 1.0, duration: 34 },
  enemy_web: { kind: 'poison_fog', c1: '#dfe6e9', c2: '#00b894', c3: '#ffffff', count: 12, scale: 1.05, duration: 32 },
  enemy_rock: { kind: 'earth_smash', c1: '#7f8c8d', c2: '#d35400', c3: '#f1c40f', count: 12, scale: 1.15, duration: 34 },
  enemy_ghost: { kind: 'dark_vortex', c1: '#74b9ff', c2: '#6c5ce7', c3: '#ffffff', count: 12, scale: 1.1, duration: 36 },
  enemy_ice: { kind: 'ice_burst', c1: '#74b9ff', c2: '#00d2d3', c3: '#ffffff', count: 12, scale: 1.2, duration: 38 },
  enemy_fire: { kind: 'fire_blast', c1: '#ff4757', c2: '#ffa502', c3: '#fff200', count: 14, scale: 1.25, duration: 38 },
  enemy_boss_slime: { kind: 'earth_smash', c1: '#2ecc71', c2: '#f1c40f', c3: '#ffffff', count: 16, scale: 1.35, duration: 40, flash: true },
  enemy_boss_lich: { kind: 'dark_vortex', c1: '#8e44ad', c2: '#e74c3c', c3: '#d2b4de', count: 16, scale: 1.4, duration: 44, rune: true },
  enemy_boss_wyrm: { kind: 'ice_burst', c1: '#00d2d3', c2: '#74b9ff', c3: '#ffffff', count: 18, scale: 1.45, duration: 44, flash: true },
  enemy_boss_balrog: { kind: 'meteor', c1: '#c0392b', c2: '#f39c12', c3: '#ffeaa7', count: 18, scale: 1.5, duration: 46, flash: true },
  enemy_boss_dragon: { kind: 'dark_vortex', c1: '#1a002b', c2: '#ff3838', c3: '#9b59b6', count: 22, scale: 1.65, duration: 52, rune: true, flash: true },
  enemy_zeus_bolt: { kind: 'lightning', c1: '#00d2d3', c2: '#f1c40f', c3: '#ffffff', count: 4, scale: 1.45, duration: 40, flash: true },
  enemy_zeus_storm: { kind: 'lightning', c1: '#00ffff', c2: '#74b9ff', c3: '#f1c40f', count: 7, scale: 1.6, duration: 46, flash: true },
  enemy_zeus_judgment: { kind: 'supernova', c1: '#00d2d3', c2: '#f1c40f', c3: '#ffffff', count: 24, scale: 1.75, duration: 54, flash: true },
  enemy_olympian_holy: { kind: 'holy_pillar', c1: '#f1c40f', c2: '#74b9ff', c3: '#ffffff', count: 16, scale: 1.45, duration: 44, flash: true },
  enemy_poseidon_wave: { kind: 'ice_burst', c1: '#0984e3', c2: '#00d2d3', c3: '#ffffff', count: 18, scale: 1.55, duration: 46, flash: true },
  enemy_gaia_terra: { kind: 'earth_smash', c1: '#2ecc71', c2: '#f1c40f', c3: '#ffffff', count: 22, scale: 1.7, duration: 52, flash: true },
  enemy_gold_dragon: { kind: 'supernova', c1: '#f1c40f', c2: '#ff9f43', c3: '#ffffff', count: 28, scale: 1.9, duration: 58, flash: true }
};
