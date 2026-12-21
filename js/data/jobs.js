const DB = {
  jobs: {
    adventurer: {
      name: '모험가',
      role: 'hybrid',
      desc: '초보 모험가입니다. 10레벨에 도달하면 각 대륙에 위치한 전직관을 통해 전직할 수 있습니다.'
    },
    검사: {
      name: '검사',
      role: 'melee',
      location: '마을 (용사의 시작 마을)',
      tiers: [
        { tier: 1, name: '검사', reqLv: 10, cost: 0, skills: ['slash', 'sword_double'], desc: '날카로운 검술과 연속 베기의 근접 전문가' },
        { tier: 2, name: '검사 [소드마스터]', reqLv: 20, cost: 5000, skills: ['sword_wave', 'sword_quick'], desc: '검기를 방출하고 적의 빈틈을 찌르는 2차 전직' },
        { tier: 3, name: '검사 [검성]', reqLv: 50, cost: 35000, skills: ['sword_storm', 'sword_ultimate'], desc: '검의 극의에 도달하여 전장을 가르는 3차 전직' },
        { tier: 4, name: '검사 [검황]', reqLv: 100, cost: 150000, skills: ['sword_god'], desc: '신검의 영역에 오른 최강의 최종전직' }
      ]
    },
    마법사: {
      name: '마법사',
      role: 'magic',
      location: '마을 (용사의 시작 마을)',
      tiers: [
        { tier: 1, name: '마법사', reqLv: 10, cost: 0, skills: ['fireball', 'first_aid'], desc: '원소의 불꽃으로 적을 태우는 마력 전문가' },
        { tier: 2, name: '마법사 [아크메이지]', reqLv: 20, cost: 5000, skills: ['chain_lightning', 'frost_nova'], desc: '번개와 얼음 마법을 자유자재로 구사하는 2차 전직' },
        { tier: 3, name: '마법사 [엘리멘탈마스터]', reqLv: 50, cost: 35000, skills: ['meteor_strike', 'absolute_zero'], desc: '하늘에서 운석을 떨어뜨리는 3차 전직' },
        { tier: 4, name: '마법사 [그랜드메이거스]', reqLv: 100, cost: 150000, skills: ['supernova'], desc: '시공간을 뒤흔드는 초월적 마력의 최종전직' }
      ]
    },
    도적: {
      name: '도적',
      role: 'melee',
      location: '속삭이는 숲',
      tiers: [
        { tier: 1, name: '도적', reqLv: 10, cost: 0, skills: ['poison_stab', 'slash'], desc: '치명타와 회피, 맹독 공격의 암살 전문가' },
        { tier: 2, name: '도적 [어쌔신]', reqLv: 20, cost: 5000, skills: ['shadow_assault', 'stealth_strike'], desc: '그림자 속에서 확정 치명타를 가하는 2차 전직' },
        { tier: 3, name: '도적 [섀도우로드]', reqLv: 50, cost: 35000, skills: ['thousand_daggers', 'deadly_fog'], desc: '천 개의 단검으로 적을 절명시키는 3차 전직' },
        { tier: 4, name: '도적 [나이트메어]', reqLv: 100, cost: 150000, skills: ['zero_kill'], desc: '죽음의 사신과도 같은 환영 암살의 최종전직' }
      ]
    },
    전사: {
      name: '전사',
      role: 'melee',
      location: '버려진 바위 동굴',
      tiers: [
        { tier: 1, name: '전사', reqLv: 10, cost: 0, skills: ['berserk_strike', 'slash'], desc: '거대한 완력으로 뼈를 부수는 물리 파괴 전문가' },
        { tier: 2, name: '전사 [버서커]', reqLv: 20, cost: 5000, skills: ['earth_crush', 'battle_cry'], desc: '대지를 가르고 전장을 뒤흔드는 2차 전직' },
        { tier: 3, name: '전사 [워로드]', reqLv: 50, cost: 35000, skills: ['gigantic_break', 'whirlwind_axe'], desc: '적진을 홀로 궤멸시키는 불굴의 3차 전직' },
        { tier: 4, name: '전사 [기간틱 워리어]', reqLv: 100, cost: 150000, skills: ['titan_annihilation'], desc: '신화의 거인조차 일격에 분쇄하는 최종전직' }
      ]
    },
    흑마법사: {
      name: '흑마법사',
      role: 'magic',
      location: '망령의 안개 늪지',
      tiers: [
        { tier: 1, name: '흑마법사', reqLv: 10, cost: 0, skills: ['dark_bolt', 'life_drain'], desc: '암흑의 저주와 흡혈을 구사하는 마력 전문가. 흑기사와 함께 최상위권 위력을 지닙니다.' },
        { tier: 2, name: '흑마법사 [워록]', reqLv: 20, cost: 5000, skills: ['soul_shackle', 'curse_decay'], desc: '영혼을 구속하고 치명적 흡혈 저주를 내리는 2차 전직' },
        { tier: 3, name: '흑마법사 [네크로마스터]', reqLv: 50, cost: 35000, skills: ['abyss_blackhole'], desc: '심연의 블랙홀로 모든 것을 삼키는 3차 전직' },
        { tier: 4, name: '흑마법사 [심연의 지배자]', reqLv: 100, cost: 150000, skills: ['death_harvest', 'abyss_eclipse'], desc: '★신을 멸하는 심연의 대마도사! 흑기사와 함께 오직 흑마법사만이 번개의 신 제우스를 격파할 수 있습니다.★' }
      ]
    },
    '탱커 기사': {
      name: '탱커 기사',
      role: 'melee',
      location: '얼어붙은 만년설원',
      tiers: [
        { tier: 1, name: '탱커 기사', reqLv: 10, cost: 0, skills: ['shield_bash', 'iron_will'], desc: '철벽의 방패와 막강한 방어력을 지닌 수호 전문가' },
        { tier: 2, name: '탱커 기사 [가디언]', reqLv: 20, cost: 5000, skills: ['holy_retribution', 'taunt_counter'], desc: '방어력에 비례한 신성 일격을 가하는 2차 전직' },
        { tier: 3, name: '탱커 기사 [팔라딘]', reqLv: 50, cost: 35000, skills: ['aegis_fortress', 'shield_burst'], desc: '아군과 자신을 완벽히 보호하는 3차 전직' },
        { tier: 4, name: '탱커 기사 [이지스 로드]', reqLv: 100, cost: 150000, skills: ['immortal_sanctuary'], desc: '어떤 공격도 뚫지 못하는 불멸의 신성 최종전직' }
      ]
    },
    힐러: {
      name: '힐러',
      role: 'magic',
      location: '불타는 화산 심연',
      tiers: [
        { tier: 1, name: '힐러', reqLv: 10, cost: 0, skills: ['holy_smite', 'holy_heal'], desc: '성스러운 빛으로 치유와 징벌을 내리는 마력 전문가' },
        { tier: 2, name: '힐러 [프리스트]', reqLv: 20, cost: 5000, skills: ['divine_blessing', 'shine_blast'], desc: '공격/방어 버프와 지속 재생을 부여하는 2차 전직' },
        { tier: 3, name: '힐러 [하이프리스트]', reqLv: 50, cost: 35000, skills: ['divine_judgment', 'sanctuary_heal'], desc: '천벌과 성역의 완전 치유를 행사하는 3차 전직' },
        { tier: 4, name: '힐러 [세인트]', reqLv: 100, cost: 150000, skills: ['genesis_miracle'], desc: '신의 기적과 절대 회복을 구현하는 성스러운 최종전직' }
      ]
    },
    흑기사: {
      name: '흑기사',
      role: 'melee',
      location: '어둠의 성채 심연 & 망령의 안개 늪지',
      tiers: [
        { tier: 1, name: '흑기사', reqLv: 10, cost: 0, skills: ['dark_blade', 'abyss_shield'], desc: '심연의 어둠과 검술을 융합한 암흑 기사. 흑마법사와 함께 최상위권 위력을 지닙니다.' },
        { tier: 2, name: '흑기사 [다크로드]', reqLv: 20, cost: 5000, skills: ['soul_crush', 'hell_flame'], desc: '적의 영혼을 흡혈하고 지옥불을 다루는 심연의 2차 전직' },
        { tier: 3, name: '흑기사 [카오스나이트]', reqLv: 50, cost: 35000, skills: ['chaos_execution', 'immortal_darkness'], desc: '혼돈의 처형검과 불사의 암흑 성역을 행사하는 3차 전직' },
        { tier: 4, name: '흑기사 [어비스 갓핸드]', reqLv: 100, cost: 150000, skills: ['god_slayer_strike', 'abyss_apocalypse'], desc: '★신을 멸하는 심연의 궁극 지배자! 흑마법사와 함께 오직 흑기사만이 번개의 신 제우스를 격파할 수 있습니다.★' }
      ]
    }
  },

  skills: {
    slash: { name: '강타', mp: 0, power: 1.3, desc: '무기를 힘껏 휘둘러 130% 물리 피해' },
    first_aid: { name: '응급 처치', mp: 10, heal: 60, desc: 'HP를 60 즉시 회복' },

    sword_double: { name: '질풍 2연참', mp: 12, power: 1.9, desc: '두 번 연속 베어 190% 근접 피해' },
    sword_wave: { name: '진공 검기', mp: 22, power: 2.8, desc: '날카로운 검기를 방출해 280% 물리 피해' },
    sword_quick: { name: '발도술·일섬', mp: 30, power: 3.5, autoCrit: true, desc: '번개 같은 발도로 100% 치명타 350% 피해' },
    sword_storm: { name: '폭풍 난무', mp: 45, power: 4.5, desc: '검의 폭풍을 일으켜 450% 연속 베기 피해' },
    sword_ultimate: { name: '진·검황난무', mp: 65, power: 5.8, desc: '검술의 극의로 580% 초극대 근접 피해' },
    sword_god: { name: '절대신검·무한검제', mp: 95, power: 9.2, autoCrit: true, desc: '신검의 영역! 확정 치명타 920% 초월 피해' },

    fireball: { name: '화염구 폭발', mp: 15, power: 2.4, magic: true, desc: '작열하는 화염구로 240% 마법 피해' },
    chain_lightning: { name: '연쇄 뇌전', mp: 28, power: 3.4, magic: true, desc: '고압 전류로 340% 벼락 마법 피해' },
    frost_nova: { name: '프로스트 노바', mp: 36, power: 4.2, magic: true, desc: '빙결 냉기 폭풍으로 420% 마법 피해' },
    meteor_strike: { name: '메테오 스트라이크', mp: 55, power: 5.8, magic: true, desc: '거대 운석을 소환해 580% 마법 피해' },
    absolute_zero: { name: '앱솔루트 제로', mp: 75, power: 7.0, magic: true, desc: '절대영도의 한기로 700% 마법 폭발' },
    supernova: { name: '아포칼립스 슈퍼노바', mp: 110, power: 9.8, magic: true, desc: '전 우주의 마력을 터뜨리는 980% 궁극 마법' },

    poison_stab: { name: '맹독 찌르기', mp: 12, power: 1.9, desc: '독칼로 190% 물리 피해' },
    shadow_assault: { name: '그림자 암습', mp: 24, power: 3.0, autoCrit: true, desc: '배후를 노려 확정 치명타 300% 피해' },
    stealth_strike: { name: '급소 베기', mp: 34, power: 4.0, autoCrit: true, desc: '심장을 노려 400% 확정 치명타 피해' },
    thousand_daggers: { name: '천인난무', mp: 50, power: 5.2, autoCrit: true, desc: '무수한 비도로 520% 초극대 치명 피해' },
    deadly_fog: { name: '사신의 독안개', mp: 68, power: 6.4, desc: '사신의 안개로 640% 치명적 연속 피해' },
    zero_kill: { name: '환영 암살극: 제로 킬', mp: 90, power: 8.8, autoCrit: true, desc: '적의 숨통을 단숨에 끊는 880% 확정 암살' },

    berserk_strike: { name: '분노의 일격', mp: 14, power: 2.5, desc: '괴력의 일격으로 250% 물리 피해' },
    earth_crush: { name: '대지 분쇄', mp: 28, power: 3.6, desc: '지면을 갈라 360% 광역 물리 피해' },
    battle_cry: { name: '광전사의 포효', mp: 35, power: 4.4, desc: '투기를 실은 일격으로 440% 피해' },
    gigantic_break: { name: '기간틱 슬래시', mp: 52, power: 5.8, desc: '580%의 무자비한 분쇄 타격' },
    whirlwind_axe: { name: '피의 소용돌이', mp: 70, power: 7.2, desc: '도끼를 회전시켜 720% 극대 피해' },
    titan_annihilation: { name: '파멸의 거신 분쇄', mp: 95, power: 10.5, hpCostRatio: 0.1, desc: 'HP 10% 소모, 적을 일격에 가루로 만드는 1050% 초극대 피해' },

    dark_bolt: { name: '암흑 화살', mp: 14, power: 2.5, magic: true, desc: '심연의 어둠으로 250% 마법 피해' },
    life_drain: { name: '생명력 흡수', mp: 26, power: 3.4, magic: true, drainRatio: 0.7, desc: '340% 피해를 입히고 가한 피해의 70% HP 회복' },
    soul_shackle: { name: '영혼의 족쇄', mp: 38, power: 4.8, magic: true, desc: '영혼을 얽어매어 480% 암흑 피해' },
    curse_decay: { name: '부패의 저주', mp: 50, power: 6.2, magic: true, drainRatio: 0.5, desc: '620% 피해 및 대량 흡혈' },
    abyss_blackhole: { name: '심연의 블랙홀', mp: 72, power: 8.5, magic: true, drainRatio: 0.6, desc: '차원의 틈새를 열어 850% 피해 및 60% 흡혈' },
    death_harvest: { name: '영혼 절멸: 데스 하베스트', mp: 110, power: 11.2, magic: true, autoCrit: true, drainRatio: 0.55, desc: '★심연의 사신 강림! 확정 치명타 1120% 피해 및 55% 흡혈★' },
    abyss_eclipse: { name: '신살의 심연: 아비스 이클립스', mp: 145, power: 14.8, magic: true, autoCrit: true, drainRatio: 0.35, desc: '★신을 멸하는 초월 흑마법! 확정 치명타 1480% 피해 및 35% 흡혈★' },

    shield_bash: { name: '방패 강타', mp: 10, power: 1.8, isDefScaled: true, desc: '방패로 가격 (방어력 계수 반영 타격)' },
    iron_will: { name: '철벽의 요새', mp: 18, isShieldBuff: true, desc: '3턴간 받는 피해 50% 감소' },
    holy_retribution: { name: '정의의 심판', mp: 30, power: 3.5, isDefScaled: true, desc: '방어력과 공격력을 합산한 350% 신성 타격' },
    taunt_counter: { name: '도발과 반격', mp: 42, power: 4.6, isDefScaled: true, desc: '적의 공격을 받아쳐 460% 반격 피해' },
    aegis_fortress: { name: '이지스의 성벽', mp: 60, power: 5.8, isShieldBuff: true, isDefScaled: true, desc: '피해 감소 버프 및 580% 방패 돌진' },
    shield_burst: { name: '성광 방패 폭발', mp: 68, power: 6.6, isDefScaled: true, desc: '응축된 성스러운 방패의 힘을 폭발시켜 660% 피해' },
    immortal_sanctuary: { name: '불멸의 절대 수호성', mp: 85, power: 8.0, isDefScaled: true, isShieldBuff: true, desc: '받는 피해 대폭 감소 및 800% 방어력 비례 초극대 심판' },

    holy_smite: { name: '성스러운 징벌', mp: 14, power: 2.3, magic: true, desc: '성스러운 광채로 230% 신성 마법 피해' },
    holy_heal: { name: '대천사의 은혜', mp: 22, healScale: 2.2, desc: '마력에 비례해 체력을 대폭 치유' },
    divine_blessing: { name: '신성한 축복', mp: 35, power: 3.6, magic: true, healAfter: 200, desc: '360% 피해를 주고 HP 200 즉시 회복' },
    shine_blast: { name: '샤인 블래스트', mp: 48, power: 5.0, magic: true, desc: '빛의 폭발로 500% 신성 마법 피해' },
    divine_judgment: { name: '신의 심판 (천벌)', mp: 68, power: 6.8, magic: true, healAfter: 500, desc: '680% 신성 소멸 및 HP 500 회복' },
    sanctuary_heal: { name: '성역의 대치유', mp: 75, healScale: 4.5, desc: '마력에 비례해 상처를 대규모로 완전 치유' },
    genesis_miracle: { name: '창조주의 강림', mp: 95, power: 9.2, magic: true, healFull: true, desc: '920% 신성 극대 피해 및 자신의 HP 100% 완전 회복' },

    dark_blade: { name: '암흑 참격', mp: 15, power: 2.6, desc: '어둠의 검기로 260% 물리 피해' },
    abyss_shield: { name: '심연의 방벽', mp: 25, isShieldBuff: true, desc: '3턴간 받는 피해 50% 감소' },
    soul_crush: { name: '영혼 분쇄', mp: 35, power: 4.2, drainRatio: 0.35, desc: '적의 영혼을 부수며 420% 피해 및 35% 흡혈' },
    hell_flame: { name: '지옥의 흑염', mp: 50, power: 5.6, desc: '지옥불을 휘둘러 560% 강력한 암흑 화염 피해' },
    chaos_execution: { name: '혼돈의 처형검', mp: 75, power: 7.8, autoCrit: true, desc: '혼돈을 실은 확정 치명타 780% 처형 베기' },
    immortal_darkness: { name: '불사의 암흑성역', mp: 90, healScaleAtk: 2.8, isShieldBuff: true, desc: '공격력 비례 체력 대폭 회복 및 3턴간 받는 피해 50% 감소' },
    god_slayer_strike: { name: '신살의 극의: 갓 슬레이어', mp: 120, power: 11.0, autoCrit: true, drainRatio: 0.35, desc: '★신을 멸하는 초절기! 1100% 확정 치명타 및 35% 흡혈★' },
    abyss_apocalypse: { name: '심연의 종말: 아포칼립스', mp: 150, power: 15.0, autoCrit: true, desc: '★심연의 전력을 폭발시켜 1500% 초월적 궁극 절멸격★' }
  },

  items: {},
  monsters: {}
};
