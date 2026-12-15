"""Catalogue : tags au style du site + barre des filtres actifs (tag.html). Usage : python3 tools/patch_catalog_chips.py"""
import re
from pathlib import Path

PATH = Path(__file__).resolve().parents[1] / "tizen" / "js" / "app.js"
src = PATH.read_text(encoding="utf-8")


def sub_once(pattern, replacement, label):
    global src
    regex = re.compile(pattern, re.S)
    count = len(regex.findall(src))
    if count != 1:
        raise SystemExit("ÉCHEC %s : %d correspondance(s) — rien n'a été écrit" % (label, count))
    src = regex.sub(lambda _m: replacement, src, count=1)
    print("ok", label)


# 1. Markup : conteneur des tags, compteur « Genres », barre des filtres actifs
sub_once(
    r'<div id="catalog-genre-pills" class="catalog-genre-pills-real"></div>',
    '<div id="catalog-genre-pills" class="catalog-genre-pills-real nh-cat-pills nh-pop-cycle"></div>',
    "conteneur tags",
)
sub_once(
    r'<strong>Genres</strong><span>⌄</span>',
    '<strong>Genres</strong><span class="nh-cat-group-value nh-tnum" id="catalog-genre-count"></span><span>⌄</span>',
    "compteur genres",
)
sub_once(
    r"'<input id=\"catalog-genre\" type=\"hidden\" value=\"\">' \+",
    "'<div class=\"nh-collapse\" id=\"catalog-chips-wrap\" aria-hidden=\"true\"><div><div class=\"nh-actions nh-cat-chips\" id=\"catalog-chips\"></div></div></div>' +\n"
    "            '<input id=\"catalog-genre\" type=\"hidden\" value=\"\">' +",
    "barre filtres actifs",
)

# 2. Tags : classes du site
sub_once(
    r'button\.className = "nh-cat-pill";',
    'button.className = "nh-btn nh-btn-toggle nh-36 nh-cat-pill";\n'
    '         button.setAttribute("aria-pressed", "false");',
    "classes tag",
)
sub_once(
    r"'<span class=\"nh-cat-pill-count\">' \+ genre\.count \+ '</span>'",
    "'<span class=\"nh-cat-pill-count nh-tnum\">' + escapeHtml(genre.count) + '</span>'",
    "compteur tag",
)

# 3. Clic sur un tag : garde l'ordre de sélection (les puces suivent cet ordre)
sub_once(
    r'button\.classList\.toggle\("active"\);\s*'
    r'button\.setAttribute\("aria-pressed", button\.classList\.contains\("active"\) \? "true" : "false"\);\s*'
    r'const active = Array\.from\(pills\.querySelectorAll\("\.active"\)\)\.map\(function \(item\) \{ return item\.dataset\.genre; \}\);\s*'
    r'document\.getElementById\("catalog-genre"\)\.value = active\.join\(","\);',
    'const genreInput = document.getElementById("catalog-genre");\n'
    '      const selected = genreInput.value ? genreInput.value.split(",") : [];\n'
    '      const id = String(button.dataset.genre);\n'
    '      const index = selected.indexOf(id);\n'
    '      if (index === -1) selected.push(id); else selected.splice(index, 1);\n'
    '      genreInput.value = selected.join(",");\n'
    '      syncCatalogFilterUi();',
    "clic tag",
)

# 4. syncCatalogFilterUi : état « is-on » des tags + compteur + puces
m = re.search(
    r'Array\.from\(app\.querySelectorAll\("#catalog-genre-pills \.nh-cat-pill"\)\)\.forEach\(function \(button\) \{\s*'
    r'const active = selected\.indexOf\(String\(button\.dataset\.genre\)\) !== -1;\s*'
    r'button\.classList\.toggle\("active", active\);\s*'
    r'button\.setAttribute\("aria-pressed", active \? "true" : "false"\);\s*\}\);',
    src, re.S,
)
if not m:
    raise SystemExit("ÉCHEC sync tags : bloc introuvable — rien n'a été écrit")
src = src[:m.start()] + (
    'Array.from(app.querySelectorAll("#catalog-genre-pills .nh-cat-pill")).forEach(function (button) {\n'
    '            const active = selected.indexOf(String(button.dataset.genre)) !== -1;\n'
    '     button.classList.toggle("is-on", active);\n'
    '     button.setAttribute("aria-pressed", active ? "true" : "false");\n'
    ' });\n'
    ' const genreCount = document.getElementById("catalog-genre-count");\n'
    '        if (genreCount) genreCount.textContent = selected.length ? String(selected.length) : "";\n'
    ' renderCatalogChips();'
) + src[m.end():]
print("ok sync tags")

