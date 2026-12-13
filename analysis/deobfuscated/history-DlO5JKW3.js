const a7 = x;
(function (B, C) {
  const X = x,
    E = B();
  while (!![]) {
    try {
      const F =
        (parseInt("136913TZJmuT") / 0x1) * (-parseInt("6TcoZDk") / 0x2) +
        (parseInt("2238EWyNjn") / 0x3) * (-parseInt("220CwuTIf") / 0x4) +
        (parseInt("5TOPLPv") / 0x5) * (parseInt("336954xsjUKf") / 0x6) +
        (parseInt("21mAFymF") / 0x7) * (-parseInt("172760XWGuLP") / 0x8) +
        parseInt("1789749ByVapO") / 0x9 +
        -parseInt("2447720fDHIyM") / 0xa +
        parseInt("7929394IkWzFv") / 0xb;
      if (F === C) break;
      else E["push"](E["shift"]());
    } catch (G) {
      E["push"](E["shift"]());
    }
  }
})(q, 0x34614);
const k = (function () {
    let B = !![];
    return function (C, E) {
      const F = B
        ? function () {
            const Y = x;
            if (E) {
              const G = E.apply(C, arguments);
              return ((E = null), G);
            }
          }
        : function () {};
      return ((B = ![]), F);
    };
  })(),
  j = k(this, function () {
    const Z = x;
    if (j.bind().toString().indexOf("\x0a") !== -0x1) return;
    return j
      .toString()
      .search("(((.+)+)+)+$")
      .toString()
      .constructor(j)
      .search("(((.+)+)+)+$");
  });
j();
import { d as z } from "./vendor-Cpa6BEPx.js";
import { a as A } from "./index-Urv_iPFs.js";
function n(B) {
  const a0 = x;
  if (null == B) return null;
  const C = "number" == typeof B ? B : Number(B);
  return Number.isFinite(C) ? C : null;
}
function a(B) {
  const a1 = x,
    C = n(B.voteAverage);
  return !C || C <= 0x0 ? null : C.toFixed(0x1);
}
function s(B) {
  const a3 = x,
    C = [],
    E = (function (G) {
      const a2 = x;
      if (!G.releaseDate) return null;
      const H = parseInt(G.releaseDate.slice(0x0, 0x4), 0xa);
      return Number.isNaN(H) ? null : H;
    })(B);
  E && C.push(E.toString());
  const F = (function (G) {
    const a4 = a3;
    if ("tv" === G.mediaType) {
      const K = n(G.numberOfSeasons);
      return !K || K <= 0x0
        ? null
        : 0x1 === K
          ? "1 saison"
          : "".concat(K, " saisons");
    }
    const H = n(G.runtime);
    if (!H || H <= 0x0) return null;
    const I = Math.floor(H / 0x3c),
      J = H % 0x3c;
    return 0x0 === I
      ? "".concat(J, "min")
      : 0x0 === J
        ? "".concat(I, "h")
        : "".concat(I, "h\x20").concat(J.toString().padStart(0x2, "0"));
  })(B);
  if ((F && C.push(F), B.genres.length > 0x0)) {
    const G = B.genres
      .slice(0x0, 0x2)
      .map((H) => H.name)
      .join(" · ");
    C.push(G);
  }
  return C;
}
function c(B, C = 0x118) {
  const a5 = x;
  if (!B) return "";
  if (B.length <= C) return B;
  const E = B.slice(0x0, C),
    F = E.lastIndexOf("\x20");
  return (F > 0x0 ? E.slice(0x0, F) : E) + "…";
}
function r(B) {
  const a6 = x;
  return "tv" === B ? "Série" : "Film";
}
const o = [
    "Dimanche",
    "Lundi",
    "Mardi",
    "Mercredi",
    "Jeudi",
    "Vendredi",
    "Samedi",
  ],
  l = [
    "janvier",
    "février",
    "mars",
    "avril",
    "mai",
    "juin",
    "juillet",
    "août",
    "septembre",
    "octobre",
    "novembre",
    "décembre",
  ];
