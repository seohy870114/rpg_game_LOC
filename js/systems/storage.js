const Storage = {
  SAVE_KEY: 'GOD_OF_CLASSIC_SAVE_V1',

  saveGame() {
    try {
      Speedrun.tick();
      const saveData = {
        mode: Player.mode,
        name: Player.name,
        expression: Player.expression,
        hairStyle: Player.hairStyle,
        hairColor: Player.hairColor,
        job: Player.job,
        jobTier: Player.jobTier,
        level: Player.level,
        maxLevel: Player.maxLevel,
        gaiaDefeated: Player.gaiaDefeated,
        hp: Player.hp,
        maxHp: Player.maxHp,
        mp: Player.mp,
        maxMp: Player.maxMp,
        hunger: Player.hunger,
        stepHungerCounter: Player.stepHungerCounter,
        exp: Player.exp,
        nextExp: Player.nextExp,
        gold: Player.gold,
        statPoints: Player.statPoints,
        str: Player.str,
        int: Player.int,
        vit: Player.vit,
        dex: Player.dex,
        appliedJobBonus: Player.appliedJobBonus,
        weapon: Player.weapon,
        armor: Player.armor,
        leggings: Player.leggings,
        wings: Player.wings,
        isGod: Player.isGod,
        defeatedBosses: Player.defeatedBosses,
        elderGoldClaimed: Player.elderGoldClaimed,
        killsByKey: Player.killsByKey,
        totalKills: Player.totalKills,
        statAllocatedCount: Player.statAllocatedCount,
        boughtAnyItem: Player.boughtAnyItem,
        tutorialFlags: Player.tutorialFlags,
        speedrunMs: Player.speedrunMs,
        speedrunCleared: Player.speedrunCleared,
        adminUnlocked: Admin.unlocked,
        monsterSpawnEnabled: Admin.monsterSpawnEnabled,
        oneHitKill: Admin.oneHitKill,
        inventory: Player.inventory,
        skills: Player.skills,
        currentMap: Maps.current,
        x: Player.x,
        y: Player.y
      };
      localStorage.setItem(this.SAVE_KEY, JSON.stringify(saveData));
    } catch (e) {
      console.warn('Save failed:', e);
    }
  },

  loadGame() {
    try {
      const raw = localStorage.getItem(this.SAVE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);

      Player.mode = data.mode === 'hardcore' ? 'hardcore' : 'normal';
      Player.name = data.name || '아르스';
      Player.expression = data.expression || 'normal';
      Player.hairStyle = data.hairStyle || 'spiky';
      Player.hairColor = data.hairColor || '#f39c12';
      Player.job = data.job || 'adventurer';
      Player.jobTier = data.jobTier || 0;
      Player.level = data.level || 1;
      Player.gaiaDefeated = !!data.gaiaDefeated;
      Player.maxLevel = data.maxLevel || (Player.gaiaDefeated ? 1000 : 100);
      Player.hp = data.hp;
      Player.maxHp = data.maxHp;
      Player.mp = data.mp;
      Player.maxMp = data.maxMp;
      Player.hunger = typeof data.hunger === 'number' ? data.hunger : 100;
      Player.stepHungerCounter = data.stepHungerCounter || 0;
      Player.exp = data.exp || 0;
      Player.nextExp = data.nextExp || 25;
      Player.gold = data.gold || 0;
      Player.statPoints = data.statPoints || 0;
      Player.str = data.str || 10;
      Player.int = data.int || 10;
      Player.vit = data.vit || 10;
      Player.dex = data.dex || 10;
      Player.appliedJobBonus = data.appliedJobBonus || { str: 0, int: 0, vit: 0, dex: 0 };

      const sanitizeEquip = (rawEquip, defaultKey) => {
        if (!rawEquip) return defaultKey ? { ...DB.items[defaultKey], id: defaultKey } : null;
        if (typeof rawEquip === 'string') {
          const base = DB.items[rawEquip] || (defaultKey ? DB.items[defaultKey] : null);
          return base ? { ...base, id: rawEquip } : null;
        }
        if (typeof rawEquip === 'object') {
          let id = rawEquip.id;
          if (!id || !DB.items[id]) {
            id = Object.keys(DB.items).find(k => DB.items[k].name === rawEquip.name) || defaultKey;
          }
          const base = (id && DB.items[id]) ? DB.items[id] : (defaultKey ? DB.items[defaultKey] : null);
          return base ? { ...base, id } : null;
        }
        return defaultKey ? { ...DB.items[defaultKey], id: defaultKey } : null;
      };

      Player.weapon = sanitizeEquip(data.weapon, 'sword_wood');
      Player.armor = sanitizeEquip(data.armor, 'armor_leather');
      Player.leggings = sanitizeEquip(data.leggings, null);
      Player.wings = sanitizeEquip(data.wings, null);
      Player.isGod = !!data.isGod;
      Player.defeatedBosses = Array.isArray(data.defeatedBosses) ? data.defeatedBosses : [];
      Player.elderGoldClaimed = !!data.elderGoldClaimed;
      Player.killsByKey = data.killsByKey || {};
      Player.totalKills = data.totalKills || 0;
      Player.statAllocatedCount = data.statAllocatedCount || 0;
      Player.boughtAnyItem = !!data.boughtAnyItem;
      Player.tutorialFlags = data.tutorialFlags || { statModalShown: false, firstJobWelcomeShown: false };
      Player.speedrunMs = data.speedrunMs || 0;
      Player.speedrunCleared = !!data.speedrunCleared;
      Player.inventory = Array.isArray(data.inventory) ? data.inventory : [];
      Player.skills = Array.isArray(data.skills) ? data.skills : ['slash', 'first_aid'];

      if (data.adminUnlocked) Admin.unlockConsole();
      if (data.monsterSpawnEnabled !== undefined) Admin.monsterSpawnEnabled = data.monsterSpawnEnabled;
      Admin.oneHitKill = !!data.oneHitKill;

      Maps.current = (data.currentMap && Maps[data.current]) ? data.currentMap : 'town';
      Player.x = data.x || 3;
      Player.y = data.y || 7;

      Player.recalcVitals();
      Game.updateHud();
      return true;
    } catch (e) {
      console.error('Load error:', e);
      return false;
    }
  }
};
