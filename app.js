const canvas = document.getElementById("battlefield");
const ctx = canvas.getContext("2d");
const boardWrap = document.getElementById("boardWrap");

const controls = {
  tableSize: document.getElementById("tableSize"),
  deploymentMode: document.getElementById("deploymentMode"),
  gridSize: document.getElementById("gridSize"),
  unitName: document.getElementById("unitName"),
  unitArmy: document.getElementById("unitArmy"),
  unitColor: document.getElementById("unitColor"),
  baseSize: document.getElementById("baseSize"),
  unitFiles: document.getElementById("unitFiles"),
  unitRanks: document.getElementById("unitRanks"),
  addUnit: document.getElementById("addUnit"),
  openAddUnitModal: document.getElementById("openAddUnitModal"),
  closeAddUnitModal: document.getElementById("closeAddUnitModal"),
  cancelAddUnit: document.getElementById("cancelAddUnit"),
  addUnitModal: document.getElementById("addUnitModal"),
  armyFile: document.getElementById("armyFile"),
  importMode: document.getElementById("importMode"),
  importArmy: document.getElementById("importArmy"),
  importArmyList: document.getElementById("importArmyList"),
  tableLabel: document.getElementById("tableLabel"),
  statusText: document.getElementById("statusText"),
  emptySelection: document.getElementById("emptySelection"),
  selectionControls: document.getElementById("selectionControls"),
  selectedName: document.getElementById("selectedName"),
  selectedColor: document.getElementById("selectedColor"),
  selectedFiles: document.getElementById("selectedFiles"),
  selectedRanks: document.getElementById("selectedRanks"),
  selectedAngle: document.getElementById("selectedAngle"),
  shootingRange: document.getElementById("shootingRange"),
  toggleShootingRange: document.getElementById("toggleShootingRange"),
  moveDistance: document.getElementById("moveDistance"),
  moveForward: document.getElementById("moveForward"),
  moveBackward: document.getElementById("moveBackward"),
  moveLeft: document.getElementById("moveLeft"),
  moveRight: document.getElementById("moveRight"),
  pivotLeft: document.getElementById("pivotLeft"),
  pivotRight: document.getElementById("pivotRight"),
  narrowFormation: document.getElementById("narrowFormation"),
  widenFormation: document.getElementById("widenFormation"),
  shallowFormation: document.getElementById("shallowFormation"),
  deepenFormation: document.getElementById("deepenFormation"),
  rotateLeft: document.getElementById("rotateLeft"),
  rotateRight: document.getElementById("rotateRight"),
  duplicateUnit: document.getElementById("duplicateUnit"),
  deleteUnit: document.getElementById("deleteUnit"),
  saveDefaultState: document.getElementById("saveDefaultState"),
  resetView: document.getElementById("resetView"),
  clearUnits: document.getElementById("clearUnits"),
  openCommentsModal: document.getElementById("openCommentsModal"),
  closeCommentsModal: document.getElementById("closeCommentsModal"),
  commentsModal: document.getElementById("commentsModal"),
  commentText: document.getElementById("commentText"),
  addComment: document.getElementById("addComment"),
  clearComments: document.getElementById("clearComments"),
  commentsList: document.getElementById("commentsList"),
  openTerrainModal: document.getElementById("openTerrainModal"),
  closeTerrainModal: document.getElementById("closeTerrainModal"),
  terrainModal: document.getElementById("terrainModal"),
  terrainQuickControls: document.getElementById("terrainQuickControls"),
  terrainType: document.getElementById("terrainType"),
  terrainShape: document.getElementById("terrainShape"),
  addTerrain: document.getElementById("addTerrain"),
  randomTerrain: document.getElementById("randomTerrain"),
  clearTerrain: document.getElementById("clearTerrain"),
  emptyTerrainSelection: document.getElementById("emptyTerrainSelection"),
  terrainControls: document.getElementById("terrainControls"),
  selectedTerrainName: document.getElementById("selectedTerrainName"),
  selectedTerrainType: document.getElementById("selectedTerrainType"),
  selectedTerrainShape: document.getElementById("selectedTerrainShape"),
  selectedTerrainWidth: document.getElementById("selectedTerrainWidth"),
  selectedTerrainHeight: document.getElementById("selectedTerrainHeight"),
  selectedTerrainAngle: document.getElementById("selectedTerrainAngle"),
  duplicateTerrain: document.getElementById("duplicateTerrain"),
  deleteTerrain: document.getElementById("deleteTerrain"),
  terrainRules: document.getElementById("terrainRules"),
  openDiceModule: document.getElementById("openDiceModule"),
  diceTray: document.getElementById("diceTray"),
  diceHandle: document.getElementById("diceHandle"),
  diceCount: document.getElementById("diceCount"),
  diceSides: document.getElementById("diceSides"),
  diceTarget: document.getElementById("diceTarget"),
  rollDice: document.getElementById("rollDice"),
  keepSuccessDice: document.getElementById("keepSuccessDice"),
  clearDice: document.getElementById("clearDice"),
  diceResults: document.getElementById("diceResults"),
  diceSummary: document.getElementById("diceSummary"),
  diceLayer: document.getElementById("diceLayer"),
  dicePit: document.getElementById("dicePit"),
  dicePitHandle: document.getElementById("dicePitHandle")
};

const baseSizes = {
  "25x25": [0.98, 0.98],
  "30x30": [1.18, 1.18],
  "40x40": [1.57, 1.57],
  "50x50": [1.97, 1.97],
  "25x50": [0.98, 1.97],
  "30x60": [1.18, 2.36],
  "50x75": [1.97, 2.95],
  "60x100": [2.36, 3.94]
};
const defaultStateKey = "old-world-deployment-default-state";
const commentsStateKey = "old-world-deployment-comments";
const terrainTypes = {
  difficult: {
    label: "困難地形",
    color: "#2f6fbd",
    rule: "移動屬性 -1，最低為 1；衝鋒穿過時擲 2D6 並棄掉最大值；25% 以上模型位於其中時陷入混亂，無排面加值。"
  },
  dangerous: {
    label: "危險地形",
    color: "#8b5a3c",
    rule: "視同困難地形；每個在其中開始、穿過或結束移動的模型需危險地形測試，D6 擲 1 失去 1 點生命值。"
  },
  impassable: {
    label: "不可通過地形",
    color: "#5a5f66",
    rule: "完全阻擋移動，單位必須繞行；若因此無法對齊衝鋒，該衝鋒視為無序衝鋒。"
  },
  lowObstacle: {
    label: "低矮障礙",
    color: "#7d6748",
    rule: "移動視為困難地形；跨越障礙接戰時陷入混亂。防守其後的單位被衝鋒時，非飛行衝鋒者視為無序衝鋒。"
  },
  highObstacle: {
    label: "高聳障礙",
    color: "#4e5662",
    rule: "對移動和近戰而言視為不可通過地形。"
  },
  woods: {
    label: "樹林",
    color: "#3f7a4c",
    rule: "通常可作困難、危險或不可通過地形處理；半數模型在清楚邊界內時獲部分掩護，且會阻擋穿越樹林的視線。"
  },
  hill: {
    label: "山丘",
    color: "#766f63",
    rule: "通常視為開放地形；山上單位可多一排射擊，完全位於山上時可越過非山上單位視線，近戰可能獲高地優勢。"
  },
  decoration: {
    label: "戰場裝飾",
    color: "#8d8f86",
    rule: "最寬點小於 2 寸的小型裝飾；移動和近戰通常忽略，但仍可能遮擋視線。"
  },
  special: {
    label: "特殊地形",
    color: "#7c5fb2",
    rule: "代表重要地標；通常只能使用一個，放在戰場中心 12 寸內，可依接近或占據來控制並提供場景加值。"
  }
};
const terrainShapeLabels = {
  ellipse: "橢圓",
  rect: "矩形",
  linear: "線型"
};

let table = { width: 72, height: 48 };
let view = { scale: 12, x: 40, y: 40 };
let units = [
  makeUnit("Empire State Troops", "player", "25x25", 5, 4, 18, 38, 0, "#2f6f8f"),
  makeUnit("Knights", "player", "30x60", "5", "1", 34, 39, 0, "#236455"),
  makeUnit("Orc Mob", "opponent", "30x30", 6, 4, 45, 9, 180, "#9b4d45")
];
let terrains = [
  makeTerrain("樹林", "woods", "ellipse", 16, 18, 8, 6, -14),
  makeTerrain("山丘", "hill", "ellipse", 52, 30, 10, 6, 18),
  makeTerrain("低矮障礙", "lowObstacle", "linear", 35, 24, 12, 1.2, 0)
];
let selectedId = units[0].id;
let selectedTerrainId = null;
let drag = null;
let measure = null;
let diceDrag = null;
let dicePitDrag = null;
let tableDieDrag = null;
let tableDieMoved = false;
let keptDice = [];
let lastRolledDice = [];
let initialDiceCount = 0;
let showShootingRange = false;
let comments = loadComments();

function makeUnit(name, army, base, files, ranks, x, y, angle, color) {
  const chosenBase = baseSizes[base] ? base : "30x30";
  return {
    id: crypto.randomUUID(),
    name,
    army,
    base: chosenBase,
    files: Number(files),
    ranks: Number(ranks),
    x,
    y,
    angle,
    color: normalizeColor(color) || defaultArmyColor(army),
    shootingRange: 24,
    notes: ""
  };
}

function makeTerrain(name, type, shape, x, y, w, h, angle = 0) {
  const safeType = terrainTypes[type] ? type : "difficult";
  const safeShape = terrainShapeLabels[shape] ? shape : "ellipse";
  const terrain = {
    id: crypto.randomUUID(),
    name: name || terrainTypes[safeType].label,
    type: safeType,
    shape: safeShape,
    x: Number(x) || table.width / 2,
    y: Number(y) || table.height / 2,
    w: clampNumber(w || 6, 1, 24),
    h: clampNumber(h || 4, 1, 18),
    angle: Number(angle) || 0
  };
  clampTerrain(terrain);
  return terrain;
}

