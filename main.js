const startScreen = document.getElementById('startScreen');
const startButton = document.getElementById('startButton');
const startNote = document.getElementById('startNote');
const startDescription = document.getElementById('startDescription');
const wordRules = document.getElementById('wordRules');
const mathConfigPanel = document.getElementById('mathConfig');

const endScreen = document.getElementById('endScreen');
const restartButton = document.getElementById('restartButton');

const modeLabel = document.getElementById('modeLabel');
const scoreValue = document.getElementById('scoreValue');
const bestValue = document.getElementById('bestValue');
const streakValue = document.getElementById('streakValue');
const avgTimeValue = document.getElementById('avgTimeValue');
const avgLengthValue = document.getElementById('avgLengthValue');

const timeLeft = document.getElementById('timeLeft');
const timerWrap = document.getElementById('timerWrap');
const timerRing = document.querySelector('.timer-fg');

const promptTag = document.getElementById('promptTag');
const letterGroup = document.getElementById('letterGroup');
const promptRule = document.getElementById('promptRule');
const promptSub = document.getElementById('promptSub');
const promptCard = document.getElementById('promptCard');
const wordForm = document.getElementById('wordForm');
const wordInput = document.getElementById('wordInput');
const statusMessage = document.getElementById('statusMessage');
const masterMeter = document.getElementById('masterMeter');
const masterFill = document.getElementById('masterFill');
const masterCount = document.getElementById('masterCount');

const intelTitle = document.getElementById('intelTitle');
const intelWord = document.getElementById('intelWord');
const intelMeta = document.getElementById('intelMeta');
const intelDefinition = document.getElementById('intelDefinition');
const intelSynLabel = document.getElementById('intelSynLabel');
const intelAntLabel = document.getElementById('intelAntLabel');
const intelSynonyms = document.getElementById('intelSynonyms');
const intelAntonyms = document.getElementById('intelAntonyms');

const lastTimeValue = document.getElementById('lastTimeValue');
const lastLengthValue = document.getElementById('lastLengthValue');
const totalAnswersValue = document.getElementById('totalAnswersValue');

const endSummary = document.getElementById('endSummary');
const finalScore = document.getElementById('finalScore');
const finalBest = document.getElementById('finalBest');
const finalMode = document.getElementById('finalMode');
const finalAvgTime = document.getElementById('finalAvgTime');
const finalAvgLength = document.getElementById('finalAvgLength');
const lostGroup = document.getElementById('lostGroup');
const suggestionList = document.getElementById('suggestionList');
const suggestionsPanel = document.getElementById('suggestionsPanel');

const menuButton = document.getElementById('menuButton');
const sidebar = document.getElementById('sidebar');
const closeMenu = document.getElementById('closeMenu');
const resumeButton = document.getElementById('resumeButton');
const restartButtonSide = document.getElementById('restartButtonSide');
const pauseOverlay = document.getElementById('pauseOverlay');

const avgTimeSide = document.getElementById('avgTimeSide');
const avgLengthSide = document.getElementById('avgLengthSide');
const scoreSide = document.getElementById('scoreSide');
const streakSide = document.getElementById('streakSide');
const historyList = document.getElementById('historyList');
const historyTitle = document.getElementById('historyTitle');

const ruleStart = document.getElementById('ruleStart');
const ruleAfterOne = document.getElementById('ruleAfterOne');
const ruleDecay = document.getElementById('ruleDecay');
const ruleMaster = document.getElementById('ruleMaster');

const fontSizeInput = document.getElementById('fontSize');
const fontSizeValue = document.getElementById('fontSizeValue');
const fpsLimitInput = document.getElementById('fpsLimit');
const warmupStartInput = document.getElementById('warmupStart');
const warmupAfterOneInput = document.getElementById('warmupAfterOne');
const warmupAfterThreeInput = document.getElementById('warmupAfterThree');
const warmupCapInput = document.getElementById('warmupCap');
const masterTimeInput = document.getElementById('masterTime');
const masterRoundsInput = document.getElementById('masterRounds');

const modeWordButton = document.getElementById('modeWord');
const modeMathButton = document.getElementById('modeMath');

const topicMixed = document.getElementById('topicMixed');
const topicMixedDiff = document.getElementById('topicMixedDiff');
const topicProduct = document.getElementById('topicProduct');
const topicProductDiff = document.getElementById('topicProductDiff');
const topicDivision = document.getElementById('topicDivision');
const topicDivisionDiff = document.getElementById('topicDivisionDiff');
const topicLinear = document.getElementById('topicLinear');
const topicLinearDiff = document.getElementById('topicLinearDiff');
const topicQuadratic = document.getElementById('topicQuadratic');
const topicQuadraticDiff = document.getElementById('topicQuadraticDiff');
const topicClock = document.getElementById('topicClock');
const topicClockDiff = document.getElementById('topicClockDiff');
const topicGraph = document.getElementById('topicGraph');
const topicGraphDiff = document.getElementById('topicGraphDiff');
const wholeMode = document.getElementById('wholeMode');

const calcCard = document.getElementById('calcCard');
const calcDisplay = document.getElementById('calcDisplay');
const calcResult = document.getElementById('calcResult');
const visualWrap = document.getElementById('visualWrap');
const visualCanvas = document.getElementById('visualCanvas');
const visualCtx = visualCanvas ? visualCanvas.getContext('2d') : null;

const CIRCUMFERENCE = 2 * Math.PI * 52;
const SETTINGS_KEY = 'wordbomb-settings';
const MODE_KEY = 'wordbomb-mode';
const MATH_CONFIG_KEY = 'wordbomb-math-config';

const FALLBACK_GROUPS = {
  2: ['th', 'he', 'in', 'er', 'an', 're', 'on', 'at', 'en', 'nd', 'st', 'or', 'to', 'ha', 'es', 'is', 'it', 'ed', 'ng', 'as', 'ou', 'ar', 'ti', 'te', 'se'],
  3: ['the', 'and', 'ing', 'ion', 'ent', 'for', 'tha', 'nth', 'was', 'her', 'ere', 'tio', 'ver', 'his', 'hat', 'ate', 'all', 'ter'],
};

const defaultSettings = {
  fontScale: 1,
  fpsLimit: 60,
  warmupStart: 30,
  warmupAfterOne: 20,
  warmupAfterThree: 10,
  warmupCap: 8,
  masterTime: 8,
  roundsToMaster: 20,
};

const defaultMathConfig = {
  mixed: { enabled: true, difficulty: 'easy' },
  product: { enabled: false, difficulty: 'easy' },
  division: { enabled: false, difficulty: 'easy' },
  linear: { enabled: false, difficulty: 'easy' },
  quadratic: { enabled: false, difficulty: 'easy' },
  clock: { enabled: false, difficulty: 'easy' },
  graph: { enabled: false, difficulty: 'easy' },
  wholeOnly: false,
};

let settings = { ...defaultSettings };
let mathConfig = { ...defaultMathConfig };
let gameMode = localStorage.getItem(MODE_KEY) || 'word';

let words = [];
let groupPools = { 2: [], 3: [] };
let wordListReady = false;
let wordVaultLoaded = false;

let currentGroup = '';
let currentMath = null;
let correctCount = 0;
let streak = 0;
let bestScore = Number(localStorage.getItem('wordbomb-best') || 0);
let usedWords = new Set();
let isMasterMode = false;
let isRunning = false;
let isPaused = false;
let isChecking = false;
let roundDuration = 30000;
let roundStart = 0;
let roundElapsed = 0;
let timerHandle = null;
let lastTick = 0;
let roundId = 0;

let totalAnswerTime = 0;
let totalWordLength = 0;
let lastAnswerTime = 0;
let lastWordLength = 0;
let history = [];

let calcExpression = '';

const dictionaryCache = new Map();

timerRing.style.strokeDasharray = `${CIRCUMFERENCE}`;

timeLeft.textContent = '30';
bestValue.textContent = bestScore;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function formatSeconds(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return '--';
  return `${value.toFixed(1)}s`;
}

