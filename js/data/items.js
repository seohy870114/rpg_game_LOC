DB.items = {
  // 물약
  potion_hp_s: { name: '체력 물약 (소)', type: 'heal_hp', category: 'potion', val: 150, price: 20, desc: 'HP를 150 즉시 회복' },
  potion_hp_m: { name: '체력 물약 (중)', type: 'heal_hp', category: 'potion', val: 1500, price: 150, desc: 'HP를 1,500 즉시 회복' },
  potion_hp_l: { name: '체력 물약 (대)', type: 'heal_hp', category: 'potion', val: 18000, price: 1200, desc: 'HP를 18,000 즉시 회복' },
  potion_mp_s: { name: '마나 물약 (소)', type: 'heal_mp', category: 'potion', val: 80, price: 25, desc: 'MP를 80 즉시 회복' },
  potion_mp_m: { name: '마나 물약 (중)', type: 'heal_mp', category: 'potion', val: 300, price: 120, desc: 'MP를 300 즉시 회복' },
  potion_mp_l: { name: '마나 물약 (대)', type: 'heal_mp', category: 'potion', val: 1000, price: 450, desc: 'MP를 1,000 즉시 회복' },
  potion_aether: { name: '에테르 물약', type: 'heal_hp_full', category: 'potion', val: 9999999, price: 3500, desc: 'HP와 MP를 100% 완전 회복 (풀 피, 풀 마나)' },

  // 식량 (레전드 하드코어 배고픔 회복 및 소량 치유)
  food_bread: { name: '🥖 모험가의 빵', type: 'heal_hunger', category: 'food', hungerVal: 35, hpVal: 60, price: 30, desc: '배고픔을 35, HP를 60 회복합니다.' },
  food_meat: { name: '🍖 훈제 고기', type: 'heal_hunger', category: 'food', hungerVal: 70, hpVal: 350, price: 90, desc: '배고픔을 70, HP를 350 회복합니다.' },
  food_feast: { name: '🍗 왕실 만찬 도시락', type: 'heal_hunger', category: 'food', hungerVal: 100, hpVal: 2000, price: 320, desc: '배고픔을 100% 완전 회복하고 HP를 2,000 회복합니다.' },

  // 시작 아이템
  sword_wood: { name: '나무 검', type: 'equip_weapon', category: 'physical', atk: 12, price: 30, desc: '시작 무기. 기본 물리 공격력을 올려줍니다. 공격력 +12' },
  wand_beginner: { name: '초보자의 완드', type: 'equip_weapon', category: 'magic', atk: 6, matk: 18, price: 30, desc: '시작 마법 무기. 공격력 +6, 마력 +18' },
  armor_leather: { name: '가죽 갑옷', type: 'equip_armor', category: 'armor', def: 12, hp: 40, price: 50, desc: '시작 방어구. 기본 방어력을 제공합니다. 방어력 +12, HP +40' },

  // 상점 물리 장비
  sword_stone: { name: '돌 검', type: 'equip_weapon', category: 'physical', atk: 65, price: 250, desc: '단단한 돌로 벼려낸 검. 공격력 +65' },
  sword_iron: { name: '철 검', type: 'equip_weapon', category: 'physical', atk: 240, crit: 5, price: 2200, desc: '정교하게 제련한 강철 검. 공격력 +240, 치명타 +5%' },
  sword_gold: { name: '금 검', type: 'equip_weapon', category: 'physical', atk: 950, crit: 10, price: 16000, desc: '찬란히 빛나는 황금 검. 공격력 +950, 치명타 +10%' },
  sword_diamond: { name: '다이아몬드 검', type: 'equip_weapon', category: 'physical', atk: 4200, crit: 18, price: 65000, desc: '영롱한 푸른 다이아몬드 검. 공격력 +4,200, 치명타 +18%' },
  sword_netherite: { name: '네더라이트 검', type: 'equip_weapon', category: 'physical', atk: 32000, crit: 35, price: 220000, desc: '★[검정색 최강 물리검] 심연의 검은 네더라이트 대검! 보유 시 4차 전직 및 고대 흑룡 토벌 가능! 공격력 +32,000, 치명타 +35%★' },

  // 상점 마법 장비
  wand_great: { name: '대마법완드', type: 'equip_weapon', category: 'magic', atk: 40, matk: 320, crit: 8, price: 3200, desc: '고위 마도사의 지팡이. 공격력 +40, 마력 +320, 치명타 +8%' },
  wand_legend: { name: '전설의 완드', type: 'equip_weapon', category: 'magic', atk: 120, matk: 2800, crit: 16, price: 45000, desc: '고대의 신비가 깃든 전설의 완드. 공격력 +120, 마력 +2,800, 치명타 +16%' },
  wand_absolute: { name: '절대자의 완드', type: 'equip_weapon', category: 'magic', atk: 400, matk: 32000, crit: 35, price: 220000, desc: '★[최강 마법 무기] 절대자의 마력이 응축된 완드! 보유 시 4차 전직 및 고대 흑룡 토벌 가능! 마력 +32,000, 치명타 +35%★' },

  // 상점 갑옷 장비
  armor_stone: { name: '돌 갑옷', type: 'equip_armor', category: 'armor', def: 45, hp: 250, price: 300, desc: '투박하지만 단단한 돌 갑옷. 방어력 +45, HP +250' },
  armor_iron: { name: '철 갑옷', type: 'equip_armor', category: 'armor', def: 180, hp: 1200, price: 2800, desc: '견고한 철제 판금 갑옷. 방어력 +180, HP +1,200' },
  armor_gold: { name: '금 갑옷', type: 'equip_armor', category: 'armor', def: 650, hp: 6500, mp: 500, price: 18000, desc: '눈부신 순금 갑옷. 방어력 +650, HP +6,500, MP +500' },
  armor_diamond: { name: '다이아몬드 갑옷', type: 'equip_armor', category: 'armor', def: 2400, hp: 28000, mp: 2500, price: 70000, desc: '다이아몬드 결정으로 벼려낸 갑옷. 방어력 +2,400, HP +28,000, MP +2,500' },
  armor_netherite: { name: '네더라이트 갑옷', type: 'equip_armor', category: 'armor', def: 18000, hp: 160000, mp: 12000, price: 200000, desc: '★[검정색 최강 갑옷] 불멸의 검은 네더라이트 갑옷! 보유 시 4차 전직 및 고대 흑룡 토벌 가능! 방어력 +18,000, HP +160,000, MP +12,000★' },

  // 보스 특별 드랍 신화 장비
  wings_dragon: { name: '흑룡의 날개', type: 'equip_wings', def: 28000, hp: 350000, mp: 150000, atk: 25000, matk: 25000, crit: 35, price: 300000, desc: '★[전설 날개] 흑룡의 둥지에서 고대 흑룡을 물리쳐 획득한 날개. 방어 +28,000, HP +350,000, MP +150,000, 공격/마력 +25,000★' },
  wand_lightning: { name: '번개', type: 'equip_weapon', category: 'magic', atk: 1200, matk: 95000, crit: 45, price: 1500000, desc: '⚡[제우스 드랍 마법무기] 번개의 신 제우스가 휘두르던 마스터 볼트! 마력 +95,000, 공격 +1,200, 치명타 +45%★' },
  sword_chronos: { name: '크로노스', type: 'equip_weapon', category: 'physical', atk: 145000, matk: 0, crit: 50, price: 3000000, desc: '⏳[가이아 드랍 물리무기] 시간을 가르는 태고의 대검! 공격력 +145,000, 치명타 +50%★' },
  wings_gold_dragon: { name: '골드드래곤의 날개', type: 'equip_wings', def: 85000, hp: 1200000, mp: 500000, atk: 85000, matk: 85000, crit: 45, price: 9999999, desc: '👑[창조신 날개] 골드 드래곤 처치 보상! 장착 시 진 엔딩과 스피드런 기록이 완성됩니다!★' }
};

Object.keys(DB.items).forEach(key => {
  DB.items[key].id = key;
});
