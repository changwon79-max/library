'use strict';

/* ======================================================================
   스토리북 연출 편집기 (editor.js)
   - 리더(reader.js)와 같은 연출 규칙을 쓴다. 문장/교훈/인터랙션/단어장은
     절대 바꾸지 않는다. 바꾸는 것은 연출(위치·자세·크기·카메라·속도)뿐.
   - 순수 함수(테스트 가능)는 파일 위쪽, 브라우저 앱은 아래쪽에 있다.
   ====================================================================== */

var LEVELS = ['starter', 'easy', 'middle1', 'middle2'];
var LEVEL_LABELS = { starter: '스타터', easy: '쉬움', middle1: '중간 1', middle2: '중간 2' };
var DO_LABELS = {
  enter: '등장', exit: '퇴장', move: '이동', pose: '자세',
  react: '반응', emphasise: '강조', idle: '가만히', fx: '효과음'
};
var ACTOR_KO = { hare: '토끼', tortoise: '거북이', crowd: '관중' };
var MAX_SCALE = 1.5;
var PAN_MIN_SCALE = 1.2; // 팬은 화면 밖 그림 위로 움직여야 해서 최소 1.2배 줌이 필요하다
var TIMINGS = { enter: 900, exit: 900, move: 1200, pose: 300, react: 600, emphasise: 500, idle: 1500, fx: 1500, camera: 2000 };

/* ---------------- 순수 함수 ---------------- */

function clamp(v, lo, hi) {
  v = Number(v);
  if (!isFinite(v)) return lo;
  return Math.min(hi, Math.max(lo, v));
}

function deepClone(o) { return JSON.parse(JSON.stringify(o)); }

function actorKo(id, story) {
  if (ACTOR_KO[id]) return ACTOR_KO[id];
  var def = story && story.actors && story.actors[id];
  return (def && def.name) || id;
}

/* 리더(reader.js)의 focusPoint와 같다: 배우의 머리 쪽을 초점으로 잡는다. */
function focusPoint(state, actorId, story) {
  var a = state.actors[actorId];
  if (!a || a.inset) return null;
  var size = (story.actors[actorId] && story.actors[actorId].size) || 0.3;
  return [a.x, Math.max(0, a.y - size / 2)];
}

/* 리더의 clampCam과 같다. 무대가 배경과 같은 4:3이라 정규화 좌표로 충분하다. */
function clampCam(cam) {
  cam.scale = Math.max(1, Math.min(MAX_SCALE, cam.scale));
  var hx = 1 / (2 * cam.scale);
  cam.fx = clamp(cam.fx, hx, 1 - hx);
  cam.fy = clamp(cam.fy, hx, 1 - hx);
  return cam;
}

/* 그림을 좌우로 뒤집어야 하는지: 그 자세의 원래 보는 방향(facing)과
   마지막 이동 방향(heading)이 다르면 뒤집는다. */
function isMirrored(story, actorId, a) {
  var def = story.actors[actorId];
  var facing = def && def.facing && def.facing[a.pose];
  return !!(facing && a.heading && facing !== a.heading);
}

/* 리더의 applyCue와 같은 규칙으로 상태에 cue 하나를 적용한다. */
function applyCueToState(state, cue, story) {
  if (!cue) return;
  if (cue.camera) {
    var cam = state.cam;
    if (cue.camera === 'pan') {
      var amt = cue.amount || 0;
      cam.scale = Math.max(cam.scale, PAN_MIN_SCALE);
      if (cue.dir === 'right') cam.fx += amt;
      else if (cue.dir === 'left') cam.fx -= amt;
      else if (cue.dir === 'down') cam.fy += amt;
      else if (cue.dir === 'up') cam.fy -= amt;
    } else {
      if (cue.focus) {
        var p = focusPoint(state, cue.focus, story);
        if (p) { cam.fx = p[0]; cam.fy = p[1]; }
      }
      if (typeof cue.to === 'number') cam.scale = Math.min(MAX_SCALE, cue.to);
    }
    clampCam(cam);
    return;
  }
  var a = cue.actor && state.actors[cue.actor];
  if (!a) return;
  switch (cue.do) {
    case 'enter':
      a.visible = true;
      if (cue.from === 'left') a.heading = 'right';
      else if (cue.from === 'right') a.heading = 'left';
      break;
    case 'exit': a.visible = false; break;
    case 'move':
      if (a.x !== null && cue.to[0] !== a.x) a.heading = cue.to[0] > a.x ? 'right' : 'left';
      a.x = cue.to[0]; a.y = cue.to[1]; a.inset = false; a.visible = true;
      break;
    default:
      if (a.inset) a.visible = true;
  }
  var def = story.actors[cue.actor];
  if (cue.pose && def && def.poses && def.poses[cue.pose]) a.pose = cue.pose;
}

/*
 * 장면 상태 계산. upToIdx 문장까지(포함)의 cue를 순서대로 적용한다.
 * upToIdx = -1 이면 장면 시작(캐스트) 상태. 리더의 initialState/stateAt 규칙과 같다:
 * 이 수준에서 쓰이는 enter cue가 있는 배우는 cue가 나올 때까지 숨겨져 있고,
 * 쓰이지 않는 enter cue가 있는 배우는 처음부터 무대에 있다.
 */
function computeState(story, scene, level, upToIdx) {
  var rows = (scene.sentences && scene.sentences[level]) || [];
  var used = {};
  rows.forEach(function (r) { (r.cues || []).forEach(function (k) { used[k] = true; }); });
  var cam0 = scene.camera || {};
  var focus0 = cam0.focus || [0.5, 0.5];
  var state = {
    actors: {},
    cam: { scale: cam0.scale || 1, fx: focus0[0], fy: focus0[1] }
  };
  var entering = {};
  Object.keys(scene.cues || {}).forEach(function (k) {
    var c = scene.cues[k];
    if (c.do === 'enter' && used[k]) entering[c.actor] = c.from || 'fade';
  });
  (scene.cast || []).forEach(function (c) {
    if (!c.at) {
      // 가이드에 위치가 없는 배우: 리더에서는 모서리 상자로 보인다
      state.actors[c.actor] = { x: null, y: null, inset: true, pose: c.pose, visible: false, heading: null };
      return;
    }
    state.actors[c.actor] = { x: c.at[0], y: c.at[1], pose: c.pose, visible: !entering[c.actor], heading: c.heading || null };
  });
  if (upToIdx < 0) {
    // 편집기의 "장면 시작" 보기: 들어오는 배우도 시작 위치에 보이게 한다 (위치 조절이 목적이라, 읽기용 리더처럼 숨기지 않는다).
    Object.keys(state.actors).forEach(function (id) { if (!state.actors[id].inset) state.actors[id].visible = true; });
  }
  for (var i = 0; i <= upToIdx && i < rows.length; i++) {
    (rows[i].cues || []).forEach(function (k) { applyCueToState(state, scene.cues[k], story); });
  }
  return state;
}

