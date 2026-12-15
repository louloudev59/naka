"""Correctif catalogue : portes « envies » + réponses périmées. Usage : python3 tools/patch_catalog.py"""
import re
from pathlib import Path

PATH = Path(__file__).resolve().parents[1] / "tizen" / "js" / "app.js"
src = PATH.read_text(encoding="utf-8")


def sub_once(pattern, replacement, label):
    global src
    regex = re.compile(pattern, re.S)
    matches = regex.findall(src)
    if len(matches) != 1:
        raise SystemExit("ÉCHEC %s : %d correspondance(s)" % (label, len(matches)))
    src = regex.sub(lambda _m: replacement, src, count=1)
    print("ok", label)


# 1. Nouvel état + portes du site + genres par nom
sub_once(
    r'let catalogView = "list";\n',
    '''let catalogView = "list";
    let catalogMinRating = 0;
    let catalogDecade = "";
    let catalogRequestId = 0;
    let catalogGenresPromise = null;
    let catalogGenres = [];
    const CATALOG_STALE = {};

    // Portes « envies » : mêmes réglages que le site (CatalogPage → patch sur les filtres par défaut).
    // Les genres sont retrouvés par leur nom, comme sur naka.cx.
    const CATALOG_DOORS = {
        frissons: { genreName: "Horreur" },
        rire: { genreName: "Comédie" },
        notes: { minRating: 8.5, sort: "rating" },
        series: { type: "tv" },
        classiques: { decade: "before1990" },
        animation: { genreName: "Animation" }
    };

    function catalogGenreIdByName(name) {
        const found = catalogGenres.find(function (genre) { return String(genre.name || "").toLowerCase() === name.toLowerCase(); });
        return found ? String(found.id) : "";
    }

    function syncCatalogFilterUi() {
 Array.from(app.querySelectorAll(".nh-cat-type")).forEach(function (button) {
     const active = (button.dataset.type || "") === catalogType;
     button.classList.toggle("active", active);
     button.setAttribute("aria-pressed", active ? "true" : "false");
        });
        const genre = document.getElementById("catalog-genre");
 const selected = genre && genre.value ? genre.value.split(",") : [];
        Array.from(app.querySelectorAll("#catalog-genre-pills .nh-cat-pill")).forEach(function (button) {
     const active = selected.indexOf(String(button.dataset.genre)) !== -1;
     button.classList.toggle("active", active);
     button.setAttribute("aria-pressed", active ? "true" : "false");
 });
    }

    async function applyCatalogDoor(key) {
        const patch = CATALOG_DOORS[key];
        if (!patch) return;
        if (patch.genreName && catalogGenresPromise) await catalogGenresPromise;
        if (!document.getElementById("catalog-results")) return;
 // Réinitialise les filtres (comme le site), puis applique la porte.
        catalogType = patch.type || "";
        catalogMinRating = patch.minRating || 0;
        catalogDecade = patch.decade || "";
        const genre = document.getElementById("catalog-genre");
        if (genre) genre.value = patch.genreName ? catalogGenreIdByName(patch.genreName) : "";
        const sort = document.getElementById("catalog-sort");
 if (sort) sort.value = patch.sort || "recent";
        const search = document.getElementById("catalog-search");
        if (search) search.value = "";
        clearTimeout(window.catalogSearchTimer);
        syncCatalogFilterUi();
 loadCatalog(true);
    }

    function loadGenres() {
        catalogGenresPromise = loadGenresNow();
        return catalogGenresPromise;
    }
''',
    "état + portes",
)

# 2. loadGenres réel : mémorise la liste des genres
sub_once(r'async function loadGenres\(\) \{', 'async function loadGenresNow() {', "renommage loadGenres")
sub_once(
    r'const data = await NakaApi\.genres\(\);',
    'const data = await NakaApi.genres();\n     catalogGenres = Array.isArray(data && data.genres) ? data.genres : [];',
    "mémorisation genres",
)

