const da = a3;
(function (a0, a1) {
  const d9 = a3,
    aF = a0();
  while (!![]) {
    try {
      const aG =
        parseInt("422852BbDWAh") / 0x1 +
        (parseInt("26OqmYtV") / 0x2) * (-parseInt("31473qrBnjs") / 0x3) +
        -parseInt("1878820dYaLqU") / 0x4 +
        -parseInt("2050460GzgLOQ") / 0x5 +
        parseInt("951036tjPkMv") / 0x6 +
        (parseInt("1259657obIjkN") / 0x7) * (-parseInt("24HauHmU") / 0x8) +
        (parseInt("11428173tCnBQd") / 0x9) * (parseInt("10loPyJA") / 0xa);
      if (aG === a1) break;
      else aF["push"](aF["shift"]());
    } catch (aH) {
      aF["push"](aF["shift"]());
    }
  }
})(a2, 0x480d2);
import {
  a as a4,
  j as a5,
  F as a6,
  u as a7,
  e as a8,
  h as a9,
  g as aa,
  A as ab,
  b as ac,
  c as ad,
  k as af,
} from "./index-Urv_iPFs.js";
import {
  d,
  Y as ag,
  D as ah,
  P as ai,
  G as aj,
  Z as ak,
  m as al,
  _ as am,
  $ as an,
  a0 as ao,
  n as ap,
  a1 as aq,
  a2 as ar,
  e as as,
  u as at,
  a3 as au,
} from "./vendor-Cpa6BEPx.js";
import { H as av } from "./hls-DPr1olgh.js";
import { u as aw, p as ax } from "./usePerfReady-CnvtCMUL.js";
import {
  f as ay,
  u as az,
  d as aA,
  h as aB,
  m as aC,
} from "./history-DlO5JKW3.js";
function a3(a, b) {
  a = a - 0xe3;
  const c = a2();
  let d = c[a];
  if (a3["OFatCc"] === undefined) {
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
        let o = 0x0, p, q, r = 0x0;
        (q = h["charAt"](r++));
        ~q && ((p = o % 0x4 ? p * 0x40 + q : q), o++ % 0x4)
          ? (j +=
              n || m["charCodeAt"](r + 0xa) - 0xa !== 0x0
                ? String["fromCharCode"](0xff & (p >> ((-0x2 * o) & 0x6)))
                : o)
          : 0x0
      ) {
        q = i["indexOf"](q);
      }
      for (let s = 0x0, t = j["length"]; s < t; s++) {
        l += "%" + ("00" + j["charCodeAt"](s)["toString"](0x10))["slice"](-0x2);
      }
      return decodeURIComponent(l);
    };
    ((a3["NhukWQ"] = e), (a3["VwKzZa"] = {}), (a3["OFatCc"] = !![]));
  }
  const f = c[0x0];
  a3["UbLuGa"] !== f && ((a3["VwKzZa"] = {}), (a3["UbLuGa"] = f));
  const g = a3["VwKzZa"][a];
  if (g === undefined) {
    const h = function (i) {
      ((this["TrWfOt"] = i),
        (this["XWVvVX"] = [0x1, 0x0, 0x0]),
        (this["CigXot"] = function () {
          return "newState";
        }),
        (this["rctlaS"] =
          "\x5c\x77\x2b\x20\x2a\x5c\x28\x5c\x29\x20\x2a\x7b\x5c\x77\x2b\x20\x2a"),
        (this["zJoifB"] =
          "\x5b\x27\x7c\x22\x5d\x2e\x2b\x5b\x27\x7c\x22\x5d\x3b\x3f\x20\x2a\x7d"));
    };
    ((h["prototype"]["XOWfZW"] = function () {
      const i = new RegExp(this["rctlaS"] + this["zJoifB"]),
        j = i["test"](this["CigXot"]["toString"]())
          ? --this["XWVvVX"][0x1]
          : --this["XWVvVX"][0x0];
      return this["AVWrdQ"](j);
    }),
      (h["prototype"]["AVWrdQ"] = function (i) {
        if (!Boolean(~i)) return i;
        return this["JLRBmT"](this["TrWfOt"]);
      }),
      (h["prototype"]["JLRBmT"] = function (j) {
        for (let k = 0x0, l = this["XWVvVX"]["length"]; k < l; k++) {
          (this["XWVvVX"]["push"](Math["round"](Math["random"]())),
            (l = this["XWVvVX"]["length"]));
        }
        return j(this["XWVvVX"][0x0]);
      }),
      ("" +
        function () {
          return 0x0;
        })["indexOf"]("\x0a") === -0x1 && new h(a3)["XOWfZW"](),
      (d = a3["NhukWQ"](d)),
      (a3["VwKzZa"][a] = d));
  } else d = g;
  return d;
}
import { s as aD, r as aE } from "./subtitleStyle-Di3EhR0Q.js";
const _ = {
    startLevel: 0x0,
    capLevelToPlayerSize: !0x0,
    maxBufferLength: 0x1e,
    maxMaxBufferLength: 0x3c,
    maxBufferSize: 0x1c9c380,
    backBufferLength: 0x1e,
    abrEwmaDefaultEstimate: 0x7a120,
    fragLoadingTimeOut: 0x4e20,
    manifestLoadingTimeOut: 0x3a98,
    fragLoadingMaxRetry: 0x5,
    fragLoadingMaxRetryTimeout: 0xfa0,
    manifestLoadingMaxRetry: 0x5,
    enableWorker: !0x0,
    lowLatencyMode: !0x1,
  },
  F = ["intro", "recap", "credits", "preview"];
function V(a0, a1, aF) {
  const db = da,
    aG = { intro: [], recap: [], credits: [], preview: [] };
  if (!a0 || "object" != typeof a0) return aG;
  for (const aH of F) {
    const aI = a0[aH];
    if (Array.isArray(aI))
      for (const aJ of aI) {
        if (!aJ || "object" != typeof aJ) continue;
        const aK = aJ[a1],
          aL = aJ[aF],
          aM = "number" == typeof aK ? aK : null,
          aN = "number" == typeof aL ? aL : null;
        (null === aM && null === aN) || aG[aH].push({ startMs: aM, endMs: aN });
      }
  }
  return aG;
}
function W(a0) {
  const dc = da;
  var a1;
  const aF = [];
  for (const aG of ["recap", "intro"])
    for (const aH of a0[aG]) {
      if (null === aH.endMs) continue;
      const aI = (null != (a1 = aH.startMs) ? a1 : 0x0) / 0x3e8,
        aJ = aH.endMs / 0x3e8;
      aJ > aI && aF.push({ kind: aG, start: aI, end: aJ });
    }
  return aF;
}
function z(a0) {
  const dd = da;
  return "tv" === a0.mediaType && null != a0.season && null != a0.episode
    ? { season: a0.season, episode: a0.episode }
    : {};
}
const B = {
    enabled: async () =>
      !0x0 ===
      (
        await a4.get("/access", {
          skipAuth: !0x0,
          skipProfile: !0x0,
          cache: !0x0,
          cacheTtl: 0x258,
        })
      ).skipSegmentsEnabled,
    async cached(a0) {
      const df = da,
        a1 = await a4.get("/skip-segments", {
          params: { tmdbId: a0.tmdbId, type: a0.mediaType, ...z(a0) },
          skipAuth: !0x0,
          skipProfile: !0x0,
          timeout: 0x1f40,
        });
      return a1.hit ? W(V(a1.segments, "startMs", "endMs")) : null;
    },
    async fromIntroDb(a0, a1, aF) {
      const dg = da,
        aG = Math.round(0x3e8 * a1),
        aH = { tmdb_id: a0.tmdbId, ...z(a0) };
      aG > 0x0 && (aH.duration_ms = aG);
      const aI = Object.keys(aH)
          .map((aM) => "".concat(aM, "=").concat(aH[aM]))
          .join("&"),
        aJ =
          "undefined" != typeof AbortController ? new AbortController() : null,
        aK = setTimeout(() => (null == aJ ? void 0x0 : aJ.abort()), 0x1770),
        aL = () => (null == aJ ? void 0x0 : aJ.abort());
      (null == aF ? void 0x0 : aF.aborted)
        ? aL()
        : null == aF || aF.addEventListener("abort", aL, { once: !0x0 });
      try {
        const aM = await fetch(
          "".concat("https://api.theintrodb.org/v3/media", "?").concat(aI),
          {
            headers: { Accept: "application/json" },
            referrerPolicy: "no-referrer",
            signal: null == aJ ? void 0x0 : aJ.signal,
          },
        );
        if (!aM["ok"]) return null;
        const aN = V(await aM.json(), "start_ms", "end_ms");
        return (
          (function (aO) {
            const dh = dg;
            return F.some((aP) => aO[aP].length > 0x0);
          })(aN) &&
            a4
              .post("/skip-segments", {
                ...a0,
                durationMs: aG > 0x0 ? aG : null,
                segments: aN,
              })
              .catch(() => {}),
          W(aN)
        );
      } catch (aO) {
        return null;
      } finally {
        (clearTimeout(aK), null == aF || aF.removeEventListener("abort", aL));
      }
    },
  },
  U = {
    background:
      "linear-gradient(180deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.3) 55%, transparent 100%)",
  },
  H = d.memo(function ({
    title: a0,
    subtitle: a1,
    episodeTitle: aF,
    visible: aG,
    focused: aH,
    onBack: aI,
  }) {
    const di = da;
    return a5.jsx("div", {
      className:
        "absolute top-0 left-0 right-0 px-12 pt-8 pb-16 pointer-events-none transition-opacity duration-200 ".concat(
          aG ? "opacity-100" : "opacity-0",
        ),
      style: U,
      children: a5.jsxs("div", {
        className: "flex items-center gap-3",
        children: [
          a5.jsx("button", {
            type: "button",
            onClick: aI,
            className:
              "w-10 h-10 -ml-2 rounded-full flex items-center justify-center pointer-events-auto shrink-0 ".concat(
                aH ? "bg-white text-black" : "text-[rgba(255,255,255,0.82)]",
              ),
            "aria-label": "Retour",
            children: a5.jsx(ag, { size: 0x14 }),
          }),
          a5.jsx("h1", {
            className:
              "text-lg font-semibold text-white leading-tight truncate max-w-[50vw]",
            children: a0,
          }),
          a1 &&
            a5.jsx("span", {
              className:
                "shrink-0 rounded-md bg-[rgba(255,255,255,0.16)] text-white text-xs font-bold px-2 py-0.5",
              children: a1,
            }),
          aF &&
            a5.jsx("span", {
              className: "truncate text-[14px] text-[rgba(255,255,255,0.7)]",
              children: aF,
            }),
        ],
      }),
    });
  }),
  K = d.memo(function ({
    currentTime: a0,
    duration: a1,
    buffered: aF,
    focused: aG,
    scrubTime: aH,
  }) {
    const dj = da,
      aI = null != aH ? aH : a0,
      aJ = (aL) =>
        a1 > 0x0 ? Math.min(Math.max((aL / a1) * 0x64, 0x0), 0x64) : 0x0,
      aK = aJ(aI);
    return a5.jsxs("div", {
      className: "flex items-center gap-4",
      children: [
        a5.jsx("span", {
          className:
            "w-16 text-right text-[13px] font-semibold tabular-nums ".concat(
              null != aH ? "text-white" : "text-[rgba(255,255,255,0.85)]",
            ),
          children: ay(aI),
        }),
        a5.jsx("div", {
          className: "relative flex-1 h-6 flex items-center",
          children: a5.jsxs("div", {
            className:
              "relative w-full rounded-full bg-[rgba(255,255,255,0.18)] ".concat(
                aG ? "h-1.5" : "h-1",
              ),
            children: [
              a5.jsx("div", {
                className:
                  "absolute top-0 left-0 h-full rounded-full bg-[rgba(255,255,255,0.28)]",
                style: { width: "".concat(aJ(aF), "%") },
              }),
              a5.jsx("div", {
                className:
                  "absolute top-0 left-0 h-full rounded-full bg-accent",
                style: { width: "".concat(aK, "%") },
              }),
              a5.jsx("div", {
                className: "absolute top-1/2 rounded-full bg-white ".concat(
                  aG
                    ? "w-[18px] h-[18px] -mt-[9px] -ml-[9px]"
                    : "w-2.5 h-2.5 -mt-[5px] -ml-[5px]",
                ),
                style: { left: "".concat(aK, "%") },
              }),
            ],
          }),
        }),
        a5.jsx("span", {
          className:
            "w-16 text-[13px] font-semibold tabular-nums text-[rgba(255,255,255,0.6)]",
          children: ay(a1),
        }),
      ],
    });
  }),
  q = ["play", "prev", "next"],
  G = {
    background:
      "linear-gradient(0deg, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.5) 55%, transparent 100%)",
  },
  $ = { prev: ao, next: an, episodes: am, subs: al, audio: ak, speed: aj },
  J = d.memo(
    function ({
      isPlaying: a0,
      currentTime: a1,
      duration: aF,
      buffered: aG,
      visible: aH,
      focusRow: aI,
      focusedIndex: aJ,
      scrubTime: aK,
      buttons: aL,
      onActivate: aM,
    }) {
      const dk = da,
        aN = aL.findIndex((aO) => !q.includes(aO["id"]));
      return a5.jsxs("div", {
        "data-player-controls": !0x0,
        className:
          "absolute bottom-0 left-0 right-0 px-12 pb-8 pt-20 pointer-events-none transition-opacity duration-200 ".concat(
            aH ? "opacity-100" : "opacity-0",
          ),
        style: G,
        children: [
          a5.jsx(K, {
            currentTime: a1,
            duration: aF,
            buffered: aG,
            focused: aH && 0x0 === aI,
            scrubTime: aK,
          }),
          a5.jsx("div", {
            className: "flex items-center gap-2 mt-3",
            children: aL.map((aO, aP) => {
              const dl = dk,
                aQ = "player-btn "
                  .concat(
                    aH && 0x1 === aI && aJ === aP ? "is-focused" : "",
                    "\x20",
                  )
                  .concat(aP === aN ? "ml-auto" : "");
              if ("play" === aO["id"]) {
                const aS = a0 ? ah : ai;
                return a5.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => aM(aP),
                    className: aQ,
                    "aria-label": a0 ? "Pause" : "Lecture",
                    children: a5.jsx(aS, { size: 0x16, fill: "currentColor" }),
                  },
                  aO["id"],
                );
              }
              const aR = $[aO["id"]];
              return a5.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => aM(aP),
                  className: aQ,
                  "aria-label": aO.value
                    ? "".concat(aO.label, " : ").concat(aO.value)
                    : aO.label,
                  children: [
                    a5.jsx(aR, { size: 0x12 }),
                    !q.includes(aO["id"]) &&
                      a5.jsx("span", { children: aO.label }),
                    aO.value &&
                      a5.jsx("span", {
                        className: "font-normal opacity-70",
                        children: aO.value,
                      }),
                  ],
                },
                aO["id"],
              );
            }),
          }),
        ],
      });
    },
    function (a0, a1) {
      const dm = da;
      return (
        a0.visible === a1.visible &&
        (!a1.visible ||
          (a0.isPlaying === a1.isPlaying &&
            a0.currentTime === a1.currentTime &&
            a0.duration === a1.duration &&
            a0.buffered === a1.buffered &&
            a0.focusRow === a1.focusRow &&
            a0.focusedIndex === a1.focusedIndex &&
            a0.scrubTime === a1.scrubTime &&
            a0.buttons === a1.buttons))
      );
    },
  );
