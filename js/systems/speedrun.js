const Speedrun = {
  LB_KEY: 'GOD_OF_CLASSIC_SPEEDRUN_V1',
  running: false,
  lastTickAt: null,

  start() {
    this.running = true;
    this.lastTickAt = performance.now();
  },

  pause() {
    this.tick();
    this.running = false;
    this.lastTickAt = null;
  },

  reset() {
    Player.speedrunMs = 0;
    Player.speedrunCleared = false;
    this.running = false;
    this.lastTickAt = null;
    this.updateTimerHud();
  },

  tick() {
    if (!this.running || Game.inTitleScreen) return;
    const now = performance.now();
    if (this.lastTickAt !== null && !Player.speedrunCleared) {
      Player.speedrunMs += Math.max(0, now - this.lastTickAt);
    }
    this.lastTickAt = now;
    this.updateTimerHud();
  },

  formatTime(ms) {
    const totalSec = Math.floor(ms / 1000);
    const tenth = Math.floor((ms % 1000) / 100);
    const hours = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = n => String(n).padStart(2, '0');
    if (hours > 0) {
      return `${hours}:${pad(mins)}:${pad(secs)}.${tenth}`;
    }
    return `${pad(mins)}:${pad(secs)}.${tenth}`;
  },

  updateTimerHud() {
    const el = document.getElementById('pill-timer');
    if (el) {
      el.innerText = `⏱️ ${this.formatTime(Player.speedrunMs || 0)}${Player.speedrunCleared ? ' ✅' : ''}`;
    }
  },

  getRecords() {
    try {
      const raw = localStorage.getItem(this.LB_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  },

  recordClear() {
    this.tick();
    if (Player.speedrunCleared) return false;
    Player.speedrunCleared = true;
    const finalMs = Math.max(100, Math.floor(Player.speedrunMs));

    const records = this.getRecords();
    const today = new Date().toISOString().slice(0, 10);
    records.push({
      name: Player.name || '아르스',
      mode: Player.mode === 'hardcore' ? '하드코어' : '일반',
      job: Player.jobDisplayName,
      ms: finalMs,
      date: today
    });
    records.sort((a, b) => a.ms - b.ms);
    const topRecords = records.slice(0, 20);
    try {
      localStorage.setItem(this.LB_KEY, JSON.stringify(topRecords));
    } catch (e) {}

    this.updateTimerHud();
    return finalMs;
  },

  openLeaderboard() {
    const overlay = document.getElementById('leaderboard-overlay');
    const content = document.getElementById('leaderboard-content');
    if (!overlay || !content) return;

    const records = this.getRecords();
    if (records.length === 0) {
      content.innerHTML = `
        <div style="text-align:center; padding:40px 20px; color:#94a3b8; background:#121829; border-radius:10px; border:1px solid #2b395e;">
          아직 스피드런 완주 기록이 없습니다.<br>
          [골드드래곤의 날개]를 가장 먼저 장착해 1위를 차지해 보세요!
        </div>
      `;
    } else {
      content.innerHTML = `
        <table class="lb-table">
          <thead>
            <tr>
              <th>순위</th>
              <th>이름</th>
              <th>모드</th>
              <th>직업</th>
              <th>기록</th>
              <th>날짜</th>
            </tr>
          </thead>
          <tbody>
            ${records.map((r, idx) => `
              <tr>
                <td><strong>${idx === 0 ? '🥇 1' : idx === 1 ? '🥈 2' : idx === 2 ? '🥉 3' : idx + 1}</strong></td>
                <td style="color:#f1c40f; font-weight:bold;">${this.escapeHtml(r.name)}</td>
                <td>${r.mode === '하드코어' ? '<span style="color:#ff4757; font-weight:bold;">하드코어</span>' : '일반'}</td>
                <td>${this.escapeHtml(r.job)}</td>
                <td style="color:#2ecc71; font-weight:bold;">${this.formatTime(r.ms)}</td>
                <td style="color:#94a3b8;">${this.escapeHtml(r.date)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }
    overlay.classList.add('active');
    if (!Game.inTitleScreen) Game.overlayActive = true;
  },

  closeLeaderboard() {
    const overlay = document.getElementById('leaderboard-overlay');
    if (overlay) overlay.classList.remove('active');
    if (!Game.inTitleScreen) Game.overlayActive = false;
  },

  escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, s => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[s]));
  }
};
