/* Storybook player — reads stories/<folder>/code/data.json (made by tools/build-storybook.py).
   Shelf -> reader (picture stage + sentences + little questions) -> end page.
   No dependencies. Works from any static server. */
(function () {
  'use strict';

  var LEVELS = [
    { id: 'starter', name: 'Starter' },
    { id: 'easy', name: 'Easy' },
    { id: 'middle1', name: 'Middle 1' },
    { id: 'middle2', name: 'Middle 2' }
  ];
  var RATE = { starter: 0.8, easy: 0.88, middle1: 0.95, middle2: 1 };
  var KEY = 'amen-storybook-v1';
  var DEFAULT_SCALE = { character: 0.55, object: 0.35, group: 0.9 };
  var DEFAULT_AT = [0.5, 0.78];

  var app = document.getElementById('app');
  var titleEl = document.getElementById('sbkTitle');
  var btnVoice = document.getElementById('btnVoice');
  var btnMotion = document.getElementById('btnMotion');
  var btnFull = document.getElementById('btnFull');
  var homeLink = document.querySelector('.sbk-home');
  var homeText = document.querySelector('.sbk-home-t');
  var mqReduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var canSpeak = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

  /* ---------- storage ---------- */
  var store = (function () {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || '{}');
      return o && typeof o === 'object' ? o : {};
    } catch (e) { return {}; }
  })();
  store.level = LEVELS.some(function (l) { return l.id === store.level; }) ? store.level : 'starter';
  store.done = store.done || {};
  store.pos = store.pos || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* private mode */ } }

  /* ---------- helpers ---------- */
  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function calm() { return store.calm === true || (store.calm === undefined && mqReduce.matches); }
  function levelName(id) { return (LEVELS.filter(function (l) { return l.id === id; })[0] || {}).name || id; }
  function applyBodyLevel() { document.body.setAttribute('data-level', store.level); }
  function syncTools() {
    document.body.classList.toggle('calm', calm());
    btnMotion.setAttribute('aria-pressed', calm() ? 'true' : 'false');
    btnVoice.setAttribute('aria-pressed', store.voice ? 'true' : 'false');
  }
  if (!canSpeak) btnVoice.hidden = true;
  if (!document.documentElement.requestFullscreen) btnFull.hidden = true;

  /* ---------- speech ---------- */
  var speech = { token: 0 };
  function pickVoice() {
    var vs = canSpeak ? speechSynthesis.getVoices() : [];
    return vs.filter(function (v) { return /en[-_]GB/i.test(v.lang); })[0] ||
      vs.filter(function (v) { return /^en/i.test(v.lang); })[0] || null;
  }
  function stopSpeech() { speech.token++; if (canSpeak) { try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } } }
  function speak(text, done) {
    stopSpeech();
    if (!canSpeak) { return; }
    var t = speech.token;
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB';
    var v = pickVoice();
    if (v) u.voice = v;
    u.rate = RATE[store.level] || 0.9;
    u.onend = function () { if (t === speech.token && done) done(); };
    try { speechSynthesis.speak(u); } catch (e) { /* ignore */ }
  }

  /* ---------- router ---------- */
  function route() {
    var id = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    stopSpeech();
    R = null;
    if (id && /^[a-z0-9-]+$/.test(id)) openBook(id); else showShelf();
  }
  window.addEventListener('hashchange', route);

  /* ============================================================
     SHELF
     ============================================================ */
  function showShelf() {
    document.body.removeAttribute('data-reader');
    homeLink.href = '../'; homeLink.setAttribute('aria-label', 'Back to the library'); homeText.textContent = 'Library';
    titleEl.textContent = 'Storybooks';
    document.title = 'Storybooks · Amen Christian School Library';
    applyBodyLevel();
    app.innerHTML = '';
    var wrap = h('section', 'shelf');
    wrap.appendChild(h('h2', null, 'Pick a story'));
    wrap.appendChild(h('p', 'shelf-sub', 'Choose how you like to read, then open a book.'));
    var row = h('div', 'lvl-row');
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', 'Reading level');
    function paintChips() {
      Array.prototype.forEach.call(row.children, function (b) {
        b.setAttribute('aria-pressed', b.dataset.id === store.level ? 'true' : 'false');
      });
      applyBodyLevel();
    }
    LEVELS.forEach(function (l) {
      var b = h('button', 'lvl-chip', l.name);
      b.type = 'button';
      b.dataset.id = l.id;
      b.addEventListener('click', function () { store.level = l.id; save(); paintChips(); });
      row.appendChild(b);
    });
    wrap.appendChild(row);
    var list = h('ul', 'books');
    wrap.appendChild(list);
    app.appendChild(wrap);
    paintChips();
    fetch('books.json').then(function (r) { return r.json(); }).then(function (j) {
      (j.books || []).forEach(function (b) {
        var li = h('li');
        var btn = h('button', 'book');
        btn.type = 'button';
        var cover = h('div', 'book-cover');
        cover.style.backgroundImage = 'url("../stories/' + b.folder + '/design/' + b.cover + '")';
        if (store.done[b.folder]) cover.appendChild(h('span', 'book-done', 'Read ✓'));
        var body = h('div', 'book-body');
        body.appendChild(h('h3', 'book-title', b.title));
        body.appendChild(h('p', 'book-moral', b.moral));
        body.appendChild(h('p', 'book-meta', b.scenes + ' pictures'));
        btn.appendChild(cover); btn.appendChild(body);
        btn.addEventListener('click', function () { location.hash = '#/' + b.folder; });
        li.appendChild(btn);
        list.appendChild(li);
      });
      if (!(j.books || []).length) list.appendChild(h('li', null, 'No storybooks yet.'));
    }).catch(function () {
      list.appendChild(h('li', null, 'Could not load the books. Please check the connection and try again.'));
    });
  }

  /* ============================================================
     READER
     ============================================================ */
  var R = null; // reader state

  function openBook(folder) {
    app.innerHTML = '<p class="sbk-loading">Opening the book…</p>';
    fetch('../stories/' + folder + '/code/data.json').then(function (r) {
      if (!r.ok) throw new Error('missing');
      return r.json();
    }).then(function (d) {
      preload(folder, d, function () { startReader(folder, d); });
    }).catch(function () {
      app.innerHTML = '';
      var p = h('p', 'sbk-loading', 'This book is not ready yet. ');
      var a = h('a', null, 'Back to the books');
      a.href = '#/';
      p.appendChild(a);
      app.appendChild(p);
    });
  }

  function preload(folder, d, cb) {
    var base = '../stories/' + folder + '/design/';
    var first = d.scenes[0];
    var urls = [];
    Object.keys(d.backgrounds).forEach(function (k) { urls.push(base + d.backgrounds[k].file); });
    Object.keys(d.actors).forEach(function (k) {
      Object.keys(d.actors[k].poses).forEach(function (p) { urls.push(base + d.actors[k].poses[p].file); });
    });
    var firstUrls = [base + d.backgrounds[first.background].file];
    first.stage.forEach(function (s) {
      var p = d.actors[s.actor] && d.actors[s.actor].poses[s.pose];
      if (p) firstUrls.push(base + p.file);
    });
    var left = firstUrls.length, fired = false;
    function fire() { if (!fired) { fired = true; cb(); } }
    firstUrls.forEach(function (u) {
      var im = new Image();
      im.onload = im.onerror = function () { if (--left <= 0) fire(); };
      im.src = u;
    });
    setTimeout(fire, 4000);
    urls.forEach(function (u) { var im = new Image(); im.src = u; }); // warm the cache for the rest
  }

  function startReader(folder, d) {
    var saved = store.pos[folder];
    R = {
      folder: folder, data: d, base: '../stories/' + folder + '/design/',
      scene: 0, sent: 0, actors: {}, inter: {}, mode: 'story', cam: { s: 1, fx: 0.5, fy: 0.5 },
      W: 0, H: 0, sc: null, dom: {}
    };
    if (saved && saved.scene < d.scenes.length) { R.scene = saved.scene; R.sent = saved.sent || 0; }
    document.body.setAttribute('data-reader', '1');
    homeLink.href = '#/'; homeLink.setAttribute('aria-label', 'All books'); homeText.textContent = 'Books';
    applyBodyLevel();
    titleEl.textContent = d.title;
    document.title = d.title + ' · Storybooks';

    app.innerHTML = '';
    var rd = h('div', 'rd');
    var wrap = h('div', 'rd-stagewrap');
    var fill = h('div', 'rd-fill');
    var frame = h('div', 'rd-frame');
    frame.setAttribute('role', 'img');
    var world = h('div', 'rd-world');
    var bg = h('img', 'rd-bg'); bg.alt = '';
    world.appendChild(bg);
    var fx = h('div', 'rd-fx');
    var dark = h('div', 'fx-dark');
    frame.appendChild(world); frame.appendChild(dark); frame.appendChild(fx);
    wrap.appendChild(fill); wrap.appendChild(frame);
    var overlay = h('div', 'rd-overlay');
    wrap.appendChild(overlay);

    var text = h('div', 'rd-text');
    var para = h('p');
    text.appendChild(para);
    var live = h('div', 'sr'); live.setAttribute('aria-live', 'polite');
    text.appendChild(live);

    var nav = h('div', 'rd-nav');
    var dots = h('div', 'rd-dots');
    d.scenes.forEach(function () { dots.appendChild(h('span', 'dot')); });
    var aux = h('div', 'rd-aux');
        var bHear = h('button', 'btn', '🔊'); bHear.type = 'button'; bHear.setAttribute('aria-label', 'Hear this sentence');
    var bLevel = h('button', 'btn', 'Aa'); bLevel.type = 'button'; bLevel.setAttribute('aria-label', 'Change reading level');
    aux.appendChild(bHear); aux.appendChild(bLevel);
    var bBack = h('button', 'btn', 'Back'); bBack.type = 'button';
    var bNext = h('button', 'btn primary', 'Next'); bNext.type = 'button';
    var spacer = h('span'); spacer.style.flex = '1';
    nav.appendChild(dots); nav.appendChild(aux); nav.appendChild(spacer); nav.appendChild(bBack); nav.appendChild(bNext);

    rd.appendChild(wrap); rd.appendChild(text); rd.appendChild(nav);
    app.appendChild(rd);

    R.dom = { rd: rd, wrap: wrap, fill: fill, frame: frame, world: world, bg: bg, fx: fx, dark: dark, overlay: overlay,
      text: text, para: para, live: live, dots: dots, bBack: bBack, bNext: bNext };

    bNext.addEventListener('click', next);
    bBack.addEventListener('click', back);
    bHear.addEventListener('click', function () { if (R && R.mode === 'story') speak(curSentence().text); });
    bLevel.addEventListener('click', openLevelSheet);
    var sx = 0, sy = 0, down = false;
    frame.addEventListener('pointerdown', function (e) { down = true; sx = e.clientX; sy = e.clientY; });
    frame.addEventListener('pointerup', function (e) {
      if (!down) return; down = false;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dy) < 40 && R && R.mode === 'story') { if (dx < 0) next(); else back(); }
    });
    if (window.ResizeObserver) new ResizeObserver(layout).observe(wrap); else window.addEventListener('resize', layout);

    layout();
    loadScene(true);
  }

  function sc() { return R.data.scenes[R.scene]; }
  function sentences() { var s = sc().sentences[store.level]; return s && s.length ? s : sc().sentences.easy || []; }
  function curSentence() { return sentences()[R.sent] || { text: '', cues: [] }; }

  function layout() {
    if (!R || !R.dom.wrap) return;
    var w = R.dom.wrap.clientWidth, hh = R.dom.wrap.clientHeight;
    if (!w || !hh) return;
    var fw = Math.min(w, hh * 1.5);
    R.W = fw; R.H = fw / 1.5;
    R.dom.frame.style.width = fw + 'px';
    R.dom.frame.style.height = R.H + 'px';
    R.dom.frame.style.setProperty('--fw', fw + 'px');
    applyCam(true);
  }

  /* ---------- layout rules (optional code/layout.json) ---------- */
  function layoutVal(table, sceneId, actor) {
    var L = R.data.layout && R.data.layout[table];
    if (!L) return undefined;
    if (L[sceneId + ':' + actor] !== undefined) return L[sceneId + ':' + actor];
    return L[actor];
  }

  /* ---------- scene setup ---------- */
  function loadScene(fresh) {
    var s = sc();
    R.dom.bg.src = R.base + R.data.backgrounds[s.background].file;
    R.dom.fill.style.backgroundImage = 'url("' + R.base + R.data.backgrounds[s.background].file + '")';
    R.dom.frame.setAttribute('aria-label', s.title);
    buildActors();
    R.sent = clamp(R.sent, 0, Math.max(0, sentences().length - 1));
    renderText();
    updateDots();
    if (!calm()) R.dom.frame.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' });
    showSentence(true, fresh);
  }

  function buildActors() {
    Array.prototype.slice.call(R.dom.world.querySelectorAll('.rd-actor')).forEach(function (n) { n.remove(); });
    R.actors = {};
    var s = sc(), names = [], first = {};
    function add(n) { if (n && R.data.actors[n] && names.indexOf(n) < 0) names.push(n); }
    s.stage.forEach(function (st) { add(st.actor); first[st.actor] = st; });
    Object.keys(s.cues).forEach(function (id) {
      var c = s.cues[id]; add(c.actor);
      if (c.actor && !first[c.actor] && c.pose) first[c.actor] = { pose: c.pose };
    });
    R.data.interactions.forEach(function (it) { if (it.afterScene === s.id && it.target) add(it.target); });
    // actors that a cue brings on in this level start hidden
    var entering = {};
    sentences().forEach(function (st) {
      st.cues.forEach(function (id) { var c = s.cues[id]; if (c && c.do === 'enter') entering[c.actor] = true; });
    });
    names.forEach(function (n) {
      var def = R.data.actors[n];
      var st = first[n];
      var a = { name: n, def: def, hidden: !!entering[n] };
      a.home = (layoutVal('at', s.id, n) || (st && st.at) || DEFAULT_AT).slice();
      var sv = layoutVal('scale', s.id, n);
      a.scale = sv !== undefined ? sv : (DEFAULT_SCALE[def.kind] || 0.6);
      a.anchor = layoutVal('anchor', s.id, n) || 'feet';
      a.startPose = (st && st.pose && def.poses[st.pose]) ? st.pose : Object.keys(def.poses)[0];
      a.el = h('div', 'rd-actor' + (a.anchor === 'center' ? ' anchor-center' : ''));
      a.inner = h('div', 'rd-actor-in');
      a.img = h('img'); a.img.alt = ''; a.img.draggable = false;
      a.inner.appendChild(a.img); a.el.appendChild(a.inner);
      R.dom.world.appendChild(a.el);
      R.actors[n] = a;
    });
  }

  function resetScene() {
    R.dom.fx.innerHTML = '';
    R.dom.dark.classList.remove('on');
    Object.keys(R.actors).forEach(function (n) {
      var a = R.actors[n];
      a.el.getAnimations().forEach(function (x) { x.cancel(); });
      a.el.classList.remove('tappable', 'pop', 'react', 'emph', 'moving');
      a.el.onclick = null;
      a.el.style.transition = 'none';
      setPos(a, a.home);
      applyPose(a, a.startPose);
      a.el.hidden = a.hidden;
      a.el.classList.toggle('breathe', true);
    });
    R.cam = { s: 1, fx: 0.5, fy: 0.5 };
    applyCam(true);
  }

  function setPos(a, p) {
    a.pos = p.slice();
    a.el.style.left = (p[0] * 100) + '%';
    a.el.style.top = (p[1] * 100) + '%';
  }
  function applyPose(a, pose) {
    var p = a.def.poses[pose];
    if (!p) return;
    a.pose = pose;
    a.img.src = R.base + p.file;
    a.el.style.width = 'calc(var(--fw) * ' + (p.w * a.scale / 1280).toFixed(5) + ')';
  }
  function showActor(a) { a.el.hidden = false; a.el.getAnimations().forEach(function (x) { x.cancel(); }); }
  function pulse(a, cls) {
    a.el.classList.remove('pop', 'react', 'emph');
    void a.el.offsetWidth;
    a.el.classList.add(cls);
    setTimeout(function () { a.el.classList.remove(cls); }, 900);
  }

  /* ---------- cues ---------- */
  function runCue(id, instant) {
    var s = sc();
    if (s.cues[id]) doCue(s.cues[id], instant);
    else if (s.camera[id]) doCam(s.camera[id], instant);
  }

  function doCue(c, instant) {
    var a = c.actor && R.actors[c.actor];
    switch (c.do) {
      case 'enter':
        if (!a) return;
        if (c.pose) applyPose(a, c.pose);
        showActor(a);
        if (!instant) slide(a, c.from || 'fade', true);
        break;
      case 'exit':
        if (!a) return;
        if (instant) a.el.hidden = true; else slide(a, c.to || 'fade', false);
        break;
      case 'move':
        if (!a) return;
        if (c.pose) applyPose(a, c.pose);
        showActor(a);
        moveTo(a, c.to, instant);
        break;
      case 'pose':
        if (!a) return;
        showActor(a);
        if (c.pose) applyPose(a, c.pose);
        if (!instant) pulse(a, 'pop');
        break;
      case 'react':
      case 'emphasise':
        if (!a) return;
        showActor(a);
        if (c.pose) applyPose(a, c.pose);
        if (!instant) pulse(a, c.do === 'react' ? 'react' : 'emph');
        break;
      case 'fx':
        doFx(c.text || '', instant);
        break;
    }
  }

  function slide(a, dir, entering) {
    var W = R.W, H = R.H;
    var w = a.el.offsetWidth || W * 0.2, hh = a.el.offsetHeight || H * 0.4;
    var base = a.anchor === 'center' ? 'translate(-50%,-50%)' : 'translate(-50%,-100%)';
    var off = {
      left: [-(a.pos[0] * W + w), 0], right: [(1 - a.pos[0]) * W + w, 0],
      top: [0, -(a.pos[1] * H + hh)], bottom: [0, (1 - a.pos[1]) * H + hh]
    }[dir];
    var kf;
    if (calm() || !off) {
      kf = entering ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }];
    } else {
      var away = base + ' translate(' + off[0] + 'px,' + off[1] + 'px)';
      kf = entering ? [{ transform: away }, { transform: base }] : [{ transform: base }, { transform: away }];
    }
    a.el.getAnimations().forEach(function (x) { x.cancel(); });
    var an = a.el.animate(kf, { duration: entering ? 1300 : 1100, easing: entering ? 'ease-out' : 'ease-in', fill: entering ? 'none' : 'forwards' });
    if (!entering) an.onfinish = function () { a.el.hidden = true; an.cancel(); };
  }

  function moveTo(a, to, instant) {
    if (!to) return;
    var from = a.pos;
    var dist = Math.hypot((to[0] - from[0]) * R.W, (to[1] - from[1]) * R.H);
    if (instant || calm() || dist < 2) {
      a.el.style.transition = 'none';
    } else {
      var ms = clamp(dist * 3.2, 900, 3200);
      a.el.style.transition = 'left ' + ms + 'ms ease-in-out, top ' + ms + 'ms ease-in-out';
      a.el.classList.add('moving');
      setTimeout(function () { a.el.classList.remove('moving'); }, ms);
    }
    setPos(a, to);
  }

  /* ---------- camera ---------- */
  function actorFocus(name) {
    var a = R.actors[name];
    if (!a) return [0.5, 0.5];
    return [a.pos[0], Math.max(0.2, a.pos[1] - 0.18)];
  }
  function doCam(k, instant) {
    var f = k.focus ? actorFocus(k.focus) : [R.cam.fx, R.cam.fy];
    var s = R.cam.s, fx = f[0], fy = f[1];
    if (k.do === 'zoom-in' || k.do === 'zoom-out' || k.do === 'focus') s = k.to || s;
    else if (k.do === 'pan') {
      s = Math.max(s, 1.25);
      var amt = k.amount || 0.3;
      fx = R.cam.fx; fy = R.cam.fy;
      if (k.dir === 'right') fx = 0.5 + amt; else if (k.dir === 'left') fx = 0.5 - amt;
      else if (k.dir === 'up') fy = 0.5 - amt; else if (k.dir === 'down') fy = 0.5 + amt;
    }
    R.cam = { s: clamp(s, 1, 1.5), fx: clamp(fx, 0, 1), fy: clamp(fy, 0, 1), ms: k.ms || 1500 };
    applyCam(instant);
  }
  function applyCam(instant) {
    if (!R) return;
    var W = R.W, H = R.H, c = R.cam;
    var tx = clamp(W / 2 - c.fx * W * c.s, W - W * c.s, 0);
    var ty = clamp(H / 2 - c.fy * H * c.s, H - H * c.s, 0);
    R.dom.world.style.transition = (instant || calm()) ? 'none' : 'transform ' + (c.ms || 1500) + 'ms ease-in-out';
    R.dom.world.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + c.s + ')';
  }

  /* ---------- effects ---------- */
  function spawn(cls, css, text, life) {
    var e = h('div', cls, text);
    Object.keys(css || {}).forEach(function (k) { e.style[k] = css[k]; });
    R.dom.fx.appendChild(e);
    setTimeout(function () { e.remove(); }, life || 2000);
    return e;
  }
  function rnd(a, b) { return (a + Math.random() * (b - a)).toFixed(1) + '%'; }
  function doFx(text, instant) {
    var t = text.toLowerCase();
    if (/dark|night|shadow|dusk/.test(t)) R.dom.dark.classList.add('on');
    if (instant || calm()) return;
    if (/snor|sleep|zz|yawn/.test(t)) spawn('fx-float', { left: rnd(40, 60), top: rnd(25, 40) }, '💤', 2000);
    if (/sun|bright|warm|shine|glow|light/.test(t)) spawn('fx-glow', {}, '', 2700);
    if (/wind|blow|gust|breeze/.test(t)) for (var i = 0; i < 5; i++) spawn('fx-streak', { left: rnd(0, 30), top: rnd(15, 75), animationDelay: (i * 0.18) + 's' }, '', 2200);
    if (/rain|water|splash|drip|drop|ripple/.test(t)) for (var j = 0; j < 3; j++) spawn('fx-ripple', { left: rnd(35, 65), top: rnd(60, 80), width: '14%', height: '8%', animationDelay: (j * 0.35) + 's' }, '', 2400);
    if (/sparkle|gold|magic|treasure|glitter/.test(t)) for (var k = 0; k < 7; k++) spawn('fx-spark', { left: rnd(25, 75), top: rnd(25, 65), animationDelay: (k * 0.12) + 's' }, '', 1800);
    if (/cheer|hooray|clap|win|celebrat|applause/.test(t)) for (var m = 0; m < 4; m++) spawn('fx-float', { left: rnd(25, 75), top: rnd(30, 55), animationDelay: (m * 0.2) + 's' }, '🎉', 2300);
    if (/shout|scream|yell|alarm|bell|roar|growl|bark|howl/.test(t)) spawn('fx-float', { left: rnd(40, 60), top: rnd(20, 35), fontSize: '3rem' }, '!', 1900);
    if (/heart|love|kind|thank/.test(t)) spawn('fx-float', { left: rnd(40, 60), top: rnd(25, 45) }, '❤', 2000);
    if (/sad|cry|tear/.test(t)) spawn('fx-float', { left: rnd(40, 60), top: rnd(30, 50) }, '💧', 2000);
  }

  /* ---------- sentences ---------- */
  function renderText() {
    R.dom.para.innerHTML = '';
    sentences().forEach(function (s) {
      var sp = h('span', 'sent later', s.text);
      R.dom.para.appendChild(sp);
      R.dom.para.appendChild(document.createTextNode(' '));
    });
  }
  function markText() {
    var spans = R.dom.para.querySelectorAll('.sent');
    Array.prototype.forEach.call(spans, function (sp, i) {
      sp.className = 'sent ' + (i < R.sent ? 'done' : i === R.sent ? 'now' : 'later');
    });
    var now = R.dom.para.querySelector('.now');
    if (now && now.scrollIntoView) { try { now.scrollIntoView({ block: 'nearest' }); } catch (e) { /* ignore */ } }
  }
  function updateDots() {
    Array.prototype.forEach.call(R.dom.dots.children, function (d, i) {
      d.className = 'dot' + (i < R.scene ? ' on' : i === R.scene ? ' now' : '');
    });
  }

  function showSentence(replay) {
    closeAsk();
    R.mode = 'story';
    var list = sentences();
    var i = R.sent;
    if (replay) {
      resetScene();
      for (var j = 0; j < i; j++) list[j].cues.forEach(function (id) { runCue(id, true); });
    }
    markText();
    var cur = list[i] || { text: '', cues: [] };
    R.dom.live.textContent = cur.text;
    cur.cues.forEach(function (id) { runCue(id, false); });
    store.pos[R.folder] = { scene: R.scene, sent: R.sent };
    save();
    R.dom.bBack.disabled = (R.scene === 0 && R.sent === 0);
    var last = R.scene === R.data.scenes.length - 1 && R.sent === list.length - 1 && !pendingInteraction();
    R.dom.bNext.textContent = last ? 'The end' : 'Next';
    if (store.voice) {
      speak(cur.text, function () { setTimeout(function () { if (R && R.mode === 'story') next(); }, 500); });
    } else { stopSpeech(); }
  }

  /* ---------- navigation ---------- */
  function pendingInteraction() {
    var id = sc().id;
    return R.data.interactions.filter(function (it) { return it.afterScene === id && !R.inter[it.id]; })[0];
  }
  function next() {
    if (!R || R.mode !== 'story') return;
    var list = sentences();
    if (R.sent < list.length - 1) { R.sent++; showSentence(false); return; }
    var it = pendingInteraction();
    if (it) { showAsk(it); return; }
    advanceScene();
  }
  function advanceScene() {
    if (R.scene < R.data.scenes.length - 1) { R.scene++; R.sent = 0; loadScene(true); } else finish();
  }
  function back() {
    if (!R) return;
    if (R.mode === 'ask') { closeAsk(); R.mode = 'story'; showSentence(true); return; }
    if (R.sent > 0) { R.sent--; showSentence(true); return; }
    if (R.scene > 0) { R.scene--; R.sent = 9999; loadScene(true); }
  }
  document.addEventListener('keydown', function (e) {
    if (!R || e.altKey || e.ctrlKey || e.metaKey) return;
    var tag = (e.target && e.target.tagName) || '';
    if (e.key === 'Escape') { var sh = document.querySelector('.sheet'); if (sh) sh.remove(); return; }
    if (tag === 'BUTTON' || tag === 'A' || tag === 'INPUT') { if (!(e.key === 'ArrowRight' || e.key === 'ArrowLeft')) return; }
    if (e.key === 'ArrowRight' || (e.key === ' ' && tag !== 'BUTTON')) { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); back(); }
  });

  /* ---------- questions ---------- */
  function closeAsk() {
    if (!R || !R.dom.overlay) return;
    R.dom.overlay.innerHTML = '';
    Object.keys(R.actors).forEach(function (n) { R.actors[n].el.classList.remove('tappable'); R.actors[n].el.onclick = null; });
  }
  function finishAsk(it) {
    R.inter[it.id] = true;
    closeAsk();
    R.mode = 'story';
    var nextIt = pendingInteraction();
    if (nextIt) showAsk(nextIt); else advanceScene();
  }
  function showAsk(it) {
    stopSpeech();
    R.mode = 'ask';
    R.dom.bNext.disabled = true;
    var card = h('div', 'ask');
    card.setAttribute('role', 'group');
    var q = h('p', 'ask-q', it.prompt);
    var msg = h('p', 'ask-msg');
    msg.setAttribute('aria-live', 'polite');
    var row = h('div', 'ask-row');
    var cont = h('button', 'btn go', 'Continue'); cont.type = 'button'; cont.hidden = true;
    var skip = h('button', 'ask-skip', 'Skip'); skip.type = 'button';
    cont.addEventListener('click', function () { R.dom.bNext.disabled = false; finishAsk(it); });
    skip.addEventListener('click', function () { R.dom.bNext.disabled = false; finishAsk(it); });
    card.appendChild(q);

    if (it.type === 'tap') {
      var a = R.actors[it.target];
      if (a) {
        showActor(a);
        a.el.classList.add('tappable');
        a.el.onclick = function () {
          if (it.pose) applyPose(a, it.pose);
          pulse(a, 'react');
          doFx('cheer', false);
          a.el.classList.remove('tappable'); a.el.onclick = null;
          msg.textContent = 'Well done!';
          skip.hidden = true; cont.hidden = false; cont.focus();
        };
      }
    } else {
      var opts = h('div', 'ask-opts');
      (it.options || []).forEach(function (o, idx) {
        var b = h('button', 'btn ask-opt', o); b.type = 'button';
        b.addEventListener('click', function () {
          var ok = idx === it.answer;
          if (it.type === 'predict') {
            Array.prototype.forEach.call(opts.children, function (x) { x.disabled = true; });
            b.classList.add(ok ? 'right' : 'wrong');
            msg.textContent = ok ? 'Good guess! Let us see.' : 'Interesting! Let us see what happens.';
            skip.hidden = true; cont.hidden = false; cont.focus();
          } else if (ok) {
            Array.prototype.forEach.call(opts.children, function (x) { x.disabled = true; });
            b.classList.add('right');
            msg.textContent = 'Yes! Well done.';
            doFx('sparkle', false);
            skip.hidden = true; cont.hidden = false; cont.focus();
          } else {
            b.classList.add('wrong'); b.disabled = true;
            msg.textContent = it.hint ? 'Not quite. Hint: ' + it.hint : 'Not quite. Try again!';
          }
        });
        opts.appendChild(b);
      });
      card.appendChild(opts);
    }
    card.appendChild(msg);
    row.appendChild(cont); row.appendChild(skip);
    card.appendChild(row);
    R.dom.overlay.appendChild(card);
    if (store.voice) speak(it.prompt);
    R.dom.bBack.disabled = false;
    // re-enable Next once the question is closed (finishAsk -> showSentence/advance handles it)
  }

  /* ---------- level sheet ---------- */
  function openLevelSheet() {
    if (!R) return;
    var old = document.querySelector('.sheet'); if (old) old.remove();
    var sheet = h('div', 'sheet');
    var card = h('div', 'sheet-card');
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', 'Reading level');
    card.appendChild(h('h2', null, 'Reading level'));
    var row = h('div', 'lvl-row');
    LEVELS.forEach(function (l) {
      var b = h('button', 'lvl-chip', l.name); b.type = 'button';
      b.setAttribute('aria-pressed', l.id === store.level ? 'true' : 'false');
      b.addEventListener('click', function () {
        store.level = l.id; save(); applyBodyLevel(); sheet.remove();
        R.sent = 0; R.dom.bNext.disabled = false; R.inter = R.inter; loadScene(true);
      });
      row.appendChild(b);
    });
    card.appendChild(row);
    var close = h('button', 'btn', 'Close'); close.type = 'button';
    close.addEventListener('click', function () { sheet.remove(); });
    card.appendChild(close);
    sheet.appendChild(card);
    sheet.addEventListener('click', function (e) { if (e.target === sheet) sheet.remove(); });
    document.body.appendChild(sheet);
    close.focus();
  }

  /* ---------- end page ---------- */
  function finish() {
    stopSpeech();
    var d = R.data, folder = R.folder;
    store.done[folder] = true; delete store.pos[folder]; save();
    R.mode = 'end';
    app.innerHTML = '';
    var end = h('div', 'end');
    var card = h('div', 'end-card');
    card.appendChild(h('h2', null, 'The end'));
    card.appendChild(h('p', null, d.title));
    card.appendChild(h('p', 'end-moral', d.moral));
    var row = h('div', 'end-row');
    var again = h('button', 'btn primary', 'Read again'); again.type = 'button';
    again.addEventListener('click', function () { delete store.pos[folder]; save(); route(); });
    var books = h('a', 'btn', 'More books'); books.href = '#/'; books.style.textDecoration = 'none'; books.style.display = 'inline-flex'; books.style.alignItems = 'center';
    row.appendChild(again); row.appendChild(books);
    var idx = LEVELS.map(function (l) { return l.id; }).indexOf(store.level);
    if (idx < LEVELS.length - 1) {
      var up = h('button', 'btn go', 'Try ' + LEVELS[idx + 1].name); up.type = 'button';
      up.addEventListener('click', function () { store.level = LEVELS[idx + 1].id; delete store.pos[folder]; save(); route(); });
      row.appendChild(up);
    }
    card.appendChild(row);
    end.appendChild(card);
    app.appendChild(end);
    R.dom = {};
  }

  /* ---------- header tools ---------- */
  btnVoice.addEventListener('click', function () {
    store.voice = !store.voice; save(); syncTools();
    if (R && R.mode === 'story') { if (store.voice) showSentence(false); else stopSpeech(); }
  });
  btnMotion.addEventListener('click', function () {
    store.calm = !calm(); save(); syncTools();
    if (R && R.dom && R.dom.world) applyCam(true);
  });
  btnFull.addEventListener('click', function () {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen();
    } catch (e) { /* ignore */ }
  });
  if (canSpeak) { try { speechSynthesis.onvoiceschanged = function () { /* voices load lazily */ }; } catch (e) { /* ignore */ } }
  window.addEventListener('pagehide', stopSpeech);

  syncTools();
  applyBodyLevel();
  route();
})();
