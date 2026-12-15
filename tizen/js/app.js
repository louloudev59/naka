(function () {
    "use strict";

    const app = document.getElementById("app");
    let focusIndex = 0;
    let focusables = [];
    let route = "discover";

    function escapeHtml(value) {
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    }

    function refreshFocusables(root) {
        focusables = Array.from((root || app).querySelectorAll("button, input, [tabindex='0']"));
        if (!focusables.length) return;
        focusIndex = Math.max(0, Math.min(focusIndex, focusables.length - 1));
        focusables[focusIndex].focus();
    }

    function moveFocus(direction) {
        if (!focusables.length) return;
        if (direction === "LEFT" || direction === "RIGHT") {
            focusIndex = (focusIndex + (direction === "RIGHT" ? 1 : -1) + focusables.length) % focusables.length;
        } else if (direction === "UP") {
            focusIndex = (focusIndex - 1 + focusables.length) % focusables.length;
        } else if (direction === "DOWN") {
            focusIndex = (focusIndex + 1) % focusables.length;
        }
        focusables[focusIndex].focus();
    }

    function itemTitle(item) {
        return item.title || item.name || item.originalTitle || item.originalName || "Sans titre";
    }

    function posterUrl(item) {
        const value = item.posterPath || item.poster_path || item.poster;
        return value
            ? (String(value).startsWith("http") ? value : "https://image.tmdb.org/t/p/w342" + value)
            : "";
    }

    function avatarUrl(profile) {
        const value = profile.avatarUrl || profile.avatar || profile.avatarPath;
        if (!value) return "";
        const url = String(value);
        if (/^https?:\/\//.test(url)) return url;
        return "https://naka.cx" + (url.startsWith("/") ? "" : "/") + url;
    }

    function sectionsFrom(data) {
        if (Array.isArray(data)) return data;
        if (data && Array.isArray(data.sections)) return data.sections;
        if (data && Array.isArray(data.items)) return [{ title: "À découvrir", items: data.items }];
        if (data && typeof data === "object") {
            const labels = [
                ["featured", "À la une"],
                ["recentlyAdded", "Ajouts récents"],
                ["topRatedMovies", "Films les mieux notés"],
                ["topRatedShows", "Séries les mieux notées"],
                ["topViewedMovies", "Films les plus vus"],
                ["topViewedShows", "Séries les plus vues"],
                ["movies", "Films"],
                ["shows", "Séries"]
            ];
            return labels
                .filter(function (entry) { return Array.isArray(data[entry[0]]) && data[entry[0]].length; })
                .map(function (entry) { return { title: entry[1], items: data[entry[0]] }; });
        }
        return [];
    }

    function renderPairing(message) {
        route = "pairing";
        app.innerHTML =
            '<section class="pairing"><div class="panel">' +
            "<h1>Associer cet écran</h1>" +
            "<p>Entre le code affiché dans les paramètres de ton compte Naka.</p>" +
            '<div class="pair-code"><input id="pair-code" maxlength="12" placeholder="CODE TV" aria-label="Code de pairage">' +
            '<button id="pair-submit" class="primary">Associer</button></div>' +
            '<p id="pair-error" class="error">' + escapeHtml(message || "") + "</p></div></section>";

        const input = document.getElementById("pair-code");
        const submit = document.getElementById("pair-submit");
        submit.addEventListener("click", function () { pair(input.value); });
        input.addEventListener("keydown", function (event) {
            if (event.key === "Enter") pair(input.value);
        });
        focusIndex = 0;
        refreshFocusables(app);
    }

    async function loadTvEpisodes(content) {
        const tabs = document.getElementById("tv-season-tabs");
        const list = document.getElementById("tv-episode-list");
        if (!tabs || !list) return;
        let antiSpoil = false;
        const antiSpoilButton = document.getElementById("tv-antispol");
        if (antiSpoilButton) {
            antiSpoilButton.addEventListener("click", function () {
                antiSpoil = !antiSpoil;
                antiSpoilButton.classList.toggle("active", antiSpoil);
                antiSpoilButton.setAttribute("aria-pressed", antiSpoil ? "true" : "false");
                renderCurrentSeason();
            });
        }

        let available;
        let seasonCache = {};
        let currentSeason = null;
        try {
            available = await NakaApi.availableSeasons(content.id);
            const seasons = Array.isArray(available.seasons) ? available.seasons : [];
            if (!seasons.length) {
                list.innerHTML = '<li class="nh-tv-loading-real">Aucun épisode disponible.</li>';
                return;
            }
            tabs.innerHTML = seasons.map(function (season) {
                return '<button type="button" class="nh-tv-season-tab" data-season="' + season + '" aria-pressed="false">Saison ' + season + '</button>';
            }).join("");
            currentSeason = seasons[0];
            tabs.querySelector('[data-season="' + currentSeason + '"]').classList.add("active");
            tabs.querySelector('[data-season="' + currentSeason + '"]').setAttribute("aria-pressed", "true");
        } catch (error) {
            list.innerHTML = '<li class="nh-tv-loading-real">' + escapeHtml(error.message) + '</li>';
            return;
        }

        async function renderCurrentSeason() {
            list.innerHTML = '<li class="nh-tv-loading-real">Chargement des épisodes…</li>';
            try {
                if (!seasonCache[currentSeason]) {
                    seasonCache[currentSeason] = await NakaApi.season(content.id, currentSeason);
                }
                const season = seasonCache[currentSeason];
                const episodes = Array.isArray(season.episodes) ? season.episodes : [];
                list.innerHTML = episodes.map(function (episode) {
                    const still = episode.still_path
                        ? "https://image.tmdb.org/t/p/w300" + episode.still_path
                        : posterUrl(content);
                    const title = episode.name || ("Épisode " + episode.episode_number);
                    const overview = episode.overview || "";
                    const runtime = episode.runtime ? episode.runtime + " min" : "";
                    return '<li class="nh-tv-episode-row' + (antiSpoil ? " is-anti-spoil" : "") + '">' +
                        '<span class="nh-tv-episode-num">' + episode.episode_number + '</span>' +
                        '<button class="nh-tv-episode-thumb" data-episode="' + episode.episode_number + '" aria-label="Lire ' + escapeHtml(title) + '">' +
                        '<img src="' + escapeHtml(still) + '" alt="" loading="lazy">' +
                        '<span class="nh-tv-episode-play">▶</span>' +
                        '</button>' +
                        '<button class="nh-tv-episode-body" data-episode="' + episode.episode_number + '">' +
                        '<strong>' + escapeHtml(title) + '</strong>' +
                        '<span class="nh-tv-episode-overview">' + escapeHtml(antiSpoil ? "Résumé masqué" : overview) + '</span>' +
                        '</button>' +
                        '<div class="nh-tv-episode-actions">' +
                        (runtime ? '<span>' + escapeHtml(runtime) + '</span>' : "") +
                        '<button class="nh-tv-episode-vu" type="button" aria-label="Marquer comme vu"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg> Vu</button>' +
                        '<button class="nh-tv-episode-play-button" type="button" data-episode="' + episode.episode_number + '" aria-label="Lire l’épisode ' + episode.episode_number + '"><i data-lucide="play"></i></button>' +
                        '</div></li>';
                }).join("");

                if (window.lucide) window.lucide.createIcons({ icons: window.lucide.icons, attrs: { "stroke-width": 2, "aria-hidden": "true" } });
                Array.from(list.querySelectorAll("[data-episode]")).forEach(function (button) {
                    button.addEventListener("click", function () {
                        const episodeNumber = Number(button.dataset.episode);
                        playContent(content, currentSeason, episodeNumber);
                    });
                });
            } catch (error) {
                list.innerHTML = '<li class="nh-tv-loading-real">' + escapeHtml(error.message) + '</li>';
            }
        }

        tabs.addEventListener("click", function (event) {
            const tab = event.target.closest("[data-season]");
            if (!tab) return;
            currentSeason = Number(tab.dataset.season);
            Array.from(tabs.querySelectorAll("[data-season]")).forEach(function (candidate) {
                const active = candidate === tab;
                candidate.classList.toggle("active", active);
                candidate.setAttribute("aria-pressed", active ? "true" : "false");
            });
            renderCurrentSeason();
        });
        renderCurrentSeason();
    }

    async function pair(code) {
        if (!code.trim()) {
            document.getElementById("pair-error").textContent = "Le code est obligatoire.";
            return;
        }
        const submit = document.getElementById("pair-submit");
        submit.disabled = true;
        submit.textContent = "Connexion…";
        try {
            const result = await NakaApi.pairClaim(code);
            NakaStorage.set("auth", { accessToken: result.token, user: result.user, isAuthenticated: true });
            await loadProfiles();
        } catch (error) {
            submit.disabled = false;
            submit.textContent = "Associer";
            document.getElementById("pair-error").textContent = error.message;
        }
    }

    async function loadProfiles() {
        app.classList.remove("detail-page", "naka-scroll-page");
        app.classList.remove("detail-page");
        app.innerHTML = '<section class="profiles"><div class="panel"><h1>Chargement des profils…</h1></div></section>';
        try {
            const result = await NakaApi.profiles();
            const profiles = Array.isArray(result) ? result : (result.profiles || result.items || []);
            if (!profiles.length) {
                renderDiscover();
                return;
            }
            route = "profiles";
            app.innerHTML =
                '<div class="nh-profiles">' +
                '<header class="nh-profiles-head">' +
                '<button type="button" class="nh-nav-brand" aria-label="Naka, accueil" data-profile-brand><span class="naka naka-logo" aria-hidden="true" style="--naka-size:28px"><img alt="" draggable="false" decoding="async" src="img/naka-logo.webp" style="left:6%;top:19.14%;width:88%"></span> Naka</button>' +
                '<button type="button" class="nh-btn nh-btn-secondary nh-40">Changer de compte</button>' +
                '</header>' +
                '<main class="nh-profiles-main">' +
                '<h1 class="nh-h1 nh-profiles-title">Qui <span class="nh-squig">regarde ?<svg aria-hidden="true" viewBox="0 0 200 14" preserveAspectRatio="none"><path d="M3 10 C30 4 60 4 95 8 S150 12 197 5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"></path></svg></span></h1>' +
                '<p class="nh-lead" style="margin-bottom:40px">' + profiles.length + ' profil' + (profiles.length === 1 ? '' : 's') + ' sur 7</p>' +
                '<ul class="nh-profiles-grid nh-pop-cycle">' +
                profiles.map(function (profile, index) {
                    const avatar = avatarUrl(profile);
                    const name = profile.name || "Profil";
                    const locked = !!profile.hasPin;
                    const lockSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>';
                    return '<li><button type="button" class="nh-profile-card" data-profile-index="' + index + '" aria-label="' + escapeHtml(name) + (locked ? ', protégé par un code' : '') + '">' +
                        '<span class="nh-profile-avatar">' +
                        (avatar ? '<img alt="" src="' + escapeHtml(avatar) + '">' : escapeHtml(name.trim().charAt(0).toUpperCase() || "?")) +
                        (locked ? '<span class="nh-profile-lock" title="Protégé par un code">' + lockSvg + '</span>' : '') +
                        '</span>' +
                        '<span class="nh-profile-name">' + escapeHtml(name) + '</span>' +
                        '<span class="nh-profile-sub">' + (profile.isDefault ? 'Propriétaire' : (locked ? 'Protégé par un code' : 'Profil')) + '</span>' +
                        '</button></li>';
                }).join("") +
                (profiles.length < 7 ? '<li><button type="button" class="nh-profile-card nh-profile-card-add" id="add-profile" aria-label="Ajouter un profil"><span class="nh-profile-avatar"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg></span><span class="nh-profile-name">Ajouter</span><span class="nh-profile-sub">' + (7 - profiles.length) + ' place' + (7 - profiles.length === 1 ? '' : 's') + ' restante' + (7 - profiles.length === 1 ? '' : 's') + '</span></button></li>' : '') +
                '</ul>' +
                '<button type="button" class="nh-btn nh-44 nh-profiles-manage nh-btn-secondary" id="profiles-manage"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 17H5"></path><path d="M19 7h-9"></path><circle cx="17" cy="17" r="3"></circle><circle cx="7" cy="7" r="3"></circle></svg>Gérer les profils</button>' +
                '</main>' +
                '</div>';
            Array.from(app.querySelectorAll("[data-profile-index]")).forEach(function (button) {
                button.addEventListener("click", function () { selectProfile(profiles[Number(button.dataset.profileIndex)]); });
            });
            Array.from(app.querySelectorAll(".nh-profile-avatar > img")).forEach(function (img) {
                if (img.complete) img.setAttribute("data-loaded", "");
                else img.addEventListener("load", function () { img.setAttribute("data-loaded", ""); });
            });
            if (window.NakaProfileEdit) {
                window.NakaProfileEdit.setup(app, profiles, loadProfiles);
            }
            focusIndex = 0;
            refreshFocusables(app);
        } catch (error) {
            renderPairing(error.message);
        }
    }

    async function selectProfile(profile) {
        if (profile.hasPin) { openPinpad(profile); return; }
        try {
            await NakaApi.selectProfile(profile.id);
            NakaStorage.set("profile", profile);
            renderDiscover();
        } catch (error) {
            openPinpad(profile);
        }
    }

    function openPinpad(profile) {
        const existing = document.querySelector(".nh-pin-backdrop");
        if (existing) existing.remove();
        const returnFocus = document.activeElement;
        const name = profile.name || "Profil";
        const avatar = avatarUrl(profile);
        const backdrop = document.createElement("div");
        backdrop.className = "nh-backdrop is-top nh-pin-backdrop";
        backdrop.innerHTML =
            '<div class="nh-modal nh-sm nh-takeover is-center nh-pinpad" role="dialog" aria-modal="true" aria-labelledby="pinpad-title">' +
            '<button type="button" class="nh-ico nh-36 nh-ico-muted nh-takeover-close" aria-label="Fermer"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>' +
            '<span class="nh-avatar nh-72 is-neutral" aria-hidden="true">' + (avatar ? '<img alt="" src="' + escapeHtml(avatar) + '">' : escapeHtml(name.trim().charAt(0).toUpperCase() || "?")) + '</span>' +
            '<h2 id="pinpad-title" class="nh-h3" style="margin-top:12px">' + escapeHtml(name) + '</h2>' +
            '<p class="nh-meta" id="pinpad-meta">Entrez le code PIN du profil</p>' +
            '<div class="nh-pin">' +
            '<input autocomplete="off" data-1p-ignore="" data-lpignore="true" data-bwignore="" data-form-type="other" inputmode="numeric" pattern="[0-9]*" maxlength="4" aria-label="Code PIN à 4 chiffres" class="nh-pin-input" type="text" value="" name="nk-profile-pin">' +
            '<span aria-hidden="true" class="nh-code-cell nh-pin-cell"></span><span aria-hidden="true" class="nh-code-cell nh-pin-cell"></span><span aria-hidden="true" class="nh-code-cell nh-pin-cell"></span><span aria-hidden="true" class="nh-code-cell nh-pin-cell"></span>' +
            '</div></div>';
        document.body.appendChild(backdrop);
        const modal = backdrop.querySelector(".nh-pinpad");
        const input = backdrop.querySelector(".nh-pin-input");
        const meta = backdrop.querySelector("#pinpad-meta");
        const cells = Array.from(backdrop.querySelectorAll(".nh-pin-cell"));
        const closeButton = backdrop.querySelector(".nh-takeover-close");
        const img = backdrop.querySelector(".nh-avatar img");
        if (img) {
            if (img.complete) img.setAttribute("data-loaded", "");
            else img.addEventListener("load", function () { img.setAttribute("data-loaded", ""); });
        }
        let busy = false;

        function paint() {
            const value = input.value;
            cells.forEach(function (cell, index) {
                cell.textContent = index < value.length ? "•" : "";
                cell.classList.toggle("is-filled", index < value.length);
                cell.classList.toggle("is-current", index === value.length && document.activeElement === input);
            });
        }
        function close() {
            window.removeEventListener("keydown", onKey, true);
            backdrop.remove();
            if (returnFocus && returnFocus.focus) returnFocus.focus();
        }
        function fail(message) {
            meta.textContent = message;
            meta.classList.add("is-danger");
            input.value = "";
            paint();
            modal.classList.remove("is-shake");
            void modal.offsetWidth;
            modal.classList.add("is-shake");
            input.focus();
        }
        async function submit() {
            if (busy || input.value.length !== 4) return;
            busy = true;
            try {
                await NakaApi.unlockProfile(profile.id, input.value);
                cells.forEach(function (cell) { cell.classList.add("is-success"); });
                NakaStorage.set("profile", profile);
                window.removeEventListener("keydown", onKey, true);
                backdrop.remove();
                renderDiscover();
            } catch (error) {
                busy = false;
                fail(error && error.status >= 500 ? "Erreur : " + error.message : "Code incorrect. Réessayez.");
            }
        }
        function onKey(event) {
            const key = event.key;
            const code = event.keyCode;
            event.stopImmediatePropagation();
            if (key === "Escape" || key === "XF86Back" || code === 10009) {
                event.preventDefault();
                close();
                return;
            }
            if (key === "Enter" || key === "OK" || code === 13) {
                event.preventDefault();
                if (document.activeElement === closeButton) close(); else submit();
                return;
            }
            if (key === "ArrowUp" || key === "ArrowDown" || key === "ArrowLeft" || key === "ArrowRight") {
                event.preventDefault();
                (document.activeElement === input ? closeButton : input).focus();
                paint();
                return;
            }
            if (document.activeElement !== input && /^[0-9]$/.test(key)) input.focus();
        }
        input.addEventListener("input", function () {
            input.value = input.value.replace(/\D/g, "").slice(0, 4);
            if (meta.classList.contains("is-danger") && input.value.length) {
                meta.textContent = "Entrez le code PIN du profil";
                meta.classList.remove("is-danger");
            }
            paint();
            if (input.value.length === 4) submit();
        });
        input.addEventListener("focus", paint);
        input.addEventListener("blur", paint);
        closeButton.addEventListener("click", close);
        backdrop.addEventListener("click", function (event) { if (event.target === backdrop) close(); });
        modal.addEventListener("animationend", function () { modal.classList.remove("is-shake"); });
        window.addEventListener("keydown", onKey, true);
        input.focus();
        paint();
    }

    async function renderDiscover() {
        app.classList.remove("detail-page", "naka-scroll-page");
        app.classList.add("naka-scroll-page");
        app.classList.remove("detail-page");
        route = "discover";
        app.innerHTML =
            '<section class="naka-home">' +
            '<header class="nh-nav-real"><div class="nh-nav-real-inner">' +
            '<button class="nh-brand-real" data-home="discover"><img src="logo.webp" alt=""><strong>Naka</strong></button>' +
            '<nav class="nh-nav-real-links" aria-label="Principale">' +
            '<button class="nh-nav-real-link active" data-route="discover">Accueil</button>' +
            '<button class="nh-nav-real-link" data-route="catalog">Catalogue</button>' +
            '<button class="nh-nav-real-link" data-route="watchlist">Ma liste</button>' +
            '<button class="nh-nav-real-link" data-route="collections">Collections</button>' +
            '<button class="nh-nav-real-link" data-route="calendar">Calendrier</button>' +
            '<button class="nh-nav-real-link" data-route="search">Recherche</button>' +
            '<button class="nh-nav-real-link" data-route="profiles">Profils</button>' +
            '</nav><button class="nh-account-real" id="home-profile" aria-label="Profils"><span>P</span></button>' +
            '</div></header>' +
            '<main class="home-scroll"><div class="status">Chargement…</div><div id="discover-body"></div></main></section>';

        bindHomeNavigation();
        const profile = NakaStorage.get("profile", null);
        if (profile && profile.avatar) {
            const avatar = document.querySelector(".nh-account-real");
            if (avatar) avatar.innerHTML = '<img src="' + escapeHtml(avatarUrl(profile)) + '" alt="">';
        }

        try {
            const data = await NakaApi.discover();
            renderDiscoverBody(data);
            try {
                const continuing = await NakaApi.continueWatching();
                renderContinueWatching(Array.isArray(continuing) ? continuing : []);
            } catch (_) {}
        } catch (error) {
            document.querySelector(".status").textContent = error.status === 401 ? "Session expirée" : error.message;
            if (error.status === 401) renderPairing();
        }
        focusIndex = 0;
        refreshFocusables(app);
    }

    function renderDiscoverBody(data) {
        const sections = sectionsFrom(data).filter(function (section) {
            return section.items && section.items.length;
        });
        const body = document.getElementById("discover-body");
        document.querySelector(".status").textContent = "";
        if (!sections.length) {
            body.innerHTML = '<div class="empty-view"><div class="panel"><h2>Aucun contenu disponible</h2></div></div>';
            return;
        }
        const first = sections[0].items[0];
        const backdrop = first.backdropPath
            ? "https://image.tmdb.org/t/p/original" + first.backdropPath
            : posterUrl(first);
        const year = first.releaseDate ? first.releaseDate.slice(0, 4) : "";
        const genres = first.genres ? first.genres.slice(0, 3).map(function (genre) { return genre.name; }).join(" · ") : "";
        body.innerHTML =
            '<section class="nh-carousel-real" style="--hero-image:url(' + escapeHtml(backdrop) + ')">' +
            '<div class="nh-carousel-bg-real"></div><div class="nh-carousel-fade-left"></div><div class="nh-carousel-fade-bottom"></div>' +
            '<div class="nh-carousel-inner-real">' +
            '<div class="nh-carousel-copy-real">' +
            '<p class="nh-carousel-eyebrow-real">' + (first.mediaType === "tv" ? "Série" : "Film") +
            (year ? " · " + escapeHtml(year) : "") + (first.voteAverage ? '<span class="nh-carousel-note-real">★ ' + escapeHtml(first.voteAverage) + '</span>' : "") + '</p>' +
            '<h1>' + escapeHtml(itemTitle(first)) + '</h1>' +
            (genres ? '<div class="nh-carousel-genres-real">' + escapeHtml(genres) + '</div>' : "") +
            '<p class="nh-carousel-overview-real">' + escapeHtml(first.overview || "") + '</p>' +
            '<div class="nh-carousel-actions-real">' +
            '<button class="nh-carousel-cta-real" data-content-id="' + escapeHtml(first.id || first.tmdbId || "") + '">▶ Lecture</button>' +
            '<button class="nh-carousel-more-real" data-content-id="' + escapeHtml(first.id || first.tmdbId || "") + '">ⓘ Plus d\'infos</button>' +
            '</div></div><div class="nh-carousel-nav-real"><div class="nh-carousel-dots-real">' +
            sections[0].items.slice(0, 6).map(function (_, index) { return '<button class="nh-carousel-dot-real' + (index === 0 ? " active" : "") + '" data-carousel-index="' + index + '"></button>'; }).join("") +
            '</div><div class="nh-carousel-arrows-real">' +
            '<button class="nh-carousel-arrow-real" data-carousel-direction="-1" aria-label="Film précédent">‹</button>' +
            '<button class="nh-carousel-arrow-real" data-carousel-direction="1" aria-label="Film suivant">›</button>' +
            '</div></div></div></section>' +
            '<div class="nh-home-rows-real">' +
            sections.map(function (section, sectionIndex) {
                const isTop = /mieux|plus vus/i.test(section.title || "");
                return '<section class="nh-home-row-real' + (sectionIndex % 2 ? " alternate" : "") + (isTop ? " is-top-row" : "") + '"><div class="nh-home-row-inner-real">' +
                    '<div class="nh-home-head-real"><div><p>' + (sectionIndex ? "À découvrir" : "Sélection") + '</p><h2>' + escapeHtml(section.title || "Sélection") + '</h2></div></div>' +
                    '<div class="nh-rail-real">' +
                    section.items.slice(0, 12).map(function (item, itemIndex) {
                        const image = posterUrl(item);
                        return '<button class="nh-poster-card-real" data-top-rank="' + (isTop ? itemIndex + 1 : "") + '" data-content-id="' + escapeHtml(item.id || item.tmdbId || "") + '">' +
                            '<span class="nh-poster-real">' + (image ? '<img src="' + escapeHtml(image) + '" alt="" loading="eager">' : "") +
                            (item.voteAverage ? '<span class="nh-poster-rating-real">★ ' + escapeHtml(item.voteAverage) + '</span>' : "") + '</span>' +
                            '<strong>' + escapeHtml(itemTitle(item)) + '</strong>' +
                            '<span>' + (item.mediaType === "tv" ? "Série" : "Film") + '</span></button>';
                    }).join("") + "</div></div></section>";
            }).join("") + "</div>";
        Array.from(body.querySelectorAll("[data-content-id]")).forEach(function (card) {
            card.addEventListener("click", function () {
                if (card.dataset.contentId) openContent(card.dataset.contentId);
            });
        });
        Array.from(body.querySelectorAll("[data-carousel-index]")).forEach(function (dot, index) {
            dot.addEventListener("click", function () {
                setCarouselIndex(index);
            });
        });
        Array.from(body.querySelectorAll("[data-carousel-direction]")).forEach(function (arrow) {
            arrow.addEventListener("click", function () {
                setCarouselIndex(currentCarouselIndex + Number(arrow.dataset.carouselDirection));
            });
        });

        let currentCarouselIndex = 0;
        let carouselTimer = null;
        function setCarouselIndex(index) {
            const items = sections[0].items.slice(0, 6);
            if (!items.length) return;
            currentCarouselIndex = (index + items.length) % items.length;
            const item = items[currentCarouselIndex];
            const hero = body.querySelector(".nh-carousel-real");
            const image = item.backdropPath
                ? "https://image.tmdb.org/t/p/original" + item.backdropPath
                : posterUrl(item);
            hero.classList.remove("carousel-changing");
            void hero.offsetWidth;
            hero.classList.add("carousel-changing");
            hero.style.setProperty("--hero-image", "url(" + image + ")");
            hero.querySelector("h1").textContent = itemTitle(item);
            const eyebrow = hero.querySelector(".nh-carousel-eyebrow-real");
            const year = item.releaseDate ? item.releaseDate.slice(0, 4) : "";
            eyebrow.innerHTML =
                (item.mediaType === "tv" ? "Série" : "Film") +
                (year ? " · " + escapeHtml(year) : "") +
                (item.voteAverage ? '<span class="nh-carousel-note-real">★ ' + escapeHtml(item.voteAverage) + '</span>' : "");
            const itemGenres = item.genres ? item.genres.slice(0, 3).map(function (genre) { return genre.name; }).join(" · ") : "";
            hero.querySelector(".nh-carousel-genres-real").textContent = itemGenres;
            hero.querySelector(".nh-carousel-overview-real").textContent = item.overview || "";
            hero.querySelector(".nh-carousel-cta-real").dataset.contentId = item.id || item.tmdbId || "";
            hero.querySelector(".nh-carousel-more-real").dataset.contentId = item.id || item.tmdbId || "";
            Array.from(body.querySelectorAll("[data-carousel-index]")).forEach(function (candidate, candidateIndex) {
                candidate.classList.toggle("active", candidateIndex === currentCarouselIndex);
            });
            clearInterval(carouselTimer);
            carouselTimer = setInterval(function () {
                setCarouselIndex(currentCarouselIndex + 1);
            }, 9000);
        }
        carouselTimer = setInterval(function () {
            setCarouselIndex(currentCarouselIndex + 1);
        }, 9000);
    }

    function renderContinueWatching(items) {
        const body = document.getElementById("discover-body");
        if (!body || !items.length) return;
        const rows = body.querySelector(".nh-home-rows-real");
        if (!rows) return;
        let section = body.querySelector(".nh-home-continue-real");
        if (!section) {
            section = document.createElement("section");
            section.className = "nh-home-continue-real";
            const hero = body.querySelector(".nh-carousel-real");
            hero.insertAdjacentElement("afterend", section);
        }
        section.innerHTML =
            '<div class="nh-home-row-inner-real nh-home-continue-inner-real">' +
            '<div class="nh-home-head-real"><div><p>À reprendre</p><h2>Reprendre la lecture</h2></div></div>' +
            '<div class="nh-home-continue-rail-real">' +
            items.slice(0, 8).map(function (item) {
                const image = item.backdropPath
                    ? "https://image.tmdb.org/t/p/w780" + item.backdropPath
                    : posterUrl(item);
                const remaining = item.duration && item.currentTime
                    ? Math.max(0, Math.ceil((item.duration - item.currentTime) / 60))
                    : 0;
                const progress = Math.max(0, Math.min(100, (item.progress || 0) * 100));
                const title = item.title || "Sans titre";
                const subtitle = item.mediaType === "tv"
                    ? (item.seasonNumber && item.episodeNumber
                        ? "S" + String(item.seasonNumber).padStart(2, "0") + "E" + String(item.episodeNumber).padStart(2, "0")
                        : "Série")
                    : "Film";
                return '<button class="nh-home-continue-card-real" data-content-id="' + escapeHtml(item.contentId || item.tmdbId || "") + '">' +
                    '<span class="nh-home-continue-art-real"><img src="' + escapeHtml(image) + '" alt=""><span class="nh-home-continue-scrim-real"></span>' +
                    '<span class="nh-home-continue-play-real"><i data-lucide="play"></i></span>' +
                    (remaining ? '<span class="nh-home-continue-left-real">Il reste ' + remaining + ' min</span>' : "") +
                    '</span><span class="nh-home-continue-text-real"><strong>' + escapeHtml(title) + '</strong><small>' + escapeHtml(subtitle) + '</small></span>' +
                    '<span class="nh-home-continue-bar-real"><span style="width:' + progress + '%"></span></span></button>';
            }).join("") +
            '</div></div>';
        Array.from(section.querySelectorAll("[data-content-id]")).forEach(function (card) {
            card.addEventListener("click", function () {
                if (card.dataset.contentId) openContent(card.dataset.contentId);
            });
        });
        if (window.lucide) window.lucide.createIcons({ icons: window.lucide.icons, attrs: { "stroke-width": 2, "aria-hidden": "true" } });
    }

    function bindHomeNavigation() {
        Array.from(app.querySelectorAll(".home-nav-button, .nh-nav-real-link")).forEach(function (button) {
            button.addEventListener("click", function () {
                const target = button.dataset.route;
                if (target === "profiles") loadProfiles();
                else if (target === "search") renderSearch();
                else if (target === "catalog") renderCatalog();
                else if (target === "watchlist") renderWatchlist();
                else renderDiscover();
            });
        });
        const profile = document.getElementById("home-profile");
        if (profile) profile.addEventListener("click", loadProfiles);
    }

    async function openContent(id) {
        try {
     const results = await Promise.all([
         NakaApi.show(id),
         NakaApi.credits(id).catch(function () { return null; }),
  NakaApi.similar(id).catch(function () { return null; }),
         NakaApi.playlist().catch(function () { return null; }),
  NakaApi.userReactions().catch(function () { return null; }),
         NakaApi.history().catch(function () { return null; })
     ]);
     const listItems = results[3] && Array.isArray(results[3].items) ? results[3].items : [];
     const historyData = results[5];
     const historyItems = Array.isArray(historyData)
         ? historyData
         : (historyData && (historyData.items || historyData.history || historyData.results || []));
     const watchedItems = Array.isArray(historyItems) ? historyItems.filter(function (item) {
         return item && (item.watched === true || item.isWatched === true || item.completed === true || item.status === "watched");
     }) : [];
     const state = {
         listIds: new Set(listItems.map(function (item) { return String(item.id || item.contentId); })),
         reactions: (results[4] && results[4].reactions) || {},
         watched: new Set(watchedItems.map(function (item) { return String(item.id || item.contentId || item.content_id); })),
         likeCount: reactionCount(results[0])
     };
     renderContent(results[0], results[1], results[2], state);
        } catch (error) {
     alert(error.message);
 }
    }

    function reactionCount(value) {
        const source = value && (value.content || value.data || value);
        const candidates = [
            source && source.likeCount,
            source && source.likesCount,
            source && source.like_count,
            source && source.likes,
            source && source.reactions && source.reactions.like,
            source && source.reactions && source.reactions.likes,
            source && source.reactionCounts && source.reactionCounts.like,
            source && source.reactionCounts && source.reactionCounts.likes,
            source && source.reaction_counts && source.reaction_counts.like,
            source && source.reaction_counts && source.reaction_counts.likes,
            source && source.likeTotal,
            source && source.totalLikes
        ];
        for (let index = 0; index < candidates.length; index += 1) {
            const number = Number(candidates[index]);
            if (Number.isFinite(number) && number >= 0) return number;
        }
        return null;
    }

    function ficheRuntime(minutes) {
        if (!minutes) return "";
        if (minutes < 60) return minutes + " min";
        return Math.floor(minutes / 60) + "h" + (minutes % 60 ? String(minutes % 60).padStart(2, "0") : "");
    }

    function ficheAge(value) {
        if (value === null || value === undefined || value === "") return null;
        const age = Number(value);
        return Number.isFinite(age) && age >= 0 ? age : null;
    }

    function ficheAgeTitle(age, country) {
        const countries = {
     FR: "classification française",
     DE: "estimation d'après la classification allemande",
     US: "estimation d'après la classification américaine"
        };
        const base = age === 0 ? "Tous publics" : "Déconseillé aux moins de " + age + " ans";
 return countries[country || ""] ? base + " · " + countries[country] : base;
    }

    function ficheList(value) {
        if (!value) return [];
        if (Array.isArray(value)) {
     return value.map(function (entry) {
         return typeof entry === "string" ? entry : (entry && (entry.name || entry.title || entry.label)) || "";
     }).filter(Boolean);
 }
        return [String(value)];
    }

    function ficheToast(message) {
        const previous = document.querySelector(".nh-fiche-toast");
 if (previous) previous.remove();
 const toast = document.createElement("div");
 toast.className = "nh-fiche-toast";
        toast.setAttribute("role", "status");
 toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(function () { toast.remove(); }, 2600);
    }

    async function openTrailer(content) {
        function pickKey(data) {
     const videos = (data && data.results ? data.results : []).filter(function (video) {
         return video.site === "YouTube" && video.key;
     });
     const chosen = videos.find(function (video) { return video.type === "Trailer" && video.official; }) ||
  videos.find(function (video) { return video.type === "Trailer"; }) ||
         videos.find(function (video) { return video.type === "Teaser"; });
     return chosen ? chosen.key : null;
        }
        let key = null;
        try { key = pickKey(await NakaApi.videos(content.id, "fr-FR")); } catch (_) {}
        if (!key) {
     try { key = pickKey(await NakaApi.videos(content.id, "en-US")); } catch (_) {}
 }
        if (!key) {
     ficheToast("Aucune bande annonce disponible.");
     return;
        }
        const returnFocus = document.activeElement;
        const overlay = document.createElement("div");
 overlay.className = "nh-trailer";
        overlay.innerHTML =
     '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(key) +
     '?autoplay=1&rel=0&playsinline=1&hl=fr" title="Bande annonce de ' + escapeHtml(itemTitle(content)) +
     '" allow="autoplay; encrypted-media; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>' +
     '<button type="button" class="nh-trailer-close"><i data-lucide="arrow-left"></i>Retour à la fiche</button>';
        document.body.appendChild(overlay);
        if (window.lucide) window.lucide.createIcons({ icons: window.lucide.icons, attrs: { "stroke-width": 2, "aria-hidden": "true" } });
 const closeButton = overlay.querySelector(".nh-trailer-close");
        function close() {
     window.removeEventListener("keydown", onKey, true);
     overlay.remove();
     if (returnFocus && returnFocus.focus) returnFocus.focus();
 }
        function onKey(event) {
     const back = event.key === "Escape" || event.key === "XF86Back" || event.key === "Backspace" || event.keyCode === 10009;
     const ok = event.key === "Enter" || event.key === "OK";
     if (!back && !ok) {
         event.stopImmediatePropagation();
  event.preventDefault();
         return;
            }
     event.stopImmediatePropagation();
     event.preventDefault();
     close();
        }
 window.addEventListener("keydown", onKey, true);
        closeButton.addEventListener("click", close);
        closeButton.focus();
    }

    function renderContent(content, credits, similar, state) {
        route = "detail";
        state = state || { listIds: new Set(), reactions: {}, watched: new Set() };
        app.classList.remove("detail-page");
        app.classList.add("naka-scroll-page");

 const isTv = content.mediaType === "tv";
        const title = itemTitle(content);
        const backdrop = content.backdropPath
     ? "https://image.tmdb.org/t/p/original" + content.backdropPath
     : posterUrl(content);
        const year = (content.releaseDate || content.firstAirDate || "").slice(0, 4);
        const runtime = ficheRuntime(content.runtime);
        const age = ficheAge(content.ageRating);
        const vote = Number(content.voteAverage);
        const voteCount = Number(content.voteCount || content.vote_count || 0);
        const genres = Array.isArray(content.genres) ? content.genres : [];
        const about = content.about || {};
        const originalTitle = content.originalTitle || content.original_title || content.originalName || "";
        const creditItems = credits ? (Array.isArray(credits) ? credits : (credits.cast || credits.items || [])) : [];
        const similarItems = similar
     ? (Array.isArray(similar) ? similar : (similar.items || similar.results || similar.data || []))
     : [];
        const likeCountValue = state.likeCount !== undefined ? state.likeCount : reactionCount(content);
        const likeCount = likeCountValue === null ? null : Number(likeCountValue);
        const contentKey = String(content.id);

        const chevronSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>';

        function railHead(id, label) {
     return '<div class="nh-sechead"><div style="min-width:0px"><h2 id="' + id + '" class="nh-h2">' + label + '</h2></div>' +
         '<div class="nh-sechead-end"><div class="nh-rail-arrows">' +
         '<button type="button" class="nh-ico nh-36 nh-rail-arrow" data-rail-scroll="-1" aria-label="Défiler vers la gauche"><i data-lucide="chevron-left"></i></button>' +
         '<button type="button" class="nh-ico nh-36 nh-rail-arrow" data-rail-scroll="1" aria-label="Défiler vers la droite"><i data-lucide="chevron-right"></i></button>' +
         '</div></div></div>';
        }

 const castDoodle =
     '<div aria-hidden="true" class="nh-doodle is-pop3"><svg class="nh-doodle-trail" viewBox="0 0 1200 64" preserveAspectRatio="none" fill="none">' +
     '<path d="M640 44 720 14 800 32 880 8 960 38 1060 20" stroke="var(--color-border-strong)" stroke-width="1.2" stroke-dasharray="3 5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path></svg>' +
            '<span class="nh-doodle-dot" style="left:53.3%;top:68.75%;width:5px;height:5px;margin:-2.5px;opacity:0.6"></span>' +
     '<span class="nh-doodle-dot" style="left:60%;top:21.9%;width:6px;height:6px;margin:-3px;opacity:0.7"></span>' +
     '<span class="nh-doodle-dot" style="left:66.7%;top:50%;width:4px;height:4px;margin:-2px;opacity:0.5"></span>' +
            '<span class="nh-doodle-dot is-accent" style="left:73.3%;top:12.5%;width:7px;height:7px;margin:-3.5px;opacity:0.7"></span>' +
     '<span class="nh-doodle-dot" style="left:80%;top:59.4%;width:5px;height:5px;margin:-2.5px;opacity:0.6"></span>' +
     '<span class="nh-doodle-dot" style="left:88.3%;top:31.25%;width:6px;height:6px;margin:-3px;opacity:0.6"></span>' +
            '<span class="nh-doodle-mark" style="opacity:0.55;transform:rotate(-14deg);left:95%;top:-30%"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M15 3a9 9 0 1 0 6 13A7.5 7.5 0 0 1 15 3z"></path></svg></span></div>';

 const similarDoodle =
     '<div aria-hidden="true" class="nh-doodle is-pop3"><svg class="nh-doodle-trail" viewBox="0 0 1200 64" preserveAspectRatio="none" fill="none">' +
     '<path d="M260 60 C560 50 860 26 1110 8" stroke="var(--color-border-strong)" stroke-width="1.6" stroke-dasharray="1 8" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path>' +
     '<path d="M420 64 C640 54 860 36 1090 16" stroke="var(--color-border-strong)" stroke-width="1.2" stroke-dasharray="1 10" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path></svg>' +
     '<span class="nh-doodle-mark is-accent" style="opacity:0.7;transform:rotate(-20deg);left:92%;top:-22%"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"></path></svg></span></div>';

        function factLinks(values) {
     return values.map(function (value) { return '<a class="nh-fact">' + escapeHtml(value) + '</a>'; }).join(", ");
 }
        const facts = [];
        if (year) facts.push({ label: "Sortie", html: escapeHtml(year), dup: true });
        if (runtime) facts.push({ label: "Durée", html: escapeHtml(runtime), dup: true });
        if (isTv && content.numberOfSeasons) facts.push({ label: "Saisons", html: escapeHtml(content.numberOfSeasons) });
        if (isTv && content.numberOfEpisodes) facts.push({ label: "Épisodes", html: escapeHtml(content.numberOfEpisodes) });
        if (content.audioLanguages && content.audioLanguages.length) facts.push({ label: "Audio", html: escapeHtml(content.audioLanguages.join(", ")) });
        if (content.subtitleLanguages && content.subtitleLanguages.length) facts.push({ label: "Sous-titres", html: escapeHtml(content.subtitleLanguages.join(", ")) });
        if (originalTitle && originalTitle !== title) facts.push({ label: "Titre original", html: escapeHtml(originalTitle) });
 if (ficheList(about.basedOn).length) facts.push({ label: "Adapté de", html: factLinks(ficheList(about.basedOn)) });
        if (ficheList(about.locations).length) facts.push({ label: "Lieu de l'action", html: factLinks(ficheList(about.locations)) });
 const awards = ficheList(about.awards).length ? ficheList(about.awards) : ficheList(about.awardDetails);
        if (awards.length) facts.push({ label: "Récompenses", html: factLinks(awards) });
        facts.push({
     label: "Source",
            html: '<a href="https://www.themoviedb.org/' + (isTv ? "tv" : "movie") + '/' + escapeHtml(content.tmdbId || content.id) +
         '" target="_blank" rel="noopener noreferrer" class="nh-link">TMDB</a>'
        });

 const fanPosters = [similarItems[0], content, similarItems[1]].map(function (item) { return item ? posterUrl(item) : ""; });
        const fanCards = [
     { image: fanPosters[0], style: "width:92px;left:0px;bottom:-6px;transform:rotate(-8deg);z-index:2" },
     { image: fanPosters[1], style: "width:92px;left:41.4px;bottom:0px;transform:rotate(0deg);z-index:3" },
     { image: fanPosters[2], style: "width:92px;left:82.8px;bottom:-6px;transform:rotate(8deg);z-index:2" }
        ].filter(function (card) { return card.image; });

        const inList = state.listIds.has(contentKey);
        const isWatched = state.watched.has(contentKey);
        const reaction = state.reactions[contentKey] || state.reactions[content.id] || null;
        const reactionCountValue = reactionCount(content);

 app.innerHTML =
     '<div class="nh-fiche-screen">' + sharedNavbar("") +
     '<main class="nh-shell-main"><div class="nh-page nh-fiche">' +
     '<div aria-hidden="true" class="nh-fiche-bg">' + (backdrop ? '<img alt="" decoding="async" src="' + escapeHtml(backdrop) + '">' : "") + '</div>' +
     '<nav aria-label="Fil d\'Ariane" class="nh-crumbs">' +
     '<a href="#" data-nav-route="discover">Accueil</a>' + chevronSvg +
     '<a href="#" data-nav-route="catalog">' + (isTv ? "Séries" : "Films") + '</a>' + chevronSvg +
     '<span aria-current="page">' + escapeHtml(title) + '</span></nav>' +

     '<header class="nh-fiche-hero">' +
     '<div class="nh-fiche-badges">' +
     '<span class="nh-badge nh-badge-kind">' + (isTv ? "Série" : "Film") + '</span>' +
     (age !== null ? '<span class="nh-rating nh-age" title="' + escapeHtml(ficheAgeTitle(age, content.ageRatingCountry)) + '"><i data-lucide="shield"></i>' +
  (age === 0 ? "TP" : age + "+") + '</span>' : "") +
     (Number.isFinite(vote) && vote > 0 ? '<span class="nh-rating"><span class="nh-star">★</span>' + vote.toFixed(1) + '</span>' : "") +
     (voteCount ? '<span class="nh-fiche-xtra"><span class="nh-meta-sm">' + voteCount.toLocaleString("fr-FR") + ' votes</span><span class="nh-meta-sm">·</span></span>' : "") +
     (year ? '<span class="nh-meta-sm">' + escapeHtml(year) + '</span>' : "") +
     (runtime ? '<span class="nh-meta-sm">·</span><span class="nh-meta-sm">' + escapeHtml(runtime) + '</span>' : "") +
     (isTv && content.numberOfSeasons ? '<span class="nh-meta-sm">·</span><span class="nh-meta-sm">' + escapeHtml(content.numberOfSeasons) +
  (Number(content.numberOfSeasons) > 1 ? " saisons" : " saison") + '</span>' : "") +
     '</div>' +
     '<h1 class="nh-fiche-title">' + escapeHtml(title) + '</h1>' +
     (content.tagline ? '<p class="nh-fiche-tagline">« ' + escapeHtml(content.tagline.replace(/^[«"\s]+|[»"\s]+$/g, "")) + ' »</p>' : "") +
     (genres.length ? '<div class="nh-actions nh-fiche-genres">' + genres.map(function (genre) {
         return '<a href="#" class="nh-home-chip nh-26" data-nav-route="catalog">' + escapeHtml(genre.name || genre) + '</a>';
     }).join("") + '</div>' : "") +
            (content.overview ? '<p class="nh-fiche-overview">' + escapeHtml(content.overview) + '</p>' : "") +

            '<div class="nh-fiche-actions">' +
     '<button type="button" class="nh-fiche-play" id="detail-play"><span class="nh-fiche-play-ico"><i data-lucide="play"></i></span>' +
     '<span class="nh-fiche-play-text"><span class="nh-fiche-play-title">Lecture</span><span class="nh-fiche-play-sub">' +
     escapeHtml(isTv ? "Commencer au premier épisode" : runtime) + '</span></span></button>' +
     '<div class="nh-fiche-acts">' +
     '<div class="dcpl-split"><button type="button" class="nh-btn nh-44 nh-btn-card" id="detail-list" aria-pressed="' + inList + '" title="' +
     (inList ? "Retirer de Ma liste" : "Ajouter à Ma liste") + '"><i data-lucide="' + (inList ? "check" : "plus") + '"></i>Ma liste</button></div>' +
     '<button type="button" class="nh-btn nh-btn-card nh-48 nh-fiche-act" id="detail-watched" aria-pressed="' + isWatched + '" title="' + (isWatched ? "Retirer des titres vus" : "Marquer comme vu") + '"><i data-lucide="check"></i>Déjà vu</button>' +
     '<div class="nh-fiche-thumbs" role="group" aria-label="Votre avis">' +
     '<button type="button" class="nh-fiche-thumb" id="detail-like" aria-pressed="' + (reaction === "like") + '" aria-label="J\'aime"><i data-lucide="thumbs-up"></i>' +
     (likeCount !== null && Number.isFinite(likeCount) ? '<span class="nh-tnum" id="detail-like-count">' + likeCount.toLocaleString("fr-FR") + '</span>' : "") + '</button>' +
            '<button type="button" class="nh-fiche-thumb" id="detail-dislike" aria-pressed="' + (reaction === "dislike") + '" aria-label="Je n\'aime pas"><i data-lucide="thumbs-down"></i></button>' +
     '</div>' +
     '<button type="button" class="nh-btn nh-btn-card nh-48 nh-fiche-act" id="detail-trailer"><i data-lucide="clapperboard"></i>Bande annonce</button>' +
     '</div></div></header>' +

            '<div class="nh-fiche-body">' +
     (isTv
         ? '<section class="nh-detail-section-real nh-tv-episodes-real" id="tv-episodes"><div class="nh-tv-sechead-real">' +
    '<h2 class="nh-h2">Épisodes</h2><div class="nh-tv-season-actions-real"><div id="tv-season-tabs" class="nh-tv-season-tabs-real"></div>' +
    '<button class="nh-tv-antispol-real" type="button" id="tv-antispol">◉ Anti-spoil</button></div></div>' +
    '<ol id="tv-episode-list" class="nh-tv-episode-list-real"><li class="nh-tv-loading-real">Chargement des épisodes…</li></ol></section>'
         : "") +
            (creditItems.length
  ? '<section class="nh-has-doodle">' + castDoodle + railHead("cast", "Au générique") +
    '<div class="nh-rail nh-cast is-masked nh-pop-cycle">' +
    creditItems.slice(0, 20).map(function (person) {
        const name = person.name || person.originalName || "Interprète";
        const role = person.character || person.job || "";
 const image = person.profilePath || person.profile_path;
        return '<a class="nh-cast-card" tabindex="0"><span class="nh-cast-avatar">' +
     (image ? '<img alt="" loading="lazy" decoding="async" src="https://image.tmdb.org/t/p/w185' + escapeHtml(image) + '">' : "") +
            '</span><span class="nh-cast-name">' + escapeHtml(name) + '</span>' +
     (role ? '<span class="nh-cast-role">' + escapeHtml(role) + '</span>' : "") + '</a>';
    }).join("") + '</div></section>'
         : "") +
     (similarItems.length
         ? '<section class="nh-has-doodle">' + similarDoodle + railHead("sim", "Dans le même esprit") +
           '<div class="nh-rail is-masked">' +
           similarItems.slice(0, 20).map(function (item) {
 const id = String(item.id || item.tmdbId || "");
        const image = posterUrl(item);
        const itemInList = state.listIds.has(id);
        return '<div class="nh-poster-wrap"><a class="nh-poster-card" href="#" data-content-id="' + escapeHtml(id) + '">' +
     '<div class="nh-poster">' + (image ? '<img alt="" loading="lazy" decoding="async" src="' + escapeHtml(image) + '">' : "") + '</div>' +
     '<p class="nh-title">' + escapeHtml(itemTitle(item)) + '</p>' +
     '<p class="nh-sub"><span class="nh-kind">' + (item.mediaType === "tv" ? "Série" : "Film") + '</span></p></a>' +
     '<div class="nh-poster-acts">' +
     '<button type="button" class="nh-poster-act" data-list-toggle="' + escapeHtml(id) + '" aria-pressed="' + itemInList + '" aria-label="' +
     (itemInList ? "Retirer de Ma liste" : "Ajouter à Ma liste") + '" title="' + (itemInList ? "Retirer de Ma liste" : "Ajouter à Ma liste") + '">' +
     '<i data-lucide="' + (itemInList ? "check" : "plus") + '"></i></button>' +
     '<button type="button" class="nh-poster-act" data-watched-toggle="' + escapeHtml(id) + '" aria-pressed="' + state.watched.has(id) + '" aria-label="' + (state.watched.has(id) ? "Retirer des titres vus" : "Marquer comme vu") + '" title="' + (state.watched.has(id) ? "Retirer des titres vus" : "Marquer comme vu") + '"><i data-lucide="eye"></i></button>' +
     '</div></div>';
           }).join("") + '</div></section>'
  : "") +
     '<section class="nh-fiche-about"><div><div class="nh-sechead"><div style="min-width:0px"><h2 id="about" class="nh-h2">À propos</h2></div></div>' +
     '<dl class="nh-fiche-facts">' + facts.map(function (fact) {
  return '<div' + (fact.dup ? ' class="is-dup"' : "") + '><dt>' + escapeHtml(fact.label) + '</dt><dd>' + fact.html + '</dd></div>';
     }).join("") + '</dl></div>' +
     '<div class="nh-fiche-about-art"><span class="naka" aria-hidden="true" style="--naka-size:112px">' +
            '<img alt="" draggable="false" decoding="async" src="img/naka-neutre.webp" style="left:6%;top:19.14%;width:88%"></span>' +
     (fanCards.length ? '<div aria-hidden="true" class="nh-fan" style="width:174.8px;height:146px">' + fanCards.map(function (card) {
         return '<span class="nh-fan-card" style="' + card.style + '"><img alt="" loading="lazy" decoding="async" src="' + escapeHtml(card.image) + '"></span>';
     }).join("") + '</div>' : "") +
     '</div></section>' +
     '</div></div></main>' +

     '<footer class="nk-footer nh-footer"><svg aria-hidden="true" class="nh-footer-trail" viewBox="0 0 1200 16" preserveAspectRatio="none" fill="none">' +
     '<path d="M0 9 C120 4 240 14 360 8 S600 3 720 10 S960 14 1200 7" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2 7" stroke-linecap="round" vector-effect="non-scaling-stroke"></path></svg>' +
     '<div class="nh-wrap nh-footer-inner"><div class="nh-footer-sign"><span class="naka" aria-hidden="true" style="--naka-size:44px">' +
     '<img alt="" draggable="false" decoding="async" src="img/naka-neutre.webp" style="left:6%;top:19.14%;width:88%"></span>' +
            '<div><p class="nh-footer-voice">Fait avec amour, pour la communauté.</p></div></div>' +
     '<div class="nh-footer-grid nh-pop-cycle">' +
     '<nav aria-label="Naviguer" class="nh-footer-col"><p class="nh-footer-title">Naviguer</p><ul class="nh-footer-links">' +
     '<li><a href="#" data-nav-route="catalog">Catalogue</a></li><li><a href="#" data-nav-route="collections">Collections</a></li>' +
     '<li><a href="#" data-nav-route="calendar">Calendrier</a></li><li><a href="https://naka.cx/watchlist" target="_blank" rel="noopener noreferrer">Ma liste</a></li></ul></nav>' +
     '<nav aria-label="Communauté" class="nh-footer-col"><p class="nh-footer-title">Communauté</p><ul class="nh-footer-links">' +
     '<li><a href="https://naka.cx/wishboard" target="_blank" rel="noopener noreferrer">Wishboard</a></li>' +
     '<li><a href="https://discord.gg/H8aUjPaq6E" target="_blank" rel="noopener noreferrer">Discord</a></li>' +
     '<li><a href="https://naka.cx/patchnotes" target="_blank" rel="noopener noreferrer">Nouveautés du site</a></li></ul></nav>' +
            '<nav aria-label="Compte" class="nh-footer-col"><p class="nh-footer-title">Compte</p><ul class="nh-footer-links">' +
     '<li><a href="https://naka.cx/abonnement" target="_blank" rel="noopener noreferrer">Abonnement</a></li>' +
     '<li><a href="https://naka.cx/app-tv" target="_blank" rel="noopener noreferrer">Appli TV</a></li>' +
     '<li><a href="https://naka.cx/settings" target="_blank" rel="noopener noreferrer">Paramètres</a></li>' +
     '<li><a href="https://naka.cx/security" target="_blank" rel="noopener noreferrer">Sécurité</a></li></ul></nav>' +
     '</div><p class="nh-footer-copy nh-meta-sm">© 2026 Naka · Plateforme privée, accès sur invitation.</p></div></footer>' +
            '</div>';

        if (window.lucide) {
     window.lucide.createIcons({ icons: window.lucide.icons, attrs: { "stroke-width": 2, "aria-hidden": "true" } });
        }

        function setIcon(button, name) {
     const old = button.querySelector("svg, i");
     const icon = document.createElement("i");
            icon.setAttribute("data-lucide", name);
     if (old) old.replaceWith(icon);
     else button.prepend(icon);
            if (window.lucide) window.lucide.createIcons({ icons: window.lucide.icons, attrs: { "stroke-width": 2, "aria-hidden": "true" } });
        }

        async function toggleList(id, buttons) {
     const wasIn = state.listIds.has(id);
     if (wasIn) state.listIds.delete(id);
     else state.listIds.add(id);
     function paint(isIn) {
  buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(isIn));
      button.title = isIn ? "Retirer de Ma liste" : "Ajouter à Ma liste";
      if (button.classList.contains("nh-poster-act")) button.setAttribute("aria-label", button.title);
      setIcon(button, isIn ? "check" : "plus");
         });
     }
     paint(!wasIn);
     try {
         if (wasIn) await NakaApi.removeFromList(id);
  else await NakaApi.addToList(id);
         ficheToast(wasIn ? "Retiré de Ma liste" : "Ajouté à Ma liste");
     } catch (error) {
  if (error.status === 409 || (wasIn && error.status === 404)) return;
         if (wasIn) state.listIds.add(id);
         else state.listIds.delete(id);
         paint(wasIn);
  ficheToast("Action impossible. Réessayez.");
     }
 }

 async function toggleWatched(id, button) {
     const next = button.getAttribute("aria-pressed") !== "true";
     button.setAttribute("aria-pressed", String(next));
     try {
         await NakaApi.setWatched(id, next);
         ficheToast(next ? "Marqué comme vu" : "Retiré des titres vus");
     } catch (_) {
         button.setAttribute("aria-pressed", String(!next));
         ficheToast("Action impossible. Réessayez.");
     }
        }

        async function setReaction(type) {
     const current = state.reactions[contentKey] || null;
            const next = current === type ? null : type;
     const like = document.getElementById("detail-like");
            const dislike = document.getElementById("detail-dislike");
     console.info("[Naka] clic réaction", { contentId: content.id, current: current, next: next });
     function paint(value) {
  like.setAttribute("aria-pressed", String(value === "like"));
  dislike.setAttribute("aria-pressed", String(value === "dislike"));
     }
     paint(next);
            if (next) state.reactions[contentKey] = next;
     else delete state.reactions[contentKey];
     try {
  const response = next ? await NakaApi.react(content.id, next) : await NakaApi.unreact(content.id);
  const refreshed = await NakaApi.show(content.id);
  const returnedCount = reactionCount(response) !== null ? reactionCount(response) : reactionCount(refreshed);
  if (returnedCount !== null) {
      state.likeCount = returnedCount;
      const count = document.getElementById("detail-like-count");
      if (count) count.textContent = returnedCount.toLocaleString("fr-FR");
  }
  const reactions = await NakaApi.userReactions();
  state.reactions = (reactions && reactions.reactions) || state.reactions;
  ficheToast(next === "like" ? "J’aime enregistré" : next === "dislike" ? "Avis enregistré" : "Réaction retirée");
     } catch (error) {
  console.error("[Naka] échec réaction", { contentId: content.id, type: next, status: error.status, body: error.body, message: error.message });
  if (!next && error.status === 404) return;
         if (current) state.reactions[contentKey] = current;
         else delete state.reactions[contentKey];
  paint(current);
         ficheToast("Action impossible : " + (error.message || "réessayez"));
     }
        }

        bindSharedNavbar();
        Array.from(app.querySelectorAll('a[href="#"]')).forEach(function (link) {
     link.addEventListener("click", function (event) { event.preventDefault(); });
        });

        if (isTv) loadTvEpisodes(content);

 document.getElementById("detail-play").addEventListener("click", function () {
     if (isTv) playContent(content, null, null);
            else playContent(content);
 });
        const listButton = document.getElementById("detail-list");
        listButton.addEventListener("click", function () {
     toggleList(contentKey, [listButton].concat(Array.from(app.querySelectorAll('[data-list-toggle="' + contentKey + '"]'))));
        });
 document.getElementById("detail-watched").addEventListener("click", function () {
     toggleWatched(content.id, this);
        });
 document.getElementById("detail-like").addEventListener("click", function () { setReaction("like"); });
 document.getElementById("detail-dislike").addEventListener("click", function () { setReaction("dislike"); });
        document.getElementById("detail-trailer").addEventListener("click", function () { openTrailer(content); });

 Array.from(app.querySelectorAll("[data-rail-scroll]")).forEach(function (button) {
     button.addEventListener("click", function () {
         const rail = button.closest("section").querySelector(".nh-rail");
  if (rail) rail.scrollBy({ left: Number(button.dataset.railScroll) * rail.clientWidth * 0.8, behavior: "smooth" });
     });
        });
        Array.from(app.querySelectorAll(".nh-poster-card[data-content-id]")).forEach(function (card) {
     card.addEventListener("click", function () { openContent(card.dataset.contentId); });
        });
        Array.from(app.querySelectorAll("[data-list-toggle]")).forEach(function (button) {
     button.addEventListener("click", function () {
  const id = button.dataset.listToggle;
  const related = Array.from(app.querySelectorAll('[data-list-toggle="' + id + '"]'));
         if (id === contentKey) related.push(listButton);
  toggleList(id, related);
     });
        });
        Array.from(app.querySelectorAll("[data-watched-toggle]")).forEach(function (button) {
            button.addEventListener("click", function () { toggleWatched(button.dataset.watchedToggle, button); });
        });

        app.scrollTop = 0;
        focusIndex = 0;
 refreshFocusables(app);
        const playIndex = focusables.indexOf(document.getElementById("detail-play"));
        if (playIndex >= 0) {
     focusIndex = playIndex;
     focusables[playIndex].focus();
        }
    }

    function openSimpleSettingsList(title, items) {
        const main = document.getElementById("player-settings-main");
        const list = document.getElementById("player-settings-list");
        if (!main || !list) return;
        main.hidden = true;
        list.hidden = false;
        list.innerHTML =
            '<button type="button" class="nk-player-settings-back" id="player-settings-back"><span>‹</span>' +
            escapeHtml(title) + '</button>' +
            items.map(function (item, index) {
                return '<button type="button" class="nk-player-settings-option' + (item.active ? " active" : "") + '" data-simple-setting="' + index + '">' +
                    '<span>' + escapeHtml(item.label) + '</span>' +
                    (item.active ? '<span aria-hidden="true">✓</span>' : '') +
                    '</button>';
            }).join("");
        document.getElementById("player-settings-back").addEventListener("click", function () {
            list.hidden = true;
            main.hidden = false;
        });
        Array.from(list.querySelectorAll("[data-simple-setting]")).forEach(function (button) {
            button.addEventListener("click", function () {
                items[Number(button.dataset.simpleSetting)].select();
                list.hidden = true;
                main.hidden = false;
                Array.from(list.querySelectorAll(".nk-player-settings-option")).forEach(function (option) {
                    option.classList.remove("active");
                    const check = option.querySelector('[aria-hidden="true"]');
                    if (check) check.remove();
                });
                button.classList.add("active");
                button.insertAdjacentHTML("beforeend", '<span aria-hidden="true">✓</span>');
            });
        });
    }

    async function playContent(content, seasonNumber, episodeNumber) {
        route = "player";
 const chevron = '<i data-lucide="chevron-right" class="nk-sp-chev"></i>';
        app.innerHTML =
     '<section class="nk-player-screen nk-player-native">' +
            '<div class="nk-media-player" id="player-root" data-media-player data-paused data-media-type="video" ' +
     'role="region" aria-label="Video Player - ' + escapeHtml(itemTitle(content)) + '">' +
     '<div data-media-provider><video id="naka-player" autoplay playsinline preload="auto"></video></div>' +
     '<div class="nk-gesture" id="player-gesture"></div>' +
            '<div class="nk-captions" aria-hidden="false"></div>' +
     '<div class="nk-controls">' +
     '<div class="nk-top">' +
     '<button class="nk-btn" id="player-back" aria-label="Retour"><i data-lucide="arrow-left"></i></button>' +
     '<div class="nk-title-area"><span id="player-episode-title" class="nk-title">' + escapeHtml(itemTitle(content)) + '</span>' +
     (content.mediaType === "tv" ? '<div class="nk-player-episode nk-episode-badge"><span></span></div>' : "") +
     '</div>' +
            '<button class="nk-btn" id="player-info" aria-label="Voir la fiche" title="Voir la fiche" style="margin-right:4px"><i data-lucide="info"></i></button>' +
     '<button class="nk-btn" id="player-report" aria-label="Signaler un problème" title="Signaler un problème" style="margin-right:4px"><i data-lucide="flag"></i></button>' +
     '</div>' +
     '<div class="nk-bottom">' +
            '<div class="nk-seek" id="player-seek" role="slider" tabindex="0" aria-label="Progression" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' +
     '<div class="nk-seek-track"><div class="nk-seek-buffer"></div><div class="nk-seek-fill"></div></div>' +
     '<div class="nk-seek-thumb"></div>' +
     '<div class="nk-seek-preview"><div class="nk-seek-value" id="player-seek-value">0:00</div></div>' +
     '</div>' +
     '<div class="nk-bar"><div class="nk-bar-left">' +
     '<button class="nk-btn nk-btn-play" id="player-play" aria-label="Lecture"><i data-lucide="play"></i></button>' +
            '<button class="nk-btn" id="player-back10" aria-label="Reculer 10s"><i data-lucide="rotate-ccw"></i></button>' +
     '<button class="nk-btn" id="player-forward10" aria-label="Avancer 10s"><i data-lucide="rotate-cw"></i></button>' +
     '<div class="nk-vol">' +
     '<button class="nk-btn" id="player-mute" aria-label="Couper le son"><i data-lucide="volume-2"></i></button>' +
     '<div class="nk-vol-slider-wrap"><div class="nk-vol-slider" id="player-volume" role="slider" aria-label="Volume" ' +
     'aria-valuemin="0" aria-valuemax="100" aria-valuenow="100" style="--slider-fill:100%">' +
            '<div class="nk-vol-track"><div class="nk-vol-fill"></div></div><div class="nk-vol-thumb"></div></div></div>' +
     '</div>' +
     '<span class="nk-time" id="player-time">0:00<span class="nk-time-sep">/</span>0:00</span>' +
     '</div>' +
     '<div class="nk-bar-right">' +
     '<div class="nk-dropdown-anchor">' +
     '<button class="nk-btn" id="player-settings" aria-label="Paramètres"><i data-lucide="settings"></i><span class="nk-indicator"></span></button>' +
     '<div class="nk-dropdown nk-settings-panel nk-dropdown-up" id="player-settings-panel" hidden>' +
            '<div class="nk-sp-main" id="player-settings-main">' +
     '<div class="nk-sp-header">Paramètres</div>' +
     '<button type="button" class="nk-sp-row" id="player-audio-setting"><span class="nk-sp-label">Piste audio</span>' +
     '<span class="nk-sp-value" id="player-audio-value">' +
     escapeHtml((content.audioLanguages && content.audioLanguages[0]) || "Français") + '</span>' + chevron + '</button>' +
     '<button type="button" class="nk-sp-row" id="player-subtitle-setting"><span class="nk-sp-label">Sous-titres</span>' +
     '<span class="nk-sp-value" id="player-subtitle-value">Désactivés</span>' + chevron + '</button>' +
     '<button type="button" class="nk-sp-row" id="player-speed-setting"><span class="nk-sp-label">Vitesse de lecture</span>' +
     '<span class="nk-sp-value" id="player-speed-value">Normal</span>' + chevron + '</button>' +
     '</div><div class="nk-sp-list" id="player-settings-list" hidden></div>' +
     '</div></div>' +
     '<button class="nk-btn" id="player-pip" aria-label="Picture-in-Picture"><i data-lucide="picture-in-picture-2"></i></button>' +
     '<button class="nk-btn" id="player-fullscreen" aria-label="Plein écran"><i data-lucide="maximize"></i></button>' +
     '</div></div></div></div>' +
     '<div class="player-message" id="player-message">Chargement de la lecture…</div>' +
     '</div></section>';
        document.getElementById("player-back").addEventListener("click", function () { renderContent(content); });
        document.getElementById("player-info").addEventListener("click", function () { renderContent(content); });
        document.getElementById("player-settings").addEventListener("click", function () {
     const panel = document.getElementById("player-settings-panel");
     panel.hidden = !panel.hidden;
     this.classList.toggle("is-active", !panel.hidden);
        });
        if (window.lucide) {
            window.lucide.createIcons({
                icons: window.lucide.icons,
                attrs: { "stroke-width": 2, "aria-hidden": "true" }
            });
        }

        try {
            let params = null;
            if (content.mediaType === "tv") {
                try {
                    let selectedSeason = seasonNumber;
                    let selectedEpisode = episodeNumber;
                    if (!selectedSeason || !selectedEpisode) {
                        const available = await NakaApi.availableSeasons(content.id);
                        const seasons = Array.isArray(available.seasons) ? available.seasons : [];
                        if (seasons.length) {
                            selectedSeason = seasons[0];
                            const seasonData = await NakaApi.season(content.id, selectedSeason);
                            const episodes = Array.isArray(seasonData.episodes) ? seasonData.episodes : [];
                            selectedEpisode = episodes.length ? episodes[0].episode_number : 1;
                        }
                    }
                    if (selectedSeason && selectedEpisode) {
                        params = { season: selectedSeason, episode: selectedEpisode };
                        document.querySelector(".nk-player-episode span").textContent =
                            "S" + String(selectedSeason).padStart(2, "0") + "E" +
                            String(selectedEpisode).padStart(2, "0");
                        const seasonData = await NakaApi.season(content.id, selectedSeason);
                        const episodes = Array.isArray(seasonData.episodes) ? seasonData.episodes : [];
                        const episodeTitle = episodes.find(function (episode) {
                            return episode.episode_number === selectedEpisode;
                        });
                        if (episodeTitle && episodeTitle.name) {
                            document.getElementById("player-episode-title").textContent = episodeTitle.name;
                        }
                    }
                } catch (_) {}
            }
            const source = await NakaApi.streamingSource(content.id, params);
            window.__NakaSource = source;
            const video = document.getElementById("naka-player");
            const message = document.getElementById("player-message");
            const streamUrl = NakaApi.resolveUrl(source.url);
            const defaultAudioTrack = (source.audioTracks || []).find(function (track) { return track.default; });
            if (defaultAudioTrack) {
                document.getElementById("player-audio-value").textContent =
                    defaultAudioTrack.label || defaultAudioTrack.lang || "Audio";
            }
            const defaultSubtitle = (source.subtitles || []).find(function (subtitle) {
                return subtitle.default && !subtitle.forced;
            });
            if (defaultSubtitle) {
                document.getElementById("player-subtitle-value").textContent =
                    defaultSubtitle.label || defaultSubtitle.lang || "Sous-titres";
            }

            if (window.Hls && Hls.isSupported()) {
                window.NakaHls = window.NakaHls || null;
                if (window.NakaHls) window.NakaHls.destroy();
                const hls = new Hls({
                    enableWorker: true,
                    capLevelToPlayerSize: true
                });
                window.NakaHls = hls;
                hls.attachMedia(video);
                hls.on(Hls.Events.MANIFEST_PARSED, function () {
                    video.play().catch(function () {});
                });
                hls.on(Hls.Events.ERROR, function (event, data) {
                    if (!data.fatal) return;
                    message.textContent =
                        data.details === "manifestIncompatibleCodecsError"
                            ? "Ce flux utilise des codecs non pris en charge par ce navigateur."
                            : "Impossible de charger ce flux sur cet appareil.";
                });
                hls.loadSource(streamUrl);
            } else {
                video.src = streamUrl;
            }

            (source.subtitles || []).forEach(function (subtitle) {
                const track = document.createElement("track");
                track.kind = subtitle.forced ? "forced" : "subtitles";
                track.srclang = subtitle.lang || "fr";
                track.label = subtitle.label || subtitle.lang || "Sous-titres";
                track.src = NakaApi.resolveUrl(subtitle.url);
                if (subtitle.default && !subtitle.forced) track.default = true;
                video.appendChild(track);
            });

            video.addEventListener("loadeddata", function () {
                message.textContent = "";
            }, { once: true });
            video.addEventListener("error", function () {
                message.textContent = "Impossible de lire ce flux sur cet appareil.";
            }, { once: true });
            video.load();
            try { await video.play(); } catch (_) {}

            const playButton = document.getElementById("player-play");
            const seek = document.getElementById("player-seek");
            const time = document.getElementById("player-time");
            const mute = document.getElementById("player-mute");

            function formatTime(value) {
                if (!Number.isFinite(value)) return "0:00";
                const total = Math.max(0, Math.floor(value));
                const hours = Math.floor(total / 3600);
                const minutes = Math.floor((total % 3600) / 60);
                const seconds = total % 60;
                return (hours ? hours + ":" : "") +
                    (hours ? String(minutes).padStart(2, "0") : minutes) + ":" +
                    String(seconds).padStart(2, "0");
            }

     const playerRoot = document.getElementById("player-root");
            const seekValue = document.getElementById("player-seek-value");
     const volume = document.getElementById("player-volume");

     function renderIcons() {
         if (window.lucide) window.lucide.createIcons({ icons: window.lucide.icons, attrs: { "stroke-width": 2, "aria-hidden": "true" } });
     }

     function updateProgress() {
  const duration = video.duration;
  const percent = duration ? video.currentTime / duration * 100 : 0;
  seek.style.setProperty("--slider-fill", percent.toFixed(3) + "%");
         seek.setAttribute("aria-valuenow", String(Math.round(percent)));
         if (duration && video.buffered.length) {
      const buffered = video.buffered.end(video.buffered.length - 1);
      seek.style.setProperty("--slider-progress", (buffered / duration * 100).toFixed(3) + "%");
         }
         time.innerHTML = formatTime(video.currentTime) + '<span class="nk-time-sep">/</span>' + formatTime(duration);
     }

     function updatePlayState() {
  const paused = video.paused;
         playerRoot.toggleAttribute("data-paused", paused);
         playerRoot.toggleAttribute("data-playing", !paused);
  playButton.innerHTML = '<i data-lucide="' + (paused ? "play" : "pause") + '"></i>';
         playButton.setAttribute("aria-label", paused ? "Lecture" : "Pause");
         renderIcons();
  if (paused) showControls();
     }

     function updateVolume() {
         const level = video.muted ? 0 : video.volume;
         volume.style.setProperty("--slider-fill", Math.round(level * 100) + "%");
  volume.setAttribute("aria-valuenow", String(Math.round(level * 100)));
  mute.innerHTML = '<i data-lucide="' + (level === 0 ? "volume-x" : (level < 0.5 ? "volume-1" : "volume-2")) + '"></i>';
         mute.setAttribute("aria-label", level === 0 ? "Activer le son" : "Couper le son");
         renderIcons();
     }

     function seekRatio(event) {
         const rect = seek.getBoundingClientRect();
  return Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
     }

     video.addEventListener("timeupdate", updateProgress);
     video.addEventListener("progress", updateProgress);
     video.addEventListener("durationchange", updateProgress);
     video.addEventListener("play", updatePlayState);
     video.addEventListener("pause", updatePlayState);
     video.addEventListener("volumechange", updateVolume);

     seek.addEventListener("mousemove", function (event) {
  const ratio = seekRatio(event);
  seek.style.setProperty("--slider-pointer", (ratio * 100).toFixed(3) + "%");
         seekValue.textContent = formatTime(ratio * (video.duration || 0));
     });
     seek.addEventListener("click", function (event) {
         if (video.duration) video.currentTime = seekRatio(event) * video.duration;
     });
     seek.addEventListener("keydown", function (event) {
         if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
         event.preventDefault();
         event.stopPropagation();
         const delta = event.key === "ArrowRight" ? 10 : -10;
         video.currentTime = Math.min(video.duration || 0, Math.max(0, video.currentTime + delta));
     });
     volume.addEventListener("click", function (event) {
  const rect = volume.getBoundingClientRect();
  video.volume = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
  video.muted = video.volume === 0;
     });
     document.getElementById("player-gesture").addEventListener("click", function () {
  if (video.paused) video.play().catch(function () {});
  else video.pause();
     });
            playButton.addEventListener("click", function () {
                if (video.paused) video.play().catch(function () {});
                else video.pause();
            });
            document.getElementById("player-back10").addEventListener("click", function () {
                video.currentTime = Math.max(0, video.currentTime - 10);
            });
            document.getElementById("player-forward10").addEventListener("click", function () {
                video.currentTime = Math.min(video.duration || video.currentTime + 10, video.currentTime + 10);
            });
     mute.addEventListener("click", function () {
         video.muted = !video.muted;
         if (!video.muted && video.volume === 0) video.volume = 1;
     });
            document.getElementById("player-fullscreen").addEventListener("click", function () {
                const screen = document.querySelector(".nk-player-screen");
                if (document.fullscreenElement) document.exitFullscreen();
                else if (screen.requestFullscreen) screen.requestFullscreen();
            });
            document.getElementById("player-pip").addEventListener("click", function () {
                if (document.pictureInPictureElement) document.exitPictureInPicture();
                else if (video.requestPictureInPicture) video.requestPictureInPicture();
            });
            const settingsMain = document.getElementById("player-settings-main");
            const settingsList = document.getElementById("player-settings-list");

            function openSettingsList(title, items) {
                settingsMain.hidden = true;
                settingsList.hidden = false;
                settingsList.innerHTML =
                    '<button type="button" class="nk-player-settings-back" id="player-settings-back"><span>‹</span>' +
                    escapeHtml(title) + '</button>' +
                    items.map(function (item, index) {
                        const active = typeof item.active === "function" ? item.active() : !!item.active;
                        return '<button type="button" class="nk-player-settings-option' + (active ? " active" : "") + '" data-setting-index="' + index + '">' +
                            '<span>' + escapeHtml(item.label) + '</span>' +
                            (active ? '<span aria-hidden="true">✓</span>' : "") +
                            '</button>';
                    }).join("");
                document.getElementById("player-settings-back").addEventListener("click", function () {
                    settingsList.hidden = true;
                    settingsMain.hidden = false;
                });
                Array.from(settingsList.querySelectorAll("[data-setting-index]")).forEach(function (button) {
                    button.addEventListener("click", function () {
                        items[Number(button.dataset.settingIndex)].select();
                    });
                });
            }

            const audioTracks = source.audioTracks || content.audioLanguages || [];
            let selectedAudio = audioTracks.findIndex(function (track) {
                return typeof track === "object" ? !!track.default : track === "fr";
            });
            if (selectedAudio < 0 && audioTracks.length) selectedAudio = 0;
            const audioItems = audioTracks.map(function (track, audioIndex) {
                const label = typeof track === "string" ? track : (track.label || track.lang || "Audio");
                return {
                    label: label,
                    active: function () { return selectedAudio === audioIndex; },
                    select: function () {
                        selectedAudio = audioIndex;
                        const hls = window.NakaHls;
                        if (hls && hls.audioTracks && hls.audioTracks.length) {
                            const index = hls.audioTracks.findIndex(function (hlsTrack) {
                                return (hlsTrack.name || "").toLowerCase() === label.toLowerCase() ||
                                    (hlsTrack.lang || "").toLowerCase() === (typeof track === "object" ? (track.lang || "") : "").toLowerCase();
                            });
                            if (index >= 0) hls.audioTrack = index;
                        }
                        document.getElementById("player-audio-value").textContent = label === "fr" ? "Français" : label;
                        settingsList.hidden = true;
                        settingsMain.hidden = false;
                    }
                };
            });
            if (window.NakaHls && window.NakaHls.audioTracks) {
                window.NakaHls.on(Hls.Events.AUDIO_TRACKS_UPDATED, function () {
                    const currentIndex = window.NakaHls.audioTrack;
                    const currentTrack = window.NakaHls.audioTracks[currentIndex];
                    if (currentTrack) {
                        document.getElementById("player-audio-value").textContent =
                            currentTrack.name || currentTrack.lang || "Audio";
                    }
                });
                window.NakaHls.on(Hls.Events.AUDIO_TRACK_SWITCHED, function () {
                    const currentIndex = window.NakaHls.audioTrack;
                    const currentTrack = window.NakaHls.audioTracks[currentIndex];
                    if (currentTrack) {
                        document.getElementById("player-audio-value").textContent =
                            currentTrack.name || currentTrack.lang || "Audio";
                    }
                });
            }
            document.getElementById("player-audio-setting").addEventListener("click", function () {
                openSettingsList("Piste audio", audioItems);
            });

            let selectedSubtitle = (source.subtitles || []).findIndex(function (subtitle) {
                return subtitle.default && !subtitle.forced;
            });
            const subtitleItems = [
                {
                    label: "Désactivés",
                    active: function () { return selectedSubtitle === -1; },
                    select: function () {
                        selectedSubtitle = -1;
                        for (let index = 0; index < video.textTracks.length; index += 1) video.textTracks[index].mode = "disabled";
                        document.getElementById("player-subtitle-value").textContent = "Désactivés";
                        settingsList.hidden = true;
                        settingsMain.hidden = false;
                    }
                }
            ].concat((source.subtitles || []).map(function (subtitle, subtitleIndex) {
                return {
                    label: subtitle.label || subtitle.lang || "Sous-titres",
                    active: function () { return selectedSubtitle === subtitleIndex; },
                    select: function () {
                        selectedSubtitle = subtitleIndex;
                        for (let index = 0; index < video.textTracks.length; index += 1) {
                            video.textTracks[index].mode = index === subtitleIndex ? "showing" : "disabled";
                        }
                        document.getElementById("player-subtitle-value").textContent = subtitle.label || subtitle.lang || "Sous-titres";
                        settingsList.hidden = true;
                        settingsMain.hidden = false;
                    }
                };
            }));
            document.getElementById("player-subtitle-setting").addEventListener("click", function () {
                openSettingsList("Sous-titres", subtitleItems);
            });
            document.getElementById("player-speed-setting").addEventListener("click", function () {
                const speeds = [1, 1.25, 1.5, 2, 0.75];
                const nextIndex = (speeds.indexOf(video.playbackRate) + 1) % speeds.length;
                video.playbackRate = speeds[nextIndex];
                document.getElementById("player-speed-value").textContent =
                    video.playbackRate === 1 ? "Normal" : video.playbackRate + "x";
            });

            const controls = document.querySelector(".nk-controls");
     let controlsTimer = null;
     function showControls() {
         if (!controls) return;
         controls.classList.remove("is-hidden");
  clearTimeout(controlsTimer);
         controlsTimer = setTimeout(function () {
      const panel = document.getElementById("player-settings-panel");
      if (video.paused || (panel && !panel.hidden)) return;
      controls.classList.add("is-hidden");
         }, 5000);
            }
     updatePlayState();
     updateVolume();
            document.querySelector(".nk-player-screen").addEventListener("mousemove", showControls);
            document.querySelector(".nk-player-screen").addEventListener("keydown", showControls);
            showControls();
        } catch (error) {
            document.getElementById("player-message").textContent = error.message;
        }
        refreshFocusables(app);
    }

    let catalogPage = 1;
    let catalogType = "";
    let catalogMeta = null;
    let catalogView = "list";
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
     button.classList.toggle("is-on", active);
     button.setAttribute("aria-pressed", active ? "true" : "false");
 });
 const genreCount = document.getElementById("catalog-genre-count");
        if (genreCount) genreCount.textContent = selected.length ? String(selected.length) : "";
 renderCatalogChips();
    }

    const CATALOG_CHIP_X = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';

    function catalogDecadeLabel(value) {
 if (value === "before1990") return "Avant 1990";
 const match = /^(\d{4})s?$/.exec(String(value));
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

    async function loadGenresNow() {
        try {
            const data = await NakaApi.genres();
     catalogGenres = Array.isArray(data && data.genres) ? data.genres : [];
            const pills = document.getElementById("catalog-genre-pills");
            if (!pills) return;
            (data.genres || []).forEach(function (genre) {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "nh-btn nh-btn-toggle nh-36 nh-cat-pill";
         button.setAttribute("aria-pressed", "false");
                button.dataset.genre = genre.id;
                button.innerHTML = escapeHtml(genre.name) + '<span class="nh-cat-pill-count nh-tnum">' + escapeHtml(genre.count) + '</span>';
                pills.appendChild(button);
            });
            Array.from(pills.querySelectorAll(".nh-cat-pill")).forEach(function (button) {
                button.addEventListener("click", function () {
                    const genreInput = document.getElementById("catalog-genre");
      const selected = genreInput.value ? genreInput.value.split(",") : [];
      const id = String(button.dataset.genre);
      const index = selected.indexOf(id);
      if (index === -1) selected.push(id); else selected.splice(index, 1);
      genreInput.value = selected.join(",");
      syncCatalogFilterUi();
                    loadCatalog(true);
                });
            });
        } catch (_) {}
    }

    async function loadCatalog(reset) {
        const results = document.getElementById("catalog-results");
        const more = document.getElementById("catalog-more");
        if (!results) return;
        if (reset) {
            catalogPage = 1;
            results.innerHTML = '<div class="search-empty"><h2>Chargement du catalogue…</h2></div>';
        }

        // Mêmes paramètres que le site (CatalogPage → We()) : type, genres, minRating, decade, sort, page, limit.
 const params = { page: catalogPage, limit: 20 };
        if (catalogMinRating) params.minRating = catalogMinRating;
        if (catalogDecade) params.decade = catalogDecade;
        if (catalogType) params.type = catalogType;
        const genre = document.getElementById("catalog-genre");
        if (genre && genre.value) params.genres = genre.value;
        const sort = document.getElementById("catalog-sort");
        params.sort = sort && sort.value ? sort.value : "recent";
        // Seule la dernière requête compte : une réponse arrivée après un autre clic est ignorée
        // (avant, elle écrivait dans une liste déjà remplacée → insertAdjacentHTML sur null).
        const requestId = ++catalogRequestId;

        try {
            const data = await NakaApi.catalog(params).catch(function (error) {
         if (requestId !== catalogRequestId) return CATALOG_STALE;
         throw error;
            });
     if (data === CATALOG_STALE || requestId !== catalogRequestId || !document.body.contains(results)) return;
            catalogMeta = data.meta || null;
            const items = Array.isArray(data) ? data : (data.data || data.items || data.results || []);
            if (reset && !items.length) {
                results.innerHTML = '<div class="search-empty"><h2>Aucun contenu disponible</h2></div>';
                more.hidden = true;
                return;
            }
            if (reset) {
                results.innerHTML = catalogView === "grid"
                    ? '<div class="catalog-grid"></div>'
                    : '<ol class="nh-cat-results"></ol>';
            }
            const count = document.getElementById("catalog-count");
            if (count && catalogMeta && catalogMeta.total != null) count.textContent = Number(catalogMeta.total).toLocaleString("fr-FR");
            if (catalogView === "grid") {
                let grid = results.querySelector(".catalog-grid");
  if (!grid) { results.innerHTML = '<div class="catalog-grid"></div>'; grid = results.firstElementChild; }
                grid.insertAdjacentHTML("beforeend", items.map(function (item) {
                    const image = posterUrl(item);
                    return '<button class="catalog-card" data-content-id="' + escapeHtml(item.id || item.tmdbId || "") + '">' +
                        '<span class="catalog-card-art">' + (image ? '<img src="' + escapeHtml(image) + '" alt="" loading="eager">' : "") +
                        (item.voteAverage ? '<span class="catalog-rating">★ ' + escapeHtml(item.voteAverage) + '</span>' : "") +
                        '</span><strong>' + escapeHtml(itemTitle(item)) + '</strong>' +
                        '<span>' + (item.mediaType === "tv" ? "Série" : "Film") + '</span></button>';
                }).join(""));
                bindCatalogCardClicks(grid);
            } else {
                let list = results.querySelector(".nh-cat-results");
  if (!list) { results.innerHTML = '<ol class="nh-cat-results"></ol>'; list = results.firstElementChild; }
                list.insertAdjacentHTML("beforeend", items.map(function (item) {
                    const image = posterUrl(item);
                    const year = item.releaseDate ? item.releaseDate.slice(0, 4) : "";
                    return '<li class="nh-cat-row" data-content-id="' + escapeHtml(item.id || item.tmdbId || "") + '">' +
                        '<button class="nh-cat-row-poster" data-content-id="' + escapeHtml(item.id || item.tmdbId || "") + '" aria-label="' + escapeHtml(itemTitle(item)) + '">' +
                        (image ? '<img src="' + escapeHtml(image) + '" alt="" loading="lazy">' : "") + '</button>' +
                        '<div class="nh-cat-row-body"><button class="nh-cat-row-title" data-content-id="' + escapeHtml(item.id || item.tmdbId || "") + '">' +
                        escapeHtml(itemTitle(item)) + '</button><p>' + escapeHtml((item.mediaType === "tv" ? "Série" : "Film") + (year ? " · " + year : "")) + '</p></div>' +
                        '<div class="nh-cat-row-actions">' + (item.voteAverage ? '<span class="nh-cat-row-rating">★ ' + escapeHtml(item.voteAverage) + '</span>' : "") +
                        '<button class="nh-cat-row-open" data-content-id="' + escapeHtml(item.id || item.tmdbId || "") + '" aria-label="Plus d’informations">ⓘ</button></div></li>';
                }).join(""));
                bindCatalogCardClicks(list);
            }
            more.hidden = !catalogMeta || catalogPage >= catalogMeta.lastPage;
            refreshFocusables(results);
        } catch (error) {
            results.innerHTML = '<div class="search-empty"><h2>' + escapeHtml(error.message) + '</h2></div>';
            more.hidden = true;
        }
    }

    function bindCatalogCardClicks(root) {
        Array.from(root.querySelectorAll("[data-content-id]")).forEach(function (card) {
            card.addEventListener("click", function () {
                if (card.dataset.contentId) openContent(card.dataset.contentId);
            });
        });
    }

    function bindCatalogFilters() {
        Array.from(app.querySelectorAll(".nh-cat-type")).forEach(function (button) {
            button.addEventListener("click", function () {
                Array.from(app.querySelectorAll(".nh-cat-type")).forEach(function (candidate) {
                    candidate.classList.toggle("active", candidate === button);
                    candidate.setAttribute("aria-pressed", candidate === button ? "true" : "false");
                });
                catalogType = button.dataset.type || "";
         renderCatalogChips();
                loadCatalog(true);
            });
        });
        document.getElementById("catalog-search").addEventListener("input", function (event) {
            clearTimeout(window.catalogSearchTimer);
            window.catalogSearchTimer = setTimeout(async function () {
                if (!event.target.value.trim()) {
                    loadCatalog(true);
                    return;
                }
                const results = document.getElementById("catalog-results");
                results.innerHTML = '<div class="search-empty"><h2>Recherche…</h2></div>';
                try {
                    const searchId = ++catalogRequestId;
      const data = await NakaApi.search(event.target.value.trim());
      if (searchId !== catalogRequestId || !document.body.contains(results)) return;
                    const items = Array.isArray(data) ? data : (data.data || data.items || data.results || []);
                    document.getElementById("catalog-count").textContent = items.length.toLocaleString("fr-FR");
                    results.innerHTML = catalogView === "grid" ? '<div class="catalog-grid"></div>' : '<ol class="nh-cat-results"></ol>';
                    const renderRoot = results.firstElementChild;
                    renderRoot.insertAdjacentHTML("beforeend", items.map(function (item) {
                        const image = posterUrl(item);
                        if (catalogView === "grid") {
                            return '<button class="catalog-card" data-content-id="' + escapeHtml(item.id || item.tmdbId || "") + '">' +
                                '<span class="catalog-card-art">' + (image ? '<img src="' + escapeHtml(image) + '" alt="" loading="lazy">' : "") + '</span>' +
                                '<strong>' + escapeHtml(itemTitle(item)) + '</strong><span>' + (item.mediaType === "tv" ? "Série" : "Film") + '</span></button>';
                        }
                        return '<li class="nh-cat-row" data-content-id="' + escapeHtml(item.id || item.tmdbId || "") + '">' +
                            '<button class="nh-cat-row-poster" data-content-id="' + escapeHtml(item.id || item.tmdbId || "") + '">' +
                            (image ? '<img src="' + escapeHtml(image) + '" alt="" loading="lazy">' : "") + '</button>' +
                            '<div class="nh-cat-row-body"><button class="nh-cat-row-title" data-content-id="' + escapeHtml(item.id || item.tmdbId || "") + '">' +
                            escapeHtml(itemTitle(item)) + '</button><p>' + (item.mediaType === "tv" ? "Série" : "Film") + '</p></div>' +
                            '<div class="nh-cat-row-actions"><button class="nh-cat-row-open" data-content-id="' + escapeHtml(item.id || item.tmdbId || "") + '">ⓘ</button></div></li>';
                    }).join(""));
                    bindCatalogCardClicks(renderRoot);
                } catch (error) {
                    results.innerHTML = '<div class="search-empty"><h2>' + escapeHtml(error.message) + '</h2></div>';
                }
            }, 350);
        });
        document.getElementById("catalog-sort").addEventListener("change", function () { loadCatalog(true); });
        Array.from(app.querySelectorAll("[data-catalog-view]")).forEach(function (button) {
            button.addEventListener("click", function () {
                catalogView = button.dataset.catalogView;
                Array.from(app.querySelectorAll("[data-catalog-view]")).forEach(function (candidate) {
                    candidate.classList.toggle("active", candidate === button);
                    candidate.setAttribute("aria-pressed", candidate === button ? "true" : "false");
                });
                loadCatalog(true);
            });
        });
        document.getElementById("catalog-more").addEventListener("click", function () {
            catalogPage += 1;
            loadCatalog(false);
        });
    }

    async function renderWatchlist() {
        app.classList.remove("detail-page");
        app.classList.add("naka-scroll-page");
        route = "watchlist";
        app.innerHTML =
            '<section class="naka-watchlist">' + sharedNavbar("watchlist") +
            '<main class="nh-shell-main"><div class="nh-page nh-watchlist-page">' +
            '<nav aria-label="Fil d\'Ariane" class="nh-crumbs"><button type="button" class="nh-crumb-home" id="watchlist-home">Accueil</button><i data-lucide="chevron-right" width="14" height="14"></i><span aria-current="page">Ma liste</span></nav>' +
            '<div class="nh-split nh-ml-split">' +
            '<aside aria-label="Rayons" class="nh-ml-aside"><div>' +
            '<h1 class="nh-h1" style="font-size:clamp(32px,4vw,40px);margin-bottom:6px">Ma <span class="nh-squig">liste<svg aria-hidden="true" viewBox="0 0 200 14" preserveAspectRatio="none"><path d="M4 7 C50 12 90 2 130 9 S175 11 196 6" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"></path></svg></span></h1>' +
            '<p class="nh-meta" style="font-size:15px" id="watchlist-count">Chargement…</p></div>' +
            '<nav aria-label="Rayons automatiques"><ul class="nh-ml-nav is-shelves">' +
            '<li class="is-pop1"><button type="button" class="nh-ml-nav-btn is-on" aria-pressed="true" data-watchlist-filter="all"><i data-lucide="layout-list" width="18" height="18"></i><span style="flex:1 1 0%">Tout</span><span class="nh-meta-sm nh-tnum" id="watchlist-total">0</span></button></li>' +
            '<li class="is-pop2"><button type="button" class="nh-ml-nav-btn" aria-pressed="false" data-watchlist-filter="progress"><i data-lucide="play" width="18" height="18"></i><span style="flex:1 1 0%">En cours</span><span class="nh-meta-sm nh-tnum" id="watchlist-progress">0</span></button></li>' +
            '<li class="is-pop4"><button type="button" class="nh-ml-nav-btn" aria-pressed="false" data-watchlist-filter="todo"><i data-lucide="clock-3" width="18" height="18"></i><span style="flex:1 1 0%">À voir</span><span class="nh-meta-sm nh-tnum" id="watchlist-todo">0</span></button></li>' +
            '<li class="is-pop3"><button type="button" class="nh-ml-nav-btn" aria-pressed="false" data-watchlist-filter="done"><i data-lucide="check" width="18" height="18"></i><span style="flex:1 1 0%">Terminés</span><span class="nh-meta-sm nh-tnum" id="watchlist-done">0</span></button></li>' +
            '</ul></nav>' +
            '<div class="nh-watchlist-playlists"><div class="nh-sechead" style="margin-bottom:8px;padding:0px 12px;align-items:center"><h2 class="nh-eyebrow">Playlists</h2><button type="button" class="nh-ico nh-32 nh-ico-border" id="watchlist-new-playlist" aria-label="Nouvelle playlist"><i data-lucide="plus" width="14" height="14" stroke-width="2.5"></i></button></div><ul class="nh-ml-nav" id="watchlist-playlists-list"><li><span class="nh-meta-sm" style="padding:0 12px">Chargement…</span></li></ul><div id="watchlist-new-playlist-slot"></div></div>' +
            '<button type="button" class="nh-card is-link nh-ml-idea" data-nav-route="collections"><span class="naka" aria-hidden="true" style="--naka-size:36px"><img src="img/naka-neutre.webp" alt="" draggable="false" style="left:6%;top:19.14%;width:88%"></span><span style="min-width:0px;text-align:left"><span style="display:block;font-weight:600;font-size:14px">Besoin d\'idées ?</span><span class="nh-meta-sm" style="display:block">Les collections, du premier au dernier.</span></span></button>' +
            '</aside>' +
            '<section class="nh-main nh-doodle-sec nh-watchlist-content">' +
            '<div aria-hidden="true" class="nh-doodle is-pop4"><svg class="nh-doodle-trail" viewBox="0 0 1200 64" preserveAspectRatio="none" fill="none"><path d="M40 56 C200 56 300 22 460 28 C560 32 600 52 640 42 C690 30 680 6 650 8 C620 10 624 36 660 38 C760 42 900 12 1050 14" stroke="var(--color-border-strong)" stroke-width="1.6" stroke-dasharray="2 7" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path></svg>' +
            '<span class="nh-doodle-mark is-accent" style="opacity:0.7;transform:rotate(-6deg);left:88%;top:-14%"><svg width="24" height="22" viewBox="0 0 24 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="M2 11 22 2 16 20 11 13z"></path><path d="M11 13 22 2"></path><path d="M11 13v6l3-3"></path></svg></span>' +
            '<span class="nh-doodle-mark" style="opacity:0.45;left:18%;top:8%"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 20s-7.5-4.4-7.5-10A4.5 4.5 0 0 1 12 7.4 4.5 4.5 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"></path></svg></span></div>' +
            '<div class="nh-sechead is-wrap" style="margin-bottom:20px"><div style="min-width:0px"><h2 class="nh-h2" id="watchlist-heading">Tout</h2><p class="nh-sub" id="watchlist-subcount">Chargement…</p></div>' +
            '<div class="nh-actions" style="align-items:center">' +
            '<div role="group" aria-label="Type" class="nh-seg"><button type="button" aria-pressed="true" class="nh-seg-btn is-on" data-watchlist-type="all">Tout</button><button type="button" aria-pressed="false" class="nh-seg-btn" data-watchlist-type="movie">Films</button><button type="button" aria-pressed="false" class="nh-seg-btn" data-watchlist-type="tv">Séries</button></div>' +
            '<button type="button" title="Lancer un titre au hasard parmi ceux affichés" class="nh-btn nh-btn-card nh-44" id="watchlist-random"><i data-lucide="shuffle" width="15" height="15"></i> Au hasard</button>' +
            '<button type="button" aria-pressed="false" class="nh-btn nh-btn-toggle nh-44" id="watchlist-select"><i data-lucide="list-checks" width="15" height="15"></i> Sélectionner</button>' +
            '<div class="nh-sort-wrap"><button type="button" class="nh-select nh-select-trigger nh-44" id="watchlist-sort" value="recent" aria-label="Trier" aria-haspopup="listbox" aria-controls="watchlist-options" aria-expanded="false"><span class="nh-select-prefix">Trier</span><span class="nh-select-value">Ajout récent</span><span aria-hidden="true" class="nh-select-chevron"><i data-lucide="chevron-down" width="14" height="14"></i></span></button><div id="watchlist-options" role="listbox" aria-label="Trier par" hidden><div role="option" tabindex="-1" data-sort="recent" aria-selected="true">Ajout récent</div><div role="option" tabindex="-1" data-sort="title" aria-selected="false">Titre</div><div role="option" tabindex="-1" data-sort="year" aria-selected="false">Année</div></div></div>' +
     '<div class="nh-pl-more-wrap" id="watchlist-playlist-more-wrap" hidden><button type="button" class="nh-ico nh-ico-border" id="watchlist-playlist-more" aria-label="Plus d\'options" aria-haspopup="menu" aria-expanded="false"><i data-lucide="ellipsis" width="16" height="16"></i></button>' +
     '<div role="menu" aria-orientation="vertical" data-side="bottom" data-align="end" class="nh-menu" id="watchlist-playlist-menu" hidden>' +
     '<button type="button" role="menuitem" class="nh-menu-item" data-playlist-action="rename"><i data-lucide="pencil" width="14" height="14"></i> Renommer</button>' +
            '<button type="button" role="menuitem" class="nh-menu-item" data-playlist-action="delete"><i data-lucide="trash-2" width="14" height="14"></i> Supprimer</button>' +
     '</div></div>' +
            '</div></div>' +
            '<div class="nh-ml-toolbar" id="watchlist-toolbar" hidden><span class="nh-ml-toolbar-count" id="watchlist-toolbar-count">0 sélectionné</span><button type="button" class="nh-btn nh-btn-card nh-40" id="watchlist-toolbar-remove"><i data-lucide="x" width="15" height="15"></i> Retirer</button><button type="button" class="nh-btn nh-btn-card nh-40" id="watchlist-toolbar-cancel">Annuler</button></div>' +
            '<div id="watchlist-results"><div class="nh-empty"><p class="nh-meta">Chargement de votre liste…</p></div></div></section>' +
            '</div></div></main></section>';
        bindSharedNavbar();
        window.__nakaWatchlistSelecting = false;
        window.__nakaWatchlistSelected = [];
        document.getElementById("watchlist-home").addEventListener("click", renderDiscover);
        window.__nakaActivePlaylist = null;
        window.__nakaBackOverride = null;
        document.getElementById("watchlist-new-playlist").addEventListener("click", function () { toggleNewPlaylistForm(); });
        document.getElementById("watchlist-playlist-more").addEventListener("click", function () { togglePlaylistMenu(); });
        Array.from(app.querySelectorAll("[data-playlist-action]")).forEach(function (item) {
     item.addEventListener("click", function () {
         togglePlaylistMenu(false);
  if (item.dataset.playlistAction === "rename") startPlaylistRename();
         else openDeletePlaylist();
     });
 });
        Array.from(app.querySelectorAll("[data-watchlist-type]")).forEach(function (button) {
            button.addEventListener("click", function () {
                Array.from(app.querySelectorAll("[data-watchlist-type]")).forEach(function (candidate) { const active = candidate === button; candidate.classList.toggle("is-on", active); candidate.setAttribute("aria-pressed", String(active)); });
                renderWatchlistItems(window.__nakaWatchlistVisible || window.__nakaWatchlistItems || [], activeWatchlistFilter(), document.getElementById("watchlist-sort").value);
            });
        });
        document.getElementById("watchlist-select").addEventListener("click", function () { setWatchlistSelecting(!window.__nakaWatchlistSelecting); });
        document.getElementById("watchlist-toolbar-cancel").addEventListener("click", function () { setWatchlistSelecting(false); });
        document.getElementById("watchlist-toolbar-remove").addEventListener("click", async function () {
            const button = this;
            const ids = (window.__nakaWatchlistSelected || []).slice();
            if (!ids.length) { ficheToast("Aucun titre sélectionné"); return; }
            button.disabled = true;
            try {
                await Promise.all(ids.map(function (id) { return NakaApi.removeFromList(id); }));
                window.__nakaWatchlistItems = (window.__nakaWatchlistItems || []).filter(function (item) { return ids.indexOf(String(item.id || item.contentId || item.tmdbId)) === -1; });
                window.__nakaWatchlistCollection = window.__nakaWatchlistItems.slice();
                window.__nakaWatchlistVisible = window.__nakaWatchlistItems.slice();
                updateWatchlistCounts(window.__nakaWatchlistItems);
                setWatchlistSelecting(false);
                ficheToast(ids.length + " titre" + (ids.length === 1 ? "" : "s") + " retiré" + (ids.length === 1 ? "" : "s") + " de Ma liste");
            } catch (error) { ficheToast("Action impossible : " + error.message); }
            button.disabled = false;
        });
        const sortButton = document.getElementById('watchlist-sort');
        const menu = document.getElementById('watchlist-options');
        const options = Array.from(menu.children);
        function closeSort(restore) {
            menu.hidden = true;
            sortButton.setAttribute('aria-expanded', 'false');
            if (restore) sortButton.focus();
        }
        sortButton.addEventListener('click', function () {
            if (!menu.hidden) return closeSort(true);
            menu.hidden = false;
            sortButton.setAttribute('aria-expanded', 'true');
            menu.querySelector('[aria-selected="true"]').focus();
        });
        options.forEach(function (option) {
            option.addEventListener('click', function () {
                sortButton.value = option.dataset.sort;
                sortButton.querySelector('.nh-select-value').textContent = option.textContent;
                options.forEach(function (entry) { entry.setAttribute('aria-selected', String(entry === option)); });
                closeSort(true);
                renderWatchlistItems(window.__nakaWatchlistVisible || window.__nakaWatchlistItems || [], activeWatchlistFilter(), sortButton.value);
            });
        });
        sortButton.parentNode.addEventListener('focusout', function (event) {
            if (!this.contains(event.relatedTarget)) closeSort(false);
        });
        menu.addEventListener('keydown', function (event) {
            const key = event.key;
            const index = options.indexOf(event.target);
            if (key === 'ArrowDown' || key === 'ArrowUp') options[(index + (key === 'ArrowDown' ? 1 : -1) + options.length) % options.length].focus();
            else if (key === 'Enter' || key === 'OK' || key === ' ' || event.keyCode === 13) event.target.click();
            else if (key === 'Escape' || key === 'Backspace' || key === 'Back' || key === 'XF86Back' || event.keyCode === 10009) closeSort(true);
            else return;
            event.preventDefault();
            event.stopPropagation();
        });
        document.getElementById("watchlist-random").addEventListener("click", function () {
            const ids = Array.from(app.querySelectorAll("[data-watchlist-tile]")).map(function (tile) { return tile.dataset.watchlistTile; });
            const item = ids.length ? watchlistFindVisible(ids[Math.floor(Math.random() * ids.length)]) : null;
            if (item) playContent(item, item.__watchSeason || null, item.__watchEpisode || null); else ficheToast("Cette sélection est vide");
        });
        Array.from(app.querySelectorAll("[data-watchlist-filter]")).forEach(function (button) {
            button.addEventListener("click", function () {
                setWatchlistNavActive(button);
                exitPlaylistMode(); document.getElementById("watchlist-heading").textContent = button.querySelector("span").textContent;
                window.__nakaWatchlistCollection = (window.__nakaWatchlistItems || []).slice();
                window.__nakaWatchlistVisible = window.__nakaWatchlistCollection.slice();
                updateWatchlistCollectionCount(window.__nakaWatchlistCollection);
                renderWatchlistItems(window.__nakaWatchlistVisible, button.dataset.watchlistFilter, document.getElementById("watchlist-sort").value);
            });
        });
        if (window.lucide) window.lucide.createIcons({ icons: window.lucide.icons, attrs: { "stroke-width": 2, "aria-hidden": "true" } });
        try {
            const responses = await Promise.all([NakaApi.playlist(), NakaApi.history().catch(function () { return null; }), NakaApi.playlists().catch(function () { return null; })]);
            window.__nakaWatchlistHistory = responses[1];
            const data = responses[0];
            const rawItems = data && Array.isArray(data.items) ? data.items.slice() : [];
            const personalItems = rawItems.filter(function (item) {
                return !(item.playlistId || item.playlist_id || item.playlist || item.sourcePlaylist || item.source_playlist || item.listType === "playlist");
            });
            personalItems.sort(function (a, b) { return String(b.createdAt || "").localeCompare(String(a.createdAt || "")); });
            window.__nakaWatchlistItems = personalItems.map(function (item) { return item.content || item; }).filter(Boolean).map(function (item) { return watchlistDecorate(item, window.__nakaWatchlistHistory); });
            window.__nakaWatchlistCollection = window.__nakaWatchlistItems.slice();
            window.__nakaWatchlistVisible = window.__nakaWatchlistCollection.slice();
            updateWatchlistCounts(window.__nakaWatchlistItems);
            await renderWatchlistPlaylists(responses[2]);
            renderWatchlistItems(window.__nakaWatchlistItems, "all", "recent");
        } catch (error) {
            document.getElementById("watchlist-count").textContent = "Liste indisponible";
            document.getElementById("watchlist-results").innerHTML = '<div class="nh-watchlist-status"><h2>Impossible de charger Ma liste</h2><p>' + escapeHtml(error.message) + '</p><button type="button" class="nh-btn nh-btn-card" id="watchlist-retry">Réessayer</button></div>';
            document.getElementById("watchlist-retry").addEventListener("click", renderWatchlist);
        }
        focusIndex = 0;
        refreshFocusables(app);
    }

    function activeWatchlistFilter() { const active = app.querySelector("[data-watchlist-filter].is-on"); return active ? active.dataset.watchlistFilter : "all"; }

    function activeWatchlistType() { const active = app.querySelector("[data-watchlist-type].is-on"); return active ? active.dataset.watchlistType : "all"; }

    function watchlistItemId(item) { return String(item.id || item.contentId || item.tmdbId || ""); }

    function setWatchlistNavActive(button) {
        Array.from(app.querySelectorAll(".nh-ml-aside .nh-ml-nav-btn")).forEach(function (candidate) { const active = candidate === button; candidate.classList.toggle("is-on", active); candidate.setAttribute("aria-pressed", String(active)); });
    }

    function setWatchlistSelecting(on) {
        window.__nakaWatchlistSelecting = !!on;
        window.__nakaWatchlistSelected = [];
        const toggle = document.getElementById("watchlist-select");
        if (toggle) { toggle.classList.toggle("is-on", !!on); toggle.setAttribute("aria-pressed", String(!!on)); }
        const toolbar = document.getElementById("watchlist-toolbar");
        if (toolbar) toolbar.hidden = !on;
        updateWatchlistSelectionCount();
        Array.from(app.querySelectorAll(".nh-ml-tile")).forEach(function (tile) { tile.classList.toggle("is-selecting", !!on); tile.classList.remove("is-selected"); });
        refreshFocusables(app);
    }

    function updateWatchlistSelectionCount() {
        const target = document.getElementById("watchlist-toolbar-count");
        const count = (window.__nakaWatchlistSelected || []).length;
        if (target) target.textContent = count + " sélectionné" + (count === 1 ? "" : "s");
    }

    function toggleWatchlistSelection(tile, id) {
        const selected = window.__nakaWatchlistSelected || (window.__nakaWatchlistSelected = []);
        const index = selected.indexOf(id);
        if (index === -1) selected.push(id); else selected.splice(index, 1);
        tile.classList.toggle("is-selected", index === -1);
        updateWatchlistSelectionCount();
    }

    function updateWatchlistSummary() {
        const target = document.getElementById("watchlist-count");
        if (!target) return;
        const total = (window.__nakaWatchlistItems || []).length;
        const playlists = Number(window.__nakaPlaylistCount) || 0;
        target.textContent = total + " titre" + (total === 1 ? "" : "s") + " sur 500 · " + playlists + " playlist" + (playlists === 1 ? "" : "s");
    }

    function playlistEntries(data) {
        const value = data && (data.items || data.contents || data.entries || data.data) || [];
        return Array.isArray(value) ? value.map(function (item) { return item.content || item; }).filter(function (item) { return item && (item.id || item.contentId || item.tmdbId); }) : [];
    }

    async function renderWatchlistPlaylists(data) {
        const target = document.getElementById("watchlist-playlists-list");
        if (!target) return;
        const playlists = data && Array.isArray(data.playlists) ? data.playlists : (data && Array.isArray(data.items) ? data.items : []);
        window.__nakaPlaylistCount = playlists.length;
        if (data && Number(data.limit)) window.__nakaPlaylistLimit = Number(data.limit);
 if (data && Number(data.itemsLimit)) window.__nakaPlaylistItemsLimit = Number(data.itemsLimit);
        updateWatchlistSummary();
        if (!playlists.length) { target.innerHTML = '<li><span class="nh-meta-sm" style="padding:0 12px">Aucune playlist</span></li>'; return; }
        const hydrated = await Promise.all(playlists.map(async function (playlist) {
            let entries = [];
            const id = String(playlist.id || playlist.playlistId || "");
            let page = 1;
            let response = null;
            if (id) {
                try {
                    do {
                        response = await NakaApi.playlistById(id, page);
                        entries = entries.concat(playlistEntries(response));
                        const lastPage = Number(response && response.meta && response.meta.lastPage) || page;
                        page += 1;
                        if (page > lastPage || page > 5) break;
                    } while (true);
                } catch (error) { entries = []; }
            }
            return { playlist: playlist, entries: entries };
        }));
        window.__nakaPlaylists = hydrated;
        target.innerHTML = hydrated.map(function (entry) {
            const playlist = entry.playlist;
            const entries = entry.entries;
            const id = String(playlist.id || playlist.playlistId || "");
            const title = playlist.name || playlist.title || "Playlist";
            const declaredCount = Number(playlist.itemCount || playlist.itemsCount || playlist.contentCount || playlist.count || (playlist.meta && playlist.meta.total));
            const count = Number.isFinite(declaredCount) && declaredCount >= entries.length ? declaredCount : entries.length;
     entry.count = count;
            const mosaic = [0, 1, 2, 3].map(function (index) { const image = entries[index] ? posterUrl(entries[index]) : ""; return '<span' + (image ? ' style="background-image:url(&quot;' + escapeHtml(image) + '&quot;)"' : '') + '></span>'; }).join("");
            return '<li><button type="button" aria-pressed="false" class="nh-ml-nav-btn" data-watchlist-playlist="' + escapeHtml(id) + '">' +
                '<span class="nh-ml-mosaic" aria-hidden="true">' + mosaic + '</span>' +
                '<span class="nh-ellipsis" style="flex:1 1 0%;min-width:0px">' + escapeHtml(title) + '</span>' +
                '<span class="nh-meta-sm nh-tnum">' + count + '</span></button></li>';
        }).join("");
        Array.from(target.querySelectorAll("[data-watchlist-playlist]")).forEach(function (button) {
            button.addEventListener("click", function () {
                const selected = (window.__nakaPlaylists || []).find(function (entry) { return String(entry.playlist.id || entry.playlist.playlistId || "") === button.dataset.watchlistPlaylist; });
                if (!selected) return;
                setWatchlistNavActive(button);
                window.__nakaWatchlistCollection = selected.entries.map(function (item) { return watchlistDecorate(item, window.__nakaWatchlistHistory); });
                window.__nakaWatchlistVisible = window.__nakaWatchlistCollection.slice();
                window.__nakaActivePlaylist = selected;
                updateWatchlistCollectionCount(window.__nakaWatchlistCollection);
                renderWatchlistItems(window.__nakaWatchlistCollection, "all", document.getElementById("watchlist-sort").value);
  enterPlaylistMode(selected);
            });
        });
        refreshFocusables(app);
    }

    /* ---- Playlists : création, renommage, suppression (mêmes appels que naka.cx) ---- */

    function watchlistPlaylistId(playlist) { return String(playlist && (playlist.id || playlist.playlistId) || ""); }

    function watchlistIcons(root) {
        if (window.lucide) window.lucide.createIcons({ icons: window.lucide.icons, attrs: { "stroke-width": 2, "aria-hidden": "true" }, root: root || app });
    }

    // Le bouton Retour de la télécommande ferme d'abord le formulaire / menu / modale ouvert.
    function setWatchlistBack(element, fn) { window.__nakaBackOverride = element && fn ? { element: element, fn: fn } : null; }

    function apiErrorMessage(error, fallback) {
 return (error && error.body && (error.body.message || error.body.error)) || fallback;
    }

    // Entrée est intercepté par remote.js (preventDefault) : on valide le formulaire nous-mêmes.
    function bindWatchlistInput(input, onSubmit, onCancel) {
        input.addEventListener("keydown", function (event) {
     const key = event.key;
     if (key === "Enter" || key === "OK" || event.keyCode === 13) {
         event.preventDefault();
         event.stopPropagation();
         onSubmit();
     } else if (key === "Escape" || key === "XF86Back" || key === "Back" || event.keyCode === 10009) {
         event.preventDefault();
  event.stopPropagation();
  onCancel();
            }
        });
    }

    const PLAYLIST_INPUT_ATTRS = 'autocomplete="off" data-1p-ignore="" data-lpignore="true" data-bwignore="" data-form-type="other" maxlength="60" aria-label="Nom de la playlist"';

    async function reloadWatchlistPlaylists(selectId) {
 const data = await NakaApi.playlists().catch(function () { return null; });
 await renderWatchlistPlaylists(data);
        if (!selectId) return;
        const button = Array.from(app.querySelectorAll("[data-watchlist-playlist]")).find(function (candidate) { return candidate.dataset.watchlistPlaylist === String(selectId); });
        if (button) { button.click(); button.focus(); }
    }

    function toggleNewPlaylistForm(force) {
        const slot = document.getElementById("watchlist-new-playlist-slot");
 const plus = document.getElementById("watchlist-new-playlist");
        if (!slot) return;
        const open = force === undefined ? !slot.firstChild : !!force;
 if (!open) {
            slot.innerHTML = "";
     setWatchlistBack(null);
     refreshFocusables(app);
     if (plus) plus.focus();
            return;
        }
        const limit = Number(window.__nakaPlaylistLimit) || 10;
 if ((Number(window.__nakaPlaylistCount) || 0) >= limit) { ficheToast("Vous avez atteint " + limit + " playlists."); return; }
 slot.innerHTML =
     '<form style="display:flex;gap:6px;margin-top:8px;padding:0px 4px">' +
     '<input ' + PLAYLIST_INPUT_ATTRS + ' placeholder="Nom de la playlist" class="nh-input nh-40" value="" style="flex:1 1 0%;min-width:0px">' +
     '<button type="submit" class="nh-btn nh-btn-primary nh-40">OK</button></form>';
        const form = slot.querySelector("form");
        const input = form.querySelector("input");
 const submitButton = form.querySelector("button");
        let busy = false;
        async function submit() {
     const name = input.value.trim();
            if (!name || busy) { if (!name) input.focus(); return; }
            busy = true;
     submitButton.disabled = true;
     try {
  const response = await NakaApi.createPlaylist(name);
  const created = response && (response.playlist || response) || {};
  toggleNewPlaylistForm(false);
         ficheToast("Playlist créée : " + (created.name || name));
         await reloadWatchlistPlaylists(watchlistPlaylistId(created));
     } catch (error) {
         busy = false;
         submitButton.disabled = false;
         ficheToast(apiErrorMessage(error, "Impossible de créer la playlist"));
     }
        }
 form.addEventListener("submit", function (event) { event.preventDefault(); submit(); });
        bindWatchlistInput(input, submit, function () { toggleNewPlaylistForm(false); });
        setWatchlistBack(form, function () { toggleNewPlaylistForm(false); });
        refreshFocusables(app);
        input.focus();
    }

    function playlistName(entry) { return entry && entry.playlist && (entry.playlist.name || entry.playlist.title) || "Playlist"; }

    function updatePlaylistSubline() {
        const entry = window.__nakaActivePlaylist;
 const target = document.getElementById("watchlist-subcount");
        if (!entry || !target) return;
 const count = Number(entry.count != null ? entry.count : entry.entries.length) || 0;
        const itemsLimit = Number(window.__nakaPlaylistItemsLimit) || 50;
        target.textContent = count + " titre" + (count > 1 ? "s" : "") + " sur " + itemsLimit + " · playlist privée · créée par vous";
    }

    function enterPlaylistMode(entry) {
        window.__nakaActivePlaylist = entry;
        const form = document.getElementById("watchlist-rename-form");
        if (form) form.remove();
        const heading = document.getElementById("watchlist-heading");
        if (heading) {
     heading.hidden = false;
     heading.style.cssText = "display:flex;align-items:center;gap:8px";
     heading.innerHTML = '<span class="nh-ellipsis">' + escapeHtml(playlistName(entry)) + '</span>' +
  '<button type="button" aria-label="Renommer la playlist" title="Renommer" class="nh-ico nh-32 nh-ico-muted" id="watchlist-playlist-rename"><i data-lucide="pencil" width="14" height="14"></i></button>';
     document.getElementById("watchlist-playlist-rename").addEventListener("click", startPlaylistRename);
        }
 const more = document.getElementById("watchlist-playlist-more-wrap");
        if (more) more.hidden = false;
        updatePlaylistSubline();
        watchlistIcons(heading && heading.parentNode);
        refreshFocusables(app);
    }

    function exitPlaylistMode() {
        window.__nakaActivePlaylist = null;
        togglePlaylistMenu(false, true);
        const form = document.getElementById("watchlist-rename-form");
        if (form) form.remove();
 const heading = document.getElementById("watchlist-heading");
        if (heading) { heading.hidden = false; heading.style.cssText = ""; }
 const more = document.getElementById("watchlist-playlist-more-wrap");
        if (more) more.hidden = true;
    }

    function togglePlaylistMenu(force, silent) {
        const menu = document.getElementById("watchlist-playlist-menu");
        const button = document.getElementById("watchlist-playlist-more");
        if (!menu || !button) return;
 const open = force === undefined ? menu.hidden : !!force;
        if (open === !menu.hidden) return;
 menu.hidden = !open;
        menu.dataset.state = open ? "open" : "closed";
        button.setAttribute("aria-expanded", String(open));
        if (open) {
     setWatchlistBack(menu, function () { togglePlaylistMenu(false); });
     refreshFocusables(menu);
     return;
        }
        setWatchlistBack(null);
 if (silent) return;
        refreshFocusables(app);
 button.focus();
    }

    function startPlaylistRename() {
        const entry = window.__nakaActivePlaylist;
        const heading = document.getElementById("watchlist-heading");
 if (!entry || !heading || document.getElementById("watchlist-rename-form")) return;
        const current = playlistName(entry);
        const form = document.createElement("form");
        form.id = "watchlist-rename-form";
        form.style.cssText = "display:flex;gap:6px;max-width:420px";
 form.innerHTML = '<input ' + PLAYLIST_INPUT_ATTRS + ' class="nh-input nh-44">' +
            '<button type="submit" class="nh-btn nh-btn-primary nh-44"><i data-lucide="check" width="14" height="14"></i> OK</button>';
        const input = form.querySelector("input");
 const submitButton = form.querySelector("button");
        input.value = current;
        heading.hidden = true;
 heading.parentNode.insertBefore(form, heading);
 watchlistIcons(form);
        let busy = false;
        function cancel() {
     form.remove();
     heading.hidden = false;
     setWatchlistBack(null);
     refreshFocusables(app);
     const pencil = document.getElementById("watchlist-playlist-rename");
     if (pencil) pencil.focus();
        }
        async function submit() {
     const name = input.value.trim();
     if (busy) return;
     if (!name || name === current) { cancel(); return; }
            busy = true;
     submitButton.disabled = true;
     const id = watchlistPlaylistId(entry.playlist);
     try {
         await NakaApi.renamePlaylist(id, name);
         entry.playlist.name = name;
  const navButton = Array.from(app.querySelectorAll("[data-watchlist-playlist]")).find(function (candidate) { return candidate.dataset.watchlistPlaylist === id; });
  const label = navButton && navButton.querySelector(".nh-ellipsis");
         if (label) label.textContent = name;
         setWatchlistBack(null);
  enterPlaylistMode(entry);
         const pencil = document.getElementById("watchlist-playlist-rename");
  if (pencil) pencil.focus();
            } catch (error) {
         busy = false;
  submitButton.disabled = false;
  ficheToast(apiErrorMessage(error, "Impossible de renommer la playlist"));
            }
        }
 form.addEventListener("submit", function (event) { event.preventDefault(); submit(); });
        bindWatchlistInput(input, submit, cancel);
        setWatchlistBack(form, cancel);
        refreshFocusables(app);
        input.focus();
        input.select();
    }

    function openDeletePlaylist() {
        const entry = window.__nakaActivePlaylist;
        if (!entry) return;
        const name = playlistName(entry);
        const count = Number(entry.count != null ? entry.count : entry.entries.length) || 0;
 const description = count > 0
     ? "Cette playlist contient " + count + " titre" + (count > 1 ? "s" : "") + ". La suppression est définitive."
     : "Cette playlist est vide. La suppression est définitive.";
        const backdrop = document.createElement("div");
        backdrop.className = "nh-pe";
        backdrop.innerHTML =
     '<div class="nh-modal nh-md nh-takeover is-center" role="alertdialog" aria-modal="true" aria-labelledby="delete-playlist-title" aria-describedby="delete-playlist-desc">' +
     '<div class="nh-stack nh-stack-16" style="align-items:center;width:100%"><span class="nh-tile-ico nh-tile-56 is-danger"><i data-lucide="trash-2" width="24" height="24"></i></span>' +
     '<h2 id="delete-playlist-title" class="nh-h3">Supprimer « ' + escapeHtml(name) + ' » ?</h2>' +
     '<p id="delete-playlist-desc" class="nh-body is-muted">' + escapeHtml(description) + '</p>' +
     '<div class="nh-actions" style="width:100%">' +
     '<button type="button" class="nh-btn nh-btn-secondary nh-44" style="flex:1" data-delete-cancel>Annuler</button>' +
     '<button type="button" class="nh-btn nh-btn-danger is-solid nh-44" style="flex:1" data-delete-confirm><i data-lucide="trash-2" width="15" height="15"></i> Supprimer</button>' +
     '</div></div></div>';
        document.body.appendChild(backdrop);
        watchlistIcons(backdrop);
        const cancelButton = backdrop.querySelector("[data-delete-cancel]");
        const confirmButton = backdrop.querySelector("[data-delete-confirm]");
        let busy = false;
        function close(restoreFocus) {
     backdrop.remove();
     setWatchlistBack(null);
     refreshFocusables(app);
     const more = document.getElementById("watchlist-playlist-more");
     if (restoreFocus && more) more.focus();
 }
        cancelButton.addEventListener("click", function () { if (!busy) close(true); });
        backdrop.addEventListener("click", function (event) { if (event.target === backdrop && !busy) close(true); });
        confirmButton.addEventListener("click", async function () {
     if (busy) return;
     busy = true;
     confirmButton.disabled = true;
     cancelButton.disabled = true;
     try {
         await NakaApi.deletePlaylist(watchlistPlaylistId(entry.playlist));
         close(false);
  ficheToast("Playlist supprimée : " + name);
  exitPlaylistMode();
         const all = app.querySelector('[data-watchlist-filter="all"]');
         if (all) all.click();
  await reloadWatchlistPlaylists(null);
         if (all) all.focus();
            } catch (error) {
         busy = false;
  confirmButton.disabled = false;
  cancelButton.disabled = false;
  ficheToast("Impossible de supprimer la playlist");
     }
 });
 setWatchlistBack(backdrop, function () { if (!busy) close(true); });
 refreshFocusables(backdrop);
        cancelButton.focus();
    }

    function watchlistDecorate(item, history) {
        const copy = Object.assign({}, item); const id = String(item.id || item.contentId || item.tmdbId || ""); const entries = history && (history.items || history.data || history.history || history) || []; const list = Array.isArray(entries) ? entries : []; const found = list.find(function (entry) { const value = entry.content || entry; return String(value.id || value.contentId || entry.contentId || "") === id; }); const source = found && (found.content || found) || {};
        copy.__watchProgress = Number(source.progress || source.progressPercent || source.percent || 0) || 0; copy.__watchCompleted = !!(source.watched || source.isWatched || source.completed || source.status === "watched"); copy.__watchInProgress = !copy.__watchCompleted && copy.__watchProgress > 0;
        copy.__watchSeason = Number(source.seasonNumber || source.season || (source.episode && source.episode.seasonNumber) || 0) || 0;
        copy.__watchEpisode = Number(source.episodeNumber || (source.episode && (source.episode.episodeNumber || source.episode.number)) || 0) || 0;
        return copy;
    }

    function updateWatchlistCounts(items) {
        const total = items.length;
        const progress = items.filter(function (item) { return item.__watchInProgress; }).length;
        const done = items.filter(function (item) { return item.__watchCompleted; }).length;
        const todo = total - progress - done;
        updateWatchlistSummary();
        document.getElementById("watchlist-subcount").textContent = total + " titre" + (total === 1 ? "" : "s") + " · " + progress + " en cours";
        document.getElementById("watchlist-total").textContent = total;
        document.getElementById("watchlist-progress").textContent = progress;
        document.getElementById("watchlist-todo").textContent = todo;
        document.getElementById("watchlist-done").textContent = done;
    }

    function updateWatchlistCollectionCount(items) {
        const total = items.length;
        const progress = items.filter(function (item) { return item.__watchInProgress; }).length;
        const target = document.getElementById("watchlist-subcount");
        if (target) target.textContent = total + " titre" + (total === 1 ? "" : "s") + " · " + progress + " en cours";
    }

    function watchlistFindVisible(id) {
        return (window.__nakaWatchlistVisible || []).concat(window.__nakaWatchlistItems || []).find(function (entry) { return watchlistItemId(entry) === id; });
    }

    function renderWatchlistItems(items, filter, sort) {
        const results = document.getElementById("watchlist-results"); if (!results) return;
        const type = activeWatchlistType();
        let visible = (items || []).filter(function (item) { return filter === "all" || (filter === "progress" && item.__watchInProgress) || (filter === "todo" && !item.__watchInProgress && !item.__watchCompleted) || (filter === "done" && item.__watchCompleted); });
        visible = visible.filter(function (item) { return type === "all" || (type === "tv" ? item.mediaType === "tv" : item.mediaType !== "tv"); });
        visible = visible.slice().sort(function (a, b) { if (sort === "title") return itemTitle(a).localeCompare(itemTitle(b), "fr"); if (sort === "year") return String(b.releaseDate || b.firstAirDate || "").localeCompare(String(a.releaseDate || a.firstAirDate || "")); return 0; });
        if (!visible.length) { results.innerHTML = '<div class="nh-empty"><h2 class="nh-h3">Aucun titre dans cette sélection</h2><p class="nh-meta">Ajoutez un film ou une série depuis sa fiche.</p></div>'; refreshFocusables(app); return; }
        const selecting = !!window.__nakaWatchlistSelecting;
        results.innerHTML = '<ol class="nh-ml-grid">' + visible.map(function (item) {
            const id = watchlistItemId(item);
            const safeId = escapeHtml(id);
            const image = posterUrl(item);
            const title = itemTitle(item);
            const year = String(item.releaseDate || item.firstAirDate || "").slice(0, 4);
            const isTv = item.mediaType === "tv";
            const seasons = Number(item.numberOfSeasons || item.seasonsCount || item.seasonCount || (Array.isArray(item.seasons) ? item.seasons.length : 0)) || 0;
            const sub = '<span class="nh-kind' + (isTv ? ' is-tv' : '') + '">' + (isTv ? 'Série' : 'Film') + '</span>' + (year ? ' · ' + escapeHtml(year) : '') + (isTv && seasons ? ' · ' + seasons + ' saison' + (seasons === 1 ? '' : 's') : '');
            let state = "Pas commencé";
            if (item.__watchCompleted) state = "Terminé";
            else if (item.__watchInProgress) state = (isTv && item.__watchSeason ? 'Saison ' + item.__watchSeason + (item.__watchEpisode ? ', épisode ' + item.__watchEpisode : '') : 'En cours') + ' · ' + Math.round(item.__watchProgress) + ' %';
            const stateColor = item.__watchInProgress ? 'var(--color-accent)' : 'var(--color-text-secondary)';
            const progress = item.__watchInProgress ? '<span class="nh-progress"><span style="width:' + Math.min(100, Math.round(item.__watchProgress)) + '%"></span></span>' : '';
            const verb = item.__watchInProgress ? 'Reprendre' : 'Lire';
            const seen = !!item.__watchCompleted;
            const playSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="SIZE" height="SIZE" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"></path></svg>';
            return '<li class="nh-ml-tile' + (selecting ? ' is-selecting' : '') + '" data-watchlist-tile="' + safeId + '">' +
                '<button type="button" class="nh-ml-cover" aria-hidden="true" tabindex="-1" data-watchlist-open="' + safeId + '"></button>' +
                '<button type="button" class="nh-poster nh-ml-poster" data-watchlist-play="' + safeId + '" aria-label="' + verb + ' ' + escapeHtml(title) + '">' +
            (image ? '<img src="' + escapeHtml(image) + '" alt="" loading="lazy" decoding="async" draggable="false" onload="this.setAttribute(\'data-loaded\',\'\')">' : '') +
                '<span class="nh-ml-play" aria-hidden="true"><span>' + playSvg.replace(/SIZE/g, '16') + '</span></span>' + progress + '</button>' +
                '<div class="nh-ml-tile-body">' +
                '<button type="button" class="nh-row-title" data-watchlist-open="' + safeId + '">' + escapeHtml(title) + '</button>' +
                '<p class="nh-row-sub" style="font-size:13px">' + sub + '</p>' +
                '<p class="nh-meta-sm nh-ml-tile-state" style="color:' + stateColor + '">' + escapeHtml(state) + '</p>' +
                '<div class="nh-ml-tile-actions"><button type="button" class="nh-btn nh-btn-primary nh-40" data-watchlist-play="' + safeId + '">' + playSvg.replace(/SIZE/g, '13') + ' ' + verb + '</button></div>' +
                '</div>' +
                '<div class="nh-ml-acts">' +
                '<button type="button" class="nh-poster-act" data-watchlist-remove="' + safeId + '" aria-label="Retirer de Ma liste : ' + escapeHtml(title) + '" title="Retirer de Ma liste"><i data-lucide="x" width="15" height="15" stroke-width="2.2"></i></button>' +
                '<button type="button" class="nh-poster-act' + (seen ? ' is-seen' : '') + '" data-watchlist-seen="' + safeId + '" aria-label="' + (seen ? 'Marquer comme non vu' : 'Marquer comme vu') + '" aria-pressed="' + seen + '" title="' + (seen ? 'Marquer comme non vu' : 'Marquer comme vu') + '"><i data-lucide="eye" width="15" height="15"></i></button>' +
                '<div class="nh-poster-act-menu"><button type="button" class="nh-poster-act" data-watchlist-addto="' + safeId + '" aria-label="Ajouter à une playlist" aria-expanded="false" title="Ajouter à une playlist"><i data-lucide="list-plus" width="15" height="15"></i></button></div>' +
                '</div></li>';
        }).join("") + '</ol>';
        Array.from(results.querySelectorAll("[data-watchlist-open]")).forEach(function (button) {
            button.addEventListener("click", function () {
                const tile = button.closest(".nh-ml-tile");
                if (window.__nakaWatchlistSelecting && tile) { toggleWatchlistSelection(tile, button.dataset.watchlistOpen); return; }
                openContent(button.dataset.watchlistOpen);
            });
        });
        Array.from(results.querySelectorAll("[data-watchlist-play]")).forEach(function (button) {
            button.addEventListener("click", function () {
                const tile = button.closest(".nh-ml-tile");
                if (window.__nakaWatchlistSelecting && tile) { toggleWatchlistSelection(tile, button.dataset.watchlistPlay); return; }
                const item = watchlistFindVisible(button.dataset.watchlistPlay);
                if (item) playContent(item, item.__watchSeason || null, item.__watchEpisode || null);
            });
        });
        Array.from(results.querySelectorAll("[data-watchlist-remove]")).forEach(function (button) {
            button.addEventListener("click", async function () {
                const id = button.dataset.watchlistRemove;
                button.disabled = true;
                try {
                    await NakaApi.removeFromList(id);
                    window.__nakaWatchlistItems = (window.__nakaWatchlistItems || []).filter(function (item) { return watchlistItemId(item) !== id; });
                    window.__nakaWatchlistCollection = window.__nakaWatchlistItems.slice();
                    window.__nakaWatchlistVisible = window.__nakaWatchlistItems.slice();
                    updateWatchlistCounts(window.__nakaWatchlistItems);
                    renderWatchlistItems(window.__nakaWatchlistItems, activeWatchlistFilter(), document.getElementById("watchlist-sort").value);
                    ficheToast("Retiré de Ma liste");
                } catch (error) { button.disabled = false; ficheToast("Action impossible : " + error.message); }
            });
        });
        Array.from(results.querySelectorAll("[data-watchlist-seen]")).forEach(function (button) {
            button.addEventListener("click", async function () {
                const id = button.dataset.watchlistSeen;
                const next = button.getAttribute("aria-pressed") !== "true";
                button.disabled = true;
                try {
                    await NakaApi.setWatched(id, next);
                    [window.__nakaWatchlistItems, window.__nakaWatchlistCollection, window.__nakaWatchlistVisible].forEach(function (list) { (list || []).forEach(function (item) { if (watchlistItemId(item) === id) { item.__watchCompleted = next; item.__watchInProgress = !next && item.__watchProgress > 0; } }); });
                    updateWatchlistCounts(window.__nakaWatchlistItems || []);
                    renderWatchlistItems(window.__nakaWatchlistVisible || [], activeWatchlistFilter(), document.getElementById("watchlist-sort").value);
                    ficheToast(next ? "Marqué comme vu" : "Marqué comme non vu");
                } catch (error) { button.disabled = false; ficheToast("Action impossible : " + error.message); }
            });
        });
        Array.from(results.querySelectorAll("[data-watchlist-addto]")).forEach(function (button) {
            button.addEventListener("click", function () { ficheToast("L'ajout à une playlist est disponible depuis votre compte Naka"); });
        });
        if (window.lucide) window.lucide.createIcons({ icons: window.lucide.icons, attrs: { "stroke-width": 2, "aria-hidden": "true" } });
        refreshFocusables(app);
    }

    function renderCatalog() {
        app.classList.remove("detail-page");
        app.classList.add("naka-scroll-page");
        route = "catalog";
        app.innerHTML =
            '<section class="naka-catalog">' + sharedNavbar("catalog") +
            '<main class="catalog-page-real"><nav class="nh-crumbs-real"><button id="catalog-crumb-home">Accueil</button><span>›</span><strong>Catalogue</strong></nav>' +
            '<section class="catalog-doors-real"><div class="catalog-section-head-real"><div><h1>Catalogue</h1><p>13 338 titres. Partez d’une envie ou affinez avec les filtres.</p></div></div>' +
            '<div class="catalog-door-rail-real">' +
            '<button class="catalog-door-real" data-door="frissons"><strong>Frissons</strong><span>Horreur et thrillers</span></button>' +
            '<button class="catalog-door-real" data-door="rire"><strong>Pour rire</strong><span>Comédies et séries légères</span></button>' +
            '<button class="catalog-door-real" data-door="notes"><strong>Les mieux notés</strong><span>Note 8,5 et plus</span></button>' +
            '<button class="catalog-door-real" data-door="series"><strong>Séries à suivre</strong><span>Un épisode par soir</span></button>' +
            '<button class="catalog-door-real" data-door="classiques"><strong>Les classiques</strong><span>Avant 1990</span></button>' +
            '<button class="catalog-door-real" data-door="animation"><strong>Animation</strong><span>Pour tous les âges</span></button>' +
            '</div></section>' +
            '<div class="catalog-split-real"><aside class="catalog-aside-real"><div class="catalog-aside-head-real">' +
            '<label class="catalog-search-real"><span aria-hidden="true">⌕</span><input id="catalog-search" type="search" placeholder="Titre, acteur…" aria-label="Rechercher dans le catalogue"></label>' +
            '<div class="catalog-type-real"><button class="nh-cat-type active" data-type="" aria-pressed="true">Tout</button><button class="nh-cat-type" data-type="movie" aria-pressed="false">Films</button><button class="nh-cat-type" data-type="tv" aria-pressed="false">Séries</button></div></div>' +
            '<div class="catalog-aside-body-real">' +
            '<section class="catalog-filter-group-real is-open"><button class="catalog-filter-head-real" type="button"><strong>Genres</strong><span class="nh-cat-group-value nh-tnum" id="catalog-genre-count"></span><span>⌄</span></button>' +
            '<div id="catalog-genre-pills" class="catalog-genre-pills-real nh-cat-pills nh-pop-cycle"></div></section>' +
            '<section class="catalog-filter-group-real"><button class="catalog-filter-head-real" type="button"><strong>Sous genres</strong><span>⌄</span></button></section>' +
            '<section class="catalog-filter-group-real"><button class="catalog-filter-head-real" type="button"><strong>Diffuseur</strong><span>⌄</span></button></section>' +
            '<section class="catalog-filter-group-real"><button class="catalog-filter-head-real" type="button"><strong>Récompenses</strong><span>⌄</span></button></section>' +
            '<section class="catalog-filter-group-real"><button class="catalog-filter-head-real" type="button"><strong>Note minimale</strong><span>⌄</span></button></section>' +
            '<section class="catalog-filter-group-real"><button class="catalog-filter-head-real" type="button"><strong>Période</strong><span>⌄</span></button></section>' +
            '<button class="catalog-random-real"><span>↻</span><span><strong>Naka choisit</strong><small>Un titre au hasard dans vos filtres</small></span></button>' +
            '</div></aside>' +
            '<section class="catalog-main-real"><div class="catalog-toolbar-real">' +
            '<p><strong id="catalog-count">13 338</strong> titres</p>' +
            '<select id="catalog-sort" aria-label="Trier"><option value="recent">Trier : Ajout récent</option><option value="episodes">Trier : Dernier épisode ajouté</option><option value="rating">Trier : Mieux notés</option><option value="year">Trier : Sortie récente</option><option value="title">Trier : Titre A à Z</option></select>' +
            '<div class="catalog-view-real"><button class="active" data-catalog-view="list" aria-label="Liste" aria-pressed="true">☰</button><button data-catalog-view="grid" aria-label="Grille" aria-pressed="false">▦</button></div></div>' +
            '<div class="nh-collapse" id="catalog-chips-wrap" aria-hidden="true"><div><div class="nh-actions nh-cat-chips" id="catalog-chips"></div></div></div>' +
            '<input id="catalog-genre" type="hidden" value="">' +
            '<div id="catalog-results" class="catalog-results"><div class="search-empty"><h2>Chargement du catalogue…</h2></div></div>' +
            '<button id="catalog-more" class="catalog-more" hidden>Afficher plus</button></section></div></main></section>';
        bindSharedNavbar();
        bindCatalogFilters();
        document.getElementById("catalog-crumb-home").addEventListener("click", renderDiscover);
        Array.from(app.querySelectorAll(".catalog-filter-head-real")).forEach(function (button) {
            button.addEventListener("click", function () {
                const group = button.closest(".catalog-filter-group-real");
                group.classList.toggle("is-open");
            });
        });
        Array.from(app.querySelectorAll(".catalog-door-real")).forEach(function (door) {
            door.addEventListener("click", function () {
                applyCatalogDoor(door.dataset.door);
                document.getElementById("catalog-results").scrollIntoView({ behavior: "smooth", block: "start" });
            });
        });
        loadGenres();
        loadCatalog(true);
        refreshFocusables(app);
    }

    function renderSearch() {
        app.classList.remove("detail-page");
        app.classList.add("naka-scroll-page");
        route = "search";
        app.innerHTML =
            '<section class="naka-search">' + sharedNavbar("search") +
            '<main class="search-content"><div class="profile-heading search-heading">' +
            '<h1>Recherche</h1><p>Films, séries, acteurs et collections</p></div>' +
            '<div class="search-bar"><input id="search-input" placeholder="Titre, acteur ou collection" aria-label="Recherche">' +
            '<button id="search-submit" class="search-submit"><span aria-hidden="true">⌕</span> Rechercher</button></div>' +
            '<div id="search-results" class="search-results"></div></main>' +
            '</section>';
        bindSharedNavbar();
        document.getElementById("search-submit").addEventListener("click", search);
        document.getElementById("search-input").addEventListener("keydown", function (event) {
            if (event.key === "Enter") search();
        });
        refreshFocusables(app);
    }

    async function search() {
        const input = document.getElementById("search-input");
        const results = document.getElementById("search-results");
        const query = input.value.trim();
        if (!query) {
            results.innerHTML = '<div class="search-empty"><h2>Entre un titre ou un acteur</h2></div>';
            return;
        }
        results.innerHTML = '<div class="search-empty"><h2>Recherche…</h2></div>';
        try {
            const data = await NakaApi.search(query);
            const items = Array.isArray(data)
                ? data
                : (Array.isArray(data.data) ? data.data : (data.items || data.results || []));
            if (!items.length) {
                results.innerHTML = '<div class="search-empty"><h2>Aucun résultat</h2><p>Essayez un autre titre ou nom.</p></div>';
                return;
            }
            results.innerHTML =
                '<div class="search-result-count">' + items.length + ' résultat' + (items.length > 1 ? "s" : "") + '</div>' +
                '<div class="search-grid">' +
                items.slice(0, 20).map(function (item) {
                    const image = posterUrl(item);
                    return '<button class="search-card" data-content-id="' + escapeHtml(item.id || item.tmdbId || "") + '">' +
                        '<span class="search-card-art">' + (image ? '<img src="' + escapeHtml(image) + '" alt="" loading="eager">' : "") + '</span>' +
                        '<strong>' + escapeHtml(itemTitle(item)) + '</strong>' +
                        '<span>' + (item.mediaType === "tv" ? "Série" : "Film") + '</span>' +
                        '</button>';
                }).join("") +
                '</div>';
            Array.from(results.querySelectorAll(".search-card")).forEach(function (card) {
                card.addEventListener("click", function () {
                    if (card.dataset.contentId) openContent(card.dataset.contentId);
                });
            });
            refreshFocusables(results);
        } catch (error) {
            results.innerHTML = '<div class="search-empty"><h2>' + escapeHtml(error.message) + '</h2></div>';
        }
    }

    function sharedNavbar(active) {
        const profile = NakaStorage.get("profile", null);
        const avatar = profile && profile.avatar
            ? '<img src="' + escapeHtml(avatarUrl(profile)) + '" alt="">'
            : "<span>P</span>";
        return '<header class="nh-nav-real"><div class="nh-nav-real-inner">' +
            '<button class="nh-brand-real" data-nav-route="discover"><img src="logo.webp" alt=""><strong>Naka</strong></button>' +
            '<nav class="nh-nav-real-links" aria-label="Principale">' +
            '<button class="nh-nav-real-link' + (active === "discover" ? " active" : "") + '" data-nav-route="discover">Accueil</button>' +
            '<button class="nh-nav-real-link' + (active === "catalog" ? " active" : "") + '" data-nav-route="catalog">Catalogue</button>' +
            '<button class="nh-nav-real-link' + (active === "watchlist" ? " active" : "") + '" data-nav-route="watchlist">Ma liste</button>' +
            '<button class="nh-nav-real-link' + (active === "collections" ? " active" : "") + '" data-nav-route="collections">Collections</button>' +
            '<button class="nh-nav-real-link' + (active === "calendar" ? " active" : "") + '" data-nav-route="calendar">Calendrier</button>' +
            '<button class="nh-nav-real-link' + (active === "search" ? " active" : "") + '" data-nav-route="search">Recherche</button>' +
            '<button class="nh-nav-real-link' + (active === "profiles" ? " active" : "") + '" data-nav-route="profiles">Profils</button>' +
            '</nav><button class="nh-account-real" data-nav-route="profiles" aria-label="Profils">' + avatar + '</button>' +
            '</div></header>';
    }

    function bindSharedNavbar() {
        Array.from(app.querySelectorAll("[data-nav-route]")).forEach(function (button) {
            button.addEventListener("click", function () {
                const target = button.dataset.navRoute;
                if (target === "profiles") loadProfiles();
                else if (target === "search") renderSearch();
                else if (target === "catalog") renderCatalog();
                else if (target === "watchlist") renderWatchlist();
                else renderDiscover();
            });
        });
    }

    function bindNavigation() {
        Array.from(app.querySelectorAll(".nav-button")).forEach(function (button) {
            button.addEventListener("click", function () {
                const target = button.dataset.route;
                if (target === "profiles") loadProfiles();
                else if (target === "search") renderSearch();
                else if (target === "catalog") renderCatalog();
                else renderDiscover();
            });
        });
    }

    NakaRemote.on(function (key) {
        if (key === "BACK") {
     const override = window.__nakaBackOverride;
     if (override && override.element && document.body.contains(override.element)) { override.fn(); return false; }
     window.__nakaBackOverride = null;
            if (route === "player") {
                renderDiscover();
                return false;
            }
            if (route === "detail") {
                renderDiscover();
                return false;
            }
            if (route === "discover" || route === "pairing" || route === "profiles") return false;
            renderDiscover();
            return false;
        }
        if (key === "LEFT" || key === "RIGHT" || key === "UP" || key === "DOWN") {
            moveFocus(key);
            return false;
        }
        return true;
    });

    document.addEventListener("focusin", function (event) {
        const index = focusables.indexOf(event.target);
        if (index >= 0) focusIndex = index;
    });

    const auth = NakaStorage.get("auth", null);
    const profile = NakaStorage.get("profile", null);
    if (auth && auth.accessToken && profile && profile.id) renderDiscover();
    else if (auth && auth.accessToken) loadProfiles();
    else renderPairing();
}());