# 5. Puces des filtres actifs + « Tout effacer »
sub_once(
    r'async function applyCatalogDoor\(key\) \{',
    '''const CATALOG_CHIP_X = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';

    function catalogDecadeLabel(value) {
 if (value === "before1990") return "Avant 1990";
 const match = /^(\\d{4})s?$/.exec(String(value));
        return match ? "Années " + match[1] : String(value);
    }

    // Filtres actifs, dans l'ordre où ils ont été choisis (comme tag.html).
    function catalogActiveChips() {
        const chips = [];
        if (catalogType) chips.push({ kind: "type", value: catalogType, label: catalogType === "tv" ? "Séries" : "Films" });
        const genre = document.getElementById("catalog-genre");
 (genre && genre.value ? genre.value.split(",") : []).forEach(function (id) {
     const found = catalogGenres.find(function (entry) { return String(entry.id) === id; });
     chips.push({ kind: "genre", value: id, label: found ? found.name : "Genre " + id });
        });
        if (catalogMinRating) chips.push({ kind: "rating", value: String(catalogMinRating), label: "Note " + String(catalogMinRating).replace(".", ",") + "+" });
        if (catalogDecade) chips.push({ kind: "decade", value: catalogDecade, label: catalogDecadeLabel(catalogDecade) });
        return chips;
    }

    function renderCatalogChips() {
 const wrap = document.getElementById("catalog-chips-wrap");
        const target = document.getElementById("catalog-chips");
 if (!wrap || !target) return;
        const chips = catalogActiveChips();
 wrap.classList.toggle("is-open", chips.length > 0);
 wrap.setAttribute("aria-hidden", chips.length ? "false" : "true");
        if (!chips.length) { target.innerHTML = ""; return; }
 target.innerHTML = chips.map(function (chip) {
     return '<button type="button" title="Retirer ce filtre" class="nh-chip" data-chip-kind="' + chip.kind + '" data-chip-value="' + escapeHtml(chip.value) + '">' +
  escapeHtml(chip.label) + ' ' + CATALOG_CHIP_X + '</button>';
        }).join("") + '<button type="button" class="nh-btn nh-btn-ghost nh-32" data-chip-clear>Tout effacer</button>';
        Array.from(target.querySelectorAll(".nh-chip")).forEach(function (button, index) {
     button.addEventListener("click", function () { removeCatalogChip(button.dataset.chipKind, button.dataset.chipValue, index); });
 });
 target.querySelector("[data-chip-clear]").addEventListener("click", clearCatalogFilters);
    }

    function focusCatalogAfterChips(index) {
        refreshFocusables(app);
        const remaining = Array.from(app.querySelectorAll("#catalog-chips .nh-chip"));
 const next = remaining[Math.min(index, remaining.length - 1)] || app.querySelector(".nh-cat-type.active") || app.querySelector(".nh-cat-type");
        if (next) next.focus();
    }

    function removeCatalogChip(kind, value, index) {
        if (kind === "type") catalogType = "";
        else if (kind === "rating") catalogMinRating = 0;
        else if (kind === "decade") catalogDecade = "";
 else if (kind === "genre") {
     const genre = document.getElementById("catalog-genre");
     if (genre) genre.value = (genre.value ? genre.value.split(",") : []).filter(function (id) { return id !== value; }).join(",");
        }
 syncCatalogFilterUi();
        loadCatalog(true);
        focusCatalogAfterChips(index);
    }

    function clearCatalogFilters() {
 catalogType = "";
        catalogMinRating = 0;
        catalogDecade = "";
 const genre = document.getElementById("catalog-genre");
        if (genre) genre.value = "";
        syncCatalogFilterUi();
 loadCatalog(true);
 focusCatalogAfterChips(0);
    }

    async function applyCatalogDoor(key) {''',
    "puces + tout effacer",
)

# 6. Les boutons Tout / Films / Séries mettent aussi la barre à jour
sub_once(
    r'catalogType = button\.dataset\.type \|\| "";',
    'catalogType = button.dataset.type || "";\n         renderCatalogChips();',
    "type → puces",
)

PATH.write_text(src, encoding="utf-8")
print("app.js mis à jour")