function roundTo(value, decimals) {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickOne(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function formatTerm(coef, variable, isFirst) {
  if (coef === 0) return '';
  const abs = Math.abs(coef);
  const sign = coef < 0 ? '-' : '+';
  const coeffText = abs === 1 && variable ? '' : abs.toString();
  const term = `${coeffText}${variable}`;
  if (isFirst) {
    return `${coef < 0 ? '-' : ''}${term}`;
  }
  return ` ${sign} ${term}`;
}

function formatLinearEquation(a, b, c) {
  let result = '';
  result += formatTerm(a, 'x', true);
  result += formatTerm(b, 'y', result.length === 0);
  result += formatTerm(c, '', result.length === 0);
  return `${result} = 0`;
}

function formatQuadraticExpression(a, b, c) {
  let result = '';
  result += formatTerm(a, 'x^2', true);
  result += formatTerm(b, 'x', result.length === 0);
  result += formatTerm(c, '', result.length === 0);
  return result;
}

function formatNumberValue(value, decimals) {
  if (decimals && decimals > 0) {
    return roundTo(value, decimals).toFixed(decimals);
  }
  if (Number.isInteger(value)) return value.toString();
  return value.toFixed(2);
}

function formatTimeValue(time, withSeconds) {
  const pad = (num) => num.toString().padStart(2, '0');
  if (withSeconds) {
    return `${time.hour}:${pad(time.minute)}:${pad(time.second)}`;
  }
  return `${time.hour}:${pad(time.minute)}`;
}

function formatComplexValue(re, im, decimals) {
  const sign = im >= 0 ? '+' : '-';
  const reText = formatNumberValue(re, decimals);
  const imText = formatNumberValue(Math.abs(im), decimals);
  return `${reText}${sign}${imText}i`;
}

function parsePairInput(raw) {
  const matches = raw.match(/-?\d+(?:\.\d+)?/g);
  if (!matches || matches.length < 2) return null;
  const first = Number(matches[0]);
  const second = Number(matches[1]);
  if (!Number.isFinite(first) || !Number.isFinite(second)) return null;
  return { first, second };
}

function parseComplexInput(raw) {
  const cleaned = raw.replace(/\s+/g, '').toLowerCase();
  if (!cleaned.includes('i')) return null;
  let match = cleaned.match(/^([+-]?\d+(?:\.\d+)?)([+-])(\d+(?:\.\d+)?)i$/);
  if (!match) {
    match = cleaned.match(/^([+-]?\d+(?:\.\d+)?)([+-])i(\d+(?:\.\d+)?)$/);
  }
  if (!match) return null;
  const re = Number(match[1]);
  const sign = match[2] === '-' ? -1 : 1;
  const im = Number(match[3]) * sign;
  if (!Number.isFinite(re) || !Number.isFinite(im)) return null;
  return { re, im };
}

function parseTimeInput(raw, withSeconds) {
  const parts = raw.trim().split(':').map((part) => part.trim());
  if (withSeconds && parts.length !== 3) return null;
  if (!withSeconds && parts.length !== 2) return null;
  const numbers = parts.map((part) => {
    if (!/^\d+$/.test(part)) return null;
    return Number(part);
  });
  if (numbers.some((num) => num === null || !Number.isFinite(num))) return null;
  const [hour, minute, second = 0] = numbers;
  if (hour < 1 || hour > 12) return null;
  if (minute < 0 || minute > 59) return null;
  if (second < 0 || second > 59) return null;
  return { hour, minute, second };
}

function clearVisual() {
  if (!visualCtx || !visualCanvas) return;
  visualCtx.clearRect(0, 0, visualCanvas.width, visualCanvas.height);
}

function showVisual(question) {
  if (!visualWrap || !visualCtx) return;
  if (!question || !question.visual) {
    visualWrap.classList.add('hidden');
    promptCard.classList.remove('has-visual');
    clearVisual();
    return;
  }
  visualWrap.classList.remove('hidden');
  promptCard.classList.add('has-visual');
  if (question.visual.type === 'clock') {
    drawClock(question.visual);
  } else if (question.visual.type === 'graph') {
    drawGraph(question.visual);
  }
}

function drawClock(clock) {
  if (!visualCtx || !visualCanvas) return;
  const ctx = visualCtx;
  const width = visualCanvas.width;
  const height = visualCanvas.height;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 2 - 18;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = 'rgba(10, 12, 18, 0.75)';
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(15, 18, 26, 0.9)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.stroke();

  for (let i = 0; i < 60; i += 1) {
    const angle = (i / 60) * Math.PI * 2;
    const isMajor = i % 5 === 0;
    const tickLength = isMajor ? 14 : 7;
    ctx.beginPath();
    ctx.lineWidth = isMajor ? 2 : 1;
    ctx.strokeStyle = isMajor ? 'rgba(255, 176, 32, 0.7)' : 'rgba(255, 255, 255, 0.2)';
    ctx.moveTo(Math.cos(angle) * (radius - tickLength), Math.sin(angle) * (radius - tickLength));
    ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.font = '600 14px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let num = 1; num <= 12; num += 1) {
    const angle = ((num - 3) / 12) * Math.PI * 2;
    ctx.fillText(num.toString(), Math.cos(angle) * (radius - 28), Math.sin(angle) * (radius - 28));
  }

  const hourAngle = ((clock.hour % 12) + clock.minute / 60 + clock.second / 3600) * (Math.PI * 2 / 12);
  const minuteAngle = (clock.minute + clock.second / 60) * (Math.PI * 2 / 60);
  const secondAngle = (clock.second) * (Math.PI * 2 / 60);

  const drawHand = (angle, length, widthHand, color) => {
    ctx.beginPath();
    ctx.lineWidth = widthHand;
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(angle - Math.PI / 2) * length, Math.sin(angle - Math.PI / 2) * length);
    ctx.stroke();
  };

  drawHand(hourAngle, radius * 0.5, 4, 'rgba(255, 255, 255, 0.9)');
  drawHand(minuteAngle, radius * 0.72, 3, 'rgba(98, 245, 165, 0.85)');

  if (clock.showSeconds) {
    drawHand(secondAngle, radius * 0.82, 2, 'rgba(255, 86, 96, 0.85)');
  }

  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 176, 32, 0.9)';
  ctx.fill();
  ctx.restore();
}

function drawGraph(graph) {
  if (!visualCtx || !visualCanvas) return;
  const ctx = visualCtx;
  const width = visualCanvas.width;
  const height = visualCanvas.height;
  const { xMin, xMax, yMin, yMax } = graph.range;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = 'rgba(10, 12, 18, 0.75)';
  ctx.fillRect(0, 0, width, height);

  const toX = (x) => ((x - xMin) / (xMax - xMin)) * width;
  const toY = (y) => height - ((y - yMin) / (yMax - yMin)) * height;

  const gridColor = 'rgba(255, 255, 255, 0.08)';
  const axisColor = 'rgba(255, 176, 32, 0.8)';
  const tickColor = 'rgba(255, 255, 255, 0.4)';
  const labelColor = 'rgba(255, 255, 255, 0.7)';

  const xStep = 1;
  const yStep = 1;

  ctx.lineWidth = 1;
  ctx.strokeStyle = gridColor;
  for (let x = Math.ceil(xMin); x <= xMax; x += xStep) {
    const sx = toX(x);
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx, height);
    ctx.stroke();
  }
  for (let y = Math.ceil(yMin); y <= yMax; y += yStep) {
    const sy = toY(y);
    ctx.beginPath();
    ctx.moveTo(0, sy);
    ctx.lineTo(width, sy);
    ctx.stroke();
  }

  const axisX = toX(0);
  const axisY = toY(0);
  ctx.lineWidth = 2;
  ctx.strokeStyle = axisColor;
  ctx.beginPath();
  ctx.moveTo(axisX, 0);
  ctx.lineTo(axisX, height);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, axisY);
  ctx.lineTo(width, axisY);
  ctx.stroke();

  if (graph.showLabels) {
    ctx.fillStyle = labelColor;
    ctx.font = '600 11px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const labelStepX = xMax - xMin > 16 ? 2 : 1;
    for (let x = Math.ceil(xMin); x <= xMax; x += xStep) {
      if (x === 0 || x % labelStepX !== 0) continue;
      ctx.fillText(x.toString(), toX(x), axisY + 6);
    }
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const labelStepY = yMax - yMin > 16 ? 2 : 1;
    for (let y = Math.ceil(yMin); y <= yMax; y += yStep) {
      if (y === 0 || y % labelStepY !== 0) continue;
      ctx.fillText(y.toString(), axisX - 6, toY(y));
    }
  } else {
    ctx.strokeStyle = tickColor;
    ctx.lineWidth = 1;
    for (let x = Math.ceil(xMin); x <= xMax; x += xStep) {
      const sx = toX(x);
      ctx.beginPath();
      ctx.moveTo(sx, axisY - 4);
      ctx.lineTo(sx, axisY + 4);
      ctx.stroke();
    }
    for (let y = Math.ceil(yMin); y <= yMax; y += yStep) {
      const sy = toY(y);
      ctx.beginPath();
      ctx.moveTo(axisX - 4, sy);
      ctx.lineTo(axisX + 4, sy);
      ctx.stroke();
    }
  }

  ctx.strokeStyle = 'rgba(98, 245, 165, 0.85)';
  ctx.lineWidth = 3;
  if (graph.graphType === 'line') {
    const y1 = -(graph.a * xMin + graph.c) / graph.b;
    const y2 = -(graph.a * xMax + graph.c) / graph.b;
    ctx.beginPath();
    ctx.moveTo(toX(xMin), toY(y1));
    ctx.lineTo(toX(xMax), toY(y2));
    ctx.stroke();
  } else {
    ctx.beginPath();
    let started = false;
    const step = 0.1;
    for (let x = xMin; x <= xMax; x += step) {
      const y = graph.a * x * x + graph.b * x + graph.c;
      const sx = toX(x);
      const sy = toY(y);
      if (!started) {
        ctx.moveTo(sx, sy);
        started = true;
      } else {
        ctx.lineTo(sx, sy);
      }
    }
    ctx.stroke();
  }

  if (graph.mark) {
    const markX = toX(graph.mark.x);
    const markY = toY(graph.mark.y);
    ctx.fillStyle = 'rgba(255, 176, 32, 0.9)';
    ctx.beginPath();
    ctx.arc(markX, markY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 176, 32, 0.6)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(markX, markY - 10);
    ctx.lineTo(markX, markY + 10);
    ctx.stroke();
  }
}

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    settings = { ...defaultSettings, ...saved };
  } catch (error) {
    settings = { ...defaultSettings };
  }
}

function saveSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

function loadMathConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem(MATH_CONFIG_KEY) || '{}');
    mathConfig = {
      mixed: { ...defaultMathConfig.mixed, ...(saved.mixed || {}) },
      product: { ...defaultMathConfig.product, ...(saved.product || {}) },
      division: { ...defaultMathConfig.division, ...(saved.division || {}) },
      linear: { ...defaultMathConfig.linear, ...(saved.linear || {}) },
      quadratic: { ...defaultMathConfig.quadratic, ...(saved.quadratic || {}) },
      clock: { ...defaultMathConfig.clock, ...(saved.clock || {}) },
      graph: { ...defaultMathConfig.graph, ...(saved.graph || {}) },
      wholeOnly: saved.wholeOnly ?? defaultMathConfig.wholeOnly,
    };
  } catch (error) {
    mathConfig = { ...defaultMathConfig };
  }
}

function saveMathConfig() {
  localStorage.setItem(MATH_CONFIG_KEY, JSON.stringify(mathConfig));
}

function applySettings() {
  document.documentElement.style.setProperty('--font-scale', settings.fontScale.toFixed(2));
  fontSizeInput.value = Math.round(settings.fontScale * 100);
  fontSizeValue.textContent = `${Math.round(settings.fontScale * 100)}%`;
  fpsLimitInput.value = settings.fpsLimit;
  warmupStartInput.value = settings.warmupStart;
  warmupAfterOneInput.value = settings.warmupAfterOne;
  warmupAfterThreeInput.value = settings.warmupAfterThree;
  warmupCapInput.value = settings.warmupCap;
  masterTimeInput.value = settings.masterTime;
  masterRoundsInput.value = settings.roundsToMaster;
  updateRuleGrid();
  updateMeter();
}

function updateRuleGrid() {
  ruleStart.textContent = `${settings.warmupStart}s`;
  ruleAfterOne.textContent = `${settings.warmupAfterOne}s`;
  const high = Math.max(settings.warmupAfterThree, settings.warmupCap);
  const low = Math.min(settings.warmupAfterThree, settings.warmupCap);
  ruleDecay.textContent = `${high}s to ${low}s`;
  ruleMaster.textContent = `${settings.roundsToMaster} correct answers`;
}

function applyMathConfigToUI() {
  topicMixed.checked = !!mathConfig.mixed.enabled;
  topicMixedDiff.value = mathConfig.mixed.difficulty;
  topicMixedDiff.disabled = !mathConfig.mixed.enabled;
  topicProduct.checked = !!mathConfig.product.enabled;
  topicProductDiff.value = mathConfig.product.difficulty;
  topicProductDiff.disabled = !mathConfig.product.enabled;
  topicDivision.checked = !!mathConfig.division.enabled;
  topicDivisionDiff.value = mathConfig.division.difficulty;
  topicDivisionDiff.disabled = !mathConfig.division.enabled;
  topicLinear.checked = !!mathConfig.linear.enabled;
  topicLinearDiff.value = mathConfig.linear.difficulty;
  topicLinearDiff.disabled = !mathConfig.linear.enabled;
  topicQuadratic.checked = !!mathConfig.quadratic.enabled;
  topicQuadraticDiff.value = mathConfig.quadratic.difficulty;
  topicQuadraticDiff.disabled = !mathConfig.quadratic.enabled;
  topicClock.checked = !!mathConfig.clock.enabled;
  topicClockDiff.value = mathConfig.clock.difficulty;
  topicClockDiff.disabled = !mathConfig.clock.enabled;
  topicGraph.checked = !!mathConfig.graph.enabled;
  topicGraphDiff.value = mathConfig.graph.difficulty;
  topicGraphDiff.disabled = !mathConfig.graph.enabled;
  wholeMode.checked = !!mathConfig.wholeOnly;
}

function updateMathConfigFromUI() {
  mathConfig = {
    mixed: { enabled: topicMixed.checked, difficulty: topicMixedDiff.value },
    product: { enabled: topicProduct.checked, difficulty: topicProductDiff.value },
    division: { enabled: topicDivision.checked, difficulty: topicDivisionDiff.value },
    linear: { enabled: topicLinear.checked, difficulty: topicLinearDiff.value },
    quadratic: { enabled: topicQuadratic.checked, difficulty: topicQuadraticDiff.value },
    clock: { enabled: topicClock.checked, difficulty: topicClockDiff.value },
    graph: { enabled: topicGraph.checked, difficulty: topicGraphDiff.value },
    wholeOnly: wholeMode.checked,
  };
  applyMathConfigToUI();
  saveMathConfig();
  updateStartButtonState();
}

function getSelectedMathTopics() {
  const selected = [];
  Object.entries(mathConfig).forEach(([key, value]) => {
    if (value && typeof value === 'object' && value.enabled) {
      selected.push({ key, difficulty: value.difficulty });
    }
  });
  return selected;
}

function updateMeter() {
  if (gameMode !== 'word') return;
  const target = settings.roundsToMaster;
  const progress = target > 0 ? Math.min(correctCount, target) / target : 0;
  masterFill.style.width = `${progress * 100}%`;
  masterCount.textContent = `${Math.min(correctCount, target)} / ${target}`;
}

function updateStats() {
  const avgTime = correctCount ? totalAnswerTime / correctCount : 0;
  const avgLength = correctCount ? totalWordLength / correctCount : 0;

  avgTimeValue.textContent = correctCount ? formatSeconds(avgTime) : '--';
  avgLengthValue.textContent = correctCount ? avgLength.toFixed(1) : '--';
  avgTimeSide.textContent = correctCount ? formatSeconds(avgTime) : '--';
  avgLengthSide.textContent = correctCount ? avgLength.toFixed(1) : '--';

  lastTimeValue.textContent = lastAnswerTime ? formatSeconds(lastAnswerTime) : '--';
  lastLengthValue.textContent = lastWordLength || '--';
  totalAnswersValue.textContent = correctCount;
  scoreSide.textContent = correctCount;
  streakSide.textContent = streak;
}

function updateHud() {
  scoreValue.textContent = correctCount;
  streakValue.textContent = streak;
  bestValue.textContent = bestScore;
  modeLabel.textContent = gameMode === 'word' ? 'Word Bomb' : 'Math Bomb';
  updateMeter();
  updateStats();
}

function updateStartText() {
  if (gameMode === 'word') {
    startDescription.textContent =
      'Fuse the letters into real words before the timer hits zero. Survive long enough and the bomb demands three-letter combos.';
    startButton.textContent = 'Start the Countdown';
    if (!wordVaultLoaded) {
      startNote.textContent = 'Loading word vault...';
    } else if (wordListReady) {
      startNote.textContent = 'Word vault loaded. Dictionary API ready.';
    } else {
      startNote.textContent = 'Word vault missing. Using common letter packs.';
    }
  } else {
    startDescription.textContent =
      'Choose topics and difficulty, then solve the mix before the fuse burns out.';
    startButton.textContent = 'Start Math Bomb';
    const hasTopics = getSelectedMathTopics().length > 0;
    startNote.textContent = hasTopics ? 'Math loadout ready.' : 'Select at least one topic.';
  }
}

function updateStartButtonState() {
  if (gameMode === 'word') {
    startButton.disabled = !wordVaultLoaded;
  } else {
    startButton.disabled = getSelectedMathTopics().length === 0;
  }
  updateStartText();
}

function setMode(mode, persist = true) {
  gameMode = mode;
  if (persist) localStorage.setItem(MODE_KEY, mode);

  document.body.classList.toggle('math-mode', mode === 'math');
  modeWordButton.classList.toggle('active', mode === 'word');
  modeMathButton.classList.toggle('active', mode === 'math');

  promptTag.textContent = mode === 'word' ? 'Letter Fuse' : 'Math Fuse';
  intelTitle.textContent = mode === 'word' ? 'Word Intel' : 'Answer Intel';
  intelSynLabel.textContent = mode === 'word' ? 'Synonyms' : 'Your answer';
  intelAntLabel.textContent = mode === 'word' ? 'Antonyms' : 'Accuracy';
  historyTitle.textContent = mode === 'word' ? 'Word history' : 'Question history';
  wordInput.placeholder = mode === 'word' ? 'Type a word and press Enter' : 'Type the answer and press Enter';
  wordInput.setAttribute('inputmode', mode === 'word' ? 'text' : 'decimal');

  mathConfigPanel.classList.toggle('hidden', mode !== 'math');
  wordRules.classList.toggle('hidden', mode !== 'word');
  masterMeter.classList.toggle('hidden', mode !== 'word');
  suggestionsPanel.classList.toggle('hidden', mode !== 'word');
  if (mode === 'word') {
    calcCard.classList.add('hidden');
    updateWordIntel(null, null);
    if (visualWrap) {
      visualWrap.classList.add('hidden');
      promptCard.classList.remove('has-visual');
      clearVisual();
    }
  } else {
    updateMathIntel(null, null);
  }

  updateStartButtonState();
  updateHud();
}

function setStatus(message, tone) {
  statusMessage.textContent = message;
  statusMessage.classList.remove('good', 'bad');
  if (tone) statusMessage.classList.add(tone);
}

