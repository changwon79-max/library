/* Story Reader — plays stories/<id>/code/data.json (Production Guide §5–§8).
   Static files only. No server, no network, no generated text.
   All story text, cues, camera moves and interactions come from data.json. */
(function () {
  "use strict";

  var B = self.READER_BUNDLE || { stories: [], audio: [], files: [] };
  var LEVELS = [
    { id: "starter", label: "Starter" },
    { id: "easy", label: "Easy" },
    { id: "middle1", label: "Intermediate 1", short: "Int 1" },
    { id: "middle2", label: "Intermediate 2", short: "Int 2" }
  ];
  var MS = { enter: 900, exit: 900, move: 1200, pose: 300, react: 600, emphasise: 500, idle: 1500, fx: 1500, pulse: 400, sceneFade: 600, sceneMove: 900, camera: 2000 };
  var MAX_SCALE = 1.5;
  var FEEDBACK = { good: "Well done!", again: "Try again!", near: "Nearly there!" };
  var audioSet = {};
  (B.audio || []).forEach(function (a) { audioSet[a] = true; });

  // ---------- settings (light per-viewer convenience) ----------
  var settings = { level: "starter", font: 1, reduce: false, sound: true, quiz: false, speed: 1 };
  try {
    settings.reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    var saved = JSON.parse(localStorage.getItem("storyReaderSettings") || "null");
    if (saved) Object.keys(settings).forEach(function (k) { if (k in saved) settings[k] = saved[k]; });
  } catch (e) { /* storage unavailable: defaults */ }
  function saveSettings() {
    try { localStorage.setItem("storyReaderSettings", JSON.stringify(settings)); } catch (e) { /* ignore */ }
  }

  var $ = function (id) { return document.getElementById(id); };
  var el = {
    listView: $("list-view"), readView: $("read-view"), list: $("story-list"), empty: $("list-empty"),
    title: $("story-title"), levels: $("level-group"), stage: $("stage"), world: $("world"), bg: $("bg"),
    layers: { back: $("layer-back"), actors: $("layer-actors"), front: $("layer-front") },
    fx: $("fx"), insets: $("insets"), fade: $("scene-fade"), count: $("scene-count"), text: $("text-panel"),
    ix: $("interaction"), ixPrompt: $("ix-prompt"), ixOptions: $("ix-options"), ixFeedback: $("ix-feedback"),
    ixSkip: $("ix-skip"), ixContinue: $("ix-continue"), moral: $("moral"), moralText: $("moral-text"),
    prev: $("btn-prev"), next: $("btn-next"), retry: $("btn-retry")
  };

  // ---------- reading state ----------
  var S = null;           // current story session
  var LIVE = null;        // stage state after the current sentence
  var actorEls = {};      // actor id -> button element
  var running = [];       // Web Animations in flight
  var timers = [];
  var camBusyUntil = 0;
  var currentAudio = null;
  var bgSize = {};        // background src -> {w, h}

  function storyByFolder(f) {
    for (var i = 0; i < B.stories.length; i++) if (B.stories[i].folder === f) return B.stories[i];
    return null;
  }
  function sceneById(id) {
    var sc = S.story.scenes;
    for (var i = 0; i < sc.length; i++) if (sc[i].id === id) return sc[i];
    return null;
  }
  function scene() { return sceneById(S.sceneId); }
  function rows(sc, lv) { return ((sc || scene()).sentences[lv || settings.level]) || []; }
  // A scene may exist for some reading levels only (the Bible stories have a different set of pages per level).
  function hasRows(sc, lv) { return ((sc.sentences || {})[lv || settings.level] || []).length > 0; }
  function levelFor(story, lv) {
    var ids = LEVELS.map(function (l) { return l.id; });
    var have = ids.filter(function (id) { return story.scenes.some(function (sc) { return hasRows(sc, id); }); });
    if (!have.length || have.indexOf(lv) >= 0) return lv;
    var at = ids.indexOf(lv);
    have.sort(function (a, b) { return Math.abs(ids.indexOf(a) - at) - Math.abs(ids.indexOf(b) - at) || ids.indexOf(a) - ids.indexOf(b); });
    return have[0];
  }
  function linearScenes() { return S.story.scenes.filter(function (s) { return !s.branch && !s.ending && hasRows(s); }); }
  function firstScene(story) {
    for (var i = 0; i < story.scenes.length; i++) if (!story.scenes[i].branch && !story.scenes[i].ending && hasRows(story.scenes[i])) return story.scenes[i].id;
    return story.scenes[0].id;
  }

  // ======================================================================
  // List
  // ======================================================================
  function renderList() {
    el.list.innerHTML = "";
    el.empty.hidden = B.stories.length > 0;
    B.stories.forEach(function (st) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      b.className = "story-card";
      var img = document.createElement("img");
      img.src = "../" + st.folder + "/design/" + st.scenes[0].background;
      img.alt = st.scenes[0].alt || "";
      img.loading = "lazy";
      var meta = document.createElement("div");
      meta.className = "meta";
      var h = document.createElement("h2");
      h.textContent = st.title;
      var badges = document.createElement("div");
      badges.className = "badges";
      LEVELS.forEach(function (lv) {
        var has = st.scenes.some(function (s) { return (s.sentences[lv.id] || []).length; });
        if (!has) return;
        var sp = document.createElement("span");
        sp.className = "badge";
        sp.textContent = lv.short || lv.label;
        badges.appendChild(sp);
      });
      var il = document.createElement("span");
      il.className = "badge il";
      il.textContent = "Interaction L" + st.interactionLevel;
      badges.appendChild(il);
      meta.appendChild(h);
      meta.appendChild(badges);
      b.appendChild(img);
      b.appendChild(meta);
      b.addEventListener("click", function () { location.hash = "#intro=" + encodeURIComponent(st.folder); });
      li.appendChild(b);
      el.list.appendChild(li);
    });
  }

  // ======================================================================
  // Stage state
  // ======================================================================
  function actorDef(id) { return S.story.actors[id]; }

  // Each actor: x, y = where its FEET stand (fraction of the background), pose, visible,
  // heading = the way it last moved ("left"/"right"), used to mirror the picture.
  function initialState(sc, lv) {
    var st = { actors: {}, cam: { scale: sc.camera.scale || 1, fx: sc.camera.focus[0], fy: sc.camera.focus[1] } };
    // An actor waits off stage only if this level actually links its enter cue.
    // If a level never links it, the actor is simply on stage (it is in the scene's cast).
    var used = {};
    rows(sc, lv).forEach(function (r) { r.cues.forEach(function (k) { used[k] = true; }); });
    var entering = {};
    Object.keys(sc.cues).forEach(function (k) {
      var c = sc.cues[k];
      if (c.do === "enter" && used[k]) entering[c.actor] = c.from || "fade";
    });
    sc.cast.forEach(function (c) {
      if (!c.at) {
        // no position in the guide: shown in the corner picture box once a cue uses it
        st.actors[c.actor] = { x: null, y: null, inset: true, pose: c.pose, visible: false, heading: null };
        return;
      }
      st.actors[c.actor] = { x: c.at[0], y: c.at[1], pose: c.pose, visible: !entering[c.actor], heading: c.heading || null };
    });
    return st;
  }

  function clone(st) { return JSON.parse(JSON.stringify(st)); }

  // Cue ids for sentence i at level lv. A camera cue that the guide links in some level but
  // not in this one is added to the nearest sentence here (same relative place in the scene,
  // taken from the level that links it, Intermediate 1 first). Nothing else is added.
  var camLinkCache = {};
  function cueKeys(sc, lv, i) {
    var key = S.story.folder + "|" + sc.id + "|" + lv;
    var extra = camLinkCache[key];
    if (!extra) {
      extra = {};
      var mine = rows(sc, lv);
      var linked = {};
      mine.forEach(function (r) { r.cues.forEach(function (k) { linked[k] = true; }); });
      var order = ["middle1", "middle2", "easy", "starter"];
      Object.keys(sc.cues).forEach(function (k) {
        if (!sc.cues[k].camera || linked[k] || !mine.length) return;
        for (var o = 0; o < order.length; o++) {
          var ref = rows(sc, order[o]);
          for (var j = 0; j < ref.length; j++) {
            if (ref[j].cues.indexOf(k) < 0) continue;
            var at = ref.length > 1 ? Math.round(j * (mine.length - 1) / (ref.length - 1)) : 0;
            (extra[at] = extra[at] || []).push(k);
            return;
          }
        }
      });
      camLinkCache[key] = extra;
    }
    var base = (rows(sc, lv)[i] || { cues: [] }).cues;
    return extra[i] ? base.concat(extra[i]) : base;
  }

  function focusPoint(st, actorId) {
    var a = st.actors[actorId];
    if (!a || a.inset) return null;
    var size = actorDef(actorId).size || 0.3;
    return [a.x, Math.max(0, a.y - size / 2)];
  }

  var PAN_MIN_SCALE = 1.2; // a pan needs picture beyond the screen edge to travel over

  function applyCue(st, cue) {
    if (cue.camera) {
      var cam = st.cam;
      if (cue.camera === "pan") {
        var amt = cue.amount || 0;
        cam.scale = Math.max(cam.scale, PAN_MIN_SCALE);
        if (cue.dir === "right") cam.fx += amt;
        if (cue.dir === "left") cam.fx -= amt;
        if (cue.dir === "down") cam.fy += amt;
        if (cue.dir === "up") cam.fy -= amt;
      } else {
        if (cue.focus) {
          var p = focusPoint(st, cue.focus);
          if (p) { cam.fx = p[0]; cam.fy = p[1]; }
        }
        if (typeof cue.to === "number") cam.scale = Math.min(MAX_SCALE, cue.to);
      }
      clampCam(cam);
      return;
    }
    var a = cue.actor && st.actors[cue.actor];
    if (!a) return;
    switch (cue.do) {
      case "enter":
        a.visible = true;
        if (cue.from === "left") a.heading = "right";
        else if (cue.from === "right") a.heading = "left";
        break;
      case "exit": a.visible = false; break;
      case "move":
        if (a.x !== null && cue.to[0] !== a.x) a.heading = cue.to[0] > a.x ? "right" : "left";
        a.x = cue.to[0]; a.y = cue.to[1]; a.inset = false; a.visible = true;
        break;
      default: if (a.inset) a.visible = true;
    }
    if (cue.pose && actorDef(cue.actor).poses[cue.pose]) a.pose = cue.pose;
  }

  function stateAt(sc, lv, idx) {
    var st = initialState(sc, lv);
    clampCam(st.cam);
    var r = rows(sc, lv);
    for (var i = 0; i <= idx && i < r.length; i++) {
      cueKeys(sc, lv, i).forEach(function (k) { applyCue(st, sc.cues[k]); });
    }
    return st;
  }

  // ======================================================================
  // Geometry
  // ======================================================================
  var geo = { W: 0, H: 0, Ww: 0, Wh: 0 };
  function measure() {
    var r = el.stage.getBoundingClientRect();
    geo.W = r.width; geo.H = r.height;
    var size = bgSize[el.bg.getAttribute("src")] || { w: 4, h: 3 };
    var ratio = size.w / size.h;
    if (ratio >= geo.W / geo.H) { geo.Wh = geo.H; geo.Ww = geo.H * ratio; }
    else { geo.Ww = geo.W; geo.Wh = geo.W / ratio; }
    el.world.style.width = geo.Ww + "px";
    el.world.style.height = geo.Wh + "px";
  }
  function clampCam(cam) {
    if (!geo.Ww) return;
    cam.scale = Math.max(1, Math.min(MAX_SCALE, cam.scale));
    var hx = geo.W / (2 * geo.Ww * cam.scale), hy = geo.H / (2 * geo.Wh * cam.scale);
    cam.fx = Math.min(1 - hx, Math.max(hx, cam.fx));
    cam.fy = Math.min(1 - hy, Math.max(hy, cam.fy));
  }
  function camTransform(cam) {
    var c = settings.reduce ? { scale: 1, fx: 0.5, fy: 0.5 } : cam;
    var s = c.scale;
    var tx = geo.W / 2 - c.fx * geo.Ww * s;
    var ty = geo.H / 2 - c.fy * geo.Wh * s;
    tx = Math.min(0, Math.max(geo.W - geo.Ww * s, tx));
    ty = Math.min(0, Math.max(geo.H - geo.Wh * s, ty));
    return "translate(" + tx + "px," + ty + "px) scale(" + s + ")";
  }
  function visibleLeft(cam) {
    var t = camTransform(cam).match(/translate\(([-\d.e]+)px,([-\d.e]+)px\) scale\(([\d.]+)\)/);
    var s = parseFloat(t[3]);
    return { x0: -parseFloat(t[1]) / s, y0: -parseFloat(t[2]) / s, w: geo.W / s, h: geo.H / s };
  }

  // ======================================================================
  // Drawing
  // ======================================================================
  function imgPath(file) { return "../" + S.story.folder + "/design/" + file; }

  // Picture size: the height is fixed per actor (size × background height) whatever the pose;
  // only the width follows the picture's own shape. The box's bottom centre sits on (x, y).
  function aspect(id, pose) {
    var file = actorDef(id).poses[pose];
    var d = (S.story.dims || {})[file];
    return d ? d[0] / d[1] : 1;
  }
  function boxOf(id, a) {
    var h = (actorDef(id).size || 0.3) * geo.Wh;
    var w = h * aspect(id, a.pose);
    return { w: w, h: h, left: a.x * geo.Ww - w / 2, top: a.y * geo.Wh - h };
  }
  function mirrored(id, a) {
    var facing = (actorDef(id).facing || {})[a.pose];
    return !!(facing && a.heading && facing !== a.heading);
  }
  function actorImg(id) { return actorEls[id] && actorEls[id].querySelector("img"); }

  function makeActor(id, inset) {
    var def = actorDef(id);
    var b = document.createElement("button");
    b.type = "button";
    b.className = "actor";
    b.setAttribute("aria-label", def.name);
    b.dataset.actor = id;
    var flip = document.createElement("span");
    flip.className = "flip";
    var breathe = document.createElement("span");
    breathe.className = "breathe";
    breathe.style.animationDelay = (-Math.random() * 2.6).toFixed(2) + "s";
    var img = document.createElement("img");
    img.draggable = false;
    breathe.appendChild(img);
    flip.appendChild(breathe);
    b.appendChild(flip);
    b.addEventListener("click", function (ev) {
      ev.stopPropagation();
      if (suppressClick) { suppressClick = false; return; }
      onActorTap(id);
    });
    b.addEventListener("pointerdown", function (ev) { dragStart(id, ev); });
    b.addEventListener("pointermove", dragMove);
    b.addEventListener("pointerup", dragEnd);
    b.addEventListener("pointercancel", dragEnd);
    if (inset) b.classList.add("inset");
    return b;
  }

  // Same actor in the next scene keeps its element, so it can walk/fade instead of jumping.
  function buildActors(sc) {
    var old = actorEls;
    actorEls = {};
    var keep = {};
    sc.cast.forEach(function (c) {
      var inset = !c.at;
      var b = old[c.actor];
      if (b && b.classList.contains("inset") !== inset) { b.remove(); b = null; }
      if (!b) b = makeActor(c.actor, inset);
      keep[c.actor] = true;
      var def = actorDef(c.actor);
      var parent = inset ? el.insets : (el.layers[c.layer || (def.kind === "prop" ? "front" : "actors")] || el.layers.actors);
      if (b.parentNode !== parent) parent.appendChild(b);
      actorEls[c.actor] = b;
    });
    Object.keys(old).forEach(function (id) {
      if (keep[id]) return;
      var b = old[id];
      if (!settings.reduce && b.style.opacity !== "0" && !b.classList.contains("inset")) {
        b.style.transition = "opacity 500ms ease";
        b.style.opacity = "0";
        setTimeout(function () { b.remove(); }, 520);
      } else b.remove();
    });
  }

  function setPoseImg(id, pose) {
    var def = actorDef(id);
    var img = actorImg(id);
    var file = def.poses[pose];
    if (file && img.getAttribute("src") !== imgPath(file)) img.src = imgPath(file);
    img.alt = def.name + " (" + pose + ")";
  }

  // ms > 0: glide there (position, size and opacity); ms = 0: jump.
  function placeActor(id, a, ms) {
    var b = actorEls[id];
    if (!b) return;
    if (a.inset) {
      var box = Math.max(56, 0.24 * geo.H);
      b.style.transition = ms ? "opacity " + ms + "ms ease" : "none";
      b.style.width = box + "px";
      b.style.height = box + "px";
      b.style.opacity = a.visible ? "1" : "0";
      b.classList.toggle("hidden", !a.visible);
      b.hidden = !a.visible;
      b.tabIndex = a.visible ? 0 : -1;
      setPoseImg(id, a.pose);
      return;
    }
    var bx = boxOf(id, a);
    b.style.transition = ms ? ["left", "top", "width", "height"].map(function (p) { return p + " " + ms + "ms ease-in-out"; }).join(", ") + ", opacity " + Math.min(ms, 600) + "ms ease" : "none";
    b.style.width = bx.w + "px";
    b.style.height = bx.h + "px";
    b.style.left = bx.left + "px";
    b.style.top = bx.top + "px";
    b.style.opacity = a.visible ? "1" : "0";
    b.classList.toggle("hidden", !a.visible);
    b.tabIndex = a.visible ? 0 : -1;
    b.firstChild.classList.toggle("mirrored", mirrored(id, a));
    setPoseImg(id, a.pose);
  }

  function drawInstant(st) {
    stopRunning();
    Object.keys(st.actors).forEach(function (id) { placeActor(id, st.actors[id], 0); });
    el.world.style.transition = "none";
    el.world.style.transform = camTransform(st.cam);
  }

  function stopRunning() {
    running.forEach(function (a) { try { a.cancel(); } catch (e) { /* ignore */ } });
    running = [];
    timers.forEach(clearTimeout);
    timers = [];
    el.fx.innerHTML = "";
    document.querySelectorAll(".name-tag").forEach(function (n) { n.remove(); });
  }

  function anim(node, frames, ms, opts) {
    if (!node || !node.animate) return null;
    var o = { duration: ms, easing: "ease-in-out" };
    if (opts) Object.keys(opts).forEach(function (k) { o[k] = opts[k]; });
    var a = node.animate(frames, o);
    running.push(a);
    return a;
  }

  function bounce(id, ms) {
    anim(actorImg(id), [
      { transform: "translateY(0)" }, { transform: "translateY(-10%)" }, { transform: "translateY(0)" }
    ], ms);
  }
  function pulse(id, ms, amount) {
    anim(actorImg(id), [
      { transform: "scale(1)" }, { transform: "scale(" + amount + ")" }, { transform: "scale(1)" }
    ], ms, { transformOrigin: "50% 100%" });
  }
  // Walking/running: a small step bob while the actor glides.
  function stepBob(id, ms) {
    var n = Math.max(2, Math.round(ms / 300));
    anim(actorImg(id), [
      { transform: "translateY(0)" }, { transform: "translateY(-3%)" }, { transform: "translateY(0)" }
    ], ms / n, { iterations: n });
  }

  function showFx(text) {
    var d = document.createElement("div");
    d.className = "fx-badge";
    d.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/></svg>';
    var t = document.createElement("span");
    t.textContent = text;
    d.appendChild(t);
    el.fx.appendChild(d);
    if (!settings.reduce) anim(d, [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], MS.fx);
    timers.push(setTimeout(function () { d.remove(); }, MS.fx));
  }

  // Animate the cues of one sentence from state `before`.
  function runCues(sc, keys, before) {
    var st = clone(before);
    var camCues = [];
    keys.forEach(function (k) {
      var cue = sc.cues[k];
      if (!cue) return;
      if (cue.camera) { camCues.push(cue); return; }
      var id = cue.actor;
      var prev = id ? clone(st.actors[id] || {}) : null;
      applyCue(st, cue);
      if (cue.do === "fx") { showFx(cue.fx); return; }
      var a = st.actors[id];
      if (!a || !actorEls[id]) return;
      var changed = prev.x !== a.x || prev.y !== a.y || prev.visible !== a.visible || prev.pose !== a.pose;
      if (settings.reduce) { placeActor(id, a, 0); return; }
      if (a.inset || prev.inset) {
        placeActor(id, a, 0);
        if (!prev.visible && a.visible) anim(actorEls[id], [{ opacity: 0 }, { opacity: 1 }], MS.enter);
        else if (cue.do === "react") bounce(id, MS.react);
        else if (prev.pose !== a.pose) anim(actorImg(id), [{ opacity: 0.2 }, { opacity: 1 }], MS.pose);
        else pulse(id, MS.pulse, 1.06);
        return;
      }
      switch (cue.do) {
        case "enter":
          if (!prev.visible) {
            var v = visibleLeft(st.cam);
            var bx = boxOf(id, a);
            var start = { x: a.x, y: a.y, pose: a.pose, visible: true, heading: a.heading };
            var from = cue.from || "fade";
            if (from === "left") start.x = (v.x0 - bx.w / 2 - 4) / geo.Ww;
            if (from === "right") start.x = (v.x0 + v.w + bx.w / 2 + 4) / geo.Ww;
            if (from === "top") start.y = (v.y0 - 4) / geo.Wh;
            placeActor(id, start, 0);
            actorEls[id].style.opacity = (from === "left" || from === "right" || from === "top") ? "1" : "0";
            void actorEls[id].offsetWidth;
            placeActor(id, a, MS.enter);
            if (from === "left" || from === "right") stepBob(id, MS.enter);
            if (from === "pop") pulse(id, MS.enter, 1.12);
          } else pulse(id, MS.pulse, 1.06);
          break;
        case "exit":
          var v2 = visibleLeft(st.cam);
          var bx2 = boxOf(id, prev);
          var end = clone(prev);
          if (cue.to === "left") { end.x = (v2.x0 - bx2.w / 2 - 4) / geo.Ww; end.heading = "left"; }
          else if (cue.to === "right") { end.x = (v2.x0 + v2.w + bx2.w / 2 + 4) / geo.Ww; end.heading = "right"; }
          end.visible = cue.to === "left" || cue.to === "right";
          placeActor(id, end, MS.exit);
          if (end.visible) stepBob(id, MS.exit);
          timers.push(setTimeout(function () { placeActor(id, a, 0); }, MS.exit));
          break;
        case "move":
          if (changed) { placeActor(id, a, MS.move); if (prev.x !== a.x || prev.y !== a.y) stepBob(id, MS.move); }
          else pulse(id, MS.pulse, 1.06);
          break;
        case "pose":
          placeActor(id, a, 0);
          if (prev.pose !== a.pose) anim(actorImg(id), [{ opacity: 0.2 }, { opacity: 1 }], MS.pose);
          else pulse(id, MS.pulse, 1.06);
          break;
        case "react":
          placeActor(id, a, 0);
          bounce(id, MS.react);
          break;
        case "emphasise":
          placeActor(id, a, 0);
          pulse(id, MS.emphasise, 1.15);
          break;
        case "idle":
          placeActor(id, a, 0);
          pulse(id, MS.idle, 1.03);
          break;
        default:
          placeActor(id, a, 0);
      }
    });
    camCues.forEach(function (cue) {
      var fromT = camTransform(st.cam);
      applyCue(st, cue);
      if (settings.reduce) return;
      var ms = cue.ms || MS.camera;
      var toT = camTransform(st.cam);
      var frames = [{ transform: fromT }];
      // zoom-out written as "1.3x -> 1.0x": the scene opens on the full view (§7.3),
      // so the camera first eases in to the "from" scale, then pulls back out.
      if (cue.camera === "zoom-out" && typeof cue.from === "number" && cue.from > parseScale(fromT)) {
        var mid = clone(st.cam);
        mid.scale = Math.min(MAX_SCALE, cue.from);
        if (cue.focus) { var fp = focusPoint(st, cue.focus); if (fp) { mid.fx = fp[0]; mid.fy = fp[1]; } }
        clampCam(mid);
        frames.push({ transform: camTransform(mid), offset: 0.4 });
      }
      frames.push({ transform: toT });
      el.world.style.transition = "none";
      el.world.style.transform = toT;
      anim(el.world, frames, ms);
      camBusyUntil = Math.max(camBusyUntil, Date.now() + ms);
      timers.push(setTimeout(function () { updateIxEnabled(); updateDraggable(); }, ms + 20));
    });
    updateIxEnabled();
    return st;
  }
  function parseScale(t) { var m = /scale\(([\d.]+)\)/.exec(t); return m ? parseFloat(m[1]) : 1; }
  function camBusy() { return Date.now() < camBusyUntil; }

  // ======================================================================
  // After a page is read: drag the characters anywhere on the stage
  // (that scene only; the next sentence or scene puts them back)
  // ======================================================================
  var drag = null;
  var suppressClick = false;
  function canDrag(id) {
    if (!S || !LIVE || S.phase !== "read" || camBusy()) return false;
    if (S.sent !== rows().length - 1) return false;
    var a = LIVE.actors[id];
    return !!(a && a.visible && !a.inset);
  }
  function updateDraggable() {
    Object.keys(actorEls).forEach(function (id) { actorEls[id].classList.toggle("draggable", canDrag(id)); });
  }
  function dragStart(id, ev) {
    if (!canDrag(id) || (ev.button !== undefined && ev.button !== 0)) return;
    var a = LIVE.actors[id];
    drag = { id: id, sx: ev.clientX, sy: ev.clientY, lx: ev.clientX, x0: a.x, y0: a.y, moved: false, pid: ev.pointerId };
    try { actorEls[id].setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
  }
  function dragMove(ev) {
    if (!drag || ev.pointerId !== drag.pid) return;
    var dx = ev.clientX - drag.sx, dy = ev.clientY - drag.sy;
    if (!drag.moved) {
      if (Math.abs(dx) + Math.abs(dy) < 6) return;
      drag.moved = true;
      stopRunning();
      S.dragged = true;
    }
    ev.preventDefault();
    var s = parseScale(el.world.style.transform);
    var a = LIVE.actors[drag.id];
    var v = visibleLeft(LIVE.cam);
    var bx = boxOf(drag.id, a);
    var nx = drag.x0 + dx / (geo.Ww * s), ny = drag.y0 + dy / (geo.Wh * s);
    nx = Math.min((v.x0 + v.w - bx.w / 2) / geo.Ww, Math.max((v.x0 + bx.w / 2) / geo.Ww, nx));
    ny = Math.min((v.y0 + v.h) / geo.Wh, Math.max((v.y0 + bx.h) / geo.Wh, ny));
    if (Math.abs(ev.clientX - drag.lx) > 3) { a.heading = ev.clientX > drag.lx ? "right" : "left"; drag.lx = ev.clientX; }
    a.x = nx; a.y = ny;
    placeActor(drag.id, a, 0);
  }
  function dragEnd(ev) {
    if (!drag || ev.pointerId !== drag.pid) return;
    if (drag.moved) { suppressClick = true; setTimeout(function () { suppressClick = false; }, 400); }
    drag = null;
  }

  // ======================================================================
  // Scene / sentence rendering
  // ======================================================================
  function loadBg(sc, crossfade, cb) {
    var src = imgPath(sc.background);
    el.bg.alt = sc.alt || "";
    el.stage.setAttribute("aria-label", "Story picture: " + (sc.alt || ""));
    function swap() {
      var oldSrc = el.bg.getAttribute("src");
      if (crossfade && oldSrc && oldSrc !== src && !settings.reduce) {
        var old = el.bg.cloneNode(false);
        old.removeAttribute("id");
        old.className = "bg bg-old";
        old.alt = "";
        el.bg.parentNode.insertBefore(old, el.bg.nextSibling);
        var fade = old.animate ? old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: MS.sceneFade, easing: "ease-in-out", fill: "forwards" }) : null;
        setTimeout(function () { old.remove(); }, MS.sceneFade + 30);
        if (!fade) old.remove();
      }
      el.bg.src = src;
      cb();
    }
    if (bgSize[src]) { swap(); return; }
    var probe = new Image();
    probe.onload = function () { bgSize[src] = { w: probe.naturalWidth, h: probe.naturalHeight }; swap(); };
    probe.onerror = function () { bgSize[src] = { w: 4, h: 3 }; swap(); };
    probe.src = src;
  }

  function enterScene(id, sentIdx, animate) {
    var from = LIVE ? clone(LIVE) : null;   // where everyone stood on the last page
    S.sceneId = id;
    var sc = scene();
    S.sent = Math.max(0, Math.min(sentIdx || 0, rows(sc).length - 1));
    camBusyUntil = 0;
    loadBg(sc, animate, function () {
      if (S.sceneId !== id) return;
      measure();
      buildActors(sc);
      renderStep(animate, animate ? from : null);
    });
  }

  // Scene start: same actors glide from where they stood, new ones fade in, camera eases.
  function sceneTransition(before, from) {
    stopRunning();
    Object.keys(before.actors).forEach(function (id) {
      var a = before.actors[id];
      var was = from && from.actors[id];
      var b = actorEls[id];
      if (!b) return;
      if (!a.visible) { placeActor(id, a, 0); return; }
      if (was && was.visible && !was.inset && !a.inset && b.style.left) {
        b.style.opacity = "1";
        placeActor(id, a, MS.sceneMove);
        if (was.x !== a.x) stepBob(id, MS.sceneMove);
      } else {
        placeActor(id, a, 0);
        b.style.opacity = "0";
        void b.offsetWidth;
        b.style.transition = "opacity " + MS.sceneFade + "ms ease";
        b.style.opacity = "1";
      }
    });
    el.world.style.transition = "transform " + MS.sceneFade + "ms ease-in-out";
    el.world.style.transform = camTransform(before.cam);
  }

  function renderStep(animate, fromScene) {
    var sc = scene();
    var r = rows(sc);
    if (S.sent > r.length - 1) S.sent = Math.max(0, r.length - 1);
    var dragged = S.dragged;
    S.dragged = false;
    if (animate && r.length && !settings.reduce) {
      var before = stateAt(sc, settings.level, S.sent - 1);
      var cues = cueKeys(sc, settings.level, S.sent);
      LIVE = stateAt(sc, settings.level, S.sent);
      if (fromScene || dragged) {
        // glide into place first (new page, or characters dragged away), then play the cues
        sceneTransition(before, fromScene || null);
        var wait = fromScene ? MS.sceneMove : MS.sceneFade;
        timers.push(setTimeout(function () { runCues(sc, cues, before); updateDraggable(); }, wait));
      } else {
        drawInstant(before);
        runCues(sc, cues, before);
      }
    } else {
      LIVE = stateAt(sc, settings.level, S.sent);
      drawInstant(LIVE);
    }
    renderText();
    renderNav();
    updateDraggable();
    if (animate) playAudio();
  }

  function relayout() {
    if (!S || !LIVE || el.readView.hidden) return;
    measure();
    Object.keys(LIVE.actors).forEach(function (id) { placeActor(id, LIVE.actors[id], 0); });
    clampCam(LIVE.cam);
    el.world.style.transition = "none";
    el.world.style.transform = camTransform(LIVE.cam);
  }

  // ---------- text ----------
  function norm(w) { return w.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, ""); }
  function isTarget(w) {
    var list = (S.story.targetWords && S.story.targetWords[settings.level]) || [];
    for (var i = 0; i < list.length; i++) {
      var t = list[i].toLowerCase();
      if (w === t || w === t + "s" || w === t + "es") return true;
    }
    return false;
  }

  function renderText() {
    var r = rows();
    el.text.innerHTML = "";
    if (S.phase === "moral") { el.text.hidden = true; return; }
    el.text.hidden = false;
    // Subtitle style: one sentence at a time (one sentence = one audio file, Guide §6)
    for (var i = S.sent; i <= S.sent && i < r.length; i++) {
      var p = document.createElement("p");
      p.className = "sentence" + (i === S.sent ? " current" : "");
      if (i === S.sent) p.setAttribute("aria-current", "true");
      r[i].text.split(/(\s+)/).forEach(function (tok) {
        if (!tok) return;
        if (/^\s+$/.test(tok)) { p.appendChild(document.createTextNode(tok)); return; }
        var sp = document.createElement("span");
        sp.className = "word";
        sp.textContent = tok;
        var w = norm(tok);
        if (w && isTarget(w)) sp.classList.add("target");
        sp.addEventListener("click", function (ev) {
          ev.stopPropagation();
          var on = !sp.classList.contains("hl");
          el.text.querySelectorAll(".word.hl").forEach(function (n) { n.classList.remove("hl"); });
          if (on) sp.classList.add("hl");
        });
        p.appendChild(sp);
      });
      el.text.appendChild(p);
    }
  }

  function renderNav() {
    var linear = linearScenes();
    var idx = linear.map(function (s) { return s.id; }).indexOf(S.sceneId);
    el.count.textContent = idx >= 0 ? "Page " + (idx + 1) + " of " + linear.length : "";
    var atStart = S.sent === 0 && S.history.length === 0;
    el.prev.disabled = atStart && S.phase === "read";
    el.next.disabled = S.phase !== "read";
    el.next.hidden = S.phase === "moral";
    updateDraggable();
  }

  function playAudio() {
    if (currentAudio) { try { currentAudio.pause(); } catch (e) { /* ignore */ } currentAudio = null; }
    if (!settings.sound || S.phase !== "read") return;
    var row = rows()[S.sent];
    if (!row || !row.audio) return;
    var key = S.story.folder + "/" + row.audio;
    if (!audioSet[key]) return; // no recording yet: text only
    var audio = currentAudio = new Audio("../" + S.story.folder + "/audio/" + row.audio);
    audio.playbackRate = settings.speed || 1;
    var p = audio.play();
    if (p && p.catch) p.catch(function (err) {
      // Phones block sound until the first tap. Start this sentence on that tap instead of staying silent.
      if (err && err.name === "NotAllowedError") pendingAudio = audio;
    });
  }
  var pendingAudio = null;
  ["pointerdown", "keydown", "touchstart"].forEach(function (t) {
    document.addEventListener(t, function () {
      var a = pendingAudio; pendingAudio = null;
      if (a && a === currentAudio && settings.sound) { var q = a.play(); if (q && q.catch) q.catch(function () { /* still blocked */ }); }
    }, true);
  });

  // ======================================================================
  // Flow
  // ======================================================================
  function next() {
    if (!S || S.phase !== "read") return;
    var r = rows();
    if (S.sent < r.length - 1) {
      S.sent++;
      renderStep(true);
    } else {
      finishScene();
    }
  }

  function prev() {
    if (!S) return;
    if (S.phase === "ix" || S.phase === "moral") {
      hideIx();
      el.moral.hidden = true; $("popup-backdrop").hidden = true;
      S.phase = "read";
      renderStep(false);
      return;
    }
    if (S.sent > 0) {
      S.sent--;
      renderStep(false);
    } else if (S.history.length) {
      var back = S.history.pop();
      if (back.rejoin !== undefined) S.rejoin = back.rejoin;
      enterScene(back.id, rows(sceneById(back.id)).length - 1, false);
    }
  }

  // Quiz off ("read only", the default): no interactions; branches follow the main path.
  function pendingIx() {
    if (!settings.quiz) return [];
    return (S.story.interactions || []).filter(function (it) {
      return it.afterScene === S.sceneId && !S.done[it.id];
    });
  }

  function finishScene() {
    var p = pendingIx();
    if (p.length) { showIx(p[0]); return; }
    goNextScene(null);
  }

  function nextSceneId(jump) {
    if (jump) return jump;
    var sc = scene();
    if (sc.ending) return null;
    if (sc.next) return sc.next;
    if (sc.branch && S.rejoin) { var r = S.rejoin; S.rejoin = null; return r; }
    var list = S.story.scenes;
    for (var i = list.indexOf(sc) + 1; i < list.length; i++) {
      if (!list[i].branch && !list[i].ending && hasRows(list[i])) return list[i].id;
    }
    return null;
  }

  function goNextScene(jump) {
    var cur = S.sceneId;
    var rejoinBefore = S.rejoin;
    var nid = nextSceneId(jump);
    if (!nid) { showMoral(); return; }
    S.history.push({ id: cur, rejoin: rejoinBefore });
    S.phase = "read";
    enterScene(nid, 0, true);
  }

  function showMoral() {
    S.phase = "moral";
    hideIx();
    el.moralText.textContent = S.story.moral;
    el.retry.hidden = !S.endingChoice;
    el.moral.hidden = false;
    $("popup-backdrop").hidden = false;
    renderText();
    renderNav();
    el.moral.setAttribute("tabindex", "-1");
    el.moral.focus({ preventScroll: true });
  }

  // ======================================================================
  // Interactions (guide.md only; all skippable; praise-first feedback)
  // ======================================================================
  function hideIx() {
    clearTimeout(autoNext);
    el.ix.hidden = true;
    el.ix.classList.remove("tap");
    $("popup-backdrop").hidden = !!el.moral.hidden;
    Object.keys(actorEls).forEach(function (k) { actorEls[k].classList.remove("target"); });
    S && (S.ix = null);
  }

  var ixRecheck = null;
  function updateIxEnabled() {
    var busy = camBusy();
    el.ixOptions.querySelectorAll("button").forEach(function (b) { if (!b.dataset.locked) b.disabled = busy; });
    if (!busy) tapTargetInView();
    // re-check when the camera stops, even if other timers were cleared meanwhile
    if (busy && !ixRecheck) {
      ixRecheck = setTimeout(function () { ixRecheck = null; updateIxEnabled(); updateDraggable(); }, camBusyUntil - Date.now() + 30);
    }
  }

  // a tap target must be in view: if the camera (a pan or zoom) left it mostly outside the
  // frame, move the camera to it once the camera has stopped
  function tapTargetInView() {
    var it = S && S.phase === "ix" && S.ix && S.ix.it;
    if (!it || it.type !== "tap") return;
    var b = actorEls[it.target], t = LIVE && LIVE.actors[it.target];
    if (!b || !t || t.x == null) return;
    var r = b.getBoundingClientRect(), f = el.stage.getBoundingClientRect();
    var cw = Math.min(r.right, f.right) - Math.max(r.left, f.left);
    if (r.width > 0 && cw < r.width * 0.6) {
      LIVE.cam.fx = t.x; LIVE.cam.fy = Math.min(LIVE.cam.fy, t.y);
      clampCam(LIVE.cam);
      el.world.style.transition = settings.reduce ? "none" : "transform " + MS.sceneMove + "ms ease";
      el.world.style.transform = camTransform(LIVE.cam);
    }
  }

  function showIx(it) {
    S.phase = "ix";
    S.ix = { it: it, tries: 0 };
    el.ix.hidden = false;
    el.ix.classList.toggle("tap", it.type === "tap");
    $("popup-backdrop").hidden = it.type === "tap";
    el.ixPrompt.textContent = it.prompt || "";
    el.ixOptions.innerHTML = "";
    el.ixFeedback.textContent = "";
    el.ixContinue.hidden = true;
    el.ixSkip.hidden = false;
    if (it.type === "tap") {
      var b = actorEls[it.target];
      var t = LIVE && LIVE.actors[it.target];
      // the target must be on stage to be tapped (e.g. it just left): show it, and stop any
      // pending exit animation from hiding it again
      if (t && !t.visible) { t.visible = true; drawInstant(LIVE); }
      if (b) b.classList.add("target");
    } else {
      (it.options || []).forEach(function (opt, i) {
        var label = typeof opt === "string" ? opt : opt.label;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn";
        btn.textContent = label;
        btn.addEventListener("click", function () { onOption(i, btn); });
        el.ixOptions.appendChild(btn);
      });
    }
    renderNav();
    updateIxEnabled();
    var first = el.ixOptions.querySelector("button") || el.ixSkip;
    first.focus({ preventScroll: true });
  }

  function lockOptions() {
    el.ixOptions.querySelectorAll("button").forEach(function (b) { b.disabled = true; b.dataset.locked = "1"; });
  }

  function praise(text, extra) {
    el.ixFeedback.textContent = text;
    if (extra) {
      var h = document.createElement("span");
      h.className = "hint";
      h.textContent = extra;
      el.ixFeedback.appendChild(h);
    }
  }

  // Solved: show the praise for a moment, then carry on by itself (Next still works at once).
  var AUTO_NEXT_MS = 1600;
  var autoNext = null;
  function finishIx(jump) {
    S.done[S.ix.it.id] = true;
    el.ixSkip.hidden = true;
    el.ixContinue.hidden = false;
    S.ix.jump = jump || null;
    el.ixContinue.focus({ preventScroll: true });
    var ix = S.ix;
    clearTimeout(autoNext);
    autoNext = setTimeout(function () { if (S && S.ix === ix) continueAfterIx(false); }, AUTO_NEXT_MS);
  }

  function onOption(i, btn) {
    if (camBusy()) return;
    var it = S.ix.it;
    if (it.type === "predict" || it.type === "quiz") {
      if (i === it.answer) {
        lockOptions();
        btn.classList.add("answer");
        praise(FEEDBACK.good);
        finishIx();
      } else {
        S.ix.tries++;
        if (S.ix.tries < 2) {
          btn.disabled = true; btn.dataset.locked = "1";
          praise(FEEDBACK.again, it.hint || "");
        } else {
          lockOptions();
          el.ixOptions.children[it.answer].classList.add("answer");
          praise(FEEDBACK.near, (typeof it.options[it.answer] === "string" ? it.options[it.answer] : it.options[it.answer].label));
          finishIx();
        }
      }
    } else if (it.type === "choose-path" || it.type === "choose-ending") {
      var opt = it.options[i];
      lockOptions();
      btn.classList.add("answer");
      if (it.type === "choose-path") S.rejoin = it.rejoinAt || null;
      if (it.type === "choose-ending") S.endingChoice = { ix: it.id, scene: S.sceneId };
      praise(FEEDBACK.good);
      finishIx(opt.goto);
    }
  }

  function onActorTap(id) {
    if (!S || !LIVE) return;
    var a = LIVE.actors[id];
    if (!a || !a.visible) return;
    var ix = S.ix && S.ix.it;
    if (S.phase === "ix" && ix && ix.type === "tap" && ix.target === id && !S.done[ix.id]) {
      if (camBusy()) return;
      var who = ix.reaction.actor && LIVE.actors[ix.reaction.actor] ? ix.reaction.actor : id;
      if (who !== id && !LIVE.actors[who].visible) { LIVE.actors[who].visible = true; placeActor(who, LIVE.actors[who], 0); }
      var cue = { actor: who, do: ix.reaction.do || "react", pose: ix.reaction.pose };
      var before = clone(LIVE);
      var tmp = { cues: { r: cue } };
      LIVE = runCues(tmp, ["r"], before);
      actorEls[id].classList.remove("target");
      praise(FEEDBACK.good);
      finishIx();
      return;
    }
    // L1 tap-scene: show the name and a small react
    showNameTag(id);
    if (!settings.reduce) bounce(id, MS.react);
  }

  function showNameTag(id) {
    var b = actorEls[id];
    b.querySelectorAll(".name-tag").forEach(function (n) { n.remove(); });
    var tag = document.createElement("span");
    tag.className = "name-tag";
    tag.textContent = actorDef(id).name;
    b.appendChild(tag);
    timers.push(setTimeout(function () { tag.remove(); }, 1500));
  }

  function continueAfterIx(skipped) {
    if (!S.ix) return;
    if (skipped) S.done[S.ix.it.id] = true;
    var jump = S.ix.jump;
    hideIx();
    S.phase = "read";
    var more = pendingIx();
    if (more.length && !jump) { showIx(more[0]); return; }
    goNextScene(jump);
  }

  // ======================================================================
  // Open / close story
  // ======================================================================
  function openStory(story) {
    settings.level = levelFor(story, settings.level);
    S = { story: story, sceneId: firstScene(story), sent: 0, phase: "read", history: [], done: {}, rejoin: null, ix: null, endingChoice: null };
    el.title.textContent = story.title;
    keepStoryOffline(story);
    $("btn-back").setAttribute("aria-label", fromApp() ? "Back to the library" : "Back to stories");
    el.listView.hidden = true;
    el.readView.hidden = false;
    el.moral.hidden = true; $("popup-backdrop").hidden = true;
    hideIx();
    renderLevels();
    enterScene(S.sceneId, 0, true);
    document.title = story.title + " — Story Reader";
  }

  function closeStory() {
    stopRunning();
    if (currentAudio) { try { currentAudio.pause(); } catch (e) { /* ignore */ } }
    S = null; LIVE = null;
    el.readView.hidden = true;
    el.listView.hidden = false;
    document.title = "Story Reader";
  }

  function levelLabel(id) { for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return LEVELS[i].label; return id; }
  function renderLevels() {
    var sel = $("level-select");
    if (sel) {
      if (!sel.options.length) {
        LEVELS.forEach(function (lv) {
          var o = document.createElement("option");
          o.value = lv.id;
          o.textContent = lv.label;
          sel.appendChild(o);
        });
        sel.addEventListener("change", function () { setLevel(sel.value); sel.blur(); });
      }
      // only the levels this story has
      Array.prototype.forEach.call(sel.options, function (o) {
        o.hidden = o.disabled = !!(S && !S.story.scenes.some(function (s) { return (s.sentences[o.value] || []).length; }));
      });
      sel.value = settings.level;
    }
    if (!el.levels) return;
    el.levels.innerHTML = "";
    LEVELS.forEach(function (lv) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn";
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", String(settings.level === lv.id));
      b.textContent = lv.short || lv.label;
      b.title = lv.label;
      b.setAttribute("aria-label", lv.label);
      b.addEventListener("click", function () { setLevel(lv.id); });
      el.levels.appendChild(b);
    });
  }

  function setLevel(lv) {
    if (settings.level === lv) return;
    var oldLinear = S ? linearScenes() : [];
    settings.level = lv;
    saveSettings();
    renderLevels();
    if (!S) return;
    if (!hasRows(scene())) {
      // this page does not exist at the new level: go to the page in the same place in the story
      var now = linearScenes();
      var at = oldLinear.map(function (x) { return x.id; }).indexOf(S.sceneId);
      var target = now[Math.min(now.length - 1, Math.round(Math.max(0, at) * (now.length - 1) / Math.max(1, oldLinear.length - 1)))];
      hideIx(); el.moral.hidden = true; $("popup-backdrop").hidden = true;
      S.phase = "read"; S.rejoin = null;
      S.history = now.slice(0, Math.max(0, now.indexOf(target))).map(function (x) { return { id: x.id, rejoin: null }; });
      if (target) enterScene(target.id, 0, false);
      return;
    }
    if (S.phase === "read") {
      renderStep(false);
    } else {
      S.sent = Math.max(0, rows().length - 1);
      LIVE = stateAt(scene(), settings.level, S.sent);
      drawInstant(LIVE);
      if (S.ix && S.ix.it.type === "tap" && !S.done[S.ix.it.id]) actorEls[S.ix.it.target] && actorEls[S.ix.it.target].classList.add("target");
      renderText();
    }
  }

  function applySettingsUI() {
    document.documentElement.style.setProperty("--font-scale", String(settings.font));
    $("btn-motion").setAttribute("aria-pressed", String(settings.reduce));
    $("btn-sound").setAttribute("aria-pressed", String(settings.sound));
    $("speed-select").value = String(settings.speed || 1);
    if (currentAudio) currentAudio.playbackRate = settings.speed || 1;
    var q = $("btn-quiz");
    q.setAttribute("aria-pressed", String(settings.quiz));
    q.title = settings.quiz ? "Quiz on: questions appear while reading" : "Quiz off: just read the story";
    document.body.classList.toggle("reduce-motion", !!settings.reduce);
  }

  // ---------- full screen ----------
  // Inside the library app the reader runs in a full-page frame; the app owns full screen there,
  // so the button asks the app. Opened on its own, the reader uses the browser's full screen.
  var embedded = window.parent !== window;
  var appFull = false;
  var ICON_FULL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h6v2H6v4H4V4zm10 0h6v6h-2V6h-4V4zM4 14h2v4h4v2H4v-6zm14 0h2v6h-6v-2h4v-4z"/></svg>';
  var ICON_EXIT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 4h2v6H4V8h4V4zm6 0h2v4h4v2h-6V4zM4 14h6v6H8v-4H4v-2zm10 0h6v2h-4v4h-2v-6z"/></svg>';
  function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function fsSupported() {
    return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  }
  function isFull() { return embedded ? appFull : !!fsElement(); }
  function enterFull() {
    if (embedded) { window.parent.postMessage({ type: "story-reader", action: "fullscreen", on: true }, "*"); return; }
    var d = document.documentElement;
    var req = d.requestFullscreen || d.webkitRequestFullscreen;
    if (req && !fsElement()) { try { var r = req.call(d); if (r && r.catch) r.catch(function () {}); } catch (e) { /* not allowed */ } }
  }
  function exitFull() {
    if (embedded) { window.parent.postMessage({ type: "story-reader", action: "fullscreen", on: false }, "*"); return; }
    var ex = document.exitFullscreen || document.webkitExitFullscreen;
    if (ex && fsElement()) { try { var r = ex.call(document); if (r && r.catch) r.catch(function () {}); } catch (e) { /* ignore */ } }
  }
  function updateFullBtn() {
    var b = $("btn-full");
    var on = isFull();
    b.hidden = !embedded && !fsSupported();
    b.setAttribute("aria-pressed", String(on));
    b.setAttribute("aria-label", on ? "Exit full screen" : "Full screen");
    b.title = on ? "Exit full screen" : "Full screen";
    b.innerHTML = on ? ICON_EXIT : ICON_FULL;
  }
  $("btn-full").addEventListener("click", function () { if (isFull()) exitFull(); else enterFull(); });
  document.addEventListener("fullscreenchange", updateFullBtn);
  document.addEventListener("webkitfullscreenchange", updateFullBtn);
  window.addEventListener("message", function (ev) {
    var m = ev.data;
    if (!embedded || ev.source !== window.parent || !m || m.type !== "story-reader-app") return;
    if (typeof m.full === "boolean") appFull = m.full;
    updateFullBtn();
    if (m.supported === false) $("btn-full").hidden = true;
  });

  // ---------- routing ----------
  // Opened from the library app (#story=<folder>&from=app): back and "All stories" return to the app.
  function fromApp() { return /(?:^#|&)from=app(?:&|$)/.test(location.hash); }
  function leave() {
    if (!embedded && !fromApp() && S) { location.hash = "#intro=" + encodeURIComponent(S.story.folder); return; }
    if (embedded) { window.parent.postMessage({ type: "story-reader", action: "close" }, "*"); return; }
    if (fromApp()) location.href = "../../index.html";
    else location.hash = "";
  }
  // Link options: #story=<folder>&level=easy&quiz=1 (the library app's book page sets them).
  function hashParam(k) { var m = new RegExp("(?:^#|&)" + k + "=([^&]*)").exec(location.hash); return m ? decodeURIComponent(m[1]) : null; }
  function applyLinkOptions() {
    var lv = hashParam("level"), q = hashParam("quiz");
    var changed = false;
    if (lv && LEVELS.some(function (l) { return l.id === lv; }) && settings.level !== lv) { settings.level = lv; changed = true; }
    if (q === "0" || q === "1") { if (settings.quiz !== (q === "1")) { settings.quiz = q === "1"; changed = true; } }
    if (changed) { saveSettings(); applySettingsUI(); }
  }
  function route() {
    applyLinkOptions();
    var intro = hashParam("intro");
    var ist = intro && storyByFolder(intro);
    if (ist) { closeStory(); showIntro(ist); return; }
    $("intro-view").hidden = true;
    var m = /story=([^&]+)/.exec(location.hash);
    var st = m && storyByFolder(decodeURIComponent(m[1]));
    if (st) { if (!S || S.story !== st) openStory(st); else renderLevels(); }
    else closeStory();
  }

  // ---------- book intro: choose the level (and quiz) first ----------
  var introStory = null;
  function showIntro(st) {
    introStory = st;
    el.listView.hidden = true;
    $("intro-view").hidden = false;
    settings.level = levelFor(st, settings.level);
    $("intro-title").textContent = st.title;
    var cover = $("intro-cover");
    cover.src = "../" + st.folder + "/design/" + st.scenes[0].background;
    cover.alt = st.scenes[0].alt || "";
    var g = $("intro-levels");
    g.innerHTML = "";
    LEVELS.forEach(function (lv) {
      var has = st.scenes.some(function (s) { return (s.sentences[lv.id] || []).length; });
      if (!has) return;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn choice";
      b.setAttribute("role", "radio");
      b.textContent = lv.label;
      b.dataset.level = lv.id;
      b.addEventListener("click", function () { settings.level = lv.id; saveSettings(); syncIntro(); });
      g.appendChild(b);
    });
    syncIntro();
    document.title = st.title + " — Story Reader";
  }
  function syncIntro() {
    $("intro-levels").querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-checked", String(b.dataset.level === settings.level)); });
    $("intro-quiz").querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-checked", String((b.dataset.quiz === "1") === settings.quiz)); });
  }
  $("intro-quiz").querySelectorAll("button").forEach(function (b) {
    b.addEventListener("click", function () { settings.quiz = b.dataset.quiz === "1"; saveSettings(); applySettingsUI(); syncIntro(); });
  });
  $("intro-back").addEventListener("click", function () { location.hash = ""; });
  $("intro-read").addEventListener("click", function () {
    if (!introStory) return;
    enterFull(); // choosing a book to read opens it full screen
    location.hash = "#story=" + encodeURIComponent(introStory.folder);
  });

  // ---------- top menu: hidden; shows when the pointer goes to the top or the ☰ tab is tapped ----------
  var barHide = null;
  function showBar(ms) {
    var bar = $("reader-bar");
    bar.classList.add("show");
    clearTimeout(barHide);
    if (ms) barHide = setTimeout(hideBar, ms);
  }
  function hideBar() {
    var bar = $("reader-bar");
    if (bar.matches(":hover") || bar.contains(document.activeElement)) { barHide = setTimeout(hideBar, 800); return; }
    bar.classList.remove("show");
  }
  document.addEventListener("mousemove", function (ev) {
    if (el.readView.hidden) return;
    if (ev.clientY < 56) showBar(0);
    else if ($("reader-bar").classList.contains("show") && ev.clientY > $("reader-bar").offsetHeight + 24) { clearTimeout(barHide); barHide = setTimeout(hideBar, 600); }
  });
  $("bar-tab").addEventListener("click", function () { showBar(4000); });

  // ---------- events ----------
  el.next.addEventListener("click", next);
  el.prev.addEventListener("click", prev);
  el.text.addEventListener("click", function () { if (S && S.phase === "read") next(); });
  $("btn-back").addEventListener("click", leave);
  $("btn-list").addEventListener("click", function () { if (embedded || fromApp()) leave(); else location.hash = ""; });
  $("btn-again").addEventListener("click", function () { var st = S.story; openStory(st); });
  el.retry.addEventListener("click", function () {
    var ch = S.endingChoice;
    if (!ch) return;
    delete S.done[ch.ix];
    S.endingChoice = null;
    el.moral.hidden = true; $("popup-backdrop").hidden = true;
    S.phase = "read";
    enterScene(ch.scene, rows(sceneById(ch.scene)).length - 1, false);
    setTimeout(finishScene, 0);
  });
  el.ixSkip.addEventListener("click", function () { continueAfterIx(true); });
  el.ixContinue.addEventListener("click", function () { continueAfterIx(false); });
  $("btn-font-up").addEventListener("click", function () { settings.font = Math.min(1.6, Math.round((settings.font + 0.1) * 10) / 10); saveSettings(); applySettingsUI(); });
  $("btn-font-down").addEventListener("click", function () { settings.font = Math.max(0.8, Math.round((settings.font - 0.1) * 10) / 10); saveSettings(); applySettingsUI(); });
  $("btn-motion").addEventListener("click", function () {
    settings.reduce = !settings.reduce; saveSettings(); applySettingsUI();
    if (S && LIVE) drawInstant(LIVE);
  });
  $("btn-quiz").addEventListener("click", function () {
    settings.quiz = !settings.quiz; saveSettings(); applySettingsUI();
    if (!settings.quiz && S && S.phase === "ix") continueAfterIx(true);
  });
  $("speed-select").addEventListener("change", function () {
    settings.speed = parseFloat(this.value) || 1; saveSettings(); applySettingsUI();
  });
  $("btn-sound").addEventListener("click", function () {
    settings.sound = !settings.sound; saveSettings(); applySettingsUI();
    if (!settings.sound && currentAudio) currentAudio.pause();
  });
  document.addEventListener("keydown", function (ev) {
    if (!S || el.readView.hidden) return;
    var tag = (ev.target && ev.target.tagName) || "";
    if (ev.key === "ArrowRight" || (ev.key === " " && tag !== "BUTTON")) { ev.preventDefault(); next(); }
    if (ev.key === "ArrowLeft") { ev.preventDefault(); prev(); }
  });
  window.addEventListener("hashchange", route);
  if (window.ResizeObserver) new ResizeObserver(relayout).observe(el.stage);
  else window.addEventListener("resize", relayout);

  // Keep the story being read available offline: its pictures and sound are stored once, in the
  // background, the first time it is opened. Stories never opened need the internet.
  var keeping = {};
  function keepStoryOffline(st) {
    keeping = keeping || {};
    if (!st || !st.media || keeping[st.id] || !window.caches || !/^https?:$/.test(location.protocol)) return;
    keeping[st.id] = true;
    caches.open("story-media-v1").then(function (cache) {
      var list = st.media.slice(), running = 0;
      function next() {
        if (!list.length) return;
        var f = list.shift();
        cache.match(f).then(function (hit) {
          if (hit) return;
          return fetch(f).then(function (res) { if (res && res.status === 200) return cache.put(f, res); });
        }).catch(function () { /* offline or missing: try again next time */ }).then(next);
      }
      for (running = 0; running < 4; running++) next();
    }).catch(function () { keeping[st.id] = false; });
  }

  // offline cache (only when served over http/https; file:// works offline already)
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    var hadWorker = !!navigator.serviceWorker.controller, reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (hadWorker && !reloaded) { reloaded = true; location.reload(); }  // a new version took over: show it now
    });
    navigator.serviceWorker.register("sw.js").catch(function () { /* ignore */ });
  }

  // debug/test hook (read-only view of state)
  window.__reader = { state: function () { return S && { scene: S.sceneId, sent: S.sent, phase: S.phase, level: settings.level, ix: S.ix && S.ix.it.id, done: Object.keys(S.done) }; }, live: function () { return LIVE; } };

  applySettingsUI();
  updateFullBtn();
  if (embedded) window.parent.postMessage({ type: "story-reader", action: "ready" }, "*");
  renderList();
  route();
})();
