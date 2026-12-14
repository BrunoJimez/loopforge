typeof BigInt > "u" && (BigInt = function(e) {
  if (isNaN(e)) throw new Error("");
  return e;
});
const he = BigInt(0), Ce = BigInt(1), hs = BigInt(2), Lu = BigInt(5), Bt = BigInt(10), VC = 2e3, $ = {
  s: Ce,
  n: he,
  d: Ce
};
function Fn(e, t) {
  try {
    e = BigInt(e);
  } catch {
    throw Xn();
  }
  return e * t;
}
function tn(e) {
  return typeof e == "bigint" ? e : Math.floor(e);
}
function et(e, t) {
  if (t === he)
    throw mo();
  const n = Object.create(Ue.prototype);
  n.s = e < he ? -Ce : Ce, e = e < he ? -e : e;
  const r = tr(e, t);
  return n.n = e / r, n.d = t / r, n;
}
function vr(e) {
  const t = {};
  let n = e, r = hs, s = Lu - Ce;
  for (; s <= n; ) {
    for (; n % r === he; )
      n /= r, t[r] = (t[r] || he) + Ce;
    s += Ce + hs * r++;
  }
  return n !== e ? n > 1 && (t[n] = (t[n] || he) + Ce) : t[e] = (t[e] || he) + Ce, t;
}
const dt = function(e, t) {
  let n = he, r = Ce, s = Ce;
  if (e != null) if (t !== void 0) {
    if (typeof e == "bigint")
      n = e;
    else {
      if (isNaN(e))
        throw Xn();
      if (e % 1 !== 0)
        throw pc();
      n = BigInt(e);
    }
    if (typeof t == "bigint")
      r = t;
    else {
      if (isNaN(t))
        throw Xn();
      if (t % 1 !== 0)
        throw pc();
      r = BigInt(t);
    }
    s = n * r;
  } else if (typeof e == "object") {
    if ("d" in e && "n" in e)
      n = BigInt(e.n), r = BigInt(e.d), "s" in e && (n *= BigInt(e.s));
    else if (0 in e)
      n = BigInt(e[0]), 1 in e && (r = BigInt(e[1]));
    else if (typeof e == "bigint")
      n = e;
    else
      throw Xn();
    s = n * r;
  } else if (typeof e == "number") {
    if (isNaN(e))
      throw Xn();
    if (e < 0 && (s = -Ce, e = -e), e % 1 === 0)
      n = BigInt(e);
    else if (e > 0) {
      let i = 1, u = 0, o = 1, a = 1, c = 1, l = 1e7;
      for (e >= 1 && (i = 10 ** Math.floor(1 + Math.log10(e)), e /= i); o <= l && c <= l; ) {
        let p = (u + a) / (o + c);
        if (e === p) {
          o + c <= l ? (n = u + a, r = o + c) : c > o ? (n = a, r = c) : (n = u, r = o);
          break;
        } else
          e > p ? (u += a, o += c) : (a += u, c += o), o > l ? (n = a, r = c) : (n = u, r = o);
      }
      n = BigInt(n) * BigInt(i), r = BigInt(r);
    }
  } else if (typeof e == "string") {
    let i = 0, u = he, o = he, a = he, c = Ce, l = Ce, p = e.replace(/_/g, "").match(/\d+|./g);
    if (p === null)
      throw Xn();
    if (p[i] === "-" ? (s = -Ce, i++) : p[i] === "+" && i++, p.length === i + 1 ? o = Fn(p[i++], s) : p[i + 1] === "." || p[i] === "." ? (p[i] !== "." && (u = Fn(p[i++], s)), i++, (i + 1 === p.length || p[i + 1] === "(" && p[i + 3] === ")" || p[i + 1] === "'" && p[i + 3] === "'") && (o = Fn(p[i], s), c = Bt ** BigInt(p[i].length), i++), (p[i] === "(" && p[i + 2] === ")" || p[i] === "'" && p[i + 2] === "'") && (a = Fn(p[i + 1], s), l = Bt ** BigInt(p[i + 1].length) - Ce, i += 3)) : p[i + 1] === "/" || p[i + 1] === ":" ? (o = Fn(p[i], s), c = Fn(p[i + 2], Ce), i += 3) : p[i + 3] === "/" && p[i + 1] === " " && (u = Fn(p[i], s), o = Fn(p[i + 2], s), c = Fn(p[i + 4], Ce), i += 5), p.length <= i)
      r = c * l, s = /* void */
      n = a + r * u + l * o;
    else
      throw Xn();
  } else if (typeof e == "bigint")
    n = e, s = e, r = Ce;
  else
    throw Xn();
  if (r === he)
    throw mo();
  $.s = s < he ? -Ce : Ce, $.n = n < he ? -n : n, $.d = r < he ? -r : r;
};
function TC(e, t, n) {
  let r = Ce;
  for (; t > he; e = e * e % n, t >>= Ce)
    t & Ce && (r = r * e % n);
  return r;
}
function LC(e, t) {
  for (; t % hs === he; t /= hs)
    ;
  for (; t % Lu === he; t /= Lu)
    ;
  if (t === Ce)
    return he;
  let n = Bt % t, r = 1;
  for (; n !== Ce; r++)
    if (n = n * Bt % t, r > VC)
      return he;
  return BigInt(r);
}
function NC(e, t, n) {
  let r = Ce, s = TC(Bt, n, t);
  for (let i = 0; i < 300; i++) {
    if (r === s)
      return BigInt(i);
    r = r * Bt % t, s = s * Bt % t;
  }
  return 0;
}
function tr(e, t) {
  if (!e)
    return t;
  if (!t)
    return e;
  for (; ; ) {
    if (e %= t, !e)
      return t;
    if (t %= e, !t)
      return e;
  }
}
function Ue(e, t) {
  if (dt(e, t), this instanceof Ue)
    e = tr($.d, $.n), this.s = $.s, this.n = $.n / e, this.d = $.d / e;
  else
    return et($.s * $.n, $.d);
}
var mo = function() {
  return new Error("Division by Zero");
}, Xn = function() {
  return new Error("Invalid argument");
}, pc = function() {
  return new Error("Parameters must be integer");
};
Ue.prototype = {
  s: Ce,
  n: he,
  d: Ce,
  /**
   * Calculates the absolute value
   *
   * Ex: new Fraction(-4).abs() => 4
   **/
  abs: function() {
    return et(this.n, this.d);
  },
  /**
   * Inverts the sign of the current fraction
   *
   * Ex: new Fraction(-4).neg() => 4
   **/
  neg: function() {
    return et(-this.s * this.n, this.d);
  },
  /**
   * Adds two rational numbers
   *
   * Ex: new Fraction({n: 2, d: 3}).add("14.9") => 467 / 30
   **/
  add: function(e, t) {
    return dt(e, t), et(
      this.s * this.n * $.d + $.s * this.d * $.n,
      this.d * $.d
    );
  },
  /**
   * Subtracts two rational numbers
   *
   * Ex: new Fraction({n: 2, d: 3}).add("14.9") => -427 / 30
   **/
  sub: function(e, t) {
    return dt(e, t), et(
      this.s * this.n * $.d - $.s * this.d * $.n,
      this.d * $.d
    );
  },
  /**
   * Multiplies two rational numbers
   *
   * Ex: new Fraction("-17.(345)").mul(3) => 5776 / 111
   **/
  mul: function(e, t) {
    return dt(e, t), et(
      this.s * $.s * this.n * $.n,
      this.d * $.d
    );
  },
  /**
   * Divides two rational numbers
   *
   * Ex: new Fraction("-17.(345)").inverse().div(3)
   **/
  div: function(e, t) {
    return dt(e, t), et(
      this.s * $.s * this.n * $.d,
      this.d * $.n
    );
  },
  /**
   * Clones the actual object
   *
   * Ex: new Fraction("-17.(345)").clone()
   **/
  clone: function() {
    return et(this.s * this.n, this.d);
  },
  /**
   * Calculates the modulo of two rational numbers - a more precise fmod
   *
   * Ex: new Fraction('4.(3)').mod([7, 8]) => (13/3) % (7/8) = (5/6)
   * Ex: new Fraction(20, 10).mod().equals(0) ? "is Integer"
   **/
  mod: function(e, t) {
    if (e === void 0)
      return et(this.s * this.n % this.d, Ce);
    if (dt(e, t), he === $.n * this.d)
      throw mo();
    return et(
      this.s * ($.d * this.n) % ($.n * this.d),
      $.d * this.d
    );
  },
  /**
   * Calculates the fractional gcd of two rational numbers
   *
   * Ex: new Fraction(5,8).gcd(3,7) => 1/56
   */
  gcd: function(e, t) {
    return dt(e, t), et(tr($.n, this.n) * tr($.d, this.d), $.d * this.d);
  },
  /**
   * Calculates the fractional lcm of two rational numbers
   *
   * Ex: new Fraction(5,8).lcm(3,7) => 15
   */
  lcm: function(e, t) {
    return dt(e, t), $.n === he && this.n === he ? et(he, Ce) : et($.n * this.n, tr($.n, this.n) * tr($.d, this.d));
  },
  /**
   * Gets the inverse of the fraction, means numerator and denominator are exchanged
   *
   * Ex: new Fraction([-3, 4]).inverse() => -4 / 3
   **/
  inverse: function() {
    return et(this.s * this.d, this.n);
  },
  /**
   * Calculates the fraction to some integer exponent
   *
   * Ex: new Fraction(-1,2).pow(-3) => -8
   */
  pow: function(e, t) {
    if (dt(e, t), $.d === Ce)
      return $.s < he ? et((this.s * this.d) ** $.n, this.n ** $.n) : et((this.s * this.n) ** $.n, this.d ** $.n);
    if (this.s < he) return null;
    let n = vr(this.n), r = vr(this.d), s = Ce, i = Ce;
    for (let u in n)
      if (u !== "1") {
        if (u === "0") {
          s = he;
          break;
        }
        if (n[u] *= $.n, n[u] % $.d === he)
          n[u] /= $.d;
        else return null;
        s *= BigInt(u) ** n[u];
      }
    for (let u in r)
      if (u !== "1") {
        if (r[u] *= $.n, r[u] % $.d === he)
          r[u] /= $.d;
        else return null;
        i *= BigInt(u) ** r[u];
      }
    return $.s < he ? et(i, s) : et(s, i);
  },
  /**
   * Calculates the logarithm of a fraction to a given rational base
   *
   * Ex: new Fraction(27, 8).log(9, 4) => 3/2
   */
  log: function(e, t) {
    if (dt(e, t), this.s <= he || $.s <= he) return null;
    const n = {}, r = vr($.n), s = vr($.d), i = vr(this.n), u = vr(this.d);
    for (const c in s)
      r[c] = (r[c] || he) - s[c];
    for (const c in u)
      i[c] = (i[c] || he) - u[c];
    for (const c in r)
      c !== "1" && (n[c] = !0);
    for (const c in i)
      c !== "1" && (n[c] = !0);
    let o = null, a = null;
    for (const c in n) {
      const l = r[c] || he, p = i[c] || he;
      if (l === he) {
        if (p !== he)
          return null;
        continue;
      }
      let d = p, g = l;
      const M = tr(d, g);
      if (d /= M, g /= M, o === null && a === null)
        o = d, a = g;
      else if (d * a !== o * g)
        return null;
    }
    return o !== null && a !== null ? et(o, a) : null;
  },
  /**
   * Check if two rational numbers are the same
   *
   * Ex: new Fraction(19.6).equals([98, 5]);
   **/
  equals: function(e, t) {
    return dt(e, t), this.s * this.n * $.d === $.s * $.n * this.d;
  },
  /**
   * Check if this rational number is less than another
   *
   * Ex: new Fraction(19.6).lt([98, 5]);
   **/
  lt: function(e, t) {
    return dt(e, t), this.s * this.n * $.d < $.s * $.n * this.d;
  },
  /**
   * Check if this rational number is less than or equal another
   *
   * Ex: new Fraction(19.6).lt([98, 5]);
   **/
  lte: function(e, t) {
    return dt(e, t), this.s * this.n * $.d <= $.s * $.n * this.d;
  },
  /**
   * Check if this rational number is greater than another
   *
   * Ex: new Fraction(19.6).lt([98, 5]);
   **/
  gt: function(e, t) {
    return dt(e, t), this.s * this.n * $.d > $.s * $.n * this.d;
  },
  /**
   * Check if this rational number is greater than or equal another
   *
   * Ex: new Fraction(19.6).lt([98, 5]);
   **/
  gte: function(e, t) {
    return dt(e, t), this.s * this.n * $.d >= $.s * $.n * this.d;
  },
  /**
   * Compare two rational numbers
   * < 0 iff this < that
   * > 0 iff this > that
   * = 0 iff this = that
   *
   * Ex: new Fraction(19.6).compare([98, 5]);
   **/
  compare: function(e, t) {
    dt(e, t);
    let n = this.s * this.n * $.d - $.s * $.n * this.d;
    return (he < n) - (n < he);
  },
  /**
   * Calculates the ceil of a rational number
   *
   * Ex: new Fraction('4.(3)').ceil() => (5 / 1)
   **/
  ceil: function(e) {
    return e = Bt ** BigInt(e || 0), et(
      tn(this.s * e * this.n / this.d) + (e * this.n % this.d > he && this.s >= he ? Ce : he),
      e
    );
  },
  /**
   * Calculates the floor of a rational number
   *
   * Ex: new Fraction('4.(3)').floor() => (4 / 1)
   **/
  floor: function(e) {
    return e = Bt ** BigInt(e || 0), et(
      tn(this.s * e * this.n / this.d) - (e * this.n % this.d > he && this.s < he ? Ce : he),
      e
    );
  },
  /**
   * Rounds a rational numbers
   *
   * Ex: new Fraction('4.(3)').round() => (4 / 1)
   **/
  round: function(e) {
    return e = Bt ** BigInt(e || 0), et(
      tn(this.s * e * this.n / this.d) + this.s * ((this.s >= he ? Ce : he) + hs * (e * this.n % this.d) > this.d ? Ce : he),
      e
    );
  },
  /**
    * Rounds a rational number to a multiple of another rational number
    *
    * Ex: new Fraction('0.9').roundTo("1/8") => 7 / 8
    **/
  roundTo: function(e, t) {
    dt(e, t);
    const n = this.n * $.d, r = this.d * $.n, s = n % r;
    let i = tn(n / r);
    return s + s >= r && i++, et(this.s * i * $.n, $.d);
  },
  /**
   * Check if two rational numbers are divisible
   *
   * Ex: new Fraction(19.6).divisible(1.5);
   */
  divisible: function(e, t) {
    return dt(e, t), !(!($.n * this.d) || this.n * $.d % ($.n * this.d));
  },
  /**
   * Returns a decimal representation of the fraction
   *
   * Ex: new Fraction("100.'91823'").valueOf() => 100.91823918239183
   **/
  valueOf: function() {
    return Number(this.s * this.n) / Number(this.d);
  },
  /**
   * Creates a string representation of a fraction with all digits
   *
   * Ex: new Fraction("100.'91823'").toString() => "100.(91823)"
   **/
  toString: function(e) {
    let t = this.n, n = this.d;
    e = e || 15;
    let r = LC(t, n), s = NC(t, n, r), i = this.s < he ? "-" : "";
    if (i += tn(t / n), t %= n, t *= Bt, t && (i += "."), r) {
      for (let u = s; u--; )
        i += tn(t / n), t %= n, t *= Bt;
      i += "(";
      for (let u = r; u--; )
        i += tn(t / n), t %= n, t *= Bt;
      i += ")";
    } else
      for (let u = e; t && u--; )
        i += tn(t / n), t %= n, t *= Bt;
    return i;
  },
  /**
   * Returns a string-fraction representation of a Fraction object
   *
   * Ex: new Fraction("1.'3'").toFraction() => "4 1/3"
   **/
  toFraction: function(e) {
    let t = this.n, n = this.d, r = this.s < he ? "-" : "";
    if (n === Ce)
      r += t;
    else {
      let s = tn(t / n);
      e && s > he && (r += s, r += " ", t %= n), r += t, r += "/", r += n;
    }
    return r;
  },
  /**
   * Returns a latex representation of a Fraction object
   *
   * Ex: new Fraction("1.'3'").toLatex() => "\frac{4}{3}"
   **/
  toLatex: function(e) {
    let t = this.n, n = this.d, r = this.s < he ? "-" : "";
    if (n === Ce)
      r += t;
    else {
      let s = tn(t / n);
      e && s > he && (r += s, t %= n), r += "\\frac{", r += t, r += "}{", r += n, r += "}";
    }
    return r;
  },
  /**
   * Returns an array of continued fraction elements
   *
   * Ex: new Fraction("7/8").toContinued() => [0,1,7]
   */
  toContinued: function() {
    let e = this.n, t = this.d, n = [];
    do {
      n.push(tn(e / t));
      let r = e % t;
      e = t, t = r;
    } while (e !== Ce);
    return n;
  },
  simplify: function(e) {
    const t = BigInt(1 / (e || 1e-3) | 0), n = this.abs(), r = n.toContinued();
    for (let s = 1; s < r.length; s++) {
      let i = et(r[s - 1], Ce);
      for (let o = s - 2; o >= 0; o--)
        i = i.inverse().add(r[o]);
      let u = i.sub(n);
      if (u.n * t < u.d)
        return i.mul(this.s);
    }
    return this;
  }
};
const go = "strudel.log";
let IC = 1e3, dc, mc;
function kr(e, t = "cyclist") {
  ct(`[${t}] error: ${e.message}`);
}
function ct(e, t, n = {}) {
  let r = performance.now();
  dc === e && r - mc < IC || (dc = e, mc = r, console.log(`%c${e}`, "background-color: black;color:white;border-radius:15px"), typeof document < "u" && typeof CustomEvent < "u" && document.dispatchEvent(
    new CustomEvent(go, {
      detail: {
        message: e,
        type: t,
        data: n
      }
    })
  ));
}
ct.key = go;
const ZC = (e) => /^[a-gA-G][#bsf]*[0-9]*$/.test(e), Un = (e) => /^[a-gA-G][#bsf]*-?[0-9]*$/.test(e), yo = (e) => {
  if (typeof e != "string")
    return [];
  const [t, n = "", r] = e.match(/^([a-gA-G])([#bsf]*)(-?[0-9]*)$/)?.slice(1) || [];
  return t ? [t, n, r ? Number(r) : void 0] : [];
}, GC = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, RC = { "#": 1, b: -1, s: 1, f: -1 }, bo = (e) => e?.split("").reduce((t, n) => t + RC[n], 0) || 0, qt = (e, t = 3) => {
  const [n, r, s = t] = yo(e);
  if (!n)
    throw new Error('not a note: "' + e + '"');
  const i = GC[n.toLowerCase()], u = bo(r);
  return (Number(s) + 1) * 12 + i + u;
}, fs = (e) => Math.pow(2, (e - 69) / 12) * 440, Mo = (e) => 12 * Math.log(e / 440) / Math.LN2 + 69, XC = (e, t) => {
  if (typeof e != "object")
    throw new Error("valueToMidi: expected object value");
  let { freq: n, note: r } = e;
  if (typeof n == "number")
    return Mo(n);
  if (typeof r == "string")
    return qt(r);
  if (typeof r == "number")
    return r;
  if (!t)
    throw new Error("valueToMidi: expected freq or note to be set");
  return t;
}, WC = (e, t) => (e - t) * 1e3, zC = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"], OC = (e) => {
  const t = Math.floor(e / 12) - 1;
  return zC[e % 12] + t;
}, lt = (e, t) => (e % t + t) % t, Il = (e) => e.reduce((t, n) => t + n) / e.length;
function Zl(e, t = 0) {
  return isNaN(Number(e)) ? (ct(`"${e}" is not a number, falling back to ${t}`, "warning"), t) : e;
}
const jC = (e, t) => lt(Math.round(Zl(e ?? 0, 0)), t), KC = (e) => {
  let { value: t, context: n } = e, r = t;
  if (typeof r == "object" && !Array.isArray(r) && (r = r.note || r.n || r.value, r === void 0))
    throw new Error(`cannot find a playable note for ${JSON.stringify(t)}`);
  if (typeof r == "number" && n.type !== "frequency")
    r = fs(e.value);
  else if (typeof r == "number" && n.type === "frequency")
    r = e.value;
  else if (typeof r != "string" || !Un(r))
    throw new Error("not a note: " + JSON.stringify(r));
  return r;
}, Ao = (e) => {
  let { value: t, context: n } = typeof e == "object" ? e : (
    // default: interpret value as midi note.
    { value: e, context: { type: "note" } }
  );
  if (typeof t == "object")
    return t.freq ? t.freq : Gl(t.note ?? t.n ?? t.value);
  if (typeof t == "number" && n.type !== "frequency")
    t = fs(t);
  else if (typeof t == "string" && Un(t))
    t = fs(qt(t));
  else if (typeof t != "number")
    throw new Error("not a note or frequency: " + t);
  return t;
}, Gl = (e) => Ao(e), vo = (e, t) => e.slice(t).concat(e.slice(0, t)), Rl = (...e) => e.reduce(
  (t, n) => (...r) => t(n(...r)),
  (t) => t
), HC = (...e) => Rl(...e.reverse()), hr = (e) => e.filter((t) => t != null), En = (e) => [].concat(...e), Dr = (e) => e, YC = (e, t) => e, Ds = (e, t) => Array.from({ length: t - e + 1 }, (n, r) => r + e);
function Pe(e, t, n = e.length) {
  const r = function s(...i) {
    if (i.length >= n)
      return e.apply(this, i);
    {
      const u = function(...o) {
        return s.apply(this, i.concat(o));
      };
      return t && t(u, i), u;
    }
  };
  return t && t(r, []), r;
}
function Co(e) {
  const t = Number(e);
  if (!isNaN(t))
    return t;
  if (Un(e))
    return qt(e);
  throw new Error(`cannot parse as numeral: "${e}"`);
}
function Po(e, t) {
  return (...n) => e(...n.map(t));
}
function zt(e) {
  return Po(e, Co);
}
function Xl(e) {
  const t = Number(e);
  if (!isNaN(t))
    return t;
  const n = {
    pi: Math.PI,
    w: 1,
    h: 0.5,
    q: 0.25,
    e: 0.125,
    s: 0.0625,
    t: 1 / 3,
    f: 0.2,
    x: 1 / 6
  }[e];
  if (typeof n < "u")
    return n;
  throw new Error(`cannot parse as fractional: "${e}"`);
}
const qC = (e) => Po(e, Xl), Do = function(e, t) {
  return [t.slice(0, e), t.slice(e)];
}, gi = (e, t, n) => t.map((r, s) => e(r, n[s])), Wl = function(e) {
  const t = [];
  for (let n = 0; n < e.length - 1; ++n)
    t.push([e[n], e[n + 1]]);
  return t;
}, yi = (e, t, n) => Math.min(Math.max(e, t), n), UC = ["Do", "Reb", "Re", "Mib", "Mi", "Fa", "Solb", "Sol", "Lab", "La", "Sib", "Si"], $C = [
  "Sa",
  "Re",
  "Ga",
  "Ma",
  "Pa",
  "Dha",
  "Ni"
], JC = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Hb", "H"], QC = [
  "Ni",
  "Pab",
  "Pa",
  "Voub",
  "Vou",
  "Ga",
  "Dib",
  "Di",
  "Keb",
  "Ke",
  "Zob",
  "Zo"
], eP = [
  "I",
  "Ro",
  "Ha",
  "Ni",
  "Ho",
  "He",
  "To"
], tP = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"], nP = (e, t = "letters") => {
  const r = (t === "solfeggio" ? UC : t === "indian" ? $C : t === "german" ? JC : t === "byzantine" ? QC : t === "japanese" ? eP : tP)[e % 12], s = Math.floor(e / 12) - 1;
  return r + s;
};
function rP(e) {
  var t = {};
  return e.filter(function(n) {
    return t.hasOwn(n) ? !1 : t[n] = !0;
  });
}
function sP(e) {
  return e.sort().filter(function(t, n, r) {
    return !n || t != r[n - 1];
  });
}
function zl(e) {
  return e.sort((t, n) => t.compare(n)).filter(function(t, n, r) {
    return !n || t.ne(r[n - 1]);
  });
}
function Ol(e) {
  const t = new TextEncoder().encode(e);
  let n = "";
  const r = 32768;
  for (let s = 0; s < t.length; s += r) {
    const i = t.subarray(s, s + r);
    n += String.fromCharCode.apply(null, i);
  }
  return btoa(n);
}
function jl(e) {
  const t = new Uint8Array(
    atob(e).split("").map((r) => r.charCodeAt(0))
  );
  return new TextDecoder().decode(t);
}
function iP(e) {
  return encodeURIComponent(Ol(e));
}
function uP(e) {
  return jl(decodeURIComponent(e));
}
function Kl(e, t) {
  return Array.isArray(e) ? e.map(t) : Object.fromEntries(Object.entries(e).map(([n, r], s) => [n, t(r, n, s)]));
}
function Hl(e, t) {
  return e / t;
}
class Yl {
  constructor({
    getTargetClockTime: t = aP,
    weight: n = 16,
    offsetDelta: r = 5e-3,
    checkAfterTime: s = 2,
    resetAfterTime: i = 8
  }) {
    this.offsetTime, this.timeAtPrevOffsetSample, this.prevOffsetTimes = [], this.getTargetClockTime = t, this.weight = n, this.offsetDelta = r, this.checkAfterTime = s, this.resetAfterTime = i, this.reset = () => {
      this.prevOffsetTimes = [], this.offsetTime = null, this.timeAtPrevOffsetSample = null;
    };
  }
  calculateOffset(t) {
    const n = this.getTargetClockTime(), r = n - this.timeAtPrevOffsetSample, s = n - t;
    if (r > this.resetAfterTime && this.reset(), this.offsetTime == null && (this.offsetTime = s), this.prevOffsetTimes.push(s), this.prevOffsetTimes.length > this.weight && this.prevOffsetTimes.shift(), this.timeAtPrevOffsetSample == null || r > this.checkAfterTime) {
      this.timeAtPrevOffsetSample = n;
      const i = Il(this.prevOffsetTimes);
      Math.abs(i - this.offsetTime) > this.offsetDelta && (this.offsetTime = i);
    }
    return this.offsetTime;
  }
  calculateTimestamp(t, n) {
    return this.calculateOffset(t) + n;
  }
}
function oP() {
  return performance.now() * 1e-3;
}
function aP() {
  return Date.now() * 1e-3;
}
const ql = /* @__PURE__ */ new Map([
  ["control", "Control"],
  ["ctrl", "Control"],
  ["alt", "Alt"],
  ["shift", "Shift"],
  ["down", "ArrowDown"],
  ["up", "ArrowUp"],
  ["left", "ArrowLeft"],
  ["right", "ArrowRight"]
]);
let Hr;
function Ul() {
  return Hr == null && (Hr = {}, typeof window < "u" && (window.addEventListener("keydown", (e) => {
    Hr[e.key] = !0;
  }), window.addEventListener("keyup", (e) => {
    Hr[e.key] = !1;
  }))), { ...Hr };
}
function ps(e, t = !1) {
  return typeof e == "object" ? t ? JSON.stringify(e).slice(1, -1).replaceAll('"', "").replaceAll(",", " ") : JSON.stringify(e) : e;
}
Ue.prototype.sam = function() {
  return this.floor();
};
Ue.prototype.nextSam = function() {
  return this.sam().add(1);
};
Ue.prototype.wholeCycle = function() {
  return new tt(this.sam(), this.nextSam());
};
Ue.prototype.cyclePos = function() {
  return this.sub(this.sam());
};
Ue.prototype.lt = function(e) {
  return this.compare(e) < 0;
};
Ue.prototype.gt = function(e) {
  return this.compare(e) > 0;
};
Ue.prototype.lte = function(e) {
  return this.compare(e) <= 0;
};
Ue.prototype.gte = function(e) {
  return this.compare(e) >= 0;
};
Ue.prototype.eq = function(e) {
  return this.compare(e) == 0;
};
Ue.prototype.ne = function(e) {
  return this.compare(e) != 0;
};
Ue.prototype.max = function(e) {
  return this.gt(e) ? this : e;
};
Ue.prototype.maximum = function(...e) {
  return e = e.map((t) => new Ue(t)), e.reduce((t, n) => n.max(t), this);
};
Ue.prototype.min = function(e) {
  return this.lt(e) ? this : e;
};
Ue.prototype.mulmaybe = function(e) {
  return e !== void 0 ? this.mul(e) : void 0;
};
Ue.prototype.divmaybe = function(e) {
  return e !== void 0 ? this.div(e) : void 0;
};
Ue.prototype.addmaybe = function(e) {
  return e !== void 0 ? this.add(e) : void 0;
};
Ue.prototype.submaybe = function(e) {
  return e !== void 0 ? this.sub(e) : void 0;
};
Ue.prototype.show = function() {
  return this.s * this.n + "/" + this.d;
};
Ue.prototype.or = function(e) {
  return this.eq(0) ? e : this;
};
const H = (e) => Ue(e), cP = (...e) => {
  if (e = hr(e), e.length !== 0)
    return e.reduce((t, n) => t.gcd(n), H(1));
}, Ht = (...e) => {
  if (e = hr(e), e.length === 0)
    return;
  const t = e.pop();
  return e.reduce(
    (n, r) => n === void 0 || r === void 0 ? void 0 : n.lcm(r),
    t
  );
}, lP = (e) => e instanceof Ue;
H._original = Ue;
class tt {
  constructor(t, n) {
    this.begin = H(t), this.end = H(n);
  }
  get spanCycles() {
    const t = [];
    var n = this.begin;
    const r = this.end, s = r.sam();
    if (n.equals(r))
      return [new tt(n, r)];
    for (; r.gt(n); ) {
      if (n.sam().equals(s)) {
        t.push(new tt(n, this.end));
        break;
      }
      const i = n.nextSam();
      t.push(new tt(n, i)), n = i;
    }
    return t;
  }
  get duration() {
    return this.end.sub(this.begin);
  }
  cycleArc() {
    const t = this.begin.cyclePos(), n = t.add(this.duration);
    return new tt(t, n);
  }
  withTime(t) {
    return new tt(t(this.begin), t(this.end));
  }
  withEnd(t) {
    return new tt(this.begin, t(this.end));
  }
  withCycle(t) {
    const n = this.begin.sam(), r = n.add(t(this.begin.sub(n))), s = n.add(t(this.end.sub(n)));
    return new tt(r, s);
  }
  intersection(t) {
    const n = this.begin.max(t.begin), r = this.end.min(t.end);
    if (!n.gt(r) && !(n.equals(r) && (n.equals(this.end) && this.begin.lt(this.end) || n.equals(t.end) && t.begin.lt(t.end))))
      return new tt(n, r);
  }
  intersection_e(t) {
    const n = this.intersection(t);
    if (n == null)
      throw "TimeSpans do not intersect";
    return n;
  }
  midpoint() {
    return this.begin.add(this.duration.div(H(2)));
  }
  equals(t) {
    return this.begin.equals(t.begin) && this.end.equals(t.end);
  }
  show() {
    return this.begin.show() + " → " + this.end.show();
  }
}
class Xe {
  /**
   * Create a hap. Create a hap. Haps and patterns are considered immutable, but you can create a new pattern with modified haps with functions like {@link Pattern#withHaps} and {@link Pattern#withValue}.
   *
   * @param {TimeSpan | undefined} whole timespan. If the event represents a continuously changing value
   * then the whole will be returned as None, in which case the given value will have been sampled from
   * the the start of the `part` timespan.
   * @param {TimeSpan} part of the timespan. May never extend outside of the `whole`.
   * @param {function(State):* | *} value active during the timespan `part`. Must be a function if `stateful` is set to `true`.
   * @param {object} [context={}] - The context is to store metadata. When two patterns are combined, their context objects are merged.
   * @param {Array<{ start: number, end: number }>} [context.locations] - list of source code locations causing the event
   * @param {string[]} [context.tags] Metadata about the Hap
   * @param {boolean} [stateful=false] - (experimental) if true the value depends on the state.
   *
   * @example
   * // Keep only haps whose full `whole` timespan is at least half a cycle long
   * s("bd, sd*2, hh*4")
   * .filterHaps((hap) => hap.whole !== undefined && hap.whole.duration >= 0.5);
   *
   * @example
   * // Keep only haps that begin within the first half of a cycle
   * note("c3 d3 e3 f3")
   * .filterHaps((hap) => hap.part.begin < 0.5);
   */
  constructor(t, n, r, s = {}, i = !1) {
    this.whole = t, this.part = n, this.value = r, this.context = s, this.stateful = i, i && console.assert(typeof this.value == "function", "Stateful values must be functions");
  }
  get duration() {
    let t;
    return typeof this.value?.duration == "number" ? t = H(this.value.duration) : t = this.whole.end.sub(this.whole.begin), typeof this.value?.clip == "number" ? t.mul(this.value.clip) : t;
  }
  get endClipped() {
    return this.whole.begin.add(this.duration);
  }
  isActive(t) {
    return this.whole.begin <= t && this.endClipped >= t;
  }
  isInPast(t) {
    return t > this.endClipped;
  }
  isInNearPast(t, n) {
    return n - t <= this.endClipped;
  }
  isInFuture(t) {
    return t < this.whole.begin;
  }
  isInNearFuture(t, n) {
    return n < this.whole.begin && n > this.whole.begin - t;
  }
  isWithinTime(t, n) {
    return this.whole.begin <= n && this.endClipped >= t;
  }
  wholeOrPart() {
    return this.whole ? this.whole : this.part;
  }
  withSpan(t) {
    const n = this.whole ? t(this.whole) : void 0;
    return new Xe(n, t(this.part), this.value, this.context);
  }
  withValue(t) {
    return new Xe(this.whole, this.part, t(this.value), this.context);
  }
  hasOnset() {
    return this.whole != null && this.whole.begin.equals(this.part.begin);
  }
  hasTag(t) {
    return this.context.tags?.includes(t);
  }
  resolveState(t) {
    if (this.stateful && this.hasOnset()) {
      console.log("stateful");
      const n = this.value, [r, s] = n(t);
      return [r, new Xe(this.whole, this.part, s, this.context, !1)];
    }
    return [t, this];
  }
  spanEquals(t) {
    return this.whole == null && t.whole == null || this.whole.equals(t.whole);
  }
  equals(t) {
    return this.spanEquals(t) && this.part.equals(t.part) && // TODO would == be better ??
    this.value === t.value;
  }
  show(t = !1) {
    const n = typeof this.value == "object" ? t ? JSON.stringify(this.value).slice(1, -1).replaceAll('"', "").replaceAll(",", " ") : JSON.stringify(this.value) : this.value;
    var r = "";
    if (this.whole == null)
      r = "~" + this.part.show;
    else {
      var s = this.whole.begin.equals(this.part.begin) && this.whole.end.equals(this.part.end);
      this.whole.begin.equals(this.part.begin) || (r = this.whole.begin.show() + " ⇜ "), s || (r += "("), r += this.part.show(), s || (r += ")"), this.whole.end.equals(this.part.end) || (r += " ⇝ " + this.whole.end.show());
    }
    return "[ " + r + " | " + n + " ]";
  }
  showWhole(t = !1) {
    return `${this.whole == null ? "~" : this.whole.show()}: ${ps(this.value, t)}`;
  }
  combineContext(t) {
    const n = this;
    return { ...n.context, ...t.context, locations: (n.context.locations || []).concat(t.context.locations || []) };
  }
  setContext(t) {
    return new Xe(this.whole, this.part, this.value, t);
  }
  withContext(t) {
    return new Xe(this.whole, this.part, this.value, t(this.context));
  }
  ensureObjectValue() {
    if (typeof this.value != "object")
      throw new Error(
        `expected hap.value to be an object, but got "${this.value}". Hint: append .note() or .s() to the end`,
        "error"
      );
  }
}
class rr {
  constructor(t, n = {}) {
    this.span = t, this.controls = n;
  }
  // Returns new State with different span
  setSpan(t) {
    return new rr(t, this.controls);
  }
  withSpan(t) {
    return this.setSpan(t(this.span));
  }
  // Returns new State with added controls.
  setControls(t) {
    return new rr(this.span, { ...this.controls, ...t });
  }
}
function hP(e, t, n) {
  if (t?.value !== void 0 && Object.keys(t).length === 1)
    return ct("[warn]: Can't do arithmetic on control pattern."), e;
  const r = Object.keys(e).filter((s) => Object.keys(t).includes(s));
  return Object.assign({}, e, t, Object.fromEntries(r.map((s) => [s, n(e[s], t[s])])));
}
Pe((e, t) => e * t);
Pe((e, t) => t.map(e));
function $l(e, t = 60) {
  let n = 0, r = H(0), s = [""], i = "";
  for (; s[0].length < t; ) {
    const u = e.queryArc(n, n + 1), o = u.filter((l) => l.hasOnset()).map((l) => l.duration), a = cP(...o), c = a.inverse();
    s = s.map((l) => l + "|"), i += "|";
    for (let l = 0; l < c; l++) {
      const [p, d] = [r, r.add(a)], g = u.filter((v) => v.whole.begin.lte(p) && v.whole.end.gte(d)), M = g.length - s.length;
      M > 0 && (s = s.concat(Array(M).fill(i))), s = s.map((v, P) => {
        const V = g[P];
        if (V) {
          const N = V.whole.begin.eq(p) ? "" + V.value : "-";
          return v + N;
        }
        return v + ".";
      }), i += ".", r = r.add(a);
    }
    n++;
  }
  return s.join(`
`);
}
const Fo = {};
let Nu, kt = !0;
const fP = function(e) {
  kt = !!e;
}, Jl = (e) => Nu = e;
let W = class mt {
  /**
   * Create a pattern. As an end user, you will most likely not create a Pattern directly.
   *
   * @param {Function} query - The function that maps a `State` to an array of `Hap`.
   * @param {number | undefined} [steps=undefined]
   * @noAutocomplete
   */
  constructor(t, n = void 0) {
    this.query = t, this._Pattern = !0, this._steps = n;
  }
  get _steps() {
    return this.__steps;
  }
  set _steps(t) {
    this.__steps = t === void 0 ? void 0 : H(t);
  }
  _processParts() {
    return this.withHap((t) => t.withContext((n) => ({ ...n, processParts: !0 })));
  }
  setSteps(t) {
    return this._steps = t, this;
  }
  withSteps(t) {
    return kt ? new mt(this.query, this._steps === void 0 ? void 0 : t(this._steps)) : this;
  }
  get hasSteps() {
    return this._steps !== void 0;
  }
  //////////////////////////////////////////////////////////////////////
  // Haskell-style functor, applicative and monadic operations
  /**
   * Returns a new pattern, with the function applied to the value of
   * each {@link Hap}. It has the alias `fmap`.
   * @tags functional
   * @synonyms fmap
   * @param {Function} func to to apply to the value
   * @returns {Pattern}
   * @example
   * "0 1 2".withValue(v => v + 10).log()
   */
  withValue(t) {
    const n = new mt((r) => this.query(r).map((s) => s.withValue(t)));
    return n._steps = this._steps, n;
  }
  // runs func on query state
  withState(t) {
    return new mt((n) => this.query(t(n)));
  }
  fmap(t) {
    return this.withValue(t);
  }
  /**
   * Assumes 'this' is a pattern of functions, and given a function to
   * resolve wholes, applies a given pattern of values to that
   * pattern of functions.
   * @tags functional
   * @param {Function} whole_func
   * @param {Function} pat_val
   * @noAutocomplete
   * @returns {Pattern}
   */
  appWhole(t, n) {
    const r = this, s = function(i) {
      const u = r.query(i), o = n.query(i), a = function(c, l) {
        const p = c.part.intersection(l.part);
        if (p != null)
          return new Xe(
            t(c.whole, l.whole),
            p,
            c.value(l.value),
            l.combineContext(c)
          );
      };
      return En(
        u.map((c) => hr(o.map((l) => a(c, l))))
      );
    };
    return new mt(s);
  }
  /**
   * When this method is called on a pattern of functions, it matches its haps
   * with those in the given pattern of values.  A new pattern is returned, with
   * each matching value applied to the corresponding function.
   *
   * In this `_appBoth` variant, where timespans of the function and value haps
   * are not the same but do intersect, the resulting hap has a timespan of the
   * intersection. This applies to both the part and the whole timespan.
   * @tags functional
   * @param {Pattern} pat_val
   * @noAutocomplete
   * @returns {Pattern}
   */
  appBoth(t) {
    const n = this, r = function(i, u) {
      if (!(i == null || u == null))
        return i.intersection_e(u);
    }, s = n.appWhole(r, t);
    return kt && (s._steps = Ht(t._steps, n._steps)), s;
  }
  /**
   * As with `appBoth`, but the `whole` timespan is not the intersection,
   * but the timespan from the function of patterns that this method is called
   * on. In practice, this means that the pattern structure, including onsets,
   * are preserved from the pattern of functions (often referred to as the left
   * hand or inner pattern).
   * @tags functional
   * @param {Pattern} pat_val
   * @noAutocomplete
   * @returns {Pattern}
   */
  appLeft(t) {
    const n = this, r = function(i) {
      const u = [];
      for (const o of n.query(i)) {
        const a = t.query(i.setSpan(o.wholeOrPart()));
        for (const c of a) {
          const l = o.whole, p = o.part.intersection(c.part);
          if (p) {
            const d = o.value(c.value), g = c.combineContext(o), M = new Xe(l, p, d, g);
            u.push(M);
          }
        }
      }
      return u;
    }, s = new mt(r);
    return s._steps = this._steps, s;
  }
  /**
   * As with `appLeft`, but `whole` timespans are instead taken from the
   * pattern of values, i.e. structure is preserved from the right hand/outer
   * pattern.
   * @tags functional
   * @param {Pattern} pat_val
   * @noAutocomplete
   * @returns {Pattern}
   */
  appRight(t) {
    const n = this, r = function(i) {
      const u = [];
      for (const o of t.query(i)) {
        const a = n.query(i.setSpan(o.wholeOrPart()));
        for (const c of a) {
          const l = o.whole, p = c.part.intersection(o.part);
          if (p) {
            const d = c.value(o.value), g = o.combineContext(c), M = new Xe(l, p, d, g);
            u.push(M);
          }
        }
      }
      return u;
    }, s = new mt(r);
    return s._steps = t._steps, s;
  }
  bindWhole(t, n) {
    const r = this, s = function(i) {
      const u = function(a, c) {
        return new Xe(
          t(a.whole, c.whole),
          c.part,
          c.value,
          Object.assign({}, a.context, c.context, {
            locations: (a.context.locations || []).concat(c.context.locations || [])
          })
        );
      }, o = function(a) {
        return n(a.value).query(i.setSpan(a.part)).map((c) => u(a, c));
      };
      return En(r.query(i).map((a) => o(a)));
    };
    return new mt(s);
  }
  bind(t) {
    const n = function(r, s) {
      if (!(r == null || s == null))
        return r.intersection_e(s);
    };
    return this.bindWhole(n, t);
  }
  join() {
    return this.bind(Dr);
  }
  outerBind(t) {
    return this.bindWhole((n) => n, t).setSteps(this._steps);
  }
  outerJoin() {
    return this.outerBind(Dr);
  }
  innerBind(t) {
    return this.bindWhole((n, r) => r, t);
  }
  innerJoin() {
    return this.innerBind(Dr);
  }
  // Flatterns patterns of patterns, by retriggering/resetting inner patterns at onsets of outer pattern haps
  resetJoin(t = !1) {
    const n = this;
    return new mt((r) => n.discreteOnly().query(r).map((s) => s.value.late(t ? s.whole.begin : s.whole.begin.cyclePos()).query(r).map(
      (i) => new Xe(
        // Supports continuous haps in the inner pattern
        i.whole ? i.whole.intersection(s.whole) : void 0,
        i.part.intersection(s.part),
        i.value
      ).setContext(s.combineContext(i))
    ).filter((i) => i.part)).flat());
  }
  restartJoin() {
    return this.resetJoin(!0);
  }
  // Like the other joins above, joins a pattern of patterns of values, into a flatter
  // pattern of values. In this case it takes whole cycles of the inner pattern to fit each event
  // in the outer pattern.
  squeezeJoin() {
    const t = this;
    function n(r) {
      const s = t.discreteOnly().query(r);
      function i(o) {
        const c = o.value._focusSpan(o.wholeOrPart()).query(r.setSpan(o.part));
        function l(p, d) {
          let g;
          if (d.whole && p.whole && (g = d.whole.intersection(p.whole), !g))
            return;
          const M = d.part.intersection(p.part);
          if (!M)
            return;
          const v = d.combineContext(p);
          return new Xe(g, M, d.value, v);
        }
        return c.map((p) => l(o, p));
      }
      return En(s.map(i)).filter((o) => o);
    }
    return new mt(n);
  }
  squeezeBind(t) {
    return this.fmap(t).squeezeJoin();
  }
  polyJoin = function() {
    const t = this;
    return t.fmap((n) => n.extend(t._steps.div(n._steps))).outerJoin();
  };
  polyBind(t) {
    return this.fmap(t).polyJoin();
  }
  //////////////////////////////////////////////////////////////////////
  // Utility methods mainly for internal use
  /**
   * Query {@link Hap}s inside the given time span.
   *
   * @tags internals
   * @param {Fraction | number} begin from time
   * @param {Fraction | number} end to time
   * @param {object} [controls]
   * @returns {Hap[]}
   * @example
   * const pattern = sequence('a', ['b', 'c'])
   * const haps = pattern.queryArc(0, 1)
   * console.log(haps)
   * silence
   * @noAutocomplete
   */
  queryArc(t, n, r = {}) {
    if (r.propagateExceptions)
      return this.query(new rr(new tt(t, n), r));
    try {
      return this.query(new rr(new tt(t, n), r));
    } catch (s) {
      return kr(s, "query"), [];
    }
  }
  /**
   * Returns a new pattern, with queries split at cycle boundaries. This makes
   * some calculations easier to express, as all haps are then constrained to
   * happen within a cycle.
   * @tags internals
   * @returns {Pattern}
   * @noAutocomplete
   */
  splitQueries() {
    const t = this, n = (r) => En(r.span.spanCycles.map((s) => t.query(r.setSpan(s))));
    return new mt(n);
  }
  /**
   * Returns a new pattern, where the given function is applied to the query
   * timespan before passing it to the original pattern.
   * @tags internals
   * @param {function(TimeSpan):TimeSpan} func the function to apply
   * @returns {Pattern}
   * @noAutocomplete
   */
  withQuerySpan(t) {
    return new mt((n) => this.query(n.withSpan(t)));
  }
  withQuerySpanMaybe(t) {
    const n = this;
    return new mt((r) => {
      const s = r.withSpan(t);
      return s.span ? n.query(s) : [];
    });
  }
  /**
   * As with `withQuerySpan`, but the function is applied to both the
   * begin and end time of the query timespan.
   * @tags internals
   * @param {Function} func the function to apply
   * @returns {Pattern}
   * @noAutocomplete
   */
  withQueryTime(t) {
    return new mt((n) => this.query(n.withSpan((r) => r.withTime(t))));
  }
  /**
   * Similar to {@link Pattern#withQuerySpan}, but the function is applied to the timespans
   * of all {@link Hap}s returned by pattern queries (both `part` timespans, and where
   * present, `whole` timespans).
   * @tags internals
   * @param {function(TimeSpan):TimeSpan} func
   * @returns {Pattern}
   * @noAutocomplete
   */
  withHapSpan(t) {
    return new mt((n) => this.query(n).map((r) => r.withSpan(t)));
  }
  /**
   * As with {@link Pattern#withHapSpan}, but the function is applied to both the
   * begin and end time of the {@link Hap} timespans.
   * @tags internals
   * @param {function(TimeSpan):TimeSpan} func the function to apply
   * @returns {Pattern}
   * @noAutocomplete
   */
  withHapTime(t) {
    return this.withHapSpan((n) => n.withTime(t));
  }
  /**
   * Returns a new pattern with the given function applied to the list of {@link Hap}s returned by every query.
   *
   * As an end user, you will most likely not need to use this; look at {@link Pattern#withContext}, {@link Pattern#withHapSpan}, etc. instead.
   * @tags internals
   * @param {Function} func
   * @returns {Pattern}
   * @noAutocomplete
   * @example
   * note("[a b, c d] a b c d").s("gm_piano").withHaps(x=>{
   *   if (x.length > 1) {
   *     x = x.map(hap => hap.withValue(val => {
   *       return {
   *         n: 1,
   *         // select gm_piano:1 sample
   *         ...val
   *       }
   *     }));
   *   }
   *   return x
   * })
   */
  withHaps(t) {
    const n = new mt((r) => t(this.query(r), r));
    return n._steps = this._steps, n;
  }
  /**
   * As with {@link Pattern#withHaps}, but applies the function to every {@link Hap}, rather than every list of haps.
   *
   * As an end user, you will most likely not need to use this; look at {@link Pattern#withContext}, {@link Pattern#withHapSpan}, etc. instead.
   * @tags internals
   * @param {Function} func
   * @returns {Pattern}
   * @noAutocomplete
   * @example
   * note("c a f e").withHap(x=>{
   *   if (x.value.note == 'c') {
   *     x.value.s = 'gm_piano'
   *   }
   *   else {
   *     x.value.s = 'gm_piano'
   *     x.value.n = 2
   *   }
   *   return x
   * })
   */
  withHap(t) {
    return this.withHaps((n) => n.map(t));
  }
  /**
   * Returns a new pattern with the context field set to every {@link Hap} set to the given value.
   * @tags internals
   * @param {*} context
   * @returns {Pattern}
   * @noAutocomplete
   */
  setContext(t) {
    return this.withHap((n) => n.setContext(t));
  }
  /**
   * Returns a new pattern with the given function applied to the context field of every {@link Hap}.
   * @tags internals
   * @param {Function} func
   * @returns {Pattern}
   * @noAutocomplete
   */
  withContext(t) {
    const n = this.withHap((r) => r.setContext(t(r.context)));
    return this.__pure !== void 0 && (n.__pure = this.__pure, n.__pure_loc = this.__pure_loc), n;
  }
  /**
   * Returns a new pattern with the `context` field of every {@link Hap} set to an empty object.
   * @tags internals
   * @returns {Pattern}
   * @noAutocomplete
   */
  stripContext() {
    return this.withHap((t) => t.setContext({}));
  }
  /**
   * Returns a new pattern with the given location information added to the
   * context of every {@link Hap}.
   * @tags internals
   * @param {number} start start offset
   * @param {number} end end offset
   * @returns {Pattern}
   * @noAutocomplete
   */
  withLoc(t, n) {
    const r = {
      start: t,
      end: n
    }, s = this.withContext((i) => {
      const u = (i.locations || []).concat([r]);
      return { ...i, locations: u };
    });
    return this.__pure && (s.__pure = this.__pure, s.__pure_loc = r), s;
  }
  /**
   * Returns a new Pattern, which only returns {@link Hap}s that meet the given test.
   * @tags internals
   * @param {function(Hap):boolean} hap_test - a function which returns false for {@link Hap}s to be removed from the pattern
   * @returns {Pattern}
   * @example
   * s("bd*8").velocity(rand).filterHaps((h) => (h.whole.begin % 1) < h.value.velocity)
   */
  filterHaps(t) {
    return new mt((n) => this.query(n).filter(t));
  }
  /**
   * As with {@link Pattern#filterHaps}, but the function is applied to values
   * inside haps.
   * @tags internals
   * @param {Function} value_test
   * @returns {Pattern}
   * @example
   * const drums = s("bd sd bd sd")
   * kick: drums.filterValues((v) => v.s === 'bd').duck(2)
   * snare: drums.filterValues((v) => v.s === 'sd')
   * bass: s("saw!4").note("G#1").lpf(80).lpenv(4).orbit(2)
   */
  filterValues(t) {
    return new mt((n) => this.query(n).filter((r) => t(r.value))).setSteps(this._steps);
  }
  /**
   * Returns a new pattern, with haps containing undefined values removed from
   * query results.
   * @tags internals
   * @returns {Pattern}
   * @noAutocomplete
   */
  removeUndefineds() {
    return this.filterValues((t) => t != null);
  }
  /**
   * Returns a new pattern, with all {@link Hap}s without onsets filtered out.
   *
   * A hap with an onset is one with a `whole` timespan that begins at the same time
   * as its `part` timespan.
   * @tags internals
   * @returns {Pattern}
   * @noAutocomplete
   */
  onsetsOnly() {
    return this.filterHaps((t) => t.hasOnset());
  }
  /**
   * Returns a new pattern, with 'continuous' {@link Hap}s (those without 'whole'
   * timespans) removed from query results.
   * @tags internals
   * @returns {Pattern}
   * @noAutocomplete
   */
  discreteOnly() {
    return this.filterHaps((t) => t.whole);
  }
  /**
   * Combines adjacent {@link Hap}s with the same value and whole.  Only
   * intended for use in tests.
   * @tags internals
   * @noAutocomplete
   * @returns {Pattern}
   */
  defragmentHaps() {
    return this.discreteOnly().withHaps((n) => {
      const r = [];
      for (var s = 0; s < n.length; ++s) {
        for (var i = !0, u = n[s]; i; ) {
          const c = JSON.stringify(n[s].value);
          for (var o = !1, a = s + 1; a < n.length; a++) {
            const l = n[a];
            if (u.whole.equals(l.whole)) {
              if (u.part.begin.eq(l.part.end)) {
                if (c === JSON.stringify(l.value)) {
                  u = new Xe(u.whole, new tt(l.part.begin, u.part.end), u.value), n.splice(a, 1), o = !0;
                  break;
                }
              } else if (l.part.begin.eq(u.part.end) && c == JSON.stringify(l.value)) {
                u = new Xe(u.whole, new tt(u.part.begin, l.part.end), u.value), n.splice(a, 1), o = !0;
                break;
              }
            }
          }
          i = o;
        }
        r.push(u);
      }
      return r;
    });
  }
  /**
   * Queries the pattern for the first cycle, returning {@link Hap}s. Mainly of use when
   * debugging a pattern.
   * @tags internals
   * @param {boolean} with_context - set to true, otherwise the context field
   * will be stripped from the resulting haps.
   * @returns {Hap[]}
   * @noAutocomplete
   */
  firstCycle(t = !1) {
    var n = this;
    return t || (n = n.stripContext()), n.query(new rr(new tt(H(0), H(1))));
  }
  /**
   * Accessor for a list of values returned by querying the first cycle.
   * @tags internals
   * @noAutocomplete
   * @returns {number[]}
   */
  get firstCycleValues() {
    return this.firstCycle().map((t) => t.value);
  }
  /**
   * More human-readable version of the `firstCycleValues` accessor.
   * @tags internals
   * @noAutocomplete
   * @returns {string[]}
   */
  get showFirstCycle() {
    return this.firstCycle().map(
      (t) => `${t.value}: ${t.whole.begin.toFraction()} - ${t.whole.end.toFraction()}`
    );
  }
  /**
   * Returns a new pattern, which returns {@link Hap}s sorted in temporal order. Mainly
   * of use when comparing two patterns for equality, in tests.
   * @tags internals
   * @returns {Pattern}
   * @noAutocomplete
   */
  sortHapsByPart() {
    return this.withHaps(
      (t) => t.sort(
        (n, r) => n.part.begin.sub(r.part.begin).or(n.part.end.sub(r.part.end)).or(n.whole.begin.sub(r.whole.begin).or(n.whole.end.sub(r.whole.end)))
      )
    );
  }
  /**
   * Creates a new pattern with all values parsed as numerals.
   * @returns {Pattern}
   * @tags internals
   */
  asNumber() {
    return this.fmap(Co);
  }
  //////////////////////////////////////////////////////////////////////
  // Operators - see 'make composers' later..
  _opIn(t, n) {
    return this.fmap(n).appLeft(O(t));
  }
  _opOut(t, n) {
    return this.fmap(n).appRight(O(t));
  }
  _opMix(t, n) {
    return this.fmap(n).appBoth(O(t));
  }
  _opSqueeze(t, n) {
    const r = O(t);
    return this.fmap((s) => r.fmap((i) => n(s)(i))).squeezeJoin();
  }
  _opSqueezeOut(t, n) {
    const r = this;
    return O(t).fmap((i) => r.fmap((u) => n(u)(i))).squeezeJoin();
  }
  _opReset(t, n) {
    return O(t).fmap((s) => this.fmap((i) => n(i)(s))).resetJoin();
  }
  _opRestart(t, n) {
    return O(t).fmap((s) => this.fmap((i) => n(i)(s))).restartJoin();
  }
  _opPoly(t, n) {
    const r = O(t);
    return this.fmap((s) => r.fmap((i) => n(i)(s))).polyJoin();
  }
  //////////////////////////////////////////////////////////////////////
  // End-user methods.
  // Those beginning with an underscore (_) are 'patternified',
  // i.e. versions are created without the underscore, that are
  // magically transformed to accept patterns for all their arguments.
  //////////////////////////////////////////////////////////////////////
  // Methods without corresponding toplevel functions
  /**
   * Layers the result of the given function(s). Like `superimpose`, but without the original pattern:
   * @param {...any} funcs
   * @name layer
   * @tags combiners
   * @memberof Pattern.prototype
   * @returns {Pattern}
   * @example
   * "<0 2 4 6 ~ 4 ~ 2 0!3 ~!5>*8"
   *   .layer(x=>x.add("0,2"))
   *   .scale('C minor').note()
   */
  layer(...t) {
    return qe(...t.map((n) => n(this)));
  }
  /**
   * Superimposes the result of the given function(s) on top of the original pattern:
   * @param {...any} funcs
   * @name superimpose
   * @tags combiners
   * @memberof Pattern.prototype
   * @returns {Pattern}
   * @example
   * "<0 2 4 6 ~ 4 ~ 2 0!3 ~!5>*8"
   *   .superimpose(x=>x.add(2))
   *   .scale('C minor').note()
   */
  superimpose(...t) {
    return this.stack(...t.map((n) => n(this)));
  }
  //////////////////////////////////////////////////////////////////////
  // Multi-pattern functions
  stack(...t) {
    return qe(this, ...t);
  }
  stackLeft(...t) {
    return wo(this, ...t);
  }
  stackRight(...t) {
    return So(this, ...t);
  }
  stackCenter(...t) {
    return Bo(this, ...t);
  }
  stackCentre(...t) {
    return _o(this, ...t);
  }
  stackRepeat(...t) {
    return t0(this, ...t);
  }
  sequence(...t) {
    return Gt(this, ...t);
  }
  seq(...t) {
    return Gt(this, ...t);
  }
  cat(...t) {
    return ds(this, ...t);
  }
  fastcat(...t) {
    return Dt(this, ...t);
  }
  slowcat(...t) {
    return Vn(this, ...t);
  }
  //////////////////////////////////////////////////////////////////////
  // Context methods - ones that deal with metadata
  /**
   * Attaches a function that is called for each hap onset.
   * @param {Function} onSchedule
   * @param {boolean} [dominant]
   * @name onSchedule
   * @memberof Pattern.prototype
   * @returns {Pattern}
   * @example
   * s("bd sd").onSchedule((hap, time, cps) => {
   *   console.log('hap scheduled', time, cps);
   * })
   */
  onSchedule(t, n = !0) {
    return this.withHap(
      (r) => r.setContext({
        ...r.context,
        onSchedule: (s, i, u) => {
          r.context.onSchedule?.(s, i, u), t(s, i, u);
        },
        // if dominantSchedule is set to true, the default output (webaudio) will be disabled
        // when using multiple triggers, you cannot flip this flag to false again!
        // example: x.csound('CooLSynth').log() as well as x.log().csound('CooLSynth') should work the same
        dominantSchedule: r.context.dominantSchedule || n
      })
    );
  }
  /**
   * Writes the content of the current event to the console (visible in the side menu).
   * @param {Function} [func]
   * @param {Function} [getData]
   * @tags visualization
   * @name log
   * @memberof Pattern.prototype
   * @returns {Pattern}
   * @example
   * s("bd sd").log()
   */
  log(t = (r) => `[hap] ${r.showWhole(!0)}`, n = (r) => ({ hap: r })) {
    return this.onSchedule((...r) => {
      ct(t(...r), void 0, n(...r));
    }, !1);
  }
  /**
   * A simplified version of `log` which writes all "values" (various configurable parameters)
   * within the event to the console (visible in the side menu).
   * @param {Function} func
   * @tags visualization
   * @name logValues
   * @memberof Pattern.prototype
   * @returns {Pattern}
   * @example
   * s("bd sd").gain("0.25 0.5 1").n("2 1 0").logValues()
   */
  logValues(t = (n) => `[hap] ${ps(n, !0)}`) {
    return this.log((n) => t(n.value));
  }
  //////////////////////////////////////////////////////////////////////
  // Visualisation
  drawLine() {
    return console.log($l(this)), this;
  }
  //////////////////////////////////////////////////////////////////////
  // methods relating to breaking patterns into subcycles
  // Breaks a pattern into a pattern of patterns, according to the structure of the given binary pattern.
  unjoin(t, n = Dr) {
    return t.withHap(
      (r) => r.withValue((s) => s ? n(this.ribbon(r.whole.begin, r.whole.duration)) : this)
    );
  }
  /**
   * Breaks a pattern into pieces according to the structure of a given pattern.
   * True values in the given pattern cause the corresponding subcycle of the
   * source pattern to be looped, and for an (optional) given function to be
   * applied. False values result in the corresponding part of the source pattern
   * to be played unchanged.
   * @param {Pattern} pieces
   * @param {Pattern} func
   * @tags temporal
   * @name into
   * @memberof Pattern.prototype
   * @returns {Pattern}
   * @example
   * sound("bd sd ht lt").into("1 0", hurry(2))
   */
  into(t, n) {
    return this.unjoin(t, n).innerJoin();
  }
};
function pP(e, t) {
  let n = [];
  return t.forEach((r) => {
    const s = n.findIndex(([i]) => e(r, i));
    s === -1 ? n.push([r]) : n[s].push(r);
  }), n;
}
const dP = (e, t) => e.spanEquals(t);
W.prototype.collect = function() {
  return this.withHaps(
    (e) => pP(dP, e).map((t) => new Xe(t[0].whole, t[0].part, t, {}))
  );
};
const mP = L("arpWith", (e, t) => t.collect().fmap((n) => O(e(n))).innerJoin().withHap((n) => new Xe(n.whole, n.part, n.value.value, n.combineContext(n.value)))), gP = L(
  "arp",
  (e, t) => t.arpWith((n) => O(e).fmap((r) => n[lt(r, n.length)])),
  !1
);
function js(e) {
  return !Array.isArray(e) && typeof e == "object" && !lP(e);
}
function yP(e, t, n) {
  return js(e) || js(t) ? (js(e) || (e = { value: e }), js(t) || (t = { value: t }), hP(e, t, n)) : n(e, t);
}
const bP = {
  /**
   * When called on a pattern `a`, with a input pattern `b` (`a.set(b)`),
   * combines `a` and `b` such that anything defined in `b`
   * and anything defined in `a` that is *not* defined in `b`
   * will be in the resulting pattern.
   *
   * The structure is maintained from `a`,
   * because the default pattern alignment is `in`,
   * see the section on `Pattern Alignment`
   * in the technical manual in the docs
   *
   * This is the inverse of `keep`
   *
   * See examples below
   * @name set
   * @param {Pattern} a
   * @param {Pattern} b
   * @returns {Pattern}
   * @memberof Pattern.prototype
   * @tags internals, combiners
   * @example
   * // because input pattern has `s` set,
   * // it overrides the "sine" declared earlier
   * note("c a f e").s("sine").set(s("triangle"))
   */
  set: [(e, t) => t],
  /**
   * When called on a pattern `a`, with a input pattern `b` (`a.keep(b)`),
   * combines `a` and `b` such that anything defined in `a`,
   * and anything defined in `b` that is *not* defined in `a`
   * will be in the resulting pattern
   *
   * The structure is maintained from `a`,
   * because the default pattern alignment is `in`,
   * see the section on `Pattern Alignment`
   * in the technical manual in the docs
   *
   * This is the inverse of `set`
   *
   * See examples below
   * @name keep
   * @param {Pattern} a
   * @memberof Pattern.prototype
   * @returns {Pattern}
   * @tags internals, combiners
   * @example
   * // notes, already defined, will stay "c a f e",
   * // while "s", not defined, will be set to "piano"
   * note("c a f e").keep(note("e f a c").s("piano"))
   */
  keep: [(e) => e],
  keepif: [(e, t) => t ? e : void 0],
  // numerical functions
  /**
   *
   * Assumes a pattern of numbers. Adds the given number to each item in the pattern.
   * @name add
   * @memberof Pattern.prototype
   * @tags math
   * @example
   * // Here, the triad 0, 2, 4 is shifted by different amounts
   * n("0 2 4".add("<0 3 4 0>")).scale("C:major")
   * // Without add, the equivalent would be:
   * // n("<[0 2 4] [3 5 7] [4 6 8] [0 2 4]>").scale("C:major")
   * @example
   * // You can also use add with notes:
   * note("c3 e3 g3".add("<0 5 7 0>"))
   * // Behind the scenes, the notes are converted to midi numbers:
   * // note("48 52 55".add("<0 5 7 0>"))
   */
  add: [zt((e, t) => e + t)],
  // support string concatenation
  /**
   *
   * Like add, but the given numbers are subtracted.
   * @name sub
   * @memberof Pattern.prototype
   * @tags math
   * @example
   * n("0 2 4".sub("<0 1 2 3>")).scale("C4:minor")
   * // See add for more information.
   */
  sub: [zt((e, t) => e - t)],
  /**
   *
   * Multiplies each number by the given factor.
   * @name mul
   * @memberof Pattern.prototype
   * @tags math
   * @example
   * "<1 1.5 [1.66, <2 2.33>]>*4".mul(150).freq()
   */
  mul: [zt((e, t) => e * t)],
  /**
   *
   * Divides each number by the given factor.
   * @name div
   * @memberof Pattern.prototype
   * @tags math
   */
  div: [zt((e, t) => e / t)],
  /**
   *
   * Divides each number by the given factor and returns the remainder
   * @name mod
   * @memberof Pattern.prototype
   * @tags math
   */
  mod: [zt(lt)],
  /**
   *
   * Raises each number to the power of the given factor
   * @name pow
   * @memberof Pattern.prototype
   * @tags math
   */
  pow: [zt(Math.pow)],
  /**
   *
   * Performs a bitwise `and` on each number and the given factor
   * @name band
   * @memberof Pattern.prototype
   * @tags math
   */
  band: [zt((e, t) => e & t)],
  /**
   *
   * Performs a bitwise `or` on each number and the given factor
   * @name bor
   * @memberof Pattern.prototype
   * @tags math
   */
  bor: [zt((e, t) => e | t)],
  /**
   *
   * Performs a bitwise `xor` on each number and the given factor
   * @name bxor
   * @memberof Pattern.prototype
   * @tags math
   */
  bxor: [zt((e, t) => e ^ t)],
  /**
   *
   * Performs a bitwise `left shift` on each number by the given factor
   * @name blshift
   * @memberof Pattern.prototype
   * @tags math
   */
  blshift: [zt((e, t) => e << t)],
  /**
   *
   * Performs a bitwise `right shift` on each number by the given factor
   * @name brshift
   * @memberof Pattern.prototype
   * @tags math
   */
  brshift: [zt((e, t) => e >> t)],
  // TODO - force numerical comparison if both look like numbers?
  /**
   * performs a < b
   * @name lt
   * @memberof Pattern.prototype
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns {Pattern} with boolean value(s)
   */
  lt: [(e, t) => e < t],
  /**
   * performs a > b
   * @name gt
   * @memberof Pattern.prototype
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns {Pattern} with boolean value(s)
   */
  gt: [(e, t) => e > t],
  /**
   * performs a <= b
   * @name lte
   * @memberof Pattern.prototype
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns {Pattern} with boolean value(s)
   */
  lte: [(e, t) => e <= t],
  /**
   * performs a >= b
   * @name gte
   * @memberof Pattern.prototype
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns {Pattern} with boolean value(s)
   */
  gte: [(e, t) => e >= t],
  /**
   * performs a == b
   * @name eq
   * @memberof Pattern.prototype
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns {Pattern} with boolean value(s)
   */
  eq: [(e, t) => e == t],
  /**
   * performs a === b (strictly equal)
   * @name eqt
   * @memberof Pattern.prototype
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns {Pattern} with boolean value(s)
   */
  eqt: [(e, t) => e === t],
  /**
   * performs a != b
   * @name ne
   * @memberof Pattern.prototype
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns {Pattern} with boolean value(s)
   */
  ne: [(e, t) => e != t],
  /**
   * performs a !== b (strictly not equal)
   * @name net
   * @memberof Pattern.prototype
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns {Pattern} with boolean value(s)
   */
  net: [(e, t) => e !== t],
  /**
   * performs a && b
   * @name and
   * @memberof Pattern.prototype
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns {Pattern} with boolean value(s)
   */
  and: [(e, t) => e && t],
  /**
   * performs a || b
   * @name or
   * @memberof Pattern.prototype
   * @tags math
   * @param {any} a
   * @param {any} b
   * @returns {Pattern} with boolean value(s)
   */
  or: [(e, t) => e || t],
  //  bitwise ops
  func: [(e, t) => t(e)]
}, Ql = () => {
  for (const [e, [t, n]] of Object.entries(bP))
    W.prototype["_" + e] = function(r) {
      return this.fmap((s) => t(s, r));
    }, Object.defineProperty(W.prototype, e, {
      // Set to configurable so we can update if the default alignment changes
      configurable: !0,
      // a getter that returns a function, so 'pat' can be
      // accessed by closures that are methods of that function..
      get: function() {
        const r = this, s = (...i) => r[e][Iu](...i);
        for (const i of xo)
          s[i.toLowerCase()] = function(...u) {
            var o = r;
            u = Gt(u), n && (o = n(o), u = n(u));
            var a;
            return e === "keepif" ? (a = o["_op" + i](u, (c) => (l) => t(c, l)), a = a.removeUndefineds()) : a = o["_op" + i](u, (c) => (l) => yP(c, l, t)), a;
          };
        return s.squeezein = s.squeeze, s;
      }
    });
};
let Iu = "in";
const xo = ["In", "Out", "Mix", "Squeeze", "SqueezeOut", "Reset", "Restart", "Poly"], MP = xo.map((e) => e.toLowerCase());
(function() {
  Ql();
  for (const e of xo)
    W.prototype[e.toLowerCase()] = function(...t) {
      return this.set[e.toLowerCase()](t);
    };
  W.prototype.struct = function(...e) {
    return this.keepif.out(...e);
  }, W.prototype.structAll = function(...e) {
    return this.keep.out(...e);
  }, W.prototype.mask = function(...e) {
    return this.keepif.in(...e);
  }, W.prototype.maskAll = function(...e) {
    return this.keep.in(...e);
  }, W.prototype.reset = function(...e) {
    return this.keepif.reset(...e);
  }, W.prototype.resetAll = function(...e) {
    return this.keep.reset(...e);
  }, W.prototype.restart = function(...e) {
    return this.keepif.restart(...e);
  }, W.prototype.restartAll = function(...e) {
    return this.keep.restart(...e);
  };
})();
const AP = (e) => {
  e = e?.toLowerCase(), Iu !== e && MP.includes(e) && (Iu = e, Ql());
}, vP = qe, CP = qe, PP = bi, Vr = (e) => new W(() => [], e), Ve = Vr(1), It = Vr(0);
function We(e) {
  function t(r) {
    return r.span.spanCycles.map((s) => new Xe(H(s.begin).wholeCycle(), s, e));
  }
  const n = new W(t, 1);
  return n.__pure = e, n;
}
function Fs(e) {
  return e instanceof W || e?._Pattern;
}
function O(e) {
  return Fs(e) ? e : Nu && typeof e == "string" ? Nu(e) : We(e);
}
function e0(e) {
  let t = We([]);
  for (const n of e)
    t = t.bind((r) => n.fmap((s) => r.concat([s])));
  return t;
}
function qe(...e) {
  e = e.map((r) => Array.isArray(r) ? Gt(...r) : O(r));
  const t = (r) => En(
    e.map((s) => {
      if (r.controls.propagateExceptions)
        return s.query(r);
      try {
        return s.query(r);
      } catch (i) {
        return kr(i), [];
      }
    })
  ), n = new W(t);
  return kt && (n._steps = Ht(...e.map((r) => r._steps))), n;
}
function Eo(e, t) {
  if (t = t.map((i) => Array.isArray(i) ? Gt(...i) : O(i)), t.length === 0)
    return Ve;
  if (t.length === 1)
    return t[0];
  const [n, ...r] = t.map((i) => i._steps), s = kt ? n.maximum(...r) : void 0;
  return qe(...e(s, t));
}
function wo(...e) {
  return Eo(
    (t, n) => n.map((r) => r._steps.eq(t) ? r : Vt(r, Vr(t.sub(r._steps)))),
    e
  );
}
function So(...e) {
  return Eo(
    (t, n) => n.map((r) => r._steps.eq(t) ? r : Vt(Vr(t.sub(r._steps)), r)),
    e
  );
}
function Bo(...e) {
  return Eo(
    (t, n) => n.map((r) => {
      if (r._steps.eq(t))
        return r;
      const s = Vr(t.sub(r._steps).div(2));
      return Vt(s, r, s);
    }),
    e
  );
}
function _o(...e) {
  return Bo(...e);
}
function t0(...e) {
  return n0(O("repeat"), ...e);
}
function n0(e, ...t) {
  const [n, ...r] = t.map((u) => u._steps), s = n.maximum(...r), i = {
    centre: _o,
    left: wo,
    right: So,
    expand: qe,
    repeat: (...u) => bi(...u).steps(s)
  };
  return e.inhabit(i).fmap((u) => u(...t)).innerJoin().setSteps(s);
}
function Vn(...e) {
  if (e = e.map((r) => Array.isArray(r) ? Dt(...r) : O(r)), e.length) {
    if (e.length == 1)
      return e[0];
  } else return Ve;
  const t = function(r) {
    const s = r.span, i = lt(s.begin.sam(), e.length), u = e[i], o = s.begin.floor().sub(s.begin.div(e.length).floor());
    return u.withHapTime((a) => a.add(o)).query(r.setSpan(s.withTime((a) => a.sub(o))));
  }, n = kt ? Ht(...e.map((r) => r._steps)) : void 0;
  return new W(t).splitQueries().setSteps(n);
}
function ko(...e) {
  if (!e.length)
    return Ve;
  e = e.map(O);
  const t = function(n) {
    const r = lt(Math.floor(n.span.begin), e.length);
    return e[r].query(n);
  };
  return new W(t).splitQueries();
}
function ds(...e) {
  return Vn(...e);
}
function DP(...e) {
  const t = e.reduce((n, [r]) => n + r, 0);
  return e = e.map(([n, r]) => [n, r.fast(n)]), Vt(...e).slow(t);
}
function FP(...e) {
  let t = H(0);
  for (let n of e)
    n.length == 2 && n.unshift(t), t = n[1];
  return qe(
    ...e.map(
      ([n, r, s]) => We(O(s)).compress(H(n).div(t), H(r).div(t))
    )
  ).slow(t).innerJoin();
}
function Dt(...e) {
  let t = Vn(...e);
  return e.length > 1 && (t = t._fast(e.length), t._steps = e.length), e.length == 1 && e[0].__steps_source && (e._steps = e[0]._steps), t;
}
function Gt(...e) {
  return Dt(...e);
}
function Zu(...e) {
  return Dt(...e);
}
function Gu(e) {
  return Array.isArray(e) ? e.length == 0 ? [Ve, 0] : e.length == 1 ? Gu(e[0]) : [Dt(...e.map((t) => Gu(t)[0])), e.length] : [O(e), 1];
}
const xP = Pe((e, t) => O(t).mask(e)), EP = Pe((e, t) => O(t).struct(e)), wP = Pe((e, t) => O(t).superimpose(...e)), SP = Pe((e, t) => O(t).withValue(e)), BP = Pe((e, t) => O(t).bind(e)), _P = Pe((e, t) => O(t).innerBind(e)), kP = Pe((e, t) => O(t).outerBind(e)), VP = Pe((e, t) => O(t).squeezeBind(e)), TP = Pe((e, t) => O(t).stepBind(e)), LP = Pe((e, t) => O(t).polyBind(e)), NP = Pe((e, t) => O(t).set(e)), IP = Pe((e, t) => O(t).keep(e)), ZP = Pe((e, t) => O(t).keepif(e)), GP = Pe((e, t) => O(t).add(e)), RP = Pe((e, t) => O(t).sub(e)), XP = Pe((e, t) => O(t).mul(e)), WP = Pe((e, t) => O(t).div(e)), zP = Pe((e, t) => O(t).mod(e)), OP = Pe((e, t) => O(t).pow(e)), jP = Pe((e, t) => O(t).band(e)), KP = Pe((e, t) => O(t).bor(e)), HP = Pe((e, t) => O(t).bxor(e)), YP = Pe((e, t) => O(t).blshift(e)), qP = Pe((e, t) => O(t).brshift(e)), UP = Pe((e, t) => O(t).lt(e)), $P = Pe((e, t) => O(t).gt(e)), JP = Pe((e, t) => O(t).lte(e)), QP = Pe((e, t) => O(t).gte(e)), eD = Pe((e, t) => O(t).eq(e)), tD = Pe((e, t) => O(t).eqt(e)), nD = Pe((e, t) => O(t).ne(e)), rD = Pe((e, t) => O(t).net(e)), sD = Pe((e, t) => O(t).and(e)), iD = Pe((e, t) => O(t).or(e)), uD = Pe((e, t) => O(t).func(e));
function L(e, t, n = !0, r = !1, s = (i) => i.innerJoin()) {
  if (Fs(e))
    throw new Error(
      `Name argument for register is a pattern, try using single quotes ('name') instead of double quotes ("name")`
    );
  if (Array.isArray(e)) {
    const a = {};
    for (const c of e)
      a[c] = L(c, t, n, r, s);
    return a;
  }
  const i = t.length;
  var u;
  n ? u = function(...a) {
    a = a.map(O);
    const c = a[a.length - 1];
    let l;
    if (i === 1)
      l = t(c);
    else {
      const p = a.slice(0, -1);
      if (p.every((d) => d.__pure != null)) {
        const d = p.map((M) => M.__pure), g = p.filter((M) => M.__pure_loc).map((M) => M.__pure_loc);
        l = t(...d, c), l = l.withContext((M) => {
          const v = (M.locations || []).concat(g);
          return { ...M, locations: v };
        });
      } else {
        const [d, ...g] = p;
        let M = (...v) => t(...v, c);
        M = Pe(M, null, i - 1), l = s(g.reduce((v, P) => v.appLeft(P), d.fmap(M)));
      }
    }
    return r && (l._steps = c._steps), l;
  } : u = function(...a) {
    a = a.map(O);
    const c = t(...a);
    return r && (c._steps = a[a.length - 1]._steps), c;
  }, W.prototype[e] = function(...a) {
    if (i === 2 && a.length !== 1)
      a = [Gt(...a)];
    else if (i !== a.length + 1)
      throw new Error(`.${e}() expects ${i - 1} inputs but got ${a.length}.`);
    return a = a.map(O), u(...a, this);
  }, i > 1 && (W.prototype["_" + e] = function(...a) {
    const c = t(...a, this);
    return r && c.setSteps(this._steps), c;
  });
  const o = Pe(u, null, i);
  return Fo[e] = o, o;
}
function Tr(e, t, n = !0, r = !1, s = (i) => i.stepJoin()) {
  return L(e, t, n, r, s);
}
const oD = L("round", function(e) {
  return e.asNumber().fmap((t) => Math.round(t));
}), aD = L("floor", function(e) {
  return e.asNumber().fmap((t) => Math.floor(t));
}), cD = L("log2", (e) => e.asNumber().fmap((t) => Math.log2(t))), lD = L("ceil", function(e) {
  return e.asNumber().fmap((t) => Math.ceil(t));
}), hD = L("toBipolar", function(e) {
  return e.fmap((t) => t * 2 - 1);
}), fD = L("fromBipolar", function(e) {
  return e.fmap((t) => (t + 1) / 2);
}), pD = L("range", function(e, t, n) {
  return n.mul(t - e).add(e);
}), dD = L("rangex", function(e, t, n) {
  return n._range(Math.log(e), Math.log(t)).fmap(Math.exp);
}), mD = L("range2", function(e, t, n) {
  return n.fromBipolar()._range(e, t);
}), gD = L(
  "ratio",
  (e) => e.fmap((t) => Array.isArray(t) ? t.slice(1).reduce((n, r) => n / r, t[0]) : t)
), yD = L("compress", function(e, t, n) {
  return e = H(e), t = H(t), e.gt(t) || e.gt(1) || t.gt(1) || e.lt(0) || t.lt(0) ? Ve : n._fastGap(H(1).div(t.sub(e)))._late(e);
}), { compressSpan: bD, compressspan: MD } = L(["compressSpan", "compressspan"], function(e, t) {
  return t._compress(e.begin, e.end);
}), { fastGap: AD, fastgap: vD } = L(["fastGap", "fastgap"], function(e, t) {
  const n = function(s) {
    const i = s.begin.sam(), u = s.begin.sub(i).mul(e).min(1), o = s.end.sub(i).mul(e).min(1);
    if (!(u >= 1))
      return new tt(i.add(u), i.add(o));
  }, r = function(s) {
    const i = s.part.begin, u = s.part.end, o = i.sam(), a = i.sub(o).div(e).min(1), c = u.sub(o).div(e).min(1), l = new tt(o.add(a), o.add(c)), p = s.whole ? new tt(
      l.begin.sub(i.sub(s.whole.begin).div(e)),
      l.end.add(s.whole.end.sub(u).div(e))
    ) : void 0;
    return new Xe(p, l, s.value, s.context);
  };
  return t.withQuerySpanMaybe(n).withHap(r).splitQueries();
}), CD = L("focus", function(e, t, n) {
  return e = H(e), t = H(t), n._early(e.sam())._fast(H(1).div(t.sub(e)))._late(e);
}), { focusSpan: PD, focusspan: DD } = L(["focusSpan", "focusspan"], function(e, t) {
  return t._focus(e.begin, e.end);
}), FD = L("ply", function(e, t) {
  const n = t.fmap((r) => We(r)._fast(e)).squeezeJoin();
  return kt && (n._steps = H(e).mulmaybe(t._steps)), n;
}), xD = L(
  "fast",
  function(e, t) {
    return e === 0 ? Ve : (e = H(e), t.withQueryTime((r) => r.mul(e)).withHapTime((r) => r.div(e)).setSteps(t._steps));
  },
  !0,
  !0
), { slow: ED, sparsity: wD } = L(["slow", "sparsity"], function(e, t) {
  return e === 0 ? Ve : t._fast(H(1).div(e));
}), SD = L("inside", function(e, t, n) {
  return t(n._slow(e))._fast(e);
}), BD = L("outside", function(e, t, n) {
  return t(n._fast(e))._slow(e);
}), _D = L("lastOf", function(e, t, n) {
  const r = Array(e - 1).fill(n);
  return r.push(t(n)), ko(...r);
}), { firstOf: kD, every: VD } = L(["firstOf", "every"], function(e, t, n) {
  const r = Array(e - 1).fill(n);
  return r.unshift(t(n)), ko(...r);
}), TD = L("apply", function(e, t) {
  return e(t);
}), LD = L("cpm", function(e, t) {
  return t._fast(e / 60 / 1);
}), ND = L(
  "early",
  function(e, t) {
    return e = H(e), t.withQueryTime((n) => n.add(e)).withHapTime((n) => n.sub(e));
  },
  !0,
  !0
), r0 = L(
  "late",
  function(e, t) {
    return e = H(e), t._early(H(0).sub(e));
  },
  !0,
  !0
), ID = L("zoom", function(e, t, n) {
  if (t = H(t), e = H(e), e.gte(t))
    return It;
  const r = t.sub(e), s = kt ? n._steps?.mulmaybe(r) : void 0;
  return n.withQuerySpan((i) => i.withCycle((u) => u.mul(r).add(e))).withHapSpan((i) => i.withCycle((u) => u.sub(e).div(r))).splitQueries().setSteps(s);
}), { zoomArc: ZD, zoomarc: GD } = L(["zoomArc", "zoomarc"], function(e, t) {
  return t.zoom(e.begin, e.end);
}), RD = L(
  "bite",
  (e, t, n) => t.fmap((r) => (s) => {
    const i = H(r).div(s).mod(1), u = i.add(H(1).div(s));
    return n.zoom(i, u);
  }).appLeft(e).squeezeJoin(),
  !1
), { isobite: XD, cyclestruct: WD, cycleStruct: zD } = L(
  ["isobite", "cyclestruct", "cycleStruct"],
  (e, t) => {
    const n = new W((s) => {
      const i = e.withQuerySpan((o) => o.begin.wholeCycle()).query(s).filter((o) => o.value != 0).sort((o, a) => o.whole.begin - a.whole.begin).map((o, a) => o.withValue((c) => a)), u = [];
      for (const o of i) {
        const a = s.span.intersection(o.part);
        a && u.push(new Xe(o.whole, a, o.value, o.context));
      }
      return u;
    }).splitQueries(), r = new W((s) => {
      const i = e.withQuerySpan((u) => u.begin.wholeCycle()).query(s).filter((u) => u.value != 0).length;
      return [new Xe(s.span.begin.wholeCycle(), s.span, i, {})];
    }).splitQueries();
    return t.fast(r).bite(r, n);
  },
  !1
), OD = L(
  "linger",
  function(e, t) {
    return e == 0 ? Ve : e < 0 ? t._zoom(e.add(1), 1)._slow(e) : t._zoom(0, e)._slow(e);
  },
  !0,
  !0
), { segment: jD, seg: KD } = L(["segment", "seg"], function(e, t) {
  return t.struct(We(!0)._fast(e)).setSteps(e);
}), HD = L(
  "swingBy",
  (e, t, n) => n.inside(t, r0(qe(Zu(0, Ve), Zu(Ve, e / 2).late(e / 2))))
), YD = L("swing", (e, t) => t.swingBy(1 / 3, e)), { invert: qD, inv: UD } = L(
  ["invert", "inv"],
  function(e) {
    return e.fmap((t) => !t);
  },
  !0,
  !0
), $D = L("when", function(e, t, n) {
  return e ? t(n) : n;
}), JD = L("off", function(e, t, n) {
  return qe(n, t(n.late(e)));
}), QD = L("brak", function(e) {
  return e.when(Vn(!1, !0), (t) => Dt(t, Ve)._late(0.25));
}), s0 = L(
  "rev",
  function(e) {
    const t = function(n) {
      const r = n.span, s = r.begin.sam(), i = r.begin.nextSam(), u = function(a) {
        const c = a.withTime((p) => s.add(i.sub(p))), l = c.begin;
        return c.begin = c.end, c.end = l, c;
      };
      return e.query(n.setSpan(u(r))).map((a) => a.withSpan(u));
    };
    return new W(t).splitQueries();
  },
  !1,
  !0
), e5 = L("revv", function(e) {
  const t = (n) => new tt(H(0).sub(n.end), H(0).sub(n.begin));
  return e.withQuerySpan(t).withHapSpan(t);
}), t5 = L("pressBy", function(e, t) {
  return t.fmap((n) => We(n).compress(e, 1)).squeezeJoin();
}), n5 = L("press", function(e) {
  return e._pressBy(0.5);
});
W.prototype.hush = function() {
  return Ve;
};
const r5 = L(
  "palindrome",
  function(e) {
    return e.lastOf(2, s0);
  },
  !0,
  !0
), { echoWith: s5, echowith: i5, stutWith: u5, stutwith: o5 } = L(
  ["echoWith", "echowith", "stutWith", "stutwith"],
  function(e, t, n, r) {
    return qe(...Ds(0, e - 1).map((s) => n(r.late(H(t).mul(s)), s)));
  }
), i0 = L("applyN", function(e, t, n) {
  let r = n;
  for (let s = 0; s < e; s++)
    r = t(r);
  return r;
}), a5 = L(["plyWith", "plywith"], function(e, t, n) {
  const r = n.fmap((s) => ds(...Ds(0, e - 1).map((i) => i0(i, t, s)))._fast(e)).squeezeJoin();
  return kt && (r._steps = H(e).mulmaybe(n._steps)), r;
}), c5 = L(["plyForEach", "plyforeach"], function(e, t, n) {
  const r = n.fmap((s) => ds(ds(We(s), ...Ds(1, e - 1).map((i) => t(We(s), i))))._fast(e)).squeezeJoin();
  return kt && (r._steps = H(e).mulmaybe(n._steps)), r;
}), Vo = function(e, t, n = !1) {
  return e = H(e), Vn(
    ...Ds(0, e.sub(1)).map(
      (r) => n ? t.late(H(r).div(e)) : t.early(H(r).div(e))
    )
  );
}, l5 = L(
  "iter",
  function(e, t) {
    return Vo(e, t, !1);
  },
  !0,
  !0
), { iterBack: h5, iterback: f5 } = L(
  ["iterBack", "iterback"],
  function(e, t) {
    return Vo(e, t, !0);
  },
  !0,
  !0
), { repeatCycles: p5 } = L(
  "repeatCycles",
  function(e, t) {
    return new W(function(n) {
      const r = n.span.begin.sam(), s = r.div(e).sam(), i = r.sub(s);
      return n = n.withSpan((u) => u.withTime((o) => o.sub(i))), t.query(n).map((u) => u.withSpan((o) => o.withTime((a) => a.add(i))));
    }).splitQueries();
  },
  !0,
  !0
), To = function(e, t, n, r = !1, s = !1) {
  const i = Array(e - 1).fill(!1);
  i.unshift(!0);
  const u = Vo(e, Gt(...i), !r);
  return s || (n = n.repeatCycles(e)), n.when(u, t);
}, { chunk: d5, slowchunk: m5, slowChunk: g5 } = L(
  ["chunk", "slowchunk", "slowChunk"],
  function(e, t, n) {
    return To(e, t, n, !1, !1);
  },
  !0,
  !0
), { chunkBack: y5, chunkback: b5 } = L(
  ["chunkBack", "chunkback"],
  function(e, t, n) {
    return To(e, t, n, !0);
  },
  !0,
  !0
), { fastchunk: M5, fastChunk: A5 } = L(
  ["fastchunk", "fastChunk"],
  function(e, t, n) {
    return To(e, t, n, !1, !0);
  },
  !0,
  !0
), { chunkinto: v5, chunkInto: C5 } = L(["chunkinto", "chunkInto"], function(e, t, n) {
  return n.into(Dt(!0, ...Array(e - 1).fill(!1))._iterback(e), t);
}), { chunkbackinto: P5, chunkBackInto: D5 } = L(["chunkbackinto", "chunkBackInto"], function(e, t, n) {
  return n.into(
    Dt(!0, ...Array(e - 1).fill(!1))._iter(e)._early(1),
    t
  );
}), F5 = L(
  "bypass",
  function(e, t) {
    return e = !!parseInt(e), e ? Ve : t;
  },
  !0,
  !0
), { ribbon: x5, rib: E5 } = L(
  ["ribbon", "rib"],
  (e, t, n) => n.early(e).restart(We(1).slow(t))
);
W.prototype.tag = function(e) {
  return this.withContext((t) => ({ ...t, tags: (t.tags || []).concat([e]) }));
};
const w5 = L("filter", (e, t) => t.withHaps((n) => n.filter(e))), S5 = L("filterWhen", (e, t) => t.filter((n) => e(n.whole.begin))), B5 = L(
  "within",
  (e, t, n, r) => qe(
    n(r.filterWhen((s) => s.cyclePos() >= e && s.cyclePos() <= t)),
    r.filterWhen((s) => s.cyclePos() < e || s.cyclePos() > t)
  )
);
W.prototype.stepJoin = function() {
  const e = this, t = Vt(...Ru(Xu(e.queryArc(0, 1))))._steps, n = function(r) {
    const i = e.early(r.span.begin.sam()).query(r.setSpan(new tt(H(0), H(1))));
    return Vt(...Ru(Xu(i))).query(r);
  };
  return new W(n, t);
};
W.prototype.stepBind = function(e) {
  return this.fmap(e).stepJoin();
};
function Ru(e) {
  const t = e.filter((i, u) => u.hasSteps).reduce((i, u) => i.add(u), H(0)), n = hr(e.map((i, u) => u._steps)).reduce(
    (i, u) => i.add(u),
    H(0)
  ), r = t.eq(0) ? void 0 : n.div(t);
  function s(i, u) {
    return u._steps === void 0 ? [i.mulmaybe(r), u] : [u._steps, u];
  }
  return e.map((i) => s(...i));
}
function Xu(e) {
  const t = En(e.map((s) => [s.part.begin, s.part.end])), n = zl([H(0), H(1), ...t]);
  return Wl(n).map((s) => [
    s[1].sub(s[0]),
    qe(...u0(new tt(...s), e).map((i) => i.value.withHap((u) => u.setContext(u.combineContext(i)))))
  ]);
}
function u0(e, t) {
  return hr(t.map((n) => o0(e, n)));
}
function o0(e, t) {
  const n = e.intersection(t.part);
  if (n != null)
    return new Xe(t.whole, n, t.value, t.context);
}
const a0 = L("pace", function(e, t) {
  return t._steps === void 0 ? t : t._steps.eq(H(0)) ? It : t._fast(H(e).div(t._steps)).setSteps(e);
});
function c0(e, ...t) {
  const n = t.map((s) => Gu(s));
  if (n.length == 0)
    return Ve;
  e == 0 && (e = n[0][1]);
  const r = [];
  for (const s of n)
    s[1] != 0 && (e == s[1] ? r.push(s[0]) : r.push(s[0]._fast(H(e).div(H(s[1])))));
  return qe(...r);
}
function bi(...e) {
  if (Array.isArray(e[0]))
    return c0(0, ...e);
  if (e = e.filter((r) => r.hasSteps), e.length == 0)
    return Ve;
  const t = Ht(...e.map((r) => r._steps));
  if (t.eq(H(0)))
    return It;
  const n = qe(...e.map((r) => r.pace(t)));
  return n._steps = t, n;
}
function Vt(...e) {
  if (e.length === 0)
    return It;
  const t = (u) => Array.isArray(u) ? u : [u._steps ?? 1, u];
  if (e = e.map(t), e.find((u) => u[0] === void 0)) {
    const u = e.map((a) => a[0]).filter((a) => a !== void 0);
    if (u.length === 0)
      return Dt(...e.map((a) => a[1]));
    if (u.length === e.length)
      return It;
    const o = u.reduce((a, c) => a.add(c), H(0)).div(u.length);
    for (let a of e)
      a[0] === void 0 && (a[0] = o);
  }
  if (e.length == 1)
    return O(e[0][1]).withSteps((o) => e[0][0]);
  const n = e.map((u) => u[0]).reduce((u, o) => u.add(o), H(0));
  let r = H(0);
  const s = [];
  for (const [u, o] of e) {
    if (H(u).eq(0))
      continue;
    const a = r.add(u);
    s.push(O(o)._compress(r.div(n), a.div(n))), r = a;
  }
  const i = qe(...s);
  return i._steps = n, i;
}
function l0(...e) {
  e = e.map((s) => Array.isArray(s) ? s.map(O) : [O(s)]);
  const t = Ht(...e.map((s) => H(s.length)));
  let n = [];
  for (let s = 0; s < t; ++s)
    n.push(...e.map((i) => i.length == 0 ? Ve : i[s % i.length]));
  n = n.filter((s) => s.hasSteps && s._steps > 0);
  const r = n.reduce((s, i) => s.add(i._steps), H(0));
  return n = Vt(...n), n._steps = r, n;
}
const h0 = Tr("take", function(e, t) {
  if (!t.hasSteps || t._steps.lte(0) || (e = H(e), e.eq(0)))
    return It;
  const n = e < 0;
  n && (e = e.abs());
  const r = e.div(t._steps);
  return r.lte(0) ? It : r.gte(1) ? t : n ? t.zoom(H(1).sub(r), 1) : t.zoom(0, r);
}), f0 = Tr("drop", function(e, t) {
  return t.hasSteps ? (e = H(e), e.lt(0) ? t.take(t._steps.add(e)) : t.take(H(0).sub(t._steps.sub(e)))) : It;
}), p0 = Tr("extend", function(e, t) {
  return t.fast(e).expand(e);
}), _5 = Tr("replicate", function(e, t) {
  return t.repeatCycles(e).fast(e).expand(e);
}), d0 = Tr("expand", function(e, t) {
  return t.withSteps((n) => n.mul(H(e)));
}), m0 = Tr("contract", function(e, t) {
  return t.withSteps((n) => n.div(H(e)));
});
W.prototype.shrinklist = function(e) {
  const t = this;
  if (!t.hasSteps)
    return [t];
  let [n, r] = Array.isArray(e) ? e : [e, t._steps];
  if (n = H(n), r === 0 || n === 0)
    return [t];
  const s = n > 0, i = [];
  if (s) {
    const u = H(1).div(t._steps).mul(n);
    for (let o = 0; o < r; ++o) {
      const a = u.mul(o);
      if (a.gt(1))
        break;
      i.push([a, 1]);
    }
  } else {
    n = H(0).sub(n);
    const u = H(1).div(t._steps).mul(n);
    for (let o = 0; o < r; ++o) {
      const a = H(1).sub(u.mul(o));
      if (a.lt(0))
        break;
      i.push([H(0), a]);
    }
  }
  return i.map((u) => t.zoom(...u));
};
const g0 = (e, t) => t.shrinklist(e);
W.prototype.growlist = function(e) {
  return this.shrinklist(e).reverse();
};
const k5 = (e, t) => t.growlist(e), y0 = L(
  "shrink",
  function(e, t) {
    if (!t.hasSteps)
      return It;
    const n = t.shrinklist(e), r = Vt(...n);
    return r._steps = n.reduce((s, i) => s.add(i._steps), H(0)), r;
  },
  !0,
  !1,
  (e) => e.stepJoin()
), V5 = L(
  "grow",
  function(e, t) {
    if (!t.hasSteps)
      return It;
    const n = t.shrinklist(H(0).sub(e));
    n.reverse();
    const r = Vt(...n);
    return r._steps = n.reduce((s, i) => s.add(i._steps), H(0)), r;
  },
  !0,
  !1,
  (e) => e.stepJoin()
), b0 = function(e, ...t) {
  return e.tour(...t);
};
W.prototype.tour = function(...e) {
  return Vt(
    ...[].concat(
      ...e.map((t, n) => [...e.slice(0, e.length - n), this, ...e.slice(e.length - n)]),
      this,
      ...e
    )
  );
};
const M0 = function(...e) {
  e = e.filter((r) => r.hasSteps);
  const t = Vn(...e.map((r) => r._slow(r._steps))), n = Ht(...e.map((r) => r._steps));
  return t._fast(n).setSteps(n);
}, T5 = Vt, Lo = Vt, L5 = Vt, N5 = l0, I5 = bi;
W.prototype.s_polymeter = W.prototype.polymeter;
const Z5 = y0;
W.prototype.s_taper = W.prototype.shrink;
const G5 = g0;
W.prototype.s_taperlist = W.prototype.shrinklist;
const R5 = h0;
W.prototype.s_add = W.prototype.take;
const X5 = f0;
W.prototype.s_sub = W.prototype.drop;
const W5 = d0;
W.prototype.s_expand = W.prototype.expand;
const z5 = p0;
W.prototype.s_extend = W.prototype.extend;
const O5 = m0;
W.prototype.s_contract = W.prototype.contract;
const j5 = b0;
W.prototype.s_tour = W.prototype.tour;
const K5 = M0;
W.prototype.s_zip = W.prototype.zip;
const H5 = a0;
W.prototype.steps = W.prototype.pace;
const Y5 = (e) => We(1).withValue(() => O(e())).innerJoin(), q5 = (e) => (t, n, r) => {
  t = H(t).mod(n), n = H(n);
  const s = t.div(n), i = t.add(1).div(n);
  return e(r.fmap((u) => We(u)._compress(s, i)));
}, { beat: U5 } = L(
  ["beat"],
  q5((e) => e.innerJoin())
), No = (e, t, n) => {
  n = H(n);
  const r = H(1).div(e.length), s = (o) => {
    const a = [];
    for (const [c, l] of o.entries())
      l && a.push([H(c).div(o.length), l]);
    return a;
  }, i = gi(
    ([o, a], [c, l]) => {
      const p = n.mul(c - o).add(o), d = p.add(r);
      return new tt(p, d);
    },
    s(e),
    s(t)
  );
  function u(o) {
    const a = o.span.begin.sam(), c = o.span.cycleArc(), l = [];
    for (const p of i) {
      const d = p.intersection(c);
      d !== void 0 && l.push(
        new Xe(
          p.withTime((g) => g.add(a)),
          d.withTime((g) => g.add(a)),
          !0
        )
      );
    }
    return l;
  }
  return new W(u).splitQueries();
}, $5 = (e, t, n) => (e = O(e), t = O(t), n = O(n), e.innerBind((r) => t.innerBind((s) => n.innerBind((i) => No(r, s, i))))), Io = (e) => {
  let n = We(Pe((...r) => r, null, e.length));
  for (const r of e) n = n.appBoth(O(r));
  return n;
}, Mi = (e) => Array.isArray(e) ? Io(e) : O(e);
W.prototype.partials = function(e) {
  return this.withValue((t) => (n) => ({ ...t, partials: n })).appLeft(Mi(e));
};
const J5 = (e) => Mi(e).as("partials");
W.prototype.phases = function(e) {
  return this.withValue((t) => (n) => ({ ...t, phases: n })).appLeft(Mi(e));
};
const Q5 = (e) => Mi(e).as("phases");
W.prototype.FX = function(...e) {
  return e = e.map(O), this.withValue((t) => (n) => {
    const r = t.FX ?? [];
    return { ...t, FX: r.concat(n) };
  }).appLeft(Io(e));
};
const e9 = (e) => {
  let n = We(Pe((...r) => r, null, e.length));
  for (const r of e) n = n.appLeft(r);
  return n;
};
W.prototype.worklet = function(e, ...t) {
  return t = t.map(O), this.outerBind((n) => e9(t).withValue((r) => {
    const s = n.workletInputs ?? [];
    return { ...n, workletSrc: e, workletInputs: s.concat(r) };
  }));
};
const t9 = (...e) => We({}).worklet(...e), n9 = (e, t = 10, n = 0) => (Array.isArray(e) && (e = Gt(e)), e = O(e), t = O(t), n = O(n), n.withValue((r) => t.withValue((s) => e.withValue((i) => {
  let u = [], o = i;
  for (; o > 0; )
    u.unshift(o % s), o = Math.floor(o / s);
  return r && u.length > r && (u = u.slice(-1 * r)), Gt(u);
}).squeezeJoin()).squeezeJoin()).squeezeJoin()), r9 = function(e, t) {
  const [n, r] = e, [s, i] = t, [u, o] = Do(r, s);
  return [
    [r, n - r],
    [gi((a, c) => a.concat(c), u, i), o]
  ];
}, s9 = function(e, t) {
  const [n, r] = e, [s, i] = t, [u, o] = Do(n, i);
  return [
    [n, r - n],
    [gi((c, l) => c.concat(l), s, u), o]
  ];
}, A0 = function(e, t) {
  const [n, r] = e;
  return Math.min(n, r) <= 1 ? [e, t] : A0(...n > r ? r9(e, t) : s9(e, t));
}, Zo = function(e, t) {
  const n = e < 0, r = Math.abs(e), s = t - r, i = Array(r).fill([1]), u = Array(s).fill([0]), o = A0([r, s], [i, u]), a = En(o[1][0]).concat(En(o[1][1]));
  return n ? a.map((c) => 1 - c) : a;
}, v0 = function(e, t, n) {
  const r = Zo(e, t);
  return n ? vo(r, -n) : r;
}, i9 = function(e, t, n, r) {
  var s = v0(e, t, 0);
  const i = s.indexOf(1);
  s = vo(s, i), t = Math.abs(t);
  const u = s.join("").split("1").slice(1).map((o) => [o.length + 1, !0]);
  return r.struct(Lo(...u).late(H(n + i).div(t)));
}, xs = function(e, t, n, r) {
  if (t === 0 || e === 0)
    return Ve;
  const s = Math.ceil(Math.abs(e) / Math.abs(t)), i = s * t;
  return i < 0 ? i9(e, -i, n, r.fast(s)).slow(s) : r.fast(s).struct(v0(e, i, n)).slow(s);
}, u9 = L("euclid", function(e, t, n) {
  return xs(e, t, 0, n);
}), o9 = L("bjork", function(e, t) {
  Array.isArray(e) || (e = [e]);
  const [n, r = n, s = 0] = e;
  return xs(n, r, s, t);
}), { euclidrot: a9, euclidRot: c9 } = L(["euclidrot", "euclidRot"], function(e, t, n, r) {
  return xs(e, t, n, r);
}), l9 = L(["euclidLegato"], function(e, t, n) {
  return xs(e, -t, 0, n);
}), h9 = L(["euclidLegatoRot"], function(e, t, n, r) {
  return xs(e, -t, n, r);
}), { euclidish: f9, eish: p9 } = L(["euclidish", "eish"], function(e, t, n, r) {
  const s = No(Zo(e, t), new Array(e).fill(1), n);
  return r.struct(s).setSteps(t);
});
let os = {};
const C0 = function() {
  P0();
}, P0 = function() {
  os = {};
}, d9 = L(
  "timeline",
  function(e, t) {
    e = O(e);
    const n = function(r) {
      const s = !!r.controls.cyclist, i = e.query(r), u = [];
      for (const o of i) {
        const a = o.value;
        let c;
        if (a === 0)
          c = 0;
        else if (a in os)
          c = os[a];
        else {
          const p = o.wholeOrPart();
          !s || r.span.begin.lt(p.midpoint()) ? c = p.begin : c = p.end;
        }
        s && (os[a] = c, a !== 0 && delete os[-a]);
        const l = t.late(c).query(r.setSpan(o.part)).map((p) => p.setContext(p.combineContext(o)));
        u.push(...l);
      }
      return u;
    };
    return new W(n, t._steps);
  },
  !1
), yn = function(e, t, n = !0) {
  const r = Array.isArray(e), s = Object.keys(e).length;
  return e = Kl(e, O), s === 0 ? Ve : t.fmap((i) => {
    let u = i;
    return r && (u = n ? Math.round(u) % s : yi(Math.round(u), 0, e.length - 1)), e[u];
  });
}, D0 = function(e, t) {
  return Array.isArray(t) && ([t, e] = [e, t]), m9(e, t);
}, m9 = L("pick", function(e, t) {
  return yn(e, t, !1).innerJoin();
}), F0 = L("pickmod", function(e, t) {
  return yn(e, t, !0).innerJoin();
}), g9 = L("pickF", function(e, t, n) {
  return n.apply(D0(t, e));
}), y9 = L("pickmodF", function(e, t, n) {
  return n.apply(F0(t, e));
}), b9 = L("pickOut", function(e, t) {
  return yn(e, t, !1).outerJoin();
}), M9 = L("pickmodOut", function(e, t) {
  return yn(e, t, !0).outerJoin();
}), A9 = L("pickRestart", function(e, t) {
  return yn(e, t, !1).restartJoin();
}), v9 = L("pickmodRestart", function(e, t) {
  return yn(e, t, !0).restartJoin();
}), C9 = L("pickReset", function(e, t) {
  return yn(e, t, !1).resetJoin();
}), P9 = L("pickmodReset", function(e, t) {
  return yn(e, t, !0).resetJoin();
}), { inhabit: D9, pickSqueeze: F9 } = L(["inhabit", "pickSqueeze"], function(e, t) {
  return yn(e, t, !1).squeezeJoin();
}), { inhabitmod: x9, pickmodSqueeze: E9 } = L(["inhabitmod", "pickmodSqueeze"], function(e, t) {
  return yn(e, t, !0).squeezeJoin();
}), w9 = (e, t) => (t = t.map(O), t.length == 0 ? Ve : e.fmap((n) => {
  const r = lt(Math.round(n), t.length);
  return t[r];
}).squeezeJoin());
function S9(e) {
  return new W((t) => [new Xe(void 0, t.span, e)]);
}
const yt = (e) => {
  const t = (n) => [new Xe(void 0, n.span, e(n.span.begin, n.controls))];
  return new W(t);
}, Es = yt((e) => lt(e, 1)), Go = Es.toBipolar(), Ai = yt((e) => 1 - lt(e, 1)), Ro = Ai.toBipolar(), Xo = yt((e) => Math.sin(Math.PI * 2 * e)), x0 = Xo.fromBipolar(), B9 = x0._early(H(1).div(4)), _9 = Xo._early(H(1).div(4)), E0 = yt((e) => Math.floor(lt(e * 2, 2))), k9 = E0.toBipolar(), w0 = yt((e) => 1 - Math.floor(lt(e * 2, 2))), V9 = w0.toBipolar(), T9 = Dt(Es, Ai), L9 = Dt(Go, Ro), N9 = Dt(Ai, Es), I9 = Dt(Ro, Go), Z9 = yt(Dr);
let Wo = 0, zo = 0;
typeof window < "u" && document.addEventListener("mousemove", (e) => {
  Wo = e.clientY / document.body.clientHeight, zo = e.clientX / document.body.clientWidth;
});
const G9 = yt(() => Wo), R9 = yt(() => Wo), X9 = yt(() => zo), W9 = yt(() => zo), z9 = (e) => (e |= 0, e ^= e >>> 16, e = Math.imul(e, 2246822507), e ^= e >>> 13, e = Math.imul(e, 3266489909), e ^= e >>> 16, e >>> 0), O9 = (e) => Math.floor(e * 536870912), j9 = (e, t = 0, n = 0) => {
  const r = e >>> 0 >>> 0, s = Math.floor(e / 4294967296) >>> 0;
  let i = r ^ Math.imul(s ^ 2246822507, 3266489909);
  return i ^= Math.imul(t ^ 2135587861, 2654435769), i ^= Math.imul(n ^ 374761393, 668265261), i >>> 0;
}, gc = (e, t = 0, n = 0) => z9(j9(e, t, n)) / 4294967296, K9 = (e, t, n = 0) => {
  const r = O9(e);
  if (t === 1)
    return gc(r, 0, n);
  const s = new Array(t);
  for (let i = 0; i < t; i++) s[i] = gc(r, i, n);
  return s;
}, S0 = (e) => {
  const t = e << 13 ^ e, n = t >> 17 ^ t;
  return n << 5 ^ n;
}, H9 = (e) => e - Math.trunc(e), Y9 = (e) => S0(Math.trunc(H9(e / 300) * 536870912)), yc = (e) => e % 536870912 / 536870912, q9 = (e, t) => {
  if (t === 1)
    return Math.abs(yc(e));
  const n = [];
  for (let r = 0; r < t; r++)
    n.push(yc(e)), e = S0(e);
  return n;
}, U9 = (e, t) => q9(Y9(e), t);
let B0 = "legacy";
const Hn = (e, t = 1, n = 0) => B0 === "legacy" ? U9(e + n, t) : K9(e, t, n), $9 = (e = "legacy") => B0 = e, _0 = (e) => Es.range(0, e).round().segment(e), J9 = (e) => {
  const t = O(e).log2().floor().add(1);
  return k0(e, t);
}, k0 = (e, t = 16) => {
  t = O(t);
  const n = _0(t).mul(-1).add(t.sub(1));
  return O(e).segment(t).brshift(n).band(We(1));
}, Q9 = (e) => {
  const t = O(e).log2().floor().add(1);
  return V0(e, t);
}, V0 = (e, t = 16) => O(e).withValue((n) => (r) => {
  const s = [];
  for (let i = r - 1; i >= 0; i--)
    s.push(n >> i & 1);
  return s;
}).appLeft(O(t)), eF = (e) => yt((t, n) => (r) => Hn(t, r, n.randSeed).map(Math.abs)).appLeft(O(e)), T0 = (e) => yt((t, n) => {
  let r = Hn(t.floor().add(0.5), e, n.randSeed);
  Array.isArray(r) || (r = [r]);
  const s = r.map((u, o) => [u, o]).sort((u, o) => (u[0] > o[0]) - (u[0] < o[0])).map((u) => u[1]), i = lt(t.cyclePos().mul(e).floor(), e);
  return s[i];
})._segment(e), L0 = (e, t, n) => {
  const r = [...Array(t).keys()].map((s) => n.zoom(H(s).div(t), H(s + 1).div(t)));
  return e.fmap((s) => r[s].repeatCycles(t)._fast(t)).innerJoin();
}, tF = L("shuffle", (e, t) => L0(T0(e), e, t)), nF = L("scramble", (e, t) => L0(jo(e)._segment(e), e, t)), N0 = (e, t) => new W((n) => {
  let { randSeed: r, ...s } = n.controls;
  return r = e(r), t.query(n.setControls({ ...s, randSeed: r }));
}, t._steps), rF = L("seed", (e, t) => N0(() => e, t)), Et = yt((e, t) => Hn(e, 1, t.randSeed)), sF = Et.toBipolar(), Oo = (e) => Et.fmap((t) => t < e), iF = (e) => O(e).fmap(Oo).innerJoin(), uF = Oo(0.5), jo = (e) => Et.fmap((t) => Math.trunc(t * e)), oF = (e) => O(e).fmap(jo).innerJoin(), Ko = (e, t) => (t = t.map(O), t.length == 0 ? Ve : e.range(0, t.length).fmap((n) => {
  const r = Math.min(Math.max(Math.floor(n), 0), t.length - 1);
  return t[r];
})), vi = (e, t) => Ko(e, t).outerJoin(), Ci = (e, t) => Ko(e, t).innerJoin(), aF = (...e) => vi(Et, e), cF = (...e) => Ci(Et, e);
W.prototype.choose = function(...e) {
  return vi(this, e);
};
W.prototype.choose2 = function(...e) {
  return vi(this.fromBipolar(), e);
};
const I0 = (...e) => Ci(Et.segment(1), e), lF = I0, Z0 = function(e, ...t) {
  const n = t.map((o) => O(o[0])), r = [];
  let s = We(0);
  for (const o of t)
    s = s.add(o[1]), r.push(s);
  const i = e0(r), u = function(o) {
    const a = s.mul(o);
    return i.fmap((c) => (l) => n[c.findIndex((p) => p > l, c)]).appLeft(a);
  };
  return e.bind(u);
}, hF = (...e) => Z0(...e).outerJoin(), fF = (...e) => hF(Et, ...e), G0 = (...e) => Z0(Et.segment(1), ...e).innerJoin(), pF = G0;
function dF(e, t = 0) {
  let n = Math.floor(e), r = n + 1;
  const s = (c) => 6 * c ** 5 - 15 * c ** 4 + 10 * c ** 3, i = (c) => (l) => (p) => l + s(c) * (p - l), u = Hn(n, 1, t), o = Hn(r, 1, t);
  return i(e - n)(u)(o);
}
function mF(e, t = 0) {
  const n = Math.floor(e), r = n + 1, s = Hn(n, 1, t), i = Hn(r, 1, t), u = s + i, o = (e - n) / (r - n);
  return ((c, l, p) => c + p * (l - c))(s, u, o) / 2;
}
const gF = yt((e, t) => dF(e, t.randSeed)), yF = yt((e, t) => mF(e, t.randSeed)), bF = L("degradeByWith", (e, t, n) => (Fs(e) || (e = We(e)), n.fmap((r) => (s) => r).appLeft(e.filterValues((r) => r > t)))), MF = L(
  "degradeBy",
  function(e, t) {
    return t._degradeByWith(Et, e);
  },
  !0,
  !0
), AF = L("degrade", (e) => e._degradeBy(0.5), !0, !0), vF = L(
  "undegradeBy",
  function(e, t) {
    return t._degradeByWith(
      Et.fmap((n) => 1 - n),
      e
    );
  },
  !0,
  !0
), CF = L("undegrade", (e) => e._undegradeBy(0.5), !0, !0), PF = L("sometimesBy", function(e, t, n) {
  return O(e).fmap((r) => qe(n._degradeBy(r), t(n._undegradeBy(1 - r)))).innerJoin();
}), DF = L("sometimes", function(e, t) {
  return t._sometimesBy(0.5, e);
}), FF = L("someCyclesBy", function(e, t, n) {
  return O(e).fmap(
    (r) => qe(
      n._degradeByWith(Et._segment(1), r),
      t(n._degradeByWith(Et.fmap((s) => 1 - s)._segment(1), 1 - r))
    )
  ).innerJoin();
}), xF = L("someCycles", function(e, t) {
  return t._someCyclesBy(0.5, e);
}), EF = L("often", function(e, t) {
  return t.sometimesBy(0.75, e);
}), wF = L("rarely", function(e, t) {
  return t.sometimesBy(0.25, e);
}), SF = L("almostNever", function(e, t) {
  return t.sometimesBy(0.1, e);
}), BF = L("almostAlways", function(e, t) {
  return t.sometimesBy(0.9, e);
}), _F = L("never", function(e, t) {
  return t;
}), kF = L("always", function(e, t) {
  return e(t);
});
function Ho(e) {
  Array.isArray(e) === !1 && (e = [e]);
  const t = Ul();
  return e.every((n) => {
    const r = ql.get(n) ?? n;
    return t[r];
  });
}
const VF = L("whenKey", function(e, t, n) {
  return n.when(Ho(e), t);
}), TF = L("keyDown", function(e) {
  return e.fmap(Ho);
}), LF = new W(function(e) {
  return [new Xe(void 0, e.span, e.span.duration)];
}), R0 = new W(function(e) {
  return [new Xe(void 0, e.span, e.span.duration.div(e.controls?._cps ?? 0.5))];
}), NF = R0, X0 = new W(function(e) {
  return [new Xe(void 0, e.span, H(1).div(e.span.duration))];
}), IF = X0, ZF = new W(function(e) {
  const t = H(1).div(e.span.duration);
  return [new Xe(void 0, e.span, Math.log(t) / Math.log(2) + 1)];
}), GF = yt((e) => e.min(1)), RF = yt((e) => H(1).sub(e).max(0)), XF = L("smooth", (e) => new W((t) => {
  const n = e.query(t);
  if (!n.length)
    return n;
  const r = n.reduce((u, o) => o.whole.end.gt(u.whole.end) ? o : u);
  let s = [
    ...n,
    // Because the last hap in our query also needs to transition to the next value,
    // we query to find the next hap after the current last hap.
    // If that hap is outside of the smooth margin, we simply assume that there is no next hap (e.g. a rest).
    ...e.query(t.withSpan((u) => new tt(r.whole.end, r.whole.end)))
  ].sort((u, o) => u.whole.begin.compare(o.whole.begin)).filter((u, o, a) => o === a.length - 1 || u.whole.begin.ne(a[o + 1].whole.begin));
  const i = [];
  for (const u of n) {
    const o = s.find((a) => a.whole.begin.eq(u.whole.end));
    i.push(WF(t.span.begin, u, o));
  }
  return i;
}));
function WF(e, t, n) {
  let r, s, i;
  Array.isArray(t.value) ? (r = t.value[0], s = t.value[1], i = t.context) : (r = t.value, n === void 0 ? (s = t.value, i = t.context) : (s = Array.isArray(n.value) ? n.value[0] : n.value, i = t.combineContext(n))), typeof r == "string" && (r = qt(r)), typeof s == "string" && (s = qt(s));
  const u = e.sub(t.whole.begin).div(t.whole.end.sub(t.whole.begin));
  return new Xe(t.whole, t.part, r + (s - r) * (u.lt(0) ? 0 : u), i);
}
ct("🌀 @strudel/pattern loaded 🌀");
globalThis._strudelLoaded && console.warn(
  `@strudel/pattern was loaded more than once...
This might happen when you have multiple versions of strudel installed. 
Please check with "npm ls @strudel/pattern".`
);
globalThis._strudelLoaded = !0;
function Pi(e) {
  let t = Array.isArray(e);
  e = t ? e : [e];
  const n = e[0], r = (i) => {
    let u;
    if (typeof i == "object" && i.value !== void 0 && (u = { ...i }, i = i.value, delete u.value), t && Array.isArray(i)) {
      const o = u || {};
      return i.forEach((a, c) => {
        c < e.length && (o[e[c]] = a);
      }), o;
    } else return u ? (u[n] = i, u) : { [n]: i };
  }, s = function(i, u) {
    return u ? typeof i > "u" ? u.fmap(r) : u.set(O(i).withValue(r)) : O(i).withValue(r);
  };
  return W.prototype[n] = function(i) {
    return s(i, this);
  }, s;
}
const ms = /* @__PURE__ */ new Map();
function W0(e) {
  return ms.has(e);
}
function F(e, ...t) {
  const n = Array.isArray(e) ? e[0] : e;
  let r = {};
  return r[n] = Pi(e), ms.set(n, n), t.forEach((s) => {
    r[s] = r[n], ms.set(s, n), W.prototype[s] = W.prototype[n];
  }), r;
}
L("sdbus", function(e, t, n, r) {
  return r[t]("c" + e).withValue((s) => {
    const i = { ...s };
    return i["^" + t] = [e, n], i;
  });
});
function bn(e, t, ...n) {
  e = Array.isArray(e) ? e : [e];
  let r = {};
  for (let s = 1; s <= t; s++) {
    let i = [...n], u = [...e];
    if (s === 1) {
      const a = i.map((l) => `${l}1`), c = [`${u[0]}1`];
      i = i.concat(a).concat(c);
    } else
      i = i.map((a) => `${a}${s}`), u = u.map((a) => `${a}${s}`);
    const o = F(u, ...i);
    r = { ...r, ...o };
  }
  return r;
}
const { s: z0, sound: O0 } = F(["s", "n", "gain"], "sound"), { wt: j0, wavetablePosition: K0 } = F("wt", "wavetablePosition"), { wtenv: H0 } = F("wtenv"), { wtattack: Y0, wtatt: q0 } = F("wtattack", "wtatt"), { wtdecay: U0, wtdec: $0 } = F("wtdecay", "wtdec"), { wtsustain: J0, wtsus: Q0 } = F("wtsustain", "wtsus"), { wtrelease: eh, wtrel: th } = F("wtrelease", "wtrel"), { wtrate: nh } = F("wtrate"), { wtsync: rh } = F("wtsync"), { wtdepth: sh } = F("wtdepth"), { wtshape: ih } = F("wtshape"), { wtdc: uh } = F("wtdc"), { wtskew: oh } = F("wtskew"), { warp: ah, wavetableWarp: ch } = F("warp", "wavetableWarp"), { warpattack: lh, warpatt: hh } = F("warpattack", "warpatt"), { warpdecay: fh, warpdec: ph } = F("warpdecay", "warpdec"), { warpsustain: dh, warpsus: mh } = F("warpsustain", "warpsus"), { warprelease: gh, warprel: yh } = F("warprelease", "warprel"), { warprate: bh } = F("warprate"), { warpdepth: Mh } = F("warpdepth"), { warpshape: Ah } = F("warpshape"), { warpdc: vh } = F("warpdc"), { warpskew: Ch } = F("warpskew"), { warpmode: Ph, wavetableWarpMode: Dh } = F("warpmode", "wavetableWarpMode"), { wtphaserand: Fh, wavetablePhaseRand: xh } = F("wtphaserand", "wavetablePhaseRand"), { warpenv: Eh } = F("warpenv"), { warpsync: wh } = F("warpsync"), { source: Sh, src: Bh } = F("source", "src"), { n: _h } = F("n"), { i: kh } = F("i"), { note: Vh } = F(["note", "n"]), { accelerate: Th } = F("accelerate"), { velocity: Lh, vel: Nh } = F("velocity", "vel"), { gain: Ih } = F("gain"), { postgain: Zh } = F("postgain"), { amp: Gh } = F("amp"), { fmh: Rh, fmh1: Xh, fmh2: Wh, fmh3: zh, fmh4: Oh, fmh5: jh, fmh6: Kh, fmh7: Hh, fmh8: Yh } = bn(["fmh", "fmi"], 8, "fmh"), { fmi: qh, fmi1: Uh, fmi2: $h, fmi3: Jh, fmi4: Qh, fmi5: ef, fmi6: tf, fmi7: nf, fmi8: rf, fm: sf, fm1: uf, fm2: of, fm3: af, fm4: cf, fm5: lf, fm6: hf, fm7: ff, fm8: pf } = bn(["fmi", "fmh"], 8, "fm"), { fmenv: df, fmenv1: mf, fmenv2: gf, fmenv3: yf, fmenv4: bf, fmenv5: Mf, fmenv6: Af, fmenv7: vf, fmenv8: Cf, fme: Pf } = bn(
  "fmenv",
  8,
  "fme"
), {
  fmattack: Df,
  fmattack1: Ff,
  fmattack2: xf,
  fmattack3: Ef,
  fmattack4: wf,
  fmattack5: Sf,
  fmattack6: Bf,
  fmattack7: _f,
  fmattack8: kf,
  fmatt: Vf,
  fmatt1: Tf,
  fmatt2: Lf,
  fmatt3: Nf,
  fmatt4: If,
  fmatt5: Zf,
  fmatt6: Gf,
  fmatt7: Rf,
  fmatt8: Xf
} = bn("fmattack", 8, "fmatt"), { fmwave: Wf, fmwave1: zf, fmwave2: Of, fmwave3: jf, fmwave4: Kf, fmwave5: Hf, fmwave6: Yf, fmwave7: qf, fmwave8: Uf } = bn(
  "fmwave",
  8
), {
  fmdecay: $f,
  fmdecay1: Jf,
  fmdecay2: Qf,
  fmdecay3: ep,
  fmdecay4: tp,
  fmdecay5: np,
  fmdecay6: rp,
  fmdecay7: sp,
  fmdecay8: ip,
  fmdec: up,
  fmdec1: op,
  fmdec2: ap,
  fmdec3: cp,
  fmdec4: lp,
  fmdec5: hp,
  fmdec6: fp,
  fmdec7: pp,
  fmdec8: dp
} = bn("fmdecay", 8, "fmdec"), {
  fmsustain: mp,
  fmsustain1: gp,
  fmsustain2: yp,
  fmsustain3: bp,
  fmsustain4: Mp,
  fmsustain5: Ap,
  fmsustain6: vp,
  fmsustain7: Cp,
  fmsustain8: Pp,
  fmsus: Dp,
  fmsus1: Fp,
  fmsus2: xp,
  fmsus3: Ep,
  fmsus4: wp,
  fmsus5: Sp,
  fmsus6: Bp,
  fmsus7: _p,
  fmsus8: kp
} = bn("fmsustain", 8, "fmsus"), {
  fmrelease: Vp,
  fmrelease1: Tp,
  fmrelease2: Lp,
  fmrelease3: Np,
  fmrelease4: Ip,
  fmrelease5: Zp,
  fmrelease6: Gp,
  fmrelease7: Rp,
  fmrelease8: Xp,
  fmrel: Wp,
  fmrel1: zp,
  fmrel2: Op,
  fmrel3: jp,
  fmrel4: Kp,
  fmrel5: Hp,
  fmrel6: Yp,
  fmrel7: qp,
  fmrel8: Up
} = bn("fmrelease", 8, "fmrel");
for (let e = 0; e <= 8; e++)
  for (let t = 0; t <= 8; t++)
    F(`fmi${e}${t}`, `fm${e}${t}`);
const { bank: $p } = F("bank"), { chorus: Jp } = F("chorus"), { analyze: Qp } = F("analyze"), { fft: ed } = F("fft"), { attack: td, att: nd } = F("attack", "att"), { decay: rd, dec: sd } = F("decay", "dec"), { sustain: id, sus: ud } = F("sustain", "sus"), { release: od, rel: ad } = F("release", "rel"), { hold: cd } = F("hold"), { bandf: ld, bpf: hd, bp: fd } = F(["bandf", "bandq", "bpenv"], "bpf", "bp"), { bandq: pd, bpq: dd } = F("bandq", "bpq"), { begin: md } = F("begin"), { end: gd } = F("end"), { loop: yd } = F("loop"), { loopBegin: bd, loopb: Md } = F("loopBegin", "loopb"), { loopEnd: Ad, loope: vd } = F("loopEnd", "loope"), { crush: Cd } = F("crush"), { coarse: Pd } = F("coarse"), { tremolo: Dd, trem: Fd } = F(["tremolo", "tremolodepth", "tremoloskew", "tremolophase"], "trem"), { tremolosync: xd } = F(
  ["tremolosync", "tremolodepth", "tremoloskew", "tremolophase"],
  "tremsync"
), { tremolodepth: Ed } = F("tremolodepth", "tremdepth"), { tremoloskew: wd } = F("tremoloskew", "tremskew"), { tremolophase: Sd } = F("tremolophase", "tremphase"), { tremoloshape: Bd } = F("tremoloshape", "tremshape"), { drive: _d } = F("drive"), { duck: kd } = F("duckorbit", "duck"), { duckdepth: Vd } = F("duckdepth"), { duckonset: Td } = F("duckonset", "duckons"), { duckattack: Ld } = F("duckattack", "duckatt", "datt"), { byteBeatExpression: Nd, bbexpr: Id } = F("byteBeatExpression", "bbexpr", "bb"), { byteBeatStartTime: Zd, bbst: Gd } = F("byteBeatStartTime", "bbst"), { channels: Rd, ch: Xd } = F("channels", "ch"), { pw: Wd } = F(["pw", "pwrate", "pwsweep"]), { pwrate: zd } = F("pwrate", "pwr"), { pwsweep: Od } = F("pwsweep", "pws"), { phaserrate: jd, ph: Kd, phaser: Hd } = F(
  ["phaserrate", "phaserdepth", "phasercenter", "phasersweep"],
  "ph",
  "phaser"
), { phasersweep: Yd, phs: qd } = F("phasersweep", "phs"), { phasercenter: Ud, phc: $d } = F("phasercenter", "phc"), { phaserdepth: Jd, phd: Qd, phasdp: e1 } = F("phaserdepth", "phd", "phasdp"), { channel: t1 } = F("channel"), { cut: n1 } = F("cut"), { scut: r1, stackcut: s1 } = F("scut", "stackCut"), { cutoff: i1, ctf: u1, lpf: o1, lp: a1 } = F(["cutoff", "resonance", "lpenv"], "ctf", "lpf", "lp"), { lpenv: c1, lpe: l1 } = F("lpenv", "lpe"), { hpenv: h1, hpe: f1 } = F("hpenv", "hpe"), { bpenv: p1, bpe: d1 } = F("bpenv", "bpe"), { lpattack: m1, lpa: g1 } = F("lpattack", "lpa"), { hpattack: y1, hpa: b1 } = F("hpattack", "hpa"), { bpattack: M1, bpa: A1 } = F("bpattack", "bpa"), { lpdecay: v1, lpd: C1 } = F("lpdecay", "lpd"), { hpdecay: P1, hpd: D1 } = F("hpdecay", "hpd"), { bpdecay: F1, bpd: x1 } = F("bpdecay", "bpd"), { lpsustain: E1, lps: w1 } = F("lpsustain", "lps"), { hpsustain: S1, hps: B1 } = F("hpsustain", "hps"), { bpsustain: _1, bps: k1 } = F("bpsustain", "bps"), { lprelease: V1, lpr: T1 } = F("lprelease", "lpr"), { hprelease: L1, hpr: N1 } = F("hprelease", "hpr"), { bprelease: I1, bpr: Z1 } = F("bprelease", "bpr"), { ftype: G1 } = F("ftype"), { fanchor: R1 } = F("fanchor"), { lprate: X1 } = F("lprate"), { lpsync: W1 } = F("lpsync"), { lpdepth: z1 } = F("lpdepth"), { lpdepthfrequency: O1, lpdepthfreq: j1 } = F("lpdepthfrequency", "lpdepthfreq"), { lpshape: K1 } = F("lpshape"), { lpdc: H1 } = F("lpdc"), { lpskew: Y1 } = F("lpskew"), { bprate: q1 } = F("bprate"), { bpsync: U1 } = F("bpsync"), { bpdepth: $1 } = F("bpdepth"), { bpdepthfrequency: J1, bpdepthfreq: Q1 } = F("bpdepthfrequency", "bpdepthfreq"), { bpshape: em } = F("bpshape"), { bpdc: tm } = F("bpdc"), { bpskew: nm } = F("bpskew"), { hprate: rm } = F("hprate"), { hpsync: sm } = F("hpsync"), { hpdepth: im } = F("hpdepth"), { hpdepthfrequency: um, hpdepthfreq: om } = F("hpdepthfrequency", "hpdepthfreq"), { hpshape: am } = F("hpshape"), { hpdc: cm } = F("hpdc"), { hpskew: lm } = F("hpskew"), { vib: hm, vibrato: fm, v: pm } = F(["vib", "vibmod"], "vibrato", "v"), { noise: dm } = F("noise"), { vibmod: mm, vmod: gm } = F(["vibmod", "vib"], "vmod"), { hcutoff: ym, hpf: bm, hp: Mm } = F(["hcutoff", "hresonance", "hpenv"], "hpf", "hp"), { hresonance: Am, hpq: vm } = F("hresonance", "hpq"), { resonance: Cm, lpq: Pm } = F("resonance", "lpq"), { djf: Dm } = F("djf"), { delay: Fm } = F(["delay", "delaytime", "delayfeedback"]), { delayfeedback: xm, delayfb: Em, dfb: wm } = F("delayfeedback", "delayfb", "dfb"), { delaytime: Sm, delayt: Bm, dt: _m } = F("delaytime", "delayt", "dt"), { delaysync: km } = F("delaysync", "delays", "ds"), { lock: Vm } = F("lock"), { detune: Tm, det: Lm } = F("detune", "det"), { unison: Nm } = F("unison"), { spread: Im } = F("spread"), { dry: Zm } = F("dry"), { fadeTime: Gm, fadeOutTime: Rm } = F("fadeTime", "fadeOutTime"), { fadeInTime: Xm } = F("fadeInTime"), { freq: Wm } = F("freq"), { pattack: zm, patt: Om } = F("pattack", "patt"), { pdecay: jm, pdec: Km } = F("pdecay", "pdec"), { psustain: Hm, psus: Ym } = F("psustain", "psus"), { prelease: qm, prel: Um } = F("prelease", "prel"), { penv: $m } = F("penv"), { pcurve: Jm } = F("pcurve"), { panchor: Qm } = F("panchor"), { gate: eg, gat: tg } = F("gate", "gat"), { leslie: ng } = F("leslie"), { lrate: rg } = F("lrate"), { lsize: sg } = F("lsize"), { activeLabel: ig } = F("activeLabel"), { label: ug } = F(["label", "activeLabel"]), { degree: og } = F("degree"), { mtranspose: ag } = F("mtranspose"), { ctranspose: cg } = F("ctranspose"), { harmonic: lg } = F("harmonic"), { stepsPerOctave: hg } = F("stepsPerOctave"), { octaveR: fg } = F("octaveR"), { nudge: pg } = F("nudge"), { octave: dg, oct: mg } = F("octave", "oct"), { orbit: gg } = F("orbit", "o"), { bus: yg } = F("bus"), { busgain: bg, bgain: Mg } = F("busgain", "bgain"), { overgain: Ag } = F("overgain"), { overshape: vg } = F("overshape"), { pan: Cg } = F("pan"), { panspan: Pg } = F("panspan"), { pansplay: Dg } = F("pansplay"), { panwidth: Fg } = F("panwidth"), { panorient: xg } = F("panorient"), { slide: Eg } = F("slide"), { semitone: wg } = F("semitone"), { voice: Sg } = F("voice"), { chord: Bg } = F("chord"), { dictionary: _g, dict: kg } = F("dictionary", "dict"), { anchor: Vg } = F("anchor"), { offset: Tg } = F("offset"), { octaves: Lg } = F("octaves"), { mode: Ng } = F(["mode", "anchor"]), { room: Ig } = F(["room", "size"]), { roomlp: Zg, rlp: Gg } = F("roomlp", "rlp"), { roomdim: Rg, rdim: Xg } = F("roomdim", "rdim"), { roomfade: Wg, rfade: zg } = F("roomfade", "rfade"), { ir: Og, iresponse: jg } = F(["ir", "i"], "iresponse"), { irspeed: Kg } = F("irspeed"), { irbegin: Hg } = F("irbegin"), { roomsize: Yg, size: qg, sz: Ug, rsize: $g } = F("roomsize", "size", "sz", "rsize"), { shape: Jg } = F(["shape", "shapevol"]), { distort: Qg, dist: ey } = F(["distort", "distortvol", "distorttype"], "dist"), { distortvol: ty } = F("distortvol", "distvol"), { distorttype: ny } = F("distorttype", "disttype"), { compressor: ry } = F([
  "compressor",
  "compressorRatio",
  "compressorKnee",
  "compressorAttack",
  "compressorRelease"
]), { compressorKnee: sy } = F("compressorKnee"), { compressorRatio: iy } = F("compressorRatio"), { compressorAttack: uy } = F("compressorAttack"), { compressorRelease: oy } = F("compressorRelease"), { speed: Yo } = F("speed"), { stretch: ay } = F("stretch"), { unit: cy } = F("unit"), { squiz: ly } = F("squiz"), { vowel: hy } = F("vowel"), { waveloss: fy } = F("waveloss"), { density: py } = F("density"), { expression: dy } = F("expression"), { sustainpedal: my } = F("sustainpedal"), { fshift: gy } = F("fshift"), { fshiftnote: yy } = F("fshiftnote"), { fshiftphase: by } = F("fshiftphase"), { triode: My } = F("triode"), { krush: Ay } = F("krush"), { kcutoff: vy } = F("kcutoff"), { octer: Cy } = F("octer"), { octersub: Py } = F("octersub"), { octersubsub: Dy } = F("octersubsub"), { ring: Fy } = F("ring"), { ringf: xy } = F("ringf"), { ringdf: Ey } = F("ringdf"), { freeze: wy } = F("freeze"), { xsdelay: Sy } = F("xsdelay"), { tsdelay: By } = F("tsdelay"), { real: _y } = F("real"), { imag: ky } = F("imag"), { enhance: Vy } = F("enhance"), { comb: Ty } = F("comb"), { smear: Ly } = F("smear"), { scram: Ny } = F("scram"), { binshift: Iy } = F("binshift"), { hbrick: Zy } = F("hbrick"), { lbrick: Gy } = F("lbrick"), { frameRate: Ry } = F("frameRate"), { frames: Xy } = F("frames"), { hours: Wy } = F("hours"), { minutes: zy } = F("minutes"), { seconds: Oy } = F("seconds"), { songPtr: jy } = F("songPtr"), { uid: Ky } = F("uid"), { val: Hy } = F("val"), { cps: Yy } = F("cps"), { clip: qy, legato: Uy } = F("clip", "legato"), { duration: $y, dur: Jy } = F("duration", "dur"), { zrand: Qy } = F("zrand"), { curve: eb } = F("curve"), { deltaSlide: tb } = F("deltaSlide"), { pitchJump: nb } = F("pitchJump"), { pitchJumpTime: rb } = F("pitchJumpTime"), { znoise: sb } = F("znoise"), { zmod: ib } = F("zmod"), { zcrush: ub } = F("zcrush"), { zdelay: ob } = F("zdelay"), { zzfx: ab } = F("zzfx"), { color: cb, colour: lb } = F(["color", "colour"]);
let qo = (...e) => e.reduce((t, n) => Object.assign(t, { [n]: Pi(n) }), {});
const hb = L("adsr", (e, t) => {
  e = Array.isArray(e) ? e : [e];
  const [n, r, s, i] = e;
  return t.set({ attack: n, decay: r, sustain: s, release: i });
}), fb = L("ad", (e, t) => {
  e = Array.isArray(e) ? e : [e];
  const [n, r = n] = e;
  return t.attack(n).decay(r);
}), pb = L("ds", (e, t) => {
  e = Array.isArray(e) ? e : [e];
  const [n, r = 0] = e;
  return t.set({ decay: n, sustain: r });
}), db = L("ar", (e, t) => {
  e = Array.isArray(e) ? e : [e];
  const [n, r = n] = e;
  return t.set({ attack: n, release: r });
}), { midichan: mb } = F("midichan"), { midimap: gb } = F("midimap"), { midiport: yb } = F("midiport"), { midicmd: bb } = F("midicmd"), Mb = L("control", (e, t) => {
  if (!Array.isArray(e))
    throw new Error("control expects an array of [ccn, ccv]");
  const [n, r] = e;
  return t.ccn(n).ccv(r);
}), { ccn: Ab } = F("ccn"), { ccv: vb } = F("ccv"), { ctlNum: Cb } = F("ctlNum"), { nrpnn: Pb } = F("nrpnn"), { nrpv: Db } = F("nrpv"), { progNum: Fb } = F("progNum"), xb = L("sysex", (e, t) => {
  if (!Array.isArray(e))
    throw new Error("sysex expects an array of [id, data]");
  const [n, r] = e;
  return t.sysexid(n).sysexdata(r);
}), { sysexid: Eb } = F("sysexid"), { sysexdata: wb } = F("sysexdata"), { midibend: Sb } = F("midibend"), { miditouch: Bb } = F("miditouch"), { polyTouch: _b } = F("polyTouch"), { oschost: kb } = F("oschost"), { oscport: Vb } = F("oscport"), gs = (e) => ms.has(e) ? ms.get(e) : e, Tb = L("as", (e, t) => (e = Array.isArray(e) ? e : [e], t.fmap((n) => {
  n = Array.isArray(n) ? n : [n];
  const r = [];
  for (let s = 0; s < e.length; ++s)
    n[s] !== void 0 && r.push([gs(e[s]), n[s]]);
  return Object.fromEntries(r);
}))), Lb = L(
  "scrub",
  (e, t) => e.outerBind((n) => {
    Array.isArray(n) || (n = [n]);
    const [r, s = 1] = n;
    return t.begin(r).mul(Yo(s)).clip(1);
  }),
  !1
), Wu = /* @__PURE__ */ new Map(), zF = (e, t, ...n) => {
  const r = Wu.get(e) ?? /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set([t, ...n]);
  for (const i of s)
    r.set(String(i).toLowerCase(), t);
  Wu.set(e, r);
}, Uo = (e, t = []) => {
  for (const [n, ...r] of t)
    zF(e, n, ...r);
}, OF = (e, t) => {
  const n = Wu.get(e);
  return n ? n.get(String(t).toLowerCase()) ?? t : t;
};
Uo("lfo", [
  ["control", "c"],
  ["subControl", "sc"],
  ["rate", "r"],
  ["depth", "dep", "dr"],
  ["depthabs", "da"],
  ["dcoffset", "dc"],
  ["shape", "sh"],
  ["skew", "sk"],
  ["curve", "cu"],
  ["sync", "s"],
  ["retrig", "rt"],
  ["fxi"]
]);
Uo("env", [
  ["control", "c"],
  ["subControl", "sc"],
  ["attack", "att", "a"],
  ["decay", "dec", "d"],
  ["sustain", "sus", "s"],
  ["release", "rel", "r"],
  ["depth", "dep", "dr"],
  ["depthabs", "da"],
  ["acurve", "ac"],
  ["dcurve", "dc"],
  ["rcurve", "rc"],
  ["fxi"]
]);
Uo("bmod", [
  ["bus", "b"],
  ["control", "c"],
  ["subControl", "sc"],
  ["depth", "dep", "dr"],
  ["depthabs", "da"],
  ["dc"],
  ["fxi"]
]);
W.prototype.modulate = function(e, t, n) {
  t = { control: void 0, ...t };
  const r = ["lfo", "env", "bmod"];
  if (!r.includes(e))
    return ct(`[core] Modulation type ${e} not found. Please use one of 'lfo', 'env', 'bmod'`), this;
  let s = this, i;
  s = s.fmap((u) => (o) => ({ v: u, id: o })).appLeft(O(n));
  for (const [u, o] of Object.entries(t)) {
    const a = OF(e, u), c = O(o);
    s = s.fmap(({ v: l, id: p }) => (d) => {
      if (i === void 0) {
        let M = gs(Object.keys(l).at(-1));
        r.includes(M) && (M = `${M}_${[...l[M].__ids].at(-1)}`), i = M;
      }
      l[e] ??= { __ids: /* @__PURE__ */ new Set() };
      const g = l[e];
      return p ??= g.__ids.size, g[p] ??= { control: i }, g.__ids.add(p), d === void 0 ? { v: l, id: p } : (a === "control" || a === "subControl" ? g[p][a] = gs(d) : g[p][a] = d, { v: l, id: p });
    }).appLeft(c);
  }
  return s.fmap(({ v: u }) => u);
};
W.prototype.lfo = function(e, t) {
  return this.modulate("lfo", e, t);
};
const Nb = (e) => We({}).lfo(e);
W.prototype.env = function(e, t) {
  return this.modulate("env", e, t);
};
const Ib = (e) => We({}).env(e);
W.prototype.bmod = function(e, t) {
  return this.modulate("bmod", e, t);
};
const Zb = (e) => We({}).bmod(e), { transient: Gb } = F(["transient", "transsustain"]), { FXrelease: Rb, FXrel: Xb, FXr: Wb, fxr: zb } = F("FXrelease", "FXrel", "FXr", "fxr"), Ob = L("hurry", function(e, t) {
  return t._fast(e).mul(We({ speed: e }));
}), { juxBy: jb, juxby: Kb } = L(["juxBy", "juxby"], function(e, t, n) {
  e /= 2;
  const r = function(u, o, a) {
    return o in u ? u[o] : a;
  }, s = n.withValue((u) => Object.assign({}, u, { pan: r(u, "pan", 0.5) - e })), i = t(n.withValue((u) => Object.assign({}, u, { pan: r(u, "pan", 0.5) + e })));
  return qe(s, i).setSteps(kt ? Ht(s._steps, i._steps) : void 0);
}), { juxFlipBy: Hb, juxflipby: Yb, fluxBy: qb, fluxby: Ub } = L(
  ["juxFlipBy", "juxflipby", "fluxBy", "fluxby"],
  function(e, t, n) {
    return n.juxBy(Vn(e, -e), t);
  }
), $b = L("jux", function(e, t) {
  return t._juxBy(1, e, t);
}), { juxFlip: Jb, flux: Qb } = L(["juxFlip", "juxflip", "flux"], function(e, t) {
  return t._juxFlipBy(1, e, t);
}), e2 = L("echo", function(e, t, n, r) {
  return r._echoWith(e, t, (s, i) => s.gain(Math.pow(n, i)));
}), t2 = L("stut", function(e, t, n, r) {
  return r._echoWith(e, n, (s, i) => s.gain(Math.pow(t, i)));
}), n2 = L("hsla", (e, t, n, r, s) => s.color(`hsla(${e}turn,${t * 100}%,${n * 100}%,${r})`)), r2 = L("hsl", (e, t, n, r) => r.color(`hsl(${e}turn,${t * 100}%,${n * 100}%)`)), s2 = L("chop", function(e, t) {
  const r = Array.from({ length: e }, (u, o) => o).map((u) => ({ begin: u / e, end: (u + 1) / e })), s = function(u, o) {
    if ("begin" in u && "end" in u && u.begin !== void 0 && u.end !== void 0) {
      const a = u.end - u.begin;
      o = { begin: u.begin + o.begin * a, end: u.begin + o.end * a };
    }
    return Object.assign({}, u, o);
  }, i = function(u) {
    return Gt(r.map((o) => s(u, o)));
  };
  return t.squeezeBind(i).setSteps(kt ? H(e).mulmaybe(t._steps) : void 0);
}), i2 = L("striate", function(e, t) {
  const r = Array.from({ length: e }, (i, u) => u).map((i) => ({ begin: i / e, end: (i + 1) / e })), s = Vn(...r);
  return t.set(s)._fast(e).setSteps(kt ? H(e).mulmaybe(t._steps) : void 0);
}), u2 = function(e, t, n = 0.5) {
  return t.speed(1 / e * n).unit("c").slow(e);
}, { loopAt: o2, loopat: a2 } = L(["loopAt", "loopat"], function(e, t) {
  const n = t._steps ? t._steps.div(e) : void 0;
  return new W((r) => u2(e, t, r.controls._cps).query(r), n);
}), $o = L(
  "slice",
  function(e, t, n) {
    return e.innerBind(
      (r) => t.outerBind(
        (s) => n.outerBind((i) => {
          i = i instanceof Object ? i : { s: i };
          const u = Array.isArray(r) ? r[s] : s / r, o = Array.isArray(r) ? r[s + 1] : (s + 1) / r;
          return We({ begin: u, end: o, _slices: r, ...i });
        })
      )
    ).setSteps(t._steps);
  },
  !1
  // turns off auto-patternification
), c2 = L(
  "splice",
  function(e, t, n) {
    const r = $o(e, t, n);
    return new W((s) => {
      const i = s.controls._cps || 1;
      return r.query(s).map(
        (o) => o.withValue((a) => ({
          speed: i / a._slices / o.whole.duration * (a.speed || 1),
          unit: "c",
          ...a
        }))
      );
    }).setSteps(t._steps);
  },
  !1
  // turns off auto-patternification
), l2 = L(
  "fit",
  (e) => e.withHaps(
    (t, n) => t.map(
      (r) => r.withValue((s) => {
        const i = ("end" in s ? s.end : 1) - ("begin" in s ? s.begin : 0);
        return {
          ...s,
          speed: (n.controls._cps || 1) / r.whole.duration * i,
          unit: "c"
        };
      })
    )
  )
), { loopAtCps: h2, loopatcps: f2 } = L(["loopAtCps", "loopatcps"], function(e, t, n) {
  return u2(e, n, t);
});
let bc = (e) => e < 0.5 ? 1 : 1 - (e - 0.5) / 0.5, Jo = (e, t, n) => {
  t = O(t), e = O(e), n = O(n);
  let r = t.fmap((i) => ({ gain: bc(i) })), s = t.fmap((i) => ({ gain: bc(1 - i) }));
  return qe(e.mul(r), n.mul(s));
};
W.prototype.xfade = function(e, t) {
  return Jo(this, e, t);
};
const $n = function(e) {
  const t = function(n, r) {
    const s = O(n).fmap((i) => Array.isArray(i) ? [...i, e] : [i, 1, e]);
    return r ? r.distort(s) : We({}).distort(s);
  };
  return W.prototype[e] = function(n) {
    return t(n, this);
  }, t;
}, p2 = $n("soft"), d2 = $n("hard"), m2 = $n("cubic"), g2 = $n("diode"), y2 = $n("asym"), b2 = $n("fold"), M2 = $n("sinefold"), A2 = $n("chebyshev"), jF = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  FXr: Wb,
  FXrel: Xb,
  FXrelease: Rb,
  accelerate: Th,
  activeLabel: ig,
  ad: fb,
  adsr: hb,
  amp: Gh,
  analyze: Qp,
  anchor: Vg,
  ar: db,
  as: Tb,
  asym: y2,
  att: nd,
  attack: td,
  bandf: ld,
  bandq: pd,
  bank: $p,
  bbexpr: Id,
  bbst: Gd,
  begin: md,
  bgain: Mg,
  binshift: Iy,
  bmod: Zb,
  bp: fd,
  bpa: A1,
  bpattack: M1,
  bpd: x1,
  bpdc: tm,
  bpdecay: F1,
  bpdepth: $1,
  bpdepthfreq: Q1,
  bpdepthfrequency: J1,
  bpe: d1,
  bpenv: p1,
  bpf: hd,
  bpq: dd,
  bpr: Z1,
  bprate: q1,
  bprelease: I1,
  bps: k1,
  bpshape: em,
  bpskew: nm,
  bpsustain: _1,
  bpsync: U1,
  bus: yg,
  busgain: bg,
  byteBeatExpression: Nd,
  byteBeatStartTime: Zd,
  ccn: Ab,
  ccv: vb,
  ch: Xd,
  channel: t1,
  channels: Rd,
  chebyshev: A2,
  chop: s2,
  chord: Bg,
  chorus: Jp,
  clip: qy,
  coarse: Pd,
  color: cb,
  colour: lb,
  comb: Ty,
  compressor: ry,
  compressorAttack: uy,
  compressorKnee: sy,
  compressorRatio: iy,
  compressorRelease: oy,
  control: Mb,
  cps: Yy,
  createParam: Pi,
  createParams: qo,
  crush: Cd,
  ctf: u1,
  ctlNum: Cb,
  ctranspose: cg,
  cubic: m2,
  curve: eb,
  cut: n1,
  cutoff: i1,
  dec: sd,
  decay: rd,
  degree: og,
  delay: Fm,
  delayfb: Em,
  delayfeedback: xm,
  delaysync: km,
  delayt: Bm,
  delaytime: Sm,
  deltaSlide: tb,
  density: py,
  det: Lm,
  detune: Tm,
  dfb: wm,
  dict: kg,
  dictionary: _g,
  diode: g2,
  dist: ey,
  distort: Qg,
  distorttype: ny,
  distortvol: ty,
  djf: Dm,
  drive: _d,
  dry: Zm,
  ds: pb,
  dt: _m,
  duck: kd,
  duckattack: Ld,
  duckdepth: Vd,
  duckonset: Td,
  dur: Jy,
  duration: $y,
  echo: e2,
  end: gd,
  enhance: Vy,
  env: Ib,
  expression: dy,
  fadeInTime: Xm,
  fadeOutTime: Rm,
  fadeTime: Gm,
  fanchor: R1,
  fft: ed,
  fit: l2,
  flux: Qb,
  fluxBy: qb,
  fluxby: Ub,
  fm: sf,
  fm1: uf,
  fm2: of,
  fm3: af,
  fm4: cf,
  fm5: lf,
  fm6: hf,
  fm7: ff,
  fm8: pf,
  fmatt: Vf,
  fmatt1: Tf,
  fmatt2: Lf,
  fmatt3: Nf,
  fmatt4: If,
  fmatt5: Zf,
  fmatt6: Gf,
  fmatt7: Rf,
  fmatt8: Xf,
  fmattack: Df,
  fmattack1: Ff,
  fmattack2: xf,
  fmattack3: Ef,
  fmattack4: wf,
  fmattack5: Sf,
  fmattack6: Bf,
  fmattack7: _f,
  fmattack8: kf,
  fmdec: up,
  fmdec1: op,
  fmdec2: ap,
  fmdec3: cp,
  fmdec4: lp,
  fmdec5: hp,
  fmdec6: fp,
  fmdec7: pp,
  fmdec8: dp,
  fmdecay: $f,
  fmdecay1: Jf,
  fmdecay2: Qf,
  fmdecay3: ep,
  fmdecay4: tp,
  fmdecay5: np,
  fmdecay6: rp,
  fmdecay7: sp,
  fmdecay8: ip,
  fme: Pf,
  fmenv: df,
  fmenv1: mf,
  fmenv2: gf,
  fmenv3: yf,
  fmenv4: bf,
  fmenv5: Mf,
  fmenv6: Af,
  fmenv7: vf,
  fmenv8: Cf,
  fmh: Rh,
  fmh1: Xh,
  fmh2: Wh,
  fmh3: zh,
  fmh4: Oh,
  fmh5: jh,
  fmh6: Kh,
  fmh7: Hh,
  fmh8: Yh,
  fmi: qh,
  fmi1: Uh,
  fmi2: $h,
  fmi3: Jh,
  fmi4: Qh,
  fmi5: ef,
  fmi6: tf,
  fmi7: nf,
  fmi8: rf,
  fmrel: Wp,
  fmrel1: zp,
  fmrel2: Op,
  fmrel3: jp,
  fmrel4: Kp,
  fmrel5: Hp,
  fmrel6: Yp,
  fmrel7: qp,
  fmrel8: Up,
  fmrelease: Vp,
  fmrelease1: Tp,
  fmrelease2: Lp,
  fmrelease3: Np,
  fmrelease4: Ip,
  fmrelease5: Zp,
  fmrelease6: Gp,
  fmrelease7: Rp,
  fmrelease8: Xp,
  fmsus: Dp,
  fmsus1: Fp,
  fmsus2: xp,
  fmsus3: Ep,
  fmsus4: wp,
  fmsus5: Sp,
  fmsus6: Bp,
  fmsus7: _p,
  fmsus8: kp,
  fmsustain: mp,
  fmsustain1: gp,
  fmsustain2: yp,
  fmsustain3: bp,
  fmsustain4: Mp,
  fmsustain5: Ap,
  fmsustain6: vp,
  fmsustain7: Cp,
  fmsustain8: Pp,
  fmwave: Wf,
  fmwave1: zf,
  fmwave2: Of,
  fmwave3: jf,
  fmwave4: Kf,
  fmwave5: Hf,
  fmwave6: Yf,
  fmwave7: qf,
  fmwave8: Uf,
  fold: b2,
  frameRate: Ry,
  frames: Xy,
  freeze: wy,
  freq: Wm,
  fshift: gy,
  fshiftnote: yy,
  fshiftphase: by,
  ftype: G1,
  fxr: zb,
  gain: Ih,
  gat: tg,
  gate: eg,
  getControlName: gs,
  hard: d2,
  harmonic: lg,
  hbrick: Zy,
  hcutoff: ym,
  hold: cd,
  hours: Wy,
  hp: Mm,
  hpa: b1,
  hpattack: y1,
  hpd: D1,
  hpdc: cm,
  hpdecay: P1,
  hpdepth: im,
  hpdepthfreq: om,
  hpdepthfrequency: um,
  hpe: f1,
  hpenv: h1,
  hpf: bm,
  hpq: vm,
  hpr: N1,
  hprate: rm,
  hprelease: L1,
  hps: B1,
  hpshape: am,
  hpskew: lm,
  hpsustain: S1,
  hpsync: sm,
  hresonance: Am,
  hsl: r2,
  hsla: n2,
  hurry: Ob,
  i: kh,
  imag: ky,
  ir: Og,
  irbegin: Hg,
  iresponse: jg,
  irspeed: Kg,
  isControlName: W0,
  jux: $b,
  juxBy: jb,
  juxFlip: Jb,
  juxFlipBy: Hb,
  juxby: Kb,
  juxflipby: Yb,
  kcutoff: vy,
  krush: Ay,
  label: ug,
  lbrick: Gy,
  legato: Uy,
  leslie: ng,
  lfo: Nb,
  lock: Vm,
  loop: yd,
  loopAt: o2,
  loopAtCps: h2,
  loopBegin: bd,
  loopEnd: Ad,
  loopat: a2,
  loopatcps: f2,
  loopb: Md,
  loope: vd,
  lp: a1,
  lpa: g1,
  lpattack: m1,
  lpd: C1,
  lpdc: H1,
  lpdecay: v1,
  lpdepth: z1,
  lpdepthfreq: j1,
  lpdepthfrequency: O1,
  lpe: l1,
  lpenv: c1,
  lpf: o1,
  lpq: Pm,
  lpr: T1,
  lprate: X1,
  lprelease: V1,
  lps: w1,
  lpshape: K1,
  lpskew: Y1,
  lpsustain: E1,
  lpsync: W1,
  lrate: rg,
  lsize: sg,
  midibend: Sb,
  midichan: mb,
  midicmd: bb,
  midimap: gb,
  midiport: yb,
  miditouch: Bb,
  minutes: zy,
  mode: Ng,
  mtranspose: ag,
  n: _h,
  noise: dm,
  note: Vh,
  nrpnn: Pb,
  nrpv: Db,
  nudge: pg,
  oct: mg,
  octave: dg,
  octaveR: fg,
  octaves: Lg,
  octer: Cy,
  octersub: Py,
  octersubsub: Dy,
  offset: Tg,
  orbit: gg,
  oschost: kb,
  oscport: Vb,
  overgain: Ag,
  overshape: vg,
  pan: Cg,
  panchor: Qm,
  panorient: xg,
  panspan: Pg,
  pansplay: Dg,
  panwidth: Fg,
  patt: Om,
  pattack: zm,
  pcurve: Jm,
  pdec: Km,
  pdecay: jm,
  penv: $m,
  ph: Kd,
  phasdp: e1,
  phaser: Hd,
  phasercenter: Ud,
  phaserdepth: Jd,
  phaserrate: jd,
  phasersweep: Yd,
  phc: $d,
  phd: Qd,
  phs: qd,
  pitchJump: nb,
  pitchJumpTime: rb,
  polyTouch: _b,
  postgain: Zh,
  prel: Um,
  prelease: qm,
  progNum: Fb,
  psus: Ym,
  psustain: Hm,
  pw: Wd,
  pwrate: zd,
  pwsweep: Od,
  rdim: Xg,
  real: _y,
  registerControl: F,
  registerMultiControl: bn,
  rel: ad,
  release: od,
  resonance: Cm,
  rfade: zg,
  ring: Fy,
  ringdf: Ey,
  ringf: xy,
  rlp: Gg,
  room: Ig,
  roomdim: Rg,
  roomfade: Wg,
  roomlp: Zg,
  roomsize: Yg,
  rsize: $g,
  s: z0,
  scram: Ny,
  scrub: Lb,
  scut: r1,
  seconds: Oy,
  semitone: wg,
  shape: Jg,
  sinefold: M2,
  size: qg,
  slice: $o,
  slide: Eg,
  smear: Ly,
  soft: p2,
  songPtr: jy,
  sound: O0,
  source: Sh,
  speed: Yo,
  splice: c2,
  spread: Im,
  squiz: ly,
  src: Bh,
  stackcut: s1,
  stepsPerOctave: hg,
  stretch: ay,
  striate: i2,
  stut: t2,
  sus: ud,
  sustain: id,
  sustainpedal: my,
  sysex: xb,
  sysexdata: wb,
  sysexid: Eb,
  sz: Ug,
  transient: Gb,
  trem: Fd,
  tremolo: Dd,
  tremolodepth: Ed,
  tremolophase: Sd,
  tremoloshape: Bd,
  tremoloskew: wd,
  tremolosync: xd,
  triode: My,
  tsdelay: By,
  uid: Ky,
  unison: Nm,
  unit: cy,
  v: pm,
  val: Hy,
  vel: Nh,
  velocity: Lh,
  vib: hm,
  vibmod: mm,
  vibrato: fm,
  vmod: gm,
  voice: Sg,
  vowel: hy,
  warp: ah,
  warpatt: hh,
  warpattack: lh,
  warpdc: vh,
  warpdec: ph,
  warpdecay: fh,
  warpdepth: Mh,
  warpenv: Eh,
  warpmode: Ph,
  warprate: bh,
  warprel: yh,
  warprelease: gh,
  warpshape: Ah,
  warpskew: Ch,
  warpsus: mh,
  warpsustain: dh,
  warpsync: wh,
  waveloss: fy,
  wavetablePhaseRand: xh,
  wavetablePosition: K0,
  wavetableWarp: ch,
  wavetableWarpMode: Dh,
  wt: j0,
  wtatt: q0,
  wtattack: Y0,
  wtdc: uh,
  wtdec: $0,
  wtdecay: U0,
  wtdepth: sh,
  wtenv: H0,
  wtphaserand: Fh,
  wtrate: nh,
  wtrel: th,
  wtrelease: eh,
  wtshape: ih,
  wtskew: oh,
  wtsus: Q0,
  wtsustain: J0,
  wtsync: rh,
  xfade: Jo,
  xsdelay: Sy,
  zcrush: ub,
  zdelay: ob,
  zmod: ib,
  znoise: sb,
  zrand: Qy,
  zzfx: ab
}, Symbol.toStringTag, { value: "Module" }));
function v2(e, t, n = 0.05, r = 0.1, s = 0.1, i = globalThis.setInterval, u = globalThis.clearInterval, o = !0) {
  let a = 0, c = 0, l = 10 ** 4, p = 0.01;
  const d = (E) => n = E(n);
  s = s || r / 2;
  const g = () => {
    const E = e(), x = E + r + s;
    for (c === 0 && (c = E + p); c < x; )
      c = o ? Math.round(c * l) / l : c, t(c, n, a, E), c += n, a++;
  };
  let M;
  const v = () => {
    P(), g(), M = i(g, r * 1e3);
  }, P = () => {
    M !== void 0 && u(M), M = void 0;
  };
  return { setDuration: d, start: v, stop: () => {
    a = 0, c = 0, P();
  }, pause: () => P(), duration: n, interval: r, getPhase: () => c, minLatency: p };
}
class C2 {
  constructor({
    interval: t,
    onSchedule: n,
    onTrigger: r,
    onToggle: s,
    onError: i,
    getTime: u,
    latency: o = 0.1,
    setInterval: a,
    clearInterval: c,
    beforeStart: l
  }) {
    if (r)
      throw new Error(
        "onTrigger has been dropped. use onSchedule(hap, time, cps) instead, see https://codeberg.org/uzu/strudel/pulls/2138"
      );
    this.started = !1, this.beforeStart = l, this.cps = 0.5, this.checkpoint = {
      // new checkpoints are created when there's a change in cps
      cycles: 0,
      // number of cycles when cps was changed
      seconds: 0
      // clock phase when cps was changed
    }, this.num_ticks_since_checkpoint = 0, this.lastTick = 0, this.lastBegin = 0, this.lastEnd = 0, this.getTime = u, this.onToggle = s, this.latency = o, this.clock = v2(
      u,
      // called slightly before each cycle
      (p, d, g, M) => {
        this.num_ticks_since_checkpoint === 0 && (this.checkpoint = {
          cycles: this.lastEnd,
          seconds: p
        }), this.num_ticks_since_checkpoint++;
        try {
          var v = this.lastEnd;
          this.lastBegin = v;
          var P = this.checkpoint.cycles + this.num_ticks_since_checkpoint * d * this.cps;
          if (this.lastEnd = P, this.lastTick = p, p < M) {
            console.log("skip query: too late");
            return;
          }
          const _ = p + d;
          var V = !1;
          do
            if (V = !1, this.pattern.queryArc(v, P, { _cps: this.cps, cyclist: "cyclist" }).filter((E) => E.hasOnset() || E.context.processParts).sort((E, x) => {
              const B = E.part.begin, k = x.part.begin;
              return B.eq(k) ? E.value.cps !== void 0 ? x.value.cps !== void 0 ? 0 : -1 : x.value.cps !== void 0 ? 1 : 0 : B.sub(k);
            }).forEach((E) => {
              const x = (E.part.begin - this.checkpoint.cycles) / this.cps + this.checkpoint.seconds;
              _ < x || (n?.(E, x + this.latency, E.value.cps ?? this.cps), E.value.cps !== void 0 && this.cps != E.value.cps && (V = !0, this.cps = E.value.cps, this.num_ticks_since_checkpoint = 0, this.checkpoint = {
                cycles: E.part.begin,
                seconds: x
              }));
            }), V) {
              v = P;
              const x = (_ - this.checkpoint.seconds) * this.cps;
              if (P = this.checkpoint.cycles + x, this.lastEnd = P, P < v)
                break;
            }
          while (V);
        } catch (_) {
          kr(_), i?.(_);
        }
      },
      t,
      // duration of each cycle
      0.1,
      0.1,
      a,
      c
    );
  }
  now() {
    if (!this.started)
      return 0;
    const t = this.getTime() - this.lastTick - this.clock.duration;
    return this.lastBegin + t * this.cps;
  }
  setStarted(t) {
    this.started = t, this.onToggle?.(t);
  }
  async start() {
    if (await this.beforeStart?.(), this.checkpoint = {
      cycles: 0,
      seconds: 0
    }, this.num_ticks_since_checkpoint = 0, !this.pattern)
      throw new Error("Scheduler: no pattern set! call .setPattern first.");
    ct("[cyclist] start"), this.clock.start(), this.setStarted(!0);
  }
  pause() {
    ct("[cyclist] pause"), this.clock.pause(), this.setStarted(!1);
  }
  stop() {
    ct("[cyclist] stop"), this.clock.stop(), this.lastEnd = 0, this.setStarted(!1);
  }
  async setPattern(t, n = !1) {
    this.pattern = t, n && !this.started && await this.start();
  }
  setCps(t = 0.5) {
    this.cps !== t && (this.cps = t, this.num_ticks_since_checkpoint = 0);
  }
  log(t, n, r) {
    const s = r.filter((i) => i.hasOnset());
    console.log(`${t.toFixed(4)} - ${n.toFixed(4)} ${Array(s.length).fill("I").join("")}`);
  }
}
class KF {
  constructor({ onSchedule: t, onToggle: n, getTime: r, onTrigger: s }) {
    if (s)
      throw new Error(
        "onTrigger has been dropped. use onSchedule(hap, time, cps) instead, see https://codeberg.org/uzu/strudel/pulls/2138"
      );
    this.started = !1, this.cps = 0.5, this.getTime = r, this.time_at_last_tick_message = 0, this.collator = new Yl({ getTargetClockTime: r }), this.onToggle = n, this.latency = 0.1, this.cycle = 0, this.id = Math.round(Date.now() * Math.random()), this.worker = new SharedWorker(new URL(
      /* @vite-ignore */
      "" + new URL("assets/clockworker-ZDiUtESR.js", import.meta.url).href,
      import.meta.url
    )), this.worker.port.start(), this.channel = new BroadcastChannel("strudeltick");
    const i = (o) => {
      const { cps: a, begin: c, end: l, cycle: p, time: d } = o;
      this.cps = a, this.cycle = p;
      const g = this.collator.calculateOffset(d) + d;
      u(c, l, g), this.time_at_last_tick_message = g;
    }, u = (o, a, c) => {
      if (this.started === !1)
        return;
      this.pattern.queryArc(o, a, { _cps: this.cps, cyclist: "neocyclist" }).forEach((p) => {
        if (p.hasOnset()) {
          const g = Hl(p.whole.begin - this.cycle, this.cps) + c + this.latency;
          t?.(p, g, this.cps);
        }
      });
    };
    this.channel.onmessage = (o) => {
      if (!this.started)
        return;
      const { payload: a, type: c } = o.data;
      switch (c) {
        case "tick":
          i(a);
      }
    };
  }
  sendMessage(t, n) {
    this.worker.port.postMessage({ type: t, payload: n, id: this.id });
  }
  now() {
    const t = (this.getTime() - this.time_at_last_tick_message) * this.cps;
    return this.cycle + t;
  }
  setCps(t = 1) {
    this.sendMessage("cpschange", { cps: t });
  }
  setCycle(t) {
    this.sendMessage("setcycle", { cycle: t });
  }
  setStarted(t) {
    this.sendMessage("toggle", { started: t }), this.started = t, this.onToggle?.(t);
  }
  start() {
    ct("[cyclist] start"), this.setStarted(!0);
  }
  stop() {
    ct("[cyclist] stop"), this.collator.reset(), this.setStarted(!1);
  }
  setPattern(t, n = !1) {
    this.pattern = t, n && !this.started && this.start();
  }
  log(t, n, r) {
    const s = r.filter((i) => i.hasOnset());
    console.log(`${t.toFixed(4)} - ${n.toFixed(4)} ${Array(s.length).fill("I").join("")}`);
  }
}
const si = async (...e) => {
  const t = await Promise.allSettled(e), n = t.filter((r) => r.status === "fulfilled").map((r) => r.value);
  return t.forEach((r, s) => {
    r.status === "rejected" && console.warn(`evalScope: module with index ${s} could not be loaded:`, r.reason);
  }), n.forEach((r) => {
    Object.entries(r).forEach(([s, i]) => {
      globalThis[s] = i, Fo[s] = i;
    });
  }), n;
};
function HF(e, t = {}) {
  const { wrapExpression: n = !0, wrapAsync: r = !0 } = t;
  n && (e = `{${e}}`), r && (e = `(async ()=>${e})()`);
  const s = `"use strict";return (${e})`;
  return Function(s)();
}
const P2 = async (e, t, n) => {
  let r = {};
  if (t) {
    const u = t(e, n);
    e = u.output, r = u;
  }
  return { mode: "javascript", pattern: await HF(e, { wrapExpression: !!t }), meta: r };
};
let zu, D2, F2, x2, E2;
function Ou() {
  if (!zu)
    throw new Error("no time set! use setTime to define a time source");
  return zu();
}
function ii(e) {
  zu = e;
}
let ju;
function Qo() {
  if (!ju)
    throw new Error("no clockTime set! use setClockTime to define a time source");
  return ju();
}
function ui(e) {
  ju = e;
}
function w2(e) {
  D2 = e;
}
function YF() {
  return D2?.();
}
function S2(e) {
  F2 = e;
}
function qF() {
  return F2;
}
function B2(e) {
  x2 = e;
}
function UF() {
  return x2;
}
function _2(e) {
  E2 = !!e;
}
function $F() {
  return E2;
}
function JF({
  onSchedule: e,
  defaultOutput: t,
  onEvalError: n,
  beforeEval: r,
  beforeStart: s,
  afterEval: i,
  getTime: u,
  transpiler: o,
  onToggle: a,
  editPattern: c,
  onUpdateState: l,
  sync: p = !1,
  setInterval: d,
  clearInterval: g,
  id: M,
  mondo: v = !1
}) {
  if (t)
    throw new Error(
      "defaultOutput has been removed. use onSchedule(hap, time, cps) instead. see https://codeberg.org/uzu/strudel/pulls/2138/"
    );
  const P = {
    schedulerError: void 0,
    evalError: void 0,
    code: "// LOADING",
    activeCode: "// LOADING",
    pattern: void 0,
    miniLocations: [],
    widgets: [],
    pending: !1,
    started: !1
  }, V = {
    id: M
  }, _ = (ne) => {
    Object.assign(P, ne), P.isDirty = P.code !== P.activeCode, P.error = P.evalError || P.schedulerError, l?.(P);
  }, N = {
    onSchedule: k2({ onSchedule: e }),
    getTime: u,
    onToggle: (ne) => {
      _({ started: ne }), _2(ne), a?.(ne), ne || C0();
    },
    setInterval: d,
    clearInterval: g,
    beforeStart: s
  }, E = p && typeof SharedWorker < "u" ? new KF(N) : new C2(N);
  B2(N.onSchedule), w2(() => E.cps);
  let x = {}, B = 0, k;
  const T = function() {
    return x = {}, B = 0, k = void 0, Ve;
  };
  function j(ne) {
    return ne._Pattern ? ne.__pure : ne;
  }
  const Z = async (ne, xe = !0) => (ne = c?.(ne) || ne, await E.setPattern(ne, xe), S2(ne), ne);
  ii(() => E.now()), ui(() => E.getTime());
  const q = () => E.stop(), X = () => E.start(), z = () => E.pause(), J = () => E.toggle(), ie = (ne) => (E.setCps(j(ne)), Ve), te = (ne) => (E.setCps(j(ne) / 60), Ve);
  let ce = [];
  const ue = function(ne) {
    return ce.push(ne), Ve;
  }, Ge = function(ne) {
    return k = ne, Ve;
  }, rt = () => {
    W.prototype.p = function(xe) {
      return typeof xe == "string" && (xe.startsWith("_") || xe.endsWith("_")) ? Ve : (xe.includes("$") && (xe = `${xe}${B}`, B++), x[xe] = this, this);
    }, W.prototype.q = function(xe) {
      return Ve;
    };
    try {
      for (let xe = 1; xe < 10; ++xe)
        Object.defineProperty(W.prototype, `d${xe}`, {
          get() {
            return this.p(xe);
          },
          configurable: !0
        }), Object.defineProperty(W.prototype, `p${xe}`, {
          get() {
            return this.p(xe);
          },
          configurable: !0
        }), W.prototype[`q${xe}`] = Ve;
    } catch (xe) {
      console.warn("injectPatternMethods: error:", xe);
    }
    const ne = L("cpm", function(xe, it) {
      return it._fast(xe / 60 / E.cps);
    });
    return si({
      all: ue,
      each: Ge,
      hush: T,
      cpm: ne,
      setCps: ie,
      setcps: ie,
      setCpm: te,
      setcpm: te
    });
  };
  return { scheduler: E, evaluate: async (ne, xe = !0, it = !0) => {
    if (!ne)
      throw new Error("no code to evaluate");
    try {
      _({ code: ne, pending: !0 }), await rt(), ii(() => E.now()), ui(() => E.getTime()), await r?.({ code: ne }), ce = [], it && T(), v && (ne = `mondolang\`${ne}\``);
      let { pattern: re, meta: Re } = await P2(ne, o, V);
      if (Object.keys(x).length) {
        let De = [], Te = !1;
        for (const [at, fe] of Object.entries(x)) {
          const Ne = at.length > 1 && at.startsWith("S");
          if (Ne && Te === !1 && (De = [], Te = !0), !Te || Te && Ne) {
            const vt = fe.withState((se) => se.setControls({ id: at }));
            De.push(vt);
          }
        }
        k && (De = De.map((at) => k(at))), re = qe(...De);
      } else k && (re = k(re));
      if (ce.length)
        for (const De of ce)
          re = De(re);
      return Fs(re) || (re = Ve), ct("[eval] code updated"), re = await Z(re, xe), _({
        miniLocations: Re?.miniLocations || [],
        widgets: Re?.widgets || [],
        sliders: Re?.sliders || [],
        activeCode: ne,
        pattern: re,
        evalError: void 0,
        schedulerError: void 0,
        pending: !1
      }), i?.({ code: ne, pattern: re, meta: Re }), re;
    } catch (re) {
      ct(`[eval] error: ${re.message}`, "error"), console.error(re), _({ evalError: re, pending: !1 }), n?.(re);
    }
  }, start: X, stop: q, pause: z, setCps: ie, setPattern: Z, setCode: (ne) => _({ code: ne }), toggle: J, state: P };
}
const k2 = ({ onSchedule: e }) => async (t, n, r) => {
  try {
    (!t.context.onSchedule || !t.context.dominantSchedule) && await e(t, n, r), t.context.onSchedule && await t.context.onSchedule(t, n, r);
  } catch (s) {
    kr(s, "getSchedule");
  }
};
let oi;
try {
  oi = window?.speechSynthesis;
} catch {
  console.warn("cannot use window: not in browser?");
}
let Mc = oi?.getVoices();
function QF(e, t, n) {
  oi.cancel();
  const r = new SpeechSynthesisUtterance(e);
  r.lang = t, Mc = oi.getVoices();
  const s = Mc.filter((i) => i.lang.includes(t));
  typeof n == "number" ? r.voice = s[n % s.length] : typeof n == "string" && (r.voice = s.find((i) => i.name === i)), speechSynthesis.speak(r);
}
const e7 = L("speak", function(e, t, n) {
  return n.onSchedule((r) => {
    QF(r.value, e, t);
  });
}), t7 = function(e, t = {}) {
  const n = document.getElementById("code"), r = "background-image:url(" + e + ");background-size:contain;";
  n.style = r;
  const { className: s } = n, i = (a, c) => {
    ({
      style: () => n.style = r + ";" + c,
      className: () => n.className = c + " " + s
    })[a]();
  }, u = Object.entries(t).filter(([a, c]) => typeof c == "function");
  Object.entries(t).filter(([a, c]) => typeof c == "string").forEach(([a, c]) => i(a, c)), u.length;
}, n7 = () => {
  const e = document.getElementById("code");
  e && (e.style = "");
};
W.prototype.onTrigger = function(e, t = !0) {
  return console.warn("onTrigger is deprecated.. use onSchedule(hap, time, cps) instead"), this.onSchedule((n, r, s) => {
    const i = Qo();
    return e(n, i, s, r);
  }, t);
};
W.prototype.onTriggerTime = function(e) {
  return this.onSchedule((t, n) => {
    const r = n - Qo();
    setTimeout(() => {
      e(t);
    }, r * 1e3);
  }, !1);
};
const V2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ClockCollator: Yl,
  Cyclist: C2,
  FXr: Wb,
  FXrel: Xb,
  FXrelease: Rb,
  Fraction: H,
  Hap: Xe,
  Pattern: W,
  State: rr,
  TimeSpan: tt,
  __chooseWith: Ko,
  get __steps() {
    return kt;
  },
  _brandBy: Oo,
  _fitslice: u0,
  _irand: jo,
  _keyDown: Ho,
  _match: o0,
  _mod: lt,
  _morph: No,
  _polymeterListSteps: c0,
  _retime: Ru,
  _slices: Xu,
  accelerate: Th,
  activeLabel: ig,
  ad: fb,
  add: GP,
  adsr: hb,
  almostAlways: BF,
  almostNever: SF,
  always: kF,
  amp: Gh,
  analyze: Qp,
  anchor: Vg,
  and: sD,
  apply: TD,
  applyN: i0,
  ar: db,
  arp: gP,
  arpWith: mP,
  arrange: DP,
  as: Tb,
  asym: y2,
  att: nd,
  attack: td,
  averageArray: Il,
  backgroundImage: t7,
  band: jP,
  bandf: ld,
  bandq: pd,
  bank: $p,
  base: n9,
  base64ToUnicode: jl,
  bbexpr: Id,
  bbst: Gd,
  beat: U5,
  begin: md,
  berlin: yF,
  bgain: Mg,
  binary: J9,
  binaryL: Q9,
  binaryN: k0,
  binaryNL: V0,
  bind: BP,
  binshift: Iy,
  bite: RD,
  bjork: o9,
  bjorklund: Zo,
  blshift: YP,
  bmod: Zb,
  bor: KP,
  bp: fd,
  bpa: A1,
  bpattack: M1,
  bpd: x1,
  bpdc: tm,
  bpdecay: F1,
  bpdepth: $1,
  bpdepthfreq: Q1,
  bpdepthfrequency: J1,
  bpe: d1,
  bpenv: p1,
  bpf: hd,
  bpq: dd,
  bpr: Z1,
  bprate: q1,
  bprelease: I1,
  bps: k1,
  bpshape: em,
  bpskew: nm,
  bpsustain: _1,
  bpsync: U1,
  brak: QD,
  brand: uF,
  brandBy: iF,
  brshift: qP,
  bus: yg,
  busgain: bg,
  bxor: HP,
  bypass: F5,
  byteBeatExpression: Nd,
  byteBeatStartTime: Zd,
  calculateSteps: fP,
  cat: ds,
  ccn: Ab,
  ccv: vb,
  ceil: lD,
  ch: Xd,
  channel: t1,
  channels: Rd,
  chebyshev: A2,
  choose: aF,
  chooseCycles: I0,
  chooseIn: cF,
  chooseInWith: Ci,
  chooseWith: vi,
  chop: s2,
  chord: Bg,
  chorus: Jp,
  chunk: d5,
  chunkBack: y5,
  chunkBackInto: D5,
  chunkInto: C5,
  chunkback: b5,
  chunkbackinto: P5,
  chunkinto: v5,
  clamp: yi,
  cleanupUi: n7,
  clip: qy,
  close: RF,
  coarse: Pd,
  code2hash: iP,
  color: cb,
  colour: lb,
  comb: Ty,
  compose: HC,
  compress: yD,
  compressSpan: bD,
  compressor: ry,
  compressorAttack: uy,
  compressorKnee: sy,
  compressorRatio: iy,
  compressorRelease: oy,
  compressspan: MD,
  constant: YC,
  contract: m0,
  control: Mb,
  controls: jF,
  cosine: B9,
  cosine2: _9,
  cpm: LD,
  cps: Yy,
  createClock: v2,
  createParam: Pi,
  createParams: qo,
  crush: Cd,
  ctf: u1,
  ctlNum: Cb,
  ctranspose: cg,
  cubic: m2,
  curry: Pe,
  curve: eb,
  cut: n1,
  cutoff: i1,
  cycleStruct: zD,
  cycleToSeconds: Hl,
  cyclesPer: LF,
  cyclestruct: WD,
  dec: sd,
  decay: rd,
  degrade: AF,
  degradeBy: MF,
  degradeByWith: bF,
  degree: og,
  delay: Fm,
  delayfb: Em,
  delayfeedback: xm,
  delaysync: km,
  delayt: Bm,
  delaytime: Sm,
  deltaSlide: tb,
  density: py,
  det: Lm,
  detune: Tm,
  dfb: wm,
  dict: kg,
  dictionary: _g,
  diode: g2,
  dist: ey,
  distort: Qg,
  distorttype: ny,
  distortvol: ty,
  div: WP,
  djf: Dm,
  drawLine: $l,
  drive: _d,
  drop: f0,
  dry: Zm,
  ds: pb,
  dt: _m,
  duck: kd,
  duckattack: Ld,
  duckdepth: Vd,
  duckonset: Td,
  dur: Jy,
  duration: $y,
  early: ND,
  echo: e2,
  echoWith: s5,
  echowith: i5,
  eish: p9,
  end: gd,
  enhance: Vy,
  env: Ib,
  eq: eD,
  eqt: tD,
  errorLogger: kr,
  euclid: u9,
  euclidLegato: l9,
  euclidLegatoRot: h9,
  euclidRot: c9,
  euclidish: f9,
  euclidrot: a9,
  evalScope: si,
  evaluate: P2,
  every: VD,
  expand: d0,
  expression: dy,
  extend: p0,
  fadeInTime: Xm,
  fadeOutTime: Rm,
  fadeTime: Gm,
  fanchor: R1,
  fast: xD,
  fastChunk: A5,
  fastGap: AD,
  fastcat: Dt,
  fastchunk: M5,
  fastgap: vD,
  fft: ed,
  filter: w5,
  filterWhen: S5,
  firstOf: kD,
  fit: l2,
  flatten: En,
  floor: aD,
  flux: Qb,
  fluxBy: qb,
  fluxby: Ub,
  fm: sf,
  fm1: uf,
  fm2: of,
  fm3: af,
  fm4: cf,
  fm5: lf,
  fm6: hf,
  fm7: ff,
  fm8: pf,
  fmatt: Vf,
  fmatt1: Tf,
  fmatt2: Lf,
  fmatt3: Nf,
  fmatt4: If,
  fmatt5: Zf,
  fmatt6: Gf,
  fmatt7: Rf,
  fmatt8: Xf,
  fmattack: Df,
  fmattack1: Ff,
  fmattack2: xf,
  fmattack3: Ef,
  fmattack4: wf,
  fmattack5: Sf,
  fmattack6: Bf,
  fmattack7: _f,
  fmattack8: kf,
  fmdec: up,
  fmdec1: op,
  fmdec2: ap,
  fmdec3: cp,
  fmdec4: lp,
  fmdec5: hp,
  fmdec6: fp,
  fmdec7: pp,
  fmdec8: dp,
  fmdecay: $f,
  fmdecay1: Jf,
  fmdecay2: Qf,
  fmdecay3: ep,
  fmdecay4: tp,
  fmdecay5: np,
  fmdecay6: rp,
  fmdecay7: sp,
  fmdecay8: ip,
  fme: Pf,
  fmenv: df,
  fmenv1: mf,
  fmenv2: gf,
  fmenv3: yf,
  fmenv4: bf,
  fmenv5: Mf,
  fmenv6: Af,
  fmenv7: vf,
  fmenv8: Cf,
  fmh: Rh,
  fmh1: Xh,
  fmh2: Wh,
  fmh3: zh,
  fmh4: Oh,
  fmh5: jh,
  fmh6: Kh,
  fmh7: Hh,
  fmh8: Yh,
  fmi: qh,
  fmi1: Uh,
  fmi2: $h,
  fmi3: Jh,
  fmi4: Qh,
  fmi5: ef,
  fmi6: tf,
  fmi7: nf,
  fmi8: rf,
  fmrel: Wp,
  fmrel1: zp,
  fmrel2: Op,
  fmrel3: jp,
  fmrel4: Kp,
  fmrel5: Hp,
  fmrel6: Yp,
  fmrel7: qp,
  fmrel8: Up,
  fmrelease: Vp,
  fmrelease1: Tp,
  fmrelease2: Lp,
  fmrelease3: Np,
  fmrelease4: Ip,
  fmrelease5: Zp,
  fmrelease6: Gp,
  fmrelease7: Rp,
  fmrelease8: Xp,
  fmsus: Dp,
  fmsus1: Fp,
  fmsus2: xp,
  fmsus3: Ep,
  fmsus4: wp,
  fmsus5: Sp,
  fmsus6: Bp,
  fmsus7: _p,
  fmsus8: kp,
  fmsustain: mp,
  fmsustain1: gp,
  fmsustain2: yp,
  fmsustain3: bp,
  fmsustain4: Mp,
  fmsustain5: Ap,
  fmsustain6: vp,
  fmsustain7: Cp,
  fmsustain8: Pp,
  fmwave: Wf,
  fmwave1: zf,
  fmwave2: Of,
  fmwave3: jf,
  fmwave4: Kf,
  fmwave5: Hf,
  fmwave6: Yf,
  fmwave7: qf,
  fmwave8: Uf,
  focus: CD,
  focusSpan: PD,
  focusspan: DD,
  fold: b2,
  fractionalArgs: qC,
  frameRate: Ry,
  frames: Xy,
  freeze: wy,
  freq: Wm,
  freqToMidi: Mo,
  fromBipolar: fD,
  fshift: gy,
  fshiftnote: yy,
  fshiftphase: by,
  ftype: G1,
  func: uD,
  fxr: zb,
  gain: Ih,
  gap: Vr,
  gat: tg,
  gate: eg,
  getAccidentalsOffset: bo,
  getClockTime: Qo,
  getControlName: gs,
  getCps: YF,
  getCurrentKeyboardState: Ul,
  getEventOffsetMs: WC,
  getFreq: Gl,
  getFrequency: Ao,
  getIsStarted: $F,
  getPattern: qF,
  getPerformanceTimeSeconds: oP,
  getPlayableNoteValue: KC,
  getRandsAtTime: Hn,
  getSchedule: k2,
  getScheduleFunc: UF,
  getSoundIndex: jC,
  getTime: Ou,
  grow: V5,
  growlist: k5,
  gt: $P,
  gte: QP,
  hard: d2,
  harmonic: lg,
  hash2code: uP,
  hbrick: Zy,
  hcutoff: ym,
  hold: cd,
  hours: Wy,
  hp: Mm,
  hpa: b1,
  hpattack: y1,
  hpd: D1,
  hpdc: cm,
  hpdecay: P1,
  hpdepth: im,
  hpdepthfreq: om,
  hpdepthfrequency: um,
  hpe: f1,
  hpenv: h1,
  hpf: bm,
  hpq: vm,
  hpr: N1,
  hprate: rm,
  hprelease: L1,
  hps: B1,
  hpshape: am,
  hpskew: lm,
  hpsustain: S1,
  hpsync: sm,
  hresonance: Am,
  hsl: r2,
  hsla: n2,
  hurry: Ob,
  i: kh,
  id: Dr,
  imag: ky,
  inhabit: D9,
  inhabitmod: x9,
  innerBind: _P,
  inside: SD,
  inv: UD,
  invert: qD,
  ir: Og,
  irand: oF,
  irbegin: Hg,
  iresponse: jg,
  irspeed: Kg,
  isControlName: W0,
  isNote: Un,
  isNoteWithOctave: ZC,
  isPattern: Fs,
  isaw: Ai,
  isaw2: Ro,
  isobite: XD,
  isquare: w0,
  isquare2: V9,
  iter: l5,
  iterBack: h5,
  iterback: f5,
  itri: N9,
  itri2: I9,
  jux: $b,
  juxBy: jb,
  juxFlip: Jb,
  juxFlipBy: Hb,
  juxby: Kb,
  juxflipby: Yb,
  kcutoff: vy,
  keep: IP,
  keepif: ZP,
  keyAlias: ql,
  keyDown: TF,
  krush: Ay,
  label: ug,
  lastOf: _D,
  late: r0,
  lbrick: Gy,
  lcm: Ht,
  legato: Uy,
  leslie: ng,
  lfo: Nb,
  linger: OD,
  listRange: Ds,
  lock: Vm,
  log2: cD,
  logKey: go,
  logger: ct,
  loop: yd,
  loopAt: o2,
  loopAtCps: h2,
  loopBegin: bd,
  loopEnd: Ad,
  loopat: a2,
  loopatcps: f2,
  loopb: Md,
  loope: vd,
  lp: a1,
  lpa: g1,
  lpattack: m1,
  lpd: C1,
  lpdc: H1,
  lpdecay: v1,
  lpdepth: z1,
  lpdepthfreq: j1,
  lpdepthfrequency: O1,
  lpe: l1,
  lpenv: c1,
  lpf: o1,
  lpq: Pm,
  lpr: T1,
  lprate: X1,
  lprelease: V1,
  lps: w1,
  lpshape: K1,
  lpskew: Y1,
  lpsustain: E1,
  lpsync: W1,
  lrate: rg,
  lsize: sg,
  lt: UP,
  lte: JP,
  mapArgs: Po,
  mask: xP,
  midi2note: OC,
  midiToFreq: fs,
  midibend: Sb,
  midichan: mb,
  midicmd: bb,
  midimap: gb,
  midiport: yb,
  miditouch: Bb,
  minutes: zy,
  mod: zP,
  mode: Ng,
  morph: $5,
  mouseX: W9,
  mouseY: R9,
  mousex: X9,
  mousey: G9,
  mtranspose: ag,
  mul: XP,
  n: _h,
  nanFallback: Zl,
  ne: nD,
  net: rD,
  never: _F,
  noise: dm,
  note: Vh,
  noteToMidi: qt,
  nothing: It,
  nrpnn: Pb,
  nrpv: Db,
  nudge: pg,
  numeralArgs: zt,
  objectMap: Kl,
  oct: mg,
  octave: dg,
  octaveR: fg,
  octaves: Lg,
  octer: Cy,
  octersub: Py,
  octersubsub: Dy,
  off: JD,
  offset: Tg,
  often: EF,
  open: GF,
  or: iD,
  orbit: gg,
  oschost: kb,
  oscport: Vb,
  outerBind: kP,
  outside: BD,
  overgain: Ag,
  overshape: vg,
  pace: a0,
  pairs: Wl,
  palindrome: r5,
  pan: Cg,
  panchor: Qm,
  panorient: xg,
  panspan: Pg,
  pansplay: Dg,
  panwidth: Fg,
  parray: Io,
  parseFractional: Xl,
  parseNumeral: Co,
  partials: J5,
  patt: Om,
  pattack: zm,
  pcurve: Jm,
  pdec: Km,
  pdecay: jm,
  penv: $m,
  per: X0,
  perCycle: IF,
  perlin: gF,
  perx: ZF,
  ph: Kd,
  phasdp: e1,
  phaser: Hd,
  phasercenter: Ud,
  phaserdepth: Jd,
  phaserrate: jd,
  phasersweep: Yd,
  phases: Q5,
  phc: $d,
  phd: Qd,
  phs: qd,
  pick: D0,
  pickF: g9,
  pickOut: b9,
  pickReset: C9,
  pickRestart: A9,
  pickSqueeze: F9,
  pickmod: F0,
  pickmodF: y9,
  pickmodOut: M9,
  pickmodReset: P9,
  pickmodRestart: v9,
  pickmodSqueeze: E9,
  pipe: Rl,
  pitchJump: nb,
  pitchJumpTime: rb,
  ply: FD,
  plyForEach: c5,
  plyWith: a5,
  pm: PP,
  polyBind: LP,
  polyTouch: _b,
  polymeter: bi,
  polyrhythm: vP,
  postgain: Zh,
  pow: OP,
  pr: CP,
  prel: Um,
  prelease: qm,
  press: n5,
  pressBy: t5,
  progNum: Fb,
  psus: Ym,
  psustain: Hm,
  pure: We,
  pw: Wd,
  pwrate: zd,
  pwsweep: Od,
  rand: Et,
  rand2: sF,
  randL: eF,
  randcat: lF,
  randrun: T0,
  range: pD,
  range2: mD,
  rangex: dD,
  rarely: wF,
  ratio: gD,
  rdim: Xg,
  real: _y,
  ref: Y5,
  register: L,
  registerControl: F,
  registerMultiControl: bn,
  reify: O,
  rel: ad,
  release: od,
  removeUndefineds: hr,
  repeatCycles: p5,
  repl: JF,
  replicate: _5,
  reset_state: C0,
  reset_timelines: P0,
  resonance: Cm,
  rev: s0,
  revv: e5,
  rfade: zg,
  rib: E5,
  ribbon: x5,
  ring: Fy,
  ringdf: Ey,
  ringf: xy,
  rlp: Gg,
  room: Ig,
  roomdim: Rg,
  roomfade: Wg,
  roomlp: Zg,
  roomsize: Yg,
  rotate: vo,
  round: oD,
  rsize: $g,
  run: _0,
  s: z0,
  s_add: R5,
  s_alt: N5,
  s_cat: L5,
  s_contract: O5,
  s_expand: W5,
  s_extend: z5,
  s_polymeter: I5,
  s_sub: X5,
  s_taper: Z5,
  s_taperlist: G5,
  s_tour: j5,
  s_zip: K5,
  saw: Es,
  saw2: Go,
  scram: Ny,
  scramble: nF,
  scrub: Lb,
  scut: r1,
  seconds: Oy,
  secondsPer: R0,
  seed: rF,
  seg: KD,
  segment: jD,
  semitone: wg,
  seq: Zu,
  seqPLoop: FP,
  sequence: Gt,
  sequenceP: e0,
  set: NP,
  setClockTime: ui,
  setCpsFunc: w2,
  setDefaultJoin: AP,
  setIsStarted: _2,
  setPattern: S2,
  setScheduleFunc: B2,
  setStringParser: Jl,
  setTime: ii,
  shape: Jg,
  shrink: y0,
  shrinklist: g0,
  shuffle: tF,
  signal: yt,
  silence: Ve,
  sine: x0,
  sine2: Xo,
  sinefold: M2,
  size: qg,
  slice: $o,
  slide: Eg,
  slow: ED,
  slowChunk: g5,
  slowcat: Vn,
  slowcatPrime: ko,
  slowchunk: m5,
  smear: Ly,
  smooth: XF,
  soft: p2,
  sol2note: nP,
  someCycles: xF,
  someCyclesBy: FF,
  sometimes: DF,
  sometimesBy: PF,
  songPtr: jy,
  sound: O0,
  source: Sh,
  sparsity: wD,
  speak: e7,
  speed: Yo,
  sper: NF,
  splice: c2,
  splitAt: Do,
  spread: Im,
  square: E0,
  square2: k9,
  squeeze: w9,
  squeezeBind: VP,
  squiz: ly,
  src: Bh,
  stack: qe,
  stackBy: n0,
  stackCenter: Bo,
  stackCentre: _o,
  stackLeft: wo,
  stackRepeat: t0,
  stackRight: So,
  stackcut: s1,
  steady: S9,
  stepBind: TP,
  stepalt: l0,
  stepcat: Vt,
  steps: H5,
  stepsPerOctave: hg,
  stretch: ay,
  striate: i2,
  stringifyValues: ps,
  struct: EP,
  strudelScope: Fo,
  stut: t2,
  stutWith: u5,
  stutwith: o5,
  sub: RP,
  superimpose: wP,
  sus: ud,
  sustain: id,
  sustainpedal: my,
  swing: YD,
  swingBy: HD,
  sysex: xb,
  sysexdata: wb,
  sysexid: Eb,
  sz: Ug,
  take: h0,
  time: Z9,
  timeCat: Lo,
  timecat: T5,
  timeline: d9,
  toBipolar: hD,
  tokenizeNote: yo,
  tour: b0,
  transient: Gb,
  trem: Fd,
  tremolo: Dd,
  tremolodepth: Ed,
  tremolophase: Sd,
  tremoloshape: Bd,
  tremoloskew: wd,
  tremolosync: xd,
  tri: T9,
  tri2: L9,
  triode: My,
  tsdelay: By,
  uid: Ky,
  undegrade: CF,
  undegradeBy: vF,
  unicodeToBase64: Ol,
  uniq: rP,
  uniqsort: sP,
  uniqsortr: zl,
  unison: Nm,
  unit: cy,
  useRNG: $9,
  v: pm,
  val: Hy,
  valueToMidi: XC,
  vel: Nh,
  velocity: Lh,
  vib: hm,
  vibmod: mm,
  vibrato: fm,
  vmod: gm,
  voice: Sg,
  vowel: hy,
  warp: ah,
  warpatt: hh,
  warpattack: lh,
  warpdc: vh,
  warpdec: ph,
  warpdecay: fh,
  warpdepth: Mh,
  warpenv: Eh,
  warpmode: Ph,
  warprate: bh,
  warprel: yh,
  warprelease: gh,
  warpshape: Ah,
  warpskew: Ch,
  warpsus: mh,
  warpsustain: dh,
  warpsync: wh,
  waveloss: fy,
  wavetablePhaseRand: xh,
  wavetablePosition: K0,
  wavetableWarp: ch,
  wavetableWarpMode: Dh,
  wchoose: fF,
  wchooseCycles: G0,
  when: $D,
  whenKey: VF,
  withSeed: N0,
  withValue: SP,
  within: B5,
  worklet: t9,
  wrandcat: pF,
  wt: j0,
  wtatt: q0,
  wtattack: Y0,
  wtdc: uh,
  wtdec: $0,
  wtdecay: U0,
  wtdepth: sh,
  wtenv: H0,
  wtphaserand: Fh,
  wtrate: nh,
  wtrel: th,
  wtrelease: eh,
  wtshape: ih,
  wtskew: oh,
  wtsus: Q0,
  wtsustain: J0,
  wtsync: rh,
  xfade: Jo,
  xsdelay: Sy,
  zcrush: ub,
  zdelay: ob,
  zip: M0,
  zipWith: gi,
  zmod: ib,
  znoise: sb,
  zoom: ID,
  zoomArc: ZD,
  zoomarc: GD,
  zrand: Qy,
  zzfx: ab
}, Symbol.toStringTag, { value: "Module" }));
if (typeof DelayNode < "u") {
  class e extends DelayNode {
    constructor(n, r, s, i) {
      return super(n), r = Math.abs(r), this.delayTime.value = s, this.feedbackGain = n.createGain(), this.feedbackGain.gain.value = Math.min(Math.abs(i), 0.995), this.feedback = this.feedbackGain.gain, this.delayGain = n.createGain(), this.delayGain.gain.value = r, this.connect(this.feedbackGain), this.connect(this.delayGain), this.feedbackGain.connect(this), this.connect = (u) => this.delayGain.connect(u), this;
    }
    start(n) {
      this.delayGain.gain.setValueAtTime(this.delayGain.gain.value, n + this.delayTime.value);
    }
  }
  BaseAudioContext.prototype.createFeedbackDelay = function(t, n, r) {
    return new e(this, t, n, r);
  };
}
const ys = /* @__PURE__ */ new Map(), ea = Symbol("nodePoolKey"), r7 = (e) => !!e[ea], s7 = () => {
  for (const e of ys)
    for (const t of e)
      t instanceof AudioNode && Fe(t);
  ys.clear();
}, T2 = (e) => e.context?.currentTime ?? 0, i7 = (e) => {
  const t = /* @__PURE__ */ new Set();
  e.parameters?.forEach((s) => t.add(s));
  const n = /* @__PURE__ */ new Set();
  let r = e;
  for (; r !== Object.prototype; ) {
    for (const s of Object.getOwnPropertyNames(r)) {
      if (n.has(s)) continue;
      n.add(s);
      const i = e[s];
      i instanceof AudioParam && t.add(i);
    }
    r = Object.getPrototypeOf(r);
  }
  return t;
}, ta = (e) => {
  if (e.disconnect(), e instanceof AudioScheduledSourceNode)
    return;
  const t = e[ea];
  if (t == null) return;
  const n = T2(e);
  i7(e).forEach((s) => s.cancelScheduledValues(n));
  const r = ys.get(t) ?? [];
  r.push(new WeakRef(e)), ys.set(t, r);
}, u7 = (e) => {
  if (!(e instanceof AudioWorkletNode)) return !0;
  const t = T2(e), n = e?.parameters?.get("end").value ?? 0;
  return t < n + 0.45;
}, ws = (e, t) => {
  const n = ys.get(e) ?? [];
  let r, s = !1;
  for (; n.length; )
    if (r = n.pop()?.deref(), r != null && u7(r)) {
      s = !0;
      break;
    }
  return s || (r = t()), r[ea] = e, r;
};
function L2(e, t, n, r) {
  return t + (e - t) * Math.exp(-n * r);
}
class N2 {
  p;
  // smoothed clock offset
  lastTime;
  audioContext;
  constructor(t) {
    this.audioContext = t;
  }
  // delta between audio and performance time in ms
  getOffset() {
    const { contextTime: t, performanceTime: n } = this.audioContext.getOutputTimestamp();
    if (!t || !n)
      return;
    const r = n - t * 1e3, s = n - (this.lastTime ?? n), i = r - this.p;
    return Math.abs(i) > 20 ? (console.log(`[ClockBridge] snap with ${(i / 1e3).toFixed(2)}s deprivation`), this.p = r) : this.p = L2(this.p ?? r, r, 1e-4, s), this.lastTime = n, this.p;
  }
  getPerformanceTime(t) {
    const n = this.getOffset();
    return t * 1e3 + n;
  }
  getAudioContextTime(t) {
    const n = this.getOffset();
    return (t - n) / 1e3;
  }
}
let Wn, Ku;
const I2 = () => bs(new AudioContext()), bs = (e) => (s7(), Wn && Wn.state !== "closed" && Wn.close(), Wn = e, Ku = new N2(Wn), Wn), Me = () => Wn || I2();
function o7() {
  return Ku || Me(), Ku;
}
function a7() {
  return Me().currentTime;
}
let Z2 = (e) => console.log(e);
function Ms(e, t = "superdough") {
  ot(`[${t}] error: ${e.message}`);
}
const ot = (...e) => Z2(...e), G2 = (e) => {
  Z2 = e;
};
let ru = {};
function R2(e, t) {
  const n = Me();
  if (ru[e])
    return ru[e];
  const r = 2 * n.sampleRate, s = n.createBuffer(1, r, n.sampleRate), i = s.getChannelData(0);
  let u = 0, o, a, c, l, p, d, g;
  o = a = c = l = p = d = g = 0;
  for (let M = 0; M < r; M++)
    if (e === "white")
      i[M] = Math.random() * 2 - 1;
    else if (e === "brown") {
      let v = Math.random() * 2 - 1;
      i[M] = (u + 0.02 * v) / 1.02, u = i[M];
    } else if (e === "pink") {
      let v = Math.random() * 2 - 1;
      o = 0.99886 * o + v * 0.0555179, a = 0.99332 * a + v * 0.0750759, c = 0.969 * c + v * 0.153852, l = 0.8665 * l + v * 0.3104856, p = 0.55 * p + v * 0.5329522, d = -0.7616 * d - v * 0.016898, i[M] = o + a + c + l + p + d + g + v * 0.5362, i[M] *= 0.11, g = v * 0.115926;
    } else if (e === "crackle") {
      const v = t * 0.01;
      Math.random() < v ? i[M] = Math.random() * 2 - 1 : i[M] = 0;
    }
  return e !== "crackle" && (ru[e] = s), s;
}
function Hu(e = "white", t, n = 0.02) {
  const s = Me().createBufferSource();
  return s.buffer = R2(e, n), s.loop = !0, s.start(t), {
    node: s,
    stop: (i) => s.stop(i)
  };
}
function c7(e, t, n) {
  const r = Hu("pink", n), s = Y2(e, r.node, t);
  return sn(r.node, () => {
    Fe(r.node);
  }), {
    node: s.node,
    stop: (i) => r?.stop(i),
    teardown: s.teardown
  };
}
const l7 = (e) => {
  if (typeof e != "string")
    return [];
  const [t, n = "", r] = e.match(/^([a-gA-G])([#bsf]*)(-?[0-9]*)$/)?.slice(1) || [];
  return t ? [t, n, r ? Number(r) : void 0] : [];
}, h7 = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, f7 = { "#": 1, b: -1, s: 1, f: -1 }, p7 = (e) => e?.split("").reduce((t, n) => t + f7[n], 0) || 0, Di = (e, t = 3) => {
  const [n, r, s = t] = l7(e);
  if (!n)
    throw new Error('not a note: "' + e + '"');
  const i = h7[n.toLowerCase()], u = p7(r);
  return (Number(s) + 1) * 12 + i + u;
}, X2 = (e) => Math.pow(2, (e - 69) / 12) * 440, pn = (e, t, n) => Math.min(Math.max(e, t), n), d7 = (e) => 12 * Math.log(e / 440) / Math.LN2 + 69, m7 = (e, t) => {
  if (typeof e != "object")
    throw new Error("valueToMidi: expected object value");
  let { freq: n, note: r } = e;
  return typeof n == "number" ? d7(n) : typeof r == "string" ? Di(r) : typeof r == "number" ? r : t;
};
function wn(e, t = 0, n) {
  return isNaN(Number(e)) ? (!n && ot(`"${e}" is not a number, falling back to ${t}`, "warning"), t) : e;
}
const W2 = (e, t) => (e % t + t) % t, Ac = (e, t) => W2(Math.round(wn(e, 0)), t);
function vc(e, t) {
  return e / t;
}
function z2(e, t) {
  const { s: n, n: r = 0 } = e;
  let s = m7(e, 36), i = s - 36, u, o = 0;
  if (Array.isArray(t))
    o = Ac(r, t.length), u = t[o];
  else {
    const c = (p) => Di(p) - s, l = Object.keys(t).filter((p) => !p.startsWith("_")).reduce(
      (p, d, g) => !p || Math.abs(c(d)) < Math.abs(c(p)) ? d : p,
      null
    );
    i = -c(l), o = Ac(r, t[l].length), u = t[l][o];
  }
  const a = `${n}:${o}`;
  return { transpose: i, url: u, index: o, midi: s, label: a };
}
const su = (e, t) => Object.fromEntries(Object.entries(t).map(([n, r]) => [n, e[r]])), O2 = (e) => {
  try {
    return new URL(".", new URL(e)).href.replace(/\/$/, "");
  } catch {
    return e.split("/").slice(0, -1).join("/");
  }
}, na = ["pink", "white", "brown", "crackle"];
function je(e, t = Me()) {
  const n = t.createGain();
  return n.gain.value = e, n;
}
let Yr, Ks;
function g7() {
  Yr && Ks === Me() || (Ks = Me(), Yr = new ConstantSourceNode(Ks), Yr.offset.value = 1e-7, Yr.connect(Ks.destination), Yr.start());
}
function As(e, t, n) {
  const r = je(n);
  return e.connect(r), r.connect(t), r;
}
const Cc = (e, t, n, r) => r - n === 0 ? 0 : (t - e) / (r - n);
function _t(e, t, n, r) {
  const s = new AudioWorkletNode(e, t, r);
  return Object.entries(n).forEach(([i, u]) => {
    u !== void 0 && (s.parameters.get(i).value = u);
  }), s;
}
const Lt = (e, t, n, r, s, i, u, o, a, c = "exponential") => {
  t = wn(t), n = wn(n), r = wn(r), s = wn(s);
  const l = c === "exponential" ? "exponentialRampToValueAtTime" : "linearRampToValueAtTime";
  c === "exponential" && (i = i === 0 ? 1e-3 : i, u = u === 0 ? 1e-3 : u);
  const p = u - i, d = i + r * p, g = a - o, M = (v) => {
    let P;
    return t > v ? P = v * Cc(i, u, 0, t) + i : P = (v - t) * Cc(u, d, 0, n) + u, c === "exponential" && (P = P || 1e-3), P;
  };
  e.setValueAtTime(i, o), t > g ? e[l](M(g), a) : t + n > g ? (e[l](M(t), o + t), e[l](M(g), a)) : (e[l](M(t), o + t), e[l](M(t + n), o + t + n), e.setValueAtTime(d, a)), e[l](i, a + s);
};
function y7(e) {
  return typeof e == "number" ? e % 5 : { tri: 0, triangle: 0, sine: 1, ramp: 2, saw: 3, square: 4 }[e] ?? 0;
}
function j2(e, t = {}) {
  return _t(e, "envelope-processor", t);
}
function Lr(e, t = {}) {
  const {
    shape: n = 0,
    begin: r = 0,
    end: s = 0,
    time: i,
    depth: u = 1,
    dcoffset: o = -0.5,
    frequency: a = 1,
    skew: c = 0.5,
    phaseoffset: l = 0,
    curve: p = 1,
    min: d,
    max: g,
    ...M
  } = t, v = {
    begin: r,
    end: s,
    time: i ?? r,
    depth: u,
    dcoffset: o,
    frequency: a,
    skew: c,
    phaseoffset: l,
    curve: p,
    shape: y7(n),
    min: d ?? o * u,
    max: g ?? o * u + u,
    ...M
  };
  return _t(e, "lfo-processor", v);
}
function K2(e, t, n, r, s, i) {
  const u = ws("compressor", () => new DynamicsCompressorNode(e, {}));
  return Object.entries({
    threshold: t ?? -3,
    ratio: n ?? 10,
    knee: r ?? 10,
    attack: s ?? 5e-3,
    release: i ?? 0.05
  }).forEach(([a, c]) => {
    u[a].value = c;
  }), u;
}
const Nt = (e, t = "linear", n) => {
  const [u, o, a, c] = e;
  if (u == null && o == null && a == null && c == null)
    return n ?? [1e-3, 1e-3, 1, 0.01];
  const l = a ?? (u != null && o == null || u == null && o == null ? 1 : 1e-3);
  return [Math.max(u ?? 0, 1e-3), Math.max(o ?? 0, 1e-3), Math.min(l, 1), Math.max(c ?? 0, 0.01)];
};
function ra(e, t, n, r, s) {
  let { defaultDepth: i = 1, depth: u, dcoffset: o, ...a } = s;
  u == null && (u = Object.values(a).some((p) => p != null) ? i : 0);
  let c;
  return u && (c = Lr(e, {
    begin: n,
    end: r,
    depth: u,
    dcoffset: o,
    ...a
  }), c.connect(t)), c;
}
function Yu(e, t, n, r, s, i) {
  let { amount: u, offset: o, defaultAmount: a = 1, curve: c = "linear", values: l, holdEnd: p, defaultValues: d } = s;
  u == null && (u = l.some((_) => _ != null) ? a : 0);
  const g = o ?? 0, M = u + g;
  if (Math.abs(M - g)) {
    const [V, _, N, E] = Nt(l, c, d);
    Lt(t, V, _, N, E, g, M, n, p, c);
  }
  return ra(e, t, n, r, i);
}
function H2(e, t, n, r, s, i) {
  let {
    frequency: u,
    anchor: o,
    env: a,
    type: c,
    model: l,
    q: p = 1,
    drive: d = 0.69,
    depth: g,
    depthfrequency: M,
    dcoffset: v = -0.5,
    skew: P,
    shape: V,
    rate: _,
    sync: N
  } = r, E, x;
  l === "ladder" && c === "lowpass" ? (x = _t(e, "ladder-processor", { frequency: u, q: p, drive: d }), E = x.parameters.get("frequency")) : (x = ws("filter", () => e.createBiquadFilter()), x.type = c, Object.entries({ Q: p, frequency: u }).forEach(([ie, te]) => {
    x[ie].value = te;
  }), E = x.frequency);
  const B = [r.attack, r.decay, r.sustain, r.release], [k, T, j, Z] = Nt(B, "exponential", [5e-3, 0.14, 0, 0.1]);
  if ([...B, a].some((J) => J !== void 0)) {
    a = wn(a, 1, !0), o = wn(o, 0, !0);
    const J = Math.abs(a), ie = J * o;
    let te = pn(2 ** -ie * u, 0, 2e4), ce = pn(2 ** (J - ie) * u, 0, 2e4);
    a < 0 && ([te, ce] = [ce, te]), Lt(E, k, T, j, Z, te, ce, t, n, "exponential");
  }
  N != null && (_ = s * N);
  const X = [g, M, P, V, _].some((J) => J !== void 0);
  let z;
  if (X) {
    g = g ?? 1;
    const J = i / s, te = {
      depth: M ?? (g ?? 1) * u,
      dcoffset: v,
      skew: P,
      shape: V,
      frequency: _ ?? s,
      min: -u + 30,
      max: 2e4 - u,
      time: J,
      curve: 1
    };
    z = ra(e, E, t, n, te);
  }
  return { filter: x, lfo: z };
}
let Pc = (e) => e < 0.5 ? 1 : 1 - (e - 0.5) / 0.5;
function Y2(e, t, n = 0) {
  const r = Me();
  if (!n)
    return e;
  let s = r.createGain(), i = r.createGain();
  e.connect(s), t.connect(i), s.gain.value = Pc(n), i.gain.value = Pc(1 - n);
  let u = r.createGain();
  return s.connect(u), i.connect(u), {
    node: u,
    teardown: () => {
      Fe(s), Fe(i), e.disconnect(s), t.disconnect(i);
    }
  };
}
let b7 = ["linear", "exponential"];
function wr(e, t, n, r) {
  if ((t.pattack ?? t.pdecay ?? t.psustain ?? t.prelease ?? t.penv) === void 0)
    return;
  const i = wn(t.penv, 1, !0), u = b7[t.pcurve ?? 0];
  let [o, a, c, l] = Nt(
    [t.pattack, t.pdecay, t.psustain, t.prelease],
    u,
    [0.2, 1e-3, 1, 1e-3]
  ), p = t.panchor ?? c;
  const d = i * 100, g = 0 - d * p, M = d - d * p;
  Lt(e, o, a, c, l, g, M, n, r, u);
}
function Sr(e, t, n) {
  const { vibmod: r = 0.5, vib: s } = t;
  let i;
  if (s > 0) {
    i = Me().createOscillator(), i.frequency.value = s;
    const u = Me().createGain();
    return u.gain.value = r * 100, i.connect(u), u.connect(e), sn(i, () => {
      Fe(u), Fe(i);
    }), i.start(n), { stop: (o) => i.stop(o), nodes: { vib: [i], vib_gain: [u] } };
  }
}
function M7(e, t, n = Me()) {
  const r = n.currentTime;
  fn(n, e, r, t);
}
function fn(e, t, n, r) {
  const s = new ConstantSourceNode(e), i = je(0, e);
  return i.connect(e.destination), s.connect(i), sn(s, () => {
    Fe(i), Fe(s), t();
  }), s.start(n), s.stop(r), s;
}
const A7 = (e, t = "sine") => {
  const n = Me();
  let r;
  return na.includes(t) ? (r = n.createBufferSource(), r.buffer = R2(t, 2), r.loop = !0) : (r = n.createOscillator(), r.type = t, r.frequency.value = e), r.start(), r;
}, v7 = (e, t, n = "sine") => {
  const s = e.value * t;
  return { osc: A7(s, n), freq: s };
};
function vs(e, t, n) {
  const r = Me(), s = [], i = {}, u = {};
  for (let o = 1; o <= 8; o++)
    for (let a = 0; a <= 8; a++) {
      let c;
      o === a + 1 ? c = `fmi${o === 1 ? "" : o}` : c = `fmi${o}${a}`;
      const l = t[c] ?? (o === a + 1 ? t[`fmi${o}${a}`] : void 0);
      if (!l) continue;
      let p = [];
      for (let [d, g] of [
        [!0, o],
        // source
        [!1, a]
        // target
      ]) {
        if (g === 0) {
          p.push(e);
          continue;
        }
        if (!i[g]) {
          const x = g === 1 ? "" : g, { osc: B, freq: k } = v7(e, t[`fmh${x}`] ?? 1, t[`fmwave${x}`] ?? "sine");
          s.push(B);
          const T = [B], j = ["attack", "decay", "sustain", "release"].map((q) => t[`fm${q}${x}`]);
          let Z = B;
          if (j.some((q) => q !== void 0)) {
            const q = r.createGain(), [X, z, J, ie] = Nt(j), te = n + t.duration, ce = t[`fmenv${x}`] ?? "exp";
            Lt(
              q.gain,
              X,
              z,
              J,
              ie,
              0,
              1,
              n,
              te,
              ce === "exp" ? "exponential" : "linear"
            ), T.push(q), Z = B.connect(q);
          }
          i[g] = { input: B.frequency, output: Z, freq: k, osc: B, toCleanup: T }, u[`fm_${g}`] = [B];
        }
        const { input: M, output: v, freq: P, osc: V, toCleanup: _ } = i[g], N = je(l), E = je(P);
        p.push(d ? v.connect(N).connect(E) : M), Q2(V, [..._, N, E]), u[`fm_${g}_gain`] = [N];
      }
      if (!p[1]) {
        ot(
          `[superdough] control ${c} failed to connect FM ${o} to target ${a} due to missing frequency parameter (likely because fm${a} is noise)`,
          "warning"
        );
        continue;
      }
      p[0].connect(p[1]);
    }
  return {
    nodes: u,
    stop: (o) => s.forEach((a) => a?.stop(o))
  };
}
const q2 = (e) => e / (1 + e), C7 = (e, t) => (e % t + t) % t, P7 = (e, t) => (1 + t) * e / (1 + t * Math.abs(e)), xr = (e, t) => Math.tanh(e * (1 + t)), D7 = (e, t) => pn((1 + t) * e, -1, 1), U2 = (e, t) => {
  let n = (1 + 0.5 * t) * e;
  const r = C7(n + 1, 4);
  return 1 - Math.abs(r - 2);
}, F7 = (e, t) => Math.sin(Math.PI / 2 * U2(e, t)), x7 = (e, t) => {
  const n = q2(Math.log1p(t)), r = (e - n / 3 * e * e * e) / (1 - n / 3);
  return xr(r, t);
}, $2 = (e, t, n = !1) => {
  const r = 1 + 2 * t, i = 0.07 * q2(Math.log1p(t)), u = xr(e + i, 2 * t), o = xr(n ? i : -e + i, 2 * t), a = u - o, c = 1 / Math.cosh(r * i), l = c * c, p = Math.max(1e-8, (n ? 1 : 2) * r * l);
  return xr(a / p, t);
}, E7 = (e, t) => $2(e, t, !0), w7 = (e, t) => {
  const n = 10 * Math.log1p(t);
  let r = 1, s = e, i, u = 0;
  for (let o = 1; o < 64; o++) {
    if (o < 2) {
      u += o == 0 ? r : s;
      continue;
    }
    i = 2 * e * r - s, s = r, r = i, o % 2 === 0 && (u += Math.min(1.3 * n / o, 2) * i);
  }
  return xr(u, n / 20);
}, sa = {
  scurve: P7,
  soft: xr,
  hard: D7,
  cubic: x7,
  diode: $2,
  asym: E7,
  fold: U2,
  sinefold: F7,
  chebyshev: w7
}, qr = Object.freeze(Object.keys(sa)), S7 = (e) => {
  let t = e;
  typeof e == "string" && (t = qr.indexOf(e), t === -1 && (ot(`[superdough] Could not find waveshaping algorithm ${e}.
        Available options are ${qr.join(", ")}.
        Defaulting to ${qr[0]}.`), t = 0));
  const n = qr[t % qr.length];
  return sa[n];
}, J2 = (e, t, n) => _t(Me(), "distort-processor", { distort: e, postgain: t }, { processorOptions: { algorithm: n } }), zn = (e, t = 36) => {
  let { note: n, freq: r, octave: s = 0 } = e;
  return n = n || t, typeof n == "string" && (n = Di(n)), !r && typeof n == "number" && (r = X2(n)), r *= Math.pow(2, s), Number(r);
}, sn = (e, t) => {
  const n = t;
  e.onended = function() {
    n && n(), this.onended = null;
  };
}, Fe = (e) => {
  if (e != null) {
    if (!(e instanceof AudioNode))
      throw new Error("releaseAudioNode can only release an AudioNode");
    if (e.disconnect(), e instanceof AudioScheduledSourceNode)
      try {
        e.stop();
      } catch {
        e.start(e.context.currentTime + 5), e.stop();
      }
    e instanceof AudioWorkletNode && e.parameters.get("end")?.setValueAtTime(0, 0);
  }
}, Q2 = (e, t) => {
  sn(e, () => t.forEach((n) => Fe(n)));
};
var ia = {};
ia.generateReverb = function(e, t) {
  for (var n = e.audioContext || new AudioContext(), r = n.sampleRate, s = e.numChannels || 2, i = e.decayTime * 1.5, u = Math.round(e.decayTime * r), o = Math.round(i * r), a = Math.round((e.fadeInTime || 0) * r), c = Math.pow(1 / 1e3, 1 / u), l = n.createBuffer(s, o, r), p = 0; p < s; p++) {
    for (var d = l.getChannelData(p), g = 0; g < o; g++)
      d[g] = k7() * Math.pow(c, g);
    for (var g = 0; g < a; g++)
      d[g] *= g / a;
  }
  B7(l, e.lpFreqStart || 0, e.lpFreqEnd || 0, e.decayTime, t);
};
ia.generateGraph = function(e, t, n, r, s) {
  var i = document.createElement("canvas");
  i.width = t, i.height = n;
  var u = i.getContext("2d");
  u.fillStyle = "#000", u.fillRect(0, 0, i.width, i.height), u.fillStyle = "#fff";
  for (var o = t / e.length, a = n / (s - r), c = 0; c < e.length; c++)
    u.fillRect(c * o, n - (e[c] - r) * a, 1, 1);
  return i;
};
var B7 = function(e, t, n, r, s) {
  if (t == 0) {
    s(e);
    return;
  }
  var i = _7(e), u = new OfflineAudioContext(e.numberOfChannels, i[0].length, e.sampleRate), o = u.createBufferSource();
  o.buffer = e;
  var a = u.createBiquadFilter();
  t = Math.min(t, e.sampleRate / 2), n = Math.min(n, e.sampleRate / 2), a.type = "lowpass", a.Q.value = 1e-4, a.frequency.setValueAtTime(t, 0), a.frequency.linearRampToValueAtTime(n, r), o.connect(a), a.connect(u.destination), o.start(), u.oncomplete = function(c) {
    s(c.renderedBuffer), Fe(a), Fe(o);
  }, u.startRendering(), window.filterNode = a;
}, _7 = function(e) {
  for (var t = [], n = 0; n < e.numberOfChannels; n++)
    t[n] = e.getChannelData(n);
  return t;
}, k7 = function() {
  return Math.random() * 2 - 1;
};
typeof AudioContext < "u" && (BaseAudioContext.prototype.adjustLength = function(e, t, n = 1, r = 0) {
  const s = Math.floor(pn(r, 0, 1) * t.length), i = t.sampleRate * e, u = this.createBuffer(t.numberOfChannels, t.length, t.sampleRate);
  for (let o = 0; o < t.numberOfChannels; o++) {
    let a = t.getChannelData(o), c = u.getChannelData(o);
    for (let l = 0; l < i; l++) {
      let p = (s + l * Math.abs(n)) % a.length;
      n < 1 && (p = p * -1), c[l] = a.at(p) || 0;
    }
  }
  return u;
}, BaseAudioContext.prototype.createReverb = function(e, t, n, r, s, i, u) {
  const o = this.createConvolver();
  return o.generate = (a = 2, c = 0.1, l = 15e3, p = 1e3, d, g, M) => {
    o.duration = a, o.fade = c, o.lp = l, o.dim = p, o.ir = d, o.irspeed = g, o.irbegin = M, d ? o.buffer = this.adjustLength(a, d, g, M) : ia.generateReverb(
      {
        audioContext: this,
        numChannels: 2,
        decayTime: a,
        fadeInTime: c,
        lpFreqStart: l,
        lpFreqEnd: p
      },
      (v) => {
        o.buffer = v;
      }
    );
  }, o.generate(e, t, n, r, s, i, u), o;
});
var Dc = {
  a: { freqs: [660, 1120, 2750, 3e3, 3350], gains: [1, 0.5012, 0.0708, 0.0631, 0.0126], qs: [80, 90, 120, 130, 140] },
  e: { freqs: [440, 1800, 2700, 3e3, 3300], gains: [1, 0.1995, 0.1259, 0.1, 0.1], qs: [70, 80, 100, 120, 120] },
  i: { freqs: [270, 1850, 2900, 3350, 3590], gains: [1, 0.0631, 0.0631, 0.0158, 0.0158], qs: [40, 90, 100, 120, 120] },
  o: { freqs: [430, 820, 2700, 3e3, 3300], gains: [1, 0.3162, 0.0501, 0.0794, 0.01995], qs: [40, 80, 100, 120, 120] },
  u: { freqs: [370, 630, 2750, 3e3, 3400], gains: [1, 0.1, 0.0708, 0.0316, 0.01995], qs: [40, 60, 100, 120, 120] },
  ae: { freqs: [650, 1515, 2400, 3e3, 3350], gains: [1, 0.5, 0.1008, 0.0631, 0.0126], qs: [80, 90, 120, 130, 140] },
  aa: { freqs: [560, 900, 2570, 3e3, 3300], gains: [1, 0.5, 0.0708, 0.0631, 0.0126], qs: [80, 90, 120, 130, 140] },
  oe: { freqs: [500, 1430, 2300, 3e3, 3300], gains: [1, 0.2, 0.0708, 0.0316, 0.01995], qs: [40, 60, 100, 120, 120] },
  ue: { freqs: [250, 1750, 2150, 3200, 3300], gains: [1, 0.1, 0.0708, 0.0316, 0.01995], qs: [40, 60, 100, 120, 120] },
  y: { freqs: [400, 1460, 2400, 3e3, 3300], gains: [1, 0.2, 0.0708, 0.0316, 0.02995], qs: [40, 60, 100, 120, 120] },
  uh: { freqs: [600, 1250, 2100, 3100, 3500], gains: [1, 0.3, 0.0608, 0.0316, 0.01995], qs: [40, 70, 100, 120, 130] },
  un: { freqs: [500, 1240, 2280, 3e3, 3500], gains: [1, 0.1, 0.1708, 0.0216, 0.02995], qs: [40, 60, 100, 120, 120] },
  en: { freqs: [600, 1480, 2450, 3200, 3300], gains: [1, 0.15, 0.0708, 0.0316, 0.02995], qs: [40, 60, 100, 120, 120] },
  an: { freqs: [700, 1050, 2500, 3e3, 3300], gains: [1, 0.1, 0.0708, 0.0316, 0.02995], qs: [40, 60, 100, 120, 120] },
  on: { freqs: [500, 1080, 2350, 3e3, 3300], gains: [1, 0.1, 0.0708, 0.0316, 0.02995], qs: [40, 60, 100, 120, 120] },
  get æ() {
    return this.ae;
  },
  get ø() {
    return this.oe;
  },
  get ɑ() {
    return this.aa;
  },
  get å() {
    return this.aa;
  },
  get ö() {
    return this.oe;
  },
  get ü() {
    return this.ue;
  },
  get ı() {
    return this.y;
  }
};
if (typeof GainNode < "u") {
  class e extends GainNode {
    constructor(n, r) {
      if (super(n), !Dc[r])
        throw new Error("vowel: unknown vowel " + r);
      const { gains: s, qs: i, freqs: u } = Dc[r];
      this.makeupGain = n.createGain(), this.filters = [], this.gains = [];
      for (let o = 0; o < 5; o++) {
        const a = n.createGain();
        a.gain.value = s[o];
        const c = n.createBiquadFilter();
        c.type = "bandpass", c.Q.value = i[o], c.frequency.value = u[o], super.connect(c), c.connect(a), this.filters.push(c), a.connect(this.makeupGain), this.gains.push(a);
      }
      return this.makeupGain.gain.value = 8, this;
    }
    connect(n) {
      this.makeupGain.connect(n);
    }
    disconnect() {
      Fe(this.makeupGain), this.filters.forEach(Fe), this.gains.forEach(Fe), super.disconnect(), this.makeupGain = null, this.filters = null, this.gains = null;
    }
  }
  BaseAudioContext.prototype.createVowelFilter = function(t) {
    return new e(this, t);
  };
}
const V7 = "data:text/javascript;base64,dmFyIF89ZnVuY3Rpb24oRSl7InVzZSBzdHJpY3QiO3ZhciBDZT1PYmplY3QuZGVmaW5lUHJvcGVydHk7dmFyIGtlPShFLEwsJCk9PkwgaW4gRT9DZShFLEwse2VudW1lcmFibGU6ITAsY29uZmlndXJhYmxlOiEwLHdyaXRhYmxlOiEwLHZhbHVlOiR9KTpFW0xdPSQ7dmFyIEF0PShFLEwsJCk9PmtlKEUsdHlwZW9mIEwhPSJzeW1ib2wiP0wrIiI6TCwkKTtjbGFzcyAkIGV4dGVuZHMgQXVkaW9Xb3JrbGV0UHJvY2Vzc29ye2NvbnN0cnVjdG9yKHQpe3N1cGVyKHQpLHRoaXMuc3RhcnRlZD0hMSx0aGlzLm5iSW5wdXRzPXQubnVtYmVyT2ZJbnB1dHMsdGhpcy5uYk91dHB1dHM9dC5udW1iZXJPZk91dHB1dHMsdGhpcy5ibG9ja1NpemU9dC5wcm9jZXNzb3JPcHRpb25zLmJsb2NrU2l6ZSx0aGlzLmhvcFNpemU9MTI4LHRoaXMubmJPdmVybGFwcz10aGlzLmJsb2NrU2l6ZS90aGlzLmhvcFNpemUsdGhpcy5pbnB1dEJ1ZmZlcnM9bmV3IEFycmF5KHRoaXMubmJJbnB1dHMpLHRoaXMuaW5wdXRCdWZmZXJzSGVhZD1uZXcgQXJyYXkodGhpcy5uYklucHV0cyksdGhpcy5pbnB1dEJ1ZmZlcnNUb1NlbmQ9bmV3IEFycmF5KHRoaXMubmJJbnB1dHMpO2ZvcihsZXQgZT0wO2U8dGhpcy5uYklucHV0cztlKyspdGhpcy5hbGxvY2F0ZUlucHV0Q2hhbm5lbHMoZSwxKTt0aGlzLm91dHB1dEJ1ZmZlcnM9bmV3IEFycmF5KHRoaXMubmJPdXRwdXRzKSx0aGlzLm91dHB1dEJ1ZmZlcnNUb1JldHJpZXZlPW5ldyBBcnJheSh0aGlzLm5iT3V0cHV0cyk7Zm9yKGxldCBlPTA7ZTx0aGlzLm5iT3V0cHV0cztlKyspdGhpcy5hbGxvY2F0ZU91dHB1dENoYW5uZWxzKGUsMSl9cmVhbGxvY2F0ZUNoYW5uZWxzSWZOZWVkZWQodCxlKXtmb3IobGV0IHM9MDtzPHRoaXMubmJJbnB1dHM7cysrKXtsZXQgbj10W3NdLmxlbmd0aDtuIT10aGlzLmlucHV0QnVmZmVyc1tzXS5sZW5ndGgmJnRoaXMuYWxsb2NhdGVJbnB1dENoYW5uZWxzKHMsbil9Zm9yKGxldCBzPTA7czx0aGlzLm5iT3V0cHV0cztzKyspe2xldCBuPWVbc10ubGVuZ3RoO24hPXRoaXMub3V0cHV0QnVmZmVyc1tzXS5sZW5ndGgmJnRoaXMuYWxsb2NhdGVPdXRwdXRDaGFubmVscyhzLG4pfX1hbGxvY2F0ZUlucHV0Q2hhbm5lbHModCxlKXt0aGlzLmlucHV0QnVmZmVyc1t0XT1uZXcgQXJyYXkoZSk7Zm9yKGxldCBzPTA7czxlO3MrKyl0aGlzLmlucHV0QnVmZmVyc1t0XVtzXT1uZXcgRmxvYXQzMkFycmF5KHRoaXMuYmxvY2tTaXplKzEyOCksdGhpcy5pbnB1dEJ1ZmZlcnNbdF1bc10uZmlsbCgwKTt0aGlzLmlucHV0QnVmZmVyc0hlYWRbdF09bmV3IEFycmF5KGUpLHRoaXMuaW5wdXRCdWZmZXJzVG9TZW5kW3RdPW5ldyBBcnJheShlKTtmb3IobGV0IHM9MDtzPGU7cysrKXRoaXMuaW5wdXRCdWZmZXJzSGVhZFt0XVtzXT10aGlzLmlucHV0QnVmZmVyc1t0XVtzXS5zdWJhcnJheSgwLHRoaXMuYmxvY2tTaXplKSx0aGlzLmlucHV0QnVmZmVyc1RvU2VuZFt0XVtzXT1uZXcgRmxvYXQzMkFycmF5KHRoaXMuYmxvY2tTaXplKX1hbGxvY2F0ZU91dHB1dENoYW5uZWxzKHQsZSl7dGhpcy5vdXRwdXRCdWZmZXJzW3RdPW5ldyBBcnJheShlKTtmb3IobGV0IHM9MDtzPGU7cysrKXRoaXMub3V0cHV0QnVmZmVyc1t0XVtzXT1uZXcgRmxvYXQzMkFycmF5KHRoaXMuYmxvY2tTaXplKSx0aGlzLm91dHB1dEJ1ZmZlcnNbdF1bc10uZmlsbCgwKTt0aGlzLm91dHB1dEJ1ZmZlcnNUb1JldHJpZXZlW3RdPW5ldyBBcnJheShlKTtmb3IobGV0IHM9MDtzPGU7cysrKXRoaXMub3V0cHV0QnVmZmVyc1RvUmV0cmlldmVbdF1bc109bmV3IEZsb2F0MzJBcnJheSh0aGlzLmJsb2NrU2l6ZSksdGhpcy5vdXRwdXRCdWZmZXJzVG9SZXRyaWV2ZVt0XVtzXS5maWxsKDApfXJlYWRJbnB1dHModCl7aWYodFswXS5sZW5ndGgmJnRbMF1bMF0ubGVuZ3RoPT0wKXtmb3IobGV0IGU9MDtlPHRoaXMubmJJbnB1dHM7ZSsrKWZvcihsZXQgcz0wO3M8dGhpcy5pbnB1dEJ1ZmZlcnNbZV0ubGVuZ3RoO3MrKyl0aGlzLmlucHV0QnVmZmVyc1tlXVtzXS5maWxsKDAsdGhpcy5ibG9ja1NpemUpO3JldHVybn1mb3IobGV0IGU9MDtlPHRoaXMubmJJbnB1dHM7ZSsrKWZvcihsZXQgcz0wO3M8dGhpcy5pbnB1dEJ1ZmZlcnNbZV0ubGVuZ3RoO3MrKyl7bGV0IG49dFtlXVtzXTt0aGlzLmlucHV0QnVmZmVyc1tlXVtzXS5zZXQobix0aGlzLmJsb2NrU2l6ZSl9fXdyaXRlT3V0cHV0cyh0KXtmb3IobGV0IGU9MDtlPHRoaXMubmJJbnB1dHM7ZSsrKWZvcihsZXQgcz0wO3M8dGhpcy5pbnB1dEJ1ZmZlcnNbZV0ubGVuZ3RoO3MrKyl7bGV0IG49dGhpcy5vdXRwdXRCdWZmZXJzW2VdW3NdLnN1YmFycmF5KDAsMTI4KTt0W2VdW3NdLnNldChuKX19c2hpZnRJbnB1dEJ1ZmZlcnMoKXtmb3IobGV0IHQ9MDt0PHRoaXMubmJJbnB1dHM7dCsrKWZvcihsZXQgZT0wO2U8dGhpcy5pbnB1dEJ1ZmZlcnNbdF0ubGVuZ3RoO2UrKyl0aGlzLmlucHV0QnVmZmVyc1t0XVtlXS5jb3B5V2l0aGluKDAsMTI4KX1zaGlmdE91dHB1dEJ1ZmZlcnMoKXtmb3IobGV0IHQ9MDt0PHRoaXMubmJPdXRwdXRzO3QrKylmb3IobGV0IGU9MDtlPHRoaXMub3V0cHV0QnVmZmVyc1t0XS5sZW5ndGg7ZSsrKXRoaXMub3V0cHV0QnVmZmVyc1t0XVtlXS5jb3B5V2l0aGluKDAsMTI4KSx0aGlzLm91dHB1dEJ1ZmZlcnNbdF1bZV0uc3ViYXJyYXkodGhpcy5ibG9ja1NpemUtMTI4KS5maWxsKDApfXByZXBhcmVJbnB1dEJ1ZmZlcnNUb1NlbmQoKXtmb3IobGV0IHQ9MDt0PHRoaXMubmJJbnB1dHM7dCsrKWZvcihsZXQgZT0wO2U8dGhpcy5pbnB1dEJ1ZmZlcnNbdF0ubGVuZ3RoO2UrKyl0aGlzLmlucHV0QnVmZmVyc1RvU2VuZFt0XVtlXS5zZXQodGhpcy5pbnB1dEJ1ZmZlcnNIZWFkW3RdW2VdKX1oYW5kbGVPdXRwdXRCdWZmZXJzVG9SZXRyaWV2ZSgpe2ZvcihsZXQgdD0wO3Q8dGhpcy5uYk91dHB1dHM7dCsrKWZvcihsZXQgZT0wO2U8dGhpcy5vdXRwdXRCdWZmZXJzW3RdLmxlbmd0aDtlKyspZm9yKGxldCBzPTA7czx0aGlzLmJsb2NrU2l6ZTtzKyspdGhpcy5vdXRwdXRCdWZmZXJzW3RdW2VdW3NdKz10aGlzLm91dHB1dEJ1ZmZlcnNUb1JldHJpZXZlW3RdW2VdW3NdL3RoaXMubmJPdmVybGFwc31wcm9jZXNzKHQsZSxzKXtjb25zdCBpPXRbMF1bMF0hPT12b2lkIDA7cmV0dXJuIHRoaXMuc3RhcnRlZCYmIWk/ITE6KHRoaXMuc3RhcnRlZD1pLHRoaXMucmVhbGxvY2F0ZUNoYW5uZWxzSWZOZWVkZWQodCxlKSx0aGlzLnJlYWRJbnB1dHModCksdGhpcy5zaGlmdElucHV0QnVmZmVycygpLHRoaXMucHJlcGFyZUlucHV0QnVmZmVyc1RvU2VuZCgpLHRoaXMucHJvY2Vzc09MQSh0aGlzLmlucHV0QnVmZmVyc1RvU2VuZCx0aGlzLm91dHB1dEJ1ZmZlcnNUb1JldHJpZXZlLHMpLHRoaXMuaGFuZGxlT3V0cHV0QnVmZmVyc1RvUmV0cmlldmUoKSx0aGlzLndyaXRlT3V0cHV0cyhlKSx0aGlzLnNoaWZ0T3V0cHV0QnVmZmVycygpLCEwKX1wcm9jZXNzT0xBKHQsZSxzKXtjb25zb2xlLmFzc2VydCghMSwiTm90IG92ZXJyaWRlbiIpfX1jbGFzcyBMdHtjb25zdHJ1Y3Rvcih0KXtpZih0aGlzLnNpemU9dHwwLHRoaXMuc2l6ZTw9MXx8dGhpcy5zaXplJnRoaXMuc2l6ZS0xKXRocm93IG5ldyBFcnJvcigiRkZUIHNpemUgbXVzdCBiZSBhIHBvd2VyIG9mIHR3byBhbmQgYmlnZ2VyIHRoYW4gMSIpO3RoaXMuX2NzaXplPXQ8PDE7Zm9yKHZhciBlPW5ldyBBcnJheSh0aGlzLnNpemUqMikscz0wO3M8ZS5sZW5ndGg7cys9Mil7Y29uc3QgYz1NYXRoLlBJKnMvdGhpcy5zaXplO2Vbc109TWF0aC5jb3MoYyksZVtzKzFdPS1NYXRoLnNpbihjKX10aGlzLnRhYmxlPWU7Zm9yKHZhciBuPTAsaT0xO3RoaXMuc2l6ZT5pO2k8PD0xKW4rKzt0aGlzLl93aWR0aD1uJTI9PT0wP24tMTpuLHRoaXMuX2JpdHJldj1uZXcgQXJyYXkoMTw8dGhpcy5fd2lkdGgpO2Zvcih2YXIgbz0wO288dGhpcy5fYml0cmV2Lmxlbmd0aDtvKyspe3RoaXMuX2JpdHJldltvXT0wO2Zvcih2YXIgYT0wO2E8dGhpcy5fd2lkdGg7YSs9Mil7dmFyIHU9dGhpcy5fd2lkdGgtYS0yO3RoaXMuX2JpdHJldltvXXw9KG8+Pj5hJjMpPDx1fX10aGlzLl9vdXQ9bnVsbCx0aGlzLl9kYXRhPW51bGwsdGhpcy5faW52PTB9ZnJvbUNvbXBsZXhBcnJheSh0LGUpe2Zvcih2YXIgcz1lfHxuZXcgQXJyYXkodC5sZW5ndGg+Pj4xKSxuPTA7bjx0Lmxlbmd0aDtuKz0yKXNbbj4+PjFdPXRbbl07cmV0dXJuIHN9Y3JlYXRlQ29tcGxleEFycmF5KCl7Y29uc3QgdD1uZXcgQXJyYXkodGhpcy5fY3NpemUpO2Zvcih2YXIgZT0wO2U8dC5sZW5ndGg7ZSsrKXRbZV09MDtyZXR1cm4gdH10b0NvbXBsZXhBcnJheSh0LGUpe2Zvcih2YXIgcz1lfHx0aGlzLmNyZWF0ZUNvbXBsZXhBcnJheSgpLG49MDtuPHMubGVuZ3RoO24rPTIpc1tuXT10W24+Pj4xXSxzW24rMV09MDtyZXR1cm4gc31jb21wbGV0ZVNwZWN0cnVtKHQpe2Zvcih2YXIgZT10aGlzLl9jc2l6ZSxzPWU+Pj4xLG49MjtuPHM7bis9Mil0W2Utbl09dFtuXSx0W2UtbisxXT0tdFtuKzFdfXRyYW5zZm9ybSh0LGUpe2lmKHQ9PT1lKXRocm93IG5ldyBFcnJvcigiSW5wdXQgYW5kIG91dHB1dCBidWZmZXJzIG11c3QgYmUgZGlmZmVyZW50Iik7dGhpcy5fb3V0PXQsdGhpcy5fZGF0YT1lLHRoaXMuX2ludj0wLHRoaXMuX3RyYW5zZm9ybTQoKSx0aGlzLl9vdXQ9bnVsbCx0aGlzLl9kYXRhPW51bGx9cmVhbFRyYW5zZm9ybSh0LGUpe2lmKHQ9PT1lKXRocm93IG5ldyBFcnJvcigiSW5wdXQgYW5kIG91dHB1dCBidWZmZXJzIG11c3QgYmUgZGlmZmVyZW50Iik7dGhpcy5fb3V0PXQsdGhpcy5fZGF0YT1lLHRoaXMuX2ludj0wLHRoaXMuX3JlYWxUcmFuc2Zvcm00KCksdGhpcy5fb3V0PW51bGwsdGhpcy5fZGF0YT1udWxsfWludmVyc2VUcmFuc2Zvcm0odCxlKXtpZih0PT09ZSl0aHJvdyBuZXcgRXJyb3IoIklucHV0IGFuZCBvdXRwdXQgYnVmZmVycyBtdXN0IGJlIGRpZmZlcmVudCIpO3RoaXMuX291dD10LHRoaXMuX2RhdGE9ZSx0aGlzLl9pbnY9MSx0aGlzLl90cmFuc2Zvcm00KCk7Zm9yKHZhciBzPTA7czx0Lmxlbmd0aDtzKyspdFtzXS89dGhpcy5zaXplO3RoaXMuX291dD1udWxsLHRoaXMuX2RhdGE9bnVsbH1fdHJhbnNmb3JtNCgpe3ZhciB0PXRoaXMuX291dCxlPXRoaXMuX2NzaXplLHM9dGhpcy5fd2lkdGgsbj0xPDxzLGk9ZS9uPDwxLG8sYSx1PXRoaXMuX2JpdHJldjtpZihpPT09NClmb3Iobz0wLGE9MDtvPGU7bys9aSxhKyspe2NvbnN0IG09dVthXTt0aGlzLl9zaW5nbGVUcmFuc2Zvcm0yKG8sbSxuKX1lbHNlIGZvcihvPTAsYT0wO288ZTtvKz1pLGErKyl7Y29uc3QgbT11W2FdO3RoaXMuX3NpbmdsZVRyYW5zZm9ybTQobyxtLG4pfXZhciBjPXRoaXMuX2ludj8tMToxLGw9dGhpcy50YWJsZTtmb3Iobj4+PTI7bj49MjtuPj49Mil7aT1lL248PDE7dmFyIGY9aT4+PjI7Zm9yKG89MDtvPGU7bys9aSlmb3IodmFyIGQ9bytmLGg9byxwPTA7aDxkO2grPTIscCs9bil7Y29uc3QgbT1oLEk9bStmLFQ9SStmLGI9VCtmLHc9dFttXSxNPXRbbSsxXSx2PXRbSV0sUz10W0krMV0seT10W1RdLHg9dFtUKzFdLEE9dFtiXSxPPXRbYisxXSxOPXcsRj1NLHE9bFtwXSxWPWMqbFtwKzFdLFc9dipxLVMqVixDPXYqVitTKnEsaj1sWzIqcF0sc3Q9YypsWzIqcCsxXSxLPXkqai14KnN0LEc9eSpzdCt4KmosVT1sWzMqcF0sWj1jKmxbMypwKzFdLGs9QSpVLU8qWixodD1BKlorTypVLGx0PU4rSyxudD1GK0cscnQ9Ti1LLGZ0PUYtRyxkdD1XK2ssaXQ9QytodCxvdD1jKihXLWspLHB0PWMqKEMtaHQpLG10PWx0K2R0LEJ0PW50K2l0LHd0PWx0LWR0LFB0PW50LWl0LE10PXJ0K3B0LFN0PWZ0LW90LFZ0PXJ0LXB0LHh0PWZ0K290O3RbbV09bXQsdFttKzFdPUJ0LHRbSV09TXQsdFtJKzFdPVN0LHRbVF09d3QsdFtUKzFdPVB0LHRbYl09VnQsdFtiKzFdPXh0fX19X3NpbmdsZVRyYW5zZm9ybTIodCxlLHMpe2NvbnN0IG49dGhpcy5fb3V0LGk9dGhpcy5fZGF0YSxvPWlbZV0sYT1pW2UrMV0sdT1pW2Urc10sYz1pW2UrcysxXSxsPW8rdSxmPWErYyxkPW8tdSxoPWEtYztuW3RdPWwsblt0KzFdPWYsblt0KzJdPWQsblt0KzNdPWh9X3NpbmdsZVRyYW5zZm9ybTQodCxlLHMpe2NvbnN0IG49dGhpcy5fb3V0LGk9dGhpcy5fZGF0YSxvPXRoaXMuX2ludj8tMToxLGE9cyoyLHU9cyozLGM9aVtlXSxsPWlbZSsxXSxmPWlbZStzXSxkPWlbZStzKzFdLGg9aVtlK2FdLHA9aVtlK2ErMV0sbT1pW2UrdV0sST1pW2UrdSsxXSxUPWMraCxiPWwrcCx3PWMtaCxNPWwtcCx2PWYrbSxTPWQrSSx5PW8qKGYtbSkseD1vKihkLUkpLEE9VCt2LE89YitTLE49dyt4LEY9TS15LHE9VC12LFY9Yi1TLFc9dy14LEM9TSt5O25bdF09QSxuW3QrMV09TyxuW3QrMl09TixuW3QrM109RixuW3QrNF09cSxuW3QrNV09VixuW3QrNl09VyxuW3QrN109Q31fcmVhbFRyYW5zZm9ybTQoKXt2YXIgdD10aGlzLl9vdXQsZT10aGlzLl9jc2l6ZSxzPXRoaXMuX3dpZHRoLG49MTw8cyxpPWUvbjw8MSxvLGEsdT10aGlzLl9iaXRyZXY7aWYoaT09PTQpZm9yKG89MCxhPTA7bzxlO28rPWksYSsrKXtjb25zdCB5dD11W2FdO3RoaXMuX3NpbmdsZVJlYWxUcmFuc2Zvcm0yKG8seXQ+Pj4xLG4+Pj4xKX1lbHNlIGZvcihvPTAsYT0wO288ZTtvKz1pLGErKyl7Y29uc3QgeXQ9dVthXTt0aGlzLl9zaW5nbGVSZWFsVHJhbnNmb3JtNChvLHl0Pj4+MSxuPj4+MSl9dmFyIGM9dGhpcy5faW52Py0xOjEsbD10aGlzLnRhYmxlO2ZvcihuPj49MjtuPj0yO24+Pj0yKXtpPWUvbjw8MTt2YXIgZj1pPj4+MSxkPWY+Pj4xLGg9ZD4+PjE7Zm9yKG89MDtvPGU7bys9aSlmb3IodmFyIHA9MCxtPTA7cDw9aDtwKz0yLG0rPW4pe3ZhciBJPW8rcCxUPUkrZCxiPVQrZCx3PWIrZCxNPXRbSV0sdj10W0krMV0sUz10W1RdLHk9dFtUKzFdLHg9dFtiXSxBPXRbYisxXSxPPXRbd10sTj10W3crMV0sRj1NLHE9dixWPWxbbV0sVz1jKmxbbSsxXSxDPVMqVi15Klcsaj1TKlcreSpWLHN0PWxbMiptXSxLPWMqbFsyKm0rMV0sRz14KnN0LUEqSyxVPXgqSytBKnN0LFo9bFszKm1dLGs9YypsWzMqbSsxXSxodD1PKlotTiprLGx0PU8qaytOKlosbnQ9RitHLHJ0PXErVSxmdD1GLUcsZHQ9cS1VLGl0PUMraHQsb3Q9aitsdCxwdD1jKihDLWh0KSxtdD1jKihqLWx0KSxCdD1udCtpdCx3dD1ydCtvdCxQdD1mdCttdCxNdD1kdC1wdDtpZih0W0ldPUJ0LHRbSSsxXT13dCx0W1RdPVB0LHRbVCsxXT1NdCxwPT09MCl7dmFyIFN0PW50LWl0LFZ0PXJ0LW90O3RbYl09U3QsdFtiKzFdPVZ0O2NvbnRpbnVlfWlmKHAhPT1oKXt2YXIgeHQ9ZnQsd2U9LWR0LFBlPW50LE1lPS1ydCxTZT0tYyptdCxWZT0tYypwdCx4ZT0tYypvdCx5ZT0tYyppdCxBZT14dCtTZSxPZT13ZStWZSxOZT1QZSt5ZSxGZT1NZS14ZSxxdD1vK2QtcCxXdD1vK2YtcDt0W3F0XT1BZSx0W3F0KzFdPU9lLHRbV3RdPU5lLHRbV3QrMV09RmV9fX19X3NpbmdsZVJlYWxUcmFuc2Zvcm0yKHQsZSxzKXtjb25zdCBuPXRoaXMuX291dCxpPXRoaXMuX2RhdGEsbz1pW2VdLGE9aVtlK3NdLHU9bythLGM9by1hO25bdF09dSxuW3QrMV09MCxuW3QrMl09YyxuW3QrM109MH1fc2luZ2xlUmVhbFRyYW5zZm9ybTQodCxlLHMpe2NvbnN0IG49dGhpcy5fb3V0LGk9dGhpcy5fZGF0YSxvPXRoaXMuX2ludj8tMToxLGE9cyoyLHU9cyozLGM9aVtlXSxsPWlbZStzXSxmPWlbZSthXSxkPWlbZSt1XSxoPWMrZixwPWMtZixtPWwrZCxJPW8qKGwtZCksVD1oK20sYj1wLHc9LUksTT1oLW0sdj1wLFM9STtuW3RdPVQsblt0KzFdPTAsblt0KzJdPWIsblt0KzNdPXcsblt0KzRdPU0sblt0KzVdPTAsblt0KzZdPXYsblt0KzddPVN9fWxldCBZdD1yPT5jb25zb2xlLmxvZyhyKTtjb25zdCBqdD0oLi4ucik9Pll0KC4uLnIpLEd0PShyLHQsZSk9Pk1hdGgubWluKE1hdGgubWF4KHIsdCksZSksT3Q9cj0+ci8oMStyKSxIdD0ocix0KT0+KHIldCt0KSV0LEt0PShyLHQpPT4oMSt0KSpyLygxK3QqTWF0aC5hYnMocikpLFE9KHIsdCk9Pk1hdGgudGFuaChyKigxK3QpKSxVdD0ocix0KT0+R3QoKDErdCkqciwtMSwxKSxOdD0ocix0KT0+e2xldCBlPSgxKy41KnQpKnI7Y29uc3Qgcz1IdChlKzEsNCk7cmV0dXJuIDEtTWF0aC5hYnMocy0yKX0sWnQ9KHIsdCk9Pk1hdGguc2luKE1hdGguUEkvMipOdChyLHQpKSwkdD0ocix0KT0+e2NvbnN0IGU9T3QoTWF0aC5sb2cxcCh0KSkscz0oci1lLzMqcipyKnIpLygxLWUvMyk7cmV0dXJuIFEocyx0KX0sRnQ9KHIsdCxlPSExKT0+e2NvbnN0IHM9MSsyKnQsaT0uMDcqT3QoTWF0aC5sb2cxcCh0KSksbz1RKHIraSwyKnQpLGE9UShlP2k6LXIraSwyKnQpLHU9by1hLGM9MS9NYXRoLmNvc2gocyppKSxsPWMqYyxmPU1hdGgubWF4KDFlLTgsKGU/MToyKSpzKmwpO3JldHVybiBRKHUvZix0KX0sQ3Q9e3NjdXJ2ZTpLdCxzb2Z0OlEsaGFyZDpVdCxjdWJpYzokdCxkaW9kZTpGdCxhc3ltOihyLHQpPT5GdChyLHQsITApLGZvbGQ6TnQsc2luZWZvbGQ6WnQsY2hlYnlzaGV2OihyLHQpPT57Y29uc3QgZT0xMCpNYXRoLmxvZzFwKHQpO2xldCBzPTEsbj1yLGksbz0wO2ZvcihsZXQgYT0xO2E8NjQ7YSsrKXtpZihhPDIpe28rPWE9PTA/czpuO2NvbnRpbnVlfWk9MipyKnMtbixuPXMscz1pLGElMj09PTAmJihvKz1NYXRoLm1pbigxLjMqZS9hLDIpKmkpfXJldHVybiBRKG8sZS8yMCl9fSxhdD1PYmplY3QuZnJlZXplKE9iamVjdC5rZXlzKEN0KSksUXQ9cj0+e2xldCB0PXI7dHlwZW9mIHI9PSJzdHJpbmciJiYodD1hdC5pbmRleE9mKHIpLHQ9PT0tMSYmKGp0KGBbc3VwZXJkb3VnaF0gQ291bGQgbm90IGZpbmQgd2F2ZXNoYXBpbmcgYWxnb3JpdGhtICR7cn0uCiAgICAgICAgQXZhaWxhYmxlIG9wdGlvbnMgYXJlICR7YXQuam9pbigiLCAiKX0uCiAgICAgICAgRGVmYXVsdGluZyB0byAke2F0WzBdfS5gKSx0PTApKTtjb25zdCBlPWF0W3QlYXQubGVuZ3RoXTtyZXR1cm4gQ3RbZV19LEg9MTI4LFI9TWF0aC5QSSx6PTIqUixEPTEvc2FtcGxlUmF0ZSx2dD1yPT4xLU1hdGguZXhwKC1EL3IpLGt0PXI9Pk1hdGgucG93KDEwLHIvMjApLEI9KHIsdCxlKT0+TWF0aC5taW4oTWF0aC5tYXgocix0KSxlKSxjdD0ocix0LGUpPT5lKih0LXIpK3IsZz0ocix0KT0+clt0XT8/clswXSxKPXI9PnItTWF0aC5mbG9vcihyKSxYPXI9PnJ8MCx0dD1yPT5YKHIrLjUpLEp0PXI9PlgocisxKSxFdD1yPT5yLVgociksWT1yPT57Y29uc3QgdD1yKioyO3JldHVybiByKigyNyt0KS8oMjcrOSp0KX0sUnQ9KHIsdCk9PntpZihyPDIpcmV0dXJuIG49PjA7Y29uc3QgZT10LyhyLTEpLHM9dCouNTtyZXR1cm4gbj0+biplLXN9LGV0PShyLHQpPT5yKk1hdGgucG93KDIsdC8xMik7ZnVuY3Rpb24gWHQocix0KXt0PU1hdGgubWluKHQsMS10KTtjb25zdCBlPTEvdDtyZXR1cm4gcjx0PyhyKj1lLDIqci1yKioyLTEpOnI+MS10PyhyPShyLTEpKmUscioqMisyKnIrMSk6MH1jb25zdCBndD17dHJpKHIsdD0uNSl7Y29uc3QgZT0xLXQ7cmV0dXJuIHI+PXQ/MS9lLXIvZTpyL3R9LHNpbmUocil7cmV0dXJuIE1hdGguc2luKHoqcikqLjUrLjV9LHJhbXAocil7cmV0dXJuIHJ9LHNhdyhyKXtyZXR1cm4gMS1yfSxzcXVhcmUocix0PS41KXtyZXR1cm4gcj49dD8wOjF9LGN1c3RvbShyLHQ9WzAsMV0pe2NvbnN0IGU9dC5sZW5ndGgtMSxzPU1hdGguZmxvb3IociplKSxuPTEvZSxpPUIodFtzXSwwLDEpLGE9Qih0W3MrMV0sMCwxKSx1PWksYz0wLGw9bjtyZXR1cm4oYS11KS8obC1jKSooci1uKnMpK2l9LHNhd2JsZXAocix0KXtyZXR1cm4gMipyLTEtWHQocix0KX19LHRlPU9iamVjdC5rZXlzKGd0KTtjbGFzcyBlZSBleHRlbmRzIEF1ZGlvV29ya2xldFByb2Nlc3NvcntzdGF0aWMgZ2V0IHBhcmFtZXRlckRlc2NyaXB0b3JzKCl7cmV0dXJuW3tuYW1lOiJiZWdpbiIsZGVmYXVsdFZhbHVlOjB9LHtuYW1lOiJ0aW1lIixkZWZhdWx0VmFsdWU6MH0se25hbWU6ImVuZCIsZGVmYXVsdFZhbHVlOjB9LHtuYW1lOiJmcmVxdWVuY3kiLGRlZmF1bHRWYWx1ZTouNX0se25hbWU6InNrZXciLGRlZmF1bHRWYWx1ZTouNX0se25hbWU6ImRlcHRoIixkZWZhdWx0VmFsdWU6MX0se25hbWU6InBoYXNlb2Zmc2V0IixkZWZhdWx0VmFsdWU6MH0se25hbWU6InNoYXBlIixkZWZhdWx0VmFsdWU6MH0se25hbWU6ImN1cnZlIixkZWZhdWx0VmFsdWU6MX0se25hbWU6ImRjb2Zmc2V0IixkZWZhdWx0VmFsdWU6MH0se25hbWU6Im1pbiIsZGVmYXVsdFZhbHVlOi0xZTl9LHtuYW1lOiJtYXgiLGRlZmF1bHRWYWx1ZToxZTl9XX1jb25zdHJ1Y3Rvcigpe3N1cGVyKCksdGhpcy5waGFzZX1pbmNyZW1lbnRQaGFzZSh0KXt0aGlzLnBoYXNlKz10LHRoaXMucGhhc2U+MSYmKHRoaXMucGhhc2U9dGhpcy5waGFzZS0xKX1wcm9jZXNzKHQsZSxzKXtjb25zdCBuPXMuYmVnaW5bMF0saT1zLmVuZFswXTtpZihjdXJyZW50VGltZT49aSlyZXR1cm4hMTtpZihjdXJyZW50VGltZTw9bilyZXR1cm4hMDtjb25zdCBvPWVbMF0sYT1zLmZyZXF1ZW5jeVswXSx1PXMudGltZVswXSxjPXMuZGVwdGhbMF0sbD1zLnNrZXdbMF0sZj1zLnBoYXNlb2Zmc2V0WzBdLGQ9cy5jdXJ2ZVswXSxoPXMuZGNvZmZzZXRbMF0scD1zLm1pblswXSxtPXMubWF4WzBdLEk9dGVbcy5zaGFwZVswXV0sVD1vWzBdLmxlbmd0aD8/MDt0aGlzLnBoYXNlPT1udWxsJiYodGhpcy5waGFzZT1FdCh1KmErZikpO2NvbnN0IGI9YSpEO2ZvcihsZXQgdz0wO3c8VDt3Kyspe2ZvcihsZXQgTT0wO008by5sZW5ndGg7TSsrKXtsZXQgdj0oZ3RbSV0odGhpcy5waGFzZSxsKStoKSpjO3Y9TWF0aC5wb3codixkKSxvW01dW3ddPUIodixwLG0pfXRoaXMuaW5jcmVtZW50UGhhc2UoYil9cmV0dXJuITB9fXJlZ2lzdGVyUHJvY2Vzc29yKCJsZm8tcHJvY2Vzc29yIixlZSk7Y2xhc3Mgc2UgZXh0ZW5kcyBBdWRpb1dvcmtsZXRQcm9jZXNzb3J7c3RhdGljIGdldCBwYXJhbWV0ZXJEZXNjcmlwdG9ycygpe3JldHVyblt7bmFtZToiY29hcnNlIixkZWZhdWx0VmFsdWU6MX1dfWNvbnN0cnVjdG9yKCl7c3VwZXIoKSx0aGlzLnN0YXJ0ZWQ9ITF9cHJvY2Vzcyh0LGUscyl7Y29uc3Qgbj10WzBdLGk9ZVswXSxvPW5bMF0hPT12b2lkIDA7aWYodGhpcy5zdGFydGVkJiYhbylyZXR1cm4hMTt0aGlzLnN0YXJ0ZWQ9bztsZXQgYT1zLmNvYXJzZVswXT8/MDthPU1hdGgubWF4KDEsYSk7Zm9yKGxldCB1PTA7dTxIO3UrKylmb3IobGV0IGM9MDtjPG4ubGVuZ3RoO2MrKylpW2NdW3VdPXUlYTwxP25bY11bdV06aVtjXVt1LTFdO3JldHVybiEwfX1yZWdpc3RlclByb2Nlc3NvcigiY29hcnNlLXByb2Nlc3NvciIsc2UpO2NsYXNzIG5lIGV4dGVuZHMgQXVkaW9Xb3JrbGV0UHJvY2Vzc29ye3N0YXRpYyBnZXQgcGFyYW1ldGVyRGVzY3JpcHRvcnMoKXtyZXR1cm5be25hbWU6ImNydXNoIixkZWZhdWx0VmFsdWU6MH1dfWNvbnN0cnVjdG9yKCl7c3VwZXIoKSx0aGlzLnN0YXJ0ZWQ9ITF9cHJvY2Vzcyh0LGUscyl7Y29uc3Qgbj10WzBdLGk9ZVswXSxvPW5bMF0hPT12b2lkIDA7aWYodGhpcy5zdGFydGVkJiYhbylyZXR1cm4hMTt0aGlzLnN0YXJ0ZWQ9bztsZXQgYT1zLmNydXNoWzBdPz84O2E9TWF0aC5tYXgoMSxhKTtmb3IobGV0IHU9MDt1PEg7dSsrKWZvcihsZXQgYz0wO2M8bi5sZW5ndGg7YysrKXtjb25zdCBsPU1hdGgucG93KDIsYS0xKTtpW2NdW3VdPU1hdGgucm91bmQobltjXVt1XSpsKS9sfXJldHVybiEwfX1yZWdpc3RlclByb2Nlc3NvcigiY3J1c2gtcHJvY2Vzc29yIixuZSk7Y2xhc3MgcmUgZXh0ZW5kcyBBdWRpb1dvcmtsZXRQcm9jZXNzb3J7c3RhdGljIGdldCBwYXJhbWV0ZXJEZXNjcmlwdG9ycygpe3JldHVyblt7bmFtZToic2hhcGUiLGRlZmF1bHRWYWx1ZTowfSx7bmFtZToicG9zdGdhaW4iLGRlZmF1bHRWYWx1ZToxfV19Y29uc3RydWN0b3IoKXtzdXBlcigpLHRoaXMuc3RhcnRlZD0hMX1wcm9jZXNzKHQsZSxzKXtjb25zdCBuPXRbMF0saT1lWzBdLG89blswXSE9PXZvaWQgMDtpZih0aGlzLnN0YXJ0ZWQmJiFvKXJldHVybiExO3RoaXMuc3RhcnRlZD1vO2xldCBhPXMuc2hhcGVbMF07YT1hPDE/YTouOTk5OTk5OTk5NixhPTIqYS8oMS1hKTtjb25zdCB1PU1hdGgubWF4KC4wMDEsTWF0aC5taW4oMSxzLnBvc3RnYWluWzBdKSk7Zm9yKGxldCBjPTA7YzxIO2MrKylmb3IobGV0IGw9MDtsPG4ubGVuZ3RoO2wrKylpW2xdW2NdPSgxK2EpKm5bbF1bY10vKDErYSpNYXRoLmFicyhuW2xdW2NdKSkqdTtyZXR1cm4hMH19cmVnaXN0ZXJQcm9jZXNzb3IoInNoYXBlLXByb2Nlc3NvciIscmUpO2NsYXNzIHp0e2NvbnN0cnVjdG9yKCl7QXQodGhpcywiczAiLDApO0F0KHRoaXMsInMxIiwwKX11cGRhdGUodCxlLHM9MCl7cz1CKHMsMCwxKSxlPUIoZSwwLHNhbXBsZVJhdGUvMi0xKTtjb25zdCBuPUIoMipNYXRoLnNpbihlKlIqRCksMCwxLjE0KSxvPTEtTWF0aC5wb3coLjUsOCpzKzEpKm47cmV0dXJuIHRoaXMuczA9byp0aGlzLnMwLW4qdGhpcy5zMStuKnQsdGhpcy5zMT1vKnRoaXMuczErbip0aGlzLnMwLHRoaXMuczF9fWNsYXNzIGllIGV4dGVuZHMgQXVkaW9Xb3JrbGV0UHJvY2Vzc29ye3N0YXRpYyBnZXQgcGFyYW1ldGVyRGVzY3JpcHRvcnMoKXtyZXR1cm5be25hbWU6InZhbHVlIixkZWZhdWx0VmFsdWU6LjV9XX1jb25zdHJ1Y3Rvcigpe3N1cGVyKCksdGhpcy5maWx0ZXJzPVtuZXcgenQsbmV3IHp0XX1wcm9jZXNzKHQsZSxzKXtjb25zdCBuPXRbMF0saT1lWzBdLG89blswXSE9PXZvaWQgMDt0aGlzLnN0YXJ0ZWQ9bztjb25zdCBhPUIocy52YWx1ZVswXSwwLDEpO2xldCB1PSJub25lIixjLGw9MTthPi41MT8odT0iaGlwYXNzIixsPShhLS41KSoyKTphPC40OSYmKHU9ImxvcGFzcyIsbD1hKjIpLGM9TWF0aC5wb3cobCoxMSw0KTtmb3IobGV0IGY9MDtmPG4ubGVuZ3RoO2YrKylmb3IobGV0IGQ9MDtkPEg7ZCsrKXU9PSJub25lIj9pW2ZdW2RdPW5bZl1bZF06KHRoaXMuZmlsdGVyc1tmXS51cGRhdGUobltmXVtkXSxjLC4xKSx1PT09ImxvcGFzcyI/aVtmXVtkXT10aGlzLmZpbHRlcnNbZl0uczE6dT09PSJoaXBhc3MiP2lbZl1bZF09bltmXVtkXS10aGlzLmZpbHRlcnNbZl0uczE6aVtmXVtkXT1uW2ZdW2RdKTtyZXR1cm4hMH19cmVnaXN0ZXJQcm9jZXNzb3IoImRqZi1wcm9jZXNzb3IiLGllKTtjbGFzcyBvZSBleHRlbmRzIEF1ZGlvV29ya2xldFByb2Nlc3NvcntzdGF0aWMgZ2V0IHBhcmFtZXRlckRlc2NyaXB0b3JzKCl7cmV0dXJuW3tuYW1lOiJmcmVxdWVuY3kiLGRlZmF1bHRWYWx1ZTo1MDB9LHtuYW1lOiJxIixkZWZhdWx0VmFsdWU6MX0se25hbWU6ImRyaXZlIixkZWZhdWx0VmFsdWU6LjY5fV19Y29uc3RydWN0b3IoKXtzdXBlcigpLHRoaXMuc3RhcnRlZD0hMSx0aGlzLnAwPVswLDBdLHRoaXMucDE9WzAsMF0sdGhpcy5wMj1bMCwwXSx0aGlzLnAzPVswLDBdLHRoaXMucDMyPVswLDBdLHRoaXMucDMzPVswLDBdLHRoaXMucDM0PVswLDBdfXByb2Nlc3ModCxlLHMpe2NvbnN0IG49dFswXSxpPWVbMF0sbz1uWzBdIT09dm9pZCAwO2lmKHRoaXMuc3RhcnRlZCYmIW8pcmV0dXJuITE7dGhpcy5zdGFydGVkPW87Y29uc3QgYT1zLnFbMF0sdT1CKE1hdGguZXhwKHMuZHJpdmVbMF0pLC4xLDJlMyk7bGV0IGM9cy5mcmVxdWVuY3lbMF07Yz1jKnoqRCxjPWM+MT8xOmM7Y29uc3QgbD1NYXRoLm1pbig4LGEqLjEzKTtsZXQgZj0xL3UqTWF0aC5taW4oMS43NSwxK2wpO2ZvcihsZXQgZD0wO2Q8SDtkKyspZm9yKGxldCBoPTA7aDxuLmxlbmd0aDtoKyspe2NvbnN0IHA9dGhpcy5wM1toXSouMzYwODkxK3RoaXMucDMyW2hdKi40MTcyOSt0aGlzLnAzM1toXSouMTc3ODk2K3RoaXMucDM0W2hdKi4wNDM5NzI1O3RoaXMucDM0W2hdPXRoaXMucDMzW2hdLHRoaXMucDMzW2hdPXRoaXMucDMyW2hdLHRoaXMucDMyW2hdPXRoaXMucDNbaF0sdGhpcy5wMFtoXSs9KFkobltoXVtkXSp1LWwqcCktWSh0aGlzLnAwW2hdKSkqYyx0aGlzLnAxW2hdKz0oWSh0aGlzLnAwW2hdKS1ZKHRoaXMucDFbaF0pKSpjLHRoaXMucDJbaF0rPShZKHRoaXMucDFbaF0pLVkodGhpcy5wMltoXSkpKmMsdGhpcy5wM1toXSs9KFkodGhpcy5wMltoXSktWSh0aGlzLnAzW2hdKSkqYyxpW2hdW2RdPXAqZn1yZXR1cm4hMH19cmVnaXN0ZXJQcm9jZXNzb3IoImxhZGRlci1wcm9jZXNzb3IiLG9lKTtjbGFzcyBhZSBleHRlbmRzIEF1ZGlvV29ya2xldFByb2Nlc3NvcntzdGF0aWMgZ2V0IHBhcmFtZXRlckRlc2NyaXB0b3JzKCl7cmV0dXJuW3tuYW1lOiJkaXN0b3J0IixkZWZhdWx0VmFsdWU6MH0se25hbWU6InBvc3RnYWluIixkZWZhdWx0VmFsdWU6MX1dfWNvbnN0cnVjdG9yKHtwcm9jZXNzb3JPcHRpb25zOnR9KXtzdXBlcigpLHRoaXMuc3RhcnRlZD0hMSx0aGlzLmFsZ29yaXRobT1RdCh0LmFsZ29yaXRobSl9cHJvY2Vzcyh0LGUscyl7Y29uc3Qgbj10WzBdLGk9ZVswXSxvPW5bMF0hPT12b2lkIDA7aWYodGhpcy5zdGFydGVkJiYhbylyZXR1cm4hMTt0aGlzLnN0YXJ0ZWQ9bztmb3IobGV0IGE9MDthPEg7YSsrKXtjb25zdCB1PUIoZyhzLnBvc3RnYWluLGEpLC4wMDEsMSksYz1NYXRoLmV4cG0xKGcocy5kaXN0b3J0LGEpKTtmb3IobGV0IGw9MDtsPG4ubGVuZ3RoO2wrKyl7Y29uc3QgZj1uW2xdW2FdO2lbbF1bYV09dSp0aGlzLmFsZ29yaXRobShmLGMpfX1yZXR1cm4hMH19cmVnaXN0ZXJQcm9jZXNzb3IoImRpc3RvcnQtcHJvY2Vzc29yIixhZSk7Y2xhc3MgY2UgZXh0ZW5kcyBBdWRpb1dvcmtsZXRQcm9jZXNzb3J7Y29uc3RydWN0b3IoKXtzdXBlcigpLHRoaXMucG9ydC5vbm1lc3NhZ2U9dD0+e2NvbnN0e3R5cGU6ZSxwYXlsb2FkOnN9PXQuZGF0YXx8e307ZT09PSJpbml0aWFsaXplIiYmdGhpcy5pbml0aWFsaXplKHMpfSx0aGlzLmluaXRpYWxpemUoKX1pbml0aWFsaXplKHQpe3RoaXMucGhhc2U9W119c3RhdGljIGdldCBwYXJhbWV0ZXJEZXNjcmlwdG9ycygpe3JldHVyblt7bmFtZToiYmVnaW4iLGRlZmF1bHRWYWx1ZTotMSxtYXg6TnVtYmVyLlBPU0lUSVZFX0lORklOSVRZLG1pbjotMX0se25hbWU6ImVuZCIsZGVmYXVsdFZhbHVlOi0xLG1heDpOdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFksbWluOi0xfSx7bmFtZToiZnJlcXVlbmN5IixkZWZhdWx0VmFsdWU6NDQwLG1pbjpOdW1iZXIuRVBTSUxPTn0se25hbWU6InBhbnNwcmVhZCIsZGVmYXVsdFZhbHVlOi40LG1pbjowLG1heDoxfSx7bmFtZToiZnJlcXNwcmVhZCIsZGVmYXVsdFZhbHVlOi4yLG1pbjowfSx7bmFtZToiZGV0dW5lIixkZWZhdWx0VmFsdWU6MCxtaW46MH0se25hbWU6InZvaWNlcyIsZGVmYXVsdFZhbHVlOjUsbWluOjEsYXV0b21hdGlvblJhdGU6ImstcmF0ZSJ9XX1wcm9jZXNzKHQsZSxzKXtjb25zdCBuPXMuYmVnaW5bMF0saT1zLmVuZFswXSxvPW4+PTAsYT1pPj0wLHU9YSYmY3VycmVudFRpbWU+PWkrLjUsYz1hJiZjdXJyZW50VGltZT49aSxsPWN1cnJlbnRUaW1lPD1uO2lmKHUpcmV0dXJuITE7aWYoY3x8bHx8IW8pcmV0dXJuITA7Y29uc3QgZj1lWzBdLGQ9cy52b2ljZXNbMF07Zm9yKGxldCBoPTA7aDxmWzBdLmxlbmd0aDtoKyspe2NvbnN0IHA9ZyhzLmRldHVuZSxoKSxtPWcocy5mcmVxc3ByZWFkLGgpLEk9ZyhzLnBhbnNwcmVhZCxoKSouNSsuNTtsZXQgVD1NYXRoLnNxcnQoMS1JKSxiPU1hdGguc3FydChJKSx3PWcocy5mcmVxdWVuY3ksaCk7dz1ldCh3LHAvMTAwKTtjb25zdCBNPVJ0KGQsbSk7Zm9yKGxldCB2PTA7djxkO3YrKyl7Y29uc3QgUz1ldCh3LE0odikpLHk9SihTKkQpO3RoaXMucGhhc2Vbdl09dGhpcy5waGFzZVt2XT8/TWF0aC5yYW5kb20oKTtjb25zdCB4PWd0LnNhd2JsZXAodGhpcy5waGFzZVt2XSx5KTtmWzBdW2hdKz14KlQsZlsxXVtoXSs9eCpiO2xldCBBPXRoaXMucGhhc2Vbdl0reTtBPj0xJiYoQS09MSksdGhpcy5waGFzZVt2XT1BO2NvbnN0IE89VDtUPWIsYj1PfX1yZXR1cm4hMH19cmVnaXN0ZXJQcm9jZXNzb3IoInN1cGVyc2F3LW9zY2lsbGF0b3IiLGNlKTtjb25zdCB1ZT0yMDQ4LGJ0PW5ldyBNYXA7ZnVuY3Rpb24gaGUocil7aWYoIWJ0LmhhcyhyKSl7Y29uc3QgdD1uZXcgRmxvYXQzMkFycmF5KHIpO2ZvcihsZXQgZT0wO2U8cjtlKyspdFtlXT0uNSooMS1NYXRoLmNvcyh6KmUvcikpO2J0LnNldChyLHQpfXJldHVybiBidC5nZXQocil9Y2xhc3MgbGUgZXh0ZW5kcyAke3N0YXRpYyBnZXQgcGFyYW1ldGVyRGVzY3JpcHRvcnMoKXtyZXR1cm5be25hbWU6InBpdGNoRmFjdG9yIixkZWZhdWx0VmFsdWU6MX1dfWNvbnN0cnVjdG9yKHQpe3QucHJvY2Vzc29yT3B0aW9ucz17YmxvY2tTaXplOnVlfSxzdXBlcih0KSx0aGlzLnRpbWVDdXJzb3I9MCx0aGlzLmZmdFNpemU9dGhpcy5ibG9ja1NpemUsdGhpcy5pbnZmZnRTaXplPTEvdGhpcy5mZnRTaXplLHRoaXMuaGFubldpbmRvdz1oZSh0aGlzLmZmdFNpemUpLHRoaXMuZmZ0PW5ldyBMdCh0aGlzLmZmdFNpemUpLHRoaXMuZnJlcUNvbXBsZXhCdWZmZXI9dGhpcy5mZnQuY3JlYXRlQ29tcGxleEFycmF5KCksdGhpcy5mcmVxQ29tcGxleEJ1ZmZlclNoaWZ0ZWQ9dGhpcy5mZnQuY3JlYXRlQ29tcGxleEFycmF5KCksdGhpcy50aW1lQ29tcGxleEJ1ZmZlcj10aGlzLmZmdC5jcmVhdGVDb21wbGV4QXJyYXkoKSx0aGlzLm1hZ25pdHVkZXM9bmV3IEZsb2F0MzJBcnJheSh0aGlzLmZmdFNpemUvMisxKSx0aGlzLnBlYWtJbmRleGVzPW5ldyBJbnQzMkFycmF5KHRoaXMubWFnbml0dWRlcy5sZW5ndGgpLHRoaXMubmJQZWFrcz0wfXByb2Nlc3NPTEEodCxlLHMpe2xldCBuPXMucGl0Y2hGYWN0b3Jbcy5waXRjaEZhY3Rvci5sZW5ndGgtMV07bjwwJiYobj1uKi4yNSksbj1NYXRoLm1heCgwLG4rMSk7Zm9yKGxldCBpPTA7aTx0aGlzLm5iSW5wdXRzO2krKylmb3IobGV0IG89MDtvPHRbaV0ubGVuZ3RoO28rKyl7Y29uc3QgYT10W2ldW29dLHU9ZVtpXVtvXTt0aGlzLmFwcGx5SGFubldpbmRvdyhhKSx0aGlzLmZmdC5yZWFsVHJhbnNmb3JtKHRoaXMuZnJlcUNvbXBsZXhCdWZmZXIsYSksdGhpcy5jb21wdXRlTWFnbml0dWRlcygpLHRoaXMuZmluZFBlYWtzKCksdGhpcy5zaGlmdFBlYWtzKG4pLHRoaXMuZmZ0LmNvbXBsZXRlU3BlY3RydW0odGhpcy5mcmVxQ29tcGxleEJ1ZmZlclNoaWZ0ZWQpLHRoaXMuZmZ0LmludmVyc2VUcmFuc2Zvcm0odGhpcy50aW1lQ29tcGxleEJ1ZmZlcix0aGlzLmZyZXFDb21wbGV4QnVmZmVyU2hpZnRlZCksdGhpcy5mZnQuZnJvbUNvbXBsZXhBcnJheSh0aGlzLnRpbWVDb21wbGV4QnVmZmVyLHUpLHRoaXMuYXBwbHlIYW5uV2luZG93KHUpfXRoaXMudGltZUN1cnNvcis9dGhpcy5ob3BTaXplfWFwcGx5SGFubldpbmRvdyh0KXtmb3IobGV0IGU9MDtlPHRoaXMuYmxvY2tTaXplO2UrKyl0W2VdKj10aGlzLmhhbm5XaW5kb3dbZV0qMS42Mn1jb21wdXRlTWFnbml0dWRlcygpe2xldCB0PTAsZT0wO2Zvcig7dDx0aGlzLm1hZ25pdHVkZXMubGVuZ3RoOyl7Y29uc3Qgcz10aGlzLmZyZXFDb21wbGV4QnVmZmVyW2VdLG49dGhpcy5mcmVxQ29tcGxleEJ1ZmZlcltlKzFdO3RoaXMubWFnbml0dWRlc1t0XT1zKioyK24qKjIsdCs9MSxlKz0yfX1maW5kUGVha3MoKXt0aGlzLm5iUGVha3M9MDtsZXQgdD0yO2NvbnN0IGU9dGhpcy5tYWduaXR1ZGVzLmxlbmd0aC0yO2Zvcig7dDxlOyl7Y29uc3Qgcz10aGlzLm1hZ25pdHVkZXNbdF07aWYodGhpcy5tYWduaXR1ZGVzW3QtMV0+PXN8fHRoaXMubWFnbml0dWRlc1t0LTJdPj1zKXt0Kys7Y29udGludWV9aWYodGhpcy5tYWduaXR1ZGVzW3QrMV0+PXN8fHRoaXMubWFnbml0dWRlc1t0KzJdPj1zKXt0Kys7Y29udGludWV9dGhpcy5wZWFrSW5kZXhlc1t0aGlzLm5iUGVha3NdPXQsdGhpcy5uYlBlYWtzKyssdCs9Mn19c2hpZnRQZWFrcyh0KXt0aGlzLmZyZXFDb21wbGV4QnVmZmVyU2hpZnRlZC5maWxsKDApO2ZvcihsZXQgZT0wO2U8dGhpcy5uYlBlYWtzO2UrKyl7Y29uc3Qgcz10aGlzLnBlYWtJbmRleGVzW2VdLG49dHQocyp0KTtpZihuPnRoaXMubWFnbml0dWRlcy5sZW5ndGgpYnJlYWs7bGV0IGk9MCxvPXRoaXMuZmZ0U2l6ZTtlPjAmJihpPXMtdHQoKHMtdGhpcy5wZWFrSW5kZXhlc1tlLTFdKS8yKSksZTx0aGlzLm5iUGVha3MtMSYmKG89cytKdCgodGhpcy5wZWFrSW5kZXhlc1tlKzFdLXMpLzIpKTtjb25zdCBhPWktcyx1PW8tcyxjPXoqdGhpcy5pbnZmZnRTaXplKihuLXMpLGw9TWF0aC5jb3MoYyp0aGlzLnRpbWVDdXJzb3IpLGY9TWF0aC5zaW4oYyp0aGlzLnRpbWVDdXJzb3IpO2ZvcihsZXQgZD1hO2Q8dTtkKyspe2NvbnN0IGg9cytkLHA9bitkO2lmKHA+PXRoaXMubWFnbml0dWRlcy5sZW5ndGgpYnJlYWs7Y29uc3QgbT0yKmgsST1tKzEsVD10aGlzLmZyZXFDb21wbGV4QnVmZmVyW21dLGI9dGhpcy5mcmVxQ29tcGxleEJ1ZmZlcltJXSx3PVQqbC1iKmYsTT1UKmYrYipsLHY9MipwLFM9disxO3RoaXMuZnJlcUNvbXBsZXhCdWZmZXJTaGlmdGVkW3ZdKz13LHRoaXMuZnJlcUNvbXBsZXhCdWZmZXJTaGlmdGVkW1NdKz1NfX19fXJlZ2lzdGVyUHJvY2Vzc29yKCJwaGFzZS12b2NvZGVyLXByb2Nlc3NvciIsbGUpO2NsYXNzIGZlIGV4dGVuZHMgQXVkaW9Xb3JrbGV0UHJvY2Vzc29ye2NvbnN0cnVjdG9yKCl7c3VwZXIoKSx0aGlzLnBoaT0tUix0aGlzLlkwPTAsdGhpcy5ZMT0wLHRoaXMuUFc9Uix0aGlzLkI9Mi4zLHRoaXMuZHBoaWY9MCx0aGlzLmVudmY9MH1zdGF0aWMgZ2V0IHBhcmFtZXRlckRlc2NyaXB0b3JzKCl7cmV0dXJuW3tuYW1lOiJiZWdpbiIsZGVmYXVsdFZhbHVlOjAsbWF4Ok51bWJlci5QT1NJVElWRV9JTkZJTklUWSxtaW46MH0se25hbWU6ImVuZCIsZGVmYXVsdFZhbHVlOjAsbWF4Ok51bWJlci5QT1NJVElWRV9JTkZJTklUWSxtaW46MH0se25hbWU6ImZyZXF1ZW5jeSIsZGVmYXVsdFZhbHVlOjQ0MCxtaW46TnVtYmVyLkVQU0lMT059LHtuYW1lOiJkZXR1bmUiLGRlZmF1bHRWYWx1ZTowLG1pbjpOdW1iZXIuTkVHQVRJVkVfSU5GSU5JVFksbWF4Ok51bWJlci5QT1NJVElWRV9JTkZJTklUWX0se25hbWU6InB1bHNld2lkdGgiLGRlZmF1bHRWYWx1ZToxLG1pbjowLG1heDpOdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFl9XX1wcm9jZXNzKHQsZSxzKXtpZih0aGlzLmRpc2Nvbm5lY3RlZClyZXR1cm4hMTtpZihjdXJyZW50VGltZTw9cy5iZWdpblswXSlyZXR1cm4hMDtpZihjdXJyZW50VGltZT49cy5lbmRbMF0pcmV0dXJuITE7Y29uc3Qgbj1lWzBdO2xldCBpPTEsbztmb3IobGV0IGE9MDthPChuWzBdLmxlbmd0aD8/MCk7YSsrKXtjb25zdCB1PSgxLUIoZyhzLnB1bHNld2lkdGgsYSksLS45OSwuOTkpKSpSLGM9ZyhzLmRldHVuZSxhKSxsPWV0KGcocy5mcmVxdWVuY3ksYSksYy8xMDApO289bCp6KkQsdGhpcy5kcGhpZis9LjEqKG8tdGhpcy5kcGhpZiksaSo9Ljk5OTgsdGhpcy5lbnZmKz0uMSooaS10aGlzLmVudmYpLHRoaXMuQj0yLjMqKDEtMWUtNCpsKSx0aGlzLkI8MCYmKHRoaXMuQj0wKSx0aGlzLnBoaSs9dGhpcy5kcGhpZix0aGlzLnBoaT49UiYmKHRoaXMucGhpLT16KTtsZXQgZj1NYXRoLmNvcyh0aGlzLnBoaSt0aGlzLkIqdGhpcy5ZMCk7dGhpcy5ZMD0uNSooZit0aGlzLlkwKTtsZXQgZD1NYXRoLmNvcyh0aGlzLnBoaSt0aGlzLkIqdGhpcy5ZMSt1KTt0aGlzLlkxPS41KihkK3RoaXMuWTEpO2ZvcihsZXQgaD0wO2g8bi5sZW5ndGg7aCsrKW5baF1bYV09LjE1KihmLWQpKnRoaXMuZW52Zn1yZXR1cm4hMH19cmVnaXN0ZXJQcm9jZXNzb3IoInB1bHNlLW9zY2lsbGF0b3IiLGZlKTtjb25zdCBJdD17Yml0QzpmdW5jdGlvbihyLHQsZSl7cmV0dXJuIHImdD9lOjB9LGJyOmZ1bmN0aW9uKHIsdD04KXtpZih0PjMyKXRocm93IG5ldyBFcnJvcigiYnIoKSBTaXplIGNhbm5vdCBiZSBncmVhdGVyIHRoYW4gMzIiKTtsZXQgZT0wO2ZvcihsZXQgcz0wO3M8dDtzKyspZXw9SXQuYml0QyhyLDE8PHMsMTw8dC0ocysxKSk7cmV0dXJuIGV9LHNpbmY6ZnVuY3Rpb24ocil7cmV0dXJuIE1hdGguc2luKHIqUi8xMjgpfSxjb3NmOmZ1bmN0aW9uKHIpe3JldHVybiBNYXRoLmNvcyhyKlIvMTI4KX0sdGFuZjpmdW5jdGlvbihyKXtyZXR1cm4gTWF0aC50YW4ocipSLzEyOCl9LHJlZ0c6ZnVuY3Rpb24ocix0KXtyZXR1cm4gdC50ZXN0KHIudG9TdHJpbmcoMikpfX07bGV0IHV0LF90O2Z1bmN0aW9uIGRlKHIpe2lmKHV0PT1udWxsKXt1dD1PYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcyhNYXRoKSxfdD11dC5tYXAocz0+TWF0aFtzXSk7Y29uc3QgdD1PYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcyhJdCksZT10Lm1hcChzPT5JdFtzXSk7dXQucHVzaCgiaW50Iiwid2luZG93IiwuLi50KSxfdC5wdXNoKE1hdGguZmxvb3IsZ2xvYmFsVGhpcywuLi5lKX1yZXR1cm4gbmV3IEZ1bmN0aW9uKC4uLnV0LCJ0IixgcmV0dXJuIDAsCiR7cnx8MH07YCkuYmluZChnbG9iYWxUaGlzLC4uLl90KX1jbGFzcyBwZSBleHRlbmRzIEF1ZGlvV29ya2xldFByb2Nlc3Nvcntjb25zdHJ1Y3Rvcigpe3N1cGVyKCksdGhpcy5wb3J0Lm9ubWVzc2FnZT10PT57bGV0e2NvZGVUZXh0OmV9PXQuZGF0YTtjb25zdHtieXRlQmVhdFN0YXJ0VGltZTpzfT10LmRhdGE7cyE9bnVsbCYmKHRoaXMudD0wLHRoaXMuaW5pdGlhbE9mZnNldD1NYXRoLmZsb29yKHMpKSxlPWUudHJpbSgpLnJlcGxhY2UoL15ldmFsXCh1bmVzY2FwZVwoZXNjYXBlKD86YHxcKCd8XCgifFwoYCkoLio/KSg/OmB8J1wpfCJcKXxgXCkpLnJlcGxhY2VcKFwvdVwoXC5cLlwpXC9nLFsiJ2BdXCQxJVsiJ2BdXClcKVwpJC8sKG4saSk9PnVuZXNjYXBlKGVzY2FwZShpKS5yZXBsYWNlKC91KC4uKS9nLCIkMSUiKSkpLHRoaXMuZnVuYz1kZShlKX0sdGhpcy5pbml0aWFsT2Zmc2V0PTAsdGhpcy50PW51bGwsdGhpcy5mdW5jPW51bGx9c3RhdGljIGdldCBwYXJhbWV0ZXJEZXNjcmlwdG9ycygpe3JldHVyblt7bmFtZToiYmVnaW4iLGRlZmF1bHRWYWx1ZTowLG1heDpOdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFksbWluOjB9LHtuYW1lOiJmcmVxdWVuY3kiLGRlZmF1bHRWYWx1ZTo0NDAsbWluOk51bWJlci5FUFNJTE9OfSx7bmFtZToiZGV0dW5lIixkZWZhdWx0VmFsdWU6MCxtaW46TnVtYmVyLk5FR0FUSVZFX0lORklOSVRZLG1heDpOdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFl9LHtuYW1lOiJlbmQiLGRlZmF1bHRWYWx1ZTowLG1heDpOdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFksbWluOjB9XX1wcm9jZXNzKHQsZSxzKXtpZih0aGlzLmRpc2Nvbm5lY3RlZClyZXR1cm4hMTtpZihjdXJyZW50VGltZTw9cy5iZWdpblswXSlyZXR1cm4hMDtpZihjdXJyZW50VGltZT49cy5lbmRbMF0pcmV0dXJuITE7dGhpcy50PT1udWxsJiYodGhpcy50PXMuYmVnaW5bMF0qc2FtcGxlUmF0ZSk7Y29uc3Qgbj1lWzBdLGk9MjU2KkQ7Zm9yKGxldCBvPTA7bzxuWzBdLmxlbmd0aDtvKyspe2NvbnN0IGE9ZyhzLmRldHVuZSxvKSx1PWV0KGcocy5mcmVxdWVuY3ksbyksYS8xMDApLGM9aSp1KnRoaXMudCt0aGlzLmluaXRpYWxPZmZzZXQsZj0odGhpcy5mdW5jKGMpJjI1NSkvMTI3LjUtMSxkPUIoZiouMiwtLjQsLjQpO2ZvcihsZXQgaD0wO2g8bi5sZW5ndGg7aCsrKW5baF1bb109ZDt0aGlzLnQrK31yZXR1cm4hMH19cmVnaXN0ZXJQcm9jZXNzb3IoImJ5dGUtYmVhdC1wcm9jZXNzb3IiLHBlKTtjbGFzcyBtZSBleHRlbmRzIEF1ZGlvV29ya2xldFByb2Nlc3NvcntzdGF0aWMgZ2V0IHBhcmFtZXRlckRlc2NyaXB0b3JzKCl7cmV0dXJuW3tuYW1lOiJiZWdpbiIsZGVmYXVsdFZhbHVlOjB9LHtuYW1lOiJlbmQiLGRlZmF1bHRWYWx1ZTowfSx7bmFtZToiZnJlcTAiLGRlZmF1bHRWYWx1ZTozNTIwfSx7bmFtZToiZnJlcTEiLGRlZmF1bHRWYWx1ZTo1NX0se25hbWU6InBjdXJ2ZSIsZGVmYXVsdFZhbHVlOi41fV19Y29uc3RydWN0b3IoKXtzdXBlcigpLHRoaXMucDA9LjAwNjY5OTY4Nyx0aGlzLnAxPTE4ODQ2MDZlLTExLHRoaXMudGltZT0wfXByb2Nlc3ModCxlLHMpe2NvbnN0IG49cy5iZWdpblswXSxpPXMuZW5kWzBdO2lmKGN1cnJlbnRUaW1lPj1pKXJldHVybiExO2lmKGN1cnJlbnRUaW1lPD1uKXJldHVybiEwO2NvbnN0IG89ZVswXVswXSxhPXMuZnJlcTBbMF0sdT1zLmZyZXExWzBdLGM9cy5wY3VydmVbMF0sbD0oMS1jKSp0aGlzLnAwK2MqdGhpcy5wMSxmPUQqMS8oaS1uKTtmb3IobGV0IGQ9MDtkPG8ubGVuZ3RoO2QrKylvW2RdPXUrKGEtdSkvKDErdGhpcy50aW1lL2wpLHRoaXMudGltZSs9ZjtyZXR1cm4hMH19cmVnaXN0ZXJQcm9jZXNzb3IoImdvYWJkLWZyZXEtZW52LXByb2Nlc3NvciIsbWUpO2NsYXNzIHZlIGV4dGVuZHMgQXVkaW9Xb3JrbGV0UHJvY2Vzc29ye3N0YXRpYyBnZXQgcGFyYW1ldGVyRGVzY3JpcHRvcnMoKXtyZXR1cm5be25hbWU6ImJlZ2luIixkZWZhdWx0VmFsdWU6MH0se25hbWU6ImVuZCIsZGVmYXVsdFZhbHVlOjB9LHtuYW1lOiJhdHRhY2siLGRlZmF1bHRWYWx1ZTouMDA1LG1pblZhbHVlOjB9LHtuYW1lOiJkZWNheSIsZGVmYXVsdFZhbHVlOi4xNCxtaW5WYWx1ZTowfSx7bmFtZToic3VzdGFpbiIsZGVmYXVsdFZhbHVlOjAsbWluVmFsdWU6MCxtYXhWYWx1ZToxfSx7bmFtZToicmVsZWFzZSIsZGVmYXVsdFZhbHVlOi4xLG1pblZhbHVlOjB9LHtuYW1lOiJhdHRhY2tDdXJ2ZSIsZGVmYXVsdFZhbHVlOjAsbWluVmFsdWU6LTEsbWF4VmFsdWU6MX0se25hbWU6ImRlY2F5Q3VydmUiLGRlZmF1bHRWYWx1ZTowLG1pblZhbHVlOi0xLG1heFZhbHVlOjF9LHtuYW1lOiJyZWxlYXNlQ3VydmUiLGRlZmF1bHRWYWx1ZTowLG1pblZhbHVlOi0xLG1heFZhbHVlOjF9LHtuYW1lOiJkZXB0aCIsZGVmYXVsdFZhbHVlOjF9LHtuYW1lOiJtaW4iLGRlZmF1bHRWYWx1ZTotMWU5fSx7bmFtZToibWF4IixkZWZhdWx0VmFsdWU6MWU5fSx7bmFtZToicmV0cmlnZ2VyIixkZWZhdWx0VmFsdWU6MSxtaW5WYWx1ZTowLG1heFZhbHVlOjF9XX1jb25zdHJ1Y3Rvcigpe3N1cGVyKCksdGhpcy52YWw9MCx0aGlzLnNlZ0lkeD0wLHRoaXMuc3RhdGU9MCx0aGlzLmJlZ2luVGltZT0wLHRoaXMuZW5kVGltZT0wLHRoaXMuYXR0YWNrU3RhcnQ9MH1fd2FycCh0LGUscz04KXtpZih0PT09MHx8dD09PTEpcmV0dXJuIHQ7aWYoZT4wKXtjb25zdCBuPTErcyplO3JldHVybiAxLU1hdGgucG93KDEtdCxuKX1lbHNle2NvbnN0IG49MS1zKmU7cmV0dXJuIE1hdGgucG93KHQsbil9fV9hZHZhbmNlKHQsZSxzLG4pe2lmKHM9PT0wfHx0PT09ZSl0aGlzLnZhbD1lO2Vsc2V7Y29uc3QgaT1NYXRoLm1pbigxLChjdXJyZW50VGltZS10aGlzLmJlZ2luVGltZSkvcyksbz10aGlzLl93YXJwKGksbik7dGhpcy52YWw9dCsoZS10KSpvfX1wcm9jZXNzKHQsZSxzKXtjb25zdCBuPXMuYmVnaW5bMF0saT1zLmVuZFswXTtpZihjdXJyZW50VGltZT49aSlyZXR1cm4hMTtpZihjdXJyZW50VGltZTw9bilyZXR1cm4hMDtjb25zdCBvPWVbMF1bMF0sYT1nKHMucmV0cmlnZ2VyLDApPj0uNTtuIT09dGhpcy5iZWdpblRpbWUmJih0aGlzLnN0YXRlPT09MHx8YSkmJih0aGlzLmJlZ2luVGltZT1uLHRoaXMuc3RhdGU9MSx0aGlzLmVuZFRpbWU9ZyhzLmVuZCwwKSx0aGlzLmF0dGFja1N0YXJ0PXRoaXMudmFsKTtjb25zdCB1PXRoaXMuZW5kVGltZS10aGlzLmJlZ2luVGltZTtmb3IobGV0IGM9MDtjPG8ubGVuZ3RoO2MrKyl7Y29uc3QgbD1nKHMuYXR0YWNrLGMpLGY9ZyhzLmRlY2F5LGMpLGQ9ZyhzLnN1c3RhaW4sYyksaD1nKHMucmVsZWFzZSxjKSxwPWcocy5hdHRhY2tDdXJ2ZSxjKSxtPWcocy5kZWNheUN1cnZlLGMpLEk9ZyhzLnJlbGVhc2VDdXJ2ZSxjKSxUPWcocy5kZXB0aCxjKSxiPWcocy5taW4sYyksdz1nKHMubWF4LGMpLE09W3t0aW1lOk51bWJlci5QT1NJVElWRV9JTkZJTklUWSxzdGFydDowLHRhcmdldDowfSx7dGltZTpsLHN0YXJ0OnRoaXMuYXR0YWNrU3RhcnQsdGFyZ2V0OjEsY3VydmU6cH0se3RpbWU6bCtmLHN0YXJ0OjEsdGFyZ2V0OmQsY3VydmU6bX0se3RpbWU6dSxzdGFydDpkLHRhcmdldDpkfSx7dGltZTp1K2gsc3RhcnQ6ZCx0YXJnZXQ6MCxjdXJ2ZTpJfV07bGV0e3RpbWU6dixzdGFydDpTLHRhcmdldDp5LGN1cnZlOnh9PU1bdGhpcy5zdGF0ZV07Zm9yKHRoaXMuX2FkdmFuY2UoUyx5LHYseCk7Y3VycmVudFRpbWUtdGhpcy5iZWdpblRpbWU+PXY7KXRoaXMuc3RhdGU9KHRoaXMuc3RhdGUrMSklTS5sZW5ndGgsdj1NW3RoaXMuc3RhdGVdLnRpbWU7b1tjXT1CKHRoaXMudmFsKlQsYix3KX1yZXR1cm4hMH19cmVnaXN0ZXJQcm9jZXNzb3IoImVudmVsb3BlLXByb2Nlc3NvciIsdmUpO2NvbnN0IFA9T2JqZWN0LmZyZWV6ZSh7Tk9ORTowLEFTWU06MSxNSVJST1I6MixCRU5EUDozLEJFTkRNOjQsQkVORE1QOjUsU1lOQzo2LFFVQU5UOjcsRk9MRDo4LFBXTTo5LE9SQklUOjEwLFNQSU46MTEsQ0hBT1M6MTIsUFJJTUVTOjEzLEJJTkFSWToxNCxCUk9XTklBTjoxNSxSRUNJUFJPQ0FMOjE2LFdPUk1IT0xFOjE3LExPR0lTVElDOjE4LFNJR01PSUQ6MTksRlJBQ1RBTDoyMCxGTElQOjIxfSk7ZnVuY3Rpb24gZ2Uocil7cmV0dXJuIHI9cisyMTI3OTEyMjE0KyhyPDwxMikscj1yXjMzNDUwNzI3MDBecj4+PjE5LHI9ciszNzQ3NjEzOTMrKHI8PDUpLHI9ciszNTUwNjM1MTE2XnI8PDkscj1yKzQyNTE5OTM3OTcrKHI8PDMpLHI9cl4zMDQyNTk0NTY5XnI+Pj4xNixyPj4+MH1jb25zdCBEdD1yPT4oZ2Uocik+Pj44KS8xNjc3NzIxNjtmdW5jdGlvbiBiZShyLHQpe2xldCBlPTA7Zm9yKGxldCBzPTA7czx0O3MrKyllPWU8PDF8ciYxLHI+Pj49MTtyZXR1cm4gZX1mdW5jdGlvbiBJZShyKXtjb25zdCB0PU1hdGguZmxvb3IociksZT1yLXQscz1EdCh0KSxuPUR0KHQrMSk7cmV0dXJuIHMrKG4tcykqZX1mdW5jdGlvbiBfZShyLHQ9NCl7bGV0IGU9LjUscz0wLG49MCxpPTE7Zm9yKGxldCBvPTA7bzx0O28rKylzKz1lKkllKHIqaSksbis9ZSxlKj0uNSxpKj0yO3JldHVybiBzL24qMi0xfWNvbnN0IFR0PXt9O2NsYXNzIFRlIGV4dGVuZHMgQXVkaW9Xb3JrbGV0UHJvY2Vzc29ye3N0YXRpYyBnZXQgcGFyYW1ldGVyRGVzY3JpcHRvcnMoKXtyZXR1cm5be25hbWU6ImJlZ2luIixkZWZhdWx0VmFsdWU6LTEsbWluOi0xLG1heDpOdW1iZXIuUE9TSVRJVkVfSU5GSU5JVFl9LHtuYW1lOiJlbmQiLGRlZmF1bHRWYWx1ZTotMSxtaW46LTEsbWF4Ok51bWJlci5QT1NJVElWRV9JTkZJTklUWX0se25hbWU6ImZyZXF1ZW5jeSIsZGVmYXVsdFZhbHVlOjQ0MCxtaW46TnVtYmVyLkVQU0lMT059LHtuYW1lOiJkZXR1bmUiLGRlZmF1bHRWYWx1ZTowfSx7bmFtZToiZnJlcXNwcmVhZCIsZGVmYXVsdFZhbHVlOi4xOCxtaW46MH0se25hbWU6InBvc2l0aW9uIixkZWZhdWx0VmFsdWU6MCxtaW46MCxtYXg6MX0se25hbWU6IndhcnAiLGRlZmF1bHRWYWx1ZTowLG1pbjowLG1heDoxfSx7bmFtZToid2FycE1vZGUiLGRlZmF1bHRWYWx1ZTowfSx7bmFtZToidm9pY2VzIixkZWZhdWx0VmFsdWU6MSxtaW46MSxhdXRvbWF0aW9uUmF0ZToiay1yYXRlIn0se25hbWU6InBhbnNwcmVhZCIsZGVmYXVsdFZhbHVlOi43LG1pbjowLG1heDoxfSx7bmFtZToicGhhc2VyYW5kIixkZWZhdWx0VmFsdWU6MCxtaW46MCxtYXg6MX1dfWNvbnN0cnVjdG9yKHQpe3N1cGVyKHQpLHRoaXMucG9ydC5vbm1lc3NhZ2U9ZT0+e2NvbnN0e3R5cGU6cyxwYXlsb2FkOm59PWUuZGF0YXx8e307cz09PSJpbml0aWFsaXplIiYmdGhpcy5pbml0aWFsaXplKG4pfSx0aGlzLmluaXRpYWxpemUoKX1pbml0aWFsaXplKHQpe2lmKHRoaXMudGFibGU9bnVsbCx0aGlzLmZyYW1lTGVuPW51bGwsdGhpcy5udW1GcmFtZXM9bnVsbCx0aGlzLnBoYXNlPVtdLHQhPW51bGwmJnQua2V5KXtjb25zdCBlPXQua2V5O3RoaXMuZnJhbWVMZW49dC5mcmFtZUxlbixUdFtlXXx8KFR0W2VdPXQuZnJhbWVzKSx0aGlzLnRhYmxlPVR0W2VdLHRoaXMubnVtRnJhbWVzPXRoaXMudGFibGUubGVuZ3RofX1fbWlycm9yKHQpe3JldHVybiAxLU1hdGguYWJzKDIqdC0xKX1fdG9CaXRzKHQsZT0yLHM9MTIpe2NvbnN0IG49cysoZS1zKSp0O3JldHVybntiOm4sbjp0dChNYXRoLnBvdygyLG4pKX19X3dhcnBQaGFzZSh0LGUscyl7c3dpdGNoKHMpe2Nhc2UgUC5OT05FOnJldHVybiB0O2Nhc2UgUC5BU1lNOntjb25zdCBuPS4wMSsuOTkqZTtyZXR1cm4gdDxuPy41KnQvbjouNSsuNSoodC1uKS8oMS1uKX1jYXNlIFAuTUlSUk9SOnJldHVybiB0aGlzLl9taXJyb3IodGhpcy5fd2FycFBoYXNlKHQsZSxQLkFTWU0pKTtjYXNlIFAuQkVORFA6cmV0dXJuIE1hdGgucG93KHQsMSszKmUpO2Nhc2UgUC5CRU5ETTpyZXR1cm4gTWF0aC5wb3codCwxLygxKzMqZSkpO2Nhc2UgUC5CRU5ETVA6cmV0dXJuIGU8LjU/dGhpcy5fd2FycFBoYXNlKHQsMS0yKmUsMyk6dGhpcy5fd2FycFBoYXNlKHQsMiplLTEsMik7Y2FzZSBQLlNZTkM6e2NvbnN0IG49TWF0aC5wb3coMTYsZSoqMik7cmV0dXJuIHQqbiUxfWNhc2UgUC5RVUFOVDp7Y29uc3R7bn09dGhpcy5fdG9CaXRzKGUpO3JldHVybiBYKHQqbikvbn1jYXNlIFAuRk9MRDp7Y29uc3QgaT0xK01hdGgubWF4KDEsdHQoNyplKSk7cmV0dXJuIE1hdGguYWJzKEV0KGkqdCktLjUpKjJ9Y2FzZSBQLlBXTTp7Y29uc3Qgbj1CKC41Ky40OSooMiplLTEpLDAsMSk7cmV0dXJuIHQ8bj90L24qLjU6LjUrKHQtbikvKDEtbikqLjV9Y2FzZSBQLk9SQklUOntjb25zdCBuPS41KmU7cmV0dXJuIEoodCtuKk1hdGguc2luKHoqMyp0KSl9Y2FzZSBQLlNQSU46e2NvbnN0IG49LjUqZSx7bjppfT10aGlzLl90b0JpdHMoZSwxLDYpO3JldHVybiBKKHQrbipNYXRoLnNpbih6KmkqdCkpfWNhc2UgUC5DSEFPUzp7Y29uc3QgaT0oMy43Ky4zKmUpKnQqKDEtdCk7cmV0dXJuIEIoKDEtZSkqdCtlKmksMCwxKX1jYXNlIFAuUFJJTUVTOntjb25zdCBuPW89PntpZihvPDIpcmV0dXJuITE7aWYobyUyPT09MClyZXR1cm4gbz09PTI7Zm9yKGxldCBhPTM7YSoqMjw9bzthKz0yKWlmKG8lYT09PTApcmV0dXJuITE7cmV0dXJuITB9O2xldHtuOml9PXRoaXMuX3RvQml0cyhlLDMpO2Zvcig7IW4oaSk7KWkrKztyZXR1cm4gWCh0KmkpL2l9Y2FzZSBQLkJJTkFSWTp7bGV0e2I6bn09dGhpcy5fdG9CaXRzKGUsMyk7bj10dChuKTtjb25zdCBpPTE8PG4sbz1YKHQqaSk7cmV0dXJuIGJlKG8sbikvaX1jYXNlIFAuQlJPV05JQU46e2NvbnN0IG49LjI1KmUqX2UoNjQqdCw0KTtyZXR1cm4gSih0K24pfWNhc2UgUC5SRUNJUFJPQ0FMOntjb25zdCBuPTIrNCplLGk9dCpuLG89dCsoMS10KSpuLGE9bz4xZS0xMj9pL286MDtyZXR1cm4gQihhLDAsMSl9Y2FzZSBQLldPUk1IT0xFOntjb25zdCBuPUIoLjgqZSwwLDEpLGk9LjUqKDEtbiksbz0uNSooMStuKTtyZXR1cm4gdDxpP3QvaSouNTp0Pm8/LjUqKDErKHQtbykvKDEtbykpOi41fWNhc2UgUC5MT0dJU1RJQzp7bGV0IG49dDtjb25zdCBpPTMuNisuNCplLG89MSt0dCgyKmUpO2ZvcihsZXQgYT0wO2E8bzthKyspbj1pKm4qKDEtbik7cmV0dXJuIEIobiwwLDEpfWNhc2UgUC5TSUdNT0lEOntjb25zdCBuPTErMTAqZSxpPXQtLjUsbz0xLygxK01hdGguZXhwKC1uKmkpKSxhPTEvKDErTWF0aC5leHAoLjUqbikpLHU9MS8oMStNYXRoLmV4cCgtLjUqbikpO3JldHVybihvLWEpLyh1LWEpfWNhc2UgUC5GUkFDVEFMOntjb25zdCBuPS41Kk1hdGguc2luKHoqdCkqZTtyZXR1cm4gSih0K24pfWNhc2UgUC5GTElQOnJldHVybiB0O2RlZmF1bHQ6cmV0dXJuIHR9fV9zYW1wbGVGcmFtZSh0LGUpe2NvbnN0IHM9dC5sZW5ndGgsbj1lKnM7bGV0IGk9bnwwO2k+PXMmJihpPTApO2NvbnN0IG89bi1pLGE9dFtpXTtsZXQgdT1pKzE7dT49cyYmKHU9MCk7Y29uc3QgYz10W3VdO3JldHVybiBhKyhjLWEpKm99cHJvY2Vzcyh0LGUscyl7Y29uc3Qgbj1zLmJlZ2luWzBdLGk9cy5lbmRbMF0sbz1uPj0wLGE9aT49MCx1PWEmJmN1cnJlbnRUaW1lPj1pKy41LGM9YSYmY3VycmVudFRpbWU+PWksbD1jdXJyZW50VGltZTw9bjtpZih1KXJldHVybiExO2lmKGN8fGx8fCFvKXJldHVybiEwO2NvbnN0IGY9ZVswXVswXSxkPWVbMF1bMV18fGVbMF1bMF07aWYoIXRoaXMudGFibGUpcmV0dXJuIGYuZmlsbCgwKSxkIT09ZiYmZC5zZXQoZiksITA7Y29uc3QgaD1zLnZvaWNlc1swXTtmb3IobGV0IHA9MDtwPGYubGVuZ3RoO3ArKyl7Y29uc3QgbT1nKHMuZGV0dW5lLHApLEk9ZyhzLmZyZXFzcHJlYWQscCksYj1CKGcocy5wb3NpdGlvbixwKSwwLDEpKih0aGlzLm51bUZyYW1lcy0xKSx3PWJ8MCxNPWItdyx2PUIoZyhzLndhcnAscCksMCwxKSxTPWcocy53YXJwTW9kZSxwKSx5PUIoZyhzLnBoYXNlcmFuZCxwKSwwLDEpLHg9aD4xP0IoZyhzLnBhbnNwcmVhZCxwKSwwLDEpOjAsQT1NYXRoLnNxcnQoLjUtLjUqeCksTz1NYXRoLnNxcnQoLjUrLjUqeCk7bGV0IE49ZyhzLmZyZXF1ZW5jeSxwKTtOPWV0KE4sbS8xMDApO2NvbnN0IEY9MS9NYXRoLnNxcnQoaCkscT1SdChoLEkpO2ZvcihsZXQgVj0wO1Y8aDtWKyspe2NvbnN0IFc9KFYmMSk9PTE7bGV0IEM9QSxqPU87VyYmKEM9TyxqPUEpO2NvbnN0IEs9ZXQoTixxKFYpKSpEO3RoaXMucGhhc2VbVl09dGhpcy5waGFzZVtWXT8/TWF0aC5yYW5kb20oKSp5O2NvbnN0IEc9dGhpcy5fd2FycFBoYXNlKHRoaXMucGhhc2VbVl0sdixTKSxVPXRoaXMuX3NhbXBsZUZyYW1lKHRoaXMudGFibGVbd10sRyksWj10aGlzLl9zYW1wbGVGcmFtZSh0aGlzLnRhYmxlW01hdGgubWluKHRoaXMubnVtRnJhbWVzLTEsdysxKV0sRyk7bGV0IGs9Y3QoVSxaLE0pO1M9PT1QLkZMSVAmJnRoaXMucGhhc2VbVl08diYmKGs9LWspLGZbcF0rPWsqQypGLGRbcF0rPWsqaipGLHRoaXMucGhhc2VbVl09Sih0aGlzLnBoYXNlW1ZdK0spfX1yZXR1cm4hMH19cmVnaXN0ZXJQcm9jZXNzb3IoIndhdmV0YWJsZS1vc2NpbGxhdG9yLXByb2Nlc3NvciIsVGUpO2NsYXNzIEJlIGV4dGVuZHMgQXVkaW9Xb3JrbGV0UHJvY2Vzc29ye3N0YXRpYyBnZXQgcGFyYW1ldGVyRGVzY3JpcHRvcnMoKXtyZXR1cm5bXX1jb25zdHJ1Y3Rvcih0KXtzdXBlcigpLHRoaXMuZ2FpbkNvZWZmPXZ0KC4yKSx0aGlzLmF2Z0dhaW49MTtsZXR7YXR0YWNrVGltZTplPS4wMDMsc3VzdGFpblRpbWU6cz0uMDgsYXR0YWNrOm49MCxzdXN0YWluOmk9MCxzZW5zaXRpdml0eTpvPS4xLG1peDphPTEsYmVnaW46dT0wLGVuZDpjPTB9PXQucHJvY2Vzc29yT3B0aW9ucztlPUIoZSw1ZS00LC4wNSkscz1CKHMsLjAxLC41KSx0aGlzLmF0dGFja0NvZWZmPXZ0KGUpLHRoaXMuc3VzdGFpbkNvZWZmPXZ0KHMpLHRoaXMuYXR0YWNrQW10PUIobiwtMSwxKSx0aGlzLnN1c3RhaW5BbXQ9QihpLC0xLDEpLHRoaXMuc2NhbGluZz0uNSs1KkIobywwLDEpLHRoaXMubWl4PUIoYSwwLDEpLHRoaXMuYmVnaW49dSx0aGlzLmVuZD1jLHRoaXMuYXR0YWNrRW52PW5ldyBGbG9hdDMyQXJyYXkoMiksdGhpcy5zdXN0YWluRW52PW5ldyBGbG9hdDMyQXJyYXkoMil9cHJvY2Vzcyh0LGUscyl7Y29uc3Qgbj10WzBdLGk9ZVswXTtpZihjdXJyZW50VGltZT49dGhpcy5lbmQpcmV0dXJuITE7aWYoY3VycmVudFRpbWU8PXRoaXMuYmVnaW4pcmV0dXJuITA7Y29uc3Qgbz1uLmxlbmd0aDtvPnRoaXMuYXR0YWNrRW52Lmxlbmd0aCYmKHRoaXMuYXR0YWNrRW52PW5ldyBGbG9hdDMyQXJyYXkobyksdGhpcy5zdXN0YWluRW52PW5ldyBGbG9hdDMyQXJyYXkobykpO2xldCBhPXRoaXMuYXZnR2Fpbjtmb3IobGV0IHU9MDt1PG87dSsrKXtsZXQgYz10aGlzLmF0dGFja0Vudlt1XSxsPXRoaXMuc3VzdGFpbkVudlt1XTtmb3IobGV0IGY9MDtmPEg7ZisrKXtjb25zdCBkPW5bdV1bZl0saD1NYXRoLmFicyhkKTtjPWN0KGMsaCx0aGlzLmF0dGFja0NvZWZmKSxsPWN0KGwsaCx0aGlzLnN1c3RhaW5Db2VmZik7Y29uc3QgcD1CKHRoaXMuc2NhbGluZyooYy1sKS8obCsxZS02KSwtMS41LDEuNSksbT1wPjA/cDowLEk9cDwwPy1wOjAsVD1rdCh0aGlzLmF0dGFja0FtdCptKjE4KSxiPWt0KHRoaXMuc3VzdGFpbkFtdCpJKjM2KSx3PUIoVCpiLDAsOCk7YT1jdChhLHcsdGhpcy5nYWluQ29lZmYpO2NvbnN0IE09YT4uMDAxPzEvYToxLHY9ZCp3Kk07bGV0IFM9Y3QoZCx2LHRoaXMubWl4KTtTLz0xK01hdGguYWJzKFMpLGlbdV1bZl09U310aGlzLmF0dGFja0Vudlt1XT1jLHRoaXMuc3VzdGFpbkVudlt1XT1sfXJldHVybiB0aGlzLmF2Z0dhaW49YSwhMH19cmV0dXJuIHJlZ2lzdGVyUHJvY2Vzc29yKCJ0cmFuc2llbnQtcHJvY2Vzc29yIixCZSksRS5XYXJwTW9kZT1QLE9iamVjdC5kZWZpbmVQcm9wZXJ0eShFLFN5bWJvbC50b1N0cmluZ1RhZyx7dmFsdWU6Ik1vZHVsZSJ9KSxFfSh7fSk7Cg==";
let nn = [], Rn = 0;
const Hs = 4;
let T7 = (e) => {
  let t = [], n = {
    get() {
      return n.lc || n.listen(() => {
      })(), n.value;
    },
    lc: 0,
    listen(r) {
      return n.lc = t.push(r), () => {
        for (let i = Rn + Hs; i < nn.length; )
          nn[i] === r ? nn.splice(i, Hs) : i += Hs;
        let s = t.indexOf(r);
        ~s && (t.splice(s, 1), --n.lc || n.off());
      };
    },
    notify(r, s) {
      let i = !nn.length;
      for (let u of t)
        nn.push(
          u,
          n.value,
          r,
          s
        );
      if (i) {
        for (Rn = 0; Rn < nn.length; Rn += Hs)
          nn[Rn](
            nn[Rn + 1],
            nn[Rn + 2],
            nn[Rn + 3]
          );
        nn.length = 0;
      }
    },
    /* It will be called on last listener unsubscribing.
       We will redefine it in onMount and onStop. */
    off() {
    },
    set(r) {
      let s = n.value;
      s !== r && (n.value = r, n.notify(s));
    },
    subscribe(r) {
      let s = n.listen(r);
      return r(n.value), s;
    },
    value: e
  };
  return n;
}, L7 = (e = {}) => {
  let t = T7(e);
  return t.setKey = function(n, r) {
    let s = t.value;
    typeof r > "u" && n in t.value ? (t.value = { ...t.value }, delete t.value[n], t.notify(s, n)) : t.value[n] !== r && (t.value = {
      ...t.value,
      [n]: r
    }, t.notify(s, n));
  }, t;
};
const N7 = {
  stretch: { node: "stretch", param: "pitchFactor" },
  gain: { node: "gain", param: "gain" },
  postgain: { node: "post", param: "gain" },
  pan: { node: "pan", param: "pan" },
  tremolo: { node: "tremolo", param: "frequency" },
  tremolosync: { node: "tremolo", param: "frequency" },
  tremolodepth: { node: "tremolo_gain", param: "gain" },
  tremoloskew: { node: "tremolo", param: "skew" },
  tremolophase: { node: "tremolo", param: "phase" },
  tremoloshape: { node: "tremolo", param: "shape" },
  // MODULATORS
  lfo: { node: "lfo", param: "frequency" },
  lfo_rate: { node: "lfo", param: "frequency" },
  lfo_sync: { node: "lfo", param: "frequency" },
  lfo_depth: { node: "lfo", param: "depth" },
  lfo_depthabs: { node: "lfo", param: "depth" },
  lfo_skew: { node: "lfo", param: "skew" },
  lfo_curve: { node: "lfo", param: "curve" },
  lfo_dcoffset: { node: "lfo", param: "dcoffset" },
  env: { node: "env", param: "depth" },
  env_attack: { node: "env", param: "attack" },
  env_decay: { node: "env", param: "decay" },
  env_sustain: { node: "env", param: "sustain" },
  env_release: { node: "env", param: "release" },
  bmod: { node: "bmod", param: "depth" },
  bmod_depth: { node: "bmod", param: "depth" },
  bmod_depthabs: { node: "bmod", param: "depth" },
  // LPF
  cutoff: { node: "lpf", param: "frequency" },
  resonance: { node: "lpf", param: "Q" },
  lprate: { node: "lpf_lfo", param: "rate" },
  lpsync: { node: "lpf_lfo", param: "sync" },
  lpdepth: { node: "lpf_lfo", param: "depth" },
  lpdepthfrequency: { node: "lpf_lfo", param: "depth" },
  lpshape: { node: "lpf_lfo", param: "shape" },
  lpdc: { node: "lpf_lfo", param: "dcoffset" },
  lpskew: { node: "lpf_lfo", param: "skew" },
  // HPF
  hcutoff: { node: "hpf", param: "frequency" },
  hresonance: { node: "hpf", param: "Q" },
  hprate: { node: "hpf_lfo", param: "rate" },
  hpsync: { node: "hpf_lfo", param: "sync" },
  hpdepth: { node: "hpf_lfo", param: "depth" },
  hpdepthfrequency: { node: "hpf_lfo", param: "depth" },
  hpshape: { node: "hpf_lfo", param: "shape" },
  hpdc: { node: "hpf_lfo", param: "dcoffset" },
  hpskew: { node: "hpf_lfo", param: "skew" },
  // BPF
  bandf: { node: "bpf", param: "frequency" },
  bandq: { node: "bpf", param: "Q" },
  bprate: { node: "bpf_lfo", param: "rate" },
  bpsync: { node: "bpf_lfo", param: "sync" },
  bpdepth: { node: "bpf_lfo", param: "depth" },
  bpdepthfrequency: { node: "bpf_lfo", param: "depth" },
  bpshape: { node: "bpf_lfo", param: "shape" },
  bpdc: { node: "bpf_lfo", param: "dcoffset" },
  bpskew: { node: "bpf_lfo", param: "skew" },
  vowel: { node: "vowel", param: "frequency" },
  // DISTORTION
  coarse: { node: "coarse", param: "coarse" },
  crush: { node: "crush", param: "crush" },
  shape: { node: "shape", param: "shape" },
  shapevol: { node: "shape", param: "postgain" },
  distort: { node: "distort", param: "distort" },
  distortvol: { node: "distort", param: "postgain" },
  distorttype: { node: "distort", param: "distort" },
  // COMPRESSOR
  compressor: { node: "compressor", param: "threshold" },
  compressorRatio: { node: "compressor", param: "ratio" },
  compressorKnee: { node: "compressor", param: "knee" },
  compressorAttack: { node: "compressor", param: "attack" },
  compressorRelease: { node: "compressor", param: "release" },
  // PHASER
  phaserrate: { node: "phaser_lfo", param: "frequency" },
  phasersweep: { node: "phaser_lfo", param: "depth" },
  phasercenter: { node: "phaser", param: "frequency" },
  phaserdepth: { node: "phaser", param: "Q" },
  // ORBIT EFFECTS
  delay: { node: "delay_mix", param: "gain" },
  delaytime: { node: "delay", param: "delayTime" },
  delayfeedback: { node: "delay", param: "feedback" },
  delaysync: { node: "delay", param: "delayTime" },
  dry: { node: "dry", param: "gain" },
  room: { node: "room_mix", param: "gain" },
  djf: { node: "djf", param: "value" },
  busgain: { node: "bus", param: "gain" },
  // SYNTHS
  s: { node: "source", param: "frequency" },
  detune: { node: "source", param: "freqspread" },
  wt: { node: "source", param: "position" },
  warp: { node: "source", param: "warp" },
  freq: { node: "source", param: "frequency" },
  note: { node: "source", param: "frequency" },
  wtdc: { node: "wt_lfo", param: "dc" },
  wtskew: { node: "wt_lfo", param: "skew" },
  wtrate: { node: "wt_lfo", param: "frequency" },
  wtsync: { node: "wt_lfo", param: "frequency" },
  wtdepth: { node: "wt_lfo", param: "depth" },
  warpdc: { node: "warp_lfo", param: "dc" },
  warpskew: { node: "warp_lfo", param: "skew" },
  warprate: { node: "warp_lfo", param: "frequency" },
  warpsync: { node: "warp_lfo", param: "frequency" },
  warpdepth: { node: "warp_lfo", param: "depth" },
  fmi: { node: "fm_1_gain", param: "gain" },
  fmi2: { node: "fm_2_gain", param: "gain" },
  fmi3: { node: "fm_3_gain", param: "gain" },
  fmi4: { node: "fm_4_gain", param: "gain" },
  fmi5: { node: "fm_5_gain", param: "gain" },
  fmi6: { node: "fm_6_gain", param: "gain" },
  fmi7: { node: "fm_7_gain", param: "gain" },
  fmi8: { node: "fm_8_gain", param: "gain" },
  fmh: { node: "fm_1", param: "frequency" },
  fmh2: { node: "fm_2", param: "frequency" },
  fmh3: { node: "fm_3", param: "frequency" },
  fmh4: { node: "fm_4", param: "frequency" },
  fmh5: { node: "fm_5", param: "frequency" },
  fmh6: { node: "fm_6", param: "frequency" },
  fmh7: { node: "fm_7", param: "frequency" },
  fmh8: { node: "fm_8", param: "frequency" },
  pw: { node: "source", param: "pulsewidth" },
  pwrate: { node: "pw_lfo", param: "frequency" },
  pwsweep: { node: "pw_lfo", param: "depth" },
  vib: { node: "vib", param: "frequency" },
  vibmod: { node: "vib_gain", param: "gain" },
  byteBeatStartTime: { node: "source", param: "byteBeatStartTime" },
  spread: { node: "source", param: "panspread" },
  transient: { node: "transient", param: "attack" }
};
function I7() {
  return N7;
}
const Z7 = (e, t) => {
  if (e?.parameters) {
    const r = e.parameters.get(t);
    if (r instanceof AudioParam)
      return r;
  }
  let n = e?.[t];
  if (n === void 0 && t === "frequency" && (n = e?.detune ?? e?.playbackRate), n instanceof AudioParam)
    return n;
}, Fc = I7(), G7 = (e, t) => {
  const n = e.split("_")[0];
  return Fc[`${n}_${t}`] ?? Fc[n];
}, ua = (e, t) => e === "frequency" && t >= 30 ? { min: 20 - t, max: 24e3 - t } : { min: void 0, max: void 0 }, R7 = (e, t, n) => {
  const r = Me(), s = new Float32Array(256);
  for (let o = 0; o < s.length; o++) {
    const a = o / (s.length - 1) * 2 - 1;
    s[o] = pn(a * n, t, n);
  }
  const i = new WaveShaperNode(r, { curve: s }), u = je(1 / n);
  return e.connect(u).connect(i), { modulator: e, toCleanup: [i, u] };
}, oa = (e, t, n) => {
  const r = G7(e, n);
  if (!r)
    return Ms(
      new Error(`Could not find control data for target '${e}'. It may not be modulatable.`),
      "superdough"
    ), { targetParams: [], paramName: e };
  const s = r.param, i = t[r.node] ? r.node : e, u = t[i];
  if (!u) {
    const a = Object.keys(t);
    return Ms(
      new Error(`Could not connect to target '${i}' — it does not exist. Available targets: ${a.join(", ")}`),
      "superdough"
    ), { targetParams: [], paramName: s };
  }
  const o = [];
  return u.forEach((a) => {
    const c = Z7(a, s);
    o.push(c);
  }), { targetParams: o, paramName: s };
}, e3 = (e, t, n) => {
  const {
    rate: r = 1,
    sync: s,
    cps: i,
    cycle: u,
    control: o = "lfo",
    subControl: a,
    fxi: c = "main",
    depth: l = 1,
    depthabs: p,
    retrig: d = 0,
    ...g
  } = t, { targetParams: M, paramName: v } = oa(o, n[c], a);
  if (!M.length) return;
  let P = M[0].value;
  P = P === 0 ? 1 : P;
  const { min: V, max: _ } = ua(v, P), N = p ?? l * P, E = {
    ...g,
    frequency: s !== void 0 ? s * i : r,
    time: d > 0.5 ? 0 : u / i,
    depth: N,
    min: V,
    max: _
  }, x = Lr(Me(), E);
  return n.main[`lfo_${e}`] = [x], M.forEach((B) => x.connect(B)), x;
}, t3 = (e, t, n) => {
  const { control: r, subControl: s, acurve: i, dcurve: u, rcurve: o, depth: a = 1, depthabs: c, fxi: l = "main", ...p } = t, { targetParams: d, paramName: g } = oa(r, n[l], s);
  if (!d.length) return;
  let M = d[0].value;
  M = M === 0 ? 1 : M;
  const { min: v, max: P } = ua(g, M), V = c ?? a * M, _ = j2(Me(), {
    ...p,
    depth: V,
    min: v,
    max: P,
    attackCurve: i,
    decayCurve: u,
    releaseCurve: o
  });
  return n.main[`env_${e}`] = [_], d.forEach((N) => _.connect(N)), _;
}, n3 = (e, t, n) => {
  const r = Me(), { control: s, subControl: i, depth: u = 1, depthabs: o, fxi: a = "main" } = e, { targetParams: c, paramName: l } = oa(s, t[a], i);
  if (!c.length) return { toCleanup: [] };
  const p = n.getBus(e.bus), d = new ConstantSourceNode(r, { offset: e.dc ?? 0 });
  d.start(e.begin);
  const g = d.connect(je(1));
  p.connect(g);
  let M = c[0].value;
  M = M === 0 ? 1 : M;
  const { min: v, max: P } = ua(l, M), V = o ?? u * M, _ = je(Math.sign(V) * Math.abs(V) / 0.3), N = g.connect(_), E = [];
  let x = N;
  if (v !== void 0 && P !== void 0) {
    const B = R7(N, v, P);
    x = B.modulator, E.push(...B.toCleanup);
  }
  return fn(
    r,
    () => {
      c.forEach((B) => x.connect(B));
    },
    0,
    e.begin
  ), E.push(d, g, _), { modulator: x, toCleanup: E };
}, aa = {}, iu = {}, X7 = (e) => aa[e];
function W7(e, t) {
  var n = 1024;
  if (e < n) return e + " B";
  var r = ["KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"], s = -1;
  do
    e /= n, ++s;
  while (e >= n);
  return e.toFixed(1) + " " + r[s];
}
const r3 = (e, t = 0) => ca({ s: e, n: t }, Yt.get(e)[e].data.samples).then((n) => n.bufferDuration), z7 = r3;
function s3(e, t) {
  const { speed: n = 1 } = e, { transpose: r, url: s, index: i, midi: u, label: o } = z2(e, t);
  let a = Math.abs(n) * Math.pow(2, r / 12);
  return { transpose: r, url: s, index: i, midi: u, label: o, playbackRate: a };
}
const i3 = async (e, t, n) => {
  let { url: r, label: s, playbackRate: i } = s3(e, t);
  n && (r = await n(r));
  const u = Me(), o = await ai(r, u, s);
  return e.unit === "c" && (i = i * o.duration), { buffer: o, playbackRate: i };
}, ca = async (e, t, n) => {
  let { buffer: r, playbackRate: s } = await i3(e, t, n);
  e.speed < 0 && (r = u3(r));
  const u = Me().createBufferSource();
  u.buffer = r, u.playbackRate.value = s;
  const { loopBegin: o = 0, loopEnd: a = 1, begin: c = 0, end: l = 1 } = e, p = u.buffer.duration, d = c * p;
  e.loop && (u.loop = !0, u.loopStart = o * p, u.loopEnd = a * p);
  const M = p / u.playbackRate.value, v = (l - c) * M;
  return { bufferSource: u, offset: d, bufferDuration: p, playbackDuration: M, sliceDuration: v };
}, ai = (e, t, n, r = 0) => {
  const s = n ? `sound "${n}:${r}"` : "sample";
  if (e = e.replace("#", "%23"), !iu[e]) {
    ot(`[sampler] load ${s}..`, "load-sample", { url: e });
    const i = Date.now();
    iu[e] = fetch(e).then((u) => u.arrayBuffer()).then(async (u) => {
      const o = Date.now() - i, a = W7(u.byteLength);
      ot(`[sampler] load ${s}... done! loaded ${a} in ${o}ms`, "loaded-sample", { url: e });
      const c = await t.decodeAudioData(u);
      return aa[e] = c, c;
    });
  }
  return iu[e];
};
function u3(e) {
  const t = Me(), n = t.createBuffer(e.numberOfChannels, e.length, t.sampleRate);
  for (let r = 0; r < e.numberOfChannels; r++)
    n.copyToChannel(e.getChannelData(r).slice().reverse(), r, r);
  return n;
}
const O7 = (e) => aa[e];
function o3(e) {
  if (e.startsWith("bubo:")) {
    const [t, n] = e.split(":");
    e = `github:Bubobubobubobubo/dough-${n}`;
  }
  return e;
}
function a3(e, t = "") {
  if (!e.startsWith("github:"))
    throw new Error('expected "github:" at the start of pseudoUrl');
  let n = e.slice(7);
  n = n.endsWith("/") ? n.slice(0, -1) : n;
  let r = n.split("/"), s = r[0], i = r.length >= 2 ? r[1] : "samples", u = r.length >= 3 ? r[2] : "main", o = r.slice(3);
  return o.push(t || ""), o = o.join("/"), `https://raw.githubusercontent.com/${s}/${i}/${u}/${o}`;
}
const c3 = (e, t, n = e._base || "") => Object.entries(e).forEach(([r, s]) => {
  if (typeof s == "string" && (s = [s]), typeof s != "object")
    throw new Error("wrong sample map format for " + r);
  n = s._base || n, n = o3(n), n.startsWith("github:") && (n = a3(n, ""));
  const i = (u) => n + u;
  Array.isArray(s) ? s = s.map(i) : s = Object.fromEntries(
    Object.entries(s).map(([u, o]) => [u, (typeof o == "string" ? [o] : o).map(i)])
  ), t(r, s);
});
let l3 = {};
function j7(e, t) {
  l3[e] = t;
}
function K7(e) {
  const t = Object.entries(l3).find(([n]) => e.startsWith(n));
  if (t)
    return t[1];
}
async function h3(e) {
  const t = K7(e);
  if (t)
    return t(e);
  if (e = o3(e), e.startsWith("github:") && (e = a3(e, "strudel.json")), e.startsWith("local:") && (e = "http://localhost:5432"), e.startsWith("shabda:")) {
    let [s, i] = e.split("shabda:");
    e = `https://shabda.ndre.gr/${i}.json?strudel=1`;
  }
  if (e.startsWith("shabda/speech")) {
    let [s, i] = e.split("shabda/speech");
    i = i.startsWith("/") ? i.substring(1) : i;
    let [u, o] = i.split(":"), a = "f", c = "en-GB";
    u && ([c, a] = u.split("/")), e = `https://shabda.ndre.gr/speech/${o}.json?gender=${a}&language=${c}&strudel=1'`;
  }
  if (typeof fetch != "function")
    return;
  const n = O2(e);
  if (typeof fetch > "u")
    return;
  const r = await fetch(e).then((s) => s.json()).catch((s) => {
    throw console.error(s), new Error(`error loading "${e}"`);
  });
  return [r, r._base || n];
}
const f3 = async (e, t = e._base || "", n = {}) => {
  if (typeof e == "string") {
    const [i, u] = await h3(e);
    return f3(i, t || u, n);
  }
  const { prebake: r, tag: s } = n;
  c3(
    e,
    (i, u) => {
      d3(i, u, { baseUrl: t, prebake: r, tag: s });
    },
    t
  );
}, xc = [], Ur = [];
async function p3(e, t, n, r, s) {
  let {
    s: i,
    nudge: u = 0,
    // TODO: is this in seconds?
    cut: o,
    scut: a,
    loop: c,
    clip: l = void 0,
    // if set, samples will be cut off when the hap ends
    n: p = 0,
    speed: d = 1,
    // sample playback speed
    duration: g
  } = t;
  if (d === 0)
    return;
  const M = Me();
  let [v, P, V, _] = Nt([t.attack, t.decay, t.sustain, t.release]);
  const { bufferSource: N, sliceDuration: E, offset: x } = await ca(t, r, s);
  if (!N) {
    ot(`[sampler] could not load "${i}:${p}"`, "error");
    return;
  }
  if (M.currentTime > e) {
    ot(`[sampler] loading sound "${i}:${p}" took too long`, "highlight"), Fe(N);
    return;
  }
  const B = Sr(N.detune, t, e), k = e + u;
  N.start(k, x);
  const T = M.createGain(), j = N.connect(T);
  l == null && c == null && t.release == null && (g = E);
  let Z = e + g;
  Lt(j.gain, v, P, V, _, 0, 1, e, Z, "linear"), wr(N.detune, t, e, Z);
  const q = M.createGain();
  j.connect(q), sn(N, function() {
    Fe(N), B?.stop(), Fe(j), Fe(q), n();
  });
  let X = Z + _ + 0.01;
  N.stop(X);
  const z = (ie) => {
    N.stop(ie);
  }, J = { node: q, nodes: { source: [N], ...B?.nodes }, stop: z };
  if (o !== void 0) {
    const ie = xc[o];
    ie && (ie.node.gain.setValueAtTime(1, k), ie.node.gain.linearRampToValueAtTime(0, k + 0.01)), xc[o] = J;
  }
  if (a !== void 0) {
    Ur[a] === void 0 && (Ur[a] = { t: e, handles: [] });
    const ie = Ur[a];
    if (ie.t !== e) {
      for (const te of ie.handles)
        te.node.gain.setValueAtTime(1, k), te.node.gain.linearRampToValueAtTime(0, k + 0.01);
      Ur[a] = { t: e, handles: [] };
    }
    Ur[a].handles.push(J);
  }
  return J;
}
function H7(e, t, n) {
  Ot(e, (r, s, i) => p3(r, s, i, t), {
    type: "sample",
    samples: t,
    ...n
  });
}
function d3(e, t, n) {
  e.startsWith("wt_") ? la(e, t, n) : H7(e, t, n);
}
const Cr = (e, t) => e !== void 0 && e !== t, qu = (e) => new GainNode(e, { gain: 1, channelCount: 2, channelCountMode: "explicit" });
class Y7 {
  reverbNode;
  delayNode;
  output;
  summingNode;
  djfNode;
  audioContext;
  constructor(t) {
    this.audioContext = t, this.output = qu(t), this.summingNode = qu(t), this.summingNode.connect(this.output);
  }
  disconnect() {
    this.output.disconnect(), this.summingNode.disconnect(), this.delayNode?.disconnect(), this.reverbNode?.disconnect();
  }
  getDjf(t, n = 0) {
    return this.djfNode == null && (this.djfNode = _t(this.audioContext, "djf-processor", { value: t }), this.summingNode.disconnect(), this.summingNode.connect(this.djfNode), this.djfNode.connect(this.output)), this.djfNode.parameters.get("value").setValueAtTime(t, n), this.djfNode;
  }
  getDelay(t = 0, n = 0.5, r) {
    return n = pn(n, 0, 0.98), this.delayNode == null && (this.delayNode = this.audioContext.createFeedbackDelay(1, t, n), this.delayNode.connect(this.summingNode), this.delayNode.start?.(r)), this.delayNode.delayTime.value !== t && this.delayNode.delayTime.setValueAtTime(t, r), this.delayNode.feedback.value !== n && this.delayNode.feedback.setValueAtTime(n, r), this.delayNode;
  }
  getReverb(t, n, r, s, i, u, o) {
    return this.reverbNode == null && (this.reverbNode = this.audioContext.createReverb(t, n, r, s, i, u, o), this.reverbNode.connect(this.summingNode)), (Cr(t, this.reverbNode.duration) || Cr(n, this.reverbNode.fade) || Cr(r, this.reverbNode.lp) || Cr(s, this.reverbNode.dim) || Cr(u, this.reverbNode.irspeed) || Cr(o, this.reverbNode.irbegin) || this.reverbNode.ir !== i) && this.reverbNode.generate(t, n, r, s, i, u, o), this.reverbNode;
  }
  sendReverb(t, n) {
    return As(t, this.reverbNode, n);
  }
  sendDelay(t, n) {
    return As(t, this.delayNode, n);
  }
  duck(t, n = 0, r = 0.1, s = 1) {
    const i = n, u = Math.max(r, 2e-3), o = this.output.gain;
    fn(
      this.audioContext,
      () => {
        const a = this.audioContext.currentTime, c = o.value;
        o.cancelScheduledValues(a), o.setValueAtTime(c, a);
        const l = Math.max(t, a), p = pn(1 - Math.sqrt(s), 0.01, c);
        o.exponentialRampToValueAtTime(p, l + i), o.exponentialRampToValueAtTime(1, l + i + u);
      },
      0,
      t - 0.01
    );
  }
  connectToOutput(t) {
    t.connect(this.summingNode);
  }
}
class q7 {
  channelMerger;
  destinationGain;
  constructor(t) {
    this.audioContext = t, this.initializeAudio();
  }
  initializeAudio() {
    const t = this.audioContext, n = t.destination.maxChannelCount;
    this.audioContext.destination.channelCount = n, this.channelMerger = new ChannelMergerNode(t, { numberOfInputs: t.destination.channelCount }), this.destinationGain = new GainNode(t), this.channelMerger.connect(this.destinationGain), this.destinationGain.connect(t.destination);
  }
  reset() {
    this.disconnect(), this.initializeAudio();
  }
  disconnect() {
    this.channelMerger.disconnect(), this.destinationGain.disconnect(), this.destinationGain = null, this.channelMerger = null;
  }
  connectToDestination = (t, n = [0, 1]) => {
    const r = new StereoPannerNode(this.audioContext);
    t.connect(r);
    const s = new ChannelSplitterNode(this.audioContext, {
      numberOfOutputs: r.channelCount
    });
    r.connect(s), n.forEach((i, u) => {
      s.connect(this.channelMerger, u % r.channelCount, i % this.audioContext.destination.channelCount);
    });
  };
}
class m3 {
  audioContext;
  output;
  nodes = {};
  buses = {};
  constructor(t) {
    this.audioContext = t, this.output = new q7(t);
  }
  reset() {
    Object.values(this.nodes).forEach((t) => {
      t.disconnect();
    }), Object.values(this.buses).forEach((t) => {
      t.disconnect();
    }), this.nodes = {}, this.buses = {}, this.output.reset();
  }
  duck(t, n, r = 0, s = 0.1, i = 1) {
    const u = [t].flat(), o = [r].flat(), a = [s].flat(), c = [i].flat();
    u.forEach((l, p) => {
      const d = this.nodes[l];
      if (d == null) {
        Ms(new Error(`duck target orbit ${l} does not exist`), "superdough");
        return;
      }
      const g = o[p] ?? o[0], M = Math.max(a[p] ?? a[0], 2e-3), v = c[p] ?? c[0];
      d.duck(n, g, M, v);
    });
  }
  getOrbit(t, n) {
    return this.nodes[t] == null && (this.nodes[t] = new Y7(this.audioContext), this.output.connectToDestination(this.nodes[t].output, n)), this.nodes[t];
  }
  getBus(t) {
    return this.buses[t] == null && (this.buses[t] = qu(this.audioContext)), this.buses[t];
  }
}
const Uu = Object.freeze({
  NONE: 0,
  ASYM: 1,
  MIRROR: 2,
  BENDP: 3,
  BENDM: 4,
  BENDMP: 5,
  SYNC: 6,
  QUANT: 7,
  FOLD: 8,
  PWM: 9,
  ORBIT: 10,
  SPIN: 11,
  CHAOS: 12,
  PRIMES: 13,
  BINARY: 14,
  BROWNIAN: 15,
  RECIPROCAL: 16,
  WORMHOLE: 17,
  LOGISTIC: 18,
  SIGMOID: 19,
  FRACTAL: 20,
  FLIP: 21
}), $u = /* @__PURE__ */ new Set();
function g3() {
  $u.clear();
}
async function U7(e, t, n = 2048) {
  const r = `${e},${n}`;
  if (!$u.has(r)) {
    const i = (await ex(e, t)).getChannelData(0), u = i.length, o = Math.max(1, Math.floor(u / n)), a = new Array(o);
    for (let c = 0; c < o; c++) {
      const l = c * n;
      a[c] = i.subarray(l, l + n);
    }
    return $u.add(r), { frames: a, frameLen: n, numFrames: o, key: r };
  }
  return { frameLen: n, key: r };
}
function $7(e, t) {
  var n = 1024;
  if (e < n) return e + " B";
  var r = ["KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"], s = -1;
  do
    e /= n, ++s;
  while (e >= n);
  return e.toFixed(1) + " " + r[s];
}
function J7(e) {
  const t = new DataView(e);
  let n = 12;
  for (; n + 8 <= t.byteLength; ) {
    const r = String.fromCharCode(t.getUint8(n), t.getUint8(n + 1), t.getUint8(n + 2), t.getUint8(n + 3)), s = t.getUint32(n + 4, !0);
    if (r === "fmt ")
      return t.getUint32(n + 12, !0);
    n += 8 + s + (s & 1);
  }
  return null;
}
async function Q7(e) {
  const t = J7(e) || 44100;
  return await new OfflineAudioContext(1, 1, t).decodeAudioData(e);
}
const uu = {}, ex = (e, t) => {
  if (e = e.replace("#", "%23"), !uu[e]) {
    ot(`[wavetable] load table ${t}..`, "load-table", { url: e });
    const n = Date.now();
    uu[e] = fetch(e).then((r) => r.arrayBuffer()).then(async (r) => {
      const s = Date.now() - n, i = $7(r.byteLength);
      return ot(`[wavetable] load table ${t}... done! loaded ${i} in ${s}ms`, "loaded-table", { url: e }), await Q7(r);
    });
  }
  return uu[e];
};
function y3(e, t = "") {
  if (!e.startsWith("github:"))
    throw new Error('expected "github:" at the start of pseudoUrl');
  let [n, r] = e.split("github:");
  return r = r.endsWith("/") ? r.slice(0, -1) : r, r.split("/").length === 2 && (r += "/main"), `https://raw.githubusercontent.com/${r}/${t}`;
}
const Ec = (e, t, n, r = {}) => (t = e._base || t, Object.entries(e).forEach(([s, i]) => {
  if (s === "_base") return !1;
  if (typeof i == "string" && (i = [i]), typeof i != "object")
    throw new Error("wrong json format for " + s);
  let u = t;
  u.startsWith("github:") && (u = y3(u, "")), i = i.map((o) => u + o).filter((o) => o.toLowerCase().endsWith(".wav") ? !0 : (ot(`[wavetable] skipping ${o} -- wavetables must be ".wav" format`), !1)), i.length && la(s, i, { baseUrl: t, frameLen: n });
}));
function la(e, t, n) {
  Ot(
    e,
    (r, s, i, u) => b3(r, s, i, t, u, n?.frameLen ?? 2048),
    {
      type: "wavetable",
      tables: t,
      ...n
    }
  );
}
const tx = async (e, t, n, r = {}) => {
  if (n !== void 0) return Ec(n, e, t);
  e.startsWith("github:") && (e = y3(e, "strudel.json")), e.startsWith("local:") && (e = "http://localhost:5432");
  const s = O2(e);
  if (typeof fetch == "function" && !(typeof fetch > "u"))
    return fetch(e).then((i) => i.json()).then((i) => Ec(i, s, t, r)).catch((i) => {
      throw console.error(i), new Error(`error loading "${e}"`);
    });
};
async function b3(e, t, n, r, s, i) {
  const { s: u, n: o = 0, duration: a, clip: c } = t, l = Me(), [p, d, g, M] = Nt([t.attack, t.decay, t.sustain, t.release]);
  let { warpmode: v } = t;
  typeof v == "string" && (v = Uu[v.toUpperCase()] ?? Uu.NONE);
  const P = zn(t), { url: V, label: _ } = z2(t, r), N = await U7(V, _, i);
  let E = e + a;
  c !== void 0 && (E = Math.min(e + c * a, E));
  const x = E + M, B = x + 0.01, k = {
    begin: e,
    end: B,
    frequency: P,
    freqspread: t.detune,
    position: t.wt,
    warp: t.warp,
    warpMode: v,
    voices: Math.max(t.unison ?? 1, 1),
    panspread: t.spread,
    phaserand: t.wtphaserand ?? t.unison > 1 ? 1 : 0
  }, j = ws("wavetable", () => new AudioWorkletNode(l, "wavetable-oscillator-processor", { outputChannelCount: [2] }));
  if (Object.entries(k).forEach(([it, re]) => {
    const Re = j.parameters.get(it), De = re !== void 0 ? re : Re.defaultValue;
    Re.value = De;
  }), j.port.postMessage({ type: "initialize", payload: N }), l.currentTime > e) {
    ot(`[wavetable] still loading sound "${u}:${o}"`, "highlight");
    return;
  }
  const Z = [t.wtattack, t.wtdecay, t.wtsustain, t.wtrelease], q = [t.warpattack, t.warpdecay, t.warpsustain, t.warprelease], X = j.parameters, z = X.get("position"), J = X.get("warp");
  let ie = t.wtrate;
  t.wtsync != null && (ie = s * t.wtsync);
  const te = Yu(
    l,
    z,
    e,
    x,
    {
      offset: t.wt,
      amount: t.wtenv,
      defaultAmount: 0.5,
      shape: "linear",
      values: Z,
      holdEnd: E,
      defaultValues: [0, 0.5, 0, 0.1]
    },
    {
      frequency: ie,
      depth: t.wtdepth,
      defaultDepth: 0.5,
      shape: t.wtshape,
      skew: t.wtskew,
      dcoffset: t.wtdc ?? 0
    }
  );
  let ce = t.warprate;
  t.warpsync != null && (ce = ce = s * t.warpsync);
  const ue = Yu(
    l,
    J,
    e,
    x,
    {
      offset: t.warp,
      amount: t.warpenv,
      defaultAmount: 0.5,
      shape: "linear",
      values: q,
      holdEnd: E,
      defaultValues: [0, 0.5, 0, 0.1]
    },
    {
      frequency: ce,
      depth: t.warpdepth,
      defaultDepth: 0.5,
      shape: t.warpshape,
      skew: t.warpskew,
      dcoffset: t.warpdc ?? 0
    }
  ), Ge = Sr(j.parameters.get("detune"), t, e), rt = vs(j.parameters.get("frequency"), t, e), ft = l.createGain(), Y = j.connect(ft);
  Lt(Y.gain, p, d, g, M, 0, 0.3, e, E, "linear"), wr(j.parameters.get("detune"), t, e, E);
  const ne = {
    node: Y,
    nodes: {
      source: [j],
      wt_lfo: [te],
      warp_lfo: [ue],
      ...rt?.nodes,
      ...Ge?.nodes
    }
  }, xe = fn(
    l,
    () => {
      ta(j), Ge?.stop(), rt?.stop(), Fe(te), Fe(ue), n();
    },
    e,
    B
  );
  return ne.stop = (it) => {
    xe.stop(it);
  }, ne;
}
const ha = 128, Ju = "System Standard";
let fa = ha;
function M3(e) {
  fa = parseInt(e) ?? ha;
}
let pa = !1;
function A3(e) {
  pa = e == !0;
}
const Yt = L7();
function Ot(e, t, n = {}) {
  e = e.toLowerCase().replace(/\s+/g, "_"), Yt.setKey(e, { onTrigger: t, data: n });
}
const Qu = {};
function nx(e, t) {
  Qu[e] = t;
}
let v3 = (e) => e;
function hn(e) {
  return v3(e);
}
function rx(e) {
  v3 = e;
}
function eo(e) {
  for (const n in e)
    e[n.toLowerCase()] = e[n];
  const t = Yt.get();
  for (const n in t) {
    const [r, s] = n.split("_");
    if (!s) continue;
    const i = e[r];
    if (i) {
      if (typeof i == "string")
        t[`${i}_${s}`.toLowerCase()] = t[n];
      else if (Array.isArray(i))
        for (const u of i)
          t[`${u}_${s}`.toLowerCase()] = t[n];
    }
  }
  Yt.set({ ...t });
}
async function sx(e) {
  const n = await (await fetch(e)).json();
  eo(n);
}
async function ix(...e) {
  switch (e.length) {
    case 1:
      return typeof e[0] == "string" ? sx(e[0]) : eo(e[0]);
    case 2:
      return eo({ [e[0]]: e[1] });
    default:
      throw new Error("aliasMap expects 1 or 2 arguments, received " + e.length);
  }
}
function ux(e, t) {
  if (nr(e) == null) {
    ot("soundAlias: original sound not found");
    return;
  }
  Yt.setKey(t, nr(e));
}
function nr(e) {
  return typeof e != "string" ? (console.warn(`getSound: expected string got "${e}". fall back to triangle`), Yt.get().triangle) : Yt.get()[e.toLowerCase()];
}
const C3 = async () => {
  await navigator.mediaDevices.getUserMedia({ audio: !0 });
  let e = await navigator.mediaDevices.enumerateDevices();
  e = e.filter((n) => n.kind === "audiooutput" && n.deviceId !== "default");
  const t = /* @__PURE__ */ new Map();
  return t.set(Ju, ""), e.forEach((n) => {
    t.set(n.label, n.deviceId);
  }), t;
};
let Ss = {
  s: "triangle",
  gain: 0.8,
  postgain: 1,
  density: ".03",
  channels: [1, 2],
  phaserdepth: 0.75,
  shapevol: 1,
  distortvol: 1,
  distorttype: 0,
  delay: 0,
  busgain: 1,
  byteBeatExpression: "0",
  delayfeedback: 0.5,
  delaysync: 3 / 16,
  orbit: 1,
  i: 1,
  velocity: 1,
  fft: 8,
  tremolodepth: 1,
  tremolophase: 0,
  release: 0.01
};
const ox = Object.freeze({ ...Ss });
function ax(e, t) {
  Ss[e] = t;
}
function cx() {
  Ss = { ...ox };
}
let da = new Map(Object.entries(Ss));
function ma(e, t) {
  da.set(e, t);
}
function st(e) {
  return da.get(e);
}
function lx(e) {
  Object.keys(e).forEach((t) => {
    ma(t, e[t]);
  });
}
function P3() {
  da = new Map(Object.entries(Ss));
}
function hx(e) {
  P3(), e === "1.0" && ma("fanchor", 0.5);
}
const fx = () => Yt.set({});
let D3 = [];
function px(e) {
  D3.push(e);
}
let Ys;
function F3() {
  if (!Ys) {
    const e = Me(), t = D3.concat([V7]);
    Ys = Promise.all(t.map((n) => e.audioWorklet.addModule(n))).then(
      () => Ys = void 0
    );
  }
  return Ys;
}
async function ga(e = {}) {
  const {
    disableWorklets: t = !1,
    maxPolyphony: n,
    audioDeviceName: r = Ju,
    multiChannelOrbits: s = !1
  } = e;
  if (M3(n), A3(s), g3(), typeof window > "u")
    return;
  const i = Me();
  if (r != null && r != Ju)
    try {
      const o = (await C3()).get(r), a = (o ?? "").length > 0;
      i.sinkId !== o && a && await i.setSinkId(o), ot(
        `[superdough] Audio Device set to ${r}, it might take a few seconds before audio plays on all output channels`
      );
    } catch {
      ot("[superdough] failed to set audio interface", "warning");
    }
  if (!i instanceof OfflineAudioContext && await i.resume(), t) {
    ot("[superdough]: AudioWorklets disabled with disableWorklets");
    return;
  }
  try {
    await F3(), ot("[superdough] AudioWorklets loaded");
  } catch (u) {
    console.warn("could not load AudioWorklet effects", u);
  }
  ot("[superdough] ready");
}
let ou;
async function x3(e) {
  return ou || (ou = new Promise((t) => {
    document.addEventListener("mousedown", async function n() {
      document.removeEventListener("mousedown", n), await ga(e), t();
    });
  })), ou;
}
let sr;
function Fi() {
  return sr == null && (sr = new m3(Me())), sr;
}
function to(e) {
  return sr = e, sr;
}
function dx(e, t) {
  Fi().output.connectToDestination(e, t);
}
function mx(e, t, n = 1, r = 0.5, s = 1e3, i = 2e3) {
  const u = Me(), o = Lr(u, { frequency: n, depth: i * 2, begin: e, end: t }), a = 1;
  let c = 282;
  const l = [];
  for (let p = 0; p < a; p++) {
    const d = ws("filter", () => u.createBiquadFilter());
    d.type = "notch", d.gain.value = 1, d.frequency.value = s + c, d.Q.value = 2 - Math.min(Math.max(r * 2, 0), 1.9), o.connect(d.detune), c += 282, l.push(d);
  }
  return { filterChain: l, lfo: o };
}
function gx(e) {
  e = e ?? 0;
  const t = ["12db", "ladder", "24db"];
  return typeof e == "number" ? t[Math.floor(W2(e, t.length))] : e;
}
let Ct = {}, ir = {};
function E3(e, t = 1024, n = 0.5) {
  if (!Ct[e] || Ct[e].context != Me()) {
    const r = Me().createAnalyser();
    r.fftSize = t, r.smoothingTimeConstant = n, Ct[e] = r, ir[e] = new Float32Array(Ct[e].frequencyBinCount);
  }
  return Ct[e].fftSize !== t && (Ct[e].fftSize = t, ir[e] = new Float32Array(Ct[e].frequencyBinCount)), Ct[e];
}
function xi(e = "time", t = 1) {
  const n = {
    time: () => Ct[t]?.getFloatTimeDomainData(ir[t]),
    frequency: () => Ct[t]?.getFloatFrequencyData(ir[t])
  }[e];
  if (!n)
    throw new Error(`getAnalyzerData: ${e} not supported. use one of ${Object.keys(n).join(", ")}`);
  return n(), ir[t];
}
function w3() {
  sr?.reset(), Ct = {}, ir = {};
}
let $r = /* @__PURE__ */ new Map();
function wc(e) {
  return (Array.isArray(e) ? e : [e]).map((t) => t - 1);
}
class yx {
  constructor() {
    this.audioNodes = [], this.tails = [];
  }
  connect(...t) {
    return t.forEach((n) => {
      this.tails.forEach((r) => {
        r.connect(n);
      });
    }), this.tails = t, this.audioNodes.push(...t), this;
  }
  connectOne(t, n) {
    return this.tails[t].connect(n), this.tails[t] = n, this.audioNodes.push(n), this;
  }
  releaseNodes() {
    this.audioNodes.forEach((t) => r7(t) ? ta(t) : Fe(t)), this.audioNodes = [], this.tails = [];
  }
}
const ya = async (e, t, n, r = 0.5, s = 0.5) => {
  const i = { main: {} }, u = Me(), o = Fi();
  let { stretch: a } = e;
  if (a != null && (t = t - 0.04), typeof e != "object")
    throw new Error(
      `expected hap.value to be an object, but got "${e}". Hint: append .note() or .s() to the end`,
      "error"
    );
  if (e.duration = n, t < u.currentTime) {
    console.warn(
      `[superdough]: cannot schedule sounds in the past (target: ${t.toFixed(2)}, now: ${u.currentTime.toFixed(2)})`
    );
    return;
  }
  let {
    s: c = st("s"),
    bank: l,
    source: p,
    postgain: d = st("postgain"),
    duckorbit: g,
    duckonset: M,
    duckattack: v,
    duckdepth: P,
    djf: V,
    release: _ = st("release"),
    dry: N,
    delay: E = st("delay"),
    delayfeedback: x = st("delayfeedback"),
    delaysync: B = st("delaysync"),
    delaytime: k,
    orbit: T = st("orbit"),
    bus: j,
    busgain: Z = st("busgain"),
    room: q,
    roomfade: X,
    roomlp: z,
    roomdim: J,
    roomsize: ie,
    ir: te,
    irspeed: ce,
    irbegin: ue,
    i: Ge = st("i"),
    analyze: rt,
    // analyser wet
    fft: ft = st("fft"),
    // fftSize 0 - 10
    FX: Y = [],
    FXrelease: ne
  } = e;
  k = k ?? vc(B, r);
  const xe = wc(
    pa && T > 0 ? [T * 2 - 1, T * 2] : st("channels")
  ), it = e.channels != null ? wc(e.channels) : xe, re = o.getOrbit(T, it);
  g != null && o.duck(g, t, M, v, P), d = hn(d), E = hn(E), Z = hn(Z);
  const Re = t + n, De = Math.max(_, ne ?? 0), Te = Re + De, at = Math.round(Math.random() * 1e6);
  for (let se = 0; se <= $r.size - fa; se++) {
    const U = $r.entries().next(), ze = U.value[1].deref(), pe = U.value[0], Ze = t + 0.25;
    ze?.node?.gain?.linearRampToValueAtTime(0, Ze), ze?.stop?.(Ze), $r.delete(pe);
  }
  if (["-", "~", "_"].includes(c))
    return;
  l && c && (c = `${l}_${c}`, e.s = c);
  const fe = new yx();
  let Ne;
  if (p)
    Ne = p(t, e, n, r), i.main.source = [Ne];
  else if (nr(c)) {
    const { onTrigger: se } = nr(c), ze = await se(t, e, () => fn(
      u,
      () => {
        fe.releaseNodes(), $r.delete(at);
      },
      0,
      Te
    ), r);
    ze && (Ne = ze.node, $r.set(at, new WeakRef(ze)), i.main = { ...i.main, ...ze.nodes });
  } else
    throw new Error(`sound ${c} not found! Is it loaded?`);
  if (!Ne)
    return;
  if (u.currentTime > t) {
    ot("[webaudio] skip hap: still loading", u.currentTime - t);
    return;
  }
  fe.connect(Ne), Y = [...Y, e];
  for (let [se, U] of Object.entries(Y)) {
    const ze = se == Y.length - 1 ? "main" : se;
    i[ze] ??= {};
    const pe = i[ze];
    let {
      gain: Ze = st("gain"),
      velocity: bt = st("velocity"),
      shapevol: cn = st("shapevol"),
      distorttype: Ln = st("distorttype"),
      distortvol: ln = st("distortvol"),
      tremolodepth: Ft = st("tremolodepth"),
      phaserdepth: vn = st("phaserdepth"),
      delay: Ee = st("delay"),
      delayfeedback: He = st("delayfeedback"),
      delaysync: ge = st("delaysync"),
      delaytime: $e,
      i: Ke = st("i")
    } = U;
    Ze = hn(wn(Ze, 1)), cn = hn(cn), ln = hn(ln), bt = hn(bt), Ft = hn(Ft), Ze *= bt, $e = $e ?? vc(ge, r);
    for (let de in Qu) {
      const be = Qu[de];
      if (U[de] !== void 0) {
        const Ye = be({
          audioContext: u,
          fx: U,
          chainID: at,
          value: e,
          start: t,
          gateEnd: Re,
          releaseEnd: Te
        });
        Ye && fe.connect(Ye);
      }
    }
    if (U.stretch !== void 0) {
      const de = _t(u, "phase-vocoder-processor", { pitchFactor: U.stretch });
      fe.connect(de), pe.stretch = [de];
    }
    if (U.transient !== void 0) {
      const de = _t(
        u,
        "transient-processor",
        {},
        {
          processorOptions: {
            attack: U.transient,
            sustain: U.transsustain,
            begin: t,
            end: Te
          }
        }
      );
      fe.connect(de), pe.transient = de;
    }
    const er = je(Ze);
    pe.gain = [er], fe.connect(er);
    const Nn = gx(U.ftype ?? e.ftype), pt = (de) => H2(u, t, Re, de, r, s);
    if (U.cutoff !== void 0) {
      const be = su(U, {
        frequency: "cutoff",
        q: "resonance",
        attack: "lpattack",
        decay: "lpdecay",
        sustain: "lpsustain",
        release: "lprelease",
        env: "lpenv",
        anchor: "fanchor",
        model: "ftype",
        drive: "drive",
        rate: "lprate",
        sync: "lpsync",
        depth: "lpdepth",
        depthfrequency: "lpdepthfrequency",
        shape: "lpshape",
        dcoffset: "lpdc",
        skew: "lpskew"
      });
      be.type = "lowpass", be.model = Nn;
      const { filter: Ye, lfo: Je } = pt(be);
      if (pe.lpf = [Ye], pe.lpf_lfo = [Je], fe.connect(Ye), Je && fe.audioNodes.push(Je), Nn === "24db") {
        const { filter: Be, lfo: Oe } = pt(be);
        pe.lpf.push(Be), pe.lpf_lfo.push(Oe), fe.connect(Be), Oe && fe.audioNodes.push(Oe);
      }
    }
    if (U.hcutoff !== void 0) {
      const be = su(U, {
        frequency: "hcutoff",
        q: "hresonance",
        attack: "hpattack",
        decay: "hpdecay",
        sustain: "hpsustain",
        release: "hprelease",
        env: "hpenv",
        anchor: "fanchor",
        model: "ftype",
        drive: "drive",
        rate: "hprate",
        sync: "hpsync",
        depth: "hpdepth",
        depthfrequency: "hpdepthfrequency",
        shape: "hpshape",
        dcoffset: "hpdc",
        skew: "hpskew"
      });
      be.type = "highpass";
      const { filter: Ye, lfo: Je } = pt(be);
      if (pe.hpf = [Ye], pe.hpf_lfo = [Je], Je && fe.audioNodes.push(Je), fe.connect(Ye), Nn === "24db") {
        const { filter: Be, lfo: Oe } = pt(be);
        pe.hpf.push(Be), pe.hpf_lfo.push(Oe), fe.connect(Be), Oe && fe.audioNodes.push(Oe);
      }
    }
    if (U.bandf !== void 0) {
      const be = su(U, {
        frequency: "bandf",
        q: "bandq",
        attack: "bpattack",
        decay: "bpdecay",
        sustain: "bpsustain",
        release: "bprelease",
        env: "bpenv",
        anchor: "fanchor",
        model: "ftype",
        drive: "drive",
        rate: "bprate",
        sync: "bpsync",
        depth: "bpdepth",
        depthfrequency: "bpdepthfrequency",
        shape: "bpshape",
        dcoffset: "bpdc",
        skew: "bpskew"
      });
      be.type = "bandpass";
      const { filter: Ye, lfo: Je } = pt(be);
      if (pe.bpf = [Ye], pe.bpf_lfo = [Je], fe.connect(Ye), Je && fe.audioNodes.push(Je), Nn === "24db") {
        const { filter: Be, lfo: Oe } = pt(be);
        pe.bpf.push(Be), pe.bpf_lfo.push(Oe), fe.connect(Be), Oe && fe.audioNodes.push(Oe);
      }
    }
    if (U.vowel !== void 0) {
      const de = u.createVowelFilter(U.vowel);
      pe.vowel = de.filters, fe.connect(de);
    }
    if (U.coarse !== void 0) {
      const de = _t(u, "coarse-processor", { coarse: U.coarse });
      pe.coarse = [de], fe.connect(de);
    }
    if (U.crush !== void 0) {
      const de = _t(u, "crush-processor", { crush: U.crush });
      pe.crush = [de], fe.connect(de);
    }
    if (U.shape !== void 0) {
      const de = _t(u, "shape-processor", { shape: U.shape, postgain: cn });
      pe.shape = [de], fe.connect(de);
    }
    if (U.distort !== void 0) {
      const de = J2(U.distort, ln, Ln);
      pe.distort = [de], fe.connect(de);
    }
    let In = U.tremolo;
    if (U.tremolosync != null && (In = r * U.tremolosync), In !== void 0) {
      const de = Math.max(1 - Ft, 0), be = new GainNode(u, { gain: de }), Ye = s / r, Je = Lr(u, {
        skew: U.tremoloskew ?? (U.tremoloshape != null ? 0.5 : 1),
        frequency: In,
        depth: Ft,
        time: Ye,
        dcoffset: 0,
        shape: U.tremoloshape,
        phaseoffset: U.tremolophase,
        min: 0,
        max: 1,
        curve: 1.5,
        begin: t,
        end: Te
      });
      pe.tremolo = [Je], pe.tremolo_gain = [be], Je.connect(be.gain), fe.audioNodes.push(Je), fe.connect(be);
    }
    if (U.compressor !== void 0) {
      const de = K2(
        u,
        U.compressor,
        U.compressorRatio,
        U.compressorKnee,
        U.compressorAttack,
        U.compressorRelease
      );
      pe.compressor = [de], fe.connect(de);
    }
    if (U.pan !== void 0) {
      const de = u.createStereoPanner();
      pe.pan = [de], de.pan.value = 2 * U.pan - 1, fe.connect(de);
    }
    if (U.phaserrate !== void 0 && vn > 0) {
      const { filterChain: de, lfo: be } = mx(
        t,
        Te,
        U.phaserrate,
        vn,
        U.phasercenter,
        U.phasersweep
      );
      pe.phaser = [...de], pe.phaser_lfo = [be], de.forEach((Ye) => fe.connect(Ye)), fe.audioNodes.push(be);
    }
    if (ze !== "main" && Ee > 0 && $e > 0 && He > 0) {
      const de = je(1);
      He = pn(He, 0, 0.98);
      const be = u.createFeedbackDelay(1, $e, He), Ye = je(Ee), Je = je(U.dry ?? 1), Be = new GainNode(u, { gain: 1, channelCount: 2, channelCountMode: "explicit" });
      fe.connect(de).connect(Je, be).connectOne(1, Ye).connect(Be), fe.audioNodes.push(be.feedbackGain, be.delayGain), pe.delay = [be], pe.delay_mix = [Ye];
    }
    if (ze !== "main" && U.room > 0) {
      let de;
      if (U.ir !== void 0) {
        let Jt, Tt = nr(U.ir);
        Array.isArray(Tt) ? Jt = Tt.data.samples[U.i % Tt.data.samples.length] : typeof Tt == "object" && (Jt = Object.values(Tt.data.samples).flat()[Ke % Object.values(Tt.data.samples).length]), de = await ai(Jt, u, U.ir, 0);
      }
      const be = je(1), Ye = u.createReverb(
        U.roomsize,
        U.roomfade,
        U.roomlp,
        U.roomdim,
        de,
        U.irspeed,
        U.irbegin
      ), Je = je(U.room), Be = je(U.dry ?? 1), Oe = new GainNode(u, { gain: 1, channelCount: 2, channelCountMode: "explicit" });
      fe.connect(be).connect(Be, Ye).connectOne(1, Je).connect(Oe), pe.room = [Ye], pe.room_mix = [Je];
    }
  }
  if (ne !== void 0 && ne > _) {
    const se = je(1);
    se.gain.setValueAtTime(1, Re + _), se.gain.linearRampToValueAtTime(0, Te), fe.connect(se);
  }
  const vt = new GainNode(u, { gain: d });
  if (i.main.post = [vt], fe.connect(vt), E > 0 && k > 0 && x > 0) {
    const se = re.getDelay(k, x, t);
    i.main.delay = [se];
    const U = re.sendDelay(vt, E);
    i.main.delay_mix = [U], fe.audioNodes.push(U);
  }
  if (q > 0) {
    let se;
    if (te !== void 0) {
      let pe, Ze = nr(te);
      Array.isArray(Ze) ? pe = Ze.data.samples[Ge % Ze.data.samples.length] : typeof Ze == "object" && (pe = Object.values(Ze.data.samples).flat()[Ge % Object.values(Ze.data.samples).length]), se = await ai(pe, u, te, 0);
    }
    const U = re.getReverb(ie, X, z, J, se, ce, ue);
    i.main.room = [U];
    const ze = re.sendReverb(vt, q);
    i.main.room_mix = [ze], fe.audioNodes.push(ze);
  }
  if (j != null) {
    const se = o.getBus(j), U = As(vt, se, Z);
    fe.audioNodes.push(U);
  }
  if (V != null) {
    const se = re.getDjf(V, t);
    i.main.djf = [se];
  }
  if (rt && !(u instanceof OfflineAudioContext)) {
    const se = E3(rt, 2 ** (ft + 5)), U = As(vt, se, 1);
    fe.audioNodes.push(U);
  }
  if (N != null) {
    N = hn(N);
    const se = new GainNode(u, { gain: N });
    fe.connect(se), re.connectToOutput(se);
  } else
    re.connectToOutput(vt);
  Y.forEach((se, U) => {
    const ze = U === Y.length - 1 ? "main" : U;
    if (se.lfo)
      for (const pe of se.lfo.__ids) {
        const Ze = se.lfo[pe];
        Ze.fxi ??= ze;
        const bt = e3(
          pe,
          {
            ...Ze,
            cps: r,
            cycle: s,
            begin: t,
            end: Te
          },
          i
        );
        bt && fe.audioNodes.push(bt);
      }
    if (se.env)
      for (const pe of se.env.__ids) {
        const Ze = se.env[pe];
        Ze.fxi ??= ze;
        const bt = t3(
          pe,
          {
            ...Ze,
            begin: t,
            end: Te
          },
          i
        );
        bt && fe.audioNodes.push(bt);
      }
    if (se.bmod)
      for (const pe of se.bmod.__ids) {
        const Ze = se.bmod[pe];
        Ze.fxi ??= ze;
        const { toCleanup: bt } = n3({ ...Ze, begin: t, end: Te }, i, sr);
        fe.audioNodes.push(...bt);
      }
  });
}, bx = ["triangle", "square", "sawtooth", "sine", "user", "one"], Mx = [
  ["tri", "triangle"],
  ["sqr", "square"],
  ["saw", "sawtooth"],
  ["sin", "sine"]
];
function Ax(e, t) {
  const n = e, r = new Float32Array(t);
  for (let s = 0; s < t; s++) {
    const i = s * 2 / t - 1;
    r[s] = Math.tanh(i * n);
  }
  return r;
}
function S3() {
  [...bx].forEach((e) => {
    Ot(
      e,
      (t, n, r) => {
        const [s, i, u, o] = Nt(
          [n.attack, n.decay, n.sustain, n.release],
          "linear",
          [1e-3, 0.05, 0.6, 0.01]
        ), a = je(0.3), c = _3(e, t, n, () => {
          Fe(a), r();
        }), { node: l, nodes: p, stop: d, triggerRelease: g } = c, { duration: M } = n, v = je(1), P = l.connect(a).connect(v), V = t + M;
        Lt(P.gain, s, i, u, o, 0, 1, t, V, "linear");
        const _ = V + o + 0.01;
        return g?.(_), d(_), {
          node: P,
          nodes: p,
          stop: (N) => {
            d(N);
          }
        };
      },
      { type: "synth", prebake: !0 }
    );
  }), Ot(
    "sbd",
    (e, t, n) => {
      const { duration: r, decay: s = 0.5, pdecay: i = 0.5, penv: u = 36, clip: o } = t, a = Me(), c = 0.02, l = 1.2, p = 0.025, d = 1, g = a.createOscillator();
      g.type = "triangle", g.frequency.value = zn(t, 29), g.detune.setValueAtTime(u * 100, 0), g.detune.setValueAtTime(u * 100, e), g.detune.exponentialRampToValueAtTime(1e-3, e + i);
      const M = je(1);
      M.gain.setValueAtTime(1, e + c), M.gain.exponentialRampToValueAtTime(1e-3, e + c + s), g.start(e);
      const v = Hu("brown", e, 2), P = je(1);
      P.gain.setValueAtTime(l, e), P.gain.exponentialRampToValueAtTime(1e-3, e + p);
      const V = new WaveShaperNode(a);
      V.curve = Ax(2, a.sampleRate);
      const _ = je(d);
      sn(g, () => {
        Fe(g), Fe(M), Fe(V), Fe(v.node), Fe(P), Fe(_), n();
      });
      const N = g.connect(V).connect(M).connect(_);
      v.node.connect(P).connect(_);
      let x = e + s + 0.01;
      return o != null && (x = Math.min(e + o * r, x)), _.gain.setValueAtTime(d, x - 0.01), _.gain.linearRampToValueAtTime(0, x), g.stop(x), v.stop(x), {
        node: N,
        nodes: { source: [g] },
        stop: (B) => {
          g.stop(B);
        }
      };
    },
    { type: "synth", prebake: !0 }
  ), Ot(
    "supersaw",
    (e, t, n) => {
      const r = Me();
      let { duration: s, n: i, unison: u = 5, spread: o = 0.6, detune: a } = t;
      a = a ?? i ?? 0.18;
      const c = zn(t), [l, p, d, g] = Nt(
        [t.attack, t.decay, t.sustain, t.release],
        "linear",
        [1e-3, 0.05, 0.6, 0.01]
      ), M = e + s, v = M + g + 0.01, P = pn(u, 1, 100);
      let V = P > 1 ? pn(o, 0, 1) : 0;
      const _ = {
        frequency: c,
        begin: e,
        end: v,
        freqspread: a,
        voices: P,
        panspread: V
      }, E = ws("supersaw", () => new AudioWorkletNode(r, "supersaw-oscillator", { outputChannelCount: [2] }));
      Object.entries(_).forEach(([Z, q]) => {
        const X = E.parameters.get(Z), z = q !== void 0 ? q : X.defaultValue;
        X.value = z;
      }), E.port.postMessage({ type: "initialize" });
      const x = 1 / Math.sqrt(P);
      wr(E.parameters.get("detune"), t, e, M);
      const B = Sr(E.parameters.get("detune"), t, e), k = vs(E.parameters.get("frequency"), t, e);
      let T = je(1);
      T = E.connect(T), Lt(T.gain, l, p, d, g, 0, 0.3 * x, e, M, "linear");
      let j = fn(
        r,
        () => {
          ta(E), n(), k?.stop(), B?.stop();
        },
        e,
        v
      );
      return {
        node: T,
        nodes: { source: [E], ...k?.nodes, ...B?.nodes },
        stop: (Z) => {
          j.stop(Z);
        }
      };
    },
    { prebake: !0, type: "synth" }
  ), Ot(
    "bytebeat",
    (e, t, n) => {
      const r = [
        "(t%255 >= t/255%255)*255",
        "(t*(t*8%60 <= 300)|(-t)*(t*4%512 < 256))+t/400",
        "t",
        "t*(t >> 10^t)",
        "t&128",
        "t&t>>8",
        "((t%255+t%128+t%64+t%32+t%16+t%127.8+t%64.8+t%32.8+t%16.8)/3)",
        "((t%64+t%63.8+t%64.15+t%64.35+t%63.5)/1.25)",
        "(t&(t>>7)-t)",
        "(sin(t*PI/128)*127+127)",
        "((t^t/2+t+64*(sin((t*PI/64)+(t*PI/32768))+64))%128*2)",
        "((t^t/2+t+64*(cos >> 0))%127.85*2)",
        "((t^t/2+t+64)%128*2)",
        "(((t * .25)^(t * .25)/100+(t * .25))%128)*2",
        "((t^t/2+t+64)%7 * 24)"
      ], { n: s = 0 } = t, i = zn(t), { byteBeatExpression: u = r[s % r.length], byteBeatStartTime: o } = t, a = Me();
      let { duration: c } = t;
      const [l, p, d, g] = Nt(
        [t.attack, t.decay, t.sustain, t.release],
        "linear",
        [1e-3, 0.05, 0.6, 0.01]
      ), M = e + c, v = M + g + 0.01;
      let P = _t(
        a,
        "byte-beat-processor",
        {
          frequency: i,
          begin: e,
          end: v
        },
        {
          outputChannelCount: [2]
        }
      );
      P.port.postMessage({ codeText: u, byteBeatStartTime: o, frequency: i });
      let V = je(1);
      V = P.connect(V), Lt(V.gain, l, p, d, g, 0, 1, e, M, "linear");
      let _ = fn(
        a,
        () => {
          Fe(P), n();
        },
        e,
        v
      );
      return {
        node: V,
        source: P,
        stop: (N) => {
          _.stop(N);
        }
      };
    },
    { prebake: !0, type: "synth" }
  ), Ot(
    "pulse",
    (e, t, n) => {
      const r = Me();
      let { pwrate: s, pwsweep: i } = t;
      i == null && (s != null ? i = 0.3 : i = 0), s == null && i != null && (s = 1);
      let { duration: u, pw: o = 0.5 } = t;
      const a = zn(t), [c, l, p, d] = Nt(
        [t.attack, t.decay, t.sustain, t.release],
        "linear",
        [1e-3, 0.05, 0.6, 0.01]
      ), g = e + u, M = g + d + 0.01;
      let v = _t(
        r,
        "pulse-oscillator",
        {
          frequency: a,
          begin: e,
          end: M,
          pulsewidth: o
        },
        {
          outputChannelCount: [2]
        }
      );
      wr(v.parameters.get("detune"), t, e, g);
      const P = Sr(v.parameters.get("detune"), t, e), V = vs(v.parameters.get("frequency"), t, e);
      let _ = je(1);
      _ = v.connect(_), Lt(_.gain, c, l, p, d, 0, 1, e, g, "linear");
      let N;
      i != 0 && (N = Lr(r, { frequency: s, depth: i, begin: e, end: M }), N.connect(v.parameters.get("pulsewidth")));
      let E = fn(
        r,
        () => {
          Fe(v), Fe(N), n(), V?.stop(), P?.stop();
        },
        e,
        M
      );
      return {
        node: _,
        nodes: { source: [v], pw_lfo: [N], ...V?.nodes, ...P?.nodes },
        stop: (x) => {
          E.stop(x);
        }
      };
    },
    { prebake: !0, type: "synth" }
  ), Ot(
    "bus",
    (e, t, n) => {
      const r = Me(), [s, i, u, o] = Nt(
        [t.attack, t.decay, t.sustain, t.release],
        "linear",
        [1e-3, 0.05, 1, 0.01]
      ), a = e + t.duration, c = a + o + 0.01, l = Fi().getBus(t.n ?? 0), p = l.connect(je(0));
      Lt(p.gain, s, i, u, o, 0, 1, e, a, "linear");
      const d = fn(
        r,
        () => {
          l.disconnect(p), n();
        },
        e,
        c
      );
      return {
        node: p,
        nodes: { source: [l] },
        stop: (g) => {
          d.stop(g);
        }
      };
    },
    { prebake: !0, type: "input" }
  ), Ot(
    "goabd",
    (e, t, n) => {
      const {
        duration: r,
        attack: s = 0,
        hold: i = 0.2,
        decay: u = 0.25,
        sustain: o = 0,
        release: a = 0,
        pdecay: c = 1,
        penv: l = 84,
        pcurve: p = 0.85,
        clip: d
      } = t, g = Me(), M = 0.5, v = 1, P = zn(t, 24), V = _t(g, "goabd-freq-env-processor", {
        begin: e,
        end: e + c,
        freq0: P * Math.pow(2, l / 12),
        freq1: P,
        pcurve: p
      }), _ = g.createOscillator();
      _.type = "sine", _.frequency.value = 0, V.connect(_.frequency);
      const N = je(M);
      let E = s + i + u;
      o > 0 && (E = Math.max(E, r) + a), s > 0 ? (N.gain.setValueAtTime(1e-4, e), N.gain.exponentialRampToValueAtTime(M, e + s)) : N.gain.setValueAtTime(M, e), i > 0 && N.gain.setValueAtTime(M, e + s + i), N.gain.exponentialRampToValueAtTime(Math.max(1e-4, o), e + E - a), N.gain.exponentialRampToValueAtTime(1e-4, e + E), _.start(e);
      const x = je(v);
      sn(_, () => {
        Fe(V), Fe(_), Fe(N), Fe(x), n();
      });
      const B = _.connect(N).connect(x);
      let k = E;
      d != null && (k = Math.min(d * r, k));
      const T = e + k;
      return x.gain.setValueAtTime(v, T - 0.01), x.gain.linearRampToValueAtTime(0, T), _.stop(T), {
        node: B,
        nodes: { source: [_] },
        stop: (j) => {
          _.stop(j);
        }
      };
    },
    { type: "synth", prebake: !0 }
  ), [...na].forEach((e) => {
    Ot(
      e,
      (t, n, r) => {
        const [s, i, u, o] = Nt(
          [n.attack, n.decay, n.sustain, n.release],
          "linear",
          [1e-3, 0.05, 0.6, 0.01]
        );
        let a, { density: c } = n;
        a = Hu(e, t, c);
        let { node: l, stop: p, triggerRelease: d } = a;
        const g = je(0.3), { duration: M } = n;
        sn(l, () => {
          Fe(l), Fe(g), r();
        });
        const v = je(1);
        let P = l.connect(g).connect(v);
        const V = t + M;
        Lt(P.gain, s, i, u, o, 0, 1, t, V, "linear");
        const _ = V + o + 0.01;
        return d?.(_), p(_), {
          node: P,
          nodes: { source: [l] },
          stop: (N) => {
            p(N);
          }
        };
      },
      { type: "synth", prebake: !0 }
    );
  }), Mx.forEach(([e, t]) => Yt.set({ ...Yt.get(), [e]: Yt.get()[t] }));
}
const Sc = 2 * Math.PI;
function B3(e, t, n) {
  e = typeof e == "object" ? e : new Float32Array(e).fill(1);
  const s = e.length, i = new Float32Array(s + 1), u = new Float32Array(s + 1), o = Me(), a = o.createOscillator(), c = {
    sawtooth: (p) => [0, -1 / p],
    square: (p) => [0, p % 2 === 0 ? 0 : 1 / p],
    triangle: (p) => [p % 2 === 0 ? 0 : 1 / (p * p), 0],
    user: (p) => [0, 1]
  };
  if (!c[n])
    throw new Error(`unknown wave type ${n}`);
  for (let p = 0; p < s; p++) {
    const d = e[p], [g, M] = c[n](p + 1), v = t?.[p] ?? 0;
    let P = g * d, V = M * d;
    if (v !== 0) {
      const _ = Math.cos(Sc * v), N = Math.sin(Sc * v), E = P, x = V;
      P = _ * E - N * x, V = N * E + _ * x;
    }
    i[p + 1] = P, u[p + 1] = V;
  }
  const l = o.createPeriodicWave(i, u);
  return a.setPeriodicWave(l), a;
}
function _3(e, t, n, r) {
  const { duration: s, noise: i = 0 } = n, u = n.partials ?? n.n;
  let o;
  if (e === "user" && !u && (ot(
    "[superdough] Synth 'user' was selected, but partials not specified. Defaulting to triangle. Use pat.partials to setup custom waveform"
  ), e = "triangle"), e = e === "user" && !u ? "triangle" : e, e === "one")
    return o = new ConstantSourceNode(Me(), { offset: 1 }), o.start(t), {
      node: o,
      nodes: { source: o },
      stop: (p) => o?.stop(p)
    };
  !u || u?.length === 0 || e === "sine" ? (o = Me().createOscillator(), o.type = e || "triangle") : o = B3(u, n.phases, e), o.frequency.value = zn(n);
  const a = Sr(o.detune, n, t);
  wr(o.detune, n, t, t + s);
  const c = vs(o.frequency, n, t);
  let l;
  return i && (l = c7(o, i, t)), sn(o, () => {
    l?.teardown(), Fe(o), Fe(l?.node), r();
  }), o.start(t), {
    node: l?.node || o,
    nodes: { source: [o], ...a?.nodes, ...c?.nodes },
    stop: (p) => {
      c.stop(p), a?.stop(p), l?.stop(p), o.stop(p);
    },
    triggerRelease: (p) => {
    }
  };
}
function vx(e = 1, t = 0.05, n = 220, r = 0, s = 0, i = 0.1, u = 0, o = 1, a = 0, c = 0, l = 0, p = 0, d = 0, g = 0, M = 0, v = 0, P = 0, V = 1, _ = 0, N = 0) {
  let E = Math.PI * 2, x = Me().sampleRate, B = (Ge) => Ge > 0 ? 1 : -1, k = a *= 500 * E / x / x, T = n *= (1 + t * 2 * Math.random() - t) * E / x, j = [], Z = 0, q = 0, X = 0, z = 1, J = 0, ie = 0, te = 0, ce, ue;
  for (r = r * x + 9, _ *= x, s *= x, i *= x, P *= x, c *= 500 * E / x ** 3, M *= E / x, l *= E / x, p *= x, d = d * x | 0, ue = r + _ + s + i + P | 0; X < ue; j[X++] = te)
    ++ie % (v * 100 | 0) || (te = u ? u > 1 ? u > 2 ? u > 3 ? Math.sin((Z % E) ** 3) : Math.max(Math.min(Math.tan(Z), 1), -1) : 1 - (2 * Z / E % 2 + 2) % 2 : 1 - 4 * Math.abs(Math.round(Z / E) - Z / E) : Math.sin(Z), te = (d ? 1 - N + N * Math.sin(E * X / d) : 1) * B(te) * Math.abs(te) ** o * // curve 0=square, 2=pointy
    e * 1 * // envelope
    (X < r ? X / r : X < r + _ ? 1 - (X - r) / _ * (1 - V) : X < r + _ + s ? V : X < ue - P ? (ue - X - P) / i * // release falloff
    V : 0), te = P ? te / 2 + (P > X ? 0 : (X < ue - P ? 1 : (ue - X) / P) * // release delay
    j[X - P | 0] / 2) : te), ce = (n += a += c) * // frequency
    Math.cos(M * q++), Z += ce - ce * g * (1 - (Math.sin(X) + 1) * 1e9 % 2), z && ++z > p && (n += l, T += l, z = 0), d && !(++J % d) && (n = T, a = k, z ||= 1);
  return j;
}
const k3 = (e, t) => {
  let {
    s: n,
    note: r = 36,
    freq: s,
    //
    zrand: i = 0,
    attack: u = 0,
    decay: o = 0,
    sustain: a = 0.8,
    release: c = 0.1,
    curve: l = 1,
    slide: p = 0,
    deltaSlide: d = 0,
    pitchJump: g = 0,
    pitchJumpTime: M = 0,
    lfo: v = 0,
    znoise: P = 0,
    zmod: V = 0,
    zcrush: _ = 0,
    zdelay: N = 0,
    tremolo: E = 0,
    duration: x = 0.2,
    zzfx: B
  } = e;
  const k = Math.max(x - u - o, 0);
  typeof r == "string" && (r = Di(r)), !s && typeof r == "number" && (s = X2(r)), n = n.replace("z_", "");
  const T = ["sine", "triangle", "sawtooth", "tan", "noise"].indexOf(n) || 0;
  l = n === "square" ? 0 : l;
  const Z = (
    /* ZZFX. */
    vx(...B || [
      0.25,
      // volume
      i,
      s,
      u,
      k,
      c,
      T,
      l,
      p,
      d,
      g,
      M,
      v,
      P,
      V,
      _,
      N,
      a,
      // sustain volume!
      o,
      E
    ])
  ), q = Me(), X = q.createBuffer(1, Z.length, q.sampleRate);
  X.getChannelData(0).set(Z);
  const z = Me().createBufferSource();
  return z.buffer = X, z.start(t), {
    node: z
  };
};
function Cx() {
  ["zzfx", "z_sine", "z_sawtooth", "z_triangle", "z_square", "z_tan", "z_noise"].forEach((e) => {
    Ot(
      e,
      (t, n, r) => {
        const { node: s } = k3({ s: e, ...n }, t);
        return sn(s, () => {
          Fe(s), r();
        }), {
          node: s,
          nodes: { source: [s] },
          stop: () => {
          }
        };
      },
      { type: "synth", prebake: !0 }
    );
  });
}
let Er;
async function V3(e, t) {
  const n = `dsp-worklet-${Date.now()}`, r = `${t}
let __q = []; // trigger queue
class MyProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.t = 0;
    this.stopped = false;
    this.port.onmessage = (e) => {
      if(e.data==='stop') {
        this.stopped = true;
      } else if(e.data?.dough) {
        __q.push(e.data)
      } else {
        msg?.(e.data)
      }
    };
  }
  process(inputs, outputs, parameters) {
    const output = outputs[0];
    if(__q.length) {
      for(let i=0;i<__q.length;++i) {
        const deadline = __q[i].time-currentTime;
        if(deadline<=0) {
          trigger(__q[i].dough)
          __q.splice(i,1)
        }
      }
    }
    for (let i = 0; i < output[0].length; i++) {
      const out = dsp(this.t / sampleRate);
      output.forEach((channel) => {
        channel[i] = out;
      });
      this.t++;
    }
  return !this.stopped;
  }
}
registerProcessor('${n}', MyProcessor);
`, i = `data:text/javascript;base64,${btoa(r)}`;
  await e.audioWorklet.addModule(i);
  const u = new AudioWorkletNode(e, n);
  return { node: u, stop: () => u.port.postMessage("stop") };
}
const T3 = () => {
  Er && (Er?.stop(), Er?.node?.disconnect());
};
typeof window < "u" && window.addEventListener("message", (e) => {
  e.data === "strudel-stop" ? T3() : e.data?.dough && Er?.node.port.postMessage(e.data);
});
const Px = async (e) => {
  const t = Me();
  T3(), Er = await V3(t, e), Er.node.connect(t.destination);
};
function L3(e, t, n) {
  const r = Me().currentTime;
  window.postMessage({ time: t, dough: e.value, currentTime: r, duration: e.duration, cps: n });
}
function Dx(e, t, n, r, s = Number.MAX_VALUE) {
  const i = e.queryArc(0, r, { _cps: t }).filter((c) => c.value.cps !== void 0).sort((c, l) => {
    const p = c.whole.begin.valueOf(), d = l.whole.begin.valueOf();
    return p === d ? c.value.cps - l.value.cps : p - d;
  }).map((c) => ({
    cycle: c.whole.begin.valueOf(),
    cps: c.value.cps
  }));
  i.splice(0, 0, { cycle: 0, cps: t }), i.push({ cycle: r + 1, cps: t });
  const u = [];
  for (var o = 0; o < i.length - 1; o++) {
    const c = i[o], l = i[o + 1];
    if (c.cycle !== l.cycle && !(l.cycle < n)) {
      var a;
      if (c.cycle <= n && n < l.cycle ? (a = { cycle: n, cps: c.cps }, u.push(a)) : n <= c.cycle && (a = { cycle: c.cycle, cps: c.cps }, u.push(a)), a !== void 0)
        for (; s < Math.min(l.cycle, r) - a.cycle; )
          a = { cycle: a.cycle + s, cps: a.cps }, u.push(a);
      r <= l.cycle && u.push({ cycle: r, cps: l.cps });
    }
  }
  return u;
}
function Fx(e, t) {
  console.assert(e.length >= 2, "checkpoints must contain at least two entries");
  var n = 0;
  for (let r = 0; r < e.length - 1; r++) {
    const s = e[r], u = e[r + 1].cycle - s.cycle;
    n += u / s.cps;
  }
  return n * t;
}
const { Pattern: xx, logger: On, repl: Ex } = V2;
G2(On);
const N3 = (e) => (e.ensureObjectValue(), e.value), I3 = (e, t, n) => {
  const r = e.duration / n;
  return ya(N3(e), t, r, n, e.whole?.begin.valueOf());
};
async function wx(e, t, n, r, s, i, u, o = void 0) {
  let a = Me();
  await a.close();
  const l = Dx(e, t, n, r, 1), p = Fx(l, s);
  return a = new OfflineAudioContext(2, p, s), bs(a), to(new m3(a)), await ga({
    maxPolyphony: i,
    multiChannelOrbits: u
  }), (a.suspend === void 0 ? Sx(a, e, l) : Bx(a, e, l)).then((d) => {
    const g = _x(d), M = new Blob([g], { type: "audio/wav" }), v = URL.createObjectURL(M), P = document.createElement("a");
    P.href = v, o = o ? `${o}.wav` : `${(/* @__PURE__ */ new Date()).toISOString()}.wav`, P.download = `${o}`, document.body.appendChild(P), P.click(), document.body.removeChild(P), URL.revokeObjectURL(v);
  }).finally(async () => {
    bs(null), to(null), w3();
  });
}
async function Sx(e, t, n) {
  On("[webaudio] preloading");
  for (var r = 0, s = 0; s < n.length - 1; s++) {
    const i = n[s], u = n[s + 1];
    r += await Z3(t, r, i, u);
  }
  return On("[webaudio] start rendering"), e.startRendering();
}
async function Bx(e, t, n) {
  let r;
  On("[webaudio] start rendering");
  for (var i = 0, u = 0, o = 0; o < n.length - 1; o++) {
    const c = n[o], l = n[o + 1];
    On(`[webaudio] preloading cycles ${c.cycle} - ${l.cycle}`), u += await Z3(t, u, c, l);
    const p = o === n.length - 2;
    if (i < u - 1 || p) {
      On(p ? `[webaudio] rendering seconds ${i} - ${u}` : `[webaudio] rendering seconds ${i} - ${u - 1}`);
      var a;
      p || (a = e.suspend(u - 1), i = u - 1), r === void 0 ? r = e.startRendering() : await e.resume(), a !== void 0 && await a;
    }
  }
  return On("[webaudio] finish rendering"), r;
}
async function Z3(e, t, n, r) {
  const s = e.queryArc(n.cycle, r.cycle, { _cps: n.cps }).filter((i) => i.hasOnset()).sort((i, u) => i.whole.begin.valueOf() - u.whole.begin.valueOf());
  for (const i of s)
    try {
      await ya(
        N3(i),
        (i.whole.begin.valueOf() - n.cycle) / n.cps + t,
        i.duration / n.cps,
        n.cps,
        (i.whole?.begin.valueOf() - n.cycle) / n.cps + t
      );
    } catch (u) {
      Ms(u, "webaudio");
    }
  return (r.cycle - n.cycle) / n.cps;
}
function G3(e = {}) {
  const t = e.audioContext ?? Me();
  return bs(t), e = {
    getTime: () => t.currentTime,
    onSchedule: I3,
    ...e
  }, Ex(e);
}
xx.prototype.rawdsp = function() {
  return this.onSchedule(L3, 1);
};
function _x(e, t) {
  t = t || {};
  var n = e.numberOfChannels, r = e.sampleRate, s = t.float32 ? 3 : 1, i = s === 3 ? 32 : 16, u;
  return n === 2 ? u = Vx(e.getChannelData(0), e.getChannelData(1)) : u = e.getChannelData(0), kx(u, s, r, n, i);
}
function kx(e, t, n, r, s) {
  var i = s / 8, u = r * i, o = new ArrayBuffer(44 + e.length * i), a = new DataView(o);
  return qs(a, 0, "RIFF"), a.setUint32(4, 36 + e.length * i, !0), qs(a, 8, "WAVE"), qs(a, 12, "fmt "), a.setUint32(16, 16, !0), a.setUint16(20, t, !0), a.setUint16(22, r, !0), a.setUint32(24, n, !0), a.setUint32(28, n * u, !0), a.setUint16(32, u, !0), a.setUint16(34, s, !0), qs(a, 36, "data"), a.setUint32(40, e.length * i, !0), t === 1 ? Lx(a, 44, e) : Tx(a, 44, e), o;
}
function Vx(e, t) {
  for (var n = e.length + t.length, r = new Float32Array(n), s = 0, i = 0; s < n; )
    r[s++] = e[i], r[s++] = t[i], i++;
  return r;
}
function Tx(e, t, n) {
  for (var r = 0; r < n.length; r++, t += 4)
    e.setFloat32(t, n[r], !0);
}
function Lx(e, t, n) {
  for (var r = 0; r < n.length; r++, t += 2) {
    var s = Math.max(-1, Math.min(1, n[r]));
    e.setInt16(t, s < 0 ? s * 32768 : s * 32767, !0);
  }
}
function qs(e, t, n) {
  for (var r = 0; r < n.length; r++)
    e.setUint8(t + r, n.charCodeAt(r));
}
const fr = (e = "test-canvas", t) => {
  let { contextType: n = "2d", pixelated: r = !1, pixelRatio: s = window.devicePixelRatio } = {}, i = document.querySelector("#" + e);
  if (!i) {
    i = document.createElement("canvas"), i.id = e, i.width = window.innerWidth * s, i.height = window.innerHeight * s, i.style = "pointer-events:none;width:100%;height:100%;position:fixed;top:0;left:0", r && (i.style.imageRendering = "pixelated"), document.body.prepend(i);
    let u;
    window.addEventListener("resize", () => {
      u && clearTimeout(u), u = setTimeout(() => {
        i.width = window.innerWidth * s, i.height = window.innerHeight * s;
      }, 200);
    });
  }
  return i.getContext(n, { willReadFrequently: !0 });
};
let as = {};
function Nx(e) {
  as[e] !== void 0 && (cancelAnimationFrame(as[e]), delete as[e]);
}
let xn = {};
W.prototype.draw = function(e, t) {
  if (typeof window > "u")
    return this;
  let { id: n = 1, lookbehind: r = 0, lookahead: s = 0 } = t, i = Math.max(Ou(), 0);
  Nx(n), r = Math.abs(r), xn[n] = (xn[n] || []).filter((c) => !c.isInFuture(i));
  let u = this.queryArc(i, i + s).filter((c) => c.hasOnset());
  xn[n] = xn[n].concat(u);
  let o;
  const a = () => {
    const c = Ou(), l = c + s;
    xn[n] = xn[n].filter((g) => g.isInNearPast(r, c));
    let p = Math.max(o || l, l - 1 / 10);
    const d = this.queryArc(p, l).filter((g) => g.hasOnset());
    xn[n] = xn[n].concat(d), o = l, e(xn[n], c, l, this), as[n] = requestAnimationFrame(a);
  };
  return as[n] = requestAnimationFrame(a), this;
};
W.prototype.onPaint = function(e) {
  return this.withState((t) => (t.controls.painters || (t.controls.painters = []), t.controls.painters.push(e), t));
};
W.prototype.getPainters = function() {
  let e = [];
  return this.queryArc(0, 0, { painters: e }), e;
};
let Ix = {
  background: "#222",
  foreground: "#75baff",
  caret: "#ffcc00",
  selection: "rgba(128, 203, 196, 0.5)",
  selectionMatch: "#036dd626",
  lineHighlight: "#00000050",
  gutterBackground: "transparent",
  gutterForeground: "#8a919966"
};
function Sn() {
  return Ix;
}
let Bc = "#22222210";
W.prototype.animate = function({ callback: e, sync: t = !1, smear: n = 0.5 } = {}) {
  window.frame && cancelAnimationFrame(window.frame);
  const r = fr();
  let { clientWidth: s, clientHeight: i } = r.canvas;
  s *= window.devicePixelRatio, i *= window.devicePixelRatio;
  let u = n === 0 ? "99" : Number((1 - n) * 100).toFixed(0);
  u = u.length === 1 ? `0${u}` : u, Bc = `#200010${u}`;
  const o = (a) => {
    let c;
    a = Math.round(a), c = this.slow(1e3).queryArc(a, a), r.fillStyle = Bc, r.fillRect(0, 0, s, i), c.forEach((l) => {
      let { x: p, y: d, w: g, h: M, s: v, r: P, angle: V = 0, fill: _ = "darkseagreen" } = l.value;
      if (g *= s, M *= i, P !== void 0 && V !== void 0) {
        const E = V * 2 * Math.PI, [x, B] = [(s - g) / 2, (i - M) / 2];
        p = x + Math.cos(E) * P * x, d = B + Math.sin(E) * P * B;
      } else
        p *= s - g, d *= i - M;
      const N = { ...l.value, x: p, y: d, w: g, h: M };
      r.fillStyle = _, v === "rect" ? r.fillRect(p, d, g, M) : v === "ellipse" && (r.beginPath(), r.ellipse(p + g / 2, d + M / 2, g / 2, M / 2, 0, 0, 2 * Math.PI), r.fill()), e && e(r, N, l);
    }), window.frame = requestAnimationFrame(o);
  };
  return window.frame = requestAnimationFrame(o), Ve;
};
const { x: R3, y: O4, w: j4, h: K4, angle: H4, r: Y4, fill: q4, smear: U4 } = qo("x", "y", "w", "h", "angle", "r", "fill", "smear");
L("rescale", function(e, t) {
  return t.mul(R3(e).w(e).y(e).h(e));
});
L("moveXY", function(e, t, n) {
  return n.add(R3(e).y(t));
});
L("zoomIn", function(e, t) {
  const n = We(1).sub(e).div(2);
  return t.rescale(e).move(n, n);
});
const Jr = (e, t, n) => e * (n - t) + t, _c = (e) => {
  let { value: t } = e;
  typeof e.value != "object" && (t = { value: t });
  let { note: n, n: r, freq: s, s: i } = t;
  if (s)
    return Mo(s);
  if (n = n ?? r, typeof n == "string")
    try {
      return qt(n);
    } catch {
      return 0;
    }
  return typeof n == "number" ? n : i ? "_" + i : t;
};
W.prototype.pianoroll = function(e = {}) {
  let { cycles: t = 4, playhead: n = 0.5, overscan: r = 0, hideNegative: s = !1, ctx: i = fr(), id: u = 1 } = e, o = -t * n, a = t * (1 - n);
  const c = (l, p) => (!s || l.whole.begin >= 0) && l.isWithinTime(p + o, p + a);
  return this.draw(
    (l, p) => {
      X3({
        ...e,
        time: p,
        ctx: i,
        haps: l.filter((d) => c(d, p))
      });
    },
    {
      lookbehind: o - r,
      lookahead: a + r,
      id: u
    }
  ), this;
};
function X3({
  time: e,
  haps: t,
  cycles: n = 4,
  playhead: r = 0.5,
  flipTime: s = 0,
  flipValues: i = 0,
  hideNegative: u = !1,
  inactive: o = Sn().foreground,
  active: a = Sn().foreground,
  background: c = "transparent",
  smear: l = 0,
  playheadColor: p = Sn().foreground,
  minMidi: d = 10,
  maxMidi: g = 90,
  autorange: M = 0,
  timeframe: v,
  fold: P = 1,
  vertical: V = 0,
  labels: _ = !1,
  fill: N = 1,
  fillActive: E = !1,
  strokeActive: x = !0,
  stroke: B,
  hideInactive: k = 0,
  colorizeInactive: T = 1,
  fontFamily: j,
  ctx: Z,
  id: q
} = {}) {
  const X = Z.canvas.width, z = Z.canvas.height;
  let J = -n * r, ie = n * (1 - r);
  q && (t = t.filter((De) => De.hasTag(q))), v && (console.warn("timeframe is deprecated! use from/to instead"), J = 0, ie = v);
  const te = V ? z : X, ce = V ? X : z;
  let ue = V ? [te, 0] : [0, te];
  const Ge = ie - J, rt = V ? [0, ce] : [ce, 0];
  let ft = g - d + 1, Y = ce / ft, ne = [];
  s && ue.reverse(), i && rt.reverse();
  const { min: xe, max: it, values: re } = t.reduce(
    ({ min: De, max: Te, values: at }, fe) => {
      const Ne = _c(fe);
      return {
        min: Ne < De ? Ne : De,
        max: Ne > Te ? Ne : Te,
        values: at.includes(Ne) ? at : [...at, Ne]
      };
    },
    { min: 1 / 0, max: -1 / 0, values: [] }
  );
  M && (d = xe, g = it, ft = g - d + 1), ne = re.sort(
    (De, Te) => typeof De == "number" && typeof Te == "number" ? De - Te : typeof De == "number" ? 1 : String(De).localeCompare(String(Te))
  ), Y = P ? ce / ne.length : ce / ft, Z.fillStyle = c, Z.globalAlpha = 1, l || (Z.clearRect(0, 0, X, z), Z.fillRect(0, 0, X, z)), t.forEach((De) => {
    const Te = De.whole.begin <= e && De.endClipped > e;
    let at = B ?? (x && Te), fe = !Te && N || Te && E;
    if (k && !Te)
      return;
    let Ne = De.value?.color;
    a = Ne || a, o = T && Ne || o, Ne = Te ? a : o, Z.fillStyle = fe ? Ne : "transparent", Z.strokeStyle = Ne;
    const { velocity: vt = 1, gain: se = 1 } = De.value || {};
    Z.globalAlpha = vt * se;
    const U = (De.whole.begin - (s ? ie : J)) / Ge, ze = Jr(U, ...ue);
    let pe = Jr(De.duration / Ge, 0, te);
    const Ze = _c(De), bt = P ? ne.indexOf(Ze) / ne.length : (Number(Ze) - d) / ft, cn = Jr(bt, ...rt);
    let Ln = 0;
    const ln = Jr(e / Ge, ...ue);
    let Ft;
    if (V ? Ft = [
      cn + 1 - (i ? Y : 0),
      // x
      te - ln + ze + Ln + 1 - (s ? 0 : pe),
      // y
      Y - 2,
      // width
      pe - 2
      // height
    ] : Ft = [
      ze - ln + Ln + 1 - (s ? pe : 0),
      // x
      cn + 1 - (i ? 0 : Y),
      // y
      pe - 2,
      // widith
      Y - 2
      // height
    ], at && Z.strokeRect(...Ft), fe && Z.fillRect(...Ft), _) {
      const vn = De.value.note ?? De.value.s + (De.value.n ? `:${De.value.n}` : ""), { label: Ee, activeLabel: He } = De.value, $e = (Te && He || Ee) ?? vn;
      let Ke = V ? pe : Y * 0.75;
      Z.font = `${Ke}px ${j || "monospace"}`, Z.fillStyle = /* isActive &&  */
      fe ? "black" : Ne, Z.textBaseline = "top", Z.fillText($e, ...Ft);
    }
  }), Z.globalAlpha = 1;
  const Re = Jr(-J / Ge, ...ue);
  return Z.strokeStyle = p, Z.beginPath(), V ? (Z.moveTo(0, Re), Z.lineTo(ce, Re)) : (Z.moveTo(Re, 0), Z.lineTo(Re, ce)), Z.stroke(), this;
}
function Zx(e, t = {}) {
  let [n, r] = e;
  n = Math.abs(n);
  const s = r + n, i = s !== 0 ? n / s : 0;
  return { fold: 1, ...t, cycles: s, playhead: i };
}
const Gx = (e = {}) => (t, n, r, s) => X3({ ctx: t, time: n, haps: r, ...Zx(s, e) });
W.prototype.punchcard = function(e) {
  return this.onPaint(Gx(e));
};
W.prototype.wordfall = function(e) {
  return this.punchcard({ vertical: 1, labels: 1, stroke: 0, fillActive: 1, active: "white", ...e });
};
function Rx(e, t, n, r) {
  const s = (e - 90) * Math.PI / 180;
  return [n + Math.cos(s) * t, r + Math.sin(s) * t];
}
const kc = (e, t, n, r, s = 0) => Rx((e + s) * 360, t * e, n, r);
function Vc(e) {
  let {
    ctx: t,
    from: n = 0,
    to: r = 3,
    margin: s = 50,
    cx: i = 100,
    cy: u = 100,
    rotate: o = 0,
    thickness: a = s / 2,
    color: c = Sn().foreground,
    cap: l = "round",
    stretch: p = 1,
    fromOpacity: d = 1,
    toOpacity: g = 1
  } = e;
  n *= p, r *= p, o *= p, t.lineWidth = a, t.lineCap = l, t.strokeStyle = c, t.globalAlpha = d, t.beginPath();
  let [M, v] = kc(n, s, i, u, o);
  t.moveTo(M, v);
  const P = 1 / 60;
  let V = n;
  for (; V <= r; ) {
    const [_, N] = kc(V, s, i, u, o);
    t.globalAlpha = (V - n) / (r - n) * g, t.lineTo(_, N), V += P;
  }
  t.stroke();
}
function Xx(e) {
  let {
    stretch: t = 1,
    size: n = 80,
    thickness: r = n / 2,
    cap: s = "butt",
    // round butt squar,
    inset: i = 3,
    // start angl,
    playheadColor: u = "#ffffff",
    playheadLength: o = 0.02,
    playheadThickness: a = r,
    padding: c = 0,
    steady: l = 1,
    activeColor: p = Sn().foreground,
    inactiveColor: d = Sn().gutterForeground,
    colorizeInactive: g = 0,
    fade: M = !0,
    // logSpiral = true,
    ctx: v,
    time: P,
    haps: V,
    drawTime: _,
    id: N
  } = e;
  N && (V = V.filter((X) => X.hasTag(N)));
  const [E, x] = [v.canvas.width, v.canvas.height];
  v.clearRect(0, 0, E * 2, x * 2);
  const [B, k] = [E / 2, x / 2], T = {
    margin: n / t,
    cx: B,
    cy: k,
    stretch: t,
    cap: s,
    thickness: r
  }, j = {
    ...T,
    thickness: a,
    from: i - o,
    to: i,
    color: u
  }, [Z] = _, q = l * P;
  V.forEach((X) => {
    const z = X.whole.begin <= P && X.endClipped > P, J = X.whole.begin - P + i, ie = X.endClipped - P + i - c, te = X.value?.color || p, ce = g || z ? te : d, ue = M ? 1 - Math.abs((X.whole.begin - P) / Z) : 1;
    Vc({
      ctx: v,
      ...T,
      from: J,
      to: ie,
      rotate: q,
      color: ce,
      fromOpacity: ue,
      toOpacity: ue
    });
  }), Vc({
    ctx: v,
    ...j,
    rotate: q
  });
}
W.prototype.spiral = function(e = {}) {
  return this.onPaint((t, n, r, s) => Xx({ ctx: t, time: n, haps: r, drawTime: s, ...e }));
};
const Wx = fs(36), Tc = (e, t, n, r) => {
  r = r * Math.PI * 2;
  const s = Math.sin(r) * n + e, i = Math.cos(r) * n + t;
  return [s, i];
}, Lc = (e, t) => 0.5 - Math.log2(e / t) % 1;
function zx({
  haps: e,
  ctx: t,
  id: n,
  hapcircles: r = 1,
  circle: s = 0,
  edo: i = 12,
  root: u = Wx,
  thickness: o = 3,
  hapRadius: a = 6,
  mode: c = "flake",
  margin: l = 10
} = {}) {
  const p = c === "polygon", d = c === "flake", g = t.canvas.width, M = t.canvas.height;
  t.clearRect(0, 0, g, M);
  const v = Sn().foreground, V = Math.min(g, M) / 2 - o / 2 - a - l, _ = g / 2, N = M / 2;
  if (n && (e = e.filter((x) => x.hasTag(n))), t.strokeStyle = v, t.fillStyle = v, t.globalAlpha = 1, t.lineWidth = o, s && (t.beginPath(), t.arc(_, N, V, 0, 2 * Math.PI), t.stroke()), i) {
    i = e.length >= 1 && e[0].value && e[0].value.edo ? e[0].value.edo : i, u = e.length >= 1 && e[0].value && e[0].value.root ? e[0].value.root : u;
    const x = e.length >= 1 && e[0].value && e[0].value.degreeIndexes ? e[0].value.degreeIndexes : null, B = e.length >= 1 && e[0].value && e[0].value.intLabels ? e[0].value.intLabels : null;
    t.font = "20px sans-serif";
    const k = `${i} EDO`;
    t.fillText(k, _ + V - t.measureText(k).width + 15, N + V), Array.from({ length: i }, (T, j) => {
      const Z = Lc(u * Math.pow(2, j / i), u), [q, X] = Tc(_, N, V, Z);
      if (t.beginPath(), x === null || x.includes(j)) {
        if (t.globalAlpha = 1, t.arc(q, X, a, 0, 2 * Math.PI), B !== null) {
          const z = x.indexOf(j);
          B[z] && (Z < 0.32 && Z > 0.125 ? t.fillText(B[z], q - 34, X) : Z < 0.1 && Z > -1.125 ? t.fillText(B[z], q - 7, X - 12) : t.fillText(B[z], q + 9, X));
        }
      } else
        t.globalAlpha = 0.15, t.arc(q, X, a, 0, 2 * Math.PI);
      t.fill();
    }), t.stroke();
  }
  let E = [];
  t.lineWidth = a, e.forEach((x) => {
    let B;
    try {
      B = Ao(x);
    } catch {
      return;
    }
    const k = Lc(B, u), [T, j] = Tc(_, N, V, k), Z = x.value.color || v;
    t.strokeStyle = Z, t.fillStyle = Z;
    const { velocity: q = 1, gain: X = 1 } = x.value || {}, z = q * X;
    t.globalAlpha = z, E.push([T, j, k, Z, z]), t.beginPath(), r && (t.moveTo(T + a, j), t.arc(T, j, a, 0, 2 * Math.PI), t.fill()), d && (t.moveTo(_, N), t.lineTo(T, j)), t.stroke();
  }), t.strokeStyle = v, t.globalAlpha = 1, p && E.length && (E = E.sort((x, B) => x[2] - B[2]), t.beginPath(), t.moveTo(E[0][0], E[0][1]), E.forEach(([x, B, k, T, j]) => {
    t.strokeStyle = T, t.globalAlpha = j, t.lineTo(x, B);
  }), t.lineTo(E[0][0], E[0][1]), t.stroke());
}
W.prototype.pitchwheel = function(e = {}) {
  let { ctx: t = fr(), id: n = 1 } = e;
  return this.tag(n).onPaint(
    (r, s, i) => zx({
      ...e,
      time: s,
      ctx: t,
      haps: i.filter((u) => u.isActive(s)),
      id: n
    })
  );
};
const au = {};
let Nc = 0, cu = !1;
function Ox() {
  const e = Nc++;
  return cu || (cu = !0, queueMicrotask(() => {
    Nc = 0, cu = !1;
  })), e;
}
function Ic(e, t, n) {
  const r = e.wholeOrPart().begin;
  if (t === 0)
    return String(r.sam().valueOf()).padEnd(n);
  const s = 10 ** t, i = Math.round(r.valueOf() * s) / s;
  return String(i).padEnd(n + t + 1);
}
function jx(e, t, n) {
  const r = document.createElement("div");
  for (r.textContent = t, e.appendChild(r); e.childElementCount > n; )
    e.removeChild(e.firstChild);
  e.follow && (e.scrollTop = e.scrollHeight);
}
W.prototype.print = function(e = {}) {
  const { el: t, id: n = 1, maxLines: r = 500, round: s = 4, padding: i = 3 } = e;
  if (!t) {
    const u = `print(line:${Ox() + 1})`;
    return this.onTrigger((o) => {
      ct(`[${u}] ${Ic(o, s, i)}: ${ps(o.value, !0)}`);
    }, !1);
  }
  return au[n] = /* @__PURE__ */ new WeakSet(), this.draw(
    (u) => {
      u.filter((o) => !au[n].has(o)).forEach((o) => {
        au[n].add(o), jx(t, `${Ic(o, s, i)}: ${ps(o.value, !0)}`, r);
      });
    },
    { lookbehind: 0, lookahead: 0, id: n }
  );
};
function W3(e, {
  align: t = !0,
  color: n = "white",
  thickness: r = 3,
  scale: s = 0.25,
  pos: i = 0.75,
  trigger: u = 0,
  ctx: o = fr(),
  id: a = 1
} = {}) {
  o.lineWidth = r, o.strokeStyle = n;
  let c = o.canvas;
  if (!e) {
    o.beginPath();
    let v = i * c.height;
    o.moveTo(0, v), o.lineTo(c.width, v), o.stroke();
    return;
  }
  const l = xi("time", a);
  o.beginPath();
  const p = e.frequencyBinCount;
  let d = t ? Array.from(l).findIndex((v, P, V) => P && V[P - 1] > -u && v <= -u) : 0;
  d = Math.max(d, 0);
  const g = c.width * 1 / p;
  let M = 0;
  for (let v = d; v < p; v++) {
    const P = l[v] + 1, V = (i - s * (P - 1)) * c.height;
    v === 0 ? o.moveTo(M, V) : o.lineTo(M, V), M += g;
  }
  o.stroke();
}
function z3(e, { color: t = "white", scale: n = 0.25, pos: r = 0.75, lean: s = 0.5, min: i = -150, max: u = 0, ctx: o = fr(), id: a = 1 } = {}) {
  if (!e) {
    o.beginPath();
    let M = r * l.height;
    o.moveTo(0, M), o.lineTo(l.width, M), o.stroke();
    return;
  }
  const c = xi("frequency", a), l = o.canvas;
  o.fillStyle = t;
  const p = e.frequencyBinCount, d = l.width * 1 / p;
  let g = 0;
  for (let M = 0; M < p; M++) {
    const P = yi((c[M] - i) / (u - i), 0, 1) * n, V = P * l.height, _ = (r - P * s) * l.height;
    o.fillRect(g, _, Math.max(d, 1), V), g += d;
  }
}
function O3(e = 0, t = "0,0,0", n = fr()) {
  e ? (n.fillStyle = `rgba(${t},${1 - e})`, n.fillRect(0, 0, n.canvas.width, n.canvas.height)) : n.clearRect(0, 0, n.canvas.width, n.canvas.height);
}
W.prototype.fscope = function(e = {}) {
  let t = e.id ?? 1;
  return this.analyze(t).draw(
    () => {
      O3(e.smear, "0,0,0", e.ctx), Ct[t] && z3(Ct[t], e);
    },
    { id: t }
  );
};
W.prototype.tscope = function(e = {}) {
  let t = e.id ?? 1;
  return this.analyze(t).draw(
    (n) => {
      e.color = n[0]?.value?.color || Sn().foreground, e.color, O3(e.smear, "0,0,0", e.ctx), W3(Ct[t], e);
    },
    { id: t }
  );
};
W.prototype.scope = W.prototype.tscope;
let Zc = {};
W.prototype.spectrum = function(e = {}) {
  let t = e.id ?? 1;
  return this.analyze(t).draw(
    (n) => {
      e.color = n[0]?.value?.color || Zc[t] || Sn().foreground, Zc[t] = e.color, Kx(Ct[t], e);
    },
    { id: t }
  );
};
W.prototype.scope = W.prototype.tscope;
const lu = /* @__PURE__ */ new Map();
function Kx(e, { thickness: t = 3, speed: n = 1, min: r = -80, max: s = 0, ctx: i = fr(), id: u = 1, color: o } = {}) {
  if (i.lineWidth = t, i.strokeStyle = o, !e)
    return;
  const a = n, c = xi("frequency", u), l = i.canvas;
  i.fillStyle = o;
  const p = e.frequencyBinCount;
  let d = lu.get(u) || i.getImageData(0, 0, l.width, l.height);
  lu.set(u, d), i.clearRect(0, 0, i.canvas.width, i.canvas.height), i.putImageData(d, -a, 0);
  let g = l.width - n;
  for (let M = 0; M < p; M++) {
    const v = yi((c[M] - r) / (s - r), 0, 1);
    i.globalAlpha = v;
    const P = Math.log(M + 1) / Math.log(p) * l.height;
    i.fillRect(g, l.height - P, a, 2);
  }
  lu.set(u, i.getImageData(0, 0, l.width, l.height));
}
const Hx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ClockBridge: N2,
  DEFAULT_MAX_POLYPHONY: ha,
  Warpmode: Uu,
  aliasBank: ix,
  get analysers() {
    return Ct;
  },
  get analysersData() {
    return ir;
  },
  applyFM: vs,
  applyGainCurve: hn,
  applyParameterModulators: Yu,
  cleanupOnEnd: Q2,
  connectBusModulator: n3,
  connectEnvelope: t3,
  connectLFO: e3,
  connectToDestination: dx,
  createFilter: H2,
  distortionAlgorithms: sa,
  drawFrequencyScope: z3,
  drawTimeScope: W3,
  drywet: Y2,
  dspWorklet: V3,
  effectSend: As,
  ensureMinimalOutput: g7,
  errorLogger: Ms,
  expDecay: L2,
  fetchSampleMap: h3,
  gainNode: je,
  getADSRValues: Nt,
  getAnalyserById: E3,
  getAnalyzerData: xi,
  getAudioContext: Me,
  getAudioContextCurrentTime: a7,
  getAudioDevices: C3,
  getCachedBuffer: X7,
  getClockBridge: o7,
  getCompressor: K2,
  getDefaultValue: st,
  getDistortion: J2,
  getDistortionAlgorithm: S7,
  getDur: z7,
  getDuration: r3,
  getEnvelope: j2,
  getFrequencyFromValue: zn,
  getLfo: Lr,
  getLoadedBuffer: O7,
  getOscillator: _3,
  getParamADSR: Lt,
  getParamLfo: ra,
  getPitchEnvelope: wr,
  getSampleBuffer: i3,
  getSampleBufferSource: ca,
  getSampleInfo: s3,
  getSound: nr,
  getSuperdoughAudioController: Fi,
  getVibratoOscillator: Sr,
  getWorklet: _t,
  getZZFX: k3,
  initAudio: ga,
  initAudioOnFirstClick: x3,
  loadBuffer: ai,
  loadWorklets: F3,
  logger: ot,
  get maxPolyphony() {
    return fa;
  },
  get multiChannelOrbits() {
    return pa;
  },
  noises: na,
  onTriggerSample: p3,
  onTriggerSynth: b3,
  onceEnded: sn,
  processSampleMap: c3,
  rawdsp: Px,
  rawdspOutput: L3,
  registerChainEffect: nx,
  registerSampleSource: d3,
  registerSamplesPrefix: j7,
  registerSound: Ot,
  registerSynthSounds: S3,
  registerWaveTable: la,
  registerWorklet: px,
  registerZZFXSounds: Cx,
  releaseAudioNode: Fe,
  renderPatternAudio: wx,
  resetDefaultValues: P3,
  resetDefaults: cx,
  resetGlobalEffects: w3,
  resetLoadedSounds: fx,
  resetSeenKeys: g3,
  reverseBuffer: u3,
  samples: f3,
  scheduleAtTime: M7,
  setAudioContext: bs,
  setDefault: ax,
  setDefaultAudioContext: I2,
  setDefaultValue: ma,
  setDefaultValues: lx,
  setGainCurve: rx,
  setLogger: G2,
  setMaxPolyphony: M3,
  setMultiChannelOrbits: A3,
  setSuperdoughAudioController: to,
  setVersionDefaults: hx,
  soundAlias: ux,
  soundMap: Yt,
  superdough: ya,
  tables: tx,
  waveformN: B3,
  webAudioTimeout: fn,
  webaudioOutput: I3,
  webaudioRepl: G3
}, Symbol.toStringTag, { value: "Module" }));
var Yx = [509, 0, 227, 0, 150, 4, 294, 9, 1368, 2, 2, 1, 6, 3, 41, 2, 5, 0, 166, 1, 574, 3, 9, 9, 7, 9, 32, 4, 318, 1, 80, 3, 71, 10, 50, 3, 123, 2, 54, 14, 32, 10, 3, 1, 11, 3, 46, 10, 8, 0, 46, 9, 7, 2, 37, 13, 2, 9, 6, 1, 45, 0, 13, 2, 49, 13, 9, 3, 2, 11, 83, 11, 7, 0, 3, 0, 158, 11, 6, 9, 7, 3, 56, 1, 2, 6, 3, 1, 3, 2, 10, 0, 11, 1, 3, 6, 4, 4, 68, 8, 2, 0, 3, 0, 2, 3, 2, 4, 2, 0, 15, 1, 83, 17, 10, 9, 5, 0, 82, 19, 13, 9, 214, 6, 3, 8, 28, 1, 83, 16, 16, 9, 82, 12, 9, 9, 7, 19, 58, 14, 5, 9, 243, 14, 166, 9, 71, 5, 2, 1, 3, 3, 2, 0, 2, 1, 13, 9, 120, 6, 3, 6, 4, 0, 29, 9, 41, 6, 2, 3, 9, 0, 10, 10, 47, 15, 343, 9, 54, 7, 2, 7, 17, 9, 57, 21, 2, 13, 123, 5, 4, 0, 2, 1, 2, 6, 2, 0, 9, 9, 49, 4, 2, 1, 2, 4, 9, 9, 330, 3, 10, 1, 2, 0, 49, 6, 4, 4, 14, 10, 5350, 0, 7, 14, 11465, 27, 2343, 9, 87, 9, 39, 4, 60, 6, 26, 9, 535, 9, 470, 0, 2, 54, 8, 3, 82, 0, 12, 1, 19628, 1, 4178, 9, 519, 45, 3, 22, 543, 4, 4, 5, 9, 7, 3, 6, 31, 3, 149, 2, 1418, 49, 513, 54, 5, 49, 9, 0, 15, 0, 23, 4, 2, 14, 1361, 6, 2, 16, 3, 6, 2, 1, 2, 4, 101, 0, 161, 6, 10, 9, 357, 0, 62, 13, 499, 13, 245, 1, 2, 9, 726, 6, 110, 6, 6, 9, 4759, 9, 787719, 239], j3 = [0, 11, 2, 25, 2, 18, 2, 1, 2, 14, 3, 13, 35, 122, 70, 52, 268, 28, 4, 48, 48, 31, 14, 29, 6, 37, 11, 29, 3, 35, 5, 7, 2, 4, 43, 157, 19, 35, 5, 35, 5, 39, 9, 51, 13, 10, 2, 14, 2, 6, 2, 1, 2, 10, 2, 14, 2, 6, 2, 1, 4, 51, 13, 310, 10, 21, 11, 7, 25, 5, 2, 41, 2, 8, 70, 5, 3, 0, 2, 43, 2, 1, 4, 0, 3, 22, 11, 22, 10, 30, 66, 18, 2, 1, 11, 21, 11, 25, 71, 55, 7, 1, 65, 0, 16, 3, 2, 2, 2, 28, 43, 28, 4, 28, 36, 7, 2, 27, 28, 53, 11, 21, 11, 18, 14, 17, 111, 72, 56, 50, 14, 50, 14, 35, 39, 27, 10, 22, 251, 41, 7, 1, 17, 2, 60, 28, 11, 0, 9, 21, 43, 17, 47, 20, 28, 22, 13, 52, 58, 1, 3, 0, 14, 44, 33, 24, 27, 35, 30, 0, 3, 0, 9, 34, 4, 0, 13, 47, 15, 3, 22, 0, 2, 0, 36, 17, 2, 24, 20, 1, 64, 6, 2, 0, 2, 3, 2, 14, 2, 9, 8, 46, 39, 7, 3, 1, 3, 21, 2, 6, 2, 1, 2, 4, 4, 0, 19, 0, 13, 4, 31, 9, 2, 0, 3, 0, 2, 37, 2, 0, 26, 0, 2, 0, 45, 52, 19, 3, 21, 2, 31, 47, 21, 1, 2, 0, 185, 46, 42, 3, 37, 47, 21, 0, 60, 42, 14, 0, 72, 26, 38, 6, 186, 43, 117, 63, 32, 7, 3, 0, 3, 7, 2, 1, 2, 23, 16, 0, 2, 0, 95, 7, 3, 38, 17, 0, 2, 0, 29, 0, 11, 39, 8, 0, 22, 0, 12, 45, 20, 0, 19, 72, 200, 32, 32, 8, 2, 36, 18, 0, 50, 29, 113, 6, 2, 1, 2, 37, 22, 0, 26, 5, 2, 1, 2, 31, 15, 0, 328, 18, 16, 0, 2, 12, 2, 33, 125, 0, 80, 921, 103, 110, 18, 195, 2637, 96, 16, 1071, 18, 5, 26, 3994, 6, 582, 6842, 29, 1763, 568, 8, 30, 18, 78, 18, 29, 19, 47, 17, 3, 32, 20, 6, 18, 433, 44, 212, 63, 129, 74, 6, 0, 67, 12, 65, 1, 2, 0, 29, 6135, 9, 1237, 42, 9, 8936, 3, 2, 6, 2, 1, 2, 290, 16, 0, 30, 2, 3, 0, 15, 3, 9, 395, 2309, 106, 6, 12, 4, 8, 8, 9, 5991, 84, 2, 70, 2, 1, 3, 0, 3, 1, 3, 3, 2, 11, 2, 0, 2, 6, 2, 64, 2, 3, 3, 7, 2, 6, 2, 27, 2, 3, 2, 4, 2, 0, 4, 6, 2, 339, 3, 24, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 7, 1845, 30, 7, 5, 262, 61, 147, 44, 11, 6, 17, 0, 322, 29, 19, 43, 485, 27, 229, 29, 3, 0, 496, 6, 2, 3, 2, 1, 2, 14, 2, 196, 60, 67, 8, 0, 1205, 3, 2, 26, 2, 1, 2, 0, 3, 0, 2, 9, 2, 3, 2, 0, 2, 0, 7, 0, 5, 0, 2, 0, 2, 0, 2, 2, 2, 1, 2, 0, 3, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 1, 2, 0, 3, 3, 2, 6, 2, 3, 2, 3, 2, 0, 2, 9, 2, 16, 6, 2, 2, 4, 2, 16, 4421, 42719, 33, 4153, 7, 221, 3, 5761, 15, 7472, 16, 621, 2467, 541, 1507, 4938, 6, 4191], qx = "‌‍·̀-ͯ·҃-֑҇-ׇֽֿׁׂׅׄؐ-ًؚ-٩ٰۖ-ۜ۟-۪ۤۧۨ-ۭ۰-۹ܑܰ-݊ަ-ް߀-߉߫-߽߳ࠖ-࠙ࠛ-ࠣࠥ-ࠧࠩ-࡙࠭-࡛ࢗ-࢟࣊-ࣣ࣡-ःऺ-़ा-ॏ॑-ॗॢॣ०-९ঁ-ঃ়া-ৄেৈো-্ৗৢৣ০-৯৾ਁ-ਃ਼ਾ-ੂੇੈੋ-੍ੑ੦-ੱੵઁ-ઃ઼ા-ૅે-ૉો-્ૢૣ૦-૯ૺ-૿ଁ-ଃ଼ା-ୄେୈୋ-୍୕-ୗୢୣ୦-୯ஂா-ூெ-ைொ-்ௗ௦-௯ఀ-ఄ఼ా-ౄె-ైొ-్ౕౖౢౣ౦-౯ಁ-ಃ಼ಾ-ೄೆ-ೈೊ-್ೕೖೢೣ೦-೯ೳഀ-ഃ഻഼ാ-ൄെ-ൈൊ-്ൗൢൣ൦-൯ඁ-ඃ්ා-ුූෘ-ෟ෦-෯ෲෳัิ-ฺ็-๎๐-๙ັິ-ຼ່-໎໐-໙༘༙༠-༩༹༵༷༾༿ཱ-྄྆྇ྍ-ྗྙ-ྼ࿆ါ-ှ၀-၉ၖ-ၙၞ-ၠၢ-ၤၧ-ၭၱ-ၴႂ-ႍႏ-ႝ፝-፟፩-፱ᜒ-᜕ᜲ-᜴ᝒᝓᝲᝳ឴-៓៝០-៩᠋-᠍᠏-᠙ᢩᤠ-ᤫᤰ-᤻᥆-᥏᧐-᧚ᨗ-ᨛᩕ-ᩞ᩠-᩿᩼-᪉᪐-᪙᪰-᪽ᪿ-ᫎᬀ-ᬄ᬴-᭄᭐-᭙᭫-᭳ᮀ-ᮂᮡ-ᮭ᮰-᮹᯦-᯳ᰤ-᰷᱀-᱉᱐-᱙᳐-᳔᳒-᳨᳭᳴᳷-᳹᷀-᷿‌‍‿⁀⁔⃐-⃥⃜⃡-⃰⳯-⵿⳱ⷠ-〪ⷿ-゙゚〯・꘠-꘩꙯ꙴ-꙽ꚞꚟ꛰꛱ꠂ꠆ꠋꠣ-ꠧ꠬ꢀꢁꢴ-ꣅ꣐-꣙꣠-꣱ꣿ-꤉ꤦ-꤭ꥇ-꥓ꦀ-ꦃ꦳-꧀꧐-꧙ꧥ꧰-꧹ꨩ-ꨶꩃꩌꩍ꩐-꩙ꩻ-ꩽꪰꪲ-ꪴꪷꪸꪾ꪿꫁ꫫ-ꫯꫵ꫶ꯣ-ꯪ꯬꯭꯰-꯹ﬞ︀-️︠-︯︳︴﹍-﹏０-９＿･", K3 = "ªµºÀ-ÖØ-öø-ˁˆ-ˑˠ-ˤˬˮͰ-ʹͶͷͺ-ͽͿΆΈ-ΊΌΎ-ΡΣ-ϵϷ-ҁҊ-ԯԱ-Ֆՙՠ-ֈא-תׯ-ײؠ-يٮٯٱ-ۓەۥۦۮۯۺ-ۼۿܐܒ-ܯݍ-ޥޱߊ-ߪߴߵߺࠀ-ࠕࠚࠤࠨࡀ-ࡘࡠ-ࡪࡰ-ࢇࢉ-ࢎࢠ-ࣉऄ-हऽॐक़-ॡॱ-ঀঅ-ঌএঐও-নপ-রলশ-হঽৎড়ঢ়য়-ৡৰৱৼਅ-ਊਏਐਓ-ਨਪ-ਰਲਲ਼ਵਸ਼ਸਹਖ਼-ੜਫ਼ੲ-ੴઅ-ઍએ-ઑઓ-નપ-રલળવ-હઽૐૠૡૹଅ-ଌଏଐଓ-ନପ-ରଲଳଵ-ହଽଡ଼ଢ଼ୟ-ୡୱஃஅ-ஊஎ-ஐஒ-கஙசஜஞடணதந-பம-ஹௐఅ-ఌఎ-ఐఒ-నప-హఽౘ-ౚౝౠౡಀಅ-ಌಎ-ಐಒ-ನಪ-ಳವ-ಹಽೝೞೠೡೱೲഄ-ഌഎ-ഐഒ-ഺഽൎൔ-ൖൟ-ൡൺ-ൿඅ-ඖක-නඳ-රලව-ෆก-ะาำเ-ๆກຂຄຆ-ຊຌ-ຣລວ-ະາຳຽເ-ໄໆໜ-ໟༀཀ-ཇཉ-ཬྈ-ྌက-ဪဿၐ-ၕၚ-ၝၡၥၦၮ-ၰၵ-ႁႎႠ-ჅჇჍა-ჺჼ-ቈቊ-ቍቐ-ቖቘቚ-ቝበ-ኈኊ-ኍነ-ኰኲ-ኵኸ-ኾዀዂ-ዅወ-ዖዘ-ጐጒ-ጕጘ-ፚᎀ-ᎏᎠ-Ᏽᏸ-ᏽᐁ-ᙬᙯ-ᙿᚁ-ᚚᚠ-ᛪᛮ-ᛸᜀ-ᜑᜟ-ᜱᝀ-ᝑᝠ-ᝬᝮ-ᝰក-ឳៗៜᠠ-ᡸᢀ-ᢨᢪᢰ-ᣵᤀ-ᤞᥐ-ᥭᥰ-ᥴᦀ-ᦫᦰ-ᧉᨀ-ᨖᨠ-ᩔᪧᬅ-ᬳᭅ-ᭌᮃ-ᮠᮮᮯᮺ-ᯥᰀ-ᰣᱍ-ᱏᱚ-ᱽᲀ-ᲊᲐ-ᲺᲽ-Ჿᳩ-ᳬᳮ-ᳳᳵᳶᳺᴀ-ᶿḀ-ἕἘ-Ἕἠ-ὅὈ-Ὅὐ-ὗὙὛὝὟ-ώᾀ-ᾴᾶ-ᾼιῂ-ῄῆ-ῌῐ-ΐῖ-Ίῠ-Ῥῲ-ῴῶ-ῼⁱⁿₐ-ₜℂℇℊ-ℓℕ℘-ℝℤΩℨK-ℹℼ-ℿⅅ-ⅉⅎⅠ-ↈⰀ-ⳤⳫ-ⳮⳲⳳⴀ-ⴥⴧⴭⴰ-ⵧⵯⶀ-ⶖⶠ-ⶦⶨ-ⶮⶰ-ⶶⶸ-ⶾⷀ-ⷆⷈ-ⷎⷐ-ⷖⷘ-ⷞ々-〇〡-〩〱-〵〸-〼ぁ-ゖ゛-ゟァ-ヺー-ヿㄅ-ㄯㄱ-ㆎㆠ-ㆿㇰ-ㇿ㐀-䶿一-ꒌꓐ-ꓽꔀ-ꘌꘐ-ꘟꘪꘫꙀ-ꙮꙿ-ꚝꚠ-ꛯꜗ-ꜟꜢ-ꞈꞋ-ꟍꟐꟑꟓꟕ-Ƛꟲ-ꠁꠃ-ꠅꠇ-ꠊꠌ-ꠢꡀ-ꡳꢂ-ꢳꣲ-ꣷꣻꣽꣾꤊ-ꤥꤰ-ꥆꥠ-ꥼꦄ-ꦲꧏꧠ-ꧤꧦ-ꧯꧺ-ꧾꨀ-ꨨꩀ-ꩂꩄ-ꩋꩠ-ꩶꩺꩾ-ꪯꪱꪵꪶꪹ-ꪽꫀꫂꫛ-ꫝꫠ-ꫪꫲ-ꫴꬁ-ꬆꬉ-ꬎꬑ-ꬖꬠ-ꬦꬨ-ꬮꬰ-ꭚꭜ-ꭩꭰ-ꯢ가-힣ힰ-ퟆퟋ-ퟻ豈-舘並-龎ﬀ-ﬆﬓ-ﬗיִײַ-ﬨשׁ-זּטּ-לּמּנּסּףּפּצּ-ﮱﯓ-ﴽﵐ-ﶏﶒ-ﷇﷰ-ﷻﹰ-ﹴﹶ-ﻼＡ-Ｚａ-ｚｦ-ﾾￂ-ￇￊ-ￏￒ-ￗￚ-ￜ", hu = {
  3: "abstract boolean byte char class double enum export extends final float goto implements import int interface long native package private protected public short static super synchronized throws transient volatile",
  5: "class enum extends super const export import",
  6: "enum",
  strict: "implements interface let package private protected public static yield",
  strictBind: "eval arguments"
}, fu = "break case catch continue debugger default do else finally for function if return switch throw try var while with null true false instanceof typeof void delete new in this", Ux = {
  5: fu,
  "5module": fu + " export import",
  6: fu + " const class extends export import super"
}, $x = /^in(stanceof)?$/, Jx = new RegExp("[" + K3 + "]"), Qx = new RegExp("[" + K3 + qx + "]");
function no(e, t) {
  for (var n = 65536, r = 0; r < t.length; r += 2) {
    if (n += t[r], n > e)
      return !1;
    if (n += t[r + 1], n >= e)
      return !0;
  }
  return !1;
}
function Bn(e, t) {
  return e < 65 ? e === 36 : e < 91 ? !0 : e < 97 ? e === 95 : e < 123 ? !0 : e <= 65535 ? e >= 170 && Jx.test(String.fromCharCode(e)) : t === !1 ? !1 : no(e, j3);
}
function Br(e, t) {
  return e < 48 ? e === 36 : e < 58 ? !0 : e < 65 ? !1 : e < 91 ? !0 : e < 97 ? e === 95 : e < 123 ? !0 : e <= 65535 ? e >= 170 && Qx.test(String.fromCharCode(e)) : t === !1 ? !1 : no(e, j3) || no(e, Yx);
}
var Le = function(t, n) {
  n === void 0 && (n = {}), this.label = t, this.keyword = n.keyword, this.beforeExpr = !!n.beforeExpr, this.startsExpr = !!n.startsExpr, this.isLoop = !!n.isLoop, this.isAssign = !!n.isAssign, this.prefix = !!n.prefix, this.postfix = !!n.postfix, this.binop = n.binop || null, this.updateContext = null;
};
function Xt(e, t) {
  return new Le(e, { beforeExpr: !0, binop: t });
}
var Wt = { beforeExpr: !0 }, St = { startsExpr: !0 }, ba = {};
function ke(e, t) {
  return t === void 0 && (t = {}), t.keyword = e, ba[e] = new Le(e, t);
}
var A = {
  num: new Le("num", St),
  regexp: new Le("regexp", St),
  string: new Le("string", St),
  name: new Le("name", St),
  privateId: new Le("privateId", St),
  eof: new Le("eof"),
  // Punctuation token types.
  bracketL: new Le("[", { beforeExpr: !0, startsExpr: !0 }),
  bracketR: new Le("]"),
  braceL: new Le("{", { beforeExpr: !0, startsExpr: !0 }),
  braceR: new Le("}"),
  parenL: new Le("(", { beforeExpr: !0, startsExpr: !0 }),
  parenR: new Le(")"),
  comma: new Le(",", Wt),
  semi: new Le(";", Wt),
  colon: new Le(":", Wt),
  dot: new Le("."),
  question: new Le("?", Wt),
  questionDot: new Le("?."),
  arrow: new Le("=>", Wt),
  template: new Le("template"),
  invalidTemplate: new Le("invalidTemplate"),
  ellipsis: new Le("...", Wt),
  backQuote: new Le("`", St),
  dollarBraceL: new Le("${", { beforeExpr: !0, startsExpr: !0 }),
  // Operators. These carry several kinds of properties to help the
  // parser use them properly (the presence of these properties is
  // what categorizes them as operators).
  //
  // `binop`, when present, specifies that this operator is a binary
  // operator, and will refer to its precedence.
  //
  // `prefix` and `postfix` mark the operator as a prefix or postfix
  // unary operator.
  //
  // `isAssign` marks all of `=`, `+=`, `-=` etcetera, which act as
  // binary operators with a very low precedence, that should result
  // in AssignmentExpression nodes.
  eq: new Le("=", { beforeExpr: !0, isAssign: !0 }),
  assign: new Le("_=", { beforeExpr: !0, isAssign: !0 }),
  incDec: new Le("++/--", { prefix: !0, postfix: !0, startsExpr: !0 }),
  prefix: new Le("!/~", { beforeExpr: !0, prefix: !0, startsExpr: !0 }),
  logicalOR: Xt("||", 1),
  logicalAND: Xt("&&", 2),
  bitwiseOR: Xt("|", 3),
  bitwiseXOR: Xt("^", 4),
  bitwiseAND: Xt("&", 5),
  equality: Xt("==/!=/===/!==", 6),
  relational: Xt("</>/<=/>=", 7),
  bitShift: Xt("<</>>/>>>", 8),
  plusMin: new Le("+/-", { beforeExpr: !0, binop: 9, prefix: !0, startsExpr: !0 }),
  modulo: Xt("%", 10),
  star: Xt("*", 10),
  slash: Xt("/", 10),
  starstar: new Le("**", { beforeExpr: !0 }),
  coalesce: Xt("??", 1),
  // Keyword token types.
  _break: ke("break"),
  _case: ke("case", Wt),
  _catch: ke("catch"),
  _continue: ke("continue"),
  _debugger: ke("debugger"),
  _default: ke("default", Wt),
  _do: ke("do", { isLoop: !0, beforeExpr: !0 }),
  _else: ke("else", Wt),
  _finally: ke("finally"),
  _for: ke("for", { isLoop: !0 }),
  _function: ke("function", St),
  _if: ke("if"),
  _return: ke("return", Wt),
  _switch: ke("switch"),
  _throw: ke("throw", Wt),
  _try: ke("try"),
  _var: ke("var"),
  _const: ke("const"),
  _while: ke("while", { isLoop: !0 }),
  _with: ke("with"),
  _new: ke("new", { beforeExpr: !0, startsExpr: !0 }),
  _this: ke("this", St),
  _super: ke("super", St),
  _class: ke("class", St),
  _extends: ke("extends", Wt),
  _export: ke("export"),
  _import: ke("import", St),
  _null: ke("null", St),
  _true: ke("true", St),
  _false: ke("false", St),
  _in: ke("in", { beforeExpr: !0, binop: 7 }),
  _instanceof: ke("instanceof", { beforeExpr: !0, binop: 7 }),
  _typeof: ke("typeof", { beforeExpr: !0, prefix: !0, startsExpr: !0 }),
  _void: ke("void", { beforeExpr: !0, prefix: !0, startsExpr: !0 }),
  _delete: ke("delete", { beforeExpr: !0, prefix: !0, startsExpr: !0 })
}, Ut = /\r\n?|\n|\u2028|\u2029/, eE = new RegExp(Ut.source, "g");
function Nr(e) {
  return e === 10 || e === 13 || e === 8232 || e === 8233;
}
function H3(e, t, n) {
  n === void 0 && (n = e.length);
  for (var r = t; r < n; r++) {
    var s = e.charCodeAt(r);
    if (Nr(s))
      return r < n - 1 && s === 13 && e.charCodeAt(r + 1) === 10 ? r + 2 : r + 1;
  }
  return -1;
}
var Y3 = /[\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/, jt = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g, q3 = Object.prototype, tE = q3.hasOwnProperty, nE = q3.toString, Ir = Object.hasOwn || function(e, t) {
  return tE.call(e, t);
}, Gc = Array.isArray || function(e) {
  return nE.call(e) === "[object Array]";
}, Rc = /* @__PURE__ */ Object.create(null);
function jn(e) {
  return Rc[e] || (Rc[e] = new RegExp("^(?:" + e.replace(/ /g, "|") + ")$"));
}
function _n(e) {
  return e <= 65535 ? String.fromCharCode(e) : (e -= 65536, String.fromCharCode((e >> 10) + 55296, (e & 1023) + 56320));
}
var rE = /(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/, Cs = function(t, n) {
  this.line = t, this.column = n;
};
Cs.prototype.offset = function(t) {
  return new Cs(this.line, this.column + t);
};
var Ei = function(t, n, r) {
  this.start = n, this.end = r, t.sourceFile !== null && (this.source = t.sourceFile);
};
function U3(e, t) {
  for (var n = 1, r = 0; ; ) {
    var s = H3(e, r, t);
    if (s < 0)
      return new Cs(n, t - r);
    ++n, r = s;
  }
}
var ro = {
  // `ecmaVersion` indicates the ECMAScript version to parse. Must be
  // either 3, 5, 6 (or 2015), 7 (2016), 8 (2017), 9 (2018), 10
  // (2019), 11 (2020), 12 (2021), 13 (2022), 14 (2023), or `"latest"`
  // (the latest version the library supports). This influences
  // support for strict mode, the set of reserved words, and support
  // for new syntax features.
  ecmaVersion: null,
  // `sourceType` indicates the mode the code should be parsed in.
  // Can be either `"script"` or `"module"`. This influences global
  // strict mode and parsing of `import` and `export` declarations.
  sourceType: "script",
  // `onInsertedSemicolon` can be a callback that will be called when
  // a semicolon is automatically inserted. It will be passed the
  // position of the inserted semicolon as an offset, and if
  // `locations` is enabled, it is given the location as a `{line,
  // column}` object as second argument.
  onInsertedSemicolon: null,
  // `onTrailingComma` is similar to `onInsertedSemicolon`, but for
  // trailing commas.
  onTrailingComma: null,
  // By default, reserved words are only enforced if ecmaVersion >= 5.
  // Set `allowReserved` to a boolean value to explicitly turn this on
  // an off. When this option has the value "never", reserved words
  // and keywords can also not be used as property names.
  allowReserved: null,
  // When enabled, a return at the top level is not considered an
  // error.
  allowReturnOutsideFunction: !1,
  // When enabled, import/export statements are not constrained to
  // appearing at the top of the program, and an import.meta expression
  // in a script isn't considered an error.
  allowImportExportEverywhere: !1,
  // By default, await identifiers are allowed to appear at the top-level scope only if ecmaVersion >= 2022.
  // When enabled, await identifiers are allowed to appear at the top-level scope,
  // but they are still not allowed in non-async functions.
  allowAwaitOutsideFunction: null,
  // When enabled, super identifiers are not constrained to
  // appearing in methods and do not raise an error when they appear elsewhere.
  allowSuperOutsideMethod: null,
  // When enabled, hashbang directive in the beginning of file is
  // allowed and treated as a line comment. Enabled by default when
  // `ecmaVersion` >= 2023.
  allowHashBang: !1,
  // By default, the parser will verify that private properties are
  // only used in places where they are valid and have been declared.
  // Set this to false to turn such checks off.
  checkPrivateFields: !0,
  // When `locations` is on, `loc` properties holding objects with
  // `start` and `end` properties in `{line, column}` form (with
  // line being 1-based and column 0-based) will be attached to the
  // nodes.
  locations: !1,
  // A function can be passed as `onToken` option, which will
  // cause Acorn to call that function with object in the same
  // format as tokens returned from `tokenizer().getToken()`. Note
  // that you are not allowed to call the parser from the
  // callback—that will corrupt its internal state.
  onToken: null,
  // A function can be passed as `onComment` option, which will
  // cause Acorn to call that function with `(block, text, start,
  // end)` parameters whenever a comment is skipped. `block` is a
  // boolean indicating whether this is a block (`/* */`) comment,
  // `text` is the content of the comment, and `start` and `end` are
  // character offsets that denote the start and end of the comment.
  // When the `locations` option is on, two more parameters are
  // passed, the full `{line, column}` locations of the start and
  // end of the comments. Note that you are not allowed to call the
  // parser from the callback—that will corrupt its internal state.
  // When this option has an array as value, objects representing the
  // comments are pushed to it.
  onComment: null,
  // Nodes have their start and end characters offsets recorded in
  // `start` and `end` properties (directly on the node, rather than
  // the `loc` object, which holds line/column data. To also add a
  // [semi-standardized][range] `range` property holding a `[start,
  // end]` array with the same numbers, set the `ranges` option to
  // `true`.
  //
  // [range]: https://bugzilla.mozilla.org/show_bug.cgi?id=745678
  ranges: !1,
  // It is possible to parse multiple files into a single AST by
  // passing the tree produced by parsing the first file as
  // `program` option in subsequent parses. This will add the
  // toplevel forms of the parsed file to the `Program` (top) node
  // of an existing parse tree.
  program: null,
  // When `locations` is on, you can pass this to record the source
  // file in every node's `loc` object.
  sourceFile: null,
  // This value, if given, is stored in every node, whether
  // `locations` is on or off.
  directSourceFile: null,
  // When enabled, parenthesized expressions are represented by
  // (non-standard) ParenthesizedExpression nodes
  preserveParens: !1
}, Xc = !1;
function sE(e) {
  var t = {};
  for (var n in ro)
    t[n] = e && Ir(e, n) ? e[n] : ro[n];
  if (t.ecmaVersion === "latest" ? t.ecmaVersion = 1e8 : t.ecmaVersion == null ? (!Xc && typeof console == "object" && console.warn && (Xc = !0, console.warn(`Since Acorn 8.0.0, options.ecmaVersion is required.
Defaulting to 2020, but this will stop working in the future.`)), t.ecmaVersion = 11) : t.ecmaVersion >= 2015 && (t.ecmaVersion -= 2009), t.allowReserved == null && (t.allowReserved = t.ecmaVersion < 5), (!e || e.allowHashBang == null) && (t.allowHashBang = t.ecmaVersion >= 14), Gc(t.onToken)) {
    var r = t.onToken;
    t.onToken = function(s) {
      return r.push(s);
    };
  }
  return Gc(t.onComment) && (t.onComment = iE(t, t.onComment)), t;
}
function iE(e, t) {
  return function(n, r, s, i, u, o) {
    var a = {
      type: n ? "Block" : "Line",
      value: r,
      start: s,
      end: i
    };
    e.locations && (a.loc = new Ei(this, u, o)), e.ranges && (a.range = [s, i]), t.push(a);
  };
}
var Ps = 1, Zr = 2, Ma = 4, $3 = 8, J3 = 16, Q3 = 32, Aa = 64, eM = 128, Bs = 256, va = Ps | Zr | Bs;
function Ca(e, t) {
  return Zr | (e ? Ma : 0) | (t ? $3 : 0);
}
var ci = 0, Pa = 1, Tn = 2, tM = 3, nM = 4, rM = 5, ht = function(t, n, r) {
  this.options = t = sE(t), this.sourceFile = t.sourceFile, this.keywords = jn(Ux[t.ecmaVersion >= 6 ? 6 : t.sourceType === "module" ? "5module" : 5]);
  var s = "";
  t.allowReserved !== !0 && (s = hu[t.ecmaVersion >= 6 ? 6 : t.ecmaVersion === 5 ? 5 : 3], t.sourceType === "module" && (s += " await")), this.reservedWords = jn(s);
  var i = (s ? s + " " : "") + hu.strict;
  this.reservedWordsStrict = jn(i), this.reservedWordsStrictBind = jn(i + " " + hu.strictBind), this.input = String(n), this.containsEsc = !1, r ? (this.pos = r, this.lineStart = this.input.lastIndexOf(`
`, r - 1) + 1, this.curLine = this.input.slice(0, this.lineStart).split(Ut).length) : (this.pos = this.lineStart = 0, this.curLine = 1), this.type = A.eof, this.value = null, this.start = this.end = this.pos, this.startLoc = this.endLoc = this.curPosition(), this.lastTokEndLoc = this.lastTokStartLoc = null, this.lastTokStart = this.lastTokEnd = this.pos, this.context = this.initialContext(), this.exprAllowed = !0, this.inModule = t.sourceType === "module", this.strict = this.inModule || this.strictDirective(this.pos), this.potentialArrowAt = -1, this.potentialArrowInForAwait = !1, this.yieldPos = this.awaitPos = this.awaitIdentPos = 0, this.labels = [], this.undefinedExports = /* @__PURE__ */ Object.create(null), this.pos === 0 && t.allowHashBang && this.input.slice(0, 2) === "#!" && this.skipLineComment(2), this.scopeStack = [], this.enterScope(Ps), this.regexpState = null, this.privateNameStack = [];
}, Mn = { inFunction: { configurable: !0 }, inGenerator: { configurable: !0 }, inAsync: { configurable: !0 }, canAwait: { configurable: !0 }, allowSuper: { configurable: !0 }, allowDirectSuper: { configurable: !0 }, treatFunctionsAsVar: { configurable: !0 }, allowNewDotTarget: { configurable: !0 }, inClassStaticBlock: { configurable: !0 } };
ht.prototype.parse = function() {
  var t = this.options.program || this.startNode();
  return this.nextToken(), this.parseTopLevel(t);
};
Mn.inFunction.get = function() {
  return (this.currentVarScope().flags & Zr) > 0;
};
Mn.inGenerator.get = function() {
  return (this.currentVarScope().flags & $3) > 0 && !this.currentVarScope().inClassFieldInit;
};
Mn.inAsync.get = function() {
  return (this.currentVarScope().flags & Ma) > 0 && !this.currentVarScope().inClassFieldInit;
};
Mn.canAwait.get = function() {
  for (var e = this.scopeStack.length - 1; e >= 0; e--) {
    var t = this.scopeStack[e];
    if (t.inClassFieldInit || t.flags & Bs)
      return !1;
    if (t.flags & Zr)
      return (t.flags & Ma) > 0;
  }
  return this.inModule && this.options.ecmaVersion >= 13 || this.options.allowAwaitOutsideFunction;
};
Mn.allowSuper.get = function() {
  var e = this.currentThisScope(), t = e.flags, n = e.inClassFieldInit;
  return (t & Aa) > 0 || n || this.options.allowSuperOutsideMethod;
};
Mn.allowDirectSuper.get = function() {
  return (this.currentThisScope().flags & eM) > 0;
};
Mn.treatFunctionsAsVar.get = function() {
  return this.treatFunctionsAsVarInScope(this.currentScope());
};
Mn.allowNewDotTarget.get = function() {
  var e = this.currentThisScope(), t = e.flags, n = e.inClassFieldInit;
  return (t & (Zr | Bs)) > 0 || n;
};
Mn.inClassStaticBlock.get = function() {
  return (this.currentVarScope().flags & Bs) > 0;
};
ht.extend = function() {
  for (var t = [], n = arguments.length; n--; ) t[n] = arguments[n];
  for (var r = this, s = 0; s < t.length; s++)
    r = t[s](r);
  return r;
};
ht.parse = function(t, n) {
  return new this(n, t).parse();
};
ht.parseExpressionAt = function(t, n, r) {
  var s = new this(r, t, n);
  return s.nextToken(), s.parseExpression();
};
ht.tokenizer = function(t, n) {
  return new this(n, t);
};
Object.defineProperties(ht.prototype, Mn);
var wt = ht.prototype, uE = /^(?:'((?:\\[^]|[^'\\])*?)'|"((?:\\[^]|[^"\\])*?)")/;
wt.strictDirective = function(e) {
  if (this.options.ecmaVersion < 5)
    return !1;
  for (; ; ) {
    jt.lastIndex = e, e += jt.exec(this.input)[0].length;
    var t = uE.exec(this.input.slice(e));
    if (!t)
      return !1;
    if ((t[1] || t[2]) === "use strict") {
      jt.lastIndex = e + t[0].length;
      var n = jt.exec(this.input), r = n.index + n[0].length, s = this.input.charAt(r);
      return s === ";" || s === "}" || Ut.test(n[0]) && !(/[(`.[+\-/*%<>=,?^&]/.test(s) || s === "!" && this.input.charAt(r + 1) === "=");
    }
    e += t[0].length, jt.lastIndex = e, e += jt.exec(this.input)[0].length, this.input[e] === ";" && e++;
  }
};
wt.eat = function(e) {
  return this.type === e ? (this.next(), !0) : !1;
};
wt.isContextual = function(e) {
  return this.type === A.name && this.value === e && !this.containsEsc;
};
wt.eatContextual = function(e) {
  return this.isContextual(e) ? (this.next(), !0) : !1;
};
wt.expectContextual = function(e) {
  this.eatContextual(e) || this.unexpected();
};
wt.canInsertSemicolon = function() {
  return this.type === A.eof || this.type === A.braceR || Ut.test(this.input.slice(this.lastTokEnd, this.start));
};
wt.insertSemicolon = function() {
  if (this.canInsertSemicolon())
    return this.options.onInsertedSemicolon && this.options.onInsertedSemicolon(this.lastTokEnd, this.lastTokEndLoc), !0;
};
wt.semicolon = function() {
  !this.eat(A.semi) && !this.insertSemicolon() && this.unexpected();
};
wt.afterTrailingComma = function(e, t) {
  if (this.type === e)
    return this.options.onTrailingComma && this.options.onTrailingComma(this.lastTokStart, this.lastTokStartLoc), t || this.next(), !0;
};
wt.expect = function(e) {
  this.eat(e) || this.unexpected();
};
wt.unexpected = function(e) {
  this.raise(e ?? this.start, "Unexpected token");
};
var wi = function() {
  this.shorthandAssign = this.trailingComma = this.parenthesizedAssign = this.parenthesizedBind = this.doubleProto = -1;
};
wt.checkPatternErrors = function(e, t) {
  if (e) {
    e.trailingComma > -1 && this.raiseRecoverable(e.trailingComma, "Comma is not permitted after the rest element");
    var n = t ? e.parenthesizedAssign : e.parenthesizedBind;
    n > -1 && this.raiseRecoverable(n, t ? "Assigning to rvalue" : "Parenthesized pattern");
  }
};
wt.checkExpressionErrors = function(e, t) {
  if (!e)
    return !1;
  var n = e.shorthandAssign, r = e.doubleProto;
  if (!t)
    return n >= 0 || r >= 0;
  n >= 0 && this.raise(n, "Shorthand property assignments are valid only in destructuring patterns"), r >= 0 && this.raiseRecoverable(r, "Redefinition of __proto__ property");
};
wt.checkYieldAwaitInDefaultParams = function() {
  this.yieldPos && (!this.awaitPos || this.yieldPos < this.awaitPos) && this.raise(this.yieldPos, "Yield expression cannot be a default value"), this.awaitPos && this.raise(this.awaitPos, "Await expression cannot be a default value");
};
wt.isSimpleAssignTarget = function(e) {
  return e.type === "ParenthesizedExpression" ? this.isSimpleAssignTarget(e.expression) : e.type === "Identifier" || e.type === "MemberExpression";
};
var oe = ht.prototype;
oe.parseTopLevel = function(e) {
  var t = /* @__PURE__ */ Object.create(null);
  for (e.body || (e.body = []); this.type !== A.eof; ) {
    var n = this.parseStatement(null, !0, t);
    e.body.push(n);
  }
  if (this.inModule)
    for (var r = 0, s = Object.keys(this.undefinedExports); r < s.length; r += 1) {
      var i = s[r];
      this.raiseRecoverable(this.undefinedExports[i].start, "Export '" + i + "' is not defined");
    }
  return this.adaptDirectivePrologue(e.body), this.next(), e.sourceType = this.options.sourceType, this.finishNode(e, "Program");
};
var Da = { kind: "loop" }, oE = { kind: "switch" };
oe.isLet = function(e) {
  if (this.options.ecmaVersion < 6 || !this.isContextual("let"))
    return !1;
  jt.lastIndex = this.pos;
  var t = jt.exec(this.input), n = this.pos + t[0].length, r = this.input.charCodeAt(n);
  if (r === 91 || r === 92)
    return !0;
  if (e)
    return !1;
  if (r === 123 || r > 55295 && r < 56320)
    return !0;
  if (Bn(r, !0)) {
    for (var s = n + 1; Br(r = this.input.charCodeAt(s), !0); )
      ++s;
    if (r === 92 || r > 55295 && r < 56320)
      return !0;
    var i = this.input.slice(n, s);
    if (!$x.test(i))
      return !0;
  }
  return !1;
};
oe.isAsyncFunction = function() {
  if (this.options.ecmaVersion < 8 || !this.isContextual("async"))
    return !1;
  jt.lastIndex = this.pos;
  var e = jt.exec(this.input), t = this.pos + e[0].length, n;
  return !Ut.test(this.input.slice(this.pos, t)) && this.input.slice(t, t + 8) === "function" && (t + 8 === this.input.length || !(Br(n = this.input.charCodeAt(t + 8)) || n > 55295 && n < 56320));
};
oe.parseStatement = function(e, t, n) {
  var r = this.type, s = this.startNode(), i;
  switch (this.isLet(e) && (r = A._var, i = "let"), r) {
    case A._break:
    case A._continue:
      return this.parseBreakContinueStatement(s, r.keyword);
    case A._debugger:
      return this.parseDebuggerStatement(s);
    case A._do:
      return this.parseDoStatement(s);
    case A._for:
      return this.parseForStatement(s);
    case A._function:
      return e && (this.strict || e !== "if" && e !== "label") && this.options.ecmaVersion >= 6 && this.unexpected(), this.parseFunctionStatement(s, !1, !e);
    case A._class:
      return e && this.unexpected(), this.parseClass(s, !0);
    case A._if:
      return this.parseIfStatement(s);
    case A._return:
      return this.parseReturnStatement(s);
    case A._switch:
      return this.parseSwitchStatement(s);
    case A._throw:
      return this.parseThrowStatement(s);
    case A._try:
      return this.parseTryStatement(s);
    case A._const:
    case A._var:
      return i = i || this.value, e && i !== "var" && this.unexpected(), this.parseVarStatement(s, i);
    case A._while:
      return this.parseWhileStatement(s);
    case A._with:
      return this.parseWithStatement(s);
    case A.braceL:
      return this.parseBlock(!0, s);
    case A.semi:
      return this.parseEmptyStatement(s);
    case A._export:
    case A._import:
      if (this.options.ecmaVersion > 10 && r === A._import) {
        jt.lastIndex = this.pos;
        var u = jt.exec(this.input), o = this.pos + u[0].length, a = this.input.charCodeAt(o);
        if (a === 40 || a === 46)
          return this.parseExpressionStatement(s, this.parseExpression());
      }
      return this.options.allowImportExportEverywhere || (t || this.raise(this.start, "'import' and 'export' may only appear at the top level"), this.inModule || this.raise(this.start, "'import' and 'export' may appear only with 'sourceType: module'")), r === A._import ? this.parseImport(s) : this.parseExport(s, n);
    // If the statement does not start with a statement keyword or a
    // brace, it's an ExpressionStatement or LabeledStatement. We
    // simply start parsing an expression, and afterwards, if the
    // next token is a colon and the expression was a simple
    // Identifier node, we switch to interpreting it as a label.
    default:
      if (this.isAsyncFunction())
        return e && this.unexpected(), this.next(), this.parseFunctionStatement(s, !0, !e);
      var c = this.value, l = this.parseExpression();
      return r === A.name && l.type === "Identifier" && this.eat(A.colon) ? this.parseLabeledStatement(s, c, l, e) : this.parseExpressionStatement(s, l);
  }
};
oe.parseBreakContinueStatement = function(e, t) {
  var n = t === "break";
  this.next(), this.eat(A.semi) || this.insertSemicolon() ? e.label = null : this.type !== A.name ? this.unexpected() : (e.label = this.parseIdent(), this.semicolon());
  for (var r = 0; r < this.labels.length; ++r) {
    var s = this.labels[r];
    if ((e.label == null || s.name === e.label.name) && (s.kind != null && (n || s.kind === "loop") || e.label && n))
      break;
  }
  return r === this.labels.length && this.raise(e.start, "Unsyntactic " + t), this.finishNode(e, n ? "BreakStatement" : "ContinueStatement");
};
oe.parseDebuggerStatement = function(e) {
  return this.next(), this.semicolon(), this.finishNode(e, "DebuggerStatement");
};
oe.parseDoStatement = function(e) {
  return this.next(), this.labels.push(Da), e.body = this.parseStatement("do"), this.labels.pop(), this.expect(A._while), e.test = this.parseParenExpression(), this.options.ecmaVersion >= 6 ? this.eat(A.semi) : this.semicolon(), this.finishNode(e, "DoWhileStatement");
};
oe.parseForStatement = function(e) {
  this.next();
  var t = this.options.ecmaVersion >= 9 && this.canAwait && this.eatContextual("await") ? this.lastTokStart : -1;
  if (this.labels.push(Da), this.enterScope(0), this.expect(A.parenL), this.type === A.semi)
    return t > -1 && this.unexpected(t), this.parseFor(e, null);
  var n = this.isLet();
  if (this.type === A._var || this.type === A._const || n) {
    var r = this.startNode(), s = n ? "let" : this.value;
    return this.next(), this.parseVar(r, !0, s), this.finishNode(r, "VariableDeclaration"), (this.type === A._in || this.options.ecmaVersion >= 6 && this.isContextual("of")) && r.declarations.length === 1 ? (this.options.ecmaVersion >= 9 && (this.type === A._in ? t > -1 && this.unexpected(t) : e.await = t > -1), this.parseForIn(e, r)) : (t > -1 && this.unexpected(t), this.parseFor(e, r));
  }
  var i = this.isContextual("let"), u = !1, o = this.containsEsc, a = new wi(), c = this.start, l = t > -1 ? this.parseExprSubscripts(a, "await") : this.parseExpression(!0, a);
  return this.type === A._in || (u = this.options.ecmaVersion >= 6 && this.isContextual("of")) ? (t > -1 ? (this.type === A._in && this.unexpected(t), e.await = !0) : u && this.options.ecmaVersion >= 8 && (l.start === c && !o && l.type === "Identifier" && l.name === "async" ? this.unexpected() : this.options.ecmaVersion >= 9 && (e.await = !1)), i && u && this.raise(l.start, "The left-hand side of a for-of loop may not start with 'let'."), this.toAssignable(l, !1, a), this.checkLValPattern(l), this.parseForIn(e, l)) : (this.checkExpressionErrors(a, !0), t > -1 && this.unexpected(t), this.parseFor(e, l));
};
oe.parseFunctionStatement = function(e, t, n) {
  return this.next(), this.parseFunction(e, cs | (n ? 0 : so), !1, t);
};
oe.parseIfStatement = function(e) {
  return this.next(), e.test = this.parseParenExpression(), e.consequent = this.parseStatement("if"), e.alternate = this.eat(A._else) ? this.parseStatement("if") : null, this.finishNode(e, "IfStatement");
};
oe.parseReturnStatement = function(e) {
  return !this.inFunction && !this.options.allowReturnOutsideFunction && this.raise(this.start, "'return' outside of function"), this.next(), this.eat(A.semi) || this.insertSemicolon() ? e.argument = null : (e.argument = this.parseExpression(), this.semicolon()), this.finishNode(e, "ReturnStatement");
};
oe.parseSwitchStatement = function(e) {
  this.next(), e.discriminant = this.parseParenExpression(), e.cases = [], this.expect(A.braceL), this.labels.push(oE), this.enterScope(0);
  for (var t, n = !1; this.type !== A.braceR; )
    if (this.type === A._case || this.type === A._default) {
      var r = this.type === A._case;
      t && this.finishNode(t, "SwitchCase"), e.cases.push(t = this.startNode()), t.consequent = [], this.next(), r ? t.test = this.parseExpression() : (n && this.raiseRecoverable(this.lastTokStart, "Multiple default clauses"), n = !0, t.test = null), this.expect(A.colon);
    } else
      t || this.unexpected(), t.consequent.push(this.parseStatement(null));
  return this.exitScope(), t && this.finishNode(t, "SwitchCase"), this.next(), this.labels.pop(), this.finishNode(e, "SwitchStatement");
};
oe.parseThrowStatement = function(e) {
  return this.next(), Ut.test(this.input.slice(this.lastTokEnd, this.start)) && this.raise(this.lastTokEnd, "Illegal newline after throw"), e.argument = this.parseExpression(), this.semicolon(), this.finishNode(e, "ThrowStatement");
};
var aE = [];
oe.parseCatchClauseParam = function() {
  var e = this.parseBindingAtom(), t = e.type === "Identifier";
  return this.enterScope(t ? Q3 : 0), this.checkLValPattern(e, t ? nM : Tn), this.expect(A.parenR), e;
};
oe.parseTryStatement = function(e) {
  if (this.next(), e.block = this.parseBlock(), e.handler = null, this.type === A._catch) {
    var t = this.startNode();
    this.next(), this.eat(A.parenL) ? t.param = this.parseCatchClauseParam() : (this.options.ecmaVersion < 10 && this.unexpected(), t.param = null, this.enterScope(0)), t.body = this.parseBlock(!1), this.exitScope(), e.handler = this.finishNode(t, "CatchClause");
  }
  return e.finalizer = this.eat(A._finally) ? this.parseBlock() : null, !e.handler && !e.finalizer && this.raise(e.start, "Missing catch or finally clause"), this.finishNode(e, "TryStatement");
};
oe.parseVarStatement = function(e, t, n) {
  return this.next(), this.parseVar(e, !1, t, n), this.semicolon(), this.finishNode(e, "VariableDeclaration");
};
oe.parseWhileStatement = function(e) {
  return this.next(), e.test = this.parseParenExpression(), this.labels.push(Da), e.body = this.parseStatement("while"), this.labels.pop(), this.finishNode(e, "WhileStatement");
};
oe.parseWithStatement = function(e) {
  return this.strict && this.raise(this.start, "'with' in strict mode"), this.next(), e.object = this.parseParenExpression(), e.body = this.parseStatement("with"), this.finishNode(e, "WithStatement");
};
oe.parseEmptyStatement = function(e) {
  return this.next(), this.finishNode(e, "EmptyStatement");
};
oe.parseLabeledStatement = function(e, t, n, r) {
  for (var s = 0, i = this.labels; s < i.length; s += 1) {
    var u = i[s];
    u.name === t && this.raise(n.start, "Label '" + t + "' is already declared");
  }
  for (var o = this.type.isLoop ? "loop" : this.type === A._switch ? "switch" : null, a = this.labels.length - 1; a >= 0; a--) {
    var c = this.labels[a];
    if (c.statementStart === e.start)
      c.statementStart = this.start, c.kind = o;
    else
      break;
  }
  return this.labels.push({ name: t, kind: o, statementStart: this.start }), e.body = this.parseStatement(r ? r.indexOf("label") === -1 ? r + "label" : r : "label"), this.labels.pop(), e.label = n, this.finishNode(e, "LabeledStatement");
};
oe.parseExpressionStatement = function(e, t) {
  return e.expression = t, this.semicolon(), this.finishNode(e, "ExpressionStatement");
};
oe.parseBlock = function(e, t, n) {
  for (e === void 0 && (e = !0), t === void 0 && (t = this.startNode()), t.body = [], this.expect(A.braceL), e && this.enterScope(0); this.type !== A.braceR; ) {
    var r = this.parseStatement(null);
    t.body.push(r);
  }
  return n && (this.strict = !1), this.next(), e && this.exitScope(), this.finishNode(t, "BlockStatement");
};
oe.parseFor = function(e, t) {
  return e.init = t, this.expect(A.semi), e.test = this.type === A.semi ? null : this.parseExpression(), this.expect(A.semi), e.update = this.type === A.parenR ? null : this.parseExpression(), this.expect(A.parenR), e.body = this.parseStatement("for"), this.exitScope(), this.labels.pop(), this.finishNode(e, "ForStatement");
};
oe.parseForIn = function(e, t) {
  var n = this.type === A._in;
  return this.next(), t.type === "VariableDeclaration" && t.declarations[0].init != null && (!n || this.options.ecmaVersion < 8 || this.strict || t.kind !== "var" || t.declarations[0].id.type !== "Identifier") && this.raise(
    t.start,
    (n ? "for-in" : "for-of") + " loop variable declaration may not have an initializer"
  ), e.left = t, e.right = n ? this.parseExpression() : this.parseMaybeAssign(), this.expect(A.parenR), e.body = this.parseStatement("for"), this.exitScope(), this.labels.pop(), this.finishNode(e, n ? "ForInStatement" : "ForOfStatement");
};
oe.parseVar = function(e, t, n, r) {
  for (e.declarations = [], e.kind = n; ; ) {
    var s = this.startNode();
    if (this.parseVarId(s, n), this.eat(A.eq) ? s.init = this.parseMaybeAssign(t) : !r && n === "const" && !(this.type === A._in || this.options.ecmaVersion >= 6 && this.isContextual("of")) ? this.unexpected() : !r && s.id.type !== "Identifier" && !(t && (this.type === A._in || this.isContextual("of"))) ? this.raise(this.lastTokEnd, "Complex binding patterns require an initialization value") : s.init = null, e.declarations.push(this.finishNode(s, "VariableDeclarator")), !this.eat(A.comma))
      break;
  }
  return e;
};
oe.parseVarId = function(e, t) {
  e.id = this.parseBindingAtom(), this.checkLValPattern(e.id, t === "var" ? Pa : Tn, !1);
};
var cs = 1, so = 2, sM = 4;
oe.parseFunction = function(e, t, n, r, s) {
  this.initFunction(e), (this.options.ecmaVersion >= 9 || this.options.ecmaVersion >= 6 && !r) && (this.type === A.star && t & so && this.unexpected(), e.generator = this.eat(A.star)), this.options.ecmaVersion >= 8 && (e.async = !!r), t & cs && (e.id = t & sM && this.type !== A.name ? null : this.parseIdent(), e.id && !(t & so) && this.checkLValSimple(e.id, this.strict || e.generator || e.async ? this.treatFunctionsAsVar ? Pa : Tn : tM));
  var i = this.yieldPos, u = this.awaitPos, o = this.awaitIdentPos;
  return this.yieldPos = 0, this.awaitPos = 0, this.awaitIdentPos = 0, this.enterScope(Ca(e.async, e.generator)), t & cs || (e.id = this.type === A.name ? this.parseIdent() : null), this.parseFunctionParams(e), this.parseFunctionBody(e, n, !1, s), this.yieldPos = i, this.awaitPos = u, this.awaitIdentPos = o, this.finishNode(e, t & cs ? "FunctionDeclaration" : "FunctionExpression");
};
oe.parseFunctionParams = function(e) {
  this.expect(A.parenL), e.params = this.parseBindingList(A.parenR, !1, this.options.ecmaVersion >= 8), this.checkYieldAwaitInDefaultParams();
};
oe.parseClass = function(e, t) {
  this.next();
  var n = this.strict;
  this.strict = !0, this.parseClassId(e, t), this.parseClassSuper(e);
  var r = this.enterClassBody(), s = this.startNode(), i = !1;
  for (s.body = [], this.expect(A.braceL); this.type !== A.braceR; ) {
    var u = this.parseClassElement(e.superClass !== null);
    u && (s.body.push(u), u.type === "MethodDefinition" && u.kind === "constructor" ? (i && this.raiseRecoverable(u.start, "Duplicate constructor in the same class"), i = !0) : u.key && u.key.type === "PrivateIdentifier" && cE(r, u) && this.raiseRecoverable(u.key.start, "Identifier '#" + u.key.name + "' has already been declared"));
  }
  return this.strict = n, this.next(), e.body = this.finishNode(s, "ClassBody"), this.exitClassBody(), this.finishNode(e, t ? "ClassDeclaration" : "ClassExpression");
};
oe.parseClassElement = function(e) {
  if (this.eat(A.semi))
    return null;
  var t = this.options.ecmaVersion, n = this.startNode(), r = "", s = !1, i = !1, u = "method", o = !1;
  if (this.eatContextual("static")) {
    if (t >= 13 && this.eat(A.braceL))
      return this.parseClassStaticBlock(n), n;
    this.isClassElementNameStart() || this.type === A.star ? o = !0 : r = "static";
  }
  if (n.static = o, !r && t >= 8 && this.eatContextual("async") && ((this.isClassElementNameStart() || this.type === A.star) && !this.canInsertSemicolon() ? i = !0 : r = "async"), !r && (t >= 9 || !i) && this.eat(A.star) && (s = !0), !r && !i && !s) {
    var a = this.value;
    (this.eatContextual("get") || this.eatContextual("set")) && (this.isClassElementNameStart() ? u = a : r = a);
  }
  if (r ? (n.computed = !1, n.key = this.startNodeAt(this.lastTokStart, this.lastTokStartLoc), n.key.name = r, this.finishNode(n.key, "Identifier")) : this.parseClassElementName(n), t < 13 || this.type === A.parenL || u !== "method" || s || i) {
    var c = !n.static && li(n, "constructor"), l = c && e;
    c && u !== "method" && this.raise(n.key.start, "Constructor can't have get/set modifier"), n.kind = c ? "constructor" : u, this.parseClassMethod(n, s, i, l);
  } else
    this.parseClassField(n);
  return n;
};
oe.isClassElementNameStart = function() {
  return this.type === A.name || this.type === A.privateId || this.type === A.num || this.type === A.string || this.type === A.bracketL || this.type.keyword;
};
oe.parseClassElementName = function(e) {
  this.type === A.privateId ? (this.value === "constructor" && this.raise(this.start, "Classes can't have an element named '#constructor'"), e.computed = !1, e.key = this.parsePrivateIdent()) : this.parsePropertyName(e);
};
oe.parseClassMethod = function(e, t, n, r) {
  var s = e.key;
  e.kind === "constructor" ? (t && this.raise(s.start, "Constructor can't be a generator"), n && this.raise(s.start, "Constructor can't be an async method")) : e.static && li(e, "prototype") && this.raise(s.start, "Classes may not have a static property named prototype");
  var i = e.value = this.parseMethod(t, n, r);
  return e.kind === "get" && i.params.length !== 0 && this.raiseRecoverable(i.start, "getter should have no params"), e.kind === "set" && i.params.length !== 1 && this.raiseRecoverable(i.start, "setter should have exactly one param"), e.kind === "set" && i.params[0].type === "RestElement" && this.raiseRecoverable(i.params[0].start, "Setter cannot use rest params"), this.finishNode(e, "MethodDefinition");
};
oe.parseClassField = function(e) {
  if (li(e, "constructor") ? this.raise(e.key.start, "Classes can't have a field named 'constructor'") : e.static && li(e, "prototype") && this.raise(e.key.start, "Classes can't have a static field named 'prototype'"), this.eat(A.eq)) {
    var t = this.currentThisScope(), n = t.inClassFieldInit;
    t.inClassFieldInit = !0, e.value = this.parseMaybeAssign(), t.inClassFieldInit = n;
  } else
    e.value = null;
  return this.semicolon(), this.finishNode(e, "PropertyDefinition");
};
oe.parseClassStaticBlock = function(e) {
  e.body = [];
  var t = this.labels;
  for (this.labels = [], this.enterScope(Bs | Aa); this.type !== A.braceR; ) {
    var n = this.parseStatement(null);
    e.body.push(n);
  }
  return this.next(), this.exitScope(), this.labels = t, this.finishNode(e, "StaticBlock");
};
oe.parseClassId = function(e, t) {
  this.type === A.name ? (e.id = this.parseIdent(), t && this.checkLValSimple(e.id, Tn, !1)) : (t === !0 && this.unexpected(), e.id = null);
};
oe.parseClassSuper = function(e) {
  e.superClass = this.eat(A._extends) ? this.parseExprSubscripts(null, !1) : null;
};
oe.enterClassBody = function() {
  var e = { declared: /* @__PURE__ */ Object.create(null), used: [] };
  return this.privateNameStack.push(e), e.declared;
};
oe.exitClassBody = function() {
  var e = this.privateNameStack.pop(), t = e.declared, n = e.used;
  if (this.options.checkPrivateFields)
    for (var r = this.privateNameStack.length, s = r === 0 ? null : this.privateNameStack[r - 1], i = 0; i < n.length; ++i) {
      var u = n[i];
      Ir(t, u.name) || (s ? s.used.push(u) : this.raiseRecoverable(u.start, "Private field '#" + u.name + "' must be declared in an enclosing class"));
    }
};
function cE(e, t) {
  var n = t.key.name, r = e[n], s = "true";
  return t.type === "MethodDefinition" && (t.kind === "get" || t.kind === "set") && (s = (t.static ? "s" : "i") + t.kind), r === "iget" && s === "iset" || r === "iset" && s === "iget" || r === "sget" && s === "sset" || r === "sset" && s === "sget" ? (e[n] = "true", !1) : r ? !0 : (e[n] = s, !1);
}
function li(e, t) {
  var n = e.computed, r = e.key;
  return !n && (r.type === "Identifier" && r.name === t || r.type === "Literal" && r.value === t);
}
oe.parseExportAllDeclaration = function(e, t) {
  return this.options.ecmaVersion >= 11 && (this.eatContextual("as") ? (e.exported = this.parseModuleExportName(), this.checkExport(t, e.exported, this.lastTokStart)) : e.exported = null), this.expectContextual("from"), this.type !== A.string && this.unexpected(), e.source = this.parseExprAtom(), this.options.ecmaVersion >= 16 && (e.attributes = this.parseWithClause()), this.semicolon(), this.finishNode(e, "ExportAllDeclaration");
};
oe.parseExport = function(e, t) {
  if (this.next(), this.eat(A.star))
    return this.parseExportAllDeclaration(e, t);
  if (this.eat(A._default))
    return this.checkExport(t, "default", this.lastTokStart), e.declaration = this.parseExportDefaultDeclaration(), this.finishNode(e, "ExportDefaultDeclaration");
  if (this.shouldParseExportStatement())
    e.declaration = this.parseExportDeclaration(e), e.declaration.type === "VariableDeclaration" ? this.checkVariableExport(t, e.declaration.declarations) : this.checkExport(t, e.declaration.id, e.declaration.id.start), e.specifiers = [], e.source = null;
  else {
    if (e.declaration = null, e.specifiers = this.parseExportSpecifiers(t), this.eatContextual("from"))
      this.type !== A.string && this.unexpected(), e.source = this.parseExprAtom(), this.options.ecmaVersion >= 16 && (e.attributes = this.parseWithClause());
    else {
      for (var n = 0, r = e.specifiers; n < r.length; n += 1) {
        var s = r[n];
        this.checkUnreserved(s.local), this.checkLocalExport(s.local), s.local.type === "Literal" && this.raise(s.local.start, "A string literal cannot be used as an exported binding without `from`.");
      }
      e.source = null;
    }
    this.semicolon();
  }
  return this.finishNode(e, "ExportNamedDeclaration");
};
oe.parseExportDeclaration = function(e) {
  return this.parseStatement(null);
};
oe.parseExportDefaultDeclaration = function() {
  var e;
  if (this.type === A._function || (e = this.isAsyncFunction())) {
    var t = this.startNode();
    return this.next(), e && this.next(), this.parseFunction(t, cs | sM, !1, e);
  } else if (this.type === A._class) {
    var n = this.startNode();
    return this.parseClass(n, "nullableID");
  } else {
    var r = this.parseMaybeAssign();
    return this.semicolon(), r;
  }
};
oe.checkExport = function(e, t, n) {
  e && (typeof t != "string" && (t = t.type === "Identifier" ? t.name : t.value), Ir(e, t) && this.raiseRecoverable(n, "Duplicate export '" + t + "'"), e[t] = !0);
};
oe.checkPatternExport = function(e, t) {
  var n = t.type;
  if (n === "Identifier")
    this.checkExport(e, t, t.start);
  else if (n === "ObjectPattern")
    for (var r = 0, s = t.properties; r < s.length; r += 1) {
      var i = s[r];
      this.checkPatternExport(e, i);
    }
  else if (n === "ArrayPattern")
    for (var u = 0, o = t.elements; u < o.length; u += 1) {
      var a = o[u];
      a && this.checkPatternExport(e, a);
    }
  else n === "Property" ? this.checkPatternExport(e, t.value) : n === "AssignmentPattern" ? this.checkPatternExport(e, t.left) : n === "RestElement" && this.checkPatternExport(e, t.argument);
};
oe.checkVariableExport = function(e, t) {
  if (e)
    for (var n = 0, r = t; n < r.length; n += 1) {
      var s = r[n];
      this.checkPatternExport(e, s.id);
    }
};
oe.shouldParseExportStatement = function() {
  return this.type.keyword === "var" || this.type.keyword === "const" || this.type.keyword === "class" || this.type.keyword === "function" || this.isLet() || this.isAsyncFunction();
};
oe.parseExportSpecifier = function(e) {
  var t = this.startNode();
  return t.local = this.parseModuleExportName(), t.exported = this.eatContextual("as") ? this.parseModuleExportName() : t.local, this.checkExport(
    e,
    t.exported,
    t.exported.start
  ), this.finishNode(t, "ExportSpecifier");
};
oe.parseExportSpecifiers = function(e) {
  var t = [], n = !0;
  for (this.expect(A.braceL); !this.eat(A.braceR); ) {
    if (n)
      n = !1;
    else if (this.expect(A.comma), this.afterTrailingComma(A.braceR))
      break;
    t.push(this.parseExportSpecifier(e));
  }
  return t;
};
oe.parseImport = function(e) {
  return this.next(), this.type === A.string ? (e.specifiers = aE, e.source = this.parseExprAtom()) : (e.specifiers = this.parseImportSpecifiers(), this.expectContextual("from"), e.source = this.type === A.string ? this.parseExprAtom() : this.unexpected()), this.options.ecmaVersion >= 16 && (e.attributes = this.parseWithClause()), this.semicolon(), this.finishNode(e, "ImportDeclaration");
};
oe.parseImportSpecifier = function() {
  var e = this.startNode();
  return e.imported = this.parseModuleExportName(), this.eatContextual("as") ? e.local = this.parseIdent() : (this.checkUnreserved(e.imported), e.local = e.imported), this.checkLValSimple(e.local, Tn), this.finishNode(e, "ImportSpecifier");
};
oe.parseImportDefaultSpecifier = function() {
  var e = this.startNode();
  return e.local = this.parseIdent(), this.checkLValSimple(e.local, Tn), this.finishNode(e, "ImportDefaultSpecifier");
};
oe.parseImportNamespaceSpecifier = function() {
  var e = this.startNode();
  return this.next(), this.expectContextual("as"), e.local = this.parseIdent(), this.checkLValSimple(e.local, Tn), this.finishNode(e, "ImportNamespaceSpecifier");
};
oe.parseImportSpecifiers = function() {
  var e = [], t = !0;
  if (this.type === A.name && (e.push(this.parseImportDefaultSpecifier()), !this.eat(A.comma)))
    return e;
  if (this.type === A.star)
    return e.push(this.parseImportNamespaceSpecifier()), e;
  for (this.expect(A.braceL); !this.eat(A.braceR); ) {
    if (t)
      t = !1;
    else if (this.expect(A.comma), this.afterTrailingComma(A.braceR))
      break;
    e.push(this.parseImportSpecifier());
  }
  return e;
};
oe.parseWithClause = function() {
  var e = [];
  if (!this.eat(A._with))
    return e;
  this.expect(A.braceL);
  for (var t = {}, n = !0; !this.eat(A.braceR); ) {
    if (n)
      n = !1;
    else if (this.expect(A.comma), this.afterTrailingComma(A.braceR))
      break;
    var r = this.parseImportAttribute(), s = r.key.type === "Identifier" ? r.key.name : r.key.value;
    Ir(t, s) && this.raiseRecoverable(r.key.start, "Duplicate attribute key '" + s + "'"), t[s] = !0, e.push(r);
  }
  return e;
};
oe.parseImportAttribute = function() {
  var e = this.startNode();
  return e.key = this.type === A.string ? this.parseExprAtom() : this.parseIdent(this.options.allowReserved !== "never"), this.expect(A.colon), this.type !== A.string && this.unexpected(), e.value = this.parseExprAtom(), this.finishNode(e, "ImportAttribute");
};
oe.parseModuleExportName = function() {
  if (this.options.ecmaVersion >= 13 && this.type === A.string) {
    var e = this.parseLiteral(this.value);
    return rE.test(e.value) && this.raise(e.start, "An export name cannot include a lone surrogate."), e;
  }
  return this.parseIdent(!0);
};
oe.adaptDirectivePrologue = function(e) {
  for (var t = 0; t < e.length && this.isDirectiveCandidate(e[t]); ++t)
    e[t].directive = e[t].expression.raw.slice(1, -1);
};
oe.isDirectiveCandidate = function(e) {
  return this.options.ecmaVersion >= 5 && e.type === "ExpressionStatement" && e.expression.type === "Literal" && typeof e.expression.value == "string" && // Reject parenthesized strings.
  (this.input[e.start] === '"' || this.input[e.start] === "'");
};
var $t = ht.prototype;
$t.toAssignable = function(e, t, n) {
  if (this.options.ecmaVersion >= 6 && e)
    switch (e.type) {
      case "Identifier":
        this.inAsync && e.name === "await" && this.raise(e.start, "Cannot use 'await' as identifier inside an async function");
        break;
      case "ObjectPattern":
      case "ArrayPattern":
      case "AssignmentPattern":
      case "RestElement":
        break;
      case "ObjectExpression":
        e.type = "ObjectPattern", n && this.checkPatternErrors(n, !0);
        for (var r = 0, s = e.properties; r < s.length; r += 1) {
          var i = s[r];
          this.toAssignable(i, t), i.type === "RestElement" && (i.argument.type === "ArrayPattern" || i.argument.type === "ObjectPattern") && this.raise(i.argument.start, "Unexpected token");
        }
        break;
      case "Property":
        e.kind !== "init" && this.raise(e.key.start, "Object pattern can't contain getter or setter"), this.toAssignable(e.value, t);
        break;
      case "ArrayExpression":
        e.type = "ArrayPattern", n && this.checkPatternErrors(n, !0), this.toAssignableList(e.elements, t);
        break;
      case "SpreadElement":
        e.type = "RestElement", this.toAssignable(e.argument, t), e.argument.type === "AssignmentPattern" && this.raise(e.argument.start, "Rest elements cannot have a default value");
        break;
      case "AssignmentExpression":
        e.operator !== "=" && this.raise(e.left.end, "Only '=' operator can be used for specifying default value."), e.type = "AssignmentPattern", delete e.operator, this.toAssignable(e.left, t);
        break;
      case "ParenthesizedExpression":
        this.toAssignable(e.expression, t, n);
        break;
      case "ChainExpression":
        this.raiseRecoverable(e.start, "Optional chaining cannot appear in left-hand side");
        break;
      case "MemberExpression":
        if (!t)
          break;
      default:
        this.raise(e.start, "Assigning to rvalue");
    }
  else n && this.checkPatternErrors(n, !0);
  return e;
};
$t.toAssignableList = function(e, t) {
  for (var n = e.length, r = 0; r < n; r++) {
    var s = e[r];
    s && this.toAssignable(s, t);
  }
  if (n) {
    var i = e[n - 1];
    this.options.ecmaVersion === 6 && t && i && i.type === "RestElement" && i.argument.type !== "Identifier" && this.unexpected(i.argument.start);
  }
  return e;
};
$t.parseSpread = function(e) {
  var t = this.startNode();
  return this.next(), t.argument = this.parseMaybeAssign(!1, e), this.finishNode(t, "SpreadElement");
};
$t.parseRestBinding = function() {
  var e = this.startNode();
  return this.next(), this.options.ecmaVersion === 6 && this.type !== A.name && this.unexpected(), e.argument = this.parseBindingAtom(), this.finishNode(e, "RestElement");
};
$t.parseBindingAtom = function() {
  if (this.options.ecmaVersion >= 6)
    switch (this.type) {
      case A.bracketL:
        var e = this.startNode();
        return this.next(), e.elements = this.parseBindingList(A.bracketR, !0, !0), this.finishNode(e, "ArrayPattern");
      case A.braceL:
        return this.parseObj(!0);
    }
  return this.parseIdent();
};
$t.parseBindingList = function(e, t, n, r) {
  for (var s = [], i = !0; !this.eat(e); )
    if (i ? i = !1 : this.expect(A.comma), t && this.type === A.comma)
      s.push(null);
    else {
      if (n && this.afterTrailingComma(e))
        break;
      if (this.type === A.ellipsis) {
        var u = this.parseRestBinding();
        this.parseBindingListItem(u), s.push(u), this.type === A.comma && this.raiseRecoverable(this.start, "Comma is not permitted after the rest element"), this.expect(e);
        break;
      } else
        s.push(this.parseAssignableListItem(r));
    }
  return s;
};
$t.parseAssignableListItem = function(e) {
  var t = this.parseMaybeDefault(this.start, this.startLoc);
  return this.parseBindingListItem(t), t;
};
$t.parseBindingListItem = function(e) {
  return e;
};
$t.parseMaybeDefault = function(e, t, n) {
  if (n = n || this.parseBindingAtom(), this.options.ecmaVersion < 6 || !this.eat(A.eq))
    return n;
  var r = this.startNodeAt(e, t);
  return r.left = n, r.right = this.parseMaybeAssign(), this.finishNode(r, "AssignmentPattern");
};
$t.checkLValSimple = function(e, t, n) {
  t === void 0 && (t = ci);
  var r = t !== ci;
  switch (e.type) {
    case "Identifier":
      this.strict && this.reservedWordsStrictBind.test(e.name) && this.raiseRecoverable(e.start, (r ? "Binding " : "Assigning to ") + e.name + " in strict mode"), r && (t === Tn && e.name === "let" && this.raiseRecoverable(e.start, "let is disallowed as a lexically bound name"), n && (Ir(n, e.name) && this.raiseRecoverable(e.start, "Argument name clash"), n[e.name] = !0), t !== rM && this.declareName(e.name, t, e.start));
      break;
    case "ChainExpression":
      this.raiseRecoverable(e.start, "Optional chaining cannot appear in left-hand side");
      break;
    case "MemberExpression":
      r && this.raiseRecoverable(e.start, "Binding member expression");
      break;
    case "ParenthesizedExpression":
      return r && this.raiseRecoverable(e.start, "Binding parenthesized expression"), this.checkLValSimple(e.expression, t, n);
    default:
      this.raise(e.start, (r ? "Binding" : "Assigning to") + " rvalue");
  }
};
$t.checkLValPattern = function(e, t, n) {
  switch (t === void 0 && (t = ci), e.type) {
    case "ObjectPattern":
      for (var r = 0, s = e.properties; r < s.length; r += 1) {
        var i = s[r];
        this.checkLValInnerPattern(i, t, n);
      }
      break;
    case "ArrayPattern":
      for (var u = 0, o = e.elements; u < o.length; u += 1) {
        var a = o[u];
        a && this.checkLValInnerPattern(a, t, n);
      }
      break;
    default:
      this.checkLValSimple(e, t, n);
  }
};
$t.checkLValInnerPattern = function(e, t, n) {
  switch (t === void 0 && (t = ci), e.type) {
    case "Property":
      this.checkLValInnerPattern(e.value, t, n);
      break;
    case "AssignmentPattern":
      this.checkLValPattern(e.left, t, n);
      break;
    case "RestElement":
      this.checkLValPattern(e.argument, t, n);
      break;
    default:
      this.checkLValPattern(e, t, n);
  }
};
var rn = function(t, n, r, s, i) {
  this.token = t, this.isExpr = !!n, this.preserveSpace = !!r, this.override = s, this.generator = !!i;
}, nt = {
  b_stat: new rn("{", !1),
  b_expr: new rn("{", !0),
  b_tmpl: new rn("${", !1),
  p_stat: new rn("(", !1),
  p_expr: new rn("(", !0),
  q_tmpl: new rn("`", !0, !0, function(e) {
    return e.tryReadTemplateToken();
  }),
  f_stat: new rn("function", !1),
  f_expr: new rn("function", !0),
  f_expr_gen: new rn("function", !0, !1, null, !0),
  f_gen: new rn("function", !1, !1, null, !0)
}, Gr = ht.prototype;
Gr.initialContext = function() {
  return [nt.b_stat];
};
Gr.curContext = function() {
  return this.context[this.context.length - 1];
};
Gr.braceIsBlock = function(e) {
  var t = this.curContext();
  return t === nt.f_expr || t === nt.f_stat ? !0 : e === A.colon && (t === nt.b_stat || t === nt.b_expr) ? !t.isExpr : e === A._return || e === A.name && this.exprAllowed ? Ut.test(this.input.slice(this.lastTokEnd, this.start)) : e === A._else || e === A.semi || e === A.eof || e === A.parenR || e === A.arrow ? !0 : e === A.braceL ? t === nt.b_stat : e === A._var || e === A._const || e === A.name ? !1 : !this.exprAllowed;
};
Gr.inGeneratorContext = function() {
  for (var e = this.context.length - 1; e >= 1; e--) {
    var t = this.context[e];
    if (t.token === "function")
      return t.generator;
  }
  return !1;
};
Gr.updateContext = function(e) {
  var t, n = this.type;
  n.keyword && e === A.dot ? this.exprAllowed = !1 : (t = n.updateContext) ? t.call(this, e) : this.exprAllowed = n.beforeExpr;
};
Gr.overrideContext = function(e) {
  this.curContext() !== e && (this.context[this.context.length - 1] = e);
};
A.parenR.updateContext = A.braceR.updateContext = function() {
  if (this.context.length === 1) {
    this.exprAllowed = !0;
    return;
  }
  var e = this.context.pop();
  e === nt.b_stat && this.curContext().token === "function" && (e = this.context.pop()), this.exprAllowed = !e.isExpr;
};
A.braceL.updateContext = function(e) {
  this.context.push(this.braceIsBlock(e) ? nt.b_stat : nt.b_expr), this.exprAllowed = !0;
};
A.dollarBraceL.updateContext = function() {
  this.context.push(nt.b_tmpl), this.exprAllowed = !0;
};
A.parenL.updateContext = function(e) {
  var t = e === A._if || e === A._for || e === A._with || e === A._while;
  this.context.push(t ? nt.p_stat : nt.p_expr), this.exprAllowed = !0;
};
A.incDec.updateContext = function() {
};
A._function.updateContext = A._class.updateContext = function(e) {
  e.beforeExpr && e !== A._else && !(e === A.semi && this.curContext() !== nt.p_stat) && !(e === A._return && Ut.test(this.input.slice(this.lastTokEnd, this.start))) && !((e === A.colon || e === A.braceL) && this.curContext() === nt.b_stat) ? this.context.push(nt.f_expr) : this.context.push(nt.f_stat), this.exprAllowed = !1;
};
A.colon.updateContext = function() {
  this.curContext().token === "function" && this.context.pop(), this.exprAllowed = !0;
};
A.backQuote.updateContext = function() {
  this.curContext() === nt.q_tmpl ? this.context.pop() : this.context.push(nt.q_tmpl), this.exprAllowed = !1;
};
A.star.updateContext = function(e) {
  if (e === A._function) {
    var t = this.context.length - 1;
    this.context[t] === nt.f_expr ? this.context[t] = nt.f_expr_gen : this.context[t] = nt.f_gen;
  }
  this.exprAllowed = !0;
};
A.name.updateContext = function(e) {
  var t = !1;
  this.options.ecmaVersion >= 6 && e !== A.dot && (this.value === "of" && !this.exprAllowed || this.value === "yield" && this.inGeneratorContext()) && (t = !0), this.exprAllowed = t;
};
var Ae = ht.prototype;
Ae.checkPropClash = function(e, t, n) {
  if (!(this.options.ecmaVersion >= 9 && e.type === "SpreadElement") && !(this.options.ecmaVersion >= 6 && (e.computed || e.method || e.shorthand))) {
    var r = e.key, s;
    switch (r.type) {
      case "Identifier":
        s = r.name;
        break;
      case "Literal":
        s = String(r.value);
        break;
      default:
        return;
    }
    var i = e.kind;
    if (this.options.ecmaVersion >= 6) {
      s === "__proto__" && i === "init" && (t.proto && (n ? n.doubleProto < 0 && (n.doubleProto = r.start) : this.raiseRecoverable(r.start, "Redefinition of __proto__ property")), t.proto = !0);
      return;
    }
    s = "$" + s;
    var u = t[s];
    if (u) {
      var o;
      i === "init" ? o = this.strict && u.init || u.get || u.set : o = u.init || u[i], o && this.raiseRecoverable(r.start, "Redefinition of property");
    } else
      u = t[s] = {
        init: !1,
        get: !1,
        set: !1
      };
    u[i] = !0;
  }
};
Ae.parseExpression = function(e, t) {
  var n = this.start, r = this.startLoc, s = this.parseMaybeAssign(e, t);
  if (this.type === A.comma) {
    var i = this.startNodeAt(n, r);
    for (i.expressions = [s]; this.eat(A.comma); )
      i.expressions.push(this.parseMaybeAssign(e, t));
    return this.finishNode(i, "SequenceExpression");
  }
  return s;
};
Ae.parseMaybeAssign = function(e, t, n) {
  if (this.isContextual("yield")) {
    if (this.inGenerator)
      return this.parseYield(e);
    this.exprAllowed = !1;
  }
  var r = !1, s = -1, i = -1, u = -1;
  t ? (s = t.parenthesizedAssign, i = t.trailingComma, u = t.doubleProto, t.parenthesizedAssign = t.trailingComma = -1) : (t = new wi(), r = !0);
  var o = this.start, a = this.startLoc;
  (this.type === A.parenL || this.type === A.name) && (this.potentialArrowAt = this.start, this.potentialArrowInForAwait = e === "await");
  var c = this.parseMaybeConditional(e, t);
  if (n && (c = n.call(this, c, o, a)), this.type.isAssign) {
    var l = this.startNodeAt(o, a);
    return l.operator = this.value, this.type === A.eq && (c = this.toAssignable(c, !1, t)), r || (t.parenthesizedAssign = t.trailingComma = t.doubleProto = -1), t.shorthandAssign >= c.start && (t.shorthandAssign = -1), this.type === A.eq ? this.checkLValPattern(c) : this.checkLValSimple(c), l.left = c, this.next(), l.right = this.parseMaybeAssign(e), u > -1 && (t.doubleProto = u), this.finishNode(l, "AssignmentExpression");
  } else
    r && this.checkExpressionErrors(t, !0);
  return s > -1 && (t.parenthesizedAssign = s), i > -1 && (t.trailingComma = i), c;
};
Ae.parseMaybeConditional = function(e, t) {
  var n = this.start, r = this.startLoc, s = this.parseExprOps(e, t);
  if (this.checkExpressionErrors(t))
    return s;
  if (this.eat(A.question)) {
    var i = this.startNodeAt(n, r);
    return i.test = s, i.consequent = this.parseMaybeAssign(), this.expect(A.colon), i.alternate = this.parseMaybeAssign(e), this.finishNode(i, "ConditionalExpression");
  }
  return s;
};
Ae.parseExprOps = function(e, t) {
  var n = this.start, r = this.startLoc, s = this.parseMaybeUnary(t, !1, !1, e);
  return this.checkExpressionErrors(t) || s.start === n && s.type === "ArrowFunctionExpression" ? s : this.parseExprOp(s, n, r, -1, e);
};
Ae.parseExprOp = function(e, t, n, r, s) {
  var i = this.type.binop;
  if (i != null && (!s || this.type !== A._in) && i > r) {
    var u = this.type === A.logicalOR || this.type === A.logicalAND, o = this.type === A.coalesce;
    o && (i = A.logicalAND.binop);
    var a = this.value;
    this.next();
    var c = this.start, l = this.startLoc, p = this.parseExprOp(this.parseMaybeUnary(null, !1, !1, s), c, l, i, s), d = this.buildBinary(t, n, e, p, a, u || o);
    return (u && this.type === A.coalesce || o && (this.type === A.logicalOR || this.type === A.logicalAND)) && this.raiseRecoverable(this.start, "Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses"), this.parseExprOp(d, t, n, r, s);
  }
  return e;
};
Ae.buildBinary = function(e, t, n, r, s, i) {
  r.type === "PrivateIdentifier" && this.raise(r.start, "Private identifier can only be left side of binary expression");
  var u = this.startNodeAt(e, t);
  return u.left = n, u.operator = s, u.right = r, this.finishNode(u, i ? "LogicalExpression" : "BinaryExpression");
};
Ae.parseMaybeUnary = function(e, t, n, r) {
  var s = this.start, i = this.startLoc, u;
  if (this.isContextual("await") && this.canAwait)
    u = this.parseAwait(r), t = !0;
  else if (this.type.prefix) {
    var o = this.startNode(), a = this.type === A.incDec;
    o.operator = this.value, o.prefix = !0, this.next(), o.argument = this.parseMaybeUnary(null, !0, a, r), this.checkExpressionErrors(e, !0), a ? this.checkLValSimple(o.argument) : this.strict && o.operator === "delete" && iM(o.argument) ? this.raiseRecoverable(o.start, "Deleting local variable in strict mode") : o.operator === "delete" && io(o.argument) ? this.raiseRecoverable(o.start, "Private fields can not be deleted") : t = !0, u = this.finishNode(o, a ? "UpdateExpression" : "UnaryExpression");
  } else if (!t && this.type === A.privateId)
    (r || this.privateNameStack.length === 0) && this.options.checkPrivateFields && this.unexpected(), u = this.parsePrivateIdent(), this.type !== A._in && this.unexpected();
  else {
    if (u = this.parseExprSubscripts(e, r), this.checkExpressionErrors(e))
      return u;
    for (; this.type.postfix && !this.canInsertSemicolon(); ) {
      var c = this.startNodeAt(s, i);
      c.operator = this.value, c.prefix = !1, c.argument = u, this.checkLValSimple(u), this.next(), u = this.finishNode(c, "UpdateExpression");
    }
  }
  if (!n && this.eat(A.starstar))
    if (t)
      this.unexpected(this.lastTokStart);
    else
      return this.buildBinary(s, i, u, this.parseMaybeUnary(null, !1, !1, r), "**", !1);
  else
    return u;
};
function iM(e) {
  return e.type === "Identifier" || e.type === "ParenthesizedExpression" && iM(e.expression);
}
function io(e) {
  return e.type === "MemberExpression" && e.property.type === "PrivateIdentifier" || e.type === "ChainExpression" && io(e.expression) || e.type === "ParenthesizedExpression" && io(e.expression);
}
Ae.parseExprSubscripts = function(e, t) {
  var n = this.start, r = this.startLoc, s = this.parseExprAtom(e, t);
  if (s.type === "ArrowFunctionExpression" && this.input.slice(this.lastTokStart, this.lastTokEnd) !== ")")
    return s;
  var i = this.parseSubscripts(s, n, r, !1, t);
  return e && i.type === "MemberExpression" && (e.parenthesizedAssign >= i.start && (e.parenthesizedAssign = -1), e.parenthesizedBind >= i.start && (e.parenthesizedBind = -1), e.trailingComma >= i.start && (e.trailingComma = -1)), i;
};
Ae.parseSubscripts = function(e, t, n, r, s) {
  for (var i = this.options.ecmaVersion >= 8 && e.type === "Identifier" && e.name === "async" && this.lastTokEnd === e.end && !this.canInsertSemicolon() && e.end - e.start === 5 && this.potentialArrowAt === e.start, u = !1; ; ) {
    var o = this.parseSubscript(e, t, n, r, i, u, s);
    if (o.optional && (u = !0), o === e || o.type === "ArrowFunctionExpression") {
      if (u) {
        var a = this.startNodeAt(t, n);
        a.expression = o, o = this.finishNode(a, "ChainExpression");
      }
      return o;
    }
    e = o;
  }
};
Ae.shouldParseAsyncArrow = function() {
  return !this.canInsertSemicolon() && this.eat(A.arrow);
};
Ae.parseSubscriptAsyncArrow = function(e, t, n, r) {
  return this.parseArrowExpression(this.startNodeAt(e, t), n, !0, r);
};
Ae.parseSubscript = function(e, t, n, r, s, i, u) {
  var o = this.options.ecmaVersion >= 11, a = o && this.eat(A.questionDot);
  r && a && this.raise(this.lastTokStart, "Optional chaining cannot appear in the callee of new expressions");
  var c = this.eat(A.bracketL);
  if (c || a && this.type !== A.parenL && this.type !== A.backQuote || this.eat(A.dot)) {
    var l = this.startNodeAt(t, n);
    l.object = e, c ? (l.property = this.parseExpression(), this.expect(A.bracketR)) : this.type === A.privateId && e.type !== "Super" ? l.property = this.parsePrivateIdent() : l.property = this.parseIdent(this.options.allowReserved !== "never"), l.computed = !!c, o && (l.optional = a), e = this.finishNode(l, "MemberExpression");
  } else if (!r && this.eat(A.parenL)) {
    var p = new wi(), d = this.yieldPos, g = this.awaitPos, M = this.awaitIdentPos;
    this.yieldPos = 0, this.awaitPos = 0, this.awaitIdentPos = 0;
    var v = this.parseExprList(A.parenR, this.options.ecmaVersion >= 8, !1, p);
    if (s && !a && this.shouldParseAsyncArrow())
      return this.checkPatternErrors(p, !1), this.checkYieldAwaitInDefaultParams(), this.awaitIdentPos > 0 && this.raise(this.awaitIdentPos, "Cannot use 'await' as identifier inside an async function"), this.yieldPos = d, this.awaitPos = g, this.awaitIdentPos = M, this.parseSubscriptAsyncArrow(t, n, v, u);
    this.checkExpressionErrors(p, !0), this.yieldPos = d || this.yieldPos, this.awaitPos = g || this.awaitPos, this.awaitIdentPos = M || this.awaitIdentPos;
    var P = this.startNodeAt(t, n);
    P.callee = e, P.arguments = v, o && (P.optional = a), e = this.finishNode(P, "CallExpression");
  } else if (this.type === A.backQuote) {
    (a || i) && this.raise(this.start, "Optional chaining cannot appear in the tag of tagged template expressions");
    var V = this.startNodeAt(t, n);
    V.tag = e, V.quasi = this.parseTemplate({ isTagged: !0 }), e = this.finishNode(V, "TaggedTemplateExpression");
  }
  return e;
};
Ae.parseExprAtom = function(e, t, n) {
  this.type === A.slash && this.readRegexp();
  var r, s = this.potentialArrowAt === this.start;
  switch (this.type) {
    case A._super:
      return this.allowSuper || this.raise(this.start, "'super' keyword outside a method"), r = this.startNode(), this.next(), this.type === A.parenL && !this.allowDirectSuper && this.raise(r.start, "super() call outside constructor of a subclass"), this.type !== A.dot && this.type !== A.bracketL && this.type !== A.parenL && this.unexpected(), this.finishNode(r, "Super");
    case A._this:
      return r = this.startNode(), this.next(), this.finishNode(r, "ThisExpression");
    case A.name:
      var i = this.start, u = this.startLoc, o = this.containsEsc, a = this.parseIdent(!1);
      if (this.options.ecmaVersion >= 8 && !o && a.name === "async" && !this.canInsertSemicolon() && this.eat(A._function))
        return this.overrideContext(nt.f_expr), this.parseFunction(this.startNodeAt(i, u), 0, !1, !0, t);
      if (s && !this.canInsertSemicolon()) {
        if (this.eat(A.arrow))
          return this.parseArrowExpression(this.startNodeAt(i, u), [a], !1, t);
        if (this.options.ecmaVersion >= 8 && a.name === "async" && this.type === A.name && !o && (!this.potentialArrowInForAwait || this.value !== "of" || this.containsEsc))
          return a = this.parseIdent(!1), (this.canInsertSemicolon() || !this.eat(A.arrow)) && this.unexpected(), this.parseArrowExpression(this.startNodeAt(i, u), [a], !0, t);
      }
      return a;
    case A.regexp:
      var c = this.value;
      return r = this.parseLiteral(c.value), r.regex = { pattern: c.pattern, flags: c.flags }, r;
    case A.num:
    case A.string:
      return this.parseLiteral(this.value);
    case A._null:
    case A._true:
    case A._false:
      return r = this.startNode(), r.value = this.type === A._null ? null : this.type === A._true, r.raw = this.type.keyword, this.next(), this.finishNode(r, "Literal");
    case A.parenL:
      var l = this.start, p = this.parseParenAndDistinguishExpression(s, t);
      return e && (e.parenthesizedAssign < 0 && !this.isSimpleAssignTarget(p) && (e.parenthesizedAssign = l), e.parenthesizedBind < 0 && (e.parenthesizedBind = l)), p;
    case A.bracketL:
      return r = this.startNode(), this.next(), r.elements = this.parseExprList(A.bracketR, !0, !0, e), this.finishNode(r, "ArrayExpression");
    case A.braceL:
      return this.overrideContext(nt.b_expr), this.parseObj(!1, e);
    case A._function:
      return r = this.startNode(), this.next(), this.parseFunction(r, 0);
    case A._class:
      return this.parseClass(this.startNode(), !1);
    case A._new:
      return this.parseNew();
    case A.backQuote:
      return this.parseTemplate();
    case A._import:
      return this.options.ecmaVersion >= 11 ? this.parseExprImport(n) : this.unexpected();
    default:
      return this.parseExprAtomDefault();
  }
};
Ae.parseExprAtomDefault = function() {
  this.unexpected();
};
Ae.parseExprImport = function(e) {
  var t = this.startNode();
  if (this.containsEsc && this.raiseRecoverable(this.start, "Escape sequence in keyword import"), this.next(), this.type === A.parenL && !e)
    return this.parseDynamicImport(t);
  if (this.type === A.dot) {
    var n = this.startNodeAt(t.start, t.loc && t.loc.start);
    return n.name = "import", t.meta = this.finishNode(n, "Identifier"), this.parseImportMeta(t);
  } else
    this.unexpected();
};
Ae.parseDynamicImport = function(e) {
  if (this.next(), e.source = this.parseMaybeAssign(), this.options.ecmaVersion >= 16)
    this.eat(A.parenR) ? e.options = null : (this.expect(A.comma), this.afterTrailingComma(A.parenR) ? e.options = null : (e.options = this.parseMaybeAssign(), this.eat(A.parenR) || (this.expect(A.comma), this.afterTrailingComma(A.parenR) || this.unexpected())));
  else if (!this.eat(A.parenR)) {
    var t = this.start;
    this.eat(A.comma) && this.eat(A.parenR) ? this.raiseRecoverable(t, "Trailing comma is not allowed in import()") : this.unexpected(t);
  }
  return this.finishNode(e, "ImportExpression");
};
Ae.parseImportMeta = function(e) {
  this.next();
  var t = this.containsEsc;
  return e.property = this.parseIdent(!0), e.property.name !== "meta" && this.raiseRecoverable(e.property.start, "The only valid meta property for import is 'import.meta'"), t && this.raiseRecoverable(e.start, "'import.meta' must not contain escaped characters"), this.options.sourceType !== "module" && !this.options.allowImportExportEverywhere && this.raiseRecoverable(e.start, "Cannot use 'import.meta' outside a module"), this.finishNode(e, "MetaProperty");
};
Ae.parseLiteral = function(e) {
  var t = this.startNode();
  return t.value = e, t.raw = this.input.slice(this.start, this.end), t.raw.charCodeAt(t.raw.length - 1) === 110 && (t.bigint = t.raw.slice(0, -1).replace(/_/g, "")), this.next(), this.finishNode(t, "Literal");
};
Ae.parseParenExpression = function() {
  this.expect(A.parenL);
  var e = this.parseExpression();
  return this.expect(A.parenR), e;
};
Ae.shouldParseArrow = function(e) {
  return !this.canInsertSemicolon();
};
Ae.parseParenAndDistinguishExpression = function(e, t) {
  var n = this.start, r = this.startLoc, s, i = this.options.ecmaVersion >= 8;
  if (this.options.ecmaVersion >= 6) {
    this.next();
    var u = this.start, o = this.startLoc, a = [], c = !0, l = !1, p = new wi(), d = this.yieldPos, g = this.awaitPos, M;
    for (this.yieldPos = 0, this.awaitPos = 0; this.type !== A.parenR; )
      if (c ? c = !1 : this.expect(A.comma), i && this.afterTrailingComma(A.parenR, !0)) {
        l = !0;
        break;
      } else if (this.type === A.ellipsis) {
        M = this.start, a.push(this.parseParenItem(this.parseRestBinding())), this.type === A.comma && this.raiseRecoverable(
          this.start,
          "Comma is not permitted after the rest element"
        );
        break;
      } else
        a.push(this.parseMaybeAssign(!1, p, this.parseParenItem));
    var v = this.lastTokEnd, P = this.lastTokEndLoc;
    if (this.expect(A.parenR), e && this.shouldParseArrow(a) && this.eat(A.arrow))
      return this.checkPatternErrors(p, !1), this.checkYieldAwaitInDefaultParams(), this.yieldPos = d, this.awaitPos = g, this.parseParenArrowList(n, r, a, t);
    (!a.length || l) && this.unexpected(this.lastTokStart), M && this.unexpected(M), this.checkExpressionErrors(p, !0), this.yieldPos = d || this.yieldPos, this.awaitPos = g || this.awaitPos, a.length > 1 ? (s = this.startNodeAt(u, o), s.expressions = a, this.finishNodeAt(s, "SequenceExpression", v, P)) : s = a[0];
  } else
    s = this.parseParenExpression();
  if (this.options.preserveParens) {
    var V = this.startNodeAt(n, r);
    return V.expression = s, this.finishNode(V, "ParenthesizedExpression");
  } else
    return s;
};
Ae.parseParenItem = function(e) {
  return e;
};
Ae.parseParenArrowList = function(e, t, n, r) {
  return this.parseArrowExpression(this.startNodeAt(e, t), n, !1, r);
};
var lE = [];
Ae.parseNew = function() {
  this.containsEsc && this.raiseRecoverable(this.start, "Escape sequence in keyword new");
  var e = this.startNode();
  if (this.next(), this.options.ecmaVersion >= 6 && this.type === A.dot) {
    var t = this.startNodeAt(e.start, e.loc && e.loc.start);
    t.name = "new", e.meta = this.finishNode(t, "Identifier"), this.next();
    var n = this.containsEsc;
    return e.property = this.parseIdent(!0), e.property.name !== "target" && this.raiseRecoverable(e.property.start, "The only valid meta property for new is 'new.target'"), n && this.raiseRecoverable(e.start, "'new.target' must not contain escaped characters"), this.allowNewDotTarget || this.raiseRecoverable(e.start, "'new.target' can only be used in functions and class static block"), this.finishNode(e, "MetaProperty");
  }
  var r = this.start, s = this.startLoc;
  return e.callee = this.parseSubscripts(this.parseExprAtom(null, !1, !0), r, s, !0, !1), this.eat(A.parenL) ? e.arguments = this.parseExprList(A.parenR, this.options.ecmaVersion >= 8, !1) : e.arguments = lE, this.finishNode(e, "NewExpression");
};
Ae.parseTemplateElement = function(e) {
  var t = e.isTagged, n = this.startNode();
  return this.type === A.invalidTemplate ? (t || this.raiseRecoverable(this.start, "Bad escape sequence in untagged template literal"), n.value = {
    raw: this.value.replace(/\r\n?/g, `
`),
    cooked: null
  }) : n.value = {
    raw: this.input.slice(this.start, this.end).replace(/\r\n?/g, `
`),
    cooked: this.value
  }, this.next(), n.tail = this.type === A.backQuote, this.finishNode(n, "TemplateElement");
};
Ae.parseTemplate = function(e) {
  e === void 0 && (e = {});
  var t = e.isTagged;
  t === void 0 && (t = !1);
  var n = this.startNode();
  this.next(), n.expressions = [];
  var r = this.parseTemplateElement({ isTagged: t });
  for (n.quasis = [r]; !r.tail; )
    this.type === A.eof && this.raise(this.pos, "Unterminated template literal"), this.expect(A.dollarBraceL), n.expressions.push(this.parseExpression()), this.expect(A.braceR), n.quasis.push(r = this.parseTemplateElement({ isTagged: t }));
  return this.next(), this.finishNode(n, "TemplateLiteral");
};
Ae.isAsyncProp = function(e) {
  return !e.computed && e.key.type === "Identifier" && e.key.name === "async" && (this.type === A.name || this.type === A.num || this.type === A.string || this.type === A.bracketL || this.type.keyword || this.options.ecmaVersion >= 9 && this.type === A.star) && !Ut.test(this.input.slice(this.lastTokEnd, this.start));
};
Ae.parseObj = function(e, t) {
  var n = this.startNode(), r = !0, s = {};
  for (n.properties = [], this.next(); !this.eat(A.braceR); ) {
    if (r)
      r = !1;
    else if (this.expect(A.comma), this.options.ecmaVersion >= 5 && this.afterTrailingComma(A.braceR))
      break;
    var i = this.parseProperty(e, t);
    e || this.checkPropClash(i, s, t), n.properties.push(i);
  }
  return this.finishNode(n, e ? "ObjectPattern" : "ObjectExpression");
};
Ae.parseProperty = function(e, t) {
  var n = this.startNode(), r, s, i, u;
  if (this.options.ecmaVersion >= 9 && this.eat(A.ellipsis))
    return e ? (n.argument = this.parseIdent(!1), this.type === A.comma && this.raiseRecoverable(this.start, "Comma is not permitted after the rest element"), this.finishNode(n, "RestElement")) : (n.argument = this.parseMaybeAssign(!1, t), this.type === A.comma && t && t.trailingComma < 0 && (t.trailingComma = this.start), this.finishNode(n, "SpreadElement"));
  this.options.ecmaVersion >= 6 && (n.method = !1, n.shorthand = !1, (e || t) && (i = this.start, u = this.startLoc), e || (r = this.eat(A.star)));
  var o = this.containsEsc;
  return this.parsePropertyName(n), !e && !o && this.options.ecmaVersion >= 8 && !r && this.isAsyncProp(n) ? (s = !0, r = this.options.ecmaVersion >= 9 && this.eat(A.star), this.parsePropertyName(n)) : s = !1, this.parsePropertyValue(n, e, r, s, i, u, t, o), this.finishNode(n, "Property");
};
Ae.parseGetterSetter = function(e) {
  e.kind = e.key.name, this.parsePropertyName(e), e.value = this.parseMethod(!1);
  var t = e.kind === "get" ? 0 : 1;
  if (e.value.params.length !== t) {
    var n = e.value.start;
    e.kind === "get" ? this.raiseRecoverable(n, "getter should have no params") : this.raiseRecoverable(n, "setter should have exactly one param");
  } else
    e.kind === "set" && e.value.params[0].type === "RestElement" && this.raiseRecoverable(e.value.params[0].start, "Setter cannot use rest params");
};
Ae.parsePropertyValue = function(e, t, n, r, s, i, u, o) {
  (n || r) && this.type === A.colon && this.unexpected(), this.eat(A.colon) ? (e.value = t ? this.parseMaybeDefault(this.start, this.startLoc) : this.parseMaybeAssign(!1, u), e.kind = "init") : this.options.ecmaVersion >= 6 && this.type === A.parenL ? (t && this.unexpected(), e.kind = "init", e.method = !0, e.value = this.parseMethod(n, r)) : !t && !o && this.options.ecmaVersion >= 5 && !e.computed && e.key.type === "Identifier" && (e.key.name === "get" || e.key.name === "set") && this.type !== A.comma && this.type !== A.braceR && this.type !== A.eq ? ((n || r) && this.unexpected(), this.parseGetterSetter(e)) : this.options.ecmaVersion >= 6 && !e.computed && e.key.type === "Identifier" ? ((n || r) && this.unexpected(), this.checkUnreserved(e.key), e.key.name === "await" && !this.awaitIdentPos && (this.awaitIdentPos = s), e.kind = "init", t ? e.value = this.parseMaybeDefault(s, i, this.copyNode(e.key)) : this.type === A.eq && u ? (u.shorthandAssign < 0 && (u.shorthandAssign = this.start), e.value = this.parseMaybeDefault(s, i, this.copyNode(e.key))) : e.value = this.copyNode(e.key), e.shorthand = !0) : this.unexpected();
};
Ae.parsePropertyName = function(e) {
  if (this.options.ecmaVersion >= 6) {
    if (this.eat(A.bracketL))
      return e.computed = !0, e.key = this.parseMaybeAssign(), this.expect(A.bracketR), e.key;
    e.computed = !1;
  }
  return e.key = this.type === A.num || this.type === A.string ? this.parseExprAtom() : this.parseIdent(this.options.allowReserved !== "never");
};
Ae.initFunction = function(e) {
  e.id = null, this.options.ecmaVersion >= 6 && (e.generator = e.expression = !1), this.options.ecmaVersion >= 8 && (e.async = !1);
};
Ae.parseMethod = function(e, t, n) {
  var r = this.startNode(), s = this.yieldPos, i = this.awaitPos, u = this.awaitIdentPos;
  return this.initFunction(r), this.options.ecmaVersion >= 6 && (r.generator = e), this.options.ecmaVersion >= 8 && (r.async = !!t), this.yieldPos = 0, this.awaitPos = 0, this.awaitIdentPos = 0, this.enterScope(Ca(t, r.generator) | Aa | (n ? eM : 0)), this.expect(A.parenL), r.params = this.parseBindingList(A.parenR, !1, this.options.ecmaVersion >= 8), this.checkYieldAwaitInDefaultParams(), this.parseFunctionBody(r, !1, !0, !1), this.yieldPos = s, this.awaitPos = i, this.awaitIdentPos = u, this.finishNode(r, "FunctionExpression");
};
Ae.parseArrowExpression = function(e, t, n, r) {
  var s = this.yieldPos, i = this.awaitPos, u = this.awaitIdentPos;
  return this.enterScope(Ca(n, !1) | J3), this.initFunction(e), this.options.ecmaVersion >= 8 && (e.async = !!n), this.yieldPos = 0, this.awaitPos = 0, this.awaitIdentPos = 0, e.params = this.toAssignableList(t, !0), this.parseFunctionBody(e, !0, !1, r), this.yieldPos = s, this.awaitPos = i, this.awaitIdentPos = u, this.finishNode(e, "ArrowFunctionExpression");
};
Ae.parseFunctionBody = function(e, t, n, r) {
  var s = t && this.type !== A.braceL, i = this.strict, u = !1;
  if (s)
    e.body = this.parseMaybeAssign(r), e.expression = !0, this.checkParams(e, !1);
  else {
    var o = this.options.ecmaVersion >= 7 && !this.isSimpleParamList(e.params);
    (!i || o) && (u = this.strictDirective(this.end), u && o && this.raiseRecoverable(e.start, "Illegal 'use strict' directive in function with non-simple parameter list"));
    var a = this.labels;
    this.labels = [], u && (this.strict = !0), this.checkParams(e, !i && !u && !t && !n && this.isSimpleParamList(e.params)), this.strict && e.id && this.checkLValSimple(e.id, rM), e.body = this.parseBlock(!1, void 0, u && !i), e.expression = !1, this.adaptDirectivePrologue(e.body.body), this.labels = a;
  }
  this.exitScope();
};
Ae.isSimpleParamList = function(e) {
  for (var t = 0, n = e; t < n.length; t += 1) {
    var r = n[t];
    if (r.type !== "Identifier")
      return !1;
  }
  return !0;
};
Ae.checkParams = function(e, t) {
  for (var n = /* @__PURE__ */ Object.create(null), r = 0, s = e.params; r < s.length; r += 1) {
    var i = s[r];
    this.checkLValInnerPattern(i, Pa, t ? null : n);
  }
};
Ae.parseExprList = function(e, t, n, r) {
  for (var s = [], i = !0; !this.eat(e); ) {
    if (i)
      i = !1;
    else if (this.expect(A.comma), t && this.afterTrailingComma(e))
      break;
    var u = void 0;
    n && this.type === A.comma ? u = null : this.type === A.ellipsis ? (u = this.parseSpread(r), r && this.type === A.comma && r.trailingComma < 0 && (r.trailingComma = this.start)) : u = this.parseMaybeAssign(!1, r), s.push(u);
  }
  return s;
};
Ae.checkUnreserved = function(e) {
  var t = e.start, n = e.end, r = e.name;
  if (this.inGenerator && r === "yield" && this.raiseRecoverable(t, "Cannot use 'yield' as identifier inside a generator"), this.inAsync && r === "await" && this.raiseRecoverable(t, "Cannot use 'await' as identifier inside an async function"), this.currentThisScope().inClassFieldInit && r === "arguments" && this.raiseRecoverable(t, "Cannot use 'arguments' in class field initializer"), this.inClassStaticBlock && (r === "arguments" || r === "await") && this.raise(t, "Cannot use " + r + " in class static initialization block"), this.keywords.test(r) && this.raise(t, "Unexpected keyword '" + r + "'"), !(this.options.ecmaVersion < 6 && this.input.slice(t, n).indexOf("\\") !== -1)) {
    var s = this.strict ? this.reservedWordsStrict : this.reservedWords;
    s.test(r) && (!this.inAsync && r === "await" && this.raiseRecoverable(t, "Cannot use keyword 'await' outside an async function"), this.raiseRecoverable(t, "The keyword '" + r + "' is reserved"));
  }
};
Ae.parseIdent = function(e) {
  var t = this.parseIdentNode();
  return this.next(!!e), this.finishNode(t, "Identifier"), e || (this.checkUnreserved(t), t.name === "await" && !this.awaitIdentPos && (this.awaitIdentPos = t.start)), t;
};
Ae.parseIdentNode = function() {
  var e = this.startNode();
  return this.type === A.name ? e.name = this.value : this.type.keyword ? (e.name = this.type.keyword, (e.name === "class" || e.name === "function") && (this.lastTokEnd !== this.lastTokStart + 1 || this.input.charCodeAt(this.lastTokStart) !== 46) && this.context.pop(), this.type = A.name) : this.unexpected(), e;
};
Ae.parsePrivateIdent = function() {
  var e = this.startNode();
  return this.type === A.privateId ? e.name = this.value : this.unexpected(), this.next(), this.finishNode(e, "PrivateIdentifier"), this.options.checkPrivateFields && (this.privateNameStack.length === 0 ? this.raise(e.start, "Private field '#" + e.name + "' must be declared in an enclosing class") : this.privateNameStack[this.privateNameStack.length - 1].used.push(e)), e;
};
Ae.parseYield = function(e) {
  this.yieldPos || (this.yieldPos = this.start);
  var t = this.startNode();
  return this.next(), this.type === A.semi || this.canInsertSemicolon() || this.type !== A.star && !this.type.startsExpr ? (t.delegate = !1, t.argument = null) : (t.delegate = this.eat(A.star), t.argument = this.parseMaybeAssign(e)), this.finishNode(t, "YieldExpression");
};
Ae.parseAwait = function(e) {
  this.awaitPos || (this.awaitPos = this.start);
  var t = this.startNode();
  return this.next(), t.argument = this.parseMaybeUnary(null, !0, !1, e), this.finishNode(t, "AwaitExpression");
};
var hi = ht.prototype;
hi.raise = function(e, t) {
  var n = U3(this.input, e);
  t += " (" + n.line + ":" + n.column + ")";
  var r = new SyntaxError(t);
  throw r.pos = e, r.loc = n, r.raisedAt = this.pos, r;
};
hi.raiseRecoverable = hi.raise;
hi.curPosition = function() {
  if (this.options.locations)
    return new Cs(this.curLine, this.pos - this.lineStart);
};
var Jn = ht.prototype, hE = function(t) {
  this.flags = t, this.var = [], this.lexical = [], this.functions = [], this.inClassFieldInit = !1;
};
Jn.enterScope = function(e) {
  this.scopeStack.push(new hE(e));
};
Jn.exitScope = function() {
  this.scopeStack.pop();
};
Jn.treatFunctionsAsVarInScope = function(e) {
  return e.flags & Zr || !this.inModule && e.flags & Ps;
};
Jn.declareName = function(e, t, n) {
  var r = !1;
  if (t === Tn) {
    var s = this.currentScope();
    r = s.lexical.indexOf(e) > -1 || s.functions.indexOf(e) > -1 || s.var.indexOf(e) > -1, s.lexical.push(e), this.inModule && s.flags & Ps && delete this.undefinedExports[e];
  } else if (t === nM) {
    var i = this.currentScope();
    i.lexical.push(e);
  } else if (t === tM) {
    var u = this.currentScope();
    this.treatFunctionsAsVar ? r = u.lexical.indexOf(e) > -1 : r = u.lexical.indexOf(e) > -1 || u.var.indexOf(e) > -1, u.functions.push(e);
  } else
    for (var o = this.scopeStack.length - 1; o >= 0; --o) {
      var a = this.scopeStack[o];
      if (a.lexical.indexOf(e) > -1 && !(a.flags & Q3 && a.lexical[0] === e) || !this.treatFunctionsAsVarInScope(a) && a.functions.indexOf(e) > -1) {
        r = !0;
        break;
      }
      if (a.var.push(e), this.inModule && a.flags & Ps && delete this.undefinedExports[e], a.flags & va)
        break;
    }
  r && this.raiseRecoverable(n, "Identifier '" + e + "' has already been declared");
};
Jn.checkLocalExport = function(e) {
  this.scopeStack[0].lexical.indexOf(e.name) === -1 && this.scopeStack[0].var.indexOf(e.name) === -1 && (this.undefinedExports[e.name] = e);
};
Jn.currentScope = function() {
  return this.scopeStack[this.scopeStack.length - 1];
};
Jn.currentVarScope = function() {
  for (var e = this.scopeStack.length - 1; ; e--) {
    var t = this.scopeStack[e];
    if (t.flags & va)
      return t;
  }
};
Jn.currentThisScope = function() {
  for (var e = this.scopeStack.length - 1; ; e--) {
    var t = this.scopeStack[e];
    if (t.flags & va && !(t.flags & J3))
      return t;
  }
};
var Si = function(t, n, r) {
  this.type = "", this.start = n, this.end = 0, t.options.locations && (this.loc = new Ei(t, r)), t.options.directSourceFile && (this.sourceFile = t.options.directSourceFile), t.options.ranges && (this.range = [n, 0]);
}, _s = ht.prototype;
_s.startNode = function() {
  return new Si(this, this.start, this.startLoc);
};
_s.startNodeAt = function(e, t) {
  return new Si(this, e, t);
};
function uM(e, t, n, r) {
  return e.type = t, e.end = n, this.options.locations && (e.loc.end = r), this.options.ranges && (e.range[1] = n), e;
}
_s.finishNode = function(e, t) {
  return uM.call(this, e, t, this.lastTokEnd, this.lastTokEndLoc);
};
_s.finishNodeAt = function(e, t, n, r) {
  return uM.call(this, e, t, n, r);
};
_s.copyNode = function(e) {
  var t = new Si(this, e.start, this.startLoc);
  for (var n in e)
    t[n] = e[n];
  return t;
};
var fE = "Gara Garay Gukh Gurung_Khema Hrkt Katakana_Or_Hiragana Kawi Kirat_Rai Krai Nag_Mundari Nagm Ol_Onal Onao Sunu Sunuwar Todhri Todr Tulu_Tigalari Tutg Unknown Zzzz", oM = "ASCII ASCII_Hex_Digit AHex Alphabetic Alpha Any Assigned Bidi_Control Bidi_C Bidi_Mirrored Bidi_M Case_Ignorable CI Cased Changes_When_Casefolded CWCF Changes_When_Casemapped CWCM Changes_When_Lowercased CWL Changes_When_NFKC_Casefolded CWKCF Changes_When_Titlecased CWT Changes_When_Uppercased CWU Dash Default_Ignorable_Code_Point DI Deprecated Dep Diacritic Dia Emoji Emoji_Component Emoji_Modifier Emoji_Modifier_Base Emoji_Presentation Extender Ext Grapheme_Base Gr_Base Grapheme_Extend Gr_Ext Hex_Digit Hex IDS_Binary_Operator IDSB IDS_Trinary_Operator IDST ID_Continue IDC ID_Start IDS Ideographic Ideo Join_Control Join_C Logical_Order_Exception LOE Lowercase Lower Math Noncharacter_Code_Point NChar Pattern_Syntax Pat_Syn Pattern_White_Space Pat_WS Quotation_Mark QMark Radical Regional_Indicator RI Sentence_Terminal STerm Soft_Dotted SD Terminal_Punctuation Term Unified_Ideograph UIdeo Uppercase Upper Variation_Selector VS White_Space space XID_Continue XIDC XID_Start XIDS", aM = oM + " Extended_Pictographic", cM = aM, lM = cM + " EBase EComp EMod EPres ExtPict", hM = lM, pE = hM, dE = {
  9: oM,
  10: aM,
  11: cM,
  12: lM,
  13: hM,
  14: pE
}, mE = "Basic_Emoji Emoji_Keycap_Sequence RGI_Emoji_Modifier_Sequence RGI_Emoji_Flag_Sequence RGI_Emoji_Tag_Sequence RGI_Emoji_ZWJ_Sequence RGI_Emoji", gE = {
  9: "",
  10: "",
  11: "",
  12: "",
  13: "",
  14: mE
}, Wc = "Cased_Letter LC Close_Punctuation Pe Connector_Punctuation Pc Control Cc cntrl Currency_Symbol Sc Dash_Punctuation Pd Decimal_Number Nd digit Enclosing_Mark Me Final_Punctuation Pf Format Cf Initial_Punctuation Pi Letter L Letter_Number Nl Line_Separator Zl Lowercase_Letter Ll Mark M Combining_Mark Math_Symbol Sm Modifier_Letter Lm Modifier_Symbol Sk Nonspacing_Mark Mn Number N Open_Punctuation Ps Other C Other_Letter Lo Other_Number No Other_Punctuation Po Other_Symbol So Paragraph_Separator Zp Private_Use Co Punctuation P punct Separator Z Space_Separator Zs Spacing_Mark Mc Surrogate Cs Symbol S Titlecase_Letter Lt Unassigned Cn Uppercase_Letter Lu", fM = "Adlam Adlm Ahom Anatolian_Hieroglyphs Hluw Arabic Arab Armenian Armn Avestan Avst Balinese Bali Bamum Bamu Bassa_Vah Bass Batak Batk Bengali Beng Bhaiksuki Bhks Bopomofo Bopo Brahmi Brah Braille Brai Buginese Bugi Buhid Buhd Canadian_Aboriginal Cans Carian Cari Caucasian_Albanian Aghb Chakma Cakm Cham Cham Cherokee Cher Common Zyyy Coptic Copt Qaac Cuneiform Xsux Cypriot Cprt Cyrillic Cyrl Deseret Dsrt Devanagari Deva Duployan Dupl Egyptian_Hieroglyphs Egyp Elbasan Elba Ethiopic Ethi Georgian Geor Glagolitic Glag Gothic Goth Grantha Gran Greek Grek Gujarati Gujr Gurmukhi Guru Han Hani Hangul Hang Hanunoo Hano Hatran Hatr Hebrew Hebr Hiragana Hira Imperial_Aramaic Armi Inherited Zinh Qaai Inscriptional_Pahlavi Phli Inscriptional_Parthian Prti Javanese Java Kaithi Kthi Kannada Knda Katakana Kana Kayah_Li Kali Kharoshthi Khar Khmer Khmr Khojki Khoj Khudawadi Sind Lao Laoo Latin Latn Lepcha Lepc Limbu Limb Linear_A Lina Linear_B Linb Lisu Lisu Lycian Lyci Lydian Lydi Mahajani Mahj Malayalam Mlym Mandaic Mand Manichaean Mani Marchen Marc Masaram_Gondi Gonm Meetei_Mayek Mtei Mende_Kikakui Mend Meroitic_Cursive Merc Meroitic_Hieroglyphs Mero Miao Plrd Modi Mongolian Mong Mro Mroo Multani Mult Myanmar Mymr Nabataean Nbat New_Tai_Lue Talu Newa Newa Nko Nkoo Nushu Nshu Ogham Ogam Ol_Chiki Olck Old_Hungarian Hung Old_Italic Ital Old_North_Arabian Narb Old_Permic Perm Old_Persian Xpeo Old_South_Arabian Sarb Old_Turkic Orkh Oriya Orya Osage Osge Osmanya Osma Pahawh_Hmong Hmng Palmyrene Palm Pau_Cin_Hau Pauc Phags_Pa Phag Phoenician Phnx Psalter_Pahlavi Phlp Rejang Rjng Runic Runr Samaritan Samr Saurashtra Saur Sharada Shrd Shavian Shaw Siddham Sidd SignWriting Sgnw Sinhala Sinh Sora_Sompeng Sora Soyombo Soyo Sundanese Sund Syloti_Nagri Sylo Syriac Syrc Tagalog Tglg Tagbanwa Tagb Tai_Le Tale Tai_Tham Lana Tai_Viet Tavt Takri Takr Tamil Taml Tangut Tang Telugu Telu Thaana Thaa Thai Thai Tibetan Tibt Tifinagh Tfng Tirhuta Tirh Ugaritic Ugar Vai Vaii Warang_Citi Wara Yi Yiii Zanabazar_Square Zanb", pM = fM + " Dogra Dogr Gunjala_Gondi Gong Hanifi_Rohingya Rohg Makasar Maka Medefaidrin Medf Old_Sogdian Sogo Sogdian Sogd", dM = pM + " Elymaic Elym Nandinagari Nand Nyiakeng_Puachue_Hmong Hmnp Wancho Wcho", mM = dM + " Chorasmian Chrs Diak Dives_Akuru Khitan_Small_Script Kits Yezi Yezidi", gM = mM + " Cypro_Minoan Cpmn Old_Uyghur Ougr Tangsa Tnsa Toto Vithkuqi Vith", yE = gM + " " + fE, bE = {
  9: fM,
  10: pM,
  11: dM,
  12: mM,
  13: gM,
  14: yE
}, yM = {};
function ME(e) {
  var t = yM[e] = {
    binary: jn(dE[e] + " " + Wc),
    binaryOfStrings: jn(gE[e]),
    nonBinary: {
      General_Category: jn(Wc),
      Script: jn(bE[e])
    }
  };
  t.nonBinary.Script_Extensions = t.nonBinary.Script, t.nonBinary.gc = t.nonBinary.General_Category, t.nonBinary.sc = t.nonBinary.Script, t.nonBinary.scx = t.nonBinary.Script_Extensions;
}
for (var pu = 0, zc = [9, 10, 11, 12, 13, 14]; pu < zc.length; pu += 1) {
  var AE = zc[pu];
  ME(AE);
}
var ee = ht.prototype, fi = function(t, n) {
  this.parent = t, this.base = n || this;
};
fi.prototype.separatedFrom = function(t) {
  for (var n = this; n; n = n.parent)
    for (var r = t; r; r = r.parent)
      if (n.base === r.base && n !== r)
        return !0;
  return !1;
};
fi.prototype.sibling = function() {
  return new fi(this.parent, this.base);
};
var An = function(t) {
  this.parser = t, this.validFlags = "gim" + (t.options.ecmaVersion >= 6 ? "uy" : "") + (t.options.ecmaVersion >= 9 ? "s" : "") + (t.options.ecmaVersion >= 13 ? "d" : "") + (t.options.ecmaVersion >= 15 ? "v" : ""), this.unicodeProperties = yM[t.options.ecmaVersion >= 14 ? 14 : t.options.ecmaVersion], this.source = "", this.flags = "", this.start = 0, this.switchU = !1, this.switchV = !1, this.switchN = !1, this.pos = 0, this.lastIntValue = 0, this.lastStringValue = "", this.lastAssertionIsQuantifiable = !1, this.numCapturingParens = 0, this.maxBackReference = 0, this.groupNames = /* @__PURE__ */ Object.create(null), this.backReferenceNames = [], this.branchID = null;
};
An.prototype.reset = function(t, n, r) {
  var s = r.indexOf("v") !== -1, i = r.indexOf("u") !== -1;
  this.start = t | 0, this.source = n + "", this.flags = r, s && this.parser.options.ecmaVersion >= 15 ? (this.switchU = !0, this.switchV = !0, this.switchN = !0) : (this.switchU = i && this.parser.options.ecmaVersion >= 6, this.switchV = !1, this.switchN = i && this.parser.options.ecmaVersion >= 9);
};
An.prototype.raise = function(t) {
  this.parser.raiseRecoverable(this.start, "Invalid regular expression: /" + this.source + "/: " + t);
};
An.prototype.at = function(t, n) {
  n === void 0 && (n = !1);
  var r = this.source, s = r.length;
  if (t >= s)
    return -1;
  var i = r.charCodeAt(t);
  if (!(n || this.switchU) || i <= 55295 || i >= 57344 || t + 1 >= s)
    return i;
  var u = r.charCodeAt(t + 1);
  return u >= 56320 && u <= 57343 ? (i << 10) + u - 56613888 : i;
};
An.prototype.nextIndex = function(t, n) {
  n === void 0 && (n = !1);
  var r = this.source, s = r.length;
  if (t >= s)
    return s;
  var i = r.charCodeAt(t), u;
  return !(n || this.switchU) || i <= 55295 || i >= 57344 || t + 1 >= s || (u = r.charCodeAt(t + 1)) < 56320 || u > 57343 ? t + 1 : t + 2;
};
An.prototype.current = function(t) {
  return t === void 0 && (t = !1), this.at(this.pos, t);
};
An.prototype.lookahead = function(t) {
  return t === void 0 && (t = !1), this.at(this.nextIndex(this.pos, t), t);
};
An.prototype.advance = function(t) {
  t === void 0 && (t = !1), this.pos = this.nextIndex(this.pos, t);
};
An.prototype.eat = function(t, n) {
  return n === void 0 && (n = !1), this.current(n) === t ? (this.advance(n), !0) : !1;
};
An.prototype.eatChars = function(t, n) {
  n === void 0 && (n = !1);
  for (var r = this.pos, s = 0, i = t; s < i.length; s += 1) {
    var u = i[s], o = this.at(r, n);
    if (o === -1 || o !== u)
      return !1;
    r = this.nextIndex(r, n);
  }
  return this.pos = r, !0;
};
ee.validateRegExpFlags = function(e) {
  for (var t = e.validFlags, n = e.flags, r = !1, s = !1, i = 0; i < n.length; i++) {
    var u = n.charAt(i);
    t.indexOf(u) === -1 && this.raise(e.start, "Invalid regular expression flag"), n.indexOf(u, i + 1) > -1 && this.raise(e.start, "Duplicate regular expression flag"), u === "u" && (r = !0), u === "v" && (s = !0);
  }
  this.options.ecmaVersion >= 15 && r && s && this.raise(e.start, "Invalid regular expression flag");
};
function vE(e) {
  for (var t in e)
    return !0;
  return !1;
}
ee.validateRegExpPattern = function(e) {
  this.regexp_pattern(e), !e.switchN && this.options.ecmaVersion >= 9 && vE(e.groupNames) && (e.switchN = !0, this.regexp_pattern(e));
};
ee.regexp_pattern = function(e) {
  e.pos = 0, e.lastIntValue = 0, e.lastStringValue = "", e.lastAssertionIsQuantifiable = !1, e.numCapturingParens = 0, e.maxBackReference = 0, e.groupNames = /* @__PURE__ */ Object.create(null), e.backReferenceNames.length = 0, e.branchID = null, this.regexp_disjunction(e), e.pos !== e.source.length && (e.eat(
    41
    /* ) */
  ) && e.raise("Unmatched ')'"), (e.eat(
    93
    /* ] */
  ) || e.eat(
    125
    /* } */
  )) && e.raise("Lone quantifier brackets")), e.maxBackReference > e.numCapturingParens && e.raise("Invalid escape");
  for (var t = 0, n = e.backReferenceNames; t < n.length; t += 1) {
    var r = n[t];
    e.groupNames[r] || e.raise("Invalid named capture referenced");
  }
};
ee.regexp_disjunction = function(e) {
  var t = this.options.ecmaVersion >= 16;
  for (t && (e.branchID = new fi(e.branchID, null)), this.regexp_alternative(e); e.eat(
    124
    /* | */
  ); )
    t && (e.branchID = e.branchID.sibling()), this.regexp_alternative(e);
  t && (e.branchID = e.branchID.parent), this.regexp_eatQuantifier(e, !0) && e.raise("Nothing to repeat"), e.eat(
    123
    /* { */
  ) && e.raise("Lone quantifier brackets");
};
ee.regexp_alternative = function(e) {
  for (; e.pos < e.source.length && this.regexp_eatTerm(e); )
    ;
};
ee.regexp_eatTerm = function(e) {
  return this.regexp_eatAssertion(e) ? (e.lastAssertionIsQuantifiable && this.regexp_eatQuantifier(e) && e.switchU && e.raise("Invalid quantifier"), !0) : (e.switchU ? this.regexp_eatAtom(e) : this.regexp_eatExtendedAtom(e)) ? (this.regexp_eatQuantifier(e), !0) : !1;
};
ee.regexp_eatAssertion = function(e) {
  var t = e.pos;
  if (e.lastAssertionIsQuantifiable = !1, e.eat(
    94
    /* ^ */
  ) || e.eat(
    36
    /* $ */
  ))
    return !0;
  if (e.eat(
    92
    /* \ */
  )) {
    if (e.eat(
      66
      /* B */
    ) || e.eat(
      98
      /* b */
    ))
      return !0;
    e.pos = t;
  }
  if (e.eat(
    40
    /* ( */
  ) && e.eat(
    63
    /* ? */
  )) {
    var n = !1;
    if (this.options.ecmaVersion >= 9 && (n = e.eat(
      60
      /* < */
    )), e.eat(
      61
      /* = */
    ) || e.eat(
      33
      /* ! */
    ))
      return this.regexp_disjunction(e), e.eat(
        41
        /* ) */
      ) || e.raise("Unterminated group"), e.lastAssertionIsQuantifiable = !n, !0;
  }
  return e.pos = t, !1;
};
ee.regexp_eatQuantifier = function(e, t) {
  return t === void 0 && (t = !1), this.regexp_eatQuantifierPrefix(e, t) ? (e.eat(
    63
    /* ? */
  ), !0) : !1;
};
ee.regexp_eatQuantifierPrefix = function(e, t) {
  return e.eat(
    42
    /* * */
  ) || e.eat(
    43
    /* + */
  ) || e.eat(
    63
    /* ? */
  ) || this.regexp_eatBracedQuantifier(e, t);
};
ee.regexp_eatBracedQuantifier = function(e, t) {
  var n = e.pos;
  if (e.eat(
    123
    /* { */
  )) {
    var r = 0, s = -1;
    if (this.regexp_eatDecimalDigits(e) && (r = e.lastIntValue, e.eat(
      44
      /* , */
    ) && this.regexp_eatDecimalDigits(e) && (s = e.lastIntValue), e.eat(
      125
      /* } */
    )))
      return s !== -1 && s < r && !t && e.raise("numbers out of order in {} quantifier"), !0;
    e.switchU && !t && e.raise("Incomplete quantifier"), e.pos = n;
  }
  return !1;
};
ee.regexp_eatAtom = function(e) {
  return this.regexp_eatPatternCharacters(e) || e.eat(
    46
    /* . */
  ) || this.regexp_eatReverseSolidusAtomEscape(e) || this.regexp_eatCharacterClass(e) || this.regexp_eatUncapturingGroup(e) || this.regexp_eatCapturingGroup(e);
};
ee.regexp_eatReverseSolidusAtomEscape = function(e) {
  var t = e.pos;
  if (e.eat(
    92
    /* \ */
  )) {
    if (this.regexp_eatAtomEscape(e))
      return !0;
    e.pos = t;
  }
  return !1;
};
ee.regexp_eatUncapturingGroup = function(e) {
  var t = e.pos;
  if (e.eat(
    40
    /* ( */
  )) {
    if (e.eat(
      63
      /* ? */
    )) {
      if (this.options.ecmaVersion >= 16) {
        var n = this.regexp_eatModifiers(e), r = e.eat(
          45
          /* - */
        );
        if (n || r) {
          for (var s = 0; s < n.length; s++) {
            var i = n.charAt(s);
            n.indexOf(i, s + 1) > -1 && e.raise("Duplicate regular expression modifiers");
          }
          if (r) {
            var u = this.regexp_eatModifiers(e);
            !n && !u && e.current() === 58 && e.raise("Invalid regular expression modifiers");
            for (var o = 0; o < u.length; o++) {
              var a = u.charAt(o);
              (u.indexOf(a, o + 1) > -1 || n.indexOf(a) > -1) && e.raise("Duplicate regular expression modifiers");
            }
          }
        }
      }
      if (e.eat(
        58
        /* : */
      )) {
        if (this.regexp_disjunction(e), e.eat(
          41
          /* ) */
        ))
          return !0;
        e.raise("Unterminated group");
      }
    }
    e.pos = t;
  }
  return !1;
};
ee.regexp_eatCapturingGroup = function(e) {
  if (e.eat(
    40
    /* ( */
  )) {
    if (this.options.ecmaVersion >= 9 ? this.regexp_groupSpecifier(e) : e.current() === 63 && e.raise("Invalid group"), this.regexp_disjunction(e), e.eat(
      41
      /* ) */
    ))
      return e.numCapturingParens += 1, !0;
    e.raise("Unterminated group");
  }
  return !1;
};
ee.regexp_eatModifiers = function(e) {
  for (var t = "", n = 0; (n = e.current()) !== -1 && CE(n); )
    t += _n(n), e.advance();
  return t;
};
function CE(e) {
  return e === 105 || e === 109 || e === 115;
}
ee.regexp_eatExtendedAtom = function(e) {
  return e.eat(
    46
    /* . */
  ) || this.regexp_eatReverseSolidusAtomEscape(e) || this.regexp_eatCharacterClass(e) || this.regexp_eatUncapturingGroup(e) || this.regexp_eatCapturingGroup(e) || this.regexp_eatInvalidBracedQuantifier(e) || this.regexp_eatExtendedPatternCharacter(e);
};
ee.regexp_eatInvalidBracedQuantifier = function(e) {
  return this.regexp_eatBracedQuantifier(e, !0) && e.raise("Nothing to repeat"), !1;
};
ee.regexp_eatSyntaxCharacter = function(e) {
  var t = e.current();
  return bM(t) ? (e.lastIntValue = t, e.advance(), !0) : !1;
};
function bM(e) {
  return e === 36 || e >= 40 && e <= 43 || e === 46 || e === 63 || e >= 91 && e <= 94 || e >= 123 && e <= 125;
}
ee.regexp_eatPatternCharacters = function(e) {
  for (var t = e.pos, n = 0; (n = e.current()) !== -1 && !bM(n); )
    e.advance();
  return e.pos !== t;
};
ee.regexp_eatExtendedPatternCharacter = function(e) {
  var t = e.current();
  return t !== -1 && t !== 36 && !(t >= 40 && t <= 43) && t !== 46 && t !== 63 && t !== 91 && t !== 94 && t !== 124 ? (e.advance(), !0) : !1;
};
ee.regexp_groupSpecifier = function(e) {
  if (e.eat(
    63
    /* ? */
  )) {
    this.regexp_eatGroupName(e) || e.raise("Invalid group");
    var t = this.options.ecmaVersion >= 16, n = e.groupNames[e.lastStringValue];
    if (n)
      if (t)
        for (var r = 0, s = n; r < s.length; r += 1) {
          var i = s[r];
          i.separatedFrom(e.branchID) || e.raise("Duplicate capture group name");
        }
      else
        e.raise("Duplicate capture group name");
    t ? (n || (e.groupNames[e.lastStringValue] = [])).push(e.branchID) : e.groupNames[e.lastStringValue] = !0;
  }
};
ee.regexp_eatGroupName = function(e) {
  if (e.lastStringValue = "", e.eat(
    60
    /* < */
  )) {
    if (this.regexp_eatRegExpIdentifierName(e) && e.eat(
      62
      /* > */
    ))
      return !0;
    e.raise("Invalid capture group name");
  }
  return !1;
};
ee.regexp_eatRegExpIdentifierName = function(e) {
  if (e.lastStringValue = "", this.regexp_eatRegExpIdentifierStart(e)) {
    for (e.lastStringValue += _n(e.lastIntValue); this.regexp_eatRegExpIdentifierPart(e); )
      e.lastStringValue += _n(e.lastIntValue);
    return !0;
  }
  return !1;
};
ee.regexp_eatRegExpIdentifierStart = function(e) {
  var t = e.pos, n = this.options.ecmaVersion >= 11, r = e.current(n);
  return e.advance(n), r === 92 && this.regexp_eatRegExpUnicodeEscapeSequence(e, n) && (r = e.lastIntValue), PE(r) ? (e.lastIntValue = r, !0) : (e.pos = t, !1);
};
function PE(e) {
  return Bn(e, !0) || e === 36 || e === 95;
}
ee.regexp_eatRegExpIdentifierPart = function(e) {
  var t = e.pos, n = this.options.ecmaVersion >= 11, r = e.current(n);
  return e.advance(n), r === 92 && this.regexp_eatRegExpUnicodeEscapeSequence(e, n) && (r = e.lastIntValue), DE(r) ? (e.lastIntValue = r, !0) : (e.pos = t, !1);
};
function DE(e) {
  return Br(e, !0) || e === 36 || e === 95 || e === 8204 || e === 8205;
}
ee.regexp_eatAtomEscape = function(e) {
  return this.regexp_eatBackReference(e) || this.regexp_eatCharacterClassEscape(e) || this.regexp_eatCharacterEscape(e) || e.switchN && this.regexp_eatKGroupName(e) ? !0 : (e.switchU && (e.current() === 99 && e.raise("Invalid unicode escape"), e.raise("Invalid escape")), !1);
};
ee.regexp_eatBackReference = function(e) {
  var t = e.pos;
  if (this.regexp_eatDecimalEscape(e)) {
    var n = e.lastIntValue;
    if (e.switchU)
      return n > e.maxBackReference && (e.maxBackReference = n), !0;
    if (n <= e.numCapturingParens)
      return !0;
    e.pos = t;
  }
  return !1;
};
ee.regexp_eatKGroupName = function(e) {
  if (e.eat(
    107
    /* k */
  )) {
    if (this.regexp_eatGroupName(e))
      return e.backReferenceNames.push(e.lastStringValue), !0;
    e.raise("Invalid named reference");
  }
  return !1;
};
ee.regexp_eatCharacterEscape = function(e) {
  return this.regexp_eatControlEscape(e) || this.regexp_eatCControlLetter(e) || this.regexp_eatZero(e) || this.regexp_eatHexEscapeSequence(e) || this.regexp_eatRegExpUnicodeEscapeSequence(e, !1) || !e.switchU && this.regexp_eatLegacyOctalEscapeSequence(e) || this.regexp_eatIdentityEscape(e);
};
ee.regexp_eatCControlLetter = function(e) {
  var t = e.pos;
  if (e.eat(
    99
    /* c */
  )) {
    if (this.regexp_eatControlLetter(e))
      return !0;
    e.pos = t;
  }
  return !1;
};
ee.regexp_eatZero = function(e) {
  return e.current() === 48 && !Bi(e.lookahead()) ? (e.lastIntValue = 0, e.advance(), !0) : !1;
};
ee.regexp_eatControlEscape = function(e) {
  var t = e.current();
  return t === 116 ? (e.lastIntValue = 9, e.advance(), !0) : t === 110 ? (e.lastIntValue = 10, e.advance(), !0) : t === 118 ? (e.lastIntValue = 11, e.advance(), !0) : t === 102 ? (e.lastIntValue = 12, e.advance(), !0) : t === 114 ? (e.lastIntValue = 13, e.advance(), !0) : !1;
};
ee.regexp_eatControlLetter = function(e) {
  var t = e.current();
  return MM(t) ? (e.lastIntValue = t % 32, e.advance(), !0) : !1;
};
function MM(e) {
  return e >= 65 && e <= 90 || e >= 97 && e <= 122;
}
ee.regexp_eatRegExpUnicodeEscapeSequence = function(e, t) {
  t === void 0 && (t = !1);
  var n = e.pos, r = t || e.switchU;
  if (e.eat(
    117
    /* u */
  )) {
    if (this.regexp_eatFixedHexDigits(e, 4)) {
      var s = e.lastIntValue;
      if (r && s >= 55296 && s <= 56319) {
        var i = e.pos;
        if (e.eat(
          92
          /* \ */
        ) && e.eat(
          117
          /* u */
        ) && this.regexp_eatFixedHexDigits(e, 4)) {
          var u = e.lastIntValue;
          if (u >= 56320 && u <= 57343)
            return e.lastIntValue = (s - 55296) * 1024 + (u - 56320) + 65536, !0;
        }
        e.pos = i, e.lastIntValue = s;
      }
      return !0;
    }
    if (r && e.eat(
      123
      /* { */
    ) && this.regexp_eatHexDigits(e) && e.eat(
      125
      /* } */
    ) && FE(e.lastIntValue))
      return !0;
    r && e.raise("Invalid unicode escape"), e.pos = n;
  }
  return !1;
};
function FE(e) {
  return e >= 0 && e <= 1114111;
}
ee.regexp_eatIdentityEscape = function(e) {
  if (e.switchU)
    return this.regexp_eatSyntaxCharacter(e) ? !0 : e.eat(
      47
      /* / */
    ) ? (e.lastIntValue = 47, !0) : !1;
  var t = e.current();
  return t !== 99 && (!e.switchN || t !== 107) ? (e.lastIntValue = t, e.advance(), !0) : !1;
};
ee.regexp_eatDecimalEscape = function(e) {
  e.lastIntValue = 0;
  var t = e.current();
  if (t >= 49 && t <= 57) {
    do
      e.lastIntValue = 10 * e.lastIntValue + (t - 48), e.advance();
    while ((t = e.current()) >= 48 && t <= 57);
    return !0;
  }
  return !1;
};
var AM = 0, kn = 1, Kt = 2;
ee.regexp_eatCharacterClassEscape = function(e) {
  var t = e.current();
  if (xE(t))
    return e.lastIntValue = -1, e.advance(), kn;
  var n = !1;
  if (e.switchU && this.options.ecmaVersion >= 9 && ((n = t === 80) || t === 112)) {
    e.lastIntValue = -1, e.advance();
    var r;
    if (e.eat(
      123
      /* { */
    ) && (r = this.regexp_eatUnicodePropertyValueExpression(e)) && e.eat(
      125
      /* } */
    ))
      return n && r === Kt && e.raise("Invalid property name"), r;
    e.raise("Invalid property name");
  }
  return AM;
};
function xE(e) {
  return e === 100 || e === 68 || e === 115 || e === 83 || e === 119 || e === 87;
}
ee.regexp_eatUnicodePropertyValueExpression = function(e) {
  var t = e.pos;
  if (this.regexp_eatUnicodePropertyName(e) && e.eat(
    61
    /* = */
  )) {
    var n = e.lastStringValue;
    if (this.regexp_eatUnicodePropertyValue(e)) {
      var r = e.lastStringValue;
      return this.regexp_validateUnicodePropertyNameAndValue(e, n, r), kn;
    }
  }
  if (e.pos = t, this.regexp_eatLoneUnicodePropertyNameOrValue(e)) {
    var s = e.lastStringValue;
    return this.regexp_validateUnicodePropertyNameOrValue(e, s);
  }
  return AM;
};
ee.regexp_validateUnicodePropertyNameAndValue = function(e, t, n) {
  Ir(e.unicodeProperties.nonBinary, t) || e.raise("Invalid property name"), e.unicodeProperties.nonBinary[t].test(n) || e.raise("Invalid property value");
};
ee.regexp_validateUnicodePropertyNameOrValue = function(e, t) {
  if (e.unicodeProperties.binary.test(t))
    return kn;
  if (e.switchV && e.unicodeProperties.binaryOfStrings.test(t))
    return Kt;
  e.raise("Invalid property name");
};
ee.regexp_eatUnicodePropertyName = function(e) {
  var t = 0;
  for (e.lastStringValue = ""; vM(t = e.current()); )
    e.lastStringValue += _n(t), e.advance();
  return e.lastStringValue !== "";
};
function vM(e) {
  return MM(e) || e === 95;
}
ee.regexp_eatUnicodePropertyValue = function(e) {
  var t = 0;
  for (e.lastStringValue = ""; EE(t = e.current()); )
    e.lastStringValue += _n(t), e.advance();
  return e.lastStringValue !== "";
};
function EE(e) {
  return vM(e) || Bi(e);
}
ee.regexp_eatLoneUnicodePropertyNameOrValue = function(e) {
  return this.regexp_eatUnicodePropertyValue(e);
};
ee.regexp_eatCharacterClass = function(e) {
  if (e.eat(
    91
    /* [ */
  )) {
    var t = e.eat(
      94
      /* ^ */
    ), n = this.regexp_classContents(e);
    return e.eat(
      93
      /* ] */
    ) || e.raise("Unterminated character class"), t && n === Kt && e.raise("Negated character class may contain strings"), !0;
  }
  return !1;
};
ee.regexp_classContents = function(e) {
  return e.current() === 93 ? kn : e.switchV ? this.regexp_classSetExpression(e) : (this.regexp_nonEmptyClassRanges(e), kn);
};
ee.regexp_nonEmptyClassRanges = function(e) {
  for (; this.regexp_eatClassAtom(e); ) {
    var t = e.lastIntValue;
    if (e.eat(
      45
      /* - */
    ) && this.regexp_eatClassAtom(e)) {
      var n = e.lastIntValue;
      e.switchU && (t === -1 || n === -1) && e.raise("Invalid character class"), t !== -1 && n !== -1 && t > n && e.raise("Range out of order in character class");
    }
  }
};
ee.regexp_eatClassAtom = function(e) {
  var t = e.pos;
  if (e.eat(
    92
    /* \ */
  )) {
    if (this.regexp_eatClassEscape(e))
      return !0;
    if (e.switchU) {
      var n = e.current();
      (n === 99 || DM(n)) && e.raise("Invalid class escape"), e.raise("Invalid escape");
    }
    e.pos = t;
  }
  var r = e.current();
  return r !== 93 ? (e.lastIntValue = r, e.advance(), !0) : !1;
};
ee.regexp_eatClassEscape = function(e) {
  var t = e.pos;
  if (e.eat(
    98
    /* b */
  ))
    return e.lastIntValue = 8, !0;
  if (e.switchU && e.eat(
    45
    /* - */
  ))
    return e.lastIntValue = 45, !0;
  if (!e.switchU && e.eat(
    99
    /* c */
  )) {
    if (this.regexp_eatClassControlLetter(e))
      return !0;
    e.pos = t;
  }
  return this.regexp_eatCharacterClassEscape(e) || this.regexp_eatCharacterEscape(e);
};
ee.regexp_classSetExpression = function(e) {
  var t = kn, n;
  if (!this.regexp_eatClassSetRange(e)) if (n = this.regexp_eatClassSetOperand(e)) {
    n === Kt && (t = Kt);
    for (var r = e.pos; e.eatChars(
      [38, 38]
      /* && */
    ); ) {
      if (e.current() !== 38 && (n = this.regexp_eatClassSetOperand(e))) {
        n !== Kt && (t = kn);
        continue;
      }
      e.raise("Invalid character in character class");
    }
    if (r !== e.pos)
      return t;
    for (; e.eatChars(
      [45, 45]
      /* -- */
    ); )
      this.regexp_eatClassSetOperand(e) || e.raise("Invalid character in character class");
    if (r !== e.pos)
      return t;
  } else
    e.raise("Invalid character in character class");
  for (; ; )
    if (!this.regexp_eatClassSetRange(e)) {
      if (n = this.regexp_eatClassSetOperand(e), !n)
        return t;
      n === Kt && (t = Kt);
    }
};
ee.regexp_eatClassSetRange = function(e) {
  var t = e.pos;
  if (this.regexp_eatClassSetCharacter(e)) {
    var n = e.lastIntValue;
    if (e.eat(
      45
      /* - */
    ) && this.regexp_eatClassSetCharacter(e)) {
      var r = e.lastIntValue;
      return n !== -1 && r !== -1 && n > r && e.raise("Range out of order in character class"), !0;
    }
    e.pos = t;
  }
  return !1;
};
ee.regexp_eatClassSetOperand = function(e) {
  return this.regexp_eatClassSetCharacter(e) ? kn : this.regexp_eatClassStringDisjunction(e) || this.regexp_eatNestedClass(e);
};
ee.regexp_eatNestedClass = function(e) {
  var t = e.pos;
  if (e.eat(
    91
    /* [ */
  )) {
    var n = e.eat(
      94
      /* ^ */
    ), r = this.regexp_classContents(e);
    if (e.eat(
      93
      /* ] */
    ))
      return n && r === Kt && e.raise("Negated character class may contain strings"), r;
    e.pos = t;
  }
  if (e.eat(
    92
    /* \ */
  )) {
    var s = this.regexp_eatCharacterClassEscape(e);
    if (s)
      return s;
    e.pos = t;
  }
  return null;
};
ee.regexp_eatClassStringDisjunction = function(e) {
  var t = e.pos;
  if (e.eatChars(
    [92, 113]
    /* \q */
  )) {
    if (e.eat(
      123
      /* { */
    )) {
      var n = this.regexp_classStringDisjunctionContents(e);
      if (e.eat(
        125
        /* } */
      ))
        return n;
    } else
      e.raise("Invalid escape");
    e.pos = t;
  }
  return null;
};
ee.regexp_classStringDisjunctionContents = function(e) {
  for (var t = this.regexp_classString(e); e.eat(
    124
    /* | */
  ); )
    this.regexp_classString(e) === Kt && (t = Kt);
  return t;
};
ee.regexp_classString = function(e) {
  for (var t = 0; this.regexp_eatClassSetCharacter(e); )
    t++;
  return t === 1 ? kn : Kt;
};
ee.regexp_eatClassSetCharacter = function(e) {
  var t = e.pos;
  if (e.eat(
    92
    /* \ */
  ))
    return this.regexp_eatCharacterEscape(e) || this.regexp_eatClassSetReservedPunctuator(e) ? !0 : e.eat(
      98
      /* b */
    ) ? (e.lastIntValue = 8, !0) : (e.pos = t, !1);
  var n = e.current();
  return n < 0 || n === e.lookahead() && wE(n) || SE(n) ? !1 : (e.advance(), e.lastIntValue = n, !0);
};
function wE(e) {
  return e === 33 || e >= 35 && e <= 38 || e >= 42 && e <= 44 || e === 46 || e >= 58 && e <= 64 || e === 94 || e === 96 || e === 126;
}
function SE(e) {
  return e === 40 || e === 41 || e === 45 || e === 47 || e >= 91 && e <= 93 || e >= 123 && e <= 125;
}
ee.regexp_eatClassSetReservedPunctuator = function(e) {
  var t = e.current();
  return BE(t) ? (e.lastIntValue = t, e.advance(), !0) : !1;
};
function BE(e) {
  return e === 33 || e === 35 || e === 37 || e === 38 || e === 44 || e === 45 || e >= 58 && e <= 62 || e === 64 || e === 96 || e === 126;
}
ee.regexp_eatClassControlLetter = function(e) {
  var t = e.current();
  return Bi(t) || t === 95 ? (e.lastIntValue = t % 32, e.advance(), !0) : !1;
};
ee.regexp_eatHexEscapeSequence = function(e) {
  var t = e.pos;
  if (e.eat(
    120
    /* x */
  )) {
    if (this.regexp_eatFixedHexDigits(e, 2))
      return !0;
    e.switchU && e.raise("Invalid escape"), e.pos = t;
  }
  return !1;
};
ee.regexp_eatDecimalDigits = function(e) {
  var t = e.pos, n = 0;
  for (e.lastIntValue = 0; Bi(n = e.current()); )
    e.lastIntValue = 10 * e.lastIntValue + (n - 48), e.advance();
  return e.pos !== t;
};
function Bi(e) {
  return e >= 48 && e <= 57;
}
ee.regexp_eatHexDigits = function(e) {
  var t = e.pos, n = 0;
  for (e.lastIntValue = 0; CM(n = e.current()); )
    e.lastIntValue = 16 * e.lastIntValue + PM(n), e.advance();
  return e.pos !== t;
};
function CM(e) {
  return e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102;
}
function PM(e) {
  return e >= 65 && e <= 70 ? 10 + (e - 65) : e >= 97 && e <= 102 ? 10 + (e - 97) : e - 48;
}
ee.regexp_eatLegacyOctalEscapeSequence = function(e) {
  if (this.regexp_eatOctalDigit(e)) {
    var t = e.lastIntValue;
    if (this.regexp_eatOctalDigit(e)) {
      var n = e.lastIntValue;
      t <= 3 && this.regexp_eatOctalDigit(e) ? e.lastIntValue = t * 64 + n * 8 + e.lastIntValue : e.lastIntValue = t * 8 + n;
    } else
      e.lastIntValue = t;
    return !0;
  }
  return !1;
};
ee.regexp_eatOctalDigit = function(e) {
  var t = e.current();
  return DM(t) ? (e.lastIntValue = t - 48, e.advance(), !0) : (e.lastIntValue = 0, !1);
};
function DM(e) {
  return e >= 48 && e <= 55;
}
ee.regexp_eatFixedHexDigits = function(e, t) {
  var n = e.pos;
  e.lastIntValue = 0;
  for (var r = 0; r < t; ++r) {
    var s = e.current();
    if (!CM(s))
      return e.pos = n, !1;
    e.lastIntValue = 16 * e.lastIntValue + PM(s), e.advance();
  }
  return !0;
};
var Fa = function(t) {
  this.type = t.type, this.value = t.value, this.start = t.start, this.end = t.end, t.options.locations && (this.loc = new Ei(t, t.startLoc, t.endLoc)), t.options.ranges && (this.range = [t.start, t.end]);
}, Se = ht.prototype;
Se.next = function(e) {
  !e && this.type.keyword && this.containsEsc && this.raiseRecoverable(this.start, "Escape sequence in keyword " + this.type.keyword), this.options.onToken && this.options.onToken(new Fa(this)), this.lastTokEnd = this.end, this.lastTokStart = this.start, this.lastTokEndLoc = this.endLoc, this.lastTokStartLoc = this.startLoc, this.nextToken();
};
Se.getToken = function() {
  return this.next(), new Fa(this);
};
typeof Symbol < "u" && (Se[Symbol.iterator] = function() {
  var e = this;
  return {
    next: function() {
      var t = e.getToken();
      return {
        done: t.type === A.eof,
        value: t
      };
    }
  };
});
Se.nextToken = function() {
  var e = this.curContext();
  if ((!e || !e.preserveSpace) && this.skipSpace(), this.start = this.pos, this.options.locations && (this.startLoc = this.curPosition()), this.pos >= this.input.length)
    return this.finishToken(A.eof);
  if (e.override)
    return e.override(this);
  this.readToken(this.fullCharCodeAtPos());
};
Se.readToken = function(e) {
  return Bn(e, this.options.ecmaVersion >= 6) || e === 92 ? this.readWord() : this.getTokenFromCode(e);
};
Se.fullCharCodeAtPos = function() {
  var e = this.input.charCodeAt(this.pos);
  if (e <= 55295 || e >= 56320)
    return e;
  var t = this.input.charCodeAt(this.pos + 1);
  return t <= 56319 || t >= 57344 ? e : (e << 10) + t - 56613888;
};
Se.skipBlockComment = function() {
  var e = this.options.onComment && this.curPosition(), t = this.pos, n = this.input.indexOf("*/", this.pos += 2);
  if (n === -1 && this.raise(this.pos - 2, "Unterminated comment"), this.pos = n + 2, this.options.locations)
    for (var r = void 0, s = t; (r = H3(this.input, s, this.pos)) > -1; )
      ++this.curLine, s = this.lineStart = r;
  this.options.onComment && this.options.onComment(
    !0,
    this.input.slice(t + 2, n),
    t,
    this.pos,
    e,
    this.curPosition()
  );
};
Se.skipLineComment = function(e) {
  for (var t = this.pos, n = this.options.onComment && this.curPosition(), r = this.input.charCodeAt(this.pos += e); this.pos < this.input.length && !Nr(r); )
    r = this.input.charCodeAt(++this.pos);
  this.options.onComment && this.options.onComment(
    !1,
    this.input.slice(t + e, this.pos),
    t,
    this.pos,
    n,
    this.curPosition()
  );
};
Se.skipSpace = function() {
  e: for (; this.pos < this.input.length; ) {
    var e = this.input.charCodeAt(this.pos);
    switch (e) {
      case 32:
      case 160:
        ++this.pos;
        break;
      case 13:
        this.input.charCodeAt(this.pos + 1) === 10 && ++this.pos;
      case 10:
      case 8232:
      case 8233:
        ++this.pos, this.options.locations && (++this.curLine, this.lineStart = this.pos);
        break;
      case 47:
        switch (this.input.charCodeAt(this.pos + 1)) {
          case 42:
            this.skipBlockComment();
            break;
          case 47:
            this.skipLineComment(2);
            break;
          default:
            break e;
        }
        break;
      default:
        if (e > 8 && e < 14 || e >= 5760 && Y3.test(String.fromCharCode(e)))
          ++this.pos;
        else
          break e;
    }
  }
};
Se.finishToken = function(e, t) {
  this.end = this.pos, this.options.locations && (this.endLoc = this.curPosition());
  var n = this.type;
  this.type = e, this.value = t, this.updateContext(n);
};
Se.readToken_dot = function() {
  var e = this.input.charCodeAt(this.pos + 1);
  if (e >= 48 && e <= 57)
    return this.readNumber(!0);
  var t = this.input.charCodeAt(this.pos + 2);
  return this.options.ecmaVersion >= 6 && e === 46 && t === 46 ? (this.pos += 3, this.finishToken(A.ellipsis)) : (++this.pos, this.finishToken(A.dot));
};
Se.readToken_slash = function() {
  var e = this.input.charCodeAt(this.pos + 1);
  return this.exprAllowed ? (++this.pos, this.readRegexp()) : e === 61 ? this.finishOp(A.assign, 2) : this.finishOp(A.slash, 1);
};
Se.readToken_mult_modulo_exp = function(e) {
  var t = this.input.charCodeAt(this.pos + 1), n = 1, r = e === 42 ? A.star : A.modulo;
  return this.options.ecmaVersion >= 7 && e === 42 && t === 42 && (++n, r = A.starstar, t = this.input.charCodeAt(this.pos + 2)), t === 61 ? this.finishOp(A.assign, n + 1) : this.finishOp(r, n);
};
Se.readToken_pipe_amp = function(e) {
  var t = this.input.charCodeAt(this.pos + 1);
  if (t === e) {
    if (this.options.ecmaVersion >= 12) {
      var n = this.input.charCodeAt(this.pos + 2);
      if (n === 61)
        return this.finishOp(A.assign, 3);
    }
    return this.finishOp(e === 124 ? A.logicalOR : A.logicalAND, 2);
  }
  return t === 61 ? this.finishOp(A.assign, 2) : this.finishOp(e === 124 ? A.bitwiseOR : A.bitwiseAND, 1);
};
Se.readToken_caret = function() {
  var e = this.input.charCodeAt(this.pos + 1);
  return e === 61 ? this.finishOp(A.assign, 2) : this.finishOp(A.bitwiseXOR, 1);
};
Se.readToken_plus_min = function(e) {
  var t = this.input.charCodeAt(this.pos + 1);
  return t === e ? t === 45 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 62 && (this.lastTokEnd === 0 || Ut.test(this.input.slice(this.lastTokEnd, this.pos))) ? (this.skipLineComment(3), this.skipSpace(), this.nextToken()) : this.finishOp(A.incDec, 2) : t === 61 ? this.finishOp(A.assign, 2) : this.finishOp(A.plusMin, 1);
};
Se.readToken_lt_gt = function(e) {
  var t = this.input.charCodeAt(this.pos + 1), n = 1;
  return t === e ? (n = e === 62 && this.input.charCodeAt(this.pos + 2) === 62 ? 3 : 2, this.input.charCodeAt(this.pos + n) === 61 ? this.finishOp(A.assign, n + 1) : this.finishOp(A.bitShift, n)) : t === 33 && e === 60 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 45 && this.input.charCodeAt(this.pos + 3) === 45 ? (this.skipLineComment(4), this.skipSpace(), this.nextToken()) : (t === 61 && (n = 2), this.finishOp(A.relational, n));
};
Se.readToken_eq_excl = function(e) {
  var t = this.input.charCodeAt(this.pos + 1);
  return t === 61 ? this.finishOp(A.equality, this.input.charCodeAt(this.pos + 2) === 61 ? 3 : 2) : e === 61 && t === 62 && this.options.ecmaVersion >= 6 ? (this.pos += 2, this.finishToken(A.arrow)) : this.finishOp(e === 61 ? A.eq : A.prefix, 1);
};
Se.readToken_question = function() {
  var e = this.options.ecmaVersion;
  if (e >= 11) {
    var t = this.input.charCodeAt(this.pos + 1);
    if (t === 46) {
      var n = this.input.charCodeAt(this.pos + 2);
      if (n < 48 || n > 57)
        return this.finishOp(A.questionDot, 2);
    }
    if (t === 63) {
      if (e >= 12) {
        var r = this.input.charCodeAt(this.pos + 2);
        if (r === 61)
          return this.finishOp(A.assign, 3);
      }
      return this.finishOp(A.coalesce, 2);
    }
  }
  return this.finishOp(A.question, 1);
};
Se.readToken_numberSign = function() {
  var e = this.options.ecmaVersion, t = 35;
  if (e >= 13 && (++this.pos, t = this.fullCharCodeAtPos(), Bn(t, !0) || t === 92))
    return this.finishToken(A.privateId, this.readWord1());
  this.raise(this.pos, "Unexpected character '" + _n(t) + "'");
};
Se.getTokenFromCode = function(e) {
  switch (e) {
    // The interpretation of a dot depends on whether it is followed
    // by a digit or another two dots.
    case 46:
      return this.readToken_dot();
    // Punctuation tokens.
    case 40:
      return ++this.pos, this.finishToken(A.parenL);
    case 41:
      return ++this.pos, this.finishToken(A.parenR);
    case 59:
      return ++this.pos, this.finishToken(A.semi);
    case 44:
      return ++this.pos, this.finishToken(A.comma);
    case 91:
      return ++this.pos, this.finishToken(A.bracketL);
    case 93:
      return ++this.pos, this.finishToken(A.bracketR);
    case 123:
      return ++this.pos, this.finishToken(A.braceL);
    case 125:
      return ++this.pos, this.finishToken(A.braceR);
    case 58:
      return ++this.pos, this.finishToken(A.colon);
    case 96:
      if (this.options.ecmaVersion < 6)
        break;
      return ++this.pos, this.finishToken(A.backQuote);
    case 48:
      var t = this.input.charCodeAt(this.pos + 1);
      if (t === 120 || t === 88)
        return this.readRadixNumber(16);
      if (this.options.ecmaVersion >= 6) {
        if (t === 111 || t === 79)
          return this.readRadixNumber(8);
        if (t === 98 || t === 66)
          return this.readRadixNumber(2);
      }
    // Anything else beginning with a digit is an integer, octal
    // number, or float.
    case 49:
    case 50:
    case 51:
    case 52:
    case 53:
    case 54:
    case 55:
    case 56:
    case 57:
      return this.readNumber(!1);
    // Quotes produce strings.
    case 34:
    case 39:
      return this.readString(e);
    // Operators are parsed inline in tiny state machines. '=' (61) is
    // often referred to. `finishOp` simply skips the amount of
    // characters it is given as second argument, and returns a token
    // of the type given by its first argument.
    case 47:
      return this.readToken_slash();
    case 37:
    case 42:
      return this.readToken_mult_modulo_exp(e);
    case 124:
    case 38:
      return this.readToken_pipe_amp(e);
    case 94:
      return this.readToken_caret();
    case 43:
    case 45:
      return this.readToken_plus_min(e);
    case 60:
    case 62:
      return this.readToken_lt_gt(e);
    case 61:
    case 33:
      return this.readToken_eq_excl(e);
    case 63:
      return this.readToken_question();
    case 126:
      return this.finishOp(A.prefix, 1);
    case 35:
      return this.readToken_numberSign();
  }
  this.raise(this.pos, "Unexpected character '" + _n(e) + "'");
};
Se.finishOp = function(e, t) {
  var n = this.input.slice(this.pos, this.pos + t);
  return this.pos += t, this.finishToken(e, n);
};
Se.readRegexp = function() {
  for (var e, t, n = this.pos; ; ) {
    this.pos >= this.input.length && this.raise(n, "Unterminated regular expression");
    var r = this.input.charAt(this.pos);
    if (Ut.test(r) && this.raise(n, "Unterminated regular expression"), e)
      e = !1;
    else {
      if (r === "[")
        t = !0;
      else if (r === "]" && t)
        t = !1;
      else if (r === "/" && !t)
        break;
      e = r === "\\";
    }
    ++this.pos;
  }
  var s = this.input.slice(n, this.pos);
  ++this.pos;
  var i = this.pos, u = this.readWord1();
  this.containsEsc && this.unexpected(i);
  var o = this.regexpState || (this.regexpState = new An(this));
  o.reset(n, s, u), this.validateRegExpFlags(o), this.validateRegExpPattern(o);
  var a = null;
  try {
    a = new RegExp(s, u);
  } catch {
  }
  return this.finishToken(A.regexp, { pattern: s, flags: u, value: a });
};
Se.readInt = function(e, t, n) {
  for (var r = this.options.ecmaVersion >= 12 && t === void 0, s = n && this.input.charCodeAt(this.pos) === 48, i = this.pos, u = 0, o = 0, a = 0, c = t ?? 1 / 0; a < c; ++a, ++this.pos) {
    var l = this.input.charCodeAt(this.pos), p = void 0;
    if (r && l === 95) {
      s && this.raiseRecoverable(this.pos, "Numeric separator is not allowed in legacy octal numeric literals"), o === 95 && this.raiseRecoverable(this.pos, "Numeric separator must be exactly one underscore"), a === 0 && this.raiseRecoverable(this.pos, "Numeric separator is not allowed at the first of digits"), o = l;
      continue;
    }
    if (l >= 97 ? p = l - 97 + 10 : l >= 65 ? p = l - 65 + 10 : l >= 48 && l <= 57 ? p = l - 48 : p = 1 / 0, p >= e)
      break;
    o = l, u = u * e + p;
  }
  return r && o === 95 && this.raiseRecoverable(this.pos - 1, "Numeric separator is not allowed at the last of digits"), this.pos === i || t != null && this.pos - i !== t ? null : u;
};
function _E(e, t) {
  return t ? parseInt(e, 8) : parseFloat(e.replace(/_/g, ""));
}
function FM(e) {
  return typeof BigInt != "function" ? null : BigInt(e.replace(/_/g, ""));
}
Se.readRadixNumber = function(e) {
  var t = this.pos;
  this.pos += 2;
  var n = this.readInt(e);
  return n == null && this.raise(this.start + 2, "Expected number in radix " + e), this.options.ecmaVersion >= 11 && this.input.charCodeAt(this.pos) === 110 ? (n = FM(this.input.slice(t, this.pos)), ++this.pos) : Bn(this.fullCharCodeAtPos()) && this.raise(this.pos, "Identifier directly after number"), this.finishToken(A.num, n);
};
Se.readNumber = function(e) {
  var t = this.pos;
  !e && this.readInt(10, void 0, !0) === null && this.raise(t, "Invalid number");
  var n = this.pos - t >= 2 && this.input.charCodeAt(t) === 48;
  n && this.strict && this.raise(t, "Invalid number");
  var r = this.input.charCodeAt(this.pos);
  if (!n && !e && this.options.ecmaVersion >= 11 && r === 110) {
    var s = FM(this.input.slice(t, this.pos));
    return ++this.pos, Bn(this.fullCharCodeAtPos()) && this.raise(this.pos, "Identifier directly after number"), this.finishToken(A.num, s);
  }
  n && /[89]/.test(this.input.slice(t, this.pos)) && (n = !1), r === 46 && !n && (++this.pos, this.readInt(10), r = this.input.charCodeAt(this.pos)), (r === 69 || r === 101) && !n && (r = this.input.charCodeAt(++this.pos), (r === 43 || r === 45) && ++this.pos, this.readInt(10) === null && this.raise(t, "Invalid number")), Bn(this.fullCharCodeAtPos()) && this.raise(this.pos, "Identifier directly after number");
  var i = _E(this.input.slice(t, this.pos), n);
  return this.finishToken(A.num, i);
};
Se.readCodePoint = function() {
  var e = this.input.charCodeAt(this.pos), t;
  if (e === 123) {
    this.options.ecmaVersion < 6 && this.unexpected();
    var n = ++this.pos;
    t = this.readHexChar(this.input.indexOf("}", this.pos) - this.pos), ++this.pos, t > 1114111 && this.invalidStringToken(n, "Code point out of bounds");
  } else
    t = this.readHexChar(4);
  return t;
};
Se.readString = function(e) {
  for (var t = "", n = ++this.pos; ; ) {
    this.pos >= this.input.length && this.raise(this.start, "Unterminated string constant");
    var r = this.input.charCodeAt(this.pos);
    if (r === e)
      break;
    r === 92 ? (t += this.input.slice(n, this.pos), t += this.readEscapedChar(!1), n = this.pos) : r === 8232 || r === 8233 ? (this.options.ecmaVersion < 10 && this.raise(this.start, "Unterminated string constant"), ++this.pos, this.options.locations && (this.curLine++, this.lineStart = this.pos)) : (Nr(r) && this.raise(this.start, "Unterminated string constant"), ++this.pos);
  }
  return t += this.input.slice(n, this.pos++), this.finishToken(A.string, t);
};
var xM = {};
Se.tryReadTemplateToken = function() {
  this.inTemplateElement = !0;
  try {
    this.readTmplToken();
  } catch (e) {
    if (e === xM)
      this.readInvalidTemplateToken();
    else
      throw e;
  }
  this.inTemplateElement = !1;
};
Se.invalidStringToken = function(e, t) {
  if (this.inTemplateElement && this.options.ecmaVersion >= 9)
    throw xM;
  this.raise(e, t);
};
Se.readTmplToken = function() {
  for (var e = "", t = this.pos; ; ) {
    this.pos >= this.input.length && this.raise(this.start, "Unterminated template");
    var n = this.input.charCodeAt(this.pos);
    if (n === 96 || n === 36 && this.input.charCodeAt(this.pos + 1) === 123)
      return this.pos === this.start && (this.type === A.template || this.type === A.invalidTemplate) ? n === 36 ? (this.pos += 2, this.finishToken(A.dollarBraceL)) : (++this.pos, this.finishToken(A.backQuote)) : (e += this.input.slice(t, this.pos), this.finishToken(A.template, e));
    if (n === 92)
      e += this.input.slice(t, this.pos), e += this.readEscapedChar(!0), t = this.pos;
    else if (Nr(n)) {
      switch (e += this.input.slice(t, this.pos), ++this.pos, n) {
        case 13:
          this.input.charCodeAt(this.pos) === 10 && ++this.pos;
        case 10:
          e += `
`;
          break;
        default:
          e += String.fromCharCode(n);
          break;
      }
      this.options.locations && (++this.curLine, this.lineStart = this.pos), t = this.pos;
    } else
      ++this.pos;
  }
};
Se.readInvalidTemplateToken = function() {
  for (; this.pos < this.input.length; this.pos++)
    switch (this.input[this.pos]) {
      case "\\":
        ++this.pos;
        break;
      case "$":
        if (this.input[this.pos + 1] !== "{")
          break;
      // fall through
      case "`":
        return this.finishToken(A.invalidTemplate, this.input.slice(this.start, this.pos));
      case "\r":
        this.input[this.pos + 1] === `
` && ++this.pos;
      // fall through
      case `
`:
      case "\u2028":
      case "\u2029":
        ++this.curLine, this.lineStart = this.pos + 1;
        break;
    }
  this.raise(this.start, "Unterminated template");
};
Se.readEscapedChar = function(e) {
  var t = this.input.charCodeAt(++this.pos);
  switch (++this.pos, t) {
    case 110:
      return `
`;
    // 'n' -> '\n'
    case 114:
      return "\r";
    // 'r' -> '\r'
    case 120:
      return String.fromCharCode(this.readHexChar(2));
    // 'x'
    case 117:
      return _n(this.readCodePoint());
    // 'u'
    case 116:
      return "	";
    // 't' -> '\t'
    case 98:
      return "\b";
    // 'b' -> '\b'
    case 118:
      return "\v";
    // 'v' -> '\u000b'
    case 102:
      return "\f";
    // 'f' -> '\f'
    case 13:
      this.input.charCodeAt(this.pos) === 10 && ++this.pos;
    // '\r\n'
    case 10:
      return this.options.locations && (this.lineStart = this.pos, ++this.curLine), "";
    case 56:
    case 57:
      if (this.strict && this.invalidStringToken(
        this.pos - 1,
        "Invalid escape sequence"
      ), e) {
        var n = this.pos - 1;
        this.invalidStringToken(
          n,
          "Invalid escape sequence in template string"
        );
      }
    default:
      if (t >= 48 && t <= 55) {
        var r = this.input.substr(this.pos - 1, 3).match(/^[0-7]+/)[0], s = parseInt(r, 8);
        return s > 255 && (r = r.slice(0, -1), s = parseInt(r, 8)), this.pos += r.length - 1, t = this.input.charCodeAt(this.pos), (r !== "0" || t === 56 || t === 57) && (this.strict || e) && this.invalidStringToken(
          this.pos - 1 - r.length,
          e ? "Octal literal in template string" : "Octal literal in strict mode"
        ), String.fromCharCode(s);
      }
      return Nr(t) ? (this.options.locations && (this.lineStart = this.pos, ++this.curLine), "") : String.fromCharCode(t);
  }
};
Se.readHexChar = function(e) {
  var t = this.pos, n = this.readInt(16, e);
  return n === null && this.invalidStringToken(t, "Bad character escape sequence"), n;
};
Se.readWord1 = function() {
  this.containsEsc = !1;
  for (var e = "", t = !0, n = this.pos, r = this.options.ecmaVersion >= 6; this.pos < this.input.length; ) {
    var s = this.fullCharCodeAtPos();
    if (Br(s, r))
      this.pos += s <= 65535 ? 1 : 2;
    else if (s === 92) {
      this.containsEsc = !0, e += this.input.slice(n, this.pos);
      var i = this.pos;
      this.input.charCodeAt(++this.pos) !== 117 && this.invalidStringToken(this.pos, "Expecting Unicode escape sequence \\uXXXX"), ++this.pos;
      var u = this.readCodePoint();
      (t ? Bn : Br)(u, r) || this.invalidStringToken(i, "Invalid Unicode escape"), e += _n(u), n = this.pos;
    } else
      break;
    t = !1;
  }
  return e + this.input.slice(n, this.pos);
};
Se.readWord = function() {
  var e = this.readWord1(), t = A.name;
  return this.keywords.test(e) && (t = ba[e]), this.finishToken(t, e);
};
var kE = "8.14.0";
ht.acorn = {
  Parser: ht,
  version: kE,
  defaultOptions: ro,
  Position: Cs,
  SourceLocation: Ei,
  getLineInfo: U3,
  Node: Si,
  TokenType: Le,
  tokTypes: A,
  keywordTypes: ba,
  TokContext: rn,
  tokContexts: nt,
  isIdentifierChar: Br,
  isIdentifierStart: Bn,
  Token: Fa,
  isNewLine: Nr,
  lineBreak: Ut,
  lineBreakG: eE,
  nonASCIIwhitespace: Y3
};
function VE(e, t) {
  return ht.parse(e, t);
}
var TE = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function EM(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function LE(e) {
  if (e.__esModule) return e;
  var t = e.default;
  if (typeof t == "function") {
    var n = function r() {
      return this instanceof r ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    n.prototype = t.prototype;
  } else n = {};
  return Object.defineProperty(n, "__esModule", { value: !0 }), Object.keys(e).forEach(function(r) {
    var s = Object.getOwnPropertyDescriptor(e, r);
    Object.defineProperty(n, r, s.get ? s : {
      enumerable: !0,
      get: function() {
        return e[r];
      }
    });
  }), n;
}
var du = {}, mu = {}, Oc;
function NE() {
  return Oc || (Oc = 1, function(e) {
    (function t(n) {
      var r, s, i, u, o, a;
      function c(x) {
        var B = {}, k, T;
        for (k in x)
          x.hasOwnProperty(k) && (T = x[k], typeof T == "object" && T !== null ? B[k] = c(T) : B[k] = T);
        return B;
      }
      function l(x, B) {
        var k, T, j, Z;
        for (T = x.length, j = 0; T; )
          k = T >>> 1, Z = j + k, B(x[Z]) ? T = k : (j = Z + 1, T -= k + 1);
        return j;
      }
      r = {
        AssignmentExpression: "AssignmentExpression",
        AssignmentPattern: "AssignmentPattern",
        ArrayExpression: "ArrayExpression",
        ArrayPattern: "ArrayPattern",
        ArrowFunctionExpression: "ArrowFunctionExpression",
        AwaitExpression: "AwaitExpression",
        // CAUTION: It's deferred to ES7.
        BlockStatement: "BlockStatement",
        BinaryExpression: "BinaryExpression",
        BreakStatement: "BreakStatement",
        CallExpression: "CallExpression",
        CatchClause: "CatchClause",
        ChainExpression: "ChainExpression",
        ClassBody: "ClassBody",
        ClassDeclaration: "ClassDeclaration",
        ClassExpression: "ClassExpression",
        ComprehensionBlock: "ComprehensionBlock",
        // CAUTION: It's deferred to ES7.
        ComprehensionExpression: "ComprehensionExpression",
        // CAUTION: It's deferred to ES7.
        ConditionalExpression: "ConditionalExpression",
        ContinueStatement: "ContinueStatement",
        DebuggerStatement: "DebuggerStatement",
        DirectiveStatement: "DirectiveStatement",
        DoWhileStatement: "DoWhileStatement",
        EmptyStatement: "EmptyStatement",
        ExportAllDeclaration: "ExportAllDeclaration",
        ExportDefaultDeclaration: "ExportDefaultDeclaration",
        ExportNamedDeclaration: "ExportNamedDeclaration",
        ExportSpecifier: "ExportSpecifier",
        ExpressionStatement: "ExpressionStatement",
        ForStatement: "ForStatement",
        ForInStatement: "ForInStatement",
        ForOfStatement: "ForOfStatement",
        FunctionDeclaration: "FunctionDeclaration",
        FunctionExpression: "FunctionExpression",
        GeneratorExpression: "GeneratorExpression",
        // CAUTION: It's deferred to ES7.
        Identifier: "Identifier",
        IfStatement: "IfStatement",
        ImportExpression: "ImportExpression",
        ImportDeclaration: "ImportDeclaration",
        ImportDefaultSpecifier: "ImportDefaultSpecifier",
        ImportNamespaceSpecifier: "ImportNamespaceSpecifier",
        ImportSpecifier: "ImportSpecifier",
        Literal: "Literal",
        LabeledStatement: "LabeledStatement",
        LogicalExpression: "LogicalExpression",
        MemberExpression: "MemberExpression",
        MetaProperty: "MetaProperty",
        MethodDefinition: "MethodDefinition",
        ModuleSpecifier: "ModuleSpecifier",
        NewExpression: "NewExpression",
        ObjectExpression: "ObjectExpression",
        ObjectPattern: "ObjectPattern",
        PrivateIdentifier: "PrivateIdentifier",
        Program: "Program",
        Property: "Property",
        PropertyDefinition: "PropertyDefinition",
        RestElement: "RestElement",
        ReturnStatement: "ReturnStatement",
        SequenceExpression: "SequenceExpression",
        SpreadElement: "SpreadElement",
        Super: "Super",
        SwitchStatement: "SwitchStatement",
        SwitchCase: "SwitchCase",
        TaggedTemplateExpression: "TaggedTemplateExpression",
        TemplateElement: "TemplateElement",
        TemplateLiteral: "TemplateLiteral",
        ThisExpression: "ThisExpression",
        ThrowStatement: "ThrowStatement",
        TryStatement: "TryStatement",
        UnaryExpression: "UnaryExpression",
        UpdateExpression: "UpdateExpression",
        VariableDeclaration: "VariableDeclaration",
        VariableDeclarator: "VariableDeclarator",
        WhileStatement: "WhileStatement",
        WithStatement: "WithStatement",
        YieldExpression: "YieldExpression"
      }, i = {
        AssignmentExpression: ["left", "right"],
        AssignmentPattern: ["left", "right"],
        ArrayExpression: ["elements"],
        ArrayPattern: ["elements"],
        ArrowFunctionExpression: ["params", "body"],
        AwaitExpression: ["argument"],
        // CAUTION: It's deferred to ES7.
        BlockStatement: ["body"],
        BinaryExpression: ["left", "right"],
        BreakStatement: ["label"],
        CallExpression: ["callee", "arguments"],
        CatchClause: ["param", "body"],
        ChainExpression: ["expression"],
        ClassBody: ["body"],
        ClassDeclaration: ["id", "superClass", "body"],
        ClassExpression: ["id", "superClass", "body"],
        ComprehensionBlock: ["left", "right"],
        // CAUTION: It's deferred to ES7.
        ComprehensionExpression: ["blocks", "filter", "body"],
        // CAUTION: It's deferred to ES7.
        ConditionalExpression: ["test", "consequent", "alternate"],
        ContinueStatement: ["label"],
        DebuggerStatement: [],
        DirectiveStatement: [],
        DoWhileStatement: ["body", "test"],
        EmptyStatement: [],
        ExportAllDeclaration: ["source"],
        ExportDefaultDeclaration: ["declaration"],
        ExportNamedDeclaration: ["declaration", "specifiers", "source"],
        ExportSpecifier: ["exported", "local"],
        ExpressionStatement: ["expression"],
        ForStatement: ["init", "test", "update", "body"],
        ForInStatement: ["left", "right", "body"],
        ForOfStatement: ["left", "right", "body"],
        FunctionDeclaration: ["id", "params", "body"],
        FunctionExpression: ["id", "params", "body"],
        GeneratorExpression: ["blocks", "filter", "body"],
        // CAUTION: It's deferred to ES7.
        Identifier: [],
        IfStatement: ["test", "consequent", "alternate"],
        ImportExpression: ["source"],
        ImportDeclaration: ["specifiers", "source"],
        ImportDefaultSpecifier: ["local"],
        ImportNamespaceSpecifier: ["local"],
        ImportSpecifier: ["imported", "local"],
        Literal: [],
        LabeledStatement: ["label", "body"],
        LogicalExpression: ["left", "right"],
        MemberExpression: ["object", "property"],
        MetaProperty: ["meta", "property"],
        MethodDefinition: ["key", "value"],
        ModuleSpecifier: [],
        NewExpression: ["callee", "arguments"],
        ObjectExpression: ["properties"],
        ObjectPattern: ["properties"],
        PrivateIdentifier: [],
        Program: ["body"],
        Property: ["key", "value"],
        PropertyDefinition: ["key", "value"],
        RestElement: ["argument"],
        ReturnStatement: ["argument"],
        SequenceExpression: ["expressions"],
        SpreadElement: ["argument"],
        Super: [],
        SwitchStatement: ["discriminant", "cases"],
        SwitchCase: ["test", "consequent"],
        TaggedTemplateExpression: ["tag", "quasi"],
        TemplateElement: [],
        TemplateLiteral: ["quasis", "expressions"],
        ThisExpression: [],
        ThrowStatement: ["argument"],
        TryStatement: ["block", "handler", "finalizer"],
        UnaryExpression: ["argument"],
        UpdateExpression: ["argument"],
        VariableDeclaration: ["declarations"],
        VariableDeclarator: ["id", "init"],
        WhileStatement: ["test", "body"],
        WithStatement: ["object", "body"],
        YieldExpression: ["argument"]
      }, u = {}, o = {}, a = {}, s = {
        Break: u,
        Skip: o,
        Remove: a
      };
      function p(x, B) {
        this.parent = x, this.key = B;
      }
      p.prototype.replace = function(B) {
        this.parent[this.key] = B;
      }, p.prototype.remove = function() {
        return Array.isArray(this.parent) ? (this.parent.splice(this.key, 1), !0) : (this.replace(null), !1);
      };
      function d(x, B, k, T) {
        this.node = x, this.path = B, this.wrap = k, this.ref = T;
      }
      function g() {
      }
      g.prototype.path = function() {
        var B, k, T, j, Z, q;
        function X(z, J) {
          if (Array.isArray(J))
            for (T = 0, j = J.length; T < j; ++T)
              z.push(J[T]);
          else
            z.push(J);
        }
        if (!this.__current.path)
          return null;
        for (Z = [], B = 2, k = this.__leavelist.length; B < k; ++B)
          q = this.__leavelist[B], X(Z, q.path);
        return X(Z, this.__current.path), Z;
      }, g.prototype.type = function() {
        var x = this.current();
        return x.type || this.__current.wrap;
      }, g.prototype.parents = function() {
        var B, k, T;
        for (T = [], B = 1, k = this.__leavelist.length; B < k; ++B)
          T.push(this.__leavelist[B].node);
        return T;
      }, g.prototype.current = function() {
        return this.__current.node;
      }, g.prototype.__execute = function(B, k) {
        var T, j;
        return j = void 0, T = this.__current, this.__current = k, this.__state = null, B && (j = B.call(this, k.node, this.__leavelist[this.__leavelist.length - 1].node)), this.__current = T, j;
      }, g.prototype.notify = function(B) {
        this.__state = B;
      }, g.prototype.skip = function() {
        this.notify(o);
      }, g.prototype.break = function() {
        this.notify(u);
      }, g.prototype.remove = function() {
        this.notify(a);
      }, g.prototype.__initialize = function(x, B) {
        this.visitor = B, this.root = x, this.__worklist = [], this.__leavelist = [], this.__current = null, this.__state = null, this.__fallback = null, B.fallback === "iteration" ? this.__fallback = Object.keys : typeof B.fallback == "function" && (this.__fallback = B.fallback), this.__keys = i, B.keys && (this.__keys = Object.assign(Object.create(this.__keys), B.keys));
      };
      function M(x) {
        return x == null ? !1 : typeof x == "object" && typeof x.type == "string";
      }
      function v(x, B) {
        return (x === r.ObjectExpression || x === r.ObjectPattern) && B === "properties";
      }
      function P(x, B) {
        for (var k = x.length - 1; k >= 0; --k)
          if (x[k].node === B)
            return !0;
        return !1;
      }
      g.prototype.traverse = function(B, k) {
        var T, j, Z, q, X, z, J, ie, te, ce, ue, Ge;
        for (this.__initialize(B, k), Ge = {}, T = this.__worklist, j = this.__leavelist, T.push(new d(B, null, null, null)), j.push(new d(null, null, null, null)); T.length; ) {
          if (Z = T.pop(), Z === Ge) {
            if (Z = j.pop(), z = this.__execute(k.leave, Z), this.__state === u || z === u)
              return;
            continue;
          }
          if (Z.node) {
            if (z = this.__execute(k.enter, Z), this.__state === u || z === u)
              return;
            if (T.push(Ge), j.push(Z), this.__state === o || z === o)
              continue;
            if (q = Z.node, X = q.type || Z.wrap, ce = this.__keys[X], !ce)
              if (this.__fallback)
                ce = this.__fallback(q);
              else
                throw new Error("Unknown node type " + X + ".");
            for (ie = ce.length; (ie -= 1) >= 0; )
              if (J = ce[ie], ue = q[J], !!ue) {
                if (Array.isArray(ue)) {
                  for (te = ue.length; (te -= 1) >= 0; )
                    if (ue[te] && !P(j, ue[te])) {
                      if (v(X, ce[ie]))
                        Z = new d(ue[te], [J, te], "Property", null);
                      else if (M(ue[te]))
                        Z = new d(ue[te], [J, te], null, null);
                      else
                        continue;
                      T.push(Z);
                    }
                } else if (M(ue)) {
                  if (P(j, ue))
                    continue;
                  T.push(new d(ue, J, null, null));
                }
              }
          }
        }
      }, g.prototype.replace = function(B, k) {
        var T, j, Z, q, X, z, J, ie, te, ce, ue, Ge, rt;
        function ft(Y) {
          var ne, xe, it, re;
          if (Y.ref.remove()) {
            for (xe = Y.ref.key, re = Y.ref.parent, ne = T.length; ne--; )
              if (it = T[ne], it.ref && it.ref.parent === re) {
                if (it.ref.key < xe)
                  break;
                --it.ref.key;
              }
          }
        }
        for (this.__initialize(B, k), ue = {}, T = this.__worklist, j = this.__leavelist, Ge = {
          root: B
        }, z = new d(B, null, null, new p(Ge, "root")), T.push(z), j.push(z); T.length; ) {
          if (z = T.pop(), z === ue) {
            if (z = j.pop(), X = this.__execute(k.leave, z), X !== void 0 && X !== u && X !== o && X !== a && z.ref.replace(X), (this.__state === a || X === a) && ft(z), this.__state === u || X === u)
              return Ge.root;
            continue;
          }
          if (X = this.__execute(k.enter, z), X !== void 0 && X !== u && X !== o && X !== a && (z.ref.replace(X), z.node = X), (this.__state === a || X === a) && (ft(z), z.node = null), this.__state === u || X === u)
            return Ge.root;
          if (Z = z.node, !!Z && (T.push(ue), j.push(z), !(this.__state === o || X === o))) {
            if (q = Z.type || z.wrap, te = this.__keys[q], !te)
              if (this.__fallback)
                te = this.__fallback(Z);
              else
                throw new Error("Unknown node type " + q + ".");
            for (J = te.length; (J -= 1) >= 0; )
              if (rt = te[J], ce = Z[rt], !!ce)
                if (Array.isArray(ce)) {
                  for (ie = ce.length; (ie -= 1) >= 0; )
                    if (ce[ie]) {
                      if (v(q, te[J]))
                        z = new d(ce[ie], [rt, ie], "Property", new p(ce, ie));
                      else if (M(ce[ie]))
                        z = new d(ce[ie], [rt, ie], null, new p(ce, ie));
                      else
                        continue;
                      T.push(z);
                    }
                } else M(ce) && T.push(new d(ce, rt, null, new p(Z, rt)));
          }
        }
        return Ge.root;
      };
      function V(x, B) {
        var k = new g();
        return k.traverse(x, B);
      }
      function _(x, B) {
        var k = new g();
        return k.replace(x, B);
      }
      function N(x, B) {
        var k;
        return k = l(B, function(j) {
          return j.range[0] > x.range[0];
        }), x.extendedRange = [x.range[0], x.range[1]], k !== B.length && (x.extendedRange[1] = B[k].range[0]), k -= 1, k >= 0 && (x.extendedRange[0] = B[k].range[1]), x;
      }
      function E(x, B, k) {
        var T = [], j, Z, q, X;
        if (!x.range)
          throw new Error("attachComments needs range information");
        if (!k.length) {
          if (B.length) {
            for (q = 0, Z = B.length; q < Z; q += 1)
              j = c(B[q]), j.extendedRange = [0, x.range[0]], T.push(j);
            x.leadingComments = T;
          }
          return x;
        }
        for (q = 0, Z = B.length; q < Z; q += 1)
          T.push(N(c(B[q]), k));
        return X = 0, V(x, {
          enter: function(z) {
            for (var J; X < T.length && (J = T[X], !(J.extendedRange[1] > z.range[0])); )
              J.extendedRange[1] === z.range[0] ? (z.leadingComments || (z.leadingComments = []), z.leadingComments.push(J), T.splice(X, 1)) : X += 1;
            if (X === T.length)
              return s.Break;
            if (T[X].extendedRange[0] > z.range[1])
              return s.Skip;
          }
        }), X = 0, V(x, {
          leave: function(z) {
            for (var J; X < T.length && (J = T[X], !(z.range[1] < J.extendedRange[0])); )
              z.range[1] === J.extendedRange[0] ? (z.trailingComments || (z.trailingComments = []), z.trailingComments.push(J), T.splice(X, 1)) : X += 1;
            if (X === T.length)
              return s.Break;
            if (T[X].extendedRange[0] > z.range[1])
              return s.Skip;
          }
        }), x;
      }
      return n.Syntax = r, n.traverse = V, n.replace = _, n.attachComments = E, n.VisitorKeys = i, n.VisitorOption = s, n.Controller = g, n.cloneEnvironment = function() {
        return t({});
      }, n;
    })(e);
  }(mu)), mu;
}
var Qr = {}, gu = { exports: {} }, jc;
function IE() {
  return jc || (jc = 1, function() {
    function e(u) {
      if (u == null)
        return !1;
      switch (u.type) {
        case "ArrayExpression":
        case "AssignmentExpression":
        case "BinaryExpression":
        case "CallExpression":
        case "ConditionalExpression":
        case "FunctionExpression":
        case "Identifier":
        case "Literal":
        case "LogicalExpression":
        case "MemberExpression":
        case "NewExpression":
        case "ObjectExpression":
        case "SequenceExpression":
        case "ThisExpression":
        case "UnaryExpression":
        case "UpdateExpression":
          return !0;
      }
      return !1;
    }
    function t(u) {
      if (u == null)
        return !1;
      switch (u.type) {
        case "DoWhileStatement":
        case "ForInStatement":
        case "ForStatement":
        case "WhileStatement":
          return !0;
      }
      return !1;
    }
    function n(u) {
      if (u == null)
        return !1;
      switch (u.type) {
        case "BlockStatement":
        case "BreakStatement":
        case "ContinueStatement":
        case "DebuggerStatement":
        case "DoWhileStatement":
        case "EmptyStatement":
        case "ExpressionStatement":
        case "ForInStatement":
        case "ForStatement":
        case "IfStatement":
        case "LabeledStatement":
        case "ReturnStatement":
        case "SwitchStatement":
        case "ThrowStatement":
        case "TryStatement":
        case "VariableDeclaration":
        case "WhileStatement":
        case "WithStatement":
          return !0;
      }
      return !1;
    }
    function r(u) {
      return n(u) || u != null && u.type === "FunctionDeclaration";
    }
    function s(u) {
      switch (u.type) {
        case "IfStatement":
          return u.alternate != null ? u.alternate : u.consequent;
        case "LabeledStatement":
        case "ForStatement":
        case "ForInStatement":
        case "WhileStatement":
        case "WithStatement":
          return u.body;
      }
      return null;
    }
    function i(u) {
      var o;
      if (u.type !== "IfStatement" || u.alternate == null)
        return !1;
      o = u.consequent;
      do {
        if (o.type === "IfStatement" && o.alternate == null)
          return !0;
        o = s(o);
      } while (o);
      return !1;
    }
    gu.exports = {
      isExpression: e,
      isStatement: n,
      isIterationStatement: t,
      isSourceElement: r,
      isProblematicIfStatement: i,
      trailingStatement: s
    };
  }()), gu.exports;
}
var yu = { exports: {} }, Kc;
function wM() {
  return Kc || (Kc = 1, function() {
    var e, t, n, r, s, i;
    t = {
      // ECMAScript 5.1/Unicode v9.0.0 NonAsciiIdentifierStart:
      NonAsciiIdentifierStart: /[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u08A0-\u08B4\u08B6-\u08BD\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]/,
      // ECMAScript 5.1/Unicode v9.0.0 NonAsciiIdentifierPart:
      NonAsciiIdentifierPart: /[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05F0-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u0800-\u082D\u0840-\u085B\u08A0-\u08B4\u08B6-\u08BD\u08D4-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C03\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1\u0CF2\u0D01-\u0D03\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D82\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB9\u0EBB-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECD\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1714\u1720-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u1810-\u1819\u1820-\u1877\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19D9\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1B00-\u1B4B\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C88\u1CD0-\u1CD2\u1CD4-\u1CF6\u1CF8\u1CF9\u1D00-\u1DF5\u1DFB-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u2090-\u209C\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u2E2F\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099\u309A\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA827\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD\uA900-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]/
    }, e = {
      // ECMAScript 6/Unicode v9.0.0 NonAsciiIdentifierStart:
      NonAsciiIdentifierStart: /[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u08A0-\u08B4\u08B6-\u08BD\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF30-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC03-\uDC37\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDF00-\uDF19]|\uD806[\uDCA0-\uDCDF\uDCFF\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50\uDF93-\uDF9F\uDFE0]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00\uDC01]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1]|\uD87E[\uDC00-\uDE1D]/,
      // ECMAScript 6/Unicode v9.0.0 NonAsciiIdentifierPart:
      NonAsciiIdentifierPart: /[\xAA\xB5\xB7\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05F0-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u0800-\u082D\u0840-\u085B\u08A0-\u08B4\u08B6-\u08BD\u08D4-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C03\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1\u0CF2\u0D01-\u0D03\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D82\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB9\u0EBB-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECD\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u1371\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1714\u1720-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u1810-\u1819\u1820-\u1877\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1B00-\u1B4B\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C88\u1CD0-\u1CD2\u1CD4-\u1CF6\u1CF8\u1CF9\u1D00-\u1DF5\u1DFB-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u2090-\u209C\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA827\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD\uA900-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF30-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC00-\uDC46\uDC66-\uDC6F\uDC7F-\uDCBA\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDCA-\uDDCC\uDDD0-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3C-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB7\uDEC0-\uDEC9\uDF00-\uDF19\uDF1D-\uDF2B\uDF30-\uDF39]|\uD806[\uDCA0-\uDCE9\uDCFF\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50-\uDF7E\uDF8F-\uDF9F\uDFE0]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00\uDC01]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4A\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1]|\uD87E[\uDC00-\uDE1D]|\uDB40[\uDD00-\uDDEF]/
    };
    function u(P) {
      return 48 <= P && P <= 57;
    }
    function o(P) {
      return 48 <= P && P <= 57 || // 0..9
      97 <= P && P <= 102 || // a..f
      65 <= P && P <= 70;
    }
    function a(P) {
      return P >= 48 && P <= 55;
    }
    n = [
      5760,
      8192,
      8193,
      8194,
      8195,
      8196,
      8197,
      8198,
      8199,
      8200,
      8201,
      8202,
      8239,
      8287,
      12288,
      65279
    ];
    function c(P) {
      return P === 32 || P === 9 || P === 11 || P === 12 || P === 160 || P >= 5760 && n.indexOf(P) >= 0;
    }
    function l(P) {
      return P === 10 || P === 13 || P === 8232 || P === 8233;
    }
    function p(P) {
      if (P <= 65535)
        return String.fromCharCode(P);
      var V = String.fromCharCode(Math.floor((P - 65536) / 1024) + 55296), _ = String.fromCharCode((P - 65536) % 1024 + 56320);
      return V + _;
    }
    for (r = new Array(128), i = 0; i < 128; ++i)
      r[i] = i >= 97 && i <= 122 || // a..z
      i >= 65 && i <= 90 || // A..Z
      i === 36 || i === 95;
    for (s = new Array(128), i = 0; i < 128; ++i)
      s[i] = i >= 97 && i <= 122 || // a..z
      i >= 65 && i <= 90 || // A..Z
      i >= 48 && i <= 57 || // 0..9
      i === 36 || i === 95;
    function d(P) {
      return P < 128 ? r[P] : t.NonAsciiIdentifierStart.test(p(P));
    }
    function g(P) {
      return P < 128 ? s[P] : t.NonAsciiIdentifierPart.test(p(P));
    }
    function M(P) {
      return P < 128 ? r[P] : e.NonAsciiIdentifierStart.test(p(P));
    }
    function v(P) {
      return P < 128 ? s[P] : e.NonAsciiIdentifierPart.test(p(P));
    }
    yu.exports = {
      isDecimalDigit: u,
      isHexDigit: o,
      isOctalDigit: a,
      isWhiteSpace: c,
      isLineTerminator: l,
      isIdentifierStartES5: d,
      isIdentifierPartES5: g,
      isIdentifierStartES6: M,
      isIdentifierPartES6: v
    };
  }()), yu.exports;
}
var bu = { exports: {} }, Hc;
function ZE() {
  return Hc || (Hc = 1, function() {
    var e = wM();
    function t(d) {
      switch (d) {
        case "implements":
        case "interface":
        case "package":
        case "private":
        case "protected":
        case "public":
        case "static":
        case "let":
          return !0;
        default:
          return !1;
      }
    }
    function n(d, g) {
      return !g && d === "yield" ? !1 : r(d, g);
    }
    function r(d, g) {
      if (g && t(d))
        return !0;
      switch (d.length) {
        case 2:
          return d === "if" || d === "in" || d === "do";
        case 3:
          return d === "var" || d === "for" || d === "new" || d === "try";
        case 4:
          return d === "this" || d === "else" || d === "case" || d === "void" || d === "with" || d === "enum";
        case 5:
          return d === "while" || d === "break" || d === "catch" || d === "throw" || d === "const" || d === "yield" || d === "class" || d === "super";
        case 6:
          return d === "return" || d === "typeof" || d === "delete" || d === "switch" || d === "export" || d === "import";
        case 7:
          return d === "default" || d === "finally" || d === "extends";
        case 8:
          return d === "function" || d === "continue" || d === "debugger";
        case 10:
          return d === "instanceof";
        default:
          return !1;
      }
    }
    function s(d, g) {
      return d === "null" || d === "true" || d === "false" || n(d, g);
    }
    function i(d, g) {
      return d === "null" || d === "true" || d === "false" || r(d, g);
    }
    function u(d) {
      return d === "eval" || d === "arguments";
    }
    function o(d) {
      var g, M, v;
      if (d.length === 0 || (v = d.charCodeAt(0), !e.isIdentifierStartES5(v)))
        return !1;
      for (g = 1, M = d.length; g < M; ++g)
        if (v = d.charCodeAt(g), !e.isIdentifierPartES5(v))
          return !1;
      return !0;
    }
    function a(d, g) {
      return (d - 55296) * 1024 + (g - 56320) + 65536;
    }
    function c(d) {
      var g, M, v, P, V;
      if (d.length === 0)
        return !1;
      for (V = e.isIdentifierStartES6, g = 0, M = d.length; g < M; ++g) {
        if (v = d.charCodeAt(g), 55296 <= v && v <= 56319) {
          if (++g, g >= M || (P = d.charCodeAt(g), !(56320 <= P && P <= 57343)))
            return !1;
          v = a(v, P);
        }
        if (!V(v))
          return !1;
        V = e.isIdentifierPartES6;
      }
      return !0;
    }
    function l(d, g) {
      return o(d) && !s(d, g);
    }
    function p(d, g) {
      return c(d) && !i(d, g);
    }
    bu.exports = {
      isKeywordES5: n,
      isKeywordES6: r,
      isReservedWordES5: s,
      isReservedWordES6: i,
      isRestrictedWord: u,
      isIdentifierNameES5: o,
      isIdentifierNameES6: c,
      isIdentifierES5: l,
      isIdentifierES6: p
    };
  }()), bu.exports;
}
var Yc;
function GE() {
  return Yc || (Yc = 1, function() {
    Qr.ast = IE(), Qr.code = wM(), Qr.keyword = ZE();
  }()), Qr;
}
var es = {}, Mu = {}, Us = {}, $s = {}, qc;
function RE() {
  if (qc) return $s;
  qc = 1;
  var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
  return $s.encode = function(t) {
    if (0 <= t && t < e.length)
      return e[t];
    throw new TypeError("Must be between 0 and 63: " + t);
  }, $s.decode = function(t) {
    var n = 65, r = 90, s = 97, i = 122, u = 48, o = 57, a = 43, c = 47, l = 26, p = 52;
    return n <= t && t <= r ? t - n : s <= t && t <= i ? t - s + l : u <= t && t <= o ? t - u + p : t == a ? 62 : t == c ? 63 : -1;
  }, $s;
}
var Uc;
function SM() {
  if (Uc) return Us;
  Uc = 1;
  var e = RE(), t = 5, n = 1 << t, r = n - 1, s = n;
  function i(o) {
    return o < 0 ? (-o << 1) + 1 : (o << 1) + 0;
  }
  function u(o) {
    var a = (o & 1) === 1, c = o >> 1;
    return a ? -c : c;
  }
  return Us.encode = function(a) {
    var c = "", l, p = i(a);
    do
      l = p & r, p >>>= t, p > 0 && (l |= s), c += e.encode(l);
    while (p > 0);
    return c;
  }, Us.decode = function(a, c, l) {
    var p = a.length, d = 0, g = 0, M, v;
    do {
      if (c >= p)
        throw new Error("Expected more digits in base 64 VLQ value.");
      if (v = e.decode(a.charCodeAt(c++)), v === -1)
        throw new Error("Invalid base64 digit: " + a.charAt(c - 1));
      M = !!(v & s), v &= r, d = d + (v << g), g += t;
    } while (M);
    l.value = u(d), l.rest = c;
  }, Us;
}
var Au = {}, $c;
function ks() {
  return $c || ($c = 1, function(e) {
    function t(E, x, B) {
      if (x in E)
        return E[x];
      if (arguments.length === 3)
        return B;
      throw new Error('"' + x + '" is a required argument.');
    }
    e.getArg = t;
    var n = /^(?:([\w+\-.]+):)?\/\/(?:(\w+:\w+)@)?([\w.-]*)(?::(\d+))?(.*)$/, r = /^data:.+\,.+$/;
    function s(E) {
      var x = E.match(n);
      return x ? {
        scheme: x[1],
        auth: x[2],
        host: x[3],
        port: x[4],
        path: x[5]
      } : null;
    }
    e.urlParse = s;
    function i(E) {
      var x = "";
      return E.scheme && (x += E.scheme + ":"), x += "//", E.auth && (x += E.auth + "@"), E.host && (x += E.host), E.port && (x += ":" + E.port), E.path && (x += E.path), x;
    }
    e.urlGenerate = i;
    function u(E) {
      var x = E, B = s(E);
      if (B) {
        if (!B.path)
          return E;
        x = B.path;
      }
      for (var k = e.isAbsolute(x), T = x.split(/\/+/), j, Z = 0, q = T.length - 1; q >= 0; q--)
        j = T[q], j === "." ? T.splice(q, 1) : j === ".." ? Z++ : Z > 0 && (j === "" ? (T.splice(q + 1, Z), Z = 0) : (T.splice(q, 2), Z--));
      return x = T.join("/"), x === "" && (x = k ? "/" : "."), B ? (B.path = x, i(B)) : x;
    }
    e.normalize = u;
    function o(E, x) {
      E === "" && (E = "."), x === "" && (x = ".");
      var B = s(x), k = s(E);
      if (k && (E = k.path || "/"), B && !B.scheme)
        return k && (B.scheme = k.scheme), i(B);
      if (B || x.match(r))
        return x;
      if (k && !k.host && !k.path)
        return k.host = x, i(k);
      var T = x.charAt(0) === "/" ? x : u(E.replace(/\/+$/, "") + "/" + x);
      return k ? (k.path = T, i(k)) : T;
    }
    e.join = o, e.isAbsolute = function(E) {
      return E.charAt(0) === "/" || n.test(E);
    };
    function a(E, x) {
      E === "" && (E = "."), E = E.replace(/\/$/, "");
      for (var B = 0; x.indexOf(E + "/") !== 0; ) {
        var k = E.lastIndexOf("/");
        if (k < 0 || (E = E.slice(0, k), E.match(/^([^\/]+:\/)?\/*$/)))
          return x;
        ++B;
      }
      return Array(B + 1).join("../") + x.substr(E.length + 1);
    }
    e.relative = a;
    var c = function() {
      var E = /* @__PURE__ */ Object.create(null);
      return !("__proto__" in E);
    }();
    function l(E) {
      return E;
    }
    function p(E) {
      return g(E) ? "$" + E : E;
    }
    e.toSetString = c ? l : p;
    function d(E) {
      return g(E) ? E.slice(1) : E;
    }
    e.fromSetString = c ? l : d;
    function g(E) {
      if (!E)
        return !1;
      var x = E.length;
      if (x < 9 || E.charCodeAt(x - 1) !== 95 || E.charCodeAt(x - 2) !== 95 || E.charCodeAt(x - 3) !== 111 || E.charCodeAt(x - 4) !== 116 || E.charCodeAt(x - 5) !== 111 || E.charCodeAt(x - 6) !== 114 || E.charCodeAt(x - 7) !== 112 || E.charCodeAt(x - 8) !== 95 || E.charCodeAt(x - 9) !== 95)
        return !1;
      for (var B = x - 10; B >= 0; B--)
        if (E.charCodeAt(B) !== 36)
          return !1;
      return !0;
    }
    function M(E, x, B) {
      var k = P(E.source, x.source);
      return k !== 0 || (k = E.originalLine - x.originalLine, k !== 0) || (k = E.originalColumn - x.originalColumn, k !== 0 || B) || (k = E.generatedColumn - x.generatedColumn, k !== 0) || (k = E.generatedLine - x.generatedLine, k !== 0) ? k : P(E.name, x.name);
    }
    e.compareByOriginalPositions = M;
    function v(E, x, B) {
      var k = E.generatedLine - x.generatedLine;
      return k !== 0 || (k = E.generatedColumn - x.generatedColumn, k !== 0 || B) || (k = P(E.source, x.source), k !== 0) || (k = E.originalLine - x.originalLine, k !== 0) || (k = E.originalColumn - x.originalColumn, k !== 0) ? k : P(E.name, x.name);
    }
    e.compareByGeneratedPositionsDeflated = v;
    function P(E, x) {
      return E === x ? 0 : E === null ? 1 : x === null ? -1 : E > x ? 1 : -1;
    }
    function V(E, x) {
      var B = E.generatedLine - x.generatedLine;
      return B !== 0 || (B = E.generatedColumn - x.generatedColumn, B !== 0) || (B = P(E.source, x.source), B !== 0) || (B = E.originalLine - x.originalLine, B !== 0) || (B = E.originalColumn - x.originalColumn, B !== 0) ? B : P(E.name, x.name);
    }
    e.compareByGeneratedPositionsInflated = V;
    function _(E) {
      return JSON.parse(E.replace(/^\)]}'[^\n]*\n/, ""));
    }
    e.parseSourceMapInput = _;
    function N(E, x, B) {
      if (x = x || "", E && (E[E.length - 1] !== "/" && x[0] !== "/" && (E += "/"), x = E + x), B) {
        var k = s(B);
        if (!k)
          throw new Error("sourceMapURL could not be parsed");
        if (k.path) {
          var T = k.path.lastIndexOf("/");
          T >= 0 && (k.path = k.path.substring(0, T + 1));
        }
        x = o(i(k), x);
      }
      return u(x);
    }
    e.computeSourceURL = N;
  }(Au)), Au;
}
var vu = {}, Jc;
function BM() {
  if (Jc) return vu;
  Jc = 1;
  var e = ks(), t = Object.prototype.hasOwnProperty, n = typeof Map < "u";
  function r() {
    this._array = [], this._set = n ? /* @__PURE__ */ new Map() : /* @__PURE__ */ Object.create(null);
  }
  return r.fromArray = function(i, u) {
    for (var o = new r(), a = 0, c = i.length; a < c; a++)
      o.add(i[a], u);
    return o;
  }, r.prototype.size = function() {
    return n ? this._set.size : Object.getOwnPropertyNames(this._set).length;
  }, r.prototype.add = function(i, u) {
    var o = n ? i : e.toSetString(i), a = n ? this.has(i) : t.call(this._set, o), c = this._array.length;
    (!a || u) && this._array.push(i), a || (n ? this._set.set(i, c) : this._set[o] = c);
  }, r.prototype.has = function(i) {
    if (n)
      return this._set.has(i);
    var u = e.toSetString(i);
    return t.call(this._set, u);
  }, r.prototype.indexOf = function(i) {
    if (n) {
      var u = this._set.get(i);
      if (u >= 0)
        return u;
    } else {
      var o = e.toSetString(i);
      if (t.call(this._set, o))
        return this._set[o];
    }
    throw new Error('"' + i + '" is not in the set.');
  }, r.prototype.at = function(i) {
    if (i >= 0 && i < this._array.length)
      return this._array[i];
    throw new Error("No element indexed by " + i);
  }, r.prototype.toArray = function() {
    return this._array.slice();
  }, vu.ArraySet = r, vu;
}
var Cu = {}, Qc;
function XE() {
  if (Qc) return Cu;
  Qc = 1;
  var e = ks();
  function t(r, s) {
    var i = r.generatedLine, u = s.generatedLine, o = r.generatedColumn, a = s.generatedColumn;
    return u > i || u == i && a >= o || e.compareByGeneratedPositionsInflated(r, s) <= 0;
  }
  function n() {
    this._array = [], this._sorted = !0, this._last = { generatedLine: -1, generatedColumn: 0 };
  }
  return n.prototype.unsortedForEach = function(s, i) {
    this._array.forEach(s, i);
  }, n.prototype.add = function(s) {
    t(this._last, s) ? (this._last = s, this._array.push(s)) : (this._sorted = !1, this._array.push(s));
  }, n.prototype.toArray = function() {
    return this._sorted || (this._array.sort(e.compareByGeneratedPositionsInflated), this._sorted = !0), this._array;
  }, Cu.MappingList = n, Cu;
}
var el;
function _M() {
  if (el) return Mu;
  el = 1;
  var e = SM(), t = ks(), n = BM().ArraySet, r = XE().MappingList;
  function s(i) {
    i || (i = {}), this._file = t.getArg(i, "file", null), this._sourceRoot = t.getArg(i, "sourceRoot", null), this._skipValidation = t.getArg(i, "skipValidation", !1), this._sources = new n(), this._names = new n(), this._mappings = new r(), this._sourcesContents = null;
  }
  return s.prototype._version = 3, s.fromSourceMap = function(u) {
    var o = u.sourceRoot, a = new s({
      file: u.file,
      sourceRoot: o
    });
    return u.eachMapping(function(c) {
      var l = {
        generated: {
          line: c.generatedLine,
          column: c.generatedColumn
        }
      };
      c.source != null && (l.source = c.source, o != null && (l.source = t.relative(o, l.source)), l.original = {
        line: c.originalLine,
        column: c.originalColumn
      }, c.name != null && (l.name = c.name)), a.addMapping(l);
    }), u.sources.forEach(function(c) {
      var l = c;
      o !== null && (l = t.relative(o, c)), a._sources.has(l) || a._sources.add(l);
      var p = u.sourceContentFor(c);
      p != null && a.setSourceContent(c, p);
    }), a;
  }, s.prototype.addMapping = function(u) {
    var o = t.getArg(u, "generated"), a = t.getArg(u, "original", null), c = t.getArg(u, "source", null), l = t.getArg(u, "name", null);
    this._skipValidation || this._validateMapping(o, a, c, l), c != null && (c = String(c), this._sources.has(c) || this._sources.add(c)), l != null && (l = String(l), this._names.has(l) || this._names.add(l)), this._mappings.add({
      generatedLine: o.line,
      generatedColumn: o.column,
      originalLine: a != null && a.line,
      originalColumn: a != null && a.column,
      source: c,
      name: l
    });
  }, s.prototype.setSourceContent = function(u, o) {
    var a = u;
    this._sourceRoot != null && (a = t.relative(this._sourceRoot, a)), o != null ? (this._sourcesContents || (this._sourcesContents = /* @__PURE__ */ Object.create(null)), this._sourcesContents[t.toSetString(a)] = o) : this._sourcesContents && (delete this._sourcesContents[t.toSetString(a)], Object.keys(this._sourcesContents).length === 0 && (this._sourcesContents = null));
  }, s.prototype.applySourceMap = function(u, o, a) {
    var c = o;
    if (o == null) {
      if (u.file == null)
        throw new Error(
          `SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's "file" property. Both were omitted.`
        );
      c = u.file;
    }
    var l = this._sourceRoot;
    l != null && (c = t.relative(l, c));
    var p = new n(), d = new n();
    this._mappings.unsortedForEach(function(g) {
      if (g.source === c && g.originalLine != null) {
        var M = u.originalPositionFor({
          line: g.originalLine,
          column: g.originalColumn
        });
        M.source != null && (g.source = M.source, a != null && (g.source = t.join(a, g.source)), l != null && (g.source = t.relative(l, g.source)), g.originalLine = M.line, g.originalColumn = M.column, M.name != null && (g.name = M.name));
      }
      var v = g.source;
      v != null && !p.has(v) && p.add(v);
      var P = g.name;
      P != null && !d.has(P) && d.add(P);
    }, this), this._sources = p, this._names = d, u.sources.forEach(function(g) {
      var M = u.sourceContentFor(g);
      M != null && (a != null && (g = t.join(a, g)), l != null && (g = t.relative(l, g)), this.setSourceContent(g, M));
    }, this);
  }, s.prototype._validateMapping = function(u, o, a, c) {
    if (o && typeof o.line != "number" && typeof o.column != "number")
      throw new Error(
        "original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values."
      );
    if (!(u && "line" in u && "column" in u && u.line > 0 && u.column >= 0 && !o && !a && !c)) {
      if (u && "line" in u && "column" in u && o && "line" in o && "column" in o && u.line > 0 && u.column >= 0 && o.line > 0 && o.column >= 0 && a)
        return;
      throw new Error("Invalid mapping: " + JSON.stringify({
        generated: u,
        source: a,
        original: o,
        name: c
      }));
    }
  }, s.prototype._serializeMappings = function() {
    for (var u = 0, o = 1, a = 0, c = 0, l = 0, p = 0, d = "", g, M, v, P, V = this._mappings.toArray(), _ = 0, N = V.length; _ < N; _++) {
      if (M = V[_], g = "", M.generatedLine !== o)
        for (u = 0; M.generatedLine !== o; )
          g += ";", o++;
      else if (_ > 0) {
        if (!t.compareByGeneratedPositionsInflated(M, V[_ - 1]))
          continue;
        g += ",";
      }
      g += e.encode(M.generatedColumn - u), u = M.generatedColumn, M.source != null && (P = this._sources.indexOf(M.source), g += e.encode(P - p), p = P, g += e.encode(M.originalLine - 1 - c), c = M.originalLine - 1, g += e.encode(M.originalColumn - a), a = M.originalColumn, M.name != null && (v = this._names.indexOf(M.name), g += e.encode(v - l), l = v)), d += g;
    }
    return d;
  }, s.prototype._generateSourcesContent = function(u, o) {
    return u.map(function(a) {
      if (!this._sourcesContents)
        return null;
      o != null && (a = t.relative(o, a));
      var c = t.toSetString(a);
      return Object.prototype.hasOwnProperty.call(this._sourcesContents, c) ? this._sourcesContents[c] : null;
    }, this);
  }, s.prototype.toJSON = function() {
    var u = {
      version: this._version,
      sources: this._sources.toArray(),
      names: this._names.toArray(),
      mappings: this._serializeMappings()
    };
    return this._file != null && (u.file = this._file), this._sourceRoot != null && (u.sourceRoot = this._sourceRoot), this._sourcesContents && (u.sourcesContent = this._generateSourcesContent(u.sources, u.sourceRoot)), u;
  }, s.prototype.toString = function() {
    return JSON.stringify(this.toJSON());
  }, Mu.SourceMapGenerator = s, Mu;
}
var ts = {}, Pu = {}, tl;
function WE() {
  return tl || (tl = 1, function(e) {
    e.GREATEST_LOWER_BOUND = 1, e.LEAST_UPPER_BOUND = 2;
    function t(n, r, s, i, u, o) {
      var a = Math.floor((r - n) / 2) + n, c = u(s, i[a], !0);
      return c === 0 ? a : c > 0 ? r - a > 1 ? t(a, r, s, i, u, o) : o == e.LEAST_UPPER_BOUND ? r < i.length ? r : -1 : a : a - n > 1 ? t(n, a, s, i, u, o) : o == e.LEAST_UPPER_BOUND ? a : n < 0 ? -1 : n;
    }
    e.search = function(r, s, i, u) {
      if (s.length === 0)
        return -1;
      var o = t(
        -1,
        s.length,
        r,
        s,
        i,
        u || e.GREATEST_LOWER_BOUND
      );
      if (o < 0)
        return -1;
      for (; o - 1 >= 0 && i(s[o], s[o - 1], !0) === 0; )
        --o;
      return o;
    };
  }(Pu)), Pu;
}
var Du = {}, nl;
function zE() {
  if (nl) return Du;
  nl = 1;
  function e(r, s, i) {
    var u = r[s];
    r[s] = r[i], r[i] = u;
  }
  function t(r, s) {
    return Math.round(r + Math.random() * (s - r));
  }
  function n(r, s, i, u) {
    if (i < u) {
      var o = t(i, u), a = i - 1;
      e(r, o, u);
      for (var c = r[u], l = i; l < u; l++)
        s(r[l], c) <= 0 && (a += 1, e(r, a, l));
      e(r, a + 1, l);
      var p = a + 1;
      n(r, s, i, p - 1), n(r, s, p + 1, u);
    }
  }
  return Du.quickSort = function(r, s) {
    n(r, s, 0, r.length - 1);
  }, Du;
}
var rl;
function OE() {
  if (rl) return ts;
  rl = 1;
  var e = ks(), t = WE(), n = BM().ArraySet, r = SM(), s = zE().quickSort;
  function i(c, l) {
    var p = c;
    return typeof c == "string" && (p = e.parseSourceMapInput(c)), p.sections != null ? new a(p, l) : new u(p, l);
  }
  i.fromSourceMap = function(c, l) {
    return u.fromSourceMap(c, l);
  }, i.prototype._version = 3, i.prototype.__generatedMappings = null, Object.defineProperty(i.prototype, "_generatedMappings", {
    configurable: !0,
    enumerable: !0,
    get: function() {
      return this.__generatedMappings || this._parseMappings(this._mappings, this.sourceRoot), this.__generatedMappings;
    }
  }), i.prototype.__originalMappings = null, Object.defineProperty(i.prototype, "_originalMappings", {
    configurable: !0,
    enumerable: !0,
    get: function() {
      return this.__originalMappings || this._parseMappings(this._mappings, this.sourceRoot), this.__originalMappings;
    }
  }), i.prototype._charIsMappingSeparator = function(l, p) {
    var d = l.charAt(p);
    return d === ";" || d === ",";
  }, i.prototype._parseMappings = function(l, p) {
    throw new Error("Subclasses must implement _parseMappings");
  }, i.GENERATED_ORDER = 1, i.ORIGINAL_ORDER = 2, i.GREATEST_LOWER_BOUND = 1, i.LEAST_UPPER_BOUND = 2, i.prototype.eachMapping = function(l, p, d) {
    var g = p || null, M = d || i.GENERATED_ORDER, v;
    switch (M) {
      case i.GENERATED_ORDER:
        v = this._generatedMappings;
        break;
      case i.ORIGINAL_ORDER:
        v = this._originalMappings;
        break;
      default:
        throw new Error("Unknown order of iteration.");
    }
    var P = this.sourceRoot;
    v.map(function(V) {
      var _ = V.source === null ? null : this._sources.at(V.source);
      return _ = e.computeSourceURL(P, _, this._sourceMapURL), {
        source: _,
        generatedLine: V.generatedLine,
        generatedColumn: V.generatedColumn,
        originalLine: V.originalLine,
        originalColumn: V.originalColumn,
        name: V.name === null ? null : this._names.at(V.name)
      };
    }, this).forEach(l, g);
  }, i.prototype.allGeneratedPositionsFor = function(l) {
    var p = e.getArg(l, "line"), d = {
      source: e.getArg(l, "source"),
      originalLine: p,
      originalColumn: e.getArg(l, "column", 0)
    };
    if (d.source = this._findSourceIndex(d.source), d.source < 0)
      return [];
    var g = [], M = this._findMapping(
      d,
      this._originalMappings,
      "originalLine",
      "originalColumn",
      e.compareByOriginalPositions,
      t.LEAST_UPPER_BOUND
    );
    if (M >= 0) {
      var v = this._originalMappings[M];
      if (l.column === void 0)
        for (var P = v.originalLine; v && v.originalLine === P; )
          g.push({
            line: e.getArg(v, "generatedLine", null),
            column: e.getArg(v, "generatedColumn", null),
            lastColumn: e.getArg(v, "lastGeneratedColumn", null)
          }), v = this._originalMappings[++M];
      else
        for (var V = v.originalColumn; v && v.originalLine === p && v.originalColumn == V; )
          g.push({
            line: e.getArg(v, "generatedLine", null),
            column: e.getArg(v, "generatedColumn", null),
            lastColumn: e.getArg(v, "lastGeneratedColumn", null)
          }), v = this._originalMappings[++M];
    }
    return g;
  }, ts.SourceMapConsumer = i;
  function u(c, l) {
    var p = c;
    typeof c == "string" && (p = e.parseSourceMapInput(c));
    var d = e.getArg(p, "version"), g = e.getArg(p, "sources"), M = e.getArg(p, "names", []), v = e.getArg(p, "sourceRoot", null), P = e.getArg(p, "sourcesContent", null), V = e.getArg(p, "mappings"), _ = e.getArg(p, "file", null);
    if (d != this._version)
      throw new Error("Unsupported version: " + d);
    v && (v = e.normalize(v)), g = g.map(String).map(e.normalize).map(function(N) {
      return v && e.isAbsolute(v) && e.isAbsolute(N) ? e.relative(v, N) : N;
    }), this._names = n.fromArray(M.map(String), !0), this._sources = n.fromArray(g, !0), this._absoluteSources = this._sources.toArray().map(function(N) {
      return e.computeSourceURL(v, N, l);
    }), this.sourceRoot = v, this.sourcesContent = P, this._mappings = V, this._sourceMapURL = l, this.file = _;
  }
  u.prototype = Object.create(i.prototype), u.prototype.consumer = i, u.prototype._findSourceIndex = function(c) {
    var l = c;
    if (this.sourceRoot != null && (l = e.relative(this.sourceRoot, l)), this._sources.has(l))
      return this._sources.indexOf(l);
    var p;
    for (p = 0; p < this._absoluteSources.length; ++p)
      if (this._absoluteSources[p] == c)
        return p;
    return -1;
  }, u.fromSourceMap = function(l, p) {
    var d = Object.create(u.prototype), g = d._names = n.fromArray(l._names.toArray(), !0), M = d._sources = n.fromArray(l._sources.toArray(), !0);
    d.sourceRoot = l._sourceRoot, d.sourcesContent = l._generateSourcesContent(
      d._sources.toArray(),
      d.sourceRoot
    ), d.file = l._file, d._sourceMapURL = p, d._absoluteSources = d._sources.toArray().map(function(B) {
      return e.computeSourceURL(d.sourceRoot, B, p);
    });
    for (var v = l._mappings.toArray().slice(), P = d.__generatedMappings = [], V = d.__originalMappings = [], _ = 0, N = v.length; _ < N; _++) {
      var E = v[_], x = new o();
      x.generatedLine = E.generatedLine, x.generatedColumn = E.generatedColumn, E.source && (x.source = M.indexOf(E.source), x.originalLine = E.originalLine, x.originalColumn = E.originalColumn, E.name && (x.name = g.indexOf(E.name)), V.push(x)), P.push(x);
    }
    return s(d.__originalMappings, e.compareByOriginalPositions), d;
  }, u.prototype._version = 3, Object.defineProperty(u.prototype, "sources", {
    get: function() {
      return this._absoluteSources.slice();
    }
  });
  function o() {
    this.generatedLine = 0, this.generatedColumn = 0, this.source = null, this.originalLine = null, this.originalColumn = null, this.name = null;
  }
  u.prototype._parseMappings = function(l, p) {
    for (var d = 1, g = 0, M = 0, v = 0, P = 0, V = 0, _ = l.length, N = 0, E = {}, x = {}, B = [], k = [], T, j, Z, q, X; N < _; )
      if (l.charAt(N) === ";")
        d++, N++, g = 0;
      else if (l.charAt(N) === ",")
        N++;
      else {
        for (T = new o(), T.generatedLine = d, q = N; q < _ && !this._charIsMappingSeparator(l, q); q++)
          ;
        if (j = l.slice(N, q), Z = E[j], Z)
          N += j.length;
        else {
          for (Z = []; N < q; )
            r.decode(l, N, x), X = x.value, N = x.rest, Z.push(X);
          if (Z.length === 2)
            throw new Error("Found a source, but no line and column");
          if (Z.length === 3)
            throw new Error("Found a source and line, but no column");
          E[j] = Z;
        }
        T.generatedColumn = g + Z[0], g = T.generatedColumn, Z.length > 1 && (T.source = P + Z[1], P += Z[1], T.originalLine = M + Z[2], M = T.originalLine, T.originalLine += 1, T.originalColumn = v + Z[3], v = T.originalColumn, Z.length > 4 && (T.name = V + Z[4], V += Z[4])), k.push(T), typeof T.originalLine == "number" && B.push(T);
      }
    s(k, e.compareByGeneratedPositionsDeflated), this.__generatedMappings = k, s(B, e.compareByOriginalPositions), this.__originalMappings = B;
  }, u.prototype._findMapping = function(l, p, d, g, M, v) {
    if (l[d] <= 0)
      throw new TypeError("Line must be greater than or equal to 1, got " + l[d]);
    if (l[g] < 0)
      throw new TypeError("Column must be greater than or equal to 0, got " + l[g]);
    return t.search(l, p, M, v);
  }, u.prototype.computeColumnSpans = function() {
    for (var l = 0; l < this._generatedMappings.length; ++l) {
      var p = this._generatedMappings[l];
      if (l + 1 < this._generatedMappings.length) {
        var d = this._generatedMappings[l + 1];
        if (p.generatedLine === d.generatedLine) {
          p.lastGeneratedColumn = d.generatedColumn - 1;
          continue;
        }
      }
      p.lastGeneratedColumn = 1 / 0;
    }
  }, u.prototype.originalPositionFor = function(l) {
    var p = {
      generatedLine: e.getArg(l, "line"),
      generatedColumn: e.getArg(l, "column")
    }, d = this._findMapping(
      p,
      this._generatedMappings,
      "generatedLine",
      "generatedColumn",
      e.compareByGeneratedPositionsDeflated,
      e.getArg(l, "bias", i.GREATEST_LOWER_BOUND)
    );
    if (d >= 0) {
      var g = this._generatedMappings[d];
      if (g.generatedLine === p.generatedLine) {
        var M = e.getArg(g, "source", null);
        M !== null && (M = this._sources.at(M), M = e.computeSourceURL(this.sourceRoot, M, this._sourceMapURL));
        var v = e.getArg(g, "name", null);
        return v !== null && (v = this._names.at(v)), {
          source: M,
          line: e.getArg(g, "originalLine", null),
          column: e.getArg(g, "originalColumn", null),
          name: v
        };
      }
    }
    return {
      source: null,
      line: null,
      column: null,
      name: null
    };
  }, u.prototype.hasContentsOfAllSources = function() {
    return this.sourcesContent ? this.sourcesContent.length >= this._sources.size() && !this.sourcesContent.some(function(l) {
      return l == null;
    }) : !1;
  }, u.prototype.sourceContentFor = function(l, p) {
    if (!this.sourcesContent)
      return null;
    var d = this._findSourceIndex(l);
    if (d >= 0)
      return this.sourcesContent[d];
    var g = l;
    this.sourceRoot != null && (g = e.relative(this.sourceRoot, g));
    var M;
    if (this.sourceRoot != null && (M = e.urlParse(this.sourceRoot))) {
      var v = g.replace(/^file:\/\//, "");
      if (M.scheme == "file" && this._sources.has(v))
        return this.sourcesContent[this._sources.indexOf(v)];
      if ((!M.path || M.path == "/") && this._sources.has("/" + g))
        return this.sourcesContent[this._sources.indexOf("/" + g)];
    }
    if (p)
      return null;
    throw new Error('"' + g + '" is not in the SourceMap.');
  }, u.prototype.generatedPositionFor = function(l) {
    var p = e.getArg(l, "source");
    if (p = this._findSourceIndex(p), p < 0)
      return {
        line: null,
        column: null,
        lastColumn: null
      };
    var d = {
      source: p,
      originalLine: e.getArg(l, "line"),
      originalColumn: e.getArg(l, "column")
    }, g = this._findMapping(
      d,
      this._originalMappings,
      "originalLine",
      "originalColumn",
      e.compareByOriginalPositions,
      e.getArg(l, "bias", i.GREATEST_LOWER_BOUND)
    );
    if (g >= 0) {
      var M = this._originalMappings[g];
      if (M.source === d.source)
        return {
          line: e.getArg(M, "generatedLine", null),
          column: e.getArg(M, "generatedColumn", null),
          lastColumn: e.getArg(M, "lastGeneratedColumn", null)
        };
    }
    return {
      line: null,
      column: null,
      lastColumn: null
    };
  }, ts.BasicSourceMapConsumer = u;
  function a(c, l) {
    var p = c;
    typeof c == "string" && (p = e.parseSourceMapInput(c));
    var d = e.getArg(p, "version"), g = e.getArg(p, "sections");
    if (d != this._version)
      throw new Error("Unsupported version: " + d);
    this._sources = new n(), this._names = new n();
    var M = {
      line: -1,
      column: 0
    };
    this._sections = g.map(function(v) {
      if (v.url)
        throw new Error("Support for url field in sections not implemented.");
      var P = e.getArg(v, "offset"), V = e.getArg(P, "line"), _ = e.getArg(P, "column");
      if (V < M.line || V === M.line && _ < M.column)
        throw new Error("Section offsets must be ordered and non-overlapping.");
      return M = P, {
        generatedOffset: {
          // The offset fields are 0-based, but we use 1-based indices when
          // encoding/decoding from VLQ.
          generatedLine: V + 1,
          generatedColumn: _ + 1
        },
        consumer: new i(e.getArg(v, "map"), l)
      };
    });
  }
  return a.prototype = Object.create(i.prototype), a.prototype.constructor = i, a.prototype._version = 3, Object.defineProperty(a.prototype, "sources", {
    get: function() {
      for (var c = [], l = 0; l < this._sections.length; l++)
        for (var p = 0; p < this._sections[l].consumer.sources.length; p++)
          c.push(this._sections[l].consumer.sources[p]);
      return c;
    }
  }), a.prototype.originalPositionFor = function(l) {
    var p = {
      generatedLine: e.getArg(l, "line"),
      generatedColumn: e.getArg(l, "column")
    }, d = t.search(
      p,
      this._sections,
      function(M, v) {
        var P = M.generatedLine - v.generatedOffset.generatedLine;
        return P || M.generatedColumn - v.generatedOffset.generatedColumn;
      }
    ), g = this._sections[d];
    return g ? g.consumer.originalPositionFor({
      line: p.generatedLine - (g.generatedOffset.generatedLine - 1),
      column: p.generatedColumn - (g.generatedOffset.generatedLine === p.generatedLine ? g.generatedOffset.generatedColumn - 1 : 0),
      bias: l.bias
    }) : {
      source: null,
      line: null,
      column: null,
      name: null
    };
  }, a.prototype.hasContentsOfAllSources = function() {
    return this._sections.every(function(l) {
      return l.consumer.hasContentsOfAllSources();
    });
  }, a.prototype.sourceContentFor = function(l, p) {
    for (var d = 0; d < this._sections.length; d++) {
      var g = this._sections[d], M = g.consumer.sourceContentFor(l, !0);
      if (M)
        return M;
    }
    if (p)
      return null;
    throw new Error('"' + l + '" is not in the SourceMap.');
  }, a.prototype.generatedPositionFor = function(l) {
    for (var p = 0; p < this._sections.length; p++) {
      var d = this._sections[p];
      if (d.consumer._findSourceIndex(e.getArg(l, "source")) !== -1) {
        var g = d.consumer.generatedPositionFor(l);
        if (g) {
          var M = {
            line: g.line + (d.generatedOffset.generatedLine - 1),
            column: g.column + (d.generatedOffset.generatedLine === g.line ? d.generatedOffset.generatedColumn - 1 : 0)
          };
          return M;
        }
      }
    }
    return {
      line: null,
      column: null
    };
  }, a.prototype._parseMappings = function(l, p) {
    this.__generatedMappings = [], this.__originalMappings = [];
    for (var d = 0; d < this._sections.length; d++)
      for (var g = this._sections[d], M = g.consumer._generatedMappings, v = 0; v < M.length; v++) {
        var P = M[v], V = g.consumer._sources.at(P.source);
        V = e.computeSourceURL(g.consumer.sourceRoot, V, this._sourceMapURL), this._sources.add(V), V = this._sources.indexOf(V);
        var _ = null;
        P.name && (_ = g.consumer._names.at(P.name), this._names.add(_), _ = this._names.indexOf(_));
        var N = {
          source: V,
          generatedLine: P.generatedLine + (g.generatedOffset.generatedLine - 1),
          generatedColumn: P.generatedColumn + (g.generatedOffset.generatedLine === P.generatedLine ? g.generatedOffset.generatedColumn - 1 : 0),
          originalLine: P.originalLine,
          originalColumn: P.originalColumn,
          name: _
        };
        this.__generatedMappings.push(N), typeof N.originalLine == "number" && this.__originalMappings.push(N);
      }
    s(this.__generatedMappings, e.compareByGeneratedPositionsDeflated), s(this.__originalMappings, e.compareByOriginalPositions);
  }, ts.IndexedSourceMapConsumer = a, ts;
}
var Fu = {}, sl;
function jE() {
  if (sl) return Fu;
  sl = 1;
  var e = _M().SourceMapGenerator, t = ks(), n = /(\r?\n)/, r = 10, s = "$$$isSourceNode$$$";
  function i(u, o, a, c, l) {
    this.children = [], this.sourceContents = {}, this.line = u ?? null, this.column = o ?? null, this.source = a ?? null, this.name = l ?? null, this[s] = !0, c != null && this.add(c);
  }
  return i.fromStringWithSourceMap = function(o, a, c) {
    var l = new i(), p = o.split(n), d = 0, g = function() {
      var _ = E(), N = E() || "";
      return _ + N;
      function E() {
        return d < p.length ? p[d++] : void 0;
      }
    }, M = 1, v = 0, P = null;
    return a.eachMapping(function(_) {
      if (P !== null)
        if (M < _.generatedLine)
          V(P, g()), M++, v = 0;
        else {
          var N = p[d] || "", E = N.substr(0, _.generatedColumn - v);
          p[d] = N.substr(_.generatedColumn - v), v = _.generatedColumn, V(P, E), P = _;
          return;
        }
      for (; M < _.generatedLine; )
        l.add(g()), M++;
      if (v < _.generatedColumn) {
        var N = p[d] || "";
        l.add(N.substr(0, _.generatedColumn)), p[d] = N.substr(_.generatedColumn), v = _.generatedColumn;
      }
      P = _;
    }, this), d < p.length && (P && V(P, g()), l.add(p.splice(d).join(""))), a.sources.forEach(function(_) {
      var N = a.sourceContentFor(_);
      N != null && (c != null && (_ = t.join(c, _)), l.setSourceContent(_, N));
    }), l;
    function V(_, N) {
      if (_ === null || _.source === void 0)
        l.add(N);
      else {
        var E = c ? t.join(c, _.source) : _.source;
        l.add(new i(
          _.originalLine,
          _.originalColumn,
          E,
          N,
          _.name
        ));
      }
    }
  }, i.prototype.add = function(o) {
    if (Array.isArray(o))
      o.forEach(function(a) {
        this.add(a);
      }, this);
    else if (o[s] || typeof o == "string")
      o && this.children.push(o);
    else
      throw new TypeError(
        "Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + o
      );
    return this;
  }, i.prototype.prepend = function(o) {
    if (Array.isArray(o))
      for (var a = o.length - 1; a >= 0; a--)
        this.prepend(o[a]);
    else if (o[s] || typeof o == "string")
      this.children.unshift(o);
    else
      throw new TypeError(
        "Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + o
      );
    return this;
  }, i.prototype.walk = function(o) {
    for (var a, c = 0, l = this.children.length; c < l; c++)
      a = this.children[c], a[s] ? a.walk(o) : a !== "" && o(a, {
        source: this.source,
        line: this.line,
        column: this.column,
        name: this.name
      });
  }, i.prototype.join = function(o) {
    var a, c, l = this.children.length;
    if (l > 0) {
      for (a = [], c = 0; c < l - 1; c++)
        a.push(this.children[c]), a.push(o);
      a.push(this.children[c]), this.children = a;
    }
    return this;
  }, i.prototype.replaceRight = function(o, a) {
    var c = this.children[this.children.length - 1];
    return c[s] ? c.replaceRight(o, a) : typeof c == "string" ? this.children[this.children.length - 1] = c.replace(o, a) : this.children.push("".replace(o, a)), this;
  }, i.prototype.setSourceContent = function(o, a) {
    this.sourceContents[t.toSetString(o)] = a;
  }, i.prototype.walkSourceContents = function(o) {
    for (var a = 0, c = this.children.length; a < c; a++)
      this.children[a][s] && this.children[a].walkSourceContents(o);
    for (var l = Object.keys(this.sourceContents), a = 0, c = l.length; a < c; a++)
      o(t.fromSetString(l[a]), this.sourceContents[l[a]]);
  }, i.prototype.toString = function() {
    var o = "";
    return this.walk(function(a) {
      o += a;
    }), o;
  }, i.prototype.toStringWithSourceMap = function(o) {
    var a = {
      code: "",
      line: 1,
      column: 0
    }, c = new e(o), l = !1, p = null, d = null, g = null, M = null;
    return this.walk(function(v, P) {
      a.code += v, P.source !== null && P.line !== null && P.column !== null ? ((p !== P.source || d !== P.line || g !== P.column || M !== P.name) && c.addMapping({
        source: P.source,
        original: {
          line: P.line,
          column: P.column
        },
        generated: {
          line: a.line,
          column: a.column
        },
        name: P.name
      }), p = P.source, d = P.line, g = P.column, M = P.name, l = !0) : l && (c.addMapping({
        generated: {
          line: a.line,
          column: a.column
        }
      }), p = null, l = !1);
      for (var V = 0, _ = v.length; V < _; V++)
        v.charCodeAt(V) === r ? (a.line++, a.column = 0, V + 1 === _ ? (p = null, l = !1) : l && c.addMapping({
          source: P.source,
          original: {
            line: P.line,
            column: P.column
          },
          generated: {
            line: a.line,
            column: a.column
          },
          name: P.name
        })) : a.column++;
    }), this.walkSourceContents(function(v, P) {
      c.setSourceContent(v, P);
    }), { code: a.code, map: c };
  }, Fu.SourceNode = i, Fu;
}
var il;
function KE() {
  return il || (il = 1, es.SourceMapGenerator = _M().SourceMapGenerator, es.SourceMapConsumer = OE().SourceMapConsumer, es.SourceNode = jE().SourceNode), es;
}
const HE = "escodegen", YE = "ECMAScript code generator", qE = "http://github.com/estools/escodegen", UE = "escodegen.js", $E = { esgenerate: "./bin/esgenerate.js", escodegen: "./bin/escodegen.js" }, JE = ["LICENSE.BSD", "README.md", "bin", "escodegen.js", "package.json"], QE = "2.1.0", ew = { node: ">=6.0" }, tw = [{ name: "Yusuke Suzuki", email: "utatane.tea@gmail.com", web: "http://github.com/Constellation" }], nw = { type: "git", url: "http://github.com/estools/escodegen.git" }, rw = { estraverse: "^5.2.0", esutils: "^2.0.2", esprima: "^4.0.1" }, sw = { "source-map": "~0.6.1" }, iw = { acorn: "^8.0.4", bluebird: "^3.4.7", "bower-registry-client": "^1.0.0", chai: "^4.2.0", "chai-exclude": "^2.0.2", "commonjs-everywhere": "^0.9.7", gulp: "^4.0.2", "gulp-eslint": "^6.0.0", "gulp-mocha": "^7.0.2", minimist: "^1.2.5", optionator: "^0.9.1", semver: "^7.3.4" }, uw = "BSD-2-Clause", ow = { test: "gulp travis", "unit-test": "gulp test", lint: "gulp lint", release: "node tools/release.js", "build-min": "./node_modules/.bin/cjsify -ma path: tools/entry-point.js > escodegen.browser.min.js", build: "./node_modules/.bin/cjsify -a path: tools/entry-point.js > escodegen.browser.js" }, aw = {
  name: HE,
  description: YE,
  homepage: qE,
  main: UE,
  bin: $E,
  files: JE,
  version: QE,
  engines: ew,
  maintainers: tw,
  repository: nw,
  dependencies: rw,
  optionalDependencies: sw,
  devDependencies: iw,
  license: uw,
  scripts: ow
};
var ul;
function cw() {
  return ul || (ul = 1, function(e) {
    (function() {
      var t, n, r, s, i, u, o, a, c, l, p, d, g, M, v, P, V, _, N, E, x, B, k, T, j, Z;
      i = NE(), u = GE(), t = i.Syntax;
      function q(h) {
        return Be.Expression.hasOwnProperty(h.type);
      }
      function X(h) {
        return Be.Statement.hasOwnProperty(h.type);
      }
      n = {
        Sequence: 0,
        Yield: 1,
        Assignment: 1,
        Conditional: 2,
        ArrowFunction: 2,
        Coalesce: 3,
        LogicalOR: 4,
        LogicalAND: 5,
        BitwiseOR: 6,
        BitwiseXOR: 7,
        BitwiseAND: 8,
        Equality: 9,
        Relational: 10,
        BitwiseSHIFT: 11,
        Additive: 12,
        Multiplicative: 13,
        Exponentiation: 14,
        Await: 15,
        Unary: 15,
        Postfix: 16,
        OptionalChaining: 17,
        Call: 18,
        New: 19,
        TaggedTemplate: 20,
        Member: 21,
        Primary: 22
      }, r = {
        "??": n.Coalesce,
        "||": n.LogicalOR,
        "&&": n.LogicalAND,
        "|": n.BitwiseOR,
        "^": n.BitwiseXOR,
        "&": n.BitwiseAND,
        "==": n.Equality,
        "!=": n.Equality,
        "===": n.Equality,
        "!==": n.Equality,
        is: n.Equality,
        isnt: n.Equality,
        "<": n.Relational,
        ">": n.Relational,
        "<=": n.Relational,
        ">=": n.Relational,
        in: n.Relational,
        instanceof: n.Relational,
        "<<": n.BitwiseSHIFT,
        ">>": n.BitwiseSHIFT,
        ">>>": n.BitwiseSHIFT,
        "+": n.Additive,
        "-": n.Additive,
        "*": n.Multiplicative,
        "%": n.Multiplicative,
        "/": n.Multiplicative,
        "**": n.Exponentiation
      };
      var z = 1, J = 2, ie = 4, te = 8, ce = 16, ue = 32, Ge = 64, rt = J | ie, ft = z | J, Y = z | J | ie, ne = z, xe = ie, it = z | ie, re = z, Re = z | ue, De = 0, Te = z | ce, at = z | te;
      function fe() {
        return {
          indent: null,
          base: null,
          parse: null,
          comment: !1,
          format: {
            indent: {
              style: "    ",
              base: 0,
              adjustMultilineComment: !1
            },
            newline: `
`,
            space: " ",
            json: !1,
            renumber: !1,
            hexadecimal: !1,
            quotes: "single",
            escapeless: !1,
            compact: !1,
            parentheses: !0,
            semicolons: !0,
            safeConcatenation: !1,
            preserveBlankLines: !1
          },
          moz: {
            comprehensionExpressionStartsWithAssignment: !1,
            starlessGenerator: !1
          },
          sourceMap: null,
          sourceMapRoot: null,
          sourceMapWithCode: !1,
          directive: !1,
          raw: !0,
          verbatim: null,
          sourceCode: null
        };
      }
      function Ne(h, y) {
        var m = "";
        for (y |= 0; y > 0; y >>>= 1, h += h)
          y & 1 && (m += h);
        return m;
      }
      function vt(h) {
        return /[\r\n]/g.test(h);
      }
      function se(h) {
        var y = h.length;
        return y && u.code.isLineTerminator(h.charCodeAt(y - 1));
      }
      function U(h, y) {
        var m;
        for (m in y)
          y.hasOwnProperty(m) && (h[m] = y[m]);
        return h;
      }
      function ze(h, y) {
        var m, b;
        function D(I) {
          return typeof I == "object" && I instanceof Object && !(I instanceof RegExp);
        }
        for (m in y)
          y.hasOwnProperty(m) && (b = y[m], D(b) ? D(h[m]) ? ze(h[m], b) : h[m] = ze({}, b) : h[m] = b);
        return h;
      }
      function pe(h) {
        var y, m, b, D, I;
        if (h !== h)
          throw new Error("Numeric literal whose value is NaN");
        if (h < 0 || h === 0 && 1 / h < 0)
          throw new Error("Numeric literal whose value is negative");
        if (h === 1 / 0)
          return c ? "null" : l ? "1e400" : "1e+400";
        if (y = "" + h, !l || y.length < 3)
          return y;
        for (m = y.indexOf("."), !c && y.charCodeAt(0) === 48 && m === 1 && (m = 0, y = y.slice(1)), b = y, y = y.replace("e+", "e"), D = 0, (I = b.indexOf("e")) > 0 && (D = +b.slice(I + 1), b = b.slice(0, I)), m >= 0 && (D -= b.length - m - 1, b = +(b.slice(0, m) + b.slice(m + 1)) + ""), I = 0; b.charCodeAt(b.length + I - 1) === 48; )
          --I;
        return I !== 0 && (D -= I, b = b.slice(0, I)), D !== 0 && (b += "e" + D), (b.length < y.length || p && h > 1e12 && Math.floor(h) === h && (b = "0x" + h.toString(16)).length < y.length) && +b === h && (y = b), y;
      }
      function Ze(h, y) {
        return (h & -2) === 8232 ? (y ? "u" : "\\u") + (h === 8232 ? "2028" : "2029") : h === 10 || h === 13 ? (y ? "" : "\\") + (h === 10 ? "n" : "r") : String.fromCharCode(h);
      }
      function bt(h) {
        var y, m, b, D, I, R, K, Q;
        if (m = h.toString(), h.source) {
          if (y = m.match(/\/([^/]*)$/), !y)
            return m;
          for (b = y[1], m = "", K = !1, Q = !1, D = 0, I = h.source.length; D < I; ++D)
            R = h.source.charCodeAt(D), Q ? (m += Ze(R, Q), Q = !1) : (K ? R === 93 && (K = !1) : R === 47 ? m += "\\" : R === 91 && (K = !0), m += Ze(R, Q), Q = R === 92);
          return "/" + m + "/" + b;
        }
        return m;
      }
      function cn(h, y) {
        var m;
        return h === 8 ? "\\b" : h === 12 ? "\\f" : h === 9 ? "\\t" : (m = h.toString(16).toUpperCase(), c || h > 255 ? "\\u" + "0000".slice(m.length) + m : h === 0 && !u.code.isDecimalDigit(y) ? "\\0" : h === 11 ? "\\x0B" : "\\x" + "00".slice(m.length) + m);
      }
      function Ln(h) {
        if (h === 92)
          return "\\\\";
        if (h === 10)
          return "\\n";
        if (h === 13)
          return "\\r";
        if (h === 8232)
          return "\\u2028";
        if (h === 8233)
          return "\\u2029";
        throw new Error("Incorrectly classified character");
      }
      function ln(h) {
        var y, m, b, D;
        for (D = d === "double" ? '"' : "'", y = 0, m = h.length; y < m; ++y)
          if (b = h.charCodeAt(y), b === 39) {
            D = '"';
            break;
          } else if (b === 34) {
            D = "'";
            break;
          } else b === 92 && ++y;
        return D + h + D;
      }
      function Ft(h) {
        var y = "", m, b, D, I = 0, R = 0, K, Q;
        for (m = 0, b = h.length; m < b; ++m) {
          if (D = h.charCodeAt(m), D === 39)
            ++I;
          else if (D === 34)
            ++R;
          else if (D === 47 && c)
            y += "\\";
          else if (u.code.isLineTerminator(D) || D === 92) {
            y += Ln(D);
            continue;
          } else if (!u.code.isIdentifierPartES5(D) && (c && D < 32 || !c && !g && (D < 32 || D > 126))) {
            y += cn(D, h.charCodeAt(m + 1));
            continue;
          }
          y += String.fromCharCode(D);
        }
        if (K = !(d === "double" || d === "auto" && R < I), Q = K ? "'" : '"', !(K ? I : R))
          return Q + y + Q;
        for (h = y, y = Q, m = 0, b = h.length; m < b; ++m)
          D = h.charCodeAt(m), (D === 39 && K || D === 34 && !K) && (y += "\\"), y += String.fromCharCode(D);
        return y + Q;
      }
      function vn(h) {
        var y, m, b, D = "";
        for (y = 0, m = h.length; y < m; ++y)
          b = h[y], D += Array.isArray(b) ? vn(b) : b;
        return D;
      }
      function Ee(h, y) {
        if (!B)
          return Array.isArray(h) ? vn(h) : h;
        if (y == null) {
          if (h instanceof s)
            return h;
          y = {};
        }
        return y.loc == null ? new s(null, null, B, h, y.name || null) : new s(y.loc.start.line, y.loc.start.column, B === !0 ? y.loc.source || null : B, h, y.name || null);
      }
      function He() {
        return v || " ";
      }
      function ge(h, y) {
        var m, b, D, I;
        return m = Ee(h).toString(), m.length === 0 ? [y] : (b = Ee(y).toString(), b.length === 0 ? [h] : (D = m.charCodeAt(m.length - 1), I = b.charCodeAt(0), (D === 43 || D === 45) && D === I || u.code.isIdentifierPartES5(D) && u.code.isIdentifierPartES5(I) || D === 47 && I === 105 ? [h, He(), y] : u.code.isWhiteSpace(D) || u.code.isLineTerminator(D) || u.code.isWhiteSpace(I) || u.code.isLineTerminator(I) ? [h, y] : [h, v, y]));
      }
      function $e(h) {
        return [o, h];
      }
      function Ke(h) {
        var y;
        y = o, o += a, h(o), o = y;
      }
      function er(h) {
        var y;
        for (y = h.length - 1; y >= 0 && !u.code.isLineTerminator(h.charCodeAt(y)); --y)
          ;
        return h.length - 1 - y;
      }
      function Nn(h, y) {
        var m, b, D, I, R, K, Q, we;
        for (m = h.split(/\r\n|[\r\n]/), K = Number.MAX_VALUE, b = 1, D = m.length; b < D; ++b) {
          for (I = m[b], R = 0; R < I.length && u.code.isWhiteSpace(I.charCodeAt(R)); )
            ++R;
          K > R && (K = R);
        }
        for (typeof y < "u" ? (Q = o, m[1][K] === "*" && (y += " "), o = y) : (K & 1 && --K, Q = o), b = 1, D = m.length; b < D; ++b)
          we = Ee($e(m[b].slice(K))), m[b] = B ? we.join("") : we;
        return o = Q, m.join(`
`);
      }
      function pt(h, y) {
        if (h.type === "Line") {
          if (se(h.value))
            return "//" + h.value;
          var m = "//" + h.value;
          return T || (m += `
`), m;
        }
        return E.format.indent.adjustMultilineComment && /[\n\r]/.test(h.value) ? Nn("/*" + h.value + "*/", y) : "/*" + h.value + "*/";
      }
      function In(h, y) {
        var m, b, D, I, R, K, Q, we, ut, Cn, Zn, Gs, Rs, Rt;
        if (h.leadingComments && h.leadingComments.length > 0) {
          if (I = y, T) {
            for (D = h.leadingComments[0], y = [], we = D.extendedRange, ut = D.range, Zn = k.substring(we[0], ut[0]), Rt = (Zn.match(/\n/g) || []).length, Rt > 0 ? (y.push(Ne(`
`, Rt)), y.push($e(pt(D)))) : (y.push(Zn), y.push(pt(D))), Cn = ut, m = 1, b = h.leadingComments.length; m < b; m++)
              D = h.leadingComments[m], ut = D.range, Gs = k.substring(Cn[1], ut[0]), Rt = (Gs.match(/\n/g) || []).length, y.push(Ne(`
`, Rt)), y.push($e(pt(D))), Cn = ut;
            Rs = k.substring(ut[1], we[1]), Rt = (Rs.match(/\n/g) || []).length, y.push(Ne(`
`, Rt));
          } else
            for (D = h.leadingComments[0], y = [], _ && h.type === t.Program && h.body.length === 0 && y.push(`
`), y.push(pt(D)), se(Ee(y).toString()) || y.push(`
`), m = 1, b = h.leadingComments.length; m < b; ++m)
              D = h.leadingComments[m], Q = [pt(D)], se(Ee(Q).toString()) || Q.push(`
`), y.push($e(Q));
          y.push($e(I));
        }
        if (h.trailingComments)
          if (T)
            D = h.trailingComments[0], we = D.extendedRange, ut = D.range, Zn = k.substring(we[0], ut[0]), Rt = (Zn.match(/\n/g) || []).length, Rt > 0 ? (y.push(Ne(`
`, Rt)), y.push($e(pt(D)))) : (y.push(Zn), y.push(pt(D)));
          else
            for (R = !se(Ee(y).toString()), K = Ne(" ", er(Ee([o, y, a]).toString())), m = 0, b = h.trailingComments.length; m < b; ++m)
              D = h.trailingComments[m], R ? (m === 0 ? y = [y, a] : y = [y, K], y.push(pt(D, K))) : y = [y, $e(pt(D))], m !== b - 1 && !se(Ee(y).toString()) && (y = [y, `
`]);
        return y;
      }
      function de(h, y, m) {
        var b, D = 0;
        for (b = h; b < y; b++)
          k[b] === `
` && D++;
        for (b = 1; b < D; b++)
          m.push(M);
      }
      function be(h, y, m) {
        return y < m ? ["(", h, ")"] : h;
      }
      function Ye(h) {
        var y, m, b;
        for (b = h.split(/\r\n|\n/), y = 1, m = b.length; y < m; y++)
          b[y] = M + o + b[y];
        return b;
      }
      function Je(h, y) {
        var m, b, D;
        return m = h[E.verbatim], typeof m == "string" ? b = be(Ye(m), n.Sequence, y) : (b = Ye(m.content), D = m.precedence != null ? m.precedence : n.Sequence, b = be(b, D, y)), Ee(b, h);
      }
      function Be() {
      }
      Be.prototype.maybeBlock = function(h, y) {
        var m, b, D = this;
        return b = !E.comment || !h.leadingComments, h.type === t.BlockStatement && b ? [v, this.generateStatement(h, y)] : h.type === t.EmptyStatement && b ? ";" : (Ke(function() {
          m = [
            M,
            $e(D.generateStatement(h, y))
          ];
        }), m);
      }, Be.prototype.maybeBlockSuffix = function(h, y) {
        var m = se(Ee(y).toString());
        return h.type === t.BlockStatement && (!E.comment || !h.leadingComments) && !m ? [y, v] : m ? [y, o] : [y, M, o];
      };
      function Oe(h) {
        return Ee(h.name, h);
      }
      function Jt(h, y) {
        return h.async ? "async" + (y ? He() : v) : "";
      }
      function Tt(h) {
        var y = h.generator && !E.moz.starlessGenerator;
        return y ? "*" + v : "";
      }
      function Zs(h) {
        var y = h.value, m = "";
        return y.async && (m += Jt(y, !h.computed)), y.generator && (m += Tt(y) ? "*" : ""), m;
      }
      Be.prototype.generatePattern = function(h, y, m) {
        return h.type === t.Identifier ? Oe(h) : this.generateExpression(h, y, m);
      }, Be.prototype.generateFunctionParams = function(h) {
        var y, m, b, D;
        if (D = !1, h.type === t.ArrowFunctionExpression && !h.rest && (!h.defaults || h.defaults.length === 0) && h.params.length === 1 && h.params[0].type === t.Identifier)
          b = [Jt(h, !0), Oe(h.params[0])];
        else {
          for (b = h.type === t.ArrowFunctionExpression ? [Jt(h, !1)] : [], b.push("("), h.defaults && (D = !0), y = 0, m = h.params.length; y < m; ++y)
            D && h.defaults[y] ? b.push(this.generateAssignment(h.params[y], h.defaults[y], "=", n.Assignment, Y)) : b.push(this.generatePattern(h.params[y], n.Assignment, Y)), y + 1 < m && b.push("," + v);
          h.rest && (h.params.length && b.push("," + v), b.push("..."), b.push(Oe(h.rest))), b.push(")");
        }
        return b;
      }, Be.prototype.generateFunctionBody = function(h) {
        var y, m;
        return y = this.generateFunctionParams(h), h.type === t.ArrowFunctionExpression && (y.push(v), y.push("=>")), h.expression ? (y.push(v), m = this.generateExpression(h.body, n.Assignment, Y), m.toString().charAt(0) === "{" && (m = ["(", m, ")"]), y.push(m)) : y.push(this.maybeBlock(h.body, at)), y;
      }, Be.prototype.generateIterationForStatement = function(h, y, m) {
        var b = ["for" + (y.await ? He() + "await" : "") + v + "("], D = this;
        return Ke(function() {
          y.left.type === t.VariableDeclaration ? Ke(function() {
            b.push(y.left.kind + He()), b.push(D.generateStatement(y.left.declarations[0], De));
          }) : b.push(D.generateExpression(y.left, n.Call, Y)), b = ge(b, h), b = [ge(
            b,
            D.generateExpression(y.right, n.Assignment, Y)
          ), ")"];
        }), b.push(this.maybeBlock(y.body, m)), b;
      }, Be.prototype.generatePropertyKey = function(h, y) {
        var m = [];
        return y && m.push("["), m.push(this.generateExpression(h, n.Assignment, Y)), y && m.push("]"), m;
      }, Be.prototype.generateAssignment = function(h, y, m, b, D) {
        return n.Assignment < b && (D |= z), be(
          [
            this.generateExpression(h, n.Call, D),
            v + m + v,
            this.generateExpression(y, n.Assignment, D)
          ],
          n.Assignment,
          b
        );
      }, Be.prototype.semicolon = function(h) {
        return !V && h & ue ? "" : ";";
      }, Be.Statement = {
        BlockStatement: function(h, y) {
          var m, b, D = ["{", M], I = this;
          return Ke(function() {
            h.body.length === 0 && T && (m = h.range, m[1] - m[0] > 2 && (b = k.substring(m[0] + 1, m[1] - 1), b[0] === `
` && (D = ["{"]), D.push(b)));
            var R, K, Q, we;
            for (we = re, y & te && (we |= ce), R = 0, K = h.body.length; R < K; ++R)
              T && (R === 0 && (h.body[0].leadingComments && (m = h.body[0].leadingComments[0].extendedRange, b = k.substring(m[0], m[1]), b[0] === `
` && (D = ["{"])), h.body[0].leadingComments || de(h.range[0], h.body[0].range[0], D)), R > 0 && !h.body[R - 1].trailingComments && !h.body[R].leadingComments && de(h.body[R - 1].range[1], h.body[R].range[0], D)), R === K - 1 && (we |= ue), h.body[R].leadingComments && T ? Q = I.generateStatement(h.body[R], we) : Q = $e(I.generateStatement(h.body[R], we)), D.push(Q), se(Ee(Q).toString()) || T && R < K - 1 && h.body[R + 1].leadingComments || D.push(M), T && R === K - 1 && (h.body[R].trailingComments || de(h.body[R].range[1], h.range[1], D));
          }), D.push($e("}")), D;
        },
        BreakStatement: function(h, y) {
          return h.label ? "break " + h.label.name + this.semicolon(y) : "break" + this.semicolon(y);
        },
        ContinueStatement: function(h, y) {
          return h.label ? "continue " + h.label.name + this.semicolon(y) : "continue" + this.semicolon(y);
        },
        ClassBody: function(h, y) {
          var m = ["{", M], b = this;
          return Ke(function(D) {
            var I, R;
            for (I = 0, R = h.body.length; I < R; ++I)
              m.push(D), m.push(b.generateExpression(h.body[I], n.Sequence, Y)), I + 1 < R && m.push(M);
          }), se(Ee(m).toString()) || m.push(M), m.push(o), m.push("}"), m;
        },
        ClassDeclaration: function(h, y) {
          var m, b;
          return m = ["class"], h.id && (m = ge(m, this.generateExpression(h.id, n.Sequence, Y))), h.superClass && (b = ge("extends", this.generateExpression(h.superClass, n.Unary, Y)), m = ge(m, b)), m.push(v), m.push(this.generateStatement(h.body, Re)), m;
        },
        DirectiveStatement: function(h, y) {
          return E.raw && h.raw ? h.raw + this.semicolon(y) : ln(h.directive) + this.semicolon(y);
        },
        DoWhileStatement: function(h, y) {
          var m = ge("do", this.maybeBlock(h.body, re));
          return m = this.maybeBlockSuffix(h.body, m), ge(m, [
            "while" + v + "(",
            this.generateExpression(h.test, n.Sequence, Y),
            ")" + this.semicolon(y)
          ]);
        },
        CatchClause: function(h, y) {
          var m, b = this;
          return Ke(function() {
            var D;
            h.param ? (m = [
              "catch" + v + "(",
              b.generateExpression(h.param, n.Sequence, Y),
              ")"
            ], h.guard && (D = b.generateExpression(h.guard, n.Sequence, Y), m.splice(2, 0, " if ", D))) : m = ["catch"];
          }), m.push(this.maybeBlock(h.body, re)), m;
        },
        DebuggerStatement: function(h, y) {
          return "debugger" + this.semicolon(y);
        },
        EmptyStatement: function(h, y) {
          return ";";
        },
        ExportDefaultDeclaration: function(h, y) {
          var m = ["export"], b;
          return b = y & ue ? Re : re, m = ge(m, "default"), X(h.declaration) ? m = ge(m, this.generateStatement(h.declaration, b)) : m = ge(m, this.generateExpression(h.declaration, n.Assignment, Y) + this.semicolon(y)), m;
        },
        ExportNamedDeclaration: function(h, y) {
          var m = ["export"], b, D = this;
          return b = y & ue ? Re : re, h.declaration ? ge(m, this.generateStatement(h.declaration, b)) : (h.specifiers && (h.specifiers.length === 0 ? m = ge(m, "{" + v + "}") : h.specifiers[0].type === t.ExportBatchSpecifier ? m = ge(m, this.generateExpression(h.specifiers[0], n.Sequence, Y)) : (m = ge(m, "{"), Ke(function(I) {
            var R, K;
            for (m.push(M), R = 0, K = h.specifiers.length; R < K; ++R)
              m.push(I), m.push(D.generateExpression(h.specifiers[R], n.Sequence, Y)), R + 1 < K && m.push("," + M);
          }), se(Ee(m).toString()) || m.push(M), m.push(o + "}")), h.source ? m = ge(m, [
            "from" + v,
            // ModuleSpecifier
            this.generateExpression(h.source, n.Sequence, Y),
            this.semicolon(y)
          ]) : m.push(this.semicolon(y))), m);
        },
        ExportAllDeclaration: function(h, y) {
          return [
            "export" + v,
            "*" + v,
            "from" + v,
            // ModuleSpecifier
            this.generateExpression(h.source, n.Sequence, Y),
            this.semicolon(y)
          ];
        },
        ExpressionStatement: function(h, y) {
          var m, b;
          function D(K) {
            var Q;
            return K.slice(0, 5) !== "class" ? !1 : (Q = K.charCodeAt(5), Q === 123 || u.code.isWhiteSpace(Q) || u.code.isLineTerminator(Q));
          }
          function I(K) {
            var Q;
            return K.slice(0, 8) !== "function" ? !1 : (Q = K.charCodeAt(8), Q === 40 || u.code.isWhiteSpace(Q) || Q === 42 || u.code.isLineTerminator(Q));
          }
          function R(K) {
            var Q, we, ut;
            if (K.slice(0, 5) !== "async" || !u.code.isWhiteSpace(K.charCodeAt(5)))
              return !1;
            for (we = 6, ut = K.length; we < ut && u.code.isWhiteSpace(K.charCodeAt(we)); ++we)
              ;
            return we === ut || K.slice(we, we + 8) !== "function" ? !1 : (Q = K.charCodeAt(we + 8), Q === 40 || u.code.isWhiteSpace(Q) || Q === 42 || u.code.isLineTerminator(Q));
          }
          return m = [this.generateExpression(h.expression, n.Sequence, Y)], b = Ee(m).toString(), b.charCodeAt(0) === 123 || // ObjectExpression
          D(b) || I(b) || R(b) || N && y & ce && h.expression.type === t.Literal && typeof h.expression.value == "string" ? m = ["(", m, ")" + this.semicolon(y)] : m.push(this.semicolon(y)), m;
        },
        ImportDeclaration: function(h, y) {
          var m, b, D = this;
          return h.specifiers.length === 0 ? [
            "import",
            v,
            // ModuleSpecifier
            this.generateExpression(h.source, n.Sequence, Y),
            this.semicolon(y)
          ] : (m = [
            "import"
          ], b = 0, h.specifiers[b].type === t.ImportDefaultSpecifier && (m = ge(m, [
            this.generateExpression(h.specifiers[b], n.Sequence, Y)
          ]), ++b), h.specifiers[b] && (b !== 0 && m.push(","), h.specifiers[b].type === t.ImportNamespaceSpecifier ? m = ge(m, [
            v,
            this.generateExpression(h.specifiers[b], n.Sequence, Y)
          ]) : (m.push(v + "{"), h.specifiers.length - b === 1 ? (m.push(v), m.push(this.generateExpression(h.specifiers[b], n.Sequence, Y)), m.push(v + "}" + v)) : (Ke(function(I) {
            var R, K;
            for (m.push(M), R = b, K = h.specifiers.length; R < K; ++R)
              m.push(I), m.push(D.generateExpression(h.specifiers[R], n.Sequence, Y)), R + 1 < K && m.push("," + M);
          }), se(Ee(m).toString()) || m.push(M), m.push(o + "}" + v)))), m = ge(m, [
            "from" + v,
            // ModuleSpecifier
            this.generateExpression(h.source, n.Sequence, Y),
            this.semicolon(y)
          ]), m);
        },
        VariableDeclarator: function(h, y) {
          var m = y & z ? Y : rt;
          return h.init ? [
            this.generateExpression(h.id, n.Assignment, m),
            v,
            "=",
            v,
            this.generateExpression(h.init, n.Assignment, m)
          ] : this.generatePattern(h.id, n.Assignment, m);
        },
        VariableDeclaration: function(h, y) {
          var m, b, D, I, R, K = this;
          m = [h.kind], R = y & z ? re : De;
          function Q() {
            for (I = h.declarations[0], E.comment && I.leadingComments ? (m.push(`
`), m.push($e(K.generateStatement(I, R)))) : (m.push(He()), m.push(K.generateStatement(I, R))), b = 1, D = h.declarations.length; b < D; ++b)
              I = h.declarations[b], E.comment && I.leadingComments ? (m.push("," + M), m.push($e(K.generateStatement(I, R)))) : (m.push("," + v), m.push(K.generateStatement(I, R)));
          }
          return h.declarations.length > 1 ? Ke(Q) : Q(), m.push(this.semicolon(y)), m;
        },
        ThrowStatement: function(h, y) {
          return [ge(
            "throw",
            this.generateExpression(h.argument, n.Sequence, Y)
          ), this.semicolon(y)];
        },
        TryStatement: function(h, y) {
          var m, b, D, I;
          if (m = ["try", this.maybeBlock(h.block, re)], m = this.maybeBlockSuffix(h.block, m), h.handlers)
            for (b = 0, D = h.handlers.length; b < D; ++b)
              m = ge(m, this.generateStatement(h.handlers[b], re)), (h.finalizer || b + 1 !== D) && (m = this.maybeBlockSuffix(h.handlers[b].body, m));
          else {
            for (I = h.guardedHandlers || [], b = 0, D = I.length; b < D; ++b)
              m = ge(m, this.generateStatement(I[b], re)), (h.finalizer || b + 1 !== D) && (m = this.maybeBlockSuffix(I[b].body, m));
            if (h.handler)
              if (Array.isArray(h.handler))
                for (b = 0, D = h.handler.length; b < D; ++b)
                  m = ge(m, this.generateStatement(h.handler[b], re)), (h.finalizer || b + 1 !== D) && (m = this.maybeBlockSuffix(h.handler[b].body, m));
              else
                m = ge(m, this.generateStatement(h.handler, re)), h.finalizer && (m = this.maybeBlockSuffix(h.handler.body, m));
          }
          return h.finalizer && (m = ge(m, ["finally", this.maybeBlock(h.finalizer, re)])), m;
        },
        SwitchStatement: function(h, y) {
          var m, b, D, I, R, K = this;
          if (Ke(function() {
            m = [
              "switch" + v + "(",
              K.generateExpression(h.discriminant, n.Sequence, Y),
              ")" + v + "{" + M
            ];
          }), h.cases)
            for (R = re, D = 0, I = h.cases.length; D < I; ++D)
              D === I - 1 && (R |= ue), b = $e(this.generateStatement(h.cases[D], R)), m.push(b), se(Ee(b).toString()) || m.push(M);
          return m.push($e("}")), m;
        },
        SwitchCase: function(h, y) {
          var m, b, D, I, R, K = this;
          return Ke(function() {
            for (h.test ? m = [
              ge("case", K.generateExpression(h.test, n.Sequence, Y)),
              ":"
            ] : m = ["default:"], D = 0, I = h.consequent.length, I && h.consequent[0].type === t.BlockStatement && (b = K.maybeBlock(h.consequent[0], re), m.push(b), D = 1), D !== I && !se(Ee(m).toString()) && m.push(M), R = re; D < I; ++D)
              D === I - 1 && y & ue && (R |= ue), b = $e(K.generateStatement(h.consequent[D], R)), m.push(b), D + 1 !== I && !se(Ee(b).toString()) && m.push(M);
          }), m;
        },
        IfStatement: function(h, y) {
          var m, b, D, I = this;
          return Ke(function() {
            m = [
              "if" + v + "(",
              I.generateExpression(h.test, n.Sequence, Y),
              ")"
            ];
          }), D = y & ue, b = re, D && (b |= ue), h.alternate ? (m.push(this.maybeBlock(h.consequent, re)), m = this.maybeBlockSuffix(h.consequent, m), h.alternate.type === t.IfStatement ? m = ge(m, ["else ", this.generateStatement(h.alternate, b)]) : m = ge(m, ge("else", this.maybeBlock(h.alternate, b)))) : m.push(this.maybeBlock(h.consequent, b)), m;
        },
        ForStatement: function(h, y) {
          var m, b = this;
          return Ke(function() {
            m = ["for" + v + "("], h.init ? h.init.type === t.VariableDeclaration ? m.push(b.generateStatement(h.init, De)) : (m.push(b.generateExpression(h.init, n.Sequence, rt)), m.push(";")) : m.push(";"), h.test && (m.push(v), m.push(b.generateExpression(h.test, n.Sequence, Y))), m.push(";"), h.update && (m.push(v), m.push(b.generateExpression(h.update, n.Sequence, Y))), m.push(")");
          }), m.push(this.maybeBlock(h.body, y & ue ? Re : re)), m;
        },
        ForInStatement: function(h, y) {
          return this.generateIterationForStatement("in", h, y & ue ? Re : re);
        },
        ForOfStatement: function(h, y) {
          return this.generateIterationForStatement("of", h, y & ue ? Re : re);
        },
        LabeledStatement: function(h, y) {
          return [h.label.name + ":", this.maybeBlock(h.body, y & ue ? Re : re)];
        },
        Program: function(h, y) {
          var m, b, D, I, R;
          for (I = h.body.length, m = [_ && I > 0 ? `
` : ""], R = Te, D = 0; D < I; ++D)
            !_ && D === I - 1 && (R |= ue), T && (D === 0 && (h.body[0].leadingComments || de(h.range[0], h.body[D].range[0], m)), D > 0 && !h.body[D - 1].trailingComments && !h.body[D].leadingComments && de(h.body[D - 1].range[1], h.body[D].range[0], m)), b = $e(this.generateStatement(h.body[D], R)), m.push(b), D + 1 < I && !se(Ee(b).toString()) && (T && h.body[D + 1].leadingComments || m.push(M)), T && D === I - 1 && (h.body[D].trailingComments || de(h.body[D].range[1], h.range[1], m));
          return m;
        },
        FunctionDeclaration: function(h, y) {
          return [
            Jt(h, !0),
            "function",
            Tt(h) || He(),
            h.id ? Oe(h.id) : "",
            this.generateFunctionBody(h)
          ];
        },
        ReturnStatement: function(h, y) {
          return h.argument ? [ge(
            "return",
            this.generateExpression(h.argument, n.Sequence, Y)
          ), this.semicolon(y)] : ["return" + this.semicolon(y)];
        },
        WhileStatement: function(h, y) {
          var m, b = this;
          return Ke(function() {
            m = [
              "while" + v + "(",
              b.generateExpression(h.test, n.Sequence, Y),
              ")"
            ];
          }), m.push(this.maybeBlock(h.body, y & ue ? Re : re)), m;
        },
        WithStatement: function(h, y) {
          var m, b = this;
          return Ke(function() {
            m = [
              "with" + v + "(",
              b.generateExpression(h.object, n.Sequence, Y),
              ")"
            ];
          }), m.push(this.maybeBlock(h.body, y & ue ? Re : re)), m;
        }
      }, U(Be.prototype, Be.Statement), Be.Expression = {
        SequenceExpression: function(h, y, m) {
          var b, D, I;
          for (n.Sequence < y && (m |= z), b = [], D = 0, I = h.expressions.length; D < I; ++D)
            b.push(this.generateExpression(h.expressions[D], n.Assignment, m)), D + 1 < I && b.push("," + v);
          return be(b, n.Sequence, y);
        },
        AssignmentExpression: function(h, y, m) {
          return this.generateAssignment(h.left, h.right, h.operator, y, m);
        },
        ArrowFunctionExpression: function(h, y, m) {
          return be(this.generateFunctionBody(h), n.ArrowFunction, y);
        },
        ConditionalExpression: function(h, y, m) {
          return n.Conditional < y && (m |= z), be(
            [
              this.generateExpression(h.test, n.Coalesce, m),
              v + "?" + v,
              this.generateExpression(h.consequent, n.Assignment, m),
              v + ":" + v,
              this.generateExpression(h.alternate, n.Assignment, m)
            ],
            n.Conditional,
            y
          );
        },
        LogicalExpression: function(h, y, m) {
          return h.operator === "??" && (m |= Ge), this.BinaryExpression(h, y, m);
        },
        BinaryExpression: function(h, y, m) {
          var b, D, I, R, K, Q;
          return R = r[h.operator], D = h.operator === "**" ? n.Postfix : R, I = h.operator === "**" ? R : R + 1, R < y && (m |= z), K = this.generateExpression(h.left, D, m), Q = K.toString(), Q.charCodeAt(Q.length - 1) === 47 && u.code.isIdentifierPartES5(h.operator.charCodeAt(0)) ? b = [K, He(), h.operator] : b = ge(K, h.operator), K = this.generateExpression(h.right, I, m), h.operator === "/" && K.toString().charAt(0) === "/" || h.operator.slice(-1) === "<" && K.toString().slice(0, 3) === "!--" ? (b.push(He()), b.push(K)) : b = ge(b, K), h.operator === "in" && !(m & z) ? ["(", b, ")"] : (h.operator === "||" || h.operator === "&&") && m & Ge ? ["(", b, ")"] : be(b, R, y);
        },
        CallExpression: function(h, y, m) {
          var b, D, I;
          for (b = [this.generateExpression(h.callee, n.Call, ft)], h.optional && b.push("?."), b.push("("), D = 0, I = h.arguments.length; D < I; ++D)
            b.push(this.generateExpression(h.arguments[D], n.Assignment, Y)), D + 1 < I && b.push("," + v);
          return b.push(")"), m & J ? be(b, n.Call, y) : ["(", b, ")"];
        },
        ChainExpression: function(h, y, m) {
          n.OptionalChaining < y && (m |= J);
          var b = this.generateExpression(h.expression, n.OptionalChaining, m);
          return be(b, n.OptionalChaining, y);
        },
        NewExpression: function(h, y, m) {
          var b, D, I, R, K;
          if (D = h.arguments.length, K = m & ie && !P && D === 0 ? it : ne, b = ge(
            "new",
            this.generateExpression(h.callee, n.New, K)
          ), !(m & ie) || P || D > 0) {
            for (b.push("("), I = 0, R = D; I < R; ++I)
              b.push(this.generateExpression(h.arguments[I], n.Assignment, Y)), I + 1 < R && b.push("," + v);
            b.push(")");
          }
          return be(b, n.New, y);
        },
        MemberExpression: function(h, y, m) {
          var b, D;
          return b = [this.generateExpression(h.object, n.Call, m & J ? ft : ne)], h.computed ? (h.optional && b.push("?."), b.push("["), b.push(this.generateExpression(h.property, n.Sequence, m & J ? Y : it)), b.push("]")) : (!h.optional && h.object.type === t.Literal && typeof h.object.value == "number" && (D = Ee(b).toString(), D.indexOf(".") < 0 && !/[eExX]/.test(D) && u.code.isDecimalDigit(D.charCodeAt(D.length - 1)) && !(D.length >= 2 && D.charCodeAt(0) === 48) && b.push(" ")), b.push(h.optional ? "?." : "."), b.push(Oe(h.property))), be(b, n.Member, y);
        },
        MetaProperty: function(h, y, m) {
          var b;
          return b = [], b.push(typeof h.meta == "string" ? h.meta : Oe(h.meta)), b.push("."), b.push(typeof h.property == "string" ? h.property : Oe(h.property)), be(b, n.Member, y);
        },
        UnaryExpression: function(h, y, m) {
          var b, D, I, R, K;
          return D = this.generateExpression(h.argument, n.Unary, Y), v === "" ? b = ge(h.operator, D) : (b = [h.operator], h.operator.length > 2 ? b = ge(b, D) : (R = Ee(b).toString(), K = R.charCodeAt(R.length - 1), I = D.toString().charCodeAt(0), ((K === 43 || K === 45) && K === I || u.code.isIdentifierPartES5(K) && u.code.isIdentifierPartES5(I)) && b.push(He()), b.push(D))), be(b, n.Unary, y);
        },
        YieldExpression: function(h, y, m) {
          var b;
          return h.delegate ? b = "yield*" : b = "yield", h.argument && (b = ge(
            b,
            this.generateExpression(h.argument, n.Yield, Y)
          )), be(b, n.Yield, y);
        },
        AwaitExpression: function(h, y, m) {
          var b = ge(
            h.all ? "await*" : "await",
            this.generateExpression(h.argument, n.Await, Y)
          );
          return be(b, n.Await, y);
        },
        UpdateExpression: function(h, y, m) {
          return h.prefix ? be(
            [
              h.operator,
              this.generateExpression(h.argument, n.Unary, Y)
            ],
            n.Unary,
            y
          ) : be(
            [
              this.generateExpression(h.argument, n.Postfix, Y),
              h.operator
            ],
            n.Postfix,
            y
          );
        },
        FunctionExpression: function(h, y, m) {
          var b = [
            Jt(h, !0),
            "function"
          ];
          return h.id ? (b.push(Tt(h) || He()), b.push(Oe(h.id))) : b.push(Tt(h) || v), b.push(this.generateFunctionBody(h)), b;
        },
        ArrayPattern: function(h, y, m) {
          return this.ArrayExpression(h, y, m, !0);
        },
        ArrayExpression: function(h, y, m, b) {
          var D, I, R = this;
          return h.elements.length ? (I = b ? !1 : h.elements.length > 1, D = ["[", I ? M : ""], Ke(function(K) {
            var Q, we;
            for (Q = 0, we = h.elements.length; Q < we; ++Q)
              h.elements[Q] ? (D.push(I ? K : ""), D.push(R.generateExpression(h.elements[Q], n.Assignment, Y))) : (I && D.push(K), Q + 1 === we && D.push(",")), Q + 1 < we && D.push("," + (I ? M : v));
          }), I && !se(Ee(D).toString()) && D.push(M), D.push(I ? o : ""), D.push("]"), D) : "[]";
        },
        RestElement: function(h, y, m) {
          return "..." + this.generatePattern(h.argument);
        },
        ClassExpression: function(h, y, m) {
          var b, D;
          return b = ["class"], h.id && (b = ge(b, this.generateExpression(h.id, n.Sequence, Y))), h.superClass && (D = ge("extends", this.generateExpression(h.superClass, n.Unary, Y)), b = ge(b, D)), b.push(v), b.push(this.generateStatement(h.body, Re)), b;
        },
        MethodDefinition: function(h, y, m) {
          var b, D;
          return h.static ? b = ["static" + v] : b = [], h.kind === "get" || h.kind === "set" ? D = [
            ge(h.kind, this.generatePropertyKey(h.key, h.computed)),
            this.generateFunctionBody(h.value)
          ] : D = [
            Zs(h),
            this.generatePropertyKey(h.key, h.computed),
            this.generateFunctionBody(h.value)
          ], ge(b, D);
        },
        Property: function(h, y, m) {
          return h.kind === "get" || h.kind === "set" ? [
            h.kind,
            He(),
            this.generatePropertyKey(h.key, h.computed),
            this.generateFunctionBody(h.value)
          ] : h.shorthand ? h.value.type === "AssignmentPattern" ? this.AssignmentPattern(h.value, n.Sequence, Y) : this.generatePropertyKey(h.key, h.computed) : h.method ? [
            Zs(h),
            this.generatePropertyKey(h.key, h.computed),
            this.generateFunctionBody(h.value)
          ] : [
            this.generatePropertyKey(h.key, h.computed),
            ":" + v,
            this.generateExpression(h.value, n.Assignment, Y)
          ];
        },
        ObjectExpression: function(h, y, m) {
          var b, D, I, R = this;
          return h.properties.length ? (b = h.properties.length > 1, Ke(function() {
            I = R.generateExpression(h.properties[0], n.Sequence, Y);
          }), !b && !vt(Ee(I).toString()) ? ["{", v, I, v, "}"] : (Ke(function(K) {
            var Q, we;
            if (D = ["{", M, K, I], b)
              for (D.push("," + M), Q = 1, we = h.properties.length; Q < we; ++Q)
                D.push(K), D.push(R.generateExpression(h.properties[Q], n.Sequence, Y)), Q + 1 < we && D.push("," + M);
          }), se(Ee(D).toString()) || D.push(M), D.push(o), D.push("}"), D)) : "{}";
        },
        AssignmentPattern: function(h, y, m) {
          return this.generateAssignment(h.left, h.right, "=", y, m);
        },
        ObjectPattern: function(h, y, m) {
          var b, D, I, R, K, Q = this;
          if (!h.properties.length)
            return "{}";
          if (R = !1, h.properties.length === 1)
            K = h.properties[0], K.type === t.Property && K.value.type !== t.Identifier && (R = !0);
          else
            for (D = 0, I = h.properties.length; D < I; ++D)
              if (K = h.properties[D], K.type === t.Property && !K.shorthand) {
                R = !0;
                break;
              }
          return b = ["{", R ? M : ""], Ke(function(we) {
            var ut, Cn;
            for (ut = 0, Cn = h.properties.length; ut < Cn; ++ut)
              b.push(R ? we : ""), b.push(Q.generateExpression(h.properties[ut], n.Sequence, Y)), ut + 1 < Cn && b.push("," + (R ? M : v));
          }), R && !se(Ee(b).toString()) && b.push(M), b.push(R ? o : ""), b.push("}"), b;
        },
        ThisExpression: function(h, y, m) {
          return "this";
        },
        Super: function(h, y, m) {
          return "super";
        },
        Identifier: function(h, y, m) {
          return Oe(h);
        },
        ImportDefaultSpecifier: function(h, y, m) {
          return Oe(h.id || h.local);
        },
        ImportNamespaceSpecifier: function(h, y, m) {
          var b = ["*"], D = h.id || h.local;
          return D && b.push(v + "as" + He() + Oe(D)), b;
        },
        ImportSpecifier: function(h, y, m) {
          var b = h.imported, D = [b.name], I = h.local;
          return I && I.name !== b.name && D.push(He() + "as" + He() + Oe(I)), D;
        },
        ExportSpecifier: function(h, y, m) {
          var b = h.local, D = [b.name], I = h.exported;
          return I && I.name !== b.name && D.push(He() + "as" + He() + Oe(I)), D;
        },
        Literal: function(h, y, m) {
          var b;
          if (h.hasOwnProperty("raw") && x && E.raw)
            try {
              if (b = x(h.raw).body[0].expression, b.type === t.Literal && b.value === h.value)
                return h.raw;
            } catch {
            }
          return h.regex ? "/" + h.regex.pattern + "/" + h.regex.flags : typeof h.value == "bigint" ? h.value.toString() + "n" : h.bigint ? h.bigint + "n" : h.value === null ? "null" : typeof h.value == "string" ? Ft(h.value) : typeof h.value == "number" ? pe(h.value) : typeof h.value == "boolean" ? h.value ? "true" : "false" : bt(h.value);
        },
        GeneratorExpression: function(h, y, m) {
          return this.ComprehensionExpression(h, y, m);
        },
        ComprehensionExpression: function(h, y, m) {
          var b, D, I, R, K = this;
          return b = h.type === t.GeneratorExpression ? ["("] : ["["], E.moz.comprehensionExpressionStartsWithAssignment && (R = this.generateExpression(h.body, n.Assignment, Y), b.push(R)), h.blocks && Ke(function() {
            for (D = 0, I = h.blocks.length; D < I; ++D)
              R = K.generateExpression(h.blocks[D], n.Sequence, Y), D > 0 || E.moz.comprehensionExpressionStartsWithAssignment ? b = ge(b, R) : b.push(R);
          }), h.filter && (b = ge(b, "if" + v), R = this.generateExpression(h.filter, n.Sequence, Y), b = ge(b, ["(", R, ")"])), E.moz.comprehensionExpressionStartsWithAssignment || (R = this.generateExpression(h.body, n.Assignment, Y), b = ge(b, R)), b.push(h.type === t.GeneratorExpression ? ")" : "]"), b;
        },
        ComprehensionBlock: function(h, y, m) {
          var b;
          return h.left.type === t.VariableDeclaration ? b = [
            h.left.kind,
            He(),
            this.generateStatement(h.left.declarations[0], De)
          ] : b = this.generateExpression(h.left, n.Call, Y), b = ge(b, h.of ? "of" : "in"), b = ge(b, this.generateExpression(h.right, n.Sequence, Y)), ["for" + v + "(", b, ")"];
        },
        SpreadElement: function(h, y, m) {
          return [
            "...",
            this.generateExpression(h.argument, n.Assignment, Y)
          ];
        },
        TaggedTemplateExpression: function(h, y, m) {
          var b = ft;
          m & J || (b = ne);
          var D = [
            this.generateExpression(h.tag, n.Call, b),
            this.generateExpression(h.quasi, n.Primary, xe)
          ];
          return be(D, n.TaggedTemplate, y);
        },
        TemplateElement: function(h, y, m) {
          return h.value.raw;
        },
        TemplateLiteral: function(h, y, m) {
          var b, D, I;
          for (b = ["`"], D = 0, I = h.quasis.length; D < I; ++D)
            b.push(this.generateExpression(h.quasis[D], n.Primary, Y)), D + 1 < I && (b.push("${" + v), b.push(this.generateExpression(h.expressions[D], n.Sequence, Y)), b.push(v + "}"));
          return b.push("`"), b;
        },
        ModuleSpecifier: function(h, y, m) {
          return this.Literal(h, y, m);
        },
        ImportExpression: function(h, y, m) {
          return be([
            "import(",
            this.generateExpression(h.source, n.Assignment, Y),
            ")"
          ], n.Call, y);
        }
      }, U(Be.prototype, Be.Expression), Be.prototype.generateExpression = function(h, y, m) {
        var b, D;
        return D = h.type || t.Property, E.verbatim && h.hasOwnProperty(E.verbatim) ? Je(h, y) : (b = this[D](h, y, m), E.comment && (b = In(h, b)), Ee(b, h));
      }, Be.prototype.generateStatement = function(h, y) {
        var m, b;
        return m = this[h.type](h, y), E.comment && (m = In(h, m)), b = Ee(m).toString(), h.type === t.Program && !_ && M === "" && b.charAt(b.length - 1) === `
` && (m = B ? Ee(m).replaceRight(/\s+$/, "") : b.replace(/\s+$/, "")), Ee(m, h);
      };
      function Ui(h) {
        var y;
        if (y = new Be(), X(h))
          return y.generateStatement(h, re);
        if (q(h))
          return y.generateExpression(h, n.Sequence, Y);
        throw new Error("Unknown node type: " + h.type);
      }
      function $i(h, y) {
        var m = fe(), b, D;
        return y != null ? (typeof y.indent == "string" && (m.format.indent.style = y.indent), typeof y.base == "number" && (m.format.indent.base = y.base), y = ze(m, y), a = y.format.indent.style, typeof y.base == "string" ? o = y.base : o = Ne(a, y.format.indent.base)) : (y = m, a = y.format.indent.style, o = Ne(a, y.format.indent.base)), c = y.format.json, l = y.format.renumber, p = c ? !1 : y.format.hexadecimal, d = c ? "double" : y.format.quotes, g = y.format.escapeless, M = y.format.newline, v = y.format.space, y.format.compact && (M = v = a = o = ""), P = y.format.parentheses, V = y.format.semicolons, _ = y.format.safeConcatenation, N = y.directive, x = c ? null : y.parse, B = y.sourceMap, k = y.sourceCode, T = y.format.preserveBlankLines && k !== null, E = y, B && (e.browser ? s = TE.sourceMap.SourceNode : s = KE().SourceNode), b = Ui(h), B ? (D = b.toStringWithSourceMap({
          file: y.file,
          sourceRoot: y.sourceMapRoot
        }), y.sourceContent && D.map.setSourceContent(
          y.sourceMap,
          y.sourceContent
        ), y.sourceMapWithCode ? D : D.map.toString()) : (D = { code: b.toString(), map: null }, y.sourceMapWithCode ? D : D.code);
      }
      j = {
        indent: {
          style: "",
          base: 0
        },
        renumber: !0,
        hexadecimal: !0,
        quotes: "auto",
        escapeless: !0,
        compact: !0,
        parentheses: !1,
        semicolons: !1
      }, Z = fe().format, e.version = aw.version, e.generate = $i, e.attachComments = i.attachComments, e.Precedence = ze({}, n), e.browser = !1, e.FORMAT_MINIFY = j, e.FORMAT_DEFAULTS = Z;
    })();
  }(du)), du;
}
var lw = cw();
const kM = /* @__PURE__ */ EM(lw);
class hw {
  constructor() {
    this.should_skip = !1, this.should_remove = !1, this.replacement = null, this.context = {
      skip: () => this.should_skip = !0,
      remove: () => this.should_remove = !0,
      replace: (t) => this.replacement = t
    };
  }
  /**
   * @template {Node} Parent
   * @param {Parent | null | undefined} parent
   * @param {keyof Parent | null | undefined} prop
   * @param {number | null | undefined} index
   * @param {Node} node
   */
  replace(t, n, r, s) {
    t && n && (r != null ? t[n][r] = s : t[n] = s);
  }
  /**
   * @template {Node} Parent
   * @param {Parent | null | undefined} parent
   * @param {keyof Parent | null | undefined} prop
   * @param {number | null | undefined} index
   */
  remove(t, n, r) {
    t && n && (r != null ? t[n].splice(r, 1) : delete t[n]);
  }
}
class fw extends hw {
  /**
   *
   * @param {SyncHandler} [enter]
   * @param {SyncHandler} [leave]
   */
  constructor(t, n) {
    super(), this.should_skip = !1, this.should_remove = !1, this.replacement = null, this.context = {
      skip: () => this.should_skip = !0,
      remove: () => this.should_remove = !0,
      replace: (r) => this.replacement = r
    }, this.enter = t, this.leave = n;
  }
  /**
   * @template {Node} Parent
   * @param {Node} node
   * @param {Parent | null} parent
   * @param {keyof Parent} [prop]
   * @param {number | null} [index]
   * @returns {Node | null}
   */
  visit(t, n, r, s) {
    if (t) {
      if (this.enter) {
        const u = this.should_skip, o = this.should_remove, a = this.replacement;
        this.should_skip = !1, this.should_remove = !1, this.replacement = null, this.enter.call(this.context, t, n, r, s), this.replacement && (t = this.replacement, this.replace(n, r, s, t)), this.should_remove && this.remove(n, r, s);
        const c = this.should_skip, l = this.should_remove;
        if (this.should_skip = u, this.should_remove = o, this.replacement = a, c) return t;
        if (l) return null;
      }
      let i;
      for (i in t) {
        const u = t[i];
        if (u && typeof u == "object")
          if (Array.isArray(u)) {
            const o = (
              /** @type {Array<unknown>} */
              u
            );
            for (let a = 0; a < o.length; a += 1) {
              const c = o[a];
              ol(c) && (this.visit(c, t, i, a) || a--);
            }
          } else ol(u) && this.visit(u, t, i, null);
      }
      if (this.leave) {
        const u = this.replacement, o = this.should_remove;
        this.replacement = null, this.should_remove = !1, this.leave.call(this.context, t, n, r, s), this.replacement && (t = this.replacement, this.replace(n, r, s, t)), this.should_remove && this.remove(n, r, s);
        const a = this.should_remove;
        if (this.replacement = u, this.should_remove = o, a) return null;
      }
    }
    return t;
  }
}
function ol(e) {
  return e !== null && typeof e == "object" && "type" in e && typeof e.type == "string";
}
function VM(e, { enter: t, leave: n }) {
  return new fw(t, n).visit(e, null);
}
let TM = /* @__PURE__ */ new Map();
function $4(e, t) {
  TM.set(e, t);
}
function Vs() {
  return TM;
}
const LM = [];
function _i(e) {
  LM.push(e);
}
function pw() {
  return LM.flat(1 / 0);
}
function dw(e, t = {}) {
  t = {
    wrapAsync: !1,
    addReturn: !0,
    emitMiniLocations: !0,
    emitWidgets: !0,
    ...t
  };
  const { wrapAsync: n, addReturn: r, emitMiniLocations: s, emitWidgets: i } = t, u = [];
  let o = VE(e, {
    ecmaVersion: 2022,
    allowAwaitOutsideFunction: !0,
    locations: !0,
    onComment: u
  }), a = yw(u, e.length);
  const l = { options: t, input: e, miniDisableRanges: a, labels: [] }, p = pw().map((P) => P.walk?.(l));
  VM(o, {
    enter(P, V, _, N) {
      for (const E of p)
        if (E?.enter?.call(this, P, V, _, N))
          return;
      if (mw(P))
        return this.replace(gw(P));
    },
    leave(P, V, _, N) {
      for (const E of p)
        if (E?.leave?.call(this, P, V, _, N))
          return;
    }
  });
  let { body: d } = o;
  const g = {
    type: "ExpressionStatement",
    expression: {
      type: "Identifier",
      name: "silence"
    }
  };
  if (d.length ? d?.[d.length - 1]?.expression || d.push(g) : (console.warn("empty body -> fallback to silence"), d.push(g)), r) {
    const { expression: P } = d[d.length - 1];
    d[d.length - 1] = {
      type: "ReturnStatement",
      argument: P
    };
  }
  let M = kM.generate(o);
  if (n && (M = `(async ()=>{${M}})()`), !s)
    return { output: M };
  let v;
  return { options: t, input: e, miniDisableRanges: a, ...v } = l, { output: M, ...v };
}
function mw(e) {
  return e.type === "LabeledStatement";
}
function gw(e) {
  return {
    type: "ExpressionStatement",
    expression: {
      type: "CallExpression",
      callee: {
        type: "MemberExpression",
        object: e.body.expression,
        property: {
          type: "Identifier",
          name: "p"
        }
      },
      arguments: [
        {
          type: "Literal",
          value: e.label.name,
          raw: `'${e.label.name}'`
        }
      ]
    }
  };
}
function yw(e, t) {
  const n = [], r = [];
  for (const s of e) {
    const i = s.value.trim();
    if (i.startsWith("mini-off"))
      r.push(s.start);
    else if (i.startsWith("mini-on")) {
      const u = r.pop();
      n.push([u, s.end]);
    }
  }
  for (; r.length; ) {
    const s = r.pop();
    n.push([s, t]);
  }
  return n;
}
function uo(e) {
  return kM.generate(e, { format: { semicolons: !1 } });
}
function bw(e) {
  if (e.type !== "CallExpression")
    return !1;
  const t = e.callee;
  return t.type === "Identifier" ? t.name === "S" : t.type === "MemberExpression" && !t.computed ? t.property?.name === "S" : !1;
}
function NM(e) {
  if (e.type !== "CallExpression")
    return !1;
  const t = e.callee;
  if (t.type !== "Identifier" || t.name !== Mw())
    return !1;
  const n = e.arguments?.[0];
  return n?.type === "Literal" && typeof n.value == "string";
}
function Mw() {
  return Vs().get("minilang")?.name || "m";
}
function Aw(e, t, n, r) {
  const s = n.get(e);
  if (!s || !s.parent)
    return t;
  const { parent: i, prop: u, index: o } = s;
  return Array.isArray(i[u]) ? i[u][o] = t : i[u] = t, n.set(t, { parent: i, prop: u, index: o }), r;
}
function al(e) {
  if (typeof e.start == "number")
    return e.start;
  if (NM(e)) {
    const t = e.arguments?.[1];
    if (t?.type === "Literal" && typeof t.value == "number")
      return t.value;
  }
  return 0;
}
function vw(e) {
  return {
    type: "MemberExpression",
    object: { type: "Identifier", name: "pat" },
    property: { type: "Literal", value: e },
    computed: !0,
    optional: !1
  };
}
function Cw(e) {
  if (bw(e)) {
    const t = e.arguments?.[0];
    if (!t)
      throw new Error("S(...) requires an argument");
    return t;
  }
  return NM(e) ? e : null;
}
function cl(e) {
  return JSON.parse(JSON.stringify(e));
}
function Pw(e) {
  const t = cl(e), n = /* @__PURE__ */ new Map(), r = [];
  if (VM(t, {
    enter(o, a, c, l) {
      n.set(o, { parent: a, prop: c, index: l });
      const p = Cw(o);
      p && (r.push({ node: o, patternExpr: p }), this.skip());
    }
  }), !r.length)
    return { template: uo(t), patternExprs: [] };
  r.sort((o, a) => al(o.node) - al(a.node));
  const s = r.map(({ patternExpr: o }) => cl(o));
  let i = t;
  return r.forEach(({ node: o }, a) => {
    i = Aw(o, vw(a), n, i);
  }), { template: uo(i), patternExprs: s };
}
const Dw = {
  walk: (e) => ({
    leave: function(t, n, r, s) {
      if (!Fw(t)) return;
      let [i, ...u] = t.arguments;
      if (!i) throw new Error("K(...) requires an expression");
      xw(i) && (i = {
        type: "CallExpression",
        callee: i,
        arguments: [],
        optional: !1
      });
      const { template: o, patternExprs: a } = Pw(i);
      if (a.length) {
        const d = [
          /*{ type: 'Literal', value: language },*/
          { type: "Literal", value: o },
          ...a,
          ...u
        ];
        let g = t.callee;
        return g.type === "ChainExpression" && (g = g.expression), g.type === "MemberExpression" ? this.replace({
          type: "CallExpression",
          callee: ll(g.object),
          arguments: d,
          optional: !1
        }) : this.replace({
          type: "CallExpression",
          callee: { type: "Identifier", name: "worklet" },
          arguments: d,
          optional: !1
        });
      }
      const l = [
        /*{ type: 'Literal', value: language },*/
        { type: "Literal", value: uo(i) },
        ...u
      ];
      let p = t.callee;
      return p.type === "ChainExpression" && (p = p.expression), p.type === "MemberExpression" ? this.replace({
        type: "CallExpression",
        callee: ll(p.object),
        arguments: l,
        optional: !1
      }) : this.replace({
        type: "CallExpression",
        callee: { type: "Identifier", name: "worklet" },
        arguments: l,
        optional: !1
      });
    }
  })
};
_i(Dw);
function Fw(e) {
  if (e.type !== "CallExpression") return !1;
  let t = e.callee;
  return t.type === "ChainExpression" && (t = t.expression), t.type === "MemberExpression" ? !t.computed && t.property?.name === "K" : t.type === "Identifier" && t.name === "K";
}
function xw(e) {
  return e.type !== "ArrowFunctionExpression" && e.type !== "FunctionExpression" || e.params.length ? !1 : e.body?.type === "BlockStatement";
}
function ll(e) {
  return {
    type: "MemberExpression",
    object: e,
    property: { type: "Identifier", name: "worklet" },
    computed: !1,
    optional: !1
  };
}
function Ew(e, t) {
  function n() {
    this.constructor = e;
  }
  n.prototype = t.prototype, e.prototype = new n();
}
function ar(e, t, n, r) {
  var s = Error.call(this, e);
  return Object.setPrototypeOf && Object.setPrototypeOf(s, ar.prototype), s.expected = t, s.found = n, s.location = r, s.name = "SyntaxError", s;
}
Ew(ar, Error);
function xu(e, t, n) {
  return n = n || " ", e.length > t ? e : (t -= e.length, n += n.repeat(t), e + n.slice(0, t));
}
ar.prototype.format = function(e) {
  var t = "Error: " + this.message;
  if (this.location) {
    var n = null, r;
    for (r = 0; r < e.length; r++)
      if (e[r].source === this.location.source) {
        n = e[r].text.split(/\r\n|\n|\r/g);
        break;
      }
    var s = this.location.start, i = this.location.source && typeof this.location.source.offset == "function" ? this.location.source.offset(s) : s, u = this.location.source + ":" + i.line + ":" + i.column;
    if (n) {
      var o = this.location.end, a = xu("", i.line.toString().length, " "), c = n[s.line - 1], l = s.line === o.line ? o.column : c.length + 1, p = l - s.column || 1;
      t += `
 --> ` + u + `
` + a + ` |
` + i.line + " | " + c + `
` + a + " | " + xu("", s.column - 1, " ") + xu("", p, "^");
    } else
      t += `
 at ` + u;
  }
  return t;
};
ar.buildMessage = function(e, t) {
  var n = {
    literal: function(c) {
      return '"' + s(c.text) + '"';
    },
    class: function(c) {
      var l = c.parts.map(function(p) {
        return Array.isArray(p) ? i(p[0]) + "-" + i(p[1]) : i(p);
      });
      return "[" + (c.inverted ? "^" : "") + l.join("") + "]";
    },
    any: function() {
      return "any character";
    },
    end: function() {
      return "end of input";
    },
    other: function(c) {
      return c.description;
    }
  };
  function r(c) {
    return c.charCodeAt(0).toString(16).toUpperCase();
  }
  function s(c) {
    return c.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(l) {
      return "\\x0" + r(l);
    }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(l) {
      return "\\x" + r(l);
    });
  }
  function i(c) {
    return c.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(l) {
      return "\\x0" + r(l);
    }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(l) {
      return "\\x" + r(l);
    });
  }
  function u(c) {
    return n[c.type](c);
  }
  function o(c) {
    var l = c.map(u), p, d;
    if (l.sort(), l.length > 0) {
      for (p = 1, d = 1; p < l.length; p++)
        l[p - 1] !== l[p] && (l[d] = l[p], d++);
      l.length = d;
    }
    switch (l.length) {
      case 1:
        return l[0];
      case 2:
        return l[0] + " or " + l[1];
      default:
        return l.slice(0, -1).join(", ") + ", or " + l[l.length - 1];
    }
  }
  function a(c) {
    return c ? '"' + s(c) + '"' : "end of input";
  }
  return "Expected " + o(e) + " but " + a(t) + " found.";
};
function IM(e, t) {
  t = t !== void 0 ? t : {};
  var n = {}, r = t.grammarSource, s = { start: ic }, i = ic, u = ".", o = "-", a = "0", c = ",", l = "|", p = "[", d = "]", g = "{", M = "}", v = "%", P = "<", V = ">", _ = "!", N = "(", E = ")", x = "/", B = "*", k = "?", T = ":", j = "..", Z = "^", q = "struct", X = "target", z = "euclid", J = "slow", ie = "rotL", te = "rotR", ce = "fast", ue = "scale", Ge = "//", rt = "cat", ft = "$", Y = "setcps", ne = "setbpm", xe = "hush", it = /^[1-9]/, re = /^[eE]/, Re = /^[+\-]/, De = /^[0-9]/, Te = /^[ \n\r\t\xA0]/, at = /^["']/, fe = /^[#\--.0-9A-Z\^-_a-z~\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376-\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E-\u066F\u0671-\u06D3\u06D5\u06E5-\u06E6\u06EE-\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4-\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u08A0-\u08B4\u08B6-\u08BD\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F-\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC-\u09DD\u09DF-\u09E1\u09F0-\u09F1\u09FC\u0A05-\u0A0A\u0A0F-\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32-\u0A33\u0A35-\u0A36\u0A38-\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2-\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0-\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F-\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32-\u0B33\u0B35-\u0B39\u0B3D\u0B5C-\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99-\u0B9A\u0B9C\u0B9E-\u0B9F\u0BA3-\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60-\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0-\u0CE1\u0CF1-\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32-\u0E33\u0E40-\u0E46\u0E81-\u0E82\u0E84\u0E87-\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA-\u0EAB\u0EAD-\u0EB0\u0EB2-\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065-\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE-\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5-\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FEF\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7B9\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD-\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5-\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40-\uFB41\uFB43-\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]/, Ne = /^[@_]/, vt = /^[^\n]/, se = Ji("number"), U = _e(".", !1), ze = Pn([["1", "9"]], !1, !1), pe = Pn(["e", "E"], !1, !1), Ze = Pn(["+", "-"], !1, !1), bt = _e("-", !1), cn = _e("0", !1), Ln = Pn([["0", "9"]], !1, !1), ln = Ji("whitespace"), Ft = Pn([" ", `
`, "\r", "	", " "], !1, !1), vn = _e(",", !1), Ee = _e("|", !1), He = Pn(['"', "'"], !1, !1), ge = Ji('a letter, a number, "-", "#", ".", "^", "_"'), $e = Pn(["#", ["-", "."], ["0", "9"], ["A", "Z"], ["^", "_"], ["a", "z"], "~", "ª", "µ", "º", ["À", "Ö"], ["Ø", "ö"], ["ø", "ˁ"], ["ˆ", "ˑ"], ["ˠ", "ˤ"], "ˬ", "ˮ", ["Ͱ", "ʹ"], ["Ͷ", "ͷ"], ["ͺ", "ͽ"], "Ϳ", "Ά", ["Έ", "Ί"], "Ό", ["Ύ", "Ρ"], ["Σ", "ϵ"], ["Ϸ", "ҁ"], ["Ҋ", "ԯ"], ["Ա", "Ֆ"], "ՙ", ["ՠ", "ֈ"], ["א", "ת"], ["ׯ", "ײ"], ["ؠ", "ي"], ["ٮ", "ٯ"], ["ٱ", "ۓ"], "ە", ["ۥ", "ۦ"], ["ۮ", "ۯ"], ["ۺ", "ۼ"], "ۿ", "ܐ", ["ܒ", "ܯ"], ["ݍ", "ޥ"], "ޱ", ["ߊ", "ߪ"], ["ߴ", "ߵ"], "ߺ", ["ࠀ", "ࠕ"], "ࠚ", "ࠤ", "ࠨ", ["ࡀ", "ࡘ"], ["ࡠ", "ࡪ"], ["ࢠ", "ࢴ"], ["ࢶ", "ࢽ"], ["ऄ", "ह"], "ऽ", "ॐ", ["क़", "ॡ"], ["ॱ", "ঀ"], ["অ", "ঌ"], ["এ", "ঐ"], ["ও", "ন"], ["প", "র"], "ল", ["শ", "হ"], "ঽ", "ৎ", ["ড়", "ঢ়"], ["য়", "ৡ"], ["ৰ", "ৱ"], "ৼ", ["ਅ", "ਊ"], ["ਏ", "ਐ"], ["ਓ", "ਨ"], ["ਪ", "ਰ"], ["ਲ", "ਲ਼"], ["ਵ", "ਸ਼"], ["ਸ", "ਹ"], ["ਖ਼", "ੜ"], "ਫ਼", ["ੲ", "ੴ"], ["અ", "ઍ"], ["એ", "ઑ"], ["ઓ", "ન"], ["પ", "ર"], ["લ", "ળ"], ["વ", "હ"], "ઽ", "ૐ", ["ૠ", "ૡ"], "ૹ", ["ଅ", "ଌ"], ["ଏ", "ଐ"], ["ଓ", "ନ"], ["ପ", "ର"], ["ଲ", "ଳ"], ["ଵ", "ହ"], "ଽ", ["ଡ଼", "ଢ଼"], ["ୟ", "ୡ"], "ୱ", "ஃ", ["அ", "ஊ"], ["எ", "ஐ"], ["ஒ", "க"], ["ங", "ச"], "ஜ", ["ஞ", "ட"], ["ண", "த"], ["ந", "ப"], ["ம", "ஹ"], "ௐ", ["అ", "ఌ"], ["ఎ", "ఐ"], ["ఒ", "న"], ["ప", "హ"], "ఽ", ["ౘ", "ౚ"], ["ౠ", "ౡ"], "ಀ", ["ಅ", "ಌ"], ["ಎ", "ಐ"], ["ಒ", "ನ"], ["ಪ", "ಳ"], ["ವ", "ಹ"], "ಽ", "ೞ", ["ೠ", "ೡ"], ["ೱ", "ೲ"], ["അ", "ഌ"], ["എ", "ഐ"], ["ഒ", "ഺ"], "ഽ", "ൎ", ["ൔ", "ൖ"], ["ൟ", "ൡ"], ["ൺ", "ൿ"], ["අ", "ඖ"], ["ක", "න"], ["ඳ", "ර"], "ල", ["ව", "ෆ"], ["ก", "ะ"], ["า", "ำ"], ["เ", "ๆ"], ["ກ", "ຂ"], "ຄ", ["ງ", "ຈ"], "ຊ", "ຍ", ["ດ", "ທ"], ["ນ", "ຟ"], ["ມ", "ຣ"], "ລ", "ວ", ["ສ", "ຫ"], ["ອ", "ະ"], ["າ", "ຳ"], "ຽ", ["ເ", "ໄ"], "ໆ", ["ໜ", "ໟ"], "ༀ", ["ཀ", "ཇ"], ["ཉ", "ཬ"], ["ྈ", "ྌ"], ["က", "ဪ"], "ဿ", ["ၐ", "ၕ"], ["ၚ", "ၝ"], "ၡ", ["ၥ", "ၦ"], ["ၮ", "ၰ"], ["ၵ", "ႁ"], "ႎ", ["Ⴀ", "Ⴥ"], "Ⴧ", "Ⴭ", ["ა", "ჺ"], ["ჼ", "ቈ"], ["ቊ", "ቍ"], ["ቐ", "ቖ"], "ቘ", ["ቚ", "ቝ"], ["በ", "ኈ"], ["ኊ", "ኍ"], ["ነ", "ኰ"], ["ኲ", "ኵ"], ["ኸ", "ኾ"], "ዀ", ["ዂ", "ዅ"], ["ወ", "ዖ"], ["ዘ", "ጐ"], ["ጒ", "ጕ"], ["ጘ", "ፚ"], ["ᎀ", "ᎏ"], ["Ꭰ", "Ᏽ"], ["ᏸ", "ᏽ"], ["ᐁ", "ᙬ"], ["ᙯ", "ᙿ"], ["ᚁ", "ᚚ"], ["ᚠ", "ᛪ"], ["ᛮ", "ᛸ"], ["ᜀ", "ᜌ"], ["ᜎ", "ᜑ"], ["ᜠ", "ᜱ"], ["ᝀ", "ᝑ"], ["ᝠ", "ᝬ"], ["ᝮ", "ᝰ"], ["ក", "ឳ"], "ៗ", "ៜ", ["ᠠ", "ᡸ"], ["ᢀ", "ᢄ"], ["ᢇ", "ᢨ"], "ᢪ", ["ᢰ", "ᣵ"], ["ᤀ", "ᤞ"], ["ᥐ", "ᥭ"], ["ᥰ", "ᥴ"], ["ᦀ", "ᦫ"], ["ᦰ", "ᧉ"], ["ᨀ", "ᨖ"], ["ᨠ", "ᩔ"], "ᪧ", ["ᬅ", "ᬳ"], ["ᭅ", "ᭋ"], ["ᮃ", "ᮠ"], ["ᮮ", "ᮯ"], ["ᮺ", "ᯥ"], ["ᰀ", "ᰣ"], ["ᱍ", "ᱏ"], ["ᱚ", "ᱽ"], ["ᲀ", "ᲈ"], ["Ა", "Ჺ"], ["Ჽ", "Ჿ"], ["ᳩ", "ᳬ"], ["ᳮ", "ᳱ"], ["ᳵ", "ᳶ"], ["ᴀ", "ᶿ"], ["Ḁ", "ἕ"], ["Ἐ", "Ἕ"], ["ἠ", "ὅ"], ["Ὀ", "Ὅ"], ["ὐ", "ὗ"], "Ὑ", "Ὓ", "Ὕ", ["Ὗ", "ώ"], ["ᾀ", "ᾴ"], ["ᾶ", "ᾼ"], "ι", ["ῂ", "ῄ"], ["ῆ", "ῌ"], ["ῐ", "ΐ"], ["ῖ", "Ί"], ["ῠ", "Ῥ"], ["ῲ", "ῴ"], ["ῶ", "ῼ"], "ⁱ", "ⁿ", ["ₐ", "ₜ"], "ℂ", "ℇ", ["ℊ", "ℓ"], "ℕ", ["ℙ", "ℝ"], "ℤ", "Ω", "ℨ", ["K", "ℭ"], ["ℯ", "ℹ"], ["ℼ", "ℿ"], ["ⅅ", "ⅉ"], "ⅎ", ["Ⅰ", "ↈ"], ["Ⰰ", "Ⱞ"], ["ⰰ", "ⱞ"], ["Ⱡ", "ⳤ"], ["Ⳬ", "ⳮ"], ["Ⳳ", "ⳳ"], ["ⴀ", "ⴥ"], "ⴧ", "ⴭ", ["ⴰ", "ⵧ"], "ⵯ", ["ⶀ", "ⶖ"], ["ⶠ", "ⶦ"], ["ⶨ", "ⶮ"], ["ⶰ", "ⶶ"], ["ⶸ", "ⶾ"], ["ⷀ", "ⷆ"], ["ⷈ", "ⷎ"], ["ⷐ", "ⷖ"], ["ⷘ", "ⷞ"], "ⸯ", ["々", "〇"], ["〡", "〩"], ["〱", "〵"], ["〸", "〼"], ["ぁ", "ゖ"], ["ゝ", "ゟ"], ["ァ", "ヺ"], ["ー", "ヿ"], ["ㄅ", "ㄯ"], ["ㄱ", "ㆎ"], ["ㆠ", "ㆺ"], ["ㇰ", "ㇿ"], ["㐀", "䶵"], ["一", "鿯"], ["ꀀ", "ꒌ"], ["ꓐ", "ꓽ"], ["ꔀ", "ꘌ"], ["ꘐ", "ꘟ"], ["ꘪ", "ꘫ"], ["Ꙁ", "ꙮ"], ["ꙿ", "ꚝ"], ["ꚠ", "ꛯ"], ["ꜗ", "ꜟ"], ["Ꜣ", "ꞈ"], ["Ꞌ", "ꞹ"], ["ꟷ", "ꠁ"], ["ꠃ", "ꠅ"], ["ꠇ", "ꠊ"], ["ꠌ", "ꠢ"], ["ꡀ", "ꡳ"], ["ꢂ", "ꢳ"], ["ꣲ", "ꣷ"], "ꣻ", ["ꣽ", "ꣾ"], ["ꤊ", "ꤥ"], ["ꤰ", "ꥆ"], ["ꥠ", "ꥼ"], ["ꦄ", "ꦲ"], "ꧏ", ["ꧠ", "ꧤ"], ["ꧦ", "ꧯ"], ["ꧺ", "ꧾ"], ["ꨀ", "ꨨ"], ["ꩀ", "ꩂ"], ["ꩄ", "ꩋ"], ["ꩠ", "ꩶ"], "ꩺ", ["ꩾ", "ꪯ"], "ꪱ", ["ꪵ", "ꪶ"], ["ꪹ", "ꪽ"], "ꫀ", "ꫂ", ["ꫛ", "ꫝ"], ["ꫠ", "ꫪ"], ["ꫲ", "ꫴ"], ["ꬁ", "ꬆ"], ["ꬉ", "ꬎ"], ["ꬑ", "ꬖ"], ["ꬠ", "ꬦ"], ["ꬨ", "ꬮ"], ["ꬰ", "ꭚ"], ["ꭜ", "ꭥ"], ["ꭰ", "ꯢ"], ["가", "힣"], ["ힰ", "ퟆ"], ["ퟋ", "ퟻ"], ["豈", "舘"], ["並", "龎"], ["ﬀ", "ﬆ"], ["ﬓ", "ﬗ"], "יִ", ["ײַ", "ﬨ"], ["שׁ", "זּ"], ["טּ", "לּ"], "מּ", ["נּ", "סּ"], ["ףּ", "פּ"], ["צּ", "ﮱ"], ["ﯓ", "ﴽ"], ["ﵐ", "ﶏ"], ["ﶒ", "ﷇ"], ["ﷰ", "ﷻ"], ["ﹰ", "ﹴ"], ["ﹶ", "ﻼ"], ["Ａ", "Ｚ"], ["ａ", "ｚ"], ["ｦ", "ﾾ"], ["ￂ", "ￇ"], ["ￊ", "ￏ"], ["ￒ", "ￗ"], ["ￚ", "ￜ"]], !1, !1), Ke = _e("[", !1), er = _e("]", !1), Nn = _e("{", !1), pt = _e("}", !1), In = _e("%", !1), de = _e("<", !1), be = _e(">", !1), Ye = Pn(["@", "_"], !1, !1), Je = _e("!", !1), Be = _e("(", !1), Oe = _e(")", !1), Jt = _e("/", !1), Tt = _e("*", !1), Zs = _e("?", !1), Ui = _e(":", !1), $i = _e("..", !1), h = _e("^", !1), y = _e("struct", !1), m = _e("target", !1), b = _e("euclid", !1), D = _e("slow", !1), I = _e("rotL", !1), R = _e("rotR", !1), K = _e("fast", !1), Q = _e("scale", !1), we = _e("//", !1), ut = Pn([`
`], !0, !1), Cn = _e("cat", !1), Zn = _e("$", !1), Gs = _e("setcps", !1), Rs = _e("setbpm", !1), Rt = _e("hush", !1), nv = function() {
    return parseFloat(Xv());
  }, rv = function(f) {
    const C = f.join("");
    return C === "." || C === "_";
  }, sv = function(f) {
    return new BC(f.join(""));
  }, iv = function(f) {
    return f;
  }, uv = function(f, C) {
    return f.arguments_.stepsPerCycle = C, f;
  }, ov = function(f) {
    return f;
  }, av = function(f) {
    return f.arguments_.alignment = "polymeter_slowcat", f;
  }, cv = function(f) {
    return (C) => C.options_.weight = (C.options_.weight ?? 1) + (f ?? 2) - 1;
  }, lv = function(f) {
    return (C) => {
      const S = (C.options_.reps ?? 1) + (f ?? 2) - 1;
      C.options_.reps = S, C.options_.ops = C.options_.ops.filter((G) => G.type_ !== "replicate"), C.options_.ops.push({ type_: "replicate", arguments_: { amount: S } }), C.options_.weight = S;
    };
  }, hv = function(f, C, S) {
    return (G) => G.options_.ops.push({ type_: "bjorklund", arguments_: { pulse: f, step: C, rotation: S } });
  }, fv = function(f) {
    return (C) => C.options_.ops.push({ type_: "stretch", arguments_: { amount: f, type: "slow" } });
  }, pv = function(f) {
    return (C) => C.options_.ops.push({ type_: "stretch", arguments_: { amount: f, type: "fast" } });
  }, dv = function(f) {
    return (C) => C.options_.ops.push({ type_: "degradeBy", arguments_: { amount: f, seed: nu++ } });
  }, mv = function(f) {
    return (C) => C.options_.ops.push({ type_: "tail", arguments_: { element: f } });
  }, gv = function(f) {
    return (C) => C.options_.ops.push({ type_: "range", arguments_: { element: f } });
  }, yv = function(f, C) {
    const S = new kC(f, { ops: [], weight: 1, reps: 1 });
    for (const G of C)
      G(S);
    return S;
  }, bv = function(f, C) {
    return new Os(C, "fastcat", void 0, !!f);
  }, Mv = function(f) {
    return { alignment: "stack", list: f };
  }, Av = function(f) {
    return { alignment: "rand", list: f, seed: nu++ };
  }, vv = function(f) {
    return { alignment: "feet", list: f, seed: nu++ };
  }, Cv = function(f, C) {
    return C && C.list.length > 0 ? new Os([f, ...C.list], C.alignment, C.seed) : f;
  }, Pv = function(f, C) {
    return new Os(C ? [f, ...C.list] : [f], "polymeter");
  }, Dv = function(f) {
    return f;
  }, Fv = function(f) {
    return { name: "struct", args: { mini: f } };
  }, xv = function(f) {
    return { name: "target", args: { name: f } };
  }, Ev = function(f, C, S) {
    return { name: "bjorklund", args: { pulse: f, step: parseInt(C) } };
  }, wv = function(f) {
    return { name: "stretch", args: { amount: f } };
  }, Sv = function(f) {
    return { name: "shift", args: { amount: "-" + f } };
  }, Bv = function(f) {
    return { name: "shift", args: { amount: f } };
  }, _v = function(f) {
    return { name: "stretch", args: { amount: "1/" + f } };
  }, kv = function(f) {
    return { name: "scale", args: { scale: f.join("") } };
  }, nc = function(f, C) {
    return C;
  }, Vv = function(f, C) {
    return C.unshift(f), new Os(C, "slowcat");
  }, Tv = function(f) {
    return f;
  }, Lv = function(f, C) {
    return new _C(f.name, f.args, C);
  }, Nv = function(f) {
    return f;
  }, Iv = function(f) {
    return f;
  }, Zv = function(f) {
    return new tu("setcps", { value: f });
  }, Gv = function(f) {
    return new tu("setcps", { value: f / 120 / 2 });
  }, Rv = function() {
    return new tu("hush");
  }, w = t.peg$currPos | 0, ve = w, dr = [{ line: 1, column: 1 }], Qt = w, Xs = t.peg$maxFailExpected || [], ae = t.peg$silentFails | 0, jr;
  if (t.startRule) {
    if (!(t.startRule in s))
      throw new Error(`Can't start parsing from rule "` + t.startRule + '".');
    i = s[t.startRule];
  }
  function Xv() {
    return e.substring(ve, w);
  }
  function rc() {
    return Qi(ve, w);
  }
  function _e(f, C) {
    return { type: "literal", text: f, ignoreCase: C };
  }
  function Pn(f, C, S) {
    return { type: "class", parts: f, inverted: C, ignoreCase: S };
  }
  function Wv() {
    return { type: "end" };
  }
  function Ji(f) {
    return { type: "other", description: f };
  }
  function sc(f) {
    var C = dr[f], S;
    if (C)
      return C;
    if (f >= dr.length)
      S = dr.length - 1;
    else
      for (S = f; !dr[--S]; )
        ;
    for (C = dr[S], C = {
      line: C.line,
      column: C.column
    }; S < f; )
      e.charCodeAt(S) === 10 ? (C.line++, C.column = 1) : C.column++, S++;
    return dr[f] = C, C;
  }
  function Qi(f, C, S) {
    var G = sc(f), le = sc(C), Qe = {
      source: r,
      start: {
        offset: f,
        line: G.line,
        column: G.column
      },
      end: {
        offset: C,
        line: le.line,
        column: le.column
      }
    };
    return Qe;
  }
  function me(f) {
    w < Qt || (w > Qt && (Qt = w, Xs = []), Xs.push(f));
  }
  function zv(f, C, S) {
    return new ar(
      ar.buildMessage(f, C),
      f,
      C,
      S
    );
  }
  function ic() {
    var f;
    return f = SC(), f;
  }
  function Dn() {
    var f, C;
    return ae++, f = w, qv(), C = Ws(), C !== n ? (Yv(), Hv(), ve = f, f = nv()) : (w = f, f = n), ae--, f === n && ae === 0 && me(se), f;
  }
  function Ov() {
    var f;
    return e.charCodeAt(w) === 46 ? (f = u, w++) : (f = n, ae === 0 && me(U)), f;
  }
  function jv() {
    var f;
    return f = e.charAt(w), it.test(f) ? w++ : (f = n, ae === 0 && me(ze)), f;
  }
  function Kv() {
    var f;
    return f = e.charAt(w), re.test(f) ? w++ : (f = n, ae === 0 && me(pe)), f;
  }
  function Hv() {
    var f, C, S, G, le;
    if (f = w, C = Kv(), C !== n) {
      if (S = e.charAt(w), Re.test(S) ? w++ : (S = n, ae === 0 && me(Ze)), S === n && (S = null), G = [], le = mr(), le !== n)
        for (; le !== n; )
          G.push(le), le = mr();
      else
        G = n;
      G !== n ? (C = [C, S, G], f = C) : (w = f, f = n);
    } else
      w = f, f = n;
    return f;
  }
  function Yv() {
    var f, C, S, G;
    if (f = w, C = Ov(), C !== n) {
      if (S = [], G = mr(), G !== n)
        for (; G !== n; )
          S.push(G), G = mr();
      else
        S = n;
      S !== n ? (C = [C, S], f = C) : (w = f, f = n);
    } else
      w = f, f = n;
    return f;
  }
  function Ws() {
    var f, C, S, G;
    if (f = Uv(), f === n)
      if (f = w, C = jv(), C !== n) {
        for (S = [], G = mr(); G !== n; )
          S.push(G), G = mr();
        C = [C, S], f = C;
      } else
        w = f, f = n;
    return f;
  }
  function qv() {
    var f;
    return e.charCodeAt(w) === 45 ? (f = o, w++) : (f = n, ae === 0 && me(bt)), f;
  }
  function Uv() {
    var f;
    return e.charCodeAt(w) === 48 ? (f = a, w++) : (f = n, ae === 0 && me(cn)), f;
  }
  function mr() {
    var f;
    return f = e.charAt(w), De.test(f) ? w++ : (f = n, ae === 0 && me(Ln)), f;
  }
  function ye() {
    var f, C;
    for (ae++, f = [], C = e.charAt(w), Te.test(C) ? w++ : (C = n, ae === 0 && me(Ft)); C !== n; )
      f.push(C), C = e.charAt(w), Te.test(C) ? w++ : (C = n, ae === 0 && me(Ft));
    return ae--, C = n, ae === 0 && me(ln), f;
  }
  function gr() {
    var f, C, S, G;
    return f = w, C = ye(), e.charCodeAt(w) === 44 ? (S = c, w++) : (S = n, ae === 0 && me(vn)), S !== n ? (G = ye(), C = [C, S, G], f = C) : (w = f, f = n), f;
  }
  function uc() {
    var f, C, S, G;
    return f = w, C = ye(), e.charCodeAt(w) === 124 ? (S = l, w++) : (S = n, ae === 0 && me(Ee)), S !== n ? (G = ye(), C = [C, S, G], f = C) : (w = f, f = n), f;
  }
  function oc() {
    var f, C, S, G;
    return f = w, C = ye(), e.charCodeAt(w) === 46 ? (S = u, w++) : (S = n, ae === 0 && me(U)), S !== n ? (G = ye(), C = [C, S, G], f = C) : (w = f, f = n), f;
  }
  function yr() {
    var f;
    return f = e.charAt(w), at.test(f) ? w++ : (f = n, ae === 0 && me(He)), f;
  }
  function zs() {
    var f;
    return ae++, f = e.charAt(w), fe.test(f) ? w++ : (f = n, ae === 0 && me($e)), ae--, f === n && ae === 0 && me(ge), f;
  }
  function ac() {
    var f, C, S, G;
    if (f = w, ye(), C = [], S = zs(), S !== n)
      for (; S !== n; )
        C.push(S), S = zs();
    else
      C = n;
    return C !== n ? (S = ye(), ve = w, G = rv(C), G ? G = n : G = void 0, G !== n ? (ve = f, f = sv(C)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function $v() {
    var f, C, S, G;
    return f = w, ye(), e.charCodeAt(w) === 91 ? (C = p, w++) : (C = n, ae === 0 && me(Ke)), C !== n ? (ye(), S = hc(), S !== n ? (ye(), e.charCodeAt(w) === 93 ? (G = d, w++) : (G = n, ae === 0 && me(er)), G !== n ? (ye(), ve = f, f = iv(S)) : (w = f, f = n)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function Jv() {
    var f, C, S, G, le;
    return f = w, ye(), e.charCodeAt(w) === 123 ? (C = g, w++) : (C = n, ae === 0 && me(Nn)), C !== n ? (ye(), S = fc(), S !== n ? (ye(), e.charCodeAt(w) === 125 ? (G = M, w++) : (G = n, ae === 0 && me(pt)), G !== n ? (le = Qv(), le === n && (le = null), ye(), ve = f, f = uv(S, le)) : (w = f, f = n)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function Qv() {
    var f, C, S;
    return f = w, e.charCodeAt(w) === 37 ? (C = v, w++) : (C = n, ae === 0 && me(In)), C !== n ? (S = br(), S !== n ? (ve = f, f = ov(S)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function eC() {
    var f, C, S, G;
    return f = w, ye(), e.charCodeAt(w) === 60 ? (C = P, w++) : (C = n, ae === 0 && me(de)), C !== n ? (ye(), S = fc(), S !== n ? (ye(), e.charCodeAt(w) === 62 ? (G = V, w++) : (G = n, ae === 0 && me(be)), G !== n ? (ye(), ve = f, f = av(S)) : (w = f, f = n)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function br() {
    var f;
    return f = ac(), f === n && (f = $v(), f === n && (f = Jv(), f === n && (f = eC()))), f;
  }
  function cc() {
    var f;
    return f = tC(), f === n && (f = rC(), f === n && (f = sC(), f === n && (f = iC(), f === n && (f = nC(), f === n && (f = uC(), f === n && (f = oC(), f === n && (f = aC()))))))), f;
  }
  function tC() {
    var f, C, S;
    return f = w, ye(), C = e.charAt(w), Ne.test(C) ? w++ : (C = n, ae === 0 && me(Ye)), C !== n ? (S = Dn(), S === n && (S = null), ve = f, f = cv(S)) : (w = f, f = n), f;
  }
  function nC() {
    var f, C, S;
    return f = w, ye(), e.charCodeAt(w) === 33 ? (C = _, w++) : (C = n, ae === 0 && me(Je)), C !== n ? (S = Dn(), S === n && (S = null), ve = f, f = lv(S)) : (w = f, f = n), f;
  }
  function rC() {
    var f, C, S, G, le, Qe, en;
    return f = w, e.charCodeAt(w) === 40 ? (C = N, w++) : (C = n, ae === 0 && me(Be)), C !== n ? (ye(), S = Kr(), S !== n ? (ye(), G = gr(), G !== n ? (ye(), le = Kr(), le !== n ? (ye(), gr(), ye(), Qe = Kr(), Qe === n && (Qe = null), ye(), e.charCodeAt(w) === 41 ? (en = E, w++) : (en = n, ae === 0 && me(Oe)), en !== n ? (ve = f, f = hv(S, le, Qe)) : (w = f, f = n)) : (w = f, f = n)) : (w = f, f = n)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function sC() {
    var f, C, S;
    return f = w, e.charCodeAt(w) === 47 ? (C = x, w++) : (C = n, ae === 0 && me(Jt)), C !== n ? (S = br(), S !== n ? (ve = f, f = fv(S)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function iC() {
    var f, C, S;
    return f = w, e.charCodeAt(w) === 42 ? (C = B, w++) : (C = n, ae === 0 && me(Tt)), C !== n ? (S = br(), S !== n ? (ve = f, f = pv(S)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function uC() {
    var f, C, S;
    return f = w, e.charCodeAt(w) === 63 ? (C = k, w++) : (C = n, ae === 0 && me(Zs)), C !== n ? (S = Dn(), S === n && (S = null), ve = f, f = dv(S)) : (w = f, f = n), f;
  }
  function oC() {
    var f, C, S;
    return f = w, e.charCodeAt(w) === 58 ? (C = T, w++) : (C = n, ae === 0 && me(Ui)), C !== n ? (S = br(), S !== n ? (ve = f, f = mv(S)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function aC() {
    var f, C, S;
    return f = w, e.substr(w, 2) === j ? (C = j, w += 2) : (C = n, ae === 0 && me($i)), C !== n ? (S = br(), S !== n ? (ve = f, f = gv(S)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function Kr() {
    var f, C, S, G;
    if (f = w, C = br(), C !== n) {
      for (S = [], G = cc(); G !== n; )
        S.push(G), G = cc();
      ve = f, f = yv(C, S);
    } else
      w = f, f = n;
    return f;
  }
  function Gn() {
    var f, C, S, G;
    if (f = w, e.charCodeAt(w) === 94 ? (C = Z, w++) : (C = n, ae === 0 && me(h)), C === n && (C = null), S = [], G = Kr(), G !== n)
      for (; G !== n; )
        S.push(G), G = Kr();
    else
      S = n;
    return S !== n ? (ve = f, f = bv(C, S)) : (w = f, f = n), f;
  }
  function lc() {
    var f, C, S, G, le;
    if (f = w, C = [], S = w, G = gr(), G !== n ? (le = Gn(), le !== n ? S = le : (w = S, S = n)) : (w = S, S = n), S !== n)
      for (; S !== n; )
        C.push(S), S = w, G = gr(), G !== n ? (le = Gn(), le !== n ? S = le : (w = S, S = n)) : (w = S, S = n);
    else
      C = n;
    return C !== n && (ve = f, C = Mv(C)), f = C, f;
  }
  function cC() {
    var f, C, S, G, le;
    if (f = w, C = [], S = w, G = uc(), G !== n ? (le = Gn(), le !== n ? S = le : (w = S, S = n)) : (w = S, S = n), S !== n)
      for (; S !== n; )
        C.push(S), S = w, G = uc(), G !== n ? (le = Gn(), le !== n ? S = le : (w = S, S = n)) : (w = S, S = n);
    else
      C = n;
    return C !== n && (ve = f, C = Av(C)), f = C, f;
  }
  function lC() {
    var f, C, S, G, le;
    if (f = w, C = [], S = w, G = oc(), G !== n ? (le = Gn(), le !== n ? S = le : (w = S, S = n)) : (w = S, S = n), S !== n)
      for (; S !== n; )
        C.push(S), S = w, G = oc(), G !== n ? (le = Gn(), le !== n ? S = le : (w = S, S = n)) : (w = S, S = n);
    else
      C = n;
    return C !== n && (ve = f, C = vv(C)), f = C, f;
  }
  function hc() {
    var f, C, S;
    return f = w, C = Gn(), C !== n ? (S = lc(), S === n && (S = cC(), S === n && (S = lC())), S === n && (S = null), ve = f, f = Cv(C, S)) : (w = f, f = n), f;
  }
  function fc() {
    var f, C, S;
    return f = w, C = Gn(), C !== n ? (S = lc(), S === n && (S = null), ve = f, f = Pv(C, S)) : (w = f, f = n), f;
  }
  function hC() {
    var f, C, S, G;
    return f = w, ye(), C = yr(), C !== n ? (ye(), S = hc(), S !== n ? (ye(), G = yr(), G !== n ? (ve = f, f = Dv(S)) : (w = f, f = n)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function fC() {
    var f;
    return f = AC(), f === n && (f = gC(), f === n && (f = MC(), f === n && (f = dC(), f === n && (f = mC(), f === n && (f = pC(), f === n && (f = bC(), f === n && (f = yC()))))))), f;
  }
  function pC() {
    var f, C, S;
    return f = w, e.substr(w, 6) === q ? (C = q, w += 6) : (C = n, ae === 0 && me(y)), C !== n ? (ye(), S = Mr(), S !== n ? (ve = f, f = Fv(S)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function dC() {
    var f, C, S, G, le;
    return f = w, e.substr(w, 6) === X ? (C = X, w += 6) : (C = n, ae === 0 && me(m)), C !== n ? (ye(), S = yr(), S !== n ? (G = ac(), G !== n ? (le = yr(), le !== n ? (ve = f, f = xv(G)) : (w = f, f = n)) : (w = f, f = n)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function mC() {
    var f, C, S, G;
    return f = w, e.substr(w, 6) === z ? (C = z, w += 6) : (C = n, ae === 0 && me(b)), C !== n ? (ye(), S = Ws(), S !== n ? (ye(), G = Ws(), G !== n ? (ye(), Ws(), ve = f, f = Ev(S, G)) : (w = f, f = n)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function gC() {
    var f, C, S;
    return f = w, e.substr(w, 4) === J ? (C = J, w += 4) : (C = n, ae === 0 && me(D)), C !== n ? (ye(), S = Dn(), S !== n ? (ve = f, f = wv(S)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function yC() {
    var f, C, S;
    return f = w, e.substr(w, 4) === ie ? (C = ie, w += 4) : (C = n, ae === 0 && me(I)), C !== n ? (ye(), S = Dn(), S !== n ? (ve = f, f = Sv(S)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function bC() {
    var f, C, S;
    return f = w, e.substr(w, 4) === te ? (C = te, w += 4) : (C = n, ae === 0 && me(R)), C !== n ? (ye(), S = Dn(), S !== n ? (ve = f, f = Bv(S)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function MC() {
    var f, C, S;
    return f = w, e.substr(w, 4) === ce ? (C = ce, w += 4) : (C = n, ae === 0 && me(K)), C !== n ? (ye(), S = Dn(), S !== n ? (ve = f, f = _v(S)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function AC() {
    var f, C, S, G, le;
    if (f = w, e.substr(w, 5) === ue ? (C = ue, w += 5) : (C = n, ae === 0 && me(Q)), C !== n)
      if (ye(), S = yr(), S !== n) {
        if (G = [], le = zs(), le !== n)
          for (; le !== n; )
            G.push(le), le = zs();
        else
          G = n;
        G !== n ? (le = yr(), le !== n ? (ve = f, f = kv(G)) : (w = f, f = n)) : (w = f, f = n);
      } else
        w = f, f = n;
    else
      w = f, f = n;
    return f;
  }
  function eu() {
    var f, C, S, G;
    if (f = w, e.substr(w, 2) === Ge ? (C = Ge, w += 2) : (C = n, ae === 0 && me(we)), C !== n) {
      for (S = [], G = e.charAt(w), vt.test(G) ? w++ : (G = n, ae === 0 && me(ut)); G !== n; )
        S.push(G), G = e.charAt(w), vt.test(G) ? w++ : (G = n, ae === 0 && me(ut));
      C = [C, S], f = C;
    } else
      w = f, f = n;
    return f;
  }
  function vC() {
    var f, C, S, G, le, Qe, en, Ar;
    if (f = w, e.substr(w, 3) === rt ? (C = rt, w += 3) : (C = n, ae === 0 && me(Cn)), C !== n)
      if (ye(), e.charCodeAt(w) === 91 ? (S = p, w++) : (S = n, ae === 0 && me(Ke)), S !== n)
        if (ye(), G = Mr(), G !== n) {
          for (le = [], Qe = w, en = gr(), en !== n ? (Ar = Mr(), Ar !== n ? (ve = Qe, Qe = nc(G, Ar)) : (w = Qe, Qe = n)) : (w = Qe, Qe = n); Qe !== n; )
            le.push(Qe), Qe = w, en = gr(), en !== n ? (Ar = Mr(), Ar !== n ? (ve = Qe, Qe = nc(G, Ar)) : (w = Qe, Qe = n)) : (w = Qe, Qe = n);
          Qe = ye(), e.charCodeAt(w) === 93 ? (en = d, w++) : (en = n, ae === 0 && me(er)), en !== n ? (ve = f, f = Vv(G, le)) : (w = f, f = n);
        } else
          w = f, f = n;
      else
        w = f, f = n;
    else
      w = f, f = n;
    return f;
  }
  function CC() {
    var f;
    return f = vC(), f === n && (f = hC()), f;
  }
  function Mr() {
    var f, C, S, G, le;
    if (f = w, C = CC(), C !== n) {
      for (ye(), S = [], G = eu(); G !== n; )
        S.push(G), G = eu();
      ve = f, f = Tv(C);
    } else
      w = f, f = n;
    return f === n && (f = w, C = fC(), C !== n ? (ye(), e.charCodeAt(w) === 36 ? (S = ft, w++) : (S = n, ae === 0 && me(Zn)), S !== n ? (G = ye(), le = Mr(), le !== n ? (ve = f, f = Lv(C, le)) : (w = f, f = n)) : (w = f, f = n)) : (w = f, f = n)), f;
  }
  function PC() {
    var f, C;
    return f = w, C = Mr(), C !== n && (ve = f, C = Nv(C)), f = C, f === n && (f = eu()), f;
  }
  function DC() {
    var f;
    return f = PC(), f;
  }
  function FC() {
    var f, C;
    return f = w, ye(), C = xC(), C === n && (C = EC(), C === n && (C = wC())), C !== n ? (ye(), ve = f, f = Iv(C)) : (w = f, f = n), f;
  }
  function xC() {
    var f, C, S;
    return f = w, e.substr(w, 6) === Y ? (C = Y, w += 6) : (C = n, ae === 0 && me(Gs)), C !== n ? (ye(), S = Dn(), S !== n ? (ve = f, f = Zv(S)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function EC() {
    var f, C, S;
    return f = w, e.substr(w, 6) === ne ? (C = ne, w += 6) : (C = n, ae === 0 && me(Rs)), C !== n ? (ye(), S = Dn(), S !== n ? (ve = f, f = Gv(S)) : (w = f, f = n)) : (w = f, f = n), f;
  }
  function wC() {
    var f, C;
    return f = w, e.substr(w, 4) === xe ? (C = xe, w += 4) : (C = n, ae === 0 && me(Rt)), C !== n && (ve = f, C = Rv()), f = C, f;
  }
  function SC() {
    var f;
    return f = DC(), f === n && (f = FC()), f;
  }
  var BC = function(f) {
    this.type_ = "atom", this.source_ = f, this.location_ = rc();
  }, Os = function(f, C, S, G) {
    this.type_ = "pattern", this.arguments_ = { alignment: C, _steps: G }, S !== void 0 && (this.arguments_.seed = S), this.source_ = f;
  }, _C = function(f, C, S) {
    this.type_ = f, this.arguments_ = C, this.source_ = S;
  }, kC = function(f, C) {
    this.type_ = "element", this.source_ = f, this.options_ = C, this.location_ = rc();
  }, tu = function(f, C) {
    this.type_ = "command", this.name_ = f, this.options_ = C;
  }, nu = 0;
  if (jr = i(), t.peg$library)
    return (
      /** @type {any} */
      {
        peg$result: jr,
        peg$currPos: w,
        peg$FAILED: n,
        peg$maxFailExpected: Xs,
        peg$maxFailPos: Qt
      }
    );
  if (jr !== n && w === e.length)
    return jr;
  throw jr !== n && w < e.length && me(Wv()), zv(
    Xs,
    Qt < e.length ? e.charAt(Qt) : null,
    Qt < e.length ? Qi(Qt, Qt + 1) : Qi(Qt, Qt)
  );
}
const ww = [
  "start"
], ZM = 3e-4, Sw = (e, t) => (n, r) => {
  const u = e.source_[r].options_?.ops, o = n.__steps_source;
  if (u)
    for (const a of u)
      switch (a.type_) {
        case "stretch": {
          const c = ["fast", "slow"], { type: l, amount: p } = a.arguments_;
          if (!c.includes(l))
            throw new Error(`mini: stretch: type must be one of ${c.join("|")} but got ${l}`);
          n = O(n)[l](t(p));
          break;
        }
        case "replicate": {
          const { amount: c } = a.arguments_;
          n = O(n), n = n._repeatCycles(c)._fast(c);
          break;
        }
        case "bjorklund": {
          a.arguments_.rotation ? n = n.euclidRot(t(a.arguments_.pulse), t(a.arguments_.step), t(a.arguments_.rotation)) : n = n.euclid(t(a.arguments_.pulse), t(a.arguments_.step));
          break;
        }
        case "degradeBy": {
          n = O(n)._degradeByWith(Et.early(ZM * a.arguments_.seed), a.arguments_.amount ?? 0.5);
          break;
        }
        case "tail": {
          const c = t(a.arguments_.element);
          n = n.fmap((l) => (p) => Array.isArray(l) ? [...l, p] : [l, p]).appLeft(c);
          break;
        }
        case "range": {
          const c = t(a.arguments_.element);
          n = O(n);
          const l = (d, g, M = 1) => Array.from(
            { length: Math.abs(g - d) / M + 1 },
            (v, P) => d < g ? d + P * M : d - P * M
          );
          n = ((d, g) => d.squeezeBind((M) => g.bind((v) => Dt(...l(M, v)))))(n, c);
          break;
        }
        default:
          console.warn(`operator "${a.type_}" not implemented`);
      }
  return n.__steps_source = n.__steps_source || o, n;
};
function Rr(e, t, n, r = 0) {
  n?.(e);
  const s = (i) => Rr(i, t, n, r);
  switch (e.type_) {
    case "pattern": {
      const i = e.source_.map((c) => s(c)).map(Sw(e, s)), u = e.arguments_.alignment, o = i.filter((c) => c.__steps_source);
      let a;
      switch (u) {
        case "stack": {
          a = qe(...i), o.length && (a._steps = Ht(...o.map((c) => H(c._steps))));
          break;
        }
        case "polymeter_slowcat": {
          a = qe(...i.map((c) => c._slow(c.__weight))), o.length && (a._steps = Ht(...o.map((c) => H(c._steps))));
          break;
        }
        case "polymeter": {
          const c = e.arguments_.stepsPerCycle ? s(e.arguments_.stepsPerCycle).fmap((p) => H(p)) : We(H(i.length > 0 ? i[0].__weight : 1)), l = i.map((p) => p.fast(c.fmap((d) => d.div(p.__weight))));
          a = qe(...l);
          break;
        }
        case "rand": {
          a = Ci(Et.early(ZM * e.arguments_.seed).segment(1), i), o.length && (a._steps = Ht(...o.map((c) => H(c._steps))));
          break;
        }
        case "feet": {
          a = Dt(...i);
          break;
        }
        default: {
          if (e.source_.some((l) => !!l.options_?.weight)) {
            const l = e.source_.reduce(
              (p, d) => p.add(d.options_?.weight || H(1)),
              H(0)
            );
            a = Lo(
              ...e.source_.map((p, d) => [p.options_?.weight || H(1), i[d]])
            ), a.__weight = l, a._steps = l, o.length && (a._steps = a._steps.mul(Ht(...o.map((p) => H(p._steps)))));
          } else
            a = Gt(...i), a._steps = i.length;
          e.arguments_._steps && (a.__steps_source = !0);
        }
      }
      return o.length && (a.__steps_source = !0), a;
    }
    case "element":
      return s(e.source_);
    case "atom": {
      if (e.source_ === "~" || e.source_ === "-")
        return Ve;
      if (!e.location_)
        return console.warn("no location for", e), e.source_;
      const i = isNaN(Number(e.source_)) ? e.source_ : Number(e.source_);
      if (r === -1)
        return We(i);
      const [u, o] = xa(t, e, r);
      return We(i).withLoc(u, o);
    }
    case "stretch":
      return s(e.source_).slow(s(e.arguments_.amount));
    default:
      return console.warn(`node type "${e.type_}" not implemented -> returning silence`), Ve;
  }
}
const xa = (e, t, n = 0) => {
  const { start: r, end: s } = t.location_, i = e?.split("").slice(r.offset, s.offset).join(""), [u = 0, o = 0] = i ? i.split(t.source_).map((a) => a.split("").filter((c) => c === " ").length) : [];
  return [r.offset + u + n, s.offset - o + n];
}, Ts = (e, t = 0, n = e) => {
  try {
    return IM(e);
  } catch (r) {
    const s = [r.location.start.offset + t, r.location.end.offset + t], i = n.slice(0, s[0]).split(`
`).length;
    throw new Error(`[mini] parse error at line ${i}: ${r.message}`);
  }
}, GM = (e, t, n) => {
  const r = Ts(e, t, n);
  let s = [];
  return Rr(
    r,
    e,
    (i) => {
      i.type_ === "atom" && s.push(i);
    },
    -1
  ), s;
}, Ea = (e, t = 0, n) => GM(e, t, n).map((r) => xa(e, r, t)), wa = (...e) => {
  const t = e.map((n) => {
    const r = `"${n}"`, s = Ts(r);
    return Rr(s, r);
  });
  return Gt(...t);
}, Bw = (e, t) => {
  const n = `"${e}"`, r = Ts(n);
  return Rr(r, n, null, t);
}, _w = (e) => {
  const t = Ts(e);
  return Rr(t, e);
};
function kw(e) {
  return typeof e == "string" ? wa(e) : O(e);
}
function RM() {
  Jl(wa);
}
const Vw = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  StartRules: ww,
  SyntaxError: ar,
  getLeafLocation: xa,
  getLeafLocations: Ea,
  getLeaves: GM,
  h: _w,
  m: Bw,
  mini: wa,
  mini2ast: Ts,
  miniAllStrings: RM,
  minify: kw,
  parse: IM,
  patternifyAST: Rr
}, Symbol.toStringTag, { value: "Module" })), Tw = {
  walk: (e) => ({
    enter: function(t, n, r, s) {
      if (!Zw(t)) return;
      e.miniLocations ??= [];
      const { options: i, miniLocations: u } = e, { emitMiniLocations: o } = i, { name: a } = t.tag, c = Vs().get(a), l = t.quasi.quasis[0].value.raw, p = t.quasi.start + 1;
      if (o) {
        const d = c.getLocations(l, p);
        u.push(...d);
      }
      return this.skip(), this.replace(Gw(a, l, p));
    }
  })
}, Lw = {
  walk: (e) => ({
    enter: function(t, n, r, s) {
      if (!Xw(t, "tidal")) return;
      e.miniLocations ??= [];
      const { options: i, miniLocations: u } = e, { emitMiniLocations: o } = i, a = t.quasi.quasis[0].value.raw, c = t.quasi.start + 1;
      if (o) {
        const l = Rw(a, c);
        u.push(...l);
      }
      return this.skip(), this.replace(Ww(a, c));
    }
  })
}, Nw = {
  walk: (e) => ({
    enter: function(t, n, r, s) {
      if (!zw(t, n)) return;
      e.miniLocations ??= [];
      const { options: i, input: u, miniDisableRanges: o, miniLocations: a } = e, { emitMiniLocations: c } = i;
      if (XM(t.start, o))
        return;
      const { quasis: l } = t, { raw: p } = l[0].value;
      return this.skip(), c && zM(p, t, a, u), this.replace(WM(p, t));
    }
  })
}, Iw = {
  walk: (e) => ({
    enter: function(t, n, r, s) {
      if (!Ow(t)) return;
      e.miniLocations ??= [];
      const { options: i, input: u, miniDisableRanges: o, miniLocations: a } = e, { emitMiniLocations: c } = i;
      if (XM(t.start, o))
        return;
      const { value: l } = t;
      return this.skip(), c && zM(l, t, a, u), this.replace(WM(l, t));
    }
  })
};
function Zw(e) {
  return e.type === "TaggedTemplateExpression" && Vs().has(e.tag.name);
}
function Gw(e, t, n) {
  return {
    type: "CallExpression",
    callee: {
      type: "Identifier",
      name: e
    },
    arguments: [
      { type: "Literal", value: t },
      { type: "Literal", value: n }
    ],
    optional: !1
  };
}
function Rw(e, t) {
  return e.split("").reduce((n, r, s) => (r !== '"' || (!n.length || n[n.length - 1].length > 1 ? n.push([s + 1]) : n[n.length - 1].push(s)), n), []).map(([n, r]) => {
    const s = e.slice(n, r);
    return Ea(`"${s}"`, t + n - 1);
  }).flat();
}
function Xw(e, t) {
  return e.type === "TaggedTemplateExpression" && e.tag.name === t;
}
function Ww(e, t) {
  return {
    type: "CallExpression",
    callee: {
      type: "Identifier",
      name: "tidal"
    },
    arguments: [
      { type: "Literal", value: e },
      { type: "Literal", value: t }
    ],
    optional: !1
  };
}
function zw(e, t) {
  return e.type === "TemplateLiteral" && t.type !== "TaggedTemplateExpression";
}
function XM(e, t) {
  for (const [n, r] of t)
    if (e >= n && e < r)
      return !0;
  return !1;
}
function WM(e, t) {
  const { start: n } = t, r = Vs().get("minilang");
  let s = "m";
  return r && r.name && (s = r.name), {
    type: "CallExpression",
    callee: {
      type: "Identifier",
      name: s
    },
    arguments: [
      { type: "Literal", value: e },
      { type: "Literal", value: n }
    ],
    optional: !1
  };
}
const zM = (e, t, n, r) => {
  const s = Vs().get("minilang");
  if (s) {
    const i = `[${e}]`, u = s.getLocations(i, t.start);
    n.push(...u);
  } else {
    const i = Ea(`"${e}"`, t.start, r);
    n.push(...i);
  }
};
function Ow(e, t, n) {
  return e.type !== "Literal" ? !1 : e.raw[0] === '"';
}
_i([Tw, Lw, Nw, Iw]);
function jw(e) {
  return {
    type: "AwaitExpression",
    argument: e
  };
}
const Kw = {
  walk: (e) => ({
    enter: function(t, n, r, s) {
      Hw(t, n) && this.replace(jw(t));
    }
  })
};
function Hw(e, t) {
  return e.type === "CallExpression" && e.callee.name === "samples" && t.type !== "AwaitExpression";
}
_i(Kw);
let OM = [];
function J4(e) {
  OM.push(e);
}
const Yw = {
  walk: (e) => ({
    enter: function(t, n, r, s) {
      if (!Jw(t)) return;
      e.widgets ??= [];
      const { widgets: i, options: u } = e, { emitWidgets: o } = u, a = t.callee.property.name, c = i.filter((p) => p.type === a).length, l = {
        from: t.start,
        to: t.end,
        index: c,
        type: a,
        id: u.id
      };
      return o && i.push(l), this.replace(tS(t, l));
    }
  })
}, qw = {
  walk: (e) => ({
    enter: function(t, n, r, s) {
      if (!$w(t)) return;
      e.widgets ??= [], e.sliders ??= [];
      const { options: i, widgets: u, sliders: o } = e, { emitWidgets: a } = i, c = {
        from: t.arguments[0].start,
        to: t.arguments[0].end,
        value: t.arguments[0].raw,
        // don't use value!
        min: t.arguments[1]?.value ?? 0,
        max: t.arguments[2]?.value ?? 1,
        step: t.arguments[3]?.value,
        type: "slider"
      };
      return a && u.push(c), o.push(c), this.replace(Qw(t));
    }
  })
}, Uw = [qw, Yw];
function $w(e) {
  return e.type === "CallExpression" && e.callee.name === "slider";
}
function Jw(e) {
  return e.type === "CallExpression" && OM.includes(e.callee.property?.name);
}
function Qw(e) {
  const t = "slider_" + e.arguments[0].start;
  return e.arguments.unshift({
    type: "Literal",
    value: t,
    raw: t
  }), e.callee.name = "sliderWithID", e;
}
function eS(e) {
  return `${e.id || ""}_widget_${e.type}_${e.index}`;
}
function tS(e, t) {
  const n = eS(t);
  return e.arguments.unshift({
    type: "Literal",
    value: n,
    raw: n
  }), e;
}
_i(Uw);
const Js = 2, xt = 1, Pr = 0, nS = ["s", "L", "M"];
class rS {
  constructor(t, n, r, s) {
    this.stepbackup = [xt, xt, Pr, xt, xt, xt, Pr, xt, xt, xt, Pr, xt, xt, xt, Pr, xt], this.large = t, this.medium = s || t, this.small = n, this.divisions = [], this.edivisions = null, this.sequence = null, this.tonic = 1, this.mode = 1, this.max_steps = 12, this.min_steps = 3, this.setSequence(r);
  }
  hasMedium() {
    return this.step.some((t, n) => this.step[this.offset(n)] === Js);
  }
  stepSize(t) {
    return nS[this.step[this.offset(t)]];
  }
  sequence() {
    return this.step.map((t, n) => this.stepSize(n)).join("");
  }
  stepValue(t) {
    const n = this.step[this.offset(t)];
    return n === xt ? this.large : n === Js ? this.medium : this.small;
  }
  offset(t) {
    if (this.mode === 1)
      return t;
    {
      const n = (this.mode - 1 + t) % this.length;
      return n === 0 ? this.length : n;
    }
  }
  static setMaxSteps(t) {
    this.max_steps = t;
  }
  static setMinSteps(t) {
    this.min_steps = t;
  }
  setSequence(t) {
    if (this.sequence !== t) {
      this.sequence = t, this.length = t.length, this.step = [];
      for (let n = 0; n < t.length; n++) {
        const r = t[n];
        this.step[n] = r === "L" ? xt : r === "M" ? Js : Pr;
      }
      this.updateEdo();
    } else
      return !1;
  }
  setLarge(t) {
    if (this.large !== t)
      this.large = t, this.updateEdo();
    else
      return !1;
  }
  setMedium(t) {
    if (this.medium !== t)
      this.medium = t, this.updateEdo();
    else
      return !1;
  }
  setSmall(t) {
    if (this.small !== t)
      this.small = t, this.updateEdo();
    else
      return !1;
  }
  setMode(t) {
    this.mode = t;
  }
  setTonic(t) {
    this.tonic = t;
  }
  changeMode(t) {
    const n = this.mode;
    return this.mode = Math.max(1, Math.min(this.mode + t, this.length)), n !== this.mode;
  }
  changeTonic(t) {
    const n = this.tonic;
    return this.tonic = Math.max(1, Math.min(this.tonic + t, this.edivisions)), n !== this.tonic;
  }
  updateEdo() {
    const t = this.edivisions;
    this.edivisions = this.step.reduce((r, s, i) => (this.divisions[i] = r, r + this.stepValue(i)), 0);
    const n = t !== this.edivisions;
    return n && (this.tonic = Math.max(1, Math.min(this.tonic, this.edivisions))), n;
  }
  changeStep(t, n) {
    const r = this.offset(n), s = this.step[r];
    this.step[r] = Math.max(Pr, Math.min(this.step[r] + t, Js)), this.stepbackup[r] = this.step[r];
    const i = s !== this.step[r];
    return i && this.updateEdo(), i;
  }
  changeLarge(t) {
    const n = this.large;
    this.setLarge(Math.max(this.small + 1, Math.min(this.large + t, this.large + 1)));
    const r = this.large !== n;
    return r && (this.large <= this.medium && this.setMedium(Math.max(this.small + 1, Math.min(this.large - 1, this.large))), this.updateEdo()), r;
  }
  changeMedium(t) {
    const n = this.medium;
    this.setMedium(Math.max(this.small + 1, Math.min(this.medium + t, this.large - 1)));
    const r = this.medium !== n;
    return r && this.updateEdo(), r;
  }
  changeSmall(t) {
    const n = this.small, r = this.small + t;
    this.hasMedium() ? this.setSmall(Math.max(1, Math.min(r, this.medium - 1))) : this.setSmall(Math.max(1, Math.min(r, this.large - 1)));
    const s = this.small !== n;
    return s && (this.small >= this.medium && this.setMedium(Math.max(this.small + 1, Math.min(this.large))), this.updateEdo()), s;
  }
  changeLength(t) {
    const n = this.length;
    t === 1 ? this.length = Math.min(this.length + 1, this.max_steps) : t === -1 && (this.length = Math.max(this.length - 1, this.min_steps));
    const r = this.length !== n;
    return r && (this.mode = 1, t === 1 ? this.step[this.length] = this.stepbackup[this.length] || xt : t === -1 && this.length >= this.min_steps && this.step.pop(), this.updateEdo()), r;
  }
}
const gt = {};
gt.list = /* @__PURE__ */ new Map([
  [1, ["P1", "P1", "P1", 1, 1]],
  // unison P1
  [16 / 15, ["m2", "m2", "m2_5", 16, 15]],
  // minor second m2
  [15 / 14, ["A1", "A1", "A1^5_7", 15, 14]],
  // augmented unison
  [13 / 12, ["t2", "m2", "m2^13", 13, 12]],
  // tridecimal neutral second
  [12 / 11, ["N2", "M2", "M2_11", 12, 11]],
  // undecimal neutral second
  [11 / 10, ["n2", "m2", "m2^11_5", 11, 10]],
  // undecimal submajor second
  [10 / 9, ["T2", "M2", "M2^5", 10, 9]],
  // classic (whole) tone
  [9 / 8, ["M2", "M2", "M2", 9, 8]],
  // major second M2
  [8 / 7, ["S2", "M2", "M2_7", 8, 7]],
  // septimal major second
  [7 / 6, ["s3", "m3", "m3^7", 7, 6]],
  // septimal minor third
  [19 / 16, ["o3", "m3", "m3^19", 19, 16]],
  // otonal minor third
  [6 / 5, ["m3", "m3", "m3_5", 6, 5]],
  // minor third m3
  [17 / 14, ["t3", "m3", "m3^17_7", 17, 14]],
  // septendecimal supraminor third
  [11 / 9, ["n3", "m3", "m3^11", 11, 9]],
  // undecimal neutral third
  [5 / 4, ["M3", "M3", "M3^5", 5, 4]],
  // major third M3
  [9 / 7, ["S3", "M3", "M3_7", 9, 7]],
  // septimal major third SM3
  [13 / 10, ["d4", "d4", "d4^13_5", 13, 10]],
  // Barbados third
  [4 / 3, ["P4", "P4", "P4", 4, 3]],
  // perfect fourth P4
  [19 / 14, ["N4", "P4", "P4^19_7", 19, 14]],
  // undevicesimal wide fourth
  [11 / 8, ["n4", "P4", "P4^11", 11, 8]],
  // super-fourth
  [25 / 18, ["a4", "A4", "A4^5,5", 25, 18]],
  // classic augmented fourth
  [7 / 5, ["sT", "d5", "d5^7_5", 7, 5]],
  // lesser septimal tritone
  [45 / 32, ["A4", "A4", "A4^5", 45, 32]],
  // just augmented fourth
  [17 / 12, ["d5", "d5", "d5^17", 17, 12]],
  // larger septendecimal tritone
  [10 / 7, ["ST", "A4", "A4^5_7", 10, 7]],
  // greater septimal tritone
  [13 / 9, ["t5", "d5", "d5^13", 13, 9]],
  // tridecimal diminished fifth
  [3 / 2, ["P5", "P5", "P5", 3, 2]],
  // perfect fifth P5
  [14 / 9, ["s6", "M6", "m6^7", 14, 9]],
  // subminor sixth or septimal sixth
  [25 / 16, ["a5", "A5", "A5^5,5", 25, 16]],
  // classic augmented fifth
  [11 / 7, ["A5", "P5", "P5^11_7", 11, 7]],
  // undecimal minor sixth
  [8 / 5, ["m6", "m6", "m6_5", 8, 5]],
  // minor sixth m6
  [13 / 8, ["N6", "m6", "m6^13", 13, 8]],
  // tridecimal neutral sixth
  [18 / 11, ["n6", "M6", "M6_11", 18, 11]],
  // undecimal neutral sixth
  [5 / 3, ["M6", "M6", "M6^5", 5, 3]],
  // just major sixth M6
  [128 / 75, ["d7", "d7", "d7_5,5", 128, 75]],
  // diminished seventh
  [17 / 10, ["T6", "d7", "d7^17_5", 17, 10]],
  // septendecimal diminished seventh
  [12 / 7, ["S6", "M6", "M6_7", 12, 7]],
  // septimal major sixth
  [7 / 4, ["s7", "m7", "m7^7", 7, 4]],
  // septimal minor seventh
  [16 / 9, ["m7", "m7", "m7", 16, 9]],
  // lesser minor seventh
  [9 / 5, ["g7", "m7", "m7_5", 9, 5]],
  // greater just minor seventh
  [11 / 6, ["n7", "m7", "m7^11", 11, 6]],
  // undecimal neutral seventh
  [13 / 7, ["N7", "m7", "m7^13_7", 13, 7]],
  // tridecimal neutral seventh
  [15 / 8, ["M7", "M7", "M7^5", 15, 8]],
  // major seventh
  [17 / 9, ["T7", "d8", "d8^17", 17, 9]],
  // large septendecimal major seventh
  [19 / 10, ["d8", "d8", "d8^19_5", 19, 10]],
  // large undevicesimal major seventh
  [2, ["P8", "P8", "P8", 2, 1]]
  // octave P8
]);
gt.key = function(e) {
  return e == null ? "" : gt.list.get(e)?.[0] || "";
};
gt.label = function(e) {
  return e == null ? "" : gt.list.get(e)?.[1] || "";
};
gt.fjs = function(e) {
  return e == null ? "" : gt.list.get(e)?.[2] || "";
};
gt.nom = function(e) {
  return e == null ? null : gt.list.get(e)?.[3] || null;
};
gt.denom = function(e) {
  return e == null ? null : gt.list.get(e)?.[4] || null;
};
gt.nearestInterval = function(e) {
  let t = 1, n = null;
  for (const [r, s] of gt.list) {
    const i = Math.abs((r - e) / r);
    i < t && (t = i, n = r);
  }
  return t < 0.01 ? [t, n] : [null, null];
};
function sS(e, t) {
  return e === 0 ? 1 : Math.pow(2, e / t);
}
class iS {
  constructor(t) {
    this.scale = t, this.intLabels = [], this.intNoms = [], this.intRatios = [], this.uniqLabels = [], this.intErrors = [], this.ratios = [];
    const n = "";
    let r = 0;
    const s = {}, i = {};
    this.ratios[0] = 1;
    for (let u = 0; u < t.length; u++)
      if (r += t.stepValue(u), this.ratios[u + 1] = sS(r, t.edivisions), u < t.length) {
        const o = gt.nearestInterval(this.ratios[u + 1]), a = o[0], c = o[1], l = gt.key(c);
        this.intLabels[u + 1] = l, this.intErrors[u + 1] = a, this.intNoms[u + 1] = c ? gt.nom(c) : 0, this.intRatios[u + 1] = c ? `${gt.nom(c)}/${gt.denom(c)}` : "", this.uniqLabels[u + 1] = n, l && l !== "P1" && l !== "P8" && (s[l] ? a < s[l] && (this.uniqLabels[i[l]] = n, this.uniqLabels[u + 1] = l, i[l] = u + 1, s[l] = a) : (this.uniqLabels[u + 1] = l, i[l] = u + 1, s[l] = a));
      }
  }
  ratio(t) {
    return this.ratios[t];
  }
  intervalLabel(t) {
    return this.intLabels[t];
  }
  intervalNominator(t) {
    return this.intNoms[t];
  }
  intervalRatio(t) {
    return this.intRatios[t];
  }
  uniqIntervalLabel(t) {
    return this.uniqLabels[t];
  }
  intervalError(t) {
    return this.intErrors[t];
  }
  nearestDegreeTo(t, n) {
    let r = 1, s = null;
    for (const [i, u] of Object.entries(this.ratios)) {
      const o = Math.abs((t - u) / t);
      o < r && (r = o, s = parseInt(i, 10));
    }
    return n == null || r < n ? s : 1;
  }
}
function uS(e, t) {
  return e === 0 ? 1 : Math.pow(2, e / t);
}
function oS(e, t, n, r, s) {
  let i = e * uS(n - 1, t);
  return r < s ? i /= Math.pow(2, s - r) : r > s && (i *= Math.pow(2, r - s)), i;
}
function aS(e, t) {
  return t * Math.pow(2, (e - 69) / 12);
}
const cS = Math.log(2);
function lS(e, t) {
  return 12 * (Math.log(e / t) / cS) + 69;
}
class hS {
  constructor(t, n, r, s, i) {
    this.scale = t, this.intervals = n, this.base_freq = aS(s, r), this.root_octave = i, this.freqs = {}, this.midis = {}, this.degrees = {}, this.octdegfreqs = {}, this.octdegmidis = {};
    let u = 0, o = null;
    for (let a = 0; a <= 8; a++) {
      this.octdegfreqs[a] = {}, this.octdegmidis[a] = {}, o = oS(this.base_freq, t.edivisions, t.tonic, a, this.root_octave);
      for (let c = 0; c < t.length; c++)
        u = u + 1, this.freqs[u] = parseFloat((o * n.ratio(c)).toFixed(3)), this.midis[u] = parseFloat(lS(o * n.ratio(c), r).toFixed(4)), this.degrees[u] = c, this.octdegfreqs[a][c + 1] = this.freqs[u], this.octdegmidis[a][c + 1] = this.midis[u];
    }
    this.base_freq = parseFloat(this.base_freq).toFixed(4);
  }
  base_freq() {
    return this.base_freq;
  }
  degree(t) {
    return this.degrees[t];
  }
  freq(t) {
    return this.freqs[t];
  }
  octdeg(t) {
    const n = t > this.scale.length, r = this.root_octave + (n ? Math.floor((t - 1) / this.scale.length) : 0), s = n ? t % this.scale.length === 0 ? this.scale.length : t % this.scale.length : t;
    return [r, s];
  }
  octdegfreq(t, n) {
    return this.octdegfreqs[t] ? this.octdegfreqs[t][n] : null;
  }
  octdegmidi(t, n) {
    return this.octdegmidis[t] ? this.octdegmidis[t][n] : null;
  }
}
const Eu = /* @__PURE__ */ new Map(), Q4 = L(
  "edoScale",
  function(e, t) {
    const n = e.flat().join(":");
    let r;
    if (Eu.has(n))
      r = Eu.get(n);
    else {
      const [s, i, u, o] = e, a = yo(s)[2] || 3, c = new rS(u, o, i), l = new iS(c);
      r = new hS(c, l, 440, qt(s), a), Eu.set(n, r);
    }
    return t.fmap((s) => {
      const i = typeof s == "object", u = i ? s.n : s;
      if (i && delete s.n, Un(u))
        return We(u);
      const o = (typeof u == "string" ? parseInt(u, 10) : Number.isInteger(u) ? u : Math.round(u)) + 1, [a, c] = r.octdeg(o), l = r.octdegfreq(a, c), p = r.octdegmidi(a, c), d = r.scale.edivisions, g = r.base_freq, M = r.scale.divisions, v = r.intervals.intLabels;
      return s = We(i ? { ...s, degree: c, degreeIndexes: M, intLabels: v, root: g, freq: l, edo: d } : p), s;
    }).outerJoin().withHap((s) => s.setContext({ ...s.context, scaleDefinition: e }));
  },
  !0,
  !0
  // preserve tactus
);
function Sa(e) {
  return e !== null && typeof e == "object" && "name" in e && typeof e.name == "string";
}
function Ba(e) {
  return e !== null && typeof e == "object" && "step" in e && typeof e.step == "number" && "alt" in e && typeof e.alt == "number" && !isNaN(e.step) && !isNaN(e.alt);
}
var jM = [0, 2, 4, -1, 1, 3, 5], KM = jM.map(
  (e) => Math.floor(e * 7 / 12)
);
function HM(e) {
  const { step: t, alt: n, oct: r, dir: s = 1 } = e, i = jM[t] + 7 * n;
  if (r === void 0)
    return [s * i];
  const u = r - KM[t] - 4 * n;
  return [s * i, s * u];
}
var fS = [3, 0, 4, 1, 5, 2, 6];
function YM(e) {
  const [t, n, r] = e, s = fS[pS(t)], i = Math.floor((t + 1) / 7);
  if (n === void 0)
    return { step: s, alt: i, dir: r };
  const u = n + 4 * i + KM[s];
  return { step: s, alt: i, oct: u, dir: r };
}
function pS(e) {
  const t = (e + 1) % 7;
  return t < 0 ? 7 + t : t;
}
var hl = (e, t) => Array(Math.abs(t) + 1).join(e), oo = Object.freeze({
  empty: !0,
  name: "",
  num: NaN,
  q: "",
  type: "",
  step: NaN,
  alt: NaN,
  dir: NaN,
  simple: NaN,
  semitones: NaN,
  chroma: NaN,
  coord: [],
  oct: NaN
}), dS = "([-+]?\\d+)(d{1,4}|m|M|P|A{1,4})", mS = "(AA|A|P|M|m|d|dd)([-+]?\\d+)", gS = new RegExp(
  "^" + dS + "|" + mS + "$"
);
function yS(e) {
  const t = gS.exec(`${e}`);
  return t === null ? ["", ""] : t[1] ? [t[1], t[2]] : [t[4], t[3]];
}
var fl = {};
function dn(e) {
  return typeof e == "string" ? fl[e] || (fl[e] = bS(e)) : Ba(e) ? dn(AS(e)) : Sa(e) ? dn(e.name) : oo;
}
var pl = [0, 2, 4, 5, 7, 9, 11], qM = "PMMPPMM";
function bS(e) {
  const t = yS(e);
  if (t[0] === "")
    return oo;
  const n = +t[0], r = t[1], s = (Math.abs(n) - 1) % 7, i = qM[s];
  if (i === "M" && r === "P")
    return oo;
  const u = i === "M" ? "majorable" : "perfectable", o = "" + n + r, a = n < 0 ? -1 : 1, c = n === 8 || n === -8 ? n : a * (s + 1), l = MS(u, r), p = Math.floor((Math.abs(n) - 1) / 7), d = a * (pl[s] + l + 12 * p), g = (a * (pl[s] + l) % 12 + 12) % 12, M = HM({ step: s, alt: l, oct: p, dir: a });
  return {
    empty: !1,
    name: o,
    num: n,
    q: r,
    step: s,
    alt: l,
    dir: a,
    type: u,
    simple: c,
    semitones: d,
    chroma: g,
    coord: M,
    oct: p
  };
}
function UM(e, t) {
  const [n, r = 0] = e, s = n * 7 + r * 12 < 0, i = t || s ? [-n, -r, -1] : [n, r, 1];
  return dn(YM(i));
}
function MS(e, t) {
  return t === "M" && e === "majorable" || t === "P" && e === "perfectable" ? 0 : t === "m" && e === "majorable" ? -1 : /^A+$/.test(t) ? t.length : /^d+$/.test(t) ? -1 * (e === "perfectable" ? t.length : t.length + 1) : 0;
}
function AS(e) {
  const { step: t, alt: n, oct: r = 0, dir: s } = e;
  if (!s)
    return "";
  const i = t + 1 + 7 * r, u = i === 0 ? t + 1 : i, o = s < 0 ? "-" : "", a = qM[t] === "M" ? "majorable" : "perfectable";
  return o + u + vS(a, n);
}
function vS(e, t) {
  return t === 0 ? e === "majorable" ? "M" : "P" : t === -1 && e === "majorable" ? "m" : t > 0 ? hl("A", t) : hl("d", e === "perfectable" ? t : t + 1);
}
var dl = (e, t) => Array(Math.abs(t) + 1).join(e), $M = Object.freeze({
  empty: !0,
  name: "",
  letter: "",
  acc: "",
  pc: "",
  step: NaN,
  alt: NaN,
  chroma: NaN,
  height: NaN,
  coord: [],
  midi: null,
  freq: null
}), ml = /* @__PURE__ */ new Map(), CS = (e) => "CDEFGAB".charAt(e), ki = (e) => e < 0 ? dl("b", -e) : dl("#", e), _a = (e) => e[0] === "b" ? -e.length : e.length;
function Ie(e) {
  const t = JSON.stringify(e), n = ml.get(t);
  if (n)
    return n;
  const r = typeof e == "string" ? xS(e) : Ba(e) ? Ie(ES(e)) : Sa(e) ? Ie(e.name) : $M;
  return ml.set(t, r), r;
}
var PS = /^([a-gA-G]?)(#{1,}|b{1,}|x{1,}|)(-?\d*)\s*(.*)$/;
function ka(e) {
  const t = PS.exec(e);
  return t ? [t[1].toUpperCase(), t[2].replace(/x/g, "##"), t[3], t[4]] : ["", "", "", ""];
}
function DS(e) {
  return Ie(YM(e));
}
var FS = (e, t) => (e % t + t) % t, wu = [0, 2, 4, 5, 7, 9, 11];
function xS(e) {
  const t = ka(e);
  if (t[0] === "" || t[3] !== "")
    return $M;
  const n = t[0], r = t[1], s = t[2], i = (n.charCodeAt(0) + 3) % 7, u = _a(r), o = s.length ? +s : void 0, a = HM({ step: i, alt: u, oct: o }), c = n + r + s, l = n + r, p = (wu[i] + u + 120) % 12, d = o === void 0 ? FS(wu[i] + u, 12) - 12 * 99 : wu[i] + u + 12 * (o + 1), g = d >= 0 && d <= 127 ? d : null, M = o === void 0 ? null : Math.pow(2, (d - 69) / 12) * 440;
  return {
    empty: !1,
    acc: r,
    alt: u,
    chroma: p,
    coord: a,
    freq: M,
    height: d,
    letter: n,
    midi: g,
    name: c,
    oct: o,
    pc: l,
    step: i
  };
}
function ES(e) {
  const { step: t, alt: n, oct: r } = e, s = CS(t);
  if (!s)
    return "";
  const i = s + ki(n);
  return r || r === 0 ? i + r : i;
}
function on(e, t) {
  const n = Ie(e), r = Array.isArray(t) ? t : dn(t).coord;
  if (n.empty || !r || r.length < 2)
    return "";
  const s = n.coord, i = s.length === 1 ? [s[0] + r[0]] : [s[0] + r[0], s[1] + r[1]];
  return DS(i).name;
}
function JM(e, t) {
  const n = e.length;
  return (r) => {
    if (!t) return "";
    const s = r < 0 ? (n - -r % n) % n : r % n, i = Math.floor(r / n), u = on(t, [0, i]);
    return on(u, e[s]);
  };
}
function Vi(e, t) {
  const n = Ie(e), r = Ie(t);
  if (n.empty || r.empty)
    return "";
  const s = n.coord, i = r.coord, u = i[0] - s[0], o = s.length === 2 && i.length === 2 ? i[1] - s[1] : -Math.floor(u * 7 / 12), a = r.height === n.height && r.midi !== null && n.oct === r.oct && n.step > r.step;
  return UM([u, o], a).name;
}
var gl = (e, t) => Array(t + 1).join(e), wS = /^(_{1,}|=|\^{1,}|)([abcdefgABCDEFG])([,']*)$/;
function QM(e) {
  const t = wS.exec(e);
  return t ? [t[1], t[2], t[3]] : ["", "", ""];
}
function pi(e) {
  const [t, n, r] = QM(e);
  if (n === "")
    return "";
  let s = 4;
  for (let u = 0; u < r.length; u++)
    s += r.charAt(u) === "," ? -1 : 1;
  const i = t[0] === "_" ? t.replace(/_/g, "b") : t[0] === "^" ? t.replace(/\^/g, "#") : "";
  return n.charCodeAt(0) > 96 ? n.toUpperCase() + i + (s + 1) : n + i + s;
}
function eA(e) {
  const t = Ie(e);
  if (t.empty || !t.oct && t.oct !== 0)
    return "";
  const { letter: n, acc: r, oct: s } = t, i = r[0] === "b" ? r.replace(/b/g, "_") : r.replace(/#/g, "^"), u = s > 4 ? n.toLowerCase() : n, o = s === 5 ? "" : s > 4 ? gl("'", s - 5) : gl(",", 4 - s);
  return i + u + o;
}
function SS(e, t) {
  return eA(on(pi(e), t));
}
function BS(e, t) {
  return Vi(pi(e), pi(t));
}
var _S = {
  abcToScientificNotation: pi,
  scientificToAbcNotation: eA,
  tokenize: QM,
  transpose: SS,
  distance: BS
};
function kS(e, t) {
  const n = [];
  for (; t--; n[t] = t + e) ;
  return n;
}
function VS(e, t) {
  const n = [];
  for (; t--; n[t] = e - t) ;
  return n;
}
function TS(e, t) {
  return e < t ? kS(e, t - e + 1) : VS(e, e - t + 1);
}
function LS(e, t) {
  const n = t.length, r = (e % n + n) % n;
  return t.slice(r, n).concat(t.slice(0, r));
}
function NS(e) {
  return e.filter((t) => t === 0 || t);
}
function tA(e) {
  return e.map((n) => Ie(n)).filter((n) => !n.empty).sort((n, r) => n.height - r.height).map((n) => n.name);
}
function IS(e) {
  return tA(e).filter((t, n, r) => n === 0 || t !== r[n - 1]);
}
function ZS(e, t = Math.random) {
  let n, r, s = e.length;
  for (; s; )
    n = Math.floor(t() * s--), r = e[s], e[s] = e[n], e[n] = r;
  return e;
}
function nA(e) {
  return e.length === 0 ? [[]] : nA(e.slice(1)).reduce((t, n) => t.concat(
    e.map((r, s) => {
      const i = n.slice();
      return i.splice(s, 0, e[0]), i;
    })
  ), []);
}
const GS = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  compact: NS,
  permutations: nA,
  range: TS,
  rotate: LS,
  shuffle: ZS,
  sortedNoteNames: tA,
  sortedUniqNoteNames: IS
}, Symbol.toStringTag, { value: "Module" }));
function RS(e, t) {
  const n = [];
  for (; t--; n[t] = t + e) ;
  return n;
}
function XS(e, t) {
  const n = [];
  for (; t--; n[t] = e - t) ;
  return n;
}
function Ti(e, t) {
  return e < t ? RS(e, t - e + 1) : XS(e, e - t + 1);
}
function Xr(e, t) {
  const n = t.length, r = (e % n + n) % n;
  return t.slice(r, n).concat(t.slice(0, r));
}
function Va(e) {
  return e.filter((t) => t === 0 || t);
}
function WS(e, t = Math.random) {
  let n, r, s = e.length;
  for (; s; )
    n = Math.floor(t() * s--), r = e[s], e[s] = e[n], e[n] = r;
  return e;
}
function rA(e) {
  return e.length === 0 ? [[]] : rA(e.slice(1)).reduce((t, n) => t.concat(
    e.map((r, s) => {
      const i = n.slice();
      return i.splice(s, 0, e[0]), i;
    })
  ), []);
}
var zS = {
  compact: Va,
  permutations: rA,
  range: Ti,
  rotate: Xr,
  shuffle: WS
}, Yn = {
  empty: !0,
  name: "",
  setNum: 0,
  chroma: "000000000000",
  normalized: "000000000000",
  intervals: []
}, Ta = (e) => Number(e).toString(2).padStart(12, "0"), yl = (e) => parseInt(e, 2), OS = /^[01]{12}$/;
function La(e) {
  return OS.test(e);
}
var jS = (e) => typeof e == "number" && e >= 0 && e <= 4095, KS = (e) => e && La(e.chroma), bl = { [Yn.chroma]: Yn };
function At(e) {
  const t = La(e) ? e : jS(e) ? Ta(e) : Array.isArray(e) ? s6(e) : KS(e) ? e.chroma : Yn.chroma;
  return bl[t] = bl[t] || r6(t);
}
var HS = At, sA = (e) => At(e).chroma, YS = (e) => At(e).intervals, qS = (e) => At(e).setNum, US = [
  "1P",
  "2m",
  "2M",
  "3m",
  "3M",
  "4P",
  "5d",
  "5P",
  "6m",
  "6M",
  "7m",
  "7M"
];
function $S(e) {
  const t = [];
  for (let n = 0; n < 12; n++)
    e.charAt(n) === "1" && t.push(US[n]);
  return t;
}
function JS(e) {
  return At(e).intervals.map((t) => on("C", t));
}
function QS() {
  return Ti(2048, 4095).map(Ta);
}
function Na(e, t = !0) {
  const r = At(e).chroma.split("");
  return Va(
    r.map((s, i) => {
      const u = Xr(i, r);
      return t && u[0] === "0" ? null : u.join("");
    })
  );
}
function e6(e, t) {
  return At(e).setNum === At(t).setNum;
}
function Li(e) {
  const t = At(e).setNum;
  return (n) => {
    const r = At(n).setNum;
    return t && t !== r && (r & t) === r;
  };
}
function Ni(e) {
  const t = At(e).setNum;
  return (n) => {
    const r = At(n).setNum;
    return t && t !== r && (r | t) === r;
  };
}
function iA(e) {
  const t = At(e);
  return (n) => {
    const r = Ie(n);
    return t && !r.empty && t.chroma.charAt(r.chroma) === "1";
  };
}
function t6(e) {
  const t = iA(e);
  return (n) => n.filter(t);
}
var uA = {
  get: At,
  chroma: sA,
  num: qS,
  intervals: YS,
  chromas: QS,
  isSupersetOf: Ni,
  isSubsetOf: Li,
  isNoteIncludedIn: iA,
  isEqual: e6,
  filter: t6,
  modes: Na,
  notes: JS,
  // deprecated
  pcset: HS
};
function n6(e) {
  const t = e.split("");
  return t.map((n, r) => Xr(r, t).join(""));
}
function r6(e) {
  const t = yl(e), n = n6(e).map(yl).filter((i) => i >= 2048).sort()[0], r = Ta(n), s = $S(e);
  return {
    empty: !1,
    name: "",
    setNum: t,
    chroma: e,
    normalized: r,
    intervals: s
  };
}
function s6(e) {
  if (e.length === 0)
    return Yn.chroma;
  let t;
  const n = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (let r = 0; r < e.length; r++)
    t = Ie(e[r]), t.empty && (t = dn(e[r])), t.empty || (n[t.chroma] = 1);
  return n.join("");
}
var i6 = [
  // ==Major==
  ["1P 3M 5P", "major", "M ^  maj"],
  ["1P 3M 5P 7M", "major seventh", "maj7 Δ ma7 M7 Maj7 ^7"],
  ["1P 3M 5P 7M 9M", "major ninth", "maj9 Δ9 ^9"],
  ["1P 3M 5P 7M 9M 13M", "major thirteenth", "maj13 Maj13 ^13"],
  ["1P 3M 5P 6M", "sixth", "6 add6 add13 M6"],
  ["1P 3M 5P 6M 9M", "sixth added ninth", "6add9 6/9 69 M69"],
  ["1P 3M 6m 7M", "major seventh flat sixth", "M7b6 ^7b6"],
  [
    "1P 3M 5P 7M 11A",
    "major seventh sharp eleventh",
    "maj#4 Δ#4 Δ#11 M7#11 ^7#11 maj7#11"
  ],
  // ==Minor==
  // '''Normal'''
  ["1P 3m 5P", "minor", "m min -"],
  ["1P 3m 5P 7m", "minor seventh", "m7 min7 mi7 -7"],
  [
    "1P 3m 5P 7M",
    "minor/major seventh",
    "m/ma7 m/maj7 mM7 mMaj7 m/M7 -Δ7 mΔ -^7 -maj7"
  ],
  ["1P 3m 5P 6M", "minor sixth", "m6 -6"],
  ["1P 3m 5P 7m 9M", "minor ninth", "m9 -9"],
  ["1P 3m 5P 7M 9M", "minor/major ninth", "mM9 mMaj9 -^9"],
  ["1P 3m 5P 7m 9M 11P", "minor eleventh", "m11 -11"],
  ["1P 3m 5P 7m 9M 13M", "minor thirteenth", "m13 -13"],
  // '''Diminished'''
  ["1P 3m 5d", "diminished", "dim ° o"],
  ["1P 3m 5d 7d", "diminished seventh", "dim7 °7 o7"],
  ["1P 3m 5d 7m", "half-diminished", "m7b5 ø -7b5 h7 h"],
  // ==Dominant/Seventh==
  // '''Normal'''
  ["1P 3M 5P 7m", "dominant seventh", "7 dom"],
  ["1P 3M 5P 7m 9M", "dominant ninth", "9"],
  ["1P 3M 5P 7m 9M 13M", "dominant thirteenth", "13"],
  ["1P 3M 5P 7m 11A", "lydian dominant seventh", "7#11 7#4"],
  // '''Altered'''
  ["1P 3M 5P 7m 9m", "dominant flat ninth", "7b9"],
  ["1P 3M 5P 7m 9A", "dominant sharp ninth", "7#9"],
  ["1P 3M 7m 9m", "altered", "alt7"],
  // '''Suspended'''
  ["1P 4P 5P", "suspended fourth", "sus4 sus"],
  ["1P 2M 5P", "suspended second", "sus2"],
  ["1P 4P 5P 7m", "suspended fourth seventh", "7sus4 7sus"],
  ["1P 5P 7m 9M 11P", "eleventh", "11"],
  [
    "1P 4P 5P 7m 9m",
    "suspended fourth flat ninth",
    "b9sus phryg 7b9sus 7b9sus4"
  ],
  // ==Other==
  ["1P 5P", "fifth", "5"],
  ["1P 3M 5A", "augmented", "aug + +5 ^#5"],
  ["1P 3m 5A", "minor augmented", "m#5 -#5 m+"],
  ["1P 3M 5A 7M", "augmented seventh", "maj7#5 maj7+5 +maj7 ^7#5"],
  [
    "1P 3M 5P 7M 9M 11A",
    "major sharp eleventh (lydian)",
    "maj9#11 Δ9#11 ^9#11"
  ],
  // ==Legacy==
  ["1P 2M 4P 5P", "", "sus24 sus4add9"],
  ["1P 3M 5A 7M 9M", "", "maj9#5 Maj9#5"],
  ["1P 3M 5A 7m", "", "7#5 +7 7+ 7aug aug7"],
  ["1P 3M 5A 7m 9A", "", "7#5#9 7#9#5 7alt"],
  ["1P 3M 5A 7m 9M", "", "9#5 9+"],
  ["1P 3M 5A 7m 9M 11A", "", "9#5#11"],
  ["1P 3M 5A 7m 9m", "", "7#5b9 7b9#5"],
  ["1P 3M 5A 7m 9m 11A", "", "7#5b9#11"],
  ["1P 3M 5A 9A", "", "+add#9"],
  ["1P 3M 5A 9M", "", "M#5add9 +add9"],
  ["1P 3M 5P 6M 11A", "", "M6#11 M6b5 6#11 6b5"],
  ["1P 3M 5P 6M 7M 9M", "", "M7add13"],
  ["1P 3M 5P 6M 9M 11A", "", "69#11"],
  ["1P 3m 5P 6M 9M", "", "m69 -69"],
  ["1P 3M 5P 6m 7m", "", "7b6"],
  ["1P 3M 5P 7M 9A 11A", "", "maj7#9#11"],
  ["1P 3M 5P 7M 9M 11A 13M", "", "M13#11 maj13#11 M13+4 M13#4"],
  ["1P 3M 5P 7M 9m", "", "M7b9"],
  ["1P 3M 5P 7m 11A 13m", "", "7#11b13 7b5b13"],
  ["1P 3M 5P 7m 13M", "", "7add6 67 7add13"],
  ["1P 3M 5P 7m 9A 11A", "", "7#9#11 7b5#9 7#9b5"],
  ["1P 3M 5P 7m 9A 11A 13M", "", "13#9#11"],
  ["1P 3M 5P 7m 9A 11A 13m", "", "7#9#11b13"],
  ["1P 3M 5P 7m 9A 13M", "", "13#9"],
  ["1P 3M 5P 7m 9A 13m", "", "7#9b13"],
  ["1P 3M 5P 7m 9M 11A", "", "9#11 9+4 9#4"],
  ["1P 3M 5P 7m 9M 11A 13M", "", "13#11 13+4 13#4"],
  ["1P 3M 5P 7m 9M 11A 13m", "", "9#11b13 9b5b13"],
  ["1P 3M 5P 7m 9m 11A", "", "7b9#11 7b5b9 7b9b5"],
  ["1P 3M 5P 7m 9m 11A 13M", "", "13b9#11"],
  ["1P 3M 5P 7m 9m 11A 13m", "", "7b9b13#11 7b9#11b13 7b5b9b13"],
  ["1P 3M 5P 7m 9m 13M", "", "13b9"],
  ["1P 3M 5P 7m 9m 13m", "", "7b9b13"],
  ["1P 3M 5P 7m 9m 9A", "", "7b9#9"],
  ["1P 3M 5P 9M", "", "Madd9 2 add9 add2"],
  ["1P 3M 5P 9m", "", "Maddb9"],
  ["1P 3M 5d", "", "Mb5"],
  ["1P 3M 5d 6M 7m 9M", "", "13b5"],
  ["1P 3M 5d 7M", "", "M7b5"],
  ["1P 3M 5d 7M 9M", "", "M9b5"],
  ["1P 3M 5d 7m", "", "7b5"],
  ["1P 3M 5d 7m 9M", "", "9b5"],
  ["1P 3M 7m", "", "7no5"],
  ["1P 3M 7m 13m", "", "7b13"],
  ["1P 3M 7m 9M", "", "9no5"],
  ["1P 3M 7m 9M 13M", "", "13no5"],
  ["1P 3M 7m 9M 13m", "", "9b13"],
  ["1P 3m 4P 5P", "", "madd4"],
  ["1P 3m 5P 6m 7M", "", "mMaj7b6"],
  ["1P 3m 5P 6m 7M 9M", "", "mMaj9b6"],
  ["1P 3m 5P 7m 11P", "", "m7add11 m7add4"],
  ["1P 3m 5P 9M", "", "madd9"],
  ["1P 3m 5d 6M 7M", "", "o7M7"],
  ["1P 3m 5d 7M", "", "oM7"],
  ["1P 3m 6m 7M", "", "mb6M7"],
  ["1P 3m 6m 7m", "", "m7#5"],
  ["1P 3m 6m 7m 9M", "", "m9#5"],
  ["1P 3m 5A 7m 9M 11P", "", "m11A"],
  ["1P 3m 6m 9m", "", "mb6b9"],
  ["1P 2M 3m 5d 7m", "", "m9b5"],
  ["1P 4P 5A 7M", "", "M7#5sus4"],
  ["1P 4P 5A 7M 9M", "", "M9#5sus4"],
  ["1P 4P 5A 7m", "", "7#5sus4"],
  ["1P 4P 5P 7M", "", "M7sus4"],
  ["1P 4P 5P 7M 9M", "", "M9sus4"],
  ["1P 4P 5P 7m 9M", "", "9sus4 9sus"],
  ["1P 4P 5P 7m 9M 13M", "", "13sus4 13sus"],
  ["1P 4P 5P 7m 9m 13m", "", "7sus4b9b13 7b9b13sus4"],
  ["1P 4P 7m 10m", "", "4 quartal"],
  ["1P 5P 7m 9m 11P", "", "11b9"]
], u6 = i6;
({
  ...Yn
});
var Ia = [], Qs = {};
function oA() {
  return Ia.slice();
}
function o6(e, t, n) {
  const r = c6(e), s = {
    ...At(e),
    name: n || "",
    quality: r,
    intervals: e,
    aliases: t
  };
  Ia.push(s), s.name && (Qs[s.name] = s), Qs[s.setNum] = s, Qs[s.chroma] = s, s.aliases.forEach((i) => a6(s, i));
}
function a6(e, t) {
  Qs[t] = e;
}
function c6(e) {
  const t = (n) => e.indexOf(n) !== -1;
  return t("5A") ? "Augmented" : t("3M") ? "Major" : t("5d") ? "Diminished" : t("3m") ? "Minor" : "Unknown";
}
u6.forEach(
  ([e, t, n]) => o6(e.split(" "), n.split(" "), t)
);
Ia.sort((e, t) => e.setNum - t.setNum);
var l6 = (e) => {
  const t = e.reduce((n, r) => {
    const s = Ie(r).chroma;
    return s !== void 0 && (n[s] = n[s] || Ie(r).name), n;
  }, {});
  return (n) => t[n];
};
function h6(e, t = {}) {
  const n = e.map((s) => Ie(s).pc).filter((s) => s);
  return Ie.length === 0 ? [] : b6(n, 1, t).filter((s) => s.weight).sort((s, i) => i.weight - s.weight).map((s) => s.name);
}
var Ii = {
  // 3m 000100000000
  // 3M 000010000000
  anyThirds: 384,
  // 5P 000000010000
  perfectFifth: 16,
  // 5d 000000100000
  // 5A 000000001000
  nonPerfectFifths: 40,
  anySeventh: 3
}, Zi = (e) => (t) => !!(t & e), f6 = Zi(Ii.anyThirds), p6 = Zi(Ii.perfectFifth), d6 = Zi(Ii.anySeventh), m6 = Zi(Ii.nonPerfectFifths);
function g6(e) {
  const t = parseInt(e.chroma, 2);
  return f6(t) && p6(t) && d6(t);
}
function y6(e) {
  const t = parseInt(e, 2);
  return m6(t) ? e : (t | 16).toString(2);
}
function b6(e, t, n) {
  const r = e[0], s = Ie(r).chroma, i = l6(e), u = Na(e, !1), o = [];
  return u.forEach((a, c) => {
    const l = n.assumePerfectFifth && y6(a);
    oA().filter((d) => n.assumePerfectFifth && g6(d) ? d.chroma === l : d.chroma === a).forEach((d) => {
      const g = d.aliases[0], M = i(c);
      c !== s ? o.push({
        weight: 0.5 * t,
        name: `${M}${g}/${r}`
      }) : o.push({ weight: 1 * t, name: `${M}${g}` });
    });
  }), o;
}
function Ls(e) {
  return e !== null && typeof e == "object" && "name" in e && typeof e.name == "string";
}
var aA = [0, 2, 4, 5, 7, 9, 11], cA = ({ step: e, alt: t }) => (aA[e] + t + 120) % 12, Za = ({ step: e, alt: t, oct: n, dir: r = 1 }) => r * (aA[e] + t + 12 * (n === void 0 ? -100 : n)), lA = (e) => {
  const t = Za(e);
  return e.oct !== void 0 && t >= -12 && t <= 115 ? t + 12 : null;
};
function Gi(e) {
  return e !== null && typeof e == "object" && "step" in e && typeof e.step == "number" && "alt" in e && typeof e.alt == "number";
}
var hA = [0, 2, 4, -1, 1, 3, 5], fA = hA.map(
  (e) => Math.floor(e * 7 / 12)
);
function Ri(e) {
  const { step: t, alt: n, oct: r, dir: s = 1 } = e, i = hA[t] + 7 * n;
  if (r === void 0)
    return [s * i];
  const u = r - fA[t] - 4 * n;
  return [s * i, s * u];
}
var M6 = [3, 0, 4, 1, 5, 2, 6];
function Xi(e) {
  const [t, n, r] = e, s = M6[A6(t)], i = Math.floor((t + 1) / 7);
  if (n === void 0)
    return { step: s, alt: i, dir: r };
  const u = n + 4 * i + fA[s];
  return { step: s, alt: i, oct: u, dir: r };
}
function A6(e) {
  const t = (e + 1) % 7;
  return t < 0 ? 7 + t : t;
}
var Ml = (e, t) => Array(Math.abs(t) + 1).join(e), ao = { empty: !0, name: "", acc: "" }, v6 = "([-+]?\\d+)(d{1,4}|m|M|P|A{1,4})", C6 = "(AA|A|P|M|m|d|dd)([-+]?\\d+)", P6 = new RegExp(
  "^" + v6 + "|" + C6 + "$"
);
function Ga(e) {
  const t = P6.exec(`${e}`);
  return t === null ? ["", ""] : t[1] ? [t[1], t[2]] : [t[4], t[3]];
}
var Al = {};
function Pt(e) {
  return typeof e == "string" ? Al[e] || (Al[e] = D6(e)) : Gi(e) ? Pt(x6(e)) : Ls(e) ? Pt(e.name) : ao;
}
var vl = [0, 2, 4, 5, 7, 9, 11], pA = "PMMPPMM";
function D6(e) {
  const t = Ga(e);
  if (t[0] === "")
    return ao;
  const n = +t[0], r = t[1], s = (Math.abs(n) - 1) % 7, i = pA[s];
  if (i === "M" && r === "P")
    return ao;
  const u = i === "M" ? "majorable" : "perfectable", o = "" + n + r, a = n < 0 ? -1 : 1, c = n === 8 || n === -8 ? n : a * (s + 1), l = F6(u, r), p = Math.floor((Math.abs(n) - 1) / 7), d = a * (vl[s] + l + 12 * p), g = (a * (vl[s] + l) % 12 + 12) % 12, M = Ri({ step: s, alt: l, oct: p, dir: a });
  return {
    empty: !1,
    name: o,
    num: n,
    q: r,
    step: s,
    alt: l,
    dir: a,
    type: u,
    simple: c,
    semitones: d,
    chroma: g,
    coord: M,
    oct: p
  };
}
function Ns(e, t) {
  const [n, r = 0] = e, s = n * 7 + r * 12 < 0, i = t || s ? [-n, -r, -1] : [n, r, 1];
  return Pt(Xi(i));
}
function F6(e, t) {
  return t === "M" && e === "majorable" || t === "P" && e === "perfectable" ? 0 : t === "m" && e === "majorable" ? -1 : /^A+$/.test(t) ? t.length : /^d+$/.test(t) ? -1 * (e === "perfectable" ? t.length : t.length + 1) : 0;
}
function x6(e) {
  const { step: t, alt: n, oct: r = 0, dir: s } = e;
  if (!s)
    return "";
  const i = t + 1 + 7 * r, u = i === 0 ? t + 1 : i, o = s < 0 ? "-" : "", a = pA[t] === "M" ? "majorable" : "perfectable";
  return o + u + E6(a, n);
}
function E6(e, t) {
  return t === 0 ? e === "majorable" ? "M" : "P" : t === -1 && e === "majorable" ? "m" : t > 0 ? Ml("A", t) : Ml("d", e === "perfectable" ? t : t + 1);
}
var Cl = (e, t) => Array(Math.abs(t) + 1).join(e), dA = { empty: !0, name: "", pc: "", acc: "" }, Pl = /* @__PURE__ */ new Map(), Ra = (e) => "CDEFGAB".charAt(e), Xa = (e) => e < 0 ? Cl("b", -e) : Cl("#", e), Wa = (e) => e[0] === "b" ? -e.length : e.length;
function mn(e) {
  const t = JSON.stringify(e), n = Pl.get(t);
  if (n)
    return n;
  const r = typeof e == "string" ? B6(e) : Gi(e) ? mn(_6(e)) : Ls(e) ? mn(e.name) : dA;
  return Pl.set(t, r), r;
}
var w6 = /^([a-gA-G]?)(#{1,}|b{1,}|x{1,}|)(-?\d*)\s*(.*)$/;
function Wi(e) {
  const t = w6.exec(e);
  return t ? [t[1].toUpperCase(), t[2].replace(/x/g, "##"), t[3], t[4]] : ["", "", "", ""];
}
function za(e) {
  return mn(Xi(e));
}
var S6 = (e, t) => (e % t + t) % t, Su = [0, 2, 4, 5, 7, 9, 11];
function B6(e) {
  const t = Wi(e);
  if (t[0] === "" || t[3] !== "")
    return dA;
  const n = t[0], r = t[1], s = t[2], i = (n.charCodeAt(0) + 3) % 7, u = Wa(r), o = s.length ? +s : void 0, a = Ri({ step: i, alt: u, oct: o }), c = n + r + s, l = n + r, p = (Su[i] + u + 120) % 12, d = o === void 0 ? S6(Su[i] + u, 12) - 12 * 99 : Su[i] + u + 12 * (o + 1), g = d >= 0 && d <= 127 ? d : null, M = o === void 0 ? null : Math.pow(2, (d - 69) / 12) * 440;
  return {
    empty: !1,
    acc: r,
    alt: u,
    chroma: p,
    coord: a,
    freq: M,
    height: d,
    letter: n,
    midi: g,
    name: c,
    oct: o,
    pc: l,
    step: i
  };
}
function _6(e) {
  const { step: t, alt: n, oct: r } = e, s = Ra(t);
  if (!s)
    return "";
  const i = s + Xa(n);
  return r || r === 0 ? i + r : i;
}
function _r(e, t) {
  const n = mn(e), r = Array.isArray(t) ? t : Pt(t).coord;
  if (n.empty || !r || r.length < 2)
    return "";
  const s = n.coord, i = s.length === 1 ? [s[0] + r[0]] : [s[0] + r[0], s[1] + r[1]];
  return za(i).name;
}
function zi(e, t) {
  const n = e.length;
  return (r) => {
    if (!t)
      return "";
    const s = r < 0 ? (n - -r % n) % n : r % n, i = Math.floor(r / n), u = _r(t, [0, i]);
    return _r(u, e[s]);
  };
}
function Oa(e, t) {
  const n = mn(e), r = mn(t);
  if (n.empty || r.empty)
    return "";
  const s = n.coord, i = r.coord, u = i[0] - s[0], o = s.length === 2 && i.length === 2 ? i[1] - s[1] : -Math.floor(u * 7 / 12), a = r.height === n.height && r.midi !== null && n.midi !== null && n.step > r.step;
  return Ns([u, o], a).name;
}
var mA = (e, t) => Array(Math.abs(t) + 1).join(e);
function Wr(e, t, n) {
  return function(...r) {
    return console.warn(`${e} is deprecated. Use ${t}.`), n.apply(this, r);
  };
}
var gA = Wr("isNamed", "isNamedPitch", Ls);
const yA = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accToAlt: Wa,
  altToAcc: Xa,
  chroma: cA,
  coordToInterval: Ns,
  coordToNote: za,
  coordinates: Ri,
  deprecate: Wr,
  distance: Oa,
  fillStr: mA,
  height: Za,
  interval: Pt,
  isNamed: gA,
  isNamedPitch: Ls,
  isPitch: Gi,
  midi: lA,
  note: mn,
  pitch: Xi,
  stepToLetter: Ra,
  tokenizeInterval: Ga,
  tokenizeNote: Wi,
  tonicIntervalsTransposer: zi,
  transpose: _r
}, Symbol.toStringTag, { value: "Module" }));
var k6 = [
  ["1P 3M 5P", "major", "M ^  maj"],
  ["1P 3M 5P 7M", "major seventh", "maj7 Δ ma7 M7 Maj7 ^7"],
  ["1P 3M 5P 7M 9M", "major ninth", "maj9 Δ9 ^9"],
  ["1P 3M 5P 7M 9M 13M", "major thirteenth", "maj13 Maj13 ^13"],
  ["1P 3M 5P 6M", "sixth", "6 add6 add13 M6"],
  ["1P 3M 5P 6M 9M", "sixth added ninth", "6add9 6/9 69 M69"],
  ["1P 3M 6m 7M", "major seventh flat sixth", "M7b6 ^7b6"],
  [
    "1P 3M 5P 7M 11A",
    "major seventh sharp eleventh",
    "maj#4 Δ#4 Δ#11 M7#11 ^7#11 maj7#11"
  ],
  ["1P 3m 5P", "minor", "m min -"],
  ["1P 3m 5P 7m", "minor seventh", "m7 min7 mi7 -7"],
  [
    "1P 3m 5P 7M",
    "minor/major seventh",
    "m/ma7 m/maj7 mM7 mMaj7 m/M7 -Δ7 mΔ -^7"
  ],
  ["1P 3m 5P 6M", "minor sixth", "m6 -6"],
  ["1P 3m 5P 7m 9M", "minor ninth", "m9 -9"],
  ["1P 3m 5P 7M 9M", "minor/major ninth", "mM9 mMaj9 -^9"],
  ["1P 3m 5P 7m 9M 11P", "minor eleventh", "m11 -11"],
  ["1P 3m 5P 7m 9M 13M", "minor thirteenth", "m13 -13"],
  ["1P 3m 5d", "diminished", "dim ° o"],
  ["1P 3m 5d 7d", "diminished seventh", "dim7 °7 o7"],
  ["1P 3m 5d 7m", "half-diminished", "m7b5 ø -7b5 h7 h"],
  ["1P 3M 5P 7m", "dominant seventh", "7 dom"],
  ["1P 3M 5P 7m 9M", "dominant ninth", "9"],
  ["1P 3M 5P 7m 9M 13M", "dominant thirteenth", "13"],
  ["1P 3M 5P 7m 11A", "lydian dominant seventh", "7#11 7#4"],
  ["1P 3M 5P 7m 9m", "dominant flat ninth", "7b9"],
  ["1P 3M 5P 7m 9A", "dominant sharp ninth", "7#9"],
  ["1P 3M 7m 9m", "altered", "alt7"],
  ["1P 4P 5P", "suspended fourth", "sus4 sus"],
  ["1P 2M 5P", "suspended second", "sus2"],
  ["1P 4P 5P 7m", "suspended fourth seventh", "7sus4 7sus"],
  ["1P 5P 7m 9M 11P", "eleventh", "11"],
  [
    "1P 4P 5P 7m 9m",
    "suspended fourth flat ninth",
    "b9sus phryg 7b9sus 7b9sus4"
  ],
  ["1P 5P", "fifth", "5"],
  ["1P 3M 5A", "augmented", "aug + +5 ^#5"],
  ["1P 3m 5A", "minor augmented", "m#5 -#5 m+"],
  ["1P 3M 5A 7M", "augmented seventh", "maj7#5 maj7+5 +maj7 ^7#5"],
  [
    "1P 3M 5P 7M 9M 11A",
    "major sharp eleventh (lydian)",
    "maj9#11 Δ9#11 ^9#11"
  ],
  ["1P 2M 4P 5P", "", "sus24 sus4add9"],
  ["1P 3M 5A 7M 9M", "", "maj9#5 Maj9#5"],
  ["1P 3M 5A 7m", "", "7#5 +7 7+ 7aug aug7"],
  ["1P 3M 5A 7m 9A", "", "7#5#9 7#9#5 7alt"],
  ["1P 3M 5A 7m 9M", "", "9#5 9+"],
  ["1P 3M 5A 7m 9M 11A", "", "9#5#11"],
  ["1P 3M 5A 7m 9m", "", "7#5b9 7b9#5"],
  ["1P 3M 5A 7m 9m 11A", "", "7#5b9#11"],
  ["1P 3M 5A 9A", "", "+add#9"],
  ["1P 3M 5A 9M", "", "M#5add9 +add9"],
  ["1P 3M 5P 6M 11A", "", "M6#11 M6b5 6#11 6b5"],
  ["1P 3M 5P 6M 7M 9M", "", "M7add13"],
  ["1P 3M 5P 6M 9M 11A", "", "69#11"],
  ["1P 3m 5P 6M 9M", "", "m69 -69"],
  ["1P 3M 5P 6m 7m", "", "7b6"],
  ["1P 3M 5P 7M 9A 11A", "", "maj7#9#11"],
  ["1P 3M 5P 7M 9M 11A 13M", "", "M13#11 maj13#11 M13+4 M13#4"],
  ["1P 3M 5P 7M 9m", "", "M7b9"],
  ["1P 3M 5P 7m 11A 13m", "", "7#11b13 7b5b13"],
  ["1P 3M 5P 7m 13M", "", "7add6 67 7add13"],
  ["1P 3M 5P 7m 9A 11A", "", "7#9#11 7b5#9 7#9b5"],
  ["1P 3M 5P 7m 9A 11A 13M", "", "13#9#11"],
  ["1P 3M 5P 7m 9A 11A 13m", "", "7#9#11b13"],
  ["1P 3M 5P 7m 9A 13M", "", "13#9"],
  ["1P 3M 5P 7m 9A 13m", "", "7#9b13"],
  ["1P 3M 5P 7m 9M 11A", "", "9#11 9+4 9#4"],
  ["1P 3M 5P 7m 9M 11A 13M", "", "13#11 13+4 13#4"],
  ["1P 3M 5P 7m 9M 11A 13m", "", "9#11b13 9b5b13"],
  ["1P 3M 5P 7m 9m 11A", "", "7b9#11 7b5b9 7b9b5"],
  ["1P 3M 5P 7m 9m 11A 13M", "", "13b9#11"],
  ["1P 3M 5P 7m 9m 11A 13m", "", "7b9b13#11 7b9#11b13 7b5b9b13"],
  ["1P 3M 5P 7m 9m 13M", "", "13b9"],
  ["1P 3M 5P 7m 9m 13m", "", "7b9b13"],
  ["1P 3M 5P 7m 9m 9A", "", "7b9#9"],
  ["1P 3M 5P 9M", "", "Madd9 2 add9 add2"],
  ["1P 3M 5P 9m", "", "Maddb9"],
  ["1P 3M 5d", "", "Mb5"],
  ["1P 3M 5d 6M 7m 9M", "", "13b5"],
  ["1P 3M 5d 7M", "", "M7b5"],
  ["1P 3M 5d 7M 9M", "", "M9b5"],
  ["1P 3M 5d 7m", "", "7b5"],
  ["1P 3M 5d 7m 9M", "", "9b5"],
  ["1P 3M 7m", "", "7no5"],
  ["1P 3M 7m 13m", "", "7b13"],
  ["1P 3M 7m 9M", "", "9no5"],
  ["1P 3M 7m 9M 13M", "", "13no5"],
  ["1P 3M 7m 9M 13m", "", "9b13"],
  ["1P 3m 4P 5P", "", "madd4"],
  ["1P 3m 5P 6m 7M", "", "mMaj7b6"],
  ["1P 3m 5P 6m 7M 9M", "", "mMaj9b6"],
  ["1P 3m 5P 7m 11P", "", "m7add11 m7add4"],
  ["1P 3m 5P 9M", "", "madd9"],
  ["1P 3m 5d 6M 7M", "", "o7M7"],
  ["1P 3m 5d 7M", "", "oM7"],
  ["1P 3m 6m 7M", "", "mb6M7"],
  ["1P 3m 6m 7m", "", "m7#5"],
  ["1P 3m 6m 7m 9M", "", "m9#5"],
  ["1P 3m 5A 7m 9M 11P", "", "m11A"],
  ["1P 3m 6m 9m", "", "mb6b9"],
  ["1P 2M 3m 5d 7m", "", "m9b5"],
  ["1P 4P 5A 7M", "", "M7#5sus4"],
  ["1P 4P 5A 7M 9M", "", "M9#5sus4"],
  ["1P 4P 5A 7m", "", "7#5sus4"],
  ["1P 4P 5P 7M", "", "M7sus4"],
  ["1P 4P 5P 7M 9M", "", "M9sus4"],
  ["1P 4P 5P 7m 9M", "", "9sus4 9sus"],
  ["1P 4P 5P 7m 9M 13M", "", "13sus4 13sus"],
  ["1P 4P 5P 7m 9m 13m", "", "7sus4b9b13 7b9b13sus4"],
  ["1P 4P 7m 10m", "", "4 quartal"],
  ["1P 5P 7m 9m 11P", "", "11b9"]
], V6 = k6, T6 = {
  ...Yn,
  name: "",
  quality: "Unknown",
  intervals: [],
  aliases: []
}, zr = [], ur = {};
function ja(e) {
  return ur[e] || T6;
}
var L6 = Wr("ChordType.chordType", "ChordType.get", ja);
function N6() {
  return zr.map((e) => e.name).filter((e) => e);
}
function I6() {
  return zr.map((e) => e.aliases[0]).filter((e) => e);
}
function Z6() {
  return Object.keys(ur);
}
function Oi() {
  return zr.slice();
}
var G6 = Wr("ChordType.entries", "ChordType.all", Oi);
function R6() {
  zr = [], ur = {};
}
function bA(e, t, n) {
  const r = W6(e), s = {
    ...At(e),
    name: n || "",
    quality: r,
    intervals: e,
    aliases: t
  };
  zr.push(s), s.name && (ur[s.name] = s), ur[s.setNum] = s, ur[s.chroma] = s, s.aliases.forEach((i) => X6(s, i));
}
function X6(e, t) {
  ur[t] = e;
}
function W6(e) {
  const t = (n) => e.indexOf(n) !== -1;
  return t("5A") ? "Augmented" : t("3M") ? "Major" : t("5d") ? "Diminished" : t("3m") ? "Minor" : "Unknown";
}
V6.forEach(
  ([e, t, n]) => bA(e.split(" "), n.split(" "), t)
);
zr.sort((e, t) => e.setNum - t.setNum);
var MA = {
  names: N6,
  symbols: I6,
  get: ja,
  all: Oi,
  add: bA,
  removeAll: R6,
  keys: Z6,
  entries: G6,
  chordType: L6
}, z6 = [
  // Basic scales
  ["1P 2M 3M 5P 6M", "major pentatonic", "pentatonic"],
  ["1P 2M 3M 4P 5P 6M 7M", "major", "ionian"],
  ["1P 2M 3m 4P 5P 6m 7m", "minor", "aeolian"],
  // Jazz common scales
  ["1P 2M 3m 3M 5P 6M", "major blues"],
  ["1P 3m 4P 5d 5P 7m", "minor blues", "blues"],
  ["1P 2M 3m 4P 5P 6M 7M", "melodic minor"],
  ["1P 2M 3m 4P 5P 6m 7M", "harmonic minor"],
  ["1P 2M 3M 4P 5P 6M 7m 7M", "bebop"],
  ["1P 2M 3m 4P 5d 6m 6M 7M", "diminished", "whole-half diminished"],
  // Modes
  ["1P 2M 3m 4P 5P 6M 7m", "dorian"],
  ["1P 2M 3M 4A 5P 6M 7M", "lydian"],
  ["1P 2M 3M 4P 5P 6M 7m", "mixolydian", "dominant"],
  ["1P 2m 3m 4P 5P 6m 7m", "phrygian"],
  ["1P 2m 3m 4P 5d 6m 7m", "locrian"],
  // 5-note scales
  ["1P 3M 4P 5P 7M", "ionian pentatonic"],
  ["1P 3M 4P 5P 7m", "mixolydian pentatonic", "indian"],
  ["1P 2M 4P 5P 6M", "ritusen"],
  ["1P 2M 4P 5P 7m", "egyptian"],
  ["1P 3M 4P 5d 7m", "neopolitan major pentatonic"],
  ["1P 3m 4P 5P 6m", "vietnamese 1"],
  ["1P 2m 3m 5P 6m", "pelog"],
  ["1P 2m 4P 5P 6m", "kumoijoshi"],
  ["1P 2M 3m 5P 6m", "hirajoshi"],
  ["1P 2m 4P 5d 7m", "iwato"],
  ["1P 2m 4P 5P 7m", "in-sen"],
  ["1P 3M 4A 5P 7M", "lydian pentatonic", "chinese"],
  ["1P 3m 4P 6m 7m", "malkos raga"],
  ["1P 3m 4P 5d 7m", "locrian pentatonic", "minor seven flat five pentatonic"],
  ["1P 3m 4P 5P 7m", "minor pentatonic", "vietnamese 2"],
  ["1P 3m 4P 5P 6M", "minor six pentatonic"],
  ["1P 2M 3m 5P 6M", "flat three pentatonic", "kumoi"],
  ["1P 2M 3M 5P 6m", "flat six pentatonic"],
  ["1P 2m 3M 5P 6M", "scriabin"],
  ["1P 3M 5d 6m 7m", "whole tone pentatonic"],
  ["1P 3M 4A 5A 7M", "lydian #5P pentatonic"],
  ["1P 3M 4A 5P 7m", "lydian dominant pentatonic"],
  ["1P 3m 4P 5P 7M", "minor #7M pentatonic"],
  ["1P 3m 4d 5d 7m", "super locrian pentatonic"],
  // 6-note scales
  ["1P 2M 3m 4P 5P 7M", "minor hexatonic"],
  ["1P 2A 3M 5P 5A 7M", "augmented"],
  ["1P 2M 4P 5P 6M 7m", "piongio"],
  ["1P 2m 3M 4A 6M 7m", "prometheus neopolitan"],
  ["1P 2M 3M 4A 6M 7m", "prometheus"],
  ["1P 2m 3M 5d 6m 7m", "mystery #1"],
  ["1P 2m 3M 4P 5A 6M", "six tone symmetric"],
  ["1P 2M 3M 4A 5A 6A", "whole tone", "messiaen's mode #1"],
  ["1P 2m 4P 4A 5P 7M", "messiaen's mode #5"],
  // 7-note scales
  ["1P 2M 3M 4P 5d 6m 7m", "locrian major", "arabian"],
  ["1P 2m 3M 4A 5P 6m 7M", "double harmonic lydian"],
  [
    "1P 2m 2A 3M 4A 6m 7m",
    "altered",
    "super locrian",
    "diminished whole tone",
    "pomeroy"
  ],
  ["1P 2M 3m 4P 5d 6m 7m", "locrian #2", "half-diminished", "aeolian b5"],
  [
    "1P 2M 3M 4P 5P 6m 7m",
    "mixolydian b6",
    "melodic minor fifth mode",
    "hindu"
  ],
  ["1P 2M 3M 4A 5P 6M 7m", "lydian dominant", "lydian b7", "overtone"],
  ["1P 2M 3M 4A 5A 6M 7M", "lydian augmented"],
  [
    "1P 2m 3m 4P 5P 6M 7m",
    "dorian b2",
    "phrygian #6",
    "melodic minor second mode"
  ],
  [
    "1P 2m 3m 4d 5d 6m 7d",
    "ultralocrian",
    "superlocrian bb7",
    "superlocrian diminished"
  ],
  ["1P 2m 3m 4P 5d 6M 7m", "locrian 6", "locrian natural 6", "locrian sharp 6"],
  ["1P 2A 3M 4P 5P 5A 7M", "augmented heptatonic"],
  // Source https://en.wikipedia.org/wiki/Ukrainian_Dorian_scale
  [
    "1P 2M 3m 4A 5P 6M 7m",
    "dorian #4",
    "ukrainian dorian",
    "romanian minor",
    "altered dorian"
  ],
  ["1P 2M 3m 4A 5P 6M 7M", "lydian diminished"],
  ["1P 2M 3M 4A 5A 7m 7M", "leading whole tone"],
  ["1P 2M 3M 4A 5P 6m 7m", "lydian minor"],
  ["1P 2m 3M 4P 5P 6m 7m", "phrygian dominant", "spanish", "phrygian major"],
  ["1P 2m 3m 4P 5P 6m 7M", "balinese"],
  ["1P 2m 3m 4P 5P 6M 7M", "neopolitan major"],
  ["1P 2M 3M 4P 5P 6m 7M", "harmonic major"],
  ["1P 2m 3M 4P 5P 6m 7M", "double harmonic major", "gypsy"],
  ["1P 2M 3m 4A 5P 6m 7M", "hungarian minor"],
  ["1P 2A 3M 4A 5P 6M 7m", "hungarian major"],
  ["1P 2m 3M 4P 5d 6M 7m", "oriental"],
  ["1P 2m 3m 3M 4A 5P 7m", "flamenco"],
  ["1P 2m 3m 4A 5P 6m 7M", "todi raga"],
  ["1P 2m 3M 4P 5d 6m 7M", "persian"],
  ["1P 2m 3M 5d 6m 7m 7M", "enigmatic"],
  [
    "1P 2M 3M 4P 5A 6M 7M",
    "major augmented",
    "major #5",
    "ionian augmented",
    "ionian #5"
  ],
  ["1P 2A 3M 4A 5P 6M 7M", "lydian #9"],
  // 8-note scales
  ["1P 2m 2M 4P 4A 5P 6m 7M", "messiaen's mode #4"],
  ["1P 2m 3M 4P 4A 5P 6m 7M", "purvi raga"],
  ["1P 2m 3m 3M 4P 5P 6m 7m", "spanish heptatonic"],
  ["1P 2M 3m 3M 4P 5P 6M 7m", "bebop minor"],
  ["1P 2M 3M 4P 5P 5A 6M 7M", "bebop major"],
  ["1P 2m 3m 4P 5d 5P 6m 7m", "bebop locrian"],
  ["1P 2M 3m 4P 5P 6m 7m 7M", "minor bebop"],
  ["1P 2M 3M 4P 5d 5P 6M 7M", "ichikosucho"],
  ["1P 2M 3m 4P 5P 6m 6M 7M", "minor six diminished"],
  [
    "1P 2m 3m 3M 4A 5P 6M 7m",
    "half-whole diminished",
    "dominant diminished",
    "messiaen's mode #2"
  ],
  ["1P 3m 3M 4P 5P 6M 7m 7M", "kafi raga"],
  ["1P 2M 3M 4P 4A 5A 6A 7M", "messiaen's mode #6"],
  // 9-note scales
  ["1P 2M 3m 3M 4P 5d 5P 6M 7m", "composite blues"],
  ["1P 2M 3m 3M 4A 5P 6m 7m 7M", "messiaen's mode #3"],
  // 10-note scales
  ["1P 2m 2M 3m 4P 4A 5P 6m 6M 7M", "messiaen's mode #7"],
  // 12-note scales
  ["1P 2m 2M 3m 3M 4P 5d 5P 6m 6M 7m 7M", "chromatic"]
], O6 = z6, j6 = {
  ...Yn,
  intervals: [],
  aliases: []
}, ji = [], or = {};
function AA() {
  return ji.map((e) => e.name);
}
function Ki(e) {
  return or[e] || j6;
}
var K6 = Ki;
function Or() {
  return ji.slice();
}
var H6 = Or;
function Y6() {
  return Object.keys(or);
}
function q6() {
  ji = [], or = {};
}
function vA(e, t, n = []) {
  const r = { ...At(e), name: t, intervals: e, aliases: n };
  return ji.push(r), or[r.name] = r, or[r.setNum] = r, or[r.chroma] = r, r.aliases.forEach((s) => U6(r, s)), r;
}
function U6(e, t) {
  or[t] = e;
}
O6.forEach(
  ([e, t, ...n]) => vA(e.split(" "), t, n)
);
var CA = {
  names: AA,
  get: Ki,
  all: Or,
  add: vA,
  removeAll: q6,
  keys: Y6,
  // deprecated
  entries: H6,
  scaleType: K6
}, co = {
  empty: !0,
  name: "",
  symbol: "",
  root: "",
  rootDegree: 0,
  type: "",
  tonic: null,
  setNum: NaN,
  quality: "Unknown",
  chroma: "",
  normalized: "",
  aliases: [],
  notes: [],
  intervals: []
};
function Ka(e) {
  const [t, n, r, s] = Wi(e);
  return t === "" ? ["", e] : t === "A" && s === "ug" ? ["", "aug"] : [t + n, r + s];
}
function pr(e) {
  if (e === "")
    return co;
  if (Array.isArray(e) && e.length === 2)
    return ei(e[1], e[0]);
  {
    const [t, n] = Ka(e), r = ei(n, t);
    return r.empty ? ei(e) : r;
  }
}
function ei(e, t, n) {
  const r = ja(e), s = mn(t || ""), i = mn(n || "");
  if (r.empty || t && s.empty || n && i.empty)
    return co;
  const u = Oa(s.pc, i.pc), o = r.intervals.indexOf(u) + 1;
  if (!i.empty && !o)
    return co;
  const a = Array.from(r.intervals);
  for (let d = 1; d < o; d++) {
    const g = a[0][0], M = a[0][1], v = parseInt(g, 10) + 7;
    a.push(`${v}${M}`), a.shift();
  }
  const c = s.empty ? [] : a.map((d) => _r(s, d));
  e = r.aliases.indexOf(e) !== -1 ? e : r.aliases[0];
  const l = `${s.empty ? "" : s.pc}${e}${i.empty || o <= 1 ? "" : "/" + i.pc}`, p = `${t ? s.pc + " " : ""}${r.name}${o > 1 && n ? " over " + i.pc : ""}`;
  return {
    ...r,
    name: p,
    symbol: l,
    type: r.name,
    root: i.name,
    intervals: a,
    rootDegree: o,
    tonic: s.name,
    notes: c
  };
}
var $6 = Wr("Chord.chord", "Chord.get", pr);
function J6(e, t) {
  const [n, r] = Ka(e);
  return n ? _r(n, t) + r : e;
}
function Q6(e) {
  const t = pr(e), n = Ni(t.chroma);
  return Or().filter((r) => n(r.chroma)).map((r) => r.name);
}
function e8(e) {
  const t = pr(e), n = Ni(t.chroma);
  return Oi().filter((r) => n(r.chroma)).map((r) => t.tonic + r.aliases[0]);
}
function t8(e) {
  const t = pr(e), n = Li(t.chroma);
  return Oi().filter((r) => n(r.chroma)).map((r) => t.tonic + r.aliases[0]);
}
function n8(e) {
  const { intervals: t, tonic: n } = pr(e), r = zi(t, n);
  return (s) => s ? r(s > 0 ? s - 1 : s) : "";
}
function r8(e) {
  const { intervals: t, tonic: n } = pr(e);
  return zi(t, n);
}
var s8 = {
  getChord: ei,
  get: pr,
  detect: h6,
  chordScales: Q6,
  extended: e8,
  reduced: t8,
  tokenize: Ka,
  transpose: J6,
  degrees: n8,
  steps: r8,
  chord: $6
}, i8 = [
  [
    0.125,
    "dl",
    ["large", "duplex longa", "maxima", "octuple", "octuple whole"]
  ],
  [0.25, "l", ["long", "longa"]],
  [0.5, "d", ["double whole", "double", "breve"]],
  [1, "w", ["whole", "semibreve"]],
  [2, "h", ["half", "minim"]],
  [4, "q", ["quarter", "crotchet"]],
  [8, "e", ["eighth", "quaver"]],
  [16, "s", ["sixteenth", "semiquaver"]],
  [32, "t", ["thirty-second", "demisemiquaver"]],
  [64, "sf", ["sixty-fourth", "hemidemisemiquaver"]],
  [128, "h", ["hundred twenty-eighth"]],
  [256, "th", ["two hundred fifty-sixth"]]
], u8 = i8, Hi = [];
u8.forEach(
  ([e, t, n]) => d8(e, t, n)
);
var o8 = {
  empty: !0,
  name: "",
  value: 0,
  fraction: [0, 0],
  shorthand: "",
  dots: "",
  names: []
};
function a8() {
  return Hi.reduce((e, t) => (t.names.forEach((n) => e.push(n)), e), []);
}
function c8() {
  return Hi.map((e) => e.shorthand);
}
var l8 = /^([^.]+)(\.*)$/;
function Ha(e) {
  const [t, n, r] = l8.exec(e) || [], s = Hi.find(
    (o) => o.shorthand === n || o.names.includes(n)
  );
  if (!s)
    return o8;
  const i = m8(s.fraction, r.length), u = i[0] / i[1];
  return { ...s, name: e, dots: r, value: u, fraction: i };
}
var h8 = (e) => Ha(e).value, f8 = (e) => Ha(e).fraction, p8 = { names: a8, shorthands: c8, get: Ha, value: h8, fraction: f8 };
function d8(e, t, n) {
  Hi.push({
    empty: !1,
    dots: "",
    name: "",
    value: 1 / e,
    fraction: e < 1 ? [1 / e, 1] : [1, e],
    shorthand: t,
    names: n
  });
}
function m8(e, t) {
  const n = Math.pow(2, t);
  let r = e[0] * n, s = e[1] * n;
  const i = r;
  for (let u = 0; u < t; u++)
    r += i / Math.pow(2, u + 1);
  for (; r % 2 === 0 && s % 2 === 0; )
    r /= 2, s /= 2;
  return [r, s];
}
function g8() {
  return "1P 2M 3M 4P 5P 6m 7m".split(" ");
}
var PA = Pt, y8 = (e) => Pt(e).name, b8 = (e) => Pt(e).semitones, M8 = (e) => Pt(e).q, A8 = (e) => Pt(e).num;
function v8(e) {
  const t = Pt(e);
  return t.empty ? "" : t.simple + t.q;
}
function C8(e) {
  const t = Pt(e);
  if (t.empty)
    return "";
  const n = (7 - t.step) % 7, r = t.type === "perfectable" ? -t.alt : -(t.alt + 1);
  return Pt({ step: n, alt: r, oct: t.oct, dir: t.dir }).name;
}
var P8 = [1, 2, 2, 3, 3, 4, 5, 5, 6, 6, 7, 7], D8 = "P m M m M P d P m M m M".split(" ");
function F8(e) {
  const t = e < 0 ? -1 : 1, n = Math.abs(e), r = n % 12, s = Math.floor(n / 12);
  return t * (P8[r] + 7 * s) + D8[r];
}
var x8 = Vi, DA = FA((e, t) => [e[0] + t[0], e[1] + t[1]]), E8 = (e) => (t) => DA(e, t), w8 = FA((e, t) => [e[0] - t[0], e[1] - t[1]]);
function S8(e, t) {
  const n = PA(e);
  if (n.empty)
    return "";
  const [r, s, i] = n.coord;
  return Ns([r + t, s, i]).name;
}
var cr = {
  names: g8,
  get: PA,
  name: y8,
  num: A8,
  semitones: b8,
  quality: M8,
  fromSemitones: F8,
  distance: x8,
  invert: C8,
  simplify: v8,
  add: DA,
  addTo: E8,
  substract: w8,
  transposeFifths: S8
};
function FA(e) {
  return (t, n) => {
    const r = Pt(t).coord, s = Pt(n).coord;
    if (r && s) {
      const i = e(r, s);
      return Ns(i).name;
    }
  };
}
function xA(e) {
  return +e >= 0 && +e <= 127;
}
function EA(e) {
  if (xA(e))
    return +e;
  const t = Ie(e);
  return t.empty ? null : t.midi;
}
function B8(e, t = 440) {
  return Math.pow(2, (e - 69) / 12) * t;
}
var _8 = Math.log(2), k8 = Math.log(440);
function Ya(e) {
  const t = 12 * (Math.log(e) - k8) / _8 + 69;
  return Math.round(t * 100) / 100;
}
var V8 = "C C# D D# E F F# G G# A A# B".split(" "), T8 = "C Db D Eb E F Gb G Ab A Bb B".split(" ");
function Qn(e, t = {}) {
  if (isNaN(e) || e === -1 / 0 || e === 1 / 0) return "";
  e = Math.round(e);
  const r = (t.sharps === !0 ? V8 : T8)[e % 12];
  if (t.pitchClass)
    return r;
  const s = Math.floor(e / 12) - 1;
  return r + s;
}
function qa(e) {
  return e % 12;
}
function L8(e) {
  return e.split("").reduce((t, n, r) => (r < 12 && n === "1" && t.push(r), t), []);
}
function N8(e) {
  return e.map(qa).sort((t, n) => t - n).filter((t, n, r) => n === 0 || t !== r[n - 1]);
}
function Ua(e) {
  return Array.isArray(e) ? N8(e) : L8(e);
}
function I8(e) {
  const t = Ua(e);
  return (n) => {
    const r = qa(n);
    for (let s = 0; s < 12; s++) {
      if (t.includes(r + s)) return n + s;
      if (t.includes(r - s)) return n - s;
    }
  };
}
function wA(e, t) {
  const n = Ua(e), r = n.length;
  return (s) => {
    const i = s < 0 ? (r - -s % r) % r : s % r, u = Math.floor(s / r);
    return n[i] + u * 12 + t;
  };
}
function Z8(e, t) {
  const n = wA(e, t);
  return (r) => {
    if (r !== 0)
      return n(r > 0 ? r - 1 : r);
  };
}
var G8 = {
  chroma: qa,
  freqToMidi: Ya,
  isMidi: xA,
  midiToFreq: B8,
  midiToNoteName: Qn,
  pcsetNearest: I8,
  pcset: Ua,
  pcsetDegrees: Z8,
  pcsetSteps: wA,
  toMidi: EA
}, R8 = ["C", "D", "E", "F", "G", "A", "B"], SA = (e) => e.name, BA = (e) => e.map(Ie).filter((t) => !t.empty);
function X8(e) {
  return e === void 0 ? R8.slice() : Array.isArray(e) ? BA(e).map(SA) : [];
}
var an = Ie, W8 = (e) => an(e).name, z8 = (e) => an(e).pc, O8 = (e) => an(e).acc, j8 = (e) => an(e).oct, K8 = (e) => an(e).midi, H8 = (e) => an(e).freq, Y8 = (e) => an(e).chroma;
function _A(e) {
  return Qn(e);
}
function q8(e) {
  return Qn(Ya(e));
}
function U8(e) {
  return Qn(Ya(e), { sharps: !0 });
}
function $8(e) {
  return Qn(e, { sharps: !0 });
}
var J8 = Vi, un = on, Q8 = on, kA = (e) => (t) => un(t, e), eB = kA, VA = (e) => (t) => un(e, t), tB = VA;
function di(e, t) {
  return un(e, [t, 0]);
}
var nB = di;
function rB(e, t) {
  return un(e, [0, t]);
}
var $a = (e, t) => e.height - t.height, sB = (e, t) => t.height - e.height;
function TA(e, t) {
  return t = t || $a, BA(e).sort(t).map(SA);
}
function LA(e) {
  return TA(e, $a).filter(
    (t, n, r) => n === 0 || t !== r[n - 1]
  );
}
var iB = (e) => {
  const t = an(e);
  return t.empty ? "" : Qn(t.midi || t.chroma, {
    sharps: t.alt > 0,
    pitchClass: t.midi === null
  });
};
function NA(e, t) {
  const n = an(e);
  if (n.empty)
    return "";
  const r = an(
    t || Qn(n.midi || n.chroma, {
      sharps: n.alt < 0,
      pitchClass: !0
    })
  );
  if (r.empty || r.chroma !== n.chroma)
    return "";
  if (n.oct === void 0)
    return r.pc;
  const s = n.chroma - n.alt, i = r.chroma - r.alt, u = s > 11 || i < 0 ? -1 : s < 0 || i > 11 ? 1 : 0, o = n.oct + u;
  return r.pc + o;
}
var Zt = {
  names: X8,
  get: an,
  name: W8,
  pitchClass: z8,
  accidentals: O8,
  octave: j8,
  midi: K8,
  ascending: $a,
  descending: sB,
  distance: J8,
  sortedNames: TA,
  sortedUniqNames: LA,
  fromMidi: _A,
  fromMidiSharps: $8,
  freq: H8,
  fromFreq: q8,
  fromFreqSharps: U8,
  chroma: Y8,
  transpose: un,
  tr: Q8,
  transposeBy: kA,
  trBy: eB,
  transposeFrom: VA,
  trFrom: tB,
  transposeFifths: di,
  transposeOctaves: rB,
  trFifths: nB,
  simplify: iB,
  enharmonic: NA
}, IA = { empty: !0, name: "", chordType: "" }, Dl = {};
function qn(e) {
  return typeof e == "string" ? Dl[e] || (Dl[e] = fB(e)) : typeof e == "number" ? qn(Yi[e] || "") : Ba(e) ? aB(e) : Sa(e) ? qn(e.name) : IA;
}
var uB = qn;
function oB(e = !0) {
  return (e ? Yi : hB).slice();
}
function aB(e) {
  return qn(ki(e.alt) + Yi[e.step]);
}
var cB = /^(#{1,}|b{1,}|x{1,}|)(IV|I{1,3}|VI{0,2}|iv|i{1,3}|vi{0,2})([^IViv]*)$/;
function lB(e) {
  return cB.exec(e) || ["", "", "", ""];
}
var ZA = "I II III IV V VI VII", Yi = ZA.split(" "), hB = ZA.toLowerCase().split(" ");
function fB(e) {
  const [t, n, r, s] = lB(e);
  if (!r)
    return IA;
  const i = r.toUpperCase(), u = Yi.indexOf(i), o = _a(n), a = 1;
  return {
    empty: !1,
    name: t,
    roman: r,
    interval: dn({ step: u, alt: o, dir: a }).name,
    acc: n,
    chordType: s,
    alt: o,
    step: u,
    major: r === i,
    oct: 0,
    dir: a
  };
}
var pB = {
  names: oB,
  get: qn,
  // deprecated
  romanNumeral: uB
}, Mt = Object.freeze([]), GA = {
  type: "major",
  tonic: "",
  alteration: 0,
  keySignature: ""
}, ti = {
  tonic: "",
  grades: Mt,
  intervals: Mt,
  scale: Mt,
  triads: Mt,
  chords: Mt,
  chordsHarmonicFunction: Mt,
  chordScales: Mt,
  secondaryDominants: Mt,
  secondaryDominantSupertonics: Mt,
  substituteDominantsMinorRelative: Mt,
  substituteDominants: Mt,
  substituteDominantSupertonics: Mt,
  secondaryDominantsMinorRelative: Mt
}, dB = {
  ...GA,
  ...ti,
  type: "major",
  minorRelative: "",
  scale: Mt,
  substituteDominants: Mt,
  secondaryDominantSupertonics: Mt,
  substituteDominantsMinorRelative: Mt
}, mB = {
  ...GA,
  type: "minor",
  relativeMajor: "",
  natural: ti,
  harmonic: ti,
  melodic: ti
}, Bu = (e, t, n = "") => t.map((r, s) => `${e[s]}${n}${r}`);
function qi(e, t, n, r, s) {
  return (i) => {
    const u = e.map((g) => qn(g).interval || ""), o = u.map((g) => un(i, g)), a = Bu(o, n), c = o.map((g) => un(g, "5P")).map(
      (g) => (
        // A secondary dominant is a V chord which:
        // 1. is not diatonic to the key,
        // 2. it must have a diatonic root.
        o.includes(g) && !a.includes(g + "7") ? g + "7" : ""
      )
    ), l = Fl(
      c,
      t
    ), p = c.map((g) => {
      if (!g) return "";
      const M = g.slice(0, -1);
      return un(M, "5d") + "7";
    }), d = Fl(
      p,
      t
    );
    return {
      tonic: i,
      grades: e,
      intervals: u,
      scale: o,
      triads: Bu(o, t),
      chords: a,
      chordsHarmonicFunction: r.slice(),
      chordScales: Bu(o, s, " "),
      secondaryDominants: c,
      secondaryDominantSupertonics: l,
      substituteDominants: p,
      substituteDominantSupertonics: d,
      // @deprecated use secondaryDominantsSupertonic
      secondaryDominantsMinorRelative: l,
      // @deprecated use secondaryDominantsSupertonic
      substituteDominantsMinorRelative: d
    };
  };
}
var Fl = (e, t) => e.map((n, r) => {
  if (!n) return "";
  const s = n.slice(0, -1), i = un(s, "5P");
  return t[r].endsWith("m") ? i + "m7" : i + "m7b5";
}), RA = (e, t) => {
  const n = Ie(e), r = Ie(t);
  return n.empty || r.empty ? 0 : r.coord[0] - n.coord[0];
}, gB = qi(
  "I II III IV V VI VII".split(" "),
  " m m   m dim".split(" "),
  "maj7 m7 m7 maj7 7 m7 m7b5".split(" "),
  "T SD T SD D T D".split(" "),
  "major,dorian,phrygian,lydian,mixolydian,minor,locrian".split(",")
), yB = qi(
  "I II bIII IV V bVI bVII".split(" "),
  "m dim  m m  ".split(" "),
  "m7 m7b5 maj7 m7 m7 maj7 7".split(" "),
  "T SD T SD D SD SD".split(" "),
  "minor,locrian,major,dorian,phrygian,lydian,mixolydian".split(",")
), bB = qi(
  "I II bIII IV V bVI VII".split(" "),
  "m dim aug m   dim".split(" "),
  "mMaj7 m7b5 +maj7 m7 7 maj7 o7".split(" "),
  "T SD T SD D SD D".split(" "),
  "harmonic minor,locrian 6,major augmented,lydian diminished,phrygian dominant,lydian #9,ultralocrian".split(
    ","
  )
), MB = qi(
  "I II bIII IV V VI VII".split(" "),
  "m m aug   dim dim".split(" "),
  "m6 m7 +maj7 7 7 m7b5 m7b5".split(" "),
  "T SD T SD D  ".split(" "),
  "melodic minor,dorian b2,lydian augmented,lydian dominant,mixolydian b6,locrian #2,altered".split(
    ","
  )
);
function AB(e) {
  const t = Ie(e).pc;
  if (!t) return dB;
  const n = gB(t), r = RA("C", t);
  return {
    ...n,
    type: "major",
    minorRelative: un(t, "-3m"),
    alteration: r,
    keySignature: ki(r)
  };
}
function vB(e) {
  const t = Ie(e).pc;
  if (!t) return mB;
  const n = RA("C", t) - 3;
  return {
    type: "minor",
    tonic: t,
    relativeMajor: un(t, "3m"),
    alteration: n,
    keySignature: ki(n),
    natural: yB(t),
    harmonic: bB(t),
    melodic: MB(t)
  };
}
function CB(e) {
  return typeof e == "number" ? di("C", e) : typeof e == "string" && /^b+|#+$/.test(e) ? di("C", _a(e)) : null;
}
var PB = { majorKey: AB, majorTonicFromKeySignature: CB, minorKey: vB }, DB = dn;
function FB(e) {
  const t = dn(e);
  return t.empty ? "" : t.simple + t.q;
}
function xB(e, t) {
  const n = DB(e);
  if (n.empty) return "";
  const [r, s, i] = n.coord;
  return UM([r + t, s, i]).name;
}
var Ja = [
  [0, 2773, 0, "ionian", "", "Maj7", "major"],
  [1, 2902, 2, "dorian", "m", "m7"],
  [2, 3418, 4, "phrygian", "m", "m7"],
  [3, 2741, -1, "lydian", "", "Maj7"],
  [4, 2774, 1, "mixolydian", "", "7"],
  [5, 2906, 3, "aeolian", "m", "m7", "minor"],
  [6, 3434, 5, "locrian", "dim", "m7b5"]
], xl = {
  ...Yn,
  name: "",
  alt: 0,
  modeNum: NaN,
  triad: "",
  seventh: "",
  aliases: []
}, Qa = Ja.map(BB), lo = {};
Qa.forEach((e) => {
  lo[e.name] = e, e.aliases.forEach((t) => {
    lo[t] = e;
  });
});
function lr(e) {
  return typeof e == "string" ? lo[e.toLowerCase()] || xl : e && e.name ? lr(e.name) : xl;
}
var EB = lr;
function XA() {
  return Qa.slice();
}
var wB = XA;
function SB() {
  return Qa.map((e) => e.name);
}
function BB(e) {
  const [t, n, r, s, i, u, o] = e, a = o ? [o] : [], c = Number(n).toString(2);
  return {
    empty: !1,
    intervals: Ki(s).intervals,
    modeNum: t,
    chroma: c,
    normalized: c,
    name: s,
    setNum: n,
    alt: r,
    triad: i,
    seventh: u,
    aliases: a
  };
}
function _B(e, t) {
  return lr(e).intervals.map((n) => on(t, n));
}
function WA(e) {
  return (t, n) => {
    const r = lr(t);
    if (r.empty) return [];
    const s = Xr(r.modeNum, e), i = r.intervals.map((u) => on(n, u));
    return s.map((u, o) => i[o] + u);
  };
}
var kB = WA(Ja.map((e) => e[4])), VB = WA(Ja.map((e) => e[5]));
function zA(e, t) {
  const n = lr(t), r = lr(e);
  return n.empty || r.empty ? "" : FB(xB("1P", r.alt - n.alt));
}
function TB(e, t, n) {
  return on(n, zA(e, t));
}
var LB = {
  get: lr,
  names: SB,
  all: XA,
  distance: zA,
  relativeTonic: TB,
  notes: _B,
  triads: kB,
  seventhChords: VB,
  // deprecated
  entries: wB,
  mode: EB
};
function NB(e) {
  const [t, n, r, s] = ka(e);
  return t === "" ? _u("", e) : t === "A" && s === "ug" ? _u("", "aug") : _u(t + n, r + s);
}
function _u(e, t) {
  const n = t.split("/");
  if (n.length === 1)
    return [e, n[0], ""];
  const [r, s, i, u] = ka(n[1]);
  return r !== "" && i === "" && u === "" ? [e, n[0], r + s] : [e, t, ""];
}
function IB(e, t) {
  return t.map(qn).map(
    (r) => on(e, dn(r)) + r.chordType
  );
}
function ZB(e, t) {
  return t.map((n) => {
    const [r, s] = NB(n), i = Vi(e, r);
    return qn(dn(i)).name + s;
  });
}
var GB = { fromRomanNumerals: IB, toRomanNumerals: ZB };
function OA(e) {
  const t = Va(
    e.map((n) => typeof n == "number" ? n : EA(n))
  );
  return !e.length || t.length !== e.length ? [] : t.reduce(
    (n, r) => {
      const s = n[n.length - 1];
      return n.concat(Ti(s, r).slice(1));
    },
    [t[0]]
  );
}
function RB(e, t) {
  return OA(e).map((n) => Qn(n, t));
}
var XB = { numeric: OA, chromatic: RB }, WB = {
  empty: !0,
  name: "",
  type: "",
  tonic: null,
  setNum: NaN,
  chroma: "",
  normalized: "",
  aliases: [],
  notes: [],
  intervals: []
};
function jA(e) {
  if (typeof e != "string")
    return ["", ""];
  const t = e.indexOf(" "), n = Ie(e.substring(0, t));
  if (n.empty) {
    const s = Ie(e);
    return s.empty ? ["", e] : [s.name, ""];
  }
  const r = e.substring(n.name.length + 1).toLowerCase();
  return [n.name, r.length ? r : ""];
}
var zB = AA;
function gn(e) {
  const t = Array.isArray(e) ? e : jA(e), n = Ie(t[0]).name, r = Ki(t[1]);
  if (r.empty)
    return WB;
  const s = r.name, i = n ? r.intervals.map((o) => on(n, o)) : [], u = n ? n + " " + s : s;
  return { ...r, name: u, type: s, tonic: n, notes: i };
}
var OB = gn;
function jB(e, t = {}) {
  const n = sA(e), r = Ie(t.tonic ?? e[0] ?? ""), s = r.chroma;
  if (s === void 0)
    return [];
  const i = n.split("");
  i[s] = "1";
  const u = Xr(s, i).join(""), o = Or().find((c) => c.chroma === u), a = [];
  return o && a.push(r.name + " " + o.name), t.match === "exact" || KA(u).forEach((c) => {
    a.push(r.name + " " + c);
  }), a;
}
function KB(e) {
  const t = gn(e), n = Li(t.chroma);
  return oA().filter((r) => n(r.chroma)).map((r) => r.aliases[0]);
}
function KA(e) {
  const t = La(e) ? e : gn(e).chroma, n = Ni(t);
  return Or().filter((r) => n(r.chroma)).map((r) => r.name);
}
function HB(e) {
  const t = Li(gn(e).chroma);
  return Or().filter((n) => t(n.chroma)).map((n) => n.name);
}
function HA(e) {
  const t = e.map((s) => Ie(s).pc).filter((s) => s), n = t[0], r = LA(t);
  return Xr(r.indexOf(n), r);
}
function YB(e) {
  const t = gn(e);
  if (t.empty)
    return [];
  const n = t.tonic ? t.notes : t.intervals;
  return Na(t.chroma).map((r, s) => {
    const i = gn(r).name;
    return i ? [n[s], i] : ["", ""];
  }).filter((r) => r[0]);
}
function qB(e) {
  const t = Array.isArray(e) ? HA(e) : gn(e).notes, n = t.map((r) => Ie(r).chroma);
  return (r) => {
    const s = Ie(typeof r == "number" ? _A(r) : r), i = s.height;
    if (i === void 0) return;
    const u = i % 12, o = n.indexOf(u);
    if (o !== -1)
      return NA(s.name, t[o]);
  };
}
function UB(e) {
  const t = qB(e);
  return (n, r) => {
    const s = Ie(n).height, i = Ie(r).height;
    return s === void 0 || i === void 0 ? [] : Ti(s, i).map(t).filter((u) => u);
  };
}
function $B(e) {
  const { intervals: t, tonic: n } = gn(e), r = JM(t, n);
  return (s) => s ? r(s > 0 ? s - 1 : s) : "";
}
function JB(e) {
  const { intervals: t, tonic: n } = gn(e);
  return JM(t, n);
}
var mi = {
  degrees: $B,
  detect: jB,
  extended: KA,
  get: gn,
  modeNames: YB,
  names: zB,
  rangeOf: UB,
  reduced: HB,
  scaleChords: KB,
  scaleNotes: HA,
  steps: JB,
  tokenize: jA,
  // deprecated
  scale: OB
}, QB = {
  empty: !0,
  name: "",
  upper: void 0,
  lower: void 0,
  type: void 0,
  additive: []
}, e4 = ["4/4", "3/4", "2/4", "2/2", "12/8", "9/8", "6/8", "3/8"];
function t4() {
  return e4.slice();
}
var n4 = /^(\d*\d(?:\+\d)*)\/(\d+)$/, El = /* @__PURE__ */ new Map();
function r4(e) {
  const t = JSON.stringify(e), n = El.get(t);
  if (n)
    return n;
  const r = u4(ec(e));
  return El.set(t, r), r;
}
function ec(e) {
  if (typeof e == "string") {
    const [i, u, o] = n4.exec(e) || [];
    return ec([u, o]);
  }
  const [t, n] = e, r = +n;
  if (typeof t == "number")
    return [t, r];
  const s = t.split("+").map((i) => +i);
  return s.length === 1 ? [s[0], r] : [s, r];
}
var s4 = { names: t4, parse: ec, get: r4 }, i4 = (e) => Math.log(e) / Math.log(2) % 1 === 0;
function u4([e, t]) {
  const n = Array.isArray(e) ? e.reduce((o, a) => o + a, 0) : e, r = t;
  if (n === 0 || r === 0)
    return QB;
  const s = Array.isArray(e) ? `${e.join("+")}/${t}` : `${e}/${t}`, i = Array.isArray(e) ? e : [], u = r === 4 || r === 2 ? "simple" : r === 8 && n % 3 === 0 ? "compound" : i4(r) ? "irregular" : "irrational";
  return {
    empty: !1,
    name: s,
    type: u,
    upper: n,
    lower: r,
    additive: i
  };
}
var o4 = yA, a4 = uA, c4 = MA, l4 = CA;
const h4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AbcNotation: _S,
  Array: GS,
  Chord: s8,
  ChordDictionary: c4,
  ChordType: MA,
  Collection: zS,
  Core: yA,
  DurationValue: p8,
  Interval: cr,
  Key: PB,
  Midi: G8,
  Mode: LB,
  Note: Zt,
  PcSet: a4,
  Pcset: uA,
  Progression: GB,
  Range: XB,
  RomanNumeral: pB,
  Scale: mi,
  ScaleDictionary: l4,
  ScaleType: CA,
  TimeSignature: s4,
  Tonal: o4,
  accToAlt: Wa,
  altToAcc: Xa,
  chroma: cA,
  coordToInterval: Ns,
  coordToNote: za,
  coordinates: Ri,
  deprecate: Wr,
  distance: Oa,
  fillStr: mA,
  height: Za,
  interval: Pt,
  isNamed: gA,
  isNamedPitch: Ls,
  isPitch: Gi,
  midi: lA,
  note: mn,
  pitch: Xi,
  stepToLetter: Ra,
  tokenizeInterval: Ga,
  tokenizeNote: Wi,
  tonicIntervalsTransposer: zi,
  transpose: _r
}, Symbol.toStringTag, { value: "Module" })), f4 = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"], p4 = ["c", "db", "d", "eb", "e", "f", "gb", "g", "ab", "a", "bb", "b"], d4 = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"], m4 = { b: -1, "#": 1 }, g4 = (e) => {
  const [t, ...n] = e.split("");
  return p4.indexOf(t.toLowerCase()) + n.reduce((r, s) => r + m4[s], 0);
};
function y4(e) {
  const t = (e || "").match(/^([A-G][b#]*)([^/]*)[/]?([A-G][b#]*)?$/);
  return t ? t.slice(1) : [];
}
const ho = (e) => e % 12, YA = (e) => {
  let t = Number(e);
  return isNaN(t) ? cr.semitones(e) : t;
}, fo = (e, t) => {
  if (typeof e == "number")
    return e;
  if (typeof e == "string")
    return qt(e, t);
}, b4 = (e, t = !1) => {
  const n = Math.floor(e / 12) - 1;
  return (t ? d4 : f4)[e % 12] + n;
};
function M4(e, t, n = 1) {
  e = e.map((s) => typeof s == "string" ? qt(s) : s);
  const r = Math.floor(t / e.length) * n * 12;
  return t = lt(t, e.length), e[t] + r;
}
function qA(e, t, n) {
  let r = 0, s = 1 / 0;
  return t.forEach((i, u) => {
    const o = Math.abs(i - e);
    (!n && o < s || n && o <= s) && (r = u, s = o);
  }), r;
}
let ku = {};
function A4(e, t, n, r) {
  const [s, i] = mi.tokenize(t), u = fo(s), o = ho(u);
  if (!ku[i]) {
    const { intervals: d } = mi.get(`C ${i}`);
    ku[i] = d.map(YA);
  }
  const a = ku[i];
  if (!a)
    return null;
  let c = u;
  if (n) {
    n = fo(n, 3);
    const d = ho(n), g = lt(d - o, 12), M = qA(g, a, r);
    e = e + M, c = n - g;
  }
  const l = Math.floor(e / a.length) * 12;
  return e = lt(e, a.length), a[e] + c + l;
}
let wl = {
  below: (e) => e.slice(-1)[0],
  duck: (e) => e.slice(-1)[0],
  above: (e) => e[0],
  root: (e) => e[0],
  oldabove: (e) => e[0],
  oldroot: (e) => e[0]
}, v4 = {
  below: 1,
  duck: 1,
  above: -1,
  root: -1,
  oldabove: 1,
  oldroot: 1
};
function C4({ chord: e, dictionary: t, offset: n = 0, n: r, mode: s = "below", anchor: i = "c5", octaves: u = 1 }) {
  const [o, a] = y4(e), c = g4(o);
  i = fo(i?.note || i, 4);
  const l = ho(i), p = t[a].map(
    (k) => (typeof k == "string" ? k.split(" ") : k).map(YA)
  ), d = v4[s];
  let g, M, v = p.map((k, T) => {
    const j = wl[s](k), Z = lt((l - j - c) * d, 12);
    return (g === void 0 || Z < g) && (g = Z, M = T), Z * d;
  });
  (s === "root" || s === "oldroot") && (M = 0);
  const P = Math.ceil(n / p.length) * 12, V = lt(M + n, p.length), _ = p[V], N = wl[s](_), E = i - v[V] + P, x = _.map((k) => E - N + k);
  let B = x.map((k) => b4(k));
  return s === "duck" && (B = B.filter((k, T) => x[T] !== i)), r !== void 0 ? [M4(B, r, u)] : B;
}
const P4 = (e) => (e <= 0 ? -1 : 1) + e * 7 + "P";
function tc(e) {
  e = e.replaceAll(":", " ");
  const t = mi.get(e), { tonic: n, empty: r } = t;
  if (r && Un(e) || r && !n)
    throw new Error(
      `Scale name ${e} is incomplete. Make sure to use ":" instead of spaces, example: .scale("C:major")`
    );
  if (r)
    throw new Error(`Invalid scale name "${e}"`);
  return t;
}
function D4(e, t) {
  e = Math.ceil(e);
  let { intervals: n, tonic: r } = tc(t);
  r = r || "C";
  const { pc: s, oct: i = 3 } = Zt.get(r), u = Math.floor(e / n.length), o = lt(e, n.length), a = cr.add(n[o], P4(u));
  return Zt.transpose(s + i, a);
}
function Sl(e, t, n) {
  let { notes: r } = tc(e);
  if (r = r.map((p) => Zt.get(p).pc), t = Number(t), isNaN(t))
    throw new Error(`scale offset "${t}" not a number`);
  const { pc: s, oct: i = 3 } = Zt.get(n), u = r.indexOf(s);
  if (u === -1)
    throw new Error(`note "${n}" is not in scale "${e}"`);
  let o = u, a = i, c = s;
  const l = Math.sign(t);
  for (; Math.abs(o - u) < Math.abs(t); ) {
    o += l;
    const p = lt(o, r.length);
    l < 0 && c[0] === "C" && (a += l), c = r[p], l > 0 && c[0] === "C" && (a += l);
  }
  return c + a;
}
const { transpose: e_, trans: t_ } = L(["transpose", "trans"], function(t, n) {
  return n.withHap((r) => {
    const s = r.value.note ?? r.value;
    if (typeof s == "number") {
      let a;
      typeof t == "number" ? a = t : typeof t == "string" && (a = cr.semitones(t) || 0);
      const c = s + a;
      return typeof r.value == "object" ? r.withValue(() => ({ ...r.value, note: c })) : r.withValue(() => c);
    }
    if (typeof s != "string" || !Un(s))
      return ct(`[tonal] transpose: not a note "${s}"`, "warning"), r;
    const i = isNaN(Number(t)) ? String(t) : cr.fromSemitones(t);
    let u = Zt.get(s);
    if (u.oct == null) {
      u.oct = 3;
      let a = Zt.get(Zt.transpose(u, i));
      u.oct = a.oct == 3 ? void 0 : 3;
    }
    const o = Zt.transpose(u, i);
    return typeof r.value == "object" ? r.withValue(() => ({ ...r.value, note: o })) : r.withValue(() => o);
  });
}), { scaleTranspose: n_, scaleTrans: r_, strans: s_ } = L(
  ["scaleTranspose", "scaleTrans", "strans"],
  function(e, t) {
    return t.withHap((n) => {
      if (!n.context.scale)
        throw new Error("can only use scaleTranspose after .scale");
      if (typeof n.value == "object")
        return n.withValue(() => ({
          ...n.value,
          note: Sl(n.context.scale, Number(e), n.value.note)
        }));
      if (typeof n.value != "string")
        throw new Error("can only use scaleTranspose with notes");
      return n.withValue(() => Sl(n.context.scale, Number(e), n.value));
    });
  }
);
function F4(e) {
  let t = Number(e), n = 0;
  if (isNaN(t)) {
    e = String(e);
    const r = /^(-?\d+)([#bsf]*)$/.exec(e);
    if (!r)
      throw new Error(`invalid scale step "${e}", expected number or integer with optional # b suffixes`);
    t = Number(r[1]);
    const s = r[2] || "";
    n = bo(s);
  }
  return [t, n];
}
let Vu = {};
function x4(e, t, n = !0) {
  let r = typeof t == "string" ? qt(t) : t;
  if (Vu[e] === void 0) {
    const { intervals: p, tonic: d } = tc(e), { pc: g } = Zt.get(d), v = p.concat("8P").map((V) => Zt.transpose(g + "0", V)), P = v.map(qt);
    Vu[e] = [P, v];
  }
  const [s, i] = Vu[e], u = s[0], o = Math.floor((r - u) / 12), a = s.map((p) => p + 12 * o), c = qA(r, a, n), l = i[c];
  return Zt.transpose(l, cr.fromSemitones(12 * o));
}
const i_ = L(
  "scale",
  function(e, t) {
    return Array.isArray(e) && (e = e.flat().join(" ")), t.withHaps((n) => (n = n.map((r) => {
      let s = r.value;
      const i = typeof s == "object";
      s = i ? s : { n: s };
      const { note: u, n: o, value: a, ...c } = s, l = u ?? o ?? a;
      if (l === void 0)
        return ct(
          `[tonal] Invalid value format for 'scale'. Value must contain n, note, or value but received keys [${Object.keys(s).join(", ")}]`,
          "error"
        ), r;
      let p;
      if (Un(l))
        p = x4(e, l), r.value = { ...c, note: p };
      else
        try {
          const [d, g] = F4(l);
          c.anchor ? p = A4(d, e, c.anchor) : p = D4(d, e), g != 0 && (p = Zt.transpose(p, cr.fromSemitones(g)));
        } catch (d) {
          kr(d, "tonal");
          return;
        }
      return r.value = i ? { ...c, note: p } : p, r.setContext({ ...r.context, scale: e });
    }), hr(n)));
  },
  !0,
  !0
  // preserve step count
);
var Tu = {}, ns = {}, rs = {}, Bl;
function UA() {
  if (Bl) return rs;
  Bl = 1, rs.__esModule = !0, rs.getBestVoicing = void 0;
  function e(t) {
    var n = t.chord, r = t.range, s = t.finder, i = t.picker, u = t.lastVoicing, o = s(n, r);
    return o.length ? i(o, u) : [];
  }
  return rs.getBestVoicing = e, rs;
}
var ss = {};
const $A = /* @__PURE__ */ LE(h4);
var is = {}, _l;
function JA() {
  if (_l) return is;
  _l = 1, is.__esModule = !0, is.tokenizeChord = void 0;
  function e(t) {
    var n = (t || "").match(/^([A-G][b#]*)([^\/]*)[\/]?([A-G][b#]*)?$/);
    return n ? n.slice(1) : [];
  }
  return is.tokenizeChord = e, is;
}
var kl;
function E4() {
  if (kl) return ss;
  kl = 1, ss.__esModule = !0, ss.voicingsInRange = void 0;
  var e = $A, t = QA(), n = JA();
  function r(s, i, u) {
    i === void 0 && (i = t.lefthand), u === void 0 && (u = ["D3", "A4"]);
    var o = (0, n.tokenizeChord)(s), a = o[0], c = o[1];
    if (!i[c])
      return [];
    var l = i[c].map(function(d) {
      return d.split(" ");
    }), p = e.Range.chromatic(u);
    return l.reduce(function(d, g) {
      var M = g.map(function(_) {
        return e.Interval.substract(_, g[0]);
      }), v = e.Note.transpose(a, g[0]), P = p.filter(function(_) {
        return e.Note.chroma(_) === e.Note.chroma(v);
      }).filter(function(_) {
        return e.Note.midi(e.Note.transpose(_, M[M.length - 1])) <= e.Note.midi(u[1]);
      }).map(function(_) {
        return e.Note.enharmonic(_, v);
      }), V = P.map(function(_) {
        return M.map(function(N) {
          return e.Note.transpose(_, N);
        });
      });
      return d.concat(V);
    }, []);
  }
  return ss.voicingsInRange = r, ss;
}
var Vl;
function QA() {
  return Vl || (Vl = 1, function(e) {
    var t = ns.__assign || function() {
      return t = Object.assign || function(o) {
        for (var a, c = 1, l = arguments.length; c < l; c++) {
          a = arguments[c];
          for (var p in a) Object.prototype.hasOwnProperty.call(a, p) && (o[p] = a[p]);
        }
        return o;
      }, t.apply(this, arguments);
    }, n = ns.__rest || function(o, a) {
      var c = {};
      for (var l in o) Object.prototype.hasOwnProperty.call(o, l) && a.indexOf(l) < 0 && (c[l] = o[l]);
      if (o != null && typeof Object.getOwnPropertySymbols == "function")
        for (var p = 0, l = Object.getOwnPropertySymbols(o); p < l.length; p++)
          a.indexOf(l[p]) < 0 && Object.prototype.propertyIsEnumerable.call(o, l[p]) && (c[l[p]] = o[l[p]]);
      return c;
    };
    e.__esModule = !0, e.dictionaryVoicing = e.dictionaryVoicingFinder = e.triads = e.guidetones = e.lefthand = void 0;
    var r = UA(), s = E4();
    e.lefthand = {
      m7: ["3m 5P 7m 9M", "7m 9M 10m 12P"],
      7: ["3M 6M 7m 9M", "7m 9M 10M 13M"],
      "^7": ["3M 5P 7M 9M", "7M 9M 10M 12P"],
      69: ["3M 5P 6A 9M"],
      m7b5: ["3m 5d 7m 8P", "7m 8P 10m 12d"],
      "7b9": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
      "7b13": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
      o7: ["1P 3m 5d 6M", "5d 6M 8P 10m"],
      "7#11": ["7m 9M 11A 13A"],
      "7#9": ["3M 7m 9A"],
      mM7: ["3m 5P 7M 9M", "7M 9M 10m 12P"],
      m6: ["3m 5P 6M 9M", "6M 9M 10m 12P"]
    }, e.guidetones = {
      m7: ["3m 7m", "7m 10m"],
      m9: ["3m 7m", "7m 10m"],
      7: ["3M 7m", "7m 10M"],
      "^7": ["3M 7M", "7M 10M"],
      "^9": ["3M 7M", "7M 10M"],
      69: ["3M 6M"],
      6: ["3M 6M", "6M 10M"],
      m7b5: ["3m 7m", "7m 10m"],
      "7b9": ["3M 7m", "7m 10M"],
      "7b13": ["3M 7m", "7m 10M"],
      o7: ["3m 6M", "6M 10m"],
      "7#11": ["3M 7m", "7m 10M"],
      "7#9": ["3M 7m", "7m 10M"],
      mM7: ["3m 7M", "7M 10m"],
      m6: ["3m 6M", "6M 10m"]
    }, e.triads = {
      M: ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
      m: ["1P 3m 5P", "3m 5P 8P", "5P 8P 10m"],
      o: ["1P 3m 5d", "3m 5d 8P", "5d 8P 10m"],
      aug: ["1P 3m 5A", "3m 5A 8P", "5A 8P 10m"]
    };
    var i = function(o) {
      return function(a, c) {
        return (0, s.voicingsInRange)(a, o, c);
      };
    };
    e.dictionaryVoicingFinder = i;
    var u = function(o) {
      var a = o.dictionary, c = o.range, l = n(o, ["dictionary", "range"]);
      return (0, r.getBestVoicing)(t(t({}, l), { range: c, finder: (0, e.dictionaryVoicingFinder)(a) }));
    };
    e.dictionaryVoicing = u;
  }(ns)), ns;
}
var us = {}, Tl;
function w4() {
  if (Tl) return us;
  Tl = 1, us.__esModule = !0, us.minTopNoteDiff = void 0;
  var e = $A;
  function t(n, r) {
    if (!r)
      return n[0];
    var s = function(i) {
      return Math.abs(e.Note.midi(r[r.length - 1]) - e.Note.midi(i[i.length - 1]));
    };
    return n.reduce(function(i, u) {
      return s(u) < s(i) ? u : i;
    }, n[0]);
  }
  return us.minTopNoteDiff = t, us;
}
var Ll;
function S4() {
  return Ll || (Ll = 1, function(e) {
    e.__esModule = !0;
    var t = QA(), n = w4(), r = UA(), s = JA();
    e.default = {
      tokenizeChord: s.tokenizeChord,
      getBestVoicing: r.getBestVoicing,
      dictionaryVoicing: t.dictionaryVoicing,
      dictionaryVoicingFinder: t.dictionaryVoicingFinder,
      lefthand: t.lefthand,
      guidetones: t.guidetones,
      triads: t.triads,
      minTopNoteDiff: n.minTopNoteDiff
    };
  }(Tu)), Tu;
}
var B4 = S4();
const Nl = /* @__PURE__ */ EM(B4), Fr = {
  2: ["1P 5P 8P 9M", "1P 5P 8P 9M 12P", "5P 8P 9M 12P"],
  5: ["1P 5P 8P 12P", "5P 8P 12P 15P"],
  6: ["1P 5P 6M 8P 10M", "1P 5P 8P 10M 13M", "3M 5P 8P 10M 13M", "5P 8P 10M 12P 13M"],
  7: [
    "1P 5P 7m 8P 10M",
    "1P 7m 8P 10M 12P",
    "3M 7m 8P 10M 12P",
    "3M 7m 8P 10M 14m",
    "3M 7m 10M 12P 15P",
    "7m 10M 12P 14m 15P",
    "7m 10M 12P 15P 17M"
  ],
  9: [
    "1P 5P 7m 9M 10M",
    "1P 7m 9M 10M 12P",
    "3M 7m 8P 9M 12P",
    "7m 9M 10M 14m 15P",
    "3M 7m 8P 12P 16M",
    "7m 10M 12P 15P 16M"
  ],
  11: ["1P 5P 7m 9M 11P", "5P 7m 8P 9M 11P", "7m 8P 9M 11P 12P", "7m 8P 11P 12P 16M"],
  13: ["1P 6M 7m 9M 10M", "1P 7m 9M 10M 13M", "3M 7m 8P 9M 13M", "7m 8P 9M 10M 13M", "7m 9M 10M 13M 15P"],
  69: ["1P 5P 6M 9M 10M", "1P 5P 9M 10M 13M", "3M 5P 8P 9M 13M", "5P 8P 9M 10M 13M"],
  add9: ["1P 5P 8P 9M 10M", "1P 5P 9M 10M 12P", "3M 8P 9M 10M 12P", "3M 8P 9M 12P 15P", "5P 8P 9M 12P 17M"],
  "+": [
    "1P 3M 6m 8P 10M",
    "1P 6m 8P 10M 13m",
    "3M 6m 8P 10M 13m",
    "3M 8P 10M 13m 15P",
    "6m 8P 10M 13m 15P",
    "6m 10M 13m 15P 17M"
  ],
  o: ["1P 5d 8P 10m 12d", "3m 8P 10m 12d 15P", "5d 8P 10m 12d 15P"],
  h: [
    "3m 5d 7m 8P 10m",
    "1P 5d 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 7m 8P 10m 14m",
    "5d 8P 10m 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  sus: ["1P 4P 5P 8P", "1P 4P 5P 8P 11P", "5P 8P 11P 12P", "5P 8P 11P 12P 15P"],
  "^": ["1P 5P 8P 10M", "1P 5P 8P 10M 12P", "3M 5P 8P 10M 12P", "3M 8P 10M 12P 15P", "5P 8P 10M 12P 15P"],
  "-": ["1P 3m 5P 8P 10m", "1P 5P 8P 10m 12P", "3m 5P 8P 10m 12P", "5P 8P 10m 12P 15P"],
  "^7": ["1P 5P 7M 10M 12P", "1P 10M 12P 14M", "3M 8P 10M 12P 14M", "5P 8P 10M 12P 14M", "5P 8P 10M 14M 17M"],
  "-7": [
    "1P 3m 5P 7m 10m",
    "1P 5P 7m 10m 12P",
    "3m 7m 8P 10m 12P",
    "3m 7m 8P 10m 14m",
    "5P 7m 8P 10m 14m",
    "7m 10m 12P 14m 15P",
    "5P 8P 10m 14m 17m",
    "7m 10m 12P 15P 17m"
  ],
  "7sus": ["1P 5P 7m 8P 11P", "5P 8P 11P 12P 14m", "7m 8P 11P 12P 14m", "7m 11P 12P 14m 18P"],
  h7: [
    "3m 5d 7m 8P 10m",
    "1P 5d 7m 10m 12d",
    "1P 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 7m 8P 10m 14m",
    "5d 8P 10m 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  o7: [
    "1P 6M 8P 10m 12d",
    "1P 6M 10m 12d 13M",
    "3m 8P 10m 12d 13M",
    "3m 8P 12d 13M 15P",
    "5d 10m 12d 13M 15P",
    "5d 10m 13M 15P 17m",
    "6M 12d 13M 15P 17m",
    "6M 12d 15P 17m 19d"
  ],
  "^9": [
    "1P 5P 7M 9M 10M",
    "1P 7M 9M 10M 12P",
    "3M 7M 8P 9M 12P",
    "3M 7M 8P 12P 16M",
    "5P 8P 10M 14M 16M",
    "7M 8P 10M 12P 16M"
  ],
  "^13": ["1P 6M 7M 9M 10M", "1P 7M 9M 10M 13M", "3M 7M 8P 9M 13M", "3M 7M 8P 13M 16M", "7M 8P 10M 13M 16M"],
  "^7#11": ["1P 5P 7M 10M 12d", "3M 7M 8P 10M 12d", "1P 7M 10M 12d 14M", "3M 7M 8P 12d 14M", "5P 8P 10M 12d 14M"],
  "^9#11": ["1P 3M 5d 7M 9M", "1P 7M 9M 10M 12d", "3M 7M 8P 9M 12d", "3M 8P 9M 12d 14M"],
  "^7#5": ["1P 6m 7M 10M 13m", "3M 7M 8P 10M 13m", "6m 7M 8P 10M 13m"],
  "-6": [
    "1P 3m 5P 6M 8P",
    "1P 5P 6M 8P 10m",
    "3m 5P 6M 8P 10m",
    "1P 5P 8P 10m 13M",
    "3m 5P 8P 10m 13M",
    "5P 8P 10m 12P 13M",
    "5P 8P 10m 13M 15P"
  ],
  "-69": [
    "1P 3m 5P 6M 9M",
    "3m 5P 6M 8P 9M",
    "3m 6M 9M 10m 12P",
    "1P 5P 9M 10m 13M",
    "3m 5P 8P 9M 13M",
    "5P 8P 9M 10m 13M",
    "5P 8P 10m 13M 16M"
  ],
  "-^7": ["1P 3m 5P 7M 10m", "1P 5P 7M 10m 12P", "3m 7M 8P 10m 12P", "5P 7M 8P 10m 14M", "5P 8P 10m 14M 17m"],
  "-^9": ["1P 3m 5P 7M 9M", "1P 7M 9M 10m 12P", "3m 7M 8P 9M 12P", "5P 8P 9M 10m 14M"],
  "-9": [
    "1P 3m 5P 7m 9M",
    "3m 5P 7m 8P 9M",
    "3m 7m 8P 9M 12P",
    "5P 8P 9M 10m 14m",
    "3m 7m 9M 12P 15P",
    "7m 10m 12P 15P 16M"
  ],
  "-add9": ["1P 2M 3m 5P 8P", "1P 3m 5P 9M", "3m 5P 8P 9M 12P", "5P 8P 9M 10m 12P"],
  "-11": [
    "1P 3m 7m 9M 11P",
    "3m 7m 8P 9M 11P",
    "1P 4P 7m 10m 12P",
    "5P 8P 11P 14m",
    "3m 7m 9M 11P 15P",
    "5P 8P 11P 14m 16M",
    "7m 10m 12P 15P 18P"
  ],
  "-7b5": [
    "3m 5d 7m 8P 10m",
    "1P 7m 10m 12d",
    "1P 5d 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 7m 8P 10m 14m",
    "5d 8P 10m 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  h9: ["1P 7m 9M 10m 12d", "3m 7m 8P 9M 12d", "5d 8P 9M 10m 14m", "7m 10m 12d 15P 16M"],
  "-b6": ["1P 5P 6m 8P 10m", "1P 5P 8P 10m 13m", "3m 5P 8P 10m 13m", "5P 8P 10m 13m", "5P 8P 10m 13m 15P"],
  "-#5": ["1P 6m 8P 10m 13m", "3m 6m 8P 10m 13m", "6m 8P 10m 13m 15P"],
  "7b9": ["1P 3M 7m 9m 10M", "3M 7m 8P 9m 10M", "3M 7m 8P 9m 14m", "7m 9m 10M 14m 15P"],
  "7#9": ["1P 3M 7m 10m", "3M 7m 8P 10m 14m", "7m 10m 10M 14m 15P"],
  "7#11": ["1P 3M 7m 10M 12d", "3M 7m 8P 10M 12d", "7m 10M 12d 14m 15P"],
  "7b5": ["1P 3M 7m 10M 12d", "3M 7m 8P 10M 12d", "7m 10M 12d 14m 15P"],
  "7#5": ["1P 3M 7m 10M 13m", "3M 7m 8P 10M 13m", "3M 7m 8P 13m 14m", "7m 10M 13m 14m 15P"],
  "9#11": ["1P 7m 9M 10M 12d", "3M 7m 8P 9M 12d", "7m 10M 12d 15P 16M"],
  "9b5": ["1P 7m 9M 10M 12d", "3M 7m 8P 9M 12d", "7m 10M 12d 15P 16M"],
  "9#5": ["1P 7m 9M 10M 13m", "3M 7m 9M 10M 13m", "3M 7m 9M 13m 14m", "7m 10M 13m 14m 16M", "7m 10M 13m 16M 17M"],
  "7b13": ["1P 3M 7m 10M 13m", "3M 7m 8P 10M 13m", "3M 7m 8P 13m 14m", "7m 10M 13m 14m 15P"],
  "7#9#5": ["1P 3M 7m 10m 13m", "3M 7m 10m 13m 15P", "7m 10M 13m 15P 17m"],
  "7#9b5": ["1P 3M 7m 10m 12d", "3M 7m 10m 12d 15P", "7m 10M 12d 15P 17m"],
  "7#9#11": ["1P 3M 7m 10m 12d", "3M 7m 10m 12d 15P", "7m 10M 12d 15P 17m"],
  "7b9#11": ["1P 7m 9m 10M 12d", "3M 7m 8P 9m 12d", "7m 8P 10M 12d 16m"],
  "7b9b5": ["1P 7m 9m 10M 12d", "3M 7m 8P 9m 12d", "7m 8P 10M 12d 16m"],
  "7b9#5": ["1P 7m 9m 10M 13m", "3M 7m 8P 9m 13m", "7m 9m 10M 13m 15P"],
  "7b9#9": ["1P 3M 7m 9m 10m", "3M 7m 8P 9m 10m", "7m 8P 10M 16m 17m"],
  "7b9b13": ["1P 7m 9m 10M 13m", "3M 7m 8P 9m 13m", "7m 9m 10M 13m 15P"],
  "7alt": [
    "3M 7m 8P 9m 12d",
    "1P 7m 10m 10M 13m",
    "3M 7m 8P 10m 13m",
    "3M 7m 9m 12d 15P",
    "3M 7m 10m 13m 15P",
    "7m 10M 12d 15P 17m",
    "7m 10M 13m 15P 17m"
  ],
  "13#11": ["1P 6M 7m 10M 12d", "3M 7m 9M 12d 13M", "7m 10M 12d 13M 16M"],
  "13b9": ["1P 3M 6M 7m 9m", "1P 6M 7m 9m 10M", "3M 7m 9m 10M 13M", "3M 7m 10M 13M 16m", "7m 10M 13M 16m 17M"],
  "13#9": ["1P 3M 6M 7m 10m", "3M 7m 8P 10m 13M", "7m 10M 13M 14m 17m"],
  "7b9sus": ["1P 5P 7m 9m 11P", "5P 7m 8P 9m 11P", "7m 8P 11P 14m 16m"],
  "7susadd3": ["1P 4P 5P 7m 10M", "5P 8P 10M 11P 14m", "7m 11P 12P 15P 17M"],
  "9sus": ["1P 5P 7m 9M 11P", "5P 7m 8P 9M 11P", "7m 8P 9M 11P 12P", "7m 8P 11P 12P 16M"],
  "13sus": ["1P 4P 6M 7m 9M", "1P 7m 9M 11P 13M", "5P 7m 9M 11P 13M", "7m 9M 11P 13M 15P"],
  "7b13sus": ["1P 5P 7m 11P 13m", "5P 7m 8P 11P 13m", "7m 11P 13m 14m 15P"]
}, ls = {
  2: ["1P 5P 6M 8P 9M", "1P 5P 8P 9M 12P", "5P 8P 9M 12P 13M", "5P 8P 9M 12P 15P"],
  5: ["1P 5P 8P 12P", "1P 5P 8P 9M 12P", "5P 8P 12P 15P", "5P 8P 12P 15P 16M"],
  6: ["1P 5P 6M 9M 10M", "1P 5P 9M 10M 13M", "3M 5P 9M 10M 13M", "5P 8P 9M 10M 13M", "3M 6M 9M 12P 15P"],
  7: [
    "1P 5P 7m 8P 10M",
    "1P 7m 8P 10M 12P",
    "3M 7m 8P 10M 12P",
    "3M 7m 8P 10M 14m",
    "3M 7m 10M 12P 15P",
    "7m 10M 12P 14m 15P",
    "7m 10M 12P 15P 17M",
    "7m 10M 14m 17M 19P"
  ],
  9: [
    "1P 6M 7m 9M 10M",
    "3M 7m 9M 10M 12P",
    "1P 7m 9M 10M 13M",
    "3M 7m 9M 10M 13M",
    "3M 7m 9M 12P 15P",
    "7m 10M 12P 13M 16M",
    "7m 10M 13M 16M 17M",
    "7m 10M 13M 16M 19P"
  ],
  11: [
    "1P 4P 6M 7m 9M",
    "1P 5P 7m 9M 11P",
    "4P 6M 7m 9M 11P",
    "5P 8P 9M 11P 14m",
    "7m 9M 11P 13M 15P",
    "7m 11P 12P 14m 18P"
  ],
  13: [
    "3M 7m 9M 10M 13M",
    "3M 7m 9M 13M 15P",
    "3M 7m 10M 13M 16M",
    "7m 10M 12P 13M 16M",
    "7m 10M 13M 16M 17M",
    "7m 10M 13M 16M 19P"
  ],
  69: ["1P 5P 6M 9M 10M", "1P 5P 9M 10M 13M", "3M 5P 9M 10M 13M", "5P 8P 9M 10M 13M", "3M 6M 9M 12P 15P"],
  add9: [
    "1P 5P 8P 9M 10M",
    "1P 5P 9M 10M 12P",
    "3M 8P 9M 10M 12P",
    "3M 8P 9M 12P 15P",
    "5P 8P 9M 10M 15P",
    "5P 8P 9M 12P 17M"
  ],
  "+": [
    "1P 6m 8P 9M 10M",
    "1P 6m 8P 10M 13m",
    "3M 8P 9M 10M 13m",
    "3M 8P 10M 13m 15P",
    "6m 10M 13m 15P 16M",
    "6m 10M 13m 15P 17M"
  ],
  o: [
    "1P 6M 8P 10m 12d",
    "1P 6M 10m 12d 13M",
    "3m 8P 10m 12d 13M",
    "3m 8P 12d 13M 15P",
    "5d 10m 12d 13M 15P",
    "5d 10m 13M 15P 17m",
    "6M 12d 13M 15P 17m",
    "6M 12d 15P 17m 19d"
  ],
  h: [
    "1P 5d 7m 10m 11P",
    "3m 5d 7m 8P 11P",
    "5d 7m 8P 10m 11P",
    "1P 7m 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 8P 10m 11P 14m",
    "7m 10m 11P 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  sus: [
    "1P 4P 5P 8P 9M",
    "1P 4P 5P 8P 11P",
    "1P 5P 8P 9M 11P",
    "5P 8P 9M 11P 12P",
    "5P 8P 11P 12P 13M",
    "5P 8P 11P 13M 15P"
  ],
  "^": [
    "1P 3M 5P 6M 9M",
    "1P 5P 8P 10M 12P",
    "3M 5P 9M 10M 12P",
    "1P 5P 8P 10M 13M",
    "3M 8P 10M 13M 15P",
    "5P 9M 10M 12P 15P"
  ],
  "-": [
    "1P 3m 5P 8P 10m",
    "1P 3m 5P 9M 11P",
    "3m 5P 8P 9M 11P",
    "5P 8P 9M 10m 11P",
    "1P 5P 9M 10m 12P",
    "3m 5P 8P 10m 12P",
    "5P 8P 10m 12P 15P"
  ],
  "^7": [
    "1P 6M 7M 9M 10M",
    "3M 7M 9M 10M 12P",
    "1P 7M 9M 10M 13M",
    "3M 7M 9M 10M 13M",
    "3M 7M 9M 12P 13M",
    "3M 7M 9M 13M 14M",
    "3M 7M 10M 13M 16M",
    "7M 10M 13M 14M 16M",
    "7M 10M 13M 16M 17M",
    "7M 10M 13M 16M 19P"
  ],
  "-7": [
    "1P 3m 5P 7m 9M",
    "1P 3m 5P 7m 10m",
    "1P 5P 7m 10m 11P",
    "3m 7m 8P 10m 11P",
    "1P 5P 7m 10m 12P",
    "3m 7m 9M 10m 12P",
    "3m 7m 8P 10m 14m",
    "5P 7m 9M 10m 14m",
    "7m 10m 11P 14m 15P",
    "7m 10m 12P 15P 16M",
    "5P 8P 11P 14m 17m",
    "7m 10m 12P 15P 17m"
  ],
  "7sus": [
    "1P 4P 6M 7m 9M",
    "1P 5P 7m 9M 11P",
    "4P 6M 7m 9M 11P",
    "5P 8P 9M 11P 14m",
    "7m 9M 11P 13M 15P",
    "7m 11P 12P 14m 18P"
  ],
  h7: [
    "1P 5d 7m 10m 11P",
    "3m 5d 7m 8P 11P",
    "5d 7m 8P 10m 11P",
    "1P 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 8P 10m 11P 14m",
    "7m 10m 11P 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  o7: [
    "1P 6M 8P 10m 12d",
    "1P 6M 10m 12d 13M",
    "3m 8P 10m 12d 13M",
    "3m 8P 12d 13M 15P",
    "5d 10m 12d 13M 15P",
    "5d 10m 13M 15P 17m",
    "6M 12d 13M 15P 17m",
    "6M 12d 15P 17m 19d"
  ],
  "^9": [
    "1P 6M 7M 9M 10M",
    "1P 7M 9M 10M 13M",
    "3M 7M 9M 10M 13M",
    "3M 7M 9M 12P 13M",
    "3M 7M 8P 9M 13M",
    "3M 7M 9M 13M 14M",
    "3M 7M 10M 13M 16M",
    "7M 10M 13M 14M 16M",
    "7M 10M 13M 16M 17M",
    "7M 10M 13M 16M 19P"
  ],
  "^13": [
    "1P 6M 7M 9M 10M",
    "1P 7M 9M 10M 13M",
    "3M 7M 9M 12P 13M",
    "3M 7M 9M 10M 13M",
    "3M 7M 8P 9M 13M",
    "3M 7M 9M 13M 14M",
    "3M 7M 10M 13M 16M",
    "7M 10M 13M 14M 16M",
    "7M 10M 13M 16M 17M",
    "7M 10M 13M 16M 19P"
  ],
  "^7#11": [
    "1P 3M 5d 7M 9M",
    "1P 7M 9M 10M 12d",
    "3M 7M 9M 10M 12d",
    "3M 7M 9M 12d 13M",
    "3M 7M 10M 12d 14M",
    "7M 10M 12d 13M 14M",
    "7M 10M 12d 13M 16M",
    "7M 10M 12d 14M 17M"
  ],
  "^9#11": [
    "1P 3M 5d 7M 9M",
    "1P 7M 9M 10M 12d",
    "3M 7M 9M 10M 12d",
    "3M 7M 9M 12d 13M",
    "3M 7M 9M 12d 14M",
    "7M 10M 12d 14M 16M",
    "7M 10M 12d 13M 16M"
  ],
  "^7#5": ["1P 6m 7M 10M 13m", "3M 7M 9M 10M 13m", "3M 7M 10M 13m 14M", "7M 10M 13m 14M 16M", "7M 10M 13m 14M 17M"],
  "-6": [
    "1P 3m 5P 6M 9M",
    "3m 5P 6M 8P 9M",
    "1P 5P 6M 10m 11P",
    "3m 5P 6M 8P 11P",
    "1P 5P 9M 10m 13M",
    "3m 5P 8P 9M 13M",
    "5P 8P 10m 11P 13M",
    "5P 8P 10m 13M 16M"
  ],
  "-69": [
    "1P 3m 5P 6M 9M",
    "3m 5P 6M 8P 9M",
    "3m 6M 9M 10m 12P",
    "1P 5P 9M 10m 13M",
    "3m 5P 8P 9M 13M",
    "5P 8P 9M 10m 13M",
    "5P 8P 10m 13M 16M"
  ],
  "-^7": [
    "1P 3m 5P 7M 9M",
    "1P 5P 7M 10m 11P",
    "3m 7M 9M 10m 11P",
    "3m 7M 9M 10m 12P",
    "3m 7M 9M 12P 14M",
    "7M 10m 11P 12P 14M",
    "7M 10m 12P 14M 16M"
  ],
  "-^9": [
    "1P 3m 5P 7M 9M",
    "1P 5P 7M 10m 11P",
    "3m 7M 9M 10m 11P",
    "3m 7M 9M 10m 12P",
    "3m 7M 9M 12P 14M",
    "7M 10m 11P 12P 14M",
    "7M 10m 12P 14M 16M"
  ],
  "-9": [
    "1P 3m 5P 7m 9M",
    "1P 3m 7m 9M 11P",
    "3m 7m 9M 10m 11P",
    "3m 7m 9M 10m 12P",
    "3m 7m 9M 10m 14m",
    "3m 7m 9M 12P 15P",
    "7m 10m 11P 14m 16M",
    "7m 10m 12P 16M 18P"
  ],
  "-add9": ["1P 2M 3m 5P 8P", "1P 3m 5P 9M", "3m 5P 8P 9M 12P", "5P 8P 9M 10m 12P"],
  "-11": [
    "3m 5P 7m 9M 11P",
    "7m 9M 10m 11P",
    "1P 4P 7m 10m 12P",
    "3m 7m 9M 11P 12P",
    "7m 9M 10m 11P 12P",
    "3m 7m 9M 11P 14m",
    "4P 10m 12P 14m",
    "5P 8P 11P 14m",
    "5P 8P 11P 14m 16M",
    "7m 10m 12P 16M 18P",
    "7m 10m 11P 16M 21m"
  ],
  "-7b5": [
    "1P 5d 7m 10m 11P",
    "3m 5d 7m 8P 11P",
    "5d 7m 8P 10m 11P",
    "1P 7m 10m 12d",
    "3m 7m 8P 10m 12d",
    "3m 7m 8P 12d 14m",
    "5d 8P 10m 11P 14m",
    "7m 10m 11P 12d 14m",
    "7m 10m 12d 14m 15P",
    "5d 8P 10m 14m 17m"
  ],
  h9: [
    "3m 5d 7m 9M 11P",
    "1P 7m 9M 10m 12d",
    "3m 7m 9M 12d 14m",
    "5d 8P 9M 10m 14m",
    "7m 10m 11P 12d 14m",
    "7m 10m 12d 14m 16M"
  ],
  "-b6": ["1P 3m 5P 6m 8P", "3m 5P 8P 11P 13m", "5P 8P 10m 11P 13m"],
  "-#5": ["1P 6m 8P 10m 13m", "3m 6m 8P 11P 13m", "6m 8P 10m 13m 15P"],
  "7b9": ["1P 3M 7m 9m 10M", "3M 7m 8P 9m 10M", "3M 7m 8P 9m 14m", "7m 9m 10M 14m 15P"],
  "7#9": ["1P 3M 7m 10m", "3M 7m 10m 10M 12P", "3M 7m 10m 12P 14m", "7m 10M 12P 14m 17m"],
  "7#11": ["1P 3M 7m 9M 12d", "3M 7m 9M 12d 13M", "7m 10M 12d 13M 16M"],
  "7b5": ["1P 3M 7m 9M 12d", "3M 7m 9M 12d 13M", "7m 10M 12d 13M 16M"],
  "7#5": ["1P 3M 7m 10M 13m", "3M 7m 8P 10M 13m", "3M 7m 8P 13m 14m", "7m 10M 13m 14m 15P", "7m 10M 13m 14m 17M"],
  "9#11": ["1P 7m 9M 10M 12d", "3M 7m 8P 9M 12d", "7m 10M 12d 15P 16M"],
  "9b5": ["1P 7m 9M 10M 12d", "3M 7m 8P 9M 12d", "7m 10M 12d 15P 16M"],
  "9#5": ["1P 7m 9M 10M 13m", "3M 7m 9M 10M 13m", "3M 7m 9M 13m 14m", "7m 10M 13m 14m 16M", "7m 10M 13m 16M 17M"],
  "7b13": ["1P 3M 7m 10M 13m", "3M 7m 8P 10M 13m", "3M 7m 8P 13m 14m", "7m 10M 13m 14m 15P", "7m 10M 13m 14m 17M"],
  "7#9#5": ["3M 7m 10m 10M 13m", "3M 7m 10m 13m 14m", "7m 10M 13m 14m 17m"],
  "7#9b5": ["3M 7m 10m 10M 12d", "3M 7m 10m 12d 14m", "7m 10M 12d 14m 17m"],
  "7#9#11": ["3M 7m 10m 10M 12d", "3M 7m 10m 12d 14m", "7m 10M 12d 14m 17m"],
  "7b9#11": ["3M 7m 9m 10M 12d", "3M 7m 9m 12d 14m", "7m 8P 10M 12d 16m", "7m 10M 12d 14m 16m"],
  "7b9b5": ["3M 7m 9m 10M 12d", "3M 7m 9m 12d 14m", "7m 8P 10M 12d 16m", "7m 10M 12d 14m 16m"],
  "7b9#5": ["1P 7m 9m 10M 13m", "3M 7m 9m 10M 13m", "3M 7m 10M 13m 16m", "7m 10M 13m 14m 16m", "7m 10M 13m 16m 17M"],
  "7b9#9": ["1P 3M 7m 9m 10m", "3M 7m 10m 13m 16m", "7m 10M 13m 16m 17m"],
  "7b9b13": ["1P 7m 9m 10M 13m", "3M 7m 9m 10M 13m", "3M 7m 10M 13m 16m", "7m 10M 13m 14m 16m", "7m 10M 13m 16m 17M"],
  "7alt": [
    "3M 7m 8P 10m 13m",
    "3M 7m 9m 12d 13m",
    "3M 7m 9m 10m 13m",
    "3M 7m 10m 13m 14m",
    "3M 7m 9m 12d 14m",
    "3M 7m 10m 13m 15P",
    "3M 7m 10m 13m 16m",
    "7m 10M 12d 14m 16m",
    "7m 10M 12d 13m 16m",
    "7m 10M 13m 15P 17m",
    "7m 10M 13m 16m 17m",
    "7m 10M 13m 16m 19d"
  ],
  "13#11": ["3M 7m 9M 12d 13M", "7m 10M 12d 13M 16M"],
  "13b9": ["3M 7m 9m 10M 13M", "3M 7m 10M 13M 16m", "7m 10M 13M 16m 17M"],
  "13#9": ["3M 7m 10m 10M 13M", "7m 10M 13M 14m 17m"],
  "7b9sus": ["1P 5P 7m 9m 11P", "5P 7m 8P 9m 11P", "7m 8P 11P 14m 16m"],
  "7susadd3": ["1P 4P 5P 7m 10M", "5P 8P 10M 11P 14m", "7m 11P 12P 15P 17M"],
  "9sus": [
    "1P 4P 6M 7m 9M",
    "1P 5P 7m 9M 11P",
    "4P 6M 7m 9M 11P",
    "5P 8P 9M 11P 14m",
    "7m 9M 11P 13M 15P",
    "7m 11P 12P 14m 18P"
  ],
  "13sus": [
    "1P 4P 6M 7m 9M",
    "1P 7m 9M 11P 13M",
    "4P 7m 9M 11P 13M",
    "7m 9M 11P 13M 15P",
    "7m 11P 13M 14m 16M",
    "7m 11P 13M 16M 18P"
  ],
  "7b13sus": ["1P 5P 7m 11P 13m", "5P 7m 8P 11P 13m", "7m 11P 13m 14m 15P"]
}, { dictionaryVoicing: _4, minTopNoteDiff: k4 } = Nl.default || Nl, V4 = {
  m7: ["3m 5P 7m 9M", "7m 9M 10m 12P"],
  7: ["3M 6M 7m 9M", "7m 9M 10M 13M"],
  "^7": ["3M 5P 7M 9M", "7M 9M 10M 12P"],
  69: ["3M 5P 6A 9M"],
  m7b5: ["3m 5d 7m 8P", "7m 8P 10m 12d"],
  "7b9": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
  "7b13": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
  o7: ["1P 3m 5d 6M", "5d 6M 8P 10m"],
  "7#11": ["7m 9M 11A 13A"],
  "7#9": ["3M 7m 9A"],
  mM7: ["3m 5P 7M 9M", "7M 9M 10m 12P"],
  m6: ["3m 5P 6M 9M", "6M 9M 10m 12P"]
}, T4 = {
  m7: ["3m 7m", "7m 10m"],
  m9: ["3m 7m", "7m 10m"],
  7: ["3M 7m", "7m 10M"],
  "^7": ["3M 7M", "7M 10M"],
  "^9": ["3M 7M", "7M 10M"],
  69: ["3M 6M"],
  6: ["3M 6M", "6M 10M"],
  m7b5: ["3m 7m", "7m 10m"],
  "7b9": ["3M 7m", "7m 10M"],
  "7b13": ["3M 7m", "7m 10M"],
  o7: ["3m 6M", "6M 10m"],
  "7#11": ["3M 7m", "7m 10M"],
  "7#9": ["3M 7m", "7m 10M"],
  mM7: ["3m 7M", "7M 10m"],
  m6: ["3m 6M", "6M 10m"]
}, L4 = {
  "": ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
  M: ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
  m: ["1P 3m 5P", "3m 5P 8P", "5P 8P 10m"],
  o: ["1P 3m 5d", "3m 5d 8P", "5d 8P 10m"],
  aug: ["1P 3m 5A", "3m 5A 8P", "5A 8P 10m"]
}, N4 = {
  // triads
  "": ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
  M: ["1P 3M 5P", "3M 5P 8P", "5P 8P 10M"],
  m: ["1P 3m 5P", "3m 5P 8P", "5P 8P 10m"],
  o: ["1P 3m 5d", "3m 5d 8P", "5d 8P 10m"],
  aug: ["1P 3m 5A", "3m 5A 8P", "5A 8P 10m"],
  // sevenths chords
  m7: ["3m 5P 7m 9M", "7m 9M 10m 12P"],
  7: ["3M 6M 7m 9M", "7m 9M 10M 13M"],
  "^7": ["3M 5P 7M 9M", "7M 9M 10M 12P"],
  69: ["3M 5P 6A 9M"],
  m7b5: ["3m 5d 7m 8P", "7m 8P 10m 12d"],
  "7b9": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
  "7b13": ["3M 6m 7m 9m", "7m 9m 10M 13m"],
  o7: ["1P 3m 5d 6M", "5d 6M 8P 10m"],
  "7#11": ["7m 9M 11A 13A"],
  "7#9": ["3M 7m 9A"],
  mM7: ["3m 5P 7M 9M", "7M 9M 10m 12P"],
  m6: ["3m 5P 6M 9M", "6M 9M 10m 12P"]
}, Is = {
  lefthand: { dictionary: V4, range: ["F3", "A4"], mode: "below", anchor: "a4" },
  triads: { dictionary: L4, mode: "below", anchor: "a4" },
  guidetones: { dictionary: T4, mode: "above", anchor: "a4" },
  legacy: { dictionary: N4, mode: "below", anchor: "a4" }
};
let ev = "ireal";
const I4 = (e) => ev = e, u_ = (e, t) => Z4(e, Is[e].dictionary, t), Z4 = (e, t, n = ["F3", "A4"]) => {
  Object.assign(Is, { [e]: { dictionary: t, range: n } });
}, tv = (e, t, n = {}) => {
  Object.assign(Is, { [e]: { dictionary: t, ...n } });
}, G4 = (e, t, n) => {
  const { dictionary: r, range: s } = Is[t];
  return _4({
    chord: e,
    dictionary: r,
    range: s,
    picker: k4,
    lastVoicing: n
  });
};
let ni;
const o_ = L("voicings", function(e, t) {
  return t.fmap((n) => (ni = G4(n, e, ni), qe(...ni))).outerJoin();
}), a_ = L("rootNotes", function(e, t) {
  return t.fmap((n) => {
    const i = (n.chord || n).match(/^([a-gA-G][b#]?).*$/)[1] + e;
    return n.chord ? { note: i } : i;
  });
}), c_ = L("voicing", function(e) {
  return e.fmap((t) => {
    t = typeof t == "string" ? { chord: t } : t;
    let { dictionary: n = ev, chord: r, anchor: s, offset: i, mode: u, n: o, octaves: a, ...c } = t;
    n = typeof n == "string" ? Is[n] : { dictionary: n, mode: "below", anchor: "c5" };
    try {
      let l = C4({ ...n, chord: r, anchor: s, offset: i, mode: u, n: o, octaves: a });
      return qe(...l).note().set(c);
    } catch {
      return ct(`[voicing]: unknown chord "${r}"`), Ve;
    }
  }).outerJoin();
});
function ri(e, t, n) {
  n = Array.isArray(n) ? n : [n], n.forEach((r) => {
    r[t] = r[e];
  });
}
ri("^", "", [Fr, ls]);
Object.keys(Fr).forEach((e) => {
  if (e.includes("-")) {
    let t = e.replace("-", "m");
    ri(e, t, [ls, Fr]);
  }
  if (e.includes("^")) {
    let t = e.replace("^", "M");
    ri(e, t, [ls, Fr]);
  }
  if (e.includes("+")) {
    let t = e.replace("+", "aug");
    ri(e, t, [ls, Fr]);
  }
});
tv("ireal", Fr);
tv("ireal-ext", ls);
function l_() {
  ni = void 0, I4("ireal");
}
async function R4() {
  const e = si(
    si,
    Promise.resolve().then(() => V2),
    Promise.resolve().then(() => Vw),
    import("./index-B_rRnWLa.js"),
    import("./index-kRGr93db.js"),
    Promise.resolve().then(() => Hx),
    { hush: W4, evaluate: z4 }
  );
  await Promise.all([
    e,
    S3()
    /* , registerSoundfonts() */
  ]);
}
let po, Kn;
function X4(e = {}) {
  x3(), e.miniAllStrings !== !1 && RM();
  const { prebake: t, ...n } = e;
  return Kn = G3({ ...n, transpiler: dw }), po = (async () => (await R4(), await t?.(), Kn))(), ii(() => Kn.scheduler.now()), ui(() => Kn.scheduler.getTime()), po;
}
window.initStrudel = X4;
W.prototype.play = function() {
  if (!Kn)
    throw new Error(".play: no repl found. Have you called initStrudel?");
  return po.then(() => {
    Kn.setPattern(this, !0);
  }), this;
};
function W4() {
  Kn.stop();
}
async function z4(e, t = !0) {
  return Kn.evaluate(e, t);
}
export {
  N2 as ClockBridge,
  Yl as ClockCollator,
  C2 as Cyclist,
  ha as DEFAULT_MAX_POLYPHONY,
  Wb as FXr,
  Xb as FXrel,
  Rb as FXrelease,
  H as Fraction,
  Xe as Hap,
  W as Pattern,
  ww as StartRules,
  rr as State,
  ar as SyntaxError,
  tt as TimeSpan,
  Uu as Warpmode,
  Ko as __chooseWith,
  kt as __steps,
  Oo as _brandBy,
  u0 as _fitslice,
  jo as _irand,
  Ho as _keyDown,
  o0 as _match,
  lt as _mod,
  No as _morph,
  c0 as _polymeterListSteps,
  Ru as _retime,
  Xu as _slices,
  Th as accelerate,
  ig as activeLabel,
  fb as ad,
  GP as add,
  Z4 as addVoicings,
  hb as adsr,
  ix as aliasBank,
  BF as almostAlways,
  SF as almostNever,
  kF as always,
  Gh as amp,
  Ct as analysers,
  ir as analysersData,
  Qp as analyze,
  Vg as anchor,
  sD as and,
  TD as apply,
  vs as applyFM,
  hn as applyGainCurve,
  i0 as applyN,
  Yu as applyParameterModulators,
  db as ar,
  gP as arp,
  mP as arpWith,
  DP as arrange,
  Tb as as,
  y2 as asym,
  nd as att,
  td as attack,
  Il as averageArray,
  t7 as backgroundImage,
  jP as band,
  ld as bandf,
  pd as bandq,
  $p as bank,
  n9 as base,
  jl as base64ToUnicode,
  Id as bbexpr,
  Gd as bbst,
  U5 as beat,
  md as begin,
  yF as berlin,
  Mg as bgain,
  J9 as binary,
  Q9 as binaryL,
  k0 as binaryN,
  V0 as binaryNL,
  BP as bind,
  Iy as binshift,
  RD as bite,
  o9 as bjork,
  Zo as bjorklund,
  YP as blshift,
  Zb as bmod,
  KP as bor,
  fd as bp,
  A1 as bpa,
  M1 as bpattack,
  x1 as bpd,
  tm as bpdc,
  F1 as bpdecay,
  $1 as bpdepth,
  Q1 as bpdepthfreq,
  J1 as bpdepthfrequency,
  d1 as bpe,
  p1 as bpenv,
  hd as bpf,
  dd as bpq,
  Z1 as bpr,
  q1 as bprate,
  I1 as bprelease,
  k1 as bps,
  em as bpshape,
  nm as bpskew,
  _1 as bpsustain,
  U1 as bpsync,
  QD as brak,
  uF as brand,
  iF as brandBy,
  qP as brshift,
  yg as bus,
  bg as busgain,
  HP as bxor,
  F5 as bypass,
  Nd as byteBeatExpression,
  Zd as byteBeatStartTime,
  fP as calculateSteps,
  ds as cat,
  Ab as ccn,
  vb as ccv,
  lD as ceil,
  Xd as ch,
  t1 as channel,
  Rd as channels,
  A2 as chebyshev,
  aF as choose,
  I0 as chooseCycles,
  cF as chooseIn,
  Ci as chooseInWith,
  vi as chooseWith,
  s2 as chop,
  Bg as chord,
  Jp as chorus,
  d5 as chunk,
  y5 as chunkBack,
  D5 as chunkBackInto,
  C5 as chunkInto,
  b5 as chunkback,
  P5 as chunkbackinto,
  v5 as chunkinto,
  yi as clamp,
  Q2 as cleanupOnEnd,
  n7 as cleanupUi,
  qy as clip,
  RF as close,
  Pd as coarse,
  iP as code2hash,
  cb as color,
  lb as colour,
  Ty as comb,
  HC as compose,
  yD as compress,
  bD as compressSpan,
  ry as compressor,
  uy as compressorAttack,
  sy as compressorKnee,
  iy as compressorRatio,
  oy as compressorRelease,
  MD as compressspan,
  n3 as connectBusModulator,
  t3 as connectEnvelope,
  e3 as connectLFO,
  dx as connectToDestination,
  YC as constant,
  m0 as contract,
  Mb as control,
  jF as controls,
  B9 as cosine,
  _9 as cosine2,
  LD as cpm,
  Yy as cps,
  v2 as createClock,
  H2 as createFilter,
  Pi as createParam,
  qo as createParams,
  Cd as crush,
  u1 as ctf,
  Cb as ctlNum,
  cg as ctranspose,
  m2 as cubic,
  Pe as curry,
  eb as curve,
  n1 as cut,
  i1 as cutoff,
  zD as cycleStruct,
  Hl as cycleToSeconds,
  LF as cyclesPer,
  WD as cyclestruct,
  sd as dec,
  rd as decay,
  R4 as defaultPrebake,
  AF as degrade,
  MF as degradeBy,
  bF as degradeByWith,
  og as degree,
  Fm as delay,
  Em as delayfb,
  xm as delayfeedback,
  km as delaysync,
  Bm as delayt,
  Sm as delaytime,
  tb as deltaSlide,
  py as density,
  Lm as det,
  Tm as detune,
  wm as dfb,
  kg as dict,
  _g as dictionary,
  g2 as diode,
  ey as dist,
  Qg as distort,
  sa as distortionAlgorithms,
  ny as distorttype,
  ty as distortvol,
  WP as div,
  Dm as djf,
  z3 as drawFrequencyScope,
  $l as drawLine,
  W3 as drawTimeScope,
  _d as drive,
  f0 as drop,
  Zm as dry,
  Y2 as drywet,
  pb as ds,
  V3 as dspWorklet,
  _m as dt,
  kd as duck,
  Ld as duckattack,
  Vd as duckdepth,
  Td as duckonset,
  Jy as dur,
  $y as duration,
  ND as early,
  e2 as echo,
  s5 as echoWith,
  i5 as echowith,
  Q4 as edoScale,
  As as effectSend,
  p9 as eish,
  gd as end,
  Vy as enhance,
  g7 as ensureMinimalOutput,
  Ib as env,
  eD as eq,
  tD as eqt,
  u9 as euclid,
  l9 as euclidLegato,
  h9 as euclidLegatoRot,
  c9 as euclidRot,
  f9 as euclidish,
  a9 as euclidrot,
  si as evalScope,
  z4 as evaluate,
  VD as every,
  L2 as expDecay,
  d0 as expand,
  dy as expression,
  p0 as extend,
  Xm as fadeInTime,
  Rm as fadeOutTime,
  Gm as fadeTime,
  R1 as fanchor,
  xD as fast,
  A5 as fastChunk,
  AD as fastGap,
  Dt as fastcat,
  M5 as fastchunk,
  vD as fastgap,
  h3 as fetchSampleMap,
  ed as fft,
  w5 as filter,
  S5 as filterWhen,
  kD as firstOf,
  l2 as fit,
  En as flatten,
  aD as floor,
  Qb as flux,
  qb as fluxBy,
  Ub as fluxby,
  sf as fm,
  uf as fm1,
  of as fm2,
  af as fm3,
  cf as fm4,
  lf as fm5,
  hf as fm6,
  ff as fm7,
  pf as fm8,
  Vf as fmatt,
  Tf as fmatt1,
  Lf as fmatt2,
  Nf as fmatt3,
  If as fmatt4,
  Zf as fmatt5,
  Gf as fmatt6,
  Rf as fmatt7,
  Xf as fmatt8,
  Df as fmattack,
  Ff as fmattack1,
  xf as fmattack2,
  Ef as fmattack3,
  wf as fmattack4,
  Sf as fmattack5,
  Bf as fmattack6,
  _f as fmattack7,
  kf as fmattack8,
  up as fmdec,
  op as fmdec1,
  ap as fmdec2,
  cp as fmdec3,
  lp as fmdec4,
  hp as fmdec5,
  fp as fmdec6,
  pp as fmdec7,
  dp as fmdec8,
  $f as fmdecay,
  Jf as fmdecay1,
  Qf as fmdecay2,
  ep as fmdecay3,
  tp as fmdecay4,
  np as fmdecay5,
  rp as fmdecay6,
  sp as fmdecay7,
  ip as fmdecay8,
  Pf as fme,
  df as fmenv,
  mf as fmenv1,
  gf as fmenv2,
  yf as fmenv3,
  bf as fmenv4,
  Mf as fmenv5,
  Af as fmenv6,
  vf as fmenv7,
  Cf as fmenv8,
  Rh as fmh,
  Xh as fmh1,
  Wh as fmh2,
  zh as fmh3,
  Oh as fmh4,
  jh as fmh5,
  Kh as fmh6,
  Hh as fmh7,
  Yh as fmh8,
  qh as fmi,
  Uh as fmi1,
  $h as fmi2,
  Jh as fmi3,
  Qh as fmi4,
  ef as fmi5,
  tf as fmi6,
  nf as fmi7,
  rf as fmi8,
  Wp as fmrel,
  zp as fmrel1,
  Op as fmrel2,
  jp as fmrel3,
  Kp as fmrel4,
  Hp as fmrel5,
  Yp as fmrel6,
  qp as fmrel7,
  Up as fmrel8,
  Vp as fmrelease,
  Tp as fmrelease1,
  Lp as fmrelease2,
  Np as fmrelease3,
  Ip as fmrelease4,
  Zp as fmrelease5,
  Gp as fmrelease6,
  Rp as fmrelease7,
  Xp as fmrelease8,
  Dp as fmsus,
  Fp as fmsus1,
  xp as fmsus2,
  Ep as fmsus3,
  wp as fmsus4,
  Sp as fmsus5,
  Bp as fmsus6,
  _p as fmsus7,
  kp as fmsus8,
  mp as fmsustain,
  gp as fmsustain1,
  yp as fmsustain2,
  bp as fmsustain3,
  Mp as fmsustain4,
  Ap as fmsustain5,
  vp as fmsustain6,
  Cp as fmsustain7,
  Pp as fmsustain8,
  Wf as fmwave,
  zf as fmwave1,
  Of as fmwave2,
  jf as fmwave3,
  Kf as fmwave4,
  Hf as fmwave5,
  Yf as fmwave6,
  qf as fmwave7,
  Uf as fmwave8,
  CD as focus,
  PD as focusSpan,
  DD as focusspan,
  b2 as fold,
  qC as fractionalArgs,
  Ry as frameRate,
  Xy as frames,
  wy as freeze,
  Wm as freq,
  Mo as freqToMidi,
  fD as fromBipolar,
  gy as fshift,
  yy as fshiftnote,
  by as fshiftphase,
  G1 as ftype,
  uD as func,
  zb as fxr,
  Ih as gain,
  je as gainNode,
  Vr as gap,
  tg as gat,
  eg as gate,
  Nt as getADSRValues,
  bo as getAccidentalsOffset,
  E3 as getAnalyserById,
  xi as getAnalyzerData,
  Me as getAudioContext,
  a7 as getAudioContextCurrentTime,
  C3 as getAudioDevices,
  X7 as getCachedBuffer,
  o7 as getClockBridge,
  Qo as getClockTime,
  K2 as getCompressor,
  gs as getControlName,
  YF as getCps,
  Ul as getCurrentKeyboardState,
  st as getDefaultValue,
  J2 as getDistortion,
  S7 as getDistortionAlgorithm,
  z7 as getDur,
  r3 as getDuration,
  j2 as getEnvelope,
  WC as getEventOffsetMs,
  Gl as getFreq,
  Ao as getFrequency,
  zn as getFrequencyFromValue,
  $F as getIsStarted,
  Vs as getLanguages,
  xa as getLeafLocation,
  Ea as getLeafLocations,
  GM as getLeaves,
  Lr as getLfo,
  O7 as getLoadedBuffer,
  _3 as getOscillator,
  Lt as getParamADSR,
  ra as getParamLfo,
  qF as getPattern,
  oP as getPerformanceTimeSeconds,
  wr as getPitchEnvelope,
  KC as getPlayableNoteValue,
  pw as getPlugins,
  Hn as getRandsAtTime,
  i3 as getSampleBuffer,
  ca as getSampleBufferSource,
  s3 as getSampleInfo,
  k2 as getSchedule,
  UF as getScheduleFunc,
  nr as getSound,
  jC as getSoundIndex,
  Fi as getSuperdoughAudioController,
  Ou as getTime,
  Sr as getVibratoOscillator,
  eS as getWidgetID,
  _t as getWorklet,
  k3 as getZZFX,
  V5 as grow,
  k5 as growlist,
  $P as gt,
  QP as gte,
  _w as h,
  d2 as hard,
  lg as harmonic,
  uP as hash2code,
  Zy as hbrick,
  ym as hcutoff,
  cd as hold,
  Wy as hours,
  Mm as hp,
  b1 as hpa,
  y1 as hpattack,
  D1 as hpd,
  cm as hpdc,
  P1 as hpdecay,
  im as hpdepth,
  om as hpdepthfreq,
  um as hpdepthfrequency,
  f1 as hpe,
  h1 as hpenv,
  bm as hpf,
  vm as hpq,
  N1 as hpr,
  rm as hprate,
  L1 as hprelease,
  B1 as hps,
  am as hpshape,
  lm as hpskew,
  S1 as hpsustain,
  sm as hpsync,
  Am as hresonance,
  r2 as hsl,
  n2 as hsla,
  Ob as hurry,
  W4 as hush,
  kh as i,
  Dr as id,
  ky as imag,
  D9 as inhabit,
  x9 as inhabitmod,
  ga as initAudio,
  x3 as initAudioOnFirstClick,
  X4 as initStrudel,
  _P as innerBind,
  SD as inside,
  UD as inv,
  qD as invert,
  Og as ir,
  oF as irand,
  Hg as irbegin,
  jg as iresponse,
  Kg as irspeed,
  W0 as isControlName,
  Un as isNote,
  ZC as isNoteWithOctave,
  Fs as isPattern,
  Ai as isaw,
  Ro as isaw2,
  XD as isobite,
  w0 as isquare,
  V9 as isquare2,
  l5 as iter,
  h5 as iterBack,
  f5 as iterback,
  N9 as itri,
  I9 as itri2,
  $b as jux,
  jb as juxBy,
  Jb as juxFlip,
  Hb as juxFlipBy,
  Kb as juxby,
  Yb as juxflipby,
  vy as kcutoff,
  IP as keep,
  ZP as keepif,
  ql as keyAlias,
  TF as keyDown,
  Ay as krush,
  ug as label,
  _D as lastOf,
  r0 as late,
  Gy as lbrick,
  Ht as lcm,
  Uy as legato,
  ng as leslie,
  Nb as lfo,
  OD as linger,
  Ds as listRange,
  ai as loadBuffer,
  F3 as loadWorklets,
  Vm as lock,
  cD as log2,
  go as logKey,
  yd as loop,
  o2 as loopAt,
  h2 as loopAtCps,
  bd as loopBegin,
  Ad as loopEnd,
  a2 as loopat,
  f2 as loopatcps,
  Md as loopb,
  vd as loope,
  a1 as lp,
  g1 as lpa,
  m1 as lpattack,
  C1 as lpd,
  H1 as lpdc,
  v1 as lpdecay,
  z1 as lpdepth,
  j1 as lpdepthfreq,
  O1 as lpdepthfrequency,
  l1 as lpe,
  c1 as lpenv,
  o1 as lpf,
  Pm as lpq,
  T1 as lpr,
  X1 as lprate,
  V1 as lprelease,
  w1 as lps,
  K1 as lpshape,
  Y1 as lpskew,
  E1 as lpsustain,
  W1 as lpsync,
  rg as lrate,
  sg as lsize,
  UP as lt,
  JP as lte,
  Bw as m,
  Po as mapArgs,
  xP as mask,
  fa as maxPolyphony,
  OC as midi2note,
  fs as midiToFreq,
  Sb as midibend,
  mb as midichan,
  bb as midicmd,
  gb as midimap,
  yb as midiport,
  Bb as miditouch,
  wa as mini,
  Ts as mini2ast,
  RM as miniAllStrings,
  kw as minify,
  zy as minutes,
  zP as mod,
  Ng as mode,
  $5 as morph,
  W9 as mouseX,
  R9 as mouseY,
  X9 as mousex,
  G9 as mousey,
  ag as mtranspose,
  XP as mul,
  pa as multiChannelOrbits,
  _h as n,
  Zl as nanFallback,
  nD as ne,
  rD as net,
  _F as never,
  dm as noise,
  na as noises,
  Vh as note,
  qt as noteToMidi,
  It as nothing,
  Pb as nrpnn,
  Db as nrpv,
  pg as nudge,
  zt as numeralArgs,
  Kl as objectMap,
  mg as oct,
  dg as octave,
  fg as octaveR,
  Lg as octaves,
  Cy as octer,
  Py as octersub,
  Dy as octersubsub,
  JD as off,
  Tg as offset,
  EF as often,
  p3 as onTriggerSample,
  b3 as onTriggerSynth,
  sn as onceEnded,
  GF as open,
  iD as or,
  gg as orbit,
  kb as oschost,
  Vb as oscport,
  kP as outerBind,
  BD as outside,
  Ag as overgain,
  vg as overshape,
  a0 as pace,
  Wl as pairs,
  r5 as palindrome,
  Cg as pan,
  Qm as panchor,
  xg as panorient,
  Pg as panspan,
  Dg as pansplay,
  Fg as panwidth,
  Io as parray,
  IM as parse,
  Xl as parseFractional,
  Co as parseNumeral,
  J5 as partials,
  Om as patt,
  zm as pattack,
  Rr as patternifyAST,
  Jm as pcurve,
  Km as pdec,
  jm as pdecay,
  $m as penv,
  X0 as per,
  IF as perCycle,
  gF as perlin,
  ZF as perx,
  Kd as ph,
  e1 as phasdp,
  Hd as phaser,
  Ud as phasercenter,
  Jd as phaserdepth,
  jd as phaserrate,
  Yd as phasersweep,
  Q5 as phases,
  $d as phc,
  Qd as phd,
  qd as phs,
  D0 as pick,
  g9 as pickF,
  b9 as pickOut,
  C9 as pickReset,
  A9 as pickRestart,
  F9 as pickSqueeze,
  F0 as pickmod,
  y9 as pickmodF,
  M9 as pickmodOut,
  P9 as pickmodReset,
  v9 as pickmodRestart,
  E9 as pickmodSqueeze,
  Rl as pipe,
  nb as pitchJump,
  rb as pitchJumpTime,
  FD as ply,
  c5 as plyForEach,
  a5 as plyWith,
  PP as pm,
  LP as polyBind,
  _b as polyTouch,
  bi as polymeter,
  vP as polyrhythm,
  Zh as postgain,
  OP as pow,
  CP as pr,
  Um as prel,
  qm as prelease,
  n5 as press,
  t5 as pressBy,
  c3 as processSampleMap,
  Fb as progNum,
  Ym as psus,
  Hm as psustain,
  We as pure,
  Wd as pw,
  zd as pwrate,
  Od as pwsweep,
  Et as rand,
  sF as rand2,
  eF as randL,
  lF as randcat,
  T0 as randrun,
  pD as range,
  mD as range2,
  dD as rangex,
  wF as rarely,
  gD as ratio,
  Px as rawdsp,
  L3 as rawdspOutput,
  Xg as rdim,
  _y as real,
  Y5 as ref,
  L as register,
  nx as registerChainEffect,
  F as registerControl,
  $4 as registerLanguage,
  bn as registerMultiControl,
  d3 as registerSampleSource,
  j7 as registerSamplesPrefix,
  Ot as registerSound,
  S3 as registerSynthSounds,
  _i as registerTranspilerPlugin,
  tv as registerVoicings,
  la as registerWaveTable,
  J4 as registerWidgetType,
  px as registerWorklet,
  Cx as registerZZFXSounds,
  O as reify,
  ad as rel,
  od as release,
  Fe as releaseAudioNode,
  hr as removeUndefineds,
  wx as renderPatternAudio,
  p5 as repeatCycles,
  JF as repl,
  _5 as replicate,
  P3 as resetDefaultValues,
  cx as resetDefaults,
  w3 as resetGlobalEffects,
  fx as resetLoadedSounds,
  g3 as resetSeenKeys,
  l_ as resetVoicings,
  C0 as reset_state,
  P0 as reset_timelines,
  Cm as resonance,
  s0 as rev,
  u3 as reverseBuffer,
  e5 as revv,
  zg as rfade,
  E5 as rib,
  x5 as ribbon,
  Fy as ring,
  Ey as ringdf,
  xy as ringf,
  Gg as rlp,
  Ig as room,
  Rg as roomdim,
  Wg as roomfade,
  Zg as roomlp,
  Yg as roomsize,
  a_ as rootNotes,
  vo as rotate,
  oD as round,
  $g as rsize,
  _0 as run,
  z0 as s,
  R5 as s_add,
  N5 as s_alt,
  L5 as s_cat,
  O5 as s_contract,
  W5 as s_expand,
  z5 as s_extend,
  I5 as s_polymeter,
  X5 as s_sub,
  Z5 as s_taper,
  G5 as s_taperlist,
  j5 as s_tour,
  K5 as s_zip,
  f3 as samples,
  Es as saw,
  Go as saw2,
  i_ as scale,
  r_ as scaleTrans,
  n_ as scaleTranspose,
  M7 as scheduleAtTime,
  Ny as scram,
  nF as scramble,
  Lb as scrub,
  r1 as scut,
  Oy as seconds,
  R0 as secondsPer,
  rF as seed,
  KD as seg,
  jD as segment,
  wg as semitone,
  Zu as seq,
  FP as seqPLoop,
  Gt as sequence,
  e0 as sequenceP,
  NP as set,
  bs as setAudioContext,
  ui as setClockTime,
  w2 as setCpsFunc,
  ax as setDefault,
  I2 as setDefaultAudioContext,
  AP as setDefaultJoin,
  ma as setDefaultValue,
  lx as setDefaultValues,
  I4 as setDefaultVoicings,
  rx as setGainCurve,
  _2 as setIsStarted,
  G2 as setLogger,
  M3 as setMaxPolyphony,
  A3 as setMultiChannelOrbits,
  S2 as setPattern,
  B2 as setScheduleFunc,
  Jl as setStringParser,
  to as setSuperdoughAudioController,
  ii as setTime,
  hx as setVersionDefaults,
  u_ as setVoicingRange,
  Jg as shape,
  y0 as shrink,
  g0 as shrinklist,
  tF as shuffle,
  yt as signal,
  Ve as silence,
  x0 as sine,
  Xo as sine2,
  M2 as sinefold,
  qg as size,
  $o as slice,
  Eg as slide,
  ED as slow,
  g5 as slowChunk,
  Vn as slowcat,
  ko as slowcatPrime,
  m5 as slowchunk,
  Ly as smear,
  XF as smooth,
  p2 as soft,
  nP as sol2note,
  xF as someCycles,
  FF as someCyclesBy,
  DF as sometimes,
  PF as sometimesBy,
  jy as songPtr,
  O0 as sound,
  ux as soundAlias,
  Yt as soundMap,
  Sh as source,
  wD as sparsity,
  e7 as speak,
  Yo as speed,
  NF as sper,
  c2 as splice,
  Do as splitAt,
  Im as spread,
  E0 as square,
  k9 as square2,
  w9 as squeeze,
  VP as squeezeBind,
  ly as squiz,
  Bh as src,
  qe as stack,
  n0 as stackBy,
  Bo as stackCenter,
  _o as stackCentre,
  wo as stackLeft,
  t0 as stackRepeat,
  So as stackRight,
  s1 as stackcut,
  S9 as steady,
  TP as stepBind,
  l0 as stepalt,
  Vt as stepcat,
  H5 as steps,
  hg as stepsPerOctave,
  s_ as strans,
  ay as stretch,
  i2 as striate,
  ps as stringifyValues,
  EP as struct,
  Fo as strudelScope,
  t2 as stut,
  u5 as stutWith,
  o5 as stutwith,
  RP as sub,
  ya as superdough,
  wP as superimpose,
  ud as sus,
  id as sustain,
  my as sustainpedal,
  YD as swing,
  HD as swingBy,
  xb as sysex,
  wb as sysexdata,
  Eb as sysexid,
  Ug as sz,
  tx as tables,
  h0 as take,
  Z9 as time,
  Lo as timeCat,
  T5 as timecat,
  d9 as timeline,
  hD as toBipolar,
  yo as tokenizeNote,
  b0 as tour,
  t_ as trans,
  Gb as transient,
  dw as transpiler,
  e_ as transpose,
  Fd as trem,
  Dd as tremolo,
  Ed as tremolodepth,
  Sd as tremolophase,
  Bd as tremoloshape,
  wd as tremoloskew,
  xd as tremolosync,
  T9 as tri,
  L9 as tri2,
  My as triode,
  By as tsdelay,
  Ky as uid,
  CF as undegrade,
  vF as undegradeBy,
  Ol as unicodeToBase64,
  rP as uniq,
  sP as uniqsort,
  zl as uniqsortr,
  Nm as unison,
  cy as unit,
  $9 as useRNG,
  pm as v,
  Hy as val,
  XC as valueToMidi,
  Nh as vel,
  Lh as velocity,
  hm as vib,
  mm as vibmod,
  fm as vibrato,
  gm as vmod,
  Sg as voice,
  c_ as voicing,
  ri as voicingAlias,
  Is as voicingRegistry,
  o_ as voicings,
  hy as vowel,
  ah as warp,
  hh as warpatt,
  lh as warpattack,
  vh as warpdc,
  ph as warpdec,
  fh as warpdecay,
  Mh as warpdepth,
  Eh as warpenv,
  Ph as warpmode,
  bh as warprate,
  yh as warprel,
  gh as warprelease,
  Ah as warpshape,
  Ch as warpskew,
  mh as warpsus,
  dh as warpsustain,
  wh as warpsync,
  B3 as waveformN,
  fy as waveloss,
  xh as wavetablePhaseRand,
  K0 as wavetablePosition,
  ch as wavetableWarp,
  Dh as wavetableWarpMode,
  fF as wchoose,
  G0 as wchooseCycles,
  fn as webAudioTimeout,
  I3 as webaudioOutput,
  G3 as webaudioRepl,
  $D as when,
  VF as whenKey,
  N0 as withSeed,
  SP as withValue,
  B5 as within,
  t9 as worklet,
  pF as wrandcat,
  j0 as wt,
  q0 as wtatt,
  Y0 as wtattack,
  uh as wtdc,
  $0 as wtdec,
  U0 as wtdecay,
  sh as wtdepth,
  H0 as wtenv,
  Fh as wtphaserand,
  nh as wtrate,
  th as wtrel,
  eh as wtrelease,
  ih as wtshape,
  oh as wtskew,
  Q0 as wtsus,
  J0 as wtsustain,
  rh as wtsync,
  Jo as xfade,
  Sy as xsdelay,
  ub as zcrush,
  ob as zdelay,
  M0 as zip,
  gi as zipWith,
  ib as zmod,
  sb as znoise,
  ID as zoom,
  ZD as zoomArc,
  GD as zoomarc,
  Qy as zrand,
  ab as zzfx
};
