/* Wrestler Quest app. Content lives in missions.js. */
(function () {
'use strict';

const KEY = 'wrestlerQuest.v1';

/* ---------- state ---------- */
function defaults() {
  return {
    name: '', hero: { c: 0, g: 1 }, xp: 0, streak: 0, bestStreak: 0, last: '',
    done: {}, practiced: {}, perfectDays: {}, badges: {}, skills: {}, skillXp: {}, mute: false, mantra: 'GO FIRST!', fish: {}, fishSeen: [],
    stats: { quests: 0, go: 0, respect: 0, boss: 0, perfect: 0, loadouts: 0, sessions: 0, dummy: 0, bestReact: null, bestKm: 0, bestRespawn: null, catches: 0, bestFish: -1 }
  };
}
function load() {
  const d = defaults();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw);
      Object.assign(d, p);
      d.stats = Object.assign(defaults().stats, p.stats || {});
      d.hero = Object.assign({ c: 0, g: 1 }, p.hero || {});
    }
  } catch (e) { /* storage may be missing; play without saving */ }
  return d;
}
let S = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }

let view = 'quests';
let draftName = '';
let pendingLevel = null;

/* ---------- dates and seeded picks ---------- */
function pad(n) { return String(n).padStart(2, '0'); }
function keyOf(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function todayKey() { return keyOf(new Date()); }
function yesterdayKey() { const d = new Date(); d.setDate(d.getDate() - 1); return keyOf(d); }
function dayNum() { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }
function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function mulberry(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function shuffledSeed(arr, seed) {
  const r = mulberry(hash(seed)); const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function shuffledRand(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function pickFor(cat, dn) {
  const pool = MISSIONS.filter(m => m.cat === cat);
  const n = pool.length;
  const order = shuffledSeed(pool.map((_, i) => i), 'c' + cat + Math.floor(dn / n));
  return pool[order[dn % n]];
}
function dealToday() {
  const dn = dayNum();
  const others = shuffledSeed(['pow', 'brain', 'reset', 'respect', 'life'], 'd' + dn).slice(0, 3);
  const list = ['go'].concat(others).map(c => pickFor(c, dn));
  if (new Date().getDay() === 6) list.push(BOSSES[Math.floor(dn / 7) % BOSSES.length]);
  return list;
}
function liveStreak() { return (S.last === todayKey() || S.last === yesterdayKey()) ? S.streak : 0; }
function touchStreak() {
  const t = todayKey();
  if (S.last === t) return;
  S.streak = (S.last === yesterdayKey()) ? S.streak + 1 : 1;
  S.bestStreak = Math.max(S.bestStreak, S.streak);
  S.last = t;
}

/* ---------- levels and badges ---------- */
const LEVELS = [
  { n: 'Ground Crew', x: 0 }, { n: 'Skyline', x: 150 }, { n: 'Cloud Rider', x: 400 }, { n: 'Edge of Space', x: 750 },
  { n: 'Moon Walker', x: 1200 }, { n: 'Sun Surfer', x: 1800 }, { n: 'Galaxy', x: 2600 }, { n: 'Universe', x: 3600 }
];
function levelInfo(xp) {
  let i = 0;
  while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].x) i++;
  const cur = LEVELS[i], nxt = LEVELS[i + 1];
  return { i: i, name: cur.n, cur: xp - cur.x, need: nxt ? nxt.x - cur.x : null, nextName: nxt ? nxt.n : null };
}
const BADGES = [
  { id: 'first', n: 'First quest', d: 'Finish any quest.', t: () => S.stats.quests >= 1 },
  { id: 's3', n: '3-day streak', d: 'Train 3 days in a row.', t: () => S.bestStreak >= 3 },
  { id: 's7', n: '7-day streak', d: 'Train 7 days in a row.', t: () => S.bestStreak >= 7 },
  { id: 'perfect', n: 'Perfect day', d: 'Finish every quest in one day.', t: () => S.stats.perfect >= 1 },
  { id: 'fast', n: 'Lightning', d: 'Beat 400 ms in Egg Launch.', t: () => S.stats.bestReact != null && S.stats.bestReact < 400 },
  { id: 'go10', n: 'Go First x10', d: 'Finish 10 Go First quests.', t: () => S.stats.go >= 10 },
  { id: 'respect5', n: 'Good sport', d: 'Finish 5 Respect quests.', t: () => S.stats.respect >= 5 },
  { id: 'loadout', n: 'Loadout locked', d: 'Finish a Match Day Loadout.', t: () => S.stats.loadouts >= 1 },
  { id: 'respawn', n: 'Quick respawn', d: 'Respawn in under 5 seconds.', t: () => S.stats.bestRespawn != null && S.stats.bestRespawn < 5 },
  { id: 'boss', n: 'Boss beater', d: 'Beat a Saturday Boss.', t: () => S.stats.boss >= 1 },
  { id: 'q25', n: '25 quests', d: 'Finish 25 quests.', t: () => S.stats.quests >= 25 },
  { id: 'lvl5', n: 'Moon Walker', d: 'Reach Level 5.', t: () => levelInfo(S.xp).i >= 4 },
  { id: 'sess1', n: 'First session', d: 'Finish a drill session.', t: () => S.stats.sessions >= 1 },
  { id: 'sess10', n: '10 sessions', d: 'Finish 10 drill sessions.', t: () => S.stats.sessions >= 10 },
  { id: 'dummy', n: 'Dummy day', d: 'Finish a Dummy session.', t: () => S.stats.dummy >= 1 },
  { id: 'skills5', n: 'Skill builder', d: 'Check off 5 skills.', t: () => Object.keys(S.skills).length >= 5 },
  { id: 'fish1', n: 'First catch', d: 'Catch a fish in Lucky Lake.', t: () => S.stats.catches >= 1 },
  { id: 'fishS', n: 'Lake legend', d: 'Catch an S class fish.', t: () => S.stats.bestFish >= 5 },
  { id: 'tackle', n: 'Full tackle box', d: 'Catch all ' + FISH.length + ' kinds of fish.', t: () => Object.keys(S.fish).length >= FISH.length }
];
function checkBadges() {
  BADGES.forEach(b => {
    if (!S.badges[b.id] && b.t()) { S.badges[b.id] = todayKey(); toast('Badge unlocked: ' + b.n); }
  });
}

/* ---------- DOM helpers ---------- */
function h(tag, props) {
  const e = document.createElement(tag);
  if (props) {
    Object.keys(props).forEach(k => {
      const v = props[k];
      if (k === 'class') e.className = v;
      else if (k.indexOf('on') === 0) e.addEventListener(k.slice(2), v);
      else if (v === true) e.setAttribute(k, '');
      else if (v !== false && v != null) e.setAttribute(k, v);
    });
  }
  for (let i = 2; i < arguments.length; i++) {
    const kids = [].concat(arguments[i]);
    kids.forEach(k => { if (k == null || k === false) return; e.append(k.nodeType ? k : document.createTextNode(k)); });
  }
  return e;
}
function btn(label, onclick, color, extra) {
  return h('button', { class: 'btn' + (extra ? ' ' + extra : ''), 'data-c': color || 'orange', type: 'button', onclick: onclick }, label);
}
const ICONS = {
  quests: '<path d="M5 4h14v16H5z"/><path d="M9 9l2 2 4-4M9 15h6"/>',
  train: '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
  match: '<path d="M6 3v18M6 4h12l-3 4 3 4H6"/>',
  drills: '<path d="M4 12h16M7 8v8M17 8v8M4 10v4M20 10v4"/>',
  trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4v2a4 4 0 0 0 4 4M16 6h4v2a4 4 0 0 1-4 4M12 14v4M8 20h8"/>',
  dad: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  flame: '<path d="M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>'
};
function icon(name, fill) {
  const s = document.createElement('span');
  s.style.display = 'inline-flex';
  s.innerHTML = '<svg class="ic' + (fill ? ' fill' : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICONS[name] + '</svg>';
  return s.firstChild;
}

/* ---------- hero avatar ---------- */
const HERO_COLORS = [
  { n: 'Blaze', m: '#ff7a1a', d: '#b84700', l: '#ffa45c' },
  { n: 'Sky', m: '#35c8ff', d: '#0f7fae', l: '#8be0ff' },
  { n: 'Lime', m: '#7bff4f', d: '#35a014', l: '#b2ff97' },
  { n: 'Pink', m: '#ff5fa8', d: '#b82a72', l: '#ff9ccb' },
  { n: 'Violet', m: '#9b7bff', d: '#5d43c8', l: '#c3b0ff' },
  { n: 'Gold', m: '#ffd23f', d: '#b88f00', l: '#ffe58a' }
];
const GEARS = ['No gear', 'Headband', 'Flame', 'Crown', 'Egg hat', 'Bike helmet'];
function avatarSVG(hero, w) {
  const c = HERO_COLORS[hero.c] || HERO_COLORS[0];
  const g = hero.g | 0;
  let gear = '';
  if (g === 1) gear = '<rect x="17" y="6" width="30" height="6" fill="#fff"/><rect x="44" y="8" width="10" height="4" fill="#fff"/><rect x="46" y="12" width="8" height="3" fill="#fff"/>';
  if (g === 2) gear = '<path d="M20 4L24 -4L28 2L32 -8L36 2L40 -4L44 4Z" fill="#ff7a1a"/><path d="M26 4L32 -3L38 4Z" fill="#ffd23f"/>';
  if (g === 3) gear = '<path d="M18 4L18 -6L25 0L32 -8L39 0L46 -6L46 4Z" fill="#ffd23f" stroke="#b88f00" stroke-width="1.5"/>';
  if (g === 4) gear = '<ellipse cx="32" cy="0" rx="13" ry="9" fill="#fff4d6" stroke="#d9c38a" stroke-width="1.5"/><path d="M22 1l4 3 3-4 3 4 3-4 4 3" stroke="#d9c38a" stroke-width="1.5" fill="none"/>';
  if (g === 5) gear = '<path d="M15 9Q15 -8 32 -8Q49 -8 49 9Z" fill="#14183a"/><rect x="15" y="6" width="34" height="3" fill="#fff"/><rect x="29" y="-8" width="6" height="14" fill="' + c.m + '"/>';
  return '<svg viewBox="0 -10 64 94" width="' + w + '" height="' + Math.round(w * 94 / 64) + '" aria-hidden="true" focusable="false">' +
    '<rect x="18" y="58" width="12" height="22" fill="' + c.d + '"/><rect x="34" y="58" width="12" height="22" fill="' + c.d + '"/>' +
    '<rect x="14" y="28" width="36" height="32" rx="3" fill="' + c.m + '"/>' +
    '<rect x="14" y="42" width="36" height="6" fill="#fff" opacity=".9"/>' +
    '<rect x="4" y="28" width="10" height="26" rx="2" fill="' + c.m + '"/><rect x="50" y="28" width="10" height="26" rx="2" fill="' + c.m + '"/>' +
    '<rect x="4" y="50" width="10" height="6" fill="' + c.l + '"/><rect x="50" y="50" width="10" height="6" fill="' + c.l + '"/>' +
    '<rect x="18" y="2" width="28" height="26" rx="4" fill="' + c.l + '"/>' +
    '<rect x="25" y="12" width="4" height="6" rx="1" fill="#14183a"/><rect x="35" y="12" width="4" height="6" rx="1" fill="#14183a"/>' +
    '<path d="M24 21Q32 28 40 21" stroke="#14183a" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    gear + '</svg>';
}
function avatar(w, hero) {
  const s = document.createElement('span');
  s.className = 'avatar';
  s.innerHTML = avatarSVG(hero || S.hero, w);
  return s;
}

/* ---------- toasts, level up ---------- */
function toast(msg) {
  const box = document.getElementById('toasts');
  const t = h('div', { class: 'toast' }, msg);
  box.append(t);
  setTimeout(() => t.remove(), 3200);
}
function showLevelUp(i) {
  const L = LEVELS[i];
  const m = h('div', { class: 'lvl', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Level up' },
    h('div', { class: 'lvl-card' },
      h('div', { class: 'lvl-top' }, 'LEVEL UP!'),
      avatar(96),
      h('div', { class: 'lvl-name' }, 'Level ' + (i + 1) + ': ' + L.n),
      h('p', null, 'You flew higher! Keep hunting the first move.'),
      btn('Keep going', () => m.remove(), 'lime')));
  document.body.append(m);
}
function flushLevel() { if (pendingLevel != null) { const i = pendingLevel; pendingLevel = null; showLevelUp(i); } }

/* ---------- progress ---------- */
function award(n) {
  const before = levelInfo(S.xp).i;
  S.xp += n;
  const after = levelInfo(S.xp).i;
  if (after > before) pendingLevel = after;
}
function doneToday() { return S.done[todayKey()] || []; }
function isDone(id) { return doneToday().indexOf(id) >= 0; }
function completeMission(m) {
  if (isDone(m.id)) return null;
  const t = todayKey();
  S.done[t] = (S.done[t] || []).concat(m.id);
  touchStreak();
  S.stats.quests++;
  if (m.cat === 'go') S.stats.go++;
  if (m.cat === 'respect') S.stats.respect++;
  if (m.cat === 'boss') S.stats.boss++;
  let gained = m.xp, bonus = false;
  award(m.xp);
  if (!S.perfectDays[t] && doneToday().length >= dealToday().length) {
    S.perfectDays[t] = 1; S.stats.perfect++; award(20); gained += 20; bonus = true;
  }
  checkBadges(); save(); render();
  return { xp: gained, bonus: bonus };
}
function practiceXP(id, amount) {
  const t = todayKey();
  S.practiced[t] = S.practiced[t] || [];
  if (S.practiced[t].indexOf(id) >= 0) return null;
  S.practiced[t].push(id);
  touchStreak();
  const n = amount || 5;
  award(n);
  checkBadges(); save(); render();
  return { xp: n };
}

/* ---------- overlay and timers ---------- */
let timers = [];
function later(fn, ms) {
  const id = setTimeout(() => { timers = timers.filter(t => t !== id); fn(); }, ms);
  timers.push(id);
  return id;
}
function clearTimers() { timers.forEach(clearTimeout); timers = []; }
let overlayEl = null;
function openOverlay(build) {
  closeOverlay();
  const body = h('div', { class: 'ov-body' });
  overlayEl = h('div', { class: 'overlay', role: 'dialog', 'aria-modal': 'true' },
    h('div', { class: 'ov-top' }, h('button', { class: 'ov-close', type: 'button', 'aria-label': 'Close', onclick: closeOverlay }, icon('close'))),
    body);
  document.body.append(overlayEl);
  document.body.classList.add('noscroll');
  overlayEl.scrollTop = 0;
  build(body);
}
function closeOverlay() {
  clearTimers();
  releaseAwake();
  if (overlayEl) { overlayEl.remove(); overlayEl = null; }
  document.body.classList.remove('noscroll');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeOverlay(); });

function intro(body, title, text, go, label) {
  body.textContent = '';
  body.append(h('h2', null, title), h('p', { class: 'big-text' }, text), btn(label || 'Start', go, 'orange'));
}
function rate(ms) { return ms < 350 ? 'Lightning!' : ms < 500 ? 'Super quick' : ms < 700 ? 'Nice start' : 'Warming up'; }

/* ---------- mini games ---------- */
const GAMES = {};

function eggKm(ms) { return Math.max(10, Math.min(1000, Math.round((1100 - ms) / 1.1))); }
const EGG_SVG = '<svg viewBox="0 0 40 52" width="56" height="72" aria-hidden="true" focusable="false"><ellipse cx="20" cy="29" rx="16" ry="21" fill="#fff4d6" stroke="#d9c38a" stroke-width="2"/><circle cx="14" cy="22" r="2" fill="#e8d29a"/><circle cx="25" cy="34" r="2.4" fill="#e8d29a"/><circle cx="23" cy="20" r="1.5" fill="#e8d29a"/></svg>';

GAMES.whistle = function (body, done) {
  const times = [];
  let state = 'idle', t0 = 0, wt = null, round = 0;
  function start() {
    unlockAudio();
    body.textContent = '';
    const label = h('div', { class: 'round' });
    const padTxt = h('div', { class: 'pad-t' });
    const sub = h('div', { class: 'pad-s' });
    const egg = h('span', { class: 'egg' });
    egg.innerHTML = EGG_SVG;
    const pad = h('button', { class: 'pad', type: 'button' }, egg, padTxt, sub);
    body.append(label, pad);
    const snd = btn(S.mute ? 'Sound: off' : 'Sound: on', () => { S.mute = !S.mute; save(); snd.textContent = S.mute ? 'Sound: off' : 'Sound: on'; }, 'ghost');
    body.append(snd);
    function setPad(cls, t, s) { pad.className = 'pad ' + cls; padTxt.textContent = t; sub.textContent = s || ''; }
    function next(retry) {
      if (!retry) round++;
      state = 'wait';
      egg.classList.remove('fly');
      label.textContent = 'Round ' + round + ' of 3';
      setPad('wait', 'Wait for the whistle', 'Tap the second you hear it or see green');
      wt = later(() => { state = 'go'; t0 = performance.now(); setPad('go', 'GO!', 'Tap now!'); if (!S.mute) whistleSound(); }, 1200 + Math.random() * 2600);
    }
    function tap() {
      if (state === 'wait') {
        clearTimeout(wt); state = 'early';
        setPad('early', 'Too early!', 'Wait for green. Tap to try again.');
      } else if (state === 'go') {
        const ms = Math.round(performance.now() - t0);
        state = 'shown'; times.push(ms);
        egg.classList.add('fly');
        setPad('shown', ms + ' ms', 'Your egg flew ' + eggKm(ms) + ' km. ' + rate(ms));
        later(() => { if (times.length >= 3) end(); else next(false); }, 1400);
      } else if (state === 'early') {
        next(true);
      }
    }
    pad.addEventListener('pointerdown', ev => { ev.preventDefault(); tap(); });
    pad.addEventListener('keydown', ev => { if (ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); tap(); } });
    next(false);
  }
  function end() {
    const best = Math.min.apply(null, times);
    const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
    const old = S.stats.bestReact;
    let rec;
    if (old == null || best < old) { S.stats.bestReact = best; rec = old == null ? 'Your first record is ' + best + ' ms.' : 'New personal best: ' + best + ' ms!'; }
    else rec = 'Your record is ' + old + ' ms. Try to beat it.';
    const km = eggKm(best);
    if (km > (S.stats.bestKm || 0)) S.stats.bestKm = km;
    checkBadges(); save();
    done({ headline: 'Egg Launch done', lines: ['Your times: ' + times.map(t => t + ' ms').join(', '), 'Your best egg flew ' + km + ' km.', rec, 'Going first starts with a fast start.'] });
  }
  intro(body, 'Egg Launch', 'One tap and your egg rockets into space. Wait for the whistle. When you hear it and the screen turns green, tap as fast as you can. Faster tap, higher egg. Do it 3 times. Tapping early does not count, so wait for the whistle.', start);
};

GAMES.powerbar = function (body, done, opts) {
  const total = (opts && opts.breaths) || 3;
  function start() {
    body.textContent = '';
    const cnt = h('div', { class: 'orb-count' }, 'Breath 1 of ' + total);
    const orb = h('div', { class: 'orb' });
    const label = h('div', { class: 'orb-label' }, 'Get ready');
    const fill = h('div', { class: 'pfill' });
    body.append(cnt, h('div', { class: 'orb-wrap' }, orb), label, h('div', { class: 'pbar' }, fill));
    let n = 0;
    function breath() {
      n++;
      cnt.textContent = 'Breath ' + n + ' of ' + total;
      label.textContent = 'Breathe in through your nose';
      orb.style.transition = 'transform 4s ease-in-out';
      orb.style.transform = 'scale(1.7)';
      later(() => {
        label.textContent = 'Now blow it out slowly';
        orb.style.transition = 'transform 6s ease-in-out';
        orb.style.transform = 'scale(1)';
      }, 4000);
      later(() => {
        fill.style.width = Math.round(n / total * 100) + '%';
        if (n < total) breath();
        else {
          label.textContent = 'Power bar full!';
          later(() => done({ headline: 'Power bar full!', lines: ['Slow breaths tell your body it is safe. Now you are calm and ready.'] }), 900);
        }
      }, 10000);
    }
    later(breath, 600);
  }
  if (opts && opts.skipIntro) start();
  else intro(body, 'Power Bar', 'Fill your power bar with ' + total + ' slow breaths. Breathe in for 4 seconds, then out for 6. Follow the glowing ball.', start);
};

GAMES.thoughtswap = function (body, done) {
  const rounds = shuffledRand(SWAPS).slice(0, 5);
  let i = 0;
  function show() {
    body.textContent = '';
    const s = rounds[i];
    let locked = false;
    const fb = h('p', { class: 'fb', role: 'status' });
    const wrap = h('div', { class: 'choices' });
    shuffledRand([{ t: s.p, ok: true }, { t: s.x[0] }, { t: s.x[1] }]).forEach(o => {
      const b = h('button', { class: 'choice', type: 'button' }, o.t);
      b.addEventListener('click', () => {
        if (locked) return;
        if (o.ok) {
          locked = true; b.classList.add('good');
          fb.textContent = 'Boom! Swapped. That one makes you move.';
          later(() => {
            i++;
            if (i >= rounds.length) done({ headline: 'All swapped!', lines: ['You turned 5 worry thoughts into power thoughts.', 'When a worry shows up, swap it before you step on the mat.'] });
            else show();
          }, 1500);
        } else {
          b.classList.add('bad'); b.disabled = true;
          fb.textContent = 'That one waits or hides. Find the one that moves.';
        }
      });
      wrap.append(b);
    });
    body.append(h('div', { class: 'round' }, 'Swap ' + (i + 1) + ' of ' + rounds.length),
      h('div', { class: 'worry' }, h('small', null, 'Worry thought'), h('p', null, s.w)),
      h('p', { class: 'ask' }, 'Tap the power thought that swaps it.'), wrap, fb);
  }
  intro(body, 'Thought Swap', 'Worry thoughts show up before matches. Your job is to swap each one for a power thought, the kind that makes you move.', show);
};

GAMES.mindmovie = function (body, done, opts) {
  const keys = ['gym', 'practice', 'rival', 'egg', 'bike'];
  const key = (opts && opts.script) || keys[dayNum() % keys.length];
  const sc = MOVIES[key];
  function start() {
    body.textContent = '';
    let i = -1, t = null;
    const line = h('p', { class: 'movie-line', role: 'status', 'aria-live': 'polite' });
    const fill = h('div', { class: 'pfill' });
    const nextBtn = btn('Next', () => adv(), 'sky');
    body.append(h('div', { class: 'round' }, sc.title), line, h('div', { class: 'pbar' }, fill), nextBtn);
    function adv() {
      clearTimeout(t);
      i++;
      if (i >= sc.lines.length) { done({ headline: 'Movie over', lines: ['Your brain just practiced it. The real thing will feel familiar.'] }); return; }
      line.textContent = sc.lines[i];
      fill.style.width = Math.round((i + 1) / sc.lines.length * 100) + '%';
      line.classList.remove('fade'); void line.offsetWidth; line.classList.add('fade');
      nextBtn.textContent = i === sc.lines.length - 1 ? 'Finish' : 'Next';
      t = later(adv, 7000);
    }
    adv();
  }
  if (opts && opts.skipIntro) start();
  else intro(body, 'Mind Movie: ' + sc.title, 'Get comfy. Read each line and picture it like a movie, in full color. Lines change on their own, or tap Next.', start);
};

GAMES.respawn = function (body, done) {
  const scenes = shuffledRand(RESPAWN_SCENES).slice(0, 3);
  const times = [];
  let r = 0;
  function round() {
    body.textContent = '';
    const stepWrap = h('div', { class: 'steps' });
    body.append(h('div', { class: 'round' }, 'Round ' + (r + 1) + ' of 3'),
      h('div', { class: 'worry' }, h('small', null, 'Uh oh'), h('p', null, scenes[r])), stepWrap);
    const steps = [['Shake it off', 'sky'], ['NEXT POINT!', 'orange'], ['GO FIRST!', 'lime']];
    const t0 = performance.now();
    let k = 0;
    function put() {
      stepWrap.textContent = '';
      stepWrap.append(h('div', { class: 'stepno' }, 'Step ' + (k + 1) + ' of 3'),
        btn(steps[k][0], () => { k++; if (k < steps.length) put(); else fin(); }, steps[k][1], 'xl'));
    }
    function fin() {
      const s = (performance.now() - t0) / 1000;
      times.push(s);
      stepWrap.textContent = '';
      stepWrap.append(h('p', { class: 'bigtime' }, 'Respawned in ' + s.toFixed(1) + ' seconds'),
        h('p', { class: 'fb' }, s < 5 ? 'Fast! Mistakes do not stick to you.' : 'Good. Try to get quicker next round.'));
      later(() => { r++; if (r >= 3) end(); else round(); }, 1700);
    }
    put();
  }
  function end() {
    const best = Math.min.apply(null, times);
    const old = S.stats.bestRespawn;
    let rec;
    if (old == null || best < old) { S.stats.bestRespawn = best; rec = 'New best respawn: ' + best.toFixed(1) + ' seconds!'; }
    else rec = 'Your best is ' + old.toFixed(1) + ' seconds.';
    checkBadges(); save();
    done({ headline: 'Respawn master', lines: ['Everybody has bad moments. Fast bounce-backs win matches.', rec] });
  }
  intro(body, 'Respawn', 'Something goes wrong. Tap the 3 steps as fast as you can: shake it off, say NEXT POINT, then GO FIRST. Read the problem, then race.', round);
};

function shoutUI(host, onDone, label) {
  host.textContent = '';
  let n = 0;
  const count = h('div', { class: 'shout-count' }, 'Say it out loud, then tap. 0 of 3');
  const big = h('button', { class: 'shout', type: 'button' }, S.mantra);
  big.addEventListener('click', () => {
    n++;
    count.textContent = n >= 3 ? 'Boom. That is your mantra.' : 'Say it out loud, then tap. ' + n + ' of 3';
    if (n >= 3) { big.disabled = true; later(onDone, 700); }
  });
  host.append(h('div', { class: 'round' }, label || 'Your mantra'), big, count);
}
GAMES.mantra = function (body, done) {
  function pick() {
    body.textContent = '';
    const chips = h('div', { class: 'chips' });
    MANTRAS.forEach(m => {
      const b = h('button', { class: 'chip-btn' + (S.mantra === m ? ' on' : ''), type: 'button' }, m);
      b.addEventListener('click', () => { S.mantra = m; save(); shout(); });
      chips.append(b);
    });
    const inp = h('input', { id: 'mantra-input', type: 'text', maxlength: '28', placeholder: 'Or make up your own', autocomplete: 'off', 'aria-label': 'Your own mantra' });
    const row = h('div', { class: 'row' }, inp, btn('Use it', () => {
      const v = inp.value.trim();
      if (v) { S.mantra = v.slice(0, 28); save(); shout(); }
    }, 'lime'));
    body.append(h('h2', null, 'Pick your power words'),
      h('p', { class: 'big-text' }, 'Choose one, or write your own. It becomes your mantra.'), chips, row);
  }
  function shout() {
    shoutUI(body, () => done({ headline: 'Mantra locked in', lines: ['Say it in your head right before the whistle: ' + S.mantra] }));
  }
  pick();
};

GAMES.matchday = function (body, done) {
  const dots = h('div', { class: 'dots' });
  const stage = h('div', { class: 'stage' });
  const defs = [
    function (b, n) { GAMES.powerbar(b, n, { breaths: 3, skipIntro: true }); },
    function (b, n) {
      intro(b, 'Shake it out', 'Shake your arms and legs for 10 seconds. Loose and goofy. Get the wiggles out.', () => {
        let c = 10;
        const num = h('div', { class: 'countnum' }, String(c));
        b.textContent = '';
        b.append(h('div', { class: 'round' }, 'Shake!'), num);
        (function tick() { later(() => { c--; if (c <= 0) n(); else { num.textContent = String(c); tick(); } }, 1000); })();
      }, 'Start the shake');
    },
    function (b, n) { GAMES.mindmovie(b, n, { script: 'short', skipIntro: true }); },
    function (b, n) { shoutUI(b, n, 'Your mantra'); },
    function (b, n) {
      b.textContent = '';
      b.append(h('div', { class: 'round' }, 'Last step'), h('p', { class: 'big-text' }, 'Big smile. Tall chin. When you step on the mat, you move first.'),
        btn('GO FIRST!', n, 'orange', 'xl'));
    }
  ];
  function run(k) {
    dots.textContent = '';
    defs.forEach((_, j) => dots.append(h('span', { class: 'dot' + (j < k ? ' past' : j === k ? ' on' : '') })));
    stage.textContent = '';
    defs[k](stage, () => {
      if (k + 1 < defs.length) run(k + 1);
      else done({ headline: 'Loadout locked', lines: ['Breathing, shaking, mind movie, mantra, go. You are ready to hunt the first move.'] });
    });
  }
  intro(body, 'Match Day Loadout', 'Five quick steps, about two minutes. Do them before every match, like a loadout in a video game.', () => {
    body.textContent = '';
    body.append(dots, stage);
    run(0);
  }, 'Load up');
};


/* Lucky Lake: answer a wrestling-mindset question, then cast. Quick hooks and good answers bring rarer fish. */
const FISH_SVG = (color, glow) => '<svg viewBox="0 0 120 70" width="150" height="88" aria-hidden="true" focusable="false"' + (glow ? ' class="glow"' : '') + '><path d="M8 35 L30 14 L30 56 Z" fill="' + color + '" opacity=".75"/><ellipse cx="68" cy="35" rx="42" ry="24" fill="' + color + '" stroke="#14183a" stroke-width="3"/><path d="M58 12 Q70 2 82 12" fill="none" stroke="#14183a" stroke-width="3" stroke-linecap="round"/><circle cx="88" cy="29" r="5" fill="#fff" stroke="#14183a" stroke-width="2"/><circle cx="89" cy="29" r="2" fill="#14183a"/><path d="M98 42 Q104 46 100 50" fill="none" stroke="#14183a" stroke-width="2.5" stroke-linecap="round"/></svg>';
const LAKE_SVG = '<svg viewBox="0 0 300 120" width="100%" height="120" aria-hidden="true" focusable="false"><rect width="300" height="120" rx="16" fill="#0f7fae"/><path d="M0 40 Q37 28 75 40 T150 40 T225 40 T300 40 V120 H0Z" fill="#35c8ff" opacity=".55"/><path d="M0 70 Q37 58 75 70 T150 70 T225 70 T300 70 V120 H0Z" fill="#0f7fae" opacity=".7"/></svg>';
function classOf(k) { return FISH_CLASSES.find(c => c.k === k); }
function classIdx(k) { return FISH_CLASSES.findIndex(c => c.k === k); }
function pickFish(luck) {
  const ws = FISH_CLASSES.map((c, i) => c.w * (1 + luck * 0.35 * i));
  let r = Math.random() * ws.reduce((a, b) => a + b, 0), idx = 0;
  while (idx < ws.length - 1 && r >= ws[idx]) { r -= ws[idx]; idx++; }
  const pool = FISH.filter(f => f.c === FISH_CLASSES[idx].k);
  return pool[Math.floor(Math.random() * pool.length)];
}
function pickQuestions(n) {
  const seen = S.fishSeen || [];
  const all = FISH_QS.map((_, i) => i);
  const fresh = shuffledRand(all.filter(i => seen.indexOf(i) < 0));
  const stale = shuffledRand(all.filter(i => seen.indexOf(i) >= 0));
  const picks = fresh.concat(stale).slice(0, n);
  S.fishSeen = seen.concat(picks).slice(-Math.min(FISH_QS.length - n, 60));
  return picks.map(i => FISH_QS[i]);
}
function sfx(freq, ms) { if (!S.mute) beep(freq, ms); }

GAMES.fishing = function (body, done) {
  const rounds = pickQuestions(8);
  let i = 0, streak = 0, firstTry = 0, score = 0, best = -1;
  const caught = [];
  function question() {
    body.textContent = '';
    const q = rounds[i];
    let locked = false, missed = false;
    const fb = h('p', { class: 'fb', role: 'status' });
    const wrap = h('div', { class: 'choices' });
    shuffledRand([{ t: q.p, ok: true }, { t: q.x[0] }, { t: q.x[1] }]).forEach(o => {
      const b = h('button', { class: 'choice', type: 'button' }, o.t);
      b.addEventListener('click', () => {
        if (locked) return;
        if (o.ok) {
          locked = true; b.classList.add('good');
          if (!missed) { firstTry++; streak++; } else streak = 0;
          fb.textContent = q.why;
          sfx(660, 90);
          later(() => cast(!missed), 1700);
        } else {
          missed = true; b.classList.add('bad'); b.disabled = true;
          fb.textContent = 'Not that one. Think about moving first, staying calm, and being a good sport.';
        }
      });
      wrap.append(b);
    });
    body.append(h('div', { class: 'round' }, 'Cast ' + (i + 1) + ' of ' + rounds.length + ' \u00b7 Score ' + score),
      h('p', { class: 'ask' }, 'Pick the best answer to earn a cast.'),
      h('div', { class: 'worry fishq' }, h('small', null, 'Scenario'), h('p', null, q.q)), wrap, fb);
  }
  function cast(clean) {
    body.textContent = '';
    const lake = h('div', { class: 'lake' });
    lake.innerHTML = LAKE_SVG;
    const bob = h('div', { class: 'bobber' });
    lake.append(bob);
    const status = h('div', { class: 'cast-s', role: 'status' }, 'Line is out. Wait for the splash...');
    const slot = h('div');
    body.append(h('div', { class: 'round' }, 'Cast ' + (i + 1) + ' of ' + rounds.length), lake, status, slot);
    let state = 'wait', t0 = 0, auto = null;
    const hook = btn('Wait for it...', () => {
      if (state === 'wait') {
        status.textContent = 'Too early! Wait for the splash.';
        hook.disabled = true;
        later(() => { hook.disabled = false; status.textContent = 'Line is out. Wait for the splash...'; }, 700);
        return;
      }
      if (state !== 'bite') return;
      state = 'caught';
      if (auto) clearTimeout(auto);
      reel(Math.round(performance.now() - t0), clean);
    }, 'sky', 'xl');
    slot.append(hook);
    later(() => {
      state = 'bite'; t0 = performance.now();
      lake.classList.add('bite'); bob.classList.add('dip');
      status.textContent = 'SPLASH! Hook it now!';
      hook.textContent = 'HOOK IT!';
      hook.setAttribute('data-c', 'orange');
      sfx(880, 120);
      auto = later(() => { if (state === 'bite') { state = 'caught'; reel(3000, clean); } }, 3000);
    }, 1000 + Math.random() * 1400);
  }
  function reel(ms, clean) {
    const luck = (clean ? 1 : 0) + (ms < 500 ? 2 : ms < 800 ? 1 : 0) + (streak >= 3 ? 1 : 0);
    const f = pickFish(luck), c = classOf(f.c), ci = classIdx(f.c);
    const isNew = !S.fish[f.id];
    S.fish[f.id] = (S.fish[f.id] || 0) + 1;
    S.stats.catches++;
    if (ci > S.stats.bestFish) S.stats.bestFish = ci;
    if (ci > best) best = ci;
    score += c.value;
    caught.push(f);
    checkBadges(); save();
    [440, 550, 660, 880, 990, 1320].slice(0, ci + 1).forEach((fr, k) => later(() => sfx(fr, 110), k * 110));
    body.textContent = '';
    const card = h('div', { class: 'catch', style: 'border-color:' + c.color + ';--cc:' + c.color });
    const img = h('div', { class: 'fish-img' });
    img.innerHTML = FISH_SVG(c.color, ci >= 4);
    card.append(h('div', { class: 'cls', style: 'background:' + c.color }, c.k),
      img, h('h2', null, f.n),
      h('p', { class: 'cls-n' }, c.name + (f.c === 'S' ? ' \u00b7 LEGENDARY!' : '') + ' \u00b7 +' + c.value + ' points'));
    if (isNew) card.append(h('p', { class: 'newtag' }, 'NEW for your tackle box!'));
    const tips = [];
    if (clean) tips.push('great answer'); if (ms < 500) tips.push('lightning hook'); else if (ms < 800) tips.push('quick hook');
    body.append(h('div', { class: 'round' }, 'Cast ' + (i + 1) + ' of ' + rounds.length + ' \u00b7 Score ' + score),
      card, h('p', { class: 'hint' }, ms >= 3000 ? 'Hook faster next time for better luck.' : (tips.length ? 'Luck boost: ' + tips.join(', ') + '.' : 'Answer right the first time and hook fast for more luck.')));
    body.append(btn(i + 1 >= rounds.length ? 'See my haul' : 'Next question', () => {
      i++;
      if (i >= rounds.length) finish(); else question();
    }, 'orange'));
  }
  function finish() {
    const counts = FISH_CLASSES.map(c => caught.filter(f => f.c === c.k).length);
    const top = best >= 0 ? FISH_CLASSES[best].name : '';
    done({ headline: 'Haul: ' + score + ' points',
      lines: ['You caught ' + caught.length + ' fish. Best catch: ' + top + '.',
        FISH_CLASSES.map((c, k) => counts[k] ? counts[k] + ' ' + c.k : '').filter(Boolean).join('  \u00b7  '),
        firstTry + ' of ' + rounds.length + ' right on the first try. Check your tackle box in Trophies.'] });
  }
  intro(body, 'Lucky Lake', 'Answer a wrestling question. A good answer lets you cast. When you hear the splash, tap fast to hook a fish. Quick hands and smart answers catch rarer fish, from F class all the way up to S class.', question, 'Start fishing');
};

/* ---------- running games and finish screen ---------- */
function runGame(body, id, mission) {
  clearTimers();
  GAMES[id](body, summary => {
    if (id === 'matchday') { S.stats.loadouts++; checkBadges(); }
    const res = mission ? completeMission(mission) : practiceXP(id, id === 'matchday' ? 25 : 5);
    finishScreen(body, summary, res, () => runGame(body, id, mission));
    flushLevel();
  });
}
function finishScreen(body, summary, res, again) {
  body.textContent = '';
  body.append(h('div', { class: 'burst' }, avatar(80)), h('h2', null, summary.headline || 'Nice work!'));
  (summary.lines || []).forEach(l => body.append(h('p', { class: 'big-text' }, l)));
  if (res && res.xp) body.append(h('div', { class: 'xp-pop' }, '+' + res.xp + ' XP'));
  if (res && res.bonus) body.append(h('p', { class: 'bonus' }, 'Perfect Day bonus included (+20)'));
  if (!res) body.append(h('p', { class: 'hint' }, 'XP for this one is already counted today. Practice still makes you faster.'));
  if (again) body.append(btn('Play again', again, 'sky'));
  body.append(btn('Back', closeOverlay, 'ghost'));
}

/* ---------- screens ---------- */
function catName(c) { return CATS[c] ? CATS[c].name : c; }
function dateLabel() { return new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' }); }

function openMission(m) {
  openOverlay(body => {
    const done = isDone(m.id);
    body.append(h('span', { class: 'chip', 'data-cat': m.cat }, catName(m.cat)),
      h('h2', { style: 'margin-top:8px' }, m.title),
      h('p', { class: 'big-text' }, m.text),
      h('p', { class: 'xp-line' }, '+' + m.xp + ' XP'));
    if (m.type === 'done') {
      if (done) body.append(h('p', { class: 'doneline' }, 'Done today. Nice work.'));
      else body.append(btn('I did it!', () => {
        const res = completeMission(m);
        finishScreen(body, { headline: 'Quest complete!', lines: [m.title] }, res, null);
        flushLevel();
      }, 'lime'));
      body.append(btn(done ? 'Back' : 'Not yet', closeOverlay, 'ghost'));
    } else {
      body.append(btn(done ? 'Play again' : 'Start', () => runGame(body, m.type, m), 'orange'), btn('Back', closeOverlay, 'ghost'));
    }
  });
}

function questCard(m) {
  const done = isDone(m.id);
  return h('button', { class: 'card' + (done ? ' done' : '') + (m.cat === 'boss' ? ' boss' : ''), 'data-cat': m.cat, type: 'button', onclick: () => openMission(m) },
    h('div', { class: 'card-main' }, h('span', { class: 'chip' }, catName(m.cat)), h('div', { class: 'card-title' }, m.title)),
    done ? h('span', { class: 'tick' }, icon('check')) : h('span', { class: 'xp-badge' }, '+' + m.xp));
}

function viewQuests() {
  const list = dealToday();
  const n = doneToday().length;
  const wrap = h('section', { class: 'view' },
    h('div', { class: 'view-head' }, h('h1', null, "Today's quests"),
      h('p', { class: 'sub' }, dateLabel() + ' \u00b7 ' + Math.min(n, list.length) + ' of ' + list.length + ' done')));
  list.forEach(m => wrap.append(questCard(m)));
  if (n >= list.length) wrap.append(h('div', { class: 'perfect' }, h('strong', null, 'Perfect day!'), h('p', null, 'Every quest done. New quests drop tomorrow.')));
  else wrap.append(h('p', { class: 'hint' }, 'Finish all ' + list.length + ' for a Perfect Day bonus (+20 XP).'));
  return wrap;
}

const TRAIN = [
  { id: 'whistle', cat: 'go', t: 'Egg Launch', d: 'One tap sends your egg into space. Faster tap, higher egg.' },
  { id: 'powerbar', cat: 'pow', t: 'Power Bar', d: 'Three slow breaths to calm down and power up.' },
  { id: 'thoughtswap', cat: 'brain', t: 'Thought Swap', d: 'Turn worry thoughts into power thoughts.' },
  { id: 'mindmovie', cat: 'brain', t: 'Mind Movie', d: 'Picture yourself moving first.' },
  { id: 'respawn', cat: 'reset', t: 'Respawn', d: 'Bounce back from a bad moment, fast.' },
  { id: 'mantra', cat: 'respect', t: 'Mantra Forge', d: 'Pick or write your power words.' },
  { id: 'fishing', cat: 'brain', t: 'Lucky Lake', d: 'Answer wrestling questions, then fish. Rare fish for quick hands.' }
];
function viewTrain() {
  const wrap = h('section', { class: 'view' },
    h('div', { class: 'view-head' }, h('h1', null, 'Game room'),
      h('p', { class: 'sub' }, 'Play any game, any time. You earn +5 XP the first time you play each one today.')));
  TRAIN.forEach(g => {
    wrap.append(h('button', { class: 'card', 'data-cat': g.cat, type: 'button', onclick: () => openOverlay(body => runGame(body, g.id, null)) },
      h('div', { class: 'card-main' }, h('div', { class: 'card-title' }, g.t), h('p', { class: 'sub', style: 'margin:2px 0 0' }, g.d))));
  });
  return wrap;
}

function viewMatch() {
  return h('section', { class: 'view' },
    h('div', { class: 'view-head' }, h('h1', null, 'Match day')),
    h('div', { class: 'feature' }, h('h2', null, 'Loadout'), h('p', null, 'Five quick steps before every match. About two minutes. Do it in the car or by the mat.'),
      btn('Start my loadout', () => openOverlay(body => runGame(body, 'matchday', null)), 'orange')),
    h('div', { class: 'mantra-box' }, h('small', null, 'My mantra'), h('p', null, S.mantra),
      btn('Change it', () => openOverlay(body => runGame(body, 'mantra', null)), 'ghost')),
    h('div', { class: 'panel' }, h('h3', null, 'Before the whistle'),
      h('ul', null, h('li', null, 'Breathe slow. Nerves mean you care.'), h('li', null, 'Say your mantra in your head.'),
        h('li', null, 'Your only job: move first.'), h('li', null, 'Mess up? Say NEXT and go again.'))));
}

function viewTrophies() {
  const st = S.stats;
  const stat = (v, l) => h('div', { class: 'stat' }, h('b', null, String(v)), h('span', null, l));
  const wrap = h('section', { class: 'view' }, h('div', { class: 'view-head' }, h('h1', null, 'Trophies')),
    h('div', { class: 'stats' },
      stat(st.quests, 'Quests done'), stat(S.bestStreak, 'Best streak (days)'),
      stat(st.bestReact != null ? st.bestReact + ' ms' : '-', 'Fastest tap'),
      stat(st.bestKm ? st.bestKm + ' km' : '-', 'Highest egg'),
      stat(st.bestRespawn != null ? st.bestRespawn.toFixed(1) + ' s' : '-', 'Best respawn'),
      stat(st.perfect, 'Perfect days'), stat(st.loadouts, 'Loadouts done'),
      stat(st.sessions, 'Drill sessions'), stat(Object.keys(S.skills).length + ' / ' + SKILL_CHECKS.length, 'Skills checked'),
      stat(st.catches, 'Fish caught'), stat(st.bestFish >= 0 ? FISH_CLASSES[st.bestFish].k + ' class' : '-', 'Best catch'),
      stat(Object.keys(S.badges).length + ' / ' + BADGES.length, 'Badges')));
  const grid = h('div', { class: 'badges' });
  BADGES.forEach(b => {
    const got = !!S.badges[b.id];
    grid.append(h('div', { class: 'badge' + (got ? '' : ' locked') }, icon(got ? 'trophy' : 'lock'), h('b', null, b.n), h('span', null, b.d)));
  });
  wrap.append(grid);
  wrap.append(h('div', { class: 'view-head', style: 'margin-top:22px' }, h('h1', null, 'Tackle box'),
    h('p', { class: 'sub' }, Object.keys(S.fish).length + ' of ' + FISH.length + ' kinds caught')));
  const box = h('div', { class: 'tackle' });
  FISH.forEach(f => {
    const c = classOf(f.c), n = S.fish[f.id] || 0;
    const tile = h('div', { class: 'tile' + (n ? '' : ' locked'), style: n ? 'border-color:' + c.color : '' },
      h('span', { class: 'cls sm', style: 'background:' + (n ? c.color : '#3b4690') }, f.c),
      h('b', null, n ? f.n : '???'), h('span', { class: 'cnt' }, n ? 'x' + n : c.name));
    box.append(tile);
  });
  wrap.append(box);
  return wrap;
}

let resetArmed = false;
function viewDad() {
  const wrap = h('section', { class: 'view dad' }, h('div', { class: 'view-head' }, h('h1', null, 'For Dad')));
  const panel = (title, kids) => h('div', { class: 'panel' }, h('h3', null, title), kids);
  wrap.append(
    panel('How it works', [
      h('p', null, 'Four quests a day, new every day. Go First is always one of them, and the other three rotate through breathing, self-talk, bouncing back, respect and everyday life. Saturday adds a Boss quest.'),
      h('p', null, 'Some quests are games in the app. Others happen at practice or at home, and he taps "I did it" when he has done them. The lists are long, so quests will not repeat for weeks.')]),
    panel('What to say', h('ul', null,
      h('li', null, 'Praise the first move, not the score: "You started the round. That is the hard part."'),
      h('li', null, 'After a loss, ask: "What was your first move? Nice. Now respawn."'),
      h('li', null, 'Skip "Why didn\'t you attack?" and "Don\'t be nervous." Both add pressure.'))),
    panel('Before a match', h('p', null, 'Run the Match Day Loadout in the car or at the gym. Then let him do his goofy play warm-up. That loose, playful energy is the one you want on the mat.')),
    panel('Good to know', h('p', null, 'Play-fight quests should stay gentle and supervised. Check with his coach before trying new drills at practice. Progress saves in this browser on this device.')),
    btn('Change hero or name', () => openOverlay(body => heroEditor(body, { name: S.name, hero: S.hero }, (n, hero) => { S.name = n; S.hero = hero; save(); closeOverlay(); render(); }, 'Save')), 'sky'),
    btn(resetArmed ? 'Tap again to erase everything' : 'Reset all progress', () => {
      if (!resetArmed) { resetArmed = true; render(); later(() => { resetArmed = false; render(); }, 5000); return; }
      resetArmed = false; S = defaults(); save(); view = 'quests'; render();
    }, resetArmed ? 'red' : 'ghost'));
  return wrap;
}

function heroEditor(host, init, onSave, label) {
  let name = init.name || '';
  const hero = { c: init.hero.c, g: init.hero.g };
  host.textContent = '';
  const previewBox = h('div', { class: 'preview' });
  const nameInput = h('input', { id: 'hero-name', type: 'text', maxlength: '16', placeholder: 'Your name', autocomplete: 'off', 'aria-label': 'Your name' });
  nameInput.value = name;
  nameInput.addEventListener('input', () => { name = nameInput.value; draftName = name; });
  const swatchRow = h('div', { class: 'swatches' });
  const gearRow = h('div', { class: 'chips' });
  const err = h('p', { class: 'err', role: 'alert' });
  function paint() {
    previewBox.textContent = '';
    previewBox.append(avatar(120, hero));
    swatchRow.textContent = '';
    HERO_COLORS.forEach((c, i) => swatchRow.append(h('button', {
      class: 'swatch', type: 'button', 'aria-label': c.n, 'aria-pressed': String(hero.c === i), style: 'background:' + c.m,
      onclick: () => { hero.c = i; paint(); }
    })));
    gearRow.textContent = '';
    GEARS.forEach((g, i) => gearRow.append(h('button', {
      class: 'chip-btn' + (hero.g === i ? ' on' : ''), type: 'button', onclick: () => { hero.g = i; paint(); }
    }, g)));
  }
  paint();
  host.append(h('div', { class: 'builder' },
    h('h1', null, label === 'Start my quest' ? 'Build your wrestler' : 'Your wrestler'),
    previewBox,
    h('label', { class: 'field-label', for: 'hero-name' }, 'Name'), nameInput,
    h('span', { class: 'field-label' }, 'Color'), swatchRow,
    h('span', { class: 'field-label' }, 'Gear'), gearRow, err,
    btn(label, () => {
      const n = name.trim().slice(0, 16);
      if (!n) { err.textContent = 'Type your name first.'; nameInput.focus(); return; }
      onSave(n, { c: hero.c, g: hero.g });
    }, 'orange')));
}

function hud() {
  const L = levelInfo(S.xp);
  const pct = L.need ? Math.round(L.cur / L.need * 100) : 100;
  const st = liveStreak();
  return h('header', { class: 'hud' }, avatar(34),
    h('div', { class: 'hud-mid' },
      h('div', { class: 'hud-name' }, S.name),
      h('div', { class: 'hud-rank' }, 'Level ' + (L.i + 1) + ' \u00b7 ' + L.name),
      h('div', { class: 'xpbar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(pct), 'aria-label': 'XP to next level' }, h('div', { class: 'xpfill', style: 'width:' + pct + '%' })),
      h('div', { class: 'xptxt' }, L.need ? L.cur + ' / ' + L.need + ' XP to ' + L.nextName : 'Top rank')),
    h('div', { class: 'streak', title: 'Day streak' }, icon('flame', true), String(st), h('small', null, st === 1 ? 'day' : 'days')));
}

const TABS = [['quests', 'Quests', 'quests'], ['train', 'Games', 'train'], ['drills', 'Drills', 'drills'], ['match', 'Match day', 'match'], ['trophies', 'Trophies', 'trophy'], ['dad', 'Dad', 'dad']];
function nav() {
  return h('nav', { class: 'tabs', 'aria-label': 'Main' }, h('div', { class: 'tabs-in' },
    TABS.map(t => h('button', {
      class: 'tab', type: 'button', 'aria-current': view === t[0] ? 'page' : null,
      onclick: () => { view = t[0]; render(); window.scrollTo(0, 0); }
    }, icon(t[2], t[2] === 'train'), t[1]))));
}

function render() {
  const app = document.getElementById('app');
  const y = window.scrollY;
  app.textContent = '';
  if (!S.name) {
    const host = h('div');
    heroEditor(host, { name: draftName, hero: S.hero }, (n, hero) => { S.name = n; S.hero = hero; draftName = ''; save(); render(); }, 'Start my quest');
    app.append(host);
    return;
  }
  const v = view === 'train' ? viewTrain() : view === 'drills' ? viewDrills() : view === 'match' ? viewMatch() : view === 'trophies' ? viewTrophies() : view === 'dad' ? viewDad() : viewQuests();
  app.append(hud(), h('main', null, v), nav());
  window.scrollTo(0, y);
}

/* ---------- drills: audio, timers, session runner, signal caller ---------- */
let actx = null;
function unlockAudio() {
  try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) { /* no audio */ }
}
function beep(freq, ms) {
  try {
    if (!actx) return;
    const o = actx.createOscillator(), g = actx.createGain();
    o.frequency.value = freq || 880; g.gain.value = 0.12;
    o.connect(g); g.connect(actx.destination);
    o.start(); o.stop(actx.currentTime + (ms || 150) / 1000);
  } catch (e) { /* ignore */ }
}
function whistleSound() {
  try {
    if (!actx) return;
    const t = actx.currentTime;
    const o = actx.createOscillator(), lfo = actx.createOscillator(), depth = actx.createGain(), g = actx.createGain();
    o.type = 'sine'; o.frequency.value = 2700;
    lfo.frequency.value = 38; depth.gain.value = 140;
    lfo.connect(depth); depth.connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    o.connect(g); g.connect(actx.destination);
    o.start(t); lfo.start(t); o.stop(t + 0.5); lfo.stop(t + 0.5);
  } catch (e) { /* ignore */ }
}
let wake = null;
function keepAwake() { try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(w => { wake = w; }).catch(() => {}); } catch (e) { /* ignore */ } }
function releaseAwake() { try { if (wake) { wake.release(); wake = null; } } catch (e) { /* ignore */ } }
function fmt(s) { return Math.floor(s / 60) + ':' + pad(s % 60); }
function countdown(secs, onTick, onEnd) {
  const end = performance.now() + secs * 1000;
  let last = -1;
  (function loop() {
    const rem = Math.max(0, Math.ceil((end - performance.now()) / 1000));
    if (rem !== last) { last = rem; onTick(rem); }
    if (rem <= 0) { onEnd(); return; }
    later(loop, 200);
  })();
}

function expandSteps(ses) {
  const out = [];
  ses.steps.forEach(s => {
    if (s.sides) {
      out.push(Object.assign({}, s, { sides: false, t: s.t + ' (first side)' }));
      out.push(Object.assign({}, s, { sides: false, t: s.t + ' (other side)' }));
    } else out.push(s);
  });
  out.push({ t: 'Finish strong', kind: 'finish' });
  return out;
}

function runSession(body, id) {
  clearTimers();
  const ses = SESSIONS.find(s => s.id === id);
  const steps = expandSteps(ses);
  let i = 0;
  keepAwake();

  function next() { clearTimers(); i++; show(); }
  function skipBtn() { return btn('Skip this step', next, 'ghost'); }
  function show() {
    body.textContent = '';
    if (i >= steps.length) return;
    const st = steps[i];
    body.append(h('div', { class: 'round' }, ses.title + ' \u00b7 step ' + (i + 1) + ' of ' + steps.length), h('h2', null, st.t));
    if (st.say) body.append(h('p', { class: 'big-text' }, st.say));
    if (st.cue) body.append(h('span', { class: 'chip', 'data-cat': 'go' }, 'Cue: ' + st.cue));
    const k = { timer: kTimer, intervals: kIntervals, circuit: kCircuit, reps: kReps, signal: kSignal, finish: kFinish }[st.kind] || kNote;
    k(st);
  }
  function kTimer(st) {
    const num = h('div', { class: 'countnum' }, fmt(st.secs));
    const slot = h('div');
    body.append(num, slot, skipBtn());
    slot.append(btn('Start', () => {
      unlockAudio(); slot.textContent = ''; beep(660, 120);
      countdown(st.secs, r => { num.textContent = fmt(r); }, () => { beep(990, 300); num.textContent = 'Done'; slot.append(btn('Next', next, 'lime')); });
    }, 'orange'));
  }
  function kIntervals(st) {
    const label = h('div', { class: 'round' });
    const num = h('div', { class: 'countnum' }, String(st.work));
    const slot = h('div');
    body.append(label, num, slot, skipBtn());
    slot.append(btn('Start', () => { unlockAudio(); slot.textContent = ''; phase(1, true); }, 'orange'));
    function phase(r, work) {
      label.textContent = (work ? 'GO' : 'Rest') + ' \u00b7 round ' + r + ' of ' + st.rounds;
      label.className = 'round ' + (work ? 'workl' : 'restl');
      beep(work ? 990 : 550, 200);
      countdown(work ? st.work : st.rest, s => { num.textContent = String(s); }, () => {
        if (work) { if (r >= st.rounds) fin(); else phase(r, false); } else phase(r + 1, true);
      });
    }
    function fin() { beep(990, 400); num.textContent = 'Done'; label.className = 'round'; label.textContent = 'Nice work'; slot.append(btn('Next', next, 'lime')); }
  }
  function kCircuit(st) {
    const n = st.items.length, total = n * st.rounds;
    const label = h('div', { class: 'round' });
    const name = h('h2', { class: 'ex-name' });
    const cue = h('p', { class: 'big-text' });
    const num = h('div', { class: 'countnum' }, String(st.work));
    const slot = h('div');
    body.append(label, name, cue, num, slot, skipBtn());
    slot.append(btn('Start', () => { unlockAudio(); slot.textContent = ''; phase(0, true); }, 'orange'));
    function phase(k, work) {
      const item = st.items[k % n];
      label.className = 'round ' + (work ? 'workl' : 'restl');
      label.textContent = (work ? 'GO' : 'Rest') + ' \u00b7 round ' + (Math.floor(k / n) + 1) + ' of ' + st.rounds + ' \u00b7 move ' + ((k % n) + 1) + ' of ' + n;
      if (work) { name.textContent = item.n; cue.textContent = item.cue; }
      else { const nx = st.items[(k + 1) % n]; name.textContent = 'Rest'; cue.textContent = 'Next up: ' + nx.n; }
      beep(work ? 990 : 550, 200);
      countdown(work ? st.work : st.rest, s => { num.textContent = String(s); }, () => {
        if (work) { if (k + 1 >= total) fin(); else phase(k, false); } else phase(k + 1, true);
      });
    }
    function fin() { beep(990, 400); name.textContent = 'Circuit done'; cue.textContent = 'Great form. Shake it out.'; num.textContent = ''; label.className = 'round'; slot.append(btn('Next', next, 'lime')); }
  }
  function kReps(st) {
    const sets = st.sets || 1;
    let set = 1, n = 0, wait = false;
    const info = h('div', { class: 'round' });
    const slot = h('div');
    const big = btn('Got one!', () => {
      if (wait) return;
      unlockAudio(); beep(740, 80); n++;
      if (n >= st.count) {
        if (set >= sets) { big.remove(); info.textContent = 'All done'; slot.append(btn('Next', next, 'lime')); }
        else { set++; n = 0; wait = true; info.textContent = 'Set done. Shake it out.'; later(() => { wait = false; paint(); }, 2500); }
      } else paint();
    }, 'orange', 'xl');
    function paint() { info.textContent = (sets > 1 ? 'Set ' + set + ' of ' + sets + ' \u00b7 ' : '') + 'Rep ' + (n + 1) + ' of ' + st.count; }
    paint();
    body.append(info, big, slot, skipBtn());
  }
  function kSignal() {
    const host = h('div');
    body.append(host, skipBtn());
    signalCaller(host, next);
  }
  function kNote() { body.append(btn('Done', next, 'lime')); }
  function kFinish() {
    body.append(h('div', { class: 'mantra-box' }, h('small', null, 'My mantra'), h('p', null, S.mantra)),
      h('p', { class: 'big-text' }, 'Say it out loud once. Then tell Dad: what went well today, and what do you want to work on next time?'),
      btn('Finish session', end, 'lime'));
  }
  function end() {
    releaseAwake();
    const res = practiceXP('session-' + id, 20);
    if (res) { S.stats.sessions++; if (id === 'dummy' || id === 'dummy2') S.stats.dummy++; checkBadges(); save(); render(); }
    finishScreen(body, { headline: 'Session complete!', lines: [ses.title + ' is done. Hips down, and hunt the first move.'] }, res, null);
    flushLevel();
  }
  show();
}

function signalCaller(host, done) {
  function chooser() {
    host.textContent = '';
    host.append(h('h2', null, 'Signal Caller'),
      h('p', { class: 'big-text' }, 'Dad is the partner. The screen shows the signal for Dad to give. He answers with the matching move. Slow and cooperative, finishing on his knees.'),
      h('p', { class: 'hint' }, 'The signal and answer pairs come from your guide. Check them against his coach or the video. 4 rounds: 15 seconds of signals, 20 seconds of rest.'),
      btn('Level 3: set order', () => run(3), 'sky'),
      btn('Level 4: random order', () => run(4), 'orange'),
      btn('Level 5: random with fakes', () => run(5), 'pink'));
  }
  function run(level) {
    unlockAudio();
    const rounds = 4, workS = 15, restS = 20;
    host.textContent = '';
    const label = h('div', { class: 'round' });
    const clock = h('div', { class: 'sig-clock' });
    const call = h('div', { class: 'sig-call' });
    const ans = h('p', { class: 'sig-ans' });
    host.append(label, clock, call, ans);
    let active = false, k = 0;
    function emit() {
      if (!active) return;
      let gap;
      if (level === 5 && Math.random() < 0.25) {
        call.textContent = 'Twitch! HOLD.'; call.className = 'sig-call fake'; ans.textContent = 'Fake. No move. Wait for the real signal.';
        gap = 1400 + Math.random() * 1000;
      } else {
        const sig = level === 3 ? SIGNALS[k % SIGNALS.length] : SIGNALS[Math.floor(Math.random() * SIGNALS.length)];
        k++;
        const side = sig.sides ? (Math.random() < 0.5 ? 'LEFT' : 'RIGHT') : '';
        call.textContent = sig.call(side); call.className = 'sig-call'; ans.textContent = 'Answer: ' + sig.ans(side);
        beep(880, 90);
        gap = level === 3 ? 2600 : 1600 + Math.random() * 1000;
      }
      later(emit, gap);
    }
    function work(r) {
      active = true; k = 0;
      label.className = 'round workl'; label.textContent = 'GO \u00b7 round ' + r + ' of ' + rounds;
      beep(990, 200); emit();
      countdown(workS, s => { clock.textContent = String(s); }, () => { active = false; if (r >= rounds) fin(); else rest(r); });
    }
    function rest(r) {
      label.className = 'round restl'; label.textContent = 'Rest \u00b7 round ' + r + ' done';
      call.textContent = 'Rest'; call.className = 'sig-call'; ans.textContent = 'Shake it out. Back to your stance on the next beep.';
      beep(550, 200);
      countdown(restS, s => { clock.textContent = String(s); }, () => work(r + 1));
    }
    function fin() {
      beep(990, 400);
      label.className = 'round'; label.textContent = 'Nice work'; clock.textContent = '';
      call.textContent = 'Done'; call.className = 'sig-call'; ans.textContent = 'Trade roles next time. Let him give the signals. Teaching is one of the best ways to learn.';
      host.append(btn('Next', done, 'lime'));
    }
    work(1);
  }
  chooser();
}

/* ---------- drills view ---------- */
function sessionById(id) { return SESSIONS.find(s => s.id === id); }
function openSession(id) { openOverlay(body => runSession(body, id)); }
function viewDrills() {
  const plan = TODAY_PLAN[new Date().getDay()];
  const wrap = h('section', { class: 'view dad' },
    h('div', { class: 'view-head' }, h('h1', null, 'Drills'),
      h('p', { class: 'sub' }, 'Short sessions with Dad. Pick one and follow the screen. Finish a session for +20 XP.')));

  const today = h('div', { class: 'feature' }, h('small', null, 'Today \u00b7 ' + plan.day), h('h2', null, plan.title), h('p', null, plan.note));
  plan.sessions.forEach(sid => today.append(btn(sessionById(sid).title + ' (' + sessionById(sid).min + ' min)', () => openSession(sid), 'orange')));
  wrap.append(today);

  wrap.append(h('button', { class: 'card', 'data-cat': 'go', type: 'button', onclick: () => openOverlay(body => signalCaller(body, closeOverlay)) },
    h('div', { class: 'card-main' }, h('div', { class: 'card-title' }, 'Signal Caller'), h('p', { class: 'sub', style: 'margin:2px 0 0' }, 'The reaction drill. The screen calls random signals for Dad to give.'))));

  wrap.append(h('h3', { class: 'sec' }, 'All sessions'));
  SESSIONS.forEach(s => wrap.append(h('button', { class: 'card', 'data-cat': 'pow', type: 'button', onclick: () => openSession(s.id) },
    h('div', { class: 'card-main' }, h('div', { class: 'card-title' }, s.title + ' \u00b7 ' + s.min + ' min'), h('p', { class: 'sub', style: 'margin:2px 0 0' }, s.blurb)))));

  wrap.append(h('h3', { class: 'sec' }, 'Six stance points'),
    h('div', { class: 'panel' }, h('p', { class: 'sub' }, 'Say them out loud as a chant.'), h('ol', { class: 'stance-list' }, STANCE_POINTS.map(p => h('li', null, p)))));

  wrap.append(h('h3', { class: 'sec' }, 'Skills checklist'),
    h('p', { class: 'sub' }, 'Dad checks one off when he can do it on his own. +10 XP each.'));
  const list = h('div', { class: 'checks' });
  SKILL_CHECKS.forEach((txt, idx) => {
    const on = !!S.skills[idx];
    list.append(h('button', { class: 'check' + (on ? ' on' : ''), type: 'button', 'aria-pressed': String(on), onclick: () => {
      if (on) { delete S.skills[idx]; } else { S.skills[idx] = todayKey(); if (!S.skillXp[idx]) { S.skillXp[idx] = 1; award(10); } }
      checkBadges(); save(); render(); flushLevel();
    } }, h('span', { class: 'box' }, on ? icon('check') : null), h('span', null, txt)));
  });
  wrap.append(list);

  wrap.append(h('h3', { class: 'sec' }, 'Drill library'));
  LIBRARY.forEach(cat => {
    const d = h('details', { class: 'lib' }, h('summary', null, cat.name + ' (' + cat.items.length + ')'));
    if (cat.note) d.append(h('p', { class: 'lib-note' }, cat.note));
    cat.items.forEach(it => d.append(h('div', { class: 'lib-item' }, h('b', null, it[0]), h('p', null, it[1]), it[2] ? h('span', { class: 'chip', 'data-cat': 'go' }, it[2]) : null)));
    wrap.append(d);
  });

  wrap.append(h('div', { class: 'panel' }, h('h3', null, 'Safe drilling'),
    h('ul', null,
      h('li', null, 'Mat or thick padding only, never a hard floor.'),
      h('li', null, 'Stop right away for sharp pain, dizziness, or a bump to the head or neck.'),
      h('li', null, 'He can tap out or say "stop" any time, and you honor it right away.'),
      h('li', null, 'No neck cranks, no twisting arms or legs, no lifting him over a shoulder.'),
      h('li', null, 'If form falls apart, stop the drill. Three good reps beat ten sloppy ones.'),
      h('li', null, 'No cutting weight or skipping food at this age.'))));
  return wrap;
}

/* ---------- boot ---------- */
render();
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({ draft: draftName, view: view }));
if (hot && hot.ready) hot.ready(d => {
  if (d && (d.view || d.draft)) { view = d.view || view; draftName = d.draft || ''; render(); }
});
})();
