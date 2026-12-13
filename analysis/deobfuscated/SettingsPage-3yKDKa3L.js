const aN = Q;
(function (ag, ah) {
  const aK = Q,
    ai = ag();
  while (!![]) {
    try {
      const aj =
        (parseInt("6349wLCUfR") / 0x1) * (parseInt("24IJotrF") / 0x2) +
        (parseInt("4314DWHqJy") / 0x3) * (-parseInt("84GbPtiu") / 0x4) +
        parseInt("4125240BIfnBr") / 0x5 +
        parseInt("331296ypshHW") / 0x6 +
        (parseInt("56jkWhvN") / 0x7) * (parseInt("375016QeRVmn") / 0x8) +
        (parseInt("95643aztCpn") / 0x9) * (-parseInt("590QiQdrq") / 0xa) +
        (-parseInt("2729639GIcUQP") / 0xb) * (parseInt("12aLUsWg") / 0xc);
      if (aj === ah) break;
      else ai["push"](ai["shift"]());
    } catch (ak) {
      ai["push"](ai["shift"]());
    }
  }
})(K, 0x68090);
const J = (function () {
    let ag = !![];
    return function (ah, ai) {
      const aj = ag
        ? function () {
            const aL = Q;
            if (ai) {
              const ak = ai.apply(ah, arguments);
              return ((ai = null), ak);
            }
          }
        : function () {};
      return ((ag = ![]), aj);
    };
  })(),
  I = J(this, function () {
    const aM = Q;
    if (I.bind().toString().indexOf("\x0a") !== -0x1) return;
    return I.toString()
      .search("(((.+)+)+)+$")
      .toString()
      .constructor(I)
      .search("(((.+)+)+)+$");
  });
I();
import {
  c as W,
  e as X,
  j as Y,
  F as Z,
  f as a0,
  b as a1,
  a as a2,
  p as a3,
  A as a4,
  _ as a5,
} from "./index-Urv_iPFs.js";
import {
  d as a6,
  M as a7,
  m as a8,
  U as a9,
  G as aa,
} from "./vendor-Cpa6BEPx.js";
import { u as ab, p as ac, r as ad } from "./usePerfReady-CnvtCMUL.js";
import { r as ae, s as af } from "./subtitleStyle-Di3EhR0Q.js";
const j = a6.lazy(() =>
    a5(() => import("./AvatarPicker-gCg2IDKY.js"), [], import.meta.url),
  ),
  S = [
    { id: "playback", label: "Lecture", icon: Y.jsx(a7, { size: 0x10 }) },
    { id: "subtitles", label: "Sous-titres", icon: Y.jsx(a8, { size: 0x10 }) },
    { id: "profile", label: "Profil", icon: Y.jsx(a9, { size: 0x10 }) },
    { id: "measures", label: "Mesures", icon: Y.jsx(aa, { size: 0x10 }) },
  ],
  y = [
    { value: null, label: "Auto" },
    { value: "fr", label: "VF" },
    { value: "en", label: "VO" },
  ],
  N = [
    { value: "on", label: "Activé" },
    { value: "off", label: "Désactivé" },
  ],
  w = [
    { value: null, label: "Automatiques" },
    { value: "off", label: "Aucun" },
    { value: "fr", label: "FR" },
    { value: "en", label: "EN" },
  ],
  P = [
    { value: null, label: "Auto" },
    { value: 0x16, label: "Petit" },
    { value: 0x1e, label: "Normal" },
    { value: 0x26, label: "Grand" },
    { value: 0x30, label: "Très grand" },
  ],
  A = [
    { value: 0x3c, label: "Basse" },
    { value: 0x78, label: "Normale" },
    { value: 0xc8, label: "Haute" },
    { value: 0x12c, label: "Très haute" },
  ],
  C = [
    { value: "cream", label: "Crème", swatch: "#EBE6DE" },
    { value: "white", label: "Blanc", swatch: "#FFFFFF" },
    { value: "yellow", label: "Jaune", swatch: "#F3D678" },
    { value: "orange", label: "Orange", swatch: "#F0A868" },
    { value: "green", label: "Vert", swatch: "#8FD694" },
    { value: "cyan", label: "Cyan", swatch: "#7FD0E8" },
    { value: "pink", label: "Rose", swatch: "#EFA3CB" },
    { value: "black", label: "Noir", swatch: "#0C0C0C" },
  ],
  E = [
    { value: "none", label: "Aucun" },
    { value: "black", label: "Noir" },
    { value: "grey", label: "Gris" },
    { value: "white", label: "Blanc" },
  ],
  F = [
    { value: 0x19, label: "25 %" },
    { value: 0x32, label: "50 %" },
    { value: 0x4b, label: "75 %" },
    { value: 0x64, label: "100 %" },
  ],
  k = [
    { value: "shadow", label: "Ombre" },
    { value: "outline", label: "Contour" },
    { value: "none", label: "Aucun" },
  ],
  z = [
    { value: "sans", label: "Sans" },
    { value: "serif", label: "Serif" },
    { value: "mono", label: "Mono" },
  ],
  L = [
    { value: "regular", label: "Normale" },
    { value: "bold", label: "Gras" },
  ],
  O = 0.34;
