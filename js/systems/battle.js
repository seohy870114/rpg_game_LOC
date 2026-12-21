const Battle = {
  active: false,
  enemy: null,
  turn: 'player',
  defending: false,
  shieldBuffTurns: 0,
  isAdvancementTrial: false,
  advancementPayload: null,
  pendingHardcoreDeath: false,

  start(monsterData, isTrial, trialPayload) {
    this.active = true;
    this.pendingHardcoreDeath = false;
    this.enemy = JSON.parse(JSON.stringify(monsterData));
    if (Player.isHardcore) {
      this.enemy.maxHp = Math.floor(this.enemy.maxHp * 1.45);
      this.enemy.hp = this.enemy.maxHp;
      this.enemy.atk = Math.floor(this.enemy.atk * 1.35);
      this.enemy.def = Math.floor(this.enemy.def * 1.25);
      this.enemy.gold = Math.max(1, Math.floor(this.enemy.gold * 0.5));
    }

    this.turn = 'player';
    this.defending = false;
    this.shieldBuffTurns = 0;
    this.isAdvancementTrial = !!isTrial;
    this.advancementPayload = trialPayload || null;

    Sound.playBGM(this.enemy.boss || this.isAdvancementTrial ? 'boss' : 'battle');

    document.getElementById('battle-ui').classList.add('active');
    document.getElementById('top-bar').style.display = 'none';
    const qHud = document.getElementById('quest-hud');
    if (qHud) qHud.style.display = 'none';

    this.updateUI();
    document.getElementById('battle-log').innerHTML = '';
    this.addLog(`⚔️ [${this.enemy.name}]와의 혈투가 시작되었습니다!${Player.isHardcore ? ' (하드코어 강화 적용)' : ''}`);
    this.showSubMenu(null);
  },

  updateUI() {
    document.getElementById('battle-player-name').innerText = Player.name;
    document.getElementById('battle-player-job').innerText = `(${Player.jobDisplayName})`;
    document.getElementById('battle-player-level').innerText = 'Lv.' + Player.level;
    document.getElementById('battle-player-hp-text').innerText = `${Player.hp.toLocaleString()}/${Player.maxHp.toLocaleString()}`;
    document.getElementById('battle-player-hp-bar').style.width = `${Math.max(0, (Player.hp / Player.maxHp) * 100)}%`;
    document.getElementById('battle-player-mp-text').innerText = `${Player.mp.toLocaleString()}/${Player.maxMp.toLocaleString()}`;
    document.getElementById('battle-player-mp-bar').style.width = `${Math.max(0, (Player.mp / Player.maxMp) * 100)}%`;

    document.getElementById('battle-enemy-name').innerText = this.enemy.name;
    document.getElementById('battle-enemy-level').innerText = 'Lv.' + this.enemy.level;
    document.getElementById('battle-enemy-hp-text').innerText = `${this.enemy.hp.toLocaleString()}/${this.enemy.maxHp.toLocaleString()}`;
    document.getElementById('battle-enemy-hp-bar').style.width = `${Math.max(0, (this.enemy.hp / this.enemy.maxHp) * 100)}%`;

    const dangerEl = document.getElementById('battle-enemy-danger');
    const typeEl = document.getElementById('battle-enemy-type');
    if (dangerEl && typeEl) {
      dangerEl.innerText = this.enemy.level >= 300 ? '창조신급' : this.enemy.level >= 150 ? '신화급' : this.enemy.boss ? '보스급' : '보통';
      typeEl.innerText = this.isAdvancementTrial ? '전직 시험관' : this.enemy.boss ? '지역/신화 보스' : '야생 몬스터';
    }
  },

  addLog(msg) {
    const log = document.getElementById('battle-log');
    const p = document.createElement('div');
    p.style.marginBottom = '3px';
    p.innerHTML = msg;
    log.prepend(p);
  },

  showSubMenu(type) {
    const skillsMenu = document.getElementById('battle-skills-menu');
    const itemsMenu = document.getElementById('battle-items-menu');

    skillsMenu.style.display = 'none';
    itemsMenu.style.display = 'none';

    if (type === 'skills') {
      skillsMenu.innerHTML = '';
      Player.skills.forEach(skillId => {
        const skill = DB.skills[skillId];
        if (!skill) return;
        const btn = document.createElement('button');
        btn.className = 'game-btn';
        btn.innerHTML = `${skill.name} <small style="color:#3498db;">(${skill.mp} MP)</small>`;
        btn.disabled = !Player.isGod && Player.mp < skill.mp;
        btn.onclick = () => this.actionSkill(skillId);
        skillsMenu.appendChild(btn);
      });
      const cancelBtn = document.createElement('button');
      cancelBtn.className = 'game-btn';
      cancelBtn.innerText = '취소';
      cancelBtn.onclick = () => this.showSubMenu(null);
      skillsMenu.appendChild(cancelBtn);
      skillsMenu.style.display = 'grid';
    } else if (type === 'items') {
      itemsMenu.innerHTML = '';
      const usableItems = Player.inventory.filter(i => DB.items[i.id] && DB.items[i.id].type && DB.items[i.id].type.startsWith('heal'));
      if (usableItems.length === 0) {
        itemsMenu.innerHTML = '<span style="grid-column: span 2; font-size:0.75rem; color:#888;">사용 가능한 회복약/식량이 없습니다.</span>';
      } else {
        usableItems.forEach(invItem => {
          const item = DB.items[invItem.id];
          const btn = document.createElement('button');
          btn.className = 'game-btn';
          btn.innerHTML = `${item.name} x${invItem.count}`;
          btn.onclick = () => this.actionItem(invItem.id);
          itemsMenu.appendChild(btn);
        });
      }
      const cancelBtn = document.createElement('button');
      cancelBtn.className = 'game-btn';
      cancelBtn.innerText = '취소';
      cancelBtn.onclick = () => this.showSubMenu(null);
      itemsMenu.appendChild(cancelBtn);
      itemsMenu.style.display = 'grid';
    }
  },

  setButtonsDisabled(disabled) {
    document.querySelectorAll('#battle-main-actions button').forEach(b => b.disabled = disabled);
  },

  checkBossBarrier() {
    if (this.enemy.sprite === 'zeus' || this.enemy.bossKey === 'boss_zeus') {
      if (!Player.isGod && !['흑기사', '흑마법사'].includes(Player.job)) {
        Sound.playTone(130, 'sawtooth', 0.35, 0.4);
        Render.playSkillEffect('enemy_zeus_bolt', 580, 240, 580, 240);
        Render.triggerShake();
        Render.addFloatingText('신성 결계! 면역 (0 DMG)', 580, 220, '#f1c40f', true);
        this.addLog('⚡ <strong style="color:#f1c40f;">[제우스의 신성 결계]</strong> 제우스는 오직 <strong style="color:#9b59b6;">[흑마법사]</strong>와 <strong style="color:#e74c3c;">[흑기사]</strong>만이 공격할 수 있습니다!');
        this.updateUI();
        setTimeout(() => this.enemyTurn(), 850);
        return true;
      }
    }

    if (this.enemy.sprite === 'dragon' || this.enemy.bossKey === 'boss_dragon') {
      if (!Player.isGod && !Player.hasEndgameGear()) {
        Sound.playTone(150, 'sawtooth', 0.25, 0.35);
        Render.triggerShake();
        Render.addFloatingText('절대 결계! 면역 (0 DMG)', 580, 220, '#e74c3c', true);
        this.addLog('🛡️ <strong style="color:#e74c3c;">[고대 흑룡의 절대 결계]</strong> [네더라이트 검], [네더라이트 갑옷], [절대자의 완드] 중 하나 이상을 보유해야 피해를 입힐 수 있습니다!');
        this.updateUI();
        setTimeout(() => this.enemyTurn(), 800);
        return true;
      }
    }
    return false;
  },

  scheduleVictoryAfterFX(durationFrames) {
    this.turn = 'resolving';
    const waitMs = Math.min(950, Math.max(520, (durationFrames || 30) * 16));
    setTimeout(() => {
      if (this.active) this.handleVictory();
    }, waitMs);
  },

  actionAttack() {
    if (this.turn !== 'player') return;
    this.setButtonsDisabled(true);
    this.showSubMenu(null);

    if (this.checkBossBarrier()) return;

    const isCrit = Player.isGod || (Math.random() * 100 < Player.critRate);
    const dexCritBonus = Math.min(0.35, Player.dex * 0.0025);
    const critMultiplier = (Player.job === '도적' ? 2.3 : 1.6) + dexCritBonus;

    const atkStat = Player.isMagicJob ? Math.max(Player.totalAtk, Math.floor(Player.totalMatk * 0.7)) : Player.totalAtk;
    const baseDmg = Math.max(3, atkStat - this.enemy.def);
    let damage = Math.floor((baseDmg + Math.random() * 8) * (isCrit ? critMultiplier : 1.0));
    if (Admin.oneHitKill) damage = this.enemy.hp;

    const wId = Player.weapon ? Player.weapon.id : '';
    const vfx = wId === 'wand_lightning' ? 'weapon_lightning' :
                wId === 'sword_chronos' ? 'weapon_chronos' :
                wId.startsWith('wand_') ? 'dark_bolt' : 'slash';
    const fxFrames = Render.playSkillEffect(vfx, 180, 290, 580, 240);

    if (isCrit) {
      Sound.sfxCrit();
      Render.triggerShake();
      Render.triggerFlash();
      Render.addFloatingText(`CRITICAL! -${damage.toLocaleString()}`, 580, 220, '#f1c40f', true);
      this.addLog(`💥 <strong style="color:#f1c40f;">치명타 폭발!</strong> [${Player.name}]이(가) [${this.enemy.name}]에게 ${damage.toLocaleString()}의 막대한 피해!`);
    } else {
      Sound.sfxSlash();
      Render.addFloatingText(`-${damage.toLocaleString()}`, 580, 230, '#fff', false);
      this.addLog(`⚔️ [${Player.name}]의 공격! [${this.enemy.name}]에게 ${damage.toLocaleString()}의 피해.`);
    }

    for (let i = 0; i < 8; i++) {
      Render.addParticle(580, 240, '#f39c12');
    }

    this.enemy.hp = Math.max(0, this.enemy.hp - damage);
    this.updateUI();

    if (this.enemy.hp <= 0) {
      this.scheduleVictoryAfterFX(fxFrames);
    } else {
      setTimeout(() => this.enemyTurn(), 800);
    }
  },

  actionSkill(skillId) {
    if (this.turn !== 'player') return;
    const skill = DB.skills[skillId];
    if (!skill || (!Player.isGod && Player.mp < skill.mp)) return;

    this.setButtonsDisabled(true);
    this.showSubMenu(null);
    if (!Player.isGod) Player.mp -= skill.mp;

    if (!skill.power) {
      Render.playSkillEffect(skillId, 180, 290, 180, 290);
      if (skill.heal || skill.healScale || skill.healScaleAtk || skill.healFull) {
        Sound.sfxHeal();
        let amount = skill.heal ? Math.floor(skill.heal + Player.level * 12) :
                     skill.healScaleAtk ? Math.floor(Player.totalAtk * skill.healScaleAtk) :
                     Math.floor(Player.totalMatk * skill.healScale);
        if (skill.healFull || Player.isGod) amount = Player.maxHp;
        Player.hp = Math.min(Player.maxHp, Player.hp + amount);
        Render.addFloatingText(`+${amount.toLocaleString()} HP`, 180, 270, '#2ecc71', true);
        this.addLog(`✨ [${skill.name}] 시전! 체력이 <strong style="color:#2ecc71;">${amount.toLocaleString()}</strong> 회복되었습니다.`);
      }
      if (skill.isShieldBuff) {
        Sound.sfxSlash();
        this.shieldBuffTurns = 3;
        Render.addFloatingText('철벽 방어 태세!', 180, 245, '#3498db', false);
        this.addLog(`🛡️ [${skill.name}] 시전! 3턴간 받는 피해가 극적으로 감소합니다.`);
      }
      this.updateUI();
      setTimeout(() => this.enemyTurn(), 850);
      return;
    }

    if (this.checkBossBarrier()) return;

    if (skill.hpCostRatio && !Player.isGod) {
      const hpCost = Math.floor(Player.maxHp * skill.hpCostRatio);
      Player.hp = Math.max(1, Player.hp - hpCost);
      this.addLog(`🔥 [${skill.name}] 반동으로 HP ${hpCost.toLocaleString()} 소모!`);
    }

    if (skill.isShieldBuff) {
      this.shieldBuffTurns = 3;
      Render.addFloatingText('수호 결계 발동!', 180, 245, '#3498db', false);
    }

    const usesMagic = Player.isMagicJob && !!skill.magic;
    const power = skill.power || 1.5;
    let atkValue = usesMagic ? Player.totalMatk : Player.totalAtk;
    if (skill.isDefScaled) atkValue += Math.floor(Player.totalDef * 1.6);

    const dexCritBonus = Math.min(0.35, Player.dex * 0.0025);
    const isCrit = skill.autoCrit || Player.isGod || (Math.random() * 100 < Player.critRate);
    const rawDamage = Math.max(5, (atkValue * power) - this.enemy.def + (Math.random() * 12));
    let damage = Math.floor(rawDamage * (isCrit ? (1.65 + dexCritBonus) : 1.0));
    if (Admin.oneHitKill) damage = this.enemy.hp;

    if (usesMagic) Sound.sfxMagic();
    else Sound.sfxSlash();

    const fxFrames = Render.playSkillEffect(skillId, 180, 290, 580, 240);
    Render.triggerShake();
    Render.addFloatingText(`${isCrit ? 'CRIT! ' : ''}-${damage.toLocaleString()}`, 580, 210, usesMagic ? '#9b59b6' : '#e74c3c', isCrit);

    for (let i = 0; i < 14; i++) {
      Render.addParticle(580, 240, usesMagic ? '#a29bfe' : '#ff7675');
    }

    this.enemy.hp = Math.max(0, this.enemy.hp - damage);
    this.addLog(`🔮 [${skill.name}] 발동! [${this.enemy.name}]에게 <strong style="color:#e74c3c;">${damage.toLocaleString()}</strong>의 피해!`);

    if (skill.drainRatio) {
      const drained = Math.floor(damage * skill.drainRatio);
      Player.hp = Math.min(Player.maxHp, Player.hp + drained);
      Render.addFloatingText(`흡혈 +${drained.toLocaleString()}`, 180, 270, '#9b59b6', false);
      this.addLog(`🩸 적의 생명력을 흡수하여 HP를 <strong style="color:#9b59b6;">${drained.toLocaleString()}</strong> 회복했습니다!`);
    }

    if (skill.healFull) {
      Player.hp = Player.maxHp;
      Render.addFloatingText('HP 완전 회복!', 180, 270, '#2ecc71', true);
      this.addLog(`✨ [${skill.name}]의 기적으로 HP가 100% 회복되었습니다!`);
    } else if (skill.healAfter) {
      const healAmt = Math.floor(skill.healAfter + Player.totalMatk * 0.25);
      Player.hp = Math.min(Player.maxHp, Player.hp + healAmt);
      Render.addFloatingText(`+${healAmt.toLocaleString()} HP`, 180, 270, '#2ecc71', false);
    }

    this.updateUI();

    if (this.enemy.hp <= 0) {
      this.scheduleVictoryAfterFX(fxFrames);
    } else {
      setTimeout(() => this.enemyTurn(), 850);
    }
  },

  actionItem(itemId) {
    if (this.turn !== 'player') return;
    this.setButtonsDisabled(true);
    this.showSubMenu(null);

    const item = DB.items[itemId];
    if (item.type === 'heal_hp') {
      Sound.sfxHeal();
      Player.hp = Math.min(Player.maxHp, Player.hp + item.val);
      Render.addFloatingText(`+${item.val.toLocaleString()} HP`, 180, 270, '#2ecc71', false);
      this.addLog(`🧪 [${item.name}] 사용! HP가 ${item.val.toLocaleString()} 회복되었습니다.`);
    } else if (item.type === 'heal_hp_full') {
      Sound.sfxHeal();
      Player.hp = Player.maxHp;
      Player.mp = Player.maxMp;
      Render.addFloatingText('완전 회복!', 180, 270, '#2ecc71', true);
      this.addLog(`✨ [${item.name}] 사용! HP와 MP가 완전히 회복되었습니다!`);
    } else if (item.type === 'heal_mp') {
      Sound.sfxHeal();
      Player.mp = Math.min(Player.maxMp, Player.mp + item.val);
      Render.addFloatingText(`+${item.val.toLocaleString()} MP`, 180, 270, '#3498db', false);
      this.addLog(`🧪 [${item.name}] 사용! MP가 ${item.val.toLocaleString()} 회복되었습니다.`);
    } else if (item.type === 'heal_hunger') {
      Sound.sfxHeal();
      Player.hunger = Math.min(Player.maxHunger, Player.hunger + (item.hungerVal || 35));
      if (item.hpVal) Player.hp = Math.min(Player.maxHp, Player.hp + item.hpVal);
      Render.addFloatingText(`🍖 +${item.hungerVal} 배고픔`, 180, 270, '#ff9f43', false);
      this.addLog(`🍖 [${item.name}] 섭취! 배고픔 +${item.hungerVal}, HP +${item.hpVal || 0} 회복.`);
    }

    Player.removeItem(itemId, 1);
    this.updateUI();
    setTimeout(() => this.enemyTurn(), 800);
  },

  actionDefend() {
    if (this.turn !== 'player') return;
    this.setButtonsDisabled(true);
    this.showSubMenu(null);

    this.defending = true;
    Player.mp = Math.min(Player.maxMp, Player.mp + 20);
    Render.addFloatingText('방어 자세 (+20 MP)', 180, 270, '#3498db', false);
    this.updateUI();
    this.addLog(`🛡️ [${Player.name}]이(가) 방어 태세를 취했습니다! (피해 50% 감소, MP 20 회복)`);

    setTimeout(() => this.enemyTurn(), 800);
  },

  actionEscape() {
    if (!this.active || this.turn !== 'player') return;
    this.setButtonsDisabled(true);
    this.showSubMenu(null);

    // 레전드 하드코어: 도망 시 골드 절반(50%) 소실, 일반: 2%
    const ratio = Player.isHardcore ? 0.5 : 0.02;
    const penalty = Player.gold > 0 ? Math.max(1, Math.floor(Player.gold * ratio)) : 0;
    Player.gold = Math.max(0, Player.gold - penalty);
    Game.updateHud();

    Sound.playTone(220, 'sine', 0.25, 0.35, 120);
    Render.addFloatingText(`-${penalty.toLocaleString()} G`, 180, 270, '#f1c40f', true);
    this.addLog(`🏃 <strong style="color:#e74c3c;">[${Player.name}]이(가) 도망쳤습니다!</strong> (${Player.isHardcore ? '하드코어 절반' : '2%'} 페널티: ${penalty.toLocaleString()} G 소실)`);

    this.isAdvancementTrial = false;
    this.advancementPayload = null;

    setTimeout(() => {
      Render.clearFX();
      document.getElementById('battle-ui').classList.remove('active');
      document.getElementById('top-bar').style.display = 'flex';
      this.active = false;
      this.setButtonsDisabled(false);
      Sound.playBGM(Maps[Maps.current].bgm);
      Game.updateHud();
      Game.showToast(`🏃 전투에서 도망쳤습니다! (골드 -${penalty.toLocaleString()} G)`);
    }, 850);
  },

  getEnemySkill(enemy) {
    const sp = enemy.sprite;
    const key = enemy.key || '';
    const roll = Math.random();

    if (sp === 'gold_dragon' || key === 'boss_gold_dragon') {
      return roll < 0.4
        ? { title: '👑 [창조신 골드 드래곤의 제네시스 빅뱅!]', vfx: 'enemy_gold_dragon', mult: 1.45, color: '#f1c40f' }
        : { title: '✨ [창조신 골드 드래곤의 황금 천벌 브레스!]', vfx: 'enemy_gold_dragon', mult: 1.25, color: '#ffeaa7' };
    }
    if (sp === 'gaia' || key === 'boss_gaia') {
      return roll < 0.45
        ? { title: '🌍 [대지의 어머니 가이아: 행성 붕괴의 진동!]', vfx: 'enemy_gaia_terra', mult: 1.35, color: '#2ecc71' }
        : { title: '🌿 [대지의 어머니 가이아: 태초의 대자연 심판!]', vfx: 'enemy_gaia_terra', mult: 1.15, color: '#f1c40f' };
    }
    if (sp === 'zeus' || key === 'boss_zeus') {
      if (roll < 0.30) return { title: '⚡⚡⚡ [제우스의 천벌: 진·심판의 뇌신 벼락!]', vfx: 'enemy_zeus_judgment', mult: 1.45, color: '#f1c40f' };
      if (roll < 0.62) return { title: '⚡✨ [올림포스의 신성 뇌폭!]', vfx: 'enemy_zeus_storm', mult: 1.25, color: '#00d2d3' };
      return { title: '⚡ [번개의 신 제우스]의 신벌·뇌신 강타!', vfx: 'enemy_zeus_bolt', mult: 1.0, color: '#74b9ff' };
    }

    const olympianSkillMap = {
      god_hestia: { title: '🔥 [헤스티아의 성스러운 화로 불꽃!]', vfx: 'enemy_fire', mult: 1.15, color: '#ff6b35' },
      god_demeter: { title: '🌾 [데메테르의 대지 격진!]', vfx: 'enemy_gaia_terra', mult: 1.15, color: '#2ecc71' },
      god_hermes: { title: '🪽 [헤르메스의 초음속 신풍 참격!]', vfx: 'enemy_slash', mult: 1.15, color: '#74b9ff' },
      god_artemis: { title: '🌙 [아르테미스의 은빛 월광 화살!]', vfx: 'enemy_olympian_holy', mult: 1.18, color: '#a29bfe' },
      god_apollo: { title: '☀️ [아폴론의 태양광 폭발!]', vfx: 'enemy_fire', mult: 1.18, color: '#f1c40f' },
      god_hephaestus: { title: '🔨 [헤파이스토스의 용암 대장장이 일격!]', vfx: 'enemy_boss_balrog', mult: 1.2, color: '#e67e22' },
      god_aphrodite: { title: '💖 [아프로디테의 황홀한 신성 파동!]', vfx: 'enemy_olympian_holy', mult: 1.2, color: '#ff9ff3' },
      god_ares: { title: '⚔️ [아레스의 광기 어린 전쟁 도륙!]', vfx: 'enemy_slash', mult: 1.24, color: '#ff4757' },
      god_athena: { title: '🦉 [아테나의 절대 지혜 성광!]', vfx: 'enemy_olympian_holy', mult: 1.25, color: '#00d2d3' },
      god_hera: { title: '👑 [헤라의 신계 여왕 천벌!]', vfx: 'enemy_olympian_holy', mult: 1.28, color: '#e056fd' },
      god_poseidon: { title: '🔱 [포세이돈의 삼지창 해일 강타!]', vfx: 'enemy_poseidon_wave', mult: 1.3, color: '#0984e3' }
    };
    if (olympianSkillMap[sp]) return olympianSkillMap[sp];

    if (sp === 'dragon') {
      return roll < 0.45
        ? { title: '🐉 [고대 흑룡의 멸망 브레스!]', vfx: 'enemy_boss_dragon', mult: 1.2, color: '#e056fd' }
        : { title: '🌑 [고대 흑룡의 심연 천재지변!]', vfx: 'enemy_boss_dragon', mult: 1.0, color: '#ff4757' };
    }
    if (sp === 'balrog') return { title: '🔥 [염제 발록의 메테오 헬파이어!]', vfx: 'enemy_boss_balrog', mult: 1.15, color: '#ff6b35' };
    if (sp === 'wyrm') return { title: '❄️ [빙룡의 절대빙결 브레스!]', vfx: 'enemy_boss_wyrm', mult: 1.15, color: '#00d2d3' };
    if (sp === 'lich') return { title: '💀 [심연의 리치: 데스 노바!]', vfx: 'enemy_boss_lich', mult: 1.1, color: '#9b59b6' };
    if (sp === 'troll') return { title: '🪨 [트롤 족장의 대지 붕괴!]', vfx: 'enemy_rock', mult: 1.1, color: '#e67e22' };
    if (sp === 'king_slime') return { title: '👑 [킹 슬라임 대지진 프레스!]', vfx: 'enemy_boss_slime', mult: 1.1, color: '#2ecc71' };
    if (sp === 'slime') return { title: '🧪 [산성 점액 폭발!]', vfx: 'enemy_acid', mult: 1.0, color: '#2ecc71' };
    if (sp === 'goblin') return { title: '🗡️ [고블린 기습 참격!]', vfx: 'enemy_slash', mult: 1.0, color: '#ff7675' };
    if (sp === 'wolf') {
      if (key.includes('frost')) return { title: '❄️ [서리 늑대의 빙결 송곳니!]', vfx: 'enemy_ice', mult: 1.05, color: '#74b9ff' };
      if (key.includes('hell')) return { title: '🔥 [지옥불 케르베로스의 화염 포효!]', vfx: 'enemy_fire', mult: 1.08, color: '#ff6b35' };
      return { title: '🐺 [사나운 야수의 송곳니!]', vfx: 'enemy_bite', mult: 1.0, color: '#ff7675' };
    }
    if (sp === 'bat') return { title: '🦇 [초음파 흡혈 공격!]', vfx: 'enemy_drain', mult: 1.0, color: '#e84393' };
    if (sp === 'spider') return { title: '🕸️ [맹독 거미줄 분사!]', vfx: 'enemy_web', mult: 1.0, color: '#a3cb38' };
    if (sp === 'golem') {
      return key.includes('lava')
        ? { title: '🌋 [용암 타이탄의 마그마 분출!]', vfx: 'enemy_fire', mult: 1.08, color: '#ff6b35' }
        : { title: '🪨 [바위 골렘의 거석 내려찍기!]', vfx: 'enemy_rock', mult: 1.0, color: '#95a5a6' };
    }
    if (sp === 'ghoul' || sp === 'wraith') return { title: '👻 [원혼의 영혼 할퀴기!]', vfx: 'enemy_ghost', mult: 1.0, color: '#a29bfe' };
    if (sp === 'hydra') return { title: '🐍 [히드라의 다중 맹독 브레스!]', vfx: 'enemy_acid', mult: 1.05, color: '#2ecc71' };
    if (sp === 'yeti' || sp === 'spirit') return { title: '❄️ [만년설의 빙결 강타!]', vfx: 'enemy_ice', mult: 1.05, color: '#74b9ff' };
    if (sp === 'ifrit') return { title: '🔥 [이프리트의 지옥 화염 회오리!]', vfx: 'enemy_fire', mult: 1.08, color: '#ff4757' };
    return { title: `👾 [${enemy.name}]의 암흑 강타!`, vfx: 'enemy_slash', mult: 1.0, color: '#ff7675' };
  },

  enemyTurn() {
    this.turn = 'enemy';

    if (Player.isHardcore && !Player.isGod) {
      Player.hunger = Math.max(0, Player.hunger - 1);
      if (Player.hunger <= 0) {
        this.handleDefeat('starve');
        return;
      }
    }

    const eSkill = this.getEnemySkill(this.enemy);

    if (Math.random() * 100 < Player.evadeRate) {
      Render.playSkillEffect(eSkill.vfx, 580, 240, 180, 290);
      Render.addFloatingText('MISS! 회피 성공!', 180, 270, '#3498db', true);
      this.addLog(`💨 ${eSkill.title} — 날렵한 민첩으로 회피했습니다!`);
      this.finishEnemyTurn();
      return;
    }

    if (this.enemy.sprite === 'zeus' || this.enemy.sprite === 'gold_dragon' || this.enemy.sprite === 'gaia') {
      Sound.playTone(80, 'sawtooth', 0.45, 0.4, 30);
      Sound.playTone(380, 'square', 0.25, 0.25, 60);
      Render.triggerFlash();
      Render.triggerShake();
    } else {
      Sound.sfxHit();
    }

    Render.playSkillEffect(eSkill.vfx, 580, 240, 180, 290);

    let rawDmg = Math.max(3, this.enemy.atk - Player.totalDef + Math.floor(Math.random() * 8));
    rawDmg = Math.floor(rawDmg * eSkill.mult);

    if (this.shieldBuffTurns > 0) {
      rawDmg = Math.floor(rawDmg * 0.5);
      this.shieldBuffTurns--;
    }

    if (this.defending) {
      rawDmg = Math.max(1, Math.floor(rawDmg * 0.5));
      this.defending = false;
    }

    Player.hp = Math.max(0, Player.hp - rawDmg);
    Render.triggerShake();
    Render.addFloatingText(`-${rawDmg.toLocaleString()}`, 180, 270, '#e74c3c', false);
    this.updateUI();

    this.addLog(`<strong style="color:${eSkill.color};">${eSkill.title}</strong> [${Player.name}]이(가) <strong style="color:#e74c3c;">${rawDmg.toLocaleString()}</strong>의 피해를 입었습니다.`);

    if (Player.hp <= 0) {
      this.handleDefeat('hp');
    } else {
      this.finishEnemyTurn();
    }
  },

  finishEnemyTurn() {
    this.turn = 'player';
    this.setButtonsDisabled(false);
  },

  handleVictory() {
    Render.clearFX();
    Sound.sfxCoin();
    Player.gold += this.enemy.gold;

    const bossKey = this.enemy.key || this.enemy.bossKey;
    Quest.recordKill(bossKey);

    const isGaia = this.enemy.sprite === 'gaia' || bossKey === 'boss_gaia';
    if (isGaia) {
      Player.maxLevel = Math.max(Player.maxLevel, 1000);
      Player.gaiaDefeated = true;
    }

    let levelsGained = Player.addExp(this.enemy.exp);
    if (isGaia && levelsGained < 50 && Player.level < Player.maxLevel) {
      while (levelsGained < 50 && Player.level < Player.maxLevel) {
        Player.applySingleLevelUp();
        levelsGained++;
      }
      Sound.sfxLevelUp();
      Game.updateHud();
    }

    const resultOverlay = document.getElementById('battle-result-overlay');
    const resultTitle = document.getElementById('battle-result-title');
    const resultDesc = document.getElementById('battle-result-desc');
    resultTitle.style.color = 'var(--accent-gold)';

    if (this.isAdvancementTrial && this.advancementPayload) {
      const { jobKey, targetTier } = this.advancementPayload;
      Player.setJobTier(jobKey, targetTier);
      resultTitle.innerText = '👑 전직 시험 통과!';
      resultDesc.innerHTML = `
        가혹한 전직 시험을 당당히 극복했습니다!<br>
        축하합니다! <strong>[${Player.jobDisplayName}]</strong>(으)로 전직을 완료했습니다!<br>
        새로운 강력한 오의 스킬들이 해금되었습니다!
      `;
      this.isAdvancementTrial = false;
      this.advancementPayload = null;
    } else if (this.enemy.sprite === 'dragon' || bossKey === 'boss_dragon') {
      Player.addItem('wings_dragon', 1);
      Player.wings = { ...DB.items.wings_dragon, id: 'wings_dragon' };
      Player.recalcVitals();
      resultTitle.innerText = '👑 [메인 엔딩] 흑룡 토벌 성공! 왕국에 평화가 찾아왔습니다!';
      resultDesc.innerHTML = `
        어둠의 패왕 고대 흑룡을 물리치고 메인 스토리를 완수했습니다! 🏆<br>
        <strong style="color:#f1c40f;">★ 전설 방어구 [흑룡의 날개]를 획득하여 장착했습니다! ★</strong><br><br>
        <span style="color:#3498db; font-weight:bold;">⚡ 이제 남쪽 포탈을 통해 [올림포스]로 올라가 12신·가이아·골드 드래곤에게 도전해 진짜 엔딩을 맞이하세요!</span>
      `;
    } else if (this.enemy.sprite === 'zeus' || bossKey === 'boss_zeus') {
      Player.addItem('wand_lightning', 1);
      resultTitle.innerText = '⚡ 제우스 격파! 마법무기 [번개] 획득!';
      resultDesc.innerHTML = `
        올림포스 12신 중 최강자 [번개의 신 제우스]를 쓰러뜨렸습니다!<br>
        <strong style="color:#00ffff;">⚡ 보상: 마법무기 [번개]를 가방에 획득했습니다!</strong><br>
        획득 경험치: <strong>+${this.enemy.exp.toLocaleString()} EXP</strong> / 골드: <strong>+${this.enemy.gold.toLocaleString()} G</strong><br><br>
        <span style="color:#2ecc71;">이제 올림포스 남쪽의 [대지의 어머니 가이아 (Lv.300)]에게 도전하세요!</span>
      `;
    } else if (isGaia) {
      Player.addItem('sword_chronos', 1);
      resultTitle.innerText = '🌍 가이아 격파! [크로노스] & Lv.1,000 한계 돌파!';
      resultDesc.innerHTML = `
        태초의 여신 가이아를 물리쳤습니다!<br>
        <strong style="color:#f1c40f;">⏳ 물리무기 [크로노스]를 가방에 획득했습니다!</strong><br>
        <strong style="color:#2ecc71;">✨ 막대한 경험치를 얻어 ${levelsGained}레벨 상승! (현재 Lv.${Player.level})</strong><br>
        <strong style="color:#3498db;">🔓 최대 레벨 제한이 1,000레벨로 확장되고, 능력치 창에 [+1000] 스탯 버튼이 해금되었습니다!</strong><br><br>
        올림포스 남쪽 포탈 너머 [창조신의 둥지]에서 최후의 보스 <strong>골드 드래곤 (Lv.500)</strong>을 만나보세요!
      `;
    } else if (this.enemy.sprite === 'gold_dragon' || bossKey === 'boss_gold_dragon') {
      Player.addItem('wings_gold_dragon', 1);
      resultTitle.innerText = '🐉 창조신 골드 드래곤 격파! [골드드래곤의 날개] 획득!';
      resultDesc.innerHTML = `
        전설의 창조신 골드 드래곤(Lv.500)을 쓰러뜨렸습니다!! 🏆<br>
        <strong style="color:#f1c40f;">🪽 [골드드래곤의 날개]가 가방에 들어왔습니다!</strong><br><br>
        <span style="color:#2ecc71; font-weight:bold;">👉 상단 [🎒 가방]에서 [골드드래곤의 날개]를 장착하면 진짜 엔딩을 달성하고 스피드런 순위표에 이름이 기록됩니다!</span>
      `;
    } else {
      resultTitle.innerText = '🎉 전투 승리!';
      resultDesc.innerHTML = `
        [${this.enemy.name}]을(를) 물리쳤습니다!<br>
        획득 경험치: <strong>+${this.enemy.exp.toLocaleString()} EXP</strong><br>
        획득 골드: <strong>+${this.enemy.gold.toLocaleString()} G</strong>
        ${levelsGained > 0 ? `<br><span style="color:#2ecc71; font-weight:bold;">✨ 레벨이 ${levelsGained} 상승하여 스탯 포인트가 지급되었습니다!</span>` : ''}
      `;
    }

    resultOverlay.classList.add('active');
    Game.autoSave();
  },

  handleDefeat(reason) {
    Render.clearFX();
    const resultOverlay = document.getElementById('battle-result-overlay');
    const resultTitle = document.getElementById('battle-result-title');
    const resultDesc = document.getElementById('battle-result-desc');

    if (Player.isHardcore) {
      this.pendingHardcoreDeath = true;
      resultTitle.innerText = '💀 레전드 하드코어 사망... (캐릭터 초기화)';
      resultTitle.style.color = '#ff4757';
      resultDesc.innerHTML = `
        ${reason === 'starve' ? '배고픔이 0이 되어 기력이 다했습니다...' : '강력한 적의 공격에 쓰러졌습니다...'}<br>
        <strong style="color:#ff6b81;">레전드 하드코어 규칙에 따라 모든 캐릭터 정보가 초기화됩니다!</strong>
      `;
      this.isAdvancementTrial = false;
      this.advancementPayload = null;
      resultOverlay.classList.add('active');
      return;
    }

    resultTitle.innerText = '💀 패배...';
    resultTitle.style.color = '#e74c3c';
    resultDesc.innerHTML = `
      눈앞이 캄캄해졌습니다...<br>
      마을 여관에서 안나의 간호를 받아 다시 깨어납니다.<br>
      (소지금의 10%를 잃었습니다)
    `;

    Player.gold = Math.floor(Player.gold * 0.9);
    Player.hp = Player.maxHp;
    Player.mp = Player.maxMp;
    Player.x = 11;
    Player.y = 4;
    Maps.current = 'town';

    this.isAdvancementTrial = false;
    this.advancementPayload = null;

    resultOverlay.classList.add('active');
  },

  endBattle() {
    Render.clearFX();
    document.getElementById('battle-result-overlay').classList.remove('active');
    document.getElementById('battle-ui').classList.remove('active');
    document.getElementById('top-bar').style.display = 'flex';
    this.active = false;
    this.setButtonsDisabled(false);

    if (this.pendingHardcoreDeath) {
      this.pendingHardcoreDeath = false;
      Game.performFullReset(true);
      return;
    }

    Sound.playBGM(Maps[Maps.current].bgm);
    Game.updateHud();
  }
};
