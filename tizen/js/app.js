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
                '<section class="profile-picker">' +
                '<header class="profile-topbar"><button class="profile-brand" data-profile-brand><img class="profile-brand-logo" src="logo.webp" alt=""><strong>Naka</strong></button>' +
                '<button class="profile-switch-account">Changer de compte</button></header>' +
                '<div class="profile-picker-content">' +
                '<div class="profile-heading"><h1>Qui regarde ?</h1><p>' + profiles.length + ' profils sur 7</p></div>' +
                '<div class="profile-grid">' +
                profiles.map(function (profile, index) {
                    const avatar = avatarUrl(profile);
                    return '<button class="profile-card" data-profile-index="' + index + '">' +
                        '<span class="profile-card-art">' +
                        (avatar ? '<img class="profile-avatar" src="' + escapeHtml(avatar) + '" alt="">' : '<span class="profile-avatar profile-avatar-placeholder"></span>') +
                        (profile.hasPin && !profile.isDefault ? '<span class="profile-lock" title="Protégé par un code"><span aria-hidden="true"></span></span>' : "") +
                        '</span>' +
                        '<strong class="profile-name">' + escapeHtml(profile.name || "Profil") + '</strong>' +
                        '<span class="profile-caption">' + (profile.isDefault ? "Propriétaire" : "Protégé par un code") + '</span>' +
                        '</button>';
                }).join("") +
                '<button class="profile-card profile-card-add" id="add-profile">' +
                '<span class="profile-card-art"><span class="profile-add-icon" aria-hidden="true">+</span></span>' +
                '<strong class="profile-name">Ajouter</strong><span class="profile-caption">1 place restante</span></button>' +
                "</div></div>" +
                '<button class="manage-profiles"><span aria-hidden="true">⚙</span> Gérer les profils</button>' +
                "</section>";
            Array.from(app.querySelectorAll(".profile-card")).forEach(function (button, index) {
                if (profiles[index]) button.addEventListener("click", function () { selectProfile(profiles[index]); });
            });
            focusIndex = 0;
            refreshFocusables(app);
        } catch (error) {
            renderPairing(error.message);
        }
    }

    async function selectProfile(profile) {
        try {
            await NakaApi.selectProfile(profile.id);
            NakaStorage.set("profile", profile);
            renderDiscover();
        } catch (error) {
            const pin = window.prompt ? window.prompt("Code PIN du profil") : null;
            if (!pin) return;
            try {
                await NakaApi.unlockProfile(profile.id, pin);
                NakaStorage.set("profile", profile);
                renderDiscover();
            } catch (unlockError) {
                alert(unlockError.message);
            }
        }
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
                else renderDiscover();
            });
        });
        const profile = document.getElementById("home-profile");
        if (profile) profile.addEventListener("click", loadProfiles);
    }

    async function openContent(id) {
        try {
            const content = await NakaApi.show(id);
            let credits = null;
            let similar = null;
            try { credits = await NakaApi.credits(id); } catch (_) {}
            try { similar = await NakaApi.similar(id); } catch (_) {}
            renderContent(content, credits, similar);
        } catch (error) {
            alert(error.message);
        }
    }

    function renderContent(content, credits, similar) {
        route = "detail";
        app.classList.remove("detail-page");
        app.classList.add("naka-scroll-page");
        const backdrop = content.backdropPath
            ? ("https://image.tmdb.org/t/p/original" + content.backdropPath)
            : posterUrl(content);
        const year = content.releaseDate ? content.releaseDate.slice(0, 4) : "";
        const runtime = content.runtime ? (content.runtime >= 60 ? Math.floor(content.runtime / 60) + "h" + (content.runtime % 60 ? String(content.runtime % 60).padStart(2, "0") : "") : content.runtime + " min") : "";
        const genres = content.genres ? content.genres.map(function (genre) { return genre.name; }).join(" · ") : "";
        const creditItems = credits
            ? (Array.isArray(credits) ? credits : (credits.cast || credits.items || []))
            : [];
        const similarItems = similar
            ? (Array.isArray(similar) ? similar : (similar.items || similar.results || similar.data || []))
            : [];
        const facts = [
            ["Sortie", year],
            ["Durée", runtime],
            ["Audio", content.audioLanguages ? content.audioLanguages.join(", ") : ""],
            ["Sous-titres", content.subtitleLanguages ? content.subtitleLanguages.join(", ") : ""],
            ["Lieu de l'action", content.about && content.about.locations ? content.about.locations.join(", ") : ""],
            ["Récompenses", content.about && content.about.awardDetails ? content.about.awardDetails.join(", ") : ""]
        ].filter(function (fact) { return fact[1]; });
        if (content.mediaType === "tv" && content.numberOfSeasons) {
            facts.unshift(["Saisons", String(content.numberOfSeasons)]);
            facts.unshift(["Épisodes", String(content.numberOfEpisodes || "")]);
        }

        app.innerHTML =
            '<section class="nh-fiche-real" style="--detail-backdrop:url(' + escapeHtml(backdrop) + ')">' +
            '<header class="nh-nav-real"><div class="nh-nav-real-inner">' +
            '<button class="nh-brand-real" id="detail-back"><img src="logo.webp" alt=""><strong>Naka</strong></button>' +
            '<nav class="nh-nav-real-links" aria-label="Principale">' +
            '<button class="nh-nav-real-link active" id="detail-home">Accueil</button>' +
            '<button class="nh-nav-real-link" id="detail-catalog">Catalogue</button>' +
            '<button class="nh-nav-real-link" id="detail-collections">Collections</button>' +
            '<button class="nh-nav-real-link" id="detail-calendar">Calendrier</button>' +
            '<button class="nh-nav-real-link" id="detail-search">Recherche</button>' +
            '<button class="nh-nav-real-link" id="detail-profiles">Profils</button>' +
            '</nav><button class="nh-account-real" id="detail-account" aria-label="Profils"><span>P</span></button>' +
            '</div></header>' +
            '<nav class="nh-crumbs-real"><button id="detail-crumb-home">Accueil</button><span>›</span><span>' +
            (content.mediaType === "tv" ? "Séries" : "Films") + '</span><span>›</span><strong>' + escapeHtml(itemTitle(content)) + '</strong></nav>' +
            '<div class="nh-fiche-bg-real"></div>' +
            '<header class="nh-fiche-hero-real">' +
            '<div class="nh-fiche-badges-real"><span>' + (content.mediaType === "tv" ? "Série" : "Film") + '</span>' +
            (content.voteAverage ? '<span class="nh-fiche-vote-real">★ ' + escapeHtml(content.voteAverage) + '</span>' : "") +
            (year ? '<span>' + escapeHtml(year) + '</span>' : "") +
            (runtime ? '<span>· ' + escapeHtml(runtime) + '</span>' : "") +
            (content.mediaType === "tv" && content.numberOfEpisodes
                ? '<span>· ' + escapeHtml(content.numberOfEpisodes) + ' épisodes</span><span>· ' +
                  escapeHtml(content.numberOfSeasons) + ' saisons</span>'
                : "") + '</div>' +
            '<h1>' + escapeHtml(itemTitle(content)) + '</h1>' +
            (genres ? '<div class="nh-fiche-genres-real">' + escapeHtml(genres) + '</div>' : "") +
            '<p class="nh-fiche-overview-real">' + escapeHtml(content.overview || "") + '</p>' +
            '<div class="nh-fiche-actions-real">' +
            '<button class="nh-fiche-play-real" id="detail-play"><span>▶</span><span><strong>Lecture</strong><small>' +
            (content.mediaType === "tv" ? "Commencer au premier épisode" : escapeHtml(runtime)) + '</small></span></button>' +
            '<button class="nh-fiche-action-real">✓ Ma liste</button>' +
            '<button class="nh-fiche-action-real">✓ Déjà vu</button>' +
            '<button class="nh-fiche-action-real">↓ Hors ligne</button>' +
            '<button class="nh-fiche-action-real">↗ Partager</button>' +
            '</div></header>' +
            '<div class="nh-fiche-body-real">' +
            (content.mediaType === "tv"
                ? '<section class="nh-detail-section-real nh-tv-episodes-real" id="tv-episodes"><div class="nh-tv-sechead-real">' +
                  '<h2>Épisodes</h2><div class="nh-tv-season-actions-real"><div id="tv-season-tabs" class="nh-tv-season-tabs-real"></div>' +
                  '<button class="nh-tv-antispol-real" type="button" id="tv-antispol">◉ Anti-spoil</button></div></div>' +
                  '<ol id="tv-episode-list" class="nh-tv-episode-list-real"><li class="nh-tv-loading-real">Chargement des épisodes…</li></ol></section>'
                : "") +
            (creditItems.length ? '<section class="nh-detail-section-real"><h2>Au générique</h2><div class="nh-cast-real">' +
            creditItems.slice(0, 12).map(function (person) {
                const name = person.name || person.originalName || "Interprète";
                const role = person.character || person.job || "";
                const image = person.profilePath || person.profile_path;
                return '<button class="nh-cast-card-real"><span>' +
                    (image ? '<img src="https://image.tmdb.org/t/p/w185' + escapeHtml(image) + '" alt="">' : escapeHtml((name || "?").slice(0, 1))) +
                    '</span><strong>' + escapeHtml(name) + '</strong>' + (role ? '<small>' + escapeHtml(role) + '</small>' : "") + '</button>';
            }).join("") + '</div></section>' : "") +
            (similarItems.length ? '<section class="nh-detail-section-real"><h2>Dans le même esprit</h2><div class="nh-similar-real">' +
            similarItems.slice(0, 12).map(function (item) {
                const image = posterUrl(item);
                return '<button class="nh-poster-card-real" data-content-id="' + escapeHtml(item.id || item.tmdbId || "") + '">' +
                    '<span class="nh-poster-real">' + (image ? '<img src="' + escapeHtml(image) + '" alt="" loading="eager">' : "") + '</span>' +
                    '<strong>' + escapeHtml(itemTitle(item)) + '</strong><span>' + (item.mediaType === "tv" ? "Série" : "Film") + '</span></button>';
            }).join("") + '</div></section>' : "") +
            '<section class="nh-fiche-about-real"><h2>À propos</h2><dl>' +
            facts.map(function (fact) { return '<div><dt>' + escapeHtml(fact[0]) + '</dt><dd>' + escapeHtml(fact[1]) + '</dd></div>'; }).join("") +
            '<div><dt>Source</dt><dd>TMDB</dd></div></dl></section>' +
            '</div></section>';

        if (content.mediaType === "tv") {
            loadTvEpisodes(content);
        }

        const detailProfile = NakaStorage.get("profile", null);
        const detailAccount = document.getElementById("detail-account");
        if (detailProfile && detailProfile.avatar && detailAccount) {
            detailAccount.innerHTML = '<img src="' + escapeHtml(avatarUrl(detailProfile)) + '" alt="">';
        }
        document.getElementById("detail-back").addEventListener("click", renderDiscover);
        document.getElementById("detail-home").addEventListener("click", renderDiscover);
        document.getElementById("detail-catalog").addEventListener("click", renderCatalog);
        document.getElementById("detail-collections").addEventListener("click", renderDiscover);
        document.getElementById("detail-calendar").addEventListener("click", renderDiscover);
        document.getElementById("detail-search").addEventListener("click", renderSearch);
        document.getElementById("detail-profiles").addEventListener("click", loadProfiles);
        document.getElementById("detail-account").addEventListener("click", loadProfiles);
        document.getElementById("detail-crumb-home").addEventListener("click", renderDiscover);
        document.getElementById("detail-play").addEventListener("click", function () {
            if (content.mediaType === "tv") {
                playContent(content, null, null);
            } else {
                playContent(content);
            }
        });
        Array.from(app.querySelectorAll(".nh-similar-real [data-content-id]")).forEach(function (card) {
            card.addEventListener("click", function () { openContent(card.dataset.contentId); });
        });
        focusIndex = 0;
        refreshFocusables(app);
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
        document.getElementById("player-audio-setting").addEventListener("click", function () {
            const source = window.__NakaSource || {};
            const tracks = source.audioTracks && source.audioTracks.length
                ? source.audioTracks
                : (content.audioLanguages || []).map(function (lang) {
                    return { lang: lang, label: lang === "fr" ? "Français" : (lang === "en" ? "English" : lang), default: lang === "fr" };
                });
            openSimpleSettingsList("Piste audio", tracks.map(function (track, index) {
                return {
                    label: track.label || track.lang || "Audio",
                    active: !!track.default,
                    select: function () {
                        document.getElementById("player-audio-value").textContent = track.label || track.lang || "Audio";
                        const hls = window.NakaHls;
                        if (hls && hls.audioTracks && hls.audioTracks.length && hls.audioTrack !== index) {
                            hls.audioTrack = index;
                        }
                    }
                };
            }));
        });
        document.getElementById("player-subtitle-setting").addEventListener("click", function () {
            const source = window.__NakaSource || {};
            const items = [{ label: "Désactivés", active: false, select: function () {
                Array.from(document.querySelectorAll("#naka-player track")).forEach(function (track) { track.track.mode = "disabled"; });
                document.getElementById("player-subtitle-value").textContent = "Désactivés";
            } }];
            (source.subtitles || []).forEach(function (subtitle, subtitleIndex) {
                items.push({
                    label: subtitle.label || subtitle.lang || "Sous-titres",
                    active: !!subtitle.default && !subtitle.forced,
                    select: function () {
                        const tracks = document.querySelectorAll("#naka-player track");
                        Array.from(tracks).forEach(function (track, index) {
                            track.track.mode = index === subtitleIndex ? "showing" : "disabled";
                        });
                        document.getElementById("player-subtitle-value").textContent = subtitle.label || subtitle.lang || "Sous-titres";
                    }
                });
            });
            openSimpleSettingsList("Sous-titres", items);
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
                        return '<button type="button" class="nk-player-settings-option' + (item.active ? " active" : "") + '" data-setting-index="' + index + '">' +
                            '<span>' + escapeHtml(item.label) + '</span>' +
                            (item.active ? '<span aria-hidden="true">✓</span>' : "") +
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
            const audioItems = audioTracks.map(function (track) {
                const label = typeof track === "string" ? track : (track.label || track.lang || "Audio");
                return {
                    label: label,
                    active: typeof track === "object" ? !!track.default : label === "fr",
                    select: function () {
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

            const subtitleItems = [
                {
                    label: "Désactivés",
                    active: true,
                    select: function () {
                        for (let index = 0; index < video.textTracks.length; index += 1) video.textTracks[index].mode = "disabled";
                        document.getElementById("player-subtitle-value").textContent = "Désactivés";
                        settingsList.hidden = true;
                        settingsMain.hidden = false;
                    }
                }
            ].concat((source.subtitles || []).map(function (subtitle, subtitleIndex) {
                return {
                    label: subtitle.label || subtitle.lang || "Sous-titres",
                    active: !!subtitle.default,
                    select: function () {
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

    async function loadGenres() {
        try {
            const data = await NakaApi.genres();
            const pills = document.getElementById("catalog-genre-pills");
            if (!pills) return;
            (data.genres || []).forEach(function (genre) {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "nh-cat-pill";
                button.dataset.genre = genre.id;
                button.innerHTML = escapeHtml(genre.name) + '<span class="nh-cat-pill-count">' + genre.count + '</span>';
                pills.appendChild(button);
            });
            Array.from(pills.querySelectorAll(".nh-cat-pill")).forEach(function (button) {
                button.addEventListener("click", function () {
                    button.classList.toggle("active");
                    button.setAttribute("aria-pressed", button.classList.contains("active") ? "true" : "false");
                    const active = Array.from(pills.querySelectorAll(".active")).map(function (item) { return item.dataset.genre; });
                    document.getElementById("catalog-genre").value = active.join(",");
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

        const params = { page: catalogPage };
        if (catalogType) params.type = catalogType;
        const genre = document.getElementById("catalog-genre");
        if (genre && genre.value) params.genres = genre.value;
        const sort = document.getElementById("catalog-sort");
        if (sort && sort.value) params.sort = sort.value;

        try {
            const data = await NakaApi.catalog(params);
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
            if (count && catalogMeta) count.textContent = catalogMeta.total.toLocaleString("fr-FR");
            if (catalogView === "grid") {
                const grid = results.querySelector(".catalog-grid");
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
                const list = results.querySelector(".nh-cat-results");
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
                    const data = await NakaApi.search(event.target.value.trim());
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

    function renderCatalog() {
        app.classList.remove("detail-page");
        app.classList.add("naka-scroll-page");
        route = "catalog";
        app.innerHTML =
            '<section class="naka-catalog">' + sharedNavbar("catalog") +
            '<main class="catalog-page-real"><nav class="nh-crumbs-real"><button id="catalog-crumb-home">Accueil</button><span>›</span><strong>Catalogue</strong></nav>' +
            '<section class="catalog-doors-real"><div class="catalog-section-head-real"><div><h1>Catalogue</h1><p>13 338 titres. Partez d’une envie ou affinez avec les filtres.</p></div></div>' +
            '<div class="catalog-door-rail-real">' +
            '<button class="catalog-door-real" data-door-type="horror"><strong>Frissons</strong><span>Horreur et thrillers</span></button>' +
            '<button class="catalog-door-real" data-door-genre="35"><strong>Pour rire</strong><span>Comédies et séries légères</span></button>' +
            '<button class="catalog-door-real" data-door-sort="rated"><strong>Les mieux notés</strong><span>Note 8,5 et plus</span></button>' +
            '<button class="catalog-door-real" data-door-type="tv"><strong>Séries à suivre</strong><span>Un épisode par soir</span></button>' +
            '<button class="catalog-door-real" data-door-period="before1990"><strong>Les classiques</strong><span>Avant 1990</span></button>' +
            '<button class="catalog-door-real" data-door-genre="16"><strong>Animation</strong><span>Pour tous les âges</span></button>' +
            '</div></section>' +
            '<div class="catalog-split-real"><aside class="catalog-aside-real"><div class="catalog-aside-head-real">' +
            '<label class="catalog-search-real"><span aria-hidden="true">⌕</span><input id="catalog-search" type="search" placeholder="Titre, acteur…" aria-label="Rechercher dans le catalogue"></label>' +
            '<div class="catalog-type-real"><button class="nh-cat-type active" data-type="" aria-pressed="true">Tout</button><button class="nh-cat-type" data-type="movie" aria-pressed="false">Films</button><button class="nh-cat-type" data-type="tv" aria-pressed="false">Séries</button></div></div>' +
            '<div class="catalog-aside-body-real">' +
            '<section class="catalog-filter-group-real is-open"><button class="catalog-filter-head-real" type="button"><strong>Genres</strong><span>⌄</span></button>' +
            '<div id="catalog-genre-pills" class="catalog-genre-pills-real"></div></section>' +
            '<section class="catalog-filter-group-real"><button class="catalog-filter-head-real" type="button"><strong>Sous genres</strong><span>⌄</span></button></section>' +
            '<section class="catalog-filter-group-real"><button class="catalog-filter-head-real" type="button"><strong>Diffuseur</strong><span>⌄</span></button></section>' +
            '<section class="catalog-filter-group-real"><button class="catalog-filter-head-real" type="button"><strong>Récompenses</strong><span>⌄</span></button></section>' +
            '<section class="catalog-filter-group-real"><button class="catalog-filter-head-real" type="button"><strong>Note minimale</strong><span>⌄</span></button></section>' +
            '<section class="catalog-filter-group-real"><button class="catalog-filter-head-real" type="button"><strong>Période</strong><span>⌄</span></button></section>' +
            '<button class="catalog-random-real"><span>↻</span><span><strong>Naka choisit</strong><small>Un titre au hasard dans vos filtres</small></span></button>' +
            '</div></aside>' +
            '<section class="catalog-main-real"><div class="catalog-toolbar-real">' +
            '<p><strong id="catalog-count">13 338</strong> titres</p>' +
            '<select id="catalog-sort" aria-label="Trier"><option value="">Trier : Ajout récent</option><option value="popular">Les plus populaires</option><option value="rated">Les mieux notés</option></select>' +
            '<div class="catalog-view-real"><button class="active" data-catalog-view="list" aria-label="Liste" aria-pressed="true">☰</button><button data-catalog-view="grid" aria-label="Grille" aria-pressed="false">▦</button></div></div>' +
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
                if (door.dataset.doorGenre) {
                    document.getElementById("catalog-genre").value = door.dataset.doorGenre;
                }
                if (door.dataset.doorType) catalogType = door.dataset.doorType;
                if (door.dataset.doorSort) document.getElementById("catalog-sort").value = door.dataset.doorSort;
                loadCatalog(true);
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
