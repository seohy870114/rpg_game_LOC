DB.monsters = {
  // Zone 1: Forest (1~10Lv)
  slime: { name: '숲 슬라임', level: 1, hp: 180, maxHp: 180, atk: 40, def: 4, exp: 70, gold: 60, sprite: 'slime' },
  goblin: { name: '숲 고블린', level: 4, hp: 340, maxHp: 340, atk: 72, def: 8, exp: 150, gold: 110, sprite: 'goblin' },
  wolf: { name: '사나운 늑대', level: 8, hp: 560, maxHp: 560, atk: 112, def: 14, exp: 260, gold: 180, sprite: 'wolf' },
  boss_king_slime: { name: '👑 거대 숲 킹슬라임', level: 12, hp: 2700, maxHp: 2700, atk: 270, def: 25, exp: 1800, gold: 2400, sprite: 'king_slime', boss: true },

  // Zone 2: Cave (10~25Lv)
  bat: { name: '동굴 흡혈박쥐', level: 14, hp: 880, maxHp: 880, atk: 208, def: 28, exp: 560, gold: 360, sprite: 'bat' },
  spider: { name: '맹독 거미', level: 18, hp: 1400, maxHp: 1400, atk: 288, def: 44, exp: 900, gold: 560, sprite: 'spider' },
  golem: { name: '바위 골렘', level: 23, hp: 2080, maxHp: 2080, atk: 392, def: 76, exp: 1400, gold: 840, sprite: 'golem' },
  boss_troll: { name: '👑 동굴 트롤 족장', level: 27, hp: 8100, maxHp: 8100, atk: 810, def: 80, exp: 6600, gold: 7500, sprite: 'troll', boss: true },

  // Zone 3: Swamp (25~45Lv)
  ghoul: { name: '늪지 구울', level: 30, hp: 3000, maxHp: 3000, atk: 600, def: 100, exp: 2400, gold: 1200, sprite: 'ghoul' },
  wraith: { name: '망령 사령', level: 37, hp: 4400, maxHp: 4400, atk: 780, def: 130, exp: 3800, gold: 1900, sprite: 'wraith' },
  hydra: { name: '독늪 히드라', level: 43, hp: 6600, maxHp: 6600, atk: 1000, def: 170, exp: 6000, gold: 3200, sprite: 'hydra' },
  boss_lich: { name: '👑 심연의 네크로맨서 리치', level: 47, hp: 25200, maxHp: 25200, atk: 1980, def: 180, exp: 24000, gold: 18000, sprite: 'lich', boss: true },

  // Zone 4: Snow (45~70Lv)
  frost_wolf: { name: '서리 은빛늑대', level: 50, hp: 9600, maxHp: 9600, atk: 1440, def: 240, exp: 11000, gold: 4800, sprite: 'wolf' },
  yeti: { name: '설산 예티 거인', level: 59, hp: 14400, maxHp: 14400, atk: 1840, def: 320, exp: 17000, gold: 7600, sprite: 'yeti' },
  ice_spirit: { name: '빙설의 서리정령', level: 67, hp: 19200, maxHp: 19200, atk: 2320, def: 390, exp: 26000, gold: 11000, sprite: 'spirit' },
  boss_frost_wyrm: { name: '👑 설원의 빙룡 프로스트 웜', level: 72, hp: 72000, maxHp: 72000, atk: 4320, def: 360, exp: 96000, gold: 54000, sprite: 'wyrm', boss: true },

  // Zone 5: Volcano (70~90Lv)
  hell_hound: { name: '지옥불 케르베로스', level: 75, hp: 28800, maxHp: 28800, atk: 3280, def: 540, exp: 44000, gold: 18000, sprite: 'wolf' },
  lava_titan: { name: '용암 마그마 타이탄', level: 83, hp: 39200, maxHp: 39200, atk: 4000, def: 680, exp: 64000, gold: 28000, sprite: 'golem' },
  ifrit: { name: '화염의 마신 이프리트', level: 89, hp: 54000, maxHp: 54000, atk: 4800, def: 800, exp: 90000, gold: 40000, sprite: 'ifrit' },
  boss_balrog: { name: '👑 지옥의 군주 염제 발록', level: 92, hp: 168000, maxHp: 168000, atk: 8880, def: 750, exp: 270000, gold: 135000, sprite: 'balrog', boss: true },

  // Zone 6: Dungeon Citadel (90~100Lv, 일반 몹)
  dark_knight: { name: '어둠의 성채 흑기사', level: 93, hp: 180000, maxHp: 180000, atk: 15800, def: 1200, exp: 325000, gold: 125000, sprite: 'guard' },
  death_priest: { name: '파멸의 데스 프리스트', level: 97, hp: 220000, maxHp: 220000, atk: 18200, def: 1400, exp: 425000, gold: 175000, sprite: 'lich' },

  // Advancement Trial Bosses
  trial_boss_tier2: { name: '⚔️ [2차 전직 시험관] 환영의 수호자', level: 22, hp: 13200, maxHp: 13200, atk: 930, def: 90, exp: 9000, gold: 4500, sprite: 'guard', isTrial: true },
  trial_boss_tier3: { name: '🔮 [3차 전직 시험관] 각성의 그림자', level: 52, hp: 51000, maxHp: 51000, atk: 3120, def: 280, exp: 54000, gold: 24000, sprite: 'lich', isTrial: true },
  trial_boss_tier4: { name: '👑 [4차 최종 전직 시험관] 전설의 마스터 영혼', level: 100, hp: 228000, maxHp: 228000, atk: 10800, def: 950, exp: 300000, gold: 150000, sprite: 'dragon', isTrial: true },

  // Zone 7: 흑룡의 둥지 (메인 엔딩 보스)
  boss_dragon: { name: '👑 어둠의 패왕 고대 흑룡 (메인 보스)', level: 100, hp: 840000, maxHp: 840000, atk: 28800, def: 2400, exp: 1800000, gold: 600000, sprite: 'dragon', boss: true },

  // Zone 8: 올림포스 12신 (Lv.150~200, 제우스가 최강)
  god_hestia: { name: '🔥 [12신] 화로의 여신 헤스티아', level: 150, hp: 950000, maxHp: 950000, atk: 34000, def: 3200, exp: 2200000, gold: 800000, sprite: 'god_hestia', boss: true, olympian: true },
  god_demeter: { name: '🌾 [12신] 대지의 풍요 데메테르', level: 154, hp: 1100000, maxHp: 1100000, atk: 36500, def: 3600, exp: 2500000, gold: 900000, sprite: 'god_demeter', boss: true, olympian: true },
  god_hermes: { name: '🪽 [12신] 질풍의 전령 헤르메스', level: 158, hp: 1250000, maxHp: 1250000, atk: 39000, def: 4000, exp: 2800000, gold: 1050000, sprite: 'god_hermes', boss: true, olympian: true },
  god_artemis: { name: '🌙 [12신] 달과 사냥 아르테미스', level: 162, hp: 1400000, maxHp: 1400000, atk: 42000, def: 4400, exp: 3200000, gold: 1200000, sprite: 'god_artemis', boss: true, olympian: true },
  god_apollo: { name: '☀️ [12신] 태양의 신 아폴론', level: 166, hp: 1550000, maxHp: 1550000, atk: 45000, def: 4900, exp: 3600000, gold: 1400000, sprite: 'god_apollo', boss: true, olympian: true },
  god_hephaestus: { name: '🔨 [12신] 대장장이 헤파이스토스', level: 170, hp: 1750000, maxHp: 1750000, atk: 48000, def: 5500, exp: 4100000, gold: 1600000, sprite: 'god_hephaestus', boss: true, olympian: true },
  god_aphrodite: { name: '💖 [12신] 미와 매혹 아프로디테', level: 174, hp: 1900000, maxHp: 1900000, atk: 51000, def: 6000, exp: 4600000, gold: 1850000, sprite: 'god_aphrodite', boss: true, olympian: true },
  god_ares: { name: '⚔️ [12신] 전쟁의 신 아레스', level: 178, hp: 2100000, maxHp: 2100000, atk: 55000, def: 6600, exp: 5200000, gold: 2100000, sprite: 'god_ares', boss: true, olympian: true },
  god_athena: { name: '🦉 [12신] 지혜의 여신 아테나', level: 183, hp: 2300000, maxHp: 2300000, atk: 58000, def: 7400, exp: 6000000, gold: 2500000, sprite: 'god_athena', boss: true, olympian: true },
  god_hera: { name: '👑 [12신] 신들의 여왕 헤라', level: 188, hp: 2500000, maxHp: 2500000, atk: 61500, def: 8200, exp: 7000000, gold: 3000000, sprite: 'god_hera', boss: true, olympian: true },
  god_poseidon: { name: '🔱 [12신] 바다의 황제 포세이돈', level: 194, hp: 2650000, maxHp: 2650000, atk: 64500, def: 9000, exp: 8200000, gold: 3800000, sprite: 'god_poseidon', boss: true, olympian: true },
  boss_zeus: { name: '⚡ [12신 최강] 번개의 신 제우스', level: 200, hp: 2800000, maxHp: 2800000, atk: 68000, def: 9800, exp: 10000000, gold: 5000000, sprite: 'zeus', boss: true, olympian: true },

  // Zone 8: 대지의 모신 가이아 (Lv.300 — Lv.1000 해금 + +1000 스탯버튼 + 크로노스 드랍)
  boss_gaia: { name: '🌍 [태초의 여신] 대지의 어머니 가이아', level: 300, hp: 9500000, maxHp: 9500000, atk: 95000, def: 16000, exp: 15000000, gold: 12000000, sprite: 'gaia', boss: true },

  // Zone 9: 창조신의 둥지 (Lv.500 — 진짜 엔딩 + 골드드래곤의 날개 드랍)
  boss_gold_dragon: { name: '👑 [창조신·진 최종보스] 창조의 골드 드래곤', level: 500, hp: 38000000, maxHp: 38000000, atk: 175000, def: 28000, exp: 50000000, gold: 30000000, sprite: 'gold_dragon', boss: true }
};

Object.keys(DB.monsters).forEach(key => {
  DB.monsters[key].key = key;
  if (DB.monsters[key].boss) DB.monsters[key].bossKey = key;
});