function updateWordIntel(details, word) {
  if (!word) {
    intelWord.textContent = '---';
    intelMeta.textContent = 'Part of speech: --';
    intelDefinition.textContent = 'Definition will appear here.';
    intelSynonyms.textContent = '-';
    intelAntonyms.textContent = '-';
    return;
  }

  intelWord.textContent = word.toUpperCase();
  if (!details) {
    intelMeta.textContent = 'Part of speech: Unknown';
    intelDefinition.textContent = 'Definition unavailable.';
    intelSynonyms.textContent = 'None';
    intelAntonyms.textContent = 'None';
    return;
  }
  intelMeta.textContent = `Part of speech: ${details.partOfSpeech || 'Unknown'}`;
  intelDefinition.textContent = details.definition || 'Definition unavailable.';
  intelSynonyms.textContent = details.synonyms.length ? details.synonyms.join(', ') : 'None';
  intelAntonyms.textContent = details.antonyms.length ? details.antonyms.join(', ') : 'None';
}

function updateMathIntel(question, answerValue) {
  if (!question) {
    intelWord.textContent = '---';
    intelMeta.textContent = 'Topic: --';
    intelDefinition.textContent = 'Answer details will appear here.';
    intelSynonyms.textContent = '-';
    intelAntonyms.textContent = '-';
    return;
  }
  const title = question.title || question.topic;
  intelWord.textContent = title.toUpperCase();
  intelMeta.textContent = `Topic: ${question.topic} (${question.difficulty})`;
  intelDefinition.textContent = `Expected: ${question.expectedText}`;
  intelSynonyms.textContent = answerValue !== undefined ? String(answerValue) : '-';
  if (question.accuracyText) {
    intelAntonyms.textContent = question.accuracyText;
  } else if (mathConfig.wholeOnly) {
    intelAntonyms.textContent = 'Whole numbers only';
  } else if (question.decimals > 0) {
    intelAntonyms.textContent = `Round to ${question.decimals} decimals`;
  } else {
    intelAntonyms.textContent = 'Exact value';
  }
}

function buildGroupPool(size, limit, minCount) {
  const counts = new Map();
  words.forEach((word) => {
    const seen = new Set();
    for (let i = 0; i <= word.length - size; i += 1) {
      const group = word.slice(i, i + size);
      if (seen.has(group)) continue;
      seen.add(group);
      counts.set(group, (counts.get(group) || 0) + 1);
    }
  });

  const sorted = Array.from(counts.entries())
    .filter(([, count]) => count >= minCount)
    .sort((a, b) => b[1] - a[1]);

  return sorted.slice(0, Math.min(limit, sorted.length)).map(([group]) => group);
}

async function loadWords() {
  try {
    const response = await fetch('words.txt');
    if (!response.ok) throw new Error('Missing words.txt');
    const text = await response.text();
    const list = text
      .split(/\r?\n/)
      .map((word) => word.trim().toLowerCase())
      .filter((word) => /^[a-z]+$/.test(word) && word.length >= 3 && word.length <= 16);

    words = list;
    groupPools[2] = buildGroupPool(2, 140, 25);
    groupPools[3] = buildGroupPool(3, 160, 12);
    wordListReady = true;
  } catch (error) {
    wordListReady = false;
    groupPools = { 2: FALLBACK_GROUPS[2], 3: FALLBACK_GROUPS[3] };
  }
  wordVaultLoaded = true;
  updateStartButtonState();
}

function pickGroup() {
  const size = isMasterMode ? 3 : 2;
  const pool = groupPools[size].length ? groupPools[size] : FALLBACK_GROUPS[size];
  return pool[Math.floor(Math.random() * pool.length)];
}

function setGroup(group) {
  currentGroup = group;
  letterGroup.textContent = group.toUpperCase();
}

function updateWordPrompt() {
  promptRule.textContent = isMasterMode ? 'Use 3 letters in any word' : 'Use 2 letters in any word';
  promptSub.textContent = isMasterMode ? 'Master mode: three-letter fuse.' : 'Type an English word containing the letters.';
}

function parseNumberInput(raw) {
  const normalized = raw.replace(/,/g, '');
  if (!/^-?(?:\d+|\d*\.\d+)$/.test(normalized)) return null;
  const value = Number(normalized);
  if (!Number.isFinite(value)) return null;
  return value;
}