function makeDeploymentUnit({ name, army, base, files, ranks, x, y, angle, color, shootingRange, notes }) {
  const unit = makeUnit(name, army, base, files, ranks, x, y, angle, color);
  unit.shootingRange = shootingRange || 0;
  unit.notes = notes || "";
  return unit;
}

function defaultArmyColor(army) {
  return army === "player" ? "#2f6f8f" : "#9b4d45";
}

function normalizeColor(color) {
  return /^#[0-9a-f]{6}$/i.test(color || "") ? color : "";
}

function selectedUnit() {
  return units.find(unit => unit.id === selectedId);
}

function unitDimensions(unit) {
  const [bw, bh] = baseSizes[unit.base];
  return { w: bw * unit.files, h: bh * unit.ranks };
}

function resizeCanvas() {
  const rect = boardWrap.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.max(640, Math.floor(rect.width * ratio));
  canvas.height = Math.max(420, Math.floor(rect.height * ratio));
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  canvas.style.width = `${rect.width}px`;
  canvas.style.height = `${rect.height}px`;
  draw();
}

function resetView() {
  const rect = boardWrap.getBoundingClientRect();
  const scaleX = (rect.width - 72) / table.width;
  const scaleY = (rect.height - 72) / table.height;
  view.scale = Math.max(5, Math.min(scaleX, scaleY));
  view.x = (rect.width - table.width * view.scale) / 2;
  view.y = (rect.height - table.height * view.scale) / 2;
  draw();
}

function worldToScreen(x, y) {
  return { x: view.x + x * view.scale, y: view.y + y * view.scale };
}

function screenToWorld(x, y) {
  return { x: (x - view.x) / view.scale, y: (y - view.y) / view.scale };
}

function draw() {
  const rect = boardWrap.getBoundingClientRect();
  ctx.clearRect(0, 0, rect.width, rect.height);
  drawTable();
  terrains.forEach(drawTerrain);
  drawDeployment();
  drawGrid();
  drawShootingPreview();
  units.forEach(drawUnit);
  drawMeasure();
  updateSelectionPanel();
  updateTerrainPanel();
}

