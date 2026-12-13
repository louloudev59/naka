const bF = a3;
(function (a0, a1) {
  const bE = a3,
    aF = a0();
  while (!![]) {
    try {
      const aG =
        (parseInt("1CMZAXI") / 0x1) * (-parseInt("2166178OWoJgV") / 0x2) +
        -parseInt("67026LFrFLG") / 0x3 +
        (parseInt("28qfzVVe") / 0x4) * (parseInt("197825ZFqkzp") / 0x5) +
        (-parseInt("294486DwSBmq") / 0x6) * (-parseInt("14kLRMWH") / 0x7) +
        parseInt("7313176DDbpPu") / 0x8 +
        (parseInt("4787199GkZxcW") / 0x9) * (parseInt("10VqSbLc") / 0xa) +
        (parseInt("419243owxsTB") / 0xb) * (parseInt("60COqUNL") / 0xc);
      if (aG === a1) break;
      else aF["push"](aF["shift"]());
    } catch (aH) {
      aF["push"](aF["shift"]());
    }
  }
})(a2, 0xdd445);
import {
  j as a4,
  F as a5,
  c as a6,
  b as a7,
  u as a8,
  A as a9,
  d as aa,
  f as ab,
  r,
} from "./index-Urv_iPFs.js";
import {
  d as ac,
  S as ad,
  P as ae,
  I as af,
  e as ag,
  h as ah,
  i as ai,
  j as aj,
  B as ak,
  C as al,
  k as am,
} from "./vendor-Cpa6BEPx.js";
import {
  b as an,
  p as ao,
  u as ap,
  a as aq,
  c as ar,
  F as as,
  C as at,
} from "./useSideMenu-BqaK74kY.js";
import { W as au } from "./WideCard-DKqVasCY.js";
import {
  f as av,
  a as aw,
  b as ax,
  c as ay,
  t as az,
  d as aA,
  h as aB,
  o as aC,
} from "./history-DlO5JKW3.js";
import { u as aD } from "./useProgressiveReveal-B0MNTRKy.js";
import { u as aE } from "./usePerfReady-CnvtCMUL.js";
import "./LazyImage-1IfSyFDS.js";
const F = ac.memo(function ({ items: a0, onSelect: a1, onOptions: aF }) {
    const bG = bF;
    return 0x0 === a0.length
      ? null
      : a4.jsxs("section", {
          className: "mb-12",
          children: [
            a4.jsxs("div", {
              className: "mb-4 px-12 flex items-baseline gap-4",
              children: [
                a4.jsx("h2", {
                  className: "section-label",
                  children: "Reprendre la lecture",
                }),
                a4.jsx("p", {
                  className: "text-[12px] text-text-secondary",
                  children:
                    "Maintenez OK sur un titre pour le retirer ou voir ses options",
                }),
              ],
            }),
            a4.jsx("div", {
              "data-row-group": "row-continue",
              "data-scroll-center": !0x0,
              className: "flex gap-5 overflow-x-auto hide-scrollbar py-6 px-12",
              children: a0.map((aG) =>
                a4.jsx(
                  q,
                  { entry: aG, onSelect: a1, onOptions: aF },
                  "".concat(aG.mediaType, "-").concat(aG.tmdbId),
                ),
              ),
            }),
          ],
        });
  }),
  q = ac.memo(function ({ entry: a0, onSelect: a1, onOptions: aF }) {
    const bH = bF;
    var aG;
    const aH =
        "tv" === a0.mediaType && a0.seasonNumber && a0.episodeNumber
          ? "S".concat(a0.seasonNumber, " · E").concat(a0.episodeNumber)
          : null,
      aI =
        a0.duration > 0x0
          ? "".concat(av(a0.currentTime), " / ").concat(av(a0.duration))
          : null;
    return a4.jsx(au, {
      image:
        null != (aG = an(a0.backdropPath, "w300"))
          ? aG
          : ao(a0.posterPath, "w342"),
      title: a0.title,
      sub: aH
        ? [aH, a0.episodeTitle].filter(Boolean).join(" · ")
        : null != aI
          ? aI
          : "Film",
      badge: aH,
      progress: a0.progress,
      focusKey: "".concat(a0.mediaType, "-").concat(a0.tmdbId),
      onSelect: () => a1(a0),
      onLongSelect: () => aF(a0),
    });
  });