function buildMathQuestion() {
  const selections = getSelectedMathTopics();
  if (!selections.length) return null;
  const pick = selections[Math.floor(Math.random() * selections.length)];
  const wholeOnly = mathConfig.wholeOnly;
  const makeNumericQuestion = (topic, difficulty, display, answer, decimals, timeLimit, allowCalculator, options = {}) => {
    const rounded = decimals ? roundTo(answer, decimals) : answer;
    const tolerance = decimals ? 0.5 * 10 ** -decimals : 0.001;
    return {
      topic,
      difficulty,
      display,
      answerType: 'number',
      answer: rounded,
      expectedText: options.expectedText || formatNumberValue(rounded, decimals),
      decimals,
      tolerance,
      timeLimit,
      allowCalculator,
      title: options.title || display,
      note: options.note,
      accuracyText: options.accuracyText,
      requireInteger: options.requireInteger ?? (wholeOnly && decimals === 0),
      visual: options.visual || null,
    };
  };

  const makeMultiNumberQuestion = (topic, difficulty, display, answers, decimals, timeLimit, allowCalculator, options = {}) => {
    const roundedAnswers = answers.map((value) => (decimals ? roundTo(value, decimals) : value));
    const tolerance = decimals ? 0.5 * 10 ** -decimals : 0.001;
    const expectedText =
      options.expectedText || roundedAnswers.map((value) => formatNumberValue(value, decimals)).join(' or ');
    return {
      topic,
      difficulty,
      display,
      answerType: 'multi-number',
      answer: roundedAnswers,
      expectedText,
      decimals,
      tolerance,
      timeLimit,
      allowCalculator,
      title: options.title || display,
      note: options.note,
      accuracyText: options.accuracyText,
      requireInteger: options.requireInteger ?? (wholeOnly && decimals === 0),
      visual: options.visual || null,
    };
  };

  const makePairQuestion = (topic, difficulty, display, pair, decimals, timeLimit, allowCalculator, options = {}) => {
    const rounded = {
      first: decimals ? roundTo(pair.first, decimals) : pair.first,
      second: decimals ? roundTo(pair.second, decimals) : pair.second,
    };
    const tolerance = decimals ? 0.5 * 10 ** -decimals : 0.001;
    const expectedText =
      options.expectedText ||
      `${formatNumberValue(rounded.first, decimals)}, ${formatNumberValue(rounded.second, decimals)}`;
    return {
      topic,
      difficulty,
      display,
      answerType: 'pair',
      answer: rounded,
      expectedText,
      decimals,
      tolerance,
      timeLimit,
      allowCalculator,
      title: options.title || display,
      note: options.note,
      accuracyText: options.accuracyText,
      pairLabel: options.pairLabel || 'm,b',
      requireInteger: options.requireInteger ?? (wholeOnly && decimals === 0),
      visual: options.visual || null,
    };
  };

  const makeTimeQuestion = (topic, difficulty, display, time, withSeconds, timeLimit, options = {}) => ({
    topic,
    difficulty,
    display,
    answerType: 'time',
    answer: time,
    expectedText: options.expectedText || formatTimeValue(time, withSeconds),
    decimals: 0,
    tolerance: 0,
    timeLimit,
    allowCalculator: false,
    title: options.title || display,
    note: options.note,
    accuracyText: options.accuracyText || `Format: ${withSeconds ? 'H:MM:SS' : 'H:MM'}`,
    timeFormat: withSeconds ? 'hms' : 'hm',
    visual: options.visual || null,
  });

  const makeComplexQuestion = (topic, difficulty, display, answers, decimals, timeLimit, options = {}) => {
    const tolerance = decimals ? 0.5 * 10 ** -decimals : 0.001;
    const expectedText =
      options.expectedText ||
      answers.map((item) => formatComplexValue(item.re, item.im, decimals)).join(' or ');
    return {
      topic,
      difficulty,
      display,
      answerType: 'complex',
      answer: answers,
      expectedText,
      decimals,
      tolerance,
      timeLimit,
      allowCalculator: false,
      title: options.title || display,
      note: options.note,
      accuracyText: options.accuracyText || 'Format: a+ib',
      requireInteger: options.requireInteger ?? wholeOnly,
      visual: options.visual || null,
    };
  };

  if (pick.key === 'mixed') {
    const count = pick.difficulty === 'easy' ? randInt(2, 3) : pick.difficulty === 'medium' ? randInt(3, 4) : randInt(4, 5);
    const maxValue = pick.difficulty === 'easy' ? 25 : pick.difficulty === 'medium' ? 40 : 60;
    const numbers = Array.from({ length: count }, () => randInt(1, maxValue));
    const ops = Array.from({ length: count - 1 }, () => (Math.random() > 0.45 ? '+' : '-'));
    let expression = `${numbers[0]}`;
    let total = numbers[0];
    ops.forEach((op, index) => {
      const value = numbers[index + 1];
      expression += ` ${op} ${value}`;
      total = op === '+' ? total + value : total - value;
    });
    const timeLimit = pick.difficulty === 'easy' ? 25 : 20;
    return makeNumericQuestion('Mixed basic maths', pick.difficulty, expression, total, 0, timeLimit, false);
  }

  if (pick.key === 'product') {
    let a = 0;
    let b = 0;
    if (pick.difficulty === 'easy') {
      a = randInt(2, 9);
      b = randInt(2, 9);
    } else if (pick.difficulty === 'medium') {
      a = randInt(2, 9);
      b = randInt(10, 99);
    } else {
      a = randInt(10, 99);
      b = randInt(10, 99);
    }
    const timeLimit = pick.difficulty === 'easy' ? 10 : pick.difficulty === 'medium' ? 15 : 20;
    return makeNumericQuestion('Product', pick.difficulty, `${a} x ${b}`, a * b, 0, timeLimit, false);
  }

  if (pick.key === 'division') {
    let a = 0;
    let b = 0;
    let decimals = 1;
    let timeLimit = 20;
    if (pick.difficulty === 'easy') {
      if (wholeOnly) {
        b = randInt(1, 9);
        const maxK = Math.max(1, Math.floor(9 / b));
        a = b * randInt(1, maxK);
        decimals = 0;
      } else {
        a = randInt(1, 9);
        b = randInt(1, 9);
        decimals = 1;
      }
      timeLimit = 20;
    } else if (pick.difficulty === 'medium') {
      if (wholeOnly) {
        b = randInt(1, 300);
        const maxK = Math.max(1, Math.floor(300 / b));
        a = b * randInt(1, maxK);
        decimals = 0;
      } else {
        a = randInt(1, 300);
        b = randInt(1, 300);
        decimals = 2;
      }
      timeLimit = 25;
    } else if (pick.difficulty === 'hard') {
      if (wholeOnly) {
        b = randInt(1, 10000);
        const maxK = Math.max(1, Math.floor(10000 / b));
        a = b * randInt(1, maxK);
        decimals = 0;
      } else {
        a = randInt(1, 10000);
        b = randInt(1, 10000);
        decimals = 2;
      }
      timeLimit = 25;
    } else {
      if (wholeOnly) {
        b = randInt(1, 10000);
        const maxK = Math.max(1, Math.floor(10000 / b));
        a = b * randInt(1, maxK);
        decimals = 0;
      } else {
        a = randInt(1, 10000);
        b = randInt(1, 10000);
        decimals = 3;
      }
      timeLimit = 60;
    }
    const value = a / b;
    return makeNumericQuestion('Division', pick.difficulty, `${a} / ${b}`, value, decimals, timeLimit, false);
  }

  if (pick.key === 'linear') {
    let a = 0;
    let b = 0;
    let c = 0;
    let d = 0;
    let decimals = pick.difficulty === 'easy' ? 1 : 2;
    let timeLimit = pick.difficulty === 'hard' ? 30 : 20;
    let allowCalculator = pick.difficulty !== 'hard';

    if (pick.difficulty === 'hard') {
      let attempts = 0;
      let answer = 0;
      do {
        attempts += 1;
        do {
          a = randInt(1, 100);
          c = randInt(1, 100);
        } while (a === c);
        b = randInt(1, 100);
        if (wholeOnly) {
          const x = randInt(1, 12);
          d = (a - c) * x + b;
          answer = x;
        } else {
          d = randInt(1, 100);
          answer = (d - b) / (a - c);
        }
      } while ((d < 1 || d > 100) && attempts < 20);
      decimals = wholeOnly ? 0 : 2;
      return makeNumericQuestion(
        'Linear algebra',
        pick.difficulty,
        `${a}x + ${b} = ${c}x + ${d}`,
        answer,
        decimals,
        timeLimit,
        allowCalculator,
      );
    }

    const maxValue = pick.difficulty === 'easy' ? 15 : 50;
    let attempts = 0;
    let answer = 0;
    do {
      attempts += 1;
      a = randInt(1, maxValue);
      b = randInt(1, maxValue);
      if (wholeOnly) {
        const x = randInt(1, 12);
        c = a * x + b;
        answer = x;
      } else {
        c = randInt(1, maxValue);
        answer = (c - b) / a;
      }
    } while ((c < 1 || c > maxValue) && attempts < 20);
    decimals = wholeOnly ? 0 : decimals;
    return makeNumericQuestion('Linear algebra', pick.difficulty, `${a}x + ${b} = ${c}`, answer, decimals, timeLimit, allowCalculator);
  }

  if (pick.key === 'quadratic') {
    const decimals = wholeOnly ? 0 : 2;
    if (pick.difficulty === 'easy') {
      let a = 0;
      let b = 0;
      let c = 0;
      let root = 0;
      let attempts = 0;
      do {
        attempts += 1;
        a = randInt(1, 12);
        root = randInt(1, 10);
        b = randInt(1, 120);
        c = a * root * root + b;
      } while (c > 210 && attempts < 50);
      if (c > 210) {
        a = 1;
        root = 4;
        b = 5;
        c = 21;
      }

      const left = `${formatTerm(a, 'x^2', true)}${formatTerm(b, '', false)}`;
      const display = `${left} = ${c}`;
      return makeMultiNumberQuestion('Quadratic equation', pick.difficulty, display, [root, -root], decimals, 20, false, {
        note: 'Enter one root. Either solution counts.',
        accuracyText: wholeOnly ? 'Whole numbers only' : `Round to ${decimals} decimals`,
        title: 'Solve for x',
      });
    }

    if (pick.difficulty === 'medium') {
      let A = 0;
      let B = 0;
      let C = 0;
      let d = 0;
      let e = 0;
      let f = 0;
      let a = 0;
      let b = 0;
      let c = 0;
      let r1 = 0;
      let r2 = 0;
      let attempts = 0;
      do {
        attempts += 1;
        r1 = randInt(-9, 9);
        r2 = randInt(-9, 9);
        if (r1 === r2) continue;
        A = randInt(1, 8);
        B = -A * (r1 + r2);
        C = A * r1 * r2;
        d = randInt(1, 140);
        e = randInt(1, 140);
        f = randInt(1, 140);
        a = A + d;
        b = B + e;
        c = C + f;
      } while (
        attempts < 80 &&
        (Math.abs(a) > 210 || Math.abs(b) > 210 || Math.abs(c) > 210 || Math.abs(d) > 210 || Math.abs(e) > 210 || Math.abs(f) > 210)
      );
      if (
        !a ||
        !d ||
        Math.abs(a) > 210 ||
        Math.abs(b) > 210 ||
        Math.abs(c) > 210 ||
        Math.abs(d) > 210 ||
        Math.abs(e) > 210 ||
        Math.abs(f) > 210
      ) {
        A = 1;
        r1 = 2;
        r2 = -3;
        B = -A * (r1 + r2);
        C = A * r1 * r2;
        d = 3;
        e = 4;
        f = 5;
        a = A + d;
        b = B + e;
        c = C + f;
      }

      const left = formatQuadraticExpression(a, b, c);
      const right = formatQuadraticExpression(d, e, f);
      const display = `${left} = ${right}`;
      return makeMultiNumberQuestion('Quadratic equation', pick.difficulty, display, [r1, r2], decimals, 35, false, {
        note: 'Enter one root. Either solution counts.',
        accuracyText: wholeOnly ? 'Whole numbers only' : `Round to ${decimals} decimals`,
        title: 'Solve for x',
      });
    }

    let A = 0;
    let B = 0;
    let C = 0;
    let d = 0;
    let e = 0;
    let f = 0;
    let a = 0;
    let b = 0;
    let c = 0;
    let real = 0;
    let imag = 0;
    let attempts = 0;
    do {
      attempts += 1;
      real = randInt(-6, 6) || 1;
      imag = randInt(1, 6);
      A = randInt(1, 6);
      B = -2 * A * real;
      C = A * (real * real + imag * imag);
      d = randInt(1, 140);
      e = randInt(1, 140);
      f = randInt(1, 140);
      a = A + d;
      b = B + e;
      c = C + f;
    } while (
      attempts < 80 &&
      (Math.abs(a) > 210 || Math.abs(b) > 210 || Math.abs(c) > 210 || Math.abs(d) > 210 || Math.abs(e) > 210 || Math.abs(f) > 210)
    );
    if (
      !a ||
      !d ||
      Math.abs(a) > 210 ||
      Math.abs(b) > 210 ||
      Math.abs(c) > 210 ||
      Math.abs(d) > 210 ||
      Math.abs(e) > 210 ||
      Math.abs(f) > 210
    ) {
      real = 2;
      imag = 3;
      A = 1;
      B = -2 * A * real;
      C = A * (real * real + imag * imag);
      d = 4;
      e = 5;
      f = 6;
      a = A + d;
      b = B + e;
      c = C + f;
    }

    const left = formatQuadraticExpression(a, b, c);
    const right = formatQuadraticExpression(d, e, f);
    const display = `${left} = ${right}`;
    return makeComplexQuestion('Quadratic equation', pick.difficulty, display, [{ re: real, im: imag }, { re: real, im: -imag }], decimals, 35, {
      note: 'Enter one root in the form a+ib.',
      accuracyText: wholeOnly ? 'Format: a+ib (integers only)' : 'Format: a+ib',
      title: 'Solve for x',
    });
  }

  if (pick.key === 'clock') {
    const hour = randInt(1, 12);
    let minute = 0;
    let second = 0;
    let timeLimit = 10;
    let withSeconds = false;

    if (pick.difficulty === 'easy') {
      minute = randInt(0, 11) * 5;
      timeLimit = 10;
    } else if (pick.difficulty === 'medium') {
      minute = randInt(0, 59);
      timeLimit = 15;
    } else {
      minute = randInt(0, 59);
      second = randInt(0, 59);
      timeLimit = 15;
      withSeconds = true;
    }

    const time = { hour, minute, second };
    return makeTimeQuestion('Clock checking', pick.difficulty, 'Read the clock', time, withSeconds, timeLimit, {
      note: withSeconds ? 'Enter time as H:MM:SS.' : 'Enter time as H:MM.',
      title: 'Clock check',
      visual: {
        type: 'clock',
        hour,
        minute,
        second,
        showSeconds: withSeconds,
      },
    });
  }

  if (pick.key === 'graph') {
    const buildLineGraph = (difficulty, showLabels, timeLimit) => {
      const questionTypes = ['x-intercept', 'y-intercept', 'slope', 'equation'];
      const questionType = pickOne(questionTypes);
      const requireIntegerSlope = wholeOnly && (questionType === 'slope' || questionType === 'equation');
      let xInt = 0;
      let yInt = 0;
      let slope = 0;
      let attempts = 0;
      do {
        attempts += 1;
        xInt = randInt(-8, 8);
        yInt = randInt(-8, 8);
        if (xInt === 0 || yInt === 0) continue;
        slope = -yInt / xInt;
      } while (attempts < 60 && (xInt === 0 || yInt === 0 || (requireIntegerSlope && !Number.isInteger(slope))));
      if (xInt === 0 || yInt === 0 || (requireIntegerSlope && !Number.isInteger(slope))) {
        if (requireIntegerSlope) {
          xInt = 4;
          yInt = 4;
        } else {
          xInt = 4;
          yInt = 3;
        }
        slope = -yInt / xInt;
      }

      const a = yInt;
      const b = xInt;
      const c = -xInt * yInt;
      const visual = {
        type: 'graph',
        graphType: 'line',
        a,
        b,
        c,
        range: { xMin: -10, xMax: 10, yMin: -10, yMax: 10 },
        showLabels,
      };

      if (questionType === 'x-intercept') {
        return makeNumericQuestion('Graph analysis', difficulty, 'Find x-intercept', xInt, 0, timeLimit, false, {
          note: 'Read the intercept from the graph.',
          title: 'Graph analysis',
          visual,
        });
      }
      if (questionType === 'y-intercept') {
        return makeNumericQuestion('Graph analysis', difficulty, 'Find y-intercept', yInt, 0, timeLimit, false, {
          note: 'Read the intercept from the graph.',
          title: 'Graph analysis',
          visual,
        });
      }
      if (questionType === 'slope') {
        const decimals = wholeOnly ? 0 : 2;
        return makeNumericQuestion('Graph analysis', difficulty, 'Find slope', slope, decimals, timeLimit, false, {
          note: 'Use the graph to read the slope.',
          title: 'Graph analysis',
          visual,
        });
      }

      const decimals = wholeOnly ? 0 : 2;
      return makePairQuestion(
        'Graph analysis',
        difficulty,
        'Equation of line (m,b)',
        { first: slope, second: yInt },
        decimals,
        timeLimit,
        false,
        {
          note: 'Answer as m,b for y=mx+b.',
          title: 'Graph analysis',
          visual,
          pairLabel: 'm,b',
        },
      );
    };

    const buildParabolaGraph = (difficulty, showLabels, timeLimit) => {
      const questionTypes = ['x-intercept', 'y-intercept', 'slope'];
      const questionType = pickOne(questionTypes);
      const range = { xMin: -5, xMax: 5, yMin: -20, yMax: 20 };
      let A = 0;
      let B = 0;
      let C = 0;
      let r1 = 0;
      let r2 = 0;
      let attempts = 0;
      let validGraph = false;
      const evaluate = (x) => A * x * x + B * x + C;
      do {
        attempts += 1;
        A = pickOne([1, -1]);
        r1 = randInt(-4, 4);
        r2 = randInt(-4, 4);
        if (r1 === r2) continue;
        B = -A * (r1 + r2);
        C = A * r1 * r2;
        const vertexX = -B / (2 * A);
        const samples = [range.xMin, range.xMax, vertexX].map(evaluate);
        if (samples.some((value) => value < range.yMin || value > range.yMax)) continue;
        validGraph = true;
        break;
      } while (attempts < 80);
      if (!validGraph || !A || r1 === r2) {
        A = 1;
        r1 = -2;
        r2 = 3;
        B = -A * (r1 + r2);
        C = A * r1 * r2;
      }

      if (questionType === 'x-intercept') {
        const visual = {
          type: 'graph',
          graphType: 'parabola',
          a: A,
          b: B,
          c: C,
          range,
          showLabels,
        };
        const decimals = wholeOnly ? 0 : 2;
        return makeMultiNumberQuestion('Graph analysis', difficulty, 'Find an x-intercept', [r1, r2], decimals, timeLimit, false, {
          note: 'Any x-intercept counts.',
          title: 'Graph analysis',
          visual,
        });
      }
      if (questionType === 'y-intercept') {
        const visual = {
          type: 'graph',
          graphType: 'parabola',
          a: A,
          b: B,
          c: C,
          range,
          showLabels,
        };
        return makeNumericQuestion('Graph analysis', difficulty, 'Find y-intercept', C, 0, timeLimit, false, {
          note: 'Read the intercept from the graph.',
          title: 'Graph analysis',
          visual,
        });
      }

      const x0 = randInt(-3, 3);
      const slope = 2 * A * x0 + B;
      const y0 = A * x0 * x0 + B * x0 + C;
      const visual = {
        type: 'graph',
        graphType: 'parabola',
        a: A,
        b: B,
        c: C,
        range,
        showLabels,
        mark: { x: x0, y: y0 },
      };
      const decimals = wholeOnly ? 0 : 2;
      return makeNumericQuestion('Graph analysis', difficulty, `Slope at x = ${x0}`, slope, decimals, timeLimit, false, {
        note: 'Use the tangent slope at the marked x.',
        title: 'Graph analysis',
        visual,
      });
    };

    if (pick.difficulty === 'easy') {
      return buildLineGraph(pick.difficulty, true, 30);
    }
    if (pick.difficulty === 'medium') {
      return buildParabolaGraph(pick.difficulty, true, 45);
    }
    return Math.random() > 0.5
      ? buildLineGraph(pick.difficulty, false, 30)
      : buildParabolaGraph(pick.difficulty, false, 30);
  }

  return null;
}