# 3. Paramètres identiques au site + identifiant de requête
sub_once(
    r'const params = \{ page: catalogPage \};',
    '// Mêmes paramètres que le site (CatalogPage → We()) : type, genres, minRating, decade, sort, page, limit.\n'
    ' const params = { page: catalogPage, limit: 20 };\n'
    '        if (catalogMinRating) params.minRating = catalogMinRating;\n'
    '        if (catalogDecade) params.decade = catalogDecade;',
    "params",
)
sub_once(
    r'if \(sort && sort\.value\) params\.sort = sort\.value;',
    'params.sort = sort && sort.value ? sort.value : "recent";\n'
    '        // Seule la dernière requête compte : une réponse arrivée après un autre clic est ignorée\n'
    '        // (avant, elle écrivait dans une liste déjà remplacée → insertAdjacentHTML sur null).\n'
    '        const requestId = ++catalogRequestId;',
    "tri + requestId",
)
sub_once(
    r'const data = await NakaApi\.catalog\(params\);',
    'const data = await NakaApi.catalog(params).catch(function (error) {\n'
    '         if (requestId !== catalogRequestId) return CATALOG_STALE;\n'
    '         throw error;\n'
    '            });\n'
    '     if (data === CATALOG_STALE || requestId !== catalogRequestId || !document.body.contains(results)) return;',
    "réponses périmées",
)

# 4. Conteneurs toujours présents + total robuste
sub_once(
    r'const grid = results\.querySelector\("\.catalog-grid"\);',
    'let grid = results.querySelector(".catalog-grid");\n'
    '  if (!grid) { results.innerHTML = \'<div class="catalog-grid"></div>\'; grid = results.firstElementChild; }',
    "conteneur grille",
)
sub_once(
    r'const list = results\.querySelector\("\.nh-cat-results"\);',
    'let list = results.querySelector(".nh-cat-results");\n'
    '  if (!list) { results.innerHTML = \'<ol class="nh-cat-results"></ol>\'; list = results.firstElementChild; }',
    "conteneur liste",
)
sub_once(
    r'if \(count && catalogMeta\) count\.textContent = catalogMeta\.total\.toLocaleString\("fr-FR"\);',
    'if (count && catalogMeta && catalogMeta.total != null) count.textContent = Number(catalogMeta.total).toLocaleString("fr-FR");',
    "total",
)

# 5. Portes : data-door = clé du site
doors = [
    ('data-door-type="horror"', 'data-door="frissons"'),
    ('data-door-genre="35"', 'data-door="rire"'),
    ('data-door-sort="rated"', 'data-door="notes"'),
    ('data-door-type="tv"', 'data-door="series"'),
    ('data-door-period="before1990"', 'data-door="classiques"'),
    ('data-door-genre="16"', 'data-door="animation"'),
]
for old, new in doors:
    sub_once(re.escape(old), new, "porte " + new)

sub_once(
    r'if \(door\.dataset\.doorGenre\) \{\s*document\.getElementById\("catalog-genre"\)\.value = door\.dataset\.doorGenre;\s*\}\s*'
    r'if \(door\.dataset\.doorType\) catalogType = door\.dataset\.doorType;\s*'
    r'if \(door\.dataset\.doorSort\) document\.getElementById\("catalog-sort"\)\.value = door\.dataset\.doorSort;\s*'
    r'loadCatalog\(true\);',
    'applyCatalogDoor(door.dataset.door);',
    "clic porte",
)

# 6. Options de tri : valeurs du site (recent, episodes, rating, year, title)
sub_once(
    r'<option value="">Trier : Ajout récent</option><option value="popular">Les plus populaires</option><option value="rated">Les mieux notés</option>',
    '<option value="recent">Trier : Ajout récent</option><option value="episodes">Trier : Dernier épisode ajouté</option>'
    '<option value="rating">Trier : Mieux notés</option><option value="year">Trier : Sortie récente</option>'
    '<option value="title">Trier : Titre A à Z</option>',
    "options de tri",
)

# 7. La recherche du catalogue ignore aussi ses réponses périmées
sub_once(
    r'const data = await NakaApi\.search\(event\.target\.value\.trim\(\)\);',
    'const searchId = ++catalogRequestId;\n'
    '      const data = await NakaApi.search(event.target.value.trim());\n'
    '      if (searchId !== catalogRequestId || !document.body.contains(results)) return;',
    "recherche périmée",
)

PATH.write_text(src, encoding="utf-8")
print("app.js mis à jour")