function Y({ title: a0, wide: a1 = !0x1, onClose: aF, children: aG }) {
  const dn = da;
  return (
    a7(aF),
    a5.jsxs("aside", {
      "data-focus-trap": !0x0,
      className:
        "absolute top-0 right-0 bottom-0 z-20 flex flex-col bg-bg-card border-l border-border px-6 pt-10 pb-8 ".concat(
          a1 ? "w-[440px]" : "w-[340px]",
        ),
      children: [
        a5.jsx("h2", {
          className:
            "font-display text-[22px] font-bold text-text-hero px-3.5 mb-5",
          children: a0,
        }),
        aG,
      ],
    })
  );
}
function Z(a0) {
  const dp = da;
  var a1;
  if (!a0) return;
  const aF =
    null != (a1 = a0.querySelector('[data-current="true"]'))
      ? a1
      : a0.querySelector(".focusable[tabindex]");
  if (!aF) return;
  aF.focus({ preventScroll: !0x0 });
  const aG = aF.closest(".overflow-y-auto");
  aG &&
    (aG.scrollTop =
      aF.offsetTop - aG.clientHeight / 0x2 + aF.offsetHeight / 0x2);
}
function Q({
  title: a0,
  options: a1,
  selectedId: aF,
  onSelect: aG,
  onClose: aH,
}) {
  const dq = da,
    aI = d.useRef(null);
  return (
    d.useEffect(() => {
      const dr = dq;
      Z(aI.current);
    }, []),
    a5.jsx(Y, {
      title: a0,
      onClose: aH,
      children: a5.jsx("div", {
        ref: aI,
        className:
          "relative flex-1 min-h-0 overflow-y-auto hide-scrollbar flex flex-col gap-1",
        children: a1.map((aJ) => {
          const ds = dq,
            aK = aJ["id"] === aF;
          return a5.jsxs(
            a6,
            {
              onSelect: () => aG(aJ["id"]),
              "data-current": aK ? "true" : void 0x0,
              className: "menu-item flex-shrink-0 ".concat(
                aK ? "is-active" : "",
              ),
              children: [
                a5.jsxs("span", {
                  className: "flex-1 min-w-0",
                  children: [
                    a5.jsx("span", {
                      className: "block truncate",
                      children: aJ.label,
                    }),
                    aJ.hint &&
                      a5.jsx("span", {
                        className: "block text-[12px] font-normal opacity-70",
                        children: aJ.hint,
                      }),
                  ],
                }),
                aK &&
                  a5.jsx(ap, {
                    size: 0x10,
                    strokeWidth: 0x3,
                    className: "flex-shrink-0",
                  }),
              ],
            },
            aJ["id"],
          );
        }),
      }),
    })
  );
}
function X({
  contentId: a0,
  season: a1,
  episode: aF,
  onPick: aG,
  onClose: aH,
}) {
  const dt = da;
  var aI, aJ, aK;
  const {
      seasons: aL,
      selected: aM,
      select: aN,
      loaded: aO,
      loading: aP,
      prefetch: aQ,
    } = az(a0, a1),
    aR = d.useRef(null),
    aS = d.useRef(!0x1),
    aT = a8((aY) => aY.antiSpoil);
  d.useEffect(() => {
    const du = dt;
    aS.current || aP || ((aS.current = !0x0), Z(aR.current));
  }, [aP]);
  const aU =
      null !=
      (aI =
        null == aO ? void 0x0 : aO.data.episodes.filter((aY) => aY.available))
        ? aI
        : [],
    aV = new Set(
      null != (aJ = null == aO ? void 0x0 : aO.data.watchedEpisodes) ? aJ : [],
    ),
    aW =
      null != (aK = null == aO ? void 0x0 : aO.data.episodeProgress) ? aK : {},
    aX = aP || (null == aO ? void 0x0 : aO.number) !== aM;
  return a5.jsx(Y, {
    title: "Épisodes",
    wide: !0x0,
    onClose: aH,
    children: a5.jsxs("div", {
      ref: aR,
      className: "flex-1 min-h-0 flex flex-col",
      children: [
        aL &&
          aL.length > 0x1 &&
          a5.jsx("div", {
            "data-row-group": "player-seasons",
            className:
              "flex gap-2 overflow-x-auto hide-scrollbar p-1 -mx-1 mb-3 flex-shrink-0",
            children: aL.map((aY) =>
              a5.jsxs(
                a6,
                {
                  onSelect: () => aN(aY),
                  onFocus: () => aQ(aY),
                  className: "pill ".concat(aY === aM ? "is-active" : ""),
                  children: ["Saison ", aY],
                },
                aY,
              ),
            ),
          }),
        a5.jsxs("div", {
          className:
            "relative flex-1 min-h-0 overflow-y-auto hide-scrollbar flex flex-col gap-1 ".concat(
              aX ? "opacity-40" : "",
            ),
          children: [
            aU.map((aY) => {
              const dv = dt,
                aZ = aY.episode_number,
                b0 = (null == aO ? void 0x0 : aO.number) === a1 && aZ === aF,
                b1 = aW[aZ],
                b2 =
                  b1 && b1.duration > 0x0
                    ? Math.min(0x64, (b1.currentTime / b1.duration) * 0x64)
                    : 0x0;
              return a5.jsxs(
                a6,
                {
                  onSelect: () => {
                    const dw = dv;
                    var b3;
                    return aG(
                      null != (b3 = null == aO ? void 0x0 : aO.number)
                        ? b3
                        : a1,
                      aZ,
                    );
                  },
                  "data-current": b0 ? "true" : void 0x0,
                  className: "menu-item flex-shrink-0 ".concat(
                    b0 ? "is-active" : "",
                  ),
                  children: [
                    a5.jsx("span", {
                      className:
                        "w-6 flex-shrink-0 text-right tabular-nums font-normal opacity-70",
                      children: aZ,
                    }),
                    a5.jsxs("span", {
                      className: "flex-1 min-w-0",
                      children: [
                        a5.jsx("span", {
                          className: "block truncate",
                          children:
                            (!aT || b0 || aV.has(aZ) ? aY.name : null) ||
                            "Épisode ".concat(aZ),
                        }),
                        b2 > 0x0 &&
                          !b0 &&
                          a5.jsxs("span", {
                            className:
                              "block relative h-0.5 mt-1.5 rounded-full overflow-hidden",
                            children: [
                              a5.jsx("span", {
                                className:
                                  "absolute inset-0 bg-current opacity-25",
                              }),
                              a5.jsx("span", {
                                className:
                                  "absolute inset-y-0 left-0 bg-current",
                                style: { width: "".concat(b2, "%") },
                              }),
                            ],
                          }),
                      ],
                    }),
                    b0
                      ? a5.jsx("span", {
                          className:
                            "flex-shrink-0 text-[12px] font-normal opacity-70",
                          children: "En cours",
                        })
                      : aV.has(aZ) &&
                        a5.jsx(ap, {
                          size: 0x10,
                          strokeWidth: 0x3,
                          className: "flex-shrink-0",
                        }),
                  ],
                },
                aZ,
              );
            }),
            !aP &&
              0x0 === aU.length &&
              a5.jsx("p", {
                className: "px-3.5 text-text-secondary text-sm",
                children: "Aucun épisode disponible.",
              }),
          ],
        }),
      ],
    }),
  });
}
function ee({ label: a0, seconds: a1 = 0xa, onPlay: aF, onCancel: aG }) {
  const dx = da,
    aH = d.useRef(null),
    [aI, aJ] = d.useState(a1),
    aK = d.useRef(aF);
  return (
    (aK.current = aF),
    a7(aG),
    a9(aH, !0x0),
    d.useEffect(() => {
      const dy = dx,
        aL = setInterval(() => aJ((aM) => Math.max(0x0, aM - 0x1)), 0x3e8);
      return () => clearInterval(aL);
    }, []),
    d.useEffect(() => {
      const dz = dx;
      0x0 === aI && aK.current();
    }, [aI]),
    a5.jsxs("div", {
      ref: aH,
      "data-focus-trap": !0x0,
      className:
        "absolute right-12 bottom-10 z-20 w-[340px] rounded-xl bg-bg-card border border-border px-6 py-5",
      children: [
        a5.jsx("p", {
          className: "text-text-secondary text-[13px] font-semibold",
          children: "Épisode suivant",
        }),
        a5.jsx("p", {
          className:
            "font-display text-[22px] font-bold text-text-hero leading-tight mt-1",
          children: a0,
        }),
        a5.jsxs("p", {
          className: "text-text-muted text-[13px] mt-1 mb-4",
          children: ["Lecture dans ", aI, " seconde", aI > 0x1 ? "s" : ""],
        }),
        a5.jsxs("div", {
          "data-row-group": "next-episode",
          className: "flex gap-2",
          children: [
            a5.jsxs(a6, {
              onSelect: aF,
              className: "btn btn-primary",
              children: [
                a5.jsx(ai, {
                  size: 0x10,
                  className: "fill-current",
                  strokeWidth: 0x0,
                }),
                "Lire maintenant",
              ],
            }),
            a5.jsx(a6, {
              onSelect: aG,
              className: "btn btn-secondary",
              children: "Annuler",
            }),
          ],
        }),
      ],
    })
  );
}
function te(a0) {
  const dA = da;
  if (!a0) return a0;
  if (/^[a-z][a-z0-9+.-]*:/i.test(a0)) return a0;
  const a1 = (function () {
    const dB = dA;
    if (!/^https?:\/\//.test(aa)) return "";
    try {
      return new URL(aa).origin;
    } catch (aF) {
      return "";
    }
  })();
  return a1
    ? a0.startsWith("/")
      ? a1 + a0
      : "".concat(a1, "/").concat(a0)
    : a0;
}
const ne = {
    getSource: async (a0, a1) =>
      (function (aF) {
        const dE = da,
          aG = (function () {
            let aI = !![];
            return function (aJ, aK) {
              const aL = aI
                ? function () {
                    const dC = a3;
                    if (aK) {
                      const aM = aK.apply(aJ, arguments);
                      return ((aK = null), aM);
                    }
                  }
                : function () {};
              return ((aI = ![]), aL);
            };
          })(),
          aH = aG(this, function () {
            const dD = a3;
            if (aH.bind().toString().indexOf("\x0a") !== -0x1) return;
            return aH
              .toString()
              .search("(((.+)+)+)+$")
              .toString()
              .constructor(aH)
              .search("(((.+)+)+)+$");
          });
        return (
          aH(),
          "subtitles" in aF
            ? {
                ...aF,
                url: te(aF.url),
                subtitles: aF.subtitles.map((aI) => ({
                  ...aI,
                  url: te(aI.url),
                })),
              }
            : { ...aF, url: te(aF.url) }
        );
      })(
        await a4.get("/streaming/source/".concat(a0), {
          params: a1,
          cache: !0x1,
        }),
      ),
  },
  re = [];
function se() {
  const dF = da;
  var a0, a1;
  return null !=
    (a1 = null == (a0 = ac.getState().user) ? void 0x0 : a0.preferences)
    ? a1
    : {};
}
function ae(a0) {
  const dG = da;
  return (
    a0.lang.toLowerCase().startsWith("fr") || /vf|fran|french/i.test(a0.label)
  );
}
function le(a0) {
  const dH = da;
  return a0.preferredAudioLang
    ? "fr" === a0.preferredAudioLang
      ? "VF"
      : "VO"
    : a8.getState().audioLang;
}
function oe(a0) {
  const dI = da;
  return a8.getState().subtitlesForced
    ? "auto"
    : "off" === a0.preferredSubtitleLang
      ? "off"
      : a0.preferredSubtitleLang
        ? "full"
        : "auto";
}
function ce(a0) {
  const dJ = da;
  var a1;
  return null != (a1 = a0.forced)
    ? a1
    : /\((auto|forced|forcé|forcée)\)/i.test(a0.label);
}
function ue(a0) {
  const dK = da;
  if (a0.preferredSubtitleLang && "off" !== a0.preferredSubtitleLang)
    return a0.preferredSubtitleLang;
  const a1 = a8.getState().subtitleLang;
  return "off" !== a1 ? a1 : "fr";
}
function ie(a0) {
  const dL = da;
  return "".concat(String(a0).replace(".", ","), "x");
}
const de = [0.5, 0.75, 0x1, 1.25, 1.5, 0x2].map((a0) => ({
  id: String(a0),
  label: 0x1 === a0 ? "Normale" : ie(a0),
}));
function a2() {
  const fb = [
    "BgvUz3rO",
    "zM9UDc1KAxnWBgf5ihrLEhqTwZiYChHDigzVBNqTyM9Szcb0zxH0lxrLEhqTAgvYBYbWEc0ZlJuGBwiTnq",
    "y29UC3rYDwn0B3i",
    "yMCTyMCTChjPBwfYEsbIB3jKzxiGyM9YzgvYlwjVCMrLCI1ZDwj0BguGCM91BMrLzc1SzYbWltqGDY1MDwXSig1IltCGzM9UDc1TB25VihrLEhqTEhmGDgv4Dc1Szwz0",
    "rxjYzxvYigrLigXLy3r1CMu",
    "u1jdx05pvf9tvvbqt1juruqGkgzVCM1HDcbUB24GC3vWCg9YDmoPkq",
    "ywjZB2X1DguGyM90Dg9TltaGBgvMDc0WihjPz2H0ltaGChGTmtiGCgiTocbWDc0YmcbWB2LUDgvYlwv2zw50CY1UB25LihrYyw5ZAxrPB24TB3bHy2L0EsbKDxjHDgLVBI0YmdaG",
    "y2XVC2vZDa",
    "CMvWBgfJzq",
    "Dg1KyKLK",
    "Bxv0zwq",
    "DhLWzq",
    "tKvuv09ss19fuLjpuG",
    "tgvJDhvYzsbPBxbVC3nPyMXL",
    "mte0mJGXnZn0q25cuwq",
    "yxvKAw9myw5N",
    "C2vLA2vK",
    "zM9UDc1KAxnWBgf5ihrLEhqTwZiYChHDigzVBNqTyM9Szcb0zxH0lxrLEhqTAgvYBYbSzwfKAw5NlxrPz2H0ig10lte",
    "Dgv4Dc10zxH0lxnLy29UzgfYEsbTyI03ihrLEhqTwZe1ChHDigXLywrPBMCTCMvSyxHLza",
    "C3vIDgL0BgvZ",
    "zM9YrwfJAa",
    "AhzJmq",
    "C2v0qxvKAw9uCMfJAW",
    "ChjLDG",
    "C3rYAw5NAwz5",
    "vML0zxnZzsbKzsbSzwn0DxjL",
    "ywn0AxzLrwXLBwvUDa",
    "yMXVy2SGDhj1BMnHDgu",
    "ANn4CW",
    "CMvTB3zLtgv2zwW",
    "CgLSBca",
    "CMvJyxa",
    "p3nLyxnVBJ0",
    "yMX1CG",
    "ChjLDMvUDerLzMf1Bhq",
    "C2v0u3vIDgL0BgvZrw5HyMXLza",
    "B2zM",
    "B2jQzwn0",
    "Dgv4Dc10zxH0lxnLy29UzgfYEsbICMvHAY1HBgW",
    "ywjVCNq",
    "iokaLca",
    "y2f0y2G",
    "Bw9Kzq",
    "qxjYB3Dmzwz0",
    "Ac0XlJu",
    "qw5UDwXLCG",
    "DMLKzw9dB2rLyW",
    "zxbPC29KzvbYB2DYzxnZ",
    "DgHLBG",
    "mJzpCw1zDfy",
    "Dgv4Dc1ZDgf0DxmTzxjYB3iGDgv4Dc1BmtnWEf0GzM9UDc1Zzw1PyM9SzcbTyI00",
    "rw4Gy291CNm",
    "yw5VBNLTB3vZ",
    "zNvUy3rPB24",
    "C2XPy2u",
    "C3rHCNrFBxm",
    "zw5Ktxm",
    "zMXLEcbNyxaTmG",
    "qxjYB3DsAwDODa",
    "W4LWAxnVzguGC3vPDMfUDa",
    "BwfPBG",
    "DMLKzw8VBxa0oYbJB2rLy3m9iG",
    "qxvKAw8",
    "Dgv4Dc10zxH0lxnLy29UzgfYEsb0zxH0lvSXm3b4xsbMB250lxnLBwLIB2XK",
    "BM93",
    "yMXVy2SGCMvSyxrPDMuGAc0WlJuGBxqTms41ihjVDw5KzwqTzNvSBcbVDMvYzMXVDY1OAwrKzw4",
    "B2zMC2v0vg9W",
    "Dgv4Dc13AgL0zq",
    "zMLUzeLUzgv4",
    "qxvJDw4GW6LWAxnVzguGzgLZCg9UAwjSzs4",
    "ywjZB2X1DguGDg9WltaGBgvMDc0WigGTzNvSBcbYB3vUzgvKlwz1BgWGyMCTywnJzw50",
    "CgXHEwvYlwj0BIa",
    "seXtig5VBIbZDxbWB3j0W6KGCgfYignLig5HDMLNyxrLDxi",
    "C2TPCfnLz21LBNrZrw5HyMXLza",
    "Bg9HzgvKBwv0ywrHDge",
    "D2HPDgvZCgfJzs1WCMuTBgLUzsbSzwfKAw5NlvSXlJm1xsbTyxGTDY1BodaLxq",
    "B2zMC2v0sgvPz2H0",
    "CMvSyxrPDMuGzMXLEc0Xig1PBI1OltaGB3zLCMzSB3CTEs1HDxrVigHPzguTC2nYB2XSyMfYigzSzxGGzMXLEc1JB2WGz2fWlteG",
    "ihnLy29Uzgu",
    "DMLKzw8",
    "Dhj1BMnHDguGDgv4Dc1BmtrWEf0GDgv4Dc1BCMDIysGYntuSmJu1ldi1nsWWlJCPxq",
    "rxnJyxbL",
    "yM9KEq",
    "yMfJA2rYB3bqyxrO",
    "y3vLy2HHBMDL",
    "y3vYCMvUDfrPBwu",
    "yxr0ywnOtwvKAwe",
    "rw50zxi",
    "zMLUza",
    "zgf0yq",
    "y2fSBa",
    "A2v5",
    "ywjZ",
    "ms4XnwvT",
    "ugfZC2vYigXLihldQwnHCa",
    "yxvKAw9dB2rLyW",
    "ChjLzMvYCMvKqxvKAw9myw5N",
    "W4LWAxnVzgvZ",
    "C2v0u3vIDgL0BgvZrM9Yy2vK",
    "zw5K",
    "Dgv4DfrYywnRCW",
    "BwWTyxv0BW",
    "Dg9Nz2XLugXHEq",
    "W4LWAxnVzguGChldQwpdQwrLBNq",
    "AgLUDa",
    "D2f0y2HLzevWAxnVzgvZ",
    "BgLUzwfYlwDYywrPzw50kdbKzwCSihjNyMeOmcWGmcWGmcWGmc44nsKGmcuSihjNyMeOmcWGmcWGmcWGmc41ksa1nsuSihrYyw5ZCgfYzw50ideWmcuP",
    "C2HVDW",
    "BgfUzW",
    "ugfZC2fNzxmGzw4GBgfUz3vLimoPDhjHBMFdQhjLlcbMCMfUW6DHAxmGzw4GvK8",
    "y2fJAgvK",
    "kcGOlISPkYKRksSK",
    "Dgv4Dc10zxH0lw11DgvKihrLEhqTwZeZChHDig10lteGBwiTna",
    "yNv0Dg9UCW",
    "q09erv8",
    "zM9UDc1UB3jTywWGB3bHy2L0Es03ma",
    "lMzVy3vZywjSzvT0ywjPBMrLEf0",
    "C3bLzwq",
    "CMvTB3zLqxr0CMLIDxrL",
    "BMv4Dc1LCgLZB2rL",
    "u2fPC29Uia",
    "DY0XnIb0zxH0lxjPz2H0ihrLEhqTwZeZChHDigzVBNqTC2vTAwjVBgqGDgfIDwXHCI1UDw1Zia",
    "Ahr0Chm6lY9HCgKUDgHLAw50CM9KyI5VCMCVDJmVBwvKAwe",
    "Agv2mq",
    "zNjVBvn0yxj0",
    "yxyWmq",
    "yxvKAw9uCMfJA3m",
    "l3n0CMvHBwLUzY9ZB3vYy2uV",
    "ugf1C2u",
    "Dw5KzwzPBMvK",
    "twvKAwfszxDPBMq",
    "imk3ieu",
    "DxnLq2fSBgjHy2S",
    "vvjmigLUy29UBNvL",
    "y29UDgfPBMvY",
    "C2nYB2XSvg9W",
    "C2v0u3vIDgL0Bgvmyw5N",
    "ChjLzMvYzw5Jzxm",
    "CgXHEq",
    "y3vYCMvUDenVBg9Y",
    "y29Uy2f0",
    "zM9UDc1KAxnWBgf5ihrLEhqTmNHSigzVBNqTyM9Szcb0zxH0lxrLEhqTAgvYBYbTyI0X",
    "yMXVy2SGDgv4Dc1BmtjWEf0GzM9UDc1UB3jTywWGB3bHy2L0Es03ma",
    "y3jLzgL0CW",
    "qMfJA3nWywnL",
    "ywXS",
    "C3rHCNrZv2L0Aa",
    "zw50CMLLCW",
    "ywrKrxzLBNrmAxn0zw5LCG",
    "BNvTyMvY",
    "DY1BndqWChHD",
    "tuvesufFrvjst1i",
    "CM91BMq",
    "twvKAwfgyxn0rM9YD2fYza",
    "C3rLCa",
    "ywjZB2X1DguGAw5ZzxqTmcb3lwz1BgWGAc1MDwXSig9IAMvJDc1JB250ywLUigjNlwjSywnR",
    "zNvSBa",
    "CMvZDw1L",
    "zMXLEc0Xig1PBI1OltaGzMXLEcbMBgv4lwnVBa",
    "C3jJ",
    "ywjZB2X1DguGAw5ZzxqTmcbMBgv4igzSzxGTy29SigL0zw1ZlwnLBNrLCIbQDxn0Awz5lwnLBNrLCIbNyxaTnsbWB2LUDgvYlwv2zw50CY1UB25L",
    "CgXHEwvYlxnLyxnVBNm",
    "z2v0u291CMnL",
    "ugLZDguG",
    "ChjLDMLLDW",
    "Dg9mB3DLCKnHC2u",
    "q2v0DguGC291CMnLig5LihbLDxqGCgfZimoQDhjLigX1zsbZDxiGBcDHChaGvfyGCg91CIbSzsbTB21LBNqU",
    "q2v0DguGDMLKW6LVigvZDcbLBMnVzmoPzsbLBIbbvJeUienLignVzgvJigrLBwfUzguGDw4GzmoPy29KzxvYihldQwnLBNqGkenOCM9Tzsa5mcSGB3uGAgfYzhDHCMuGqvyXks4Gq29KzwnZigtdQxrLy3tdQxmGoIa",
    "C3rHDhvZ",
    "rvjst1i",
    "yxzHAwXHyMXL",
    "CxvLCNLtzwXLy3rVCG",
    "BwvTBW",
    "C2vLAW",
    "AxnmB2fKAw5N",
    "AxngAw5PDgu",
    "rxzLBNrZ",
    "AxnszwfKEq",
    "ugfZC2vYigXLigFdQw7dQxjPCxvL",
    "ChvZAa",
    "C3rYzwfR",
    "DM9SDw1L",
    "zhvYyxrPB24",
    "CMvJB3zLCK1LzgLHrxjYB3i",
    "zw5HyMXLza",
    "ywn0AxzLq3vLCW",
    "DxnLuMvM",
    "C2vHC29U",
    "qvvesu9Fvfjbq0TFu1Djveniruq",
    "DY1BmtHWEf0GAc1BmtHWEf0Glw10lvS5ChHDic1TBc1Boxb4xq",
    "zM9Yy2vK",
    "qvvesu9Fvfjbq0Ttx1vqrefuruq",
    "C2vHCMnO",
    "zgv0ywnOtwvKAwe",
    "yw50AvnWB2LS",
    "l3bYB2zPBgvZl2fJDgL2zs9WCMvMzxjLBMnLCW",
    "tM9YBwfSzq",
    "DgvZDa",
    "DxnLrwzMzwn0",
    "jMvWAxnVzgu9",
    "BMfTzq",
    "ywjZB2X1DguGAw5ZzxqTEs0WigXLzNqTmcbIzY1JDxjYzw50",
    "C3bHy2uTEs0XlJu",
    "zgvMyxvSDfbSyxLIywnRuMf0zq",
    "BwfW",
    "C3vIDgL0BgvZrM9Yy2vK",
    "A2v5zg93BG",
    "zw5Kzwq",
    "DMfSDwu",
    "qxjYB3DvCa",
    "AxntDxbWB3j0zwq",
    "Aw5KzxG",
    "q2HHCMDLBwvUDokaPG",
    "zM9JDxm",
    "q2v0DguGDMLKW6LVigvZDcbLBMnVzmoPzsbLBIbirvzdicHilJi2nsKUienLignVzgvJig5LigzVBMn0Aw9UBMuGueftihn1CIbdAhjVBwuGlYbgAxjLzM94igrLC2T0B3aGC2fUCYbLEhrLBNnPB24GCgf5yw50zs4Gu3vYiefUzhjVAwqGvfyGkgnPyMXLihbYB2qPimoNysbTyxjJAgvYysbUyxrPDMvTzw50icHOyxjKD2fYzsbKzwnVzguPlIbfBIbHDhrLBMrHBNqSihrLC3rLihvUigf1DhjLigzPBg0GB3uGCMuTzw5JB2rLignLBhvPlwnPigvUieGUmJy0igpdThtdQsbIywnRzw5KlG",
    "yNrUigj0BI1ZzwnVBMrHCNK",
    "tuvesufFqvruquniruq",
    "mZe0nZnXCKjUANm",
    "C29Tzq",
    "zM9JDxnsB3C",
    "AgL0",
    "qujpuLrfrcaOBgvJDhvYzsbPBNrLCNjVBxb1zsK",
    "Dgv4Dc1BCMDIysGYntuSmJu1ldi1nsWWlJGYkv0",
    "lM0ZDtG",
    "zM9JDxnLzeLUzgv4",
    "BwLU",
    "AxmTzM9JDxnLza",
    "mti1oty1n29IswPRtG",
    "ywjZB2X1DguGDg9WltaGBgvMDc0WihjPz2H0ltaGChGTmtiGChqTocbWyI0XnIbWB2LUDgvYlwv2zw50CY1UB25LihrYyw5ZAxrPB24TB3bHy2L0EsbKDxjHDgLVBI0YmdaG",
    "Bg9Hza",
    "tgvJDgv1CG",
    "rgLHz25VC3rPyW",
    "y2fUugXHEvr5Cgu",
    "yxvKAw9uCMfJAW",
    "DhjHy2S",
    "yNrUigj0BI1WCMLTyxj5",
    "zMXLEcbNyxaTmW",
    "BwvUDs1PDgvTigzSzxGTC2HYAw5RltaG",
    "zML4zwqGAw5ZzxqTmcbIzY1IBgfJAYbVDMvYzMXVDY1OAwrKzw4",
    "BgLUzwfYlwDYywrPzw50kde4mgrLzYWGCMDIysGWlcaWlcaWlcaWlJCPidaLlcbYz2jHkdaSidaSidaSidaUmYKGntuLlcb0CMfUC3bHCMvUDcaXmdaLkq",
    "tgvJDhvYzsbKyw5Zia",
    "yNv0Dg9U",
    "DMLZAwjSzq",
    "zMXLEc0Xig1PBI13lta",
    "Ac0X",
    "Cgf1C2vK",
    "C3vIDgL0Bgvmyw5N",
    "B3bHy2L0Es0W",
    "Cgf1C2u",
    "qxv0BW",
    "zML4zwqGAw5ZzxqTmcbIzY1IzY1WCMLTyxj5ihrLEhqTDgv4Dc1WCMLTyxj5igzSzxGGAxrLBxmTy2vUDgvYigP1C3rPzNKTy2vUDgvYihb4lteYihb5lteYig92zxjMBg93lxKTyxv0BW",
    "BgLUzq",
    "ChjLzMvYCMvKu3vIDgL0Bgvmyw5N",
    "ywjZB2X1DguGAw5ZzxqTmcbIzY1JDxjYzw50ig9WywnPDhKTmJu",
    "zxbPC29Kzq",
    "u291CY10AxrYzxm",
    "yMCTyMCTy2fYzcbIB3jKzxiGyM9YzgvYlwjVCMrLCIbYB3vUzgvKlxHSihb4lteWihb5ltKGBwf4lxCTmNHSihCTzNvSBcbMBgv4igzSzxGTy29SigL0zw1ZlwnLBNrLCIb0zxH0lwnLBNrLCG",
    "ChjVz3jLC3m",
    "yxv0B3bSyxLozxH0rxbPC29Kzq",
    "l2fJy2vZCW",
    "z2v0",
    "yxnPzgu",
    "z2v0vgLTzq",
    "qxvJDw4Gy29KzwmGC3vWCg9YDmoPihbHCIbJzsbUyxzPz2f0zxvYlIbdB2rLy3mGzmoPDgvJDmoPCYa6ia",
    "ANn4",
    "zMXLEcbPDgvTCY1Jzw50zxiGz2fWltm",
    "zMXLEc1ZAhjPBMSTma",
    "AxmTywn0AxzL",
    "ywjZB2X1DguGCMLNAhqTmtiGyM90Dg9TlteWihOTmJaGDY1BmZqWChHDihjVDw5KzwqTEgWGyMCTyMCTy2fYzcbIB3jKzxiGyM9YzgvYlwjVCMrLCIbWEc02ihb5ltu",
    "ywjZB2X1DguGBgvMDc0WihjPz2H0ltaGzMXLEcbMBgv4lwnVBcbPDgvTCY1Jzw50zxiGz2fWlteGChGTmtyGDgv4Dc1Jzw50zxiGCg9PBNrLCI1LDMvUDhmTBM9Uzq",
    "w2rHDgeTy3vYCMvUDd0IDhj1zsjD",
    "rmoPC2fJDgL2W6LZ",
    "Bgv2zwXZ",
    "BgfZDef0",
    "C2nYDwjuAw1L",
    "mJriyxviBvu",
    "C3vICW",
    "DxnLCG",
    "zhvYyxrPB25FBxm",
    "B3rOzxi",
    "tKvuv09ssYaOCSoPC2vHDsK",
    "y3vYCMvUDfbYB2zPBgu",
    "yxbWBgLJyxrPB24VANnVBG",
    "BgfIzwW",
    "tufosuzfu1rFuefsu0ve",
    "Cg9ZDa",
    "zxjYB3i",
    "AM9PBG",
    "zgvZDhjVEq",
    "C29YDa",
    "CMvTB3zLrxzLBNrmAxn0zw5LCG",
    "Aw5KzxHpzG",
    "Aw5JBhvKzxm",
    "C3rHCNrmB2fK",
    "rxjYB3juExbLCW",
    "CMvSyxrPDMuGzMXLEc0Xig1PBI1OltaGB3zLCMzSB3CTEs1HDxrVigHPzguTC2nYB2XSyMfYigzSzxGGzMXLEc1JB2WGz2fWlte",
    "DxjS",
    "ANnVBG",
    "uMv0B3vY",
    "rxjYzxvYihldQxnLyxuGka",
    "rLjbr19mt0feruq",
    "yMLUza",
    "ywjZB2X1DguGDg9WltaGBgvMDc0WigGTzNvSBcbYB3vUzgvKlwz1BgWGyMCTw3jNyMeOmJu1ldi1nsWYntuSmc4YocLD",
    "ywjZB2X1DguGDg9WltaGCMLNAhqTmcbIB3r0B20Tmcb6ltiWigzSzxGGzMXLEc1JB2WGyMCTyMCTy2fYzcbIB3jKzxiTBcbIB3jKzxiTyM9YzgvYihb4ltyGChqTmtaGCgiToca",
    "C3rHCNq",
    "ywjZB2X1DguGDg9WlteVmIbYB3vUzgvKlwz1BgWGyMCTD2HPDguG",
    "Dgv4Dc10zxH0lw11DgvKihrLEhqTwZeYChHDig1Iltm",
    "BwvKAwfuExbL",
    "revdt0rficHJB2rLyYbPBNzHBgLKzsK",
    "zMXLEcbNyxaTmIbVDMvYzMXVDY14lwf1Dg8GAgLKzs1Zy3jVBgXIyxiGCc0Xic1TEc0Xig1IltmGzMXLEc1ZAhjPBMSTma",
    "CMvSyxrPDMuGDY1MDwXSihjVDw5KzwqTzNvSBcbIzY1BCMDIysGYntuSmJu1ldi1nsWWlJe4kv0G",
    "C3bPBM5LCG",
    "Dhj1zq",
    "Bw91C2vTB3zL",
    "zw5Kx21Z",
    "y29Kzq",
    "Bg9HzfnVDxjJzq",
    "yxvKAw8",
    "Dgv4Dc10zxH0lxnLy29UzgfYEq",
    "zMXLEcbPDgvTCY1Jzw50zxiGz2fWltq",
    "otuXmdm2DgPqA012",
    "C3rHDgu",
    "BwvZC2fNzq",
    "Dgv4Dc1BmtnWEf0GzM9UDc1Zzw1PyM9Szcb0zxH0lvTYz2jHkdi1nsWYntuSmJu1ldaUnYLD",
    "AxnuExbLu3vWCg9YDgvK",
    "DY02igzSzxGTC2HYAw5RltaGDgv4Dc1YAwDODcb0ywj1BgfYlw51BxmGzM9UDc1UB3jTywWGB3bHy2L0Es03ma",
    "DY0XncbOlte0ihjVDw5KzwqTzNvSBcbIzY1IzY1LBgv2yxrLzcbMBgv4igL0zw1ZlwnLBNrLCIbQDxn0Awz5lwnLBNrLCIbTyI01",
    "DgfYz2v0",
    "ndiYoduYqMjev0fO",
    "CgXHEwvYlxnRAxaG",
    "C3bHBG",
    "DY1BmZqWChHD",
    "Bg9Hzen1CNjLBNrvC2vY",
    "C2LNBMfS",
    "lM92zxjMBg93lxKTyxv0BW",
    "Cg9ZDgvYugf0Aa",
    "yxv0BW",
    "BMv4Da",
    "zMXLEcbPDgvTCY1Jzw50zxiGz2fWltiGBxqTmW",
    "DgLTzxi",
    "Dgv4Dc1BCMDIysGYntuSmJu1ldi1nsWWlJG1kv0",
    "tgLYzsbTywLUDgvUyw50",
    "CgXHEwjHy2TsyxrL",
    "mtbSB1b5sKe",
    "A2v5q29Kzq",
    "zMXLEc1ZAhjPBMSTmcb0zxH0lvSXmNb4xsbMB250lw5VCM1HBcbVCgfJAxr5ltCW",
    "r29cywnR",
    "mtG3odGYmgrzyuXXvq",
    "DxbZzxj0",
    "A2LUza",
    "DgLTzxvWzgf0zq",
    "Aw50CM8",
    "zgv0ywLSCW",
    "DxnLu3rHDgu",
    "yNvMzMvYzwq",
    "idOG",
    "zxbPC29Kzv9UDw1Izxi",
    "zMLSBc1JDxjYzw50",
    "ywjVCNrLza",
    "qxjYB3DeB3DU",
    "y3vYCMvUDa",
    "C2v0qxvKAw9myw5N",
    "Chv0",
    "zgvMyxvSDa",
    "ChjVzMLSzxm",
    "ksbZDxiG",
    "yxbWBhK",
    "B3bHy2L0Es0Xmda",
    "CMvSyxrPDMuGzMXLEc0XigGTnIbMBgv4igL0zw1ZlwnLBNrLCG",
    "DxnLtwvTBW",
    "C2vLA2LUzW",
    "u291CMnLig5VBIbWCMLZzsbLBIbJAgfYz2u",
    "DY0XmcbOlteWic1TBc0YihjVDw5KzwqTzNvSBcbMBgv4igL0zw1ZlwnLBNrLCIbQDxn0Awz5lwnLBNrLCIbWB2LUDgvYlwv2zw50CY1HDxrVihnOCMLUAY0Wia",
    "Dg9tDhjPBMC",
    "q2v0DguGywrYzxnZzsbUzsbJB3jYzxnWB25KimoGigf1y3vUihrPDhjLlG",
    "DgL0Bgu",
    "vgL0CMuGAw50CM91DMfIBgu",
    "rxjYzxvYig3dQwrPysaO",
    "Dgv4Dc10zxH0lxbYAw1HCNKGC2HYAw5RltaGBwLUlxCTwZeWmhb4xq",
    "z2v0u3rHDgu",
    "l3nRAxaTC2vNBwvUDhm",
    "C2v0txv0zwq",
    "BM8TCMvMzxjYzxi",
    "CMvMCMvZAfrPBwu",
    "twvKAwffCNjVCIa",
    "Dgv4Dc1SzYbMB250lxnLBwLIB2XKihrLEhqTD2HPDguGBgvHzgLUzY10AwDODcb0CNvUy2f0zsbTyxGTDY1Bntb2D10",
    "AxnqBgf5Aw5N",
    "Dgv4Da",
    "Bwf4",
    "B3jPz2LU",
    "yxbWBgLJyxrPB24VDM5KlMfWCgXLlM1WzwD1CMW",
    "C3rVCfbYB3bHz2f0Aw9U",
    "zxbPC29Kzxm",
    "zgL2",
    "C3rYAw5N",
    "W4LWAxnVzguG",
    "C2HYAw5RltaGCM91BMrLzc1TzcbIzY1BCMDIysGYntuSmJu1ldi1nsWWlJe2kv0GDgv4Dc13AgL0zsb0zxH0lxHZigzVBNqTyM9SzcbWEc0Yihb5ltaUnq",
    "l3bSyxLLCI8",
    "DY0YlJuGAc0YlJuGlw10lvS1ChHDic1TBc1Bnxb4xq",
    "CMvZB2X2zq",
    "CgXHEwLUzW",
    "u3bHy2vIyxi",
    "AgfZ",
    "mJa1mdq2meD6z0Xpuq",
    "B3bHy2L0Es00ma",
    "C3rHCNrnCW",
    "ks4Gq29KzwmGB3uGC2vNBwvUDcbPBNzHBgLKzs4",
    "tgvJDhvYzq",
    "C2vNBwvUDhm",
    "D2fPDgLUzW",
    "zNjVBuLUDhjVrgi",
    "ChGTmY41ihrLEhqTDgv4Dc1ZzwnVBMrHCNKGDgv4Dc1ZBq",
    "zMLSDgvY",
    "zgLZywjSzwq",
    "A2v5CW",
    "DY0XnIb0zxH0lvSXm3b4xsbMB250lxnLBwLIB2XKihrHyNvSyxiTBNvTCYb0zxH0lvTYz2jHkdi1nsWYntuSmJu1ldaUnILD",
    "y2XPzw50sgvPz2H0",
    "AxnbCNjHEq",
    "Dw5RBM93BG",
    "AgLKzgvU",
    "rxjYzxvYigrLignOyxjNzw1LBNq",
    "yMCTD2HPDguGDgv4Dc1IBgfJAW",
    "BgLZDa",
    "zMv0y2GTC291CMnL",
    "zMf0ywW",
    "vML0zxnZzq",
  ];
  a2 = function () {
    return fb;
  };
  return a2();
}
function fe() {
  const dM = da;
  var a0, a1, aF, aG, aH, aI, aJ, aK, aL, aM;
  const { id: aN } = aq(),
    [aO] = ar(),
    aP = as(),
    aQ = aO.get("season"),
    aR = aO.get("episode"),
    aS = d.useRef(null),
    [aT, aU] = d.useState(null),
    [aV, aW] = d.useState(null),
    aX = null != (a0 = null == aV ? void 0x0 : aV.url) ? a0 : null,
    [aY, aZ] = d.useState(() => le(se())),
    [b0, b1] = d.useState(() => oe(se())),
    [b2, b3] = d.useState(() => ue(se())),
    [b4, b5] = d.useState(null),
    [b6, b7] = d.useState(() => aD(aE(se()))),
    [b8, b9] = d.useState([]),
    [ba, bb] = d.useState(0x1),
    bc = d.useRef(!0x1 !== se().autoplayNextEpisode);
  d.useEffect(() => {
    let cz = !0x1;
    return (
      (async () => {
        const dN = a3;
        var cA, cB, cC, cD, cE;
        const [, cF] = await Promise.all([
          ac.getState().loadCurrentUser(),
          ax.list().catch(() => null),
        ]);
        if (cz) return;
        const cG =
            null == (cA = ad.getState().currentProfile) ? void 0x0 : cA["id"],
          cH =
            null !=
            (cD =
              null == (cB = null == cF ? void 0x0 : cF.profiles)
                ? void 0x0
                : cB.find((cJ) => cJ["id"] === cG))
              ? cD
              : null == (cC = null == cF ? void 0x0 : cF.profiles)
                ? void 0x0
                : cC[0x0],
          cI = {
            ...se(),
            ...(null != (cE = null == cH ? void 0x0 : cH.preferences)
              ? cE
              : {}),
          };
        (aZ(le(cI)),
          b1(oe(cI)),
          b3(ue(cI)),
          b7(aD(aE(cI))),
          (bc.current = !0x1 !== cI.autoplayNextEpisode));
      })(),
      () => {
        cz = !0x0;
      }
    );
  }, []);
  const [bd, bf] = d.useState(null),
    [bg, bh] = d.useState(!0x1),
    [bi, bj] = d.useState(null),
    [bk, bl] = d.useState(!0x0),
    bm = d.useRef(!0x0),
    bn = d.useRef(null),
    [bo, bp] = d.useState(0x0),
    bq = d.useRef(0x0),
    [br, bs] = d.useState(0x0),
    bu = d.useRef(0x0),
    bv = d.useCallback((cz, cA) => {
      const dO = dM;
      ((bq.current = cz), (bu.current = cA), bp(cz), bs(cA));
    }, []),
    [bw, bx] = d.useState(null),
    by = d.useRef(null),
    bz = d.useRef(null),
    bA = d.useRef(!0x0),
    bB = (function (cz, cA, cB = null, cC) {
      const dP = dM,
        cD = d.useRef(null),
        cE = d.useRef({ currentTime: 0x0, duration: 0x0 }),
        cF = d.useRef(cB);
      cF.current = cB;
      const [cG, cH] = d.useState({
        isLoading: !0x0,
        isPlaying: !0x1,
        currentTime: 0x0,
        duration: 0x0,
        buffered: 0x0,
        error: null,
        isReady: !0x1,
        audioTracks: [],
        audioTrack: -0x1,
      });
      (d.useEffect(() => {
        const dQ = dP;
        (cH((cY) => ({
          ...cY,
          isLoading: !0x0,
          isPlaying: !0x1,
          currentTime: 0x0,
          duration: 0x0,
          buffered: 0x0,
          error: null,
          isReady: !0x1,
          audioTracks: [],
          audioTrack: -0x1,
        })),
          (cE.current = { currentTime: 0x0, duration: 0x0 }));
        const cS = cz.current;
        if (!cS || !cA) return;
        const cT = () => {
          const dR = dQ;
          try {
            (cS.pause(), cS.removeAttribute("src"), cS.load());
          } catch (cY) {}
        };
        if (cD.current) {
          try {
            cD.current.detachMedia();
          } catch (cY) {}
          (cD.current.destroy(), (cD.current = null));
        }
        const cU = cF.current;
        if (
          !av.isSupported() &&
          cS.canPlayType("application/vnd.apple.mpegurl")
        )
          return (
            (cS.src = cA),
            null != cU &&
              cU > 0x0 &&
              cS.addEventListener(
                "loadedmetadata",
                () => {
                  const dS = dQ;
                  cS.currentTime = cU;
                },
                { once: !0x0 },
              ),
            cT
          );
        if (!av.isSupported())
          return void cH((cZ) => ({
            ...cZ,
            isLoading: !0x1,
            error: "HLS non supporté par ce navigateur",
          }));
        const cV = new av({ ..._, startPosition: null != cU ? cU : -0x1 });
        cD.current = cV;
        let cW = 0x0,
          cX = 0x0;
        return (
          cV.attachMedia(cS),
          cV["on"](av.Events.FRAG_LOADED, () => {
            ((cW = 0x0), (cX = 0x0));
          }),
          cV["on"](av.Events.MEDIA_ATTACHED, () => {
            const dT = dQ;
            cV.loadSource(cA);
          }),
          cV["on"](av.Events.AUDIO_TRACKS_UPDATED, (cZ, d0) => {
            const dU = dQ,
              d1 = d0.audioTracks.map((d2) => {
                const dV = dU;
                var d3;
                return {
                  id: d2["id"],
                  lang: (null != (d3 = d2.lang) ? d3 : "").toLowerCase(),
                  label: d2.name || d2.lang || "Piste ".concat(d2["id"] + 0x1),
                };
              });
            cH((d2) => ({ ...d2, audioTracks: d1, audioTrack: cV.audioTrack }));
          }),
          cV["on"](av.Events.AUDIO_TRACK_SWITCHED, (cZ, d0) => {
            cH((d1) => ({ ...d1, audioTrack: d0["id"] }));
          }),
          cV["on"](av.Events.MANIFEST_PARSED, (cZ, d0) => {
            const dW = dQ,
              d1 = [],
              d2 = [];
            if (
              (d0.levels.forEach((d3, d4) => {
                const dX = dW,
                  d5 = d3.videoCodec,
                  d6 = d3.audioCodec;
                if (!d5)
                  return void d1.push({ index: d4, videoCodec: "unknown" });
                const d7 = d6
                  ? 'video/mp4; codecs="'.concat(d5, ",").concat(d6, "\x22")
                  : 'video/mp4; codecs="'.concat(d5, "\x22");
                "undefined" != typeof MediaSource &&
                "function" == typeof MediaSource.isTypeSupported &&
                MediaSource.isTypeSupported(d7)
                  ? d1.push({ index: d4, videoCodec: d5, audioCodec: d6 })
                  : d2.push({ index: d4, videoCodec: d5, audioCodec: d6 });
              }),
              0x0 === d1.length)
            ) {
              const d3 = [...new Set(d2.map((d7) => d7.videoCodec))],
                d4 = d3.some(
                  (d7) => d7.startsWith("hvc1") || d7.startsWith("hev1"),
                ),
                d5 = d3.some((d7) => d7.startsWith("av01"));
              let d6;
              return (
                (d6 = d4
                  ? "Cette vidéo est encodée en HEVC (H.265). Ce codec ne fonctionne PAS sur Chrome / Firefox desktop sans extension payante. Sur Android TV (cible prod) ça marchera nativement (hardware decode). En attendant, teste un autre film ou re-encode celui-ci en H.264 côté backend."
                  : d5
                    ? "Cette vidéo est encodée en AV1. Ce codec demande un décodeur récent (Chrome 90+ ou hardware AV1). Codecs détectés : ".concat(
                        d3.join(",\x20"),
                      )
                    : "Aucun codec supporté par ce navigateur. Codecs détectés : ".concat(
                        d3.join(",\x20"),
                      )),
                cV.destroy(),
                void cH((d7) => ({ ...d7, isLoading: !0x1, error: d6 }))
              );
            }
            d2.length > 0x0 &&
              d2
                .sort((d7, d8) => d8.index - d7.index)
                .forEach((d7) => cV.removeLevel(d7.index));
          }),
          cV["on"](av.Events.ERROR, (cZ, d0) => {
            const dY = dQ;
            if (d0.fatal)
              switch (d0.type) {
                case av.ErrorTypes.NETWORK_ERROR:
                  cW < 0x2
                    ? (cW++, cV.startLoad())
                    : (cV.destroy(),
                      cH((d1) => {
                        const dZ = dY;
                        var d2;
                        return {
                          ...d1,
                          isLoading: !0x1,
                          error: "Erreur réseau ("
                            .concat(d0.details, ") sur ")
                            .concat(
                              null != (d2 = d0.url) ? d2 : "URL inconnue",
                            ),
                        };
                      }));
                  break;
                case av.ErrorTypes.MEDIA_ERROR:
                  cX < 0x2
                    ? (cX++, cV.recoverMediaError())
                    : (cV.destroy(),
                      cH((d1) => ({
                        ...d1,
                        isLoading: !0x1,
                        error: "Erreur média (".concat(
                          d0.details,
                          "). Codec ou segment invalide.",
                        ),
                      })));
                  break;
                default:
                  (cV.destroy(),
                    cH((d1) => ({
                      ...d1,
                      isLoading: !0x1,
                      error: "".concat(d0.type, " : ").concat(d0.details),
                    })));
              }
          }),
          () => {
            const e0 = dQ;
            if (cD.current) {
              try {
                cD.current.detachMedia();
              } catch (cZ) {}
              try {
                cD.current.destroy();
              } catch (d0) {}
              cD.current = null;
            }
            cT();
          }
        );
      }, [cA, cz]),
        d.useEffect(() => {
          const e1 = dP,
            cS = cz.current;
          if (!cS) return;
          const cT = () => {
              const e2 = e1;
              ((cE.current.duration = cS.duration),
                cH((cZ) => ({
                  ...cZ,
                  duration: cS.duration,
                  isLoading: !0x1,
                  isReady: !0x0,
                })));
            },
            cU = () => cH((cZ) => ({ ...cZ, isPlaying: !0x0 })),
            cV = () => cH((cZ) => ({ ...cZ, isPlaying: !0x1 })),
            cW = () => cH((cZ) => ({ ...cZ, isLoading: !0x0 })),
            cX = () => cH((cZ) => ({ ...cZ, isLoading: !0x1 })),
            cY = () => {
              const e3 = e1;
              var cZ;
              const d0 = cS.error;
              if (!d0) return;
              const d1 =
                  null !=
                  (cZ = {
                    0x1: "ABORTED (lecture interrompue)",
                    0x2: "NETWORK (réseau)",
                    0x3: "DECODE (codec invalide)",
                    0x4: "SRC_NOT_SUPPORTED (format non supporté)",
                  }[d0.code])
                    ? cZ
                    : "CODE_".concat(d0.code),
                d2 = d0.message ? " — ".concat(d0.message) : "";
              cH((d3) => ({
                ...d3,
                isLoading: !0x1,
                error: "MediaError ".concat(d1).concat(d2),
              }));
            };
          return (
            cS.addEventListener("loadedmetadata", cT),
            cS.addEventListener("play", cU),
            cS.addEventListener("pause", cV),
            cS.addEventListener("waiting", cW),
            cS.addEventListener("playing", cX),
            cS.addEventListener("error", cY),
            () => {
              const e4 = e1;
              (cS.removeEventListener("loadedmetadata", cT),
                cS.removeEventListener("play", cU),
                cS.removeEventListener("pause", cV),
                cS.removeEventListener("waiting", cW),
                cS.removeEventListener("playing", cX),
                cS.removeEventListener("error", cY));
            }
          );
        }, [cz]),
        d.useEffect(() => {
          const e5 = dP,
            cS = cz.current;
          if (!cS) return;
          const cT = () => {
            const e6 = e5,
              cU = cS.currentTime;
            if (((cE.current.currentTime = cU), cC && !0x1 === cC.current))
              return;
            const cV =
              cS.buffered.length > 0x0
                ? cS.buffered.end(cS.buffered.length - 0x1)
                : 0x0;
            cH((cW) =>
              Math.abs(cU - cW.currentTime) < 0.25 &&
              Math.abs(cV - cW.buffered) < 0.25
                ? cW
                : { ...cW, currentTime: cU, buffered: cV },
            );
          };
          return (
            cS.addEventListener("timeupdate", cT),
            cS.addEventListener("progress", cT),
            cS.addEventListener("seeked", cT),
            () => {
              const e7 = e5;
              (cS.removeEventListener("timeupdate", cT),
                cS.removeEventListener("progress", cT),
                cS.removeEventListener("seeked", cT));
            }
          );
        }, [cz, cC]));
      const cI = d.useCallback(() => {
          const e8 = dP;
          var cS;
          null == (cS = cz.current) || cS.play();
        }, [cz]),
        cJ = d.useCallback(() => {
          const e9 = dP;
          var cS;
          null == (cS = cz.current) || cS.pause();
        }, [cz]),
        cK = d.useCallback(() => {
          const ea = dP,
            cS = cz.current;
          cS && (cS.paused ? cS.play() : cS.pause());
        }, [cz]),
        cL = d.useCallback(
          (cS) => {
            const eb = dP,
              cT = cz.current;
            if (!cT) return;
            if (!Number.isFinite(cT.duration) || cT.duration <= 0x0) return;
            const cU = Math.max(0x0, Math.min(cS, cT.duration));
            ((cT.currentTime = cU),
              (cE.current.currentTime = cU),
              cH((cV) => ({ ...cV, currentTime: cU })));
          },
          [cz],
        ),
        cM = d.useCallback(
          (cS) => {
            const ec = dP,
              cT = cz.current;
            if (!cT) return;
            const cU = cT.currentTime + cS;
            cL(cU);
          },
          [cz, cL],
        ),
        cN = d.useCallback(() => cE.current, []),
        cO = d.useCallback(() => {
          const ed = dP,
            cS = cz.current;
          if (!cS) return;
          const cT = cS.currentTime,
            cU =
              cS.buffered.length > 0x0
                ? cS.buffered.end(cS.buffered.length - 0x1)
                : 0x0;
          cH((cV) =>
            cV.currentTime === cT && cV.buffered === cU
              ? cV
              : { ...cV, currentTime: cT, buffered: cU },
          );
        }, [cz]),
        cP = d.useCallback(
          (cS) => {
            const ef = dP,
              cT = cz.current;
            cT && (cT.volume = Math.max(0x0, Math.min(0x1, cS)));
          },
          [cz],
        ),
        cQ = d.useCallback(
          (cS) => {
            const eg = dP,
              cT = cz.current;
            cT && (cT.muted = cS);
          },
          [cz],
        ),
        cR = d.useCallback((cS) => {
          const eh = dP,
            cT = cD.current;
          cT && cT.audioTrack !== cS && (cT.audioTrack = cS);
        }, []);
      return {
        ...cG,
        play: cI,
        pause: cJ,
        togglePlay: cK,
        seek: cL,
        seekRelative: cM,
        getTime: cN,
        refreshTime: cO,
        setVolume: cP,
        setMuted: cQ,
        setAudioTrack: cR,
      };
    })(aS, aX, bz.current, bA),
    bC = d.useRef(bB);
  (aw("Lecteur", bB.isReady && bB.isPlaying),
    d.useEffect(() => {
      const ei = dM;
      bC.current = bB;
    }, [bB]));
  const bD = aN ? Number(aN) : null,
    bE = !(!aQ || !aR),
    bF = (function ({
      videoRef: cz,
      tmdbId: cA,
      mediaType: cB,
      season: cC,
      episode: cD,
      duration: cE,
    }) {
      const ej = dM,
        [cF, cG] = d.useState(null),
        [cH, cI] = d.useState(!0x1),
        [cJ, cK] = d.useState(null),
        cL = cE > 0x0,
        cM = d.useRef(cE);
      return (
        (cM.current = cE),
        d.useEffect(() => {
          const ek = ej;
          if ((cG(null), cI(!0x1), null == cA || !cB)) return;
          const cN = { tmdbId: cA, mediaType: cB, season: cC, episode: cD };
          if (
            !(
              (cO = cN).tmdbId > 0x0 &&
              ("tv" !== cO.mediaType || (cO.season && cO.episode))
            )
          )
            return;
          var cO;
          let cP = !0x1;
          return (
            Promise.all([B.enabled(), B.cached(cN).catch(() => null)]).then(
              ([cQ, cR]) => {
                !cP && cQ && (cR ? cG(cR) : cI(!0x0));
              },
              () => {},
            ),
            () => {
              cP = !0x0;
            }
          );
        }, [cA, cB, cC, cD]),
        d.useEffect(() => {
          const el = ej;
          if (!cH || !cL || null == cA || !cB) return;
          const cN =
            "undefined" != typeof AbortController
              ? new AbortController()
              : null;
          let cO = !0x1;
          return (
            B.fromIntroDb(
              { tmdbId: cA, mediaType: cB, season: cC, episode: cD },
              cM.current,
              null == cN ? void 0x0 : cN.signal,
            ).then((cP) => {
              cO || (cI(!0x1), cP && cG(cP));
            }),
            () => {
              const em = el;
              ((cO = !0x0), null == cN || cN.abort());
            }
          );
        }, [cH, cL, cA, cB, cC, cD]),
        d.useEffect(() => {
          const en = ej,
            cN = cz.current;
          if (!cN || !cL || !cF || 0x0 === cF.length) return void cK(null);
          let cO;
          const cP = () => {
            const eo = en,
              cQ = cN.currentTime;
            let cR = null;
            for (const cS of cF)
              if (cQ >= cS.start && cQ < cS.end) {
                cR = cS;
                break;
              }
            cR !== cO && ((cO = cR), cK(cR));
          };
          return (
            cP(),
            cN.addEventListener("timeupdate", cP),
            cN.addEventListener("seeking", cP),
            cN.addEventListener("seeked", cP),
            () => {
              const ep = en;
              (cN.removeEventListener("timeupdate", cP),
                cN.removeEventListener("seeking", cP),
                cN.removeEventListener("seeked", cP));
            }
          );
        }, [cz, cF, cL]),
        cJ
      );
    })({
      videoRef: aS,
      tmdbId: null != (a1 = null == aT ? void 0x0 : aT.tmdbId) ? a1 : null,
      mediaType:
        null != (aF = null == aT ? void 0x0 : aT.mediaType) ? aF : null,
      season: aQ ? Number(aQ) : null,
      episode: aR ? Number(aR) : null,
      duration: aX ? bB.duration : 0x0,
    }),
    bG = d.useRef(bF);
  bG.current = bF;
  const bH = d.useCallback(() => {
      const eq = dM,
        cz = bG.current;
      cz && bC.current.seek(cz.end);
    }, []),
    bI = aQ && aR ? "".concat(aQ, "-").concat(aR) : "",
    bJ = d.useRef(null),
    bK = !0x0 === (null == (aG = at().state) ? void 0x0 : aG.fromStart),
    bL = d.useRef(!0x1);
  (d.useEffect(() => {
    const er = dM;
    bL.current = !0x1;
  }, [aX]),
    d.useEffect(() => {
      const es = dM;
      if (bL.current) return;
      const cz = bB.audioTracks;
      if (cz.length < 0x2) return;
      if (!cz.some(ae) || !cz.some((cB) => !ae(cB))) return;
      const cA = "VF" === aY ? cz.find(ae) : cz.find((cB) => !ae(cB));
      cA && cA["id"] !== bB.audioTrack && bB.setAudioTrack(cA["id"]);
    }, [bB.audioTracks, bB.audioTrack, bB.setAudioTrack, aY]));
  const bM = bB.audioTracks.find((cz) => cz["id"] === bB.audioTrack),
    bN = bB.audioTracks.some(ae) && bB.audioTracks.some((cz) => !ae(cz)),
    bO = bB.audioTracks.length >= 0x2,
    bP = bN
      ? bM
        ? ae(bM)
          ? "VF"
          : "VO"
        : aY
      : null != (aH = null == bM ? void 0x0 : bM.label)
        ? aH
        : "",
    bQ = null != (aI = null == aV ? void 0x0 : aV.subtitles) ? aI : re,
    bR = (bS = bM)
      ? ae(bS)
        ? "fr"
        : bS.lang.startsWith("en") || /english|anglais/i.test(bS.label)
          ? "en"
          : /^(?!und|mul|mis|zxx)[a-z]{2,3}(-|$)/.test(bS.lang)
            ? "other"
            : null
      : null;
  var bS;
  const bT = b4 ? bQ.findIndex((cz) => cz.url === b4) : -0x1,
    bU =
      bT >= 0x0
        ? bT
        : "auto" === b0
          ? (function (cz, cA) {
              const et = dM,
                cB = (cD, cE) =>
                  cz.findIndex(
                    (cF) =>
                      ce(cF) === cE && cF.lang.toLowerCase().startsWith(cD),
                  ),
                cC = (...cD) => {
                  const eu = et;
                  var cE;
                  return null != (cE = cD.find((cF) => cF >= 0x0)) ? cE : -0x1;
                };
              return "fr" === cA
                ? cB("fr", !0x0)
                : "en" === cA
                  ? cC(cB("fr", !0x1), cB("fr", !0x0), cB("en", !0x0))
                  : "other" === cA
                    ? cC(cB("fr", !0x1), cB("fr", !0x0))
                    : cC(cB("fr", !0x0), cz.findIndex(ce));
            })(bQ, bR)
          : "full" === b0
            ? (function (cz, cA) {
                const ev = dM;
                var cB, cC, cD;
                const cE = cz.map((cF, cG) => cG).filter((cF) => !ce(cz[cF]));
                return null !=
                  (cD =
                    null !=
                    (cC =
                      null !=
                      (cB = cE.find((cF) =>
                        cz[cF].lang.toLowerCase().startsWith(cA),
                      ))
                        ? cB
                        : cE.find((cF) => cz[cF].default))
                      ? cC
                      : cE[0x0])
                  ? cD
                  : -0x1;
              })(bQ, b2)
            : -0x1,
    bV = bU >= 0x0 ? bQ[bU] : null,
    bW = bQ.length > 0x0,
    bX =
      bT >= 0x0
        ? "t".concat(bT)
        : "auto" === b0
          ? "auto"
          : bV
            ? "t".concat(bU)
            : "off",
    bY = "auto" === bX ? "Auto" : bV ? bV.label : "Désactivés";
  (d.useEffect(() => {
    const ew = dM,
      cz = aS.current;
    if (!cz || !aV || 0x0 === aV.subtitles.length) return;
    const cA = cz.textTracks;
    if (0x0 === cA.length) return;
    for (let cD = 0x0; cD < cA.length; cD++)
      cA[cD].mode = cD === bU ? "hidden" : "disabled";
    if (bU < 0x0) return void b9([]);
    const cB = cA[bU],
      cC = () => {
        const ex = ew,
          cE = cB.activeCues,
          cF = [];
        if (cE)
          for (let cG = 0x0; cG < cE.length; cG++) {
            const cH = cE[cG];
            "string" == typeof cH.text &&
              cF.push(cH.text.replace(/<[^>]*>/g, ""));
          }
        b9(cF);
      };
    return (
      cC(),
      cB.addEventListener("cuechange", cC),
      () => {
        const ey = ew;
        (cB.removeEventListener("cuechange", cC), b9([]));
      }
    );
  }, [bU, aV, bB.isReady]),
    d.useEffect(() => {
      const ez = dM,
        cz = aS.current;
      cz && ((cz.defaultPlaybackRate = ba), (cz.playbackRate = ba));
    }, [ba, bB.isReady]),
    d.useEffect(() => {
      const eA = dM;
      if (!bD) return;
      let cz = !0x1;
      ((bJ.current = null),
        (bz.current = null),
        aW(null),
        b5(null),
        (by.current = null),
        bx(null));
      const cA =
        aQ && aR ? { season: Number(aQ), episode: Number(aR) } : void 0x0;
      aA.show(bD).then(
        (cC) => {
          cz || aU(cC);
        },
        () => {},
      );
      const cB = bK
        ? Promise.resolve(null)
        : aB
            .resume(
              bD,
              null == cA ? void 0x0 : cA.season,
              null == cA ? void 0x0 : cA.episode,
            )
            .then(
              (cC) => (cC && cC.currentTime > 0x5 ? cC.currentTime : null),
              () => null,
            );
      return (
        ne
          .getSource(bD, cA)
          .then(async (cC) => {
            const eB = eA,
              cD = await cB;
            cz ||
              ((bz.current = cD),
              !(function (cE) {
                const eC = eB;
                return cE.url.includes(".m3u8");
              })(cC)
                ? (bh(!0x0), bj(cC.url))
                : ((bJ.current = bI), aW(cC)));
          })
          .catch((cC) => {
            const eD = eA;
            cz ||
              bf(
                cC instanceof ab
                  ? {
                      message: cC.message,
                      status: cC.status,
                      type: cC.type,
                      body: cC.body,
                      step: "fetch-source",
                    }
                  : { message: String(cC), step: "fetch-source" },
              );
          }),
        () => {
          cz = !0x0;
        }
      );
    }, [bD, aQ, aR, bI, bK]));
  const [bZ, c0] = d.useState(null),
    c1 = null != (aJ = null == bZ ? void 0x0 : bZ.next) ? aJ : null,
    c2 = null != (aK = null == bZ ? void 0x0 : bZ.prev) ? aK : null,
    c3 = null != (aL = null == bZ ? void 0x0 : bZ.title) ? aL : null,
    c4 = d.useRef(c1),
    c5 = d.useRef(c2),
    c6 = d.useRef(c3);
  ((c4.current = c1),
    (c5.current = c2),
    (c6.current = c3),
    d.useEffect(() => {
      const eE = dM;
      if ((c0(null), !bD || !aQ || !aR)) return;
      let cz = !0x1;
      return (
        aC(bD, Number(aQ), Number(aR)).then(
          (cA) => {
            cz || c0(cA);
          },
          () => {},
        ),
        () => {
          cz = !0x0;
        }
      );
    }, [bD, aQ, aR]));
  const c7 = d.useCallback(() => {
      const eF = dM,
        cz = c4.current;
      cz &&
        bD &&
        aP(
          "/player/"
            .concat(bD, "?season=")
            .concat(cz.season, "&episode=")
            .concat(cz.episode),
          { replace: !0x0, state: { fromStart: !0x0 } },
        );
    }, [bD, aP]),
    c8 = d.useCallback(
      (cz, cA) => {
        const eG = dM;
        bD &&
          aP(
            "/player/"
              .concat(bD, "?season=")
              .concat(cz, "&episode=")
              .concat(cA),
            { replace: !0x0 },
          );
      },
      [bD, aP],
    ),
    c9 = d.useCallback(() => {
      const eH = dM,
        cz = c5.current;
      cz && c8(cz.season, cz.episode);
    }, [c8]),
    ca = d.useCallback(
      (cz = 0x0) => {
        const eI = dM;
        (bm.current || bv(cz, 0x0),
          (bm.current = !0x0),
          bl(!0x0),
          bn.current && clearTimeout(bn.current),
          by.current ||
            (bA.current || ((bA.current = !0x0), bC.current.refreshTime()),
            (bn.current = setTimeout(() => {
              const eJ = eI;
              ((bm.current = !0x1),
                (bA.current = !0x1),
                bl(!0x1),
                bG.current && bv(0x2, bu.current));
            }, 0x1388))));
      },
      [bv],
    );
  (d.useEffect(() => {
    ca();
  }, [ca, aX]),
    d.useEffect(
      () => () => {
        const eK = dM;
        bn.current && clearTimeout(bn.current);
      },
      [],
    ));
  const cb = d.useCallback((cz) => {
      const eL = dM;
      ((by.current = cz),
        (bA.current = !0x1),
        bx(cz),
        bn.current && clearTimeout(bn.current));
    }, []),
    cc = d.useCallback(() => {
      const eM = dM;
      var cz, cA;
      ((by.current = null),
        bx(null),
        null ==
          (cA = null == (cz = document.activeElement) ? void 0x0 : cz.blur) ||
          cA.call(cz),
        ca());
    }, [ca]),
    cd = d.useCallback(() => {
      aP(-0x1);
    }, [aP]);
  a7(cd);
  const [cf, cg] = d.useState(null),
    ch = d.useRef(null),
    ci = d.useCallback(() => {
      const eN = dM,
        cz = ch.current;
      cz &&
        (clearTimeout(cz.timer),
        (ch.current = null),
        bC.current.seek(cz.target),
        cg(null));
    }, []),
    cj = d.useCallback(
      (cz) => {
        const eO = dM,
          cA = aS.current,
          cB = bC.current.duration;
        if (!cA || cB <= 0x0) return;
        const cC = Date.now(),
          cD = ch.current;
        if (cD && cC - cD.lastAt < 0x46) return;
        const cE = cD && cC - cD.lastAt < 0x190 ? cD.streak + 0x1 : 0x0,
          cF = cE < 0x5 ? 0xa : cE < 0xf ? 0x1e : 0x3c,
          cG = cD ? cD.target : cA.currentTime,
          cH = Math.max(0x0, Math.min(cG + cz * cF, cB - 0x1));
        (cD && clearTimeout(cD.timer),
          (ch.current = {
            target: cH,
            streak: cE,
            lastAt: cC,
            timer: setTimeout(ci, 0x1f4),
          }),
          cg(cH));
      },
      [ci],
    );
  (d.useEffect(
    () => () => {
      const eP = dM;
      (ch.current && clearTimeout(ch.current.timer),
        (ch.current = null),
        cg(null));
    },
    [aX],
  ),
    d.useEffect(() => {
      const eQ = dM;
      if (bF) {
        if (by.current || ch.current) return;
        (bm.current && 0x0 !== bq.current) || bv(0x2, bu.current);
      } else 0x2 === bq.current && bv(0x0, bu.current);
    }, [bF, bv]));
  const ck = d.useRef(aT);
  d.useEffect(() => {
    const eR = dM;
    ck.current = aT;
  }, [aT]);
  const cl = d.useCallback(
    (cz = !0x1) => {
      const eS = dM,
        cA = ck.current,
        cB = bC.current;
      if (bJ.current !== bI) return;
      const cC = cB.getTime();
      if (!(cA && null != cA.tmdbId && cB.isReady && cC.duration > 0x0)) return;
      const cD = cz ? cC.duration : cC.currentTime,
        cE = Math.min(0x1, Math.max(0x0, cD / cC.duration));
      aB.upsert({
        tmdbId: cA.tmdbId,
        title: cA.title,
        posterPath: cA.posterPath,
        backdropPath: cA.backdropPath,
        mediaType: cA.mediaType,
        progress: cE,
        currentTime: cD,
        duration: cC.duration,
        seasonNumber: aQ ? Number(aQ) : null,
        episodeNumber: aR ? Number(aR) : null,
        episodeTitle: c6.current,
      }).catch(() => {});
    },
    [aQ, aR, bI],
  );
  (d.useEffect(() => {
    const cz = setInterval(() => {
      const eT = a3;
      bC.current.isPlaying && cl();
    }, 0x7530);
    return () => clearInterval(cz);
  }, [cl]),
    d.useEffect(() => {
      const eU = dM,
        cz = aS.current;
      if (!cz) return;
      const cA = () => {
          const eV = eU;
          cz.ended || cl();
        },
        cB = () => cl(!0x0);
      return (
        cz.addEventListener("pause", cA),
        cz.addEventListener("ended", cB),
        () => {
          const eW = eU;
          (cz.removeEventListener("pause", cA),
            cz.removeEventListener("ended", cB));
        }
      );
    }, [cl]),
    d.useEffect(() => () => cl(), [cl]));
  const cm = !!c1,
    cn = !!c2,
    co = ie(ba),
    cp = d.useMemo(() => {
      const eX = dM,
        cz = [{ id: "play", label: "Lecture" }];
      return (
        cn && cz.push({ id: "prev", label: "Épisode précédent" }),
        cm && cz.push({ id: "next", label: "Épisode suivant" }),
        bE && cz.push({ id: "episodes", label: "Épisodes" }),
        bW && cz.push({ id: "subs", label: "Sous-titres", value: bY }),
        bO && cz.push({ id: "audio", label: "Audio", value: bP }),
        cz.push({ id: "speed", label: "Vitesse", value: co }),
        cz
      );
    }, [cn, cm, bE, bW, bY, bO, bP, co]),
    cq = d.useRef(cp);
  cq.current = cp;
  const cr = d.useCallback(
    (cz) => {
      const eY = dM,
        cA = cq.current[cz];
      cA &&
        ("play" === cA["id"]
          ? bC.current.togglePlay()
          : "prev" === cA["id"]
            ? c9()
            : "next" === cA["id"]
              ? c7()
              : cb(cA["id"]));
    },
    [c9, c7, cb],
  );
  d.useEffect(() => {
    const eZ = dM,
      cz = aS.current;
    if (!cz || !cm) return;
    const cA = () => {
      const f0 = eZ;
      bJ.current === bI &&
        cz.duration > 0x0 &&
        !(cz.currentTime < cz.duration - 0x2) &&
        (bc.current
          ? cb("next")
          : (ca(),
            bv(
              0x1,
              Math.max(
                0x0,
                cq.current.findIndex((cB) => "next" === cB["id"]),
              ),
            )));
    };
    return (
      cz.addEventListener("ended", cA),
      () => cz.removeEventListener("ended", cA)
    );
  }, [cm, bI, cb, ca, bv]);
  const cs = d.useMemo(() => {
      const f1 = dM,
        cz = [
          { id: "off", label: "Désactivés" },
          {
            id: "auto",
            label: "Auto",
            hint: "Passages en langue étrangère, français en VO",
          },
        ];
      return (
        bQ.forEach((cA, cB) => {
          const f2 = f1;
          ce(cA) || cz.push({ id: "t".concat(cB), label: cA.label });
        }),
        cz
      );
    }, [bQ]),
    cu = d.useMemo(
      () =>
        bB.audioTracks.map((cz) => ({ id: String(cz["id"]), label: cz.label })),
      [bB.audioTracks],
    ),
    cv = !bD || !!bd || bg || !!bB.error,
    cw = d.useRef(cv);
  if (
    ((cw.current = cv),
    d.useEffect(() => {
      const f5 = dM,
        cz = (cA) => {
          const f3 = a3;
          var cB;
          if (
            "Escape" === cA.key ||
            "Backspace" === cA.key ||
            "GoBack" === cA.key ||
            0x4 === cA.keyCode
          )
            return;
          if (by.current || cw.current) return;
          const cC = bC.current,
            cD = bm.current,
            cE = !!bG.current,
            cF = 0x2 !== bq.current || cE ? bq.current : 0x0,
            cG = 0x2 === cF,
            cH = !(cG || (cD && 0x0 !== cF)),
            cI = cD && -0x1 === cF,
            cJ = () => {
              const f4 = f3;
              (cA.preventDefault(), cA.stopPropagation());
            };
          switch (cA.key) {
            case "\x20":
            case "Spacebar":
            case "Enter":
            case "k":
            case "K":
              if ((cJ(), af(cA))) break;
              if (ch.current) ci();
              else {
                if (cG) {
                  bH();
                  break;
                }
                if (cH) cC.togglePlay();
                else {
                  if (cI) {
                    cd();
                    break;
                  }
                  cr(bu.current);
                }
              }
              ca();
              break;
            case "ArrowLeft":
            case "ArrowRight": {
              cJ();
              const cK = "ArrowLeft" === cA.key ? -0x1 : 0x1;
              if (cH || cG) (cG && bv(0x0, bu.current), cj(cK));
              else {
                if (!cI) {
                  const cL = cq.current.length - 0x1;
                  bv(0x1, Math.max(0x0, Math.min(cL, bu.current + cK)));
                }
              }
              ca();
              break;
            }
            case "MediaRewind":
            case "MediaFastForward":
              (cJ(),
                cD && bv(0x0, bu.current),
                cj("MediaRewind" === cA.key ? -0x1 : 0x1),
                ca());
              break;
            case "ArrowDown":
              (cJ(),
                cD
                  ? (-0x1 === cF
                      ? bv(cE ? 0x2 : 0x0, bu.current)
                      : 0x2 === cF
                        ? bv(0x0, bu.current)
                        : 0x0 === cF &&
                          bv(
                            0x1,
                            Math.min(bu.current, cq.current.length - 0x1),
                          ),
                    ca())
                  : ca(0x1));
              break;
            case "ArrowUp":
              (cJ(),
                cD && 0x1 === cF
                  ? bv(0x0, bu.current)
                  : cD && 0x0 === cF
                    ? bv(cE ? 0x2 : -0x1, bu.current)
                    : cD && 0x2 === cF && bv(-0x1, bu.current),
                ca());
              break;
            case "m":
            case "M":
              (cJ(),
                cC.setMuted(!(null == (cB = aS.current) ? void 0x0 : cB.muted)),
                ca());
              break;
            default:
              ca();
          }
        };
      return (
        document.addEventListener("keydown", cz, { capture: !0x0 }),
        () => document.removeEventListener("keydown", cz, { capture: !0x0 })
      );
    }, [ca, bv, cj, ci, cr, cd, bH]),
    d.useEffect(() => {
      const f6 = dM,
        cz = () => ca();
      return (
        window.addEventListener("mousemove", cz),
        () => window.removeEventListener("mousemove", cz)
      );
    }, [ca]),
    !bD)
  )
    return a5.jsx(me, {
      title: "Titre introuvable",
      message: "Cette adresse ne correspond à aucun titre.",
      debug: { idParam: aN },
      onBack: cd,
    });
  if (bd)
    return a5.jsx(me, {
      title: "Erreur de chargement",
      message: bd.message,
      debug: {
        contentId: bD,
        season: aQ,
        episode: aR,
        step: bd.step,
        status: bd.status,
        type: bd.type,
        body: bd.body,
      },
      onBack: cd,
    });
  if (bg)
    return a5.jsx(me, {
      title: "Source non prise en charge",
      message: "Cette source ne peut pas être lue sur l'app TV pour le moment.",
      debug: { contentId: bD, season: aQ, episode: aR, unsupportedUrl: bi },
      onBack: cd,
    });
  if (bB.error)
    return a5.jsx(me, {
      title: "Erreur de lecture",
      message: bB.error,
      debug: { contentId: bD, sourceUrl: aX },
      onBack: cd,
    });
  const cx = aQ && aR ? "S".concat(aQ, " · E").concat(aR) : null,
    cy = bk && !bw;
  return a5.jsxs("main", {
    className: "fixed inset-0 bg-black overflow-hidden",
    children: [
      a5.jsx("video", {
        ref: aS,
        className: "absolute inset-0 w-full h-full object-contain bg-black",
        playsInline: !0x0,
        autoPlay: !0x0,
        controls: !0x1,
        crossOrigin: "anonymous",
        onClick: () => {
          const f7 = dM;
          (bB.togglePlay(), ca());
        },
        children:
          null == aV
            ? void 0x0
            : aV.subtitles.map((cz) =>
                a5.jsx(
                  "track",
                  {
                    kind: "subtitles",
                    src: cz.url,
                    srcLang: cz.lang,
                    label: cz.label,
                  },
                  cz.url,
                ),
              ),
      }),
      b8.length > 0x0 &&
        a5.jsx("div", {
          className:
            "absolute left-0 right-0 flex flex-col items-center gap-1 px-16 text-center pointer-events-none",
          style: b6.container,
          children: b8.map((cz, cA) =>
            a5.jsx(
              "span",
              {
                className: "whitespace-pre-line leading-[1.35] max-w-[80%]",
                style: b6.line,
                children: cz,
              },
              cA,
            ),
          ),
        }),
      (bB.isLoading || !aX) &&
        a5.jsxs("div", {
          className:
            "absolute inset-0 flex flex-col items-center justify-center gap-5 pointer-events-none",
          children: [
            a5.jsx("div", { className: "spinner" }),
            !aX &&
              a5.jsx("div", {
                className:
                  "text-[13px] font-semibold text-[rgba(255,255,255,0.7)]",
                children: "Chargement…",
              }),
          ],
        }),
      a5.jsx(H, {
        title: null != (aM = null == aT ? void 0x0 : aT.title) ? aM : "",
        subtitle: cx,
        episodeTitle: c3,
        visible: cy,
        focused: cy && -0x1 === bo,
        onBack: cd,
      }),
      a5.jsx(J, {
        isPlaying: bB.isPlaying,
        currentTime: bB.currentTime,
        duration: bB.duration,
        buffered: bB.buffered,
        visible: cy,
        focusRow: bo,
        focusedIndex: Math.min(br, cp.length - 0x1),
        scrubTime: cf,
        buttons: cp,
        onActivate: cr,
      }),
      bF &&
        !bw &&
        a5.jsxs("button", {
          type: "button",
          onClick: bH,
          className: "player-skip ".concat(0x2 === bo ? "is-focused" : ""),
          children: [
            a5.jsx(an, { size: "1.15em" }),
            "recap" === bF.kind ? "Passer le récap" : "Passer le générique",
          ],
        }),
      "episodes" === bw &&
        bE &&
        a5.jsx(X, {
          contentId: bD,
          season: Number(aQ),
          episode: Number(aR),
          onPick: (cz, cA) => {
            (cc(), c8(cz, cA));
          },
          onClose: cc,
        }),
      "next" === bw &&
        c1 &&
        a5.jsx(ee, {
          label: "S".concat(c1.season, " · E").concat(c1.episode),
          onPlay: c7,
          onCancel: cc,
        }),
      "subs" === bw &&
        a5.jsx(Q, {
          title: "Sous-titres",
          options: cs,
          selectedId: bX,
          onSelect: (cz) => {
            const f8 = dM,
              cA = a8.getState();
            if ("auto" === cz)
              (b5(null),
                b1("auto"),
                cA.setSubtitlesForced(!0x1),
                cA.setSubtitlesEnabled(!0x1),
                a4
                  .put("/profiles/active/preferences", {
                    preferredSubtitleLang: null,
                  })
                  .catch(() => {}));
            else {
              if ("off" === cz)
                (b5(null),
                  b1("off"),
                  cA.setSubtitlesForced(!0x1),
                  cA.setSubtitlesEnabled(!0x1),
                  a4
                    .put("/profiles/active/preferences", {
                      preferredSubtitleLang: "off",
                    })
                    .catch(() => {}));
              else {
                const cB = bQ[Number(cz.slice(0x1))];
                if (cB) {
                  const cC = cB.lang.toLowerCase(),
                    cD = cC.startsWith("fr")
                      ? "fr"
                      : cC.startsWith("en")
                        ? "en"
                        : null;
                  (b5(cB.url),
                    b1("full"),
                    b3(null != cD ? cD : cC),
                    cA.setSubtitlesForced(!0x1),
                    cA.setSubtitlesEnabled(!0x0),
                    cD &&
                      (cA.setSubtitleLang(cD),
                      a4
                        .put("/profiles/active/preferences", {
                          preferredSubtitleLang: cD,
                        })
                        .catch(() => {})));
                }
              }
            }
            cc();
          },
          onClose: cc,
        }),
      "audio" === bw &&
        a5.jsx(Q, {
          title: "Audio",
          options: cu,
          selectedId: String(bB.audioTrack),
          onSelect: (cz) => {
            const f9 = dM,
              cA = bB.audioTracks.find((cB) => String(cB["id"]) === cz);
            if (cA && ((bL.current = !0x0), bB.setAudioTrack(cA["id"]), bN)) {
              const cB = ae(cA) ? "VF" : "VO";
              (aZ(cB),
                a8.getState().setAudioLang(cB),
                a4
                  .put("/profiles/active/preferences", {
                    preferredAudioLang: "VF" === cB ? "fr" : "en",
                  })
                  .catch(() => {}));
            }
            cc();
          },
          onClose: cc,
        }),
      "speed" === bw &&
        a5.jsx(Q, {
          title: "Vitesse de lecture",
          options: de,
          selectedId: String(ba),
          onSelect: (cz) => {
            (bb(Number(cz)), cc());
          },
          onClose: cc,
        }),
    ],
  });
}
function me({ title: a0, message: a1, debug: aF, onBack: aG }) {
  const fa = da,
    aH = d.useRef(null);
  (a7(aG), a9(aH, !0x0));
  const aI = aF ? Object.entries(aF).filter(([, aJ]) => null != aJ) : [];
  return a5.jsx("main", {
    className:
      "fixed inset-0 bg-bg-primary text-text-primary flex items-center justify-center px-12 py-12 overflow-y-auto",
    children: a5.jsxs("div", {
      ref: aH,
      className:
        "bg-bg-card border border-border rounded-xl px-10 py-9 max-w-2xl w-full flex flex-col items-center text-center",
      children: [
        a5.jsx("div", {
          className:
            "w-14 h-14 rounded-full bg-bg-elevated flex items-center justify-center mb-5",
          children: a5.jsx(au, {
            size: 0x18,
            className: "text-text-secondary",
          }),
        }),
        a5.jsx("h1", {
          className: "font-display text-2xl font-bold text-text-hero mb-1",
          children: "Lecture impossible",
        }),
        a5.jsx("p", {
          className: "text-status-error text-[13px] font-semibold mb-4",
          children: a0,
        }),
        a5.jsx("p", {
          className: "text-text-secondary mb-7 text-[15px] leading-relaxed",
          children: a1,
        }),
        aI.length > 0x0 &&
          a5.jsxs("div", {
            className:
              "bg-bg-primary border border-border-subtle rounded-lg p-4 w-full mb-7 font-mono text-xs text-left",
            children: [
              a5.jsx("div", {
                className: "text-text-muted text-[12px] mb-3",
                children: "Diagnostic",
              }),
              a5.jsx("div", {
                className: "space-y-1.5",
                children: aI.map(([aJ, aK]) =>
                  a5.jsxs(
                    "div",
                    {
                      className: "flex gap-3",
                      children: [
                        a5.jsxs("span", {
                          className: "text-text-primary shrink-0 min-w-[100px]",
                          children: [aJ, ":"],
                        }),
                        a5.jsx("span", {
                          className: "text-text-secondary break-all",
                          children:
                            "object" == typeof aK
                              ? JSON.stringify(aK, null, 0x2)
                              : String(aK),
                        }),
                      ],
                    },
                    aJ,
                  ),
                ),
              }),
            ],
          }),
        a5.jsx(a6, {
          onSelect: aG,
          className: "btn btn-primary",
          children: "Retour",
        }),
      ],
    }),
  });
}
export { fe as default };
