const Player = {
  mode: 'normal', // 'normal' | 'hardcore'
  name: '아르스',
  expression: 'normal',
  hairStyle: 'spiky',
  hairColor: '#f39c12',
  job: 'adventurer',
  jobTier: 0,
  level: 1,
  maxLevel: 100,
  gaiaDefeated: false,
  hp: 150,
  maxHp: 150,
  mp: 60,
  maxMp: 60,
  hunger: 100,
  maxHunger: 100,
  stepHungerCounter: 0,

  statPoints: 0,
  str: 10,
  int: 10,
  vit: 10,
  dex: 10,
  appliedJobBonus: { str: 0, int: 0, vit: 0, dex: 0 },

  gold: 150,
  exp: 0,
  nextExp: 25,

  weapon: { id: 'sword_wood', name: '나무 검', atk: 12, matk: 0, crit: 0 },
  armor: { id: 'armor_leather', name: '가죽 갑옷', def: 12, hp: 40, mp: 0 },
  leggings: null,
  wings: null,
  isGod: false,
  defeatedBosses: [],
  elderGoldClaimed: false,

  // Tutorial / Quest & Speedrun State
  killsByKey: {},
  totalKills: 0,
  statAllocatedCount: 0,
  boughtAnyItem: false,
  tutorialFlags: { statModalShown: false, firstJobWelcomeShown: false },
  speedrunMs: 0,
  speedrunCleared: false,

  inventory: [
    { id: 'sword_wood', count: 1 },
    { id: 'wand_beginner', count: 1 },
    { id: 'armor_leather', count: 1 },
    { id: 'potion_hp_s', count: 5 },
    { id: 'potion_mp_s', count: 3 },
    { id: 'food_bread', count: 3 }
  ],

  skills: ['slash', 'first_aid'],

  x: 3,
  y: 7,
  facing: 'down',

  get isMagicJob() {
    return ['마법사', '흑마법사', '힐러'].includes(this.job);
  },

  get isHardcore() {
    return this.mode === 'hardcore';
  },

  hasEndgameGear() {
    const keys = ['sword_netherite', 'armor_netherite', 'wand_absolute', 'wand_lightning', 'sword_chronos'];
    const equippedMatch = (this.weapon && keys.includes(this.weapon.id)) ||
                          (this.armor && keys.includes(this.armor.id));
    const invMatch = this.inventory.some(i => keys.includes(i.id) && i.count > 0);
    return equippedMatch || invMatch;
  },

  get jobData() {
    return DB.jobs[this.job] || DB.jobs.adventurer;
  },

  get jobDisplayName() {
    if (this.isGod) return '창조절대신 (God)';
    if (this.job === 'adventurer') return '모험가';
    const jobInfo = DB.jobs[this.job];
    if (jobInfo && jobInfo.tiers && this.jobTier >= 1) {
      return jobInfo.tiers[this.jobTier - 1].name;
    }
    return this.job;
  },

  get totalAtk() {
    if (this.isGod) return 999999999;
    let base = Math.floor(this.str * 2.8);
    if (['검사', '전사', '탱커 기사', '도적', '흑기사'].includes(this.job)) {
      base = Math.floor(this.str * (3.0 + this.jobTier * 0.32));
    }
    if (this.job === '전사') base = Math.floor(base * 1.25);
    if (this.job === '흑기사') base = Math.floor(base * 1.48);
    base += Math.floor(this.dex * 0.45);
    if (this.weapon && this.weapon.atk) base += this.weapon.atk;
    if (this.armor && this.armor.atk) base += this.armor.atk;
    if (this.leggings && this.leggings.atk) base += this.leggings.atk;
    if (this.wings && this.wings.atk) base += this.wings.atk;
    return base;
  },

  get totalMatk() {
    if (this.isGod) return 999999999;
    let base = Math.floor(this.int * 2.8);
    if (['마법사', '흑마법사', '힐러'].includes(this.job)) {
      base = Math.floor(this.int * (3.2 + this.jobTier * 0.35));
    }
    if (this.job === '마법사') base = Math.floor(base * 1.22);
    if (this.job === '흑마법사') base = Math.floor(base * 1.48);
    base += Math.floor(this.dex * 0.35);
    if (this.weapon && this.weapon.matk) base += this.weapon.matk;
    if (this.armor && this.armor.matk) base += this.armor.matk;
    if (this.leggings && this.leggings.matk) base += this.leggings.matk;
    if (this.wings && this.wings.matk) base += this.wings.matk;
    return base;
  },

  get totalDef() {
    if (this.isGod) return 999999999;
    let base = Math.floor(this.vit * 1.3);
    if (this.job === '탱커 기사') base += 25 + (this.jobTier * 20);
    if (this.job === '전사') base += 12 + (this.jobTier * 12);
    if (this.job === '흑기사') base = Math.floor(base * 1.45) + (this.jobTier * 35);
    if (this.job === '흑마법사') base = Math.floor(base * 1.35) + (this.jobTier * 30);
    if (this.armor && this.armor.def) base += this.armor.def;
    if (this.leggings && this.leggings.def) base += this.leggings.def;
    if (this.wings && this.wings.def) base += this.wings.def;
    return base;
  },

  get critRate() {
    if (this.isGod) return 100;
    let rate = 5 + (this.dex * 0.35);
    if (this.job === '도적') rate += 15 + (this.jobTier * 5);
    if (this.job === '검사') rate += 10 + (this.jobTier * 3);
    if (this.job === '전사') rate += 6 + (this.jobTier * 2);
    if (this.job === '흑기사') rate += 15 + (this.jobTier * 5);
    if (this.job === '흑마법사') rate += 14 + (this.jobTier * 5);
    if (this.weapon && this.weapon.crit) rate += this.weapon.crit;
    if (this.leggings && this.leggings.crit) rate += this.leggings.crit;
    if (this.wings && this.wings.crit) rate += this.wings.crit;
    return Math.min(95, Math.floor(rate));
  },

  get evadeRate() {
    if (this.isGod) return 95;
    let rate = 3 + (this.dex * 0.28);
    if (this.job === '도적') rate += 12 + (this.jobTier * 4);
    return Math.min(58, Math.floor(rate));
  },

  recalcVitals() {
    if (this.isGod) {
      this.maxHp = 999999999;
      this.hp = 999999999;
      this.maxMp = 999999999;
      this.mp = 999999999;
      return;
    }
    let hpBonus = (this.armor && this.armor.hp ? this.armor.hp : 0) +
                  (this.leggings && this.leggings.hp ? this.leggings.hp : 0) +
                  (this.wings && this.wings.hp ? this.wings.hp : 0);
    let mpBonus = (this.armor && this.armor.mp ? this.armor.mp : 0) +
                  (this.leggings && this.leggings.mp ? this.leggings.mp : 0) +
                  (this.wings && this.wings.mp ? this.wings.mp : 0);
    if (this.job === '탱커 기사') hpBonus += 250 * this.jobTier;
    if (this.job === '전사') hpBonus += 220 * this.jobTier;
    if (this.job === '흑기사') { hpBonus += 500 * this.jobTier; mpBonus += 150 * this.jobTier; }
    if (this.job === '흑마법사') { hpBonus += 420 * this.jobTier; mpBonus += 260 * this.jobTier; }
    if (this.job === '힐러') mpBonus += 140 * this.jobTier;
    if (this.job === '마법사') mpBonus += 160 * this.jobTier;

    let calculatedMaxHp = 100 + (this.level * 24) + (this.vit * 20) + hpBonus;
    let calculatedMaxMp = 50 + (this.level * 12) + (this.int * 12) + mpBonus;

    // 레전드 하드코어: 체력과 마나가 일반 모드보다 낮음
    if (this.mode === 'hardcore') {
      calculatedMaxHp = Math.max(60, Math.floor(calculatedMaxHp * 0.62));
      calculatedMaxMp = Math.max(25, Math.floor(calculatedMaxMp * 0.60));
    }

    const hpDiff = calculatedMaxHp - this.maxHp;
    const mpDiff = calculatedMaxMp - this.maxMp;

    this.maxHp = calculatedMaxHp;
    this.maxMp = calculatedMaxMp;

    if (hpDiff > 0) this.hp = Math.min(this.maxHp, this.hp + hpDiff);
    if (mpDiff > 0) this.mp = Math.min(this.maxMp, this.mp + mpDiff);
    this.hp = Math.min(this.maxHp, this.hp);
    this.mp = Math.min(this.maxMp, this.mp);
  },

  applySingleLevelUp() {
    this.level++;
    this.statPoints += 4;
    this.nextExp = Math.floor(20 * Math.pow(this.level, 1.25) + 10);
    this.str += 1;
    this.int += 1;
    this.vit += 1;
    this.dex += 1;
    this.recalcVitals();
    this.hp = this.maxHp;
    this.mp = this.maxMp;
  },

  addExp(amount) {
    if (this.level >= this.maxLevel) return 0;
    this.exp += amount;
    let levelsGained = 0;

    while (this.exp >= this.nextExp && this.level < this.maxLevel) {
      this.exp -= this.nextExp;
      this.applySingleLevelUp();
      levelsGained++;
      Battle.addLog(`✨ <strong style="color:#2ecc71;">레벨 업!</strong> Lv.${this.level} 달성! (스탯 포인트 +4 지급, HP/MP 완전 회복)`);
    }

    if (this.level >= this.maxLevel) {
      this.exp = Math.min(this.exp, this.nextExp);
    }

    if (levelsGained > 0) {
      Sound.sfxLevelUp();
      Game.showToast(`🎉 레벨 업! Lv.${this.level} (+${levelsGained}Lv, 스탯 포인트 +${levelsGained * 4})`);
    }
    Game.updateHud();
    return levelsGained;
  },

  clearJobBonus() {
    if (!this.appliedJobBonus) this.appliedJobBonus = { str: 0, int: 0, vit: 0, dex: 0 };
    this.str = Math.max(10, this.str - this.appliedJobBonus.str);
    this.int = Math.max(10, this.int - this.appliedJobBonus.int);
    this.vit = Math.max(10, this.vit - this.appliedJobBonus.vit);
    this.dex = Math.max(10, this.dex - this.appliedJobBonus.dex);
    this.appliedJobBonus = { str: 0, int: 0, vit: 0, dex: 0 };
  },

  setJobTier(jobKey, tier) {
    this.job = jobKey;
    this.jobTier = tier;

    const jobDef = DB.jobs[jobKey];
    if (!jobDef || !jobDef.tiers) return;

    const newSkills = ['slash', 'first_aid'];
    for (let i = 0; i < tier; i++) {
      jobDef.tiers[i].skills.forEach(s => {
        if (!newSkills.includes(s)) newSkills.push(s);
      });
    }
    this.skills = newSkills;

    let bStr = 0, bInt = 0, bVit = 0, bDex = 0;
    if (['검사', '전사', '탱커 기사', '도적', '흑기사'].includes(jobKey)) {
      if (jobKey === '흑기사') {
        bStr = 13 * tier; bVit = 10 * tier; bDex = 8 * tier;
      } else if (jobKey === '전사') {
        bStr = 8 * tier; bVit = 7 * tier; bDex = 3 * tier;
      } else {
        bStr = 6 * tier; bDex = 5 * tier; bVit = 5 * tier;
      }
    } else if (jobKey === '흑마법사') {
      bInt = 13 * tier; bVit = 9 * tier; bDex = 8 * tier;
    } else {
      bInt = 8 * tier; bVit = 5 * tier;
    }

    this.str += bStr;
    this.int += bInt;
    this.vit += bVit;
    this.dex += bDex;

    if (!this.appliedJobBonus) this.appliedJobBonus = { str: 0, int: 0, vit: 0, dex: 0 };
    this.appliedJobBonus.str += bStr;
    this.appliedJobBonus.int += bInt;
    this.appliedJobBonus.vit += bVit;
    this.appliedJobBonus.dex += bDex;

    this.recalcVitals();
    this.hp = this.maxHp;
    this.mp = this.maxMp;
    Game.updateHud();
  },

  addItem(itemId, count) {
    count = count || 1;
    const existing = this.inventory.find(i => i.id === itemId);
    if (existing) {
      existing.count += count;
    } else {
      this.inventory.push({ id: itemId, count });
    }
    Game.updateHud();
  },

  removeItem(itemId, count) {
    count = count || 1;
    const index = this.inventory.findIndex(i => i.id === itemId);
    if (index !== -1) {
      this.inventory[index].count -= count;
      if (this.inventory[index].count <= 0) {
        this.inventory.splice(index, 1);
      }
    }
    Game.updateHud();
  }
};
