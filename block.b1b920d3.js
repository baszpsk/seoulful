window.__SEOULFUL_BLOCK__ = function () {
var SBCore = (function () {
'use strict';
var W = 8, N = 64, PIECES = 30, MAX_LOG = 2000;
var ING = ['ต๊อก', 'พริก', 'หมู', 'ผัก', 'เส้น', 'กระเทียม'];
var MENUS = [
{ id: 'tteok', name: 'ต๊อกบกกีซอสโรเซ่', sh: 'ต๊อกโรเซ่', need: [2, 2, 0, 0, 0, 0], pts: 40, c: '#f2876a' },
{ id: 'samgyeop', name: 'หมูสามชั้นย่างซอสเกาหลี', sh: 'หมูสามชั้น', need: [0, 0, 2, 0, 0, 2], pts: 40, c: '#c9683f' },
{ id: 'jjajang', name: 'จาจังมยอน', sh: 'จาจังมยอน', need: [0, 0, 2, 0, 2, 0], pts: 40, c: '#3d2b20' },
{ id: 'naeng', name: 'บะหมี่เย็น', sh: 'บะหมี่เย็น', need: [0, 0, 0, 2, 2, 0], pts: 40, c: '#bfe0ea' },
{ id: 'japchae', name: 'จับแช', sh: 'จับแช', need: [0, 0, 2, 1, 1, 0], pts: 70, c: '#b57b46' },
{ id: 'gamja', name: 'ซุปกระดูกหมู', sh: 'ซุปกระดูก', need: [0, 1, 2, 1, 0, 0], pts: 70, c: '#d9542f' },
{ id: 'kimchi', name: 'กิมจิ', sh: 'กิมจิ', need: [0, 1, 0, 2, 0, 1], pts: 70, c: '#e2553f' }
];
var RAW = [
[[0, 0]], [[0, 0], [1, 0]], [[0, 0], [0, 1]],
[[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [1, 1]], [[0, 0], [0, 1], [1, 1]], [[1, 0], [0, 1], [1, 1]],
[[0, 0], [1, 0], [2, 0]], [[0, 0], [0, 1], [0, 2]], [[0, 0], [1, 0], [0, 1], [1, 1]],
[[0, 0], [1, 0], [2, 0], [1, 1]], [[1, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [0, 1], [0, 2], [1, 1]], [[1, 0], [1, 1], [1, 2], [0, 1]],
[[0, 0], [0, 1], [0, 2], [1, 2]], [[1, 0], [1, 1], [1, 2], [0, 2]], [[0, 0], [1, 0], [0, 1], [0, 2]], [[0, 0], [1, 0], [1, 1], [1, 2]],
[[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [0, 1], [0, 2], [0, 3]],
[[1, 0], [2, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[0, 0], [0, 1], [1, 1], [1, 2]], [[1, 0], [1, 1], [0, 1], [0, 2]],
[[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]], [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]],
[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]],
[[0, 0], [1, 0], [2, 0], [0, 1], [0, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]], [[2, 0], [2, 1], [2, 2], [1, 2], [0, 2]],
[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]]
];
var G = [7, 24, 33];
var SHAPES = RAW.map(function (c) {
var w = 0, h = 0;
c.forEach(function (p) { w = Math.max(w, p[0] + 1); h = Math.max(h, p[1] + 1); });
return { c: c, w: w, h: h, n: c.length };
});
function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) {
var a = hash(String(seed));
return function () {
a = (a + 0x6D2B79F5) | 0;
var t = Math.imul(a ^ (a >>> 15), 1 | a);
t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
}
function shuf(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function pick(r, a) { return a[Math.floor(r() * a.length)]; }
function bagOf(r, nine, easy) {
var b = [0, pick(r, [1, 2]), pick(r, [1, 2]), pick(r, [3, 4, 5, 6]), pick(r, [3, 4, 5, 6]),
pick(r, [7, 8]), 9, pick(r, [10, 11, 12, 13]), pick(r, [14, 15, 16, 17]), pick(r, [18, 19]), pick(r, [20, 21, 22, 23])];
if (!easy) b.push(pick(r, [24, 25]), pick(r, [27, 28, 29, 30]), pick(r, [31, 32]), nine ? 26 : pick(r, [27, 28, 29, 30]));
return shuf(b, r);
}
function deal(r, n, easy) {
var out = [], ks = [], nine = false;
while (out.length < n) {
var b = bagOf(r, nine, easy); nine = !nine;
for (var i = 0; i < b.length && out.length < n; i++) { if (!ks.length) ks = shuf([0, 1, 2, 3, 4, 5], r); out.push({ s: b[i], k: ks.pop() }); }
}
for (var i = 1; i < out.length; i++) if (out[i].s > 23 && (out[i - 1].s > 23 || (i < 3 && out[0].s > 23))) for (var j = i + 1; j < out.length; j++) if (out[j].s < 24) { var t = out[i]; out[i] = out[j]; out[j] = t; break; }
return out;
}
var BURNT = 6, FIRE_SEED = /^f2\|/, FIRE3_SEED = /^f3\|/, LIFT = 3, COMBO_CAP = 8;
var FIRE = { every: 20, from: 3, mix: [[7, 8, 5, 0], [4, 8, 8, 0], [0, 8, 12, 1], [0, 6, 14, 2], [0, 6, 14, 2], [0, 6, 14, 3], [0, 6, 14, 4], [0, 6, 14, 4]], burn: [0, 0, 4, 3, 2, 2, 2, 2] };
var FIRE3 = {
every: 20, from: 3, rest: [4, 7, 10, 13, 16, 19], warn: 2, tight: 2, combo: 16,
mix: [[7, 8, 5, 0], [5, 8, 7, 0], [3, 8, 9, 0], [4, 9, 7, 0], [0, 6, 14, 2], [0, 6, 14, 2], [4, 9, 7, 0], [0, 6, 14, 3], [0, 6, 14, 3], [3, 9, 8, 0], [0, 6, 14, 4], [0, 5, 15, 4], [3, 9, 8, 0], [0, 5, 15, 5], [0, 4, 16, 5], [2, 9, 9, 0], [0, 4, 16, 6], [0, 4, 16, 6], [2, 8, 10, 1], [0, 4, 16, 7], [0, 4, 16, 7]],
burn: [0, 0, 5, 0, 3, 2, 0, 2, 2, 6, 2, 2, 6, 2, 2, 5, 2, 2, 4, 2, 1]
};
function fireOf(st) { return st.rule === 3 ? FIRE3 : FIRE; }
var EASE = { seed: /^f3\|.*\|ez$/, head: 5, mix: [[12, 7, 1, 0], [9, 9, 2, 0]] };
var SMQ = [[0], [1, 2], [3, 4, 5, 6], [1, 2], [3, 4, 5, 6]], MDQ = [[7, 8], [9], [10, 11, 12, 13], [14, 15, 16, 17], [18, 19], [20, 21, 22, 23]], BGQ = [[24, 25], [27, 28, 29, 30], [31, 32]];
function fireBag(r, lv, T, mix) {
var m = mix || T.mix[Math.min(lv, T.mix.length) - 1], b = [], i;
for (i = 0; i < m[0]; i++) b.push(pick(r, SMQ[i % 5]));
for (i = 0; i < m[1]; i++) b.push(pick(r, MDQ[i % 6]));
for (i = 0; i < m[2]; i++) b.push(i < m[3] ? 26 : pick(r, BGQ[(i - m[3]) % 3]));
return shuf(b, r);
}
function spread(out, r) {
var big = [], sm = [], ph = r(), nn = out.length, mm, keep = {}, i, j = 0, t = 0;
for (i = 0; i < nn; i++) (out[i].s > 23 ? big : sm).push(out[i].s);
mm = sm.length;
for (i = 0; i < mm; i++) keep[Math.min(nn - 1, Math.floor((i + ph) * nn / mm))] = 1;
for (i = 0; i < nn; i++) out[i].s = keep[i] && j < mm ? sm[j++] : t < big.length ? big[t++] : sm[j++];
return out;
}
function fireDeal(seed, k) {
var T = FIRE3_SEED.test(seed) ? FIRE3 : FIRE, ez = EASE.seed.test(seed) ? EASE.mix[k] : null, r = rng(seed + '|F' + k), b = fireBag(r, k + 1, T, ez), out = [], ks = [], i, j, t;
for (i = 0; i < b.length; i++) { if (!ks.length) ks = shuf([0, 1, 2, 3, 4, 5], r); out.push({ s: b[i], k: ks.pop() }); }
if (T === FIRE3) {
spread(out, r);
if (ez && !k) for (i = 0; i < EASE.head; i++) if (out[i].s > 6) for (j = EASE.head; j < out.length; j++) if (out[j].s < 7) { t = out[i].s; out[i].s = out[j].s; out[j].s = t; break; }
return out;
}
for (i = 1; i < out.length; i++) if (out[i].s > 23 && (out[i - 1].s > 23 || (!k && i < 3 && out[0].s > 23))) for (j = i + 1; j < out.length; j++) if (out[j].s < 24) { t = out[i]; out[i] = out[j]; out[j] = t; break; }
return out;
}
function nearFull(b, i) {
var x = i % W, y = (i - x) / W, rf = 0, cf = 0, j;
for (j = 0; j < W; j++) { if (b[y * W + j] >= 0) rf++; if (b[j * W + x] >= 0) cf++; }
return rf >= W - 1 || cf >= W - 1;
}
function burnSpot(st) {
var b = st.b, ok = [], tight = [], i, x, y;
for (i = 0; i < N; i++) {
if (b[i] >= 0) continue;
x = i % W; y = (i - x) / W;
if (!((x > 0 && b[i - 1] >= 0) || (x < W - 1 && b[i + 1] >= 0) || (y > 0 && b[i - W] >= 0) || (y < W - 1 && b[i + W] >= 0))) continue;
if (nearFull(b, i)) continue;
ok.push(i);
if (st.rule === 3 && (x === 0 || b[i - 1] >= 0 ? 1 : 0) + (x === W - 1 || b[i + 1] >= 0 ? 1 : 0) + (y === 0 || b[i - W] >= 0 ? 1 : 0) + (y === W - 1 || b[i + W] >= 0 ? 1 : 0) >= FIRE3.tight) tight.push(i);
}
if (tight.length) ok = tight;
return ok.length ? ok[hash(st.seed + '|b|' + st.used) % ok.length] : -1;
}
function burn(st) {
var i = burnSpot(st);
if (i >= 0) { st.b[i] = BURNT; st.burnt++; }
return i;
}
function fireStep(st) {
var T = fireOf(st), lv = st.fl0 ? st.fl0 + Math.floor((st.used - st.fu0) / T.every) : 1 + Math.floor(st.used / T.every), up = lv > st.fire, e = lv >= T.from ? T.burn[Math.min(lv, T.burn.length) - 1] : 0, c = st.warnC, land = -1, out = -1;
st.fire = lv;
if (st.rule !== 3) return { up: up, burn: e && st.used % e === 0 ? burn(st) : -1 };
if (c >= 0 && st.used >= st.warnAt) {
st.warnC = -1;
if (st.b[c] >= 0 || nearFull(st.b, c)) { st.fizz++; out = c; } else { st.b[c] = BURNT; st.burnt++; land = c; }
}
if (e && st.used % e === 0 && st.warnC < 0 && !(fireRest(st) && (land >= 0 || out >= 0))) { c = burnSpot(st); if (c >= 0) { st.warnC = c; st.warnAt = st.used + T.warn; } }
return { up: up, burn: land, fizz: out };
}
function create(seed, opt) {
opt = opt || {};
var n = opt.endless ? Infinity : opt.pieces || PIECES, ro = rng(seed + '|o'), od = [], b = new Int8Array(N), v3 = !!opt.endless && FIRE3_SEED.test(String(seed)), fire = v3 || (!!opt.endless && FIRE_SEED.test(String(seed)));
b.fill(-1);
while (od.length < 84) { var bg = shuf([0, 1, 2, 3, 4, 5, 6], ro), l1 = od[od.length - 1], l2 = od[od.length - 2]; for (var t = 0; t < 7 && (bg[0] === l1 || bg[0] === l2 || bg[1] === l1); t++) bg.push(bg.shift()); od.push.apply(od, bg); }
var p = fire ? fireDeal(String(seed), 0) : deal(rng(seed), opt.endless ? PIECES : n);
return {
seed: String(seed), n: n, endless: !!opt.endless, b: b, p: p, sp: deal(rng(seed + '|s'), 22, true), si: 0,
hand: [p[0], p[1], p[2]], qi: 3, od: od, ord: [0, 1], oi: 2,
score: 0, combo: 0, maxCombo: 0, lines: 0, served: [], used: 0,
tools: { h: opt.hammer | 0, s: opt.swap | 0, a: opt.tools | 0 }, toolsUsed: 0, over: false, stuck: false, why: '', log: [],
rule: v3 ? 3 : fire ? 2 : 1, fire: fire ? 1 : 0, burnt: 0, burnGone: 0, warnC: -1, warnAt: 0, fizz: 0
};
}
function fits(b, s, x, y) {
var sh = SHAPES[s];
if (x < 0 || y < 0 || x + sh.w > W || y + sh.h > W) return false;
for (var i = 0; i < sh.n; i++) if (b[(y + sh.c[i][1]) * W + x + sh.c[i][0]] >= 0) return false;
return true;
}
function anyFit(b, s) {
var sh = SHAPES[s];
for (var y = 0; y + sh.h <= W; y++) for (var x = 0; x + sh.w <= W; x++) if (fits(b, s, x, y)) return true;
return false;
}
function canPlay(st) { for (var i = 0; i < 3; i++) if (st.hand[i] && anyFit(st.b, st.hand[i].s)) return true; return false; }
function check(st) {
if (!st.hand[0] && !st.hand[1] && !st.hand[2]) { st.over = true; st.why = 'done'; st.stuck = false; return; }
st.stuck = !canPlay(st);
if (st.stuck && !st.tools.h && !st.tools.s && !st.tools.a) { st.over = true; st.why = 'full'; }
}
function ok(m, cnt) { var nd = MENUS[m].need; for (var k = 0; k < 6; k++) if (cnt[k] < nd[k]) return false; return true; }
function at(L, j) { return L[0] ? j * W + L[1] : L[1] * W + j; }
function more(st) {
while (st.endless && st.qi + 1 >= st.p.length) {
var nx = st.fire ? fireDeal(st.seed, st.fl0 ? (st.p.length - st.fp0) / FIRE.every + st.fl0 - 1 : st.p.length / FIRE.every) : deal(rng(st.seed + '|' + st.p.length / PIECES), PIECES), last = st.p[st.p.length - 1];
if (nx[0].s > 23 && last.s > 23) for (var j = 1; j < nx.length; j++) if (nx[j].s < 24) { var q = j + 1, a = 0; while (q < nx.length && nx[q].s > 23) q++; if (st.rule === 3 && q > 8) a = 1; var t = nx[a]; nx[a] = nx[j]; nx[j] = t; break; }
st.p.push.apply(st.p, nx);
}
}
function cap(st) { if (!st.over && st.log.length >= MAX_LOG - 1) { st.over = true; st.why = 'cap'; } }
function place(st, slot, x, y, quick) {
var pc = st.hand[slot];
if (st.over || !pc || !fits(st.b, pc.s, x, y)) return null;
var b = st.b, sh = SHAPES[pc.s], cells = [], lines = [], served = [], took = [0, 0], gone = [], was = {}, bg = 0, fx = null, i, j, c, r;
for (i = 0; i < sh.n; i++) { c = (y + sh.c[i][1]) * W + x + sh.c[i][0]; b[c] = pc.k; cells.push(c); }
for (r = 0; r < W; r++) { for (j = 0; j < W && b[r * W + j] >= 0; j++); if (j === W) lines.push([0, r]); }
for (c = 0; c < W; c++) { for (j = 0; j < W && b[j * W + c] >= 0; j++); if (j === W) lines.push([1, c]); }
for (i = 0; i < lines.length; i++) {
var cnt = [0, 0, 0, 0, 0, 0, 0], pick = -1;
for (j = 0; j < W; j++) cnt[b[at(lines[i], j)]]++;
for (var o = 0; o < 2; o++) {
var m = st.od[st.ord[o]];
if (!took[o] && ok(m, cnt) && (pick < 0 || MENUS[m].pts > MENUS[st.od[st.ord[pick]]].pts)) pick = o;
}
if (pick >= 0) { took[pick] = 1; served.push({ o: pick, m: st.od[st.ord[pick]], line: lines[i] }); }
}
for (i = 0; i < lines.length; i++) for (j = 0; j < W; j++) { c = at(lines[i], j); if (!(c in was)) { was[c] = b[c]; gone.push(c); } }
for (i = 0; i < gone.length; i++) { if (b[gone[i]] === BURNT) { st.burnt--; st.burnGone++; bg++; } b[gone[i]] = -1; }
var k = lines.length, empty = k > 0, op = 0;
if (k) for (i = 0; i < N; i++) if (b[i] >= 0) { empty = false; break; }
st.combo = k ? Math.min(st.combo + 1, st.rule === 3 ? FIRE3.combo : COMBO_CAP) : Math.max(st.combo - 1, 0);
var mult = k ? 1 + (st.combo - 1) * 0.5 : 1;
for (i = 0; i < served.length; i++) op += MENUS[served[i].m].pts;
var bonus = (k ? 5 * k * (k + 1) : 0) + op + (empty ? 120 : 0), gain = sh.n + Math.round(bonus * mult);
st.score += gain; st.lines += k;
if (st.combo > st.maxCombo) st.maxCombo = st.combo;
for (i = 0; i < served.length; i++) {
var other = st.od[st.ord[1 - served[i].o]];
st.served.push(served[i].m);
while (st.od[st.oi % st.od.length] === other) st.oi++;
st.ord[served[i].o] = st.oi++ % st.od.length;
}
more(st);
st.hand[slot] = st.qi < st.n ? st.p[st.qi++] : null;
st.used++;
if (st.fire) fx = fireStep(st);
st.log.push([slot, x, y]);
if (!quick) check(st);
cap(st);
return { cells: cells, k: pc.k, lines: lines, gone: gone, was: was, served: served, gain: gain, mult: mult, combo: st.combo, perfect: empty, n: sh.n, fire: st.fire, fireUp: !!(fx && fx.up), burn: fx ? fx.burn : -1, fizz: fx && fx.fizz >= 0 ? fx.fizz : -1, burnGone: bg };
}
function hammer(st, x, y) {
if (st.over || st.tools.h + st.tools.a < 1) return null;
var hit = [], d = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]];
for (var i = 0; i < 5; i++) {
var cx = x + d[i][0], cy = y + d[i][1];
if (cx >= 0 && cy >= 0 && cx < W && cy < W && st.b[cy * W + cx] >= 0) hit.push([cy * W + cx, st.b[cy * W + cx]]);
}
if (!hit.length) return null;
for (i = 0; i < hit.length; i++) { if (hit[i][1] === BURNT) { st.burnt--; st.burnGone++; } st.b[hit[i][0]] = -1; }
if (st.tools.h > 0) st.tools.h--; else st.tools.a--;
st.toolsUsed++; st.log.push(['h', x, y]); check(st); cap(st);
return hit;
}
function swap(st, slot) {
if (st.over || st.tools.s + st.tools.a < 1 || !st.hand[slot]) return null;
st.hand[slot] = st.sp[st.si++ % st.sp.length];
if (st.tools.s > 0) st.tools.s--; else st.tools.a--;
st.toolsUsed++; st.log.push(['s', slot]); check(st); cap(st);
return st.hand[slot];
}
function upgrade(st) {
if (st.over || !st.endless || st.rule !== 1) return false;
st.p = st.p.slice(0, st.qi);
st.rule = 2; st.fire = LIFT; st.fu0 = st.used; st.fl0 = LIFT; st.fp0 = st.p.length;
more(st);
st.log.push(['u']); cap(st);
return true;
}
function fireLeft(st) { var e = fireOf(st).every; return e - (st.used - (st.fu0 | 0)) % e; }
function fireRest(st) { return st.rule === 3 && FIRE3.rest.indexOf(st.fire) >= 0; }
function end(st) { if (!st.over) { st.over = true; st.why = st.stuck ? 'full' : 'quit'; st.log.push(['e']); } }
function clone(st) {
var o = {};
for (var k in st) o[k] = st[k];
o.b = st.b.slice(); o.hand = st.hand.slice(); o.ord = st.ord.slice(); o.tools = { h: st.tools.h, s: st.tools.s, a: st.tools.a }; o.served = []; o.log = [];
return o;
}
function replay(seed, opt, log) {
var st = create(seed, opt);
for (var i = 0; i < log.length && !st.over; i++) {
var m = log[i];
if (m[0] === 'h') { if (!hammer(st, m[1], m[2])) return null; }
else if (m[0] === 's') { if (!swap(st, m[1])) return null; }
else if (m[0] === 'e') end(st);
else if (m[0] === 'u') { if (!upgrade(st)) return null; }
else if (!place(st, m[0], m[1], m[2])) return null;
}
return st;
}
function isCell(v) { return typeof v === 'number' && v === Math.floor(v) && v >= 0 && v < W; }
function isSlot(v) { return v === 0 || v === 1 || v === 2; }
function verify(seed, opt, log) {
if (!Array.isArray(log) || log.length > MAX_LOG) return null;
var st = create(seed, opt);
for (var i = 0; i < log.length; i++) {
var m = log[i];
if (!Array.isArray(m)) return null;
if (m[0] === 'e' && m.length === 1) { end(st); continue; }
if (st.over) return null;
if (m[0] === 'u') { if (m.length !== 1 || !upgrade(st)) return null; }
else if (m[0] === 'h') { if (m.length !== 3 || !isCell(m[1]) || !isCell(m[2]) || !hammer(st, m[1], m[2])) return null; }
else if (m[0] === 's') { if (m.length !== 2 || !isSlot(m[1]) || !swap(st, m[1])) return null; }
else if (m.length !== 3 || !isSlot(m[0]) || !isCell(m[1]) || !isCell(m[2]) || !place(st, m[0], m[1], m[2], true)) return null;
else if (!st.hand[0] && !st.hand[1] && !st.hand[2]) check(st);
}
if (!st.over) check(st);
end(st);
return st;
}
var api = { W: W, MAX_LOG: MAX_LOG, PIECES: PIECES, FIRE: FIRE, FIRE3: FIRE3, BURNT: BURNT, fireDeal: fireDeal, LIFT: LIFT, upgrade: upgrade, fireLeft: fireLeft, fireRest: fireRest, ING: ING, MENUS: MENUS, SHAPES: SHAPES, rng: rng, create: create, fits: fits, anyFit: anyFit, canPlay: canPlay, check: check, place: place, hammer: hammer, swap: swap, end: end, clone: clone, replay: replay, verify: verify };
return api;
})();
(function (root) {
'use strict';
var C = SBCore, D = document, M = C.MENUS, W = 8;
var C1 = ['#ffd49a', '#ff6b5c', '#ff9cc0', '#7be070', '#ffe04a', '#c6a4ff'];
var C2 = ['#e89a45', '#e0261c', '#ee5a8c', '#25a33a', '#f5ad00', '#8452e6'];
var DK = ['#8a5a26', '#8f1810', '#a8436a', '#22672a', '#8d6300', '#53399a'];
var ICON = [
'<rect x="3.5" y="5" width="17" height="6" rx="3"/><rect x="3.5" y="13" width="17" height="6" rx="3"/>',
'<path d="M8.5 7.5c1.6-.3 2.6.7 2.8 2.4.5 4.4 3.3 7.7 8.2 9.1-5.4 2.2-11.6-.6-13-6.4-.6-2.6.2-4.8 2-5.1z"/><path d="M8.6 7.6c-.2-2 .9-3.6 2.9-4" fill="none" stroke-width="2.2" stroke-linecap="round"/>',
'<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M4 10.5h16M4 14h16" fill="none" stroke-width="1.6"/>',
'<path d="M12 3c5 2 7.5 6 6.5 11-.8 4-3.6 6.5-6.5 7-2.9-.5-5.7-3-6.5-7C4.5 9 7 5 12 3z"/><path d="M12 7v13M12 11l-3-2M12 14l3-2.2" fill="none" stroke-width="1.5" stroke-linecap="round"/>',
'<path d="M3 7c3-2 5 2 9 0s6 2 9 0M3 12c3-2 5 2 9 0s6 2 9 0M3 17c3-2 5 2 9 0s6 2 9 0" fill="none" stroke="#fff" stroke-opacity=".95" stroke-width="2.4" stroke-linecap="round"/>',
'<path d="M12 3c.6 2.2 2.4 3.6 4.4 5 2.8 2 3.6 5.2 2.6 8-1 2.8-3.8 4.5-7 4.5S6 18.8 5 16c-1-2.8-.2-6 2.6-8 2-1.4 3.8-2.8 4.4-5z"/><path d="M12 9v11M9 11c-1 3-1 6 0 9M15 11c1 3 1 6 0 9" fill="none" stroke-width="1.2"/>'
];
var RM = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
var TH = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
function sv(p, vb) { return '<svg viewBox="' + (vb || '0 0 24 24') + '" aria-hidden="true">' + p + '</svg>'; }
var IC = {
x: sv('<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'),
ham: sv('<rect x="11" y="2.5" width="7" height="11" rx="2" transform="rotate(45 14.5 8)" fill="#7b8494"/><path d="M12.5 11.5L4 20" stroke="#c98a3c" stroke-width="3.2" stroke-linecap="round"/>'),
swp: sv('<path d="M5 9a7 7 0 0 1 12-3l2 2M19 15a7 7 0 0 1-12 3l-2-2M19 4v4h-4M5 20v-4h4" stroke="#2f7fd6" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
bulb: sv('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.5 1.1 1.2 1.2 2.1h4.6c.1-.9.5-1.6 1.2-2.1A6 6 0 0 0 12 3z" stroke="#d97706" stroke-width="2" fill="#fef3c7" stroke-linecap="round" stroke-linejoin="round"/>'),
on: sv('<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'),
off: sv('<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
von: sv('<rect x="7.5" y="3" width="9" height="18" rx="2.2" fill="currentColor"/><path d="M4 8.5v7M1.6 10v4M20 8.5v7M22.4 10v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'),
voff: sv('<rect x="7.5" y="3" width="9" height="18" rx="2.2" fill="currentColor"/><path d="M3.5 3.5l17 17" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/><path d="M3.5 3.5l17 17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>')
};
var FLAME = sv('<path d="M20 2c4 10 14 14 14 28a14 14 0 0 1-28 0c0-8 5-12 8-18 1 6 4 8 6 9-1-7 0-13 0-19z" fill="#ff6a1a"/><path d="M20 18c3 6 8 9 8 16a8 8 0 0 1-16 0c0-5 3-7 5-11 0 3 2 5 3 5 0-4 0-7 0-10z" fill="#ffd23f"/>', '0 0 40 48');
var POT = sv('<path d="M4 14h48v10a14 14 0 0 1-14 14H18A14 14 0 0 1 4 24z" fill="#c99a3e"/><path d="M4 18h48" stroke="#a47a2a" stroke-width="2"/><ellipse cx="28" cy="14" rx="24" ry="5" fill="#e0552f"/><path d="M0 16h5M51 16h5" stroke="#a47a2a" stroke-width="4" stroke-linecap="round"/>', '0 0 56 40');
var DECO = {
autumn: ['<path d="M12 2c4 3 8 6 8 11a8 8 0 0 1-16 0c0-5 4-8 8-11z" fill="#e8893a"/><path d="M12 6v16" stroke="#a5531c" stroke-width="1.4"/>', '<path d="M12 2l2 5 5-2-2 5 5 2-5 2 1 5-6-3-6 3 1-5-5-2 5-2-2-5 5 2z" fill="#d9542f"/>'],
loy: ['<path d="M7 4h10l2 14H5z" fill="#ffb84d"/><path d="M7 4h10M5 18h14" stroke="#c4561d" stroke-width="2"/><ellipse cx="12" cy="14" rx="3" ry="3.5" fill="#fff2a8"/>', '<path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" fill="#fff6c2"/>'],
xmas: ['<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>', '<circle cx="12" cy="12" r="5" fill="#fff"/>'],
'': ['<circle cx="12" cy="12" r="9" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="9" cy="9" r="2" fill="#fff"/>']
};
var KR = '<path d="M2 15h28l-4 7H6z" fill="#3f8f3a"/><path d="M6 15l4-7 3 4 3-6 3 6 3-4 4 7z" fill="#7cc56b"/><path d="M16 4v6" stroke="#fff" stroke-width="2"/><circle cx="16" cy="3" r="2" fill="#ffd23f"/>';
var FACE = '<g class="sb-joy"><path d="M42 64q5-6 10 0M68 64q5-6 10 0" stroke="#2b2320" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M53 72q7 9 14 0z" fill="#7a3f2c"/></g><g class="sb-sad"><path d="M41 57l10-4M79 57l-10-4" stroke="#3b2a22" stroke-width="2.2" stroke-linecap="round"/><path d="M55 79q5-5 10 0" stroke="#7a3f2c" stroke-width="2" fill="none" stroke-linecap="round"/><path class="sb-tear" d="M45 68q-3 5 0 7 3-2 0-7z" fill="#7cc8ff"/></g>';
var AC = null;
function tone(f, d, ty, t0, v, f2) {
try {
AC = AC || new (root.AudioContext || root.webkitAudioContext)();
if (AC.state === 'suspended') AC.resume();
var t = AC.currentTime + (t0 || 0), os = AC.createOscillator(), gn = AC.createGain();
os.type = ty || 'sine'; os.frequency.setValueAtTime(f, t);
if (f2) os.frequency.exponentialRampToValueAtTime(f2, t + d);
gn.gain.setValueAtTime(.0001, t); gn.gain.exponentialRampToValueAtTime(v || .1, t + .012); gn.gain.exponentialRampToValueAtTime(.0001, t + d);
os.connect(gn); gn.connect(AC.destination); os.start(t); os.stop(t + d + .03);
} catch (e) { }
}
function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function autoTheme(d) { var m = +d.slice(5, 7), x = +d.slice(8, 10); return m === 11 && x >= 17 && x <= 26 ? 'loy' : m === 10 || m === 11 ? 'autumn' : ''; }
function fmt(n) { return Number(n || 0).toLocaleString('en-US'); }
function h(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }
function ls(k, v) { try { if (v === undefined) return localStorage.getItem(STORE + k); if (typeof S !== 'undefined' && S && S.peek) return null; localStorage.setItem(STORE + k, v); } catch (e) { return null; } }
function load() { var s = null; try { s = JSON.parse(ls('sb-stats') || 'null'); } catch (e) { s = null; } s = s || {}; s.days = s.days || {}; return s; }
function save(s) { var ks = Object.keys(s.days).sort(); while (ks.length > 14) delete s.days[ks.shift()]; ls('sb-stats', JSON.stringify(s)); }
function revive(seed, opt, r) {
try {
if (!r || !Array.isArray(r.log) || !r.log.length || r.log.length >= C.MAX_LOG) return null;
var s = C.replay(seed, opt, r.log);
return s && !s.over && s.log.length === r.log.length && s.score === r.score && s.used === r.used && s.combo === r.combo ? s : null;
} catch (e) { return null; }
}
function lift(s) { try { return !!s && C.upgrade(s); } catch (e) { return false; } }
function go(e, kf, op) { if (RM && e.animate && /\S/.test(e.textContent) && e.parentNode) { var ms = op && typeof op === 'object' ? (op.duration || 0) + (op.delay || 0) : +op || 0, k1 = kf[1] || kf[0]; e.style.transform = k1.transform || ''; e.style.opacity = 1; setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, ms); return null; } if (!e.animate || RM) { if (e.parentNode) e.parentNode.removeChild(e); return null; } if (op && typeof op === 'object' && op.delay && !op.fill) op.fill = 'backwards'; var a = e.animate(kf, op), ms = op && typeof op === 'object' ? ((op.duration || 0) + (op.delay || 0)) * (op.iterations || 1) : +op || 0, spare = 0, out = function () { clearTimeout(spare); if (e.parentNode) e.parentNode.removeChild(e); }; a.onfinish = out; if (isFinite(ms)) spare = setTimeout(out, ms + 600); return a; }
function an(e, kf, op) { return e && e.animate ? e.animate(kf, op) : null; }
var POSE = {
joy: { ms: 1240, f: [[.1, 0, 2, 0, 1.1, .88], [.3, 0, -18, 0, .95, 1.08], [.48, 0, 1, 0, 1.08, .9], [.7, 0, -14, 0, .96, 1.06], [.88, 0, 1, 0, 1.05, .94], [1, 0, 0, 0, 1, 1]] },
2: { ms: 760, f: [[.14, 0, 2, 0, 1.1, .88], [.42, 0, -14, -3, .95, 1.07], [.62, 0, 1, 0, 1.08, .91], [.8, 0, -5, 2, .98, 1.03], [1, 0, 0, 0, 1, 1]] },
3: { ms: 1100, f: [[.1, 0, 2, 0, 1.1, .88], [.3, -3, -16, -5, .95, 1.08], [.46, -3, 1, 0, 1.08, .9], [.66, 3, -18, 5, .95, 1.08], [.84, 3, 1, 0, 1.08, .91], [1, 0, 0, 0, 1, 1]] },
4: { ms: 1500, land: .6, f: [[.12, 0, 3, 0, 1.16, .8], [.34, 0, -19, -3, .94, 1.08], [.46, 0, -19, 3, 1, 1.05], [.6, 0, 2, 0, 1.18, .82], [.74, 0, -6, -2, .97, 1.06], [.88, 0, 0, 0, 1.04, .96], [1, 0, 0, 0, 1, 1]] },
5: { ms: 1900, land: .68, f: [[.08, 0, 3, 0, 1.16, .8], [.24, 0, -20, 0, .94, 1.08], [.32, 0, -20, -5, 1.02, 1.06], [.4, 0, -20, 5, 1.02, 1.06], [.48, 0, -20, -5, 1.02, 1.06], [.56, 0, -20, 0, 1.05, 1.05], [.68, 0, 2, 0, 1.2, .8], [.78, 0, -9, 3, .96, 1.07], [.88, 0, 1, 0, 1.06, .94], [1, 0, 0, 0, 1, 1]] }
};
var LAD = {
2: { sp: 14, edge: 0, star: 0, fl: 0, em: 0, cm: 0, ring: 1, wave: 0 },
3: { sp: 18, edge: 20, star: 0, fl: 0, em: 0, cm: 0, ring: 2, wave: 2 },
4: { sp: 20, edge: 24, star: 26, fl: 16, em: 14, cm: 0, ring: 3, wave: 3 },
5: { sp: 24, edge: 28, star: 34, fl: 26, em: 20, cm: 6, ring: 4, wave: 3 }
};
var CBW = ['', '', '', 'ร้อนแรง!', 'เชฟมือทอง!', 'เทพครัว!', 'ในตำนาน!'];
var TOP = [
[16, 'เจ้าแห่งครัว!', ['#ffffff', '#fff3a0', '#ffd23f', '#ff5fd2', '#5ee0ff', '#ffe14d']],
[12, 'ไร้เทียมทาน!', ['#36c5f0', '#5ee0ff', '#ffffff', '#3b82f6', '#a5f3fc', '#9b6bff']],
[10, 'เตาเดือด!', ['#9b6bff', '#c9a6ff', '#5ee0ff', '#ff5fd2', '#6d5cff', '#ffffff']],
[8, 'ไฟลุกโชน!', ['#ff3b9a', '#ff7ac6', '#ffd1ec', '#ff3b6b', '#c04bff', '#ffe14d']],
[6, 'ในตำนาน!', ['#ffd23f', '#ff9f1c', '#fff3a0', '#ff6b2c', '#ffe14d', '#ffb640']]
];
function buzz(p) { try { if (root.navigator && navigator.vibrate) navigator.vibrate(p); } catch (e) { } }
var STM = '<path class="sb-steam" d="M15 9c-2-3 2-4 0-7M24 8c-2-3 2-4 0-7M33 9c-2-3 2-4 0-7" stroke="#fff" stroke-opacity=".75" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
function BWL(c, e) { return '<path d="M5 17c0 11 8.5 19 19 19s19-8 19-19z" fill="' + c + '"/><path d="M5 17c0 11 8.5 19 19 19s19-8 19-19M10 29h28" fill="none" stroke="' + e + '" stroke-width="1.5"/>'; }
function dw(inner) {
var st = '', body = inner.replace(/<path class="sb-steam"[^>]*\/>/g, function (s) { st += s.replace(' class="sb-steam"', ''); return ''; });
return '<i class="sb-dw"><svg viewBox="0 0 48 40" aria-hidden="true">' + body + '</svg>' + (st ? '<svg class="sb-stv" viewBox="0 0 48 40" aria-hidden="true">' + st + '</svg>' : '') + '</i>';
}
var DWI = {};
function dwImg(html) {
if (DWI[html]) return DWI[html];
var m = /^<i class="sb-dw"><svg viewBox="0 0 48 40" aria-hidden="true">([\s\S]*?)<\/svg>/.exec(html);
if (!m) return html;
return (DWI[html] = '<i class="sb-dw"><img alt="" src="data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 40">' + m[1] + '</svg>') + '">' + html.slice(m[0].length));
}
function dishSvg(sauce, ks) {
var t = '';
for (var i = 0; i < ks.length; i++) {
var a = i / ks.length * 6.283 + .5;
t += '<circle cx="' + (24 + Math.cos(a) * 9).toFixed(1) + '" cy="' + (17 + Math.sin(a) * 3.4).toFixed(1) + '" r="3.3" fill="' + C2[ks[i]] + '" stroke="#fff" stroke-width="1"/>';
}
return dw(STM + BWL('#fff8ee', '#d8b98a') + '<ellipse cx="24" cy="17" rx="19" ry="5.5" fill="' + sauce + '"/>' + t);
}
function pk(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><rect width="17" height="4.6" rx="1.4" fill="#e48a73"/><rect y="1.5" width="17" height="1.3" fill="#fbe6d6"/><rect y="3.4" width="17" height="1.2" rx=".6" fill="#b85a3a"/><path d="M4 0l-1.4 4.6M9 0l-1.4 4.6M14 0l-1.4 4.6" stroke="#7a3216" stroke-width=".9"/></g>'; }
var DISH = {
tteok: STM + '<path d="M3 18c1 10 9.5 17 21 17s20-7 21-17z" fill="#fff8ee"/><path d="M3 18c1 10 9.5 17 21 17s20-7 21-17M9 29h30" fill="none" stroke="#d8b98a" stroke-width="1.5"/><ellipse cx="24" cy="18" rx="21" ry="6" fill="#ee7f68"/><ellipse cx="23" cy="17.4" rx="16" ry="3.8" fill="#f7a28c"/>' +
'<g fill="#fff4e4" stroke="#e7b48f" stroke-width=".7"><rect x="8" y="14.6" width="10" height="3.4" rx="1.7" transform="rotate(-10 13 16.3)"/><rect x="17" y="17" width="10" height="3.4" rx="1.7" transform="rotate(8 22 18.7)"/><rect x="27" y="13.6" width="10" height="3.4" rx="1.7" transform="rotate(-4 32 15.3)"/><rect x="14" y="12.4" width="9" height="3.2" rx="1.6" transform="rotate(14 18.5 14)"/></g>' +
'<ellipse cx="36" cy="18.6" rx="4.2" ry="3" fill="#fff"/><circle cx="36" cy="18.4" r="1.7" fill="#f6b52a"/><g fill="#62b94e"><circle cx="12" cy="20" r="1"/><circle cx="29" cy="20.4" r=".9"/><circle cx="24" cy="14.2" r=".9"/><circle cx="31" cy="16" r=".8"/></g>',
samgyeop: STM + '<rect x="37" y="21" width="11" height="3.6" rx="1.8" fill="#7a4b2c"/><ellipse cx="22" cy="23" rx="19" ry="10" fill="#2b2523"/><ellipse cx="22" cy="21.6" rx="17" ry="8" fill="#4a423e"/><ellipse cx="22" cy="21" rx="15" ry="6.6" fill="#3a3330"/>' +
pk(7, 14.6) + pk(20, 15) + pk(12, 19.6) + '<g fill="#fff3d6" stroke="#e2c48a" stroke-width=".6"><ellipse cx="32" cy="24.4" rx="2.2" ry="1.6"/><ellipse cx="35.4" cy="22" rx="2" ry="1.5"/></g>',
jjajang: STM + BWL('#fff8ee', '#d8b98a') + '<ellipse cx="24" cy="17" rx="19" ry="5.5" fill="#f2cf72"/><path d="M8 17c4-3 8 3 12 0s8 3 12 0 6 2 8 0M10 19.4c4-2.6 8 2.6 12 0s8 2.6 12 0" fill="none" stroke="#dcae45" stroke-width="1"/>' +
'<ellipse cx="24" cy="15.8" rx="11.5" ry="3.8" fill="#3d2b20"/><ellipse cx="21.5" cy="14.8" rx="5" ry="1.3" fill="#6e5039"/><rect x="17.4" y="14.6" width="2.6" height="2" rx=".5" fill="#5a3f2c"/><rect x="27" y="15.6" width="2.4" height="1.8" rx=".5" fill="#5a3f2c"/>' +
'<path d="M26 12.2l5 1.4M27 14l5.2.4M25.5 15.4l4.6 1.8" stroke="#7cc75f" stroke-width="1.1" stroke-linecap="round"/>',
naeng: '<path d="M5 17c0 11 8.5 19 19 19s19-8 19-19z" fill="#cfd9e0"/><path d="M8.4 21c1 7 7 12 15.6 12.4" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.6" stroke-linecap="round"/><path d="M5 17c0 11 8.5 19 19 19s19-8 19-19" fill="none" stroke="#93a6b2" stroke-width="1.5"/>' +
'<ellipse cx="24" cy="17" rx="19" ry="5.5" fill="#d4eef6" stroke="#a9c6d3" stroke-width="1"/><ellipse cx="22" cy="17.2" rx="8" ry="2.6" fill="none" stroke="#9a8576" stroke-width="1.3"/><ellipse cx="22.5" cy="16.8" rx="5" ry="1.6" fill="none" stroke="#a89282" stroke-width="1.1"/>' +
'<g fill="#f6fdff" fill-opacity=".92" stroke="#8ccbe0" stroke-width=".8"><rect x="9" y="14" width="5" height="4.4" rx="1" transform="rotate(-14 11.5 16.2)"/><rect x="32" y="15.4" width="5" height="4.4" rx="1" transform="rotate(10 34.5 17.6)"/><rect x="27" y="12.6" width="4.2" height="3.8" rx=".9" transform="rotate(24 29 14.5)"/></g>' +
'<ellipse cx="18.5" cy="14.6" rx="3.4" ry="2.4" fill="#fff"/><circle cx="18.5" cy="14.4" r="1.4" fill="#f6b52a"/><path d="M24 12.6l4 .8M24.4 14l3.8.2" stroke="#6dbb57" stroke-width="1" stroke-linecap="round"/>' +
'<path class="sb-steam" d="M40 5l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM8 3l.7 1.4 1.4.6-1.4.7L8 7l-.7-1.3L6 5l1.3-.6z" fill="#bfe8f7"/>',
japchae: STM + '<ellipse cx="24" cy="25" rx="22" ry="10" fill="#fff8ee" stroke="#d8b98a" stroke-width="1.5"/><ellipse cx="24" cy="24" rx="17" ry="6.6" fill="#f1e7dc"/>' +
'<g fill="none" stroke-linecap="round"><path d="M9 24c5-5 10 4 15-1s10 4 15-1M10 27c5-4 9 3 14-1s9 3 14-1M12 21c4-3 8 3 12 0s8 3 12 0M15 18.6c3-2 6 2 9 0s6 2 9 0" stroke="#b9a99a" stroke-width="1.5"/><path d="M9 24c5-5 10 4 15-1s10 4 15-1M12 21c4-3 8 3 12 0s8 3 12 0" stroke="#fff" stroke-opacity=".85" stroke-width=".55"/></g>' +
'<path d="M14 19.6l5 2.4M27 18l4.6 3M20 26l5-1.4" stroke="#f08a3c" stroke-width="1.3" stroke-linecap="round"/><path d="M31 24.6c2-2 4.4-1.6 5 .4-1.8 1.4-3.6 1.4-5-.4zM16 23c1.6-2.2 4-2 4.8 0-1.6 1.6-3.4 1.6-4.8 0z" fill="#4c9f45"/>' +
'<ellipse cx="25" cy="21.2" rx="2.4" ry="1.4" fill="#8b5a3c"/><ellipse cx="34" cy="20.4" rx="2" ry="1.2" fill="#8b5a3c"/><g fill="#fffdf6"><circle cx="21" cy="19.4" r=".55"/><circle cx="29" cy="24" r=".55"/><circle cx="17" cy="26" r=".5"/><circle cx="33" cy="22.6" r=".5"/></g>',
gamja: STM + '<ellipse cx="24" cy="35" rx="20" ry="4.2" fill="#c99a66"/><ellipse cx="24" cy="34.4" rx="17" ry="3" fill="#b5844f"/><path d="M7 16h34l-2.4 14.6c-.5 3-3 5.4-6.6 5.4H16c-3.6 0-6.1-2.4-6.6-5.4z" fill="#3a2e2a"/><path d="M10 24h28" stroke="#55453f" stroke-width="1.2"/>' +
'<ellipse cx="24" cy="16" rx="18" ry="5" fill="#2a201d"/><ellipse cx="24" cy="16" rx="15.6" ry="3.8" fill="#d9542f"/><ellipse cx="22" cy="15.4" rx="9" ry="1.8" fill="#ec7046"/>' +
'<path d="M14 13.6c-1.4-.6-2.4.6-1.6 1.6-.8 1 .4 2.2 1.6 1.4l5.2-.6c1.2.8 2.4-.4 1.6-1.4.8-1-.2-2.2-1.6-1.6z" fill="#e8c9a3" stroke="#c49a6c" stroke-width=".6"/><ellipse cx="30" cy="15.6" rx="3.6" ry="2.6" fill="#f2c46b" stroke="#d9a246" stroke-width=".6"/>' +
'<path d="M23 16.6c1.6-2.4 4.4-2 5 .2-2 1.4-3.6 1.4-5-.2z" fill="#4c9f45"/><g fill="#ffd2b8" fill-opacity=".85"><circle cx="19" cy="17.4" r=".9"/><circle cx="34.6" cy="17" r=".8"/><circle cx="26" cy="14" r=".7"/></g>',
kimchi: '<ellipse cx="24" cy="35.6" rx="14" ry="2.4" fill="#000" fill-opacity=".08"/><path d="M9 21c0 8.4 6.7 14 15 14s15-5.6 15-14z" fill="#dcebf3"/><path d="M9 21c0 8.4 6.7 14 15 14s15-5.6 15-14M12 29.4h24" fill="none" stroke="#94b7ca" stroke-width="1.4"/><ellipse cx="24" cy="21" rx="15" ry="4.4" fill="#a9c9da"/>' +
'<path d="M12 21c2-6 8-9 12-8 3-3 9-1 11 3 2 1 3 3 2 5-6 2-19 2-25 0z" fill="#e2553f"/><path d="M15 19c3-3 7-4 10-3M22 15.6c3-1.4 7-.6 9 1.6M26 19.6c2.4-1.6 6-1.4 8.4.4" fill="none" stroke="#f6c4a2" stroke-width="1.6" stroke-linecap="round"/>' +
'<path d="M14 20.4c3 .6 6 .6 9-.2M25 20.6c3 .4 6 .2 9-.6" fill="none" stroke="#b8301f" stroke-width=".9" stroke-linecap="round"/><g fill="#fff6e0"><circle cx="19" cy="16.6" r=".55"/><circle cx="28" cy="15.4" r=".55"/><circle cx="31.4" cy="18.4" r=".5"/><circle cx="22.4" cy="19.2" r=".5"/></g>'
};
function dishM(m) { var d = DISH[M[m].id], ks = []; if (d) return dw(d); M[m].need.forEach(function (n, k) { if (n) ks.push(k, k); }); return dishSvg(M[m].c, ks); }
var kcss = '';
function iconSvg(k) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#fff" fill-opacity=".94" stroke="' + DK[k] + '" stroke-opacity=".5" stroke-width="1.1" stroke-linejoin="round">' + ICON[k] + '</svg>'; }
for (var k = 0; k < 6; k++) kcss += '.sb .k' + k + ',.bks .k' + k + '{--c1:' + C1[k] + ';--c2:' + C2[k] + ';--i:url("data:image/svg+xml,' + encodeURIComponent(iconSvg(k)) + '")}';
kcss += '.sb .sb-c.f.k6,.sb.b3 .sb-c.f.k6,.bks .sb-c.f.k6,.bks.b3 .sb-c.f.k6{background:radial-gradient(circle at 40% 35%,#6b5b52,#2a201b 70%);box-shadow:inset 0 0 0 2px #1a120e}';
function Odo(el) {
var ds = [], cur = 0, tk = 0;
function show(n) {
var s = String(n), i;
while (ds.length < s.length) {
var d = h('span', 'sb-d', '<span>0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9</span>');
el.insertBefore(d, el.firstChild); ds.unshift(d.firstChild);
if (cur && !RM) an(d, [{ transform: 'scale(.2)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.3,1.5,.5,1)' });
}
for (i = 0; i < ds.length; i++) ds[i].style.transform = 'translateY(-' + (+s[i] || 0) + 'em)';
}
return {
set: function (n) { tk++; el.innerHTML = ''; ds = []; cur = n; show(n); },
to: function (n, ms) {
var a = cur, t0 = 0, my = ++tk;
if (n === a) return;
if (RM || !ms) { cur = n; show(n); return; }
(function f(t) {
if (my !== tk) return;
t0 = t0 || t;
var p = Math.min(1, (t - t0) / ms), v = Math.round(a + (n - a) * (1 - Math.pow(1 - p, 3)));
if (v !== cur) { cur = v; show(v); }
if (p < 1) requestAnimationFrame(f);
})(0);
}
};
}
function tpl(theme) {
var a = DECO[theme] || DECO[''], dn = theme === 'autumn' || theme === 'xmas', s = '';
for (var i = 0; i < 7; i++) s += '<i class="' + (dn ? 'dn' : 'up') + '" style="left:' + (i * 14 + 2) + '%;width:' + (14 + (i * 5) % 14) + 'px;animation-duration:' + (17 + (i * 7) % 12) + 's;animation-delay:-' + (i * 3.3).toFixed(1) + 's">' + sv(a[i % a.length]) + '</i>';
if (theme === 'loy') s += '<i class="fl" style="left:54%">' + sv(KR, '0 0 32 24') + '</i>';
return '<div class="sb-deco">' + s + '</div><div class="sb-glow"></div>' +
'<header class="sb-top"><button class="sb-x" type="button" aria-label="ปิด">' + IC.x + '</button><div class="sb-ttl"><b>ครัวโซลฟูล์</b><span class="sb-mode"></span></div>' +
'<button class="sb-snd" type="button"></button><button class="sb-vib" type="button"></button><div class="sb-left"><b>0</b><span>ชิ้นที่เหลือ</span></div><button class="sb-fin" type="button" hidden></button></header>' +
'<section class="sb-hud"><div class="sb-chef"></div><div class="sb-sc"><span>คะแนน</span><b class="sb-odo"></b><small></small></div>' +
'<div class="sb-heat"><div class="sb-pot"><i class="sb-fl">' + FLAME + '</i>' + POT + '</div><b>×1</b><span>คอมโบ</span></div></section>' +
'<section class="sb-ords"><div class="sb-ord"></div><div class="sb-ord"></div></section>' +
'<div class="sb-bd"><div class="sb-rim"><i></i></div><div class="sb-grid"></div><div class="sb-fx"></div><div class="sb-tip"><b>ลากวัตถุดิบลงครัว</b>เต็มแถวหรือคอลัมน์ = เคลียร์ได้คะแนน<br>วัตถุดิบครบตามออเดอร์ในแถวนั้น = เสิร์ฟเมนู<br>เคลียร์ติดกันหลายตา ไฟเตาแรง คะแนนคูณ</div></div>' +
'<div class="sb-tray"><div class="sb-slot" data-s="0"></div><div class="sb-slot" data-s="1"></div><div class="sb-slot" data-s="2"></div></div>' +
'<div class="sb-bar"><button class="sb-tool" type="button" data-t="h">' + IC.ham + '<span>ค้อน</span><em>0</em></button><button class="sb-tool" type="button" data-t="s">' + IC.swp + '<span>เปลี่ยนชิ้น</span><em>0</em></button><button class="sb-hint" type="button" aria-label="ใบ้ตำแหน่งวาง">' + IC.bulb + '<span>ใบ้</span></button><div class="sb-cheer"></div><div class="sb-next"><span>ถัดไป</span><i></i></div></div>' +
'<div class="sb-msg"></div><div class="sb-end"></div><div class="sb-flash"></div><div class="sb-fly"></div>';
}
var BKN = ['tteok', 'chili', 'pork', 'veg', 'noodle', 'garlic'];
function kcssOn() { if (!D.getElementById('sb-kcss')) { var ks = h('style'); ks.id = 'sb-kcss'; ks.textContent = kcss; D.head.appendChild(ks); } }
function b3Url(art, ver, k) { return art + 'sb-' + BKN[k] + '.webp' + (ver ? '?v=' + encodeURIComponent(ver) : ''); }
function b3On(art, ver) { if (!D.getElementById('sb-b3css')) { var s3 = h('style'); s3.id = 'sb-b3css'; s3.textContent = BKN.map(function (x, j) { return '.sb.b3 .k' + j + ',.bks.b3 .k' + j + '{--b3:url("' + b3Url(art, ver, j) + '")}'; }).join(''); D.head.appendChild(s3); } }
function pieceHtml(pc, sz, gp, tag) {
var sh = C.SHAPES[pc.s], s = '', t = tag || 'div';
for (var i = 0; i < sh.n; i++) s += '<i class="sb-c f k' + pc.k + '" style="left:' + sh.c[i][0] * (sz + gp) + 'px;top:' + sh.c[i][1] * (sz + gp) + 'px;width:' + sz + 'px;height:' + sz + 'px"></i>';
return '<' + t + ' class="sb-pc" style="width:' + (sh.w * (sz + gp) - gp) + 'px;height:' + (sh.h * (sz + gp) - gp) + 'px">' + s + '</' + t + '>';
}
function bkdPick(C, st) {
var best = null, W = C.W;
for (var s = 0; s < 3; s++) {
var pc = st.hand[s];
if (!pc) continue;
var sh = C.SHAPES[pc.s];
for (var y = 0; y + sh.h <= W; y++) for (var x = 0; x + sh.w <= W; x++) {
if (!C.fits(st.b, pc.s, x, y)) continue;
var cl = C.clone(st), r = C.place(cl, s, x, y, true), v = r.gain * 64, i, j, n;
for (i = 0; i < W; i++) {
for (n = 0, j = 0; j < W; j++) if (cl.b[i * W + j] >= 0) n++;
v += n * n;
for (n = 0, j = 0; j < W; j++) if (cl.b[j * W + i] >= 0) n++;
v += n * n;
}
if (!best || v > best.v) best = { v: v, s: s, x: x, y: y };
}
}
return best;
}
function demo(el, o) {
var cells = [].slice.call(el.querySelectorAll('.bks-grid > .sb-c')), grid = el.querySelector('.bks-grid'), fx = el.querySelector('.bks-fx'), sc = el.querySelector('.bks-sc b'), tray = el.querySelector('.bks-tray');
var all = el.classList.contains('bks-h'), ts = all ? 8 : el.classList.contains('bks-c') ? 6 : 5, gap = o.gap || 1500;
var st = null, nx = null, n = 0, t = 0, on = false, due = 0, late = 0, till = 0, held = [];
kcssOn();
var bArt = '';
function pics() {
if (bArt) return;
bArt = (typeof o.art === 'function' ? o.art() : o.art) || '';
if (!bArt) return;
var got = 0, a = bArt;
BKN.forEach(function (x, j) { var im = new Image(); im.decoding = 'async'; im.onload = function () { if (++got < 6) return; b3On(a, o.ver); el.classList.add('b3'); }; im.src = b3Url(a, o.ver, j); });
}
pics();
function fresh() {
st = C.create(o.seed, { endless: true }); n = 0;
for (var i = 0; i < o.pre; i++) { var m = bkdPick(C, st); if (!m) break; C.place(st, m.s, m.x, m.y, true); }
nx = bkdPick(C, st);
}
fresh();
function board() { for (var i = 0; i < 64; i++) cells[i].className = st.b[i] < 0 ? 'sb-c' : 'sb-c f k' + st.b[i]; }
function hand(pop) {
var hs = all ? st.hand : [nx ? st.hand[nx.s] : null];
tray.innerHTML = hs.map(function (pc, i) { return '<i class="bks-slot' + (all && nx && nx.s === i ? ' go' : '') + '">' + (pc ? pieceHtml(pc, ts, 1, 'i') : '') + '</i>'; }).join('');
var sl = pop == null ? null : tray.children[all ? pop : 0];
if (sl && sl.firstChild) an(sl.firstChild, [{ transform: 'translateY(8px) scale(.2)', opacity: 0 }, { transform: 'scale(1.12)', opacity: 1, offset: .6 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.3,1.4,.5,1)' });
}
function later(f, ms) { till = Math.max(till, Date.now() + ms); setTimeout(function () { if (on) f(); else held.push(f); }, ms); }
function drop(e) { if (e.parentNode) e.parentNode.removeChild(e); }
function fly(e, kf, op) { if (!e.parentNode) fx.appendChild(e); var a = an(e, kf, op); if (a) a.onfinish = function () { if (on) drop(e); else held.push(function () { drop(e); }); }; else drop(e); }
function mid(c) { var e = cells[c]; return { x: e.offsetLeft + e.offsetWidth / 2, y: e.offsetTop + e.offsetHeight / 2 }; }
function pin(e, p) { e.style.left = p.x.toFixed(1) + 'px'; e.style.top = p.y.toFixed(1) + 'px'; return e; }
function move(m) {
var pc = st.hand[m.s], sl = tray.children[all ? m.s : 0], r = C.place(st, m.s, m.x, m.y, true);
if (!r) return;
var c0 = cells[m.y * 8 + m.x], cs = cells[0].offsetWidth, gp = cells[1].offsetLeft - cells[0].offsetLeft - cs;
var e = h('i', 'bks-fly', pieceHtml(pc, cs, gp, 'i'));
e.style.left = c0.offsetLeft + 'px'; e.style.top = c0.offsetTop + 'px'; e.style.transformOrigin = '0 0';
fx.appendChild(e);
var a = sl && sl.firstChild ? sl.firstChild.getBoundingClientRect() : null, b = e.getBoundingClientRect();
var from = a && b.width ? 'translate(' + (a.left - b.left).toFixed(1) + 'px,' + (a.top - b.top).toFixed(1) + 'px) scale(' + (a.width / b.width).toFixed(3) + ')' : 'translateY(-10px) scale(.8)';
if (sl) { sl.innerHTML = ''; sl.classList.remove('go'); }
var f = an(e, [{ transform: from, opacity: .85 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards' });
later(function () { land(r, m); drop(e); }, f ? 300 : 0);
}
function land(r, m) {
var i, p = { x: 0, y: 0 };
for (i = 0; i < r.cells.length; i++) { var q = mid(r.cells[i]); cells[r.cells[i]].className = 'sb-c f k' + r.k; p.x += q.x / r.cells.length; p.y += q.y / r.cells.length; }
if (r.lines.length) { for (i = 0; i < r.gone.length; i++) cells[r.gone[i]].classList.add('ln'); later(function () { bang(r); }, 200); }
pts(r.gain, p);
if (r.lines.length && r.combo >= 2) combo(r.combo);
for (i = 0; i < r.served.length; i++) dish(r.served[i]);
sc.textContent = fmt(st.score);
an(sc, [{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' });
hand(all ? m.s : 0);
}
function bang(r) {
var as = [];
for (var i = 0; i < r.gone.length; i++) as.push(an(cells[r.gone[i]], [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.3)', opacity: 1, offset: .35 }, { transform: 'scale(0)', opacity: 0 }], { duration: 240, delay: (i % 8) * 16, easing: 'ease-in', fill: 'forwards' }));
later(function () { board(); as.forEach(function (x) { if (x) x.cancel(); }); }, 240 + 7 * 16 + 30);
}
function pts(g, p) {
fly(pin(h('em', 'bks-pts', '+' + fmt(g)), p), [{ transform: 'translate(-50%,-50%) scale(0)' }, { transform: 'translate(-50%,-110%) scale(1.1)', offset: .25 }, { transform: 'translate(-50%,-200%) scale(1)', offset: .8 }, { transform: 'translate(-50%,-220%) scale(0)' }], { duration: 950, easing: 'ease-out' });
}
function combo(k) {
var e = h('em', 'bks-cb', 'คอมโบ<small>x' + k + '</small>');
e.style.left = '50%'; e.style.top = '42%';
fly(e, [{ transform: 'translate(-50%,-50%) scale(0) rotate(-12deg)' }, { transform: 'translate(-50%,-50%) scale(1.25) rotate(4deg)', offset: .22 }, { transform: 'translate(-50%,-50%) scale(1) rotate(0deg)', offset: .75 }, { transform: 'translate(-50%,-62%) scale(0) rotate(0deg)' }], { duration: 1100, easing: 'ease-out' });
}
function dish(sv) {
var L = sv.line;
fly(pin(h('i', 'bks-dish', dishM(sv.m)), mid(L[0] ? 3 * 8 + L[1] : L[1] * 8 + 3)), [{ transform: 'translate(-50%,-30%) scale(.3)', opacity: 0 }, { transform: 'translate(-50%,-80%) scale(1.15)', opacity: 1, offset: .3 }, { transform: 'translate(-50%,-90%) scale(1)', opacity: 1, offset: .7 }, { transform: 'translate(-50%,-160%) scale(.9)', opacity: 0 }], { duration: 1200, easing: 'ease-out' });
}
function again() {
var a = an(grid, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' });
later(function () {
fresh(); board(); hand(null); sc.textContent = fmt(st.score);
if (a) a.cancel();
an(grid, [{ opacity: 0 }, { opacity: 1 }], { duration: 320 });
}, a ? 280 : 0);
plan(gap + 300);
}
function plan(ms) { pics(); clearTimeout(t); due = Date.now() + ms; t = setTimeout(step, ms); }
function step() {
t = 0;
if (!on || !el.isConnected) { on = false; return; }
var now = Date.now();
if (now - due > 150) { late++; plan(late > 2 ? 4000 : 1200); return; }
late = 0;
if (o.ok && !o.ok()) { plan(1000); return; }
if (held.length) { var hs = held; held = []; for (var i = 0; i < hs.length; i++) hs[i](); now = Date.now(); }
if (now < till) { plan(till - now + 60); return; }
if (n >= o.n || !nx) { again(); return; }
move(nx); n++;
nx = bkdPick(C, st);
plan(gap);
}
return {
go: function () { if (on) return; on = true; plan(o.wait || 900); },
stop: function () { on = false; clearTimeout(t); t = 0; }
};
}
function mount(host, o) {
o = o || {};
var day = o.date || ymd(new Date()), mode = o.mode || 'daily', theme = o.theme != null ? o.theme : autoTheme(day);
var tl = o.tools || {}, game = o.game || null, last = null, stats = o.stats || load(), snd = o.sound != null ? !!o.sound : ls('sb-snd') === '1', vib = ls('sb-vib') !== '0', hp = null;
kcssOn();
var R = h('div', 'sb' + (theme ? ' th-' + theme : '') + (RM ? ' rm' : ''), tpl(theme));
host.appendChild(R);
function q(s) { return R.querySelector(s); }
var grid = q('.sb-grid'), fx = q('.sb-fx'), bd = q('.sb-bd'), fly = q('.sb-fly'), chef = q('.sb-chef'), heat = q('.sb-heat'), glow = q('.sb-glow'), msg = q('.sb-msg'), endEl = q('.sb-end'), tip = q('.sb-tip'), scEl = q('.sb-sc'), flash = q('.sb-flash'), rim = q('.sb-rim');
var slots = [].slice.call(R.querySelectorAll('.sb-slot')), ords = [].slice.call(R.querySelectorAll('.sb-ord'));
var odo = Odo(q('.sb-odo')), cells = [], st, cs = 40, ts = 20, g = 3, pad = 6, tool = '', drag = null, marks = [], shown = 0, tmr = [], mt = 0, avA = null, auE = null, wdE = null, rimL = 0, rimC = 3, rimT = 0, pal = null, wn = h('i', 'sb-wn', '<b></b>'), hintT = 0, hintC = [], hintS = -1;
for (var i = 0; i < 64; i++) { var c = h('i', 'sb-c'); grid.appendChild(c); cells.push(c); }
var cv = h('canvas', 'sb-cv'), g2 = cv.getContext ? cv.getContext('2d') : null, parts = [], pr = 0, paused = 0, dpr = Math.min(2, root.devicePixelRatio || 1), IMG = [], gc = null;
R.appendChild(cv);
for (var k3 = 0; k3 < 6; k3++) (function (k) { var im = new Image(); IMG[k] = im; im.onload = function () { var b = document.createElement('canvas'); b.width = b.height = 96; b.getContext('2d').drawImage(im, 0, 0, 96, 96); b.complete = true; IMG[k] = b; }; im.src = 'data:image/svg+xml,' + encodeURIComponent(iconSvg(k).replace('<svg ', '<svg width="48" height="48" ')); })(k3);
var COIN = D.createElement('canvas');
if (g2) (function (x, n) { COIN.width = COIN.height = n; var r = n / 2, gr = x.createRadialGradient(r * .7, r * .7, 1, r, r, r); gr.addColorStop(0, '#fff6c8'); gr.addColorStop(.6, '#ffd23f'); gr.addColorStop(1, '#c98a00'); x.fillStyle = gr; x.beginPath(); x.arc(r, r, r - 1, 0, 6.283); x.fill(); })(COIN.getContext('2d'), Math.round(22 * dpr));
var PIC = [], npic = 0;
function picUrl(k) { return b3Url(o.art, o.ver, k); }
if (o.art) BKN.forEach(function (n, k) {
var im = new Image();
im.decoding = 'async';
im.onload = function () {
var b = D.createElement('canvas'); b.width = b.height = 96;
try { b.getContext('2d').drawImage(im, 0, 0, 96, 96); } catch (e) { return; }
PIC[k] = b;
if (++npic < 6) return;
b3On(o.art, o.ver);
R.classList.add('b3');
};
im.src = picUrl(k);
});
function decoClip() {
var dc = q('.sb-deco'); if (!dc || !R.isConnected) return;
var r0 = R.getBoundingClientRect(), d = 'M0 0H' + r0.width + 'V' + r0.height + 'H0Z';
[].forEach.call(R.querySelectorAll('.sb-x,.sb-ttl,.sb-snd,.sb-vib,.sb-left,.sb-sc,.sb-heat,.sb-ord,.sb-slot,.sb-tool,.sb-next'), function (e) {
var b = e.getBoundingClientRect(); if (!b.width) return;
d += 'M' + (b.left - r0.left - 4).toFixed(1) + ' ' + (b.top - r0.top - 4).toFixed(1) + 'h' + (b.width + 8).toFixed(1) + 'v' + (b.height + 8).toFixed(1) + 'h' + (-b.width - 8).toFixed(1) + 'Z';
});
dc.style.clipPath = dc.style.webkitClipPath = "path(evenodd,'" + d + "')";
}
function cvFit() { var r = R.getBoundingClientRect(); cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); cv.style.width = r.width + 'px'; cv.style.height = r.height + 'px'; decoClip(); }
function geo() { if (!gc) { gc = { bd: rel(bd), sc: rel(scEl), heat: rel(heat), R: rel(R), ch: rel(chef) }; requestAnimationFrame(function () { gc = null; }); } return gc; }
var fq0 = ls('sb-fxq'), fxq = /^[0-3]$/.test(fq0 || '') ? +fq0 : 3, fxSet = null, fxCap = 3, fxLast = 0, fxW = [], fxGood = 0, fxN = 0;
function fxQ() { return fxSet != null ? fxSet : fxq; }
function fxSee(dt) {
if (fxSet != null) return;
fxW.push(dt); if (fxW.length < 8) return;
var m = fxW.slice().sort(function (a, b) { return a - b; })[4];
fxW = [];
if (m > 20 && fxq > 0) {
fxCap = fxq - 1;
fxq--; fxGood = 0; ls('sb-fxq', fxq);
for (var i = parts.length - 1; i >= 0; i -= 2) if (parts[i].ty !== 'bk') parts.splice(i, 1);
} else if (m <= 17.5 && fxq < fxCap) { if (++fxGood >= 8) { fxq++; fxGood = 0; ls('sb-fxq', fxq); } }
else fxGood = 0;
}
var fxP = 0;
function probe() {
if (fxP || fxSet != null || fxq >= fxCap) return;
var n = 0, t0 = 0; fxP = 1;
requestAnimationFrame(function f(t) { if (paused || ++n > 72 || fxq) { fxP = 0; return; } if (t0 && t - t0 < 200) fxSee(t - t0); t0 = t; requestAnimationFrame(f); });
}
var PS = {}, P2 = !!root.Path2D;
function pRR(w, r) {
var k = 'r' + w + '|' + r;
if (!PS[k]) { var p = new Path2D(), x = -w / 2; p.moveTo(x + r, x); p.arcTo(x + w, x, x + w, x + w, r); p.arcTo(x + w, x + w, x, x + w, r); p.arcTo(x, x + w, x, x, r); p.arcTo(x, x, x + w, x, r); p.closePath(); PS[k] = p; }
return PS[k];
}
function pStar(z) {
var k = 's' + z;
if (!PS[k]) { var p = new Path2D(); for (var i = 0; i < 8; i++) { var a = i * .785, d = i % 2 ? z * .3 : z; p.lineTo(Math.cos(a) * d, Math.sin(a) * d); } p.closePath(); PS[k] = p; }
return PS[k];
}
function pDot() { if (!PS.o) { PS.o = new Path2D(); PS.o.arc(0, 0, 1, 0, 6.283); } return PS.o; }
function puff(dark) {
var k = dark ? 'pd' : 'pw';
if (!PS[k]) {
var b = D.createElement('canvas'), z = 96;
b.width = b.height = z * 2;
var x = b.getContext('2d'), rg = x.createRadialGradient(z, z, 0, z, z, z);
rg.addColorStop(0, dark ? 'rgba(70,60,55,.85)' : 'rgba(255,255,255,.9)'); rg.addColorStop(1, dark ? 'rgba(70,60,55,0)' : 'rgba(255,255,255,0)');
x.fillStyle = rg; x.fillRect(0, 0, z * 2, z * 2); PS[k] = b;
}
return PS[k];
}
function flm() {
if (!PS.fl) {
var b = D.createElement('canvas'), x, gr;
b.width = 48; b.height = 64; x = b.getContext('2d');
gr = x.createRadialGradient(24, 47, 2, 24, 42, 36);
gr.addColorStop(0, '#fffbe0'); gr.addColorStop(.32, '#ffd23f'); gr.addColorStop(.68, '#ff7a1a'); gr.addColorStop(1, 'rgba(226,44,18,.15)');
x.fillStyle = gr; x.beginPath(); x.moveTo(24, 1); x.bezierCurveTo(29, 18, 45, 28, 43, 44); x.bezierCurveTo(42, 56, 33, 63, 24, 63); x.bezierCurveTo(15, 63, 6, 56, 5, 44); x.bezierCurveTo(3, 28, 19, 18, 24, 1); x.fill();
PS.fl = b;
}
return PS.fl;
}
function cmt() {
if (!PS.cm) {
var b = D.createElement('canvas'), x, gr;
b.width = 120; b.height = 20; x = b.getContext('2d');
gr = x.createLinearGradient(0, 0, 120, 0);
gr.addColorStop(0, 'rgba(255,170,50,0)'); gr.addColorStop(.72, 'rgba(255,222,120,.92)'); gr.addColorStop(1, '#fff');
x.fillStyle = gr; x.beginPath(); x.moveTo(0, 10); x.lineTo(110, 3); x.arc(110, 10, 7, -1.571, 1.571); x.closePath(); x.fill();
PS.cm = b;
}
return PS.cm;
}
if (P2 && !RM) (root.requestIdleCallback || function (f) { return setTimeout(f, 300); })(function () { puff(0); puff(1); pDot(); pStar(8); pStar(11); pRR(10, 3); flm(); cmt(); });
function afterPaint(f) { var s0 = st; requestAnimationFrame(function () { tmr.push(setTimeout(function () { if (st === s0 && !paused) f(); }, 0)); }); }
function endNext(f, el) { var s0 = st; requestAnimationFrame(function () { setTimeout(function () { if (st === s0 && el.isConnected) f(); }, 0); }); }
function Pt(p) {
this.ty = p.ty; this.c = p.c || ''; this.st = p.st ? 1 : 0; this.k = p.k | 0;
this.x = +p.x || 0; this.y = +p.y || 0; this.dx = +p.dx || 0; this.dy = +p.dy || 0; this.vx = +p.vx || 0; this.rot = +p.rot || 0; this.r = +p.r || 0; this.z = +p.z || 0;
this.cx = +p.cx || 0; this.cy = +p.cy || 0; this.tx = +p.tx || 0; this.ty2 = +p.ty2 || 0; this.d = +p.d || 1; this.t0 = 0;
}
function emit(p) {
if (RM || !g2 || parts.length > 360 || (p.ty === 'bk' && !C1[p.k])) return;
var q2 = fxQ();
if (q2 < 3) { if (!q2) { probe(); return; } var kp = p.ty === 'bk' || p.ty === 'coin' ? (q2 > 1 ? 1 : 2) : q2 > 1 ? 2 : 4; if (fxN++ % kp) return; }
var n = new Pt(p); n.t0 = performance.now() + (+p.dl || 0); parts.push(n); if (!pr) pr = requestAnimationFrame(tick);
}
function rr(x, y, w, hh, r) { g2.beginPath(); g2.moveTo(x + r, y); g2.arcTo(x + w, y, x + w, y + hh, r); g2.arcTo(x + w, y + hh, x, y + hh, r); g2.arcTo(x, y + hh, x, y, r); g2.arcTo(x, y, x + w, y, r); g2.closePath(); }
function star(z) { g2.beginPath(); for (var i = 0; i < 8; i++) { var a = i * .785, d = i % 2 ? z * .3 : z; g2.lineTo(Math.cos(a) * d, Math.sin(a) * d); } g2.closePath(); }
function tick(now) {
pr = 0; if (paused) return;
var c = g2, i, p, t, e, z, a;
if (fxLast && now - fxLast < 200) fxSee(now - fxLast); fxLast = now;
c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
var qr = P2 ? pRR(cs, cs * .26) : null, q10 = P2 ? pRR(10, 3) : null, lz = 0, lst = null, sz;
for (i = parts.length - 1; i >= 0; i--) {
p = parts[i]; t = (now - p.t0) / p.d;
if (t >= 1) { parts.splice(i, 1); continue; }
var pre = t < 0;
if (pre) { if (p.ty !== 'bk') continue; t = 0; }
c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalAlpha = 1;
if (p.ty === 'bk') {
z = t < .15 ? 1 + t / .6 : 1.25 * Math.pow(1 - (t - .15) / .85, 1.3);
c.globalAlpha = t < .5 ? 1 : 2 - t * 2; c.translate(p.x + cs / 2 + p.vx * t, p.y + cs / 2 + 30 * t * t); c.rotate(p.rot * t); c.scale(z, z);
if (npic >= 6) c.drawImage(PIC[p.k], -cs / 2, -cs / 2, cs, cs);
else {
var gr = c.createLinearGradient(0, -cs / 2, 0, cs / 2); gr.addColorStop(0, C1[p.k]); gr.addColorStop(1, C2[p.k]);
c.fillStyle = gr; rr(-cs / 2, -cs / 2, cs, cs, cs * .26); c.fill();
if (IMG[p.k].complete) c.drawImage(IMG[p.k], -cs * .32, -cs * .32, cs * .64, cs * .64);
}
if (!pre && t < .22) { c.globalAlpha = 1 - t / .22; c.fillStyle = '#fffbe8'; if (P2) c.fill(qr); else { rr(-cs / 2, -cs / 2, cs, cs, cs * .26); c.fill(); } }
} else if (p.ty === 'stm' || p.ty === 'smk') {
e = 1 - (1 - t) * (1 - t); z = cs * .55 * (.4 + 1.2 * e);
c.globalAlpha = t < .25 ? t * 3.2 : .8 * (1 - (t - .25) / .75); c.translate(p.x, p.y - 50 * e);
c.drawImage(puff(p.ty === 'smk'), -z, -z, z * 2, z * 2);
} else if (p.ty === 'cf') {
c.translate(p.x + p.dx * t, p.y + p.dy * (t * .4 + t * t * .6)); c.rotate(p.r * t); c.fillStyle = p.c; c.fillRect(-4, -6.5, 8, 13);
} else if (p.ty === 'em') {
e = 1 - (1 - t) * (1 - t); c.globalAlpha = 1 - t; c.translate(p.x + p.dx * e, p.y + p.dy * e);
if (P2) { z = 7 * (1 - t) + 1; a = 3 * (1 - t) + .6; c.scale(z, z); c.fillStyle = 'rgba(255,122,26,.35)'; c.fill(pDot()); c.scale(a / z, a / z); c.fillStyle = '#ffb640'; c.fill(pDot()); }
else { c.fillStyle = 'rgba(255,122,26,.35)'; c.beginPath(); c.arc(0, 0, 7 * (1 - t) + 1, 0, 6.283); c.fill(); c.fillStyle = '#ffb640'; c.beginPath(); c.arc(0, 0, 3 * (1 - t) + .6, 0, 6.283); c.fill(); }
} else if (p.ty === 'coin') {
e = t * t * (3 - 2 * t); a = 1 - e; z = 1 - .35 * e;
c.globalAlpha = t > .85 ? (1 - t) / .15 : 1; c.translate(a * a * p.x + 2 * a * e * p.cx + e * e * p.tx, a * a * p.y + 2 * a * e * p.cy + e * e * p.ty2);
c.drawImage(COIN, -11 * z, -11 * z, 22 * z, 22 * z);
} else if (p.ty === 'fl') {
e = 1 - (1 - t) * (1 - t); z = p.r * (t < .2 ? .4 + 3 * t : 1 - (t - .2) * .75);
c.globalAlpha = t < .55 ? 1 : (1 - t) / .45; c.translate(p.x + p.dx * e, p.y + p.dy * e);
c.drawImage(flm(), -12 * z, -32 * z, 24 * z, 32 * z);
} else if (p.ty === 'cm') {
e = t * t; c.globalAlpha = t > .85 ? (1 - t) / .15 : 1; c.translate(p.x + p.dx * e, p.y + p.dy * e); c.rotate(p.r);
c.drawImage(cmt(), -110, -10);
} else if (p.ty === 'rg') {
e = 1 - (1 - t) * (1 - t); c.globalAlpha = 1 - t; c.translate(p.x, p.y); c.scale(1, p.z || 1);
c.lineWidth = 3.5 * (1 - t) + .8; c.strokeStyle = p.c; c.beginPath(); c.arc(0, 0, 6 + p.r * e, 0, 6.283); c.stroke();
} else {
if (p.ty === 'bs') { e = t < .55 ? 1 - Math.pow(1 - t / .55, 2) : 1 + (t - .55) * .44; z = t < .55 ? .4 + 1.27 * t : 1.1 * (1 - (t - .55) / .45); c.globalAlpha = t < .55 ? 1 : 1 - (t - .55) / .45; c.translate(p.x + p.dx * e, p.y + p.dy * e + (t > .55 ? (t - .55) * 42 : 0)); }
else { e = 1 - Math.pow(1 - t, 3); z = 1 - e; c.globalAlpha = 1 - t * .5; c.translate(p.x + p.dx * e, p.y + p.dy * e); c.rotate((p.r || 0) * e); }
c.scale(z, z); c.fillStyle = p.c;
if (P2) { if (p.st) { sz = p.z || 8; if (sz !== lz) { lz = sz; lst = pStar(sz); } c.fill(lst); } else c.fill(q10); } else { if (p.st) star(p.z || 8); else rr(-5, -5, 10, 10, 3); c.fill(); }
}
}
c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
if (parts.length) pr = requestAnimationFrame(tick); else c.clearRect(0, 0, cv.width, cv.height);
}
function charSvg() {
var f = (root.CHAR_ART ? function (l) { return root.CHAR_ART(l, root.LOOK_ART || {}, {}); } : null);
return (f ? f(o.look || {}) : '').replace('</g><g class="cp-fx">', FACE + '</g><g class="cp-fx">');
}
function avIn(el, m) {
var a = el && el.firstChild; if (!a || a.className !== 'sb-av') return;
if (o.avatar) { if (a._m === m) return; a._m = m; try { o.avatar(a, m); } catch (e) { } }
else if (!a.firstChild) a.innerHTML = charSvg();
}
chef.innerHTML = '<div class="sb-av"></div>'; if (!o.avatar) chef.classList.add('own'); avIn(chef, 'idle');
if (o.cheer && o.cheer.length) q('.sb-cheer').innerHTML = o.cheer.map(function (s) { return '<i>' + s + '</i>'; }).join('');
requestAnimationFrame(decoClip); setTimeout(decoClip, 700);
if (root.addEventListener) root.addEventListener('resize', function rs() { if (!R.isConnected) return root.removeEventListener('resize', rs); requestAnimationFrame(decoClip); });
function mood(m, ms, el) {
el = el || chef; ['dance', 'joy', 'sad', 'party'].forEach(function (c) { if (c !== m) el.classList.remove(c); });
if (m) el.classList.add(m);
if (!(el === chef && endEl.classList.contains('on'))) avIn(el, m || 'idle');
if (el === chef && !RM && (m === 'dance' || m === 'joy' || m === 'party')) [].forEach.call(R.querySelectorAll('.sb-cheer i'), function (e, i) { an(e, [{ transform: 'none' }, { transform: 'translateY(-14px) rotate(' + (i % 2 ? 10 : -10) + 'deg) scale(1.1)' }, { transform: 'none' }], { duration: 560, delay: i * 90, easing: 'cubic-bezier(.3,1.6,.5,1)' }); });
if (el === chef) { clearTimeout(mt); if (ms) mt = setTimeout(function () { mood(''); }, ms); }
}
function poseOff() {
if (avA) { avA.onfinish = null; avA.cancel(); avA = null; }
chef.classList.remove('sb-pose');
if (auE && auE.parentNode) auE.parentNode.removeChild(auE);
auE = null;
}
function pose(nm, m) {
var a = chef.firstChild, p = POSE[nm], can = !RM && a && a.animate, from = can ? getComputedStyle(a).transform || 'none' : 'none', k = R.classList.contains('short') ? .62 : 1, kf, i, f, nx;
poseOff();
mood(m, p.ms + 120);
if (!can) return;
kf = [{ offset: 0, transform: from, easing: 'ease-out' }];
for (i = 0; i < p.f.length; i++) {
f = p.f[i]; nx = p.f[i + 1];
kf.push({ offset: f[0], transform: 'translate(' + f[1] + 'px,' + (f[2] * k).toFixed(1) + 'px) rotate(' + f[3] + 'deg) scale(' + f[4] + ',' + f[5] + ')', easing: !nx || nx[2] < f[2] ? 'cubic-bezier(.2,.6,.35,1)' : 'cubic-bezier(.55,0,.85,.45)' });
}
chef.classList.add('sb-pose');
avA = a.animate(kf, { duration: p.ms });
avA.onfinish = function () { avA = null; clearTimeout(mt); mood(''); chef.classList.remove('sb-pose'); };
}
function sfx(n, c) {
if (!snd) return;
if (n === 'pick') tone(660, .07, 'triangle', 0, .05, 880);
else if (n === 'put') tone(330, .1, 'triangle', 0, .09, 200);
else if (n === 'clear') for (var i = 0; i < 3; i++) tone(523 * Math.pow(2, (i * 4 + Math.min(c, 8) * 2 + Math.max(c - 8, 0) * .75) / 12), .16, 'square', i * .06, .035);
else if (n === 'serve') { tone(988, .18, 'sine', 0, .09); tone(1319, .3, 'sine', .11, .09); }
else if (n === 'win') [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, .22, 'triangle', i * .1, .09); });
else if (n === 'end') [392, 330, 262].forEach(function (f, i) { tone(f, .26, 'triangle', i * .16, .08); });
else if (n === 'no') tone(200, .14, 'sawtooth', 0, .03, 150);
else if (n === 'hit') tone(140, .2, 'square', 0, .07, 60);
}
function sndBtn() { var b = q('.sb-snd'); b.innerHTML = snd ? IC.on : IC.off; b.setAttribute('aria-label', snd ? 'ปิดเสียง' : 'เปิดเสียง'); b.classList.toggle('on', snd); }
function vibBtn() { var b = q('.sb-vib'); b.innerHTML = vib ? IC.von : IC.voff; b.setAttribute('aria-label', vib ? 'ปิดการสั่น' : 'เปิดการสั่น'); b.classList.toggle('on', vib); }
function bz(p) { if (vib) buzz(p); }
var hpWant = false, hpAt = 0;
function hpMake() {
try {
if (!hp) hp = document.querySelector('label.sb-hp');
if (!hp) { hp = document.createElement('label'); hp.className = 'sb-hp'; hp.setAttribute('aria-hidden', 'true'); hp.style.display = 'none'; hp.innerHTML = '<input type="checkbox" switch tabindex="-1">'; document.body.appendChild(hp); }
} catch (e) { }
}
function hap() {
if (!vib) return;
try { hpMake(); hp.click(); } catch (e) { }
}
function hapUp(e) {
if (e && e.pointerType === 'touch' && Date.now() - hpAt > 80) hpWant = true;
else hap();
}
function hpEnd() { hpAt = Date.now(); if (hpWant) { hpWant = false; hap(); } }
function hpStart(e) { hpWant = false; if (e.target && e.target.addEventListener) e.target.addEventListener('touchend', hpEnd, { once: true, passive: true }); }
var LAND_SIDE = 320, LAND_MQ = root.matchMedia ? root.matchMedia('(orientation: landscape) and (max-height: 500px) and (min-width: 481px)') : null;
function fit() {
cvFit(); gc = null;
var r = R.getBoundingClientRect(), land = !!(LAND_MQ && LAND_MQ.matches), short = land || r.height < 700;
var side = r.width >= 660 ? LAND_SIDE : Math.max(232, Math.floor(r.width * .48));
R.classList.toggle('land', land);
R.classList.toggle('short', short);
var res = 46 + (short ? 66 : 104) + 62 + 104 + 48 + 64;
if (land) {
var cp = root.getComputedStyle(R), pv = (parseFloat(cp.paddingTop) || 0) + (parseFloat(cp.paddingBottom) || 0), ph = (parseFloat(cp.paddingLeft) || 0) + (parseFloat(cp.paddingRight) || 0);
cs = Math.max(22, Math.min(48, Math.floor((r.height - pv - 12 - 7 * g) / 8), Math.floor((r.width - ph - side - 12 - 12 - 7 * g) / 8)));
R.style.setProperty('--lz', r.width < 660 ? String(Math.max(.7, Math.min(1, Math.round((r.width - ph - 24 - 8 * cs - 7 * g) / LAND_SIDE * 100) / 100))) : '1');
} else cs = Math.max(26, Math.min(48, Math.floor((r.width - 28 - 12 - 7 * g) / 8), Math.floor((r.height - res - 12 - 7 * g) / 8)));
R.style.setProperty('--cs', cs + 'px');
ts = Math.max(12, Math.min(20, Math.floor((slots[0].clientWidth - 12) / 5)));
if (land) ts = Math.max(10, Math.min(ts, Math.floor((slots[0].clientHeight - 16) / 5)));
if (st) drawTray();
}
function P(x) { return pad + x * (cs + g); }
function spawn(cls, html, par) { var e = h('i', cls, html); (par || fx).appendChild(e); return e; }
function rel(el) { var a = el.getBoundingClientRect(), b = R.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height, W: b.width, H: b.height }; }
function drawTray(fresh) {
for (var i = 0; i < 3; i++) {
var sl = slots[i], pc = st.hand[i];
sl.innerHTML = pc ? pieceHtml(pc, ts, 2) : '';
sl.classList.toggle('no', !!pc && !C.anyFit(st.b, pc.s));
if (fresh === i && pc && !RM) an(sl.firstChild, [{ transform: 'translateY(26px) scale(.2)', opacity: 0 }, { transform: 'scale(1.12)', opacity: 1, offset: .6 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.3,1.4,.5,1)' });
}
var nx = st.qi < st.n ? st.p[st.qi] : null;
q('.sb-next i').innerHTML = nx ? pieceHtml(nx, 8, 1) : '';
}
function drawOrd(o2, fresh) {
var m = M[st.od[st.ord[o2]]], c = ords[o2];
c.innerHTML = '<i class="sb-dm">' + dwImg(dishM(st.od[st.ord[o2]])) + '</i><div class="sb-ot"><b>' + m.sh + '</b><span>' + m.need.map(function (n, k) { return n ? '<i class="sb-ki k' + k + '"></i>' + n : ''; }).join('') + '</span></div><em>+' + m.pts + '</em>';
if (fresh && !RM) an(c, [{ transform: 'translateY(-16px) scale(.85)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1, offset: .6 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.3,1.3,.5,1)' });
}
function topOf(cb) { for (var i = 0; st.rule === 3 && i < TOP.length; i++) if (cb >= TOP[i][0]) return TOP[i]; return null; }
function heatUp(up) {
var cb = st.combo, fl = q('.sb-fl'), hb = q('.sb-heat b'), tp = topOf(cb), rt = tp ? tp[0] : 0;
fl.style.transform = 'scale(' + (cb ? .55 + Math.min(cb, 8) * .13 : .32) + ')'; fl.style.opacity = cb ? 1 : .35;
hb.textContent = '×' + (cb ? 1 + (cb - 1) * .5 : 1);
q('.sb-heat span').textContent = cb ? 'คอมโบ ' + cb : 'คอมโบ';
heat.classList.toggle('hot', cb >= 3);
var rl = RM || !fxQ() || cb < 3 ? 0 : Math.min(cb, 5);
if (!rl) rt = 0;
if (rl !== rimL || rt !== rimT) { rimL = rl; rimT = rt; rim.className = 'sb-rim' + (rl ? ' on' : '') + ' l' + (rl || rimC) + (rt ? ' tp t' + rt : '') + (fxQ() < 2 ? ' still' : ''); if (rl) rimC = rl; }
if (!up || cb < 2 || RM) return;
an(hb, [{ transform: 'scale(1)' }, { transform: 'scale(1.6)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,1.5,.5,1)' });
var r = geo().heat;
for (var i = 0; i < 8; i++) emit({ ty: 'em', x: r.x + r.w / 2 + (Math.random() - .5) * 34, y: r.y + 34, dx: (Math.random() - .5) * 34, dy: -50 - Math.random() * 34, d: 700 + Math.random() * 300 });
}
function left() { var n = Math.max(0, st.n - st.used), fin = q('.sb-fin'); q('.sb-left b').textContent = st.endless ? st.used : n; q('.sb-left').hidden = !!st.endless; fin.hidden = !st.endless; fin.innerHTML = '<b>จบรอบ</b><span>วางแล้ว ' + st.used + '</span>'; R.classList.toggle('low', !st.endless && n <= 5); }
function tools() {
[['h', (st.tools.h | 0) + (st.tools.a | 0)], ['s', (st.tools.s | 0) + (st.tools.a | 0)]].forEach(function (t) { var b = q('.sb-tool[data-t="' + t[0] + '"]'); b.querySelector('em').textContent = t[1]; b.classList.toggle('off', !t[1]); });
}
function best() {
var dd = stats.days[day], sm = q('.sb-sc small');
if (st && st.rule > 1) { sm.innerHTML = '<b class="sb-fv">ไฟ ' + st.fire + (C.fireRest(st) ? ' พักเตา' : '') + ' · อีก ' + C.fireLeft(st) + ' ชิ้น</b> · สถิติ ' + fmt(st.fl0 ? stats.best : stats.fbest); return; }
sm.textContent = 'สถิติ ' + fmt(stats.best) + (mode === 'daily' && dd ? ' · วันนี้ ' + fmt(dd.best) : '');
}
function drawAll() {
for (var i = 0; i < 64; i++) cells[i].className = st.b[i] < 0 ? 'sb-c' : 'sb-c f k' + st.b[i];
drawTray(); drawOrd(0); drawOrd(1); heatUp(); left(); tools(); best(); warnMark();
}
function warnMark() {
var c = st && st.rule === 3 ? st.warnC : -1;
if (c < 0 || st.b[c] === C.BURNT) { if (wn.parentNode) wn.parentNode.removeChild(wn); return; }
wn.classList.toggle('cov', st.b[c] >= 0);
wn.firstChild.textContent = st.warnAt - st.used;
if (wn.parentNode !== cells[c]) cells[c].appendChild(wn);
}
function start(m, gm) {
parts.length = 0; paused = 0;
if (gm) { game = gm; day = gm.day || day; if (gm.stats) { stats = gm.stats; stats.days = stats.days || {}; } }
mode = game ? (game.n ? 'daily' : 'free') : m || mode;
tmr.forEach(clearTimeout); tmr = []; fx.innerHTML = ''; fly.innerHTML = '';
var back = game && game.resume ? revive(game.seed, { tools: game.tools | 0, endless: !!game.endless }, game.resume) : null;
if (game) game.resume = null;
var up = lift(back);
st = back || (game ? C.create(game.seed, { tools: game.tools | 0, endless: !!game.endless }) : C.create(mode === 'daily' ? 'd' + day : 'f3|' + day + '|' + Date.now().toString(36) + Math.floor(Math.random() * 1e6), { hammer: tl.hammer | 0, swap: tl.swap | 0, endless: mode !== 'daily' }));
clearHint(); shown = 0; tool = ''; R.classList.remove('t-h', 't-s'); endEl.classList.remove('on'); msgOff(); tip.style.opacity = back ? 0 : '';
var dt = day.split('-');
q('.sb-mode').textContent = mode === 'daily' ? 'โจทย์ ' + (+dt[2]) + ' ' + TH[+dt[1] - 1] + (game && game.n ? ' · รอบ ' + game.n + '/5' : '') : /\|ez$/.test(st.seed) ? 'เล่นเอง · รอบนี้เริ่มง่ายขึ้น' : st.rule > 1 ? 'เล่นเอง · ไฟแรงขึ้นทุก ' + C.FIRE.every + ' ชิ้น' : 'เล่นเอง · ไม่จำกัดชิ้น';
odo.set(st.score); poseOff(); mood(''); drawAll();
if (back && st.stuck) stuck();
else if (up) msgOn('<b>รอบนี้เปลี่ยนเป็นแบบใหม่แล้ว</b>ไฟเริ่มที่ระดับ ' + st.fire + ' แรงขึ้นทุก ' + C.FIRE.every + ' ชิ้น · กระดานและคะแนนเดิมอยู่ครบ<button type="button" class="sb-goon">เล่นต่อ</button>');
if (up) keep();
}
function keep(clear) {
if (!o.keep || !st || (!clear && (st.over || shown))) return;
try { o.keep(mode, clear || !st.log.length ? null : { seed: st.seed, day: day, n: game ? game.n | 0 : 0, log: st.log, score: st.score, used: st.used, combo: st.combo }); } catch (e) { }
}
function away(e) {
if (!R.isConnected) { root.removeEventListener('pagehide', away); D.removeEventListener('visibilitychange', away); return; }
if (e.type === 'pagehide' || D.visibilityState === 'hidden') keep();
}
root.addEventListener('pagehide', away); D.addEventListener('visibilitychange', away);
function msgOn(t, btn) { msg.innerHTML = t + (btn ? '<button type="button" class="sb-quit">' + btn + '</button>' : ''); msg.classList.add('on'); }
function msgOff() { msg.classList.remove('on'); }
function setTool(t) {
clearHint();
tool = !t || tool === t ? '' : t;
R.classList.toggle('t-h', tool === 'h'); R.classList.toggle('t-s', tool === 's');
if (tool) msgOn(tool === 'h' ? 'แตะช่องที่อยากทุบ ทุบเป็นรูปบวก 5 ช่อง' : 'แตะชิ้นในถาดที่อยากเปลี่ยน'); else if (st && st.stuck) stuck(); else msgOff();
}
function clearHint() {
if (hintT) { clearTimeout(hintT); hintT = 0; }
for (var i = 0; i < hintC.length; i++) if (cells[hintC[i]]) cells[hintC[i]].classList.remove('hint');
hintC = [];
if (hintS >= 0 && slots[hintS]) slots[hintS].classList.remove('hint');
hintS = -1;
}
function showHint() {
if (!st || st.over || shown) return;
clearHint();
var m = bkdPick(C, st);
if (!m) { stuck(); return; }
var pc = st.hand[m.s], sh = pc && C.SHAPES[pc.s];
if (!sh) return;
hintS = m.s;
if (slots[hintS]) slots[hintS].classList.add('hint');
for (var i = 0; i < sh.n; i++) {
var ci = (m.y + sh.c[i][1]) * W + (m.x + sh.c[i][0]);
if (cells[ci]) { cells[ci].classList.add('hint'); hintC.push(ci); }
}
sfx('pick');
hintT = setTimeout(clearHint, 2800);
}
function stuck() { msgOn('<b>วางไม่ได้แล้ว</b>ใช้ค้อนหรือเปลี่ยนชิ้นต่อได้', 'จบรอบ'); sfx('no'); }
function unmark() {
for (var i = 0; i < marks.length; i++) { var c = marks[i]; cells[c].className = st.b[c] < 0 ? 'sb-c' : 'sb-c f k' + st.b[c]; }
marks = []; ords[0].classList.remove('hit'); ords[1].classList.remove('hit');
}
function preview(x, y) {
unmark();
drag.ok = C.fits(st.b, drag.pc.s, x, y);
if (!drag.ok) return;
var r = C.place(C.clone(st), drag.s, x, y, true), i;
for (i = 0; i < r.cells.length; i++) { cells[r.cells[i]].className = 'sb-c gh k' + drag.pc.k; marks.push(r.cells[i]); }
for (i = 0; i < r.gone.length; i++) { cells[r.gone[i]].className += ' ln'; if (marks.indexOf(r.gone[i]) < 0) marks.push(r.gone[i]); }
for (i = 0; i < r.served.length; i++) ords[r.served[i].o].classList.add('hit');
}
function frame() {
var d = drag;
if (!d) return;
d.raf = 0;
var x = d.cx - d.w / 2, y = d.cy - d.h - d.lift;
d.el.style.transform = 'translate3d(' + (x - d.rr.left) + 'px,' + (y - d.rr.top) + 'px,0)';
var gx = Math.round((x - d.gr.left - pad) / (cs + g)), gy = Math.round((y - d.gr.top - pad) / (cs + g));
if (gx !== d.gx || gy !== d.gy) { d.gx = gx; d.gy = gy; preview(gx, gy); }
}
function onDown(e) {
if (!st || shown) return;
var sl = e.target.closest('.sb-slot'), cl = e.target.closest('.sb-c');
if (tool === 'h' && cl && cl.parentNode === grid) { doHammer(cells.indexOf(cl)); return; }
if (!sl || st.over || drag) return;
var s = +sl.getAttribute('data-s'), pc = st.hand[s];
if (!pc) return;
if (tool === 's') { doSwap(s); return; }
if (tool) setTool('');
clearHint();
e.preventDefault();
try { sl.setPointerCapture(e.pointerId); } catch (x) { }
var sh = C.SHAPES[pc.s], el = h('div', 'sb-drag', pieceHtml(pc, cs, g));
R.appendChild(el);
drag = { s: s, pc: pc, el: el, sl: sl, w: sh.w * (cs + g) - g, h: sh.h * (cs + g) - g, gx: -9, gy: -9, ok: false, gr: grid.getBoundingClientRect(), rr: R.getBoundingClientRect(), lift: Math.max(54, cs * 1.35), cx: e.clientX, cy: e.clientY, id: e.pointerId };
sl.classList.add('lift'); tip.style.opacity = 0; sfx('pick');
an(el.firstChild, [{ transform: 'scale(.45)' }, { transform: 'scale(1.16)', offset: .6 }, { transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.3,1.4,.5,1)' });
frame();
}
function onMove(e) { if (!drag || e.pointerId !== drag.id) return; drag.cx = e.clientX; drag.cy = e.clientY; if (!drag.raf) drag.raf = requestAnimationFrame(frame); }
function onUp(e) {
var d = drag;
if (!d || (e && e.pointerId !== d.id)) return; geo();
if (d.raf) { cancelAnimationFrame(d.raf); frame(); }
drag = null; unmark(); d.sl.classList.remove('lift');
if (d.ok && C.fits(st.b, d.pc.s, d.gx, d.gy)) { d.el.parentNode.removeChild(d.el); var res3 = doPlace(d.s, d.gx, d.gy); if (res3 && res3.lines.length) hapUp(e); return; }
var r = d.sl.getBoundingClientRect();
go(d.el, [{ transform: d.el.style.transform }, { transform: 'translate3d(' + (r.left + r.width / 2 - d.w / 2 - d.rr.left) + 'px,' + (r.top + r.height / 2 - d.h / 2 - d.rr.top) + 'px,0) scale(.4)', opacity: .2 }], { duration: 240, easing: 'ease-in' });
sfx('no');
}
function doPlace(s, x, y) {
clearHint();
geo();
var shp = st.hand[s] && C.SHAPES[st.hand[s].s], before = st.score, res = shp && C.place(st, s, x, y), i;
if (!res) return null;
tip.style.opacity = 0;
for (i = 0; i < res.cells.length; i++) {
var c = cells[res.cells[i]];
c.className = 'sb-c f k' + res.k;
if (!RM) an(c, [{ transform: 'scale(1.2)' }, { transform: 'scale(.82)', offset: .35 }, { transform: 'scale(1.07)', offset: .7 }, { transform: 'scale(1)' }], { duration: 340, delay: i * 14, easing: 'ease-out' });
}
sfx('put');
var cx = P(x) + (shp.w * (cs + g) - g) / 2, cy = P(y) + (shp.h * (cs + g) - g) / 2;
var ring = spawn('sb-ring');
if (!RM) go(ring, [{ transform: 'translate(' + (cx - 30) + 'px,' + (cy - 10) + 'px) scale(.3)', opacity: .9 }, { transform: 'translate(' + (cx - 30) + 'px,' + (cy - 10) + 'px) scale(1.5)', opacity: 0 }], { duration: 420, easing: 'ease-out' }); else ring.parentNode.removeChild(ring);
var pt = spawn('sb-pts', '+' + res.gain + (res.mult > 1 ? '<small>×' + res.mult + '</small>' : ''));
go(pt, [{ transform: 'translate(' + (cx - 30) + 'px,' + (cy - 6) + 'px) scale(.5)', opacity: 0 }, { transform: 'translate(' + (cx - 30) + 'px,' + (cy - 30) + 'px) scale(1.15)', opacity: 1, offset: .3 }, { transform: 'translate(' + (cx - 30) + 'px,' + (cy - 64) + 'px) scale(1)', opacity: 0 }], { duration: 1000, easing: 'ease-out', fill: 'both' });
if (res.lines.length) tmr.push(setTimeout(function () { boom(res, x, y); }, 140));
else odo.to(st.score, 400);
heatUp(res.lines.length > 0); left(); drawTray(s); tools();
if (res.burn >= 0) tmr.push(setTimeout(function () { burnt(res.burn); }, res.lines.length ? 420 : 160));
if (res.fizz >= 0) tmr.push(setTimeout(function () { fizzOut(res.fizz); }, res.lines.length ? 420 : 160));
if (res.fireUp) tmr.push(setTimeout(function () { fireUp(res.fire); }, res.lines.length ? 700 : 200));
if (st.rule > 1) { best(); warnMark(); }
for (i = 0; i < res.served.length; i++) (function (o2) { tmr.push(setTimeout(function () { if (!shown) drawOrd(o2, true); }, 1500)); })(res.served[i].o);
if (st.over) {
tmr.push(setTimeout(function () { word(st.why === 'done' ? 'ครบทุกชิ้นแล้ว!' : st.why === 'cap' ? 'จบรอบ' : 'ครัวเต็มแล้ว!', '', 0); }, res.lines.length ? 900 : 200));
tmr.push(setTimeout(showEnd, res.lines.length ? 2100 : 1300));
} else if (st.stuck) tmr.push(setTimeout(stuck, 600));
keep();
return res;
}
function boom(res, x0, y0) {
var b0 = geo().bd, n = res.gone.length, per = RM ? 0 : Math.max(2, Math.min(4, Math.floor(80 / n))), i, j, L = res.lines, k = L.length;
for (i = 0; i < n; i++) if (st.b[res.gone[i]] < 0 || st.b[res.gone[i]] === C.BURNT) cells[res.gone[i]].className = 'sb-c';
for (i = 0; i < n; i++) {
var c = res.gone[i], x = c % W, y = (c / W) | 0, kk = res.was[c], dl = (Math.abs(x - x0) + Math.abs(y - y0)) * 22, ash = !C1[kk];
if (RM) continue;
if (ash) emit({ ty: 'smk', x: b0.x + P(x) + cs / 2, y: b0.y + P(y) + cs / 2, d: 900, dl: dl });
else emit({ ty: 'bk', x: b0.x + P(x), y: b0.y + P(y), k: kk, vx: (Math.random() - .5) * 26, rot: (Math.random() - .5) * 1.8, d: 520, dl: dl });
for (j = 0; j < per; j++) { var a = Math.random() * 6.283, r = 24 + Math.random() * 50; emit({ ty: 'sp', st: !j, x: b0.x + P(x) + cs / 2, y: b0.y + P(y) + cs / 2, dx: Math.cos(a) * r, dy: Math.sin(a) * r - 16, r: r / 10, c: j ? (ash ? '#8d7f76' : C1[kk]) : '#fff6c8', d: 520 + Math.random() * 260, dl: dl }); }
}
for (i = 0; i < k; i++) {
var col = L[i][0], ix = L[i][1], bw = col ? cs : 8 * cs + 7 * g, bh = col ? 8 * cs + 7 * g : cs, bx = col ? P(ix) : pad, by = col ? pad : P(ix), bm = spawn('sb-beam');
bm.style.width = bw + 'px'; bm.style.height = bh + 'px';
go(bm, [{ transform: 'translate(' + bx + 'px,' + by + 'px) scale(' + (col ? '1,0' : '0,1') + ')', opacity: .95 }, { transform: 'translate(' + bx + 'px,' + by + 'px) scale(1)', opacity: 0 }], { duration: 400, easing: 'ease-out', fill: 'both' });
for (j = 0; j < (RM ? 0 : 3); j++) {
var sx = col ? P(ix) : P(1 + j * 2.5), sy = col ? P(1 + j * 2.5) : P(ix);
emit({ ty: 'stm', x: b0.x + sx + cs * .55, y: b0.y + sy + cs * .55, d: 1050, dl: 120 + j * 90 });
}
var sv2 = null;
for (j = 0; j < res.served.length; j++) if (res.served[j].line === L[i]) sv2 = res.served[j];
dishFly(L[i], sv2, i, res);
}
var cb = res.combo, big = k >= 4 ? 'เทพครัว!' : k === 3 ? 'สุดยอด!' : k === 2 ? 'เยี่ยม!' : '', lv = Math.max(cb, k);
if (res.perfect) big = 'ครัวเกลี้ยง!';
var tp = topOf(cb);
if (big || cb >= 2) word(big || 'คอมโบ ' + cb + '!', big ? (cb >= 2 ? 'คอมโบ ' + cb : '') : tp ? tp[1] : CBW[Math.min(cb, 6)], lv, tp);
lf(res.gone);
shake(k >= 2 || cb >= 3 ? Math.min(7, 2 + k + cb * .6) : 2);
if (lv >= 2) ladder(lv, cb, res);
if (k >= 2 || res.perfect) fxAt(136, function () { party(res.perfect ? 3 : k >= 3 ? 2 : 1); });
afterPaint(function () {
var hero = Math.min(lv, 5);
if (lv >= 4) { pose(hero, 'party'); aura(hero); fxAt(POSE[hero].ms * POSE[hero].land, function () { land(hero); }); }
else if (res.served.length) pose('joy', 'joy');
else if (lv >= 2) pose(lv, 'dance');
});
if (res.served.length) sfx('serve');
sfx('clear', cb); bz(lv >= 5 ? [50, 30, 80, 30, 120, 30, 160] : lv === 4 ? [45, 30, 70, 30, 100] : lv === 3 ? [32, 30, 48, 30, 64] : lv === 2 ? [24, 36, 40] : 18);
}
function dishFly(L, sv2, i, res) {
var b = geo().bd, s = geo().sc, col = L[0], ix = L[1], mid = pad + 4 * cs + 3.5 * g;
var x = b.x + (col ? P(ix) + cs / 2 : mid), y = b.y + (col ? mid : P(ix) + cs / 2), big = !!sv2, cnt = [0, 0, 0, 0, 0, 0], ks = [], j;
if (big) x = Math.max(116, Math.min(b.W - 116, x));
for (j = 0; j < W; j++) { var v = res.was[col ? j * W + ix : ix * W + j]; if (C1[v]) cnt[v]++; }
for (j = 0; j < 3; j++) { var mx = cnt.indexOf(Math.max.apply(null, cnt)); if (cnt[mx] > 0) { ks.push(mx); cnt[mx] = 0; } }
var T0 = 'translate(' + x + 'px,' + y + 'px)', T1 = 'translate(' + (s.x + 46) + 'px,' + (s.y + 30) + 'px)', dl = 150 + i * 150;
tmr.push(setTimeout(function () {
if (shown) return;
var e = spawn('sb-dish' + (big ? ' big' : ''), dwImg(big ? dishM(sv2.m) : dishSvg('#f3e2c4', ks)) + (big ? '<b>' + M[sv2.m].name + '</b><em>เสิร์ฟ! +' + M[sv2.m].pts + '</em>' : ''), fly);
var a = go(e, big ? [{ transform: T0 + ' scale(.2)', opacity: 0 }, { transform: T0 + ' translateY(-34px) scale(1.25)', opacity: 1, offset: .16 }, { transform: T0 + ' translateY(-42px) scale(1)', opacity: 1, offset: .62 }, { transform: T1 + ' scale(.22)', opacity: .3 }]
: [{ transform: T0 + ' scale(.3)', opacity: 0 }, { transform: T0 + ' translateY(-16px) scale(.75)', opacity: 1, offset: .3 }, { transform: T1 + ' scale(.22)', opacity: .4 }], { duration: big ? 1900 : 950, easing: 'cubic-bezier(.45,0,.4,1)', fill: 'both' });
if (a) a.addEventListener('finish', scoreHit); else scoreHit();
}, dl));
if (big) tmr.push(setTimeout(function () { burst(x, y - 44, 16, fly); }, dl + 260));
if (big) for (j = 0; j < 8; j++) emit({ ty: 'coin', x: x + (Math.random() - .5) * 40, y: y - 30, cx: x + (Math.random() - .5) * 160, cy: y - 160 - Math.random() * 80, tx: s.x + 40, ty2: s.y + 16, d: 700 + j * 40, dl: dl + 350 + j * 45 });
}
function scoreHit() { odo.to(st.score, 520); if (!RM) an(scEl, [{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' }); }
function burst(x, y, n, par, cols) {
for (var i = 0; i < n; i++) { var a = i / n * 6.283 + Math.random() * .3, r = 40 + Math.random() * 42; emit({ ty: 'bs', st: !(i % 3), x: x, y: y, dx: Math.cos(a) * r, dy: Math.sin(a) * r, c: (cols || C1)[i % 6], d: 950 + Math.random() * 300 }); }
}
function wy(b) { return b.y + b.h * .03; }
function word(t, sub, lvl, tp) {
var b = geo().bd, hot = lvl >= 2, s = (1 + Math.min(lvl || 0, 6) * .1) * (hot && R.classList.contains('short') ? .78 : 1);
if (hot && wdE && wdE.parentNode) wdE.parentNode.removeChild(wdE);
var e = spawn('sb-word' + (lvl >= 5 ? ' l5' : lvl >= 4 ? ' l4' : lvl >= 3 ? ' l3' : lvl >= 2 ? ' l2' : '') + (tp ? ' tp t' + tp[0] : ''), t + (sub ? '<small>' + sub + '</small>' : ''), fly);
if (hot) wdE = e;
e.style.fontSize = Math.round(36 * s) + 'px';
var T = 'translate(' + (b.x + b.w / 2) + 'px,' + (hot ? wy(b) : b.y + b.h * .42) + 'px) translate(-50%,-50%)';
go(e, [{ transform: T + ' scale(.3) rotate(-12deg)', opacity: 0 }, { transform: T + ' scale(1.2) rotate(4deg)', opacity: 1, offset: .22 }, { transform: T + ' scale(1) rotate(0)', opacity: 1, offset: .7 }, { transform: T + ' translateY(-30px) scale(1)', opacity: 0 }], { duration: 1200, easing: 'ease-out', fill: 'both' });
}
function fxAt(ms, f) { tmr.push(setTimeout(function () { if (!shown && !paused) f(); }, ms)); }
function ladder(lv, cb, res) {
var L = LAD[Math.min(lv, 5)], tp = topOf(cb), tc = tp ? ' tp t' + tp[0] : '';
pal = tp ? tp[2] : null;
fxAt(34, function () { if (cb >= 2) glowUp(cb); if (lv >= 4) edgeFlash(lv); if (L.wave) wave(lv, L.wave, tc); });
fxAt(68, function () { sparkle(L.sp); rings(L.ring, res.gone); if (L.edge) edge(L.edge); });
if (lv >= 4) fxAt(102, function () { rays(lv, tc); stars(L.star); fire(L.fl, L.em); if (L.cm) comets(L.cm); if (res.mult > 1) mul(res.mult, tc); });
}
function glowUp(cb) { if (RM || fxQ() < 2) return; an(glow, [{ opacity: 0 }, { opacity: Math.min(1, .45 + cb * .1), offset: .2 }, { opacity: 0 }], { duration: 950, easing: 'ease-out' }); }
function lf(gone) {
if (RM || !gone.length || fxQ() < 2) return;
var x = 0, y = 0, i;
for (i = 0; i < gone.length; i++) { x += P(gone[i] % W) + cs / 2; y += P((gone[i] / W) | 0) + cs / 2; }
x /= gone.length; y /= gone.length;
go(spawn('sb-lf'), [{ transform: 'translate(' + x + 'px,' + y + 'px) scale(.3)', opacity: .95 }, { transform: 'translate(' + x + 'px,' + y + 'px) scale(1.5)', opacity: 0 }], { duration: 300, easing: 'ease-out', fill: 'both' });
}
function burnt(c) {
if (st.b[c] !== C.BURNT) return;
cells[c].className = 'sb-c f k6';
var b0 = geo().bd;
emit({ ty: 'smk', x: b0.x + P(c % W) + cs / 2, y: b0.y + P((c / W) | 0) + cs / 2, d: 900 });
}
function fizzOut(c) { var b0 = geo().bd; emit({ ty: 'smk', x: b0.x + P(c % W) + cs / 2, y: b0.y + P((c / W) | 0) + cs / 2, d: 900 }); }
function fuAt(e) { var b = geo().bd; e.style.top = Math.round(b.y + b.h * .62 - 10) + 'px'; return e; }
function fireUp(lv) {
var rest = st.fire === lv && C.fireRest(st), hint = st.rule === 3 && lv === C.FIRE3.from;
go(fuAt(spawn('sb-fu', rest ? 'พักเตา<small>ไฟเบาลง ชิ้นเล็กกลับมา</small>' : 'ไฟแรงขึ้น! ระดับ ' + lv + (hint ? '<small>ช่องส้มคือที่ไฟจะลง วางของทับได้</small>' : ''), fly)), [{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1.15)', opacity: 1, offset: .25 }, { transform: 'scale(1)', opacity: 1, offset: .8 }, { transform: 'scale(1)', opacity: 0 }], { duration: rest || hint ? 2200 : 1200, fill: 'both' });
sfx('serve'); bz([20, 30, 40]);
if (RM || rest) return;
if (fxQ() > 1) go(spawn('sb-fire', '', fly), [{ transform: 'translateY(35%) scaleY(.5)', opacity: 0 }, { transform: 'translateY(0) scaleY(1)', opacity: 1, offset: .3 }, { transform: 'translateY(-6%) scaleY(1.08)', opacity: .8, offset: .6 }, { transform: 'translateY(-10%) scaleY(1.1)', opacity: 0 }], { duration: 900, easing: 'ease-out', fill: 'both' });
var r = geo().R;
for (var i = 0; i < 24; i++) emit({ ty: 'em', x: Math.random() * r.w, y: r.h - Math.random() * 120, dx: (Math.random() - .5) * 60, dy: -260 - Math.random() * 300, d: 900 + Math.random() * 500, dl: Math.random() * 300 });
}
function shake(a) { if (RM || fxQ() < 2) return; an(bd, [{ transform: 'none' }, { transform: 'translate(' + -a + 'px,' + a / 2 + 'px)' }, { transform: 'translate(' + a + 'px,' + -a / 2 + 'px)' }, { transform: 'translate(' + -a / 2 + 'px,0)' }, { transform: 'none' }], { duration: 320 }); }
function sparkle(n) {
if (RM) return;
var b = geo().bd, x = b.x + b.w / 2, y = wy(b);
for (var i = 0; i < n; i++) { var a = i / n * 6.283, r = 70 + Math.random() * 60; emit({ ty: 'sp', st: 1, x: x + Math.cos(a) * 40, y: y + Math.sin(a) * 16, dx: Math.cos(a) * r, dy: Math.sin(a) * r * .6 - 10, r: 2, c: i % 2 ? '#fff3a0' : '#ffd23f', d: 700 + Math.random() * 300 }); }
}
function rings(n, gone) {
if (RM || !gone.length) return;
var b = geo().bd, x = 0, y = 0, i;
for (i = 0; i < gone.length; i++) { x += P(gone[i] % W) + cs / 2; y += P((gone[i] / W) | 0) + cs / 2; }
x = b.x + x / gone.length; y = b.y + y / gone.length;
for (i = 0; i < n; i++) emit({ ty: 'rg', x: x, y: y, r: 90 + i * 34, z: 1, c: (pal || RB)[(i * 2 + 1) % 6], d: 460, dl: i * 90 });
}
var RB = ['#ff3b6b', '#ff9f1c', '#ffe14d', '#3ddc84', '#36c5f0', '#9b6bff'];
function wave(lv, n, tc) {
if (RM || fxQ() < 2) return;
for (var i = 0; i < n; i++) go(spawn('sb-wave' + (lv >= 5 ? ' l5' : lv >= 4 ? ' l4' : '') + (tc || '')), [{ transform: 'scale(.97)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .2 }, { transform: 'scale(1.12)', opacity: 0 }], { duration: 700, delay: i * 180, easing: 'ease-out', fill: 'both' });
}
function edge(n) {
var b = geo().bd;
for (var i = 0; i < n; i++) {
var sd = i % 4, u = Math.random(), px = sd < 2 ? b.x + u * b.w : sd === 2 ? b.x : b.x + b.w, py = sd === 0 ? b.y : sd === 1 ? b.y + b.h : b.y + u * b.h;
var vx = sd === 2 ? -1 : sd === 3 ? 1 : u - .5, vy = sd === 0 ? -1 : sd === 1 ? 1 : u - .5, r = 30 + Math.random() * 50;
emit({ ty: 'sp', st: !(i % 3), x: px, y: py, dx: vx * r, dy: vy * r, r: 3, c: (pal || RB)[i % 6], d: 650 + Math.random() * 300 });
}
}
function edgeFlash(lv) { if (!RM && fxQ() > 1) an(flash, [{ opacity: 0 }, { opacity: lv >= 5 ? .8 : .6, offset: .15 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' }); }
function stars(n) {
var r = geo().R, b = geo().bd, cx = b.x + b.w / 2, cy = b.y + b.h / 2;
for (var i = 0; i < n; i++) { var a = i / n * 6.283 + Math.random() * .2, d = Math.max(r.w, r.h) * (.45 + Math.random() * .25); emit({ ty: 'bs', st: 1, z: 11, x: cx, y: cy, dx: Math.cos(a) * d, dy: Math.sin(a) * d, c: (pal || RB)[i % 6], d: 900 + Math.random() * 300 }); }
}
function fire(nf, ne) {
if (RM) return;
var b = geo().bd, i, u, sd, px, py;
for (i = 0; i < nf + ne; i++) {
sd = i % 4; u = Math.random();
px = sd < 2 ? b.x + u * b.w : sd === 2 ? b.x + 2 : b.x + b.w - 2; py = sd === 0 ? b.y + 4 : sd === 1 ? b.y + b.h + 2 : b.y + u * b.h;
if (i < nf) emit({ ty: 'fl', x: px, y: py, dx: (Math.random() - .5) * 14, dy: -22 - Math.random() * 34, r: .7 + Math.random() * .6, d: 520 + Math.random() * 340, dl: Math.random() * 280 });
else emit({ ty: 'em', x: px, y: py, dx: (Math.random() - .5) * 50, dy: -110 - Math.random() * 130, d: 800 + Math.random() * 400, dl: Math.random() * 300 });
}
}
function comets(n) {
if (RM) return;
var r = geo().R, b = geo().bd;
for (var i = 0; i < n; i++) {
var lf2 = i % 2 === 0, x0 = lf2 ? -20 - i * 12 : r.w + 20 + i * 12, y0 = 40 + i * 26, x1 = b.x + b.w * (lf2 ? .2 + i * .05 : .8 - i * .05), y1 = b.y - 6, dl = i * 70, dd = 460;
emit({ ty: 'cm', x: x0, y: y0, dx: x1 - x0, dy: y1 - y0, r: Math.atan2(y1 - y0, x1 - x0), d: dd, dl: dl });
for (var j = 0; j < 3; j++) emit({ ty: 'sp', st: 1, x: x1, y: y1, dx: (Math.random() - .5) * 90, dy: -30 - Math.random() * 50, r: 2, c: (pal || RB)[(i + j) % 6], d: 520, dl: dl + dd * .9 });
}
}
function rays(lv, tc) {
if (RM || fxQ() < 2) return;
var b = geo().bd, e = h('i', 'sb-rays' + (lv >= 5 ? ' l5' : '') + (tc || '')), T = 'translate(' + (b.x + b.w / 2) + 'px,' + wy(b) + 'px)';
fly.insertBefore(e, fly.firstChild);
go(e, [{ transform: T + ' scale(.4) rotate(-20deg)', opacity: 0 }, { transform: T + ' scale(1) rotate(30deg)', opacity: .9, offset: .25 }, { transform: T + ' scale(1.12) rotate(90deg)', opacity: 0 }], { duration: 1050, easing: 'ease-out', fill: 'both' });
}
function aura(lv) {
if (RM || fxQ() < 2) return;
var e = auE = h('i', 'sb-aura' + (lv >= 5 ? ' l5' : ''));
chef.appendChild(e);
go(e, [{ transform: 'scale(.3) rotate(0deg)', opacity: 0 }, { transform: 'scale(1.05) rotate(80deg)', opacity: 1, offset: .22 }, { transform: 'scale(1) rotate(220deg)', opacity: .9, offset: .72 }, { transform: 'scale(1.2) rotate(320deg)', opacity: 0 }], { duration: POSE[lv].ms, easing: 'ease-out', fill: 'both' });
}
function land(lv) {
if (RM) return;
var r = geo().ch, x = r.x + r.w / 2, y = r.y + r.h - 2, n = lv >= 5 ? 12 : 8;
emit({ ty: 'rg', x: x, y: y, r: lv >= 5 ? 58 : 44, z: .3, c: '#ffd23f', d: 420 });
for (var i = 0; i < n; i++) { var a = 3.34 + i / (n - 1) * 2.74, d = 26 + Math.random() * 26; emit({ ty: 'sp', st: !(i % 2), x: x, y: y, dx: Math.cos(a) * d, dy: Math.sin(a) * d * .7, r: 2, c: i % 2 ? '#fff3a0' : '#ffb640', d: 420 + Math.random() * 160 }); }
}
function mul(mult, tc) {
var r = geo().heat, e = spawn('sb-mul' + (tc || ''), '×' + mult, fly);
var T0 = 'translate(' + (r.x - 38) + 'px,' + (r.y + r.h * .55) + 'px) translate(-50%,-50%)', T1 = 'translate(' + (r.x + r.w / 2) + 'px,' + (r.y + r.h * .62) + 'px) translate(-50%,-50%)';
go(e, [{ transform: T0 + ' scale(.2) rotate(-20deg)', opacity: 0 }, { transform: T0 + ' scale(1.25) rotate(6deg)', opacity: 1, offset: .2 }, { transform: T0 + ' scale(1) rotate(0)', opacity: 1, offset: .62 }, { transform: T1 + ' scale(.34)', opacity: .4 }], { duration: 1000, delay: 80, easing: 'ease-in-out', fill: 'both' });
}
function party(n) {
if (RM) return;
var r = geo().R;
for (var i = 0; i <= n; i++) (function (i) { tmr.push(setTimeout(function () { burst(r.w * (.2 + Math.random() * .6), r.h * (.15 + Math.random() * .25), 12, fly, i % 2 ? RB : null); }, 120 + i * 240)); })(i);
for (i = 0; i < 10 + n * 10; i++) emit({ ty: 'cf', x: Math.random() * r.w, y: -20, dx: (Math.random() - .5) * 120, dy: r.h + 40, r: 6 + Math.random() * 9, c: RB[i % 6], d: 1700 + Math.random() * 1200, dl: Math.random() * 500 });
if (n >= 3 && fxQ() > 1) an(flash, [{ opacity: 0 }, { opacity: .6, offset: .2 }, { opacity: 0 }], { duration: 500, easing: 'ease-out' });
}
function doHammer(c) {
var x = c % W, y = (c / W) | 0, hit = C.hammer(st, x, y), i;
if (!hit) return;
setTool('');
for (i = 0; i < hit.length; i++) {
var cc = hit[i][0], T = 'translate(' + P(cc % W) + 'px,' + P((cc / W) | 0) + 'px)';
cells[cc].className = 'sb-c';
if (!C1[hit[i][1]]) emit({ ty: 'smk', x: geo().bd.x + P(cc % W) + cs / 2, y: geo().bd.y + P((cc / W) | 0) + cs / 2, d: 900 });
else if (!RM) go(spawn('sb-bk k' + hit[i][1]), [{ transform: T, opacity: 1 }, { transform: T + ' translateY(30px) rotate(' + (i * 50 - 100) + 'deg) scale(.2)', opacity: 0 }], { duration: 500, easing: 'ease-in', fill: 'both' });
}
var hm = spawn('sb-hm', IC.ham), T2 = 'translate(' + (P(x) - 6) + 'px,' + (P(y) - 30) + 'px)';
go(hm, [{ transform: T2 + ' rotate(-50deg) scale(1.4)', opacity: 0 }, { transform: T2 + ' rotate(20deg) scale(1.4)', opacity: 1, offset: .4 }, { transform: T2 + ' rotate(0) scale(1.3)', opacity: 0 }], { duration: 520, easing: 'ease-in', fill: 'both' });
shake(5); sfx('hit'); bz(20);
drawTray(); tools(); warnMark(); keep();
if (st.over) tmr.push(setTimeout(showEnd, 700)); else if (st.stuck) stuck(); else msgOff();
}
function doSwap(s) {
if (!C.swap(st, s)) return;
setTool(''); drawTray(s); tools(); keep();
if (st.over) tmr.push(setTimeout(showEnd, 700)); else if (st.stuck) stuck(); else msgOff();
}
function fireworks() {
if (RM) return;
var r = geo().R;
for (var i = 0; i < 5; i++) (function (i) { tmr.push(setTimeout(function () { burst(r.w * (.18 + Math.random() * .64), r.h * (.12 + Math.random() * .3), 14, fly, i % 2 ? ['#ffd23f', '#ff7a1a', '#fff3b0', '#ff5d8f', '#7cf1ff', '#b8ff6b'] : null); }, i * 280)); })(i);
for (i = 0; i < 36; i++) emit({ ty: 'cf', x: Math.random() * r.w, y: -20, dx: (Math.random() - .5) * 120, dy: r.h + 40, r: 6 + Math.random() * 9, c: C1[i % 6], d: 1900 + Math.random() * 1400, dl: Math.random() * 700 });
}
function send(res) {
last = res;
var em = endEl.querySelector('.sb-em'), bs = [].slice.call(endEl.querySelectorAll('.sb-again, .sb-alt'));
if (!em) return;
em.className = 'sb-em wait'; em.textContent = 'กำลังบันทึกรอบนี้…';
bs.forEach(function (b) { b.disabled = true; });
var p; try { p = o.onEnd(res, stats); } catch (e) { p = Promise.reject(e); }
Promise.resolve(p).then(function (t) {
if (last !== res) return;
var tx = t && typeof t === 'object' ? t.text : t;
em.className = 'sb-em ok'; em.textContent = tx || 'บันทึกแล้ว';
bs.forEach(function (b) { b.disabled = false; });
if (t && t.find) found(t);
}, function (e) {
if (last !== res) return;
em.className = 'sb-em bad'; em.textContent = (e && e.message) || 'บันทึกรอบนี้ไม่ได้';
var b = h('button', 'sb-resend', 'ส่งใหม่'); b.type = 'button'; em.appendChild(b);
bs.forEach(function (x) { x.disabled = false; });
bz([30, 60, 30]);
});
}
function found(t) {
var old = endEl.querySelector('.sb-find'), em = endEl.querySelector('.sb-em'), c = document.createElement('div');
if (old) old.parentNode.removeChild(old);
if (!em) return;
c.className = 'sb-find' + (t.rare ? ' rare' : '');
c.innerHTML = t.find;
em.parentNode.insertBefore(c, em.nextSibling);
sfx('win'); bz([20, 40, 20]);
tmr.push(setTimeout(fireworks, 300));
}
function showEnd() {
if (shown) return;
shown = 1; setTool(''); msgOff(); keep(true);
rimL = 0; rim.classList.remove('on');
[].forEach.call(fly.querySelectorAll('.sb-fu,.sb-fire,.sb-word,.sb-dish,.sb-mul,.sb-rays'), function (e) { if (e.parentNode) e.parentNode.removeChild(e); });
var fr = st.rule > 1 && !st.fl0, rf = stats.recFire || 2, sc = st.score, prev = (fr ? stats.fbest : stats.best) || 0, dd = stats.days[day] || { best: 0, plays: 0 }, low = fr && st.fire < rf, nb = sc > prev && !low;
if (mode === 'daily') { dd.plays++; dd.best = Math.max(dd.best, sc); stats.days[day] = dd; }
if (fr) { stats.fbest = Math.max(stats.fbest || 0, sc); stats.fire = Math.max(stats.fire || 0, st.fire); }
stats.best = Math.max(stats.best || 0, sc); stats.combo = Math.max(stats.combo || 0, st.maxCombo); stats.served = (stats.served || 0) + st.served.length; stats.plays = (stats.plays || 0) + 1;
if (!o.stats) save(stats);
var res = { mode: mode, day: day, seed: st.seed, score: sc, used: st.used, lines: st.lines, maxCombo: st.maxCombo, served: st.served.slice(), toolsUsed: st.toolsUsed, why: st.why, log: st.log.slice(), newBest: nb };
var cnt = {}, team;
st.served.forEach(function (m) { cnt[m] = (cnt[m] || 0) + 1; });
var ds = Object.keys(cnt).map(function (m) { return '<i>' + dwImg(dishM(+m)) + (cnt[m] > 1 ? '<b>×' + cnt[m] + '</b>' : '') + '</i>'; }).join(''), dishes = ds ? '' : '<span>ยังไม่ได้เสิร์ฟ ลองวางวัตถุดิบตามออเดอร์ให้อยู่แถวเดียวกัน</span>';
team = o.onEnd ? 'กำลังบันทึกรอบนี้…' : mode !== 'daily' ? 'เล่นเองไม่นับเข้าทีม สถิติส่วนตัวยังนับ' : dd.plays <= 5 ? 'นับเข้าทีมแล้ว ' + dd.plays + '/5 รอบวันนี้ · ทีมใช้รอบดีสุดของวัน' : 'วันนี้นับเข้าทีมครบ 5 รอบแล้ว เล่นต่อเก็บสถิติได้';
var tl = o.tell ? o.tell() || '' : '';
endEl.innerHTML = '<div class="sb-ep"><div class="sb-e1"><div class="sb-et">' + (st.why === 'done' ? 'ครบทุกชิ้นแล้ว!' : st.why === 'full' ? 'ครัวเต็มแล้ว!' : st.why === 'cap' ? 'รอบนี้ยาวมาก จบรอบให้แล้ว' : 'จบรอบ') + '</div>' +
'<div class="sb-chef sb-ec' + (o.avatar ? '' : ' own') + '"><div class="sb-av"></div></div><div class="sb-es"><b class="sb-odo"></b></div>' + (st.rule > 1 ? '<div class="sb-ef">' + FLAME + '<span>ไฟถึงระดับ ' + st.fire + '</span></div>' : '') +
'<div class="sb-eb' + (nb ? ' nb' : '') + '">' + (nb ? 'สถิติใหม่!' : low && sc > prev ? 'ไฟถึงระดับ ' + rf + ' จึงนับเป็นสถิติใหม่' : sc === prev ? 'เท่าสถิติเดิม! อีกนิดเดียว' : 'อีก ' + fmt(prev - sc + 1) + ' คะแนนจะทำลายสถิติ') + '</div></div>' +
'<div class="sb-e2"><div class="sb-e3"><div><b>' + st.maxCombo + '</b><span>คอมโบสูงสุด</span></div><div><b>' + st.served.length + '</b><span>เมนูที่เสิร์ฟ</span></div><div><b>' + st.lines + '</b><span>แถวที่เคลียร์</span></div></div>' +
'<div class="sb-ed">' + dishes + '</div><p class="sb-er">' + (fr ? 'สถิติเล่นเองแบบไฟ ' + fmt(stats.fbest) + ' · ไฟสูงสุด ระดับ ' + stats.fire : 'สถิติส่วนตัว ' + fmt(stats.best)) + (mode === 'daily' ? ' · วันนี้ดีสุด ' + fmt(dd.best) : '') + '</p><p class="sb-em">' + team + '</p>' +
'<div class="sb-eg"><button class="sb-out" type="button">ออกจากเกม</button><button class="sb-again" type="button">เล่นอีกรอบ</button></div>' + (tl ? '<div class="sb-ea">' : '') + '<button class="sb-alt" type="button">' + (mode === 'daily' ? 'เล่นเอง' : 'เล่นให้ทีม') + '</button>' +
(tl ? '<button class="sb-tell" type="button" data-act="block-end-tell" data-seen="จบรอบเกม">' + tl + '</button></div>' : '') + '</div></div>';
endEl.classList.add('on');
if (o.onEnd) send(res);
var ec = endEl.querySelector('.sb-ec'), od = Odo(endEl.querySelector('.sb-odo'));
od.set(0); poseOff(); mood(nb ? 'joy' : 'sad');
endNext(function () {
avIn(ec, 'idle');
endNext(function () {
if (ds) endEl.querySelector('.sb-ed').innerHTML = ds;
endNext(function () { mood(nb ? 'joy' : 'sad', 0, ec); }, ec);
}, ec);
}, ec);
tmr.push(setTimeout(function () { od.to(sc, 1200); }, 380));
if (nb) { tmr.push(setTimeout(fireworks, 520)); sfx('win'); } else sfx('end');
if (nb && fr && !RM) an(ec, [{ transform: 'none' }, { transform: 'translateY(-28px)', offset: .17 }, { transform: 'none', offset: .33 }, { transform: 'translateY(-28px)', offset: .5 }, { transform: 'none', offset: .67 }, { transform: 'translateY(-28px)', offset: .83 }, { transform: 'none' }], { duration: 1050, delay: 600, easing: 'ease-in-out' });
}
function again(m) { if (o.onAgain) o.onAgain(m); else start(m); }
R.addEventListener('pointerdown', onDown); R.addEventListener('touchstart', hpStart, { passive: true, capture: true }); hpMake();
R.addEventListener('pointermove', onMove);
R.addEventListener('pointerup', onUp);
R.addEventListener('pointercancel', onUp);
var finTap = null;
R.addEventListener('pointerup', function (e) {
if (e.pointerType === 'mouse') return;
var t = st && e.target.closest ? e.target.closest('.sb-fin') : null, r = t && t.getBoundingClientRect();
if (!t || t.hidden || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
finTap = { x: e.clientX, y: e.clientY, at: e.timeStamp };
finAsk();
});
function finAsk() { if (!st.over) msgOn('<b>จบรอบนี้เลยไหม</b>ได้ ' + st.score + ' คะแนน · วางแล้ว ' + st.used + ' ชิ้น<button type="button" class="sb-goon">เล่นต่อ</button>', 'จบรอบ'); }
R.addEventListener('click', function (e) {
if (finTap && e.timeStamp - finTap.at < 900 && Math.abs(e.clientX - finTap.x) < 30 && Math.abs(e.clientY - finTap.y) < 30) { finTap = null; return; }
var t = e.target.closest('button');
if (!t) return;
if (t.classList.contains('sb-x')) { if (o.onClose) o.onClose(); }
if (t.classList.contains('sb-try')) { if (o.onClose) o.onClose(); }
else if (t.classList.contains('sb-snd')) { snd = !snd; ls('sb-snd', snd ? '1' : '0'); sndBtn(); sfx('serve'); }
else if (t.classList.contains('sb-vib')) { vib = !vib; ls('sb-vib', vib ? '1' : '0'); vibBtn(); if (vib) { buzz(30); hap(); } }
else if (t.classList.contains('sb-tool')) { if (!t.classList.contains('off') && !st.over) setTool(t.getAttribute('data-t')); }
else if (t.classList.contains('sb-hint')) { if (!st.over) showHint(); }
else if (t.classList.contains('sb-quit')) { C.end(st); msgOff(); showEnd(); }
else if (t.classList.contains('sb-fin')) finAsk();
else if (t.classList.contains('sb-goon')) msgOff();
else if (t.classList.contains('sb-out')) { if (o.onClose) o.onClose(); }
else if (t.classList.contains('sb-again')) again(mode);
else if (t.classList.contains('sb-alt')) again(mode === 'daily' ? 'free' : 'daily');
else if (t.classList.contains('sb-resend')) { if (last) send(last); }
});
root.addEventListener('resize', fit);
if (LAND_MQ) { if (LAND_MQ.addEventListener) LAND_MQ.addEventListener('change', fit); else if (LAND_MQ.addListener) LAND_MQ.addListener(fit); }
sndBtn(); vibBtn(); start(mode); fit();
return {
get st() { return st; },
start: start, drop: doPlace, fit: fit,
fx: function (n) {
if (n === -1) { fxSet = null; fxq = fxCap = 3; fxGood = 0; fxW = []; ls('sb-fxq', 3); }
else if (arguments.length) fxSet = n == null ? null : Math.max(0, Math.min(3, n | 0));
return { q: fxQ(), auto: fxq, cap: fxCap };
},
pause: function () {
clearHint();
paused = 1; parts.length = 0; fxLast = 0; fxW = [];
if (pr) { cancelAnimationFrame(pr); pr = 0; }
if (g2) { g2.setTransform(1, 0, 0, 1, 0, 0); g2.clearRect(0, 0, cv.width, cv.height); }
},
finish: function () { C.end(st); showEnd(); },
setStats: function (s) { stats = s; s.days = s.days || {}; save(s); best(); },
load: function (d) {
if (d.b) for (var i = 0; i < 64; i++) st.b[i] = d.b[i];
if (d.hand) st.hand = d.hand.slice();
if (d.ord) { st.od = d.ord.concat(st.od); st.ord = [0, 1]; st.oi = 2; }
if (d.combo != null) st.combo = d.combo;
if (d.used != null) st.used = d.used;
if (d.score != null) { st.score = d.score; odo.set(d.score); }
C.check(st); drawAll(); tip.style.opacity = d.b ? 0 : '';
}
};
}
root.SeoulBlock = { mount: mount, dish: dishM, revive: revive, demo: demo, pick: bkdPick, piece: pieceHtml };
})(window);
var css = document.createElement('style');
css.id = 'sb-css';
css.textContent = "/* ครัวโซลฟูล์ · หน้าตา (ขยับด้วย transform และ opacity เท่านั้น) */\n.sb{--cs:40px;--g:3px;--t1:#2a1f17;--t2:#85786b;--cd:rgba(255,255,255,.74);--cdl:rgba(92,68,36,.12);position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:6px;height:100%;padding:6px 14px calc(8px + env(safe-area-inset-bottom));overflow:hidden;font-family:var(--font,system-ui,sans-serif);color:var(--t1);background:radial-gradient(120% 60% at 15% 0,rgba(255,206,140,.55),transparent 60%),radial-gradient(80% 50% at 100% 35%,rgba(255,168,140,.32),transparent 60%),var(--bg,#f2eee7);touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none}\n.sb,.sb *{box-sizing:border-box}\n.sb button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}\n.sb svg{display:block}\n.sb.th-autumn{background:radial-gradient(120% 60% at 15% 0,rgba(255,180,100,.6),transparent 60%),radial-gradient(80% 50% at 100% 40%,rgba(226,110,60,.26),transparent 60%),#f4ece0}\n.sb.th-loy,.sb.th-xmas{--t1:#fff8ec;--t2:rgba(255,244,228,.72);--cd:rgba(255,255,255,.13);--cdl:rgba(255,255,255,.16)}\n.sb.th-loy{background:radial-gradient(90% 50% at 80% 0,rgba(255,190,90,.35),transparent 60%),linear-gradient(180deg,#0f1c42,#1d3470 60%,#2a4f8f)}\n.sb.th-xmas{background:radial-gradient(90% 50% at 20% 0,rgba(255,120,110,.3),transparent 60%),linear-gradient(180deg,#0f3326,#1b5038)}\n.sb-top,.sb-hud,.sb-ords,.sb-bd,.sb-tray,.sb-bar{position:relative;z-index:1;flex:none}\n.sb-deco{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}\n.sb-deco i{position:absolute;top:0;opacity:.5;will-change:transform}\n.sb-deco i.dn{animation:sbDn 20s linear infinite}\n.sb-deco i.up{animation:sbUp 20s linear infinite}\n.sb-deco i.fl{top:auto;bottom:6px;width:42px;opacity:.9;animation:sbBob 5s ease-in-out infinite}\n.sb-deco svg{width:100%;height:auto}\n@keyframes sbDn{from{transform:translateY(-10vh) rotate(0)}to{transform:translateY(105vh) rotate(300deg)}}\n@keyframes sbUp{from{transform:translateY(105vh)}to{transform:translateY(-12vh)}}\n@keyframes sbBob{50%{transform:translate(16px,-5px) rotate(4deg)}}\n.sb-glow{position:absolute;inset:0;z-index:20;pointer-events:none;opacity:0;will-change:opacity;background:linear-gradient(90deg,rgba(255,110,20,.9),rgba(255,150,40,0) 13%,rgba(255,150,40,0) 87%,rgba(255,110,20,.9)),linear-gradient(180deg,rgba(255,110,20,.9),rgba(255,150,40,0) 9%,rgba(255,150,40,0) 91%,rgba(255,110,20,.9))}\n.sb-top{display:flex;align-items:center;gap:6px;height:42px}\n.sb-x,.sb-snd,.sb-vib{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--cd);box-shadow:inset 0 0 0 1px var(--cdl)}\n.sb-x svg,.sb-snd svg,.sb-vib svg{width:20px;height:20px}\n.sb-snd,.sb-vib{color:var(--t2)}\n.sb-snd.on,.sb-vib.on{color:#e0702a}\n.sb-ttl{flex:1;min-width:0;line-height:1.3}\n.sb-ttl b{display:block;font-size:17px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sb-ttl span{display:block;font-size:12.5px;color:var(--t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sb-left{flex:none;min-width:64px;padding:3px 8px;border-radius:14px;text-align:center;line-height:1.2;background:var(--cd);box-shadow:inset 0 0 0 1px var(--cdl)}\n.sb-left b{display:block;font-size:19px;font-weight:800;font-variant-numeric:tabular-nums}\n.sb-left span{font-size:10.5px;color:var(--t2)}\n.sb-fin{flex:none;min-width:64px;padding:3px 10px;border-radius:14px;text-align:center;line-height:1.2;color:#24170e;background:#ffd36b;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}\n.sb-fin b{display:block;font-size:15px;font-weight:800}\n.sb-fin span{font-size:10.5px;font-weight:600}\n.sb-fin[hidden],.sb-left[hidden]{display:none}\n.sb.low .sb-left b{color:#e0482f}\n.sb-hud{display:flex;align-items:flex-end;gap:10px;height:104px}\n.sb-chef{position:relative;flex:none;width:62px;height:104px}\n.sb-chef svg{position:absolute;left:-2px;bottom:-10px;width:66px;height:123px;overflow:visible}\n.sb-av{position:absolute;inset:0;z-index:1;transform-origin:50% 100%}\n.sb-sc{flex:1;min-width:0;padding-bottom:8px;line-height:1.2;transform-origin:20% 70%}\n.sb-sc>span,.sb-sc small{display:block;font-size:12.5px;color:var(--t2)}\n.sb-sc small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sb-odo{display:flex;height:1em;overflow:hidden;font-size:40px;font-weight:800;line-height:1;letter-spacing:-.5px;font-variant-numeric:tabular-nums}\n.sb-d{display:block;height:1em;overflow:hidden}\n.sb-d>span{display:block;transition:transform .5s cubic-bezier(.3,1.25,.5,1);will-change:transform}\n.sb-heat{flex:none;width:84px;padding-bottom:6px;text-align:center;line-height:1.2}\n.sb-pot{position:relative;width:56px;height:52px;margin:0 auto}\n.sb-pot>svg{position:absolute;left:0;top:0;width:56px;height:40px}\n.sb-fl{position:absolute;left:12px;bottom:-4px;width:32px;height:38px;transform-origin:50% 100%;transition:transform .45s cubic-bezier(.3,1.5,.5,1),opacity .3s}\n.sb-fl svg{width:100%;height:100%;transform-origin:50% 100%;animation:sbFlick .5s ease-in-out infinite alternate}\n@keyframes sbFlick{from{transform:scale(1,1)}to{transform:scale(.9,1.12)}}\n.sb-heat.hot .sb-pot::after{content:\"\";position:absolute;left:-14px;right:-14px;bottom:-16px;height:46px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,150,40,.7),transparent);animation:sbPulse .6s ease-in-out infinite alternate}\n.sb-heat b{display:block;font-size:20px;font-weight:800;color:#e0552f}\n.sb-heat span{display:block;font-size:11px;color:var(--t2)}\n.sb-ords{display:grid;grid-template-columns:1fr 1fr;gap:8px;height:58px}\n.sb-ord{display:flex;align-items:center;gap:5px;min-width:0;padding:5px 7px;border-radius:16px;background:var(--cd);box-shadow:inset 0 0 0 1px var(--cdl),0 6px 14px -10px rgba(60,30,10,.4);transition:transform .3s cubic-bezier(.3,1.4,.5,1)}\n.sb-ord.hit{transform:scale(1.05);box-shadow:inset 0 0 0 2px #ffb020,0 0 16px rgba(255,170,40,.7)}\n.sb-dm{flex:none;width:40px}\n.sb-dm svg,.sb-dm .sb-dw>img{width:40px;height:34px}\n.sb-dm .sb-dw>img{display:block}\n.sb-ot{flex:1;min-width:0;line-height:1.3}\n.sb-ot b{display:block;font-size:13px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sb-ot span{display:flex;align-items:center;gap:1px;font-size:12.5px;font-weight:800}\n.sb-ki{display:inline-block;width:17px;height:17px;margin-left:3px;border-radius:5px;background:var(--i) center/82% no-repeat,linear-gradient(var(--c1),var(--c2))}\n.sb-ki:first-child{margin-left:0}\n.sb-ord em{flex:none;padding:2px 6px;border-radius:99px;font-style:normal;font-size:11.5px;font-weight:800;color:#b4410f;background:#ffe9cf}\n.sb-bd{align-self:center;will-change:transform}\n.sb-grid{display:grid;grid-template-columns:repeat(8,var(--cs));grid-auto-rows:var(--cs);gap:var(--g);padding:6px;border-radius:20px;background:linear-gradient(180deg,#34428f,#1a2052);box-shadow:inset 0 2px 0 rgba(255,255,255,.16),inset 0 0 0 2px rgba(150,175,255,.24),0 16px 30px -14px rgba(20,20,70,.7)}\n.sb-c{position:relative;display:block;border-radius:calc(var(--cs)*.26);background:rgba(170,190,255,.11);box-shadow:inset 0 1px 2px rgba(0,0,0,.3)}\n.sb-c.f,.sb-bk{background:var(--i) center/64% no-repeat,linear-gradient(var(--c1),var(--c2));box-shadow:inset 0 2px 0 rgba(255,255,255,.6),inset 0 -3px 0 rgba(0,0,0,.16),0 2px 3px rgba(0,0,0,.28)}\n.sb-c.gh{background:linear-gradient(var(--c1),var(--c2));opacity:.5;box-shadow:none}\n.sb-c.ln::after{content:\"\";position:absolute;inset:-1px;border-radius:inherit;box-shadow:0 0 0 2px #fff4b8,0 0 14px 3px rgba(255,205,70,.9);animation:sbPulse .55s ease-in-out infinite alternate}\n@keyframes sbPulse{from{opacity:.4}to{opacity:1}}\n.sb-fx,.sb-fly{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}\n.sb-fly{z-index:60}\n.sb-cv{position:absolute;left:0;top:0;z-index:58;pointer-events:none}\n.sb-fx>*,.sb-fly>*{position:absolute;left:0;top:0;will-change:transform,opacity}\n.sb-bk{width:var(--cs);height:var(--cs);border-radius:calc(var(--cs)*.26)}\n.sb-beam{border-radius:12px;background:linear-gradient(90deg,rgba(255,250,220,0),rgba(255,250,220,.95),rgba(255,250,220,0))}\n.sb-ring{width:60px;height:20px;border-radius:50%;box-shadow:0 0 0 2px rgba(255,255,255,.85)}\n.sb-pts{width:60px;text-align:center;white-space:nowrap;font-size:21px;font-weight:900;color:#fff;text-shadow:0 2px 0 rgba(120,50,0,.55),0 0 10px rgba(255,170,40,.95)}\n.sb-pts small{margin-left:2px;font-size:13px;color:#ffe08a}\n.sb-word{white-space:nowrap;text-align:center;font-size:36px;font-weight:900;line-height:1.15;color:#fff;text-shadow:0 3px 0 #c2410c,0 5px 0 #8a2a07}\n.sb-word small{display:block;font-size:.54em;color:#ffe08a}\n.sb-dish{display:flex;flex-direction:column;align-items:center;width:100px;margin:-34px 0 0 -50px}\n.sb-dish svg,.sb-dish img{width:70px;height:58px}\n.sb-dish img{display:block}\n.sb-dish.big{width:232px;margin:-56px 0 0 -116px}\n.sb-dish.big svg,.sb-dish.big img{width:104px;height:86px}\n.sb-dish b{margin-top:2px;padding:5px 14px;border-radius:99px;white-space:nowrap;font-size:16px;font-weight:800;color:#fff;background:linear-gradient(180deg,#ff9a4a,#e0480f);box-shadow:0 8px 16px -6px rgba(180,60,0,.7),inset 0 1px 0 rgba(255,255,255,.4)}\n.sb-dish em{margin-top:3px;font-style:normal;font-size:18px;font-weight:900;color:#fff4c2;text-shadow:0 2px 0 rgba(120,40,0,.6)}\n.sb-hm,.sb-hm svg{width:36px;height:36px}\n.sb-dw{position:relative;display:block;font-style:normal}\n.sb .sb-stv{position:absolute;left:0;top:0;pointer-events:none;animation:sbStm 1.6s ease-in-out infinite alternate}\n@keyframes sbStm{0%{transform:translateY(5%);opacity:.3}100%{transform:translateY(-7%);opacity:1}}\n.sb-tip{position:absolute;left:7%;right:7%;top:27%;text-align:center;font-size:13.5px;line-height:1.6;color:rgba(255,248,236,.8);pointer-events:none;transition:opacity .4s}\n.sb-tip b{display:block;margin-bottom:6px;font-size:18px;color:#fff}\n.sb-tray{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;height:104px}\n.sb-slot{display:grid;place-items:center;min-width:0;border-radius:20px;background:var(--cd);box-shadow:inset 0 0 0 1px var(--cdl),0 8px 18px -12px rgba(60,30,10,.4);transition:transform .35s cubic-bezier(.3,1.4,.5,1),opacity .25s}\n.sb-slot.lift{opacity:.25;transform:scale(.9)}\n.sb-slot.no .sb-pc{opacity:.32}\n.sb-pc{position:relative}\n.sb-pc .sb-c{position:absolute}\n.sb.t-s .sb-slot{animation:sbWig .45s ease-in-out infinite alternate}\n@keyframes sbWig{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}\n.sb-drag{position:absolute;left:0;top:0;z-index:50;pointer-events:none;will-change:transform}\n.sb-drag .sb-c{box-shadow:inset 0 2px 0 rgba(255,255,255,.6),inset 0 -3px 0 rgba(0,0,0,.16),0 10px 16px rgba(0,0,0,.3)}\n.sb-bar{display:flex;align-items:center;gap:8px;height:46px}\n.sb-tool{display:flex;align-items:center;gap:5px;height:42px;padding:0 10px 0 8px;border-radius:99px;font-size:13.5px;font-weight:700;background:var(--cd);box-shadow:inset 0 0 0 1px var(--cdl);transition:transform .3s cubic-bezier(.3,1.4,.5,1)}\n.sb-tool svg{width:24px;height:24px}\n.sb-tool em{min-width:20px;height:20px;padding:0 5px;border-radius:99px;font-style:normal;font-size:12px;line-height:20px;text-align:center;color:#fff;background:#e0552f}\n.sb-tool.off{opacity:.38}\n.sb-tool.off em{background:#9a8f84}\n.sb.t-h .sb-tool[data-t=h],.sb.t-s .sb-tool[data-t=s]{transform:scale(1.07);box-shadow:inset 0 0 0 2px #ffb020,0 0 14px rgba(255,170,40,.6)}\n.sb-next{display:flex;align-items:center;gap:6px;margin-left:auto;font-size:12px;color:var(--t2)}\n.sb-next i{display:grid;place-items:center;width:52px;height:42px;border-radius:12px;background:var(--cd);box-shadow:inset 0 0 0 1px var(--cdl)}\n.sb-msg{position:absolute;left:16px;right:16px;bottom:168px;z-index:30;padding:12px 14px;border-radius:18px;text-align:center;font-size:14px;line-height:1.45;color:#fff;background:rgba(32,22,14,.93);opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .25s,transform .35s cubic-bezier(.3,1.4,.5,1)}\n.sb-msg.on{opacity:1;transform:none;pointer-events:auto}\n.sb-msg b{display:block;font-size:16px}\n.sb .sb-quit{display:block;height:38px;margin:8px auto 0;padding:0 22px;border-radius:99px;font-weight:800;color:#24170e;background:#fff}\n.sb .sb-goon{display:block;height:34px;margin:8px auto 0;padding:0 20px;border-radius:99px;font-weight:700;color:#fff;background:rgba(255,255,255,.2)}\n.sb-end{position:absolute;inset:0;z-index:40;display:flex;align-items:flex-end;background:rgba(24,14,6,.5);opacity:0;pointer-events:none;transition:opacity .35s}\n.sb-end.on{opacity:1;pointer-events:auto}\n.sb-ep{width:100%;padding:16px 18px calc(16px + env(safe-area-inset-bottom));border-radius:28px 28px 0 0;text-align:center;color:#2a1f17;background:var(--surface,#fffdf9);transform:translateY(100%);transition:transform .55s cubic-bezier(.22,1,.36,1)}\n.sb-end.on .sb-ep{transform:none}\n.sb-et{font-size:20px;font-weight:800}\n.sb .sb-ec{width:92px;height:142px;margin:0 auto}\n.sb .sb-ec svg{left:0;bottom:-12px;width:92px;height:172px}\n.sb-es{display:flex;justify-content:center}\n.sb-es .sb-odo{font-size:54px;color:#e0552f}\n.sb-eb{display:inline-block;margin-top:6px;padding:4px 14px;border-radius:99px;font-size:14px;font-weight:700;color:#6b5b4b;background:#f4ece1}\n.sb-eb.nb{font-size:16px;color:#fff;background:linear-gradient(90deg,#ffcf4a,#ff8a3d);animation:sbBeat 1s ease-in-out infinite}\n.sb-e3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0 8px}\n.sb-e3 div{padding:8px 4px;border-radius:14px;line-height:1.25;background:#f7f1e8}\n.sb-e3 b{display:block;font-size:22px;font-weight:800}\n.sb-e3 span{font-size:12px;color:#85786b}\n.sb-ed{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px;min-height:40px;font-size:12.5px;color:#85786b}\n.sb-ed i{position:relative}\n.sb-ed svg,.sb-ed .sb-dw>img{width:44px;height:37px}\n.sb-ed .sb-dw>img{display:block}\n.sb-ed b{position:absolute;right:-4px;bottom:-2px;padding:0 5px;border-radius:99px;font-size:11px;font-weight:800;color:#fff;background:#e0552f}\n.sb-er,.sb-em{margin:6px 0 0;font-size:13px;color:#6b5b4b}\n.sb-ep .sb-em{font-weight:700;color:#2d6a4d}\n.sb .sb-find{display:flex;align-items:center;gap:12px;margin:10px 0 0;padding:10px 14px;border-radius:18px;text-align:left;background:linear-gradient(135deg,#fff6d8,#ffe3ee);box-shadow:0 10px 22px -12px rgba(224,85,47,.6);animation:sbFind .75s cubic-bezier(.2,1.5,.4,1) both}\n.sb .sb-find.rare{background:linear-gradient(135deg,#efe6ff,#dcf5ff)}\n.sb .sb-find>i{flex:0 0 56px;height:56px;display:grid;place-items:center;font-style:normal;font-size:36px;animation:sbFindI 1.4s ease-in-out .75s 2}\n.sb .sb-find>i svg,.sb .sb-find>i img{width:56px;height:56px}\n.sb .sb-find b{display:block;font-size:16px;font-weight:800}\n.sb .sb-find.rare b{color:#7c3aed}\n.sb .sb-find small{display:block;margin-top:2px;font-size:13px;color:#6b5b4b}\n@keyframes sbFind{0%{opacity:0;transform:translateY(18px) scale(.6)}60%{opacity:1;transform:translateY(-4px) scale(1.06)}100%{opacity:1;transform:none}}\n@keyframes sbFindI{0%,100%{transform:none}50%{transform:rotate(-10deg) scale(1.15)}}\n@media (prefers-reduced-motion:reduce){.sb .sb-find,.sb .sb-find>i{animation:none}}\n.sb .sb-top{z-index:41}.sb .sb-x{position:relative;z-index:41}\n.sb .sb-find .sb-try{margin-left:auto;flex:none;border:0;border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;font-weight:700;background:#7c3aed;color:#fff;box-shadow:0 4px 12px rgba(124,58,237,.35)}.sb .sb-again{display:block;width:100%;height:56px;margin-top:12px;border-radius:99px;font-size:19px;font-weight:800;color:#fff;background:linear-gradient(180deg,#ffa24a,#e0552f);box-shadow:0 12px 24px -10px rgba(224,85,47,.8),inset 0 1px 0 rgba(255,255,255,.4);animation:sbBeat 1.3s ease-in-out infinite}\n.sb .sb-alt{display:block;width:100%;height:44px;margin-top:6px;font-size:14.5px;font-weight:700;color:#85786b}\n.sb .sb-ea{display:flex;gap:8px;margin-top:6px}\n.sb .sb-ea .sb-alt{flex:none;width:auto;margin-top:0;padding:0 10px}\n.sb .sb-tell{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;column-gap:6px;min-height:44px;padding:4px 12px;border:0;border-radius:14px;font:inherit;font-size:14px;line-height:1.25;color:#7c2d12;background:#fff1e0}\n.sb .sb-tell b{font-weight:800}\n.sb .sb-tell span{font-weight:700}.sb .sb-find b,.sb .sb-tell span{color:#c2410c}\n@keyframes sbBeat{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}\n.sb.short .sb-hud{height:66px}\n.sb.short .sb-chef{width:40px;height:66px}\n.sb.short .sb-chef svg{width:42px;height:78px;bottom:-6px}\n.sb.short .sb-odo{font-size:30px}\n/* ตัวละคร: ขยับเบา ๆ ตลอด เต้นตอนคอมโบ ดีใจตอนเสิร์ฟ เสียดายตอนจบรอบ */\n.sb-chef.own .sb-joy,.sb-chef.own .sb-sad{opacity:0}\n.sb-chef.own.joy .sb-joy,.sb-chef.own.sad .sb-sad{opacity:1}\n.sb-chef.own.joy .cp-eyes,.sb-chef.own.joy .cp-mouth,.sb-chef.own.sad .cp-mouth{opacity:0}\n.sb-chef .sb-av{animation:sbIdle 2.8s ease-in-out infinite}\n.sb-chef.own .cp-armL{animation:sbSwL 2.8s ease-in-out infinite}\n.sb-chef.own .cp-armR{animation:sbSwR 2.8s ease-in-out infinite}\n.sb-chef.own .cp-eyes{transform-origin:60px 63px;animation:sbBlink 4.2s infinite}\n.sb-chef.dance .sb-av{animation:sbHop .46s ease-in-out infinite}\n.sb-chef.own.dance .cp-armL{animation:sbDL .23s ease-in-out infinite alternate}\n.sb-chef.own.dance .cp-armR{animation:sbDR .23s ease-in-out infinite alternate}\n.sb-chef.own.dance .cp-head{animation:sbNod .46s ease-in-out infinite}\n.sb-chef.joy .sb-av{animation:sbJump .62s ease-in-out infinite}\n.sb-chef.own.joy .cp-armL{animation:sbUpL .31s ease-in-out infinite alternate}\n.sb-chef.own.joy .cp-armR{animation:sbUpR .31s ease-in-out infinite alternate}\n.sb-chef.sad .sb-av{animation:sbSad 2.6s ease-in-out infinite}\n.sb-chef.own.sad .cp-head{animation:none;transform:translateY(4px) rotate(-6deg)}\n.sb-chef.own.sad .cp-armL,.sb-chef.own.sad .cp-armR{animation:none}\n.sb-chef.own.sad .sb-tear{animation:sbTear 1.5s ease-in infinite}\n@keyframes sbIdle{50%{transform:translateY(-2.5px)}}\n@keyframes sbSwL{50%{transform:rotate(6deg)}}\n@keyframes sbSwR{50%{transform:rotate(-6deg)}}\n@keyframes sbBlink{0%,92%,100%{transform:none}95%{transform:scaleY(.1)}}\n@keyframes sbHop{0%,50%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-12px) rotate(-7deg)}75%{transform:translateY(-12px) rotate(7deg)}}\n@keyframes sbDL{from{transform:rotate(30deg)}to{transform:rotate(150deg)}}\n@keyframes sbDR{from{transform:rotate(-150deg)}to{transform:rotate(-30deg)}}\n@keyframes sbNod{50%{transform:rotate(9deg)}}\n@keyframes sbJump{0%,100%{transform:translateY(0) scale(1)}15%{transform:translateY(2px) scale(1.06,.92)}50%{transform:translateY(-22px) scale(.96,1.05)}}\n@keyframes sbUpL{from{transform:rotate(135deg)}to{transform:rotate(165deg)}}\n@keyframes sbUpR{from{transform:rotate(-135deg)}to{transform:rotate(-165deg)}}\n@keyframes sbSad{50%{transform:translateY(3px) rotate(-1.5deg)}}\n@keyframes sbTear{0%{transform:translateY(0);opacity:0}25%{opacity:1}100%{transform:translateY(12px);opacity:0}}\n/* เครื่องที่ตั้งลดการเคลื่อนไหว: เหลือแบบเบา */\n@media (prefers-reduced-motion:reduce){.sb *,.sb *::after{animation:none!important;transition-duration:.01ms!important}}\n.sb .sb-cheer{flex:1;display:flex;justify-content:center;align-items:flex-end;gap:2px;min-width:0;height:46px;pointer-events:none}.sb .sb-cheer i{display:block;width:30px;height:36px;transform-origin:50% 100%;animation:sb-cheer 2.6s ease-in-out infinite}.sb .sb-cheer i:nth-child(2){animation-delay:-.9s}.sb .sb-cheer i:nth-child(3){animation-delay:-1.7s}.sb .sb-cheer svg{width:100%;height:100%;overflow:visible}@keyframes sb-cheer{0%,100%{transform:none}40%{transform:translateY(-3px) rotate(-4deg)}70%{transform:translateY(0) rotate(3deg)}}.sb.rm .sb-cheer i{animation:none}.sb .sb-em.wait{opacity:.7}.sb .sb-em.ok{color:#15803d}.sb .sb-em.bad{color:#b91c1c}.sb .sb-resend{margin-left:8px;padding:4px 12px;border:0;border-radius:99px;background:#b91c1c;color:#fff;font:inherit;font-weight:800}.sb button:disabled{opacity:.55}/* 2.13.39 ปุ่มสั่น บล็อกสามมิติ คอมโบไล่ระดับ ปุ่มออก */.sb-hp{position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none}.sb.b3 .sb-c.f,.sb.b3 .sb-bk{background:var(--b3) center/100% no-repeat;box-shadow:none}.sb.b3 .sb-c.gh{background:var(--b3) center/100% no-repeat;opacity:.45}.sb.b3 .sb-ki{background:var(--b3) center/100% no-repeat}.sb.b3 .sb-drag .sb-c{box-shadow:none}.sb.b3 .sb-drag .sb-pc{filter:drop-shadow(0 10px 8px rgba(0,0,0,.35))}.sb-flash{position:absolute;inset:0;z-index:55;pointer-events:none;opacity:0;will-change:opacity;background:radial-gradient(ellipse 120% 72% at 50% 53%,rgba(255,250,225,0) 56%,rgba(255,240,190,.85) 80%,rgba(255,214,120,.95))}.sb-word.l2{color:#fff8dc;text-shadow:0 3px 0 #ea580c,0 6px 0 #9a3412,0 0 18px rgba(255,196,60,.95)}.sb-word.l3{color:#fff;text-shadow:0 3px 0 #db2777,0 6px 0 #7e22ce,0 0 22px rgba(255,120,220,.95)}.sb-word.l4{color:#fff3b0;text-shadow:0 2px 0 #ff7a1a,0 4px 0 #e5381b,0 7px 0 #7a1a0a,0 0 22px rgba(255,150,40,.95)}.sb-word.l5{color:#fff;text-shadow:0 2px 0 #ff2d6f,0 4px 0 #7c3aed,0 7px 0 #1e3a8a,0 0 22px #5ee0ff,0 0 44px #ffd23f}.sb-fx>.sb-wave{width:100%;height:100%;border-radius:20px;box-shadow:0 0 0 3px #fff,0 0 16px 6px #ff5fd2,0 0 34px 12px rgba(70,200,255,.7)}.sb-fx>.sb-wave.l4{box-shadow:0 0 0 3px #fff,0 0 18px 8px #ffd23f,0 0 40px 16px rgba(255,80,60,.75)}.sb-fx>.sb-wave.l5{box-shadow:0 0 0 3px #fff,0 0 16px 7px #ff5fd2,0 0 30px 12px #5ee0ff,0 0 46px 18px rgba(255,214,60,.8)}.sb-mul{white-space:nowrap;font-size:54px;font-weight:900;line-height:1;color:#fff;text-shadow:0 3px 0 #ef4444,0 6px 0 #6d28d9,0 0 24px rgba(255,214,60,1)}.sb-chef.sb-pose .sb-av{animation:none}.sb-chef .sb-aura{position:absolute;left:50%;bottom:34%;width:158px;height:158px;margin:0 0 -79px -79px;z-index:0;border-radius:50%;pointer-events:none;will-change:transform,opacity;background:repeating-conic-gradient(rgba(255,226,120,.85) 0 10deg,rgba(255,226,120,0) 10deg 30deg),radial-gradient(closest-side,rgba(255,240,170,.95),rgba(255,176,60,.6) 46%,rgba(255,130,40,0));-webkit-mask:radial-gradient(closest-side,#000 52%,transparent);mask:radial-gradient(closest-side,#000 52%,transparent)}.sb-chef .sb-aura.l5{background:repeating-conic-gradient(#ff5d8f 0 12deg,#ffd23f 12deg 24deg,#5ee0ff 24deg 36deg,rgba(255,255,255,0) 36deg 60deg),radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,214,90,.7) 46%,rgba(255,120,200,0))}.sb.short .sb-chef .sb-aura{width:104px;height:104px;margin:0 0 -52px -52px}.sb-fly>.sb-rays{width:330px;height:330px;margin:-165px 0 0 -165px;border-radius:50%;background:repeating-conic-gradient(rgba(255,214,90,.75) 0 9deg,rgba(255,214,90,0) 9deg 24deg);-webkit-mask:radial-gradient(closest-side,#000 18%,transparent);mask:radial-gradient(closest-side,#000 18%,transparent)}.sb-fly>.sb-rays.l5{background:repeating-conic-gradient(rgba(255,93,143,.8) 0 8deg,rgba(255,210,63,.8) 8deg 16deg,rgba(94,224,255,.8) 16deg 24deg,rgba(255,255,255,0) 24deg 40deg)}.sb-rim{position:absolute;inset:-5px;z-index:-1;border-radius:25px;overflow:hidden;opacity:0;pointer-events:none;transition:opacity .35s;box-shadow:0 0 16px 3px rgba(255,170,60,.85)}.sb-rim.on{opacity:1}.sb-rim i{position:absolute;inset:-21.5%;display:block}.sb-rim.l3 i{background:conic-gradient(#ffd23f,#ff9f1c,#fff3a0,#ffd23f,#ff9f1c,#fff3a0,#ffd23f)}.sb-rim.l4 i{background:conic-gradient(#fff3a0,#ff9f1c,#ff3b1c,#ff9f1c,#fff3a0,#ff9f1c,#ff3b1c,#ff9f1c,#fff3a0)}.sb-rim.l5 i{background:conic-gradient(#ff3b6b,#ff9f1c,#ffe14d,#3ddc84,#36c5f0,#9b6bff,#ff3b6b)}.sb-rim.l5{box-shadow:0 0 18px 4px rgba(120,190,255,.9)}.sb-rim.on i{will-change:transform;animation:sbRim 3s linear infinite}.sb-rim.l4.on i{animation-duration:2.2s}.sb-rim.l5.on i{animation-duration:1.6s}.sb-rim.still.on i{animation:none}@keyframes sbRim{to{transform:rotate(360deg)}}.sb .sb-eg{display:grid;grid-template-columns:1fr 1.7fr;gap:10px;margin-top:12px}.sb .sb-eg .sb-again{margin-top:0}.sb .sb-out{height:56px;border-radius:99px;font-size:17px;font-weight:800;color:#4a3626;background:#f3e9dd;box-shadow:inset 0 0 0 1.5px rgba(92,68,36,.22)}\n.sb-fx>.sb-lf{width:220px;height:220px;margin:-110px 0 0 -110px;border-radius:50%;background:radial-gradient(circle,rgba(255,250,220,.95),rgba(255,200,80,.5) 40%,rgba(255,160,40,0) 70%)}\n.sb-fly>.sb-fire{width:100%;height:100%;transform-origin:50% 100%;background:linear-gradient(to top,rgba(255,70,0,.9),rgba(255,150,0,.55) 35%,rgba(255,200,60,.15) 65%,rgba(255,200,60,0) 85%)}\n.sb-fly>.sb-fu{left:50%;top:38%;width:280px;margin-left:-140px;text-align:center;white-space:nowrap;font-size:30px;font-weight:900;color:#fff;text-shadow:0 2px 0 #b3261e,0 0 12px #ff8a00}\n.sb-fu small{display:block;margin-top:2px;font-size:16px;font-weight:800}\n.sb-wn{position:absolute;inset:0;z-index:2;display:grid;place-items:center;border-radius:inherit;pointer-events:none;font-style:normal;background:rgba(255,106,26,.6);box-shadow:inset 0 0 0 calc(var(--cs)*.09) #ff6a1a,0 0 calc(var(--cs)*.3) calc(var(--cs)*.06) rgba(255,122,40,.85);animation:sbWn .7s ease-in-out infinite alternate}\n.sb-wn b{font-size:calc(var(--cs)*.52);font-weight:900;line-height:1;color:#fff;text-shadow:0 1px 2px #7a1c00}.sb-wn.cov{background:rgba(255,106,26,.22);box-shadow:inset 0 0 0 calc(var(--cs)*.07) rgba(255,106,26,.95)}.sb-wn.cov b{font-size:calc(var(--cs)*.42)}\n@keyframes sbWn{from{opacity:.8}to{opacity:1}}\n.tp.t6{--ta:#ffd23f;--tb:#ff9f1c;--tc:#7a1a0a}\n.tp.t8{--ta:#ff7ac6;--tb:#ff3b9a;--tc:#6d1450}\n.tp.t10{--ta:#c9a6ff;--tb:#9b6bff;--tc:#3b1a8a}\n.tp.t12{--ta:#5ee0ff;--tb:#36c5f0;--tc:#123a8a}\n.tp.t16{--ta:#fff3a0;--tb:#ff5fd2;--tc:#5b21b6}\n.sb-word.tp,.sb-mul.tp{color:#fff;text-shadow:0 2px 0 var(--tb),0 4px 0 var(--tc),0 7px 0 #1a1033,0 0 22px var(--ta),0 0 44px var(--tb)}\n.sb-word.tp small{color:var(--ta)}\n.sb-rim.tp i{background:conic-gradient(var(--ta),var(--tb),#fff,var(--ta),var(--tb),#fff,var(--ta))}\n.sb-rim.tp{box-shadow:0 0 18px 4px var(--tb)}\n.sb-fly>.sb-rays.tp{background:repeating-conic-gradient(var(--ta) 0 9deg,rgba(255,255,255,0) 9deg 24deg)}\n.sb-fx>.sb-wave.tp{box-shadow:0 0 0 3px #fff,0 0 16px 7px var(--ta),0 0 34px 14px var(--tb)}\n.sb-sc .sb-fv{font-weight:800;color:#ff8a3d}\n.sb-ef{display:flex;align-items:center;justify-content:center;gap:4px;margin-top:2px;font-size:14px;font-weight:800;color:#e8742a}\n.sb-ef svg{width:15px;height:18px}\n.sb.rm *,.sb.rm *::before,.sb.rm *::after{animation:none!important;transition:none!important}\n.sb-hint{display:flex;align-items:center;gap:3px;height:42px;padding:0 8px 0 6px;border-radius:99px;font-size:12.5px;font-weight:700;background:var(--cd);box-shadow:inset 0 0 0 1px var(--cdl);transition:transform .25s cubic-bezier(.3,1.4,.5,1)}\n.sb-hint:active{transform:scale(.94)}\n.sb-hint svg{width:19px;height:19px}\n.sb-c.hint::after{content:\"\";position:absolute;inset:-1px;border-radius:inherit;background:rgba(255,215,90,.28);box-shadow:inset 0 0 0 2.5px #ffd23f,0 0 12px rgba(255,210,63,.85);animation:sbPulse .55s ease-in-out infinite alternate}\n.sb-slot.hint{box-shadow:inset 0 0 0 2.5px #ffd23f,0 0 14px rgba(255,210,63,.75);transform:scale(1.04)}\n@media (max-width:390px){.sb-bar{gap:4px}.sb-tool{padding:0 6px 0 5px;gap:3px;font-size:12px}.sb-tool svg{width:18px;height:18px}.sb-tool em{min-width:18px;height:18px;line-height:18px;font-size:11px}.sb-hint{padding:0 7px 0 5px;gap:2px;font-size:12px}.sb-hint svg{width:17px;height:17px}.sb-next{gap:4px;font-size:10.5px}.sb-next i{width:44px}}\n/* 2.14.30 (k184) มือถือแนวนอน: แผงซ้าย (หัว คะแนน ออเดอร์ ถาดชิ้น ตัวช่วย) กระดานขวาสูงเท่าจอ เว้นขอบโค้งและรอยบากของเครื่อง */\n.sb.land{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:42px 66px 58px minmax(0,1fr) 46px;column-gap:12px;row-gap:6px;padding:6px calc(14px + env(safe-area-inset-right)) calc(6px + env(safe-area-inset-bottom)) calc(14px + env(safe-area-inset-left))}\n.sb.land .sb-top,.sb.land .sb-hud,.sb.land .sb-ords,.sb.land .sb-tray,.sb.land .sb-bar{grid-column:1;min-width:0}\n.sb.land .sb-bd{grid-column:2;grid-row:1/-1;align-self:center}\n.sb.land .sb-tray{height:auto;min-height:0}\n.sb.land .sb-slot{min-height:0}\n.sb.land .sb-msg{right:auto;bottom:60px;left:calc(14px + env(safe-area-inset-left));width:min(340px,46%)}\n.sb.land .sb-end{align-items:center;justify-content:center}\n.sb.land .sb-ep{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);column-gap:14px;align-items:center;width:min(620px,100%);max-height:100%;overflow-y:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;padding:10px 16px;border-radius:24px}\n@media (min-height:360px){.sb.land{grid-template-rows:42px 88px 58px minmax(0,1fr) 46px}.sb.land .sb-hud{height:auto}}\n@media (max-height:359px){.sb.land .sb-heat{zoom:.76}}\n.sb.land .sb-hud,.sb.land .sb-top,.sb.land .sb-ords,.sb.land .sb-bar{zoom:var(--lz,1)}\n.sb.land .sb-end{z-index:42}\n.sb.land .sb-ec{width:56px;height:96px;margin:4px auto 6px}\n.sb.land .sb-ec svg{left:0;bottom:0;width:56px;height:105px}\n.sb.land .sb-es .sb-odo{font-size:40px}\n.sb.land .sb-eb{padding:3px 10px;font-size:13px}\n.sb.land .sb-e3{margin:0 0 4px;gap:6px}\n.sb.land .sb-e3 div{padding:4px}\n.sb.land .sb-e3 b{font-size:18px}\n.sb.land .sb-ed{min-height:32px}\n.sb.land .sb-ed svg,.sb.land .sb-ed .sb-dw>img{width:38px;height:32px}\n.sb.land .sb-er,.sb.land .sb-em{margin-top:2px;font-size:12.5px}\n.sb.land .sb-find{margin-top:6px;padding:6px 10px}\n.sb.land .sb-find>i{flex-basis:40px;height:40px}\n.sb.land .sb-find>i svg,.sb.land .sb-find>i img{width:40px;height:40px}\n.sb.land .sb-eg{margin-top:8px}\n.sb.land .sb-again,.sb.land .sb-out{height:44px}\n.sb.land .sb-alt{height:36px;margin-top:2px}\n.sb.land .sb-ea{margin-top:2px}\n.sb.land .sb-ea .sb-alt{margin-top:0}\n.sb.land .sb-tell{min-height:36px;padding:2px 10px;font-size:13px}\n.sb.land .sb-bar{gap:5px}\n.sb.land .sb-tool{padding:0 7px 0 6px;gap:4px}";
document.head.appendChild(css);
return window.SeoulBlock;
};
