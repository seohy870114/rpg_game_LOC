const OLYMPIAN_THEMES = {
  god_hestia: { robe: '#e67e22', trim: '#f1c40f', aura: '#ff6b35', hair: '#d35400', weapon: 'torch', symbol: '🔥' },
  god_demeter: { robe: '#27ae60', trim: '#f1c40f', aura: '#a3cb38', hair: '#8d5524', weapon: 'sickle', symbol: '🌾' },
  god_hermes: { robe: '#00a8ff', trim: '#f5f6fa', aura: '#74b9ff', hair: '#f39c12', weapon: 'caduceus', symbol: '🪽' },
  god_artemis: { robe: '#2c3e50', trim: '#dfe6e9', aura: '#a29bfe', hair: '#dfe6e9', weapon: 'bow', symbol: '🌙' },
  god_apollo: { robe: '#f39c12', trim: '#fff2aa', aura: '#ffeaa7', hair: '#f1c40f', weapon: 'sunbow', symbol: '☀️' },
  god_hephaestus: { robe: '#8e1a1a', trim: '#e67e22', aura: '#ff4757', hair: '#2d3436', weapon: 'hammer', symbol: '🔨' },
  god_aphrodite: { robe: '#e84393', trim: '#ffeaa7', aura: '#ff9ff3', hair: '#ff6b81', weapon: 'scepter', symbol: '💖' },
  god_ares: { robe: '#c0392b', trim: '#2d3436', aura: '#ff3838', hair: '#1e272e', weapon: 'spear_shield', symbol: '⚔️' },
  god_athena: { robe: '#2980b9', trim: '#f1c40f', aura: '#00d2d3', hair: '#3b3b98', weapon: 'aegis', symbol: '🦉' },
  god_hera: { robe: '#8e44ad', trim: '#f1c40f', aura: '#e056fd', hair: '#1e272e', weapon: 'crown_staff', symbol: '👑' },
  god_poseidon: { robe: '#0984e3', trim: '#00d2d3', aura: '#00cec9', hair: '#00a8ff', weapon: 'trident', symbol: '🔱' }
};

