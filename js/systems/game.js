window.addEventListener('error', e => {
  console.error('게임 실행 오류 발생:', e);
  const banner = document.getElementById('error-banner');
  if (banner) {
    banner.style.display = 'block';
    banner.innerHTML = '⚠️ 오류 발생: ' + (e.message || '스크립트 오류') + '<br><small>' + (e.filename || '') + ':' + (e.lineno || '') + '</small>';
  }
});

const Game = {
  dialogueActive: false,
  dialogueQueue: [],
  dialogueCallback: null,
  overlayActive: false,
  inTitleScreen: true,
  currentAdvancementTarget: null,
  shopTab: 'all',
  draftCreate: { expression: 'normal', hairStyle: 'spiky', hairColor: '#f39c12' },
  draftSettings: { expression: 'normal', hairStyle: 'spiky', hairColor: '#f39c12' },

  init() {
    Render.init();
    Input.init();
    Player.recalcVitals();
    this.updateHud();
    if (Admin.unlocked) Admin.unlockConsole();

    const loop = () => {
      if (!Battle.active) {
        Render.drawWorld();
      } else {
        Render.ctx.fillStyle = '#0b0e1b';
        Render.ctx.fillRect(0, 0, Render.canvas.width, Render.canvas.height);
        Render.drawBattlePlayer();
        Render.drawBattleMonster(Battle.enemy.sprite);
      }
      Render.updateAndDrawFX();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  },

  showToast(msg) {
    const toast = document.getElementById('toast-msg');
    toast.innerText = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  },

  renderAppearanceChips(prefix, draftObj, previewFn) {
    const expWrap = document.getElementById(`${prefix}-expression-chips`);
    const hairWrap = document.getElementById(`${prefix}-hair-chips`);
    const colorWrap = document.getElementById(`${prefix}-haircolor-chips`);
    if (!expWrap || !hairWrap || !colorWrap) return;

    expWrap.innerHTML = '';
    CUSTOM_OPTIONS.expressions.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-chip' + (draftObj.expression === opt.id ? ' selected' : '');
      btn.innerText = opt.label;
      btn.onclick = () => {
        draftObj.expression = opt.id;
        this.renderAppearanceChips(prefix, draftObj, previewFn);
        previewFn();
      };
      expWrap.appendChild(btn);
    });

    hairWrap.innerHTML = '';
    CUSTOM_OPTIONS.hairStyles.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-chip' + (draftObj.hairStyle === opt.id ? ' selected' : '');
      btn.innerText = opt.label;
      btn.onclick = () => {
        draftObj.hairStyle = opt.id;
        this.renderAppearanceChips(prefix, draftObj, previewFn);
        previewFn();
      };
      hairWrap.appendChild(btn);
    });

    colorWrap.innerHTML = '';
    CUSTOM_OPTIONS.hairColors.forEach(opt => {
      const sw = document.createElement('button');
      sw.type = 'button';
      sw.title = opt.label;
      sw.className = 'color-swatch' + (draftObj.hairColor === opt.id ? ' selected' : '');
      sw.style.backgroundColor = opt.id;
      sw.onclick = () => {
        draftObj.hairColor = opt.id;
        this.renderAppearanceChips(prefix, draftObj, previewFn);
        previewFn();
      };
      colorWrap.appendChild(sw);
    });
  },

  openCharCreate() {
    this.draftCreate = {
      expression: Player.expression || 'normal',
      hairStyle: Player.hairStyle || 'spiky',
      hairColor: Player.hairColor || '#f39c12'
    };
    const nameInput = document.getElementById('create-name-input');
    if (nameInput) nameInput.value = Player.name || '아르스';
    this.renderAppearanceChips('create', this.draftCreate, () => this.updateCharCreatePreview());
    this.updateCharCreatePreview();
    document.getElementById('char-create-overlay').classList.add('active');
    this.overlayActive = true;
  },

  closeCharCreate() {
    document.getElementById('char-create-overlay').classList.remove('active');
    this.overlayActive = false;
  },

  updateCharCreatePreview() {
    const nameVal = (document.getElementById('create-name-input').value || '').trim() || '아르스';
    document.getElementById('create-preview-name').innerText = nameVal;
    Render.drawHeroPreview('create-preview-canvas', {
      armorId: 'armor_leather',
      weaponId: 'sword_wood',
      expression: this.draftCreate.expression,
      hairStyle: this.draftCreate.hairStyle,
      hairColor: this.draftCreate.hairColor,
      job: 'adventurer'
    });
  },

  confirmCharCreate() {
    const nameVal = (document.getElementById('create-name-input').value || '').trim() || '아르스';
    Player.name = nameVal;
    Player.expression = this.draftCreate.expression;
    Player.hairStyle = this.draftCreate.hairStyle;
    Player.hairColor = this.draftCreate.hairColor;
    this.closeCharCreate();
    this.startNewGame();
  },

  startNewGame() {
    this.inTitleScreen = false;
    document.getElementById('title-screen').style.display = 'none';
    this.updateHud();

    Sound.init();
    Sound.playBGM('town');

    setTimeout(() => {
      this.showDialogue('마을 장로 에드워드', [
        `오오, 용사 [${Player.name}]여! 모험을 떠날 준비가 되었는가?`,
        '이 세계에는 별도의 퀘스트가 없네. 대신 상단의 [📋 게시판]이나 마을의 [안내 게시판]을 보면 무엇을 해야 할지 한눈에 알 수 있다네!',
        '4차 전직(Lv.100) 이후 [흑룡의 둥지]에서 고대 흑룡을 처치하면 메인 엔딩, [올림포스]의 12신과 가이아를 거쳐 [창조신의 둥지] 골드 드래곤을 쓰러뜨리면 진짜 엔딩에 도달한다네!'
      ]);
    }, 300);
  },

  loadFromTitle() {
    const loaded = Storage.loadGame();
    if (loaded) {
      this.inTitleScreen = false;
      document.getElementById('title-screen').style.display = 'none';
      Sound.init();
      Sound.playBGM(Maps[Maps.current].bgm);
      this.showToast('💾 저장된 모험을 성공적으로 불러왔습니다!');
    } else {
      alert('저장된 세이브 데이터가 없습니다. 새 모험을 시작해주세요!');
    }
  },

  manualSave() {
    Storage.saveGame();
    this.showToast('💾 게임 데이터가 브라우저에 안전하게 저장되었습니다!');
  },

  autoSave() {
    Storage.saveGame();
  },

  tryMovePlayer(dx, dy) {
    const map = Maps[Maps.current];
    const nx = Player.x + dx;
    const ny = Player.y + dy;

    if (nx < 0 || nx >= map.width || ny < 0 || ny >= map.height) return;

    const hitNpc = map.npcs.find(npc => npc.x === nx && npc.y === ny);
    if (hitNpc) {
      this.interactWithNPC(hitNpc);
      return;
    }

    const tile = map.grid[ny][nx];
    const blockingTiles = [2, 3, 4, 5, 8, 14, 15];
    if (blockingTiles.includes(tile)) return;

    Player.x = nx;
    Player.y = ny;

    const portal = map.portals.find(p => p.x === nx && p.y === ny);
    if (portal) {
      this.switchMap(portal.targetMap, portal.targetX, portal.targetY);
      return;
    }

    if (tile === 9) {
      Sound.sfxHeal();
      Player.hp = Player.maxHp;
      Player.mp = Player.maxMp;
      this.updateHud();
      this.showDialogue('성스러운 제단', ['성스러운 축복으로 모든 상처와 마나가 완전히 치유되었습니다! ✨']);
      return;
    }

    if (Admin.monsterSpawnEnabled && !Player.isGod && map.encounterRate && Math.random() < map.encounterRate) {
      const randEnemyKey = map.enemies[Math.floor(Math.random() * map.enemies.length)];
      Battle.start(DB.monsters[randEnemyKey]);
    }
  },

  switchMap(mapKey, startX, startY) {
    Maps.current = mapKey;
    Player.x = startX;
    Player.y = startY;
    Sound.playBGM(Maps[mapKey].bgm);
    this.showToast(`🗺️ ${Maps[mapKey].name}에 도착했습니다.`);
  },

  interactWithTile(x, y) {
    const map = Maps[Maps.current];
    const npc = map.npcs.find(n => n.x === x && n.y === y);
    if (npc) {
      this.interactWithNPC(npc);
      return;
    }
    if (map.grid[y] && map.grid[y][x] === 9) {
      Sound.sfxHeal();
      Player.hp = Player.maxHp;
      Player.mp = Player.maxMp;
      this.updateHud();
      this.showDialogue('성스러운 제단', ['성스러운 빛으로 HP와 MP가 완전히 회복되었습니다!']);
    }
  },

  interactWithNPC(npc) {
    Sound.sfxDialogue();

    if (npc.targetJob) {
      this.openJobMasterDialog(npc.targetJob);
      return;
    }

    if (npc.id === 'bulletin_board') {
      this.openBoard();
      return;
    }

    if (npc.id === 'elder') {
      if (!Player.elderGoldClaimed) {
        Player.elderGoldClaimed = true;
        Player.gold += 100;
        this.updateHud();
        this.showDialogue(npc.name, [
          `어서 오게, 용사 [${Player.name}]! 여정에 도움이 되도록 지원금 100 G를 주겠네.`,
          '이 세계에는 강제 퀘스트가 없다네. 대신 상단 메뉴의 [📋 게시판]이나 마을의 [안내 게시판]을 확인하며 목표를 밟아나가게!'
        ]);
      } else {
        this.showDialogue(npc.name, [
          `힘내게나, [${Player.name}]! 모든 맵은 제한 없이 자유롭게 탐험할 수 있다네.`,
          '무엇을 해야 할지 헷갈릴 땐 언제든 [📋 게시판]을 확인해보게나!'
        ]);
      }
    } else if (npc.id === 'merchant') {
      this.openShop();
    } else if (npc.id === 'innkeeper') {
      Sound.sfxHeal();
      Player.hp = Player.maxHp;
      Player.mp = Player.maxMp;
      this.updateHud();
      this.showDialogue(npc.name, ['어서오세요, 용사님! HP와 MP가 완전히 회복되었습니다!']);
    } else if (npc.isBossTrigger) {
      if (npc.bossKey === 'boss_dragon' && !Player.isGod && !Player.hasEndgameGear()) {
        this.showDialogue('고대 흑룡의 결계', [
          '강력한 어둠의 결계가 가로막고 있습니다!',
          '상점에서 [네더라이트 검], [네더라이트 갑옷], [절대자의 완드] 중 하나 이상을 보유해야 고대 흑룡 토벌에 도전할 수 있습니다!'
        ]);
        return;
      }
      const boss = DB.monsters[npc.bossKey];
      this.showDialogue(npc.name, [
        `크하하하... 나 [${boss.name}]의 영역에 발을 들이다니 제법이군!`,
        '네놈의 각오를 시험해보마!!'
      ], () => {
        Battle.start(boss);
      });
    }
  },

  openJobMasterDialog(jobKey) {
    this.closeOverlays();
    const jobDef = DB.jobs[jobKey];
    if (!jobDef) return;

    const titleEl = document.getElementById('job-dialog-title');
    const descEl = document.getElementById('job-dialog-desc');
    const reqEl = document.getElementById('job-dialog-req');
    const btn = document.getElementById('job-advance-btn');

    titleEl.innerText = `🎖️ [${jobKey}] 전직관`;

    const currentTier = (Player.job === jobKey) ? Player.jobTier : 0;
    const nextTier = currentTier + 1;

    if (Player.job !== 'adventurer' && Player.job !== jobKey) {
      descEl.innerText = `자네는 이미 [${Player.jobDisplayName}]의 길을 걷고 있네. 이 직업으로 바꾸려면 [설정] 메뉴에서 전직 초기화를 먼저 진행하게나.`;
      reqEl.innerHTML = `<span style="color:#e74c3c;">현재 다른 직업군 장착 중</span>`;
      btn.disabled = true;
      this.currentAdvancementTarget = null;
    } else if (nextTier > 4) {
      descEl.innerText = `축하하네! 자네는 이미 [${jobKey}]의 최고 경지인 최종전직 [${Player.jobDisplayName}]을(를) 달성했네!`;
      reqEl.innerHTML = `<span style="color:#2ecc71;">최종전직 달성 완료 🏆</span>`;
      btn.disabled = true;
      this.currentAdvancementTarget = null;
    } else {
      const tierData = jobDef.tiers[nextTier - 1];
      const tierNames = ['1차 전직', '2차 전직', '3차 전직', '4차 최종전직'];
      const trialBosses = [null, 'trial_boss_tier2', 'trial_boss_tier3', 'trial_boss_tier4'];

      descEl.innerHTML = `
        <strong>${tierNames[nextTier - 1]} 안내: [${tierData.name}]</strong><br>
        ${tierData.desc}<br>
        * 새로운 고유 스킬들이 해금됩니다!
      `;

      const hasLevel = Player.level >= tierData.reqLv;
      const hasGold = Player.gold >= tierData.cost;
      const needsEndgame = nextTier === 4;
      const hasEndgame = !needsEndgame || Player.hasEndgameGear();
      const canAdvance = hasLevel && hasGold && hasEndgame;

      reqEl.innerHTML = `
        <div>필요 레벨: <strong style="color:${hasLevel ? '#2ecc71' : '#e74c3c'};">${tierData.reqLv}Lv</strong> (현재 Lv.${Player.level})</div>
        <div>필요 골드: <strong style="color:${hasGold ? '#f1c40f' : '#e74c3c'};">${tierData.cost.toLocaleString()} G</strong> (보유 ${Player.gold.toLocaleString()} G)</div>
        ${needsEndgame ? `<div>필수 장비: <strong style="color:${hasEndgame ? '#2ecc71' : '#e74c3c'};">네더라이트 장비 또는 절대자의 완드 중 1개 이상 ${hasEndgame ? '(보유 ✅)' : '(미보유 ❌)'}</strong></div>` : ''}
        ${nextTier >= 2 ? `<div style="color:#e67e22; margin-top:4px;">⚠️ 전직 시 가혹한 [전직 시험관 보스전]을 치러야 합니다!</div>` : ''}
      `;

      btn.disabled = !canAdvance;
      btn.innerText = canAdvance ? (nextTier >= 2 ? '시험 치르고 전직하기' : '전직하기') : '조건 부족';

      this.currentAdvancementTarget = {
        jobKey,
        targetTier: nextTier,
        cost: tierData.cost,
        trialBossKey: trialBosses[nextTier - 1]
      };
    }

    document.getElementById('job-dialog-overlay').classList.add('active');
    this.overlayActive = true;
  },

  executeJobAdvance() {
    if (!this.currentAdvancementTarget) return;
    const { jobKey, targetTier, cost, trialBossKey } = this.currentAdvancementTarget;

    if (targetTier === 4 && !Player.hasEndgameGear()) {
      alert('4차 전직은 네더라이트 장비나 절대자의 완드 중 하나 이상이 있어야 가능합니다!');
      return;
    }
    if (Player.gold < cost) {
      alert('골드가 부족합니다!');
      return;
    }

    Player.gold -= cost;
    this.updateHud();
    this.closeOverlays();

    if (trialBossKey) {
      const trialBoss = DB.monsters[trialBossKey];
      this.showDialogue('전직관', [
        '좋다! 자네가 그 칭호를 얻을 자격이 있는지 내 시험관의 환영을 이겨 증명해보아라!'
      ], () => {
        Battle.start(trialBoss, true, { jobKey, targetTier });
      });
    } else {
      Player.setJobTier(jobKey, 1);
      Sound.sfxLevelUp();
      this.showDialogue('전직관', [
        `훌륭하네! 이제 자네는 정식 [${Player.jobDisplayName}]일세!`,
        '가방과 스킬을 점검하고 20레벨 2차 전직을 목표로 정진하게나!'
      ]);
    }
  },

  openSettings() {
    this.closeOverlays();
    this.draftSettings = {
      expression: Player.expression || 'normal',
      hairStyle: Player.hairStyle || 'spiky',
      hairColor: Player.hairColor || '#f39c12'
    };
    const nameInput = document.getElementById('settings-name-input');
    if (nameInput) nameInput.value = Player.name || '아르스';
    this.renderAppearanceChips('settings', this.draftSettings, () => this.updateSettingsPreview());
    this.updateSettingsPreview();
    document.getElementById('settings-overlay').classList.add('active');
    this.overlayActive = true;
  },

  updateSettingsPreview() {
    Render.drawHeroPreview('settings-preview-canvas', {
      armorId: (Player.armor && Player.armor.id) || 'armor_leather',
      weaponId: (Player.weapon && Player.weapon.id) || 'sword_wood',
      wingsId: (Player.wings && Player.wings.id) || null,
      expression: this.draftSettings.expression,
      hairStyle: this.draftSettings.hairStyle,
      hairColor: this.draftSettings.hairColor,
      isGod: Player.isGod,
      job: Player.job
    });
  },

  applySettingsAppearance() {
    const nameVal = (document.getElementById('settings-name-input').value || '').trim() || '아르스';
    Player.name = nameVal;
    Player.expression = this.draftSettings.expression;
    Player.hairStyle = this.draftSettings.hairStyle;
    Player.hairColor = this.draftSettings.hairColor;
    this.updateHud();
    this.autoSave();
    Sound.sfxLevelUp();
    this.showToast(`✨ [${Player.name}]의 이름과 외형이 변경되었습니다!`);
  },

  resetStatsFromSettings() {
    const baseLevelBonus = Math.max(0, Player.level - 1);
    const jobB = Player.appliedJobBonus || { str: 0, int: 0, vit: 0, dex: 0 };
    const minStr = 10 + jobB.str;
    const minInt = 10 + jobB.int;
    const minVit = 10 + jobB.vit;
    const minDex = 10 + jobB.dex;

    const spentStr = Math.max(0, Player.str - minStr);
    const spentInt = Math.max(0, Player.int - minInt);
    const spentVit = Math.max(0, Player.vit - minVit);
    const spentDex = Math.max(0, Player.dex - minDex);
    const totalRefund = spentStr + spentInt + spentVit + spentDex;

    Player.str = minStr;
    Player.int = minInt;
    Player.vit = minVit;
    Player.dex = minDex;
    Player.statPoints += totalRefund;

    Player.recalcVitals();
    this.updateHud();
    Sound.sfxLevelUp();
    this.showToast(`✨ 스탯 포인트 ${totalRefund.toLocaleString()}개 반환! (기본+전직 보너스 ${baseLevelBonus ? '유지' : '보존'})`);
  },

  resetJobFromSettings() {
    if (Player.job === 'adventurer') {
      alert('이미 모험가 상태입니다.');
      return;
    }
    if (confirm('정말로 전직을 초기화하시겠습니까? (직업이 모험가로 되돌아갑니다)')) {
      Player.clearJobBonus();
      Player.job = 'adventurer';
      Player.jobTier = 0;
      Player.skills = ['slash', 'first_aid'];
      Player.recalcVitals();
      this.updateHud();
      Sound.sfxLevelUp();
      this.showToast('🎖️ 전직이 초기화되어 모험가로 되돌아왔습니다.');
    }
  },

  resetCharacterFromSettings() {
    if (confirm('경고: 캐릭터의 모든 레벨, 장비, 골드가 1레벨 초기 상태로 되돌아갑니다. 진행하시겠습니까?')) {
      localStorage.removeItem(Storage.SAVE_KEY);
      Player.name = '아르스';
      Player.expression = 'normal';
      Player.hairStyle = 'spiky';
      Player.hairColor = '#f39c12';
      Player.job = 'adventurer';
      Player.jobTier = 0;
      Player.level = 1;
      Player.maxLevel = 100;
      Player.gaiaDefeated = false;
      Player.exp = 0;
      Player.nextExp = 25;
      Player.gold = 150;
      Player.statPoints = 0;
      Player.str = 10; Player.int = 10; Player.vit = 10; Player.dex = 10;
      Player.appliedJobBonus = { str: 0, int: 0, vit: 0, dex: 0 };
      Player.weapon = { ...DB.items.sword_wood, id: 'sword_wood' };
      Player.armor = { ...DB.items.armor_leather, id: 'armor_leather' };
      Player.leggings = null;
      Player.wings = null;
      Player.isGod = false;
      Player.defeatedBosses = [];
      Player.elderGoldClaimed = false;
      Admin.unlocked = false;
      Admin.monsterSpawnEnabled = true;
      Admin.oneHitKill = false;
      const adminBtn = document.getElementById('admin-menu-btn');
      if (adminBtn) adminBtn.style.display = 'none';

      Player.inventory = [
        { id: 'sword_wood', count: 1 },
        { id: 'wand_beginner', count: 1 },
        { id: 'armor_leather', count: 1 },
        { id: 'potion_hp_s', count: 5 },
        { id: 'potion_mp_s', count: 3 }
      ];
      Player.skills = ['slash', 'first_aid'];
      Maps.current = 'town';
      Player.x = 3;
      Player.y = 7;

      Player.recalcVitals();
      this.closeOverlays();
      this.updateHud();
      Sound.playBGM('town');
      this.showToast('⚠️ 캐릭터가 완전히 초기화되었습니다.');
    }
  },

  showDialogue(speaker, lines, callback) {
    if (!Array.isArray(lines)) lines = [lines];
    this.dialogueQueue = lines.map(text => ({ speaker, text }));
    this.dialogueCallback = callback || null;
    this.dialogueActive = true;
    this.advanceDialogue();
  },

  advanceDialogue() {
    if (this.dialogueQueue.length === 0) {
      document.getElementById('dialogue-box').style.display = 'none';
      this.dialogueActive = false;
      if (this.dialogueCallback) {
        const cb = this.dialogueCallback;
        this.dialogueCallback = null;
        cb();
      }
      return;
    }

    const next = this.dialogueQueue.shift();
    Sound.sfxDialogue();
    document.getElementById('dialogue-speaker').innerText = next.speaker;
    document.getElementById('dialogue-text').innerText = next.text;
    document.getElementById('dialogue-box').style.display = 'block';
  },

  updateHud() {
    document.getElementById('pill-job').innerText = Player.jobDisplayName;
    document.getElementById('pill-level').innerText = Player.level;
    document.getElementById('pill-hp').innerText = Player.hp.toLocaleString();
    document.getElementById('pill-maxhp').innerText = Player.maxHp.toLocaleString();
    document.getElementById('pill-mp').innerText = Player.mp.toLocaleString();
    document.getElementById('pill-maxmp').innerText = Player.maxMp.toLocaleString();
    document.getElementById('pill-gold').innerText = Player.gold.toLocaleString();

    const pct = Math.min(100, Math.floor((Player.exp / Player.nextExp) * 100));
    document.getElementById('pill-exp-pct').innerText = `${pct}%`;

    const spTag = document.getElementById('pill-sp-tag');
    if (Player.statPoints > 0) {
      spTag.style.display = 'inline';
      document.getElementById('pill-sp').innerText = Player.statPoints.toLocaleString();
    } else {
      spTag.style.display = 'none';
    }
  },

  closeOverlays() {
    document.querySelectorAll('.overlay').forEach(el => {
      if (el.id !== 'battle-result-overlay') el.classList.remove('active');
    });
    this.overlayActive = false;
  },

  openInventory() {
    this.closeOverlays();
    const list = document.getElementById('inventory-list');
    list.innerHTML = '';

    document.getElementById('inv-gold-display').innerText = Player.gold.toLocaleString();

    if (Player.weapon) {
      let stats = `공격 +${(Player.weapon.atk || 0).toLocaleString()}`;
      if (Player.weapon.matk) stats += `, 마력 +${Player.weapon.matk.toLocaleString()}`;
      if (Player.weapon.crit) stats += `, 치명타 +${Player.weapon.crit}%`;
      document.getElementById('inv-equip-weapon').innerText = `${Player.weapon.name} (${stats})`;
    } else {
      document.getElementById('inv-equip-weapon').innerText = '없음';
    }

    if (Player.armor) {
      let stats = `방어 +${Player.armor.def.toLocaleString()}`;
      if (Player.armor.hp) stats += `, HP +${Player.armor.hp.toLocaleString()}`;
      if (Player.armor.mp) stats += `, MP +${Player.armor.mp.toLocaleString()}`;
      document.getElementById('inv-equip-armor').innerText = `${Player.armor.name} (${stats})`;
    } else {
      document.getElementById('inv-equip-armor').innerText = '없음';
    }

    const wingEl = document.getElementById('inv-equip-wings');
    const wingWrap = document.getElementById('inv-wings-wrap');
    if (wingEl && wingWrap) {
      if (Player.wings) {
        let stats = `방어 +${Player.wings.def.toLocaleString()}, HP +${(Player.wings.hp || 0).toLocaleString()}`;
        if (Player.wings.atk) stats += `, 공격 +${Player.wings.atk.toLocaleString()}`;
        wingEl.innerText = `${Player.wings.name} (${stats})`;
        wingWrap.style.display = 'inline';
      } else {
        wingWrap.style.display = 'none';
      }
    }

    Player.inventory.forEach(invItem => {
      const item = DB.items[invItem.id];
      if (!item) return;

      const isEquipped = (Player.weapon && Player.weapon.id === invItem.id) ||
                         (Player.armor && Player.armor.id === invItem.id) ||
                         (Player.leggings && Player.leggings.id === invItem.id) ||
                         (Player.wings && Player.wings.id === invItem.id);

      const div = document.createElement('div');
      div.className = 'item-card';
      if (isEquipped) {
        div.style.borderColor = '#f1c40f';
        div.style.background = 'rgba(241, 196, 15, 0.08)';
      }

      const btnHtml = isEquipped
        ? `<button class="game-btn" style="background:#27ae60; cursor:default;" disabled>장착 중</button>`
        : item.type.startsWith('equip_')
          ? `<button class="game-btn btn-gold" onclick="Game.useInventoryItem('${invItem.id}')">장착하기</button>`
          : `<button class="game-btn" onclick="Game.useInventoryItem('${invItem.id}')">사용하기</button>`;

      div.innerHTML = `
        <div>
          <div class="item-name">${item.name} <span class="badge">x${invItem.count}</span> ${isEquipped ? '<span style="color:#f1c40f;font-weight:bold;font-size:12px;margin-left:6px;">[장착 중]</span>' : ''}</div>
          <div class="item-desc">${item.desc}</div>
        </div>
        <div class="item-card-bottom">
          <span class="item-price">가치: ${item.price.toLocaleString()}G</span>
          ${btnHtml}
        </div>
      `;
      list.appendChild(div);
    });

    document.getElementById('inventory-overlay').classList.add('active');
    this.overlayActive = true;
  },

  useInventoryItem(itemId) {
    const item = DB.items[itemId];
    if (!item) return;

    let triggeredTrueEnding = false;

    if (item.type === 'heal_hp') {
      Sound.sfxHeal();
      Player.hp = Math.min(Player.maxHp, Player.hp + item.val);
      Player.removeItem(itemId, 1);
      this.showToast(`HP가 ${item.val.toLocaleString()} 회복되었습니다.`);
    } else if (item.type === 'heal_hp_full') {
      Sound.sfxHeal();
      Player.hp = Player.maxHp;
      Player.mp = Player.maxMp;
      Player.removeItem(itemId, 1);
      this.showToast('HP와 MP가 100% 완전 회복되었습니다!');
    } else if (item.type === 'heal_mp') {
      Sound.sfxHeal();
      Player.mp = Math.min(Player.maxMp, Player.mp + item.val);
      Player.removeItem(itemId, 1);
      this.showToast(`MP가 ${item.val.toLocaleString()} 회복되었습니다.`);
    } else if (item.type === 'equip_weapon') {
      Sound.sfxSlash();
      Player.weapon = { ...item, id: itemId };
      Player.recalcVitals();
      this.showToast(`⚔️ [${item.name}]을(를) 장착했습니다.`);
    } else if (item.type === 'equip_armor') {
      Sound.sfxSlash();
      Player.armor = { ...item, id: itemId };
      Player.recalcVitals();
      this.showToast(`🛡️ [${item.name}]을(를) 착용했습니다.`);
    } else if (item.type === 'equip_leggings') {
      Sound.sfxSlash();
      Player.leggings = { ...item, id: itemId };
      Player.recalcVitals();
      this.showToast(`👖 [${item.name}]을(를) 착용했습니다.`);
    } else if (item.type === 'equip_wings') {
      Sound.sfxLevelUp();
      Player.wings = { ...item, id: itemId };
      if (itemId === 'wings_gold_dragon') {
        const firstAwaken = !Admin.unlocked;
        Player.isGod = true;
        Admin.unlockConsole();
        Admin.monsterSpawnEnabled = false;
        triggeredTrueEnding = firstAwaken;
      }
      Player.recalcVitals();
      this.showToast(`🪽 [${item.name}]을(를) 장착했습니다!`);
    }

    this.updateHud();
    this.autoSave();
    if (triggeredTrueEnding) {
      this.closeOverlays();
      this.showDialogue('👑 창조신 각성 — 진짜 엔딩 달성!', [
        `축하합니다, [${Player.name}]! [골드드래곤의 날개]를 장착하여 마침내 진정한 창조신(God)으로 각성했습니다!`,
        '이제 세상에 완전한 평화가 도래했으며, 상단 메뉴에 [⚡ 어드민] 콘솔이 영구 해금되었습니다!'
      ]);
      return;
    }
    this.openInventory();
  },

  setShopTab(tab) {
    this.shopTab = tab;
    const tabMap = { all: 0, physical: 1, magic: 2, armor: 3, potion: 4 };
    document.querySelectorAll('#shop-tabs .shop-tab').forEach((btn, idx) => {
      btn.classList.toggle('active', idx === (tabMap[tab] || 0));
    });
    this.openShop();
  },

  openShop() {
    this.closeOverlays();
    const list = document.getElementById('shop-list');
    list.innerHTML = '';
    document.getElementById('shop-gold-display').innerText = Player.gold.toLocaleString();

    const shopItems = [
      'sword_stone', 'sword_iron', 'sword_gold', 'sword_diamond', 'sword_netherite',
      'wand_great', 'wand_legend', 'wand_absolute',
      'armor_stone', 'armor_iron', 'armor_gold', 'armor_diamond', 'armor_netherite',
      'potion_aether', 'potion_hp_s', 'potion_hp_m', 'potion_hp_l',
      'potion_mp_s', 'potion_mp_m', 'potion_mp_l'
    ];

    shopItems.forEach(itemId => {
      const item = DB.items[itemId];
      if (!item) return;
      if (this.shopTab !== 'all' && item.category !== this.shopTab) return;

      const div = document.createElement('div');
      div.className = 'item-card';
      if (itemId === 'sword_netherite' || itemId === 'armor_netherite' || itemId === 'wand_absolute') {
        div.style.borderColor = '#9b59b6';
      }
      div.innerHTML = `
        <div>
          <div class="item-name">${item.name}</div>
          <div class="item-desc">${item.desc}</div>
        </div>
        <div class="item-card-bottom">
          <span class="item-price">💰 ${item.price.toLocaleString()} G</span>
          <button class="game-btn btn-gold" ${Player.gold < item.price ? 'disabled' : ''} onclick="Game.buyShopItem('${itemId}')">구매</button>
        </div>
      `;
      list.appendChild(div);
    });

    document.getElementById('shop-overlay').classList.add('active');
    this.overlayActive = true;
  },

  buyShopItem(itemId) {
    const item = DB.items[itemId];
    if (Player.gold >= item.price) {
      Sound.sfxCoin();
      Player.gold -= item.price;
      Player.addItem(itemId, 1);
      this.showToast(`[${item.name}]을(를) 구매했습니다!`);
      this.updateHud();
      this.openShop();
    }
  },

  openStatus() {
    this.closeOverlays();
    const content = document.getElementById('status-content');
    const canAlloc = Player.statPoints > 0;
    const hasMegaAlloc = Player.gaiaDefeated || Player.maxLevel >= 1000;

    const renderStatButtons = (statKey) => `
      <div style="display:flex; gap:4px; flex-wrap:wrap;">
        <button class="stat-btn" ${!canAlloc ? 'disabled' : ''} onclick="Game.allocateStat('${statKey}', 1)">+1</button>
        <button class="stat-btn stat-btn-multi" ${!canAlloc ? 'disabled' : ''} onclick="Game.allocateStat('${statKey}', 10)">+10</button>
        <button class="stat-btn stat-btn-multi" ${!canAlloc ? 'disabled' : ''} onclick="Game.allocateStat('${statKey}', 100)">+100</button>
        ${hasMegaAlloc ? `<button class="stat-btn stat-btn-mega" ${!canAlloc ? 'disabled' : ''} onclick="Game.allocateStat('${statKey}', 1000)">+1000</button>` : ''}
      </div>
    `;

    content.innerHTML = `
      <div style="background:#161d30; padding:12px; border-radius:8px; border:1px solid #2b395e;">
        <h3 style="color:#f1c40f; margin-bottom:8px;">기본 정보 및 스탯 분배</h3>
        <p>이름: <strong>${Player.name}</strong></p>
        <p>직업: <strong style="color:#3498db;">${Player.jobDisplayName}</strong> (${Player.jobTier}차 전직)</p>
        <p>레벨: <strong>Lv.${Player.level}</strong> / ${Player.maxLevel.toLocaleString()}</p>
        <p>경험치: <strong>${Player.exp.toLocaleString()} / ${Player.nextExp.toLocaleString()} EXP</strong></p>
        <p>소지금: <strong style="color:#f1c40f;">${Player.gold.toLocaleString()} G</strong></p>
        <hr style="border:0; border-top:1px solid #334155; margin:8px 0;">
        <div style="margin-bottom:8px; color:#e74c3c; font-weight:bold;">
          남은 스탯 포인트: <span id="stat-points-val">${Player.statPoints.toLocaleString()}</span>
        </div>

        <div class="stat-row">
          <span>⚔️ 공격 / 근력 (STR): <strong>${Player.str.toLocaleString()}</strong></span>
          ${renderStatButtons('str')}
        </div>
        <div class="stat-row">
          <span>🔮 마력 (INT)${!Player.isMagicJob ? ' <small style="color:#64748b;">(불필요)</small>' : ''}: <strong>${Player.int.toLocaleString()}</strong></span>
          ${renderStatButtons('int')}
        </div>
        <div class="stat-row">
          <span>🛡️ 체력 (VIT): <strong>${Player.vit.toLocaleString()}</strong></span>
          ${renderStatButtons('vit')}
        </div>
        <div class="stat-row">
          <span>⚡ 민첩 (DEX): <strong>${Player.dex.toLocaleString()}</strong></span>
          ${renderStatButtons('dex')}
        </div>
      </div>

      <div style="background:#161d30; padding:12px; border-radius:8px; border:1px solid #2b395e;">
        <h3 style="color:#3498db; margin-bottom:8px;">전투 세부 스펙</h3>
        <p>최대 HP: <strong>${Player.isGod ? '무한 (∞)' : Player.maxHp.toLocaleString()}</strong></p>
        <p>최대 MP: <strong>${Player.isGod ? '무한 (∞)' : Player.maxMp.toLocaleString()}</strong></p>
        <p>물리 공격력: <strong style="color:#e74c3c;">${Player.isGod ? '무한 (∞)' : Player.totalAtk.toLocaleString()}</strong></p>
        <p>마법 공격력: <strong style="color:#9b59b6;">${Player.isGod ? '무한 (∞)' : (Player.isMagicJob ? Player.totalMatk.toLocaleString() : `${Player.totalMatk.toLocaleString()} (미사용)`)}</strong></p>
        <p>방어력: <strong style="color:#2ecc71;">${Player.isGod ? '무적 (∞)' : Player.totalDef.toLocaleString()}</strong></p>
        <p>치명타 확률: <strong style="color:#f1c40f;">${Player.critRate}%</strong></p>
        <p>회피율: <strong style="color:#3498db;">${Player.evadeRate}%</strong></p>
        <hr style="border:0; border-top:1px solid #334155; margin:8px 0;">
        <p style="font-size:0.75rem; color:#94a3b8; line-height:1.45;">
          * 현재 직업: <strong style="color:#f1c40f;">${Player.isMagicJob ? '마력 기반 (INT 중심)' : '공격 스탯 기반 (마력 불필요!)'}</strong><br>
          * 공격(STR): 모험가, 검사, 도적, 전사, 탱커 기사, 흑기사 대미지 결정<br>
          * 마력(INT): 오직 마법사, 흑마법사, 힐러의 마법 대미지·치유량 결정<br>
          * 체력(VIT): 최대 HP 및 방어력 증가<br>
          * 민첩(DEX): 치명타율·회피율·치명타 피해·공격력 소폭 상승
        </p>
      </div>
    `;

    document.getElementById('status-overlay').classList.add('active');
    this.overlayActive = true;
  },

  allocateStat(type, amount = 1) {
    if (Player.statPoints <= 0) return;
    const add = Math.min(amount, Player.statPoints);
    Player.statPoints -= add;
    if (type === 'str') Player.str += add;
    if (type === 'int') Player.int += add;
    if (type === 'vit') Player.vit += add;
    if (type === 'dex') Player.dex += add;

    Player.recalcVitals();
    this.updateHud();
    this.openStatus();
  },

  openBoard() {
    this.closeOverlays();
    const content = document.getElementById('board-content');
    const todos = Board.getTodos();
    content.innerHTML = `
      <div style="background:#161d30; padding:12px 14px; border-radius:8px; border:1px solid #3c4973; margin-bottom:10px;">
        <div style="color:#f1c40f; font-weight:bold; font-size:0.95rem; margin-bottom:4px;">📌 모험가 할 일 안내 게시판 (자유 진행)</div>
        <div style="color:#cbd5e1; font-size:0.8rem;">
          별도의 강제 퀘스트 없이 원하는 순서로 자유롭게 모험할 수 있습니다! 아래 목표를 참고해 최강의 영웅으로 성장하세요.
        </div>
      </div>
      ${todos.map(item => `
        <div class="board-card ${item.done ? 'done' : ''}">
          <div>
            <div style="font-weight:bold; color:${item.done ? '#2ecc71' : '#e2e8f0'}; margin-bottom:3px;">
              ${item.done ? '✅' : '📌'} ${item.title}
            </div>
            <div style="font-size:0.78rem; color:#cbd5e1; line-height:1.4;">${item.desc}</div>
          </div>
          <span class="badge" style="white-space:nowrap; background:${item.done ? '#27ae60' : '#334155'}; color:#fff;">
            ${item.done ? '달성 완료' : '미완료'}
          </span>
        </div>
      `).join('')}
    `;
    document.getElementById('board-overlay').classList.add('active');
    this.overlayActive = true;
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => Game.init());
} else {
  Game.init();
}
