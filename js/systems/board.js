const Board = {
  recordBossKill(bossKey) {
    if (!bossKey) return;
    if (!Player.defeatedBosses.includes(bossKey)) {
      Player.defeatedBosses.push(bossKey);
    }
  },

  getTodos() {
    const hasBoss = key => Player.defeatedBosses.includes(key);
    const hasEndgame = Player.hasEndgameGear();
    const isZeusHunter = ['흑기사', '흑마법사'].includes(Player.job) || Player.isGod;
    const olympianKeys = [
      'god_hestia', 'god_demeter', 'god_hermes', 'god_artemis',
      'god_apollo', 'god_hephaestus', 'god_aphrodite', 'god_ares',
      'god_athena', 'god_hera', 'god_poseidon', 'boss_zeus'
    ];
    const clearedOlympians = olympianKeys.filter(hasBoss).length;

    return [
      {
        title: '1. 사냥과 장비 강화 (마을 · 속삭이는 숲)',
        desc: '속삭이는 숲에서 몬스터를 사냥해 레벨과 골드를 모으고, 상인 로렌스에게서 돌/철/금/다이아몬드/네더라이트 장비 또는 완드를 구매하세요.',
        done: Player.level >= 10
      },
      {
        title: '2. 1차 전직 달성하기 (Lv.10 이상)',
        desc: '마을(검사·전사·마법사), 숲(도적), 동굴(전사), 늪지(흑마법사·흑기사), 설원(탱커 기사), 화산(힐러), 어둠의 성채(흑기사)의 전직관을 찾아가 전직하세요.',
        done: Player.jobTier >= 1
      },
      {
        title: '3. 2차 & 3차 전직 시험 돌파 (Lv.20 / Lv.50)',
        desc: '더 강한 스킬을 위해 20레벨 2차 전직과 50레벨 3차 전직 시험관을 격파하세요.',
        done: Player.jobTier >= 3
      },
      {
        title: '4. 각 대륙 보스 토벌하기',
        desc: `거대 킹 슬라임(${hasBoss('boss_king_slime') ? '✅' : '⬜'}) · 동굴 트롤 족장(${hasBoss('boss_troll') ? '✅' : '⬜'}) · 심연의 리치(${hasBoss('boss_lich') ? '✅' : '⬜'}) · 빙룡(${hasBoss('boss_frost_wyrm') ? '✅' : '⬜'}) · 염제 발록(${hasBoss('boss_balrog') ? '✅' : '⬜'})`,
        done: ['boss_king_slime', 'boss_troll', 'boss_lich', 'boss_frost_wyrm', 'boss_balrog'].every(hasBoss)
      },
      {
        title: '5. 최강 장비 준비 (네더라이트 검·갑옷 또는 절대자의 완드)',
        desc: '상점에서 [네더라이트 검], [네더라이트 갑옷], [절대자의 완드] 중 1개 이상을 보유해야 4차 전직과 고대 흑룡 토벌이 가능합니다.',
        done: hasEndgame
      },
      {
        title: '6. 4차 최종전직 달성하기 (Lv.100 + 4차 전직 보스)',
        desc: '100레벨과 최강 장비를 갖춘 상태로 전직관의 4차 전직 시험 보스(Lv.100)를 격파하세요.',
        done: Player.jobTier >= 4
      },
      {
        title: '7. 흑룡의 둥지 [고대 흑룡 (Lv.100)] 토벌 — 메인 엔딩',
        desc: '어둠의 성채 남쪽 [흑룡의 둥지]에서 고대 흑룡을 처치하면 [흑룡의 날개]를 얻고 메인 엔딩을 달성합니다.',
        done: hasBoss('boss_dragon')
      },
      {
        title: `8. 올림포스의 12신 격파 (Lv.150~200) (${clearedOlympians}/12)`,
        desc: `올림포스에 자리한 12명의 신을 모두 격파하세요! 최강자 제우스는 마법무기 [번개]를 드랍합니다. (제우스는 흑마법사·흑기사만 공격 가능: ${isZeusHunter ? '도전 가능 ✅' : '전직 필요'})`,
        done: clearedOlympians === 12
      },
      {
        title: '9. 올림포스 [대지의 어머니 가이아 (Lv.300)] 격파',
        desc: '가이아를 처치하면 물리무기 [크로노스]와 엄청난 경험치(50레벨 이상 상승)를 얻고, 최대 레벨 1,000 및 스탯 +1000 버튼이 해금됩니다.',
        done: Player.gaiaDefeated || hasBoss('boss_gaia')
      },
      {
        title: '10. 창조신의 둥지 [골드 드래곤 (Lv.500)] & 날개 장착 — 진짜 엔딩',
        desc: '골드 드래곤을 물리치고 [골드드래곤의 날개]를 가방에서 장착하면 신으로 각성하여 어드민 콘솔을 획득하고 진짜 엔딩에 도달합니다.',
        done: Player.isGod && hasBoss('boss_gold_dragon')
      }
    ];
  }
};