function W(a0) {
  const bI = bF,
    a1 = "S".concat(a0.season, " · E").concat(a0.episode);
  return a0.newCount > 0x1
    ? "".concat(a1, " · ").concat(a0.newCount, " nouveaux épisodes")
    : [a1, a0.episodeName].filter(Boolean).join(" · ");
}
const _ = ac.memo(function ({ items: a0, onSelect: a1, onOptions: aF }) {
    const bJ = bF;
    return 0x0 === a0.length
      ? null
      : a4.jsxs("section", {
          className: "mb-12",
          children: [
            a4.jsxs("div", {
              className: "flex items-baseline gap-3 mb-4 px-12",
              children: [
                a4.jsx("h2", {
                  className: "section-label flex-shrink-0",
                  children: "Nouveaux épisodes",
                }),
                a4.jsx("p", {
                  className: "min-w-0 truncate text-text-muted text-[12px]",
                  children: "Les derniers épisodes sortis",
                }),
              ],
            }),
            a4.jsx("div", {
              "data-row-group": "row-new-episodes",
              "data-scroll-center": !0x0,
              className: "flex gap-5 overflow-x-auto hide-scrollbar py-6 px-12",
              children: a0.map((aG) =>
                a4.jsx(
                  B,
                  { item: aG, onSelect: a1, onOptions: aF },
                  aG.contentId,
                ),
              ),
            }),
          ],
        });
  }),
  B = ac.memo(function ({ item: a0, onSelect: a1, onOptions: aF }) {
    const bK = bF;
    var aG;
    return a4.jsx(au, {
      image:
        null != (aG = an(a0.backdropPath, "w300"))
          ? aG
          : ao(a0.posterPath, "w342"),
      title: a0.title,
      sub: W(a0),
      badge: aw(a0.availableAt),
      flag: a0.forYou ? "Lire" : null,
      focusKey: String(a0.contentId),
      onSelect: () => a1(a0),
      onLongSelect: () => aF(a0),
    });
  }),
  V = ac.memo(function ({ content: a0, onShowDetails: a1, onPlay: aF }) {
    const bL = bF,
      aG = an(a0.backdropPath, "w1280"),
      aH = ax(a0),
      aI = ay(a0),
      aJ = az(a0.overview, 0xdc);
    return a4.jsxs("section", {
      "data-scroll-top": !0x0,
      className:
        "relative w-full min-h-[60vh] mb-8 overflow-hidden flex flex-col justify-end",
      children: [
        aG
          ? a4.jsx("img", {
              src: aG,
              alt: a0.title,
              className: "absolute inset-0 w-full h-full object-cover",
              loading: "eager",
              decoding: "async",
            })
          : a4.jsx("div", { className: "absolute inset-0 bg-bg-card" }),
        a4.jsx("div", {
          "aria-hidden": !0x0,
          className: "absolute inset-0",
          style: {
            background:
              "linear-gradient(to top, var(--color-bg-primary) 0%, rgba(15, 16, 18, 0.6) 40%, transparent 80%)",
          },
        }),
        a4.jsx("div", {
          "aria-hidden": !0x0,
          className: "absolute inset-0",
          style: {
            background:
              "linear-gradient(to right, rgba(15, 16, 18, 0.85) 0%, rgba(15, 16, 18, 0.4) 40%, transparent 70%)",
          },
        }),
        a4.jsxs("div", {
          className: "relative px-12 pt-[88px] pb-8 max-w-4xl",
          children: [
            a4.jsx("p", {
              className: "text-text-secondary text-[13px] font-semibold mb-3",
              children: "À l'affiche",
            }),
            a4.jsx("h1", {
              className:
                "font-display text-[clamp(2.5rem,7vh,5rem)] font-extrabold text-text-hero leading-[1.1] tracking-tight mb-4 line-clamp-2",
              children: a0.title,
            }),
            a4.jsxs("div", {
              className:
                "flex items-center gap-4 mb-4 text-text-secondary text-sm",
              children: [
                aI &&
                  a4.jsxs("span", {
                    className:
                      "flex items-center gap-1.5 text-text-primary font-semibold",
                    children: [
                      a4.jsx(ad, {
                        size: 0xe,
                        className: "fill-current",
                        strokeWidth: 0x0,
                      }),
                      aI,
                    ],
                  }),
                aH.map((aK, aL) =>
                  a4.jsxs(
                    "span",
                    {
                      className: "flex items-center gap-4",
                      children: [
                        (aI || aL > 0x0) &&
                          a4.jsx("span", {
                            "aria-hidden": !0x0,
                            className: "text-text-muted",
                            children: "·",
                          }),
                        a4.jsx("span", { children: aK }),
                      ],
                    },
                    aL,
                  ),
                ),
              ],
            }),
            aJ &&
              a4.jsx("p", {
                className:
                  "text-text-primary text-base leading-relaxed mb-6 max-w-2xl line-clamp-2",
                children: aJ,
              }),
            a4.jsxs("div", {
              "data-row-group": "hero",
              className: "flex gap-3",
              children: [
                a4.jsxs(a5, {
                  onSelect: () => (null == aF ? void 0x0 : aF(a0)),
                  className: "btn btn-primary",
                  children: [
                    a4.jsx(ae, {
                      size: 0x10,
                      className: "fill-current",
                      strokeWidth: 0x0,
                    }),
                    "Lecture",
                  ],
                }),
                a4.jsxs(a5, {
                  onSelect: () => a1(a0),
                  className: "btn btn-secondary",
                  children: [a4.jsx(af, { size: 0x10 }), "Plus d'infos"],
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }),
  H = [],
  K = [],
  D = [],
  G = [];
let J = null;
function Q(aF, aG, aH) {
  const bO = bF,
    aI = (function () {
      let aK = !![];
      return function (aL, aM) {
        const aN = aK
          ? function () {
              const bM = a3;
              if (aM) {
                const aO = aM.apply(aL, arguments);
                return ((aM = null), aO);
              }
            }
          : function () {};
        return ((aK = ![]), aN);
      };
    })(),
    aJ = aI(this, function () {
      const bN = a3;
      if (aJ.bind().toString().indexOf("\x0a") !== -0x1) return;
      return aJ
        .toString()
        .search("(((.+)+)+)+$")
        .toString()
        .constructor(aJ)
        .search("(((.+)+)+)+$");
    });
  aJ();
  if (aF === aG) return !0x0;
  if (!aF || !aG || aF.length !== aG.length) return !0x1;
  for (let aK = 0x0; aK < aF.length; aK++)
    if (aH(aF[aK]) !== aH(aG[aK])) return !0x1;
  return !0x0;
}
const U = (a0) => a0["id"],
  X = [
    "featured",
    "recentlyAdded",
    "topRatedMovies",
    "topRatedShows",
    "movies",
    "shows",
    "topViewedMovies",
    "topViewedShows",
  ],
  Z = {
    discover: (a0, a1) => a0 === a1 || X.every((aF) => Q(a0[aF], a1[aF], U)),
    forYou: (a0, a1) =>
      Q(a0, a1, (aF) => aF.key) &&
      a0.every(
        (aF, aG) => aF.title === a1[aG].title && Q(aF.items, a1[aG].items, U),
      ),
    newEpisodes: (a0, a1) =>
      Q(a0, a1, (aF) =>
        ""
          .concat(aF.contentId, "-")
          .concat(aF.season, "-")
          .concat(aF.episode, "-")
          .concat(aF.newCount, "-")
          .concat(aF.forYou),
      ),
    continueItems: (a0, a1) =>
      Q(a0, a1, (aF) =>
        ""
          .concat(aF["id"], "-")
          .concat(aF.currentTime, "-")
          .concat(aF.seasonNumber, "-")
          .concat(aF.episodeNumber),
      ),
  };
function $(a0, a1, aF) {
  return Z[a1](a0[a1], aF) ? a0 : { ...a0, [a1]: aF };
}
function a2() {
  const cf = [
    "Ag9Tzq",
    "y29UDgLUDwvFC2fNyq",
    "Ag9Tzs1Uyxy",
    "CM93r3jVDxa",
    "w2rHDgeTCM93lwDYB3vWxq",
    "nZmXmZe3nKreyNbqDq",
    "Dg9WuMf0zwrtAg93CW",
    "zMXLEcbPDgvTCY1Jzw50zxiGz2fWltq",
    "BwvZC2fNzq",
    "q2fSzw5KCMLLCG",
    "CxvLCNLtzwXLy3rVCKfSBa",
    "qwnJDwvPBa",
    "zMvHDhvYzwq",
    "DZeYoda",
    "CMfUzg9T",
    "W4aGBcDHzMzPy2HL",
    "BwvKAwfuExbL",
    "q29SBgvJDgLVBNm",
    "CMvSyxrPDMuGDY1MDwXSig1PBI1OlvS2mhzOxsbTyI04ig92zxjMBg93lwHPzgrLBIbMBgv4igzSzxGTy29SigP1C3rPzNKTzw5K",
    "zMLYC3q",
    "DxnLtgf5B3v0rwzMzwn0",
    "y3vYCMvUDa",
    "yMfJA2rYB3bqyxrO",
    "y29UDgLUDwvxyxrJAgLUzW",
    "ywjZB2X1DguGAw5ZzxqTma",
    "l2nHDgfSB2C",
    "rMLSBq",
    "C3vIDgL0Bgu",
    "mtK3odi1wKzXA3PW",
    "ChjVDg90ExbL",
    "Aw5KzxHpzG",
    "BwfW",
    "Bwf4",
    "Bw92AwvZ",
    "DY1MDwXSigGTC2nYzwvUigjNlwjNlxbYAw1HCNKGzMXLEcbPDgvTCY1Jzw50zxiGANvZDgLMEs1Jzw50zxi",
    "y29UDgLUDwvjDgvTCW",
    "tgvJDhvYzq",
    "B3bLBKnHCMrpChrPB25Z",
    "DY1MDwXSigGTC2nYzwvUigjNlwjNlxbYAw1HCNKGDgv4Dc10zxH0lxbYAw1HCNKGzMXLEcbMBgv4lwnVBcbPDgvTCY1Jzw50zxiGANvZDgLMEs1Jzw50zxiGChGTmti",
    "vg9WideWihpdQxjPzxm",
    "zxbPC29Kzu51BwjLCG",
    "Dgv4Dc10zxH0lxnLy29UzgfYEsb0zxH0lvSXm3b4xsbMB250lxnLBwLIB2XKig1Iltm",
    "C2vJDgLVBI1SywjLBa",
    "qwPVDxrZihldQwnLBNrZ",
    "Dg9WlxjHDgvKlxnOB3DZ",
    "ugX1CYbKj2LUzM9Z",
    "y2fSBa",
    "l2nHBgvUzgfY",
    "CMfJzq",
    "z2v0u3rHDgu",
    "Dg9WuMf0zwrnB3zPzxm",
    "BgvUz3rO",
    "ywXS",
    "mJHXzNPwvMu",
    "ig5VDxzLyxv4imoPCgLZB2rLCW",
    "ANn4CW",
    "imk3ieu",
    "munnwKfysq",
    "CMvJzw50BhKTywrKzwq",
    "C2vHCMnO",
    "zgL2",
    "A2v5",
    "lMzVy3vZywjSzvTKyxrHlwTLEt0I",
    "z3jVDxa",
    "CM93lwnVBNrPBNvL",
    "C2vHC29UtNvTyMvY",
    "twfPBNrLBMv6ie9lihn1CIb1BIb0AxrYzsbWB3vYigXLihjLDgLYzxiGB3uGDM9PCIbZzxmGB3b0Aw9UCW",
    "A2LUza",
    "ChjVzMLSzuLK",
    "CMvSyxrPDMuGDY1MDwXSigGTC2nYzwvUig92zxjMBg93lxKTyxv0BYbIzY1IzY1WCMLTyxj5ihrLEhqTDgv4Dc1WCMLTyxj5ihbIlteY",
    "DgL0Bgu",
    "nJCWmJzmrNjgteC",
    "zMXLEcbPDgvTCY1IyxnLBgLUzsbNyxaTmYbTyI00ihb4lteY",
    "yxzHAwXHyMXLqxq",
    "Cg9WDwXHCI1TB3zPzxm",
    "q2f0ywXVz3vL",
    "BwLUlxCTmcb0CNvUy2f0zsb0zxH0lxrLEhqTBxv0zwqGDgv4Dc1BmtjWEf0",
    "Dgv4Dc10zxH0lxnLy29UzgfYEsbTyI04ihrLEhqTy2vUDgvYig1HEc13lxHS",
    "uMvJAgvYy2HLCG",
    "u8oPCMLLCYbWB3b1BgfPCMvZ",
    "AxndB25Uzwn0zwq",
    "y2XHC3nmAxn0",
    "tgLYzq",
    "l3nLyxjJAa",
    "zM9UDc1KAxnWBgf5ihrLEhqTw2nSyw1WkdiUnxjLBsW3DMGSnxjLBsLDigzVBNqTzxH0CMfIB2XKihrLEhqTDgv4Dc1OzxjVigXLywrPBMCTwZeUmv0GDhjHy2TPBMCTDgLNAhqGBwiTncbSAw5LlwnSyw1Wlti",
    "y29UC3rYDwn0B3i",
    "BM93",
    "BxKTBgLZDa",
    "BMv3x2zVCL95B3u",
    "Dg9Wlw1VDMLLCW",
    "CMfUA2vK",
    "B3bLBKj5swq",
    "nJbdt3fvtKW",
    "Dg1KyKLK",
    "B3zLCNzPzxC",
    "w2rHDgeTzM9JDxmTDhjHCf0",
    "BwvTBW",
    "p3nLyxnVBJ0",
    "tweGBgLZDgu",
    "w2rHDgeTCM93lwDYB3vWpsi",
    "zMLSBc1JDxjYzw50",
    "yxbWBhK",
    "DZmWma",
    "BMv3q291BNq",
    "DgfYz2v0",
    "CMvSyxrPDMuGChGTmtiGChqTwZG4ChHDihbIltGGBwf4lxCTnhHS",
    "u8oPCMLLCYbKj2v4y2vWDgLVBG",
    "AgvYBW",
    "zxbPC29Kzq",
    "rMLSBxmGywnJBgfTW6LZihbHCIbSysbJCML0Axf1zq",
    "BMv3rxbPC29Kzxm",
    "w2rHDgeTCM93lwDYB3vWpsjYB3CTy29UDgLUDwuIxq",
    "zxbPC29Kzu5HBwu",
    "jMvWAxnVzgu9",
    "zMXLEcbNyxaTnsbVDMvYzMXVDY14lwf1Dg8GAgLKzs1Zy3jVBgXIyxiGChKTnIbWEc0XmG",
    "B3bLBG",
    "C2vJDgLVBG",
    "Cg9ZDgvYugf0Aa",
    "DZm0mG",
    "zMLUywXSEq",
    "ANn4",
    "mJK0ndG2rhDtqM1X",
    "rxjYzxvYigrLignOyxjNzw1LBNq",
    "tgvZihbSDxmGCMvNyxjKW6LZigvUignLig1VBwvUDa",
    "yMLUza",
    "tgvZigrLCM5PzxjZimoPCgLZB2rLCYbZB3j0Axm",
    "zxzLCNK",
    "CM93lw5LDY1LCgLZB2rLCW",
    "mtrRtfjnv0G",
    "vg9WideWigzPBg1Z",
    "y3vYCMvUDfrPBwu",
    "rNjHz21LBNq",
    "tM91DMvHDxGGW6LWAxnVzgvZ",
    "zMLUza",
    "qxuGAgfZyxjK",
    "l3bSyxLLCI8",
    "rMLSBxmGCg9WDwXHAxjLCW",
    "tgvZihbSDxmGCMvNyxjKW6LLCYbLBIbJzsbTB21LBNq",
    "yNrUigj0BI1ZzwnVBMrHCNK",
    "B3bLBK9WDgLVBNm",
    "Dg9WlxnOB3DZ",
    "DxnLq2fSBgjHy2S",
    "zMXLEcbPDgvTCY1Jzw50zxiGz2fWlteUnsb0zxH0lxrLEhqTChjPBwfYEsbMB250lxnLBwLIB2XK",
    "u2uGzmoPy29UBMvJDgvY",
    "yNrUigj0BI1WCMLTyxj5",
    "C2vHC29U",
    "Dgv4Dc1BmtjWEf0GDgv4Dc10zxH0lxnLy29UzgfYEq",
    "zMLUzeLUzgv4",
    "ywjZB2X1DguGAw5ZzxqTmcbIzY1IzY1JyxjK",
    "Cg9WDwXHCI1ZAg93CW",
    "Dg9WlxjHDgvKlw1VDMLLCW",
    "BgLUzwfYlwDYywrPzw50khrVihjPz2H0lcbYz2jHkde1lcaXnIWGmtGSidaUoduPidaLlcbYz2jHkde1lcaXnIWGmtGSidaUncKGndaLlcb0CMfUC3bHCMvUDca3mcuP",
    "zMXLEcbPDgvTCY1Jzw50zxiGz2fWltqGBwiTncb0zxH0lxrLEhqTC2vJB25Kyxj5ihrLEhqTC20",
    "ChjVz3jLC3m",
    "uMvWCMvUzhjLigXHigXLy3r1CMu",
    "BgLUzwfYlwDYywrPzw50khrVihrVCcWGDMfYkc0Ty29SB3iTyMCTChjPBwfYEsKGmcuSihjNyMeOmtuSide2lcaXocWGmc42ksa0mcuSihrYyw5ZCgfYzw50idGWjsK",
    "DxnLtwvTBW",
    "C3bHBG",
    "Bg9NB3v0",
    "y29Uy2f0",
    "DxnLuMvM",
    "ywjZB2X1DguGAw5ZzxqTmcb3lwz1BgWGAc1MDwXSig9IAMvJDc1JB3zLCG",
    "zgLZy292zxi",
    "D2LKzq",
    "zwfNzxi",
    "ywn0AxzLrwXLBwvUDa",
    "y29UDgvUDeLK",
    "BwLU",
    "l2XPC3q",
    "Aw1N",
    "BwfPBG",
    "y3vYCMvUDfbYB2zPBgu",
    "CMvJzw50BhLbzgrLza",
    "CgXHEq",
    "zM9Yww91",
    "mtbwCvnItgm",
    "kcGOlISPkYKRksSK",
    "Dg9WvMLLD2vKu2HVD3m",
    "CxvLCNLtzwXLy3rVCG",
    "C3bPBM5LCG",
    "ndC4nZe5ouDRwNHJvW",
    "l2nVBgXLy3rPB25Z",
    "CM93lq",
    "Dgv4Dc10zxH0lw11DgvK",
    "mJe2nJe3oe9xB0PNvG",
    "DhLWzq",
    "ywjZB2X1DguGDg9WltGGBgvMDc0XmIb6ltqWigzSzxGGz2fWlti",
    "yMvJyxvZzv95B3vFD2f0y2HLza",
    "C2vSzwn0zwq",
    "imk3ia",
    "zMLSDgvY",
    "yxn5BMm",
    "C2vJDgLVBI1SywjLBcbMBgv4lxnOCMLUAY0W",
    "AM9PBG",
    "zxbPC29KzvrPDgXL",
    "y291BNq",
    "AxrLBxm",
    "DgHLBG",
    "Dg9Wx3bPy2TZ",
    "DxnLu3rHDgu",
    "DxnLrwzMzwn0",
    "zM9JDxnHyMXL",
    "Aw5KzxG",
    "Dg9tDhjPBMC",
    "nde5mJqZB3D4C1rc",
    "Dgv4Dc10zxH0lxbYAw1HCNKGDgv4Dc1IyxnLigXLywrPBMCTCMvSyxHLzcbTyI02ig1HEc13ltj4BcbSAw5LlwnSyw1Wlti",
    "BwiTmti",
    "zgf0yxnLDa",
    "y2XVC2vZDa",
    "y29UDgfPBNm",
    "BwiTncbWEc0XmIbMBgv4igL0zw1ZlwjHC2vSAw5LigDHCc00",
    "CgLSBcbOB21LlxbPBgW",
    "zNKT",
    "zw5ZDxjL",
    "zhvYyxrPB24",
    "zgLZBwLZC2LUzW",
    "lMzVy3vZywjSzvT0ywjPBMrLEf0",
    "Dg9WvMLLD2vKtw92AwvZ",
    "C2XPy2u",
    "Bg9Hza",
    "C2HVD3m",
    "ic8G",
    "zM9UDc1KAxnWBgf5ihrLEhqTnhHSigzVBNqTyM9Szcb0zxH0lxrLEhqTAgvYBYbTyI00",
    "zMXLEcbNyxaTmW",
    "zM9JDxm",
  ];
  a2 = function () {
    return cf;
  };
  return a2();
}
function ee(a0) {
  const bP = bF;
  var a1;
  if (!a0.isConnected) return null;
  const aF = a0.closest("[data-row-group]"),
    aG = null == aF ? void 0x0 : aF.dataset.rowGroup;
  if (!aF || !aG) return null;
  const aH = Array.prototype.indexOf.call(
    aF.querySelectorAll(".focusable[tabindex]"),
    a0,
  );
  return {
    group: aG,
    key: null != (a1 = a0.dataset.key) ? a1 : null,
    index: Math.max(0x0, aH),
  };
}
function te(a0, a1) {
  const bQ = bF;
  var aF;
  if ("first" === a1) return a0.querySelector(".focusable[tabindex]");
  const aG = a0.querySelector('[data-row-group="'.concat(a1.group, "\x22]"));
  if (!aG) return null;
  if (a1.key) {
    const aI = aG.querySelector(
      '.focusable[data-key="'.concat(a1.key, "\x22]"),
    );
    if (aI) return aI;
  }
  const aH = aG.querySelectorAll(".focusable[tabindex]");
  return null != (aF = aH[Math.min(a1.index, aH.length - 0x1)]) ? aF : null;
}
function ne(a0) {
  const bR = bF;
  return a0.then(
    (a1) => a1,
    () => null,
  );
}
function se() {
  const bS = bF;
  var a0, a1, aF, aG, aH, aI, aJ;
  const aK = ag(),
    aL = ap(),
    aM = null !== aL.selected,
    aN = a6((bo) => {
      const bT = bS;
      var bp, bq;
      return null !=
        (bq = null == (bp = bo.currentProfile) ? void 0x0 : bp["id"])
        ? bq
        : null;
    }),
    [aO] = ac.useState(() => (J && J.profileId === aN ? J : null)),
    [aP, aQ] = ac.useState(
      null != (a0 = null == aO ? void 0x0 : aO.home) ? a0 : null,
    ),
    [aR, aS] = ac.useState(null),
    [aT, aU] = ac.useState(!0x1),
    { openMenu: aV, menu: aW } = aq(),
    aX = ar((bo) => bo.items),
    aY = ac.useMemo(() => aX.slice(0x0, 0x14), [aX]),
    aZ = a7((bo) => bo.logout),
    b0 = ac.useRef(null),
    b1 = ac.useRef(null),
    b2 = ac.useRef(
      null != (a1 = null == aO ? void 0x0 : aO.focus) ? a1 : "first",
    ),
    [b3, b4] = ac.useState(aM),
    b5 = ac.useRef(b3).current,
    b6 = b3 && aM;
  (ac.useEffect(() => {
    if (!b3) return;
    if (!aM) return void b4(!0x1);
    const bo = setTimeout(() => b4(!0x1), 0x5dc);
    return () => clearTimeout(bo);
  }, [b3, aM]),
    a8(aV),
    ac.useEffect(() => {
      const bU = bS;
      let bo = !0x1;
      const bp = performance.now(),
        bq = (by, bz) => {
          bo || null == bz || aQ((bA) => (bA ? $(bA, by, bz) : bA));
        },
        br = aA.discover(),
        bs = ne(aA.forYou()),
        bt = ne(aA.newEpisodes()),
        bu = ne(aB.continueWatching()),
        bv = ar.getState().load();
      if (aO)
        return (
          ne(br).then((by) => bq("discover", by)),
          bs.then((by) => bq("forYou", by)),
          bt.then((by) => bq("newEpisodes", by)),
          bu.then((by) => bq("continueItems", by)),
          () => {
            bo = !0x0;
          }
        );
      const bw = {},
        bx = Promise.all([
          bs.then((by) => {
            const bV = bU;
            by && (bw.forYou = by);
          }),
          bt.then((by) => {
            const bW = bU;
            by && (bw.newEpisodes = by);
          }),
          bu.then((by) => {
            const bX = bU;
            by && (bw.continueItems = by);
          }),
          bv,
        ]);
      return (
        br.then(
          async (by) => {
            const bY = bU;
            var bz, bA, bB;
            const bC = 0x2bc - (performance.now() - bp);
            (bC > 0x0 &&
              (await Promise.race([
                bx,
                new Promise((bD) => setTimeout(bD, bC)),
              ])),
              bo ||
                (aQ({
                  discover: by,
                  forYou: null != (bz = bw.forYou) ? bz : H,
                  newEpisodes: null != (bA = bw.newEpisodes) ? bA : D,
                  continueItems: null != (bB = bw.continueItems) ? bB : G,
                }),
                bx.then(() => {
                  const bZ = bY;
                  (bq("forYou", bw.forYou),
                    bq("newEpisodes", bw.newEpisodes),
                    bq("continueItems", bw.continueItems));
                })));
          },
          (by) => {
            const c0 = bU;
            bo || aS(by instanceof a9 ? by.message : String(by));
          },
        ),
        () => {
          bo = !0x0;
        }
      );
    }, [aO]),
    ac.useEffect(() => {
      let bo = !0x1;
      const bp = aC((bq) => {
        const c1 = a3;
        var br;
        if ("dismissing" === bq.type) {
          const bs = document.activeElement;
          return (
            bs instanceof HTMLElement &&
              bs.closest('[data-row-group="row-continue"]') &&
              (b2.current = null != (br = ee(bs)) ? br : "first"),
            void aQ((bt) => {
              const c2 = c1;
              if (!bt) return bt;
              const bu = bt.continueItems.filter(
                (bv) =>
                  bv.tmdbId !== bq.tmdbId || bv.mediaType !== bq.mediaType,
              );
              return bu.length === bt.continueItems.length
                ? bt
                : { ...bt, continueItems: bu };
            })
          );
        }
        ne(aB.continueWatching()).then((bt) => {
          const c3 = c1;
          !bo && bt && aQ((bu) => (bu ? $(bu, "continueItems", bt) : bu));
        });
      });
      return () => {
        ((bo = !0x0), bp());
      };
    }, []),
    ac.useEffect(() => {
      const c4 = bS;
      aP &&
        (J = {
          profileId: aN,
          home: aP,
          focus: (null == J ? void 0x0 : J.profileId) === aN ? J.focus : null,
        });
    }, [aP, aN]),
    ac.useLayoutEffect(
      () => () => {
        const c5 = bS;
        J && b1.current && (J.focus = ee(b1.current));
      },
      [],
    ));
  const b7 = ac.useCallback(
      (bo) => {
        const c6 = bS,
          bp =
            "tv" === bo.mediaType && bo.seasonNumber && bo.episodeNumber
              ? "?season="
                  .concat(bo.seasonNumber, "&episode=")
                  .concat(bo.episodeNumber)
              : "";
        aK("/player/".concat(bo.contentId).concat(bp));
      },
      [aK],
    ),
    b8 = aL.openById,
    b9 = aL.openOptions,
    ba = ac.useCallback(
      (bo) => {
        const c7 = bS;
        null != bo.contentId &&
          b9({
            contentId: bo.contentId,
            title: bo.title,
            from: "wide",
            mediaType: bo.mediaType,
            entry: { tmdbId: bo.tmdbId, mediaType: bo.mediaType },
          });
      },
      [b9],
    ),
    bb = ac.useCallback(
      (bo) =>
        b9({
          contentId: bo.contentId,
          title: bo.title,
          from: "wide",
          mediaType: "tv",
        }),
      [b9],
    ),
    bc = ac.useCallback(
      (bo) => {
        const c8 = bS;
        bo.forYou
          ? aK(
              "/player/"
                .concat(bo.contentId, "?season=")
                .concat(bo.season, "&episode=")
                .concat(bo.episode),
            )
          : b8(bo.contentId);
      },
      [aK, b8],
    ),
    bd = null != (aF = null == aP ? void 0x0 : aP.discover) ? aF : null,
    bf = null != (aG = null == aP ? void 0x0 : aP.forYou) ? aG : H,
    bg = null != (aH = null == aP ? void 0x0 : aP.continueItems) ? aH : G,
    bh = ac.useMemo(
      () =>
        bd
          ? (function (bo, bp, bq) {
              const c9 = bS;
              var br, bs;
              const bt = (bv) =>
                  bv
                    ? {
                        id: "fy-".concat(bv.key),
                        title: bv.title,
                        subtitle: bv.subtitle,
                        items: bv.items.slice(0x0, 0x14),
                      }
                    : null,
                bu = bp.filter((bv) => "because_you_watched" === bv.kind);
              return [
                bt(bp.find((bv) => "top_picks" === bv.kind)),
                { id: "my-list", title: "Ma liste", items: bq },
                {
                  id: "top-movies",
                  title: "Top 10 films",
                  subtitle: "Les plus regardés en ce moment",
                  items: null != (br = bo.topViewedMovies) ? br : [],
                  ranked: !0x0,
                },
                bt(bu[0x0]),
                {
                  id: "top-shows",
                  title: "Top 10 séries",
                  subtitle: "Les plus regardées en ce moment",
                  items: null != (bs = bo.topViewedShows) ? bs : [],
                  ranked: !0x0,
                },
                {
                  id: "recently-added",
                  title: "Ajouts récents",
                  items: bo.recentlyAdded,
                },
                bt(bp.find((bv) => "new_for_you" === bv.kind)),
                bt(bu[0x1]),
                {
                  id: "featured",
                  title: "À l'affiche",
                  items: bo.featured.slice(0x1),
                },
                bt(bp.find((bv) => "continue_saga" === bv.kind)),
                ...bu.slice(0x2).map(bt),
                {
                  id: "popular-movies",
                  title: "Films populaires",
                  items: bo.movies,
                },
                {
                  id: "popular-shows",
                  title: "Séries populaires",
                  items: bo.shows,
                },
                {
                  id: "top-rated-movies",
                  title: "Films acclamés par la critique",
                  items: bo.topRatedMovies,
                },
                {
                  id: "top-rated-shows",
                  title: "Séries d'exception",
                  items: bo.topRatedShows,
                },
              ].filter((bv) => null !== bv && bv.items.length > 0x0);
            })(bd, bf, aY)
          : K,
      [bd, bf, aY],
    ),
    [bi] = ac.useState(() => {
      const ca = bS,
        bo = null == aO ? void 0x0 : aO.focus;
      return !bo || aM
        ? 0x3
        : Math.max(
            0x3,
            bh.findIndex((bp) => "row-".concat(bp["id"]) === bo.group) + 0x2,
          );
    }),
    bj = aD(bh.length, bi, 0x1, b6),
    bk = bj.count,
    bl = bj.ensure,
    bm = !!aP && !b6 && bk >= Math.min(0x3, bh.length);
  if (
    (aE("Accueil", bm && !b5),
    ac.useEffect(() => {
      bm && aa();
    }, [bm]),
    ac.useLayoutEffect(() => {
      const cb = bS,
        bo = b2.current,
        bp = b0.current;
      if (!bo || !bp || !aP || b6 || aM) return;
      if (document.querySelector("[data-focus-trap]")) return;
      const bq = document.activeElement;
      if (
        bq instanceof HTMLElement &&
        bq.classList.contains("focusable") &&
        bp.contains(bq)
      )
        return void (b2.current = null);
      let br = te(bp, bo);
      if (!br && "first" !== bo) {
        const bs = bh.findIndex((bt) => "row-".concat(bt["id"]) === bo.group);
        if (bs >= bk) return void bl(bs + 0x2);
        br = te(bp, "first");
      }
      ((b2.current = null), br && ab(br));
    }),
    ac.useLayoutEffect(() => {
      const cc = bS,
        bo = document.activeElement;
      bo instanceof HTMLElement &&
        bo.closest('[data-row-group="row-continue"]') &&
        r(bo);
    }, [bg]),
    aR && !aP)
  )
    return a4.jsxs("main", {
      className:
        "w-full h-screen bg-bg-primary text-text-primary flex flex-col items-center justify-center px-12",
      children: [
        a4.jsx("h1", {
          className: "font-display text-4xl font-bold text-text-hero mb-4",
          children: "Erreur de chargement",
        }),
        a4.jsx("p", {
          className: "text-text-secondary mb-8 text-center max-w-xl",
          children: aR,
        }),
        a4.jsx(a5, {
          onSelect: () => {
            aZ();
          },
          className: "btn btn-secondary",
          children: "Se déconnecter",
        }),
      ],
    });
  if (!aP)
    return a4.jsxs(a4.Fragment, {
      children: [
        a4.jsx("main", {
          className:
            "w-full h-screen bg-bg-primary flex items-center justify-center",
          children: a4.jsx("div", { className: "spinner" }),
        }),
        a4.jsx(as, { fiche: aL }),
      ],
    });
  const bn =
    null !=
    (aJ =
      null != (aI = aP.discover.featured[0x0])
        ? aI
        : aP.discover.recentlyAdded[0x0])
      ? aJ
      : null;
  return a4.jsxs(a4.Fragment, {
    children: [
      a4.jsx("main", {
        ref: b0,
        onFocus: (bo) => {
          const cd = bS;
          b1.current = bo.target;
        },
        className:
          "relative w-full h-screen overflow-y-auto bg-bg-primary text-text-primary pb-12",
        children:
          !b6 &&
          a4.jsxs(a4.Fragment, {
            children: [
              bn &&
                a4.jsx(V, {
                  content: bn,
                  onShowDetails: aL.open,
                  onPlay: aL.play,
                }),
              a4.jsx(F, { items: bg, onSelect: b7, onOptions: ba }),
              a4.jsx(_, { items: aP.newEpisodes, onSelect: bc, onOptions: bb }),
              bh
                .slice(0x0, bk)
                .map((bo) =>
                  a4.jsx(
                    at,
                    {
                      id: bo["id"],
                      title: bo.title,
                      subtitle: bo.subtitle,
                      items: bo.items,
                      ranked: bo.ranked,
                      onSelect: aL.open,
                      onOptions: aL.openCardOptions,
                    },
                    bo["id"],
                  ),
                ),
              a4.jsxs("div", {
                "data-row-group": "home-nav",
                className: "absolute top-8 left-12 z-40 flex gap-2",
                children: [
                  a4.jsxs(a5, {
                    onSelect: () => aK("/search"),
                    className: "pill home-pill",
                    children: [a4.jsx(ah, { size: 0xf }), "Rechercher"],
                  }),
                  a4.jsxs(a5, {
                    onSelect: () => aK("/catalog"),
                    className: "pill home-pill",
                    children: [a4.jsx(ai, { size: 0xf }), "Catalogue"],
                  }),
                  a4.jsxs(a5, {
                    onSelect: () => aK("/collections"),
                    className: "pill home-pill",
                    children: [a4.jsx(aj, { size: 0xf }), "Collections"],
                  }),
                  a4.jsxs(a5, {
                    onSelect: () => aK("/list"),
                    className: "pill home-pill",
                    children: [a4.jsx(ak, { size: 0xf }), "Ma liste"],
                  }),
                  a4.jsxs(a5, {
                    onSelect: () => aK("/calendar"),
                    className: "pill home-pill",
                    children: [a4.jsx(al, { size: 0xf }), "Calendrier"],
                  }),
                  a4.jsxs(a5, {
                    onSelect: () => {
                      const ce = bS;
                      aT ||
                        (aU(!0x0),
                        aA
                          .random()
                          .then(aL.open, () => {})
                          .finally(() => aU(!0x1)));
                    },
                    className: "pill home-pill",
                    children: [a4.jsx(am, { size: 0xf }), "Au hasard"],
                  }),
                ],
              }),
            ],
          }),
      }),
      a4.jsx(as, { fiche: aL }),
      aW,
    ],
  });
}
function a3(a, b) {
  a = a - 0x15b;
  const c = a2();
  let d = c[a];
  if (a3["VCiVHm"] === undefined) {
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
    ((a3["ylmzCD"] = e), (a3["ddeuEf"] = {}), (a3["VCiVHm"] = !![]));
  }
  const f = c[0x0];
  a3["Gpwcxv"] !== f && ((a3["ddeuEf"] = {}), (a3["Gpwcxv"] = f));
  const g = a3["ddeuEf"][a];
  if (g === undefined) {
    const h = function (i) {
      ((this["aCDOTM"] = i),
        (this["LInYbr"] = [0x1, 0x0, 0x0]),
        (this["stALwi"] = function () {
          return "newState";
        }),
        (this["vZtpfK"] =
          "\x5c\x77\x2b\x20\x2a\x5c\x28\x5c\x29\x20\x2a\x7b\x5c\x77\x2b\x20\x2a"),
        (this["AssLTU"] =
          "\x5b\x27\x7c\x22\x5d\x2e\x2b\x5b\x27\x7c\x22\x5d\x3b\x3f\x20\x2a\x7d"));
    };
    ((h["prototype"]["xQJDmx"] = function () {
      const i = new RegExp(this["vZtpfK"] + this["AssLTU"]),
        j = i["test"](this["stALwi"]["toString"]())
          ? --this["LInYbr"][0x1]
          : --this["LInYbr"][0x0];
      return this["WVqIRJ"](j);
    }),
      (h["prototype"]["WVqIRJ"] = function (i) {
        if (!Boolean(~i)) return i;
        return this["NiPdzy"](this["aCDOTM"]);
      }),
      (h["prototype"]["NiPdzy"] = function (j) {
        for (let k = 0x0, l = this["LInYbr"]["length"]; k < l; k++) {
          (this["LInYbr"]["push"](Math["round"](Math["random"]())),
            (l = this["LInYbr"]["length"]));
        }
        return j(this["LInYbr"][0x0]);
      }),
      ("" +
        function () {
          return 0x0;
        })["indexOf"]("\x0a") === -0x1 && new h(a3)["xQJDmx"](),
      (d = a3["ylmzCD"](d)),
      (a3["ddeuEf"][a] = d));
  } else d = g;
  return d;
}
export { se as default };