const Render = {
  canvas: null,
  ctx: null,
  tileSize: 50,
  animFrame: 0,
  floatingTexts: [],
  particles: [],
  skillEffects: [],

  init() {
    this.canvas = document.getElementById('gameCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    setInterval(() => this.animFrame++, 200);
  },

  clearFX() {
    this.floatingTexts = [];
    this.particles = [];
    this.skillEffects = [];
  },

  fillEllipse(cx, cy, rx, ry) {
    const ctx = this.ctx;
    ctx.beginPath();
    if (ctx.ellipse) {
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    } else {
      ctx.arc(cx, cy, (rx + ry) / 2, 0, Math.PI * 2);
    }
    ctx.fill();
  },

  addFloatingText(text, x, y, color, isCrit) {
    this.floatingTexts.push({
      text,
      x,
      y,
      color: color || '#fff',
      isCrit: !!isCrit,
      alpha: 1.0,
      vy: isCrit ? -2.2 : -1.4,
      life: 45
    });
  },

  addParticle(x, y, color, vx, vy, size) {
    this.particles.push({
      x,
      y,
      color,
      vx: vx || (Math.random() - 0.5) * 4,
      vy: vy || (Math.random() - 0.5) * 4,
      size: size || 4,
      alpha: 1.0,
      life: 30
    });
  },

  playSkillEffect(vfxKey, fromX, fromY, toX, toY) {
    const spec = SKILL_VFX_MAP[vfxKey] || SKILL_VFX_MAP.slash;
    this.skillEffects.push({
      spec,
      fromX,
      fromY,
      toX,
      toY,
      frame: 0,
      duration: spec.duration || 36,
      seed: Math.random() * 100
    });
    if (spec.flash) this.triggerFlash();
    return spec.duration || 36;
  },

  triggerShake() {
    const container = document.getElementById('game-container');
    container.classList.remove('screen-shake');
    void container.offsetWidth;
    container.classList.add('screen-shake');
  },

  triggerFlash() {
    const flash = document.getElementById('flash-overlay');
    flash.style.opacity = '0.55';
    setTimeout(() => { flash.style.opacity = '0'; }, 85);
  },

  drawWorld() {
    if (!this.ctx) return;
    const map = Maps[Maps.current];
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let y = 0; y < map.height; y++) {
      for (let x = 0; x < map.width; x++) {
        this.drawTile(map.grid[y][x], x * this.tileSize, y * this.tileSize);
      }
    }

    map.portals.forEach(p => {
      this.ctx.fillStyle = `rgba(241, 196, 15, ${0.25 + Math.sin(this.animFrame * 0.4) * 0.15})`;
      this.ctx.fillRect(p.x * this.tileSize, p.y * this.tileSize, this.tileSize, this.tileSize);
      this.ctx.strokeStyle = '#f1c40f';
      this.ctx.strokeRect(p.x * this.tileSize + 2, p.y * this.tileSize + 2, this.tileSize - 4, this.tileSize - 4);
    });

    map.npcs.forEach(npc => {
      this.drawCharacter(npc.sprite, npc.x * this.tileSize, npc.y * this.tileSize, 'down', npc.name);
    });

    this.drawCharacter('hero', Player.x * this.tileSize, Player.y * this.tileSize, Player.facing, `${Player.name} (${Player.jobDisplayName})`);
  },

  drawTile(type, px, py) {
    const ctx = this.ctx;
    const ts = this.tileSize;

    switch (type) {
      case 0:
        ctx.fillStyle = '#27ae60';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#2ecc71';
        ctx.fillRect(px + 6, py + 10, 4, 3);
        ctx.fillRect(px + 28, py + 24, 4, 3);
        ctx.fillRect(px + 16, py + 38, 3, 3);
        if ((px + py) % 7 === 0) {
          ctx.fillStyle = '#f1c40f';
          ctx.fillRect(px + 36, py + 12, 3, 3);
        }
        break;
      case 1:
        ctx.fillStyle = '#636e72';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#7f8c8d';
        ctx.fillRect(px + 2, py + 2, ts - 4, ts - 4);
        ctx.fillStyle = '#95a5a6';
        ctx.fillRect(px + 4, py + 4, 18, 18);
        ctx.fillRect(px + 26, py + 4, 18, 18);
        ctx.fillRect(px + 4, py + 26, 18, 18);
        ctx.fillRect(px + 26, py + 26, 18, 18);
        ctx.strokeStyle = '#2d3436';
        ctx.strokeRect(px + 2, py + 2, ts - 4, ts - 4);
        break;
      case 2: {
        ctx.fillStyle = '#1e3799';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#0984e3';
        ctx.fillRect(px + 2, py + 2, ts - 4, ts - 4);
        const wave = (this.animFrame % 4) * 3;
        ctx.fillStyle = '#74b9ff';
        ctx.fillRect(px + 4 + wave, py + 14, 22, 3);
        ctx.fillRect(px + 20 - wave, py + 32, 20, 3);
        break;
      }
      case 3:
        ctx.fillStyle = '#27ae60';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#5d4037';
        ctx.fillRect(px + 20, py + 24, 10, 26);
        ctx.fillStyle = '#145a32';
        ctx.beginPath(); ctx.arc(px + 25, py + 22, 19, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1e8449';
        ctx.beginPath(); ctx.arc(px + 25, py + 18, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#27ae60';
        ctx.beginPath(); ctx.arc(px + 22, py + 14, 10, 0, Math.PI * 2); ctx.fill();
        break;
      case 4:
        ctx.fillStyle = '#f5f6fa';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#dcdde1';
        ctx.fillRect(px + 2, py + 36, ts - 4, 12);
        ctx.strokeStyle = '#718093';
        ctx.strokeRect(px + 2, py + 2, ts - 4, ts - 4);
        break;
      case 5:
        ctx.fillStyle = '#b71540';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#e55039';
        ctx.fillRect(px + 3, py + 3, ts - 6, 12);
        ctx.fillRect(px + 3, py + 18, ts - 6, 12);
        break;
      case 6:
        ctx.fillStyle = '#f5f6fa';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#4a235a';
        ctx.fillRect(px + 12, py + 10, 26, 40);
        ctx.fillStyle = '#f1c40f';
        ctx.fillRect(px + 30, py + 28, 4, 4);
        break;
      case 7:
        ctx.fillStyle = '#1a1226';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#2c203f';
        ctx.fillRect(px + 2, py + 2, ts - 4, ts - 4);
        ctx.fillStyle = '#3d2c56';
        ctx.fillRect(px + 5, py + 5, ts - 10, 6);
        ctx.fillRect(px + 12, py + 22, ts - 18, 4);
        ctx.strokeStyle = '#0f0a17';
        ctx.strokeRect(px + 2, py + 2, ts - 4, ts - 4);
        break;
      case 8:
        ctx.fillStyle = '#0c1017';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#232b38';
        ctx.fillRect(px + 2, py + 2, ts - 4, 14);
        ctx.fillRect(px + 2, py + 18, ts - 4, 14);
        ctx.fillRect(px + 2, py + 34, ts - 4, 14);
        ctx.fillStyle = '#3d485c';
        ctx.fillRect(px + 4, py + 4, 8, 3);
        ctx.fillRect(px + 20, py + 20, 10, 3);
        break;
      case 9:
        ctx.fillStyle = '#1e272e';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#8e44ad';
        ctx.beginPath(); ctx.arc(px + 25, py + 25, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f1c40f';
        ctx.beginPath(); ctx.arc(px + 25, py + 25, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('✨', px + 17, py + 31);
        break;
      case 10:
        ctx.fillStyle = '#13231b';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#214631';
        ctx.fillRect(px + 3, py + 3, ts - 6, ts - 6);
        ctx.fillStyle = '#2ecc71';
        ctx.fillRect(px + 8, py + 14, 8, 4);
        ctx.fillRect(px + 24, py + 30, 6, 4);
        break;
      case 11:
        ctx.fillStyle = '#dff9fb';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#c7ecee';
        ctx.fillRect(px + 3, py + 3, ts - 6, ts - 6);
        ctx.fillStyle = '#7ed6df';
        ctx.fillRect(px + 12, py + 16, 16, 3);
        ctx.fillRect(px + 22, py + 32, 12, 3);
        break;
      case 12: {
        ctx.fillStyle = '#2b0903';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#c0392b';
        ctx.fillRect(px + 2, py + 2, ts - 4, ts - 4);
        ctx.fillStyle = '#e67e22';
        const lavaP = (this.animFrame % 3) * 2;
        ctx.fillRect(px + 6 + lavaP, py + 12, 16, 8);
        ctx.fillStyle = '#f1c40f';
        ctx.fillRect(px + 10 + lavaP, py + 14, 8, 4);
        break;
      }
      case 13:
        ctx.fillStyle = '#f8f9fa';
        ctx.fillRect(px, py, ts, ts);
        ctx.strokeStyle = '#f1c40f';
        ctx.lineWidth = 2;
        ctx.strokeRect(px + 2, py + 2, ts - 4, ts - 4);
        ctx.lineWidth = 1;
        ctx.fillStyle = '#ffeaa7';
        ctx.fillRect(px + 6, py + 6, ts - 12, ts - 12);
        ctx.fillStyle = '#f39c12';
        ctx.beginPath();
        ctx.moveTo(px + 25, py + 16);
        ctx.lineTo(px + 34, py + 25);
        ctx.lineTo(px + 25, py + 34);
        ctx.lineTo(px + 16, py + 25);
        ctx.fill();
        break;
      case 14:
        ctx.fillStyle = '#f8f9fa';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#f39c12';
        ctx.fillRect(px + 10, py + 4, 30, 42);
        ctx.fillStyle = '#f1c40f';
        ctx.fillRect(px + 14, py + 8, 22, 34);
        ctx.fillStyle = '#fff';
        ctx.fillRect(px + 8, py + 2, 34, 8);
        ctx.fillRect(px + 8, py + 40, 34, 8);
        break;
      case 15:
        ctx.fillStyle = '#0c1b33';
        ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = '#1e3799';
        ctx.beginPath(); ctx.arc(px + 25, py + 25, 20, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.beginPath();
        ctx.arc(px + 18, py + 28, 12, 0, Math.PI * 2);
        ctx.arc(px + 32, py + 28, 14, 0, Math.PI * 2);
        ctx.arc(px + 25, py + 20, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f1c40f';
        ctx.fillRect(px + 8, py + 8, 2, 2);
        ctx.fillRect(px + 40, py + 12, 2, 2);
        break;
    }
  },

  drawHeroCore(ctx, cx, cy, scale, opts) {
    const armorId = opts.armorId || 'armor_leather';
    const weaponId = opts.weaponId || 'sword_wood';
    const wingsId = opts.wingsId || null;
    const hairStyle = opts.hairStyle || 'spiky';
    const hairColor = opts.hairColor || '#f39c12';
    const expression = opts.expression || 'normal';
    const isGod = !!opts.isGod;
    const job = opts.job || 'adventurer';

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const t = Date.now() / 240;

    // 1. WINGS (이중 깃/막 레이어로 고퀄리티 구현)
    if (wingsId === 'wings_dragon' || wingsId === 'wings_gold_dragon') {
      const isGoldWings = wingsId === 'wings_gold_dragon';
      const flap = Math.sin(t) * 8;
      ctx.save();
      ctx.shadowColor = isGoldWings ? '#f1c40f' : '#8e44ad';
      ctx.shadowBlur = 14;
      ctx.fillStyle = isGoldWings ? '#e67e22' : '#12001c';
      ctx.strokeStyle = isGoldWings ? '#fff2aa' : '#9b59b6';
      ctx.lineWidth = 3;

      ctx.beginPath();
      ctx.moveTo(-20, -20);
      ctx.lineTo(-152, -98 + flap);
      ctx.lineTo(-108, -28 + flap);
      ctx.lineTo(-138, 34 + flap);
      ctx.lineTo(-30, 20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(20, -20);
      ctx.lineTo(132, -98 + flap);
      ctx.lineTo(88, -28 + flap);
      ctx.lineTo(118, 34 + flap);
      ctx.lineTo(30, 20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner wing highlight feathers
      ctx.fillStyle = isGoldWings ? '#fff2aa' : '#6c3483';
      ctx.beginPath();
      ctx.moveTo(-22, -12);
      ctx.lineTo(-110, -68 + flap);
      ctx.lineTo(-82, -10 + flap);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(22, -12);
      ctx.lineTo(96, -68 + flap);
      ctx.lineTo(72, -10 + flap);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 2. LEGS & ARMORED BOOTS
    const legTheme = armorId === 'armor_netherite' ? { base: '#0d0d12', hi: '#4a3f66', boot: '#050508', trim: '#8e44ad' } :
                     armorId === 'armor_diamond' ? { base: '#008ba3', hi: '#74f0ed', boot: '#0984e3', trim: '#ffffff' } :
                     armorId === 'armor_gold' ? { base: '#b7791f', hi: '#f6e05e', boot: '#975a16', trim: '#fff2aa' } :
                     armorId === 'armor_iron' ? { base: '#4a5568', hi: '#e2e8f0', boot: '#2d3748', trim: '#cbd5e1' } :
                     armorId === 'armor_stone' ? { base: '#4a525d', hi: '#a0aec0', boot: '#2d3748', trim: '#718096' } :
                     { base: '#34495e', hi: '#5d6d7e', boot: '#1e272e', trim: '#8d5524' };

    ctx.fillStyle = legTheme.base;
    ctx.fillRect(-24, 24, 18, 38);
    ctx.fillRect(6, 24, 18, 38);
    ctx.fillStyle = legTheme.hi;
    ctx.fillRect(-21, 27, 7, 22);
    ctx.fillRect(9, 27, 7, 22);
    ctx.fillStyle = legTheme.boot;
    ctx.fillRect(-26, 49, 22, 15);
    ctx.fillRect(4, 49, 22, 15);
    ctx.fillStyle = legTheme.trim;
    ctx.fillRect(-26, 49, 22, 3);
    ctx.fillRect(4, 49, 22, 3);

    // 3. TORSO / HIGH-DETAIL ARMOR & PAULDRONS
    const armorPalette = {
      armor_netherite: { edge: '#050508', body: '#14141d', plate: '#282438', hi: '#8e44ad', gem: '#ff4757' },
      armor_diamond: { edge: '#007791', body: '#00bcd4', plate: '#4dd0e1', hi: '#e0f7fa', gem: '#ffffff' },
      armor_gold: { edge: '#b76e00', body: '#f1c40f', plate: '#f39c12', hi: '#fff9c4', gem: '#e74c3c' },
      armor_iron: { edge: '#3b4454', body: '#94a3b8', plate: '#cbd5e1', hi: '#ffffff', gem: '#3498db' },
      armor_stone: { edge: '#2f3542', body: '#636e72', plate: '#95a5a6', hi: '#dfe6e9', gem: '#f39c12' },
      armor_leather: { edge: '#3e2723', body: '#794624', plate: '#9e5e32', hi: '#d35400', gem: '#f1c40f' }
    };
    const ap = armorPalette[armorId];
    if (ap) {
      // Shoulder pauldrons
      ctx.fillStyle = ap.edge;
      ctx.fillRect(-44, -44, 18, 24);
      ctx.fillRect(26, -44, 18, 24);
      ctx.fillStyle = ap.plate;
      ctx.fillRect(-42, -42, 14, 19);
      ctx.fillRect(28, -42, 14, 19);
      ctx.fillStyle = ap.hi;
      ctx.fillRect(-40, -40, 10, 4);
      ctx.fillRect(30, -40, 10, 4);

      // Chestplate body
      ctx.fillStyle = ap.edge;
      ctx.fillRect(-35, -43, 70, 72);
      ctx.fillStyle = ap.body;
      ctx.fillRect(-31, -39, 62, 64);
      ctx.fillStyle = ap.plate;
      ctx.fillRect(-24, -32, 48, 34);

      // Specular bevel highlight & belt
      ctx.fillStyle = ap.hi;
      ctx.fillRect(-28, -36, 6, 46);
      ctx.fillStyle = ap.edge;
      ctx.fillRect(-31, 10, 62, 8);
      ctx.fillStyle = ap.gem;
      ctx.beginPath();
      ctx.ellipse(0, -14, 8, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-3, -17, 3, 3);
    } else {
      const jobColor = {
        adventurer: '#2980b9', 검사: '#3498db', '탱커 기사': '#7f8c8d',
        전사: '#c0392b', 도적: '#2c3e50', 마법사: '#9b59b6',
        흑마법사: '#4a235a', 힐러: '#f1c40f', 흑기사: '#1f1635'
      }[job] || '#2980b9';
      ctx.fillStyle = jobColor; ctx.fillRect(-32, -40, 64, 65);
      ctx.fillStyle = '#1e272e'; ctx.fillRect(-32, 15, 64, 10);
    }

    // 4. HEAD & 12 HAIR STYLES
    ctx.fillStyle = hairColor;
    if (hairStyle === 'long') ctx.fillRect(-30, -74, 60, 52);
    else if (hairStyle === 'ponytail') ctx.fillRect(-36, -64, 14, 42);
    else if (hairStyle === 'bob') ctx.fillRect(-29, -74, 58, 38);
    else if (hairStyle === 'twintails') {
      ctx.fillRect(-40, -68, 14, 52);
      ctx.fillRect(26, -68, 14, 52);
    } else if (hairStyle === 'braid') {
      ctx.fillRect(-34, -64, 10, 14);
      ctx.fillRect(-36, -48, 10, 14);
      ctx.fillRect(-34, -32, 10, 16);
    }

    // Face with chin shading
    ctx.fillStyle = '#e6c280';
    ctx.fillRect(-23, -71, 46, 36);
    ctx.fillStyle = '#ffeaa7';
    ctx.fillRect(-22, -70, 44, 33);

    ctx.fillStyle = hairColor;
    if (hairStyle === 'spiky') {
      ctx.fillRect(-26, -82, 52, 18);
      ctx.beginPath();
      ctx.moveTo(-26, -80); ctx.lineTo(-16, -96); ctx.lineTo(-6, -80);
      ctx.lineTo(2, -98); ctx.lineTo(10, -80);
      ctx.lineTo(20, -94); ctx.lineTo(26, -80);
      ctx.fill();
    } else if (hairStyle === 'long') {
      ctx.fillRect(-27, -84, 54, 18);
      ctx.fillRect(-28, -72, 8, 36);
      ctx.fillRect(20, -72, 8, 36);
    } else if (hairStyle === 'bob') {
      ctx.fillRect(-27, -84, 54, 18);
      ctx.fillRect(-27, -72, 7, 26);
      ctx.fillRect(20, -72, 7, 26);
    } else if (hairStyle === 'ponytail') {
      ctx.fillRect(-26, -83, 52, 16);
      ctx.fillStyle = '#e74c3c';
      ctx.fillRect(-30, -68, 6, 8);
    } else if (hairStyle === 'wolf') {
      ctx.fillRect(-27, -84, 54, 19);
      ctx.beginPath();
      ctx.moveTo(-26, -66); ctx.lineTo(-34, -44); ctx.lineTo(-20, -52);
      ctx.moveTo(26, -66); ctx.lineTo(34, -44); ctx.lineTo(20, -52);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-12, -66); ctx.lineTo(-4, -56); ctx.lineTo(4, -66);
      ctx.moveTo(6, -66); ctx.lineTo(14, -56); ctx.lineTo(20, -66);
      ctx.fill();
    } else if (hairStyle === 'slick') {
      ctx.fillRect(-24, -86, 48, 16);
      ctx.fillRect(-24, -76, 48, 6);
    } else if (hairStyle === 'twintails') {
      ctx.fillRect(-27, -83, 54, 17);
      ctx.fillStyle = '#e74c3c';
      ctx.fillRect(-31, -72, 6, 7);
      ctx.fillRect(25, -72, 6, 7);
    } else if (hairStyle === 'mohawk') {
      ctx.fillRect(-10, -100, 20, 32);
      ctx.fillRect(-24, -74, 48, 6);
    } else if (hairStyle === 'curly') {
      ctx.beginPath();
      [-18, -6, 6, 18].forEach(hx => { ctx.arc(hx, -78, 12, 0, Math.PI * 2); });
      ctx.arc(-24, -64, 9, 0, Math.PI * 2);
      ctx.arc(24, -64, 9, 0, Math.PI * 2);
      ctx.fill();
    } else if (hairStyle === 'dandy') {
      ctx.fillRect(-26, -84, 52, 20);
      ctx.beginPath(); ctx.moveTo(-26, -66); ctx.lineTo(-8, -57); ctx.lineTo(26, -66); ctx.fill();
    } else if (hairStyle === 'braid') {
      ctx.fillRect(-26, -83, 52, 16);
      ctx.fillStyle = '#f1c40f';
      ctx.fillRect(-35, -20, 8, 5);
    } else if (hairStyle === 'bun') {
      ctx.fillRect(-25, -82, 50, 14);
      ctx.beginPath(); ctx.arc(0, -90, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f1c40f';
      ctx.fillRect(-14, -88, 28, 3);
    }

    // 5. FACIAL EXPRESSION
    ctx.fillStyle = '#2d3436';
    if (expression === 'happy') {
      ctx.lineWidth = 3; ctx.strokeStyle = '#2d3436';
      ctx.beginPath(); ctx.arc(-10, -53, 5, Math.PI, 0); ctx.stroke();
      ctx.beginPath(); ctx.arc(10, -53, 5, Math.PI, 0); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -44, 6, 0, Math.PI); ctx.stroke();
      ctx.fillStyle = 'rgba(255, 118, 117, 0.55)';
      ctx.fillRect(-17, -49, 6, 4); ctx.fillRect(11, -49, 6, 4);
      ctx.lineWidth = 1;
    } else if (expression === 'fierce') {
      ctx.fillRect(-14, -56, 7, 7); ctx.fillRect(7, -56, 7, 7);
      ctx.fillStyle = '#fff'; ctx.fillRect(-11, -55, 2, 2); ctx.fillRect(10, -55, 2, 2);
      ctx.strokeStyle = '#2d3436'; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-16, -62); ctx.lineTo(-5, -58);
      ctx.moveTo(16, -62); ctx.lineTo(5, -58);
      ctx.moveTo(-6, -42); ctx.lineTo(6, -42);
      ctx.stroke(); ctx.lineWidth = 1;
    } else if (expression === 'cool') {
      ctx.fillStyle = '#1e272e';
      ctx.fillRect(-18, -58, 14, 8); ctx.fillRect(4, -58, 14, 8); ctx.fillRect(-4, -56, 8, 3);
      ctx.fillStyle = '#74b9ff'; ctx.fillRect(-15, -56, 4, 3); ctx.fillRect(7, -56, 4, 3);
      ctx.fillStyle = '#2d3436'; ctx.fillRect(-4, -43, 9, 2);
    } else if (expression === 'wink') {
      ctx.fillRect(-14, -57, 7, 8);
      ctx.fillStyle = '#fff'; ctx.fillRect(-11, -56, 2, 3);
      ctx.strokeStyle = '#2d3436'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(6, -54); ctx.lineTo(14, -52); ctx.lineTo(6, -50); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -44, 5, 0, Math.PI); ctx.stroke();
      ctx.lineWidth = 1;
    } else {
      ctx.fillRect(-13, -57, 6, 8); ctx.fillRect(7, -57, 6, 8);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(-11, -56, 2, 3); ctx.fillRect(9, -56, 2, 3);
      ctx.fillStyle = '#c0392b'; ctx.fillRect(-4, -43, 8, 2);
    }

    // 6. HELM CROWN / GOD HALO
    if (isGod) {
      ctx.strokeStyle = '#f1c40f'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(0, -96, 35, 11, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1;
    } else if (armorId === 'armor_netherite') {
      ctx.fillStyle = '#0d0d12'; ctx.fillRect(-25, -85, 50, 9);
      ctx.fillStyle = '#8e44ad'; ctx.fillRect(-7, -87, 14, 7);
      ctx.fillStyle = '#ff4757'; ctx.fillRect(-3, -85, 6, 4);
    } else if (armorId === 'armor_gold') {
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(-25, -85, 50, 8);
      ctx.fillStyle = '#e74c3c'; ctx.fillRect(-4, -85, 8, 6);
    } else if (armorId === 'armor_diamond') {
      ctx.fillStyle = '#00e5ff'; ctx.fillRect(-25, -85, 50, 8);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(-4, -85, 8, 6);
    }

    // 7. HIGH-DETAIL WEAPONS
    this.drawHeroWeapon(ctx, weaponId, t);

    ctx.restore();
  },

  drawHeroWeapon(ctx, weaponId, t) {
    ctx.save();
    if (weaponId === 'sword_chronos') {
      ctx.shadowColor = '#00d2d3'; ctx.shadowBlur = 14;
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(21, -22, 36, 10);
      ctx.fillStyle = '#00d2d3';
      ctx.beginPath();
      ctx.moveTo(31, -22); ctx.lineTo(31, -118); ctx.lineTo(40, -134); ctx.lineTo(49, -118); ctx.lineTo(49, -22);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffeaa7'; ctx.fillRect(37, -118, 6, 94);
      ctx.strokeStyle = '#f1c40f'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#ff4757'; ctx.beginPath(); ctx.arc(40, -17, 5, 0, Math.PI * 2); ctx.fill();
    } else if (weaponId === 'wand_lightning') {
      ctx.shadowColor = '#00ffff'; ctx.shadowBlur = 16;
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(35, -92, 8, 108);
      ctx.strokeStyle = '#00ffff'; ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(48, -130); ctx.lineTo(30, -102); ctx.lineTo(50, -94); ctx.lineTo(32, -70);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();
    } else if (weaponId === 'sword_netherite') {
      ctx.shadowColor = '#8e44ad'; ctx.shadowBlur = 10;
      ctx.fillStyle = '#1e1e26'; ctx.fillRect(23, -20, 32, 10);
      ctx.fillStyle = '#050508';
      ctx.beginPath();
      ctx.moveTo(32, -20); ctx.lineTo(32, -108); ctx.lineTo(40, -124); ctx.lineTo(48, -108); ctx.lineTo(48, -20);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#3c3154'; ctx.fillRect(36, -106, 5, 84);
      ctx.strokeStyle = '#9b59b6'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#e74c3c'; ctx.fillRect(36, -18, 6, 6);
    } else if (weaponId === 'sword_diamond') {
      ctx.shadowColor = '#00e5ff'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#0097a7'; ctx.fillRect(24, -20, 28, 10);
      ctx.fillStyle = '#00e5ff';
      ctx.beginPath();
      ctx.moveTo(33, -20); ctx.lineTo(33, -102); ctx.lineTo(40, -116); ctx.lineTo(47, -102); ctx.lineTo(47, -20);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e0f7fa'; ctx.fillRect(37, -100, 4, 78);
    } else if (weaponId === 'sword_gold') {
      ctx.fillStyle = '#d35400'; ctx.fillRect(25, -20, 26, 10);
      ctx.fillStyle = '#f1c40f';
      ctx.beginPath();
      ctx.moveTo(33, -20); ctx.lineTo(33, -98); ctx.lineTo(40, -112); ctx.lineTo(47, -98); ctx.lineTo(47, -20);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.fillRect(36, -96, 4, 74);
    } else if (weaponId === 'sword_iron') {
      ctx.fillStyle = '#475569'; ctx.fillRect(25, -20, 26, 9);
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(34, -20); ctx.lineTo(34, -92); ctx.lineTo(40, -104); ctx.lineTo(46, -92); ctx.lineTo(46, -20);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.fillRect(37, -90, 3, 68);
    } else if (weaponId === 'sword_stone') {
      ctx.fillStyle = '#57606f'; ctx.fillRect(26, -20, 24, 9);
      ctx.fillStyle = '#95a5a6'; ctx.fillRect(33, -88, 13, 70);
      ctx.fillStyle = '#dfe6e9'; ctx.fillRect(36, -82, 4, 58);
    } else if (weaponId === 'wand_absolute') {
      ctx.shadowColor = '#9b59b6'; ctx.shadowBlur = 14;
      ctx.fillStyle = '#14141f'; ctx.fillRect(35, -86, 8, 102);
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(33, -86, 12, 8);
      ctx.fillStyle = '#9b59b6'; ctx.beginPath(); ctx.ellipse(39, -98, 18, 18, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#00d2d3'; ctx.beginPath(); ctx.ellipse(39, -98, 10, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#f1c40f'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(39, -98, 25, 9, Math.sin(t) * 0.6, 0, Math.PI * 2); ctx.stroke();
    } else if (weaponId === 'wand_legend') {
      ctx.fillStyle = '#d35400'; ctx.fillRect(35, -84, 8, 98);
      ctx.fillStyle = '#f1c40f'; ctx.beginPath(); ctx.ellipse(39, -94, 15, 15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#00d2d3'; ctx.beginPath(); ctx.ellipse(39, -94, 8, 8, 0, 0, Math.PI * 2); ctx.fill();
    } else if (weaponId === 'wand_great') {
      ctx.fillStyle = '#6d4c41'; ctx.fillRect(35, -80, 8, 95);
      ctx.fillStyle = '#e74c3c'; ctx.beginPath(); ctx.ellipse(39, -90, 14, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffeaa7'; ctx.beginPath(); ctx.ellipse(37, -92, 5, 5, 0, 0, Math.PI * 2); ctx.fill();
    } else if (weaponId === 'wand_beginner') {
      ctx.fillStyle = '#8d6e63'; ctx.fillRect(36, -72, 6, 86);
      ctx.fillStyle = '#74b9ff'; ctx.beginPath(); ctx.ellipse(39, -78, 10, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(37, -80, 4, 4, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#8d6e63'; ctx.fillRect(33, -75, 10, 65);
      ctx.fillStyle = '#5d4037'; ctx.fillRect(25, -30, 26, 8);
    }
    ctx.restore();
  },

  drawHeroPreview(canvasId, opts) {
    const cvs = document.getElementById(canvasId);
    if (!cvs) return;
    const pctx = cvs.getContext('2d');
    pctx.clearRect(0, 0, cvs.width, cvs.height);
    const scale = cvs.width / 195;
    this.drawHeroCore(pctx, cvs.width * 0.45, cvs.height * 0.68, scale, opts);
  },

  drawOlympianField(px, py, theme) {
    const ctx = this.ctx;
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    this.fillEllipse(px + 25, py + 41, 18, 6);
    ctx.fillStyle = theme.robe; ctx.fillRect(px + 13, py + 17, 24, 23);
    ctx.fillStyle = theme.trim; ctx.fillRect(px + 15, py + 17, 20, 5);
    ctx.fillStyle = '#ffeaa7'; ctx.fillRect(px + 18, py + 8, 14, 11);
    ctx.fillStyle = theme.hair; ctx.fillRect(px + 16, py + 5, 18, 5);
    ctx.fillStyle = theme.aura; ctx.fillRect(px + 38, py + 10, 4, 26);
  },

  drawCharacter(sprite, px, py, facing, name) {
    const ctx = this.ctx;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    this.fillEllipse(px + 25, py + 45, 17, 6);

    if (sprite === 'hero') {
      const armorId = (Player.armor && Player.armor.id) || 'armor_leather';
      const weaponId = (Player.weapon && Player.weapon.id) || 'sword_wood';
      const wingsId = (Player.wings && Player.wings.id) || null;
      this.drawHeroCore(ctx, px + 25, py + 26, 0.34, {
        armorId,
        weaponId,
        wingsId,
        hairStyle: Player.hairStyle,
        hairColor: Player.hairColor,
        expression: Player.expression,
        isGod: Player.isGod,
        job: Player.job
      });
    } else if (OLYMPIAN_THEMES[sprite]) {
      this.drawOlympianField(px, py, OLYMPIAN_THEMES[sprite]);
    } else if (sprite === 'gaia') {
      ctx.fillStyle = '#1e8449'; this.fillEllipse(px + 25, py + 40, 22, 8);
      ctx.fillStyle = '#2ecc71'; ctx.fillRect(px + 13, py + 16, 24, 24);
      ctx.fillStyle = '#ffeaa7'; ctx.fillRect(px + 18, py + 8, 14, 10);
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(px + 16, py + 4, 18, 5);
      ctx.fillStyle = '#00d2d3'; ctx.fillRect(px + 38, py + 10, 4, 26);
    } else if (sprite === 'gold_dragon') {
      const pulse = (this.animFrame % 2) * 3;
      ctx.fillStyle = '#d35400';
      ctx.beginPath(); ctx.moveTo(px - 10 - pulse, py + 8); ctx.lineTo(px + 60 + pulse, py + 8); ctx.lineTo(px + 25, py + 45); ctx.fill();
      ctx.fillStyle = '#f1c40f'; ctx.beginPath(); ctx.arc(px + 25, py + 24, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#00ffff'; ctx.fillRect(px + 18, py + 17, 4, 4); ctx.fillRect(px + 28, py + 17, 4, 4);
    } else if (sprite === 'zeus') {
      const zPulse = Math.sin(this.animFrame * 0.8) * 3;
      ctx.fillStyle = '#dcdde1'; this.fillEllipse(px + 25, py + 42, 20, 8);
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(px + 14, py + 18, 22, 22);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(px + 16, py + 19, 18, 20);
      ctx.fillStyle = '#ffeaa7'; ctx.fillRect(px + 18, py + 8, 14, 12);
      ctx.fillStyle = '#f5f6fa'; ctx.fillRect(px + 15, py + 6, 20, 6); ctx.fillRect(px + 18, py + 16, 14, 8);
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(px + 16, py + 5, 18, 3);
      ctx.strokeStyle = '#00d2d3';
      ctx.beginPath(); ctx.moveTo(px + 38, py + 2 + zPulse); ctx.lineTo(px + 35, py + 18); ctx.lineTo(px + 40, py + 22); ctx.lineTo(px + 36, py + 38 + zPulse); ctx.stroke();
    } else if (sprite === 'elder') {
      ctx.fillStyle = '#8e44ad'; ctx.fillRect(px + 14, py + 18, 22, 24);
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(px + 18, py + 18, 14, 4);
      ctx.fillStyle = '#ffeaa7'; ctx.fillRect(px + 17, py + 9, 16, 10);
      ctx.fillStyle = '#ecf0f1'; ctx.fillRect(px + 16, py + 6, 18, 5); ctx.fillRect(px + 19, py + 16, 12, 6);
    } else if (sprite === 'master') {
      ctx.fillStyle = '#d35400'; ctx.fillRect(px + 14, py + 16, 22, 26);
      ctx.fillStyle = '#ffeaa7'; ctx.fillRect(px + 17, py + 8, 16, 10);
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(px + 16, py + 5, 18, 5);
      ctx.fillStyle = '#2ecc71'; ctx.fillRect(px + 36, py + 8, 4, 32);
    } else if (sprite === 'merchant') {
      ctx.fillStyle = '#e67e22'; ctx.fillRect(px + 14, py + 20, 22, 22);
      ctx.fillStyle = '#ffeaa7'; ctx.fillRect(px + 17, py + 10, 16, 10);
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(px + 12, py + 7, 26, 6);
    } else if (sprite === 'inn') {
      ctx.fillStyle = '#27ae60'; ctx.fillRect(px + 14, py + 18, 22, 24);
      ctx.fillStyle = '#ffeaa7'; ctx.fillRect(px + 17, py + 9, 16, 10);
      ctx.fillStyle = '#f5b041'; ctx.fillRect(px + 15, py + 6, 20, 6);
    } else if (sprite === 'king_slime') {
      ctx.fillStyle = '#27ae60'; this.fillEllipse(px + 25, py + 28, 24, 17);
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(px + 16, py + 8, 18, 7);
      ctx.fillStyle = '#fff'; ctx.fillRect(px + 16, py + 22, 5, 5); ctx.fillRect(px + 29, py + 22, 5, 5);
    } else if (sprite === 'troll') {
      ctx.fillStyle = '#576574'; this.fillEllipse(px + 25, py + 25, 22, 20);
      ctx.fillStyle = '#c0392b'; ctx.fillRect(px + 16, py + 14, 18, 7);
      ctx.fillStyle = '#d35400'; ctx.fillRect(px + 38, py + 10, 6, 28);
    } else if (sprite === 'lich') {
      ctx.fillStyle = '#4a235a'; this.fillEllipse(px + 25, py + 24, 20, 22);
      ctx.fillStyle = '#e74c3c'; ctx.fillRect(px + 18, py + 15, 5, 4); ctx.fillRect(px + 27, py + 15, 5, 4);
      ctx.fillStyle = '#9b59b6'; ctx.fillRect(px + 38, py + 10, 4, 30);
    } else if (sprite === 'wyrm') {
      ctx.fillStyle = '#7ed6df'; this.fillEllipse(px + 25, py + 24, 26, 20);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(px + 16, py + 8, 18, 6);
    } else if (sprite === 'balrog') {
      ctx.fillStyle = '#c0392b'; this.fillEllipse(px + 25, py + 24, 26, 22);
      ctx.fillStyle = '#f39c12'; ctx.fillRect(px + 16, py + 6, 18, 10);
    } else if (sprite === 'dragon') {
      const pulse = (this.animFrame % 2) * 3;
      ctx.fillStyle = '#4a148c';
      ctx.beginPath(); ctx.moveTo(px - 10 - pulse, py + 10); ctx.lineTo(px + 60 + pulse, py + 10); ctx.lineTo(px + 25, py + 45); ctx.fill();
      ctx.fillStyle = '#17202a'; ctx.beginPath(); ctx.arc(px + 25, py + 24, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ff5722'; ctx.fillRect(px + 17, py + 17, 4, 4); ctx.fillRect(px + 29, py + 17, 4, 4);
    }

    if (name) {
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      const textW = ctx.measureText(name).width + 10;
      const isTopEdge = py < 26;
      const boxY = isTopEdge ? (py + 48) : (sprite === 'hero' ? py - 26 : py - 18);
      const clampedX = Math.max(textW / 2 + 2, Math.min(800 - textW / 2 - 2, px + 25));

      ctx.fillStyle = 'rgba(0, 0, 0, 0.78)';
      ctx.fillRect(clampedX - textW / 2, boxY, textW, 14);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(name, clampedX, boxY + 11);
    }
  },

  drawBattleMonster(sprite) {
    const ctx = this.ctx;
    const cx = 580;
    const cy = 240;
    const t = Date.now() / 240;
    const bob = Math.sin(t) * 4;

    ctx.save();
    // Ground shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    this.fillEllipse(cx, cy + 108, 95, 22);

    if (OLYMPIAN_THEMES[sprite]) {
      const th = OLYMPIAN_THEMES[sprite];
      ctx.save();
      ctx.translate(cx, cy + bob);
      // Divine Aura
      ctx.fillStyle = th.aura;
      ctx.globalAlpha = 0.25 + (this.animFrame % 3) * 0.08;
      this.fillEllipse(0, 0, 128, 118);
      ctx.globalAlpha = 1;

      // Cape & Armored Toga
      ctx.fillStyle = th.robe;
      ctx.fillRect(-52, -16, 104, 96);
      ctx.fillStyle = th.trim;
      ctx.fillRect(-56, -20, 26, 22);
      ctx.fillRect(30, -20, 26, 22);
      ctx.fillRect(-38, 12, 76, 12);

      // Head, Hair & Golden Laurel
      ctx.fillStyle = '#ffeaa7';
      this.fillEllipse(0, -45, 24, 24);
      ctx.fillStyle = th.hair;
      this.fillEllipse(0, -58, 28, 16);
      ctx.fillStyle = th.trim;
      ctx.fillRect(-22, -68, 44, 6);
      ctx.fillStyle = th.aura;
      ctx.fillRect(-12, -48, 6, 6);
      ctx.fillRect(6, -48, 6, 6);

      // Signature Weapon
      ctx.strokeStyle = th.trim;
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(64, -78); ctx.lineTo(64, 72); ctx.stroke();
      ctx.fillStyle = th.aura;
      ctx.beginPath(); ctx.arc(64, -84, 16, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 26px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(th.symbol, 64, -74);
      ctx.restore();
    } else if (sprite === 'gaia') {
      ctx.fillStyle = 'rgba(46, 204, 113, 0.25)'; this.fillEllipse(cx, cy, 150, 134);
      ctx.fillStyle = '#145a32'; this.fillEllipse(cx, cy + 56, 120, 48);
      ctx.fillStyle = '#27ae60'; this.fillEllipse(cx, cy + 8 + bob, 78, 72);
      ctx.fillStyle = '#2ecc71'; this.fillEllipse(cx, cy + 4 + bob, 58, 52);
      ctx.fillStyle = '#ffeaa7'; this.fillEllipse(cx, cy - 54 + bob, 28, 26);
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(cx - 26, cy - 86 + bob, 52, 10);
      ctx.fillStyle = '#00d2d3'; ctx.beginPath(); ctx.arc(cx, cy - 12 + bob, 16, 0, Math.PI * 2); ctx.fill();
      // Nature Staff
      ctx.fillStyle = '#6d4c41'; ctx.fillRect(cx + 70, cy - 75, 10, 150);
      ctx.fillStyle = '#2ecc71'; ctx.beginPath(); ctx.arc(cx + 75, cy - 82, 20, 0, Math.PI * 2); ctx.fill();
    } else if (sprite === 'gold_dragon') {
      const flap = Math.sin(Date.now() / 220) * 16;
      ctx.fillStyle = 'rgba(241, 196, 15, 0.28)'; this.fillEllipse(cx, cy, 175, 145);
      ctx.fillStyle = '#b76e00';
      ctx.beginPath(); ctx.moveTo(cx - 190, cy - 115 + flap); ctx.lineTo(cx + 190, cy - 115 + flap); ctx.lineTo(cx, cy + 100); ctx.fill();
      ctx.fillStyle = '#f39c12';
      ctx.beginPath(); ctx.moveTo(cx - 155, cy - 90 + flap); ctx.lineTo(cx + 155, cy - 90 + flap); ctx.lineTo(cx, cy + 75); ctx.fill();
      ctx.fillStyle = '#f1c40f'; this.fillEllipse(cx, cy, 100, 88);
      ctx.fillStyle = '#fff2aa'; this.fillEllipse(cx, cy + 12, 66, 54);
      ctx.fillStyle = '#00ffff';
      ctx.beginPath(); ctx.arc(cx - 32, cy - 18, 12, 0, Math.PI * 2); ctx.arc(cx + 32, cy - 18, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.fillRect(cx - 26, cy + 25, 52, 14);
    } else if (sprite === 'zeus') {
      const zf = (this.animFrame % 4);
      ctx.fillStyle = '#2d3436'; this.fillEllipse(cx, cy + 95, 110, 35);
      ctx.fillStyle = '#636e72'; this.fillEllipse(cx, cy + 85, 95, 28);
      ctx.fillStyle = '#dfe6e9'; this.fillEllipse(cx - 35, cy + 80, 45, 20); this.fillEllipse(cx + 35, cy + 80, 45, 20);
      ctx.fillStyle = `rgba(0, 210, 211, ${0.15 + (zf * 0.08)})`; this.fillEllipse(cx, cy, 140, 130);
      ctx.fillStyle = '#ffeaa7'; this.fillEllipse(cx, cy + 15, 65, 55);
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(cx - 40, cy + 25, 80, 45);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(cx - 35, cy + 30, 70, 40);
      ctx.fillStyle = '#f39c12'; ctx.fillRect(cx - 50, cy - 10, 20, 25); ctx.fillRect(cx + 30, cy - 10, 20, 25);
      ctx.fillStyle = '#ffeaa7'; ctx.fillRect(cx - 58, cy + 10, 18, 40); ctx.fillRect(cx + 40, cy + 5, 20, 42);
      ctx.fillStyle = '#f5f6fa'; this.fillEllipse(cx, cy - 45, 48, 42);
      ctx.fillStyle = '#ffeaa7'; this.fillEllipse(cx, cy - 40, 24, 22);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.moveTo(cx - 20, cy - 35); ctx.lineTo(cx + 20, cy - 35); ctx.lineTo(cx, cy - 5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(cx - 26, cy - 65, 52, 10);
      ctx.fillStyle = '#fff'; ctx.fillRect(cx - 6, cy - 66, 12, 12);
      ctx.fillStyle = '#00d2d3'; ctx.fillRect(cx - 14, cy - 42, 6, 6); ctx.fillRect(cx + 8, cy - 42, 6, 6);
      ctx.strokeStyle = '#00d2d3'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(cx + 85, cy - 90); ctx.lineTo(cx + 60, cy - 20); ctx.lineTo(cx + 78, cy + 10); ctx.lineTo(cx + 50, cy + 90); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke(); ctx.lineWidth = 1;
    } else if (sprite === 'slime') {
      ctx.fillStyle = '#1e8449'; this.fillEllipse(cx, cy + 10 + bob, 66, 50);
      ctx.fillStyle = '#2ecc71'; this.fillEllipse(cx, cy + 4 + bob, 58, 44);
      ctx.fillStyle = 'rgba(255,255,255,0.45)'; this.fillEllipse(cx - 20, cy - 16 + bob, 16, 8);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx - 18, cy - 6 + bob, 10, 0, Math.PI * 2); ctx.arc(cx + 18, cy - 6 + bob, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(cx - 16, cy - 6 + bob, 5, 0, Math.PI * 2); ctx.arc(cx + 20, cy - 6 + bob, 5, 0, Math.PI * 2); ctx.fill();
    } else if (sprite === 'king_slime') {
      ctx.fillStyle = '#196f3d'; this.fillEllipse(cx, cy + 10 + bob, 102, 80);
      ctx.fillStyle = '#2ecc71'; this.fillEllipse(cx, cy + bob, 94, 72);
      ctx.fillStyle = 'rgba(255,255,255,0.4)'; this.fillEllipse(cx - 32, cy - 30 + bob, 26, 12);
      ctx.fillStyle = '#f1c40f';
      ctx.beginPath(); ctx.moveTo(cx - 44, cy - 52 + bob); ctx.lineTo(cx - 32, cy - 94 + bob); ctx.lineTo(cx, cy - 68 + bob); ctx.lineTo(cx + 32, cy - 94 + bob); ctx.lineTo(cx + 44, cy - 52 + bob); ctx.fill();
      ctx.fillStyle = '#e74c3c'; ctx.beginPath(); ctx.arc(cx, cy - 62 + bob, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx - 26, cy - 8 + bob, 14, 0, Math.PI * 2); ctx.arc(cx + 26, cy - 8 + bob, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(cx - 24, cy - 8 + bob, 7, 0, Math.PI * 2); ctx.arc(cx + 28, cy - 8 + bob, 7, 0, Math.PI * 2); ctx.fill();
    } else if (sprite === 'goblin') {
      ctx.fillStyle = '#5d4037'; ctx.fillRect(cx - 36, cy + 10, 72, 64); // Leather armor
      ctx.fillStyle = '#27ae60'; this.fillEllipse(cx, cy - 22, 42, 40);
      ctx.fillStyle = '#1e8449';
      ctx.beginPath(); ctx.moveTo(cx - 36, cy - 26); ctx.lineTo(cx - 80, cy - 52); ctx.lineTo(cx - 30, cy - 12); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx + 36, cy - 26); ctx.lineTo(cx + 80, cy - 52); ctx.lineTo(cx + 30, cy - 12); ctx.fill();
      ctx.fillStyle = '#f1c40f'; ctx.fillRect(cx - 18, cy - 30, 10, 7); ctx.fillRect(cx + 8, cy - 30, 10, 7);
      // Dagger in hand
      ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(cx - 56, cy + 18); ctx.lineTo(cx - 90, cy - 32); ctx.lineTo(cx - 42, cy + 8); ctx.fill();
    } else if (sprite === 'wolf') {
      ctx.fillStyle = '#636e72'; this.fillEllipse(cx, cy + 10, 82, 48);
      ctx.fillStyle = '#2d3436';
      ctx.beginPath(); ctx.moveTo(cx - 55, cy - 20); ctx.lineTo(cx - 65, cy - 62); ctx.lineTo(cx - 28, cy - 32); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx - 15, cy - 25); ctx.lineTo(cx + 5, cy - 62); ctx.lineTo(cx + 15, cy - 22); ctx.fill();
      ctx.fillStyle = '#e74c3c'; ctx.fillRect(cx - 42, cy - 14, 14, 7); ctx.fillRect(cx - 10, cy - 14, 14, 7);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(cx - 44, cy + 16); ctx.lineTo(cx - 38, cy + 32); ctx.lineTo(cx - 32, cy + 16); ctx.fill();
    } else if (sprite === 'bat') {
      const bf = Math.sin(t * 2) * 14;
      ctx.fillStyle = '#2c003e';
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 120, cy - 45 + bf); ctx.lineTo(cx - 70, cy + 25 + bf); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 120, cy - 45 + bf); ctx.lineTo(cx + 70, cy + 25 + bf); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#4a235a'; this.fillEllipse(cx, cy, 40, 44);
      ctx.fillStyle = '#ff4757'; ctx.fillRect(cx - 16, cy - 12, 8, 8); ctx.fillRect(cx + 8, cy - 12, 8, 8);
    } else if (sprite === 'spider') {
      ctx.strokeStyle = '#1e272e'; ctx.lineWidth = 8;
      for (let s = -1; s <= 1; s += 2) {
        for (let l = 0; l < 4; l++) {
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + s * (65 + l * 10), cy - 35 + l * 26); ctx.lineTo(cx + s * (95 + l * 8), cy + 20 + l * 18); ctx.stroke();
        }
      }
      ctx.lineWidth = 1;
      ctx.fillStyle = '#2f3542'; this.fillEllipse(cx, cy, 52, 46);
      ctx.fillStyle = '#2ecc71'; ctx.beginPath(); ctx.arc(cx - 14, cy - 10, 6, 0, Math.PI * 2); ctx.arc(cx + 14, cy - 10, 6, 0, Math.PI * 2); ctx.fill();
    } else if (sprite === 'golem' || sprite === 'yeti') {
      const isYeti = sprite === 'yeti';
      ctx.fillStyle = isYeti ? '#c7ecee' : '#576574';
      ctx.fillRect(cx - 75, cy - 55, 150, 130);
      ctx.fillStyle = isYeti ? '#dff9fb' : '#7f8c8d';
      ctx.fillRect(cx - 65, cy - 45, 130, 100);
      ctx.fillStyle = isYeti ? '#00d2d3' : '#e67e22';
      ctx.fillRect(cx - 28, cy - 26, 16, 10); ctx.fillRect(cx + 12, cy - 26, 16, 10);
      ctx.fillRect(cx - 18, cy + 4, 36, 14);
    } else if (sprite === 'troll') {
      ctx.fillStyle = '#485460'; this.fillEllipse(cx, cy, 94, 88);
      ctx.fillStyle = '#808e9b'; this.fillEllipse(cx, cy - 12, 74, 62);
      ctx.fillStyle = '#c0392b'; ctx.fillRect(cx - 42, cy - 20, 84, 18);
      ctx.fillStyle = '#6d4c41'; ctx.fillRect(cx + 62, cy - 75, 28, 138);
      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(cx + 58, cy - 68, 36, 8); ctx.fillRect(cx + 58, cy - 40, 36, 8);
    } else if (sprite === 'ghoul' || sprite === 'wraith' || sprite === 'spirit') {
      const col = sprite === 'spirit' ? '#74b9ff' : '#8e44ad';
      ctx.fillStyle = col; ctx.globalAlpha = 0.78;
      ctx.beginPath(); ctx.moveTo(cx - 52, cy + 80 + bob); ctx.quadraticCurveTo(cx, cy - 120 + bob, cx + 52, cy + 80 + bob); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#ffffff'; ctx.fillRect(cx - 18, cy - 24 + bob, 10, 10); ctx.fillRect(cx + 8, cy - 24 + bob, 10, 10);
    } else if (sprite === 'hydra') {
      ctx.fillStyle = '#1e8449'; this.fillEllipse(cx, cy + 30, 85, 55);
      [-55, 0, 55].forEach((ox, i) => {
        ctx.strokeStyle = '#27ae60'; ctx.lineWidth = 22;
        ctx.beginPath(); ctx.moveTo(cx + ox * 0.4, cy + 10); ctx.lineTo(cx + ox, cy - 65 + (i === 1 ? -20 : 0)); ctx.stroke();
        ctx.fillStyle = '#2ecc71'; this.fillEllipse(cx + ox, cy - 70 + (i === 1 ? -20 : 0), 22, 18);
        ctx.fillStyle = '#f1c40f'; ctx.fillRect(cx + ox - 8, cy - 74 + (i === 1 ? -20 : 0), 6, 6);
      });
      ctx.lineWidth = 1;
    } else if (sprite === 'lich') {
      ctx.fillStyle = '#1e1b2e'; this.fillEllipse(cx, cy + 8, 76, 98);
      ctx.fillStyle = '#4a235a'; this.fillEllipse(cx, cy, 62, 82);
      ctx.fillStyle = '#dfe6e9'; this.fillEllipse(cx, cy - 42, 26, 26);
      ctx.fillStyle = '#ff4757'; ctx.fillRect(cx - 14, cy - 46, 8, 8); ctx.fillRect(cx + 6, cy - 46, 8, 8);
      // Staff
      ctx.fillStyle = '#8e44ad'; ctx.fillRect(cx - 72, cy - 85, 10, 165);
      ctx.fillStyle = '#e056fd'; ctx.beginPath(); ctx.arc(cx - 67, cy - 92, 22, 0, Math.PI * 2); ctx.fill();
    } else if (sprite === 'wyrm') {
      ctx.fillStyle = '#00a8ff';
      ctx.beginPath(); ctx.moveTo(cx - 130, cy - 75); ctx.lineTo(cx, cy - 10); ctx.lineTo(cx + 130, cy - 75); ctx.lineTo(cx + 95, cy + 30); ctx.lineTo(cx - 95, cy + 30); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#7ed6df'; this.fillEllipse(cx, cy, 105, 72);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(cx - 28, cy - 16, 12, 8); ctx.fillRect(cx + 16, cy - 16, 12, 8);
    } else if (sprite === 'balrog' || sprite === 'ifrit') {
      ctx.fillStyle = '#c0392b'; this.fillEllipse(cx, cy, 102, 96);
      ctx.fillStyle = '#f39c12';
      ctx.beginPath(); ctx.moveTo(cx - 75, cy - 75); ctx.lineTo(cx - 30, cy - 30); ctx.lineTo(cx + 75, cy - 75); ctx.fill();
      ctx.fillStyle = '#fff200'; ctx.fillRect(cx - 26, cy - 22, 14, 10); ctx.fillRect(cx + 12, cy - 22, 14, 10);
      ctx.fillStyle = '#ff3838'; ctx.fillRect(cx - 96, cy - 90, 18, 175);
    } else if (sprite === 'guard') {
      ctx.fillStyle = '#14141d'; ctx.fillRect(cx - 56, cy - 55, 112, 130);
      ctx.fillStyle = '#4a235a'; ctx.fillRect(cx - 42, cy - 42, 84, 96);
      ctx.fillStyle = '#ff4757'; ctx.fillRect(cx - 22, cy - 68, 14, 8); ctx.fillRect(cx + 8, cy - 68, 14, 8);
      ctx.fillStyle = '#050508'; ctx.fillRect(cx - 88, cy - 95, 22, 165);
      ctx.strokeStyle = '#9b59b6'; ctx.lineWidth = 3; ctx.strokeRect(cx - 88, cy - 95, 22, 165); ctx.lineWidth = 1;
    } else if (sprite === 'dragon') {
      const flap = Math.sin(t) * 12;
      ctx.fillStyle = '#17202a';
      ctx.beginPath(); ctx.moveTo(cx - 180, cy - 105 + flap); ctx.lineTo(cx + 180, cy - 105 + flap); ctx.lineTo(cx, cy + 100); ctx.fill();
      ctx.fillStyle = '#4a148c'; this.fillEllipse(cx, cy, 98, 86);
      ctx.fillStyle = '#1f1635'; this.fillEllipse(cx, cy + 10, 68, 60);
      ctx.fillStyle = '#ff5722'; ctx.beginPath(); ctx.arc(cx - 30, cy - 15, 12, 0, Math.PI * 2); ctx.arc(cx + 30, cy - 15, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(cx - 25, cy + 25, 50, 15);
    } else {
      ctx.fillStyle = '#7f8c8d'; this.fillEllipse(cx, cy, 65, 65);
    }
    ctx.restore();
  },

  drawBattlePlayer() {
    const armorId = (Player.armor && Player.armor.id) || 'armor_leather';
    const weaponId = (Player.weapon && Player.weapon.id) || 'sword_wood';
    const wingsId = (Player.wings && Player.wings.id) || null;
    this.drawHeroCore(this.ctx, 180, 290, 1.0, {
      armorId,
      weaponId,
      wingsId,
      hairStyle: Player.hairStyle,
      hairColor: Player.hairColor,
      expression: Player.expression,
      isGod: Player.isGod,
      job: Player.job
    });
  },

  drawSingleSkillEffect(fx) {
    const ctx = this.ctx;
    const s = fx.spec;
    const p = Math.min(1, fx.frame / fx.duration);
    const ease = 1 - Math.pow(1 - p, 3);
    const fade = p < 0.75 ? 1 : (1 - p) / 0.25;
    const tx = fx.toX;
    const ty = fx.toY;
    const sx = fx.fromX;
    const sy = fx.fromY;
    const sc = s.scale || 1;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.max(0, fade);

    if (s.kind === 'slash_arc') {
      const count = s.count || 1;
      for (let i = 0; i < count; i++) {
        const ang = -0.8 + i * (Math.PI / Math.max(1, count)) + fx.seed;
        const r = (70 + i * 10) * sc;
        ctx.save(); ctx.translate(tx, ty); ctx.rotate(ang * 0.4);
        ctx.strokeStyle = s.c1; ctx.lineWidth = (14 - p * 8) * sc; ctx.lineCap = 'round';
        ctx.shadowColor = s.c1; ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.arc(0, 0, r, ang - 1.2 + ease * 0.8, ang + 0.9 * ease); ctx.stroke();
        ctx.strokeStyle = s.c3; ctx.lineWidth = Math.max(2, (6 - p * 4) * sc); ctx.stroke();
        ctx.restore();
      }
      ctx.strokeStyle = s.c2; ctx.lineWidth = 3 * (1 - p);
      ctx.beginPath(); ctx.arc(tx, ty, 20 + ease * 85 * sc, 0, Math.PI * 2); ctx.stroke();
    } else if (s.kind === 'vacuum_wave') {
      const tMove = Math.min(1, p * 1.45);
      const curX = sx + (tx - sx) * tMove;
      const curY = sy + (ty - sy) * tMove;
      const angle = Math.atan2(ty - sy, tx - sx);
      for (let k = 0; k < (s.count || 2); k++) {
        const offset = k * 28;
        ctx.save(); ctx.translate(curX - Math.cos(angle) * offset, curY - Math.sin(angle) * offset); ctx.rotate(angle);
        ctx.strokeStyle = k % 2 === 0 ? s.c1 : s.c2; ctx.lineWidth = 10 * sc; ctx.shadowColor = s.c1; ctx.shadowBlur = 20;
        ctx.beginPath(); ctx.arc(-18, 0, 42 * sc, -0.95, 0.95); ctx.stroke();
        ctx.strokeStyle = s.c3; ctx.lineWidth = 4 * sc; ctx.stroke();
        ctx.restore();
      }
      if (p > 0.55) {
        const ip = (p - 0.55) / 0.45;
        ctx.strokeStyle = s.c3; ctx.lineWidth = 5 * (1 - ip);
        ctx.beginPath(); ctx.arc(tx, ty, ip * 95 * sc, 0, Math.PI * 2); ctx.stroke();
      }
    } else if (s.kind === 'flash_cut') {
      const lines = s.count || 1;
      for (let i = 0; i < lines; i++) {
        const a = (i * 0.75) - 0.35;
        const len = (240 + i * 35) * sc * Math.min(1, p * 3);
        ctx.save(); ctx.translate(tx, ty); ctx.rotate(a);
        const grad = ctx.createLinearGradient(-len, 0, len, 0);
        grad.addColorStop(0, 'transparent'); grad.addColorStop(0.5, s.c3); grad.addColorStop(1, 'transparent');
        ctx.strokeStyle = s.c1; ctx.lineWidth = (18 * (1 - p * 0.6)) * sc; ctx.shadowColor = s.c2; ctx.shadowBlur = 25;
        ctx.beginPath(); ctx.moveTo(-len, 0); ctx.lineTo(len, 0); ctx.stroke();
        ctx.strokeStyle = grad; ctx.lineWidth = 6 * sc; ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = s.c1; ctx.globalAlpha = (1 - p) * 0.5;
      ctx.beginPath(); ctx.arc(tx, ty, 30 + ease * 90 * sc, 0, Math.PI * 2); ctx.fill();
    } else if (s.kind === 'sword_rain') {
      const count = s.count || 8;
      if (s.rune) {
        ctx.strokeStyle = s.c2; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(tx, ty + 45, 95 * sc, 0, Math.PI * 2); ctx.stroke();
      }
      for (let i = 0; i < count; i++) {
        const prog = Math.max(0, Math.min(1, p * 1.6 - i * 0.05));
        if (prog <= 0) continue;
        const ox = tx + Math.sin(i * 2.3 + fx.seed) * 90 * sc;
        const cy = (ty - 220) + ((ty + Math.cos(i * 1.7) * 38) - (ty - 220)) * Math.min(1, prog * 1.4);
        ctx.save(); ctx.translate(ox, cy);
        ctx.fillStyle = s.c1; ctx.shadowColor = s.c2; ctx.shadowBlur = 14;
        ctx.fillRect(-3, -38, 6, 42); ctx.fillRect(-10, -28, 20, 4);
        ctx.fillStyle = s.c3; ctx.fillRect(-1.5, -36, 3, 38);
        ctx.restore();
      }
      ctx.strokeStyle = s.c3; ctx.lineWidth = 4 * (1 - p);
      ctx.beginPath(); ctx.arc(tx, ty, ease * 115 * sc, 0, Math.PI * 2); ctx.stroke();
    } else if (s.kind === 'fire_blast') {
      const tFly = Math.min(1, p * 2.1);
      const bx = sx + (tx - sx) * tFly;
      const by = sy + (ty - sy) * tFly;
      if (p < 0.48) {
        const rGrad = ctx.createRadialGradient(bx, by, 4, bx, by, 38 * sc);
        rGrad.addColorStop(0, s.c3); rGrad.addColorStop(0.5, s.c1); rGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = rGrad; ctx.beginPath(); ctx.arc(bx, by, 38 * sc, 0, Math.PI * 2); ctx.fill();
      } else {
        const ep = (p - 0.48) / 0.52;
        const rad = (30 + ep * 115) * sc;
        const expGrad = ctx.createRadialGradient(tx, ty, 5, tx, ty, rad);
        expGrad.addColorStop(0, s.c3); expGrad.addColorStop(0.45, s.c2); expGrad.addColorStop(0.8, s.c1); expGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = expGrad; ctx.beginPath(); ctx.arc(tx, ty, rad, 0, Math.PI * 2); ctx.fill();
        for (let i = 0; i < (s.count || 12); i++) {
          const a = (i / (s.count || 12)) * Math.PI * 2 + fx.seed;
          const d = ep * 110 * sc;
          ctx.fillStyle = i % 2 === 0 ? s.c3 : s.c1;
          ctx.beginPath(); ctx.arc(tx + Math.cos(a) * d, ty + Math.sin(a) * d - ep * 30, 6 * (1 - ep), 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (s.kind === 'lightning') {
      const bolts = s.count || 3;
      for (let b = 0; b < bolts; b++) {
        const bx = tx + (b - (bolts - 1) / 2) * 32;
        ctx.strokeStyle = b % 2 === 0 ? s.c1 : s.c2; ctx.lineWidth = (7 - p * 4) * sc;
        ctx.shadowColor = s.c1; ctx.shadowBlur = 22;
        ctx.beginPath(); ctx.moveTo(bx + (Math.random() - 0.5) * 40, 0);
        for (let k = 1; k <= 7; k++) {
          ctx.lineTo(bx + (k === 7 ? 0 : (Math.random() - 0.5) * 56), (ty + 30) * (k / 7));
        }
        ctx.stroke();
        ctx.strokeStyle = s.c3; ctx.lineWidth = 2.5; ctx.stroke();
      }
      ctx.strokeStyle = s.c2; ctx.lineWidth = 4 * (1 - p);
      ctx.beginPath(); ctx.ellipse(tx, ty + 28, 95 * ease * sc, 28 * ease * sc, 0, 0, Math.PI * 2); ctx.stroke();
    } else if (s.kind === 'ice_burst') {
      const spikes = s.count || 8;
      ctx.save(); ctx.translate(tx, ty); ctx.rotate(p * 1.4);
      ctx.strokeStyle = s.c2; ctx.lineWidth = 3;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 85 * ease * sc, Math.sin(a) * 85 * ease * sc); ctx.stroke();
      }
      ctx.restore();
      for (let i = 0; i < spikes; i++) {
        const a = (i / spikes) * Math.PI * 2 + fx.seed;
        const d = ease * 95 * sc;
        ctx.save(); ctx.translate(tx + Math.cos(a) * d, ty + Math.sin(a) * d); ctx.rotate(a + Math.PI / 2);
        ctx.fillStyle = i % 2 === 0 ? s.c1 : s.c3;
        ctx.beginPath(); ctx.moveTo(0, -18 * sc); ctx.lineTo(7 * sc, 6 * sc); ctx.lineTo(-7 * sc, 6 * sc); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    } else if (s.kind === 'meteor') {
      if (p < 0.52) {
        const mp = p / 0.52;
        const mx = (tx - 240) + 240 * mp;
        const my = -60 + (ty + 60) * mp;
        ctx.strokeStyle = s.c2; ctx.lineWidth = 28 * sc; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(mx - 65, my - 75); ctx.lineTo(mx, my); ctx.stroke();
        const g = ctx.createRadialGradient(mx, my, 4, mx, my, 44 * sc);
        g.addColorStop(0, s.c3); g.addColorStop(0.5, s.c1); g.addColorStop(1, 'transparent');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx, my, 44 * sc, 0, Math.PI * 2); ctx.fill();
      } else {
        const ep = (p - 0.52) / 0.48;
        const rad = (40 + ep * 145) * sc;
        const g = ctx.createRadialGradient(tx, ty, 10, tx, ty, rad);
        g.addColorStop(0, s.c3); g.addColorStop(0.45, s.c2); g.addColorStop(0.8, s.c1); g.addColorStop(1, 'transparent');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(tx, ty, rad, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = s.c3; ctx.lineWidth = 5 * (1 - ep);
        ctx.beginPath(); ctx.ellipse(tx, ty + 35, 130 * ep * sc, 40 * ep * sc, 0, 0, Math.PI * 2); ctx.stroke();
      }
    } else if (s.kind === 'supernova') {
      const rays = s.count || 16;
      if (p < 0.35) {
        const cp = p / 0.35;
        ctx.fillStyle = s.c3; ctx.beginPath(); ctx.arc(tx, ty, (48 * (1 - cp * 0.7)) * sc, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = s.c1; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(tx, ty, (90 * (1 - cp)) * sc, 0, Math.PI * 2); ctx.stroke();
      } else {
        const ep = (p - 0.35) / 0.65;
        const r = ep * 155 * sc;
        const g = ctx.createRadialGradient(tx, ty, 5, tx, ty, r);
        g.addColorStop(0, s.c3); g.addColorStop(0.4, s.c2); g.addColorStop(0.75, s.c1); g.addColorStop(1, 'transparent');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2); ctx.fill();
        for (let i = 0; i < rays; i++) {
          const a = (i / rays) * Math.PI * 2 + ep * 0.8;
          ctx.strokeStyle = i % 2 === 0 ? s.c3 : s.c2; ctx.lineWidth = 4 * (1 - ep);
          ctx.beginPath(); ctx.moveTo(tx + Math.cos(a) * 18, ty + Math.sin(a) * 18); ctx.lineTo(tx + Math.cos(a) * r * 1.15, ty + Math.sin(a) * r * 1.15); ctx.stroke();
        }
      }
    } else if (s.kind === 'poison_fog') {
      const n = s.count || 12;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + p * 2.2;
        const d = (20 + Math.sin(i * 1.9 + p * 4) * 35 + ease * 45) * sc;
        ctx.fillStyle = i % 3 === 0 ? s.c3 : i % 2 === 0 ? s.c2 : s.c1;
        ctx.globalAlpha = fade * 0.55;
        ctx.beginPath(); ctx.arc(tx + Math.cos(a) * d, ty + Math.sin(a) * d * 0.65 - p * 24, (14 + (i % 4) * 5) * sc, 0, Math.PI * 2); ctx.fill();
      }
    } else if (s.kind === 'dagger_barrage') {
      const n = s.count || 10;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + fx.seed;
        const dist = (1 - Math.min(1, p * 1.5)) * 150 * sc;
        ctx.save(); ctx.translate(tx + Math.cos(a) * dist, ty + Math.sin(a) * dist); ctx.rotate(a + Math.PI);
        ctx.fillStyle = i % 2 === 0 ? s.c1 : s.c3; ctx.shadowColor = s.c1; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.moveTo(16 * sc, 0); ctx.lineTo(-12 * sc, -5 * sc); ctx.lineTo(-8 * sc, 0); ctx.lineTo(-12 * sc, 5 * sc); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    } else if (s.kind === 'earth_smash') {
      const pillars = s.count || 10;
      ctx.strokeStyle = s.c2; ctx.lineWidth = 6 * (1 - p);
      ctx.beginPath(); ctx.ellipse(tx, ty + 38, 120 * ease * sc, 36 * ease * sc, 0, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < pillars; i++) {
        const ox = tx + ((i / (pillars - 1)) - 0.5) * 150 * sc;
        const h = (45 + (i % 3) * 28) * sc * Math.sin(Math.min(1, p * 1.3) * Math.PI);
        ctx.fillStyle = i % 2 === 0 ? s.c1 : s.c2;
        ctx.beginPath(); ctx.moveTo(ox - 12 * sc, ty + 40); ctx.lineTo(ox, ty + 40 - h); ctx.lineTo(ox + 12 * sc, ty + 40); ctx.closePath(); ctx.fill();
      }
    } else if (s.kind === 'dark_vortex') {
      ctx.save(); ctx.translate(tx, ty); ctx.rotate(p * 4.5);
      if (s.rune) {
        ctx.strokeStyle = s.c2; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, 88 * sc, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeRect(-55 * sc, -55 * sc, 110 * sc, 110 * sc);
      }
      const coreR = (26 + Math.sin(p * Math.PI) * 32) * sc;
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, coreR * 1.8);
      g.addColorStop(0, '#000000'); g.addColorStop(0.55, s.c1); g.addColorStop(0.85, s.c2); g.addColorStop(1, 'transparent');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, coreR * 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      const orbs = s.count || 12;
      for (let i = 0; i < orbs; i++) {
        if (s.drain && p > 0.45) {
          const dp = (p - 0.45) / 0.55;
          ctx.fillStyle = s.c3;
          ctx.beginPath(); ctx.arc(tx + (sx - tx) * dp + Math.sin(i + dp * 6) * 18, ty + (sy - ty) * dp + Math.cos(i + dp * 6) * 18, 6 * sc, 0, Math.PI * 2); ctx.fill();
        } else {
          const a = (i / orbs) * Math.PI * 2 + p * 6;
          const d = (1 - p * 0.5) * 90 * sc;
          ctx.fillStyle = i % 2 === 0 ? s.c2 : s.c3;
          ctx.beginPath(); ctx.arc(tx + Math.cos(a) * d, ty + Math.sin(a) * d, 5 * sc, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (s.kind === 'holy_pillar') {
      const bw = (48 + Math.sin(p * Math.PI) * 44) * sc;
      const grad = ctx.createLinearGradient(tx - bw, 0, tx + bw, 0);
      grad.addColorStop(0, 'transparent'); grad.addColorStop(0.5, s.c3); grad.addColorStop(1, 'transparent');
      ctx.fillStyle = s.c1; ctx.globalAlpha = fade * 0.45; ctx.fillRect(tx - bw / 2, 0, bw, ty + 50);
      ctx.fillStyle = grad; ctx.globalAlpha = fade * 0.85; ctx.fillRect(tx - bw / 2, 0, bw, ty + 50);
      ctx.strokeStyle = s.c2; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(tx, ty + 45, 90 * ease * sc, 25 * ease * sc, 0, 0, Math.PI * 2); ctx.stroke();
    } else if (s.kind === 'heal_aura') {
      const g = ctx.createRadialGradient(tx, ty, 10, tx, ty, 95 * sc);
      g.addColorStop(0, s.c3); g.addColorStop(0.5, s.c1); g.addColorStop(1, 'transparent');
      ctx.fillStyle = g; ctx.globalAlpha = fade * 0.45; ctx.beginPath(); ctx.arc(tx, ty, 95 * sc, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = fade;
      for (let i = 0; i < (s.count || 12); i++) {
        const ox = tx + Math.sin(i * 1.8 + p * 4) * 55 * sc;
        const oy = ty + 45 - p * 110 - (i * 6);
        ctx.fillStyle = i % 2 === 0 ? s.c1 : s.c2;
        ctx.fillRect(ox - 2, oy - 7, 4, 14); ctx.fillRect(ox - 7, oy - 2, 14, 4);
      }
    } else if (s.kind === 'shield_dome') {
      ctx.strokeStyle = s.c1; ctx.lineWidth = 5 * sc; ctx.shadowColor = s.c2; ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.arc(tx, ty, 78 * ease * sc, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = s.c3; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(tx, ty, 62 * ease * sc, -p * 3, Math.PI * 1.5 - p * 3); ctx.stroke();
    }

    ctx.restore();
  },

  updateAndDrawFX() {
    const ctx = this.ctx;

    for (let i = this.skillEffects.length - 1; i >= 0; i--) {
      const fx = this.skillEffects[i];
      this.drawSingleSkillEffect(fx);
      fx.frame++;
      if (fx.frame >= fx.duration) this.skillEffects.splice(i, 1);
    }

    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.y += ft.vy;
      ft.life--;
      ft.alpha = Math.max(0, ft.life / 45);

      ctx.save();
      ctx.globalAlpha = ft.alpha;
      ctx.font = ft.isCrit ? 'bold 22px Pretendard, sans-serif' : 'bold 16px Pretendard, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = ft.color;
      ctx.shadowColor = '#000';
      ctx.shadowBlur = 6;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();

      if (ft.life <= 0) this.floatingTexts.splice(i, 1);
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      p.alpha = Math.max(0, p.life / 30);

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (p.life <= 0) this.particles.splice(i, 1);
    }
  }
};
