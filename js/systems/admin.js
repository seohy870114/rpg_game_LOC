const Admin = {
  unlocked: false,
  monsterSpawnEnabled: true,
  oneHitKill: false,

  verifySecretCode(raw) {
    const str = String(raw || '').trim();
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) === 3333323220;
  },

  unlockConsole() {
    this.unlocked = true;
    const btn = document.getElementById('admin-menu-btn');
    if (btn) btn.style.display = 'inline-block';
  },

  openConsole() {
    if (!this.unlocked) return;
    Game.closeOverlays();
    this.populateMonsterSelect();
    this.updateControlsUI();
    document.getElementById('admin-overlay').classList.add('active');
    Game.overlayActive = true;
  },

  populateMonsterSelect() {
    const select = document.getElementById('admin-monster-select');
    if (!select) return;
    const currentVal = select.value;
    select.innerHTML = '';
    Object.keys(DB.monsters).forEach(key => {
      const m = DB.monsters[key];
      const opt = document.createElement('option');
      opt.value = key;
      opt.innerText = `[Lv.${m.level}] ${m.name} (${key})`;
      select.appendChild(opt);
    });
    if (currentVal && DB.monsters[currentVal]) {
      select.value = currentVal;
    }
    this.loadMonsterToForm();
  },

  loadMonsterToForm() {
    const select = document.getElementById('admin-monster-select');
    if (!select) return;
    const m = DB.monsters[select.value];
    if (!m) return;
    document.getElementById('admin-monster-hp').value = m.hp;
    document.getElementById('admin-monster-atk').value = m.atk;
    document.getElementById('admin-monster-def').value = m.def;
    document.getElementById('admin-monster-gold').value = m.gold;
  },

  setQuickHp(hpVal) {
    document.getElementById('admin-monster-hp').value = hpVal;
    this.applyMonsterStats();
  },

  applyMonsterStats() {
    const select = document.getElementById('admin-monster-select');
    if (!select) return;
    const m = DB.monsters[select.value];
    if (!m) return;

    const hp = Math.max(1, parseInt(document.getElementById('admin-monster-hp').value, 10) || 1);
    const atk = Math.max(1, parseInt(document.getElementById('admin-monster-atk').value, 10) || 1);
    const def = Math.max(0, parseInt(document.getElementById('admin-monster-def').value, 10) || 0);
    const gold = Math.max(0, parseInt(document.getElementById('admin-monster-gold').value, 10) || 0);

    m.hp = hp;
    m.maxHp = hp;
    m.atk = atk;
    m.def = def;
    m.gold = gold;

    Game.showToast(`⚡ [${m.name}] 능력치 변경 완료!`);
  },

  testBattleSelectedMonster() {
    const select = document.getElementById('admin-monster-select');
    if (!select) return;
    const m = DB.monsters[select.value];
    if (!m) return;
    Game.closeOverlays();
    Battle.start(m);
  },

  toggleGodMode() {
    Player.isGod = !Player.isGod;
    Player.recalcVitals();
    Game.updateHud();
    this.updateControlsUI();
    Game.showToast(Player.isGod ? '⚡ 신 모드가 활성화되었습니다!' : '일반 모드로 복귀했습니다.');
  },

  toggleMonsterSpawn() {
    this.monsterSpawnEnabled = !this.monsterSpawnEnabled;
    this.updateControlsUI();
    Game.showToast(this.monsterSpawnEnabled ? '👾 야생 마물 스폰 활성화' : '🕊️ 야생 마물 스폰 정지');
  },

  toggleOneHitKill() {
    this.oneHitKill = !this.oneHitKill;
    this.updateControlsUI();
    Game.showToast(this.oneHitKill ? '💥 일격필살 모드 켜짐' : '일격필살 모드 꺼짐');
  },

  giveGold(amount) {
    Player.gold += amount;
    Game.updateHud();
    Game.showToast(`💰 골드 +${amount.toLocaleString()} G`);
  },

  giveStatPoints(amount) {
    Player.statPoints += amount;
    Game.updateHud();
    Game.showToast(`✨ 스탯 포인트 +${amount.toLocaleString()}`);
  },

  giveAllUltimateGear() {
    const gears = ['sword_chronos', 'wand_lightning', 'sword_netherite', 'wand_absolute', 'armor_netherite', 'wings_gold_dragon'];
    gears.forEach(id => {
      if (DB.items[id]) Player.addItem(id, 1);
    });
    Player.weapon = Player.isMagicJob
      ? { ...DB.items.wand_lightning, id: 'wand_lightning' }
      : { ...DB.items.sword_chronos, id: 'sword_chronos' };
    Player.armor = { ...DB.items.armor_netherite, id: 'armor_netherite' };
    Player.wings = { ...DB.items.wings_gold_dragon, id: 'wings_gold_dragon' };
    Player.recalcVitals();
    Game.updateHud();
    Game.showToast('👑 최강 장비 풀세트 지급 완료!');
  },

  teleport(mapKey) {
    if (!Maps[mapKey]) return;
    Game.closeOverlays();
    Game.switchMap(mapKey, 7, 2);
  },

  updateControlsUI() {
    const godBtn = document.getElementById('admin-god-toggle-btn');
    if (godBtn) {
      godBtn.innerText = Player.isGod ? '⚡ 신 모드: 켬' : '⚡ 신 모드: 끔';
      godBtn.style.borderColor = Player.isGod ? '#f1c40f' : '#7f8c8d';
    }
    const spawnBtn = document.getElementById('admin-spawn-toggle-btn');
    if (spawnBtn) {
      spawnBtn.innerText = this.monsterSpawnEnabled ? '👾 마물 스폰: 켬' : '🕊️ 마물 스폰: 끔';
      spawnBtn.style.borderColor = this.monsterSpawnEnabled ? '#2ecc71' : '#e74c3c';
    }
    const oneHitBtn = document.getElementById('admin-onehit-toggle-btn');
    if (oneHitBtn) {
      oneHitBtn.innerText = this.oneHitKill ? '💥 일격필살: 켬' : '💥 일격필살: 끔';
      oneHitBtn.style.borderColor = this.oneHitKill ? '#f1c40f' : '#7f8c8d';
    }
  }
};