function i(B) {
  const a8 = a7,
    [C, E, F] = B.slice(0x0, 0xa).split("-").map(Number);
  return new Date(C, (E || 0x1) - 0x1, F || 0x1);
}
function u(B) {
  const a9 = a7,
    C = (E) => E.toString().padStart(0x2, "0");
  return ""
    .concat(B.getFullYear(), "-")
    .concat(C(B.getMonth() + 0x1), "-")
    .concat(C(B.getDate()));
}
function d(B) {
  const aa = a7,
    C = (E) => new Date(E.getFullYear(), E.getMonth(), E.getDate()).getTime();
  return Math.round((C(B) - C(new Date())) / 0x5265c00);
}
function h(B) {
  const ab = a7,
    C = B.length <= 0xa ? i(B) : new Date(B);
  if (Number.isNaN(C.getTime())) return "";
  const E = d(C);
  return 0x0 === E
    ? "Aujourd'hui"
    : -0x1 === E
      ? "Hier"
      : 0x1 === E
        ? "Demain"
        : E > -0x7 && E < 0x7
          ? o[C.getDay()]
          : E < 0x0
            ? "Il y a ".concat(-E, " jours")
            : ""
                .concat(o[C.getDay()], "\x20")
                .concat(C.getDate(), "\x20")
                .concat(l[C.getMonth()]);
}
function f(B) {
  const ac = a7;
  return ""
    .concat(o[B.getDay()], "\x20")
    .concat(B.getDate(), "\x20")
    .concat(l[B.getMonth()]);
}
function m(B) {
  const ad = a7,
    C = n(B);
  if (!C || C <= 0x0) return null;
  if (C < 0x3c) return "".concat(Math.round(C), " min");
  const E = Math.floor(C / 0x3c),
    F = Math.round(C % 0x3c);
  return 0x0 === F
    ? "".concat(E, "\x20h")
    : "".concat(E, " h ").concat(F.toString().padStart(0x2, "0"));
}
function p(B) {
  const ae = a7;
  if (!Number.isFinite(B) || B < 0x0) return "0:00";
  const C = Math.floor(B),
    E = Math.floor(C / 0xe10),
    F = Math.floor((C % 0xe10) / 0x3c),
    G = C % 0x3c,
    H = (I) => I.toString().padStart(0x2, "0");
  return E > 0x0
    ? "".concat(E, ":").concat(H(F), ":").concat(H(G))
    : "".concat(F, ":").concat(H(G));
}
const g = {
  discover: async () =>
    A.get("/browse/discover", { cache: !0x0, cacheTtl: 0x258 }),
  movies: async (B) =>
    A.get("/browse/movies", { params: B, cache: !0x0, cacheTtl: 0x12c }),
  shows: async (B) =>
    A.get("/browse/shows", { params: B, cache: !0x0, cacheTtl: 0x12c }),
  catalog: async (B) =>
    A.get("/browse/catalog", { params: B, cache: !0x0, cacheTtl: 0x12c }),
  genres: async () => A.get("/browse/genres", { cache: !0x0, cacheTtl: 0xe10 }),
  search: async (B) =>
    A.get("/browse/search", { params: { q: B }, cache: !0x1 }),
  show: async (B) =>
    A.get("/browse/".concat(B), { cache: !0x0, cacheTtl: 0x258 }),
  availableSeasons: async (B) =>
    A.get("/browse/".concat(B, "/available-seasons"), {
      cache: !0x0,
      cacheTtl: 0x12c,
    }),
  season: async (B, C) =>
    A.get("/browse/".concat(B, "/season/").concat(C), { cache: !0x1 }),
  async forYou() {
    const af = a7;
    var B;
    return (
      null !=
      (B = (await A.get("/browse/for-you", { cache: !0x0, cacheTtl: 0x384 }))
        .sections)
        ? B
        : []
    ).filter((C) => C.items.length > 0x0);
  },
  async newEpisodes() {
    const ag = a7;
    var B;
    return null !=
      (B = (
        await A.get("/browse/new-episodes", { cache: !0x0, cacheTtl: 0x12c })
      ).items)
      ? B
      : [];
  },
  async similar(B) {
    const ah = a7;
    var C, E;
    const F = await A.get("/browse/".concat(B, "/similar"), {
      cache: !0x0,
      cacheTtl: 0x708,
    });
    return [
      ...(null != (C = F.saga) ? C : []),
      ...(null != (E = F.similar) ? E : []),
    ];
  },
  async cast(B) {
    const ai = a7;
    var C;
    return null !=
      (C = (
        await A.get("/browse/".concat(B, "/credits"), {
          cache: !0x0,
          cacheTtl: 0x708,
        })
      ).cast)
      ? C
      : [];
  },
  async trailerKey(B) {
    const aj = a7;
    var C;
    const E = (F) =>
      A.get("/browse/".concat(B, "/videos"), {
        params: { language: F },
        cache: !0x0,
        cacheTtl: 0x708,
      }).then((G) => {
        const al = aj;
        var H;
        return ((I) => {
          const ak = x;
          var J, K, L;
          const M = I.filter((O) => "YouTube" === O.site && O.key),
            N =
              null !=
              (K =
                null != (J = M.find((O) => "Trailer" === O.type && O.official))
                  ? J
                  : M.find((O) => "Trailer" === O.type))
                ? K
                : M.find((O) => "Teaser" === O.type);
          return null != (L = null == N ? void 0x0 : N.key) ? L : null;
        })(null != (H = G.results) ? H : []);
      });
    return null != (C = await E("fr-FR")) ? C : await E("en-US");
  },
  random: async (B) =>
    (await A.get("/browse/random", { params: B, cache: !0x1, dedupe: !0x1 }))
      .data,
  async calendar(B, C) {
    const am = a7;
    var E;
    return null !=
      (E = (
        await A.get("/browse/calendar", {
          params: { from: B, to: C },
          cache: !0x0,
          cacheTtl: 0x258,
        })
      ).data)
      ? E
      : {};
  },
};
function x(a, b) {
  a = a - 0x128;
  const c = q();
  let d = c[a];
  if (x["FSyhwE"] === undefined) {
    var e = function (h) {
      const i =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      let j = "",
        l = "",
        m = j + e,
        n =
          ("" +
            function () {
              return 0x0;
            })["indexOf"]("\x0a") !== -0x1;
      for (
        let o = 0x0, p, r, s = 0x0;
        (r = h["charAt"](s++));
        ~r && ((p = o % 0x4 ? p * 0x40 + r : r), o++ % 0x4)
          ? (j +=
              n || m["charCodeAt"](s + 0xa) - 0xa !== 0x0
                ? String["fromCharCode"](0xff & (p >> ((-0x2 * o) & 0x6)))
                : o)
          : 0x0
      ) {
        r = i["indexOf"](r);
      }
      for (let t = 0x0, u = j["length"]; t < u; t++) {
        l += "%" + ("00" + j["charCodeAt"](t)["toString"](0x10))["slice"](-0x2);
      }
      return decodeURIComponent(l);
    };
    ((x["hogwlw"] = e), (x["ioiVhY"] = {}), (x["FSyhwE"] = !![]));
  }
  const f = c[0x0];
  x["oqylbo"] !== f && ((x["ioiVhY"] = {}), (x["oqylbo"] = f));
  const g = x["ioiVhY"][a];
  if (g === undefined) {
    const h = function (i) {
      ((this["VbBXfK"] = i),
        (this["qSlqbl"] = [0x1, 0x0, 0x0]),
        (this["HmQVoK"] = function () {
          return "newState";
        }),
        (this["dLpZiF"] =
          "\x5c\x77\x2b\x20\x2a\x5c\x28\x5c\x29\x20\x2a\x7b\x5c\x77\x2b\x20\x2a"),
        (this["BDqzJA"] =
          "\x5b\x27\x7c\x22\x5d\x2e\x2b\x5b\x27\x7c\x22\x5d\x3b\x3f\x20\x2a\x7d"));
    };
    ((h["prototype"]["IGPKAg"] = function () {
      const i = new RegExp(this["dLpZiF"] + this["BDqzJA"]),
        j = i["test"](this["HmQVoK"]["toString"]())
          ? --this["qSlqbl"][0x1]
          : --this["qSlqbl"][0x0];
      return this["AVCMMx"](j);
    }),
      (h["prototype"]["AVCMMx"] = function (i) {
        if (!Boolean(~i)) return i;
        return this["tyGqYf"](this["VbBXfK"]);
      }),
      (h["prototype"]["tyGqYf"] = function (j) {
        for (let k = 0x0, l = this["qSlqbl"]["length"]; k < l; k++) {
          (this["qSlqbl"]["push"](Math["round"](Math["random"]())),
            (l = this["qSlqbl"]["length"]));
        }
        return j(this["qSlqbl"][0x0]);
      }),
      ("" +
        function () {
          return 0x0;
        })["indexOf"]("\x0a") === -0x1 && new h(x)["IGPKAg"](),
      (d = x["hogwlw"](d)),
      (x["ioiVhY"][a] = d));
  } else d = g;
  return d;
}
async function y(B, C, E) {
  const an = a7;
  var F, G;
  const H = (R) =>
      R.episodes
        .filter((U) => U.available)
        .map((U) => U.episode_number)
        .sort((U, V) => U - V),
    I = await g.season(B, C),
    J = H(I),
    K =
      null !=
      (G =
        null == (F = I.episodes.find((R) => R.episode_number === E))
          ? void 0x0
          : F.name)
        ? G
        : null,
    L = J.find((R) => R > E),
    M = J.filter((R) => R < E).pop();
  let N = null != L ? { season: C, episode: L } : null,
    O = null != M ? { season: C, episode: M } : null;
  if (N && O) return { title: K, prev: O, next: N };
  const P = await g.availableSeasons(B).then(
      (R) => R.seasons.slice().sort((U, V) => U - V),
      () => [],
    ),
    Q = async (R, U) => {
      const ao = an;
      if (null == R) return null;
      const V = H(await g.season(B, R)),
        W = "first" === U ? V[0x0] : V[V.length - 0x1];
      return null != W ? { season: R, episode: W } : null;
    };
  return (
    N ||
      (N = await Q(
        P.find((R) => R > C),
        "first",
      ).catch(() => null)),
    O || (O = await Q(P.filter((R) => R < C).pop(), "last").catch(() => null)),
    { title: K, prev: O, next: N }
  );
}
function w(B, C) {
  const ap = a7,
    [E, F] = z.useState(null),
    [G, H] = z.useState(null),
    [I, J] = z.useState(null),
    [K, L] = z.useState(!0x0),
    M = z.useRef(new Map());
  (z.useEffect(() => {
    const aq = ap;
    let O = !0x1;
    return (
      g.availableSeasons(B).then(
        (P) => {
          const ar = aq;
          var Q;
          O || F(null != (Q = P.seasons) ? Q : []);
        },
        () => {
          O || F([]);
        },
      ),
      () => {
        O = !0x0;
      }
    );
  }, [B]),
    z.useEffect(() => {
      const as = ap;
      null !== E &&
        void 0x0 !== C &&
        null === G &&
        (0x0 !== E.length
          ? H(null != C && E.includes(C) ? C : E[0x0])
          : L(!0x1));
    }, [E, C, G]),
    z.useEffect(() => {
      const at = ap;
      if (null == G) return;
      const O = M.current.get(G);
      if (O) return (J({ number: G, data: O }), void L(!0x1));
      let P = !0x1;
      return (
        L(!0x0),
        g.season(B, G).then(
          (Q) => {
            const au = at;
            P || (M.current.set(G, Q), J({ number: G, data: Q }), L(!0x1));
          },
          () => {
            P || (J(null), L(!0x1));
          },
        ),
        () => {
          P = !0x0;
        }
      );
    }, [B, G]));
  const N = z.useCallback(
    (O) => {
      const av = ap;
      M.current.has(O) ||
        g.season(B, O).then(
          (P) => M.current.set(O, P),
          () => {},
        );
    },
    [B],
  );
  return {
    seasons: E,
    selected: G,
    select: H,
    loaded: I,
    loading: K,
    prefetch: N,
  };
}
function b(B) {
  const aw = a7;
  return B.episodes
    .filter((C) => C.available)
    .map((C) => C.episode_number)
    .sort((C, E) => C - E);
}
const v = new Set();
function T(B) {
  const ax = a7;
  return (
    v.add(B),
    () => {
      const ay = ax;
      v.delete(B);
    }
  );
}
function q() {
  const aD = [
    "y3vYCMvUDa",
    "BwfP",
    "l2HPC3rVCNKVC2vYAwvZlW",
    "C2XPy2u",
    "Aw5JBhvKzxm",
    "B2n0B2jYzq",
    "twfYzgK",
    "l2HPC3rVCNKVCMvZDw1LlW",
    "BwvKAwfuExbL",
    "CMvZDwX0CW",
    "Aw5KzxHpzG",
    "DhLWzq",
    "nvrpueXqDG",
    "nLrJB1PeAW",
    "zM9YrwfJAa",
    "yMLUza",
    "l2jYB3DZzs9KAxnJB3zLCG",
    "sMv1zgK",
    "sgLLCG",
    "C2vJDgLVBNm",
    "C2v0DgXLza",
    "AMfUDMLLCG",
    "BwLU",
    "l2f2ywLSywjSzs1ZzwfZB25Z",
    "z2v0vgLTzq",
    "yxzHAwXHyMXL",
    "mJiZoevxEu5QBG",
    "vMvUzhjLzgK",
    "mdOWma",
    "zxbPC29Kzxm",
    "zMLYC3q",
    "DxnLrwzMzwn0",
    "Dg9tDhjPBMC",
    "y2fZDa",
    "zMXVB3i",
    "C29YDa",
    "DxnLuMvM",
    "Cg9W",
    "l2jYB3DZzs9TB3zPzxm",
    "zxbPC29Kzv9UDw1Izxi",
    "l2jYB3DZzs9Nzw5Yzxm",
    "ig1PBG",
    "imk3ia",
    "BwfW",
    "l2jYB3DZzs9JyxrHBg9N",
    "mZm2otu0EhnQvuTM",
    "ANvPBgXLDa",
    "z2v0rNvSBfLLyxi",
    "rgLTyw5JAgu",
    "Dg1KyKLK",
    "qxvQB3vYzcDODwK",
    "C2vHCMnO",
    "mJq0nZCYmgzeseL5tq",
    "u8oPCMLL",
    "ihnHAxnVBNm",
    "DgHLBG",
    "DxnLu3rHDgu",
    "nZKYotm5neLRv3PgDG",
    "Dg9gAxHLza",
    "u2fTzwrP",
    "zMLSDgvY",
    "z2vUCMvZ",
    "BMfTzq",
    "A2v5",
    "C2vWDgvTyNjL",
    "zgLZBwLZC2LUzW",
    "C2fNyq",
    "ANvPBG",
    "C2vHC29UCW",
    "z2v0rgf0zq",
    "msbZywLZB24",
    "C2vHC29U",
    "rgvTywLU",
    "zMLUza",
    "C2v0",
    "igPVDxjZ",
    "l2jYB3DZzs9ZzwfYy2G",
    "l2jYB3DZzs8",
    "AxrLBxm",
    "ChvZAa",
    "z2v0tw9UDgG",
    "y29Uy2f0",
    "igGG",
    "l2jYB3DZzs9ZAg93CW",
    "vhjHAwXLCG",
    "Cg9ZDa",
    "AgfZ",
    "mtC4otC0ouj5vMfWtW",
    "twvYy3jLzgK",
    "ww91vhvIzq",
    "Chv0",
    "thvUzgK",
    "kcGOlISPkYKRksSK",
    "y29UDgvUDeLK",
    "B2zMAwnPywW",
    "y29UC3rYDwn0B3i",
    "l2nYzwrPDhm",
    "l3nPBwLSyxi",
    "mtm2oteZvfPkBxvu",
    "zw4Tvvm",
    "zgf0yq",
    "BgvUz3rO",
    "Axnoyu4",
    "AxngAw5PDgu",
    "l2jYB3DZzs9JywXLBMrHCG",
    "mJfTquz5Buy",
    "z2v0rgf5",
    "l3zPzgvVCW",
    "CNvUDgLTzq",
    "zmoPy2vTyNjL",
    "l3nLyxnVBI8",
    "ChjVz3jLC3m",
    "zw50CNK",
    "vgvHC2vY",
    "BwfYCW",
    "ywrK",
    "DxnLq2fSBgjHy2S",
    "BgfZDeLUzgv4t2y",
    "zSoPDNjPzxi",
    "yxzYAwW",
    "mJiWq3D1veLM",
    "swWGEsbHia",
    "z2v0",
    "yxbWBhK",
    "BNvTyMvYt2ztzwfZB25Z",
    "C2LTAwXHCG",
    "CMvSzwfZzurHDgu",
    "l2HPC3rVCNK",
    "BM92zw1ICMu",
    "mtCYnZyWwfDhDuXq",
    "CM91BMq",
    "zgvSzxrL",
    "l2HPC3rVCNKVD2f0y2HLza",
    "rMLSBq",
    "l2jYB3DZzs9Yyw5KB20",
    "AM9PBG",
    "C2L0zq",
    "BNvTyMvY",
    "l2jYB3DZzs9MB3iTEw91",
    "yw/dU3q",
    "C3bSAxq",
    "DM90zuf2zxjHz2u",
    "l2jYB3DZzs9UzxCTzxbPC29Kzxm",
    "zNiTrLi",
    "y2f0y2G",
    "CgfKu3rHCNq",
    "yxzHAwXHyMXLu2vHC29UCW",
    "BgfZDa",
  ];
  q = function () {
    return aD;
  };
  return q();
}
function S(B) {
  const az = a7;
  v.forEach((C) => C(B));
}
const D = {
  async continueWatching() {
    const aA = a7,
      B = await A.get("/history", {
        params: { inProgress: "1", limit: 0x14 },
        cache: !0x1,
      }),
      C = new Set(),
      E = [];
    for (const F of B) {
      if (null == F.contentId || F.progress < 0x0 || F.progress >= 0.98)
        continue;
      const G = "".concat(F.tmdbId, "-").concat(F.mediaType);
      C.has(G) || (C.add(G), E.push(F));
    }
    return E;
  },
  resume: async (B, C, E) =>
    (
      await A.get("/history/resume/".concat(B), {
        params: null != C && null != E ? { season: C, episode: E } : void 0x0,
        cache: !0x1,
      })
    ).entry,
  resumeInfo: (B) => A.get("/history/resume/".concat(B), { cache: !0x1 }),
  upsert: (B) => A.post("/history", B),
  async dismiss(B, C) {
    const aB = a7;
    S({ type: "dismissing", tmdbId: B, mediaType: C });
    try {
      await A.delete("/history/series/".concat(B), {
        params: { mediaType: C },
      });
    } finally {
      S({ type: "settled", watchedContentId: null });
    }
  },
  async setWatched(B, C) {
    const aC = a7;
    try {
      await A.put("/history/watched", { contentId: B, watched: C });
    } finally {
      S({ type: "settled", watchedContentId: B });
    }
  },
};
export {
  h as a,
  s as b,
  a as c,
  g as d,
  u as e,
  p as f,
  d as g,
  D as h,
  f as i,
  b as j,
  m as k,
  r as l,
  y as m,
  T as o,
  i as p,
  c as t,
  w as u,
};
