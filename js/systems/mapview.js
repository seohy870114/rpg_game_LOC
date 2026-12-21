const MapView = {
  nodes: [
    { key: 'town', label: '마을', sub: '안전·상점', x: 90, y: 55, type: 'town' },
    { key: 'forest', label: '속삭이는 숲', sub: 'Lv.1~12', x: 90, y: 125, type: 'field' },
    { key: 'cave', label: '바위 동굴', sub: 'Lv.14~27', x: 205, y: 125, type: 'field' },
    { key: 'swamp', label: '안개 늪지', sub: 'Lv.30~47', x: 205, y: 200, type: 'field' },
    { key: 'snow', label: '만년설원', sub: 'Lv.50~72', x: 300, y: 200, type: 'field' },
    { key: 'volcano', label: '화산 심연', sub: 'Lv.75~92', x: 300, y: 280, type: 'field' },
    { key: 'dungeon', label: '어둠의 성채', sub: 'Lv.93~99', x: 90, y: 200, type: 'field' },
    { key: 'dragon_nest', label: '흑룡의 둥지', sub: 'Lv.100 흑룡', x: 90, y: 270, type: 'boss' },
    { key: 'olympus', label: '올림포스', sub: '12신·가이아', x: 185, y: 320, type: 'boss' },
    { key: 'creator_nest', label: '창조신 둥지', sub: 'Lv.500 골드룡', x: 295, y: 335, type: 'boss' }
  ],

  edges: [
    ['town', 'forest'],
    ['forest', 'cave'],
    ['cave', 'swamp'],
    ['swamp', 'snow'],
    ['snow', 'volcano'],
    ['forest', 'dungeon'],
    ['dungeon', 'dragon_nest'],
    ['dragon_nest', 'olympus'],
    ['olympus', 'creator_nest']
  ],

  open() {
    Game.closeOverlays();
    this.drawWorldMap();
    this.drawLocalMap();
    document.getElementById('map-overlay').classList.add('active');
    Game.overlayActive = true;
  },

  drawWorldMap() {
    const cvs = document.getElementById('world-map-canvas');
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    ctx.clearRect(0, 0, cvs.width, cvs.height);

    ctx.fillStyle = '#090d1a';
    ctx.fillRect(0, 0, cvs.width, cvs.height);

    // 연결선
    ctx.strokeStyle = '#475985';
    ctx.lineWidth = 3;
    this.edges.forEach(([aKey, bKey]) => {
      const a = this.nodes.find(n => n.key === aKey);
      const b = this.nodes.find(n => n.key === bKey);
      if (!a || !b) return;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });

    // 지역 노드
    this.nodes.forEach(node => {
      const isCurrent = Maps.current === node.key;
      const r = isCurrent ? 16 : 13;

      if (isCurrent) {
        ctx.fillStyle = 'rgba(241, 196, 15, 0.28)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, 24, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = isCurrent ? '#f1c40f' : (node.type === 'boss' ? '#c0392b' : node.type === 'town' ? '#27ae60' : '#2980b9');
      ctx.beginPath();
      ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isCurrent ? '#ffffff' : '#94a3b8';
      ctx.lineWidth = isCurrent ? 2.5 : 1.5;
      ctx.stroke();

      ctx.fillStyle = isCurrent ? '#ffeaa7' : '#f1f2f6';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(node.label, node.x, node.y - 18);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px sans-serif';
      ctx.fillText(node.sub, node.x, node.y + 24);
    });
  },

  drawLocalMap() {
    const cvs = document.getElementById('local-map-canvas');
    const nameEl = document.getElementById('local-map-name');
    if (!cvs) return;
    const map = Maps[Maps.current];
    if (nameEl) nameEl.innerText = map.name;

    const ctx = cvs.getContext('2d');
    ctx.clearRect(0, 0, cvs.width, cvs.height);

    const cellW = cvs.width / map.width;
    const cellH = cvs.height / map.height;

    const tileColors = {
      0: '#27ae60', 1: '#7f8c8d', 2: '#0984e3', 3: '#145a32',
      4: '#dcdde1', 5: '#b71540', 6: '#8e44ad', 7: '#2c3e50',
      8: '#0f141d', 9: '#9b59b6', 10: '#1e4620', 11: '#c7ecee',
      12: '#c0392b', 13: '#ffeaa7', 14: '#d35400', 15: '#1e3799'
    };

    for (let y = 0; y < map.height; y++) {
      for (let x = 0; x < map.width; x++) {
        const t = map.grid[y][x];
        ctx.fillStyle = tileColors[t] || '#1e272e';
        ctx.fillRect(x * cellW, y * cellH, cellW + 0.5, cellH + 0.5);
        ctx.strokeStyle = 'rgba(0,0,0,0.22)';
        ctx.lineWidth = 0.5;
        ctx.strokeRect(x * cellW, y * cellH, cellW, cellH);
      }
    }

    // 포탈 표시
    map.portals.forEach(p => {
      ctx.fillStyle = '#f1c40f';
      ctx.fillRect(p.x * cellW + 3, p.y * cellH + 3, cellW - 6, cellH - 6);
    });

    // NPC / 보스 표시
    map.npcs.forEach(n => {
      ctx.fillStyle = n.isBossTrigger ? '#e74c3c' : '#3498db';
      ctx.beginPath();
      ctx.arc((n.x + 0.5) * cellW, (n.y + 0.5) * cellH, Math.min(cellW, cellH) * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // 현재 내 위치
    const px = (Player.x + 0.5) * cellW;
    const py = (Player.y + 0.5) * cellH;
    ctx.fillStyle = '#2ecc71';
    ctx.beginPath();
    ctx.arc(px, py, Math.min(cellW, cellH) * 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
};