function R(ag) {
  const aO = aN;
  a2.put("/profiles/active/preferences", ag).catch(() => {});
}
function T() {
  const aQ = aN,
    ag = W((aw) => {
      const aP = Q;
      var ax;
      return null == (ax = aw.currentProfile) ? void 0x0 : ax.name;
    }),
    [ah, ai] = a6.useState("playback"),
    [aj, ak] = a6.useState(null),
    [al, am] = a6.useState(null),
    [an, ao] = a6.useState(null),
    [ap, aq] = a6.useState(!0x0),
    ar = X((aw) => aw.antiSpoil),
    as = a6.useRef(null),
    at = a6.useRef(null),
    au = null !== aj;
  (ab("Paramètres", au),
    a6.useEffect(() => {
      const aR = aQ;
      var aw, ax;
      if (!au) return;
      const ay = document.activeElement;
      (ay instanceof HTMLElement && ay.classList.contains("focusable")) ||
        null ==
          (ax =
            null == (aw = as.current)
              ? void 0x0
              : aw.querySelector(".focusable[tabindex]")) ||
        ax.focus({ preventScroll: !0x0 });
    }, [au]));
  const av = () => {
    const aS = aQ;
    var aw;
    const ax =
      null == (aw = at.current)
        ? void 0x0
        : aw.querySelector(".focusable[tabindex]");
    ax && a0(ax);
  };
  return (
    a6.useEffect(() => {
      let aw = !0x1;
      return (
        (async () => {
          const aT = Q;
          var ax, ay, az, aA, aB, aC, aD;
          const [, aE] = await Promise.all([
            a1.getState().loadCurrentUser(),
            ac.list().catch(() => null),
          ]);
          if (aw) return;
          const aF =
              null == (ax = W.getState().currentProfile) ? void 0x0 : ax["id"],
            aG =
              null !=
              (aA =
                null == (ay = null == aE ? void 0x0 : aE.profiles)
                  ? void 0x0
                  : ay.find((aI) => aI["id"] === aF))
                ? aA
                : null == (az = null == aE ? void 0x0 : aE.profiles)
                  ? void 0x0
                  : az[0x0],
            aH = {
              ...(null !=
              (aC =
                null == (aB = a1.getState().user) ? void 0x0 : aB.preferences)
                ? aC
                : {}),
              ...(null != (aD = null == aG ? void 0x0 : aG.preferences)
                ? aD
                : {}),
            };
          (am(
            (function (aI) {
              const aU = aT,
                aJ = aI.preferredAudioLang;
              return "fr" === aJ || "en" === aJ ? aJ : null;
            })(aH),
          ),
            ao(
              X.getState().subtitlesForced
                ? null
                : (function (aI) {
                    const aV = aT,
                      aJ = aI.preferredSubtitleLang;
                    return "fr" === aJ || "en" === aJ || "off" === aJ
                      ? aJ
                      : null;
                  })(aH),
            ),
            aq(!0x1 !== aH.autoplayNextEpisode),
            ak(ae(aH)));
        })(),
        () => {
          aw = !0x0;
        }
      );
    }, []),
    aj
      ? Y.jsxs("main", {
          className: "fixed inset-0 bg-bg-primary text-text-primary flex",
          children: [
            Y.jsxs("aside", {
              ref: as,
              "data-nav-zone": !0x0,
              className:
                "w-56 flex-shrink-0 border-r border-border px-6 py-8 flex flex-col gap-1",
              children: [
                Y.jsx("h1", {
                  className:
                    "font-display font-bold text-text-hero text-[26px]",
                  children: "Paramètres",
                }),
                Y.jsxs("p", {
                  className: "text-text-muted text-[12px] mb-6 truncate",
                  children: ["Profil ", null != ag ? ag : ""],
                }),
                S.map((aw) =>
                  Y.jsxs(
                    Z,
                    {
                      onFocus: () => {
                        const aW = aQ;
                        return (
                          (ax = aw["id"]),
                          ai(ax),
                          void (at.current && (at.current.scrollTop = 0x0))
                        );
                        var ax;
                      },
                      onSelect: av,
                      "data-nav-entry": ah === aw["id"] ? "" : void 0x0,
                      className: "menu-item ".concat(
                        ah === aw["id"] ? "is-active" : "",
                      ),
                      children: [aw.icon, aw.label],
                    },
                    aw["id"],
                  ),
                ),
              ],
            }),
            Y.jsxs("section", {
              ref: at,
              "data-nav-zone": !0x0,
              "data-scroll-sticky": !0x0,
              className:
                "flex-1 min-w-0 overflow-y-auto hide-scrollbar px-10 py-8",
              children: [
                "playback" === ah &&
                  Y.jsx(B, {
                    audioLang: al,
                    subsLang: an,
                    autoplay: ap,
                    antiSpoil: ar,
                    onAutoplay: (aw) => {
                      (aq(aw), R({ autoplayNextEpisode: aw }));
                    },
                    onAntiSpoil: (aw) => X.getState().setAntiSpoil(aw),
                    onAudio: (aw) => {
                      const aX = aQ;
                      (am(aw),
                        aw &&
                          X.getState().setAudioLang("fr" === aw ? "VF" : "VO"),
                        R({ preferredAudioLang: aw }));
                    },
                    onSubs: (aw) => {
                      const aY = aQ;
                      ao(aw);
                      const ax = X.getState();
                      (ax.setSubtitlesForced(!0x1),
                        ("off" !== aw && null !== aw) ||
                          ax.setSubtitlesEnabled(!0x1),
                        ("fr" !== aw && "en" !== aw) ||
                          (ax.setSubtitlesEnabled(!0x0),
                          ax.setSubtitleLang(aw)),
                        R({ preferredSubtitleLang: aw }));
                    },
                  }),
                "subtitles" === ah &&
                  Y.jsx(q, {
                    settings: aj,
                    onChange: (aw, ax) => {
                      (ak((ay) => (ay ? { ...ay, ...aw } : ay)), R(ax));
                    },
                  }),
                "profile" === ah && Y.jsx(D, {}),
                "measures" === ah && Y.jsx(M, {}),
              ],
            }),
          ],
        })
      : Y.jsx("main", {
          className:
            "fixed inset-0 bg-bg-primary flex items-center justify-center",
          children: Y.jsx("div", { className: "spinner" }),
        })
  );
}
function B({
  audioLang: ag,
  subsLang: ah,
  autoplay: ai,
  antiSpoil: aj,
  onAudio: ak,
  onSubs: al,
  onAutoplay: am,
  onAntiSpoil: an,
}) {
  const aZ = aN;
  return Y.jsxs("div", {
    className: "flex flex-col gap-4",
    children: [
      Y.jsx(G, {
        title: "Lecture",
        hint: "Langue audio et sous-titres proposés au lancement d'une vidéo. Automatiques : seulement les passages en langue étrangère, et le français en VO.",
      }),
      Y.jsx(H, {
        id: "audio",
        label: "Audio",
        options: y,
        selected: ag,
        onSelect: ak,
        top: !0x0,
      }),
      Y.jsx(H, {
        id: "subs",
        label: "Sous-titres",
        options: w,
        selected: ah,
        onSelect: al,
      }),
      Y.jsx(G, {
        title: "Séries",
        hint: "Épisode suivant : la suite part seule à la fin de l'épisode, après un compte à rebours. Anti spoil : ni vignette ni titre pour les épisodes pas encore vus.",
      }),
      Y.jsx(H, {
        id: "autoplay",
        label: "Épisode suivant",
        options: N,
        selected: ai ? "on" : "off",
        onSelect: (ao) => am("on" === ao),
      }),
      Y.jsx(H, {
        id: "antispoil",
        label: "Anti spoil",
        options: N,
        selected: aj ? "on" : "off",
        onSelect: (ao) => an("on" === ao),
      }),
    ],
  });
}
function q({ settings: ag, onChange: ah }) {
  const b0 = aN,
    ai = a6.useMemo(() => af(ag), [ag]);
  return Y.jsxs("div", {
    className: "flex flex-col gap-4",
    children: [
      Y.jsx(G, {
        title: "Sous-titres",
        hint: "Apparence des sous-titres dans le lecteur.",
      }),
      Y.jsx("div", {
        className: "sticky top-0 z-10 bg-bg-primary pb-2",
        children: Y.jsx("div", {
          className:
            "relative overflow-hidden rounded-lg border border-border bg-black",
          style: {
            width: "".concat(0x22, "vw"),
            height: "".concat(0x22, "vh"),
          },
          children: Y.jsx("div", {
            className: "absolute left-0 top-0",
            style: {
              width: "100vw",
              height: "100vh",
              transform: "scale(".concat(O, ")"),
              transformOrigin: "top left",
              background: "linear-gradient(to top, #050506 0%, #25282f 100%)",
            },
            children: Y.jsx("div", {
              className:
                "absolute left-0 right-0 flex flex-col items-center gap-1 px-16 text-center",
              style: ai.container,
              children: Y.jsx("span", {
                className: "whitespace-pre-line leading-[1.35] max-w-[80%]",
                style: ai.line,
                children: "Exemple de sous-titre",
              }),
            }),
          }),
        }),
      }),
      Y.jsx(H, {
        id: "size",
        label: "Taille",
        options: P,
        selected: ag.sizePx,
        onSelect: (aj) => ah({ sizePx: aj }, { subtitleSizePx: aj }),
        top: !0x0,
      }),
      Y.jsx(H, {
        id: "bottom",
        label: "Hauteur",
        options: A,
        selected: ag.bottomPx,
        onSelect: (aj) => ah({ bottomPx: aj }, { subtitleBottomPx: aj }),
      }),
      Y.jsx(H, {
        id: "color",
        label: "Couleur",
        options: C,
        selected: ag.color,
        onSelect: (aj) => ah({ color: aj }, { subtitleColor: aj }),
      }),
      Y.jsx(H, {
        id: "bg",
        label: "Fond",
        options: E,
        selected: ag["bg"],
        onSelect: (aj) => ah({ bg: aj }, { subtitleBg: aj }),
      }),
      "none" !== ag["bg"] &&
        Y.jsx(H, {
          id: "opacity",
          label: "Opacité du fond",
          options: F,
          selected: ag.bgOpacity,
          onSelect: (aj) => ah({ bgOpacity: aj }, { subtitleBgOpacity: aj }),
        }),
      Y.jsx(H, {
        id: "edge",
        label: "Contour",
        options: k,
        selected: ag.edge,
        onSelect: (aj) => ah({ edge: aj }, { subtitleEdge: aj }),
      }),
      Y.jsx(H, {
        id: "font",
        label: "Police",
        options: z,
        selected: ag.font,
        onSelect: (aj) => ah({ font: aj }, { subtitleFont: aj }),
      }),
      Y.jsx(H, {
        id: "weight",
        label: "Graisse",
        options: L,
        selected: ag.weight,
        onSelect: (aj) => ah({ weight: aj }, { subtitleWeight: aj }),
      }),
    ],
  });
}
function D() {
  const b1 = aN;
  var ag;
  const ah = W((ay) => ay.currentProfile),
    [ai, aj] = a6.useState(
      null != (ag = null == ah ? void 0x0 : ah.name) ? ag : "",
    ),
    [ak, al] = a6.useState(!0x1),
    [am, an] = a6.useState(null),
    [ao, ap] = a6.useState(!0x1),
    [aq, ar] = a6.useState(null),
    as = a6.useRef(null),
    at = a6.useRef(!0x1);
  if (
    (a6.useEffect(() => {
      const b2 = b1;
      var ay, az;
      (at.current &&
        !ao &&
        (null ==
          (az =
            null == (ay = as.current)
              ? void 0x0
              : ay.querySelector(".focusable[tabindex]")) ||
          az.focus({ preventScroll: !0x0 })),
        (at.current = ao));
    }, [ao]),
    !ah)
  )
    return null;
  const au = ad(ah.avatar),
    av = ai.trim(),
    aw = !ak && av.length > 0x0 && av !== ah.name,
    ax = async (ay, az) => {
      const b3 = b1,
        aA = W.getState(),
        aB = aA.currentProfile;
      if (!aB) return;
      const aC = () => {
        const b4 = b3;
        var aD;
        return (
          (null == (aD = W.getState().currentProfile) ? void 0x0 : aD["id"]) ===
          aB["id"]
        );
      };
      (an(null),
        al(!0x0),
        ay.avatar && aA.setCurrentProfile({ ...aB, avatar: ay.avatar }));
      try {
        const aD = await ac.update(aB["id"], ay);
        (aC() &&
          aA.setCurrentProfile({
            id: aD["id"],
            name: aD.name,
            avatar: aD.avatar,
          }),
          aj(aD.name),
          an({ text: az, error: !0x1 }));
      } catch (aE) {
        aC() && aA.setCurrentProfile(aB);
        const aF = aE instanceof a4 && 0x199 === aE.status;
        an({
          text: aF
            ? "Un autre profil porte déjà ce nom."
            : "Enregistrement impossible. Réessayez.",
          error: !0x0,
        });
      } finally {
        al(!0x1);
      }
    };
  return Y.jsxs("div", {
    className: "flex flex-col gap-4",
    children: [
      Y.jsx(G, {
        title: "Profil",
        hint: "Le nom et l'avatar de ce profil. Le changement vaut aussi sur le site et vos autres appareils.",
      }),
      Y.jsxs("div", {
        className: "flex items-center gap-5",
        children: [
          Y.jsx("div", {
            className:
              "w-24 h-24 flex-shrink-0 rounded-2xl overflow-hidden flex items-center justify-center bg-bg-elevated border border-border",
            children:
              au && aq !== au
                ? Y.jsx("img", {
                    src: au,
                    alt: "",
                    className: "w-full h-full object-cover",
                    onError: () => ar(au),
                  })
                : Y.jsx("span", {
                    className:
                      "font-display font-bold text-text-secondary text-[30px]",
                    children: ah.name.slice(0x0, 0x2).toUpperCase(),
                  }),
          }),
          Y.jsx("div", {
            ref: as,
            "data-scroll-top": !0x0,
            children: Y.jsx(Z, {
              onSelect: () => ap(!0x0),
              className: "btn btn-secondary",
              children: "Changer d'avatar",
            }),
          }),
        ],
      }),
      Y.jsxs("div", {
        className: "flex flex-col items-start gap-3 mt-2",
        children: [
          Y.jsx("span", {
            className: "text-[14px] font-semibold text-text-secondary",
            children: "Nom du profil",
          }),
          Y.jsx("input", {
            value: ai,
            onChange: (ay) => {
              const b5 = b1;
              (aj(ay.target.value), an(null));
            },
            maxLength: 0x1e,
            enterKeyHint: "done",
            autoComplete: "off",
            autoCorrect: "off",
            spellCheck: !0x1,
            className:
              "focusable w-80 h-11 px-4 rounded-lg outline-none bg-[rgba(255,255,255,0.04)] text-[15px] text-text-primary border border-border focus:border-[var(--color-focus)]",
            tabIndex: 0x0,
          }),
          Y.jsx(Z, {
            onSelect: () => {
              const b6 = b1;
              aw && ax({ name: av }, "Nom enregistré.");
            },
            className: "btn btn-primary ".concat(aw ? "" : "opacity-40"),
            children: "Enregistrer le nom",
          }),
        ],
      }),
      Y.jsx("p", {
        className: "h-5 text-[13px] ".concat(
          (null == am ? void 0x0 : am.error)
            ? "text-status-error"
            : "text-status-success",
        ),
        children: null == am ? void 0x0 : am.text,
      }),
      ao &&
        Y.jsx(a6.Suspense, {
          fallback: Y.jsx("div", {
            className:
              "fixed inset-0 z-[60] bg-bg-primary flex items-center justify-center",
            children: Y.jsx("div", { className: "spinner" }),
          }),
          children: Y.jsx(j, {
            current: ah.avatar,
            onClose: () => ap(!0x1),
            onPick: (ay) => {
              const b7 = b1;
              (ap(!0x1),
                ay !== ah.avatar && ax({ avatar: ay }, "Avatar enregistré."));
            },
          }),
        }),
    ],
  });
}
function V(ag) {
  const b8 = aN;
  return ag
    ? ""
        .concat(ag.median, " ms en général, ")
        .concat(ag.p90, " ms dans les moins bons cas, ")
        .concat(ag.max, " ms au pire (")
        .concat(ag.count, " appuis)")
    : "Pas encore de mesure";
}
function M() {
  const b9 = aN,
    [ag, ah] = a6.useState(() => a3.report());
  return Y.jsxs("div", {
    className: "flex flex-col gap-4",
    children: [
      Y.jsx(G, {
        title: "Mesures",
        hint: "Temps relevés sur cet appareil depuis l'ouverture de l'application. Naviguez, ouvrez des fiches, lancez une vidéo, puis revenez lire les chiffres.",
      }),
      Y.jsxs(U, {
        title: "Démarrage",
        children: [
          Y.jsx(_, {
            label: "Interface prête",
            value:
              null !== ag.bootUi
                ? "".concat(ag.bootUi, " ms")
                : "Pas encore de mesure",
          }),
          Y.jsx(_, {
            label: "Profils affichés",
            value:
              null !== ag.bootProfiles
                ? "".concat(ag.bootProfiles, " ms")
                : "Pas encore de mesure",
          }),
        ],
      }),
      Y.jsxs(U, {
        title: "Télécommande",
        children: [
          Y.jsx(_, { label: "Appui jusqu'au focus", value: V(ag.keyToFocus) }),
          Y.jsx(_, { label: "Appui jusqu'à l'image", value: V(ag.keyToFrame) }),
        ],
      }),
      Y.jsxs(U, {
        title: "Affichage des pages",
        children: [
          0x0 === ag.pages.length &&
            Y.jsx(_, { label: "Pages", value: "Pas encore de mesure" }),
          ag.pages.map((ai) =>
            Y.jsx(
              _,
              {
                label: ai.label,
                value: ""
                  .concat(ai.last, " ms la dernière fois, ")
                  .concat(ai.median, " ms en général (")
                  .concat(ai.count, " fois)"),
              },
              ai.label,
            ),
          ),
        ],
      }),
      Y.jsxs("div", {
        "data-row-group": "measures-actions",
        "data-row-open": !0x0,
        className: "flex gap-3 mt-2",
        children: [
          Y.jsx(Z, {
            onSelect: () => ah(a3.report()),
            className: "btn btn-secondary",
            children: "Actualiser",
          }),
          Y.jsx(Z, {
            onSelect: () => {
              const ba = b9;
              (a3.reset(), ah(a3.report()));
            },
            className: "btn btn-secondary",
            children: "Remettre à zéro",
          }),
        ],
      }),
    ],
  });
}
function U({ title: ag, children: ah }) {
  const bb = aN;
  return Y.jsxs("div", {
    className: "flex flex-col gap-1.5",
    children: [Y.jsx("h3", { className: "section-label", children: ag }), ah],
  });
}
function _({ label: ag, value: ah }) {
  const bc = aN;
  return Y.jsxs("div", {
    className: "flex items-baseline gap-5",
    children: [
      Y.jsx("span", {
        className:
          "w-44 flex-shrink-0 text-[14px] font-semibold text-text-secondary",
        children: ag,
      }),
      Y.jsx("span", {
        className: "min-w-0 text-[14px] text-text-primary",
        children: ah,
      }),
    ],
  });
}
function K() {
  const bg = [
    "ugfNzxm",
    "y3LHBG",
    "rmoPBwfYCMfNzq",
    "t3bHy2L0W6KGzhuGzM9Uza",
    "yw50AvnWB2LS",
    "iZHgrdy5na",
    "C2XPy2u",
    "yM90Dg9T",
    "ChjLzMvYzw5Jzxm",
    "DMfSDwu",
    "q2HHBMDLCIbKj2f2yxrHCG",
    "t21ICMu",
    "y291BNq",
    "igzVAxmP",
    "tw9UBW",
    "zMXLEcbMBgv4lwnVBcbNyxaTna",
    "B3bHy2L0Eq",
    "yxv0B3bSyxLozxH0rxbPC29Kzq",
    "C3vIDgL0BgvZrM9Yy2vK",
    "iZDgrdbfoa",
    "t3jHBMDL",
    "zML4zwqGAw5ZzxqTmcbIzY1IzY1WCMLTyxj5ihrLEhqTDgv4Dc1WCMLTyxj5igzSzxG",
    "ANn4",
    "u8oPCMLLCW",
    "uhjVzMLSia",
    "DY01nIbMBgv4lxnOCMLUAY0WigjVCMrLCI1YigjVCMrLCI1IB3jKzxiGChGTnIbWEs04igzSzxGGzMXLEc1JB2WGz2fWlte",
    "qwn0DwfSAxnLCG",
    "ywjZB2X1DguGBgvMDc0WihrVCc0W",
    "Bg9Hzen1CNjLBNrvC2vY",
    "C2nHBguO",
    "r3jHCW",
    "AxmTywn0AxzL",
    "CgLUAW",
    "mtaWDMG",
    "y29Uy2f0",
    "u2fUCW",
    "W4LWAxnVzguGC3vPDMfUDa",
    "BgLZDa",
    "BwiTmG",
    "zM9UDa",
    "tM9TigvUCMvNAxn0CSoPlG",
    "BwvHC3vYzxm",
    "BM9Uzq",
    "rw5YzwDPC3rYzxiGBguGBM9T",
    "C2vHCMnO",
    "nJm0oxDmq1vMuG",
    "y29UDgfPBMvY",
    "z3jLEq",
    "BwvHC3vYzxmTywn0Aw9UCW",
    "yM9Sza",
    "rM9Uza",
    "r3jPCW",
    "mJrjsM90CKy",
    "uMvTzxr0CMuGW6aGESoPCM8",
    "C2vJDgLVBG",
    "otu2ndnHENrdCg4",
    "Bgf6Eq",
    "y3jLyw0",
    "mJuGjq",
    "ChjLzMvYCMvKqxvKAw9myw5N",
    "tM9Tigr1ihbYB2zPBa",
    "BgvUz3rO",
    "vgvTChmGCMvSzxBdQxmGC3vYignLDcbHChbHCMvPBcbKzxb1AxmGBcDVDxzLCNr1CMuGzguGBcDHChbSAwnHDgLVBI4GtMf2AwD1zxOSig91DNjLEIbKzxmGzMLJAgvZlcbSyw5JzxOGDw5LihzPzmoPBYWGChvPCYbYzxzLBMv6igXPCMuGBgvZignOAwzMCMvZlG",
    "C2L6zvb4",
    "twvZDxjLCW",
    "yxbWBhK",
    "B3b0lq",
    "sgf1Dgu",
    "CMvNDwXHCG",
    "DhjPBq",
    "C3bPBM5LCG",
    "D2HPDgu",
    "zxjYB3i",
    "mtjHtfvZv2C",
    "qwzMAwnOywDLigrLCYbWywDLCW",
    "Aw5KzxHpzG",
    "CgLSBca",
    "ig1ZigvUigFdQw7dQxjHBcWG",
    "q3LHBG",
    "D2HPDgvZCgfJzs1WCMuTBgLUzsbSzwfKAw5NlvSXlJm1xsbTyxGTDY1BodaLxq",
    "y29UDgfPBNm",
    "W4LWAxnVzguGC3vPDMfUDca6igXHihn1AxrLihbHCNqGC2v1BguGW6aGBgeGzMLUigrLigWNW6LWAxnVzguSigfWCSoOCYb1BIbJB21WDguGW6aGCMvIB3vYCY4Gqw50AsbZCg9PBca6ig5PihzPz25LDhrLig5PihrPDhjLihbVDxiGBgvZimoPCgLZB2rLCYbWyxmGzw5JB3jLihz1CY4",
    "q3ldQg1L",
    "DY00ncbMBgv4lxnOCMLUAY0WihrLEhqTwZe0ChHDigzVBNqTC2vTAwjVBgqGDgv4Dc10zxH0lxnLy29UzgfYEq",
    "yxv0B3bSyxK",
    "B3v0BgLUzq",
    "DxbKyxrL",
    "tM9YBwfSzq",
    "i0zgrKzgrG",
    "yM9VDfbYB2zPBgvZ",
    "i0vcrtzerq",
    "zM9UDc1KAxnWBgf5igzVBNqTyM9Szcb0zxH0lxrLEhqTAgvYBYb0zxH0lvSYnNb4xq",
    "Dg9WigXLzNq",
    "ig1ZigXHigrLCM5PW6HYzsbMB2LZlca",
    "mtaWDNC",
    "BgLUzq",
    "u291CY10AxrYzxm",
    "y2f0y2G",
    "sMf1BMu",
    "igfWChvPCYK",
    "BwvUDs1PDgvTia",
    "uhjVzMLSCYbHzMzPy2JdQxm",
    "rw5YzwDPC3rYzw1LBNqGAw1WB3nZAwjSzs4GuSoPzxnZyxLLEI4",
    "z3jLzw4",
    "C2L6zq",
    "C2v0qw50AvnWB2LS",
    "tM9YBwfS",
    "vMvYDa",
    "Aw1N",
    "D2vPz2H0",
    "DgfYz2v0",
    "Dg9vChbLCKnHC2u",
    "BgLUzwfYlwDYywrPzw50khrVihrVCcWGiZa1mduWnIaWjsWGiZi1mJGYzIaXmdaLkq",
    "mtaWicu",
    "zMXLEc0Xig1PBI13ltaGB3zLCMzSB3CTEs1HDxrVigHPzguTC2nYB2XSyMfYihb4lteWihb5ltG",
    "yxnPzgu",
    "Aw5WDxq",
    "qxzHDgfYigvUCMvNAxn0CSoPlG",
    "yxzHDgfY",
    "BgfZDa",
    "zMXLEcbNyxaTmYbTDc0Y",
    "yMLUza",
    "ig1ZigvUigFdQw7dQxjHBcaO",
    "qxvKAw8",
    "mZmXmJK2ExbZAeHx",
    "zMXLEcbPDgvTCY1Jzw50zxiGz2fWltu",
    "u2vYAwy",
    "qMfZC2u",
    "ig1ZigrHBNmGBgvZig1VAw5ZigjVBNmGy2fZlca",
    "yNrUigj0BI1ZzwnVBMrHCNK",
    "C2vJDgLVBI1SywjLBa",
    "ugfYyw3dQhrYzxm",
    "C2vYAwy",
    "Dgv4Dc10zxH0lw11DgvKihrLEhqTwZeZChHD",
    "qxbWDwKGANvZCxuNW6aGBcDPBwfNzq",
    "zMXLEcbMBgv4lwnVBcbPDgvTCY1ZDgfYDcbNyxaTmYbTDc0Y",
    "ChjLzMvYCMvKu3vIDgL0Bgvmyw5N",
    "zML4zwqGAw5ZzxqTmcb6lvS2mf0GyMCTyMCTChjPBwfYEsbMBgv4igL0zw1ZlwnLBNrLCIbQDxn0Awz5lwnLBNrLCG",
    "iZbdmemWqW",
    "DxnLuMvM",
    "i0yZrdy3oa",
    "A2v5vg9gB2n1CW",
    "zMXLEcbPDgvTCY1IyxnLBgLUzsbNyxaTnq",
    "y29UC3rYDwn0B3i",
    "y2XHC3nmAxn0",
    "Chv0",
    "C3rHDhvZ",
    "ndeYnti0mejjzM5cCG",
    "ChjVzMLSzxm",
    "i0yWqtG2oa",
    "qxbWyxjLBMnLigrLCYbZB3vZlxrPDhjLCYbKyw5ZigXLigXLy3rLDxiU",
    "B3jHBMDL",
    "rxHLBxbSzsbKzsbZB3vZlxrPDhjL",
    "sgf1Dgv1CG",
    "vw4Gyxv0CMuGChjVzMLSihbVCNrLigtdQwRdOcbJzsbUB20U",
    "DY1MDwXSigGTzNvSBcbVyMPLy3qTy292zxi",
    "zML4zwqGAw5ZzxqTmcbIzY1IzY1WCMLTyxj5igzSzxGGAxrLBxmTy2vUDgvYigP1C3rPzNKTy2vUDgvY",
    "vhldQhmGAgf1Dgu",
    "Dgv4Dc1ZDgf0DxmTzxjYB3i",
    "tgvJDhvYzq",
    "qxv0BW",
    "zgL2",
    "l3bYB2zPBgvZl2fJDgL2zs9WCMvMzxjLBMnLCW",
    "mZC1mde2uwvsvM1U",
    "DxnLCG",
    "BgfIzwW",
    "y3vYCMvUDfbYB2zPBgu",
    "ig1Z",
    "Bw9UBW",
    "A2v5vg9gCMfTzq",
    "C2v0qxvKAw9myw5N",
    "tguGBM9Tigv0igWNyxzHDgfYigrLignLihbYB2zPBc4GtguGy2HHBMDLBwvUDcb2yxv0igf1C3nPihn1CIbSzsbZAxrLigv0ihzVCYbHDxrYzxmGyxbWyxjLAwXZlG",
    "BwfW",
    "DxnLu3rHDgu",
    "Dgv4Dc1BmtrWEf0GzM9UDc1Zzw1PyM9Szcb0zxH0lxrLEhqTC2vJB25Kyxj5",
    "EwvSBg93",
    "CxvLCNLtzwXLy3rVCG",
    "BMfTzq",
    "z2v0u3rHDgu",
    "C2v0u3vIDgL0BgvZrw5HyMXLza",
    "q29UDg91CG",
    "CdKW",
    "qMXHBMm",
    "yMDpCgfJAxr5",
    "odrhyLb0Axu",
    "yMXHy2S",
    "CMvSyxrPDMuGB3zLCMzSB3CTAgLKzgvUihjVDw5KzwqTBgCGyM9YzgvYigjVCMrLCI1IB3jKzxiGyMCTyMXHy2S",
    "lI9bDMf0yxjqAwnRzxiTz0nNmKLes1KUANm",
    "vhldQhmGz3jHBMq",
    "zM9JDxnHyMXLihCTodaGAc0XmsbWEc00ihjVDw5KzwqTBgCGB3v0BgLUzs1UB25LigjNlvTYz2jHkdi1nsWYntuSmJu1ldaUmdqPxsb0zxH0lvSXnxb4xsb0zxH0lxrLEhqTChjPBwfYEsbIB3jKzxiGyM9YzgvYlwjVCMrLCIbMB2n1CZPIB3jKzxiTw3zHCIGTlwnVBg9YlwzVy3vZkv0",
    "ntKWuwLrzhjX",
    "Dg9tDhjPBMC",
    "DxnLtwvTBW",
    "i0vgqtndqG",
    "DY0YncbOlti0igzSzxGTC2HYAw5RltaGCM91BMrLzc0YEgWGB3zLCMzSB3CTAgLKzgvUigzSzxGGAxrLBxmTy2vUDgvYigP1C3rPzNKTy2vUDgvYigjNlwjNlwvSzxzHDgvKigjVCMrLCIbIB3jKzxiTyM9YzgvY",
    "q291Bgv1CG",
    "CMvWB3j0",
    "ywn0AxzLrwXLBwvUDa",
    "B2zM",
    "C3vICW",
    "y3vYCMvUDa",
    "DxnLrwzMzwn0",
    "zM9UDc1KAxnWBgf5igzVBNqTyM9Szcb0zxH0lxrLEhqTAgvYBYb0zxH0lvSYmNb4xq",
    "nZuGjq",
    "Dgv4Dc1ZDgf0DxmTC3vJy2vZCW",
    "DY0ZmIbMBgv4lxnOCMLUAY0WihrLEhqTwZe0ChHDigzVBNqTC2vTAwjVBgqGDgv4Dc10zxH0lxnLy29UzgfYEq",
    "lMzVy3vZywjSzvT0ywjPBMrLEf0",
    "vmoPBmoPy29TBwfUzgu",
    "zM9JDxm",
    "zMXLEcbMBgv4lwnVBcbNyxaTms41",
    "C2fUCW",
    "r3jHAxnZzq",
    "y29SB3i",
    "Ac01ihrLEhqTwZeZChHDia",
    "ugfZigvUy29YzsbKzsbTzxn1CMu",
    "kcGOlISPkYKRksSK",
    "u3vZCgvUC2u",
    "C2v0u3vIDgL0Bgvmyw5N",
    "yNrUigj0BI1WCMLTyxj5ia",
    "yxvKAw8",
    "C2v0q3vYCMvUDfbYB2zPBgu",
    "vgfPBgXL",
    "C2HHzg93",
    "C3vIDgL0BgvZ",
    "CgfNzxm",
    "sw50zxjMywnLihbYW6P0zq",
    "zM9UDc1KAxnWBgf5igzVBNqTyM9Szcb0zxH0lxrLEhqTC2vJB25Kyxj5ihrLEhqTwZmWChHD",
    "qxbWDwKGANvZCxuNyxuGzM9JDxm",
    "tM9PCG",
    "r3jHBMq",
    "yM90Dg9TuhG",
    "CMvZzxq",
    "zM9JDxnHyMXL",
    "ywjZB2X1DguGBgvMDc0WihjPz2H0ltaGzMXLEcbMBgv4lwnVBcbPDgvTCY1Jzw50zxiGz2fWlteGChGTmtyGDgv4Dc1Jzw50zxi",
    "ugv0Axq",
    "C2nYB2XSvg9W",
    "qxv0B21HDgLXDwvZ",
    "ig1Zigf1ihbPCMuGka",
    "DY0ZigGTmYbYB3vUzgvKlwz1BgWGyM9YzgvYigjVCMrLCI1BCMDIysGYntuSmJu1ldi1nsWWlJi1kv0",
    "ntzQA1DODK4",
    "BwvKAwfU",
    "qwn0AxBdQq",
    "zMXLEcbNyxaTmIbTAw4TDY0Wig92zxjMBg93lxGTyxv0BYbOAwrLlxnJCM9SBgjHCIbWEs0Xic1TEc0Xihb4lte",
    "yM9VDfvP",
    "uM9Zzq",
    "mJCYotyZouDjy1vrua",
    "Dgv4Dc10zxH0lw11DgvKihrLEhqTwZeYChHDig1IltyGDhj1BMnHDgu",
    "yw50AxnWB2LS",
    "CgXHEwjHy2S",
    "C3rPy2T5ihrVCc0WihOTmtaGyMCTyMCTChjPBwfYEsbWyI0Y",
    "C2v0u3vIDgL0BgvZrM9Yy2vK",
    "ANn4CW",
    "ywXS",
    "ndmXnerxshfkEq",
    "ntaGjq",
    "zg9Uzq",
    "zMLUza",
    "AwnVBG",
    "qxvJDw4",
    "tgfUz3vLigf1zgLVigv0ihnVDxmTDgL0CMvZihbYB3bVC8oPCYbHDsbSyw5Jzw1LBNqGzcD1BMuGDMLKW6LVlIbbDxrVBwf0Axf1zxmGoIbZzxvSzw1LBNqGBgvZihbHC3nHz2vZigvUigXHBMD1zsddQxrYyw5NW6HYzsWGzxqGBguGzNjHBSoNywLZigvUifzplG",
    "BwLUlxCTmcb0zxH0lvSXnhb4xsb0zxH0lxrLEhqTChjPBwfYEq",
    "rmoPC2fJDgL2W6K",
    "BwfPBG",
    "C3DHDgnO",
    "C3bHBG",
    "Dgv4Da",
    "B3bHy2L0Es00ma",
    "uhjVzMLS",
    "zwrNzq",
    "ug9SAwnL",
    "qw50AsbZCg9PBa",
    "ChjVzMLSzq",
    "Bwf4",
  ];
  K = function () {
    return bg;
  };
  return K();
}
function Q(a, b) {
  a = a - 0x6f;
  const c = K();
  let d = c[a];
  if (Q["jsDoXC"] === undefined) {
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
    ((Q["fplrWX"] = e), (Q["ehXAZW"] = {}), (Q["jsDoXC"] = !![]));
  }
  const f = c[0x0];
  Q["OxKIFR"] !== f && ((Q["ehXAZW"] = {}), (Q["OxKIFR"] = f));
  const g = Q["ehXAZW"][a];
  if (g === undefined) {
    const h = function (i) {
      ((this["lHeHIo"] = i),
        (this["pkpmtR"] = [0x1, 0x0, 0x0]),
        (this["bDimRk"] = function () {
          return "newState";
        }),
        (this["Ebneyj"] =
          "\x5c\x77\x2b\x20\x2a\x5c\x28\x5c\x29\x20\x2a\x7b\x5c\x77\x2b\x20\x2a"),
        (this["ygsaui"] =
          "\x5b\x27\x7c\x22\x5d\x2e\x2b\x5b\x27\x7c\x22\x5d\x3b\x3f\x20\x2a\x7d"));
    };
    ((h["prototype"]["GUlsmJ"] = function () {
      const i = new RegExp(this["Ebneyj"] + this["ygsaui"]),
        j = i["test"](this["bDimRk"]["toString"]())
          ? --this["pkpmtR"][0x1]
          : --this["pkpmtR"][0x0];
      return this["jWSlDX"](j);
    }),
      (h["prototype"]["jWSlDX"] = function (i) {
        if (!Boolean(~i)) return i;
        return this["ugiVXc"](this["lHeHIo"]);
      }),
      (h["prototype"]["ugiVXc"] = function (j) {
        for (let k = 0x0, l = this["pkpmtR"]["length"]; k < l; k++) {
          (this["pkpmtR"]["push"](Math["round"](Math["random"]())),
            (l = this["pkpmtR"]["length"]));
        }
        return j(this["pkpmtR"][0x0]);
      }),
      ("" +
        function () {
          return 0x0;
        })["indexOf"]("\x0a") === -0x1 && new h(Q)["GUlsmJ"](),
      (d = Q["fplrWX"](d)),
      (Q["ehXAZW"][a] = d));
  } else d = g;
  return d;
}
function G({ title: ag, hint: ah }) {
  const bd = aN;
  return Y.jsxs("div", {
    className: "mb-2",
    children: [
      Y.jsx("h2", {
        className: "font-display font-bold text-text-hero text-[22px]",
        children: ag,
      }),
      Y.jsx("p", { className: "text-text-muted text-[13px]", children: ah }),
    ],
  });
}
function H({
  id: ag,
  label: ah,
  options: ai,
  selected: aj,
  onSelect: ak,
  top: al = !0x1,
}) {
  const be = aN;
  return Y.jsxs("div", {
    className: "flex items-center gap-5",
    children: [
      Y.jsx("span", {
        className:
          "w-32 flex-shrink-0 text-[14px] font-semibold text-text-secondary",
        children: ah,
      }),
      Y.jsx("div", {
        "data-row-group": "opt-".concat(ag),
        "data-row-open": !0x0,
        "data-scroll-top": al ? "" : void 0x0,
        className:
          "flex gap-2 min-w-0 overflow-x-auto hide-scrollbar py-1 -mx-1 px-1",
        children: ai.map((am) => {
          const bf = be,
            an = am.value === aj;
          return Y.jsxs(
            Z,
            {
              onSelect: () => ak(am.value),
              className: "pill ".concat(an ? "is-active" : ""),
              children: [
                am.swatch &&
                  Y.jsx("span", {
                    "aria-hidden": !0x0,
                    className:
                      "w-3 h-3 rounded-full border border-[rgba(255,255,255,0.25)]",
                    style: { background: am.swatch },
                  }),
                am.label,
              ],
            },
            String(am.value),
          );
        }),
      }),
    ],
  });
}
export { T as default };
