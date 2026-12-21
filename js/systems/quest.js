const Quest = {
  minimized: false,

  toggleMinimize() {
    this.minimized = !this.minimized;
    const body = document.getElementById('quest-hud-body');
    if (body) body.style.display = this.minimized ? 'none' : 'block';
  },

  recordKill(enemyKey) {
    if (!enemyKey) return;
    Player.totalKills = (Player.totalKills || 0) + 1;
    if (!Player.killsByKey) Player.killsByKey = {};
    Player.killsByKey[enemyKey] = (Player.killsByKey[enemyKey] || 0) + 1;
    if (DB.monsters[enemyKey] && DB.monsters[enemyKey].boss) {
      if (!Player.defeatedBosses.includes(enemyKey)) {
        Player.defeatedBosses.push(enemyKey);
      }
    }
    this.updateHud();
  },

  getActiveQuest() {
    const hasBoss = key => Player.defeatedBosses.includes(key);
    const olympianKeys = [
      'god_hestia', 'god_demeter', 'god_hermes', 'god_artemis',
      'god_apollo', 'god_hephaestus', 'god_aphrodite', 'god_ares',
      'god_athena', 'god_hera', 'god_poseidon', 'boss_zeus'
    ];
    const clearedOlympians = olympianKeys.filter(hasBoss).length;

    // 1차 전직 전: 반자동 튜토리얼 (초보자도 쉽게 스탯·전투 이해)
    if (Player.jobTier < 1) {
      if (!Player.elderGoldClaimed) {
        return {
          badge: '📘 튜토리얼 1/5',
          title: '장로 에드워드와 대화하기',
          desc: 'WASD/방향키로 위로 이동해 보라색 옷의 [장로 에드워드] 앞에서 [Space] 또는 [Enter]를 누르세요.',
          progress: '진행: 0 / 1'
        };
      }
      if ((Player.totalKills || 0) < 3) {
        const k = Math.min(3, Player.totalKills || 0);
        return {
          badge: '📘 튜토리얼 2/5',
          title: '속삭이는 숲에서 몬스터 3마리 사냥하기',
          desc: '마을 아래쪽 노란 포탈을 밟아 [속삭이는 숲]으로 이동한 뒤, 슬라임·고블린 등을 3번 쓰러뜨리세요.',
          progress: `처치 수: ${k} / 3`
        };
      }
      if ((Player.statAllocatedCount || 0) < 1) {
        return {
          badge: '📘 튜토리얼 3/5',
          title: '능력치(스탯) 직접 올려보기',
          desc: '상단 [📊 능력치] 버튼을 눌러 STR(물리)/INT(마법)/VIT(체력·방어)/DEX(치명·회피) 중 원하는 스탯을 1회 이상 올리세요.',
          progress: `스탯 분배: ${Math.min(1, Player.statAllocatedCount || 0)} / 1`
        };
      }
      if (!Player.boughtAnyItem) {
        return {
          badge: '📘 튜토리얼 4/5',
          title: '상점에서 장비 또는 물약 구매하기',
          desc: '마을 [상인 로렌스]에게 말을 걸어 돌 검/대마법완드/갑옷/물약 중 1개를 구매해 보세요.',
          progress: '구매 횟수: 0 / 1'
        };
      }
      return {
        badge: '📘 튜토리얼 5/5',
        title: 'Lv.10 달성 후 1차 전직하기',
        desc: '숲에서 사냥해 Lv.10을 달성한 뒤, 원하는 직업의 전직관(마을: 검사·마법사 / 숲: 도적 / 동굴: 전사 등)에게 [Space]로 전직하세요!',
        progress: `현재 레벨: Lv.${Player.level} / 10`
      };
    }

    // 1차 전직 이후: 왼쪽 위 상시 퀘스트 안내 (무엇을, 어떻게, 몇 번!)
    if (!hasBoss('boss_king_slime')) {
      return {
        badge: '📜 퀘스트 1',
        title: '거대 킹 슬라임 1회 토벌',
        desc: '[속삭이는 숲] 남쪽 중앙(아래쪽)에 있는 [거대 킹 슬라임]에게 다가가 전투해 1번 쓰러뜨리세요.',
        progress: '토벌: 0 / 1'
      };
    }
    if (Player.jobTier < 2) {
      return {
        badge: '📜 퀘스트 2',
        title: 'Lv.20 달성 및 2차 전직 시험 1회 통과',
        desc: '[버려진 바위 동굴](숲 오른쪽 포탈)에서 Lv.20과 5,000G를 모은 뒤 내 직업 전직관에게 2차 전직 시험(1회)을 치르세요.',
        progress: `Lv.${Player.level}/20 · 전직: ${Player.jobTier}/2차`
      };
    }
    if (!hasBoss('boss_troll')) {
      return {
        badge: '📜 퀘스트 3',
        title: '동굴 트롤 족장 1회 토벌',
        desc: '[버려진 바위 동굴] 아래쪽에 있는 보스 [동굴 트롤 족장]을 1번 격파하세요.',
        progress: '토벌: 0 / 1'
      };
    }
    if (!hasBoss('boss_lich')) {
      return {
        badge: '📜 퀘스트 4',
        title: '심연의 네크로맨서 리치 1회 토벌',
        desc: '[망령의 안개 늪지](동굴 아래쪽 포탈)에서 사냥하며 아래쪽 보스 [심연의 리치]를 1번 처치하세요.',
        progress: '토벌: 0 / 1'
      };
    }
    if (Player.jobTier < 3) {
      return {
        badge: '📜 퀘스트 5',
        title: 'Lv.50 달성 및 3차 전직 시험 1회 통과',
        desc: '[얼어붙은 만년설원](늪지 왼쪽 포탈)에서 Lv.50과 35,000G를 모아 내 직업 전직관에게 3차 전직(1회)을 완료하세요.',
        progress: `Lv.${Player.level}/50 · 전직: ${Player.jobTier}/3차`
      };
    }
    const wyrmBalrog = (hasBoss('boss_frost_wyrm') ? 1 : 0) + (hasBoss('boss_balrog') ? 1 : 0);
    if (wyrmBalrog < 2) {
      return {
        badge: '📜 퀘스트 6',
        title: '만년설원 [빙룡] & 화산 심연 [염제 발록] 토벌',
        desc: `설원의 [빙룡 프로스트 웜]과 화산의 [염제 발록]을 각각 1번씩 처치하세요. (빙룡 ${hasBoss('boss_frost_wyrm') ? '✅' : '⬜'} / 발록 ${hasBoss('boss_balrog') ? '✅' : '⬜'})`,
        progress: `보스 처치: ${wyrmBalrog} / 2`
      };
    }
    if (!Player.hasEndgameGear()) {
      return {
        badge: '📜 퀘스트 7',
        title: '최강 상점 장비 1개 이상 구매하기',
        desc: '마을 [상인 로렌스]에게 [네더라이트 검], [네더라이트 갑옷], [절대자의 완드] 중 1개 이상을 구매하세요.',
        progress: '보유: 0 / 1'
      };
    }
    if (Player.jobTier < 4) {
      return {
        badge: '📜 퀘스트 8',
        title: 'Lv.100 달성 및 4차 최종전직 1회 달성',
        desc: '[어둠의 성채 사냥터](숲 아래쪽 포탈)에서 Lv.100과 150,000G를 모아 전직관에서 4차 전직 시험을 1회 통과하세요.',
        progress: `Lv.${Player.level}/100 · 전직: ${Player.jobTier}/4차`
      };
    }
    if (!hasBoss('boss_dragon')) {
      return {
        badge: '📜 퀘스트 9 (메인 엔딩)',
        title: '흑룡의 둥지 [고대 흑룡] 1회 토벌',
        desc: '[어둠의 성채] 남쪽 포탈로 [흑룡의 둥지]에 들어가 [고대 흑룡]을 1번 물리치세요.',
        progress: '토벌: 0 / 1'
      };
    }
    if (clearedOlympians < 12) {
      return {
        badge: '📜 퀘스트 10',
        title: '올림포스의 12신 모두 격파하기',
        desc: '[흑룡의 둥지] 남쪽 포탈 [올림포스]에서 12신을 1번씩 모두 쓰러뜨리세요! (제우스는 흑마법사·흑기사만 공격 가능)',
        progress: `12신 격파: ${clearedOlympians} / 12`
      };
    }
    if (!Player.gaiaDefeated && !hasBoss('boss_gaia')) {
      return {
        badge: '📜 퀘스트 11',
        title: '대지의 어머니 가이아 1회 토벌',
        desc: '[올림포스] 아래쪽의 [가이아 (Lv.300)]를 1번 쓰러뜨려 크로노스, Lv.1,000 한계돌파, +1000 스탯 버튼을 해금하세요!',
        progress: '토벌: 0 / 1'
      };
    }
    if (!Player.speedrunCleared) {
      return {
        badge: '📜 최종 퀘스트 (진짜 엔딩)',
        title: '골드 드래곤 1회 토벌 & 날개 장착하기',
        desc: '[창조신의 둥지](올림포스 남쪽 포탈)에서 [골드 드래곤(Lv.500)]을 1번 처치한 뒤, 가방에서 [골드드래곤의 날개]를 장착하세요!',
        progress: `보스 ${hasBoss('boss_gold_dragon') ? '1' : '0'}/1 · 날개 장착 ${Player.wings && Player.wings.id === 'wings_gold_dragon' ? '1' : '0'}/1`
      };
    }
    return {
      badge: '🏆 모든 퀘스트 완료',
      title: '갓 오브 클래식 완전 정복!',
      desc: '모든 튜토리얼과 퀘스트를 완수했습니다! 순위표에서 스피드런 기록을 확인해 보세요.',
      progress: '달성 완료 ✅'
    };
  },

  maybeShowStatTutorial() {
    if (Player.mode !== 'normal') return;
    if (Player.jobTier >= 1 || Player.tutorialFlags.statModalShown) return;
    Player.tutorialFlags.statModalShown = true;
    const titleEl = document.getElementById('tutorial-modal-title');
    const bodyEl = document.getElementById('tutorial-modal-body');
    const modal = document.getElementById('tutorial-overlay');
    if (!titleEl || !bodyEl || !modal) return;
    titleEl.innerText = '📘 반자동 튜토리얼: 스탯(능력치) 안내';
    bodyEl.innerHTML = `
      <p style="margin-bottom:8px;">레벨 업할 때마다 <strong>스탯 포인트 +4</strong>를 받습니다. 내 직업에 맞게 올려보세요!</p>
      <ul style="list-style:none; line-height:1.65;">
        <li>⚔️ <strong style="color:#e74c3c;">STR (공격/근력):</strong> 검사·전사·도적·탱커 기사·흑기사의 물리 공격력을 올립니다.</li>
        <li>🔮 <strong style="color:#9b59b6;">INT (마력):</strong> 마법사·흑마법사·힐러의 마법 피해와 회복량을 올립니다.</li>
        <li>🛡️ <strong style="color:#2ecc71;">VIT (체력):</strong> 최대 HP와 방어력을 올려 생존력을 높입니다.</li>
        <li>⚡ <strong style="color:#3498db;">DEX (민첩):</strong> 치명타 확률, 회피율, 치명타 피해를 올려줍니다.</li>
      </ul>
      <p style="margin-top:8px; color:#f1c40f;">💡 아래 버튼으로 포인트를 1회 이상 분배해 보면 다음 튜토리얼로 넘어갑니다!</p>
    `;
    modal.classList.add('active');
  },

  showStartTutorialPopup() {
    if (Player.mode !== 'normal') return;
    const titleEl = document.getElementById('tutorial-modal-title');
    const bodyEl = document.getElementById('tutorial-modal-body');
    const modal = document.getElementById('tutorial-overlay');
    if (!titleEl || !bodyEl || !modal) return;
    titleEl.innerText = '📘 갓 오브 클래식: 초보자 반자동 튜토리얼';
    bodyEl.innerHTML = `
      <p style="margin-bottom:8px;">처음 오셨군요! 어렵지 않도록 <strong>왼쪽 위 안내</strong>가 매 단계 해야 할 일을 알려줍니다.</p>
      <ul style="list-style:none; line-height:1.65;">
        <li>🎮 <strong>이동:</strong> 방향키 또는 W, A, S, D</li>
        <li>💬 <strong>대화/전투 시작:</strong> NPC·보스 앞에서 [Space] 또는 [Enter] (또는 부딪히기)</li>
        <li>🗺️ <strong>길 찾기:</strong> 상단 [🗺️ 지도]에서 전체 월드맵과 현재 위치 지도를 볼 수 있어요!</li>
        <li>⏱️ <strong>스피드런:</strong> 골드드래곤의 날개를 장착하면 순위표에 이름이 기록됩니다.</li>
      </ul>
    `;
    modal.classList.add('active');
  },

  closeTutorialModal() {
    const modal = document.getElementById('tutorial-overlay');
    if (modal) modal.classList.remove('active');
  },

  updateHud() {
    const hud = document.getElementById('quest-hud');
    if (!hud) return;

    if (Game.inTitleScreen || Player.mode === 'hardcore') {
      hud.style.display = 'none';
      return;
    }

    hud.style.display = 'block';
    const q = this.getActiveQuest();
    document.getElementById('quest-hud-badge').innerText = q.badge;
    document.getElementById('quest-hud-title').innerText = q.title;
    document.getElementById('quest-hud-desc').innerText = q.desc;
    document.getElementById('quest-hud-progress').innerText = q.progress;
  }
};