function updateMathPrompt(question) {
  if (!question) {
    showVisual(null);
    return;
  }
  promptRule.textContent = `${question.topic} (${question.difficulty})`;
  let note = question.note;
  if (!note) {
    if (question.decimals > 0) {
      note = `Round to ${question.decimals} decimal${question.decimals === 1 ? '' : 's'}.`;
    } else {
      note = 'Answer with the exact value.';
    }
  }
  if (question.requireInteger && !note.toLowerCase().includes('whole')) {
    note += ' Whole numbers only.';
  }
  if (question.allowCalculator) {
    note += ' Calculator available.';
  }
  promptSub.textContent = note;
  letterGroup.textContent = question.display;
  calcCard.classList.toggle('hidden', !question.allowCalculator);
  wordInput.setAttribute(
    'inputmode',
    question.answerType === 'time' || question.answerType === 'complex' || question.answerType === 'pair' ? 'text' : 'decimal',
  );
  showVisual(question);
}

function roundSeconds() {
  if (gameMode !== 'word') return 10;
  if (isMasterMode) return settings.masterTime;
  if (correctCount === 0) return settings.warmupStart;
  if (correctCount <= 2) return settings.warmupAfterOne;
  const step = correctCount - 3;
  const base = settings.warmupAfterThree;
  return Math.max(settings.warmupCap, base - step);
}

function startTimerLoop() {
  if (timerHandle) cancelAnimationFrame(timerHandle);
  lastTick = 0;

  const tick = (now) => {
    if (!isRunning || isPaused) return;
    if (settings.fpsLimit && now - lastTick < 1000 / settings.fpsLimit) {
      timerHandle = requestAnimationFrame(tick);
      return;
    }
    lastTick = now;
    const elapsed = roundElapsed + (now - roundStart);
    const remaining = Math.max(0, roundDuration - elapsed);
    const remainingSeconds = remaining / 1000;
    const progress = remaining / roundDuration;

    timeLeft.textContent = remainingSeconds <= 9.9 ? remainingSeconds.toFixed(1) : Math.ceil(remainingSeconds).toString();
    timerRing.style.strokeDashoffset = `${CIRCUMFERENCE * (1 - progress)}`;

    if (remainingSeconds <= 3) {
      timerWrap.classList.add('urgent');
    } else {
      timerWrap.classList.remove('urgent');
    }

    if (remaining <= 0) {
      endGame();
      return;
    }

    timerHandle = requestAnimationFrame(tick);
  };

  timerHandle = requestAnimationFrame(tick);
}

function beginRound(durationSeconds) {
  roundDuration = durationSeconds * 1000;
  roundElapsed = 0;
  roundStart = performance.now();
  startTimerLoop();
}

function nextRound() {
  roundId += 1;
  if (gameMode === 'word') {
    isMasterMode = correctCount >= settings.roundsToMaster;
    setGroup(pickGroup());
    updateWordPrompt();
    beginRound(roundSeconds());
  } else {
    isMasterMode = false;
    currentMath = buildMathQuestion();
    updateMathPrompt(currentMath);
    beginRound(currentMath ? currentMath.timeLimit : 10);
  }
  updateHud();
}

