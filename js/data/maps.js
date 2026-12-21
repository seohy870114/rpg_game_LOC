const Maps = {
  current: 'town',

  town: {
    name: '용사의 시작 마을 (평화의 안식처)',
    bgm: 'town',
    width: 16,
    height: 12,
    grid: [
      [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3],
      [3, 0, 0, 0, 0, 3, 5, 5, 5, 3, 5, 5, 5, 0, 0, 3],
      [3, 0, 9, 0, 0, 3, 4, 6, 4, 3, 4, 6, 4, 0, 0, 3],
      [3, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 3],
      [3, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 3, 3],
      [3, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 3],
      [3, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 3],
      [3, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 3],
      [3, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 3],
      [3, 2, 2, 1, 2, 2, 2, 0, 0, 2, 2, 1, 2, 2, 2, 3],
      [3, 2, 2, 1, 2, 2, 2, 0, 0, 2, 2, 1, 2, 2, 2, 3],
      [3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3]
    ],
    npcs: [
      { id: 'elder', name: '장로 에드워드', x: 7, y: 5, sprite: 'elder' },
      { id: 'bulletin_board', name: '안내 게시판', x: 5, y: 7, sprite: 'board' },
      { id: 'master_swordsman', name: '검사 전직관', x: 3, y: 4, sprite: 'master', targetJob: '검사' },
      { id: 'master_warrior_town', name: '전사 전직관', x: 5, y: 4, sprite: 'master', targetJob: '전사' },
      { id: 'master_mage', name: '마법사 전직관', x: 8, y: 4, sprite: 'master', targetJob: '마법사' },
      { id: 'merchant', name: '상인 로렌스', x: 6, y: 3, sprite: 'merchant' },
      { id: 'innkeeper', name: '여관주인 안나', x: 11, y: 3, sprite: 'inn' }
    ],
    portals: [
      { x: 3, y: 11, targetMap: 'forest', targetX: 3, targetY: 1 },
      { x: 11, y: 11, targetMap: 'forest', targetX: 11, targetY: 1 }
    ]
  },

  forest: {
    name: '속삭이는 숲 (도적 전직관)',
    bgm: 'forest',
    width: 16,
    height: 12,
    grid: [
      [3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3],
      [3, 0, 0, 1, 0, 0, 3, 0, 0, 3, 0, 1, 0, 0, 0, 3],
      [3, 0, 3, 1, 3, 0, 0, 0, 0, 0, 0, 1, 3, 3, 0, 3],
      [3, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 3],
      [3, 3, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 3, 0, 3],
      [3, 0, 0, 0, 3, 0, 1, 1, 1, 1, 0, 3, 0, 0, 0, 3],
      [3, 0, 3, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 3, 1, 1],
      [3, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3],
      [3, 3, 0, 0, 1, 0, 0, 0, 0, 0, 0, 3, 0, 3, 3, 3],
      [3, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 3],
      [3, 0, 3, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 3, 0, 3],
      [3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 3]
    ],
    npcs: [
      { id: 'master_rogue', name: '도적 전직관', x: 12, y: 4, sprite: 'master', targetJob: '도적' },
      { id: 'boss_king_slime', name: '거대 킹 슬라임', x: 7, y: 9, sprite: 'king_slime', isBossTrigger: true, bossKey: 'boss_king_slime' }
    ],
    portals: [
      { x: 3, y: 0, targetMap: 'town', targetX: 3, targetY: 10 },
      { x: 11, y: 0, targetMap: 'town', targetX: 11, targetY: 10 },
      { x: 15, y: 6, targetMap: 'cave', targetX: 1, targetY: 6 },
      { x: 7, y: 11, targetMap: 'dungeon', targetX: 7, targetY: 1 }
    ],
    encounterRate: 0.15,
    enemies: ['slime', 'goblin', 'wolf']
  },

  cave: {
    name: '버려진 바위 동굴 (전사 전직관)',
    bgm: 'cave',
    width: 16,
    height: 12,
    grid: [
      [8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8],
      [8, 7, 7, 7, 8, 7, 7, 7, 7, 7, 8, 7, 7, 7, 7, 8],
      [8, 7, 8, 7, 8, 7, 8, 8, 8, 7, 8, 7, 8, 8, 7, 8],
      [8, 7, 8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 7, 8, 8, 8, 7, 8, 8, 8, 7, 8, 8, 8, 7, 7, 8],
      [8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [1, 7, 7, 8, 8, 7, 8, 8, 8, 7, 8, 8, 7, 8, 7, 8],
      [8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 7, 8, 8, 8, 8, 7, 7, 7, 8, 8, 8, 8, 8, 7, 8],
      [8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 8, 8, 8, 8, 8, 8, 1, 8, 8, 8, 8, 8, 8, 8, 8]
    ],
    npcs: [
      { id: 'master_warrior', name: '전사 전직관', x: 5, y: 3, sprite: 'master', targetJob: '전사' },
      { id: 'boss_troll', name: '동굴 트롤 족장', x: 7, y: 9, sprite: 'troll', isBossTrigger: true, bossKey: 'boss_troll' }
    ],
    portals: [
      { x: 0, y: 6, targetMap: 'forest', targetX: 14, targetY: 6 },
      { x: 7, y: 11, targetMap: 'swamp', targetX: 7, targetY: 1 }
    ],
    encounterRate: 0.17,
    enemies: ['bat', 'spider', 'golem']
  },

  swamp: {
    name: '망령의 안개 늪지 (흑마법사 & 흑기사 전직관)',
    bgm: 'swamp',
    width: 16,
    height: 12,
    grid: [
      [8, 8, 8, 8, 8, 8, 8, 1, 8, 8, 8, 8, 8, 8, 8, 8],
      [8, 10, 10, 10, 8, 10, 10, 10, 10, 10, 8, 10, 10, 10, 10, 8],
      [8, 10, 8, 10, 8, 10, 8, 8, 8, 10, 8, 10, 8, 8, 10, 8],
      [8, 10, 8, 10, 10, 10, 10, 10, 10, 10, 10, 10, 8, 10, 10, 8],
      [8, 10, 8, 8, 8, 10, 8, 8, 8, 10, 8, 8, 8, 10, 10, 8],
      [8, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 8],
      [1, 10, 10, 8, 8, 10, 8, 8, 8, 10, 8, 8, 10, 8, 10, 8],
      [8, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 8],
      [8, 10, 8, 8, 8, 8, 10, 10, 10, 8, 8, 8, 8, 8, 10, 8],
      [8, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 8],
      [8, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 8],
      [8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8]
    ],
    npcs: [
      { id: 'master_warlock', name: '흑마법사 전직관', x: 4, y: 7, sprite: 'master', targetJob: '흑마법사' },
      { id: 'master_darkknight', name: '흑기사 전직관', x: 11, y: 7, sprite: 'master', targetJob: '흑기사' },
      { id: 'boss_lich', name: '심연의 리치', x: 7, y: 9, sprite: 'lich', isBossTrigger: true, bossKey: 'boss_lich' }
    ],
    portals: [
      { x: 7, y: 0, targetMap: 'cave', targetX: 7, targetY: 10 },
      { x: 0, y: 6, targetMap: 'snow', targetX: 14, targetY: 6 }
    ],
    encounterRate: 0.17,
    enemies: ['ghoul', 'wraith', 'hydra']
  },

  snow: {
    name: '얼어붙은 만년설원 (탱커 기사 전직관)',
    bgm: 'snow',
    width: 16,
    height: 12,
    grid: [
      [8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8],
      [8, 11, 11, 11, 8, 11, 11, 11, 11, 11, 8, 11, 11, 11, 11, 8],
      [8, 11, 8, 11, 8, 11, 8, 8, 8, 11, 8, 11, 8, 8, 11, 8],
      [8, 11, 8, 11, 11, 11, 11, 11, 11, 11, 11, 11, 8, 11, 11, 8],
      [8, 11, 8, 8, 8, 11, 8, 8, 8, 11, 8, 8, 8, 11, 11, 8],
      [8, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 8],
      [8, 11, 11, 8, 8, 11, 8, 8, 8, 11, 8, 8, 11, 8, 11, 1],
      [8, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 8],
      [8, 11, 8, 8, 8, 8, 11, 11, 11, 8, 8, 8, 8, 8, 11, 8],
      [8, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 8],
      [8, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 8],
      [8, 8, 8, 8, 8, 8, 8, 1, 8, 8, 8, 8, 8, 8, 8, 8]
    ],
    npcs: [
      { id: 'master_knight', name: '탱커 기사 전직관', x: 12, y: 7, sprite: 'master', targetJob: '탱커 기사' },
      { id: 'boss_wyrm', name: '빙룡 프로스트 웜', x: 7, y: 9, sprite: 'wyrm', isBossTrigger: true, bossKey: 'boss_frost_wyrm' }
    ],
    portals: [
      { x: 15, y: 6, targetMap: 'swamp', targetX: 1, targetY: 6 },
      { x: 7, y: 11, targetMap: 'volcano', targetX: 7, targetY: 1 }
    ],
    encounterRate: 0.18,
    enemies: ['frost_wolf', 'yeti', 'ice_spirit']
  },

  volcano: {
    name: '불타는 화산 심연 (힐러 전직관)',
    bgm: 'volcano',
    width: 16,
    height: 12,
    grid: [
      [8, 8, 8, 8, 8, 8, 8, 1, 8, 8, 8, 8, 8, 8, 8, 8],
      [8, 12, 12, 12, 8, 12, 12, 12, 12, 12, 8, 12, 12, 12, 12, 8],
      [8, 12, 8, 12, 8, 12, 8, 8, 8, 12, 8, 12, 8, 8, 12, 8],
      [8, 12, 8, 12, 12, 12, 12, 12, 12, 12, 12, 12, 8, 12, 12, 8],
      [8, 12, 8, 8, 8, 12, 8, 8, 8, 12, 8, 8, 8, 12, 12, 8],
      [8, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 8],
      [8, 12, 12, 8, 8, 12, 8, 8, 8, 12, 8, 8, 12, 8, 12, 8],
      [8, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 8],
      [8, 12, 8, 8, 8, 8, 12, 12, 12, 8, 8, 8, 8, 8, 12, 8],
      [8, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 8],
      [8, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 8],
      [8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8]
    ],
    npcs: [
      { id: 'master_healer', name: '힐러 전직관', x: 4, y: 7, sprite: 'master', targetJob: '힐러' },
      { id: 'boss_balrog', name: '염제 발록', x: 7, y: 9, sprite: 'balrog', isBossTrigger: true, bossKey: 'boss_balrog' }
    ],
    portals: [
      { x: 7, y: 0, targetMap: 'snow', targetX: 7, targetY: 10 }
    ],
    encounterRate: 0.19,
    enemies: ['hell_hound', 'lava_titan', 'ifrit']
  },

  dungeon: {
    name: '어둠의 성채 심연 (90~100Lv 사냥터)',
    bgm: 'boss',
    width: 16,
    height: 12,
    grid: [
      [8, 8, 8, 8, 8, 8, 8, 7, 8, 8, 8, 8, 8, 8, 8, 8],
      [8, 7, 7, 7, 8, 7, 7, 7, 7, 7, 8, 7, 7, 7, 7, 8],
      [8, 7, 8, 7, 8, 7, 8, 8, 8, 7, 8, 7, 8, 8, 7, 8],
      [8, 7, 8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 7, 8, 8, 8, 7, 8, 8, 8, 7, 8, 8, 8, 7, 7, 8],
      [8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 8, 7, 8, 8, 7, 8, 8, 8, 7, 8, 8, 7, 8, 8, 8],
      [8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 7, 8, 8, 8, 8, 7, 7, 7, 8, 8, 8, 8, 8, 7, 8],
      [8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 8, 8, 8, 8, 8, 8, 7, 8, 8, 8, 8, 8, 8, 8, 8]
    ],
    npcs: [
      { id: 'master_darkknight_dungeon', name: '흑기사 전직관', x: 4, y: 9, sprite: 'master', targetJob: '흑기사' }
    ],
    portals: [
      { x: 7, y: 0, targetMap: 'forest', targetX: 7, targetY: 10 },
      { x: 7, y: 11, targetMap: 'dragon_nest', targetX: 7, targetY: 1 }
    ],
    encounterRate: 0.19,
    enemies: ['dark_knight', 'death_priest']
  },

  dragon_nest: {
    name: '🐉 흑룡의 둥지 (고대 흑룡 단독 보스 구역)',
    bgm: 'boss',
    width: 16,
    height: 12,
    grid: [
      [8, 8, 8, 8, 8, 8, 8, 7, 8, 8, 8, 8, 8, 8, 8, 8],
      [8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 7, 8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 7, 8],
      [8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 7, 7, 8, 7, 7, 7, 7, 7, 7, 7, 7, 8, 7, 7, 8],
      [8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 7, 7, 8, 7, 7, 7, 7, 7, 7, 7, 7, 8, 7, 7, 8],
      [8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 7, 8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 7, 8],
      [8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
      [8, 8, 8, 8, 8, 8, 8, 7, 8, 8, 8, 8, 8, 8, 8, 8]
    ],
    npcs: [
      { id: 'boss_dragon', name: '고대 흑룡', x: 7, y: 6, sprite: 'dragon', isBossTrigger: true, bossKey: 'boss_dragon' }
    ],
    portals: [
      { x: 7, y: 0, targetMap: 'dungeon', targetX: 7, targetY: 10 },
      { x: 7, y: 11, targetMap: 'olympus', targetX: 7, targetY: 1 }
    ],
    encounterRate: 0,
    enemies: []
  },

  olympus: {
    name: '⚡ 올림포스 성역 (12신 & 가이아 보스 13인)',
    bgm: 'boss',
    width: 16,
    height: 12,
    grid: [
      [15, 15, 15, 15, 15, 15, 15, 13, 15, 15, 15, 15, 15, 15, 15, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 15, 15, 15, 15, 15, 15, 13, 15, 15, 15, 15, 15, 15, 15, 15]
    ],
    npcs: [
      { id: 'god_hestia', name: '헤스티아', x: 2, y: 2, sprite: 'god_hestia', isBossTrigger: true, bossKey: 'god_hestia' },
      { id: 'god_demeter', name: '데메테르', x: 2, y: 4, sprite: 'god_demeter', isBossTrigger: true, bossKey: 'god_demeter' },
      { id: 'god_hermes', name: '헤르메스', x: 2, y: 6, sprite: 'god_hermes', isBossTrigger: true, bossKey: 'god_hermes' },
      { id: 'god_artemis', name: '아르테미스', x: 2, y: 8, sprite: 'god_artemis', isBossTrigger: true, bossKey: 'god_artemis' },
      { id: 'god_apollo', name: '아폴론', x: 4, y: 3, sprite: 'god_apollo', isBossTrigger: true, bossKey: 'god_apollo' },
      { id: 'god_hephaestus', name: '헤파이스토스', x: 4, y: 7, sprite: 'god_hephaestus', isBossTrigger: true, bossKey: 'god_hephaestus' },
      { id: 'god_aphrodite', name: '아프로디테', x: 13, y: 2, sprite: 'god_aphrodite', isBossTrigger: true, bossKey: 'god_aphrodite' },
      { id: 'god_ares', name: '아레스', x: 13, y: 4, sprite: 'god_ares', isBossTrigger: true, bossKey: 'god_ares' },
      { id: 'god_athena', name: '아테나', x: 13, y: 6, sprite: 'god_athena', isBossTrigger: true, bossKey: 'god_athena' },
      { id: 'god_hera', name: '헤라', x: 13, y: 8, sprite: 'god_hera', isBossTrigger: true, bossKey: 'god_hera' },
      { id: 'god_poseidon', name: '포세이돈', x: 11, y: 4, sprite: 'god_poseidon', isBossTrigger: true, bossKey: 'god_poseidon' },
      { id: 'boss_zeus', name: '제우스', x: 7, y: 4, sprite: 'zeus', isBossTrigger: true, bossKey: 'boss_zeus' },
      { id: 'boss_gaia', name: '가이아', x: 7, y: 8, sprite: 'gaia', isBossTrigger: true, bossKey: 'boss_gaia' }
    ],
    portals: [
      { x: 7, y: 0, targetMap: 'dragon_nest', targetX: 7, targetY: 10 },
      { x: 7, y: 11, targetMap: 'creator_nest', targetX: 7, targetY: 1 }
    ],
    encounterRate: 0,
    enemies: []
  },

  creator_nest: {
    name: '👑 창조신의 둥지 (골드 드래곤 단독 보스 구역)',
    bgm: 'boss',
    width: 16,
    height: 12,
    grid: [
      [15, 15, 15, 15, 15, 15, 15, 13, 15, 15, 15, 15, 15, 15, 15, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 13, 14, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 14, 13, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 13, 13, 13, 14, 13, 13, 13, 13, 13, 13, 14, 13, 13, 13, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 13, 13, 13, 14, 13, 13, 13, 13, 13, 13, 14, 13, 13, 13, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 13, 14, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 14, 13, 15],
      [15, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 15],
      [15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15]
    ],
    npcs: [
      { id: 'boss_gold_dragon', name: '골드 드래곤', x: 7, y: 6, sprite: 'gold_dragon', isBossTrigger: true, bossKey: 'boss_gold_dragon' }
    ],
    portals: [
      { x: 7, y: 0, targetMap: 'olympus', targetX: 7, targetY: 10 }
    ],
    encounterRate: 0,
    enemies: []
  }
};