/* 리더의 camTransform과 같다. 무대 크기 W×H(픽셀)를 받아 이동량을 돌려준다. */
function camTransform(cam, W, H) {
  var s = clamp(cam.scale || 1, 1, MAX_SCALE);
  var tx = W / 2 - cam.fx * W * s;
  var ty = H / 2 - cam.fy * H * s;
  tx = Math.min(0, Math.max(W - W * s, tx));
  ty = Math.min(0, Math.max(H - H * s, ty));
  return { tx: tx, ty: ty, scale: s };
}

/*
 * 드래그 대상 판정: 선택한 문장에 그 배우의 move cue가 있으면 그 cue의 "to"를,
 * 없으면 장면 cast의 "at"을 고친다.
 * 반환: { kind:'move', cueKey } 또는 { kind:'cast', castIdx } 또는 null.
 */
function dragTargetFor(story, scene, level, sentenceIdx, actorId) {
  if (sentenceIdx >= 0) {
    var rows = (scene.sentences && scene.sentences[level]) || [];
    var row = rows[sentenceIdx];
    if (row) {
      for (var i = 0; i < (row.cues || []).length; i++) {
        var c = scene.cues[row.cues[i]];
        if (c && c.do === 'move' && c.actor === actorId) return { kind: 'move', cueKey: row.cues[i] };
      }
    }
  }
  var castIdx = (scene.cast || []).findIndex(function (c) { return c.actor === actorId; });
  if (castIdx >= 0) return { kind: 'cast', castIdx: castIdx };
  return null;
}

function cueDurationMs(cue) {
  if (!cue) return 0;
  if (typeof cue.ms === 'number') return cue.ms;
  if (cue.camera) return TIMINGS.camera;
  return TIMINGS[cue.do] || 0;
}

/* "scenes[1].cues.c1.to" 같은 경로로 원본 값을 읽는다. */
function getByPath(obj, path) {
  var cur = obj;
  var parts = path.replace(/\[(\d+)\]/g, '.$1').split('.');
  for (var i = 0; i < parts.length; i++) {
    if (cur == null) return undefined;
    cur = cur[parts[i]];
  }
  return cur;
}

function fmtVal(v) {
  if (v === undefined) return '(없음)';
  if (v === null) return '(없음)';
  if (Array.isArray(v)) return '[' + v.map(function (n) { return typeof n === 'number' ? fmtNum(n) : String(n); }).join(', ') + ']';
  if (typeof v === 'number') return fmtNum(v);
  if (typeof v === 'boolean') return v ? '예' : '아니요';
  return String(v);
}
function fmtNum(n) {
  var r = Math.round(n * 100) / 100;
  return String(r);
}

/* node 테스트용 내보내기 */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    clamp: clamp, deepClone: deepClone, actorKo: actorKo,
    focusPoint: focusPoint, clampCam: clampCam, isMirrored: isMirrored,
    applyCueToState: applyCueToState,
    computeState: computeState, camTransform: camTransform,
    dragTargetFor: dragTargetFor, cueDurationMs: cueDurationMs,
    getByPath: getByPath, fmtVal: fmtVal,
    LEVELS: LEVELS, TIMINGS: TIMINGS, MAX_SCALE: MAX_SCALE, PAN_MIN_SCALE: PAN_MIN_SCALE
  };
}

/* ======================================================================
   브라우저 앱
   ====================================================================== */