function pauseGame() {
  if (!isRunning || isPaused) return;
  isPaused = true;
  roundElapsed += performance.now() - roundStart;
  if (timerHandle) cancelAnimationFrame(timerHandle);
  pauseOverlay.classList.remove('hidden');
  wordInput.disabled = true;
}

function resumeGame() {
  if (!isRunning || !isPaused) return;
  isPaused = false;
  roundStart = performance.now();
  pauseOverlay.classList.add('hidden');
  wordInput.disabled = false;
  wordInput.focus();
  startTimerLoop();
}

function toggleMenu(open) {
  const shouldOpen = typeof open === 'boolean' ? open : sidebar.classList.contains('hidden');
  if (shouldOpen) {
    sidebar.classList.remove('hidden');
    document.body.classList.add('menu-open');
  } else {
    sidebar.classList.add('hidden');
    document.body.classList.remove('menu-open');
  }
}

function getSuggestions(group, count = 3) {
  if (!words.length) return [];
  const matches = words.filter((word) => word.includes(group));
  if (!matches.length) return [];
  const picks = [];
  const pool = [...matches];
  for (let i = 0; i < count && pool.length > 0; i += 1) {
    const index = Math.floor(Math.random() * pool.length);
    picks.push(pool.splice(index, 1)[0]);
  }
  return picks;
}

function renderSuggestions(group) {
  const picks = getSuggestions(group, 3);
  lostGroup.textContent = group ? group.toUpperCase() : '--';
  if (!picks.length) {
    suggestionList.textContent = 'No suggestions available.';
    return;
  }
  suggestionList.textContent = picks.map((word) => word.toUpperCase()).join(', ');
}

function renderHistory() {
  if (!history.length) {
    historyList.textContent = gameMode === 'word' ? 'No words yet.' : 'No questions yet.';
    return;
  }
  historyList.innerHTML = '';
  history.forEach((entry) => {
    const item = document.createElement('div');
    item.className = 'history-item';

    const word = document.createElement('span');
    word.className = 'history-word';
    word.textContent = entry.label.toUpperCase();

    const meta = document.createElement('span');
    meta.className = 'history-time';
    meta.textContent = `${entry.time.toFixed(1)}s`;

    item.appendChild(word);
    item.appendChild(meta);
    historyList.appendChild(item);
  });
}

function extractDetails(data) {
  const entry = Array.isArray(data) ? data[0] : null;
  if (!entry) return null;
  const meanings = entry.meanings || [];
  const primary = meanings[0] || {};
  const definitionBlock = primary.definitions && primary.definitions[0];

  const synonyms = new Set();
  const antonyms = new Set();

  meanings.forEach((meaning) => {
    (meaning.synonyms || []).forEach((item) => synonyms.add(item));
    (meaning.antonyms || []).forEach((item) => antonyms.add(item));
    (meaning.definitions || []).forEach((def) => {
      (def.synonyms || []).forEach((item) => synonyms.add(item));
      (def.antonyms || []).forEach((item) => antonyms.add(item));
    });
  });

  return {
    partOfSpeech: primary.partOfSpeech || 'Unknown',
    definition: definitionBlock ? definitionBlock.definition : 'Definition unavailable.',
    synonyms: Array.from(synonyms).slice(0, 6),
    antonyms: Array.from(antonyms).slice(0, 6),
  };
}

async function checkDictionary(word) {
  if (dictionaryCache.has(word)) return dictionaryCache.get(word);

  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
    if (!response.ok) {
      if (response.status === 404) {
        const result = { ok: false, reason: 'Word not found in dictionary.', details: null };
        dictionaryCache.set(word, result);
        return result;
      }
      throw new Error('Dictionary error');
    }
    const data = await response.json();
    const details = extractDetails(data);
    const result = { ok: true, details };
    dictionaryCache.set(word, result);
    return result;
  } catch (error) {
    if (wordListReady && words.includes(word)) {
      const result = {
        ok: true,
        details: {
          partOfSpeech: 'Unknown',
          definition: 'Dictionary offline. Local word match accepted.',
          synonyms: [],
          antonyms: [],
        },
        fallback: true,
      };
      dictionaryCache.set(word, result);
      return result;
    }
    return { ok: false, reason: 'Dictionary service unavailable.', details: null };
  }
}

async function previewWord(word) {
  if (!/^[a-z]+$/.test(word) || word.length < 3) return;
  const result = await checkDictionary(word);
  if (result.ok) {
    updateWordIntel(result.details, word);
    return;
  }
  updateWordIntel(null, word);
}

function validateWordLocal(word) {
  if (!word) return { ok: false, reason: 'Type a word to defuse the bomb.' };
  if (!/^[a-z]+$/.test(word)) return { ok: false, reason: 'Letters only, no numbers or symbols.' };
  if (word.length < 3) return { ok: false, reason: 'Minimum length is 3 letters.' };
  if (!word.includes(currentGroup)) {
    return { ok: false, reason: `Must include "${currentGroup.toUpperCase()}".` };
  }
  if (usedWords.has(word)) return { ok: false, reason: 'Already used that word.' };
  return { ok: true };
}

function validateMathAnswer(raw) {
  if (!raw) return { ok: false, reason: 'Type an answer to defuse the bomb.' };
  if (!currentMath) return { ok: false, reason: 'No math question loaded.' };
  const answerType = currentMath.answerType || 'number';

  if (answerType === 'time') {
    const withSeconds = currentMath.timeFormat === 'hms';
    const parsed = parseTimeInput(raw, withSeconds);
    if (!parsed) {
      return { ok: false, reason: `Use ${withSeconds ? 'H:MM:SS' : 'H:MM'} format.` };
    }
    const expected = currentMath.answer;
    if (
      parsed.hour === expected.hour &&
      parsed.minute === expected.minute &&
      parsed.second === expected.second
    ) {
      return { ok: true, value: formatTimeValue(parsed, withSeconds) };
    }
    return { ok: false, reason: 'Incorrect answer. Try again.' };
  }

  if (answerType === 'complex') {
    const parsed = parseComplexInput(raw);
    if (!parsed) return { ok: false, reason: 'Use a+ib format.' };
    if (currentMath.requireInteger && (!Number.isInteger(parsed.re) || !Number.isInteger(parsed.im))) {
      return { ok: false, reason: 'Whole number components only.' };
    }
    const matches = currentMath.answer.some(
      (item) =>
        Math.abs(parsed.re - item.re) <= currentMath.tolerance + 1e-9 &&
        Math.abs(parsed.im - item.im) <= currentMath.tolerance + 1e-9,
    );
    if (matches) {
      return { ok: true, value: formatComplexValue(parsed.re, parsed.im, currentMath.decimals) };
    }
    return { ok: false, reason: 'Incorrect answer. Try again.' };
  }

  if (answerType === 'pair') {
    const pair = parsePairInput(raw);
    if (!pair) {
      return { ok: false, reason: `Enter two values as ${currentMath.pairLabel || 'm,b'}.` };
    }
    if (currentMath.requireInteger && (!Number.isInteger(pair.first) || !Number.isInteger(pair.second))) {
      return { ok: false, reason: 'Whole numbers only.' };
    }
    const firstOk = Math.abs(pair.first - currentMath.answer.first) <= currentMath.tolerance + 1e-9;
    const secondOk = Math.abs(pair.second - currentMath.answer.second) <= currentMath.tolerance + 1e-9;
    if (firstOk && secondOk) {
      const formatted = `${formatNumberValue(pair.first, currentMath.decimals)}, ${formatNumberValue(
        pair.second,
        currentMath.decimals,
      )}`;
      return { ok: true, value: formatted };
    }
    return { ok: false, reason: 'Incorrect answer. Try again.' };
  }

  const value = parseNumberInput(raw);
  if (value === null) return { ok: false, reason: 'Numbers only, use decimals when needed.' };
  if (currentMath.requireInteger && !Number.isInteger(value)) {
    return { ok: false, reason: 'Whole numbers only.' };
  }

  if (answerType === 'multi-number') {
    const matches = currentMath.answer.some(
      (item) => Math.abs(value - item) <= currentMath.tolerance + 1e-9,
    );
    if (matches) {
      return { ok: true, value };
    }
    return { ok: false, reason: 'Incorrect answer. Try again.' };
  }

  const diff = Math.abs(value - currentMath.answer);
  if (diff <= currentMath.tolerance + 1e-9) {
    return { ok: true, value };
  }
  return { ok: false, reason: 'Incorrect answer. Try again.' };
}

function handleCorrect(label, answerLength) {
  const answerTime = (roundElapsed + (performance.now() - roundStart)) / 1000;
  correctCount += 1;
  streak += 1;
  totalAnswerTime += answerTime;
  totalWordLength += answerLength;
  lastAnswerTime = answerTime;
  lastWordLength = answerLength;

  history.unshift({ label, time: answerTime, mode: gameMode });
  history = history.slice(0, 30);

  if (correctCount > bestScore) {
    bestScore = correctCount;
    localStorage.setItem('wordbomb-best', bestScore.toString());
  }

  updateHud();
  renderHistory();
  promptCard.classList.add('pulse');
  setTimeout(() => promptCard.classList.remove('pulse'), 300);

  if (gameMode === 'word' && correctCount === settings.roundsToMaster) {
    setStatus('Master mode engaged. Three-letter fuse now.', 'good');
  } else {
    setStatus('Locked in. Next fuse ready.', 'good');
  }

  wordInput.value = '';
  nextRound();
}

