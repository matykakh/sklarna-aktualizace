/* Partie – online část mobilní hry (WebSocket /partie). Server si ji odsud stahuje sám, viz konec souboru sklarna.cjs. */
"use strict";
var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};

// srv/rules.js
var require_rules = __commonJS({
  "srv/rules.js"(exports2, module2) {
    "use strict";
    var G2 = {};
    var rint = (r, n) => Math.floor(r() * n);
    var pick = (r, a) => a[rint(r, a.length)];
    function shuffle(a, r) {
      for (let i = a.length - 1; i > 0; i--) {
        const j = rint(r, i + 1), x = a[i];
        a[i] = a[j];
        a[j] = x;
      }
      return a;
    }
    var fill = (n, v) => {
      const a = [];
      for (let i = 0; i < n; i++) a.push(v);
      return a;
    };
    var isInt = (x, a, b) => typeof x === "number" && x % 1 === 0 && x >= a && x < b;
    var clone = (o) => JSON.parse(JSON.stringify(o));
    var now0 = () => Date.now();
    var best = (sc) => {
      const m = Math.max.apply(null, sc), w = [];
      sc.forEach((v, i) => {
        if (v === m) w.push(i);
      });
      return w;
    };
    var KN = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    var DG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    var OR = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    var AL = DG.concat(OR);
    var VAL = [0, 100, 320, 330, 500, 900, 0];
    var PST = [
      null,
      [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
      [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
      [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
      [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
      [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20],
      [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20]
    ];
    var KEND = [-50, -40, -30, -20, -20, -30, -40, -50, -30, -20, -10, 0, 0, -10, -20, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -30, 0, 0, 0, 0, -30, -30, -50, -30, -30, -30, -30, -30, -30, -50];
    var colOf = (x) => x === 0 ? -1 : x > 6 ? 1 : 0;
    var typ = (x) => x > 6 ? x - 6 : x;
    function chAtt(b, sq, by) {
      const r = sq >> 3, c = sq & 7, o = by ? 6 : 0;
      const pr = by ? r - 1 : r + 1;
      if (pr >= 0 && pr < 8) {
        if (c > 0 && b[pr * 8 + c - 1] === 1 + o) return true;
        if (c < 7 && b[pr * 8 + c + 1] === 1 + o) return true;
      }
      for (const d of KN) {
        const y = r + d[0], x = c + d[1];
        if (y >= 0 && y < 8 && x >= 0 && x < 8 && b[y * 8 + x] === 2 + o) return true;
      }
      for (let k = 0; k < 8; k++) {
        const d = AL[k];
        let y = r + d[0], x = c + d[1], n = 1;
        while (y >= 0 && y < 8 && x >= 0 && x < 8) {
          const q = b[y * 8 + x];
          if (q) {
            if (colOf(q) === by) {
              const t = typ(q);
              if (t === 5 || n === 1 && t === 6 || (k < 4 ? t === 3 : t === 4)) return true;
            }
            break;
          }
          y += d[0];
          x += d[1];
          n++;
        }
      }
      return false;
    }
    function chGen(s, caps) {
      const b = s.b, me = s.t, out = [], o = me ? 6 : 0;
      for (let i = 0; i < 64; i++) {
        const q = b[i];
        if (!q || colOf(q) !== me) continue;
        const t = typ(q), r = i >> 3, c = i & 7;
        if (t === 1) {
          const dy = me ? 1 : -1, y = r + dy, last = me ? 7 : 0, st = me ? 1 : 6;
          const add = (to) => {
            if (y === last) {
              out.push([i, to, 5]);
              out.push([i, to, 4], [i, to, 3], [i, to, 2]);
            } else out.push([i, to, 0]);
          };
          if (!b[y * 8 + c]) {
            if (!caps || y === last) add(y * 8 + c);
            if (!caps && r === st && !b[(y + dy) * 8 + c]) out.push([i, (y + dy) * 8 + c, 0]);
          }
          for (const dx of [-1, 1]) {
            const x = c + dx;
            if (x < 0 || x > 7) continue;
            const to = y * 8 + x;
            if (b[to] && colOf(b[to]) !== me || to === s.ep) add(to);
          }
        } else if (t === 2 || t === 6) {
          for (const d of t === 2 ? KN : AL) {
            const y = r + d[0], x = c + d[1];
            if (y < 0 || y > 7 || x < 0 || x > 7) continue;
            const to = y * 8 + x, z = b[to];
            if (z ? colOf(z) !== me : !caps) out.push([i, to, 0]);
          }
          if (t === 6 && !caps) {
            const h = me ? 0 : 56, K = me ? 4 : 1, Q = me ? 8 : 2;
            if (i === h + 4 && s.c & (K | Q) && !chAtt(b, i, 1 - me)) {
              if (s.c & K && !b[h + 5] && !b[h + 6] && b[h + 7] === 4 + o && !chAtt(b, h + 5, 1 - me)) out.push([i, h + 6, 0]);
              if (s.c & Q && !b[h + 3] && !b[h + 2] && !b[h + 1] && b[h] === 4 + o && !chAtt(b, h + 3, 1 - me)) out.push([i, h + 2, 0]);
            }
          }
        } else {
          const ds = t === 3 ? DG : t === 4 ? OR : AL;
          for (const d of ds) {
            let y = r + d[0], x = c + d[1];
            while (y >= 0 && y < 8 && x >= 0 && x < 8) {
              const to = y * 8 + x, z = b[to];
              if (z) {
                if (colOf(z) !== me) out.push([i, to, 0]);
                break;
              }
              if (!caps) out.push([i, to, 0]);
              y += d[0];
              x += d[1];
            }
          }
        }
      }
      return out;
    }
    var CR = fill(64, 15);
    CR[60] = 12;
    CR[56] = 13;
    CR[63] = 14;
    CR[4] = 3;
    CR[0] = 7;
    CR[7] = 11;
    function chDo(s, m) {
      const b = s.b, q = b[m[0]], u = [b[m[1]], s.c, s.ep, -1], t = typ(q), o = s.t ? 6 : 0;
      b[m[1]] = m[2] ? m[2] + o : q;
      b[m[0]] = 0;
      if (t === 1 && m[1] === s.ep) {
        const cs = m[1] + (s.t ? -8 : 8);
        u[3] = cs;
        u[0] = 0;
        b[cs] = 0;
      }
      if (t === 6 && Math.abs(m[1] - m[0]) === 2) {
        const k = m[1] > m[0];
        const a = k ? m[1] + 1 : m[1] - 2, z = k ? m[1] - 1 : m[1] + 1;
        b[z] = b[a];
        b[a] = 0;
      }
      s.c &= CR[m[0]] & CR[m[1]];
      s.ep = t === 1 && Math.abs(m[1] - m[0]) === 16 ? m[0] + m[1] >> 1 : -1;
      s.t = 1 - s.t;
      return u;
    }
    function chUndo(s, m, u) {
      s.t = 1 - s.t;
      const b = s.b, o = s.t ? 6 : 0;
      let q = m[2] ? 1 + o : b[m[1]];
      b[m[0]] = q;
      b[m[1]] = u[0];
      s.c = u[1];
      s.ep = u[2];
      if (u[3] >= 0) b[u[3]] = s.t ? 1 : 7;
      if (typ(q) === 6 && Math.abs(m[1] - m[0]) === 2) {
        const k = m[1] > m[0];
        const a = k ? m[1] + 1 : m[1] - 2, z = k ? m[1] - 1 : m[1] + 1;
        b[a] = b[z];
        b[z] = 0;
      }
    }
    function chLegal(s) {
      const o = [], me = s.t;
      for (const m of chGen(s)) {
        const u = chDo(s, m);
        const k = s.b.indexOf(me ? 12 : 6);
        if (!chAtt(s.b, k, 1 - me)) o.push(m);
        chUndo(s, m, u);
      }
      return o;
    }
    function chEval(s) {
      let v = 0, mat = 0;
      const b = s.b;
      for (let i = 0; i < 64; i++) {
        const q = b[i];
        if (q && typ(q) !== 1) mat += VAL[typ(q)];
      }
      const endg = mat < 2600;
      for (let i = 0; i < 64; i++) {
        const q = b[i];
        if (!q) continue;
        const t = typ(q), w = q < 7, k = w ? i : i ^ 56;
        const e = VAL[t] + (t === 6 && endg ? KEND : PST[t])[k];
        v += w ? e : -e;
      }
      return s.t ? -v : v;
    }
    function chSearch(s, lvl, rnd, ms) {
      const end = Date.now() + ms, STOP = {};
      let nodes = 0;
      const order = (l) => {
        for (const m of l) m[3] = s.b[m[1]] ? 10 * VAL[typ(s.b[m[1]])] - VAL[typ(s.b[m[0]])] + 5e3 : m[2] ? 4e3 : 0;
        return l.sort((a, z) => z[3] - a[3]);
      };
      const inC = () => chAtt(s.b, s.b.indexOf(s.t ? 12 : 6), 1 - s.t);
      const qs = (a, z, d) => {
        if ((++nodes & 255) === 0 && Date.now() > end) throw STOP;
        const e = chEval(s);
        if (e >= z) return z;
        if (e > a) a = e;
        if (d > 6) return a;
        for (const m of order(chGen(s, true))) {
          if (s.b[m[1]] && typ(s.b[m[1]]) === 6) return 3e4;
          const u = chDo(s, m);
          let v;
          try {
            v = -qs(-z, -a, d + 1);
          } finally {
            chUndo(s, m, u);
          }
          if (v >= z) return z;
          if (v > a) a = v;
        }
        return a;
      };
      const ab = (d, a, z, ply) => {
        if ((++nodes & 255) === 0 && Date.now() > end) throw STOP;
        const chk = inC();
        if (chk && ply < 12) d++;
        if (d <= 0) return qs(a, z, 0);
        let any = false;
        const me = s.t;
        for (const m of order(chGen(s))) {
          const u = chDo(s, m);
          let v;
          try {
            if (chAtt(s.b, s.b.indexOf(me ? 12 : 6), 1 - me)) continue;
            any = true;
            v = -ab(d - 1, -z, -a, ply + 1);
          } finally {
            chUndo(s, m, u);
          }
          if (v >= z) return z;
          if (v > a) a = v;
        }
        return any ? a : chk ? -2e4 + ply : 0;
      };
      let root = chLegal(s);
      if (!root.length) return null;
      shuffle(root, rnd);
      order(root);
      let bestM = root[0];
      const maxD = lvl === 1 ? 1 : lvl === 2 ? 2 : 12, noise = lvl === 1 ? 120 : lvl === 2 ? 25 : 0;
      try {
        for (let d = 1; d <= maxD; d++) {
          const sc = [];
          let a = -3e4;
          for (const m of root) {
            const u = chDo(s, m);
            let v;
            try {
              v = -ab(d - 1, -3e4, noise ? 3e4 : -a, 1);
            } finally {
              chUndo(s, m, u);
            }
            const k = m.slice(0, 3);
            if (s.rep) {
              const uu = chDo(s, m);
              if (s.rep[chKey(s)]) v = Math.min(v, v > 0 ? v - 60 : v);
              chUndo(s, m, uu);
            }
            v += noise ? (rnd() - 0.5) * 2 * noise : 0;
            sc.push([v, m, k]);
            if (v > a) a = v;
          }
          sc.sort((x, y) => y[0] - x[0]);
          bestM = sc[0][1];
          root = sc.map((x) => x[1]);
          if (sc[0][0] > 19e3) break;
        }
      } catch (e) {
        if (e !== STOP) throw e;
      }
      return { f: bestM[0], t: bestM[1], p: bestM[2] || void 0 };
    }
    var chKey = (s) => s.b.join("") + s.t + s.c + s.ep;
    G2.sachy = {
      name: "Šachy",
      min: 2,
      max: 2,
      tt: 120,
      init() {
        const back = [4, 2, 3, 5, 6, 3, 2, 4], b = fill(64, 0);
        for (let i = 0; i < 8; i++) {
          b[i] = back[i] + 6;
          b[8 + i] = 7;
          b[48 + i] = 1;
          b[56 + i] = back[i];
        }
        const s = { n: 2, t: 0, b, c: 15, ep: -1, h: 0, rep: {}, ck: -1, last: null, cap: [[], []], ev: [], end: null };
        s.rep[chKey(s)] = 1;
        return s;
      },
      moves(s) {
        return chLegal(s).map((m) => ({ f: m[0], t: m[1], p: m[2] || void 0 }));
      },
      mv(s, p, m) {
        if (s.t !== p) return false;
        const L = chLegal(s), a = L.filter((x2) => x2[0] === m.f && x2[1] === m.t);
        if (!a.length) return false;
        const x = a[0][2] ? a.filter((y) => y[2] === m.p)[0] || a[0] : a[0];
        const pawn = typ(s.b[x[0]]) === 1, pc = s.b[x[0]], tk = s.b[x[1]], cas = typ(pc) === 6 && Math.abs(x[1] - x[0]) === 2;
        const u = chDo(s, x), cap = tk || (u[3] >= 0 ? p ? 1 : 7 : 0);
        s.ev = [{ k: "mv", f: x[0], t: x[1], pc, cap, cs: u[3] >= 0 ? u[3] : x[1] }];
        if (cas) {
          const k2 = x[1] > x[0];
          s.ev.push({ k: "mv", f: k2 ? x[1] + 1 : x[1] - 2, t: k2 ? x[1] - 1 : x[1] + 1, pc: p ? 10 : 4 });
        }
        if (cap) s.cap[p].push(cap);
        s.last = [x[0], x[1]];
        if (pawn || cap) {
          s.h = 0;
          s.rep = {};
        } else s.h++;
        const k = chKey(s);
        s.rep[k] = (s.rep[k] || 0) + 1;
        const kg = s.b.indexOf(s.t ? 12 : 6), chk = chAtt(s.b, kg, 1 - s.t);
        s.ck = chk ? kg : -1;
        if (!chLegal(s).length) s.end = chk ? { w: [p], why: "Šach mat" } : { w: [], why: "Pat" };
        else if (s.rep[k] >= 3) s.end = { w: [], why: "Třikrát stejná pozice" };
        else if (s.h >= 100) s.end = { w: [], why: "50 tahů bez braní" };
        else {
          const r = s.b.filter((q) => q && typ(q) !== 6).map(typ);
          if (!r.length || r.length === 1 && (r[0] === 2 || r[0] === 3)) s.end = { w: [], why: "Nedostatek figur na mat" };
        }
        return true;
      },
      view(s) {
        const v = Object.assign({}, s);
        delete v.rep;
        return v;
      },
      bot(s, p, l, r, ms) {
        const c = { b: s.b.slice(), t: s.t, c: s.c, ep: s.ep, rep: s.rep };
        return chSearch(c, l, r, ms || 500);
      }
    };
    var dCol = (q) => q === 0 ? -1 : q < 3 ? 0 : 1;
    var dKing = (q) => q === 2 || q === 4;
    function dJumps(b, from, q) {
      const me = dCol(q), res = [], K = dKing(q), dirs = K ? DG : me ? [[1, -1], [1, 1]] : [[-1, -1], [-1, 1]];
      const go = (sq, path, caps) => {
        let ext = false;
        const r = sq >> 3, c = sq & 7;
        for (const d of dirs) {
          let y = r + d[0], x = c + d[1];
          if (K) while (y >= 0 && y < 8 && x >= 0 && x < 8 && !b[y * 8 + x]) {
            y += d[0];
            x += d[1];
          }
          if (y < 0 || y > 7 || x < 0 || x > 7) continue;
          const v = y * 8 + x;
          if (!b[v] || dCol(b[v]) === me || caps.indexOf(v) >= 0) continue;
          y += d[0];
          x += d[1];
          while (y >= 0 && y < 8 && x >= 0 && x < 8 && !b[y * 8 + x]) {
            ext = true;
            go(y * 8 + x, path.concat(y * 8 + x), caps.concat(v));
            if (!K) break;
            y += d[0];
            x += d[1];
          }
        }
        if (!ext && caps.length) res.push({ p: path, x: caps });
      };
      b[from] = 0;
      go(from, [from], []);
      b[from] = q;
      return res;
    }
    function dGen(b, me) {
      let kj = [], mj = [], q0 = [];
      for (let i = 0; i < 64; i++) if (dCol(b[i]) === me) {
        const j = dJumps(b, i, b[i]);
        if (dKing(b[i])) kj = kj.concat(j);
        else mj = mj.concat(j);
      }
      if (kj.length) return kj;
      if (mj.length) return mj;
      for (let i = 0; i < 64; i++) if (dCol(b[i]) === me) {
        const K = dKing(b[i]), dirs = K ? DG : me ? [[1, -1], [1, 1]] : [[-1, -1], [-1, 1]];
        for (const d of dirs) {
          let y = (i >> 3) + d[0], x = (i & 7) + d[1];
          while (y >= 0 && y < 8 && x >= 0 && x < 8 && !b[y * 8 + x]) {
            q0.push({ p: [i, y * 8 + x], x: [] });
            if (!K) break;
            y += d[0];
            x += d[1];
          }
        }
      }
      return q0;
    }
    function dApply(b, m) {
      const f = m.p[0], t = m.p[m.p.length - 1], q = b[f];
      b[f] = 0;
      for (const c of m.x) b[c] = 0;
      b[t] = q === 1 && t < 8 ? 2 : q === 3 && t > 55 ? 4 : q;
    }
    G2.dama = {
      name: "Dáma",
      min: 2,
      max: 2,
      tt: 75,
      init() {
        const b = fill(64, 0);
        for (let i = 0; i < 64; i++) if (((i >> 3) + (i & 7)) % 2) {
          if (i < 24) b[i] = 3;
          if (i > 39) b[i] = 1;
        }
        return { n: 2, t: 0, b, q: 0, last: null, ev: [], end: null };
      },
      moves(s) {
        return dGen(s.b, s.t);
      },
      mv(s, p, m) {
        if (s.t !== p || !m.p || !Array.isArray(m.p) || m.p.length > 14) return false;
        const k = m.p.join(), a = dGen(s.b, p).filter((x) => x.p.join() === k)[0];
        if (!a) return false;
        const q = s.b[a.p[0]], cp = a.x.map((i) => s.b[i]);
        dApply(s.b, a);
        s.ev = [{ k: "path", p: a.p, x: a.x, cp, pc: q, up: s.b[a.p[a.p.length - 1]] !== q }];
        s.last = a.p;
        s.q = a.x.length || !dKing(q) ? 0 : s.q + 1;
        s.t = 1 - p;
        if (!dGen(s.b, s.t).length) s.end = { w: [p], why: s.b.some((z) => dCol(z) === s.t) ? "Soupeř nemá kam táhnout" : "Všechny kameny sebrány" };
        else if (s.q >= 60) s.end = { w: [], why: "30 tahů dámou bez braní" };
        return true;
      },
      bot(s, p, l, r, ms) {
        const end = Date.now() + (ms || 350), STOP = {};
        let n = 0;
        const ev = (b, me) => {
          let v = 0;
          for (let i = 0; i < 64; i++) {
            const q = b[i];
            if (!q) continue;
            const w = dCol(q) === 0, R = i >> 3, c = i & 7;
            let e = dKing(q) ? 330 : 100 + (w ? 7 - R : R) * 3 + ((w ? R === 7 : R === 0) ? 8 : 0);
            if (c > 1 && c < 6) e += 3;
            v += w ? e : -e;
          }
          return me ? -v : v;
        };
        const ab = (b, me, d, a, z, ply) => {
          if ((++n & 127) === 0 && Date.now() > end) throw STOP;
          const L2 = dGen(b, me);
          if (!L2.length) return -9e3 + ply;
          if (d <= 0 && !L2[0].x.length) return ev(b, me);
          if (ply > 20) return ev(b, me);
          for (const m of L2) {
            const c = b.slice();
            dApply(c, m);
            const v = -ab(c, 1 - me, d - 1, -z, -a, ply + 1);
            if (v >= z) return z;
            if (v > a) a = v;
          }
          return a;
        };
        let L = shuffle(dGen(s.b, p), r);
        if (L.length < 2) return L[0] && { p: L[0].p };
        let bm = L[0];
        const N = l === 1 ? 70 : l === 2 ? 12 : 0;
        try {
          for (let d = 1; d <= (l === 1 ? 1 : l === 2 ? 3 : 14); d++) {
            let a = -1e5, x = null;
            const o = [];
            for (const m of L) {
              const c = s.b.slice();
              dApply(c, m);
              let v = -ab(c, 1 - p, d - 1, -1e5, N ? 1e5 : -a, 1) + (N ? (r() - 0.5) * 2 * N : 0);
              o.push([v, m]);
              if (v > a) {
                a = v;
                x = m;
              }
            }
            bm = x;
            o.sort((i, j) => j[0] - i[0]);
            L = o.map((i) => i[1]);
          }
        } catch (e) {
          if (e !== STOP) throw e;
        }
        return { p: bm.p };
      }
    };
    var D4 = [[0, 1], [1, 0], [1, 1], [1, -1]];
    function lineWin(b, W, H, i, need) {
      const v = b[i], r = Math.floor(i / W), c = i % W;
      for (const d of D4) {
        const l = [i];
        for (const g of [1, -1]) {
          let y = r + d[0] * g, x = c + d[1] * g;
          while (y >= 0 && y < H && x >= 0 && x < W && b[y * W + x] === v) {
            l.push(y * W + x);
            y += d[0] * g;
            x += d[1] * g;
          }
        }
        if (l.length >= need) return l.sort((a, z) => a - z);
      }
      return null;
    }
    var PCF = {};
    var PSIZE = { 3: 3, 4: 7, 5: 15 };
    var PWHY = { 3: "Tři v řadě", 4: "Čtyři v řadě", 5: "Pět v řadě" };
    function pCfg(W) {
      if (PCF[W]) return PCF[W];
      const Z = PSIZE[W], N = [], C = [];
      for (let i = 0; i < Z * Z; i++) C.push([]);
      for (let r = 0; r < Z; r++) for (let c = 0; c < Z; c++) for (const d of D4) {
        const l = [];
        for (let k = 0; k < W; k++) {
          const y = r + d[0] * k, x = c + d[1] * k;
          if (y < 0 || y >= Z || x < 0 || x >= Z) break;
          l.push(y * Z + x);
        }
        if (l.length === W) {
          for (const i of l) C[i].push(N.length);
          N.push(l);
        }
      }
      return PCF[W] = { W, Z, S: Z * Z, N, C, T: { 3: [1, 30, 9e4], 4: [1, 20, 500, 9e4], 5: [1, 14, 160, 2600, 9e4] }[W], E: { 3: [0, 1, 20, 0], 4: [0, 1, 14, 160, 0], 5: [0, 1, 11, 90, 700, 0] }[W] };
    }
    function pScore(K, b, i, v) {
      let s = 0;
      for (const w of K.C[i]) {
        let n = 0, ok = true;
        for (const j of K.N[w]) {
          if (b[j] === v) n++;
          else if (b[j]) {
            ok = false;
            break;
          }
        }
        if (ok) s += K.T[n];
      }
      return s;
    }
    function pCand(K, b) {
      const o = [], Z = K.Z;
      let any = false;
      for (let i = 0; i < K.S; i++) {
        if (b[i]) {
          any = true;
          continue;
        }
        const r = Math.floor(i / Z), c = i % Z;
        let near = false;
        for (let y = Math.max(0, r - 2); y <= Math.min(Z - 1, r + 2) && !near; y++) for (let x = Math.max(0, c - 2); x <= Math.min(Z - 1, c + 2); x++) if (b[y * Z + x]) {
          near = true;
          break;
        }
        if (near) o.push(i);
      }
      return any ? o : [(K.S - 1) / 2];
    }
    function pSearch(K, b, me, root, ms) {
      const PWN = K.N, PWC = K.C, PWT = K.T, PEV = K.E, H = K.W - 1;
      const end = Date.now() + ms, STOP = {}, C = [null, fill(PWN.length, 0), fill(PWN.length, 0)], T = [0, 0, 0], F = [0, 0, 0];
      let n = 0;
      const put = (i, v, s) => {
        const A = C[v], B = C[3 - v];
        for (const w of PWC[i]) {
          const a = A[w], z = B[w];
          if (!z) {
            T[v] -= PEV[a];
            if (a === H) F[v]--;
          } else if (!a) {
            T[3 - v] -= PEV[z];
            if (z === H) F[3 - v]--;
          }
          A[w] = a + s;
          const a2 = a + s;
          if (!z) {
            T[v] += PEV[a2];
            if (a2 === H) F[v]++;
          } else if (!a2) {
            T[3 - v] += PEV[z];
            if (z === H) F[3 - v]++;
          }
        }
        b[i] = s > 0 ? v : 0;
      };
      for (let i = 0; i < K.S; i++) if (b[i]) {
        const v = b[i];
        b[i] = 0;
        put(i, v, 1);
      }
      const hot = (v) => {
        const o = [];
        for (let w = 0; w < PWN.length; w++) if (C[v][w] === H && !C[3 - v][w]) {
          for (const i of PWN[w]) if (!b[i] && o.indexOf(i) < 0) o.push(i);
        }
        return o;
      };
      const val = (i, v) => {
        let s = 0;
        const A = C[v], B = C[3 - v];
        for (const w of PWC[i]) {
          if (!B[w]) s += PWT[A[w]];
          if (!A[w]) s += PWT[B[w]] * 0.8;
        }
        return s;
      };
      const ab = (v, d, a, z, ply) => {
        if ((++n & 63) === 0 && Date.now() > end) throw STOP;
        if (F[v]) return 1e6 - ply;
        let L;
        if (F[3 - v]) {
          L = hot(3 - v);
          if (L.length > 1) return -1e6 + ply + 1;
          if (ply < 14) d = Math.max(d, 1);
        }
        if (d <= 0) return T[v] * 1.35 - T[3 - v];
        if (!L) L = pCand(K, b).map((i) => [val(i, v), i]).sort((x, y) => y[0] - x[0]).slice(0, 9).map((x) => x[1]);
        if (!L.length) return 0;
        for (const i of L) {
          put(i, v, 1);
          let q;
          try {
            q = -ab(3 - v, d - 1, -z, -a, ply + 1);
          } finally {
            put(i, v, -1);
          }
          if (q >= z) return z;
          if (q > a) a = q;
        }
        return a;
      };
      const must = hot(3 - me);
      if (must.length) return must[0];
      let bi = root[0];
      try {
        for (let d = 1; d <= (K.S < 10 ? 9 : 8); d++) {
          let a = -1e9, x = root[0];
          const o = [];
          for (const i of root) {
            put(i, me, 1);
            let q;
            try {
              q = -ab(3 - me, d - 1, -1e9, -a, 1);
            } finally {
              put(i, me, -1);
            }
            o.push([q, i]);
            if (q > a) {
              a = q;
              x = i;
            }
          }
          bi = x;
          root = [x].concat(root.filter((i) => i !== x));
          if (Math.abs(a) > 9e5) break;
        }
      } catch (e) {
        if (e !== STOP) throw e;
      }
      return bi;
    }
    G2.piskvorky = {
      name: "Piškvorky",
      min: 2,
      max: 2,
      tt: 45,
      first: true,
      opts: [{ k: "w", name: "Kolik v řadě vyhrává", v: [[3, "Tři (3×3)"], [4, "Čtyři (7×7)"], [5, "Pět (15×15)"]], d: 5 }],
      init(n, rnd, now, o) {
        const w = o && o.opt && PSIZE[o.opt.w] ? o.opt.w : 5, z = PSIZE[w];
        return { n: 2, t: 0, w, z, b: fill(z * z, 0), last: -1, line: null, c: 0, ev: [], end: null };
      },
      moves(s) {
        const o = [];
        s.b.forEach((v, i) => {
          if (!v) o.push({ i });
        });
        return o;
      },
      mv(s, p, m) {
        if (s.t !== p || !isInt(m.i, 0, s.b.length) || s.b[m.i]) return false;
        s.b[m.i] = p + 1;
        s.last = m.i;
        s.c++;
        s.ev = [{ k: "put", i: m.i, p }];
        s.t = 1 - p;
        const l = lineWin(s.b, s.z, s.z, m.i, s.w);
        if (l) {
          s.line = l;
          s.end = { w: [p], why: PWHY[s.w] };
        } else if (s.c === s.b.length) s.end = { w: [], why: "Plná plocha" };
        return true;
      },
      bot(s, p, l, r, ms) {
        const K = pCfg(s.w), b = s.b.slice(), me = p + 1, op = 2 - p, C = s.w === 3 ? G2.piskvorky.moves(s).map((m) => m.i) : pCand(K, b);
        if (s.w === 3 && r() < [0, 0.55, 0.2, 0][l]) return { i: pick(r, C) };
        const sc = (i) => pScore(K, b, i, me) * 1.15 + pScore(K, b, i, op);
        let L = C.map((i) => [sc(i) * (l === 1 ? 0.35 + r() : l === 2 ? 0.85 + r() * 0.3 : 1) + r(), i]).sort((a, z) => z[0] - a[0]);
        if (l < 3 || L[0][0] > 9e4) return { i: L[0][1] };
        return { i: pSearch(K, b, me, L.slice(0, 14).map((e) => e[1]), ms || 450) };
      }
    };
    var C4 = (() => {
      const o = [];
      for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) for (const d of D4) {
        const l = [];
        for (let k = 0; k < 4; k++) {
          const y = r + d[0] * k, x = c + d[1] * k;
          if (y < 0 || y > 5 || x < 0 || x > 6) break;
          l.push(y * 7 + x);
        }
        if (l.length === 4) o.push(l);
      }
      return o;
    })();
    var c4row = (b, c) => {
      for (let r = 5; r >= 0; r--) if (!b[r * 7 + c]) return r;
      return -1;
    };
    G2.ctyrka = {
      name: "Čtyři v řadě",
      min: 2,
      max: 2,
      tt: 40,
      init() {
        return { n: 2, t: 0, b: fill(42, 0), last: -1, line: null, c: 0, ev: [], end: null };
      },
      moves(s) {
        const o = [];
        for (let c = 0; c < 7; c++) if (!s.b[c]) o.push({ c });
        return o;
      },
      mv(s, p, m) {
        if (s.t !== p || !isInt(m.c, 0, 7) || s.b[m.c]) return false;
        const r = c4row(s.b, m.c), i = r * 7 + m.c;
        s.b[i] = p + 1;
        s.last = i;
        s.c++;
        s.t = 1 - p;
        s.ev = [{ k: "drop", i, p }];
        const l = lineWin(s.b, 7, 6, i, 4);
        if (l) {
          s.line = l;
          s.end = { w: [p], why: "Čtyři v řadě" };
        } else if (s.c === 42) s.end = { w: [], why: "Plná deska" };
        return true;
      },
      bot(s, p, l, r, ms) {
        const b = s.b.slice(), ORD = [3, 2, 4, 1, 5, 0, 6], end = Date.now() + (ms || 300), STOP = {};
        let n = 0;
        const ev = (me) => {
          let v = 0;
          for (const w of C4) {
            let a = 0, z = 0;
            for (const i of w) {
              if (b[i] === me) a++;
              else if (b[i]) z++;
            }
            if (a && !z) v += a === 3 ? 40 : a === 2 ? 8 : 1;
            else if (z && !a) v -= z === 3 ? 44 : z === 2 ? 8 : 1;
          }
          return v;
        };
        const ab = (me, d, a, z, ply) => {
          if ((++n & 255) === 0 && Date.now() > end) throw STOP;
          let any = false;
          for (const c of ORD) {
            const y = c4row(b, c);
            if (y < 0) continue;
            any = true;
            const i = y * 7 + c;
            b[i] = me;
            let v;
            try {
              v = lineWin(b, 7, 6, i, 4) ? 1e4 - ply : d <= 1 ? -ev(3 - me) : -ab(3 - me, d - 1, -z, -a, ply + 1);
            } finally {
              b[i] = 0;
            }
            if (v >= z) return z;
            if (v > a) a = v;
          }
          return any ? a : 0;
        };
        let bc = -1;
        const N = l === 1 ? 45 : l === 2 ? 6 : 0, cs = ORD.filter((c) => !b[c]);
        if (r() < 0.5) cs.reverse(), cs.sort((x, y) => Math.abs(x - 3) - Math.abs(y - 3));
        try {
          for (let d = l === 1 ? 2 : 1; d <= (l === 1 ? 2 : l === 2 ? 4 : 16); d++) {
            let a = -1e9, x = cs[0];
            for (const c of cs) {
              const i = c4row(b, c) * 7 + c;
              b[i] = p + 1;
              let v;
              try {
                v = lineWin(b, 7, 6, i, 4) ? 1e4 : d === 1 ? ev(p + 1) : -ab(2 - p, d - 1, -1e9, N ? 1e9 : -a, 1);
              } finally {
                b[i] = 0;
              }
              if (N) v += (r() - 0.5) * 2 * N;
              if (v > a) {
                a = v;
                x = c;
              }
            }
            bc = x;
            if (Math.abs(a) > 9e3) break;
          }
        } catch (e) {
          if (e !== STOP) throw e;
        }
        return { c: bc < 0 ? cs[0] : bc };
      }
    };
    var RW = [100, -20, 10, 5, 5, 10, -20, 100, -20, -40, -2, -2, -2, -2, -40, -20, 10, -2, 3, 1, 1, 3, -2, 10, 5, -2, 1, 0, 0, 1, -2, 5];
    var RWT = RW.concat(RW.slice(24, 32), RW.slice(16, 24), RW.slice(8, 16), RW.slice(0, 8));
    function rvFlips(b, i, me) {
      if (b[i]) return [];
      const r = i >> 3, c = i & 7, op = 3 - me;
      let o = [];
      for (const d of AL) {
        const l = [];
        let y = r + d[0], x = c + d[1];
        while (y >= 0 && y < 8 && x >= 0 && x < 8 && b[y * 8 + x] === op) {
          l.push(y * 8 + x);
          y += d[0];
          x += d[1];
        }
        if (l.length && y >= 0 && y < 8 && x >= 0 && x < 8 && b[y * 8 + x] === me) o = o.concat(l);
      }
      return o;
    }
    var rvMoves = (b, me) => {
      const o = [];
      for (let i = 0; i < 64; i++) if (!b[i] && rvFlips(b, i, me).length) o.push(i);
      return o;
    };
    var cnt = (b, v) => {
      let n = 0;
      for (const q of b) if (q === v) n++;
      return n;
    };
    G2.reversi = {
      name: "Reversi",
      min: 2,
      max: 2,
      tt: 60,
      init() {
        const b = fill(64, 0);
        b[27] = b[36] = 2;
        b[28] = b[35] = 1;
        return { n: 2, t: 0, b, sc: [2, 2], last: -1, ev: [], end: null };
      },
      moves(s) {
        return rvMoves(s.b, s.t + 1).map((i) => ({ i }));
      },
      mv(s, p, m) {
        if (s.t !== p || !isInt(m.i, 0, 64)) return false;
        const f = rvFlips(s.b, m.i, p + 1);
        if (!f.length) return false;
        s.b[m.i] = p + 1;
        for (const i of f) s.b[i] = p + 1;
        s.last = m.i;
        s.ev = [{ k: "flip", i: m.i, f, p }];
        s.sc = [cnt(s.b, 1), cnt(s.b, 2)];
        if (rvMoves(s.b, 2 - p).length) s.t = 1 - p;
        else if (rvMoves(s.b, p + 1).length) s.ev.push({ k: "pass", p: 1 - p });
        else {
          s.t = 1 - p;
          s.end = { w: s.sc[0] === s.sc[1] ? [] : best(s.sc), why: s.sc[0] + " : " + s.sc[1] };
        }
        return true;
      },
      bot(s, p, l, r, ms) {
        const end = Date.now() + (ms || 350), STOP = {};
        let n = 0;
        const ev = (b, me) => {
          let v = 0, e = 0;
          for (let i = 0; i < 64; i++) {
            if (!b[i]) e++;
            else v += b[i] === me ? RWT[i] : -RWT[i];
          }
          if (e < 8) v += 6 * (cnt(b, me) - cnt(b, 3 - me));
          return v + 7 * (rvMoves(b, me).length - rvMoves(b, 3 - me).length);
        };
        const play = (b, i, me) => {
          const c = b.slice();
          for (const f of rvFlips(b, i, me)) c[f] = me;
          c[i] = me;
          return c;
        };
        const ab = (b, me, d, a, z, ps2) => {
          if ((++n & 31) === 0 && Date.now() > end) throw STOP;
          if (d <= 0) return ev(b, me);
          const L2 = rvMoves(b, me);
          if (!L2.length) {
            if (ps2) return 1e3 * (cnt(b, me) - cnt(b, 3 - me));
            return -ab(b, 3 - me, d, -z, -a, true);
          }
          L2.sort((x, y) => RWT[y] - RWT[x]);
          for (const i of L2) {
            const v = -ab(play(b, i, me), 3 - me, d - 1, -z, -a, false);
            if (v >= z) return z;
            if (v > a) a = v;
          }
          return a;
        };
        const L = rvMoves(s.b, p + 1);
        if (!L.length) return null;
        if (l === 1) return { i: r() < 0.55 ? pick(r, L) : L.sort((x, y) => rvFlips(s.b, y, p + 1).length - rvFlips(s.b, x, p + 1).length)[0] };
        let bi = L[0];
        const N = l === 2 ? 8 : 0;
        try {
          for (let d = 1; d <= (l === 2 ? 2 : 12); d++) {
            let a = -1e9, x = L[0];
            for (const i of L) {
              const v = -ab(play(s.b, i, p + 1), 2 - p, d - 1, -1e9, N ? 1e9 : -a, false) + (r() - 0.5) * 2 * N;
              if (v > a) {
                a = v;
                x = i;
              }
            }
            bi = x;
          }
        } catch (e) {
          if (e !== STOP) throw e;
        }
        return { i: bi };
      }
    };
    var FLEET = [5, 4, 3, 3, 2];
    var shCells = (r, c, d, l) => {
      const o = [];
      for (let k = 0; k < l; k++) o.push((d ? r + k : r) * 10 + (d ? c : c + k));
      return o;
    };
    var around = (i) => {
      const r = Math.floor(i / 10), c = i % 10, o = [];
      for (let y = r - 1; y <= r + 1; y++) for (let x = c - 1; x <= c + 1; x++) if (y >= 0 && y < 10 && x >= 0 && x < 10) o.push(y * 10 + x);
      return o;
    };
    function fleetOk(sh) {
      if (!Array.isArray(sh) || sh.length !== 5) return false;
      const occ = {};
      for (let k = 0; k < 5; k++) {
        const a = sh[k];
        if (!Array.isArray(a) || !isInt(a[0], 0, 10) || !isInt(a[1], 0, 10) || a[2] !== 0 && a[2] !== 1) return false;
        if ((a[2] ? a[0] : a[1]) + FLEET[k] > 10) return false;
        const cs = shCells(a[0], a[1], a[2], FLEET[k]);
        for (const i of cs) for (const j of around(i)) if (occ[j] !== void 0) return false;
        for (const i of cs) occ[i] = k;
      }
      return true;
    }
    function randFleet(r) {
      for (; ; ) {
        const o = [];
        for (const l of FLEET) {
          for (let t = 0; t < 200; t++) {
            const d = rint(r, 2), a = [rint(r, d ? 11 - l : 10), rint(r, d ? 10 : 11 - l), d];
            const cs = shCells(a[0], a[1], d, l);
            let ok = true;
            for (let k = 0; k < o.length && ok; k++) {
              const q = shCells(o[k][0], o[k][1], o[k][2], FLEET[k]);
              for (const i of cs) if (around(i).some((j) => q.indexOf(j) >= 0)) {
                ok = false;
                break;
              }
            }
            if (ok) {
              o.push(a);
              break;
            }
          }
        }
        if (o.length === 5) return o;
      }
    }
    G2.lode = {
      name: "Lodě",
      min: 2,
      max: 2,
      tt: 60,
      hid: true,
      init() {
        return { n: 2, t: -1, ph: "place", rdy: [false, false], sh: [null, null], sea: [fill(100, 0), fill(100, 0)], last: null, ev: [], end: null };
      },
      moves(s) {
        const o = [];
        if (s.ph === "fire") s.sea[1 - s.t].forEach((v, i) => {
          if (!v) o.push({ i });
        });
        return o;
      },
      mv(s, p, m, rnd) {
        if (s.ph === "place") {
          if (s.rdy[p] || !fleetOk(m.ships)) return false;
          s.sh[p] = m.ships.map((a, k) => ({ r: a[0], c: a[1], d: a[2], l: FLEET[k], h: 0 }));
          s.rdy[p] = true;
          s.ev = [];
          if (s.rdy[0] && s.rdy[1]) {
            s.ph = "fire";
            s.t = s.first || 0;
            s.ev = [{ k: "go" }];
          }
          return true;
        }
        const e = 1 - p;
        if (s.t !== p || !isInt(m.i, 0, 100) || s.sea[e][m.i]) return false;
        let hit = null;
        for (const q of s.sh[e]) if (shCells(q.r, q.c, q.d, q.l).indexOf(m.i) >= 0) hit = q;
        s.last = [e, m.i];
        if (!hit) {
          s.sea[e][m.i] = 1;
          s.t = e;
          s.ev = [{ k: "miss", e, i: m.i }];
          return true;
        }
        hit.h++;
        s.sea[e][m.i] = 2;
        const ev = { k: "hit", e, i: m.i };
        if (hit.h === hit.l) {
          ev.k = "sunk";
          ev.l = hit.l;
          const cs = shCells(hit.r, hit.c, hit.d, hit.l);
          for (const i of cs) for (const j of around(i)) if (!s.sea[e][j]) s.sea[e][j] = 1;
          for (const i of cs) s.sea[e][i] = 3;
        }
        s.ev = [ev];
        if (s.sh[e].every((q) => q.h === q.l)) s.end = { w: [p], why: "Celá flotila potopena" };
        return true;
      },
      view(s, p) {
        const v = Object.assign({}, s);
        v.sh = s.sh.map((a, i) => i === p || s.end || !a ? a : a.filter((q) => q.h === q.l));
        return v;
      },
      bot(s, p, l, r) {
        if (s.ph === "place") return { ships: randFleet(r) };
        const e = 1 - p, sea = s.sea[e], free = (i) => sea[i] === 0;
        const hits = [];
        sea.forEach((v, i) => {
          if (v === 2) hits.push(i);
        });
        if (hits.length) {
          const o2 = [];
          const nb = (i, dr, dc) => {
            const y = Math.floor(i / 10) + dr, x = i % 10 + dc;
            return y < 0 || y > 9 || x < 0 || x > 9 ? -1 : y * 10 + x;
          };
          if (hits.length > 1) {
            const h = hits[1] - hits[0] < 10 && Math.floor(hits[0] / 10) === Math.floor(hits[1] / 10);
            const a = nb(hits[0], h ? 0 : -1, h ? -1 : 0), z = nb(hits[hits.length - 1], h ? 0 : 1, h ? 1 : 0);
            for (const i of [a, z]) if (i >= 0 && free(i)) o2.push(i);
          } else for (const d of OR) {
            const i = nb(hits[0], d[0], d[1]);
            if (i >= 0 && free(i)) o2.push(i);
          }
          if (o2.length && (l > 1 || r() < 0.7)) return { i: pick(r, o2) };
        }
        const F = [];
        for (let i = 0; i < 100; i++) if (free(i)) F.push(i);
        if (l === 1) return { i: pick(r, F) };
        const left = s.sh[e].filter((q) => q.h < q.l).map((q) => q.l), w = fill(100, 0);
        for (const q of left) for (let d = 0; d < 2; d++) for (let y = 0; y < (d ? 11 - q : 10); y++) for (let x = 0; x < (d ? 10 : 11 - q); x++) {
          const cs = shCells(y, x, d, q);
          if (cs.every(free)) for (const i of cs) w[i]++;
        }
        if (l === 2) {
          const P = F.filter((i) => (Math.floor(i / 10) + i) % 2 === 0 && w[i]);
          return { i: pick(r, P.length ? P : F) };
        }
        let mx = 0, o = [];
        for (const i of F) {
          if (w[i] > mx) {
            mx = w[i];
            o = [];
          }
          if (w[i] === mx) o.push(i);
        }
        return { i: pick(r, o) };
      }
    };
    var MA = [];
    var MM = [];
    for (let g = 0; g < 3; g++) for (let i = 0; i < 8; i++) {
      const a = [g * 8 + (i + 1) % 8, g * 8 + (i + 7) % 8];
      if (i % 2) {
        if (g) a.push((g - 1) * 8 + i);
        if (g < 2) a.push((g + 1) * 8 + i);
      }
      MA[g * 8 + i] = a;
    }
    for (let g = 0; g < 3; g++) for (const m of [[0, 1, 2], [2, 3, 4], [4, 5, 6], [6, 7, 0]]) MM.push(m.map((x) => g * 8 + x));
    for (const i of [1, 3, 5, 7]) MM.push([i, 8 + i, 16 + i]);
    var MOF = [];
    for (let i = 0; i < 24; i++) MOF.push(MM.filter((m) => m.indexOf(i) >= 0));
    var inMill = (b, i) => MOF[i].some((m) => b[m[0]] === b[i] && b[m[1]] === b[i] && b[m[2]] === b[i]);
    function mlMoves(s) {
      const o = [], me = s.t + 1, b = s.b;
      if (s.rm) {
        let a = [];
        for (let i = 0; i < 24; i++) if (b[i] === 3 - me) a.push(i);
        const f = a.filter((i) => !inMill(b, i));
        return (f.length ? f : a).map((x) => ({ x }));
      }
      if (s.hand[s.t]) {
        for (let i = 0; i < 24; i++) if (!b[i]) o.push({ t: i });
        return o;
      }
      const fly = cnt(b, me) === 3;
      for (let i = 0; i < 24; i++) if (b[i] === me) {
        if (fly) {
          for (let j = 0; j < 24; j++) if (!b[j]) o.push({ f: i, t: j });
        } else for (const j of MA[i]) if (!b[j]) o.push({ f: i, t: j });
      }
      return o;
    }
    function mlDo(s, m) {
      const p = s.t, me = p + 1;
      if (s.rm) {
        s.b[m.x] = 0;
        s.rm = false;
        s.q = 0;
        s.t = 1 - p;
      } else {
        if (m.f === void 0) {
          s.hand[p]--;
          s.q = 0;
        } else {
          s.b[m.f] = 0;
          s.q++;
        }
        s.b[m.t] = me;
        if (inMill(s.b, m.t) && s.b.indexOf(3 - me) >= 0) s.rm = true;
        else s.t = 1 - p;
      }
      if (!s.rm) {
        const o = s.t;
        if (s.hand[o] + cnt(s.b, o + 1) < 3) s.end = { w: [1 - o], why: "Soupeři zbyly dva kameny" };
        else if (!s.hand[o] && !mlMoves(s).length) s.end = { w: [1 - o], why: "Soupeř nemá kam táhnout" };
        else if (s.q >= 80) s.end = { w: [], why: "40 tahů bez mlýnu" };
      }
    }
    G2.mlyn = {
      name: "Mlýn",
      min: 2,
      max: 2,
      tt: 60,
      adj: MA,
      mills: MM,
      init() {
        return { n: 2, t: 0, b: fill(24, 0), hand: [9, 9], rm: false, q: 0, last: null, ev: [], end: null };
      },
      moves: mlMoves,
      mv(s, p, m) {
        if (s.t !== p) return false;
        const a = mlMoves(s).filter((x) => x.f === m.f && x.t === m.t && x.x === m.x)[0];
        if (!a) return false;
        s.ev = [a.x !== void 0 ? { k: "rm", i: a.x, p: 1 - p } : { k: "mv", f: a.f === void 0 ? -1 : a.f, t: a.t, p }];
        if (a.x === void 0) s.last = a.t;
        mlDo(s, a);
        if (s.rm) s.ev.push({ k: "mill", i: a.t });
        return true;
      },
      bot(s, p, l, r, ms) {
        const end = Date.now() + (ms || 350), STOP = {};
        let n = 0;
        const cp = (s2) => ({ b: s2.b.slice(), hand: s2.hand.slice(), t: s2.t, rm: s2.rm, q: s2.q, end: null });
        const ev = (s2) => {
          let v = 0;
          const f = [0, 0];
          for (const m of MM) {
            let a = 0, z = 0;
            for (const i of m) {
              if (s2.b[i] === 1) a++;
              else if (s2.b[i]) z++;
            }
            if (!z) f[0] += a === 3 ? 22 : a === 2 ? 14 : 0;
            if (!a) f[1] += z === 3 ? 22 : z === 2 ? 14 : 0;
          }
          const M = [0, 0];
          for (let i = 0; i < 24; i++) if (s2.b[i]) {
            for (const j of MA[i]) if (!s2.b[j]) M[s2.b[i] - 1]++;
          }
          v = 100 * (s2.hand[0] + cnt(s2.b, 1) - s2.hand[1] - cnt(s2.b, 2)) + f[0] - f[1] + 3 * (M[0] - M[1]);
          return v;
        };
        const ab = (s2, d, a, z, ply) => {
          if ((++n & 63) === 0 && Date.now() > end) throw STOP;
          if (s2.end) return s2.end.w.length ? (s2.end.w[0] ? -1 : 1) * (2e4 - ply) : 0;
          if (d <= 0 && !s2.rm) return ev(s2);
          const mx = s2.t === 0;
          let v = mx ? -1e9 : 1e9;
          for (const m of mlMoves(s2)) {
            const c = cp(s2);
            mlDo(c, m);
            const w = ab(c, c.rm ? d : d - 1, a, z, ply + 1);
            if (mx) {
              if (w > v) v = w;
              if (v > a) a = v;
            } else {
              if (w < v) v = w;
              if (v < z) z = v;
            }
            if (a >= z) break;
          }
          return v;
        };
        const L = shuffle(mlMoves(s), r);
        if (!L.length) return null;
        let bm = L[0];
        const sg = p ? -1 : 1, N = l === 1 ? 60 : l === 2 ? 10 : 0;
        try {
          for (let d = 1; d <= (l === 1 ? 1 : l === 2 ? 2 : 8); d++) {
            let a = -1e9, x = L[0];
            for (const m of L) {
              const c = cp(s);
              mlDo(c, m);
              const lo = p ? -1e9 : a, hi = p ? -a : 1e9;
              const v = sg * ab(c, c.rm ? d : d - 1, N ? -1e9 : lo, N ? 1e9 : hi, 1) + (r() - 0.5) * 2 * N;
              if (v > a) {
                a = v;
                x = m;
              }
            }
            bm = x;
          }
        } catch (e) {
          if (e !== STOP) throw e;
        }
        return bm;
      }
    };
    var clAbs = (s, p, x) => (s.col[p] * 10 + x) % 40;
    function clMoves(s) {
      if (s.ph !== "move") return [{ r: 1 }];
      const p = s.t, o = [], me = s.pos[p];
      let base = false;
      me.forEach((x, k) => {
        if (x < 0) {
          if (s.d === 6 && !base && me.indexOf(0) < 0) {
            base = true;
            o.push({ k });
          }
          return;
        }
        const t = x + s.d;
        if (t > 43 || me.indexOf(t) >= 0) return;
        for (let y = Math.max(40, x + 1); y < t; y++) if (me.indexOf(y) >= 0) return;
        o.push({ k });
      });
      return o;
    }
    var clNext = (s) => {
      s.t = (s.t + 1) % s.n;
      s.ph = "roll";
      s.tr = 0;
    };
    G2.clovece = {
      name: "Člověče, nezlob se",
      min: 2,
      max: 4,
      tt: 30,
      init(n) {
        return { n, t: 0, col: n === 2 ? [0, 2] : n === 3 ? [0, 1, 2] : [0, 1, 2, 3], pos: fill(n, 0).map(() => [-1, -1, -1, -1]), ph: "roll", d: 0, tr: 0, ev: [], end: null };
      },
      moves: clMoves,
      mv(s, p, m, rnd) {
        if (s.t !== p) return false;
        if (s.ph === "roll") {
          if (!m.r) return false;
          s.d = 1 + rint(rnd, 6);
          s.ph = "move";
          s.ev = [{ k: "roll", p, d: s.d }];
          if (!clMoves(s).length) {
            const me = s.pos[p], stuck = me.every((x) => x < 0 || x >= 40) && me.some((x) => x < 0);
            s.tr++;
            if (s.d === 6) {
              s.ph = "roll";
            } else if (stuck && s.tr < 3) {
              s.ph = "roll";
              s.ev[0].again = 1;
            } else {
              s.ev[0].no = 1;
              clNext(s);
            }
          }
          return true;
        }
        if (!clMoves(s).some((x) => x.k === m.k)) return false;
        const f = s.pos[p][m.k], t = f < 0 ? 0 : f + s.d;
        s.pos[p][m.k] = t;
        s.ev = [{ k: "mv", p, i: m.k, f, t }];
        if (t < 40) {
          const a = clAbs(s, p, t);
          for (let q = 0; q < s.n; q++) if (q !== p) s.pos[q].forEach((x, i) => {
            if (x >= 0 && x < 40 && clAbs(s, q, x) === a) {
              s.pos[q][i] = -1;
              s.ev.push({ k: "hit", p: q, i, f: x });
            }
          });
        }
        if (s.pos[p].every((x) => x >= 40)) {
          s.end = { w: [p], why: "Všechny figurky v domečku" };
          return true;
        }
        if (s.d === 6) {
          s.ph = "roll";
          s.tr = 0;
        } else clNext(s);
        return true;
      },
      wait(s) {
        let t = 250;
        for (const e of s.ev) t += e.k === "roll" ? e.no || e.again ? 1150 : 750 : e.k === "mv" ? Math.max(1, e.t - e.f) * 95 + 120 : 260;
        return t;
      },
      bot(s, p, l, r) {
        const L = clMoves(s);
        if (L.length < 2 || s.ph === "roll") return L[0];
        if (l === 1 && r() < 0.6) return pick(r, L);
        let bv = -1e9, bm = L[0];
        const danger = (a) => {
          let d = 0;
          for (let q = 0; q < s.n; q++) if (q !== p) {
            for (const x of s.pos[q]) if (x >= 0 && x < 40) {
              const g = (a - clAbs(s, q, x) + 40) % 40;
              if (g > 0 && g <= 6 && x + g < 40) d++;
            }
          }
          return d;
        };
        for (const m of L) {
          const f = s.pos[p][m.k], t = f < 0 ? 0 : f + s.d;
          let v = t * 0.3 + r() * 2;
          if (f < 0) v += 25;
          if (t >= 40 && f < 40) v += 40;
          if (t < 40) {
            const a = clAbs(s, p, t);
            for (let q = 0; q < s.n; q++) if (q !== p) {
              for (const x of s.pos[q]) if (x >= 0 && x < 40 && clAbs(s, q, x) === a) v += 45 + x;
            }
            if (l > 1) v -= danger(a) * (6 + t * 0.4);
          }
          if (f >= 0 && f < 40 && l > 1) v += danger(clAbs(s, p, f)) * (6 + f * 0.4);
          if (f === 0 && s.pos[p].indexOf(-1) >= 0) v += 8;
          if (v > bv) {
            bv = v;
            bm = m;
          }
        }
        return bm;
      }
    };
    var pv = (c) => c % 8;
    var ps = (c) => c >> 3;
    var prOk = (s, c) => s.ac ? pv(c) === 7 : s.pen ? pv(c) === 0 : pv(c) === 5 || ps(c) === s.su || pv(c) === pv(s.top);
    function prDraw(s, p, n, rnd) {
      const o = [];
      for (let i = 0; i < n; i++) {
        if (!s.dk.length) {
          s.dk = shuffle(s.di, rnd);
          s.di = [];
        }
        if (!s.dk.length) break;
        const c = s.dk.pop();
        s.h[p].push(c);
        o.push(c);
      }
      return o;
    }
    G2.prsi = {
      name: "Prší",
      min: 2,
      max: 4,
      tt: 40,
      hid: true,
      init(n, rnd) {
        const d = [];
        for (let i = 0; i < 32; i++) d.push(i);
        shuffle(d, rnd);
        const h = [];
        for (let p = 0; p < n; p++) h.push(d.splice(0, 4));
        let k = d.findIndex((c) => pv(c) !== 0 && pv(c) !== 7 && pv(c) !== 5);
        if (k < 0) k = 0;
        const top = d.splice(k, 1)[0];
        return { n, t: 0, h, dk: d, di: [], top, su: ps(top), pen: 0, ac: false, ev: [], end: null };
      },
      moves(s) {
        const o = [{ d: 1 }];
        for (const c of s.h[s.t]) if (prOk(s, c)) {
          if (pv(c) === 5) for (let q = 0; q < 4; q++) o.push({ c, s: q });
          else o.push({ c });
        }
        return o;
      },
      mv(s, p, m, rnd) {
        if (s.t !== p) return false;
        const nx = () => {
          s.t = (p + 1) % s.n;
        };
        if (m.d) {
          if (s.ac) {
            s.ac = false;
            s.ev = [{ k: "stand", p }];
          } else {
            const o = prDraw(s, p, s.pen || 1, rnd);
            s.ev = [{ k: "draw", p, n: o.length, c: o }];
            s.pen = 0;
          }
          nx();
          return true;
        }
        const i = s.h[p].indexOf(m.c);
        if (i < 0 || !prOk(s, m.c)) return false;
        if (pv(m.c) === 5 && !isInt(m.s, 0, 4)) return false;
        s.h[p].splice(i, 1);
        s.di.push(s.top);
        s.top = m.c;
        s.su = pv(m.c) === 5 ? m.s : ps(m.c);
        s.ev = [{ k: "play", p, c: m.c, s: s.su }];
        if (pv(m.c) === 0) s.pen += 2;
        s.ac = pv(m.c) === 7;
        if (!s.h[p].length) s.end = { w: [p], why: "Došly karty" };
        else nx();
        return true;
      },
      view(s, p) {
        const v = Object.assign({}, s);
        v.h = s.h.map((a, i) => i === p || s.end ? a : a.map(() => -1));
        v.dk = s.dk.length;
        v.di = s.di.length;
        v.ev = s.ev.map((e) => e.k === "draw" && e.p !== p ? { k: "draw", p: e.p, n: e.n } : e);
        return v;
      },
      wait(s) {
        let t = 450;
        for (const e of s.ev) t += e.k === "draw" ? 200 * e.n : 350;
        return t;
      },
      bot(s, p, l, r) {
        const me = s.h[p], L = me.filter((c) => prOk(s, c));
        if (!L.length) return { d: 1 };
        const nx = s.h[(p + 1) % s.n].length;
        const q = fill(4, 0);
        for (const c of me) if (pv(c) !== 5) q[ps(c)]++;
        const bs = q.indexOf(Math.max.apply(null, q));
        if (l === 1) {
          const c = pick(r, L);
          return { c, s: rint(r, 4) };
        }
        let bv = -1e9, bc = L[0];
        for (const c of L) {
          let v = r() * 2;
          if (pv(c) === 5) v -= 12 - (me.length < 3 ? 8 : 0);
          else v += q[ps(c)] * 2;
          if (pv(c) === 0 || pv(c) === 7) v += nx <= 2 ? 15 : l === 3 ? -2 : 2;
          if (v > bv) {
            bv = v;
            bc = c;
          }
        }
        return { c: bc, s: bs };
      }
    };
    var TW = 5;
    var TH = 6;
    var TE = (TH + 1) * TW;
    var tEd = (r, c) => [r * TW + c, (r + 1) * TW + c, TE + r * (TW + 1) + c, TE + r * (TW + 1) + c + 1];
    var TB = [];
    for (let i = 0; i < TE + TH * (TW + 1); i++) TB.push([]);
    for (let r = 0; r < TH; r++) for (let c = 0; c < TW; c++) for (const e of tEd(r, c)) TB[e].push(r * TW + c);
    var tDeg = (e, b) => {
      let n = 0;
      for (const x of tEd(Math.floor(b / TW), b % TW)) if (e[x] >= 0) n++;
      return n;
    };
    G2.tecky = {
      name: "Tečky a čtverečky",
      min: 2,
      max: 4,
      tt: 30,
      W: TW,
      H: TH,
      TE,
      init(n) {
        return { n, t: 0, e: fill(TB.length, -1), bx: fill(TW * TH, -1), sc: fill(n, 0), last: -1, ex: 0, ev: [], end: null };
      },
      moves(s) {
        const o = [];
        s.e.forEach((v, e) => {
          if (v < 0) o.push({ e });
        });
        return o;
      },
      mv(s, p, m) {
        if (s.t !== p || !isInt(m.e, 0, TB.length) || s.e[m.e] >= 0) return false;
        s.e[m.e] = p;
        s.last = m.e;
        s.ev = [{ k: "edge", e: m.e, p, b: [] }];
        for (const b of TB[m.e]) if (tDeg(s.e, b) === 4) {
          s.bx[b] = p;
          s.sc[p]++;
          s.ev[0].b.push(b);
        }
        if (s.ev[0].b.length && !s.ex) s.ex = 1;
        else {
          s.ex = 0;
          s.t = (p + 1) % s.n;
        }
        if (s.bx.every((b) => b >= 0)) {
          const w = best(s.sc);
          s.end = { w: w.length === s.n ? [] : w, why: s.sc.join(" : ") };
        }
        return true;
      },
      bot(s, p, l, r) {
        const e = s.e, F = G2.tecky.moves(s).map((m) => m.e), gain = (x) => {
          let n = 0;
          for (const b of TB[x]) if (tDeg(e, b) === 3) n++;
          return n;
        };
        if (l === 1 && r() < 0.4) return { e: pick(r, F) };
        const top = () => {
          let m = 0;
          for (const y of F) if (e[y] < 0) {
            const q = gain(y);
            if (q > m) m = q;
          }
          return m;
        };
        const opp = () => {
          let m = 0;
          for (const y of F) if (e[y] < 0) {
            const q = gain(y);
            if (!q) continue;
            e[y] = p;
            const v = q + top();
            e[y] = -1;
            if (v > m) m = v;
          }
          return m;
        };
        let bv = -1e9, o = [];
        for (const x of F) {
          const g = gain(x);
          e[x] = p;
          let v = g;
          if (l > 1) {
            const more = g && !s.ex;
            v = more ? g + top() + 0.1 : g - (l === 3 || r() < 0.75 ? opp() * 0.9 : 0);
          }
          e[x] = -1;
          if (v > bv + 1e-9) {
            bv = v;
            o = [];
          }
          if (v > bv - 1e-9) o.push(x);
        }
        return { e: pick(r, o) };
      }
    };
    G2.pexeso = {
      name: "Pexeso",
      min: 2,
      max: 4,
      tt: 25,
      hid: true,
      init(n, rnd) {
        const c = [];
        for (let i = 0; i < 18; i++) c.push(i, i);
        return { n, t: 0, c: shuffle(c, rnd), got: fill(36, -1), up: [], sc: fill(n, 0), seen: [], k: 0, run: 0, rl: rnd(), mm: fill(n, 0).map(() => ({})), ev: [], end: null };
      },
      moves(s) {
        const o = [], u = s.up.length === 2 ? [] : s.up;
        for (let i = 0; i < 36; i++) if (s.got[i] < 0 && u.indexOf(i) < 0) o.push({ i });
        return o;
      },
      mv(s, p, m, rnd) {
        rnd = rnd || Math.random;
        if (s.t !== p || !isInt(m.i, 0, 36) || s.got[m.i] >= 0) return false;
        if (s.up.length === 2) s.up = [];
        if (s.up.indexOf(m.i) >= 0) return false;
        s.up = s.up.concat(m.i);
        if (s.seen.indexOf(m.i) < 0) s.seen.push(m.i);
        s.k++;
        for (const q of s.mm) q[m.i] = [s.k, rnd()];
        s.ev = [{ k: "flip", i: m.i, p }];
        if (s.up.length === 2) {
          const a = s.up[0], z = s.up[1];
          if (s.c[a] === s.c[z]) {
            s.got[a] = s.got[z] = p;
            s.sc[p]++;
            s.run++;
            s.up = [];
            s.ev.push({ k: "pair", a, z, p });
            if (s.got.every((g) => g >= 0)) {
              const w = best(s.sc);
              s.end = { w: w.length === s.n ? [] : w, why: s.sc.join(" : ") };
            }
          } else {
            s.t = (p + 1) % s.n;
            s.run = 0;
            s.rl = rnd();
            s.ev.push({ k: "no" });
          }
        }
        return true;
      },
      view(s) {
        const v = Object.assign({}, s);
        v.c = s.c.map((c, i) => s.got[i] >= 0 || s.up.indexOf(i) >= 0 ? c : -1);
        delete v.seen;
        delete v.mm;
        delete v.rl;
        return v;
      },
      wait(s) {
        return s.ev.some((e) => e.k === "no") ? 2350 : s.ev.some((e) => e.k === "pair") ? 950 : 750;
      },
      /* Paměť jako u člověka: co viděl dávno nebo si nevšiml, to neví. Limit dvojic za sebou: lehká 2-3, střední 4-5, těžká 6-7. */
      bot(s, p, l, r) {
        const F = G2.pexeso.moves(s).map((m) => m.i), u = s.up.length === 1 ? s.up[0] : -1, cap = [0, 2, 4, 6][l] + (s.rl < 0.6 ? 0 : 1), P = [0, 0.5, 0.74, 0.93][l], H = [1, 7, 15, 40][l];
        const M = s.mm[p] || {}, mem = (i) => M[i] && M[i][1] < P * Math.exp(-(s.k - M[i][0]) / H), known = F.filter(mem), fresh = F.filter((i) => s.seen.indexOf(i) < 0), any = (a) => pick(r, a.length ? a : F);
        if (u >= 0) {
          const m = known.filter((i) => s.c[i] === s.c[u]);
          if (s.run >= cap) {
            const no = F.filter((i) => s.c[i] !== s.c[u]);
            return { i: any(fresh.filter((i) => s.c[i] !== s.c[u]).length ? fresh.filter((i) => s.c[i] !== s.c[u]) : no) };
          }
          if (m.length) return { i: m[0] };
          return { i: any(fresh.length && r() < [0, 0.6, 0.8, 0.95][l] ? fresh : F.filter((i) => known.indexOf(i) < 0)) };
        }
        const slip = s.run >= cap || r() < [0, 0.3, 0.2, 0.1][l] * s.run;
        if (!slip) {
          for (const a of known) for (const z of known) if (a !== z && s.c[a] === s.c[z]) return { i: a };
        }
        return { i: any(fresh.length ? fresh : F.filter((i) => known.indexOf(i) < 0)) };
      }
    };
    function dScore(v) {
      const c = fill(7, 0);
      for (const x of v) c[x]++;
      if (!v.length) return 0;
      const kinds = (c2) => {
        let s = 0;
        for (let k = 1; k < 7; k++) {
          if (!c2[k]) continue;
          if (c2[k] > 2) s += (k === 1 ? 1e3 : k * 100) * Math.pow(2, c2[k] - 3);
          else if (k === 1) s += 100 * c2[k];
          else if (k === 5) s += 50 * c2[k];
          else return -1;
        }
        return s;
      };
      let b = kinds(c);
      const st = (a, z, pt) => {
        const d = c.slice();
        for (let k = a; k <= z; k++) if (--d[k] < 0) return;
        const q = kinds(d);
        if (q >= 0) b = Math.max(b, pt + q);
      };
      st(1, 6, 1500);
      st(2, 6, 750);
      st(1, 5, 500);
      return Math.max(0, b);
    }
    var dAny = (v) => {
      const c = fill(7, 0);
      for (const x of v) c[x]++;
      return c[1] > 0 || c[5] > 0 || c.some((x) => x > 2) || c[2] && c[3] && c[4] && c[6] && c[5] > 0;
    };
    var GOAL = 4e3;
    G2.kostky = {
      name: "Kostky",
      min: 2,
      max: 4,
      tt: 40,
      goal: GOAL,
      score: dScore,
      init(n) {
        return { n, t: 0, d: [], ph: "roll", pts: 0, kept: [], sc: fill(n, 0), ev: [], end: null };
      },
      moves(s) {
        if (s.ph === "roll") return [{ r: 1 }];
        const o = [], n = s.d.length;
        for (let m = 1; m < 1 << n; m++) {
          const k = [];
          for (let i = 0; i < n; i++) if (m >> i & 1) k.push(i);
          if (dScore(k.map((i) => s.d[i]))) o.push({ k, a: "r" }, { k, a: "b" });
        }
        return o;
      },
      mv(s, p, m, rnd) {
        if (s.t !== p) return false;
        const nx = () => {
          s.t = (p + 1) % s.n;
          s.ph = "roll";
          s.pts = 0;
        };
        const roll = (n) => {
          s.d = fill(n, 0).map(() => 1 + rint(rnd, 6));
          s.ev.push({ k: "roll", p, d: s.d.slice() });
          s.ph = "pick";
          if (!dAny(s.d)) {
            s.ev.push({ k: "bust", p, l: s.pts });
            nx();
          }
        };
        if (s.ph === "roll") {
          if (!m.r) return false;
          s.ev = [];
          s.kept = [];
          s.pts = 0;
          roll(6);
          return true;
        }
        if (!Array.isArray(m.k) || !m.k.length || m.k.length > 6 || m.k.some((x, i) => !isInt(x, 0, s.d.length) || m.k.indexOf(x) !== i) || m.a !== "r" && m.a !== "b") return false;
        const v = m.k.map((i) => s.d[i]), q = dScore(v);
        if (!q) return false;
        s.pts += q;
        s.kept = s.kept.concat(v);
        s.ev = [];
        const left = s.d.length - v.length;
        if (m.a === "b") {
          s.sc[p] += s.pts;
          s.ev = [{ k: "bank", p, n: s.pts }];
          s.d = [];
          if (s.sc[p] >= GOAL) {
            s.end = { w: [p], why: s.sc[p] + " bodů" };
            return true;
          }
          nx();
          return true;
        }
        if (!left) s.kept = [];
        roll(left || 6);
        return true;
      },
      wait(s) {
        return s.ev.some((e) => e.k === "bust") ? 2100 : s.ev.some((e) => e.k === "roll") ? 1300 : 800;
      },
      bot(s, p, l, r) {
        if (s.ph === "roll") return { r: 1 };
        const O = G2.kostky.moves(s).filter((m) => m.a === "r").map((m) => ({ k: m.k, q: dScore(m.k.map((i) => s.d[i])) }));
        const n = s.d.length, all2 = O.filter((o) => o.k.length === n)[0];
        if (all2 && s.pts + all2.q < 2500) return { k: all2.k, a: s.sc[p] + s.pts + all2.q >= GOAL ? "b" : "r" };
        O.sort((a, z) => z.q - a.q || a.k.length - z.k.length);
        const mx = O[0];
        if (s.sc[p] + s.pts + mx.q >= GOAL) return { k: mx.k, a: "b" };
        const risk = [0, 0.67, 0.44, 0.28, 0.16, 0.08, 0.03], tot = s.pts + mx.q, lead = Math.max.apply(null, s.sc.filter((_, i) => i !== p));
        if (l === 1) return { k: mx.k, a: tot >= 300 || r() < 0.4 ? "b" : "r" };
        let bv = tot + (lead > 3300 ? -200 : 0), bm = { k: mx.k, a: "b" };
        for (const o of O) {
          const left = n - o.k.length || 6, t = s.pts + o.q, e = (1 - risk[left]) * (t + 90 + left * 45);
          if (e > bv) {
            bv = e;
            bm = { k: o.k, a: "r" };
          }
        }
        return bm;
      }
    };
    var QN = 12;
    function mkQ(i, r) {
      let a, b, t, v;
      const k = i < 3 ? 0 : i < 6 ? rint(r, 3) : 1 + rint(r, 4);
      if (k === 0) {
        a = 5 + rint(r, 30 + i * 3);
        b = 3 + rint(r, 30 + i * 3);
        if (r() < 0.5) {
          t = a + " + " + b;
          v = a + b;
        } else {
          if (b > a) {
            const x = a;
            a = b;
            b = x;
          }
          t = a + " − " + b;
          v = a - b;
        }
      } else if (k === 1) {
        a = 2 + rint(r, 9);
        b = 2 + rint(r, 9 + (i > 8 ? 4 : 0));
        t = a + " × " + b;
        v = a * b;
      } else if (k === 2) {
        b = 2 + rint(r, 9);
        v = 2 + rint(r, 10);
        t = b * v + " : " + b;
      } else if (k === 3) {
        a = 2 + rint(r, 8);
        b = 2 + rint(r, 8);
        const c = 1 + rint(r, 20);
        t = a + " × " + b + " + " + c;
        v = a * b + c;
      } else {
        v = 3 + rint(r, 30);
        a = v + 4 + rint(r, 40);
        t = "? + " + (a - v) + " = " + a;
      }
      const o = [v];
      while (o.length < 4) {
        const w = v + pick(r, [-10, -3, -2, -1, 1, 2, 3, 10, 5, -5]);
        if (w >= 0 && o.indexOf(w) < 0) o.push(w);
      }
      shuffle(o, r);
      return { t, o, c: o.indexOf(v) };
    }
    G2.pocty = {
      name: "Rychlé počty",
      min: 2,
      max: 4,
      tt: 0,
      rt: true,
      tick: 200,
      QN,
      init(n, r, now) {
        const q = [];
        for (let i = 0; i < QN; i++) q.push(mkQ(i, r));
        return { n, t: -1, q, i: fill(n, 0), lk: fill(n, 0), bad: fill(n, 0), go: (now || now0()) + 3200, bt: fill(n, 0), ev: [], end: null };
      },
      moves() {
        return [{ a: 0 }, { a: 1 }, { a: 2 }, { a: 3 }];
      },
      mv(s, p, m, r, now) {
        now = now || now0();
        if (now < s.go || now < s.lk[p] || !isInt(m.a, 0, 4)) return false;
        const q = s.q[s.i[p]];
        if (!q) return false;
        if (m.i !== void 0 && m.i !== s.i[p]) return "quiet";
        if (q.c === m.a) {
          s.i[p]++;
          s.ev = [{ k: "ok", p }];
          if (s.i[p] >= QN) s.end = { w: [p], why: "Všech " + QN + " příkladů" };
        } else {
          s.bad[p]++;
          s.lk[p] = now + 1800;
          s.ev = [{ k: "bad", p }];
        }
        return true;
      },
      view(s, p, now) {
        now = now || now0();
        return { n: s.n, t: -1, q: s.q[s.i[p]] ? { t: s.q[s.i[p]].t, o: s.q[s.i[p]].o } : null, i: s.i, bad: s.bad, lk: Math.max(0, s.lk[p] - now), go: Math.max(0, s.go - now), ev: s.ev, end: s.end };
      },
      step(s, bots, r, now) {
        let ch = false;
        if (now < s.go) return false;
        if (now > s.go + 24e4) {
          const w = best(s.i);
          s.end = { w: w.length === s.n ? [] : w, why: "Došel čas" };
          s.ev = [];
          return true;
        }
        bots.forEach((l, p) => {
          if (!l || s.end) return;
          const T = [0, 6200, 4e3, 2500][l];
          if (!s.bt[p]) {
            s.bt[p] = now + T * (0.6 + r() * 0.8);
            return;
          }
          if (now >= s.bt[p]) {
            const q = s.q[s.i[p]], ok = r() > [0, 0.22, 0.12, 0.05][l];
            if (this.mv(s, p, { a: ok ? q.c : (q.c + 1) % 4 }, r, now)) ch = true;
            s.bt[p] = now + T * (0.6 + r() * 0.8) + (ok ? 0 : 1800);
          }
        });
        return ch;
      }
    };
    var MW = 36;
    var MH = 46;
    var DX = [0, 1, 0, -1];
    var DY = [-1, 0, 1, 0];
    var moNew = (s, now) => {
      const P = [[8, 38, 0], [27, 7, 2], [27, 38, 0], [8, 7, 2]];
      s.p = [];
      s._g = new Uint8Array(MW * MH);
      for (let i = 0; i < s.n; i++) {
        const a = P[i];
        s.p.push({ x: a[0], y: a[1], d: a[2], al: true, tr: [[a[0], a[1]]], a: s.p0 ? s.p0[i] : 0 });
        s._g[a[1] * MW + a[0]] = i + 1;
      }
      s.qd = s.p.map(() => []);
      s.go = now + 2600;
      s.nx = s.go;
      s.rd = null;
      s.k = 0;
      s.r = (s.r || 0) + 1;
    };
    G2.motorky = {
      name: "Světelné motorky",
      min: 2,
      max: 4,
      tt: 0,
      rt: true,
      tick: 105,
      W: MW,
      H: MH,
      WIN: 3,
      init(n, r, now) {
        const s = { n, t: -1, sc: fill(n, 0), ev: [], end: null };
        moNew(s, now || now0());
        return s;
      },
      moves() {
        return [{ d: 0 }, { d: 1 }, { d: 2 }, { d: 3 }];
      },
      /* tah {d: směr, k: ve kterém kroku zatočit, q: pořadí} – telefon posílá zatáčku s předstihem, aby seděla na políčko i přes síť */
      mv(s, p, m) {
        if (!isInt(m.d, 0, 4)) return false;
        const b = s.p[p], q = s.qd[p], seq = isInt(m.q, 0, 1e9) ? m.q : 0, done = () => {
          if (q.length) q[q.length - 1].q = seq;
          else b.a = seq;
          return "quiet";
        };
        if (s.rd || !b.al) return done();
        const l = q.length ? q[q.length - 1].d : b.d;
        if (q.length > 2 || m.d === l || (m.d + 2) % 4 === l) return done();
        q.push({ d: m.d, k: isInt(m.k, 0, s.k + 14) ? m.k : 0, q: seq });
        s.idl = 0;
        return "quiet";
      },
      view(s, p, now) {
        now = now || now0();
        return { n: s.n, t: -1, sc: s.sc, p: s.p, go: Math.max(0, s.go - now), rd: s.rd, k: s.k, r: s.r, ev: s.ev, end: s.end };
      },
      poll: 35,
      /* kroky podle hodin, ne podle časovače: když se server opozdí, dožene to */
      step(s, bots, r, now) {
        if (s.rd) return this.one(s, bots, r, now);
        if (now < s.nx) return false;
        let ch = false, ev = [];
        for (let n = 0; n < 4 && now >= s.nx && !s.rd && !s.end; n++) {
          s.nx += this.tick;
          if (this.one(s, bots, r, now)) {
            ch = true;
            ev = ev.concat(s.ev);
          }
        }
        if (now - s.nx > 1e3) s.nx = now;
        s.ev = ev;
        return ch;
      },
      one(s, bots, r, now) {
        if (s.rd) {
          if (now >= s.rd.u) {
            if (s.rd.fin) return false;
            s.p0 = s.p.map((q) => q.a);
            moNew(s, now);
            s.ev = [{ k: "new" }];
            return true;
          }
          return false;
        }
        const g = s._g;
        s.k++;
        s.ev = [];
        bots.forEach((l, i) => {
          if (l && s.p[i].al) {
            const d = moBot(s, i, l, r);
            if (d !== s.p[i].d) s.qd[i] = [{ d, k: 0, q: 0 }];
          }
        });
        const nx = s.p.map((q, i) => {
          if (!q.al) return -1;
          if (s.qd[i].length && s.qd[i][0].k <= s.k) {
            const e = s.qd[i].shift(), d = e.d;
            if (e.q) q.a = e.q;
            if (d !== q.d && (d + 2) % 4 !== q.d) {
              q.d = d;
              q.tr.push([q.x, q.y]);
            }
          }
          const x = q.x + DX[q.d], y = q.y + DY[q.d];
          return x < 0 || y < 0 || x >= MW || y >= MH ? -2 : y * MW + x;
        });
        s.p.forEach((q, i) => {
          if (!q.al) return;
          if (nx[i] === -2 || g[nx[i]] || nx.some((z, j) => j !== i && z === nx[i])) q.dead = 1;
        });
        s.p.forEach((q, i) => {
          if (!q.al) return;
          if (q.dead) {
            q.al = false;
            delete q.dead;
            s.ev.push({ k: "boom", p: i, x: q.x, y: q.y });
            return;
          }
          q.x += DX[q.d];
          q.y += DY[q.d];
          g[nx[i]] = i + 1;
        });
        const al = [];
        s.p.forEach((q, i) => {
          if (q.al) al.push(i);
        });
        if (al.length < 2) {
          const w = al.length ? al[0] : -1;
          if (w >= 0) s.sc[w]++;
          s.idl = (s.idl || 0) + 1;
          const fin = w >= 0 && s.sc[w] >= 3;
          s.rd = { w, u: now + 2e3, fin };
          if (s.idl > 5) {
            s.rd.fin = true;
            s.end = { w: [], why: "Nikdo neřídí" };
          } else if (fin) s.end = { w: [w], why: s.sc.join(" : ") };
        }
        return true;
      }
    };
    function moBot(s, i, l, r) {
      const q = s.p[i], g = s._g, cap = [0, 40, 160, 420][l], N = MW * MH;
      let bd = q.d, bv = -1e9;
      const ax0 = q.x + DX[q.d], ay0 = q.y + DY[q.d], ahead = ax0 >= 0 && ay0 >= 0 && ax0 < MW && ay0 < MH && !g[ay0 * MW + ax0];
      if (l === 1 && ahead && r() < 0.6) return r() < 0.05 ? (q.d + (r() < 0.5 ? 1 : 3)) % 4 : q.d;
      const seen = new Uint8Array(N), st = [];
      for (let z = 0; z < 3; z++) {
        const d = (q.d + (z === 0 ? 0 : z === 1 ? 1 : 3)) % 4, x = q.x + DX[d], y = q.y + DY[d];
        if (x < 0 || y < 0 || x >= MW || y >= MH || g[y * MW + x]) continue;
        const mark = z + 1;
        let len = 1, n = 0;
        st[0] = y * MW + x;
        seen[st[0]] = mark;
        for (let h = 0; h < len && n < cap; h++) {
          n++;
          const a = st[h], cx = a % MW, cy = (a - cx) / MW;
          let b;
          if (cy > 0) {
            b = a - MW;
            if (!g[b] && seen[b] !== mark) {
              seen[b] = mark;
              st[len++] = b;
            }
          }
          if (cx < MW - 1) {
            b = a + 1;
            if (!g[b] && seen[b] !== mark) {
              seen[b] = mark;
              st[len++] = b;
            }
          }
          if (cy < MH - 1) {
            b = a + MW;
            if (!g[b] && seen[b] !== mark) {
              seen[b] = mark;
              st[len++] = b;
            }
          }
          if (cx > 0) {
            b = a - 1;
            if (!g[b] && seen[b] !== mark) {
              seen[b] = mark;
              st[len++] = b;
            }
          }
        }
        let v = n + (z === 0 ? 6 : 0) + r() * 6, run = 0, X = x, Y = y;
        while (run < 9 && X >= 0 && Y >= 0 && X < MW && Y < MH && !g[Y * MW + X]) {
          run++;
          X += DX[d];
          Y += DY[d];
        }
        v += run * 1.5;
        if (l === 3) {
          let bdst = 99;
          for (let j = 0; j < s.p.length; j++) {
            const o = s.p[j];
            if (j !== i && o.al) bdst = Math.min(bdst, Math.abs(o.x + DX[o.d] * 5 - x) + Math.abs(o.y + DY[o.d] * 5 - y));
          }
          v -= bdst * 0.5;
        }
        if (v > bv) {
          bv = v;
          bd = d;
        }
      }
      return bd;
    }
    var ORDER2 = ["sachy", "prsi", "clovece", "piskvorky", "lode", "motorky", "dama", "kostky", "ctyrka", "pexeso", "mlyn", "pocty", "reversi", "tecky"];
    module2.exports = { G: G2, ORDER: ORDER2, shuffle, clone, rint, FLEET, shCells, fleetOk, randFleet, around, dScore, clAbs, clMoves, dGen, rvFlips, prOk, _ch: { chGen, chDo, chUndo, chLegal } };
  }
});

// srv/slovnik.js
var require_slovnik = __commonJS({
  "srv/slovnik.js"(exports2, module2) {
    "use strict";
    var g = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : global;
    var K = 7;
    var h = (s, x) => {
      for (let i = 0; i < s.length; i++) x = Math.imul(x ^ s.charCodeAt(i), 16777619);
      x ^= x >>> 15;
      x = Math.imul(x, 2246822507);
      x ^= x >>> 13;
      return x >>> 0;
    };
    var load = (b) => {
      g.__partieSlova = b;
    };
    var raw = (w) => {
      const B = g.__partieSlova, M = B.length * 8, a = h(w, 2166136261), b = (h(w, 84696351) | 1) >>> 0;
      for (let i = 0; i < K; i++) {
        const q = (a + i * b) % M;
        if (!(B[q >>> 3] & 1 << (q & 7))) return false;
      }
      return true;
    };
    var ext = null;
    var setKnown = (f) => {
      ext = f;
    };
    var known = (w) => {
      if (ext) {
        const q = ext(w);
        return q === null || q === void 0 ? null : q === true || String(q) === "true";
      }
      if (!g.__partieSlova) return null;
      return raw(w) || w.length > 5 && w.slice(0, 2) === "ne" && raw(w.slice(2)) || w.length > 6 && w.slice(0, 3) === "nej" && raw(w.slice(3));
    };
    module2.exports = { load, known, setKnown, ready: () => !!g.__partieSlova };
  }
});

// srv/slabiky.json
var require_slabiky = __commonJS({
  "srv/slabiky.json"(exports2, module2) {
    module2.exports = ["BA BE BI BO BU BY CE CI DA DE DI DO DU HA HO HU JA JE KA KE KO KU LA LE LI LO LU MA ME MI MO MU NA NE NI NO NU PA PE PI PO PR PU RA RE RI RO RU SA SE SI SK SO SP ST SU TA TE TI TO TR TU VA VE VI VO VY ZA ZE ZI ZO ZU CH KL KR PL BR DR PŘ TŘ KŘ ČA ČE ČI ČÍ ŠA ŠE ŠI ŠT ŠK ŽA ŽE ŽI ŘE ŘÍ ZÁ NÁ PÁ VÝ ZÍ NĚ TĚ DĚ MĚ BĚ VĚ HÁ LÁ MÍ SÍ KÝ FA FI FO FE GA GO HE HI JI JO JU KI MY NY PY RY SY TY DÁ JÁ MÁ SÁ TÁ BÍ LÍ NÍ PÍ RÍ TÍ VÍ ŽÁ SL SM SN SV ZB ZD ZN ZR VL VR TL KV KN HL HR HN ŠL CK AB AD AK AL AN AR AS AT EN ER ES ET IN IS IT OB OD OK OL ON OP OR OS OT UD UK UL UN UR US", "ENI OVA ANI ELA ACE OST STI NEC KOL VAN ROD LOV ZAK PIS TAL MIN DEN HOD LES SVE BRA KRA TRA DRA PLA SLA STE SMA SKO ZDA STA STO STR PRO POD NAD ROZ OBE ATE ICE KOV LAV MAS NIC OKO ORA PAL RUB SLO TEK VOD ZAL PŘI PŘE PŘÍ ŠTĚ ČEN ŽEN VÝS ZÁK POČ ODČ NÝM ÁNÍ ENÍ OVÁ ÝCH ŠEK ŘEK TŘE STŘ ŽIV ČKA CKY NIK TEL ROV VAL DLO CHA CHO SKA SKY TVA LNI PRA PRI PRE SPO SPR ZVO ZNA ZNE NOS NOV OKA ONI ODE LED ČAS DOM HRA HLA HRO KAM KNI KRE KRO KVA KVĚ LID LOD MOC MOR MRA NOC NEB NEJ OBR OBL PAD PAN PAR PES PEC PLE PLO POL POR PRV RAD RAN REK RES RYB SAD SED SEN SIL SKL SLU SMR SNA SNE SOU SPA SPI STU SUD SVA SVO TAK TEN TOP TRH TRV UCH UHL UST VAR VEL VES VID VLA VRA VRT VYS ZAB ZAH ZAS ZBO ZDE ZEM ZLA ZLO ZUB ŽAB ŽLU ŠPI ČIN ČTE ČER CIT CEL DIV DLE DOB DOL DUB DVA DVO JED JAK JIN KAR KAT KLA KLE KLI KLO KLU KOS KOT KUP KUS LAK LEK LET LEV LIS LOM LUK MAL MAT MED MEZ MOD MOT MUS NAS NAM OCH OPR ORG PAK PEK PEN PER POS ROK ROH ROS RUK SAL SLE SOL SYN SYR TEM TER TIK TON TRU VEN VER VIN VOJ VOL ZIM ZEL PLN OTE OHN NES NEM ČÁS ŘÁD ŘÍK ŽÍT BÝT MÝT"];
  }
});

// srv/botslova.json
var require_botslova = __commonJS({
  "srv/botslova.json"(exports2, module2) {
    module2.exports = ["absolutní", "absolutním", "absolutně", "absolvent", "absolventi", "absolventů", "absolvoval", "absolvovat", "absurdní", "abych", "abychom", "abys", "abyste", "adresa", "adresu", "adresy", "advokát", "agentem", "agresivní", "ahoj", "akorát", "alespoň", "alfa", "algoritmus", "alibi", "americká", "americké", "americký", "amerických", "anglicky", "aniž", "anton", "antona", "antone", "apríl", "architekt", "arogantní", "asistent", "asistentka", "aspirin", "aspoň", "autem", "auto", "autobusu", "autonehoda", "autonehodu", "autonehodě", "avšak", "azimut", "babek", "babi", "babička", "baby", "bacha", "balerína", "baru", "baterie", "bavit", "bene", "bere", "bereš", "beru", "beton", "betonu", "beze", "bezpečnost", "bezpečné", "bezpečí", "bezva", "bezvědomí", "bikiny", "bikinách", "bingo", "bitva", "blesk", "blázen", "blázne", "blízko", "blízkosti", "bobe", "boha", "bohu", "bohužel", "bojoval", "bojovala", "bojovali", "bojovat", "bojovníci", "bojovník", "bojová", "bojové", "bojuje", "bolest", "bolesti", "bolestivé", "bolestí", "bolet", "bolí", "bomba", "boty", "bože", "bral", "bratr", "bratra", "bratrem", "bratrovi", "bratře", "bratři", "bravo", "brzo", "brzy", "brácha", "brácho", "brát", "brífink", "bude", "budeme", "budete", "budeš", "budou", "budoucnost", "budu", "bych", "bychom", "bydlel", "bydlela", "bydlení", "bydlet", "byla", "byli", "bylo", "byly", "byste", "bílá", "bílé", "bílý", "býti", "býval", "bývalý", "během", "běžte", "cele", "celkem", "celou", "cely", "celá", "celé", "celého", "celém", "celý", "celých", "celým", "centru", "centrum", "cenu", "cesta", "cestou", "cestování", "cestu", "cesty", "cestě", "charisma", "charleston", "chce", "chceme", "chcete", "chceš", "chci", "chilli", "chirurg", "chirurgie", "chlap", "chlapa", "chlapci", "chlape", "chlapec", "chlapech", "chlapi", "chlapy", "chlapík", "chlapče", "chlupy", "chlápek", "chodil", "chodit", "chodí", "choval", "chovat", "chová", "chování", "chováš", "chránit", "chrání", "chtít", "chtějí", "chtěl", "chtěla", "chudák", "chutná", "chuť", "chvilku", "chvíli", "chyba", "chybí", "chybíš", "chybět", "chápete", "chápeš", "chápu", "cigaretu", "cigarety", "citlivá", "citlivé", "citlivý", "citově", "cituji", "city", "citů", "civilisty", "civilisté", "civilistů", "civilizace", "cizí", "cokoli", "cokoliv", "cookie", "copak", "cože", "cožpak", "cvičení", "cyklus", "cítil", "cítit", "cítím", "cítíš", "dala", "daleko", "dali", "další", "dalších", "dalšího", "dani", "dcera", "dceru", "dcery", "dejte", "denní", "denně", "deník", "deprese", "depresi", "depresivní", "deset", "desky", "detektiv", "detektiva", "detektive", "detonátor", "diplom", "dispozici", "divadla", "divadle", "divadlo", "divize", "divná", "divné", "divného", "divný", "divně", "divoká", "divoké", "divoký", "divu", "dlouho", "dlouhou", "dlouhá", "dlouhé", "dlouhý", "dlužíte", "dnes", "dneska", "dnešek", "doba", "dobou", "dobro", "dobrou", "dobrá", "dobré", "dobrého", "dobrý", "dobrých", "dobrým", "dobu", "doby", "dobýt", "době", "dobře", "dobří", "docela", "dochází", "dohnal", "dohnat", "dohodu", "dohromady", "dokazovat", "dokazuje", "dokaž", "doklady", "dokola", "dokonalý", "dokonce", "dokončit", "doktor", "doktora", "doktore", "doktrína", "dokud", "dokázal", "dokázala", "dokázali", "dolar", "dolarech", "dolary", "dolarů", "dole", "doleva", "dolní", "dolu", "doly", "dolů", "doma", "domem", "domluvit", "domorodci", "domov", "domova", "domu", "domy", "domácí", "domě", "domů", "doopravdy", "dopadlo", "dopis", "dopisy", "doplnit", "doporučení", "doporučuji", "doposud", "doprava", "dopravní", "doprovod", "doprovodit", "doprovodím", "dorazil", "dorazila", "dorazili", "dorazí", "doslova", "dost", "dostal", "dostala", "dostali", "dostalo", "dostane", "dostaneme", "dostaneš", "dostanu", "dostat", "dostatek", "dostatečně", "dosud", "dosáhl", "dosáhli", "dosáhnout", "doteď", "dotkni", "dotýkat", "doufal", "doufala", "doufat", "doufejme", "doufám", "doušek", "dovnitř", "dovolit", "dovolte", "dočasně", "dočkat", "došlo", "dožít", "drahoušek", "drahoušku", "drahá", "drahé", "drahý", "drak", "draka", "drama", "drink", "druh", "druhou", "druhá", "druhé", "druhý", "držení", "držet", "držte", "drží", "držíte", "dube", "dubem", "duben", "dubna", "dubnové", "dubnu", "dubová", "dubové", "dubového", "dubový", "dubových", "dubu", "duby", "dubů", "duch", "ducha", "duchové", "duchy", "duše", "duši", "dvacet", "dvaceti", "dvacku", "dvacátého", "dvakrát", "dvanáct", "dvanácti", "dvanácté", "dveře", "dvojitou", "dvojité", "dvojitý", "dvojka", "dvojčata", "dvojče", "dvora", "dvorku", "dvou", "dvoře", "dvěma", "dálnice", "dálnici", "dáme", "dámy", "dárek", "dáte", "dával", "dávat", "dávej", "dávno", "dává", "démoni", "díry", "dítě", "dítětem", "díval", "dívat", "dýchat", "dýchej", "děcka", "děcko", "děje", "dějiny", "děkuji", "děkuju", "dělal", "dělat", "dělá", "dělám", "děláme", "děláte", "děláš", "dětem", "děti", "děvčata", "děvče", "dřív", "důležité", "důležitý", "důvod", "důvodu", "důvody", "důvodů", "efekt", "elegantní", "elektrické", "elektrický", "elektřina", "elektřinu", "emoce", "epizoda", "espresso", "evidentně", "existence", "existenci", "existuje", "existují", "exkluzivní", "experiment", "expert", "exploduje", "exploze", "explozi", "fajn", "fakt", "fakta", "faktem", "fakticky", "falešné", "falešný", "fanoušek", "fantazie", "federace", "federální", "festival", "figurín", "figurína", "figurínu", "figuríny", "film", "filmech", "filmu", "filmy", "filmů", "finanční", "finále", "firma", "firmu", "firmy", "firmě", "formě", "fotbal", "fotek", "fotka", "fotku", "fotky", "fotografie", "frank", "franku", "frekvence", "frekvenci", "fungoval", "fungovalo", "fungovat", "funguje", "funkce", "furt", "fyzicky", "galaxie", "galaxii", "gang", "gangu", "garáže", "garáži", "gauč", "gauči", "generace", "geneticky", "geniální", "golf", "golfu", "gratuluji", "gratuluju", "guvernér", "guvernéra", "hajzla", "hajzlu", "haló", "harmonii", "hele", "herečka", "hergot", "herpes", "heslo", "hezky", "hezká", "hezké", "hezký", "historické", "historie", "historii", "historka", "historku", "historky", "hlad", "hlas", "hlasování", "hlasy", "hlava", "hlavní", "hlavního", "hlavním", "hlavně", "hlavou", "hlavu", "hlavy", "hlavě", "hledal", "hledat", "hlediska", "hledá", "hledám", "hledáme", "hledání", "hloupá", "hluboko", "hluk", "hluku", "hlupák", "hlášení", "hmota", "hmoty", "hned", "hnout", "hnízda", "hnízdečko", "hochu", "hodin", "hodinami", "hodinu", "hodiny", "hodnocení", "hodný", "hodně", "holek", "holka", "holky", "holčička", "honem", "honil", "hory", "horší", "hotel", "hotelu", "hotová", "hoši", "hraje", "hrajeme", "hrajete", "hraješ", "hrajou", "hraju", "hrají", "hranic", "hranice", "hranici", "hraní", "hračka", "hrdina", "hrob", "hrobu", "hromada", "hromadu", "hrozba", "hrozbou", "hrozbu", "hroznou", "hrozná", "hrozné", "hrozný", "hrozně", "hrozí", "hrubou", "hrubá", "hrubé", "hrubý", "hrubě", "hrál", "hrát", "hrášek", "hubu", "hudba", "hudbu", "humor", "humra", "hurá", "hustý", "hvězda", "hvězdami", "hvězdy", "hádat", "hádám", "hřiště", "idol", "ihned", "imunitu", "infarkt", "infekce", "informace", "informaci", "informací", "informovat", "inspektor", "inspektora", "inspektore", "inspirace", "inspiraci", "inspirací", "inspiroval", "inspirovat", "inspiruje", "instrukce", "intenzivní", "internet", "internetu", "investice", "investoval", "investovat", "ironické", "ironie", "jakmile", "jako", "jakoby", "jakou", "jakpak", "jaká", "jaké", "jaký", "jakým", "jasné", "jasný", "jasně", "jazyk", "jdeme", "jdete", "jdeš", "jede", "jedeme", "jeden", "jedenáct", "jediná", "jediné", "jediný", "jediným", "jedna", "jednička", "jedno", "jednoduché", "jednoduchý", "jednoho", "jednom", "jednou", "jednu", "jednání", "jedné", "jedním", "jedu", "jeho", "jejich", "její", "jela", "jenom", "jeskyni", "jeskyně", "jestli", "jestlipak", "jestliže", "jezdec", "jezdit", "ještě", "jich", "jinak", "jinam", "jinde", "jindy", "jinou", "jiná", "jiné", "jiného", "jiném", "jinému", "jiní", "jiný", "jiných", "jiným", "jinými", "jistá", "jistý", "jistě", "jmenoval", "jmenuje", "jmenuju", "jméno", "jojo", "jsem", "jsme", "jsou", "jste", "judy", "jádra", "jádro", "jádru", "jámy", "játra", "jídle", "jídlem", "jídlo", "jízda", "jízdenka", "jízdenku", "jízdenky", "kafe", "kalhoty", "kamarád", "kamaráda", "kamaráde", "kamarádi", "kamarádka", "kamarádky", "kamarády", "kamera", "kameru", "kamery", "kampak", "kampaně", "kancelář", "kanceláře", "kanceláři", "kapes", "kapesné", "kapesní", "kapesník", "kapesníku", "kapesníky", "kapesníček", "kapesníčky", "kapitán", "kapitána", "kapitáne", "kapsy", "karaoke", "karate", "karavanu", "karet", "kari", "kariéra", "kariéru", "kariéry", "kariéře", "karma", "karta", "kartel", "kartou", "kartu", "karty", "kartáček", "katastrofa", "kate", "kategorie", "každopádně", "každou", "každá", "každý", "kdepak", "kdokoli", "kdokoliv", "kdopak", "kdyby", "kdybych", "kdybychom", "kdybyste", "kdykoliv", "kdysi", "kecy", "kila", "kilo", "kilogramů", "kilometr", "kilometru", "kilometry", "kilometrů", "kina", "kino", "kině", "kite", "kladivo", "klec", "klece", "kleci", "klesne", "klesá", "kletba", "kletbu", "klid", "klidný", "klidně", "klidu", "klient", "klienta", "klienty", "klobouk", "klobouku", "klobouky", "klon", "kloub", "klub", "klubech", "klubu", "kluby", "klubů", "kluci", "kluk", "kluka", "klukem", "klukovi", "kluku", "kluky", "kluků", "klukům", "klíč", "klíče", "kmeni", "knih", "kniha", "knihou", "knihu", "knihy", "knihách", "knize", "knírek", "koberce", "koberci", "koberec", "koho", "kolega", "kolegové", "kolem", "kolik", "kolo", "kolonie", "kolonii", "komedie", "komedii", "komora", "komorník", "komoru", "komory", "kompletní", "kompletně", "komunikace", "komunikaci", "konce", "konci", "konec", "konečně", "konferenci", "kongresman", "kongresu", "koni", "konkurz", "konspirace", "kontakt", "kontaktu", "konverzace", "konverzaci", "končí", "koně", "kopec", "korekce", "kost", "kostel", "kostela", "kostele", "kosti", "kostičko", "kostky", "kostí", "kostým", "kostýmu", "kostýmy", "kotel", "kotlety", "kotník", "kotníku", "kotníky", "kotvu", "kotě", "koukat", "koukej", "koukejte", "koukni", "koule", "koupil", "koupila", "koupit", "koupím", "kousek", "kousky", "kousne", "kouzelná", "kouzelné", "kouzelník", "kouzelný", "kouzla", "kouzlo", "kočka", "krabice", "krabici", "krade", "kraji", "kravatu", "kravina", "kraviny", "kreativní", "kreditku", "kreditky", "kreditní", "kresby", "kreslit", "krev", "krevety", "krevní", "krku", "krok", "krokem", "kroku", "kroky", "kroků", "krom", "kromě", "krve", "krysy", "král", "královna", "království", "krása", "krásná", "krásné", "krásný", "kterou", "která", "které", "kterého", "kterém", "kterému", "který", "kterých", "kterým", "kterými", "kteří", "kuchyni", "kuchyně", "kulka", "kulku", "kupce", "kupec", "kupovat", "kupte", "kupuje", "kupy", "kupředu", "kurz", "kurzu", "kuráž", "kuse", "kusy", "kvadrantu", "kvalita", "kvalitní", "kvalitu", "kvality", "květ", "květin", "květina", "květiny", "května", "květnu", "květy", "kvůli", "kyborg", "kámoši", "kávovar", "křesle", "křeslo", "křik", "křičel", "křičela", "křičet", "křičí", "křoví", "křídla", "křídlo", "kříž", "laboratoř", "laboratoře", "laboratoři", "laptop", "laskav", "laskavost", "laskavá", "laskavý", "laskavě", "latrínu", "latríny", "legrace", "lekce", "lekci", "lektvar", "lenoch", "lepší", "lesa", "lesba", "lese", "lesy", "lesích", "letadla", "letadle", "letadlem", "letadlo", "letech", "letiště", "letos", "lety", "letí", "levné", "levný", "levnější", "levou", "levá", "levé", "levý", "lhal", "lhala", "lhát", "liber", "lidech", "lidem", "lidi", "lidmi", "lidskou", "lidská", "lidské", "lidský", "lidstva", "lidstvo", "lidé", "lidí", "list", "listině", "listopad", "listopadu", "listu", "listy", "listí", "listů", "lisu", "loajální", "lodi", "lodní", "lodí", "lodích", "lodě", "logicky", "logo", "loni", "love", "ložnice", "ložnici", "lucky", "luka", "luku", "láhev", "láska", "lásko", "láskou", "lásku", "lásky", "lépe", "líbilo", "líbit", "líbí", "líbíš", "lístek", "líto", "madam", "magor", "magore", "majetek", "major", "majora", "majore", "maják", "mají", "makat", "maličkost", "malou", "malá", "malé", "malého", "malém", "maléru", "malí", "malý", "malých", "malým", "mami", "maminka", "manžel", "manžela", "manželství", "mapu", "mapy", "maraton", "marek", "masa", "masakr", "masakru", "masce", "masem", "masivní", "maska", "maskot", "maskou", "maskování", "masku", "masky", "maso", "masové", "masový", "masáž", "masáže", "matce", "matematika", "matematiku", "matematiky", "materiál", "matiku", "matiky", "matka", "matko", "matkou", "matku", "matky", "medaile", "medaili", "media", "medicína", "medicínu", "medicíny", "medicíně", "mediální", "medvídek", "medvěd", "medvěda", "medvědi", "medvědy", "medvědí", "melodie", "melodii", "metru", "meze", "mezek", "mezera", "mezeru", "mezery", "mezi", "mezitím", "mezích", "mikinu", "mikrofon", "miliony", "miloval", "milovala", "milovaná", "milované", "milovaný", "milovat", "miluje", "miluji", "milujou", "miluju", "miláčku", "miminko", "mimo", "mimochodem", "mimoto", "minimálně", "ministr", "minule", "minulost", "minulosti", "minulou", "minulé", "minulý", "minulých", "minut", "minutami", "minutku", "minutu", "minuty", "misi", "mistře", "mladá", "mluvil", "mluvila", "mluvit", "mluví", "mluvím", "mluvíte", "mluvíš", "mlčte", "mnoha", "mnohem", "mnoho", "mnou", "mobil", "moci", "mockrát", "mocný", "moct", "model", "modelka", "moderní", "modli", "modlil", "modlit", "modlitby", "modlí", "modlím", "modrou", "modrá", "modré", "modrý", "modul", "modřiny", "modří", "mohl", "mohla", "mohli", "mohlo", "mohu", "moje", "moji", "mojí", "monitor", "monsieur", "monstrum", "morbidní", "more", "morfium", "moru", "morálka", "morálku", "morálky", "morální", "morálně", "motelu", "motiv", "motor", "motorce", "motorku", "motoru", "motory", "mozek", "možnost", "možnosti", "možná", "možné", "mrak", "mraky", "mraků", "mravence", "mravenci", "mravenec", "mrazu", "mrazák", "mrazáku", "mrazík", "mrcha", "mrkni", "mrzne", "mrzí", "musel", "musela", "museli", "muselo", "muset", "musí", "musím", "musíme", "musíte", "musíš", "mučení", "muže", "muži", "myslel", "myslela", "mysleli", "myslet", "mysli", "myslí", "myslím", "myslíte", "myslíš", "myšlenky", "málem", "málo", "máma", "máme", "mámu", "mámě", "máte", "mého", "místa", "místech", "místem", "místnost", "místnosti", "místní", "místo", "místě", "mých", "mýtech", "mýtem", "mýtina", "mýtinu", "mýtině", "mýtné", "mýtu", "mýtus", "mýty", "mýtů", "měla", "měli", "mělo", "města", "městem", "město", "městě", "měsíc", "měsíce", "měsíci", "měsíců", "může", "můžeme", "můžete", "můžeš", "nabídka", "nabídku", "nabídl", "nabídnout", "nabýt", "nade", "nadešel", "nadobro", "nadále", "naděje", "naději", "nadějí", "nadřízeným", "nadšená", "nadšení", "nadšený", "nahoru", "najdu", "najednou", "najít", "nakonec", "nakreslil", "nakreslit", "nakupovat", "nalevo", "namísto", "namířeno", "naneštěstí", "naopak", "napadení", "napadlo", "naplnil", "naplnit", "naplno", "napoprvé", "naposled", "naposledy", "napořád", "naprosto", "napsal", "napsala", "napsali", "napsat", "napsáno", "napít", "napíšu", "například", "narazil", "narkotik", "narkotika", "narodil", "narodila", "narozenin", "narozeniny", "naruby", "nasadil", "nasadit", "nasaď", "naser", "naskoč", "naslouchat", "nastal", "nastala", "nastane", "nastavit", "nastoupil", "nastoupit", "nastražil", "nastup", "nastupte", "nastěhovat", "natrvalo", "natáčení", "naučil", "naučit", "navzdory", "navzájem", "navíc", "navštívit", "navždycky", "nazdar", "nazdárek", "načase", "načasování", "naše", "našeho", "našel", "naši", "našich", "našim", "našla", "našli", "naštval", "naštvala", "naštvalo", "naštvaná", "naštvaní", "naštvaný", "naštvaně", "naštvat", "naštěstí", "naší", "naživu", "nebe", "nebezpečné", "nebezpečí", "nebi", "nebo", "neboj", "nebude", "nebudeme", "nebudete", "nebudeš", "nebudou", "nebudu", "nebuď", "nebyl", "nebyla", "nebyli", "nebylo", "nebýt", "nech", "nechal", "nechala", "nechali", "nechat", "nechce", "nechcete", "nechceš", "nechci", "nechoď", "nechte", "nechtěl", "nechtěla", "nechám", "necháme", "nechápu", "necháš", "nedaleko", "nedivím", "nedokázal", "nedokázala", "nedostal", "nedostatek", "nedá", "neexistuje", "nefunguje", "negativní", "nehoda", "nejde", "nejdu", "nejdřív", "nejdříve", "nejen", "nejhorší", "nejlepší", "nejprve", "nejsem", "nejsi", "nejsme", "nejsou", "nejspíš", "nejste", "nejvyšší", "nejvíc", "největší", "nelíbí", "nemají", "nemoc", "nemoci", "nemocnice", "nemocnici", "nemocná", "nemocný", "nemohl", "nemohla", "nemohu", "nemorální", "nemusel", "nemusela", "nemusí", "nemusím", "nemusíme", "nemusíte", "nemusíš", "nemyslel", "nemyslela", "nemyslím", "nemyslíš", "nemá", "nemám", "nemáme", "nemáte", "nemáš", "neměl", "neměla", "neměli", "nemůže", "nemůžeme", "nemůžete", "nemůžeš", "nemůžu", "nenapadlo", "nenapsal", "nenechal", "nenechám", "není", "neomezené", "neomezený", "nepamatuju", "neplatí", "nepleť", "nepohne", "nepotrvá", "nepořádek", "nepořádku", "nerad", "nerada", "nerozumím", "nerozumíš", "nervózní", "nesedí", "neslyšel", "neslyšela", "nesmysl", "nesmí", "nesmíme", "nesmíte", "nesmíš", "nesnaž", "nesnese", "nesnesl", "nesnesla", "nesnesu", "nesnáším", "nesouhlasí", "nespal", "nespala", "nestalo", "nestane", "nestačí", "nestojí", "nesvedu", "netrvalo", "netrvá", "neukázal", "neustále", "nevadí", "nevaroval", "nevidím", "neviděl", "neviděla", "nevinný", "nevlastní", "nevracej", "nevrátí", "nevypadá", "nevzal", "nevzdal", "neví", "nevím", "nevíme", "nevíš", "newton", "nezajímá", "nezastaví", "nezlob", "neznamená", "neznám", "nezáleží", "neřekl", "neřekla", "neřekli", "neřekneš", "neřeknu", "neříkal", "neříkej", "neříkejte", "neříkám", "nešlo", "neštěstí", "nich", "nicku", "nicky", "nicméně", "nijak", "nikam", "nikde", "nikdo", "nikdy", "nikoho", "nikomu", "nikým", "nimi", "ničemu", "noci", "nocleh", "nocí", "nocích", "nohu", "normální", "normálně", "nosil", "nosit", "nosí", "novin", "novinky", "noviny", "novinách", "novou", "nová", "nové", "nového", "novém", "nový", "nových", "novým", "nudle", "nula", "nyní", "nádhera", "nádherná", "nádherné", "nádherný", "nádraží", "náhodou", "náklaďák", "náklonnost", "nákup", "nákupy", "námi", "nápad", "nápis", "národní", "nárok", "násilí", "nátlak", "návladního", "návnada", "návnadu", "návrat", "návratu", "návrh", "návštěva", "návštěvu", "návštěvy", "názor", "názoru", "názory", "něco", "nějak", "nějakou", "nějaká", "nějaké", "nějakého", "nějaký", "nějakým", "někam", "někde", "někdo", "někdy", "někoho", "několik", "několika", "některé", "některých", "někým", "německy", "něčím", "obavy", "obchod", "obchodu", "období", "obecně", "obejmi", "obejmout", "obejít", "obhajoba", "obklopen", "oblak", "oblast", "oblasti", "oblek", "obleku", "obleky", "obleč", "oblečená", "oblečení", "oblečený", "oblečte", "obličej", "obličeje", "oblíbená", "oblíbené", "oblíbený", "obraz", "obrovskou", "obrovská", "obrovské", "obrovský", "obrázek", "obrázky", "obsadit", "obvinění", "obvykle", "občas", "oběd", "obědvat", "oběma", "oběti", "obětí", "oběť", "obžalovaný", "ocenil", "ocenit", "ochoten", "ochotný", "ochranka", "ochranu", "ochránit", "ocitl", "odbýt", "odcházel", "odchází", "odcházím", "oddělení", "odejde", "odejdi", "odejdu", "odejít", "odevzdat", "odevzdej", "odevzdejte", "odešel", "odešla", "odešli", "odjezdem", "odkud", "odletět", "odložit", "odmítl", "odmítla", "odolat", "odpal", "odpoledne", "odpor", "odpočinek", "odpočinout", "odpočívat", "odprejskni", "odpustit", "odpusť", "odpuštění", "odstranit", "odsud", "odtrhnout", "odtud", "odvaha", "odvahou", "odvahu", "odvahy", "odvaze", "odvaž", "odvezla", "odvezu", "odvolat", "odvolání", "odvoz", "odčerpal", "odčerpat", "odčerpává", "odčinil", "odčinila", "odčinit", "odčiní", "odčiním", "odčinění", "oficiální", "oficiálně", "oheň", "ohledně", "ohni", "ohnivá", "ohnivé", "ohnivý", "ohnout", "ohně", "ohněm", "ohodnocení", "ohrožení", "okamžik", "okamžiku", "okamžitou", "okamžité", "okamžitě", "okna", "okolností", "okolo", "okolí", "okres", "okrese", "okresní", "okresu", "omezená", "omezené", "omezení", "omezený", "omezit", "omlouvám", "omáčka", "omýt", "opak", "opakovaně", "opakovat", "opakuje", "opakuji", "opatrně", "opatruj", "opatrujte", "operace", "operaci", "operací", "operační", "operovat", "opice", "opilý", "opravdovou", "opravdová", "opravdové", "opravdový", "opravdu", "opravit", "oproti", "opustil", "opustila", "opustit", "opět", "organická", "organické", "organický", "organismu", "organismus", "organismy", "organizace", "organizaci", "organizací", "organizuje", "orgie", "orgán", "orgánu", "orgány", "orgánů", "oslava", "oslavit", "oslavu", "oslavě", "osoba", "osobní", "osobně", "osprchovat", "ostatní", "ostrov", "ostrově", "osud", "osudem", "osudu", "osudy", "osvobodit", "osvobození", "otce", "otec", "oteplování", "otevře", "otevřel", "otevřela", "otevřené", "otevřený", "otevřete", "otevři", "otevřu", "otevřít", "otisky", "otočte", "otrok", "otroky", "otázek", "otázka", "otázku", "otázky", "otče", "ovládat", "očividně", "oříšek", "ošklivý", "oženil", "oženit", "pachatel", "padesát", "palačinky", "palbu", "palce", "palec", "palivo", "palubu", "palubě", "palác", "paláce", "pamatovat", "pamatuj", "pamatujete", "pamatuješ", "pamatuji", "pamatujte", "pamatuju", "pana", "pane", "panebože", "panem", "panenka", "panenku", "panenky", "panečku", "panna", "panny", "panu", "panáka", "paní", "papoušek", "paprsky", "papír", "papíry", "paranoidní", "parchant", "parchante", "pardon", "park", "parkovišti", "parkoviště", "parku", "parta", "partner", "partnera", "partneři", "party", "paruku", "paráda", "parádní", "parťák", "patří", "pauzu", "pece", "pecka", "pecku", "pekelné", "pekla", "pekle", "peklem", "peklo", "penny", "peníze", "peněz", "penězi", "penězích", "penězům", "peněženku", "perfektní", "perfektně", "pero", "personál", "personálu", "pesar", "peset", "pesimista", "pesticidy", "pesto", "pestré", "pestrý", "piknik", "pistole", "pistoli", "pistolí", "pitva", "pití", "pivo", "pizzu", "plakal", "plakala", "plakat", "plakát", "plakáty", "planeta", "planetu", "planety", "planetě", "plat", "platit", "platí", "platím", "plavat", "ples", "plese", "plesu", "plete", "pleteš", "pletu", "pleť", "plnit", "plno", "plnou", "plná", "plné", "plní", "plný", "plným", "plně", "plod", "plody", "plot", "plotu", "plout", "plukovník", "plukovníka", "plukovníku", "plus", "plutonium", "plán", "plánu", "plány", "plýtvat", "pneumatik", "pneumatiky", "poblíž", "pobýt", "pochopení", "pochopil", "pochopila", "pochopit", "pochybuji", "pochybuju", "pochází", "pocit", "pocitech", "pocitem", "pocitu", "pocity", "pocitů", "podařilo", "podej", "podepsal", "podepsala", "podepsali", "podepsat", "podezřelý", "podezření", "podivné", "podle", "podnik", "podniku", "podnikání", "podobné", "podpis", "podpora", "podporovat", "podporu", "podprsenku", "podstatě", "podvod", "podvodník", "podzim", "podzimní", "podzimního", "podzimu", "podíval", "podívat", "podívej", "podívejme", "podívejte", "podívám", "podíváme", "poděkovat", "poflakovat", "pohlaví", "pohled", "pohne", "pohneme", "pohni", "pohnout", "pohnul", "pohněte", "pohodě", "pohromadě", "pojištění", "pojď", "pojďme", "pokazil", "pokazilo", "pokazit", "pokazí", "pokaždé", "poklad", "poklop", "pokoj", "pokoje", "pokoji", "pokračoval", "pokračovat", "pokračuj", "pokračuje", "pokračujte", "pokrok", "pokud", "pokus", "pokusil", "pokusila", "pokusit", "pokusí", "pokusím", "polda", "poldové", "pole", "policajt", "policajti", "policejní", "policie", "policii", "policista", "politik", "politika", "politiku", "politiky", "polovina", "polovinu", "polož", "políbit", "pomalu", "pomoc", "pomoci", "pomoct", "pomocí", "pomáhat", "pomáhá", "ponižující", "ponětí", "popelnice", "popis", "popisu", "poplach", "popravdě", "poprosit", "poprvé", "popsal", "popsala", "poradce", "poradit", "poranění", "porazil", "porazit", "porota", "poručík", "poručíku", "porušení", "porušil", "posadil", "posadit", "posaď", "posaďte", "posedlý", "posily", "poskytl", "poskytne", "poskytnout", "poskytuje", "poslal", "poslala", "poslali", "poslat", "poslední", "posledních", "poslouchal", "poslouchat", "poslouchej", "poslouchám", "posloucháš", "posluž", "poslyš", "poslyšte", "pospěšte", "postarat", "postarám", "postavení", "postavit", "postel", "postele", "posteli", "postup", "posudek", "posádka", "posádku", "posádky", "potenciál", "potkat", "potlesk", "potom", "potopit", "potrestat", "potrubí", "potrvá", "potěšení", "potřeba", "potřeboval", "potřebovat", "potřebuje", "potřebuješ", "potřebuji", "potřebujou", "potřebuju", "potřebují", "pouze", "použil", "použít", "povedlo", "povinnost", "povinnosti", "povinností", "povolení", "povzdechne", "pozdrav", "pozdravit", "pozdě", "později", "pozemek", "pozemku", "pozice", "pozici", "pozitivní", "poznal", "poznala", "poznat", "poznávám", "pozor", "pozornost", "pozornosti", "pozorně", "pozval", "pozvání", "počasí", "počet", "počkal", "počkat", "počkej", "počkejte", "počkám", "počkáme", "počtem", "počátku", "počítat", "počítač", "počítače", "počítači", "počítá", "počítám", "pořád", "pořádek", "pořádku", "pořádnou", "pořádná", "pořádné", "pořádný", "pořádně", "pořádá", "poškození", "pošlete", "pošli", "pošlu", "požadavky", "požádal", "požádala", "požádat", "požár", "prachy", "pracky", "pracoval", "pracovala", "pracovat", "pracuje", "pracuju", "prakticky", "pravda", "pravdivé", "pravdu", "pravidla", "pravidlo", "pravý", "praštil", "premiér", "premiéra", "premiére", "premiéru", "prevít", "prezentace", "prezentaci", "prezident", "prezidenta", "prezidente", "prima", "primitivní", "primární", "princ", "prince", "princem", "princezna", "princezno", "princeznou", "princeznu", "princezny", "princi", "princip", "priorita", "prioritou", "priority", "prober", "probere", "probereme", "problém", "problémem", "problému", "problémy", "problémů", "proboha", "probrat", "procesu", "procházel", "prochází", "prodal", "prodat", "prodej", "prodávat", "profesor", "profesora", "profesore", "profil", "prohlašuji", "prohledali", "prohledat", "prohlásil", "prohlášení", "prohlídce", "prohlídka", "prohlídku", "prohraje", "prohraješ", "prohrál", "prohrála", "prohráli", "prohrát", "projít", "prokaž", "prokletí", "prokletý", "prokrista", "prokázat", "promiň", "promiňte", "promluvit", "promluvíme", "proniknout", "propuštění", "prosadit", "proslov", "prospěch", "prostor", "prostoru", "prostě", "prostředky", "prostředí", "prosím", "proti", "proto", "protože", "provedl", "provedla", "provést", "proč", "pročpak", "prožít", "prsa", "prstem", "prsten", "prsty", "prvek", "prvky", "první", "prvních", "prvního", "prvním", "prvnímu", "prvně", "prvotřídní", "prváku", "prvé", "pryč", "práce", "práci", "prádlo", "právo", "právě", "prášek", "prášky", "príma", "průlom", "průvodčí", "průvodčího", "psal", "psala", "psali", "psychiatr", "psychiatra", "psychicky", "psát", "ptal", "ptala", "ptát", "pustil", "pustili", "pustit", "pusu", "pusy", "pusť", "pusťte", "pytel", "pytle", "pytli", "pytlík", "pyšná", "pyšní", "pyšný", "pálí", "pána", "páni", "pánové", "párek", "párkrát", "párty", "páru", "pásky", "pásma", "pátek", "pátrání", "píseň", "písma", "písnička", "písničku", "píše", "pěkná", "pěkné", "pěkný", "pěkně", "pětadvacet", "pěšky", "přece", "před", "přede", "předmětem", "předpis", "předpisy", "předseda", "představit", "předsudky", "předsudků", "předtím", "přeju", "překlad", "překročil", "překvapen", "překvapená", "překvapení", "překvapený", "překvapeně", "překvapil", "překvapilo", "překvapit", "překvapivě", "překvapuje", "překvapí", "přeložil", "přemýšlel", "přemýšlela", "přemýšlet", "přemýšlím", "přepadení", "přepínám", "přes", "přesně", "přespat", "přestal", "přestat", "přestaň", "přestaňte", "přesto", "přestupek", "přesvědčen", "přesvědčit", "převzal", "přečte", "přečtení", "přečteš", "přežít", "přichází", "přijde", "přijdou", "přijdu", "přijel", "přijela", "přijít", "přines", "přinesl", "přinesla", "přinesu", "připraven", "připravena", "připraveni", "připraveno", "připravená", "připravené", "připravení", "připravený", "připravit", "připravte", "přivezla", "přiznat", "přiznej", "přiznejme", "přiznejte", "přišel", "přišla", "přišli", "přišlo", "přání", "přátel", "přátele", "přátelé", "příběh", "příběhy", "příkaz", "příklad", "příliš", "přímo", "případ", "případu", "případě", "přísahám", "přístup", "přístřešek", "přítel", "přítele", "příteli", "přítelkyni", "přítelkyně", "příčina", "příčinou", "příští", "příště", "půjdu", "půlnoc", "půlnoci", "půlnocí", "původní", "původně", "rada", "radost", "radostí", "radu", "rady", "radě", "raději", "radši", "raketoplán", "rakovinu", "rande", "račte", "reagoval", "reagovat", "reklama", "reklamní", "reklamu", "reklamy", "reklamě", "rekord", "respekt", "respektem", "respektu", "respektuji", "respektuju", "restaurace", "restauraci", "retrívr", "reverend", "reverende", "riskantní", "riskovat", "riziko", "rock", "rocky", "rodina", "rodinou", "rodinu", "rodiny", "rodině", "rodiče", "rodiči", "rodičů", "rodičům", "rohem", "rohu", "rokem", "roku", "roky", "roků", "romantické", "romantik", "romantika", "ropy", "rose", "roste", "rovnou", "rozbor", "rozdal", "rozdat", "rozdíl", "rozhodl", "rozhodla", "rozhodnutí", "rozhodně", "rozhodčí", "rozhodčích", "rozhodčího", "rozhodčím", "rozhodčímu", "rozhovor", "rozkaz", "rozkazy", "rozloučit", "rozmezí", "rozsudek", "rozsudku", "roztrhal", "roztrhat", "roztrhám", "rozum", "rozumí", "rozumím", "rozumíme", "rozumíte", "rozumíš", "rozumět", "rozvod", "rozvodu", "rozvoj", "ruby", "rubín", "ruce", "ruka", "rukama", "rukavice", "rukavici", "rukojmí", "rukopis", "rukou", "ruku", "ruky", "rukách", "rukávu", "ryba", "rybami", "rybaření", "rybařit", "rybička", "rybičky", "rybka", "rybu", "ryby", "rybách", "rybář", "rybáři", "rybářské", "rybí", "rychle", "rychleji", "rychlejší", "rychlost", "rychlé", "rychlý", "ráda", "rádi", "ráno", "rány", "různých", "různými", "sadu", "sakra", "salát", "salónu", "sama", "sami", "samotnou", "samotná", "samotné", "samotného", "samotný", "samotě", "samozřejmě", "samé", "samý", "sanitku", "sbohem", "schopen", "schopnost", "schopnosti", "schovaný", "schovávat", "sebe", "sebou", "sedadle", "sedm", "sedmi", "sedni", "sednout", "sedněte", "sedí", "sedím", "sedíš", "seděl", "seděla", "sedět", "sehnal", "sehnat", "sekretářka", "selhání", "sena", "sendvič", "sendviče", "senzace", "senzační", "senzory", "senzorů", "senát", "senátor", "senátora", "senátore", "senátorka", "senátu", "seržant", "seržanta", "seržante", "sestra", "sestro", "sestru", "sestry", "sestře", "sestřenice", "setkat", "setkání", "sever", "severní", "severu", "seznam", "seznamu", "seženu", "sice", "signál", "silnice", "silnici", "silná", "silné", "silný", "silným", "silně", "silnější", "silou", "situace", "situaci", "sjednocení", "skandál", "skla", "sklad", "skladišti", "skladiště", "skladu", "sklapni", "sklenice", "sklenici", "skleničku", "skleničky", "sklenku", "sklep", "sklepa", "sklepě", "sklo", "sklony", "skončil", "skončila", "skončili", "skončilo", "skončit", "skončí", "skončím", "skoro", "skot", "skotskou", "skotská", "skotské", "skotský", "skočil", "skočit", "skočte", "skrz", "skupin", "skupina", "skupinou", "skupinu", "skupiny", "skupině", "skutečným", "skutečně", "skvěle", "skvělou", "skvělá", "skvělé", "skvělého", "skvělí", "skvělý", "skvělých", "skvělým", "skákat", "skříni", "skříně", "skříňce", "skříňku", "skříňky", "slabost", "slabá", "slabé", "slabý", "sladkosti", "sladká", "sladké", "sladký", "slavný", "sledoval", "sledovat", "sledování", "sleduj", "slevu", "slečna", "slečno", "slibuju", "slitování", "sloužit", "slova", "slovo", "slovy", "složité", "složky", "slunce", "slunci", "sluneční", "sluníčko", "slušné", "slušný", "slušně", "sluší", "služba", "službu", "služby", "službě", "služeb", "slyšel", "slyšela", "slyšet", "slíbil", "slíbila", "smajlík", "smazal", "smazat", "smaž", "smažená", "smažené", "smažený", "smažit", "smlouvu", "smoking", "smrad", "smrada", "smrade", "smradem", "smradi", "smradlavou", "smradlavá", "smradlavé", "smradlavý", "smradlavým", "smradu", "smraďoch", "smraďochu", "smršť", "smutné", "smutný", "smysl", "smyslu", "smýt", "směrem", "směšné", "snad", "snadno", "snadné", "snadný", "snazší", "snaž", "snažil", "snažila", "snažili", "snažit", "snaží", "snažím", "snažíme", "snažíte", "snažíš", "snech", "snem", "snese", "snesl", "snesu", "snídani", "sobecká", "sobecké", "sobecký", "sobě", "sole", "soli", "solidarita", "solidarity", "solidní", "solný", "solární", "solí", "sotva", "soucit", "soucitu", "soud", "soudce", "soudní", "soudu", "souhlas", "souhlasil", "souhlasila", "souhlasili", "souhlasit", "souhlasu", "souhlasí", "souhlasím", "souhlasíte", "souhlasíš", "soukromou", "soukromá", "soukromé", "soukromí", "soukromý", "soumraku", "soused", "sousedství", "soustředit", "soustřeď", "soutěž", "současné", "součást", "součástky", "součástí", "spadl", "spadla", "spadlo", "spadne", "spadnout", "spal", "spala", "spali", "spaní", "spatřil", "specialita", "specialitu", "speciality", "specifické", "specifický", "speciál", "speciální", "speciálním", "speciálně", "sperma", "spiknutí", "spinkej", "spis", "spisovatel", "spisu", "spisy", "spisů", "spletl", "spletla", "splnil", "splnit", "spodní", "spojené", "spojení", "spojených", "spojit", "spokojený", "spolek", "společnost", "společné", "společného", "společně", "spolu", "sport", "sportovní", "spousta", "spoustu", "spousty", "spravit", "spraví", "sprchu", "sprchy", "sprej", "správce", "správnou", "správná", "správné", "správného", "správném", "správní", "správný", "správným", "správně", "sprše", "spáchal", "spánku", "spát", "spíš", "spíše", "srdce", "stal", "stala", "stalo", "stane", "stanice", "stanici", "starej", "starost", "starosta", "starosti", "stará", "staré", "starý", "starých", "starší", "statečný", "statistiky", "stačilo", "stačí", "stejnou", "stejná", "stejné", "stejný", "stejným", "stejně", "stodole", "stodolu", "stodoly", "stojí", "stole", "století", "stolu", "stop", "stopa", "stopu", "stopy", "stopách", "stopě", "stovky", "strach", "strana", "stranou", "stranu", "strany", "straně", "strategie", "strategii", "strašné", "strašně", "stres", "stresu", "strhnout", "strkat", "stroj", "strom", "struktura", "strukturu", "stručně", "strávil", "strávit", "strýčka", "strčte", "student", "studenti", "studené", "studia", "studovat", "stupňů", "stál", "stále", "stát", "stává", "stýskalo", "střechu", "střední", "středu", "střelec", "střelil", "střeše", "střílet", "sudu", "sudy", "sukni", "sundat", "sundej", "sundejte", "super", "superman", "sushi", "sušenky", "svaly", "svatba", "svatbou", "svatbu", "svatby", "svatbě", "svatební", "svatosti", "svatyně", "svatá", "svaté", "svatého", "svatý", "svazek", "svazu", "svačinu", "svede", "svedl", "svedla", "svedu", "svetr", "svetru", "svetry", "svetřík", "sveze", "svezeme", "svezení", "svezeš", "svezl", "svezla", "svezu", "svoboda", "svobodná", "svobodné", "svobodní", "svobodný", "svobodou", "svobodu", "svobody", "svobodě", "svoje", "svoji", "svojí", "svolení", "svou", "svého", "svém", "svému", "svých", "svým", "svými", "svědomí", "svět", "světa", "světem", "světla", "světlo", "světě", "svůj", "symbol", "syna", "syndrom", "syndromem", "syndromu", "synem", "synku", "synovce", "synovcem", "synovci", "synovec", "synovi", "synové", "synu", "syny", "synů", "synům", "syrovou", "syrová", "syrové", "syrového", "syrový", "syrových", "syrovým", "syrskou", "syrská", "syrské", "syrského", "syrský", "syrských", "systém", "systému", "sále", "sárí", "sázce", "sázku", "sázky", "sílu", "tady", "tahle", "tajemství", "takhle", "takovou", "takovouhle", "taková", "takové", "takového", "takovém", "takoví", "takový", "takových", "takovým", "taktika", "taktiku", "takto", "taky", "také", "takže", "talent", "talisman", "tamburínu", "tamten", "tango", "tati", "tašku", "tebe", "tebou", "technicky", "technika", "telefon", "telefonní", "telefonu", "telefony", "telefonát", "televize", "televizi", "televizní", "temnota", "temnoty", "temná", "temné", "temný", "tenhle", "tenis", "tenkrát", "tento", "tentokrát", "teoreticky", "teorie", "teple", "teplej", "teplo", "teplota", "teplotu", "teploty", "teplou", "teplouš", "teplouši", "teprve", "testy", "tetování", "tečka", "ticho", "tisíc", "tisíce", "titul", "titulek", "titulky", "tlak", "tlakem", "tlaku", "tlačte", "tlačítko", "tlukot", "tlustý", "tobě", "tohle", "toho", "tohoto", "tolik", "tomhle", "tomu", "tomuhle", "tonikem", "tony", "topení", "toto", "touhle", "toužíte", "tradice", "trefil", "trest", "trestu", "trhat", "trhlina", "trhlinu", "trhliny", "trhni", "trhu", "trhy", "trhá", "trhák", "trik", "trička", "tričko", "trocha", "trochu", "trojzubec", "trosky", "trošku", "trpí", "trubek", "trubice", "trubici", "trubka", "trubku", "trubky", "trup", "trupu", "trvají", "trval", "trvala", "trvale", "trvalo", "trvalé", "trvat", "trvá", "trvám", "trváte", "trváš", "trápení", "trápí", "tudy", "tuhle", "turné", "tuto", "tušení", "tvar", "tvaru", "tvary", "tvoje", "tvoji", "tvojí", "tvou", "tvrdí", "tvrdě", "tvých", "tvým", "tyhle", "typy", "tyto", "tábora", "táta", "tátu", "této", "tímhle", "týden", "týdny", "těch", "tělo", "těmi", "těžké", "těžký", "třeba", "třemi", "třetí", "třicet", "ublížit", "ublížíte", "udržet", "udržíte", "udělal", "udělala", "udělat", "udělá", "udělám", "uděláme", "uhlí", "uhni", "ujistit", "ukazuje", "ukazují", "ukaž", "uklidit", "uklidni", "uklidnit", "uklidněte", "ukradl", "ukradla", "ukradli", "ukázal", "ukázala", "ukázali", "ukázalo", "ukázat", "ukážu", "ulevilo", "ulice", "ulici", "umím", "umíš", "umýt", "umřela", "unavená", "unavený", "unesen", "unesena", "unesl", "unesli", "uniklo", "uniknout", "uniká", "univerzita", "univerzitu", "univerzity", "univerzitě", "unést", "uprostřed", "upřímně", "urážky", "určit", "určité", "určitě", "usadil", "usadit", "usmažit", "usmaží", "usmrcení", "usmrkanče", "usne", "usneš", "uspořádat", "ustupte", "utekl", "utekla", "utekli", "uteklo", "utečte", "utopil", "utopit", "utrpení", "utíkat", "utíkej", "uvidím", "uvidíme", "uvidíš", "uvnitř", "uvolni", "uvolnil", "uvolnit", "uvízla", "uvědomil", "uvědomila", "uvědomuješ", "uvěřit", "učení", "učinil", "učinit", "učit", "ušpinit", "užít", "vajíčka", "vany", "vaně", "varlata", "varoval", "varovala", "varovali", "varovat", "varování", "varuji", "varuju", "vaše", "vašeho", "vaši", "vašich", "vaší", "vede", "vedení", "vedle", "vedlejší", "velení", "velice", "velikost", "velikosti", "velitel", "velitele", "veliteli", "velkou", "velká", "velké", "velkého", "velkém", "velký", "velkých", "velkým", "velmi", "velryba", "velryby", "venku", "versus", "verze", "verzi", "veselá", "veselé", "veselý", "vesmír", "vesmírem", "vesmírná", "vesmírné", "vesmírný", "vesmíru", "vesnice", "vesnici", "vestu", "vesty", "vezmi", "vezmu", "večer", "večera", "večeři", "večírek", "veřejnosti", "veškeré", "vidí", "vidím", "vidíte", "vidíš", "viděl", "viděla", "viděli", "vidět", "vina", "vinen", "vinným", "vinu", "viny", "vitríny", "vitríně", "vkus", "vlajku", "vlak", "vlakem", "vlaku", "vlaky", "vlasech", "vlasti", "vlastnosti", "vlastní", "vlastních", "vlastního", "vlastním", "vlastně", "vlasy", "vlasů", "vlevo", "vliv", "vlkodlak", "vloni", "vloupal", "vláda", "vlády", "voda", "vodní", "vodou", "vodu", "vody", "vodě", "vojenské", "vojenský", "vojáci", "voják", "vojáka", "vojáku", "vojáky", "vojáků", "volal", "volala", "volat", "volba", "vole", "volno", "volný", "volá", "volám", "volání", "vozu", "vracel", "vracet", "vrací", "vracím", "vracíme", "vracíš", "vrazi", "vrazil", "vrať", "vraťme", "vraťte", "vražednou", "vrtat", "vrtulník", "vrtulníku", "vrtulníky", "vrtá", "vrátil", "vrátila", "vrátili", "vrátit", "vrátí", "vrátím", "vrátíme", "vrátíš", "vršek", "vsadil", "vsadila", "vsadit", "vsadím", "vstup", "vstávej", "vtip", "vtipy", "vtrhli", "vtrhnout", "vtípek", "vybavení", "vybral", "vybrala", "vybranou", "vybrat", "vychází", "vydobýt", "vydrž", "vydržíte", "vyděsil", "vyhnout", "vyhraje", "vyhrožoval", "vyhrál", "vyhrát", "vyjádření", "vyjádřil", "vyjádřit", "vyklop", "vylezla", "vymklo", "vymyslet", "vymýt", "vymýtit", "vymýtání", "vynikající", "vypadají", "vypadal", "vypadalo", "vypadat", "vypadni", "vypadnout", "vypadá", "vypadám", "vypadáte", "vypadáš", "vyplnil", "vyplnit", "vypořádat", "vyrazit", "vyrostl", "vysmahni", "vysoce", "vysoko", "vysokou", "vysoká", "vysoké", "vysoký", "vyspal", "vyspala", "vyspat", "vyspi", "vystopoval", "vystopovat", "vystoupení", "vysvětlení", "vysvětli", "vysvětlil", "vysvětlit", "vysvětluje", "vysvětlím", "vysílání", "vytáhnout", "využít", "vyřešit", "vyžaduje", "vzadu", "vzal", "vzala", "vzali", "vzbuď", "vzdal", "vzdala", "vzdali", "vzdechy", "vzdej", "vzdejte", "vzduch", "vzduchu", "vzdát", "vzdělání", "vzhledem", "vzhůru", "vznešená", "vznešené", "vznešený", "vzorek", "vzorky", "vzpomínám", "vzpomínáš", "vzrušení", "vzrušující", "vztahu", "vztek", "vzít", "vámi", "vážně", "více", "víkend", "víkendu", "víme", "víte", "vítejte", "výborně", "výbuch", "výběr", "východ", "výkupné", "výlet", "výslech", "výslechu", "výsledek", "výsledkem", "výsledku", "výsledky", "výsledků", "výslovně", "výsost", "výsosti", "výstava", "výstavu", "výstup", "výstřední", "výstřel", "výstřely", "vývar", "vývoj", "význam", "výšek", "včas", "včera", "včerejšek", "včerejší", "věci", "věcí", "vědomí", "věděl", "věděla", "vědět", "větru", "většina", "většinou", "většinu", "větší", "vězení", "věřit", "věřím", "však", "všech", "všechen", "všechna", "všechno", "všechnu", "všechny", "všecko", "všeho", "všem", "všichni", "všiml", "všude", "vůbec", "vždycky", "whiskey", "whisky", "zabalit", "zabere", "zabit", "zabita", "zabiti", "zabití", "zabralo", "zabrat", "zabránil", "zabránit", "zabíjejí", "zabíjel", "zabíjení", "zabíjet", "zabíjí", "zabývat", "zachránil", "zachránit", "zahlédl", "zahodil", "zahodit", "zahoď", "zahrada", "zahradu", "zahrady", "zahradě", "zahrajeme", "zahraniční", "zahraničí", "zahrnuje", "zahrál", "zahrát", "zahrávat", "zahájit", "zajímalo", "zajímat", "zajímá", "zakazuje", "zakazuji", "zakladatel", "zaklepat", "zakončení", "zakouřit", "zakryl", "zakrýt", "zakázal", "zakázala", "zakázané", "zakázaný", "zakázat", "zakázku", "zakázán", "zakázáno", "založil", "zamilovaná", "zamilovaní", "zamilovaný", "zamkni", "zamčené", "zaplatil", "zaplatit", "zaplatí", "zaplatím", "zaplatíš", "zapletený", "zapletl", "zapomněl", "zaprvé", "zapsal", "zapsala", "zase", "zasloužil", "zaslouží", "zasloužím", "zasloužíte", "zasloužíš", "zastav", "zastavil", "zastavila", "zastavili", "zastavit", "zastavte", "zastaví", "zastavím", "zastřelil", "zastřelit", "zasáhnout", "zatkli", "zatracenou", "zatracená", "zatracený", "zatraceně", "zatím", "zatímco", "zatčen", "zatčení", "zavolal", "zavolat", "zavolej", "zavolejte", "zavolám", "zazvonil", "zazvoní", "začal", "začala", "začali", "začalo", "začaly", "začátek", "začíná", "začínám", "začít", "zařízení", "zaživa", "zažít", "zbabělec", "zbavil", "zbavit", "zbláznil", "zbláznila", "zbohatnout", "zbouchnul", "zbourat", "zbožný", "zboží", "zbožím", "zbožňoval", "zbožňovala", "zbožňovat", "zbožňuje", "zbožňuješ", "zbožňuji", "zbožňuju", "zbožňují", "zbrani", "zbraní", "zbraně", "zbraň", "zbylo", "zbytek", "zbytečně", "zbýt", "zbývá", "zcela", "zdají", "zdaleka", "zdar", "zdarma", "zdech", "zdejší", "zdejších", "zdejším", "zdravotní", "zdravé", "zdraví", "zdravím", "zdravíčko", "zdravý", "zdroj", "zdroje", "zdálo", "zeleninu", "zelenou", "zelená", "zelené", "zelený", "zemi", "zemí", "země", "zemře", "zemřel", "zemřela", "zemřeli", "zemřelo", "zemřeme", "zemřeš", "zemřou", "zemřu", "zemřít", "zeptal", "zeptat", "zhasne", "zhluboka", "zhodnocení", "zhruba", "zima", "zimnice", "zimnici", "zimní", "zimních", "zimního", "zimním", "zimou", "zimu", "zimy", "zimě", "zjistil", "zjistila", "zjistili", "zjistit", "zklamal", "zkoušek", "zkouška", "zkoušku", "zkoušky", "zkus", "zkusil", "zkusila", "zkusit", "zkuste", "zkusím", "zkusíme", "zkušenosti", "zlata", "zlatem", "zlato", "zlatou", "zlatá", "zlaté", "zlatého", "zlatíčko", "zlatý", "zlatých", "zloduch", "zloděj", "zloděje", "zloději", "zlodějka", "zlodějů", "zlom", "zlomenou", "zlomená", "zlomené", "zlomený", "zlomil", "zlomila", "zlomilo", "zlomit", "zlomí", "zlomím", "zločin", "zločince", "zločinci", "zločinec", "zločinu", "zločiny", "zmatek", "zmatená", "zmatený", "zmizel", "zmizela", "zmizeli", "zmizelo", "zmizely", "zmizí", "zmlkni", "zmrazit", "zmáčkni", "změnit", "změny", "znal", "znala", "znamenalo", "znamenat", "znamená", "znamení", "značka", "zneužil", "zneužití", "zneužít", "zneužíval", "zneužívat", "zneužívání", "znečištění", "zneškodnit", "zničehonic", "zničen", "zničení", "zničený", "zničil", "zničit", "zničte", "znova", "znovu", "znám", "znáte", "znáš", "zodpovědný", "zombie", "zopakovat", "zopakuj", "zoufale", "zpomal", "zpomalit", "zpráva", "zprávy", "zpátky", "zpívat", "způsob", "způsobem", "způsobené", "způsobil", "způsobit", "zradil", "zrak", "zranil", "zranit", "zraněn", "zraněná", "zranění", "zraněný", "zrcadla", "zrcadlo", "zrovna", "zrušit", "zrádce", "zticha", "ztracený", "ztratil", "ztratila", "ztratili", "ztratit", "zubatá", "zubař", "zubaře", "zubařem", "zubaři", "zubařské", "zubech", "zubem", "zubní", "zubních", "zubního", "zubu", "zuby", "zubů", "zubům", "zvládneme", "zvládneš", "zvládnout", "zvládnu", "zvláštní", "zvláštního", "zvláště", "zvlášť", "zvolen", "zvolil", "zvolila", "zvolili", "zvolit", "zvon", "zvonek", "zvonit", "zvony", "zvoní", "zvonění", "zvracet", "zvrtlo", "zvuk", "zábava", "záchod", "záchranu", "záda", "zády", "zájem", "zákaz", "zákazníci", "zákazník", "zákazníky", "základ", "základna", "základnu", "základny", "základní", "základně", "základy", "základě", "zákon", "zákona", "zákonem", "zákony", "zákrok", "zákulisí", "záležitost", "záleží", "zápas", "zároveň", "záruku", "zásadní", "zásady", "zásadě", "zástupce", "závod", "záznam", "záznamy", "záznamů", "zázrak", "zázraky", "získal", "získala", "získali", "získat", "zítra", "zčásti", "zůstal", "zůstala", "zůstat", "zůstaň", "údolí", "úkol", "úleva", "úmyslu", "úplnou", "úplná", "úplné", "úplný", "úplně", "úroveň", "úrovni", "úsilí", "úsměv", "úsudek", "úsudku", "úterý", "útvar", "území", "účinky", "úžasnou", "úžasná", "úžasné", "úžasný", "úžasně", "čase", "časem", "časopis", "časopisu", "časování", "často", "častěji", "času", "časy", "časů", "čeho", "čekal", "čekat", "čeká", "čelist", "čelisti", "čemu", "černoch", "černocha", "černochy", "černochů", "černou", "černá", "černé", "černého", "černý", "černým", "čerstvé", "čerstvý", "čertu", "červenou", "červená", "červené", "červený", "červeným", "česnek", "česneku", "četl", "četla", "činu", "činy", "čistý", "člověk", "člověka", "člověkem", "člověku", "člověče", "čtení", "čtete", "čteš", "čtvrt", "čtvrtek", "čtvrti", "čtvrtou", "čtvrtá", "čtvrté", "čtvrtého", "čtvrtém", "čtvrtý", "čtvrtě", "čtyři", "část", "částech", "částečky", "částečný", "částečně", "části", "částic", "částice", "částka", "částku", "částky", "částí", "čísla", "číslo", "číst", "řekl", "řekla", "řekli", "řeklo", "řekne", "řeknete", "řekneš", "řekni", "řeknu", "řekněme", "řekněte", "řečeno", "řešení", "řešit", "řádně", "řádu", "říct", "říkají", "říkal", "říkala", "říkali", "říkat", "říkej", "říká", "říkám", "říkáme", "říkáte", "říkáš", "šachy", "šampaňské", "šampion", "šampión", "šance", "šanci", "šancí", "šatech", "šatny", "šatníku", "šatně", "šaty", "šatů", "šašek", "šekem", "šeky", "šerif", "šerifa", "šerife", "šest", "škoda", "škola", "škole", "školní", "školu", "školy", "španělsky", "špatné", "špatný", "špatným", "špatně", "šperky", "špinavou", "špinavá", "špinavé", "špinavého", "špinavý", "špinavých", "špion", "špiona", "špioni", "špiony", "špionáž", "špionážní", "špitálu", "špión", "špióna", "štve", "štěstí", "šálek", "šéfa", "šéfe", "šéfem", "šťastná", "šťastný", "šťastným", "žabek", "žabka", "žabko", "žabku", "žabky", "žabkách", "žabožrout", "žabožrouti", "žabáci", "žabák", "žabáka", "žabáku", "žabí", "žabích", "žabího", "žabím", "žalobce", "žalobu", "žalovat", "žaludek", "žaludku", "žena", "ženami", "ženatý", "ženit", "ženou", "ženskou", "ženská", "ženské", "ženský", "ženu", "ženy", "ženám", "ženě", "žetony", "židle", "žije", "žiju", "život", "života", "životem", "životní", "životopis", "životu", "životy", "životě", "životů", "živá", "živé", "živého", "živí", "živý", "živě", "žlutou", "žlutá", "žluté", "žlutého", "žlutém", "žlutí", "žlutý", "žlutých", "žlutým", "žlutými", "žlutě", "žluč", "žlučník", "žlučníku", "žlučové", "žlučí", "žraloka", "žádal", "žádat", "žádnou", "žádná", "žádné", "žádného", "žádném", "žádní", "žádný", "žádným", "žádost", "žádá", "žádám"];
  }
});

// srv/bomba.js
var require_bomba = __commonJS({
  "srv/bomba.js"(exports2, module2) {
    "use strict";
    var R = require_rules();
    var { G: G2, ORDER: ORDER2, shuffle } = R;
    var D = require_slovnik();
    var SL = require_slabiky().map((x) => x.split(" "));
    var BOTS = require_botslova();
    var FMIN = 8e3;
    var FMAX = 3e4;
    var CARD = 1700;
    var BOOM = 3600;
    var norm = (w) => String(w === void 0 || w === null ? "" : w).trim().normalize("NFC").toLowerCase();
    function check(raw, co, used) {
      const w = norm(raw);
      if (!w) return { err: "Napiš slovo." };
      if (!/^[a-záčďéěíňóřšťúůýž]+$/.test(w)) return { err: "Jen jedno slovo a jen písmena." };
      if (w.indexOf(co.toLowerCase()) < 0) return { err: "Chybí tam „" + co + "“." };
      if (w.length < 3) return { err: "Moc krátké, aspoň 3 písmena." };
      if (w === co.toLowerCase()) return { err: "To je jen ta slabika." };
      if (w.length > 24) return { err: "To slovo je moc dlouhé." };
      if (used.indexOf(w) >= 0) return { err: "To už tu zaznělo." };
      if (/(.)\1\1/.test(w) || /(.{2,3})\1\1/.test(w)) return { err: "Tohle není slovo." };
      return { w, k: D.known(w) };
    }
    function round(s, now) {
      s.rn++;
      s.ph = "card";
      s.at = now + CARD;
      if (!s.deck.length) s.deck = shuffle((s.l === 1 ? SL[0] : s.l === 3 ? SL[1] : SL[0].concat(SL[1])).slice(), s.rnd);
      s.co = s.deck.pop();
      s.used = [];
      s.words = [];
      s.dq = null;
      s.ch = s.ch.map(() => 0);
      s.bt = 0;
      s.ev = [{ k: "round", p: s.t }];
    }
    var others = (s, p) => {
      let n = 0;
      for (let i = 0; i < s.n; i++) if (i !== p && !s.lv[i]) n++;
      return n;
    };
    var need = (s) => s.hot ? 1 : Math.floor(others(s, s.dq.p) / 2) + 1;
    G2.bomba = {
      name: "Bomba",
      min: 2,
      max: 4,
      tt: 0,
      rt: true,
      tick: 100,
      hot: true,
      opts: [{ k: "l", name: "Slabiky", v: [[1, "Lehké"], [2, "Mix"], [3, "Těžké"]], d: 2 }, { k: "k", name: "Počet kol", v: [[5, "5"], [10, "10"], [15, "15"]], d: 10 }],
      init(n, rnd, now, o) {
        o = o || {};
        const q = o.opt || {}, z = [];
        for (let i = 0; i < n; i++) z.push(0);
        const s = { n, t: Math.floor(rnd() * n), rn: 0, R: [5, 10, 15].indexOf(q.k) >= 0 ? q.k : 10, l: [1, 2, 3].indexOf(q.l) >= 0 ? q.l : 2, cards: z.map(() => []), ch: z, deck: [], lv: o.lv || z, hot: !!o.hot, rnd, end: null };
        round(s, now || Date.now());
        return s;
      },
      moves() {
        return [];
      },
      mv(s, p, m, rnd, now) {
        if (s.ph !== "run" || s.end) return false;
        if (m.c) {
          const q = s.dq;
          if (!q || q.p === p || q.v.indexOf(p) >= 0) return false;
          if (s.ch[p] >= 2 && !s.hot) return { err: "V tomhle kole už zpochybnit nemůžeš." };
          q.v.push(p);
          s.ev = [{ k: "vote", p }];
          if (q.v.length >= need(s)) {
            q.v.forEach((i) => {
              s.ch[i]++;
            });
            s.used = s.used.filter((w) => w !== q.w);
            s.words.forEach((x) => {
              if (x.w === q.w) x.bad = 1;
            });
            s.t = q.p;
            s.bt = 0;
            s.ev = [{ k: "back", p: q.p, w: q.w }];
            s.dq = null;
          }
          return true;
        }
        if (s.t !== p) return typeof m.w === "string" ? { err: "Bombu teď nemáš." } : false;
        if (typeof m.w !== "string" || m.w.length > 60) return false;
        const r = check(m.w, s.co, s.used);
        if (r.err) return { err: r.err };
        if (r.k === false && !others(s, p)) return { err: "Tohle slovo neznám." };
        s.used.push(r.w);
        s.words.push({ p, w: r.w, q: r.k === false ? 1 : 0 });
        s.dq = r.k === false ? { p, w: r.w, v: [] } : null;
        s.t = (p + 1) % s.n;
        s.bt = 0;
        s.ev = [{ k: "pass", p, to: s.t, w: r.w }];
        return true;
      },
      view(s, p, now) {
        now = now || Date.now();
        return { n: s.n, t: s.t, rn: s.rn, R: s.R, l: s.l, ph: s.ph, co: s.co, cards: s.cards, words: s.words.slice(-4), dq: s.dq ? { p: s.dq.p, w: s.dq.w, v: s.dq.v, need: need(s) } : null, wait: s.ph === "card" ? Math.max(0, s.at - now) : 0, ev: s.ev, end: s.end };
      },
      step(s, bots, r, now) {
        if (s.end) return false;
        if (s.ph === "card") {
          if (now < s.at) return false;
          s.ph = "run";
          s.at = now + FMIN + r() * (FMAX - FMIN);
          s.bt = 0;
          s.ev = [{ k: "go" }];
          return true;
        }
        if (s.ph === "boom") {
          if (now < s.at) return false;
          if (s.rn >= s.R) {
            const c = s.cards.map((x) => x.length), mn = Math.min.apply(null, c), w = [];
            c.forEach((x, i) => {
              if (x === mn) w.push(i);
            });
            s.ev = [];
            s.end = { w: w.length === s.n ? [] : w, why: mn === 0 ? "Bez jediné karty" : "Nejméně karet: " + mn };
            return true;
          }
          round(s, now);
          return true;
        }
        if (now >= s.at) {
          s.cards[s.t].push(s.co);
          s.ph = "boom";
          s.at = now + BOOM;
          s.dq = null;
          s.ev = [{ k: "boom", p: s.t }];
          return true;
        }
        const l = bots[s.t];
        if (!l) return false;
        if (!s.bt) {
          s.bt = now + [0, 3200, 2e3, 1300][l] + r() * [0, 6500, 4e3, 2300][l];
          return false;
        }
        if (now < s.bt) return false;
        s.bt = 0;
        if (r() < [0, 0.22, 0.1, 0.03][l]) return false;
        const co = s.co.toLowerCase(), L = BOTS.filter((w) => w.indexOf(co) >= 0 && s.used.indexOf(w) < 0 && w !== co);
        if (!L.length) return false;
        return this.mv(s, s.t, { w: L[Math.floor(r() * L.length)] }, r, now) === true;
      }
    };
    if (ORDER2.indexOf("bomba") < 0) ORDER2.splice(2, 0, "bomba");
    module2.exports = { check, norm };
  }
});

// srv/obesenec.js
var require_obesenec = __commonJS({
  "srv/obesenec.js"(exports2, module2) {
    "use strict";
    var R = require_rules();
    var { G: G2, ORDER: ORDER2, shuffle } = R;
    var RAW = {
      "Zvíře": "žirafa krokodýl veverka ježek papoušek velbloud tučňák chobotnice klokan netopýr želva medvěd kobylka jezevec nosorožec hroch čmelák slepice kachna štika pstruh mravenec leopard chameleon lenochod plameňák beruška housenka racek vydra bobr lasička mlok krtek tuleň",
      "Jídlo": "svíčková knedlík palačinka polévka okurka brambora rohlík čokoláda zmrzlina kapusta špagety jahoda broskev meruňka tvaroh řízek omeleta buchta perník kečup rajče pomeranč ananas česnek cibule hořčice lívance bramborák koblihy špenát borůvka koláč",
      "Povolání": "hasič kuchař zedník učitelka řezník truhlář pilot lékař pekař instalatér kadeřnice zahradník knihovník malíř herec režisér novinář řidič elektrikář kominík hodinář archeolog programátor švadlena rybář lesník číšník veterinář soudce kovář",
      "Město": "praha brno ostrava plzeň olomouc liberec pardubice zlín jihlava opava kladno teplice chomutov prostějov přerov kroměříž znojmo tábor písek trutnov šumperk beroun londýn paříž berlín řím vídeň madrid tokio budapešť varšava bratislava amsterdam",
      "Doma": "lednička vysavač koberec pohovka záclona zrcadlo lampička polštář peřina hrnec pánvička vidlička lžička pračka žehlička kartáček ručník mýdlo budík klíče deštník šuplík knihovna televize skříň postel květináč zásuvka svíčka smeták lopatka",
      "Příroda": "vodopád duha bouřka sněhulák jeskyně ostrov sopka mlha blesk potok rybník louka pralesy poušť ledovec pampeliška kapradina slunečnice borovice bříza kaštan šiška mraveniště vichřice jezero kopretina rákosí skála údolí pramen",
      "Sport": "fotbal hokej florbal tenis volejbal plavání lyžování šerm judo golf veslování cyklistika gymnastika házená atletika boxování basketbal badminton kuželky lukostřelba horolezectví brankář rozhodčí medaile stadion trenér šachovnice bruslení skateboard",
      "Doprava": "tramvaj trolejbus letadlo vrtulník ponorka motorka koloběžka náklaďák autobus vlak lokomotiva plachetnice raketa bicykl traktor metro křižovatka semafor dálnice nádraží letiště přístav lanovka karavan sanitka volant převodovka jízdenka tunel",
      "Oblečení": "kalhoty tričko ponožky rukavice čepice šála mikina svetr bunda kabát sukně kravata pásek boty sandály holínky pyžamo župan plavky kšiltovka košile vesta zástěra punčochy knoflík kapuce rukáv podpatek tkanička",
      "Škola": "tabule penál sešit pravítko tužka guma kružítko učebnice vysvědčení přestávka matematika zeměpis dějepis chemie fyzika přírodopis lavice aktovka rozvrh zvonek diktát slohovka tělocvik prázdniny kalkulačka ořezávátko písmeno násobilka",
      "Hudba": "kytara housle klavír bubny flétna trubka harfa saxofon varhany kontrabas mikrofon sluchátka koncert orchestr dirigent písnička refrén noty kapela zpěvačka xylofon triangl akordeon opera sbor rytmus melodie struna",
      "Pohádka": "princezna drak čaroděj čarodějnice vodník perníková chaloupka ježibaba trpaslík zámek království popelka rytíř skřítek obr zlatovláska kouzelník koště hejkal poklad plášť jednorožec polednice víla rusalka loupežník strašidlo koruna"
    };
    var WORDS = [];
    for (const k in RAW) for (const w of RAW[k].split(" ")) WORDS.push([w, k]);
    var base = (c) => c.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    var plain = (w) => w.split("").map(base).join("").toUpperCase();
    var AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var MAXX = 8;
    var ROW = 2;
    var ROUNDS = [3, 5, 8];
    function next(s) {
      s.rn++;
      if (!s.deck.length) s.deck = shuffle(WORDS.map((_, i) => i), s.rnd);
      const q = WORDS[s.deck.pop()];
      s.w = q[0];
      s.cat = q[1];
      s.g = "";
      s.x = 0;
      s.run = 0;
      s.t = (s.st + s.rn - 1) % s.n;
    }
    var openAll = (s) => plain(s.w).split("").every((c) => s.g.indexOf(c) >= 0);
    function done(s, by) {
      const e = { k: "word", w: s.w, cat: s.cat, by, x: s.x };
      s.ev.push(e);
      if (s.rn >= s.R) {
        const m = Math.max.apply(null, s.sc), w = [];
        s.sc.forEach((v, i) => {
          if (v === m) w.push(i);
        });
        s.end = { w: w.length === s.n ? [] : w, why: "Body " + s.sc.join(" : ") };
      } else next(s);
    }
    function miss(s, p, n) {
      s.x = Math.min(MAXX, s.x + n);
      if (s.x >= MAXX) done(s, -1);
      else turn(s, p);
    }
    function turn(s, p) {
      s.run = 0;
      s.t = (p + 1) % s.n;
    }
    G2.obesenec = {
      name: "Oběšenec",
      min: 2,
      max: 4,
      tt: 30,
      MAXX,
      opts: [{ k: "k", name: "Počet slov", v: [[3, "3"], [5, "5"], [8, "8"]], d: 5 }],
      init(n, rnd, now, o) {
        const q = o && o.opt || {}, z = [];
        for (let i = 0; i < n; i++) z.push(0);
        const s = { n, t: 0, st: 0, rn: 0, R: ROUNDS.indexOf(q.k) >= 0 ? q.k : 5, sc: z.slice(), x: 0, run: 0, deck: [], rnd, ev: [], end: null };
        next(s);
        return s;
      },
      moves(s) {
        return AZ.split("").filter((c) => s.g.indexOf(c) < 0).map((l) => ({ l }));
      },
      mv(s, p, m) {
        if (s.t !== p || s.end) return false;
        const W = plain(s.w);
        if (typeof m.l === "string") {
          if (m.l.length !== 1 || AZ.indexOf(m.l) < 0 || s.g.indexOf(m.l) >= 0) return false;
          s.g += m.l;
          const n = W.split(m.l).length - 1;
          s.ev = [{ k: "let", p, l: m.l, n }];
          if (n) {
            s.sc[p] += n;
            if (openAll(s)) {
              s.sc[p] += 2;
              done(s, p);
            } else if (++s.run >= ROW) turn(s, p);
          } else miss(s, p, 1);
          return true;
        }
        if (typeof m.w !== "string" || !m.w.trim() || m.w.length > 30) return false;
        const ok = plain(m.w.trim()) === W;
        if (ok) {
          const n = W.split("").filter((c) => s.g.indexOf(c) < 0).length;
          s.sc[p] += n + 2;
          s.ev = [{ k: "full", p, ok: 1 }];
          done(s, p);
        } else {
          s.ev = [{ k: "full", p, ok: 0, w: m.w.trim().toLowerCase().slice(0, 16) }];
          miss(s, p, 2);
        }
        return true;
      },
      view(s) {
        const W = plain(s.w);
        return { n: s.n, t: s.t, rn: s.rn, R: s.R, cat: s.cat, m: s.w.split("").map((c, i) => s.g.indexOf(W[i]) >= 0 ? c.toUpperCase() : ""), g: s.g, bad: s.g.split("").filter((c) => W.indexOf(c) < 0).join(""), sc: s.sc, run: s.run, x: s.x, X: MAXX, ev: s.ev, end: s.end };
      },
      wait(s) {
        return s.ev.some((e) => e.k === "word") ? 3300 : 700;
      },
      /* Bot hádá jako člověk. Začíná běžnými písmeny, a čím víc je odkryto, tím víc slov ho napadne a tím spíš rovnou řekne celé slovo.
         Kouká jen na to, co vidí všichni: téma, délku, odkrytá písmena a písmena, která tam nejsou. */
      bot(s, p, l, r) {
        const W = plain(s.w), F = AZ.split("").filter((c) => s.g.indexOf(c) < 0), o = "AEOINTSRVKLDUPMZCHYJBGFXWQ".split("").filter((c) => F.indexOf(c) >= 0), open = W.split("").filter((c) => s.g.indexOf(c) >= 0).length / W.length;
        const guess = () => ({ l: o[Math.min(o.length - 1, Math.floor(Math.pow(r(), [0, 2, 2.3, 2.6][l]) * [0, 12, 10, 9][l]))] });
        if (open < [0, 0.3, 0.25, 0.2][l]) return guess();
        const fits = (q) => {
          if (q[1] !== s.cat || q[0].length !== s.w.length) return false;
          const Q = plain(q[0]);
          for (let k = 0; k < Q.length; k++) if ((s.g.indexOf(Q[k]) >= 0 || s.g.indexOf(W[k]) >= 0) && Q[k] !== W[k]) return false;
          return true;
        };
        const kn = [0, 0.25, 0.37, 0.6][l] + [0, 0.55, 0.6, 0.45][l] * open, know = (i) => {
          let h = (i + 1) * 2654435761 ^ (p + 1) * 40503 ^ s.rn * 9176;
          h ^= h >>> 13;
          h = Math.imul(h, 1540483477);
          return ((h ^ h >>> 15) >>> 0) / 4294967296 < kn;
        };
        const all2 = [], C = [];
        WORDS.forEach((q, i) => {
          if (fits(q)) {
            all2.push(q);
            if (know(i)) C.push(q);
          }
        });
        const sure = all2.length === 1, left = W.split("").filter((c) => s.g.indexOf(c) < 0).length;
        if (C.length === 1 && (sure || s.x < MAXX - 2)) {
          let q = (open - [0, 0.45, 0.38, 0.27][l]) * [0, 1, 1.2, 1.7][l];
          if (sure && open >= 0.6) q = Math.max(q, [0, 0.4, 0.68, 0.95][l]);
          if (left === 1) q = Math.max(q, 0.6);
          if (r() < q) return { w: C[0][0] };
        }
        if (!C.length || r() > [0, 0.35, 0.47, 0.72][l] + [0, 0.5, 0.5, 0.28][l] * open) return guess();
        let b = 0, bl = o[0];
        for (const c of F) {
          let n = 0;
          for (const q of C) if (plain(q[0]).indexOf(c) >= 0) n++;
          n += n ? r() * 0.5 : 0;
          if (n > b) {
            b = n;
            bl = c;
          }
        }
        return { l: bl };
      }
    };
    if (ORDER2.indexOf("obesenec") < 0) ORDER2.splice(4, 0, "obesenec");
    module2.exports = { WORDS, plain };
  }
});

// srv/zatarasy.js
var require_zatarasy = __commonJS({
  "srv/zatarasy.js"(exports2, module2) {
    "use strict";
    var R = require_rules();
    var { G: G2, ORDER: ORDER2 } = R;
    var N = 9;
    var M = 8;
    var SIDE = { 2: [0, 2], 3: [0, 1, 2], 4: [0, 1, 2, 3] };
    var START = [76, 36, 4, 44];
    var WALLS = { 2: 10, 3: 7, 4: 5 };
    var DD = [[-1, 0], [0, 1], [1, 0], [0, -1]];
    var goal = (side, i) => side === 0 ? i < 9 : side === 2 ? i > 71 : side === 1 ? i % 9 === 8 : i % 9 === 0;
    var H = (s, r, c) => r >= 0 && c >= 0 && r < M && c < M && s.h[r * M + c] >= 0;
    var Vv = (s, r, c) => r >= 0 && c >= 0 && r < M && c < M && s.v[r * M + c] >= 0;
    var open = (s, r, c, d) => {
      const y = r + DD[d][0], x = c + DD[d][1];
      if (y < 0 || x < 0 || y >= N || x >= N) return false;
      if (d === 0) return !H(s, r - 1, c) && !H(s, r - 1, c - 1);
      if (d === 2) return !H(s, r, c) && !H(s, r, c - 1);
      if (d === 1) return !Vv(s, r, c) && !Vv(s, r - 1, c);
      return !Vv(s, r, c - 1) && !Vv(s, r - 1, c - 1);
    };
    var NOP = [];
    for (let i = 0; i < 81; i++) NOP.push(-2);
    function path(s, p, from) {
      const st = from === void 0 ? s.p[p] : from, prev = NOP.slice(), q = [st];
      prev[st] = -1;
      const sd = s.sd[p];
      for (let h = 0; h < q.length; h++) {
        const i = q[h];
        if (goal(sd, i)) {
          const o = [];
          let k = i;
          while (k !== st) {
            o.push(k);
            k = prev[k];
          }
          return o.reverse();
        }
        const r = i / N | 0, c = i % N;
        for (let d = 0; d < 4; d++) if (open(s, r, c, d)) {
          const j = i + DD[d][0] * N + DD[d][1];
          if (prev[j] === -2) {
            prev[j] = i;
            q.push(j);
          }
        }
      }
      return null;
    }
    function steps(s, p) {
      const i = s.p[p], r = i / N | 0, c = i % N, o = [], occ = (j) => s.p.some((x, k) => k !== p && x === j);
      for (let d = 0; d < 4; d++) {
        if (!open(s, r, c, d)) continue;
        const y = r + DD[d][0], x = c + DD[d][1], j = y * N + x;
        if (!occ(j)) {
          o.push(j);
          continue;
        }
        const j2 = j + DD[d][0] * N + DD[d][1];
        if (open(s, y, x, d) && !occ(j2)) o.push(j2);
        else for (const e of [(d + 1) % 4, (d + 3) % 4]) {
          const j3 = j + DD[e][0] * N + DD[e][1];
          if (open(s, y, x, e) && !occ(j3)) o.push(j3);
        }
      }
      return o.filter((x, k) => o.indexOf(x) === k);
    }
    function fits(s, hor, k) {
      const r = k / M | 0, c = k % M;
      return hor ? !H(s, r, c) && !H(s, r, c - 1) && !H(s, r, c + 1) && !Vv(s, r, c) : !Vv(s, r, c) && !Vv(s, r - 1, c) && !Vv(s, r + 1, c) && !H(s, r, c);
    }
    function crosses(from, P, hor, k) {
      const r = k / M | 0, c = k % M;
      let a = from;
      for (let i = 0; i < P.length; i++) {
        const b = P[i], lo = a < b ? a : b, y = lo / N | 0, x = lo % N, down = b - a === N || a - b === N;
        if (hor ? down && y === r && (x === c || x === c + 1) : !down && x === c && (y === r || y === r + 1)) return true;
        a = b;
      }
      return false;
    }
    var paths = (s) => s.p.map((_, q) => path(s, q));
    function wallOk(s, p, hor, k, PP) {
      if (s.wl[p] < 1 || !(k % 1 === 0) || k < 0 || k > 63 || !fits(s, hor, k)) return false;
      const A = hor ? s.h : s.v;
      if (!PP) PP = paths(s);
      let ok = true;
      A[k] = p;
      for (let q = 0; q < s.n && ok; q++) if (crosses(s.p[q], PP[q], hor, k) && !path(s, q)) ok = false;
      A[k] = -1;
      return ok;
    }
    var fill = (n, v) => {
      const a = [];
      for (let i = 0; i < n; i++) a.push(v);
      return a;
    };
    G2.zatarasy = {
      name: "Zátarasy",
      min: 2,
      max: 4,
      tt: 60,
      steps,
      wallOk,
      open,
      init(n) {
        const sd = SIDE[n];
        return { n, t: 0, sd, p: sd.map((x) => START[x]), wl: fill(n, WALLS[n]), h: fill(64, -1), v: fill(64, -1), c: 0, last: null, ev: [], end: null };
      },
      moves(s) {
        const o = steps(s, s.t).map((to) => ({ to }));
        const PP = s.wl[s.t] ? paths(s) : null;
        if (PP) for (let k = 0; k < 64; k++) {
          if (wallOk(s, s.t, true, k, PP)) o.push({ h: k });
          if (wallOk(s, s.t, false, k, PP)) o.push({ v: k });
        }
        return o;
      },
      mv(s, p, m) {
        if (s.t !== p || s.end) return false;
        if (typeof m.to === "number") {
          if (steps(s, p).indexOf(m.to) < 0) return false;
          s.ev = [{ k: "mv", p, f: s.p[p], t: m.to }];
          s.p[p] = m.to;
          if (goal(s.sd[p], m.to)) {
            s.end = { w: [p], why: "Figurka je v cíli" };
            return true;
          }
        } else {
          const hor = typeof m.h === "number", k = hor ? m.h : m.v;
          if (typeof k !== "number" || !wallOk(s, p, hor, k)) return false;
          (hor ? s.h : s.v)[k] = p;
          s.wl[p]--;
          s.ev = [{ k: "wall", p, h: hor ? 1 : 0, i: k }];
        }
        s.c++;
        s.t = (p + 1) % s.n;
        if (!steps(s, s.t).length && s.wl[s.t] < 1) s.t = (s.t + 1) % s.n;
        if (s.c >= 110 * s.n) {
          const d = s.p.map((_, q) => path(s, q).length), mn = Math.min.apply(null, d), w = [];
          d.forEach((x, q) => {
            if (x === mn) w.push(q);
          });
          s.end = { w: w.length === s.n ? [] : w, why: "Moc dlouhá hra, vyhrává nejblíž cíli" };
        }
        return true;
      },
      bot(s, p, l, r, ms) {
        const S = { n: s.n, sd: s.sd, p: s.p.slice(), wl: s.wl.slice(), h: s.h.slice(), v: s.v.slice() }, len = (q) => path(S, q).length;
        const val = (me) => {
          let o = 99;
          for (let q = 0; q < S.n; q++) if (q !== me) o = Math.min(o, len(q) + ((q - me + S.n) % S.n - 1) * 0.3);
          const a = len(me);
          return a === 0 ? 1e3 : o <= 0 ? -1e3 : o - a * 1.05 + S.wl[me] * 0.12;
        };
        const cand = (me) => {
          const o = steps(S, me).map((to) => ({ to }));
          if (S.wl[me]) {
            let b = -1, bd = 99;
            for (let q = 0; q < S.n; q++) if (q !== me) {
              const d = len(q);
              if (d < bd) {
                bd = d;
                b = q;
              }
            }
            const P = [S.p[b]].concat(path(S, b)).slice(0, 7), seen = {};
            for (let i = 0; i + 1 < P.length; i++) {
              const a = P[i], z = P[i + 1], r0 = a / N | 0, c0 = a % N, r1 = z / N | 0, c1 = z % N, hor = c0 === c1, R0 = Math.min(r0, r1), C0 = Math.min(c0, c1);
              for (const g of [0, 1]) {
                const y = hor ? R0 : R0 - g, x = hor ? C0 - g : C0;
                if (y < 0 || x < 0 || y > 7 || x > 7) continue;
                const k = y * M + x, id = (hor ? "h" : "v") + k;
                if (!seen[id]) {
                  seen[id] = 1;
                  if (wallOk(S, me, hor, k)) o.push(hor ? { h: k } : { v: k });
                }
              }
            }
          }
          return o;
        };
        const go = (me, m, f) => {
          if (m.to !== void 0) {
            const a = S.p[me];
            S.p[me] = m.to;
            const x2 = f();
            S.p[me] = a;
            return x2;
          }
          const A = m.h !== void 0 ? S.h : S.v, k = m.h !== void 0 ? m.h : m.v;
          A[k] = me;
          S.wl[me]--;
          const x = f();
          A[k] = -1;
          S.wl[me]++;
          return x;
        };
        const L = cand(p);
        if (!L.length) return G2.zatarasy.moves(s)[0];
        const nz = [0, 2.6, 0.8, 0.05][l], deep = l === 3 && (ms || 0) > 100, end = Date.now() + (ms || 25);
        let bv = -1e9, bm = L[0];
        const nx = (p + 1) % S.n;
        const E = L.map((m) => [go(p, m, () => val(p)), m]).sort((a, b) => b[0] - a[0]);
        for (const e of E.slice(0, deep ? 12 : 99)) {
          let v = e[0];
          if (v < 900 && deep && Date.now() < end) v = go(p, e[1], () => {
            let w = 1e9;
            for (const m of cand(nx)) w = Math.min(w, go(nx, m, () => val(p)));
            return w;
          });
          if (e[1].to !== void 0 && l === 1) v += 0.6;
          v += (r() - 0.5) * 2 * nz;
          if (v > bv) {
            bv = v;
            bm = e[1];
          }
        }
        return bm;
      }
    };
    if (ORDER2.indexOf("zatarasy") < 0) ORDER2.splice(6, 0, "zatarasy");
    module2.exports = { path, steps, fits };
  }
});

// srv/otazky.js
var require_otazky = __commonJS({
  "srv/otazky.js"(exports2, module2) {
    "use strict";
    var SVET = `
Která řeka protéká Prahou?|Vltava|Labe|Morava|Odra
Jaká je nejvyšší hora Česka?|Sněžka|Praděd|Říp|Lysá hora
Jaká je nejvyšší hora světa?|Mount Everest|K2|Kilimandžáro|Mont Blanc
Který oceán je největší?|Tichý|Atlantský|Indický|Severní ledový
Na kterém kontinentu leží pyramidy v Gíze?|Afrika|Austrálie|Evropa|Jižní Amerika
Která země má na mapě tvar boty?|Itálie|Řecko|Portugalsko|Chorvatsko
Který stát je nejmenší na světě?|Vatikán|Monako|San Marino|Malta
Který stát má největší rozlohu?|Rusko|Kanada|Čína|USA
Kolik krajů má Česko i s Prahou?|14|13|12|16
S kolika státy sousedí Česko?|4|3|5|6
Ve kterém městě stojí Eiffelova věž?|Paříž|Londýn|Řím|Brusel
Ve kterém městě stojí Koloseum?|Řím|Athény|Neapol|Madrid
Která řeka teče Londýnem?|Temže|Seina|Rýn|Tibera
Které město leží na dvou kontinentech?|Istanbul|Káhira|Athény|Moskva
Ve kterém městě stojí Socha Svobody?|New York|Washington|Chicago|Los Angeles
Ve které zemi najdeš Machu Picchu?|Peru|Mexiko|Chile|Brazílie
Která země má na vlajce javorový list?|Kanada|Švýcarsko|Norsko|Nový Zéland
Která země má bílou vlajku s červeným kruhem?|Japonsko|Čína|Vietnam|Turecko
Jakým jazykem se mluví v Brazílii?|Portugalsky|Španělsky|Brazilsky|Francouzsky
Čím se platí v Japonsku?|Jen|Jüan|Won|Baht
Čím se platí ve Velké Británii?|Libra|Euro|Dolar|Frank
Čím se platí v Polsku?|Zlotý|Euro|Koruna|Forint
Čím se platí v Maďarsku?|Forint|Zlotý|Lei|Dinár
Jaká je nejdelší řeka Evropy?|Volha|Dunaj|Rýn|Dněpr
Která horká poušť je největší na světě?|Sahara|Gobi|Kalahari|Atacama
U které země leží Velký bariérový útes?|Austrálie|Mexiko|Indonésie|Egypt
Co odděluje Anglii od Francie?|Lamanš|Gibraltar|Bospor|Baltské moře
Který průplav spojuje Středozemní a Rudé moře?|Suezský|Panamský|Korintský|Kielský
Jaký je největší ostrov světa?|Grónsko|Madagaskar|Island|Borneo
Jaké je nejhlubší jezero světa?|Bajkal|Titicaca|Viktoriino|Ženevské
Ve které zemi stojí pyramidy v Gíze?|Egypt|Súdán|Mexiko|Irák
Jaké je hlavní město Austrálie?|Canberra|Sydney|Melbourne|Perth
Jaké je hlavní město Turecka?|Ankara|Istanbul|Izmir|Antalya
Jaké je hlavní město Kanady?|Ottawa|Toronto|Montreal|Vancouver
Jaké je hlavní město Brazílie?|Brasília|Rio de Janeiro|São Paulo|Salvador
Jaké je hlavní město Švýcarska?|Bern|Curych|Ženeva|Basilej
Které město je v Česku druhé největší?|Brno|Ostrava|Plzeň|Olomouc
Ve kterém městě stojí chrám svaté Barbory?|Kutná Hora|Olomouc|Tábor|Litomyšl
Ve kterém městě se vaří Pilsner Urquell?|Plzeň|České Budějovice|Praha|Žatec
Kde leží propast Macocha?|Moravský kras|Český ráj|Šumava|Krkonoše
Kdo založil hrad Karlštejn?|Karel IV.|Václav IV.|Jan Žižka|Rudolf II.
Kdo doplul roku 1492 do Ameriky?|Kryštof Kolumbus|Vasco da Gama|Magalhães|James Cook
Kdy začala první světová válka?|1914|1918|1939|1905
Kdy skončila druhá světová válka?|1945|1944|1946|1939
Ve kterém roce byla sametová revoluce?|1989|1968|1993|1991
Kdy vzniklo Československo?|1918|1914|1920|1938
Od kterého roku je Česko samostatný stát?|1993|1989|1992|1995
Kdo byl prvním československým prezidentem?|T. G. Masaryk|Edvard Beneš|Václav Havel|Emil Hácha
Kdo byl prvním prezidentem samostatné České republiky?|Václav Havel|Václav Klaus|T. G. Masaryk|Miloš Zeman
Ve kterém roce byl upálen Jan Hus?|1415|1420|1348|1526
Kde byl upálen Jan Hus?|Kostnice|Praha|Řím|Norimberk
Kdy byla bitva na Bílé hoře?|1620|1526|1618|1648
Kdy byla založena Univerzita Karlova?|1348|1415|1278|1526
Ve kterém roce padla Berlínská zeď?|1989|1991|1985|1979
Která loď se roku 1912 potopila po srážce s ledovcem?|Titanic|Lusitania|Bismarck|Britannic
Kde byl Napoleon roku 1815 definitivně poražen?|Waterloo|Slavkov|Lipsko|Borodino
Kde se odehrála bitva tří císařů?|U Slavkova|U Kolína|Na Bílé hoře|U Hradce Králové
Které zemi vládla Kleopatra?|Egypt|Řecko|Persie|Kartágo
Kdo řekl „Přišel jsem, viděl jsem, zvítězil jsem“?|Julius Caesar|Augustus|Nero|Napoleon
Kdo postavil Machu Picchu?|Inkové|Mayové|Aztékové|Španělé
Odkud pocházeli Vikingové?|Ze Skandinávie|Z Itálie|Z Balkánu|Ze Španělska
Který svatý je hlavní patron české země?|Svatý Václav|Svatý Mikuláš|Svatý Martin|Svatý Florián
Koho vedl do boje Jan Žižka?|Husity|Švédy|Prusy|Templáře
Kdo zavedl v českých zemích povinnou školní docházku?|Marie Terezie|Josef II.|František Josef I.|Karel IV.
Kdo zrušil roku 1781 nevolnictví?|Josef II.|Marie Terezie|Leopold II.|Rudolf II.
Kolik států mají Spojené státy americké?|50|48|52|51
Kdo byl prvním prezidentem USA?|George Washington|Abraham Lincoln|Thomas Jefferson|Benjamin Franklin
Která země darovala Americe Sochu Svobody?|Francie|Velká Británie|Španělsko|Itálie
Ve které zemi stojí Stonehenge?|Anglie|Irsko|Francie|Norsko
Ve kterém městě je Akropole s Parthenónem?|Athény|Řím|Istanbul|Káhira
Ve kterém městě stojí Sagrada Família?|Barcelona|Madrid|Lisabon|Sevilla
Ve kterém městě stojí slavná šikmá věž?|Pisa|Florencie|Benátky|Milán
Ve kterém městě odbíjí Big Ben?|Londýn|Dublin|New York|Edinburgh
Ve které zemi stojí Tádž Mahal?|Indie|Pákistán|Írán|Thajsko
Která řeka teče Vídní?|Dunaj|Vltava|Rýn|Inn
Jaká je nejdelší řeka v Česku?|Vltava|Labe|Morava|Ohře
U kterého města se Vltava vlévá do Labe?|Mělník|Praha|Ústí nad Labem|Pardubice
Jaký je největší český rybník?|Rožmberk|Svět|Bezdrev|Máchovo jezero
Ve kterém pohoří je Praděd?|Jeseníky|Beskydy|Krkonoše|Orlické hory
Ve kterém pohoří leží Sněžka?|Krkonoše|Šumava|Jeseníky|Krušné hory
Jaké je hlavní město Slovenska?|Bratislava|Košice|Žilina|Nitra
Jaká je nejvyšší hora Slovenska?|Gerlachovský štít|Kriváň|Rysy|Lomnický štít
Jaká je nejvyšší hora Afriky?|Kilimandžáro|Mount Kenya|Teide|Stolová hora
Jaká je nejvyšší hora Alp?|Mont Blanc|Matterhorn|Grossglockner|Zugspitze
Která země je známá tulipány a větrnými mlýny?|Nizozemsko|Dánsko|Švédsko|Rakousko
Která země je známá svými fjordy?|Norsko|Finsko|Polsko|Itálie
Odkud pocházejí klokani?|Z Austrálie|Z Afriky|Z Asie|Z Jižní Ameriky
Který oceán leží mezi Evropou a Amerikou?|Atlantský|Tichý|Indický|Jižní
Které moře leží mezi Evropou a Afrikou?|Středozemní|Černé|Baltské|Severní
Ve kterém moři tě sůl udrží na hladině?|Mrtvé|Černé|Baltské|Severní
Ve kterém městě leží Hollywood?|Los Angeles|New York|Las Vegas|Miami
Ve které zemi leží Kapské Město?|Jihoafrická republika|Keňa|Nigérie|Maroko
Ve kterém městě stojí Bílý dům?|Washington|New York|Boston|Philadelphia
Kterému městu se říká stověžaté?|Praha|Brno|Olomouc|Kutná Hora
Kterému státu patří Havaj?|USA|Japonsko|Austrálie|Velká Británie
Které město je slavné gondolami?|Benátky|Řím|Neapol|Verona
Kterou zemí prochází rovník?|Ekvádor|Mexiko|Egypt|Argentina
Která dívka psala deník v úkrytu v Amsterdamu?|Anne Franková|Sophie Schollová|Marie Curie|Agatha Christie
Kdy vybuchla jaderná elektrárna v Černobylu?|1986|1991|1979|1968
Ve které zemi leží Černobyl?|Ukrajina|Bělorusko|Litva|Polsko
Jaké nemoci se říkalo černá smrt?|Mor|Cholera|Tyfus|Chřipka
Kde se Spojenci vylodili v den D?|V Normandii|Na Sicílii|V Dunkerku|V Norsku
Ve kterém roce byl atentát na Heydricha?|1942|1939|1944|1945
Jak se jmenovala operace proti Heydrichovi?|Anthropoid|Overlord|Barbarossa|Market Garden
Která sopka zničila Pompeje?|Vesuv|Etna|Stromboli|Krakatoa
Na kterém ostrově je sopka Etna?|Sicílie|Sardinie|Kréta|Korsika
Kolik hvězd má vlajka Evropské unie?|12|15|27|10
Který český král byl zároveň římským císařem?|Karel IV.|Jiří z Poděbrad|Přemysl Otakar II.|Jan Lucemburský
Které město je slavné největším karnevalem?|Rio de Janeiro|Buenos Aires|Lima|Havana
Jaké je krajské město Moravskoslezského kraje?|Ostrava|Opava|Olomouc|Karviná
Které české město je slavné horkými prameny?|Karlovy Vary|Hradec Králové|Jihlava|Liberec
Ve kterém městě je věž s vysílačem Ještěd?|Liberec|Zlín|Plzeň|Jihlava
Kde se narodil Karel IV.?|V Praze|V Římě|V Norimberku|Na Karlštejně
Ve kterém městě začal Baťa vyrábět boty?|Zlín|Třebíč|Brno|Přerov
`;
    var VEDA = `
Kolik planet má sluneční soustava?|8|9|7|10
Která planeta je nejblíž Slunci?|Merkur|Venuše|Mars|Země
Která planeta je největší?|Jupiter|Saturn|Neptun|Uran
Které planetě se říká rudá?|Mars|Venuše|Jupiter|Merkur
Která planeta má nejvýraznější prstence?|Saturn|Mars|Venuše|Merkur
Co je Slunce?|Hvězda|Planeta|Kometa|Družice
Kdo jako první stanul na Měsíci?|Neil Armstrong|Buzz Aldrin|Jurij Gagarin|Michael Collins
Ve kterém roce člověk poprvé přistál na Měsíci?|1969|1961|1972|1957
Kdo byl prvním člověkem ve vesmíru?|Jurij Gagarin|Neil Armstrong|Vladimír Remek|Alan Shepard
Kdo byl prvním československým kosmonautem?|Vladimír Remek|Ivan Bella|Jurij Gagarin|Alexej Leonov
Jak se jmenovala první fena na oběžné dráze?|Lajka|Lassie|Ťapka|Belka
Jakou značku má zlato?|Au|Ag|Zl|Go
Jakou značku má stříbro?|Ag|Au|St|Sr
Jakou značku má železo?|Fe|Ze|Ir|Zn
Co je H₂O?|Voda|Kyslík|Peroxid|Čpavek
Který prvek má značku Na?|Sodík|Dusík|Nikl|Neon
Co je kuchyňská sůl?|Chlorid sodný|Uhličitan vápenatý|Síran měďnatý|Hydroxid sodný
Kterého plynu je ve vzduchu nejvíc?|Dusík|Kyslík|Oxid uhličitý|Vodík
Který prvek je nejlehčí?|Vodík|Helium|Kyslík|Lithium
Který kov je při pokojové teplotě kapalný?|Rtuť|Olovo|Cín|Zinek
Z čeho je diamant?|Z uhlíku|Z křemíku|Ze železa|Z vápníku
Při kolika °C vře voda u hladiny moře?|100|90|120|80
Kolik kostí má dospělý člověk?|206|180|250|306
Kolik zubů má dospělý i se zuby moudrosti?|32|28|30|36
Který lidský orgán je největší?|Kůže|Játra|Plíce|Mozek
Která kost v lidském těle je nejdelší?|Stehenní|Holenní|Pažní|Loketní
Kolik oddílů má lidské srdce?|4|2|3|6
Který vitamín si tělo tvoří na slunci?|D|C|A|E
Kterého vitamínu je hodně v citronech?|C|D|K|B12
Která krevní skupina je univerzální dárce?|0|A|B|AB
Kde v těle vzniká inzulin?|Ve slinivce|V játrech|V ledvinách|V žaludku
Který orgán tvoří moč?|Ledviny|Játra|Plíce|Slezina
Kolik chromozomů má lidská buňka?|46|23|48|44
Které zvíře je na souši nejrychlejší?|Gepard|Lev|Antilopa|Kůň
Který živočich je největší na světě?|Plejtvák obrovský|Slon africký|Žralok velrybí|Vorvaň
Které suchozemské zvíře je největší?|Slon africký|Nosorožec|Žirafa|Hroch
Které zvíře je nejvyšší?|Žirafa|Slon|Velbloud|Pštros
Který pták je největší?|Pštros|Orel|Kondor|Emu
Kolik nohou má pavouk?|8|6|10|4
Kolik nohou má hmyz?|6|8|4|10
Kolik srdcí má chobotnice?|3|1|2|8
Který savec umí opravdu létat?|Netopýr|Veverka|Lemur|Krtek
Který pták neumí létat?|Tučňák|Labuť|Čáp|Papoušek
Co je velryba?|Savec|Ryba|Obojživelník|Plaz
Čím se živí panda velká?|Bambusem|Masem|Rybami|Banány
Jak se říká mláděti koně?|Hříbě|Tele|Jehně|Kůzle
Jak se říká mláděti kozy?|Kůzle|Jehně|Tele|Sele
Jak se říká mláděti ovce?|Jehně|Kůzle|Hříbě|Štěně
Jak se říká samci kachny?|Kačer|Houser|Kohout|Krocan
Jak se říká samici jelena?|Laň|Srna|Bachyně|Klisna
Jak se říká samici divokého prasete?|Bachyně|Laň|Klisna|Kobyla
Jak se říká samci včely?|Trubec|Dělnice|Čmelák|Sršeň
Které zvíře je slavné měněním barvy?|Chameleon|Krokodýl|Želva|Had
Které zvíře přečkává zimu spánkem?|Ježek|Liška|Zajíc|Srnec
Co vyroste z pulce?|Žába|Ryba|Had|Želva
Co vyroste z housenky?|Motýl|Brouk|Pavouk|Vážka
Který plyn rostliny na světle uvolňují?|Kyslík|Dusík|Metan|Vodík
Jak se jmenuje zelené barvivo v listech?|Chlorofyl|Hemoglobin|Melanin|Karoten
Na kterém stromě rostou žaludy?|Dub|Buk|Javor|Bříza
Na kterém stromě rostou bukvice?|Buk|Dub|Lípa|Olše
Který strom má bílou kůru?|Bříza|Smrk|Olše|Lípa
Který jehličnan na zimu opadává?|Modřín|Smrk|Borovice|Jedle
Jaký je národní strom Česka?|Lípa|Dub|Buk|Smrk
Která houba je smrtelně jedovatá?|Muchomůrka zelená|Bedla vysoká|Hřib smrkový|Liška obecná
Jak rychlé je světlo?|300 000 km/s|30 000 km/s|3 000 km/s|3 000 000 km/s
Jaká je jednotka síly?|Newton|Watt|Joule|Volt
Jaká je jednotka elektrického napětí?|Volt|Ampér|Ohm|Watt
Jaká je jednotka elektrického proudu?|Ampér|Volt|Ohm|Hertz
Jaká je jednotka elektrického odporu?|Ohm|Volt|Ampér|Newton
Jaká je jednotka výkonu?|Watt|Newton|Pascal|Volt
Jaká je jednotka frekvence?|Hertz|Decibel|Pascal|Kelvin
Kdo popsal zákon gravitace?|Isaac Newton|Albert Einstein|Galileo Galilei|Mikuláš Koperník
Kdo přišel s teorií relativity?|Albert Einstein|Isaac Newton|Stephen Hawking|Nikola Tesla
Kdo přišel s evoluční teorií přírodního výběru?|Charles Darwin|G. J. Mendel|Louis Pasteur|Alexander Fleming
Kdo zkoumal dědičnost na hrachu?|G. J. Mendel|Charles Darwin|J. E. Purkyně|Louis Pasteur
Kdo objevil penicilin?|Alexander Fleming|Louis Pasteur|Marie Curie|Robert Koch
Kdo s manželem objevil radium?|Marie Curie|Ada Lovelace|Rosalind Franklin|Lise Meitner
Kdo vynalezl měkké kontaktní čočky?|Otto Wichterle|Jaroslav Heyrovský|František Křižík|Josef Ressel
Kdo proslul vynálezem lodního šroubu?|Josef Ressel|František Křižík|Prokop Diviš|Otto Wichterle
Kdo postavil v Čechách a na Moravě první bleskosvod?|Prokop Diviš|Josef Ressel|František Křižík|Jan Perner
Který Čech popsal čtyři krevní skupiny?|Jan Janský|J. E. Purkyně|Otto Wichterle|Antonín Holý
Kdo dostal Nobelovu cenu za polarografii?|Jaroslav Heyrovský|Otto Wichterle|Antonín Holý|Jan Janský
Kdo si roku 1876 patentoval telefon?|Alexander G. Bell|Thomas Edison|Nikola Tesla|Guglielmo Marconi
Kdo zavedl v Evropě knihtisk?|Johannes Gutenberg|Leonardo da Vinci|Martin Luther|Isaac Newton
Kdo tvrdil, že Země obíhá kolem Slunce?|Mikuláš Koperník|Ptolemaios|Aristoteles|Platón
Kolik minut má jeden den?|1 440|1 240|1 640|3 600
Kolik sekund má hodina?|3 600|1 800|6 000|360
Kolik stupňů mají dohromady úhly v trojúhelníku?|180|360|90|270
Kolik je přibližně číslo pí?|3,14|2,72|1,62|3,41
Kolik je odmocnina ze 144?|12|14|11|16
Kolik stěn má krychle?|6|8|4|12
Kolik hran má krychle?|12|8|6|10
Kolik je římsky L?|50|100|500|10
Kolik je římsky D?|500|50|100|1 000
Které prvočíslo je nejmenší?|2|1|3|5
Kolik bitů má bajt?|8|4|16|10
Co je v počítači CPU?|Procesor|Grafická karta|Operační paměť|Pevný disk
K čemu slouží HTML?|K tvorbě webů|K úpravě fotek|K posílání pošty|Ke stříhání videa
Která firma vyvíjí Android?|Google|Apple|Microsoft|Samsung
Která firma vyvíjí Windows?|Microsoft|Google|Apple|IBM
Jak dlouho letí světlo ze Slunce na Zemi?|Asi 8 minut|Asi 8 sekund|Asi 8 hodin|Asi 8 dní
Která hvězda je Zemi nejblíž?|Slunce|Sirius|Polárka|Proxima Centauri
Ve které galaxii žijeme?|Mléčná dráha|Andromeda|Velký vůz|Orion
Kdo zkoumá houby?|Mykolog|Entomolog|Ornitolog|Geolog
Kdo zkoumá ptáky?|Ornitolog|Mykolog|Entomolog|Zubař
Kdo zkoumá hmyz?|Entomolog|Ornitolog|Mykolog|Meteorolog
Kolik procent povrchu Země kryje voda?|Asi 71|Asi 50|Asi 90|Asi 30
Která hornina vzniká ze sopečné lávy?|Čedič|Vápenec|Pískovec|Mramor
Který nerost je nejtvrdší?|Diamant|Křemen|Topaz|Safír
Čím se měří tlak vzduchu?|Barometrem|Teploměrem|Vlhkoměrem|Tachometrem
Kolik dní má přestupný rok?|366|365|364|367
Jak se jmenovala první naklonovaná ovce?|Dolly|Molly|Daisy|Betty
Kolik váží litr vody?|1 kg|0,5 kg|2 kg|10 kg
Kolik je absolutní nula ve °C?|−273,15|−100|−200|−373,15
Co měří Richterova stupnice?|Zemětřesení|Sílu větru|Hlasitost|Teplotu
Co způsobuje příliv a odliv?|Hlavně Měsíc|Vítr|Velryby|Podmořské sopky
Které zvíře staví hráze na řekách?|Bobr|Vydra|Ondatra|Hroch
Kolik kusů chromozomu X má obvykle žena?|2|1|3|0
Který smysl zajišťuje sítnice?|Zrak|Sluch|Čich|Hmat
Kde má člověk kladívko, kovadlinku a třmínek?|V uchu|V koleni|V zápěstí|V kotníku
`;
    var ZABAVA = `
Kdo napsal Harryho Pottera?|J. K. Rowlingová|J. R. R. Tolkien|Stephen King|C. S. Lewis
Kdo napsal Pána prstenů?|J. R. R. Tolkien|George R. R. Martin|C. S. Lewis|Terry Pratchett
Kdo napsal Hamleta?|William Shakespeare|Charles Dickens|Oscar Wilde|Molière
Kdo napsal Babičku?|Božena Němcová|Karolína Světlá|Alois Jirásek|Karel Čapek
Ve které hře se poprvé objevilo slovo robot?|R.U.R.|Bílá nemoc|Hamlet|Lucerna
Kdo napsal Osudy dobrého vojáka Švejka?|Jaroslav Hašek|Karel Čapek|Bohumil Hrabal|Karel Poláček
Kdo napsal báseň Máj?|Karel Hynek Mácha|K. J. Erben|Jan Neruda|Petr Bezruč
Kdo napsal Kytici?|K. J. Erben|Karel Hynek Mácha|Božena Němcová|Jan Neruda
Kdo napsal Ostře sledované vlaky?|Bohumil Hrabal|Milan Kundera|Josef Škvorecký|Ota Pavel
Kdo napsal příběhy Rychlých šípů?|Jaroslav Foglar|Ondřej Sekora|Eduard Petiška|Josef Lada
Kdo vymyslel Ferdu Mravence?|Ondřej Sekora|Zdeněk Miler|Jaroslav Foglar|Josef Lada
Kdo napsal Malého prince?|A. de Saint-Exupéry|Jules Verne|Victor Hugo|Alexandre Dumas
Kdo napsal Dvacet tisíc mil pod mořem?|Jules Verne|H. G. Wells|Jack London|Mark Twain
Kdo nakreslil Krtečka?|Zdeněk Miler|Jiří Trnka|Josef Lada|Karel Zeman
Jak se jmenují dva kutilové ze seriálu A je to!?|Pat a Mat|Bob a Bobek|Bolek a Lolek|Štaflík a Špagetka
Kde bydlí králíci Bob a Bobek?|V klobouku|V noře|V kufru|V pařezu
Kdo složil operu Rusalka?|Antonín Dvořák|Bedřich Smetana|Leoš Janáček|Bohuslav Martinů
Kdo složil Prodanou nevěstu?|Bedřich Smetana|Antonín Dvořák|Leoš Janáček|Josef Suk
Kdo složil Novosvětskou symfonii?|Antonín Dvořák|Bedřich Smetana|W. A. Mozart|Gustav Mahler
Do kterého cyklu patří skladba Vltava?|Má vlast|Slovanské tance|Čtvero ročních dob|Labutí jezero
Kdo složil Osudovou symfonii?|L. van Beethoven|W. A. Mozart|J. S. Bach|Frédéric Chopin
Kdo složil Čtvero ročních dob?|Antonio Vivaldi|J. S. Bach|Giuseppe Verdi|Joseph Haydn
Ve kterém městě se narodil Mozart?|Salcburk|Vídeň|Praha|Mnichov
Ve kterém městě měl premiéru Don Giovanni?|Praha|Vídeň|Salcburk|Milán
Kdo namaloval Monu Lisu?|Leonardo da Vinci|Michelangelo|Raffael|Rembrandt
Kdo namaloval Slunečnice i Hvězdnou noc?|Vincent van Gogh|Claude Monet|Pablo Picasso|Paul Cézanne
Kdo namaloval Guernicu?|Pablo Picasso|Salvador Dalí|Joan Miró|Henri Matisse
Ve kterém muzeu visí Mona Lisa?|Louvre|Prado|Ermitáž|Britské muzeum
Ve které kapele zpíval Freddie Mercury?|Queen|The Beatles|ABBA|Pink Floyd
Ze kterého města jsou The Beatles?|Liverpool|Londýn|Manchester|Dublin
Ze které země je ABBA?|Švédsko|Norsko|Dánsko|Nizozemsko
Komu se říká král popu?|Michael Jackson|Elvis Presley|Prince|Elton John
Komu se říká král rokenrolu?|Elvis Presley|Michael Jackson|Chuck Norris|Bob Dylan
Kolik strun má běžná kytara?|6|4|5|8
Kolik strun mají housle?|4|5|6|3
Kolik kláves má běžný klavír?|88|76|92|100
Kdo česky zpíval Včelku Máju?|Karel Gott|Jiří Korn|Waldemar Matuška|Michal David
Kdo hrál Jacka ve filmu Titanic?|Leonardo DiCaprio|Brad Pitt|Johnny Depp|Tom Cruise
Kdo natočil filmy Titanic a Avatar?|James Cameron|Steven Spielberg|George Lucas|Ridley Scott
Kdo natočil Jurský park?|Steven Spielberg|James Cameron|Peter Jackson|Tim Burton
Kdo hrál Jacka Sparrowa?|Johnny Depp|Orlando Bloom|Brad Pitt|Hugh Jackman
Čí otec je Darth Vader?|Luka Skywalkera|Hana Sola|Yody|Obi-Wana
Jak se jmenuje Iron Man občansky?|Tony Stark|Bruce Wayne|Peter Parker|Steve Rogers
Jak se jmenuje Batman občansky?|Bruce Wayne|Clark Kent|Tony Stark|Peter Parker
Jak se jmenuje Spider-Man občansky?|Peter Parker|Clark Kent|Bruce Banner|Steve Rogers
Co oslabuje Supermana?|Kryptonit|Stříbro|Česnek|Magnet
Jak se jmenuje Thorovo kladivo?|Mjölnir|Excalibur|Žihadlo|Durandal
Do které koleje patří Harry Potter?|Nebelvír|Zmijozel|Mrzimor|Havraspár
Jak se jmenuje sova Harryho Pottera?|Hedvika|Hermiona|Prašivka|Křivonožka
Kde má být zničen Prsten moci?|V Hoře osudu|V Morii|V Roklince|V Kraji
Co je Shrek?|Zlobr|Trpaslík|Čaroděj|Vodník
Jaká ryba je Nemo?|Klaun|Kapr|Žralok|Piraňa
Jak se jmenuje Simbův otec ve Lvím králi?|Mufasa|Scar|Timon|Rafiki
Kdo natočil Pelíšky?|Jan Hřebejk|Jan Svěrák|Miloš Forman|Zdeněk Troška
Který český film dostal Oscara za rok 1996?|Kolja|Pelíšky|Obecná škola|Samotáři
Který film natočil Miloš Forman?|Amadeus|Kmotr|Gladiátor|Čelisti
Kdo natočil sérii Slunce, seno?|Zdeněk Troška|Jiří Menzel|Jan Svěrák|Jan Hřebejk
Kdo hrál Popelku v pohádce Tři oříšky pro Popelku?|Libuše Šafránková|Jiřina Bohdalová|Iva Janžurová|Magda Vášáryová
Kolik hráčů má fotbalový tým na hřišti?|11|10|9|12
Kolik hráčů má hokejový tým na ledě i s brankářem?|6|5|7|11
Kolik hráčů má volejbalový tým na hřišti?|6|5|7|8
Kolik hráčů má basketbalový tým na hřišti?|5|6|7|4
Jak dlouho se hraje fotbalový zápas?|90 minut|60 minut|80 minut|100 minut
Jak dlouhá je hokejová třetina?|20 minut|15 minut|25 minut|30 minut
Který hokejista je slavný číslem 68?|Jaromír Jágr|Dominik Hašek|Patrik Eliáš|David Pastrňák
Kdo chytal za Česko finále v Naganu?|Dominik Hašek|Roman Čechmánek|Tomáš Vokoun|Petr Čech
Ve kterém roce vyhráli Češi hokej v Naganu?|1998|1994|2002|2006
Který Čech dostal Zlatý míč v roce 2003?|Pavel Nedvěd|Tomáš Rosický|Petr Čech|Karel Poborský
Ve kterém sportu vyhrával Emil Zátopek?|Běh|Plavání|Cyklistika|Veslování
Ve kterém sportu vyhrávala Věra Čáslavská?|Gymnastika|Tenis|Plavání|Krasobruslení
V čem kromě snowboardu vyhrála Ester Ledecká olympiádu?|Alpské lyžování|Biatlon|Běh na lyžích|Rychlobruslení
Kolik je olympijských kruhů?|5|4|6|7
Ve kterém městě byly první novodobé olympijské hry?|Athény|Paříž|Londýn|Řím
Na čem se hraje Wimbledon?|Na trávě|Na antuce|Na betonu|Na koberci
Který grandslam se hraje na antuce?|Roland Garros|Wimbledon|US Open|Australian Open
Kolik kilometrů má maraton?|42,195|40|45,5|21,1
Kolik polí má šachovnice?|64|100|81|49
Kolik figurek má na začátku šachů každý hráč?|16|8|12|20
Která šachová figurka smí přeskakovat ostatní?|Jezdec|Věž|Střelec|Dáma
Kolik dají dohromady protější strany kostky?|7|6|8|5
Která barva patří do mariášových karet?|Žaludy|Piky|Káry|Kříže
Ve které hře tě honí Creeper?|Minecraft|Fortnite|Among Us|Tetris
Čím se živí Super Mario?|Je instalatér|Je kuchař|Je pekař|Je policista
Jak se jmenuje bratr Maria?|Luigi|Wario|Toad|Yoshi
Která firma vymyslela Maria?|Nintendo|Sega|Sony|Atari
Jakou barvu má Pac-Man?|Žlutou|Modrou|Červenou|Zelenou
Jakého typu je pokémon Pikachu?|Elektrický|Ohnivý|Vodní|Travní
Ve které zemi vznikl Tetris?|Sovětský svaz|Japonsko|USA|Velká Británie
Kde se odehrává Kingdom Come: Deliverance?|V Čechách|V Polsku|V Německu|Ve Francii
Jak se jmenuje Zaklínač z Rivie?|Geralt|Aragorn|Kratos|Ezio
Co znamená zkratka GTA?|Grand Theft Auto|Great Turbo Action|Global Team Arena|Game Time Attack
Ze které země pochází sushi?|Japonsko|Čína|Thajsko|Korea
Ze které země pochází pizza?|Itálie|Řecko|USA|Španělsko
Ze které země pochází tacos?|Mexiko|Brazílie|Španělsko|Kuba
Z čeho se dělá hummus?|Z cizrny|Z čočky|Z fazolí|Z hrachu
Z čeho se dělá guacamole?|Z avokáda|Z okurky|Z paprik|Z kiwi
Z čeho se dělá tofu?|Ze sóji|Z mléka|Z rýže|Z kukuřice
Ze které květiny je šafrán?|Z krokusu|Z růže|Ze slunečnice|Z tulipánu
Ze které země je LEGO?|Dánsko|Švédsko|Německo|USA
Ze které země je IKEA?|Švédsko|Finsko|Norsko|Německo
Jaké zvíře má ve znaku Ferrari?|Koně|Býka|Lva|Hada
Jaké zvíře má ve znaku Lamborghini?|Býka|Koně|Lva|Jaguára
Jaké zvíře má ve znaku Peugeot?|Lva|Tygra|Koně|Orla
Ve kterém městě sídlí Škoda Auto?|Mladá Boleslav|Plzeň|Kopřivnice|Kolín
Ve kterém městě se vyrábí Tatra?|Kopřivnice|Mladá Boleslav|Ostrava|Brno
Ze které země je Toyota?|Japonsko|Jižní Korea|Čína|USA
Ve které ulici bydlí Sherlock Holmes?|Baker Street|Abbey Road|Wall Street|Downing Street
Kdo pomáhá Sherlocku Holmesovi?|Doktor Watson|Robin|Pátek|Moriarty
Kdo vymyslel detektiva Poirota?|Agatha Christie|A. C. Doyle|Dan Brown|Stephen King
Jaké číslo má James Bond?|007|001|707|009
Jak se jmenuje otec rodiny Simpsonových?|Homer|Bart|Ned|Moe
Kdo tvořil slavnou dvojici s Jiřím Voskovcem?|Jan Werich|Miroslav Horníček|Vlasta Burian|Jiří Šlitr
Kdo psal hry o Járovi Cimrmanovi s Ladislavem Smoljakem?|Zdeněk Svěrák|Jiří Suchý|Jan Werich|Miloslav Šimek
Která pohádková postava ztratila střevíček?|Popelka|Šípková Růženka|Sněhurka|Karkulka
Kolik trpaslíků má Sněhurka?|7|6|8|12
Kdo založil divadlo Semafor s Jiřím Šlitrem?|Jiří Suchý|Jan Werich|Karel Gott|Karel Kryl
`;
    var MESTA = [
      "Německa:Berlín,Francie:Paříž,Španělska:Madrid,Portugalska:Lisabon,Itálie:Řím,Belgie:Brusel,Rakouska:Vídeň,Irska:Dublin,Nizozemska:Amsterdam",
      "Polska:Varšava,Maďarska:Budapešť,Rumunska:Bukurešť,Bulharska:Sofie,Srbska:Bělehrad,Chorvatska:Záhřeb,Slovinska:Lublaň,Ukrajiny:Kyjev,Řecka:Athény,Albánie:Tirana",
      "Norska:Oslo,Švédska:Stockholm,Finska:Helsinky,Dánska:Kodaň,Islandu:Reykjavík,Estonska:Tallinn,Lotyšska:Riga,Litvy:Vilnius",
      "Japonska:Tokio,Číny:Peking,Indie:Nové Dillí,Thajska:Bangkok,Vietnamu:Hanoj,Jižní Koreje:Soul,Mongolska:Ulánbátar,Nepálu:Káthmándú,Filipín:Manila",
      "Egypta:Káhira,Maroka:Rabat,Keni:Nairobi,Etiopie:Addis Abeba,Iráku:Bagdád,Íránu:Teherán,Saúdské Arábie:Rijád,Libanonu:Bejrút",
      "Argentiny:Buenos Aires,Peru:Lima,Chile:Santiago,Kolumbie:Bogotá,Venezuely:Caracas,Kuby:Havana,Ekvádoru:Quito,Uruguaye:Montevideo"
    ].map((r) => r.split(",").map((x) => x.split(":")));
    var TEM = ["", "Svět", "Věda", "Zábava"];
    var BANK = [null, SVET, VEDA, ZABAVA].map((t, c) => t ? t.trim().split("\n").map((l) => {
      const p = l.split("|");
      return { c, t: p[0], o: p.slice(1) };
    }) : []);
    module2.exports = { BANK, MESTA, TEM };
  }
});

// srv/kviz.js
var require_kviz = __commonJS({
  "srv/kviz.js"(exports2, module2) {
    "use strict";
    var R = require_rules();
    var { G: G2, ORDER: ORDER2, shuffle } = R;
    var { BANK, MESTA, TEM } = require_otazky();
    var START = 3200;
    var ASK = 15e3;
    var SHOW = 3600;
    var LAST = 4200;
    var EXTRA = 5;
    var ALL = [];
    BANK.forEach((b) => b.forEach((q) => ALL.push(q)));
    var seen = [];
    var KEEP = 240;
    var hash = (t) => {
      let h = 5381;
      for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0;
      return h % 1000000007;
    };
    function city(r) {
      const L = MESTA[Math.floor(r() * MESTA.length)], i = Math.floor(r() * L.length), w = shuffle(L.map((x, k) => k).filter((k) => k !== i), r).slice(0, 3);
      return { c: 1, t: "Jaké je hlavní město " + L[i][0] + "?", o: [L[i][1]].concat(w.map((k) => L[k][1])) };
    }
    function draw(s, r) {
      let q = null, best = 1e9;
      for (let n = 0; n < 40; n++) {
        const c = s.l || 1 + Math.floor(r() * 3), x = c === 1 && r() < 0.14 ? city(r) : BANK[c][Math.floor(r() * BANK[c].length)], h2 = hash(x.t);
        if (s.used.indexOf(h2) >= 0) continue;
        const age = seen.lastIndexOf(h2);
        if (age < best) {
          best = age;
          q = x;
        }
        if (age < 0) break;
      }
      const h = hash(q.t);
      s.used.push(h);
      seen.push(h);
      if (seen.length > KEEP) seen.splice(0, seen.length - KEEP);
      const o = shuffle(q.o.map((t, i) => [t, i]), r);
      return { c: q.c, t: q.t, o: o.map((x) => x[0]), ok: o.findIndex((x) => x[1] === 0) };
    }
    function ask(s, r, now) {
      s.rn++;
      s.ph = "ask";
      s.q = draw(s, r);
      s.at = now + ASK;
      s.a = s.a.map(() => -1);
      s.bt = s.bt.map(() => 0);
      s.ord = [];
      s.pt = s.pt.map(() => 0);
      s.ev = [{ k: "q" }];
    }
    function reveal(s, now) {
      let f = -1;
      for (const p of s.ord) if (s.a[p] === s.q.ok) {
        if (f < 0) f = p;
        s.pt[p] = f === p ? 2 : 1;
        s.sc[p] += s.pt[p];
      }
      s.ph = "show";
      s.at = now + (s.rn >= s.R ? LAST : SHOW);
      s.ev = [{ k: "show", f }];
    }
    var top = (s) => {
      const m = Math.max.apply(null, s.sc), w = [];
      s.sc.forEach((x, i) => {
        if (x === m) w.push(i);
      });
      return w;
    };
    G2.kviz = {
      name: "Kvíz",
      min: 2,
      max: 4,
      tt: 0,
      rt: true,
      tick: 100,
      opts: [{ k: "l", name: "Téma", v: [[0, "Mix"], [1, TEM[1]], [2, TEM[2]], [3, TEM[3]]], d: 0 }, { k: "k", name: "Počet otázek", v: [[10, "10"], [15, "15"], [20, "20"]], d: 10 }],
      init(n, r, now, o) {
        const q = o && o.opt || {}, z = () => {
          const a = [];
          for (let i = 0; i < n; i++) a.push(0);
          return a;
        };
        return { n, t: -1, rn: 0, R: [10, 15, 20].indexOf(q.k) >= 0 ? q.k : 10, l: [0, 1, 2, 3].indexOf(q.l) >= 0 ? q.l : 0, ph: "go", at: (now || Date.now()) + START, q: null, a: z().map(() => -1), bt: z(), ord: [], pt: z(), sc: z(), used: [], ev: [], end: null };
      },
      moves() {
        return [{ a: 0 }, { a: 1 }, { a: 2 }, { a: 3 }];
      },
      mv(s, p, m, r, now) {
        now = now || Date.now();
        if (s.end || !(m.a === 0 || m.a === 1 || m.a === 2 || m.a === 3)) return false;
        if (s.ph !== "ask" || now > s.at || s.a[p] >= 0 || m.i !== void 0 && m.i !== s.rn) return "quiet";
        s.a[p] = m.a;
        s.ord.push(p);
        s.ev = [{ k: "ans", p }];
        if (s.ord.length >= s.n) reveal(s, now);
        return true;
      },
      /* cizí odpovědi a řešení jdou ven až po odhalení */
      view(s, p, now) {
        now = now || Date.now();
        const w = s.ph === "show", L = Math.max(0, s.at - now);
        return { n: s.n, t: -1, rn: s.rn, R: s.R, ph: s.ph, go: s.ph === "go" ? L : 0, ms: s.ph === "ask" ? L : 0, T: ASK, q: s.q ? { c: TEM[s.q.c], t: s.q.t, o: s.q.o } : null, my: s.a[p], d: s.a.map((x) => x >= 0 ? 1 : 0), a: w ? s.a : null, ok: w ? s.q.ok : -1, pt: w ? s.pt : null, sc: s.sc, ev: s.ev, end: s.end };
      },
      step(s, bots, r, now) {
        if (s.end) return false;
        if (s.ph === "go") {
          if (now < s.at) return false;
          ask(s, r, now);
          return true;
        }
        if (s.ph === "show") {
          if (now < s.at) return false;
          const w = top(s);
          if (s.rn >= s.R && (w.length === 1 || s.rn >= s.R + EXTRA)) {
            s.ev = [];
            s.end = { w: w.length === s.n ? [] : w, why: "Body " + s.sc.join(" : ") };
            return true;
          }
          ask(s, r, now);
          return true;
        }
        if (now >= s.at) {
          reveal(s, now);
          return true;
        }
        let ch = false;
        for (let p = 0; p < s.n && s.ph === "ask"; p++) {
          const l = bots[p];
          if (!l || s.a[p] >= 0) continue;
          if (!s.bt[p]) {
            s.bt[p] = now + s.q.t.length * 22 + [0, 3400, 2300, 1600][l] + r() * [0, 5200, 4200, 2600][l];
            continue;
          }
          if (now < s.bt[p]) continue;
          const ok = r() < [0, 0.52, 0.66, 0.8][l];
          if (this.mv(s, p, { a: ok ? s.q.ok : (s.q.ok + 1 + Math.floor(r() * 3)) % 4 }, r, now) === true) ch = true;
        }
        return ch;
      }
    };
    if (ORDER2.indexOf("kviz") < 0) ORDER2.splice(2, 0, "kviz");
    module2.exports = { BANK, ALL, getSeen: () => seen, setSeen: (a) => {
      if (Array.isArray(a)) seen = a.filter((x) => typeof x === "number").slice(-KEEP);
    } };
  }
});

// srv/room.js
var require_room = __commonJS({
  "srv/room.js"(exports2, module2) {
    "use strict";
    var { G: G2 } = require_rules();
    require_bomba();
    require_obesenec();
    require_zatarasy();
    require_kviz();
    var safe = (f) => () => {
      try {
        f();
      } catch (e) {
        console.error("[partie]", e);
      }
    };
    var BOTN = ["Bedřich", "Květa", "Lojza", "Božena", "Vendelín", "Milada", "Horác", "Ludmila", "Ctibor", "Zdislava", "Otík", "Rozárka"];
    var Room2 = class {
      /* o: {code,game,pub,auto,timed,botMs,send(member,msg),empty(),max} */
      constructor(o) {
        Object.assign(this, { code: "", game: "sachy", pub: false, auto: false, timed: true, botMs: 25, max: 4, rnd: Math.random }, o);
        this.mem = [];
        this.st = "wait";
        this.s = null;
        this.order = [];
        this.round = 0;
        this.tm = null;
        this.iv = null;
        this.am = null;
        this.autoAt = 0;
        this.dl = 0;
        this.opt = this.opt || {};
      }
      get g() {
        return G2[this.game];
      }
      cap() {
        return Math.min(this.max, this.g.max);
      }
      humans() {
        return this.mem.filter((m) => !m.bot);
      }
      host() {
        return this.humans()[0];
      }
      info(m) {
        return {
          t: "room",
          code: this.code,
          g: this.game,
          pub: this.pub,
          auto: this.autoAt ? Math.max(0, this.autoAt - Date.now()) : 0,
          q: this.auto,
          st: this.st,
          o: this.opts(),
          me: this.mem.indexOf(m),
          host: this.mem.indexOf(this.host()),
          mem: this.mem.map((x) => ({ n: x.name, a: x.av, b: x.bot || 0, on: x.on !== false, w: x.wins || 0, r: !!x.again }))
        };
      }
      /* nastavení hry (zatím má jen Bomba): jen hodnoty, které hra nabízí */
      opts() {
        const o = {};
        for (const d of this.g.opts || []) {
          const v = (this.opt[this.game] || {})[d.k];
          o[d.k] = d.v.some((x) => x[0] === v) ? v : d.d;
        }
        return o;
      }
      tell() {
        for (const m of this.humans()) this.send(m, this.info(m));
      }
      all(msg) {
        for (const m of this.humans()) this.send(m, msg);
      }
      join(m) {
        if (this.st === "play") return "Hra už běží.";
        if (this.mem.length >= this.cap()) return "Stůl je plný.";
        m.on = true;
        m.wins = 0;
        m.again = false;
        m.idle = 0;
        this.mem.push(m);
        this.checkAuto();
        this.tell();
        return null;
      }
      addBot(lvl) {
        if (this.st === "play" || this.mem.length >= this.cap()) return;
        const ua = this.mem.map((m) => m.av), fa = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((a) => ua.indexOf(a) < 0), used = this.mem.map((m) => m.name), f = BOTN.filter((n) => used.indexOf(n) < 0);
        this.mem.push({ name: f[Math.floor(this.rnd() * f.length)], av: fa[Math.floor(this.rnd() * fa.length)], bot: lvl || 2, on: true, wins: 0, again: true });
        this.checkAuto();
        this.tell();
      }
      checkAuto() {
        if (!this.auto || this.st !== "wait") return;
        clearTimeout(this.am);
        const n = this.mem.length;
        if (n < this.g.min) {
          this.autoAt = 0;
          return;
        }
        const d = n >= this.cap() ? 1500 : 12e3;
        this.autoAt = Date.now() + d;
        this.am = setTimeout(safe(() => {
          this.autoAt = 0;
          if (this.st === "wait") this.start();
        }), d);
      }
      leave(m) {
        const i = this.mem.indexOf(m);
        if (i < 0) return;
        clearTimeout(m.gone);
        const seat = this.order.indexOf(m);
        this.mem.splice(i, 1);
        if (!this.humans().length) {
          this.stop();
          this.mem = [];
          if (this.empty) this.empty();
          return;
        }
        if (this.st === "play" && seat >= 0) this.quit(seat, m.name);
        if (this.st !== "play") {
          this.checkAuto();
          if (this.st === "end") this.checkAgain();
        }
        this.tell();
      }
      stop() {
        clearTimeout(this.tm);
        clearInterval(this.iv);
        clearTimeout(this.am);
        for (const m of this.mem) clearTimeout(m.gone);
        this.tm = this.iv = this.am = null;
        this.autoAt = 0;
      }
      drop(m) {
        m.on = false;
        clearTimeout(m.gone);
        m.gone = setTimeout(safe(() => this.leave(m)), this.st === "play" ? 6e4 : 25e3);
        this.tell();
      }
      back(m) {
        m.on = true;
        clearTimeout(m.gone);
        this.tell();
        this.sync(m);
      }
      sync(m) {
        if (this.s && this.st !== "wait") {
          this.send(m, this.startMsg(m));
          this.one(m);
        }
      }
      start() {
        const g = this.g;
        if (this.mem.length < g.min || this.st === "play") return false;
        clearTimeout(this.am);
        this.autoAt = 0;
        clearTimeout(this.tm);
        clearInterval(this.iv);
        const k = this.round % this.mem.length;
        this.round++;
        this.order = this.mem.slice(k).concat(this.mem.slice(0, k));
        for (const m of this.mem) {
          m.again = !!m.bot;
          m.idle = 0;
        }
        this.lv = this.order.map((m) => m.bot || 0);
        this.s = g.init(this.order.length, this.rnd, Date.now(), { opt: this.opts(), lv: this.lv, hot: !!this.hot });
        this.st = "play";
        this.mv = 0;
        this.over = false;
        this.tell();
        for (const m of this.humans()) this.send(m, this.startMsg(m));
        this.push();
        if (g.rt) this.iv = setInterval(safe(() => {
          if (g.step(this.s, this.lv, this.rnd, Date.now())) this.push();
        }), g.poll || g.tick);
        return true;
      }
      startMsg(m) {
        return { t: "start", g: this.game, me: this.order.indexOf(m), tt: this.timed ? this.g.tt : 0, pl: this.order.map((x) => ({ n: x.name, a: x.av, b: x.bot || 0 })) };
      }
      one(m) {
        const p = this.order.indexOf(m);
        if (p < 0) return;
        this.send(m, { t: "st", p, k: this.mv, s: this.g.view ? this.g.view(this.s, p, Date.now()) : this.s, tl: this.dl ? Math.max(0, this.dl - Date.now()) : 0 });
      }
      push() {
        this.mv++;
        const g = this.g, s = this.s;
        clearTimeout(this.tm);
        this.dl = 0;
        if (!s.end && !g.rt) {
          const wait = g.wait ? g.wait(s) : 500, bots = [];
          if (s.t < 0) this.lv.forEach((l, p) => {
            if (l && !s.rdy[p]) bots.push(p);
          });
          else if (this.lv[s.t]) bots.push(s.t);
          if (bots.length) this.tm = setTimeout(safe(() => this.botGo(bots[0])), s.t < 0 ? 300 : wait + 250 + this.rnd() * 450);
          else if (this.timed && g.tt) {
            const d = g.tt * 1e3 + wait;
            this.dl = Date.now() + d;
            this.tm = setTimeout(safe(() => this.late()), d + 400);
          }
        }
        for (const m of this.humans()) this.one(m);
        if (s.end && !this.over) this.finish();
      }
      botGo(p) {
        const s = this.s;
        if (!s || s.end) return;
        const m = this.g.bot(s, p, this.lv[p] || 1, this.rnd, this.botMs);
        if (m && this.g.mv(s, p, m, this.rnd, Date.now())) this.push();
      }
      late() {
        const s = this.s;
        if (!s || s.end) return;
        const ps = s.t < 0 ? s.rdy.map((r, i) => r ? -1 : i).filter((i) => i >= 0) : [s.t];
        for (const p2 of ps) {
          const m2 = this.order[p2];
          if (m2 && !m2.bot) {
            m2.idle++;
            if (m2.idle >= 3) {
              this.send(m2, { t: "out", why: "Třikrát ti vypršel čas, stůl tě pustil ke dveřím." });
              if (this.kicked) this.kicked(m2);
              this.leave(m2);
              return;
            }
          }
        }
        const p = ps[0], m = this.g.bot(s, p, 1, this.rnd, this.botMs);
        this.all({ t: "late", p });
        if (m && this.g.mv(s, p, m, this.rnd, Date.now())) this.push();
      }
      move(m, x, k) {
        if (this.st !== "play" || !this.s || this.s.end || !x || typeof x !== "object") return;
        const p = this.order.indexOf(m);
        if (p < 0) return;
        const r = this.g.mv(this.s, p, x, this.rnd, Date.now());
        if (r && r.err) return this.send(m, { t: "bad", msg: r.err });
        if (r) {
          m.idle = 0;
          if (r !== "quiet") this.push();
        } else this.one(m);
      }
      quit(p, name) {
        const s = this.s;
        if (!s || s.end) return;
        const left = this.order.filter((m, i) => i !== p && !this.lv[i] && !m.quit);
        if (s.n === 2) {
          s.end = { w: [1 - p], why: name + " to vzdal" };
          s.ev = [];
          this.push();
          return;
        }
        const o = this.order[p];
        this.order[p] = { name: o.name, av: o.av, bot: 2, on: true, quit: true };
        this.lv[p] = 2;
        this.all({ t: "bot", p });
        if (!this.g.rt && (s.t === p || s.t < 0)) this.push();
        if (!left.length) this.stop();
      }
      finish() {
        this.over = true;
        clearInterval(this.iv);
        this.iv = null;
        clearTimeout(this.tm);
        this.st = "end";
        this.dl = 0;
        for (const p of this.s.end.w) this.order[p].wins = (this.order[p].wins || 0) + 1;
        this.tell();
      }
      checkAgain() {
        const h = this.humans();
        if (this.st === "end" && this.mem.length >= this.g.min && h.length && h.every((m) => m.again)) {
          this.st = "wait";
          this.start();
        }
      }
      act(m, x) {
        const H = m === this.host();
        switch (x.t) {
          case "mv":
            return this.move(m, x.m);
          case "start":
            if (H && this.st === "wait") this.start();
            return;
          case "addbot":
            if (H) this.addBot([1, 2, 3].indexOf(x.l) >= 0 ? x.l : 2);
            return;
          case "kick": {
            const k = this.mem[x.i];
            if (H && k && k !== m && this.st !== "play") {
              if (!k.bot) {
                this.send(k, { t: "out", why: "Hostitel tě odebral od stolu." });
                if (this.kicked) this.kicked(k);
              }
              this.leave(k);
            }
            return;
          }
          case "game":
            if (H && this.st !== "play" && Object.prototype.hasOwnProperty.call(G2, x.g) && this.mem.length <= Math.min(this.max, G2[x.g].max)) {
              this.game = x.g;
              this.st = "wait";
              this.s = null;
              this.auto = false;
              this.autoAt = 0;
              clearTimeout(this.am);
              for (const q of this.mem) q.again = !!q.bot;
              this.tell();
            }
            return;
          case "opt":
            if (H && this.st !== "play" && this.g.opts && typeof x.k === "string" && this.g.opts.some((d) => d.k === x.k && d.v.some((v) => v[0] === x.v))) {
              (this.opt[this.game] = this.opt[this.game] || {})[x.k] = x.v;
              this.tell();
            }
            return;
          case "lobby":
            if (H && this.st === "end") {
              this.st = "wait";
              this.auto = false;
              this.tell();
            }
            return;
          case "again":
            if (this.st === "end") {
              m.again = true;
              if (this.mem.length < this.g.min) {
                this.st = "wait";
                this.checkAuto();
                this.tell();
              } else {
                this.tell();
                this.checkAgain();
              }
            }
            return;
          case "resign": {
            const p = this.order.indexOf(m);
            if (this.st === "play" && p >= 0 && this.s.n === 2) this.quit(p, m.name);
            return;
          }
          case "em": {
            const n = Date.now();
            if (n - (m.emAt || 0) < 900 || !(x.k >= 0 && x.k < 12)) return;
            m.emAt = n;
            this.all({ t: "em", i: this.mem.indexOf(m), p: this.order.indexOf(m), k: x.k | 0 });
            return;
          }
        }
      }
    };
    module2.exports = { Room: Room2, BOTN };
  }
});

// srv/partie.js
var { G, ORDER } = require_rules();
var slovnik = require_slovnik();
var { Room } = require_room();
var VERZE = "2.5";
var MIN = 1;
var rooms = /* @__PURE__ */ new Map();
var users = /* @__PURE__ */ new Map();
var LET = "BCDFGHJKLMNPRSTVXZ";
var MAXR = 250;
var MAXU = 500;
var send = (m, o) => {
  const w = m && m.ws;
  if (w && w.readyState === 1 && w.bufferedAmount < 262144) w.send(JSON.stringify(o));
};
var code = () => {
  for (; ; ) {
    let c = "";
    for (let i = 0; i < 4; i++) c += LET[Math.floor(Math.random() * LET.length)];
    if (!rooms.has(c)) return c;
  }
};
var cleanName = (n) => {
  n = String(n || "").replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202f\u2060-\u206f<>]/g, "").replace(/\s+/g, " ").trim();
  return Array.from(n).slice(0, 14).join("") || "Hráč";
};
var NEW = { bomba: 5, obesenec: 7, zatarasy: 6, kviz: 17 };
var since = (g, o) => Math.max(NEW[g] || 0, g === "piskvorky" && o && o.w && o.w !== 5 ? 8 : 0);
var knows = (u, g, o) => !since(g, o) || u.c >= since(g, o);
var OLD = "Tuhle hru umí až novější verze. Aktualizuj Partii v nastavení.";
var SLOVA = process.env.PARTIE_SLOVA || "https://raw.githubusercontent.com/matykakh/sklarna-aktualizace/main/partie/slova-1.bin";
var sT = null;
var getSlova = async () => {
  if (slovnik.ready()) return;
  try {
    const r = await fetch(SLOVA, { signal: AbortSignal.timeout(3e4) });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const b = new Uint8Array(await r.arrayBuffer());
    if (b.length < 1e5) throw new Error("krátký");
    slovnik.load(b);
  } catch (e) {
    console.error("[partie] slovník:", e.message);
    sT = setTimeout(getSlova, 6e4);
    sT.unref();
  }
};
getSlova();
var okGame = (g) => typeof g === "string" && Object.prototype.hasOwnProperty.call(G, g);
var clean = (g, o) => {
  const r = {};
  for (const d of G[g].opts || []) {
    const v = o && typeof o === "object" ? o[d.k] : void 0;
    if (d.v.some((x) => x[0] === v)) r[d.k] = v;
  }
  return r;
};
var same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
var full = (g, o) => {
  const r = clean(g, o);
  for (const d of G[g].opts || []) if (r[d.k] === void 0) r[d.k] = d.d;
  return r;
};
function mkRoom(game, pub, auto, opt) {
  const c = code(), r = new Room({ code: c, game, opt: { [game]: clean(game, opt) }, pub, auto, timed: true, botMs: 25, send, empty: () => rooms.delete(c), kicked: (m) => {
    m.room = null;
  } });
  rooms.set(c, r);
  return r;
}
function lob(u0) {
  const w = {};
  let on = 0;
  for (const u of users.values()) if (u.ws) on++;
  const list = [];
  for (const r of rooms.values()) if (knows(u0, r.game, r.opts()) && r.pub && r.st === "wait" && r.humans().length && r.mem.length < r.cap()) {
    w[r.game] = (w[r.game] || 0) + 1;
    if (list.length < 30) list.push({ c: r.code, g: r.game, n: r.mem.length, m: r.cap(), h: r.host().name, a: r.host().av, v: r.g.first ? r.g.opts[0].v.filter((x) => x[0] === r.opts()[r.g.opts[0].k])[0][1] : void 0 });
  }
  return { t: "lob", on, w, list };
}
var lt = setInterval(() => {
  try {
    for (const u of users.values()) if (!u.room && u.ws) {
      const o = lob(u), s = JSON.stringify(o);
      if (s !== u.lastL) {
        u.lastL = s;
        send(u, o);
      }
    }
  } catch (e) {
    console.error("[partie]", e);
  }
}, 2e3);
lt.unref();
function enter(u, r) {
  if (!knows(u, r.game, r.opts())) return send(u, { t: "err", msg: OLD });
  const e = r.join(u);
  if (e) return send(u, { t: "err", msg: e });
  u.room = r;
}
function leave(u) {
  const r = u.room;
  if (!r) return;
  u.room = null;
  r.leave(u);
  send(u, { t: "left" });
  send(u, lob(u));
}
function onMsg(ws, x) {
  if (x.t === "hi") {
    if (ws.u) return;
    if (typeof x.id !== "string" || !/^[A-Za-z0-9_-]{16,64}$/.test(x.id)) return ws.close(1008);
    let u2 = users.get(x.id);
    if (!u2) {
      if (users.size >= MAXU) {
        ws.send(JSON.stringify({ t: "err", msg: "Server je plný, zkus to za chvíli." }));
        return ws.close(1013);
      }
      u2 = { id: x.id, room: null };
      users.set(x.id, u2);
    }
    if (u2.ws && u2.ws !== ws) {
      const o = u2.ws;
      o.u = null;
      try {
        o.send(JSON.stringify({ t: "dup" }));
        o.close();
      } catch (e) {
      }
    }
    clearTimeout(u2.bye);
    u2.ws = ws;
    ws.u = u2;
    u2.name = cleanName(x.name);
    u2.av = Number.isInteger(x.av) && x.av >= 0 && x.av < 12 ? x.av : 0;
    u2.c = Number.isInteger(x.c) ? x.c : 0;
    send(u2, { t: "hi", v: 1, min: MIN, g: ORDER });
    send(u2, lob(u2));
    if (u2.room) u2.room.back(u2);
    return;
  }
  const u = ws.u;
  if (!u) return;
  switch (x.t) {
    case "ping":
      return send(u, { t: "pong" });
    case "me":
      u.name = cleanName(x.name);
      if (Number.isInteger(x.av) && x.av >= 0 && x.av < 12) u.av = x.av;
      if (u.room) u.room.tell();
      return;
    case "create":
      if (!okGame(x.g)) return;
      if (!knows(u, x.g)) return send(u, { t: "err", msg: OLD });
      leaveQ(u);
      if (rooms.size >= MAXR) return send(u, { t: "err", msg: "Všechny stoly jsou obsazené." });
      return enter(u, mkRoom(x.g, !!x.pub, false, x.o));
    case "quick": {
      if (!okGame(x.g)) return;
      if (!knows(u, x.g)) return send(u, { t: "err", msg: OLD });
      leaveQ(u);
      let b = null;
      for (const r of rooms.values()) if (r.pub && r.game === x.g && (!G[x.g].first || same(r.opts(), full(x.g, x.o))) && r.st === "wait" && r.mem.length < r.cap() && r.humans().some((m) => m.on)) {
        if (!b || r.mem.length > b.mem.length) b = r;
      }
      if (!b) {
        if (rooms.size >= MAXR) return send(u, { t: "err", msg: "Všechny stoly jsou obsazené." });
        b = mkRoom(x.g, true, true, x.o);
      }
      return enter(u, b);
    }
    case "join": {
      const r = rooms.get(String(x.code || "").toUpperCase().slice(0, 4));
      if (!r) return send(u, { t: "err", msg: "Stůl s tímhle kódem není." });
      if (u.room === r) return r.back(u);
      leaveQ(u);
      return enter(u, r);
    }
    case "leave":
      return leave(u);
    case "game":
      if (u.room && okGame(x.g)) {
        const o = u.room.humans().filter((m) => !knows(m, x.g, full(x.g, u.room.opt[x.g])))[0];
        if (o) return send(u, { t: "err", msg: o === u ? OLD : o.name + " má starší verzi hry a tuhle neumí." });
        u.room.act(u, x);
      }
      return;
    case "opt":
      if (u.room && typeof x.k === "string") {
        const o = u.room.humans().filter((m) => !knows(m, u.room.game, { [x.k]: x.v }))[0];
        if (o) {
          send(u, { t: "err", msg: o.name + " má starší verzi hry a tuhle velikost neumí." });
          return u.room.tell();
        }
        u.room.act(u, x);
      }
      return;
    default:
      if (u.room) u.room.act(u, x);
  }
}
var leaveQ = (u) => {
  const r = u.room;
  if (r) {
    u.room = null;
    r.leave(u);
  }
};
function handleConnection(ws) {
  ws.pAlive = true;
  ws.bk = +process.env.PARTIE_TEST || 40;
  ws.bt = Date.now();
  const t = setTimeout(() => {
    if (!ws.u) ws.close();
  }, 15e3);
  ws.on("pong", () => {
    ws.pAlive = true;
  });
  ws.on("message", (d, bin) => {
    if (bin || d.length > 2048) return;
    const n = Date.now();
    ws.bk = Math.min(+process.env.PARTIE_TEST || 40, ws.bk + (n - ws.bt) / 1e3 * 20);
    ws.bt = n;
    if (ws.bk < 1) return;
    ws.bk--;
    ws.pAlive = true;
    let x;
    try {
      x = JSON.parse(d.toString());
    } catch (e) {
      return;
    }
    if (!x || typeof x !== "object" || typeof x.t !== "string") return;
    try {
      onMsg(ws, x);
    } catch (e) {
      console.error("Partie:", e);
    }
  });
  ws.on("close", () => {
    clearTimeout(t);
    all.delete(ws);
    const u = ws.u;
    if (!u || u.ws !== ws) return;
    u.ws = null;
    if (dead) return;
    if (u.room) u.room.drop(u);
    u.bye = setTimeout(function chk() {
      if (u.ws) return;
      if (u.room) {
        u.bye = setTimeout(chk, 3e4);
        return;
      }
      users.delete(u.id);
    }, 3e4);
  });
  ws.on("error", () => {
  });
  all.add(ws);
}
var all = /* @__PURE__ */ new Set();
var hb = setInterval(() => {
  for (const w of all) {
    if (!w.pAlive) {
      w.terminate();
      continue;
    }
    w.pAlive = false;
    try {
      w.ping();
    } catch (e) {
    }
  }
}, 25e3);
hb.unref();
var wss = null;
function upgrade(req, socket, head) {
  if (!wss) {
    wss = new (require("ws")).WebSocketServer({ noServer: true, maxPayload: 2048 });
    wss.on("connection", handleConnection);
  }
  wss.handleUpgrade(req, socket, head, (ws) => wss.emit("connection", ws, req));
}
var status = () => {
  let on = 0;
  for (const u of users.values()) if (u.ws) on++;
  return { ok: true, hra: "Partie", verze: VERZE, online: on, stolu: rooms.size };
};
var busy = () => {
  for (const r of rooms.values()) if (r.st === "play" && r.humans().some((m) => m.on)) return true;
  return false;
};
var dead = false;
function stop() {
  dead = true;
  clearTimeout(sT);
  clearInterval(lt);
  clearInterval(hb);
  for (const r of rooms.values()) r.stop();
  rooms.clear();
  for (const u of users.values()) {
    clearTimeout(u.bye);
    u.room = null;
  }
  for (const w of all) {
    try {
      w.close(1012);
    } catch (e) {
    }
  }
}
module.exports = { handleConnection, rooms, users, upgrade, status, busy, stop, VERZE };

/* konec partie */