if (typeof document !== 'undefined') (function () {

  /* ---------- URL 기준: 모든 데이터/이미지 주소는 이 변수 하나로 ---------- */
  var params = new URLSearchParams(location.search);
  var BASE = (params.get('base') || '').replace(/\/$/, '');
  function bundleUrl() {
    return BASE ? BASE + '/stories/reader/stories-bundle.js' : 'stories-bundle.js';
  }
  function dataUrl(folder) {
    return BASE ? BASE + '/stories/' + folder + '/code/data.json' : '../' + folder + '/code/data.json';
  }
  function imgUrl(folder, file) {
    return BASE ? BASE + '/stories/' + folder + '/design/' + file : '../' + folder + '/design/' + file;
  }

  /* ---------- 상태 ---------- */
  var stories = [];
  var storyIdx = 0;
  var currentFolder = '';
  var original = null;   // 불러온 그대로 (비교 기준)
  var working = null;    // 편집 중인 복사본
  var level = 'starter';
  var sceneIdx = 0;
  var sentenceIdx = -1;  // -1 = 장면 시작(캐스트) 상태
  var selectedActor = null;
  var changes = new Map(); // path -> { path, label, oldVal, newVal }
  var dragging = null;
  var previewRunning = false;
  var reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var aspectCache = {};  // 이미지 파일 -> 가로/세로 비율
  var stageSize = { w: 0, h: 0 };

  /* ---------- 요소 ---------- */
  function $(id) { return document.getElementById(id); }
  var stageEl = $('stage'), worldEl = $('world'), bgImg = $('bgImg'),
    actorLayer = $('actorLayer'), dragTag = $('dragTag'), fxBadge = $('fxBadge'),
    textStrip = $('textStrip'), stageStatus = $('stageStatus'),
    sceneNav = $('sceneNav'), sentenceNav = $('sentenceNav'),
    storySelect = $('storySelect'), levelGroup = $('levelGroup'),
    cueList = $('cueList'), cueContext = $('cueContext'),
    castList = $('castList'), sizeList = $('sizeList'),
    changeList = $('changeList'), changeCount = $('changeCount'),
    saveBtn = $('saveBtn'), resetBtn = $('resetBtn'),
    previewBtn = $('previewBtn'), restartBtn = $('restartBtn'),
    loadMsg = $('loadMsg'), saveNote = $('saveNote');

  function curStory() { return working; }
  function curScene() { return working.scenes[sceneIdx]; }
  function curRows() { var sc = curScene(); return (sc.sentences && sc.sentences[level]) || []; }
  function curSentence() { var rows = curRows(); return sentenceIdx >= 0 ? rows[sentenceIdx] : null; }

  /* ---------- 변경 추적 ---------- */
  function pathLabel(path) {
    var m;
    if ((m = /^actors\.([^.]+)\.size$/.exec(path))) return actorKo(m[1], working) + ' 크기';
    if ((m = /^scenes\[(\d+)\]\.cast\[(\d+)\]\.at$/.exec(path))) {
      var sc = working.scenes[+m[1]];
      return sc.id + ' ' + actorKo(sc.cast[+m[2]].actor, working) + ' 시작 위치';
    }
    if ((m = /^scenes\[(\d+)\]\.cast\[(\d+)\]\.pose$/.exec(path))) {
      var sc2 = working.scenes[+m[1]];
      return sc2.id + ' ' + actorKo(sc2.cast[+m[2]].actor, working) + ' 시작 자세';
    }
    if ((m = /^scenes\[(\d+)\]\.cast\[(\d+)\]\.heading$/.exec(path))) {
      var sc2b = working.scenes[+m[1]];
      return sc2b.id + ' ' + actorKo(sc2b.cast[+m[2]].actor, working) + ' 보는 방향';
    }
    if ((m = /^scenes\[(\d+)\]\.cues\.([a-z0-9]+)\.(.+)$/.exec(path))) {
      var sc3 = working.scenes[+m[1]];
      var cue = sc3.cues[m[2]];
      var what = { to: cue && cue.camera ? '확대/이동 목표' : '이동 목표', from: cue && cue.camera ? '시작 배율' : '등장 방향', pose: '자세', ms: '속도', camera: '카메라 종류', dir: '이동 방향', amount: '이동량', focus: '초점', fx: '효과음' }[m[3]] || m[3];
      return sc3.id + ' ' + m[2] + ' ' + what;
    }
    return path;
  }
  function recordChange(path, newVal) {
    var oldVal = getByPath(original, path);
    var same = JSON.stringify(oldVal) === JSON.stringify(newVal);
    if (same) { changes.delete(path); }
    else { changes.set(path, { path: path, label: pathLabel(path), oldVal: deepClone(oldVal), newVal: deepClone(newVal) }); }
    renderChangeList();
  }
  function renderChangeList() {
    changeCount.textContent = '(' + changes.size + ')';
    saveBtn.textContent = changes.size ? '저장하기 (' + changes.size + ')' : '저장하기';
    saveBtn.disabled = changes.size === 0;
    changeList.innerHTML = '';
    if (!changes.size) {
      var li0 = document.createElement('li');
      li0.className = 'empty-note';
      li0.textContent = '아직 바뀐 게 없어요.';
      changeList.appendChild(li0);
      return;
    }
    changes.forEach(function (c) {
      var li = document.createElement('li');
      var b = document.createElement('strong');
      b.textContent = c.label + ': ';
      var oldS = document.createElement('span');
      oldS.className = 'old';
      oldS.textContent = fmtVal(c.oldVal);
      var arrow = document.createTextNode(' → ');
      var newS = document.createElement('span');
      newS.className = 'new';
      newS.textContent = fmtVal(c.newVal);
      li.appendChild(b); li.appendChild(oldS); li.appendChild(arrow); li.appendChild(newS);
      changeList.appendChild(li);
    });
  }

  /* ---------- 무대 그리기 ---------- */
  function measureStage() {
    var r = stageEl.getBoundingClientRect();
    stageSize = { w: r.width, h: r.height };
  }
  function actorHeightPx(actorId) {
    var size = (working.actors[actorId] && working.actors[actorId].size) || 0.3;
    return size * stageSize.h;
  }
  function actorWidthPx(actorId, pose) {
    var def = working.actors[actorId];
    var file = def && def.poses && def.poses[pose];
    var ratio = (file && aspectCache[file]) || 1;
    return actorHeightPx(actorId) * ratio;
  }
  function poseFile(actorId, pose) {
    var def = working.actors[actorId];
    return (def && def.poses && def.poses[pose]) || '';
  }

  var actorEls = {};
  function buildActors() {
    actorLayer.innerHTML = '';
    actorEls = {};
    curScene().cast.forEach(function (c) {
      var def = working.actors[c.actor];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'actor';
      b.dataset.actor = c.actor;
      b.setAttribute('aria-label', actorKo(c.actor, working));
      var flip = document.createElement('span');
      flip.className = 'flip';
      var breathe = document.createElement('span');
      breathe.className = 'breathe';
      var img = document.createElement('img');
      img.draggable = false;
      img.alt = '';
      breathe.appendChild(img);
      flip.appendChild(breathe);
      b.appendChild(flip);
      b.addEventListener('pointerdown', function (ev) { onActorPointerDown(ev, c.actor); });
      b.addEventListener('click', function () { selectActor(c.actor); });
      b.addEventListener('keydown', function (ev) { onActorKey(ev, c.actor); });
      actorLayer.appendChild(b);
      actorEls[c.actor] = b;
    });
  }

  function placeActorEl(id, a, opts) {
    var el = actorEls[id];
    if (!el) return;
    opts = opts || {};
    if (a.inset || a.x === null || a.y === null) {
      el.style.opacity = '0';
      el.classList.toggle('hidden', true);
      return;
    }
    var h = actorHeightPx(id);
    var w = actorWidthPx(id, a.pose);
    var dur = opts.animate && !reducedMotion ? (opts.durations && opts.durations[id] != null ? opts.durations[id] : 0) : 0;
    el.style.transition = dur > 0
      ? 'left ' + dur + 'ms ease-in-out, top ' + dur + 'ms ease-in-out, opacity ' + dur + 'ms ease'
      : 'none';
    el.style.height = h + 'px';
    el.style.width = w + 'px';
    el.style.left = (a.x * 100) + '%';
    el.style.top = (a.y * 100) + '%';
    el.style.opacity = a.visible ? '1' : '0';
    el.classList.toggle('hidden', !a.visible);
    el.classList.toggle('selected', selectedActor === id);
    var flip = el.querySelector('.flip');
    if (flip) flip.classList.toggle('mirrored', isMirrored(working, id, a));
    var file = poseFile(id, a.pose);
    var img = el.querySelector('img');
    var src = file ? imgUrl(currentFolder, file) : '';
    if (img.getAttribute('src') !== src) {
      img.src = src;
      img.alt = actorKo(id, working) + ' (' + a.pose + ')';
      if (opts.animate && !reducedMotion && img.getAttribute('data-had-src')) {
        img.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 300 });
      }
      img.setAttribute('data-had-src', '1');
      img.onload = function () {
        if (img.naturalWidth && img.naturalHeight) {
          aspectCache[file] = img.naturalWidth / img.naturalHeight;
          el.style.width = actorWidthPx(id, a.pose) + 'px';
        }
      };
    }
  }

  function renderStage(state, opts) {
    opts = opts || {};
    measureStage();
    var sc = curScene();
    var bgSrc = imgUrl(currentFolder, sc.background);
    if (bgImg.getAttribute('src') !== bgSrc) {
      bgImg.src = bgSrc;
      bgImg.alt = sc.alt || '';
    }
    var cam = camTransform(state.cam, stageSize.w || 800, stageSize.h || 600);
    var camMs = opts.animate && !reducedMotion ? (opts.camMs || 0) : 0;
    worldEl.style.transition = camMs > 0 ? 'transform ' + camMs + 'ms ease-in-out' : 'none';
    worldEl.style.transform = 'translate(' + cam.tx + 'px,' + cam.ty + 'px) scale(' + cam.scale + ')';
    Object.keys(state.actors).forEach(function (id) { placeActorEl(id, state.actors[id], opts); });
    updateTextStrip();
  }

  function currentState() {
    return computeState(working, curScene(), level, sentenceIdx);
  }
  function renderStageNow() { renderStage(currentState(), { animate: false }); }

  function updateTextStrip() {
    var sc = curScene();
    var sen = curSentence();
    textStrip.innerHTML = '';
    var tag = document.createElement('span');
    tag.className = 'scene-tag';
    tag.textContent = sc.id + ' · ' + (sc.title || '') + (sen ? ' · ' + (sentenceIdx + 1) + '번 문장' : ' · 장면 시작');
    var txt = document.createElement('span');
    txt.textContent = sen ? sen.text : '장면 시작 — 캐릭터들이 처음 서 있는 자리예요.';
    textStrip.appendChild(tag);
    textStrip.appendChild(txt);
  }

  /* ---------- 장면/문장 네비게이션 ---------- */
  function renderSceneNav() {
    sceneNav.innerHTML = '';
    working.scenes.forEach(function (sc, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.textContent = (i + 1) + '장 ' + (sc.title || sc.id);
      b.setAttribute('aria-pressed', String(i === sceneIdx));
      b.addEventListener('click', function () { selectScene(i); });
      sceneNav.appendChild(b);
    });
  }
  function renderSentenceNav() {
    sentenceNav.innerHTML = '';
    var rows = curRows();
    var li0 = document.createElement('li');
    var b0 = document.createElement('button');
    b0.type = 'button';
    b0.innerHTML = '';
    var n0 = document.createElement('span');
    n0.className = 'num';
    n0.textContent = '0';
    b0.appendChild(n0);
    b0.appendChild(document.createTextNode('장면 시작 (캐스트)'));
    b0.setAttribute('aria-current', String(sentenceIdx === -1));
    b0.addEventListener('click', function () { selectSentence(-1); });
    li0.appendChild(b0);
    sentenceNav.appendChild(li0);
    rows.forEach(function (row, i) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      var n = document.createElement('span');
      n.className = 'num';
      n.textContent = String(i + 1);
      b.appendChild(n);
      b.appendChild(document.createTextNode(row.text || ''));
      b.setAttribute('aria-current', String(i === sentenceIdx));
      b.addEventListener('click', function () { selectSentence(i); });
      li.appendChild(b);
      sentenceNav.appendChild(li);
    });
    previewBtn.disabled = sentenceIdx < 0 || previewRunning;
  }
  function selectScene(i) {
    sceneIdx = i;
    sentenceIdx = -1;
    selectedActor = null;
    buildActors();
    renderSceneNav();
    renderSentenceNav();
    renderCuePanel();
    renderCastPanel();
    renderSizePanel();
    renderStageNow();
    updateStageStatus();
  }
  function selectSentence(i) {
    sentenceIdx = i;
    selectedActor = null;
    renderSentenceNav();
    renderCuePanel();
    renderStageNow();
    updateStageStatus();
  }
  function selectLevel(lv) {
    level = lv;
    var rows = curRows();
    if (sentenceIdx >= rows.length) sentenceIdx = rows.length - 1;
    levelGroup.querySelectorAll('.level-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.level === lv));
    });
    renderSentenceNav();
    renderCuePanel();
    renderStageNow();
    updateStageStatus();
  }

  function updateStageStatus() {
    var sc = curScene();
    var sen = curSentence();
    stageStatus.textContent = sc.id + ' ' + (sc.title || '') + ' · ' + LEVEL_LABELS[level] +
      (sen ? ' · ' + (sentenceIdx + 1) + '/' + curRows().length + '번 문장' : ' · 장면 시작') +
      ' · 캐릭터를 드래그하면 위치를 바꿀 수 있어요.';
  }

  /* ---------- 배우 선택/드래그 ---------- */
  function selectActor(id) {
    selectedActor = id;
    Object.keys(actorEls).forEach(function (k) { actorEls[k].classList.toggle('selected', k === id); });
    showDragTag(id, null);
    updateStageStatus();
  }
  function dragTargetLabel(id) {
    var t = dragTargetFor(working, curScene(), level, sentenceIdx, id);
    if (!t) return null;
    return t.kind === 'move' ? actorKo(id, working) + ' 이동 목표' : actorKo(id, working) + ' 시작 위치';
  }
  function showDragTag(id, pos) {
    var label = dragTargetLabel(id);
    if (!label) { dragTag.hidden = true; return; }
    dragTag.hidden = false;
    dragTag.textContent = pos
      ? '드래그: ' + label + ' [' + fmtNum(pos[0]) + ', ' + fmtNum(pos[1]) + ']'
      : label + ' — 드래그해서 옮기세요';
  }
  function targetValue(t) {
    if (t.kind === 'move') return curScene().cues[t.cueKey].to.slice();
    return curScene().cast[t.castIdx].at.slice();
  }
  function setTargetValue(t, v) {
    if (t.kind === 'move') curScene().cues[t.cueKey].to = [v[0], v[1]];
    else curScene().cast[t.castIdx].at = [v[0], v[1]];
  }
  function targetPath(t) {
    if (t.kind === 'move') return 'scenes[' + sceneIdx + '].cues.' + t.cueKey + '.to';
    return 'scenes[' + sceneIdx + '].cast[' + t.castIdx + '].at';
  }

  function onActorPointerDown(ev, actorId) {
    if (previewRunning) return;
    ev.preventDefault();
    selectActor(actorId);
    var t = dragTargetFor(working, curScene(), level, sentenceIdx, actorId);
    if (!t) return;
    measureStage();
    var state = currentState();
    var a = state.actors[actorId];
    dragging = {
      actorId: actorId, target: t,
      startClientX: ev.clientX, startClientY: ev.clientY,
      startX: a.x, startY: a.y,
      pose: a.pose, heading: a.heading || null,
      origVal: targetValue(t)
    };
    actorEls[actorId].setPointerCapture(ev.pointerId);
    actorEls[actorId].addEventListener('pointermove', onActorPointerMove);
    actorEls[actorId].addEventListener('pointerup', onActorPointerUp, { once: true });
    actorEls[actorId].addEventListener('pointercancel', onActorPointerCancel, { once: true });
    showDragTag(actorId, [a.x, a.y]);
  }
  function onActorPointerMove(ev) {
    if (!dragging) return;
    var dx = (ev.clientX - dragging.startClientX) / (stageSize.w || 1);
    var dy = (ev.clientY - dragging.startClientY) / (stageSize.h || 1);
    var nx = clamp(dragging.startX + dx, 0, 1);
    var ny = clamp(dragging.startY + dy, 0, 1);
    setTargetValue(dragging.target, [nx, ny]);
    var el = actorEls[dragging.actorId];
    el.style.transition = 'none';
    el.style.left = (nx * 100) + '%';
    el.style.top = (ny * 100) + '%';
    // 리더처럼 드래그 방향대로 보는 방향을 바꾼다 (그림 뒤집기)
    var totalDx = nx - dragging.startX;
    if (Math.abs(totalDx) > 0.005) {
      dragging.heading = totalDx > 0 ? 'right' : 'left';
      var flip = el.querySelector('.flip');
      var facing = (working.actors[dragging.actorId].facing || {})[dragging.pose];
      if (flip) flip.classList.toggle('mirrored', !!(facing && facing !== dragging.heading));
    }
    showDragTag(dragging.actorId, [nx, ny]);
    syncPosInputs(dragging.target, nx, ny);
  }
  function onActorPointerUp(ev) {
    if (!dragging) return;
    var el = actorEls[dragging.actorId];
    if (el) el.removeEventListener('pointermove', onActorPointerMove);
    var t = dragging.target;
    var v = targetValue(t);
    recordChange(targetPath(t), v);
    // 시작 위치를 드래그했으면, 드래그한 가로 방향을 보는 방향으로 저장한다
    if (t.kind === 'cast' && dragging.heading) {
      var cast = curScene().cast[t.castIdx];
      cast.heading = dragging.heading;
      recordChange('scenes[' + sceneIdx + '].cast[' + t.castIdx + '].heading', cast.heading);
    }
    dragging = null;
    showDragTag(selectedActor, null);
    renderCuePanel();
    renderCastPanel();
  }
  function onActorPointerCancel() {
    if (!dragging) return;
    var el = actorEls[dragging.actorId];
    if (el) el.removeEventListener('pointermove', onActorPointerMove);
    setTargetValue(dragging.target, dragging.origVal);
    dragging = null;
    renderStageNow();
    showDragTag(selectedActor, null);
  }
  function syncPosInputs(t, x, y) {
    var key = t.kind === 'move' ? t.cueKey : 'cast' + t.castIdx;
    var ix = document.getElementById('pos-' + key + '-x');
    var iy = document.getElementById('pos-' + key + '-y');
    if (ix) ix.value = fmtNum(x);
    if (iy) iy.value = fmtNum(y);
  }
  function onActorKey(ev, actorId) {
    if (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight' && ev.key !== 'ArrowUp' && ev.key !== 'ArrowDown') return;
    ev.preventDefault();
    var t = dragTargetFor(working, curScene(), level, sentenceIdx, actorId);
    if (!t) return;
    var v = targetValue(t);
    var step = 0.01;
    if (ev.key === 'ArrowLeft') v[0] = clamp(v[0] - step, 0, 1);
    if (ev.key === 'ArrowRight') v[0] = clamp(v[0] + step, 0, 1);
    if (ev.key === 'ArrowUp') v[1] = clamp(v[1] - step, 0, 1);
    if (ev.key === 'ArrowDown') v[1] = clamp(v[1] + step, 0, 1);
    setTargetValue(t, v);
    recordChange(targetPath(t), v);
    selectActor(actorId);
    renderStageNow();
    renderCuePanel();
    renderCastPanel();
  }

  /* ---------- 조절판 ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function poseSelect(actorId, current, onChange) {
    var def = working.actors[actorId];
    var sel = document.createElement('select');
    sel.setAttribute('aria-label', '자세 선택');
    Object.keys((def && def.poses) || {}).forEach(function (p) {
      var o = document.createElement('option');
      o.value = p; o.textContent = p;
      if (p === current) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () { onChange(sel.value); });
    return sel;
  }
  function numField(label, value, min, max, step, onCommit) {
    var wrap = el('div', 'field');
    wrap.appendChild(el('label', null, label));
    var inp = document.createElement('input');
    inp.type = 'number';
    inp.min = String(min); inp.max = String(max); inp.step = String(step);
    inp.value = fmtNum(value);
    inp.setAttribute('aria-label', label);
    inp.addEventListener('change', function () {
      var v = clamp(parseFloat(inp.value), min, max);
      inp.value = fmtNum(v);
      onCommit(v);
    });
    wrap.appendChild(inp);
    return { wrap: wrap, input: inp };
  }
  function sliderField(label, value, min, max, step, onInput, fmt) {
    var wrap = el('div', 'field');
    var lab = el('label', null, label + ' ');
    var val = el('span', 'slider-val', fmt(value));
    lab.appendChild(val);
    wrap.appendChild(lab);
    var s = document.createElement('input');
    s.type = 'range';
    s.min = String(min); s.max = String(max); s.step = String(step);
    s.value = String(value);
    s.setAttribute('aria-label', label);
    s.addEventListener('input', function () {
      var v = parseFloat(s.value);
      val.textContent = fmt(v);
      onInput(v);
    });
    wrap.appendChild(s);
    return wrap;
  }

  function renderCuePanel() {
    cueList.innerHTML = '';
    var sc = curScene();
    var sen = curSentence();
    if (!sen) {
      cueContext.textContent = '장면 시작 상태예요. 문장을 선택하면 그 문장의 연출이 여기에 나와요.';
      return;
    }
    cueContext.textContent = sc.id + ' · ' + (sentenceIdx + 1) + '번 문장 — ' + sen.text;
    if (!(sen.cues || []).length) {
      cueList.appendChild(el('p', 'panel-note', '이 문장에 연결된 연출이 없어요.'));
      return;
    }
    sen.cues.forEach(function (key) {
      var cue = sc.cues[key];
      if (!cue) return;
      cueList.appendChild(buildCueBlock(key, cue));
    });
  }

  function buildCueBlock(key, cue) {
    var sc = curScene();
    var base = 'scenes[' + sceneIdx + '].cues.' + key;
    var block = el('div', 'cue-block');
    var title = cue.camera ? '카메라' : (DO_LABELS[cue.do] || cue.do);
    block.appendChild(el('h3', null, key + ' · ' + title + (cue.actor ? ' — ' + actorKo(cue.actor, working) : '')));
    if (cue.source) block.appendChild(el('p', 'cue-source', '원본: ' + cue.source));

    if (cue.camera) {
      var typeSel = document.createElement('select');
      typeSel.setAttribute('aria-label', '카메라 종류');
      [['pan', '배경 이동 (팬)'], ['zoom-in', '확대 (줌인)'], ['zoom-out', '축소 (줌아웃)']].forEach(function (o) {
        var opt = document.createElement('option');
        opt.value = o[0]; opt.textContent = o[1];
        if (cue.camera === o[0]) opt.selected = true;
        typeSel.appendChild(opt);
      });
      var tf = el('div', 'field');
      tf.appendChild(el('label', null, '카메라 종류'));
      tf.appendChild(typeSel);
      typeSel.addEventListener('change', function () {
        cue.camera = typeSel.value;
        if (cue.camera === 'pan') {
          if (cue.dir == null) cue.dir = 'right';
          if (cue.amount == null) cue.amount = 0.3;
          delete cue.from; delete cue.to; delete cue.focus;
        } else {
          if (cue.from == null) cue.from = cue.camera === 'zoom-in' ? 1.0 : 1.3;
          if (cue.to == null) cue.to = cue.camera === 'zoom-in' ? 1.3 : 1.0;
          if (cue.focus == null) cue.focus = (sc.cast[0] && sc.cast[0].actor) || '';
          delete cue.dir; delete cue.amount;
        }
        recordChange(base + '.camera', cue.camera);
        renderCuePanel();
        renderStageNow();
      });
      block.appendChild(tf);

      if (cue.camera === 'pan') {
        var dirSel = document.createElement('select');
        dirSel.setAttribute('aria-label', '이동 방향');
        [['left', '왼쪽'], ['right', '오른쪽'], ['up', '위'], ['down', '아래']].forEach(function (o) {
          var opt = document.createElement('option');
          opt.value = o[0]; opt.textContent = o[1];
          if (cue.dir === o[0]) opt.selected = true;
          dirSel.appendChild(opt);
        });
        var df = el('div', 'field');
        df.appendChild(el('label', null, '이동 방향'));
        df.appendChild(dirSel);
        dirSel.addEventListener('change', function () {
          cue.dir = dirSel.value;
          recordChange(base + '.dir', cue.dir);
          renderStageNow();
        });
        block.appendChild(df);
        var amt = numField('이동량 (0–1)', cue.amount || 0, 0, 1, 0.05, function (v) {
          cue.amount = v;
          recordChange(base + '.amount', v);
          renderStageNow();
        });
        block.appendChild(amt.wrap);
      } else {
        var row = el('div', 'field-row');
        var fromF = numField('시작 배율', cue.from != null ? cue.from : 1.0, 1, 1.5, 0.05, function (v) {
          cue.from = v;
          recordChange(base + '.from', v);
        });
        var toF = numField('끝 배율', cue.to != null ? cue.to : 1.0, 1, 1.5, 0.05, function (v) {
          cue.to = v;
          recordChange(base + '.to', v);
          renderStageNow();
        });
        row.appendChild(fromF.wrap);
        row.appendChild(toF.wrap);
        block.appendChild(row);
        var focusSel = document.createElement('select');
        focusSel.setAttribute('aria-label', '초점 캐릭터');
        var noneOpt = document.createElement('option');
        noneOpt.value = ''; noneOpt.textContent = '(없음)';
        focusSel.appendChild(noneOpt);
        sc.cast.forEach(function (c) {
          var opt = document.createElement('option');
          opt.value = c.actor; opt.textContent = actorKo(c.actor, working);
          if (cue.focus === c.actor) opt.selected = true;
          focusSel.appendChild(opt);
        });
        var ff = el('div', 'field');
        ff.appendChild(el('label', null, '초점 캐릭터'));
        ff.appendChild(focusSel);
        focusSel.addEventListener('change', function () {
          cue.focus = focusSel.value || undefined;
          if (!focusSel.value) delete cue.focus;
          recordChange(base + '.focus', cue.focus);
          renderStageNow();
        });
        block.appendChild(ff);
      }
      var camMs = cue.ms != null ? cue.ms : TIMINGS.camera;
      block.appendChild(sliderField('속도 (카메라 시간)', camMs, 500, 3000, 50, function (v) {
        if (v === TIMINGS.camera && getByPath(original, base + '.ms') === undefined) {
          delete cue.ms;
          changes.delete(base + '.ms');
          renderChangeList();
        } else {
          cue.ms = v;
          recordChange(base + '.ms', v);
        }
      }, function (v) { return v + 'ms'; }));
      return block;
    }

    if (cue.do === 'enter' || cue.do === 'exit') {
      var dirKey = cue.do === 'enter' ? 'from' : 'to';
      var dirSel2 = document.createElement('select');
      dirSel2.setAttribute('aria-label', cue.do === 'enter' ? '들어오는 방향' : '나가는 방향');
      var opts = cue.do === 'enter'
        ? [['left', '왼쪽'], ['right', '오른쪽'], ['top', '위'], ['fade', '서서히 나타남'], ['pop', '톡 튀어나옴']]
        : [['left', '왼쪽'], ['right', '오른쪽'], ['fade', '서서히 사라짐']];
      opts.forEach(function (o) {
        var opt = document.createElement('option');
        opt.value = o[0]; opt.textContent = o[1];
        if (cue[dirKey] === o[0]) opt.selected = true;
        dirSel2.appendChild(opt);
      });
      var df2 = el('div', 'field');
      df2.appendChild(el('label', null, cue.do === 'enter' ? '들어오는 방향' : '나가는 방향'));
      df2.appendChild(dirSel2);
      dirSel2.addEventListener('change', function () {
        cue[dirKey] = dirSel2.value;
        recordChange(base + '.' + dirKey, cue[dirKey]);
      });
      block.appendChild(df2);
    }

    if (cue.do === 'move') {
      var to = cue.to || [0.5, 0.5];
      var row2 = el('div', 'field-row');
      var xF = numField('목표 x (0–1)', to[0], 0, 1, 0.01, function (v) {
        cue.to = [v, cue.to ? cue.to[1] : 0.5];
        recordChange(base + '.to', cue.to);
        renderStageNow();
      });
      var yF = numField('목표 y (0–1)', to[1], 0, 1, 0.01, function (v) {
        cue.to = [cue.to ? cue.to[0] : 0.5, v];
        recordChange(base + '.to', cue.to);
        renderStageNow();
      });
      xF.input.id = 'pos-' + key + '-x';
      yF.input.id = 'pos-' + key + '-y';
      row2.appendChild(xF.wrap);
      row2.appendChild(yF.wrap);
      block.appendChild(row2);
      var mvMs = cue.ms != null ? cue.ms : TIMINGS.move;
      block.appendChild(sliderField('속도 (이동 시간)', mvMs, 300, 3000, 50, function (v) {
        if (v === TIMINGS.move && getByPath(original, base + '.ms') === undefined) {
          delete cue.ms;
          changes.delete(base + '.ms');
          renderChangeList();
        } else {
          cue.ms = v;
          recordChange(base + '.ms', v);
        }
      }, function (v) { return v + 'ms'; }));
    }

    if (cue.do === 'fx') {
      var fxf = el('div', 'field');
      fxf.appendChild(el('label', null, '효과음 글자'));
      var fxInp = document.createElement('input');
      fxInp.type = 'text';
      fxInp.value = cue.fx || '';
      fxInp.setAttribute('aria-label', '효과음 글자');
      fxInp.addEventListener('change', function () {
        cue.fx = fxInp.value;
        recordChange(base + '.fx', cue.fx);
      });
      fxf.appendChild(fxInp);
      block.appendChild(fxf);
    }

    if (cue.actor && cue.do !== 'fx') {
      var pf = el('div', 'field');
      pf.appendChild(el('label', null, '자세'));
      pf.appendChild(poseSelect(cue.actor, cue.pose, function (v) {
        cue.pose = v;
        recordChange(base + '.pose', v);
        renderStageNow();
      }));
      block.appendChild(pf);
    }
    return block;
  }

  function renderCastPanel() {
    castList.innerHTML = '';
    var sc = curScene();
    sc.cast.forEach(function (c, i) {
      var row = el('div', 'cast-row');
      row.appendChild(el('h3', null, actorKo(c.actor, working)));
      if (!c.at) {
        row.appendChild(el('p', 'panel-note', '위치가 없어서 무대 모서리 상자로 보여요.'));
        castList.appendChild(row);
        return;
      }
      var pf = el('div', 'field');
      pf.appendChild(el('label', null, '시작 자세'));
      pf.appendChild(poseSelect(c.actor, c.pose, function (v) {
        c.pose = v;
        recordChange('scenes[' + sceneIdx + '].cast[' + i + '].pose', v);
        renderStageNow();
      }));
      row.appendChild(pf);
      var hf = el('div', 'field');
      hf.appendChild(el('label', null, '보는 방향'));
      var hSel = document.createElement('select');
      hSel.setAttribute('aria-label', '보는 방향');
      [['', '(없음)'], ['left', '왼쪽'], ['right', '오른쪽']].forEach(function (o) {
        var opt = document.createElement('option');
        opt.value = o[0]; opt.textContent = o[1];
        if ((c.heading || '') === o[0]) opt.selected = true;
        hSel.appendChild(opt);
      });
      hSel.addEventListener('change', function () {
        if (hSel.value) c.heading = hSel.value;
        else delete c.heading;
        recordChange('scenes[' + sceneIdx + '].cast[' + i + '].heading', c.heading);
        renderStageNow();
      });
      hf.appendChild(hSel);
      row.appendChild(hf);
      var posRow = el('div', 'field-row');
      var xF = numField('시작 x (0–1)', c.at[0], 0, 1, 0.01, function (v) {
        c.at = [v, c.at[1]];
        recordChange('scenes[' + sceneIdx + '].cast[' + i + '].at', c.at);
        renderStageNow();
      });
      var yF = numField('시작 y (0–1)', c.at[1], 0, 1, 0.01, function (v) {
        c.at = [c.at[0], v];
        recordChange('scenes[' + sceneIdx + '].cast[' + i + '].at', c.at);
        renderStageNow();
      });
      xF.input.id = 'pos-cast' + i + '-x';
      yF.input.id = 'pos-cast' + i + '-y';
      posRow.appendChild(xF.wrap);
      posRow.appendChild(yF.wrap);
      row.appendChild(posRow);
      castList.appendChild(row);
    });
  }

  function renderSizePanel() {
    sizeList.innerHTML = '';
    var seen = {};
    curScene().cast.forEach(function (c) {
      if (seen[c.actor]) return;
      seen[c.actor] = true;
      var row = el('div', 'size-row');
      row.appendChild(el('h3', null, actorKo(c.actor, working)));
      var size = (working.actors[c.actor] && working.actors[c.actor].size) || 0.3;
      row.appendChild(sliderField('크기', size, 0.10, 0.60, 0.01, function (v) {
        working.actors[c.actor].size = v;
        recordChange('actors.' + c.actor + '.size', v);
        renderStageNow();
      }, function (v) { return fmtNum(v); }));
      sizeList.appendChild(row);
    });
  }

  /* ---------- 미리보기 ---------- */
  function playPreview() {
    if (sentenceIdx < 0 || previewRunning) return;
    var sc = curScene();
    var sen = curSentence();
    if (!sen || !(sen.cues || []).length) return;
    previewRunning = true;
    previewBtn.disabled = true;
    var before = computeState(working, sc, level, sentenceIdx - 1);
    var after = computeState(working, sc, level, sentenceIdx);
    var durations = {};
    var camMs = 0;
    var fxText = null;
    var reactActors = [];
    sen.cues.forEach(function (k) {
      var cue = sc.cues[k];
      if (!cue) return;
      if (cue.camera) { camMs = cueDurationMs(cue); return; }
      if (cue.do === 'fx') { fxText = cue.fx; return; }
      if (cue.actor) durations[cue.actor] = cueDurationMs(cue);
      if (cue.do === 'react' && cue.actor) reactActors.push(cue.actor);
    });
    renderStage(before, { animate: false });
    void stageEl.offsetWidth;
    renderStage(after, { animate: true, durations: durations, camMs: camMs });
    if (fxText && !reducedMotion) {
      fxBadge.hidden = false;
      fxBadge.textContent = fxText;
      setTimeout(function () { fxBadge.hidden = true; }, TIMINGS.fx);
    }
    if (!reducedMotion) {
      reactActors.forEach(function (id) {
        var node = actorEls[id] && actorEls[id].querySelector('img');
        if (node && node.animate) {
          node.animate(
            [{ transform: 'translateY(0)' }, { transform: 'translateY(-10%)' }, { transform: 'translateY(0)' }],
            { duration: TIMINGS.react, easing: 'ease-in-out' }
          );
        }
      });
    }
    var longest = Math.max.apply(null, [0].concat(Object.keys(durations).map(function (k) { return durations[k]; }), [camMs]));
    setTimeout(function () {
      previewRunning = false;
      previewBtn.disabled = sentenceIdx < 0;
    }, longest + 100);
  }

  /* ---------- 저장 / 되돌리기 ---------- */
  function saveData() {
    if (!changes.size) return;
    var out = deepClone(working);
    delete out.dims;    // dims는 빌드 도구가 이미지에서 만드는 것이라 data.json에 안 넣는다
    delete out.folder;
    var json = JSON.stringify(out, null, 2);
    var blob = new Blob([json], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = currentFolder + '-data.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    saveNote.hidden = false;
    saveNote.textContent = '저장했어요. 파일: ' + a.download + ' — 바뀐 항목 ' + changes.size + '개. 아래 목록이 바뀐 내용 요약이에요.';
  }
  function resetAll() {
    if (!changes.size) return;
    if (!window.confirm('바꾼 내용을 모두 되돌릴까요?')) return;
    working = deepClone(original);
    changes.clear();
    selectedActor = null;
    buildActors();
    renderAll();
  }

  /* ---------- 이야기 불러오기 ---------- */
  function loadScript(src) {
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { resolve(true); };
      s.onerror = function () { resolve(false); };
      document.head.appendChild(s);
    });
  }
  function loadStoryObject(storyObj, folder) {
    currentFolder = folder || storyObj.folder || storyObj.id || '';
    var data = deepClone(storyObj);
    delete data.folder;
    original = data;
    working = deepClone(original);
    aspectCache = {};
    if (working.dims) {
      Object.keys(working.dims).forEach(function (f) {
        var d = working.dims[f];
        if (d && d[0] && d[1]) aspectCache[f] = d[0] / d[1];
      });
    }
    sceneIdx = 0;
    sentenceIdx = -1;
    selectedActor = null;
    changes.clear();
    saveNote.hidden = true;
    buildActors();
    renderAll();
    loadMsg.hidden = true;
  }
  function buildStoryPicker() {
    storySelect.innerHTML = '';
    stories.forEach(function (st, i) {
      var o = document.createElement('option');
      o.value = String(i);
      o.textContent = st.title || st.id || ('이야기 ' + (i + 1));
      storySelect.appendChild(o);
    });
    storySelect.value = String(storyIdx);
  }
  function selectStory(i) {
    if (changes.size && !window.confirm('저장하지 않은 변경이 있어요. 다른 이야기로 바꿀까요?')) {
      storySelect.value = String(storyIdx);
      return;
    }
    storyIdx = i;
    var st = stories[i];
    loadStoryObject(st, st.folder || st.id);
  }

  function renderAll() {
    levelGroup.querySelectorAll('.level-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.level === level));
    });
    renderSceneNav();
    renderSentenceNav();
    renderCuePanel();
    renderCastPanel();
    renderSizePanel();
    renderChangeList();
    renderStageNow();
    updateStageStatus();
  }

  async function init() {
    var wantStory = params.get('story') || '';
    var ok = await loadScript(bundleUrl());
    if (ok && window.READER_BUNDLE && Array.isArray(window.READER_BUNDLE.stories) && window.READER_BUNDLE.stories.length) {
      stories = window.READER_BUNDLE.stories;
      buildStoryPicker();
      var idx = 0;
      if (wantStory) {
        var found = stories.findIndex(function (st) { return (st.folder || st.id) === wantStory; });
        if (found >= 0) idx = found;
      }
      storyIdx = idx;
      storySelect.value = String(idx);
      loadStoryObject(stories[idx], stories[idx].folder || stories[idx].id);
    } else if (wantStory) {
      try {
        var res = await fetch(dataUrl(wantStory));
        if (!res.ok) throw new Error('HTTP ' + res.status);
        var data = await res.json();
        stories = [Object.assign({ folder: wantStory }, data)];
        buildStoryPicker();
        storyIdx = 0;
        loadStoryObject(stories[0], wantStory);
      } catch (e) {
        loadMsg.textContent = '이야기를 불러오지 못했어요. (' + bundleUrl() + ' / ' + dataUrl(wantStory) + ')';
        loadMsg.classList.add('error');
      }
    } else {
      loadMsg.textContent = '이야기 목록을 불러오지 못했어요. (' + bundleUrl() + ') — ?base=<주소> 로 다시 열어보세요.';
      loadMsg.classList.add('error');
    }

    storySelect.addEventListener('change', function () { selectStory(parseInt(storySelect.value, 10)); });
    levelGroup.querySelectorAll('.level-btn').forEach(function (b) {
      b.addEventListener('click', function () { selectLevel(b.dataset.level); });
    });
    saveBtn.addEventListener('click', saveData);
    resetBtn.addEventListener('click', resetAll);
    previewBtn.addEventListener('click', playPreview);
    restartBtn.addEventListener('click', function () { selectSentence(-1); });
    window.addEventListener('resize', function () { if (working) renderStageNow(); });
  }

  init();
})();