function handleError(message) {
  setStatus(message, 'bad');
  streak = 0;
  updateHud();
  wordInput.classList.remove('shake');
  void wordInput.offsetWidth;
  wordInput.classList.add('shake');
}

async function handleSubmit(event) {
  event.preventDefault();
  if (!isRunning || isPaused || isChecking) return;

  if (gameMode === 'word') {
    const raw = wordInput.value.trim().toLowerCase();
    const localCheck = validateWordLocal(raw);
    if (!localCheck.ok) {
      previewWord(raw);
      handleError(localCheck.reason);
      return;
    }

    const currentRound = roundId;
    isChecking = true;
    wordInput.disabled = true;
    setStatus('Checking dictionary...', null);

    const result = await checkDictionary(raw);
    isChecking = false;
    wordInput.disabled = isPaused;

    if (!isRunning || isPaused || currentRound !== roundId) return;

    if (!result.ok) {
      updateWordIntel(null, raw);
      handleError(result.reason);
      return;
    }

    updateWordIntel(result.details, raw);
    usedWords.add(raw);
    handleCorrect(raw, raw.length);
    return;
  }

  const raw = wordInput.value.trim();
  const check = validateMathAnswer(raw);
  if (!check.ok) {
    updateMathIntel(currentMath, raw || undefined);
    setStatus(`${check.reason} Bomb detonated.`, 'bad');
    endGame();
    return;
  }

  updateMathIntel(currentMath, check.value);
  handleCorrect(currentMath.display, raw.replace(/\s+/g, '').length);
}

function startGame() {
  if (gameMode === 'math' && getSelectedMathTopics().length === 0) {
    setStatus('Select at least one math topic.', 'bad');
    return;
  }

  correctCount = 0;
  streak = 0;
  usedWords = new Set();
  isMasterMode = false;
  isRunning = true;
  isPaused = false;
  isChecking = false;
  totalAnswerTime = 0;
  totalWordLength = 0;
  lastAnswerTime = 0;
  lastWordLength = 0;
  history = [];
  roundElapsed = 0;
  roundId = 0;
  currentMath = null;

  toggleMenu(false);
  endScreen.classList.add('hidden');
  startScreen.classList.add('hidden');
  pauseOverlay.classList.add('hidden');

  wordInput.disabled = false;
  wordInput.value = '';
  wordInput.focus();
  calcExpression = '';
  updateCalculator();

  if (gameMode === 'word') {
    updateWordIntel(null, null);
  } else {
    updateMathIntel(null, null);
  }

  updateHud();
  renderHistory();
  setStatus('Bomb armed. Move fast.', null);
  nextRound();
}

function endGame() {
  isRunning = false;
  isPaused = false;
  if (timerHandle) cancelAnimationFrame(timerHandle);
  wordInput.disabled = true;

  const avgTime = correctCount ? totalAnswerTime / correctCount : 0;
  const avgLength = correctCount ? totalWordLength / correctCount : 0;

  endSummary.textContent = `You survived ${correctCount} round${correctCount === 1 ? '' : 's'}.`;
  finalScore.textContent = correctCount;
  finalBest.textContent = bestScore;
  finalMode.textContent = gameMode === 'word' ? 'Word Bomb' : 'Math Bomb';
  finalAvgTime.textContent = correctCount ? formatSeconds(avgTime) : '--';
  finalAvgLength.textContent = correctCount ? avgLength.toFixed(1) : '--';

  if (gameMode === 'word') {
    renderSuggestions(currentGroup);
    suggestionsPanel.classList.remove('hidden');
  } else {
    suggestionsPanel.classList.add('hidden');
  }

  endScreen.classList.remove('hidden');
}

function togglePause() {
  if (!isRunning) return;
  if (isPaused) {
    resumeGame();
    toggleMenu(false);
    return;
  }
  pauseGame();
  toggleMenu(true);
}

function openStartScreen(message) {
  if (timerHandle) cancelAnimationFrame(timerHandle);
  isRunning = false;
  isPaused = false;
  isChecking = false;
  wordInput.disabled = true;
  startScreen.classList.remove('hidden');
  endScreen.classList.add('hidden');
  pauseOverlay.classList.add('hidden');
  toggleMenu(false);
  setStatus(message || 'Adjust setup and start.', null);
}

function switchMode(mode) {
  if (mode === gameMode) return;
  setMode(mode);
  openStartScreen('Mode switched. Ready when you are.');
}

function updateCalculator() {
  const display = calcExpression || '0';
  calcDisplay.textContent = display;
  const result = evaluateExpression(calcExpression);
  calcResult.textContent = result === null ? '= --' : `= ${result}`;
}

function evaluateExpression(expression) {
  if (!expression) return 0;
  if (!/^[0-9+\-*/().\s]+$/.test(expression)) return null;
  try {
    const value = Function(`"use strict";return (${expression})`)();
    if (!Number.isFinite(value)) return null;
    return Number(value.toFixed(4));
  } catch (error) {
    return null;
  }
}

function handleCalcInput(action) {
  if (action === 'clear') {
    calcExpression = '';
    updateCalculator();
    return;
  }
  if (action === 'back') {
    calcExpression = calcExpression.slice(0, -1);
    updateCalculator();
    return;
  }
  if (action === '=') {
    const result = evaluateExpression(calcExpression);
    if (result !== null) {
      calcExpression = String(result);
    }
    updateCalculator();
    return;
  }
  calcExpression += action;
  updateCalculator();
}

function bindSettings() {
  fontSizeInput.addEventListener('input', () => {
    const value = clamp(Number(fontSizeInput.value) || 100, 85, 120);
    settings.fontScale = value / 100;
    fontSizeValue.textContent = `${value}%`;
    applySettings();
    saveSettings();
  });

  fpsLimitInput.addEventListener('change', () => {
    const value = clamp(Number(fpsLimitInput.value) || 60, 15, 144);
    settings.fpsLimit = value;
    fpsLimitInput.value = value;
    saveSettings();
  });

  warmupStartInput.addEventListener('change', () => {
    settings.warmupStart = clamp(Number(warmupStartInput.value) || 30, 5, 60);
    warmupStartInput.value = settings.warmupStart;
    updateRuleGrid();
    saveSettings();
  });

  warmupAfterOneInput.addEventListener('change', () => {
    settings.warmupAfterOne = clamp(Number(warmupAfterOneInput.value) || 20, 5, 60);
    warmupAfterOneInput.value = settings.warmupAfterOne;
    updateRuleGrid();
    saveSettings();
  });

  warmupAfterThreeInput.addEventListener('change', () => {
    settings.warmupAfterThree = clamp(Number(warmupAfterThreeInput.value) || 10, 5, 60);
    warmupAfterThreeInput.value = settings.warmupAfterThree;
    updateRuleGrid();
    saveSettings();
  });

  warmupCapInput.addEventListener('change', () => {
    settings.warmupCap = clamp(Number(warmupCapInput.value) || 8, 3, 30);
    warmupCapInput.value = settings.warmupCap;
    updateRuleGrid();
    saveSettings();
  });

  masterTimeInput.addEventListener('change', () => {
    settings.masterTime = clamp(Number(masterTimeInput.value) || 8, 3, 30);
    masterTimeInput.value = settings.masterTime;
    saveSettings();
  });

  masterRoundsInput.addEventListener('change', () => {
    settings.roundsToMaster = clamp(Number(masterRoundsInput.value) || 20, 5, 60);
    masterRoundsInput.value = settings.roundsToMaster;
    updateRuleGrid();
    updateMeter();
    saveSettings();
  });
}

function bindMathConfig() {
  [topicMixed, topicProduct, topicDivision, topicLinear, topicQuadratic, topicClock, topicGraph, wholeMode].forEach((checkbox) => {
    checkbox.addEventListener('change', updateMathConfigFromUI);
  });
  [
    topicMixedDiff,
    topicProductDiff,
    topicDivisionDiff,
    topicLinearDiff,
    topicQuadraticDiff,
    topicClockDiff,
    topicGraphDiff,
  ].forEach((select) => {
    select.addEventListener('change', updateMathConfigFromUI);
  });
}

startButton.addEventListener('click', () => {
  if (!startButton.disabled) startGame();
});

restartButton.addEventListener('click', () => {
  startGame();
});

restartButtonSide.addEventListener('click', () => {
  startGame();
  toggleMenu(false);
});

resumeButton.addEventListener('click', () => {
  resumeGame();
  toggleMenu(false);
});

menuButton.addEventListener('click', () => {
  if (isRunning && !isPaused) {
    pauseGame();
  }
  toggleMenu(true);
});

closeMenu.addEventListener('click', () => {
  toggleMenu(false);
  if (isPaused) resumeGame();
});

modeWordButton.addEventListener('click', () => {
  if (gameMode === 'word') {
    openStartScreen();
  } else {
    switchMode('word');
  }
});

modeMathButton.addEventListener('click', () => {
  if (gameMode === 'math') {
    openStartScreen();
  } else {
    switchMode('math');
  }
});

wordForm.addEventListener('submit', handleSubmit);

calcCard.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const action = button.dataset.calc;
  if (!action) return;
  handleCalcInput(action);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    togglePause();
  }
});

loadSettings();
loadMathConfig();
applySettings();
applyMathConfigToUI();
bindSettings();
bindMathConfig();
setMode(gameMode, false);
wordInput.disabled = true;
updateCalculator();
loadWords();