function drawTable() {
  const origin = worldToScreen(0, 0);
  ctx.save();
  ctx.fillStyle = "#b5ad94";
  ctx.strokeStyle = "#544d3f";
  ctx.lineWidth = 2;
  ctx.fillRect(origin.x, origin.y, table.width * view.scale, table.height * view.scale);
  ctx.strokeRect(origin.x, origin.y, table.width * view.scale, table.height * view.scale);

  ctx.fillStyle = "rgba(69, 58, 41, .12)";
  for (let i = 0; i < 90; i += 1) {
    const x = origin.x + pseudo(i, 13) * table.width * view.scale;
    const y = origin.y + pseudo(i, 29) * table.height * view.scale;
    ctx.beginPath();
    ctx.arc(x, y, 1 + pseudo(i, 7) * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawDeployment() {
  const mode = controls.deploymentMode.value;
  if (mode === "none") return;
  const a = worldToScreen(0, 0);
  const w = table.width * view.scale;
  const h = table.height * view.scale;
  ctx.save();
  ctx.globalAlpha = 0.22;
  if (mode === "long") {
    ctx.fillStyle = "#2f6f8f";
    ctx.fillRect(a.x, a.y + h - 12 * view.scale, w, 12 * view.scale);
    ctx.fillStyle = "#9b4d45";
    ctx.fillRect(a.x, a.y, w, 12 * view.scale);
  }
  if (mode === "short") {
    ctx.fillStyle = "#2f6f8f";
    ctx.fillRect(a.x, a.y, 12 * view.scale, h);
    ctx.fillStyle = "#9b4d45";
    ctx.fillRect(a.x + w - 12 * view.scale, a.y, 12 * view.scale, h);
  }
  if (mode === "diagonal") {
    ctx.fillStyle = "#2f6f8f";
    ctx.beginPath();
    ctx.moveTo(a.x, a.y + h);
    ctx.lineTo(a.x, a.y + h - 18 * view.scale);
    ctx.lineTo(a.x + w - 18 * view.scale, a.y);
    ctx.lineTo(a.x + w, a.y);
    ctx.lineTo(a.x + w, a.y + h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#9b4d45";
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(a.x + 18 * view.scale, a.y);
    ctx.lineTo(a.x + w, a.y + h - 18 * view.scale);
    ctx.lineTo(a.x + w, a.y + h);
    ctx.lineTo(a.x, a.y + h);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawGrid() {
  const grid = Number(controls.gridSize.value);
  if (!grid) return;
  const a = worldToScreen(0, 0);
  ctx.save();
  ctx.strokeStyle = grid >= 6 ? "rgba(32, 28, 20, .26)" : "rgba(32, 28, 20, .11)";
  ctx.lineWidth = grid >= 6 ? 1.2 : 0.7;
  for (let x = 0; x <= table.width; x += grid) {
    const sx = a.x + x * view.scale;
    line(sx, a.y, sx, a.y + table.height * view.scale);
  }
  for (let y = 0; y <= table.height; y += grid) {
    const sy = a.y + y * view.scale;
    line(a.x, sy, a.x + table.width * view.scale, sy);
  }
  ctx.restore();
}

function drawTerrain(terrain) {
  const p = worldToScreen(terrain.x, terrain.y);
  const w = terrain.w * view.scale;
  const h = terrain.h * view.scale;
  const selected = terrain.id === selectedTerrainId;
  const info = terrainTypes[terrain.type] || terrainTypes.difficult;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(terrain.angle * Math.PI / 180);
  ctx.fillStyle = hexToRgba(info.color, terrain.type === "impassable" ? 0.58 : 0.42);
  ctx.strokeStyle = selected ? "#fff4a3" : hexToRgba(info.color, 0.92);
  ctx.lineWidth = selected ? 3 : 1.6;

  if (terrain.shape === "ellipse") {
    ctx.beginPath();
    ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2);
  } else {
    roundedRect(-w / 2, -h / 2, w, h, terrain.shape === "linear" ? 2 : 6);
  }
  ctx.fill();
  ctx.stroke();

  if (terrain.type === "woods") drawTerrainTexture("tree", w, h, terrain.shape);
  if (terrain.type === "hill") drawTerrainTexture("ridge", w, h, terrain.shape);
  if (terrain.type === "dangerous") drawTerrainTexture("danger", w, h, terrain.shape);

  ctx.fillStyle = "#fff";
  ctx.strokeStyle = "rgba(17, 24, 39, .52)";
  ctx.lineWidth = 3;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "700 12px Segoe UI, Arial";
  const label = terrain.name || info.label;
  ctx.strokeText(label, 0, 0, Math.max(38, w - 8));
  ctx.fillText(label, 0, 0, Math.max(38, w - 8));
  ctx.restore();
}

function drawTerrainTexture(kind, w, h, shape) {
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,.38)";
  ctx.fillStyle = "rgba(255,255,255,.25)";
  if (shape === "ellipse") {
    ctx.beginPath();
    ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.clip();
  } else {
    roundedRect(-w / 2, -h / 2, w, h, 6);
    ctx.clip();
  }
  if (kind === "tree") {
    for (let i = 0; i < 14; i += 1) {
      const x = (pseudo(i, 41) - 0.5) * w * 0.86;
      const y = (pseudo(i, 53) - 0.5) * h * 0.76;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(2, Math.min(w, h) * 0.045), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  if (kind === "ridge") {
    const cell = Math.max(8, Math.min(16, Math.min(w, h) * 0.22));
    ctx.fillStyle = "rgba(154, 184, 65, .48)";
    ctx.strokeStyle = "rgba(96, 125, 42, .38)";
    ctx.lineWidth = 1;
    for (let y = -h / 2; y < h / 2; y += cell) {
      for (let x = -w / 2; x < w / 2; x += cell) {
        const jitter = pseudo(Math.round(x + w), Math.round(y + h)) * 0.35;
        if ((Math.floor((x + w / 2) / cell) + Math.floor((y + h / 2) / cell)) % 2 === 0 || jitter > 0.22) {
          ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
          ctx.strokeRect(x + 1, y + 1, cell - 2, cell - 2);
        }
      }
    }
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(w, h) * 0.56);
    gradient.addColorStop(0, "rgba(196, 214, 83, .34)");
    gradient.addColorStop(0.58, "rgba(143, 176, 57, .22)");
    gradient.addColorStop(1, "rgba(91, 110, 48, .05)");
    ctx.fillStyle = gradient;
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.strokeStyle = "rgba(255,255,255,.28)";
    ctx.lineWidth = 1.4;
    line(-w * 0.38, -h * 0.22, w * 0.32, -h * 0.12);
    line(-w * 0.28, h * 0.18, w * 0.38, h * 0.24);
  }
  if (kind === "danger") {
    for (let i = 0; i < 10; i += 1) {
      const x = (pseudo(i, 11) - 0.5) * w * 0.8;
      const y = (pseudo(i, 23) - 0.5) * h * 0.7;
      line(x - 3, y + 3, x + 3, y - 3);
      line(x - 3, y - 3, x + 3, y + 3);
    }
  }
  ctx.restore();
}

function drawUnit(unit) {
  const { w, h } = unitDimensions(unit);
  const p = worldToScreen(unit.x, unit.y);
  const selected = unit.id === selectedId;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(unit.angle * Math.PI / 180);
  ctx.fillStyle = normalizeColor(unit.color) || defaultArmyColor(unit.army);
  ctx.strokeStyle = selected ? "#fff4a3" : "#1f2933";
  ctx.lineWidth = selected ? 3 : 1.5;
  roundedRect(-w * view.scale / 2, -h * view.scale / 2, w * view.scale, h * view.scale, 4);
  ctx.fill();
  ctx.stroke();
  drawFacingMarker(w, h);

  const [bw, bh] = baseSizes[unit.base];
  ctx.strokeStyle = "rgba(255,255,255,.34)";
  ctx.lineWidth = 1;
  for (let x = 1; x < unit.files; x += 1) {
    const sx = -w * view.scale / 2 + x * bw * view.scale;
    line(sx, -h * view.scale / 2, sx, h * view.scale / 2);
  }
  for (let y = 1; y < unit.ranks; y += 1) {
    const sy = -h * view.scale / 2 + y * bh * view.scale;
    line(-w * view.scale / 2, sy, w * view.scale / 2, sy);
  }

  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "600 12px Segoe UI, Arial";
  ctx.fillText(unit.name, 0, 0, Math.max(34, w * view.scale - 8));
  ctx.restore();
}

function drawFacingMarker(w, h) {
  const size = Math.max(8, Math.min(16, w * view.scale * 0.22));
  const front = -h * view.scale / 2;
  ctx.save();
  ctx.fillStyle = "#fff4a3";
  ctx.strokeStyle = "#1f2933";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, front - size * 0.72);
  ctx.lineTo(-size * 0.62, front + size * 0.42);
  ctx.lineTo(size * 0.62, front + size * 0.42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawShootingPreview() {
  const unit = selectedUnit();
  if (!showShootingRange || !unit || !unit.shootingRange) return;
  const front = unitFrontSegment(unit);
  const basis = unitBasis(unit.angle);
  const points = visibleShootingPreviewBoundary(front, basis, unit.shootingRange)
    .map(point => worldToScreen(point.x, point.y));

  ctx.save();
  ctx.fillStyle = "rgba(219, 164, 62, .18)";
  ctx.strokeStyle = "rgba(126, 82, 18, .78)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  points.slice(1).forEach(point => ctx.lineTo(point.x, point.y));
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  shootingTargets(unit, front).forEach(target => {
    const p = worldToScreen(target.x, target.y);
    ctx.strokeStyle = "rgba(178, 44, 44, .9)";
    ctx.fillStyle = "rgba(178, 44, 44, .12)";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    const source = nearestPointOnSegment({ x: target.x, y: target.y }, front.left, front.right);
    const sourceScreen = worldToScreen(source.x, source.y);
    ctx.moveTo(sourceScreen.x, sourceScreen.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  });
  ctx.restore();
}

function shootingPreviewBoundary(front, basis, range) {
  const halfWidth = front.width / 2;
  const points = [
    localFrontPoint(front, basis, halfWidth, 0),
    localFrontPoint(front, basis, -halfWidth, 0)
  ];

  for (let i = 0; i <= 20; i += 1) {
    const offset = (-45 + i * 90 / 20) * Math.PI / 180;
    points.push({
      x: front.center.x + basis.left.x * Math.sin(offset) * range + basis.forward.x * Math.cos(offset) * range,
      y: front.center.y + basis.left.y * Math.sin(offset) * range + basis.forward.y * Math.cos(offset) * range
    });
  }

  return points;
}

function visibleShootingPreviewBoundary(front, basis, range) {
  const halfWidth = front.width / 2;
  const points = [
    localFrontPoint(front, basis, halfWidth, 0),
    localFrontPoint(front, basis, -halfWidth, 0)
  ];

  for (let i = 0; i <= 72; i += 1) {
    const offset = (-45 + i * 90 / 72) * Math.PI / 180;
    const direction = {
      x: basis.left.x * Math.sin(offset) + basis.forward.x * Math.cos(offset),
      y: basis.left.y * Math.sin(offset) + basis.forward.y * Math.cos(offset)
    };
    const visibleRange = blockedShootingDistance(front.center, direction, range);
    points.push({
      x: front.center.x + direction.x * visibleRange,
      y: front.center.y + direction.y * visibleRange
    });
  }

  return points;
}

function blockedShootingDistance(origin, direction, range) {
  let best = range;
  blockingTerrainsForRay(origin).forEach(terrain => {
    const distance = rayTerrainDistance(origin, direction, range, terrain);
    if (distance !== null) best = Math.min(best, distance);
  });
  return best;
}

function blockingTerrainsForRay(origin) {
  return terrains.filter(terrain => terrainBlocksLineOfSight(terrain) && !pointInTerrain(origin, terrain));
}

function terrainBlocksLineOfSight(terrain) {
  return ["woods", "hill", "impassable", "highObstacle", "special"].includes(terrain.type);
}

function rayTerrainDistance(origin, direction, range, terrain) {
  const step = Math.max(0.2, range / 180);
  let previous = 0;
  for (let distance = step; distance <= range; distance += step) {
    const point = {
      x: origin.x + direction.x * distance,
      y: origin.y + direction.y * distance
    };
    if (pointInTerrain(point, terrain)) {
      let low = previous;
      let high = distance;
      for (let i = 0; i < 8; i += 1) {
        const mid = (low + high) / 2;
        const midPoint = {
          x: origin.x + direction.x * mid,
          y: origin.y + direction.y * mid
        };
        if (pointInTerrain(midPoint, terrain)) high = mid;
        else low = mid;
      }
      return Math.max(0, high);
    }
    previous = distance;
  }
  return null;
}

function localFrontPoint(front, basis, side, forward) {
  return {
    x: front.center.x + basis.left.x * side + basis.forward.x * forward,
    y: front.center.y + basis.left.y * side + basis.forward.y * forward
  };
}

function drawMeasure() {
  if (!measure) return;
  const a = worldToScreen(measure.start.x, measure.start.y);
  const b = worldToScreen(measure.end.x, measure.end.y);
  const distance = Math.hypot(measure.end.x - measure.start.x, measure.end.y - measure.start.y);
  ctx.save();
  ctx.strokeStyle = "#111827";
  ctx.fillStyle = "#111827";
  ctx.lineWidth = 2;
  line(a.x, a.y, b.x, b.y);
  ctx.beginPath();
  ctx.arc(a.x, a.y, 4, 0, Math.PI * 2);
  ctx.arc(b.x, b.y, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "700 14px Segoe UI, Arial";
  ctx.fillText(`${distance.toFixed(1)}"`, (a.x + b.x) / 2 + 10, (a.y + b.y) / 2 - 10);
  ctx.restore();
}

function line(x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function roundedRect(x, y, w, h, r) {
  const radius = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function pseudo(seed, salt) {
  return (Math.sin(seed * 928.21 + salt * 37.1) + 1) / 2;
}

function hexToRgba(hex, alpha) {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex || "");
  if (!match) return `rgba(35, 100, 85, ${alpha})`;
  const value = Number.parseInt(match[1], 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function hitTest(world) {
  for (let i = units.length - 1; i >= 0; i -= 1) {
    const unit = units[i];
    const { w, h } = unitDimensions(unit);
    const dx = world.x - unit.x;
    const dy = world.y - unit.y;
    const angle = -unit.angle * Math.PI / 180;
    const rx = dx * Math.cos(angle) - dy * Math.sin(angle);
    const ry = dx * Math.sin(angle) + dy * Math.cos(angle);
    if (Math.abs(rx) <= w / 2 && Math.abs(ry) <= h / 2) return unit;
  }
  return null;
}

function hitTestTerrain(world) {
  for (let i = terrains.length - 1; i >= 0; i -= 1) {
    const terrain = terrains[i];
    if (pointInTerrain(world, terrain)) return terrain;
  }
  return null;
}

function pointInTerrain(point, terrain) {
  const local = localTerrainPoint(point, terrain);
  const hw = terrain.w / 2;
  const hh = terrain.h / 2;
  if (terrain.shape === "ellipse") {
    if (!hw || !hh) return false;
    return (local.x * local.x) / (hw * hw) + (local.y * local.y) / (hh * hh) <= 1;
  }
  return Math.abs(local.x) <= hw && Math.abs(local.y) <= hh;
}

function localTerrainPoint(point, terrain) {
  const dx = point.x - terrain.x;
  const dy = point.y - terrain.y;
  const angle = -terrain.angle * Math.PI / 180;
  return {
    x: dx * Math.cos(angle) - dy * Math.sin(angle),
    y: dx * Math.sin(angle) + dy * Math.cos(angle)
  };
}

function updateSelectionPanel() {
  const unit = selectedUnit();
  controls.emptySelection.hidden = Boolean(unit);
  controls.selectionControls.hidden = !unit;
  if (!unit || document.activeElement.closest("#selectionControls")) return;
  controls.selectedName.value = unit.name;
  controls.selectedColor.value = normalizeColor(unit.color) || defaultArmyColor(unit.army);
  controls.selectedFiles.value = unit.files;
  controls.selectedRanks.value = unit.ranks;
  controls.selectedAngle.value = unit.angle;
  controls.shootingRange.value = unit.shootingRange || 0;
}

function selectedTerrain() {
  return terrains.find(terrain => terrain.id === selectedTerrainId);
}

function updateTerrainPanel() {
  const terrain = selectedTerrain();
  controls.emptyTerrainSelection.hidden = Boolean(terrain);
  controls.terrainControls.hidden = true;
  controls.terrainQuickControls.hidden = !terrain;
  if (terrain && !document.activeElement.closest("#terrainControls, #terrainQuickControls")) {
    controls.selectedTerrainName.value = terrain.name;
    setSelectValue(controls.selectedTerrainType, terrain.type);
    setSelectValue(controls.selectedTerrainShape, terrain.shape);
    controls.selectedTerrainWidth.value = terrain.w;
    controls.selectedTerrainHeight.value = terrain.h;
    controls.selectedTerrainAngle.value = terrain.angle;
  }
  renderTerrainRules(terrain);
}

function renderTerrainRules(terrain) {
  const unit = selectedUnit();
  const unitRules = unit ? terrainEffectsForUnit(unit) : [];
  const terrainRule = terrain ? [terrainRuleHtml(terrain)] : [];
  const unitRuleHtml = unitRules.map(effect => `<div class="rule-chip">${effect}</div>`);
  controls.terrainRules.innerHTML = [...terrainRule, ...unitRuleHtml].join("");
}

function terrainRuleHtml(terrain) {
  const info = terrainTypes[terrain.type] || terrainTypes.difficult;
  return `<div class="rule-chip"><strong>${escapeHtml(terrain.name || info.label)}</strong>：${info.rule}</div>`;
}

function terrainEffectsForUnit(unit) {
  const touched = terrains.filter(terrain => terrainTouchesUnit(terrain, unit));
  if (!touched.length) return ["<strong>所選單位</strong>：目前未接觸地形。"];
  return touched.map(terrain => {
    const info = terrainTypes[terrain.type] || terrainTypes.difficult;
    return `<strong>${escapeHtml(unit.name)}</strong> 位於/接觸 ${escapeHtml(terrain.name || info.label)}：${info.rule}`;
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function terrainTouchesUnit(terrain, unit) {
  return unitSamplePoints(unit).some(point => pointInTerrain(point, terrain));
}

function unitSamplePoints(unit) {
  const { w, h } = unitDimensions(unit);
  const basis = unitBasis(unit.angle);
  const samples = [{ x: 0, y: 0 }];
  [-1, 1].forEach(side => {
    [-1, 1].forEach(front => {
      samples.push({
        x: basis.left.x * side * w / 2 + basis.forward.x * front * h / 2,
        y: basis.left.y * side * w / 2 + basis.forward.y * front * h / 2
      });
    });
  });
  return samples.map(offset => ({ x: unit.x + offset.x, y: unit.y + offset.y }));
}

function clampUnit(unit) {
  unit.x = Math.max(0, Math.min(table.width, unit.x));
  unit.y = Math.max(0, Math.min(table.height, unit.y));
}

function clampTerrain(terrain) {
  terrain.w = clampNumber(terrain.w, 1, 24);
  terrain.h = clampNumber(terrain.h, 0.5, 18);
  terrain.x = Math.max(terrain.w / 2, Math.min(table.width - terrain.w / 2, terrain.x));
  terrain.y = Math.max(terrain.h / 2, Math.min(table.height - terrain.h / 2, terrain.y));
}

function generateRuleTerrain() {
  const types = ["woods", "woods", "difficult", "hill", "hill", "impassable"];
  const generated = [];
  for (let i = 0; i < types.length; i += 1) {
    const type = types[i];
    const size = terrainSizeFor(type, i + types.length);
    const position = terrainPositionFor(type, size, generated, i);
    generated.push(makeTerrain(
      terrainTypes[type].label,
      type,
      "ellipse",
      position.x,
      position.y,
      size.w,
      size.h,
      Math.round((pseudo(i, 83) - 0.5) * 70)
    ));
  }
  return generated;
}

function terrainSizeFor(type, index) {
  if (type === "lowObstacle" || type === "highObstacle") {
    return { w: 8 + Math.round(pseudo(index, 17) * 8), h: 1.2 };
  }
  if (type === "decoration") return { w: 1.8, h: 1.4 };
  if (type === "special") return { w: 6, h: 6 };
  return {
    w: 4 + Math.round(pseudo(index, 19) * 6),
    h: 3 + Math.round(pseudo(index, 31) * 5)
  };
}

function terrainPositionFor(type, size, existing, index) {
  const center = { x: table.width / 2, y: table.height / 2 };
  if (type === "special") {
    const radius = 5 + pseudo(index, 37) * 6;
    const angle = pseudo(index, 43) * Math.PI * 2;
    return {
      x: center.x + Math.cos(angle) * radius,
      y: center.y + Math.sin(angle) * radius
    };
  }

  for (let attempt = 0; attempt < 48; attempt += 1) {
    const seed = index * 53 + attempt;
    const point = {
      x: size.w / 2 + pseudo(seed, 7) * (table.width - size.w),
      y: size.h / 2 + pseudo(seed, 13) * (table.height - size.h)
    };
    const awayFromCenter = Math.hypot(point.x - center.x, point.y - center.y) >= 12;
    const awayFromTerrain = existing.every(terrain => Math.hypot(point.x - terrain.x, point.y - terrain.y) >= 12);
    if (awayFromCenter && awayFromTerrain) return point;
  }

  return {
    x: size.w / 2 + pseudo(index, 59) * (table.width - size.w),
    y: size.h / 2 + pseudo(index, 61) * (table.height - size.h)
  };
}

function pointerWorld(event) {
  const rect = canvas.getBoundingClientRect();
  return screenToWorld(event.clientX - rect.left, event.clientY - rect.top);
}

canvas.addEventListener("pointerdown", event => {
  const world = pointerWorld(event);
  if (event.shiftKey) {
    measure = { start: world, end: world };
    draw();
    return;
  }
  const unit = hitTest(world);
  const terrain = unit ? null : hitTestTerrain(world);
  selectedId = unit?.id || null;
  selectedTerrainId = terrain?.id || null;
  if (unit) {
    drag = { kind: "unit", id: unit.id, dx: world.x - unit.x, dy: world.y - unit.y };
    canvas.classList.add("dragging");
    canvas.setPointerCapture(event.pointerId);
  } else if (terrain) {
    drag = { kind: "terrain", id: terrain.id, dx: world.x - terrain.x, dy: world.y - terrain.y };
    canvas.classList.add("dragging");
    canvas.setPointerCapture(event.pointerId);
  }
  draw();
});

canvas.addEventListener("pointermove", event => {
  const world = pointerWorld(event);
  if (measure) {
    measure.end = world;
    controls.statusText.textContent = `量距：${Math.hypot(measure.end.x - measure.start.x, measure.end.y - measure.start.y).toFixed(1)} 吋`;
    draw();
    return;
  }
  if (!drag) return;
  if (drag.kind === "terrain") {
    const terrain = terrains.find(item => item.id === drag.id);
    if (!terrain) return;
    terrain.x = world.x - drag.dx;
    terrain.y = world.y - drag.dy;
    clampTerrain(terrain);
    controls.statusText.textContent = `${terrain.name}: x ${terrain.x.toFixed(1)}", y ${terrain.y.toFixed(1)}"`;
    draw();
    return;
  }
  const unit = units.find(item => item.id === drag.id);
  if (!unit) return;
  unit.x = world.x - drag.dx;
  unit.y = world.y - drag.dy;
  clampUnit(unit);
  controls.statusText.textContent = `${unit.name}: x ${unit.x.toFixed(1)}", y ${unit.y.toFixed(1)}"`;
  draw();
});

canvas.addEventListener("pointerup", event => {
  drag = null;
  measure = null;
  canvas.classList.remove("dragging");
  try {
    canvas.releasePointerCapture?.(event.pointerId);
  } catch (_error) {
    // Pointer capture is only set for unit dragging.
  }
  controls.statusText.textContent = "拖曳單位移動，按住 Shift 拖曳可量距";
  draw();
});

controls.addUnit.addEventListener("click", () => {
  const x = controls.unitArmy.value === "player" ? table.width / 2 : table.width / 2;
  const y = controls.unitArmy.value === "player" ? table.height - 7 : 7;
  const unit = makeUnit(
    controls.unitName.value.trim() || "Unnamed Unit",
    controls.unitArmy.value,
    controls.baseSize.value,
    controls.unitFiles.value,
    controls.unitRanks.value,
    x,
    y,
    controls.unitArmy.value === "player" ? 0 : 180,
    controls.unitColor.value
  );
  units.push(unit);
  selectedId = unit.id;
  closeAddUnitModal();
  draw();
});

controls.openAddUnitModal.addEventListener("click", () => {
  controls.addUnitModal.hidden = false;
  controls.unitName.focus();
});

controls.closeAddUnitModal.addEventListener("click", closeAddUnitModal);
controls.cancelAddUnit.addEventListener("click", closeAddUnitModal);
controls.addUnitModal.addEventListener("click", event => {
  if (event.target === controls.addUnitModal) closeAddUnitModal();
});

function closeAddUnitModal() {
  controls.addUnitModal.hidden = true;
  controls.openAddUnitModal.focus();
}

controls.openTerrainModal.addEventListener("click", () => {
  controls.terrainModal.hidden = false;
  controls.closeTerrainModal.focus();
  updateTerrainPanel();
});

controls.closeTerrainModal.addEventListener("click", closeTerrainModal);
controls.terrainModal.addEventListener("click", event => {
  if (event.target === controls.terrainModal) closeTerrainModal();
});

function closeTerrainModal() {
  controls.terrainModal.hidden = true;
  controls.openTerrainModal.focus();
}

controls.openCommentsModal.addEventListener("click", () => {
  controls.commentsModal.hidden = false;
  renderComments();
  controls.commentText.focus();
});

controls.closeCommentsModal.addEventListener("click", closeCommentsModal);
controls.commentsModal.addEventListener("click", event => {
  if (event.target === controls.commentsModal) closeCommentsModal();
});

controls.addComment.addEventListener("click", addComment);
controls.commentText.addEventListener("keydown", event => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    addComment();
  }
});

controls.clearComments.addEventListener("click", () => {
  comments = [];
  saveComments();
  renderComments();
});

controls.commentsList.addEventListener("click", event => {
  const button = event.target.closest("[data-delete-comment]");
  if (!button) return;
  comments = comments.filter(comment => comment.id !== button.dataset.deleteComment);
  saveComments();
  renderComments();
});

function closeCommentsModal() {
  controls.commentsModal.hidden = true;
  controls.openCommentsModal.focus();
}

function addComment() {
  const text = controls.commentText.value.trim();
  if (!text) return;
  comments.unshift({
    id: crypto.randomUUID(),
    text,
    createdAt: new Date().toISOString()
  });
  controls.commentText.value = "";
  saveComments();
  renderComments();
}

function renderComments() {
  if (!comments.length) {
    controls.commentsList.innerHTML = `<div class="muted">尚無留言</div>`;
    return;
  }
  controls.commentsList.innerHTML = comments.map(comment => `
    <article class="comment-item">
      <div>
        <time>${formatCommentTime(comment.createdAt)}</time>
        <p>${escapeHtml(comment.text).replaceAll("\n", "<br>")}</p>
      </div>
      <button type="button" title="刪除留言" data-delete-comment="${comment.id}">⌫</button>
    </article>
  `).join("");
}

function loadComments() {
  try {
    const raw = localStorage.getItem(commentsStateKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(comment => comment?.text) : [];
  } catch (_error) {
    localStorage.removeItem(commentsStateKey);
    return [];
  }
}

function saveComments() {
  localStorage.setItem(commentsStateKey, JSON.stringify(comments));
}

function formatCommentTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("zh-Hant", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}

controls.importArmyList.addEventListener("click", async () => {
  const file = controls.armyFile.files?.[0];
  if (!file) {
    controls.statusText.textContent = "請先選擇 .owb.json 或 .json 軍表檔";
    return;
  }

  try {
    const text = await file.text();
    const roster = JSON.parse(text);
    const imported = importOwbRoster(roster, {
      army: controls.importArmy.value,
      replace: controls.importMode.value === "replace"
    });
    controls.statusText.textContent = `已匯入 ${imported.length} 個單位：${roster.name || file.name}`;
  } catch (error) {
    controls.statusText.textContent = `匯入失敗：${error.message}`;
  }
});

controls.tableSize.addEventListener("change", () => {
  const [width, height] = controls.tableSize.value.split("x").map(Number);
  table = { width, height };
  controls.tableLabel.textContent = `${width} x ${height} 吋戰場`;
  units.forEach(clampUnit);
  terrains.forEach(clampTerrain);
  resetView();
});

controls.deploymentMode.addEventListener("change", draw);
controls.gridSize.addEventListener("change", draw);
controls.saveDefaultState.addEventListener("click", saveDefaultState);
controls.resetView.addEventListener("click", resetView);

controls.clearUnits.addEventListener("click", () => {
  units = [];
  selectedId = null;
  draw();
});

controls.addTerrain.addEventListener("click", () => {
  const type = controls.terrainType.value;
  const size = terrainSizeFor(type, terrains.length);
  const terrain = makeTerrain(
    terrainTypes[type]?.label || "地形",
    type,
    controls.terrainShape.value,
    table.width / 2,
    table.height / 2,
    size.w,
    size.h,
    0
  );
  terrains.push(terrain);
  selectedId = null;
  selectedTerrainId = terrain.id;
  controls.statusText.textContent = `新增 ${terrain.name}`;
  draw();
});

controls.randomTerrain.addEventListener("click", () => {
  terrains = generateRuleTerrain();
  selectedTerrainId = terrains[0]?.id || null;
  selectedId = null;
  controls.statusText.textContent = `依長邊每 12 吋一塊地形生成 ${terrains.length} 塊地形`;
  draw();
});

controls.clearTerrain.addEventListener("click", () => {
  terrains = [];
  selectedTerrainId = null;
  draw();
});

controls.selectedTerrainName.addEventListener("input", () => {
  const terrain = selectedTerrain();
  if (terrain) terrain.name = controls.selectedTerrainName.value;
  draw();
});

controls.selectedTerrainType.addEventListener("change", () => {
  const terrain = selectedTerrain();
  if (terrain) terrain.type = controls.selectedTerrainType.value;
  draw();
});

controls.selectedTerrainShape.addEventListener("change", () => {
  const terrain = selectedTerrain();
  if (terrain) terrain.shape = controls.selectedTerrainShape.value;
  draw();
});

controls.selectedTerrainWidth.addEventListener("input", () => {
  const terrain = selectedTerrain();
  if (terrain) {
    terrain.w = Number(controls.selectedTerrainWidth.value);
    clampTerrain(terrain);
  }
  draw();
});

controls.selectedTerrainHeight.addEventListener("input", () => {
  const terrain = selectedTerrain();
  if (terrain) {
    terrain.h = Number(controls.selectedTerrainHeight.value);
    clampTerrain(terrain);
  }
  draw();
});

controls.selectedTerrainAngle.addEventListener("input", () => {
  const terrain = selectedTerrain();
  if (terrain) terrain.angle = Number(controls.selectedTerrainAngle.value);
  draw();
});

controls.duplicateTerrain.addEventListener("click", () => {
  const terrain = selectedTerrain();
  if (!terrain) return;
  const copy = makeTerrain(
    `${terrain.name} Copy`,
    terrain.type,
    terrain.shape,
    terrain.x + 2,
    terrain.y + 2,
    terrain.w,
    terrain.h,
    terrain.angle
  );
  terrains.push(copy);
  selectedTerrainId = copy.id;
  selectedId = null;
  controls.statusText.textContent = `已複製 ${terrain.name}`;
  draw();
});

controls.deleteTerrain.addEventListener("click", () => {
  terrains = terrains.filter(terrain => terrain.id !== selectedTerrainId);
  selectedTerrainId = null;
  draw();
});

controls.selectedName.addEventListener("input", () => {
  const unit = selectedUnit();
  if (unit) unit.name = controls.selectedName.value;
  draw();
});

controls.selectedColor.addEventListener("input", () => {
  const unit = selectedUnit();
  if (unit) unit.color = controls.selectedColor.value;
  draw();
});

controls.unitArmy.addEventListener("change", () => {
  controls.unitColor.value = defaultArmyColor(controls.unitArmy.value);
});

controls.selectedFiles.addEventListener("input", () => {
  const unit = selectedUnit();
  if (unit) unit.files = Number(controls.selectedFiles.value);
  draw();
});

controls.selectedRanks.addEventListener("input", () => {
  const unit = selectedUnit();
  if (unit) unit.ranks = Number(controls.selectedRanks.value);
  draw();
});

controls.selectedAngle.addEventListener("input", () => {
  const unit = selectedUnit();
  if (unit) unit.angle = Number(controls.selectedAngle.value);
  draw();
});

controls.shootingRange.addEventListener("input", () => {
  const unit = selectedUnit();
  if (unit) unit.shootingRange = Math.max(0, Number(controls.shootingRange.value) || 0);
  draw();
});

controls.toggleShootingRange.addEventListener("click", () => {
  showShootingRange = !showShootingRange;
  controls.toggleShootingRange.classList.toggle("active", showShootingRange);
  draw();
});

controls.rotateLeft.addEventListener("click", () => rotateSelected(-15));
controls.rotateRight.addEventListener("click", () => rotateSelected(15));
controls.moveForward.addEventListener("click", () => moveSelected("forward"));
controls.moveBackward.addEventListener("click", () => moveSelected("backward"));
controls.moveLeft.addEventListener("click", () => moveSelected("left"));
controls.moveRight.addEventListener("click", () => moveSelected("right"));
controls.pivotLeft.addEventListener("click", () => wheelSelected("left"));
controls.pivotRight.addEventListener("click", () => wheelSelected("right"));
controls.narrowFormation.addEventListener("click", () => adjustFormation(-1, 0));
controls.widenFormation.addEventListener("click", () => adjustFormation(1, 0));
controls.shallowFormation.addEventListener("click", () => adjustFormation(0, -1));
controls.deepenFormation.addEventListener("click", () => adjustFormation(0, 1));

function adjustFormation(filesDelta, ranksDelta) {
  const unit = selectedUnit();
  if (!unit) return;
  unit.files = clampNumber(unit.files + filesDelta, 1, 20);
  unit.ranks = clampNumber(unit.ranks + ranksDelta, 1, 12);
  controls.statusText.textContent = `${unit.name}: ${unit.files} 橫排 x ${unit.ranks} 縱深`;
  draw();
}

function clampNumber(value, min, max) {
  return Math.max(min, Math.min(max, Number(value) || min));
}

function rotateSelected(delta) {
  const unit = selectedUnit();
  if (!unit) return;
  unit.angle = (unit.angle + delta + 360) % 360;
  draw();
}

function moveSelected(direction) {
  const unit = selectedUnit();
  if (!unit) return;
  const distance = Math.max(0, Number(controls.moveDistance.value) || 0);
  const basis = unitBasis(unit.angle);
  const vectors = {
    forward: basis.forward,
    backward: { x: -basis.forward.x, y: -basis.forward.y },
    left: basis.left,
    right: { x: -basis.left.x, y: -basis.left.y }
  };
  const vector = vectors[direction];
  unit.x += vector.x * distance;
  unit.y += vector.y * distance;
  clampUnit(unit);
  controls.statusText.textContent = `${unit.name}: ${moveLabel(direction)} ${distance.toFixed(1)} 吋`;
  draw();
}

function wheelSelected(fixedSide) {
  const unit = selectedUnit();
  if (!unit) return;
  const distance = Math.max(0, Number(controls.moveDistance.value) || 0);
  const radius = wheelRadius(unit);
  const angle = radius > 0 ? distance / radius * 180 / Math.PI : 0;
  const delta = fixedSide === "left" ? -angle : angle;
  const pivot = unitWheelPivot(unit, fixedSide);
  const rotatedCenter = rotatePoint({ x: unit.x, y: unit.y }, pivot, delta);
  unit.x = rotatedCenter.x;
  unit.y = rotatedCenter.y;
  unit.angle = (unit.angle + delta + 360) % 360;
  controls.statusText.textContent = `${unit.name}: ${fixedSide === "left" ? "左" : "右"}端固定軸心迴旋，另一端移動 ${distance.toFixed(1)} 吋 (${angle.toFixed(1)} 度)`;
  draw();
}

function unitBasis(angle) {
  const radians = angle * Math.PI / 180;
  return {
    forward: { x: Math.sin(radians), y: -Math.cos(radians) },
    left: { x: -Math.cos(radians), y: -Math.sin(radians) }
  };
}

function unitWheelPivot(unit, fixedSide) {
  const { w, h } = unitDimensions(unit);
  const [bw, bh] = baseSizes[unit.base];
  const basis = unitBasis(unit.angle);
  const sideSign = fixedSide === "left" ? 1 : -1;
  return {
    x: unit.x + basis.forward.x * (h / 2 - bh / 2) + basis.left.x * sideSign * (w / 2 - bw / 2),
    y: unit.y + basis.forward.y * (h / 2 - bh / 2) + basis.left.y * sideSign * (w / 2 - bw / 2)
  };
}

function wheelRadius(unit) {
  const { w } = unitDimensions(unit);
  const [bw] = baseSizes[unit.base];
  return Math.max(0, w - bw);
}

function rotatePoint(point, pivot, angle) {
  const radians = angle * Math.PI / 180;
  const dx = point.x - pivot.x;
  const dy = point.y - pivot.y;
  return {
    x: pivot.x + dx * Math.cos(radians) - dy * Math.sin(radians),
    y: pivot.y + dx * Math.sin(radians) + dy * Math.cos(radians)
  };
}

function moveLabel(direction) {
  return {
    forward: "直走",
    backward: "後撤",
    left: "左橫移",
    right: "右橫移"
  }[direction];
}

function unitFrontSegment(unit) {
  const { w, h } = unitDimensions(unit);
  const basis = unitBasis(unit.angle);
  const center = {
    x: unit.x + basis.forward.x * h / 2,
    y: unit.y + basis.forward.y * h / 2
  };
  return {
    center,
    width: w,
    left: {
      x: center.x + basis.left.x * w / 2,
      y: center.y + basis.left.y * w / 2
    },
    right: {
      x: center.x - basis.left.x * w / 2,
      y: center.y - basis.left.y * w / 2
    }
  };
}

function shootingTargets(shooter, front) {
  const basis = unitBasis(shooter.angle);
  return units.filter(unit => {
    if (unit.id === shooter.id || unit.army === shooter.army) return false;
    const dx = unit.x - front.center.x;
    const dy = unit.y - front.center.y;
    const forwardDistance = dx * basis.forward.x + dy * basis.forward.y;
    const sideDistance = Math.abs(dx * basis.left.x + dy * basis.left.y);
    const distance = Math.hypot(dx, dy);
    return forwardDistance >= 0
      && distance <= shooter.shootingRange
      && sideDistance <= forwardDistance
      && !lineOfSightBlockedByTerrain(
        nearestPointOnSegment({ x: unit.x, y: unit.y }, front.left, front.right),
        { x: unit.x, y: unit.y }
      );
  });
}

function lineOfSightBlockedByTerrain(source, target) {
  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const distance = Math.hypot(dx, dy);
  if (!distance) return false;
  const direction = { x: dx / distance, y: dy / distance };
  return terrains.some(terrain => {
    if (!terrainBlocksLineOfSight(terrain)) return false;
    if (pointInTerrain(source, terrain) || pointInTerrain(target, terrain)) return false;
    const blockedAt = rayTerrainDistance(source, direction, distance, terrain);
    return blockedAt !== null && blockedAt < distance - 0.1;
  });
}

function nearestPointOnSegment(point, a, b) {
  const abx = b.x - a.x;
  const aby = b.y - a.y;
  const lengthSquared = abx * abx + aby * aby;
  if (!lengthSquared) return { ...a };
  const t = Math.max(0, Math.min(1, ((point.x - a.x) * abx + (point.y - a.y) * aby) / lengthSquared));
  return {
    x: a.x + abx * t,
    y: a.y + aby * t
  };
}

function importOwbRoster(roster, options) {
  const entries = rosterEntries(roster);
  if (!entries.length) throw new Error("找不到可匯入的單位");

  const imported = entries.map((entry, index) => {
    const deployment = inferDeployment(entry.unit, entry.category);
    const position = deploymentPosition(index, deployment, options.army);
    const points = unitCost(entry.unit);
    const mount = activeName(entry.unit.mounts);
    const name = [entry.unit.name_en || "Unnamed Unit", mount && `on ${mount}`]
      .filter(Boolean)
      .join(" ");
    const label = points ? `${name} - ${points} pts` : name;

    return makeDeploymentUnit({
      name: label,
      army: options.army,
      base: deployment.base,
      files: deployment.files,
      ranks: deployment.ranks,
      x: position.x,
      y: position.y,
      angle: options.army === "player" ? 0 : 180,
      shootingRange: inferShootingRange(entry.unit),
      notes: buildUnitNotes(entry.unit, entry.category, points)
    });
  });

  if (options.replace) units = [];
  units.push(...imported);
  selectedId = imported[0]?.id || units[0]?.id || null;
  draw();
  return imported;
}

function rosterEntries(roster) {
  return ["characters", "core", "special", "rare", "mercenaries", "allies"]
    .flatMap(category => (roster[category] || []).map(unit => ({ category, unit })));
}

function inferDeployment(unit, category) {
  const count = unit.strength ? Number(unit.strength) : 1;
  const name = (unit.name_en || "").toLowerCase();
  const mount = (activeName(unit.mounts) || "").toLowerCase();
  const combined = `${name} ${mount}`;

  if (combined.includes("dragon")) return { base: "60x100", files: 1, ranks: 1 };
  if (combined.includes("phoenix")) return { base: "50x75", files: 1, ranks: 1 };
  if (combined.includes("merwyrm")) return { base: "60x100", files: 1, ranks: 1 };
  if (combined.includes("chariot")) return { base: "50x75", files: 1, ranks: 1 };
  if (combined.includes("eagle") || combined.includes("griffon")) return { base: "50x75", files: 1, ranks: 1 };
  if (combined.includes("steed") || combined.includes("knight") || combined.includes("cavalry")) {
    return rankedFormation(count, "30x60", Math.min(5, count));
  }
  if (category === "characters" && count === 1) return { base: "25x25", files: 1, ranks: 1 };
  if (name.includes("shadow warrior") || name.includes("archer") || name.includes("sister")) {
    return rankedFormation(count, "25x25", Math.min(5, count));
  }

  return rankedFormation(count, "25x25", preferredFiles(count));
}

function rankedFormation(count, base, files) {
  const safeCount = Math.max(1, Number(count) || 1);
  const safeFiles = Math.max(1, Math.min(Number(files) || 1, safeCount));
  return {
    base,
    files: safeFiles,
    ranks: Math.max(1, Math.ceil(safeCount / safeFiles))
  };
}

function preferredFiles(count) {
  if (count >= 25) return 5;
  if (count >= 18) return 6;
  if (count >= 10) return 5;
  return Math.max(1, count);
}

function deploymentPosition(index, deployment, army) {
  const columns = 4;
  const column = index % columns;
  const row = Math.floor(index / columns);
  const { w, h } = formationDimensions(deployment);
  const laneWidth = table.width / columns;
  const x = laneWidth * column + laneWidth / 2;
  const edge = army === "player" ? table.height - 6 : 6;
  const yDirection = army === "player" ? -1 : 1;
  const y = edge + yDirection * (row * 7 + h / 2);
  return {
    x: Math.max(w / 2, Math.min(table.width - w / 2, x)),
    y: Math.max(h / 2, Math.min(table.height - h / 2, y))
  };
}

function formationDimensions(deployment) {
  const [bw, bh] = baseSizes[deployment.base] || baseSizes["30x30"];
  return { w: bw * deployment.files, h: bh * deployment.ranks };
}

function unitCost(unit) {
  const count = unit.strength ? Number(unit.strength) : 1;
  let total = Number(unit.points || 0) * count;
  ["command", "equipment", "armor", "options", "mounts"].forEach(section => {
    (unit[section] || []).forEach(item => {
      if (item.active) total += optionCost(item, count);
      (item.options || []).forEach(child => {
        if (child.active) total += optionCost(child, count);
      });
      (item.magic?.selected || []).forEach(selected => {
        total += Number(selected.points || 0);
      });
    });
  });
  (unit.items || []).forEach(group => {
    (group.selected || []).forEach(item => {
      total += Number(item.points || 0);
    });
  });
  return total;
}

function optionCost(item, count) {
  const points = Number(item.points || 0);
  return item.perModel ? points * count : points;
}

function activeName(items) {
  return (items || []).find(item => item.active)?.name_en || "";
}

function buildUnitNotes(unit, category, points) {
  const parts = [`Category: ${category}`, `Models: ${unit.strength || 1}`];
  if (points) parts.push(`Points: ${points}`);
  collectActive(unit.command, "Command", parts);
  collectActive(unit.equipment, "Equipment", parts);
  collectActive(unit.armor, "Armour", parts);
  collectActive(unit.options, "Options", parts);
  collectActive(unit.mounts, "Mount", parts);
  (unit.items || []).forEach(group => {
    (group.selected || []).forEach(item => {
      parts.push(`${group.name_en}: ${item.name_en} (${item.points || 0})`);
    });
  });
  if (unit.activeLore) parts.push(`Lore: ${unit.activeLore}`);
  if (unit.specialRules?.name_en) parts.push(`Rules: ${unit.specialRules.name_en}`);
  return parts.join("\n");
}

function collectActive(items, label, parts) {
  (items || []).forEach(item => {
    if (item.active) parts.push(`${label}: ${item.name_en} (${item.points || 0})`);
    (item.options || []).forEach(child => {
      if (child.active) parts.push(`${label}: ${item.name_en} - ${child.name_en} (${child.points || 0})`);
    });
    (item.magic?.selected || []).forEach(selected => {
      parts.push(`${label} Magic: ${item.name_en} - ${selected.name_en} (${selected.points || 0})`);
    });
  });
}

function inferShootingRange(unit) {
  const names = [];
  collectActiveNames(unit.equipment, names);
  collectActiveNames(unit.options, names);
  collectActiveNames(unit.mounts, names);
  const text = names.join(" ").toLowerCase();
  if (text.includes("longbow")) return 30;
  if (text.includes("crossbow")) return 30;
  if (text.includes("handgun")) return 24;
  if (text.includes("bow")) return 24;
  if (text.includes("javelin")) return 12;
  if (text.includes("throwing")) return 9;
  if (text.includes("pistol")) return 9;
  return 0;
}

function collectActiveNames(items, names) {
  (items || []).forEach(item => {
    if (item.active && item.name_en) names.push(item.name_en);
    (item.options || []).forEach(child => {
      if (child.active && child.name_en) names.push(child.name_en);
    });
  });
}

controls.duplicateUnit.addEventListener("click", () => {
  const unit = selectedUnit();
  if (!unit) return;
  const copy = { ...unit, id: crypto.randomUUID(), x: unit.x + 3, y: unit.y + 3, name: `${unit.name} Copy` };
  clampUnit(copy);
  units.push(copy);
  selectedId = copy.id;
  draw();
});

controls.deleteUnit.addEventListener("click", () => {
  units = units.filter(unit => unit.id !== selectedId);
  selectedId = units[0]?.id || null;
  draw();
});

controls.rollDice.addEventListener("click", rollDice);
controls.keepSuccessDice.addEventListener("click", keepSuccessfulDice);
controls.clearDice.addEventListener("click", clearDiceResults);
controls.diceTarget.addEventListener("change", refreshDiceSelection);
controls.openDiceModule.addEventListener("click", () => {
  setDiceModuleVisible(controls.diceTray.hidden);
});

function setDiceModuleVisible(visible) {
  controls.diceTray.hidden = !visible;
  controls.dicePit.hidden = !visible;
  controls.openDiceModule.classList.toggle("active", visible);
  if (!visible) clearDiceResults();
}

controls.diceTray.addEventListener("pointerdown", event => {
  event.stopPropagation();
});

controls.diceHandle.addEventListener("pointerdown", event => {
  const rect = controls.diceTray.getBoundingClientRect();
  const wrap = boardWrap.getBoundingClientRect();
  diceDrag = {
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top,
    wrap
  };
  controls.diceTray.setPointerCapture(event.pointerId);
});

controls.diceTray.addEventListener("pointermove", event => {
  if (!diceDrag) return;
  const tray = controls.diceTray;
  const width = tray.offsetWidth;
  const height = tray.offsetHeight;
  const left = event.clientX - diceDrag.wrap.left - diceDrag.offsetX;
  const top = event.clientY - diceDrag.wrap.top - diceDrag.offsetY;
  tray.style.left = `${Math.max(8, Math.min(diceDrag.wrap.width - width - 8, left))}px`;
  tray.style.top = `${Math.max(8, Math.min(diceDrag.wrap.height - height - 8, top))}px`;
  tray.style.right = "auto";
});

controls.diceTray.addEventListener("pointerup", event => {
  diceDrag = null;
  try {
    controls.diceTray.releasePointerCapture?.(event.pointerId);
  } catch (_error) {
    // Pointer capture is only set while dragging the dice controls.
  }
});

controls.dicePit.addEventListener("pointerdown", event => {
  event.stopPropagation();
});

controls.dicePitHandle.addEventListener("pointerdown", event => {
  const rect = controls.dicePit.getBoundingClientRect();
  const wrap = boardWrap.getBoundingClientRect();
  dicePitDrag = {
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top,
    wrap
  };
  controls.dicePit.setPointerCapture(event.pointerId);
});

controls.dicePit.addEventListener("pointermove", event => {
  if (!dicePitDrag) return;
  const pit = controls.dicePit;
  const width = pit.offsetWidth;
  const height = pit.offsetHeight;
  const left = event.clientX - dicePitDrag.wrap.left - dicePitDrag.offsetX;
  const top = event.clientY - dicePitDrag.wrap.top - dicePitDrag.offsetY;
  pit.style.left = `${Math.max(8, Math.min(dicePitDrag.wrap.width - width - 8, left))}px`;
  pit.style.top = `${Math.max(8, Math.min(dicePitDrag.wrap.height - height - 8, top))}px`;
  pit.style.right = "auto";
});

controls.dicePit.addEventListener("pointerup", event => {
  dicePitDrag = null;
  try {
    controls.dicePit.releasePointerCapture?.(event.pointerId);
  } catch (_error) {
    // Pointer capture is only set while dragging the dice tray.
  }
});

function rollDice() {
  const count = clampNumber(Number(controls.diceCount.value), 0, 60);
  const sides = clampNumber(Number(controls.diceSides.value), 3, 20);
  const { target, manual } = diceSuccessMode();
  const previousKept = keptDice.length;
  keptDice = [];

  if (count === 0) {
    lastRolledDice = [];
    setSuccessRateSummary(previousKept, initialDiceCount || previousKept);
    renderTableDice({ kept: [], rolled: [], sides, target });
    return;
  }

  if (!initialDiceCount || previousKept === 0) initialDiceCount = count;

  lastRolledDice = Array.from({ length: count }, () => ({
    id: crypto.randomUUID(),
    value: Math.floor(Math.random() * sides) + 1,
    sides,
    selected: false
  }));
  applyForcedTriggers(lastRolledDice);
  const newSuccesses = countSuccessfulDice(lastRolledDice, target, manual);

  controls.diceCount.value = count;
  controls.diceResults.innerHTML = "";

  setSuccessRateSummary(newSuccesses, target === 0 && !manual ? 0 : initialDiceCount);
  renderTableDice({ kept: [], rolled: lastRolledDice, sides, target, manual });
}

function keepSuccessfulDice() {
  const { target, manual } = diceSuccessMode();
  if (!target && !manual) {
    controls.diceSummary.textContent = "請先設定成功值或選擇手動挑選，才能保留成功骰";
    return;
  }
  if (!lastRolledDice.length) {
    controls.diceSummary.textContent = "請先擲骰，再保留成功骰";
    return;
  }

  const successes = lastRolledDice
    .filter(die => isSuccessfulDie(die, target, manual))
    .map(die => ({ ...die, kept: true }));
  const sourceCount = lastRolledDice.length;
  keptDice = [...keptDice, ...successes];
  lastRolledDice = [];
  controls.diceCount.value = keptDice.length;
  if (!initialDiceCount) initialDiceCount = sourceCount;
  setSuccessRateSummary(keptDice.length, initialDiceCount);
  renderTableDice({ kept: keptDice, rolled: [], sides: Number(controls.diceSides.value), target, manual });
}

function clearDiceResults() {
  controls.diceResults.innerHTML = "";
  controls.diceLayer.innerHTML = "";
  keptDice = [];
  lastRolledDice = [];
  initialDiceCount = 0;
  setSuccessRateSummary(0, 0);
}

function clampNumber(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function diceSuccessMode() {
  const value = controls.diceTarget.value;
  return {
    manual: value === "manual",
    target: value === "manual" ? 0 : Number(value)
  };
}

function isSuccessfulDie(die, target, manual) {
  if (manual) return Boolean(die.selected || die.kept);
  return target ? die.value >= target : false;
}

function countSuccessfulDice(dice, target, manual) {
  if (!target && !manual) return null;
  return dice.filter(die => isSuccessfulDie(die, target, manual)).length;
}

function setSuccessRateSummary(successes, total) {
  if (!total) {
    controls.diceSummary.textContent = "總體成功率：--";
    return;
  }
  const rate = Math.round((successes / total) * 100);
  controls.diceSummary.textContent = `總體成功率：${rate}%`;
}

function applyForcedTriggers(dice) {
  const sixes = dice.filter(die => die.value === 6);
  const ones = dice.filter(die => die.value === 1);
  if (sixes.length >= 2) {
    sixes.forEach(die => {
      die.forceTrigger = "double-six";
    });
  }
  if (ones.length >= 2) {
    ones.forEach(die => {
      die.forceTrigger = "double-one";
    });
  }
}

function forcedTriggerText(dice) {
  const triggers = new Set(dice.map(die => die.forceTrigger).filter(Boolean));
  if (!triggers.size) return "";
  const labels = [];
  if (triggers.has("double-six")) labels.push("雙六");
  if (triggers.has("double-one")) labels.push("雙一");
  return ` / 觸發 ${labels.join("、")}`;
}

function renderTableDice(input, legacySides, legacyTarget) {
  controls.diceLayer.innerHTML = "";
  const kept = Array.isArray(input)
    ? input.map(roll => typeof roll === "number" ? { value: roll, sides: legacySides, kept: true } : roll)
    : input.kept;
  const rolled = Array.isArray(input) ? [] : input.rolled;
  const sides = Array.isArray(input) ? legacySides : input.sides;
  const target = Array.isArray(input) ? legacyTarget : input.target;
  const manual = Array.isArray(input) ? false : input.manual;
  const pit = controls.dicePit.getBoundingClientRect();
  const radius = Math.max(58, Math.min(pit.width, pit.height) * 0.43);
  const origin = {
    x: pit.width / 2,
    y: pit.height / 2 + 12
  };

  kept.forEach((dieData, index) => {
    placeDie(dieData, index, kept.length, {
      sides,
      target,
      manual,
      x: origin.x,
      y: 82,
      radius: Math.min(radius, pit.width * 0.35),
      mode: "kept",
      pit
    });
  });

  rolled.forEach((dieData, index) => {
    placeDie(dieData, index, rolled.length, {
      sides,
      target,
      manual,
      x: origin.x,
      y: origin.y + 26,
      radius,
      mode: "rolled",
      pit
    });
  });
}

function placeDie(dieData, index, count, layout) {
    const dieSize = 46;
    const value = dieData.value;
    const die = document.createElement("button");
    die.type = "button";
    die.className = "table-die";
    if (layout.manual && layout.mode === "rolled") die.classList.add("selectable");
    if (dieData.kept) die.classList.add("kept");
    if (dieData.forceTrigger) die.classList.add(dieData.forceTrigger);
    if (isSuccessfulDie(dieData, layout.target, layout.manual)) die.classList.add("success");
    if (!layout.manual && layout.target && value < layout.target) die.classList.add("fail");
    die.setAttribute("aria-label", `${layout.sides} 面骰結果 ${value}`);
    die.dataset.dieId = dieData.id || "";
    die.dataset.dieGroup = layout.mode;
    die.dataset.value = value;
    die.dataset.sides = layout.sides;
    die.innerHTML = dieFaceMarkup(value, layout.sides);

    const point = layout.mode === "kept"
      ? keptDiePoint(index, count, layout.radius)
      : rolledDiePoint(index, layout.radius);
    const angle = point.angle;
    const distance = point.distance;
    const left = layout.x + Math.cos(angle) * distance - dieSize / 2;
    const top = layout.y + Math.sin(angle) * distance - dieSize / 2;
    die.style.left = `${Math.max(8, Math.min(layout.pit.width - dieSize - 8, left))}px`;
    die.style.top = `${Math.max(44, Math.min(layout.pit.height - dieSize - 8, top))}px`;
    controls.diceLayer.appendChild(die);
}

function rolledDiePoint(index, radius) {
  const rings = [
    { start: 0, capacity: 1, distance: 0 },
    { start: 1, capacity: 6, distance: 54 },
    { start: 7, capacity: 12, distance: 96 },
    { start: 19, capacity: 18, distance: 136 },
    { start: 37, capacity: 23, distance: 166 }
  ];
  const ring = rings.find(item => index < item.start + item.capacity) || rings[rings.length - 1];
  const slot = Math.min(index - ring.start, ring.capacity - 1);
  const offset = ring.capacity % 2 ? -Math.PI / 2 : -Math.PI / 2 + Math.PI / ring.capacity;
  return {
    angle: offset + slot * (Math.PI * 2 / ring.capacity),
    distance: Math.min(radius, ring.distance)
  };
}

function keptDiePoint(index, count, radius) {
  const capacity = Math.max(1, count);
  return {
    angle: Math.PI + (index + 1) * (Math.PI / (capacity + 1)),
    distance: Math.min(radius, 92)
  };
}

function dieFaceMarkup(value, sides) {
  if (sides > 6) return `<span class="die-number">${value}</span>`;
  const layouts = {
    1: ["center"],
    2: ["top-left", "bottom-right"],
    3: ["top-left", "center", "bottom-right"],
    4: ["top-left", "top-right", "bottom-left", "bottom-right"],
    5: ["top-left", "top-right", "center", "bottom-left", "bottom-right"],
    6: ["top-left", "middle-left", "bottom-left", "top-right", "middle-right", "bottom-right"]
  };
  return (layouts[value] || layouts[1]).map(position => `<span class="pip ${position}"></span>`).join("");
}

controls.diceLayer.addEventListener("pointerdown", event => {
  const die = event.target.closest(".table-die");
  if (!die) return;
  event.stopPropagation();
  tableDieMoved = false;
  const rect = die.getBoundingClientRect();
  const layer = controls.diceLayer.getBoundingClientRect();
  tableDieDrag = {
    die,
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top,
    layer
  };
  die.setPointerCapture(event.pointerId);
  die.classList.add("dragging");
});

controls.diceLayer.addEventListener("pointermove", event => {
  if (!tableDieDrag) return;
  tableDieMoved = true;
  const { die, offsetX, offsetY, layer } = tableDieDrag;
  const left = event.clientX - layer.left - offsetX;
  const top = event.clientY - layer.top - offsetY;
  die.style.left = `${Math.max(4, Math.min(layer.width - die.offsetWidth - 4, left))}px`;
  die.style.top = `${Math.max(4, Math.min(layer.height - die.offsetHeight - 4, top))}px`;
});

controls.diceLayer.addEventListener("pointerup", event => {
  if (!tableDieDrag) return;
  tableDieDrag.die.classList.remove("dragging");
  try {
    tableDieDrag.die.releasePointerCapture?.(event.pointerId);
  } catch (_error) {
    // Pointer capture is only set while dragging a table die.
  }
  tableDieDrag = null;
});

controls.diceLayer.addEventListener("click", event => {
  const die = event.target.closest(".table-die");
  if (!die || tableDieMoved) {
    tableDieMoved = false;
    return;
  }

  const { manual, target } = diceSuccessMode();
  if (!manual || die.dataset.dieGroup !== "rolled") return;

  const selectedDie = lastRolledDice.find(item => item.id === die.dataset.dieId);
  if (!selectedDie) return;
  selectedDie.selected = !selectedDie.selected;
  updateDiceSummary(target, manual);
  renderTableDice({
    kept: keptDice,
    rolled: lastRolledDice,
    sides: Number(controls.diceSides.value),
    target,
    manual
  });
});

function refreshDiceSelection() {
  const { manual, target } = diceSuccessMode();
  lastRolledDice.forEach(die => {
    if (!manual) die.selected = false;
  });
  updateDiceSummary(target, manual);
  renderTableDice({
    kept: keptDice,
    rolled: lastRolledDice,
    sides: Number(controls.diceSides.value),
    target,
    manual
  });
}

function updateDiceSummary(target, manual) {
  if (!lastRolledDice.length) return;
  const count = lastRolledDice.length;
  const successes = countSuccessfulDice(lastRolledDice, target, manual);
  setSuccessRateSummary(successes, target === 0 && !manual ? 0 : (initialDiceCount || count));
}

function saveDefaultState() {
  const state = {
    table,
    controls: {
      tableSize: controls.tableSize.value,
      deploymentMode: controls.deploymentMode.value,
      gridSize: controls.gridSize.value,
      importMode: controls.importMode.value,
      importArmy: controls.importArmy.value,
      diceCount: controls.diceCount.value,
      diceSides: controls.diceSides.value,
      diceTarget: controls.diceTarget.value,
      diceVisible: !controls.diceTray.hidden
    },
    units: units.map(unit => ({ ...unit })),
    terrains: terrains.map(terrain => ({ ...terrain }))
  };
  localStorage.setItem(defaultStateKey, JSON.stringify(state));
  controls.statusText.textContent = "已將目前資料設為預設";
}

function loadDefaultState() {
  const raw = localStorage.getItem(defaultStateKey);
  if (!raw) return;
  try {
    const state = JSON.parse(raw);
    if (state.controls) {
      setSelectValue(controls.tableSize, state.controls.tableSize);
      setSelectValue(controls.deploymentMode, state.controls.deploymentMode);
      setSelectValue(controls.gridSize, state.controls.gridSize);
      setSelectValue(controls.importMode, state.controls.importMode);
      setSelectValue(controls.importArmy, state.controls.importArmy);
      controls.diceCount.value = state.controls.diceCount ?? controls.diceCount.value;
      setSelectValue(controls.diceSides, state.controls.diceSides);
      setSelectValue(controls.diceTarget, state.controls.diceTarget);
      setDiceModuleVisible(state.controls.diceVisible !== false);
    }
    if (state.table?.width && state.table?.height) {
      table = { width: Number(state.table.width), height: Number(state.table.height) };
      controls.tableLabel.textContent = `${table.width} x ${table.height} 吋戰場`;
    }
    if (Array.isArray(state.units)) {
      units = state.units.map(unit => ({
        ...makeUnit(
          unit.name || "Unnamed Unit",
          unit.army || "player",
          unit.base || "30x30",
          unit.files ?? 1,
          unit.ranks ?? 1,
          unit.x ?? table.width / 2,
          unit.y ?? table.height / 2,
          unit.angle ?? 0,
          unit.color
        ),
        id: crypto.randomUUID(),
        shootingRange: Number(unit.shootingRange || 0),
        notes: unit.notes || ""
      }));
      selectedId = units[0]?.id || null;
    }
    if (Array.isArray(state.terrains)) {
      terrains = state.terrains.map(terrain => makeTerrain(
        terrain.name || terrainTypes[terrain.type]?.label || "地形",
        terrain.type || "difficult",
        terrain.shape || "ellipse",
        terrain.x ?? table.width / 2,
        terrain.y ?? table.height / 2,
        terrain.w ?? 6,
        terrain.h ?? 4,
        terrain.angle ?? 0
      ));
      selectedTerrainId = null;
    }
    controls.statusText.textContent = "已載入預設資料";
  } catch (_error) {
    localStorage.removeItem(defaultStateKey);
    controls.statusText.textContent = "預設資料無法讀取，已重置";
  }
}

function setSelectValue(select, value) {
  if ([...select.options].some(option => option.value === value)) {
    select.value = value;
  }
}

window.addEventListener("resize", () => {
  resizeCanvas();
  resetView();
});

window.addEventListener("keydown", event => {
  if (event.key === "Escape" && !controls.addUnitModal.hidden) {
    event.preventDefault();
    closeAddUnitModal();
    return;
  }
  if (event.key === "Escape" && !controls.terrainModal.hidden) {
    event.preventDefault();
    closeTerrainModal();
    return;
  }
  if (event.key === "Escape" && !controls.commentsModal.hidden) {
    event.preventDefault();
    closeCommentsModal();
    return;
  }
  if (!selectedUnit() || document.activeElement.matches("input, select, textarea")) return;
  if (event.key === "[") {
    event.preventDefault();
    adjustFormation(-1, 0);
  }
  if (event.key === "]") {
    event.preventDefault();
    adjustFormation(1, 0);
  }
  if (event.key === "-") {
    event.preventDefault();
    adjustFormation(0, -1);
  }
  if (event.key === "=") {
    event.preventDefault();
    adjustFormation(0, 1);
  }
});

setDiceModuleVisible(false);
loadDefaultState();
resizeCanvas();
resetView();
