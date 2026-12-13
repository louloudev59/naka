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
                return '<section class="nh-home-row-real' + (sectionIndex % 2 ? " alternate" : "") + '"><div class="nh-home-row-inner-real">' +
                    '<div class="nh-home-head-real"><div><p>' + (sectionIndex ? "À découvrir" : "Sélection") + '</p><h2>' + escapeHtml(section.title || "Sélection") + '</h2></div></div>' +
                    '<div class="nh-rail-real">' +
                    section.items.slice(0, 12).map(function (item) {
                        const image = posterUrl(item);
                        return '<button class="nh-poster-card-real" data-content-id="' + escapeHtml(item.id || item.tmdbId || "") + '">' +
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
            '<div class="nh-fiche-badges-real"><span>Film</span>' + (year ? '<span>' + escapeHtml(year) + '</span>' : "") +
            (runtime ? '<span>· ' + escapeHtml(runtime) + '</span>' : "") + '</div>' +
            '<h1>' + escapeHtml(itemTitle(content)) + '</h1>' +
            (genres ? '<div class="nh-fiche-genres-real">' + escapeHtml(genres) + '</div>' : "") +
            '<p class="nh-fiche-overview-real">' + escapeHtml(content.overview || "") + '</p>' +
            '<div class="nh-fiche-actions-real">' +
            '<button class="nh-fiche-play-real" id="detail-play"><span>▶</span><span><strong>Lecture</strong><small>' + escapeHtml(runtime) + '</small></span></button>' +
            '<button class="nh-fiche-action-real">✓ Ma liste</button>' +
            '<button class="nh-fiche-action-real">✓ Déjà vu</button>' +
            '<button class="nh-fiche-action-real">↓ Hors ligne</button>' +
            '<button class="nh-fiche-action-real">↗ Partager</button>' +
            '</div></header>' +
            '<div class="nh-fiche-body-real">' +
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
        document.getElementById("detail-play").addEventListener("click", function () { playContent(content); });
        Array.from(app.querySelectorAll(".nh-similar-real [data-content-id]")).forEach(function (card) {
            card.addEventListener("click", function () { openContent(card.dataset.contentId); });
        });
        focusIndex = 0;
        refreshFocusables(app);
    }

    async function playContent(content) {
        route = "player";
        app.innerHTML =
            '<section class="player-view"><video id="naka-player" controls autoplay playsinline></video>' +
            '<button class="player-back" id="player-back" aria-label="Retour">← Retour</button>' +
            '<div class="player-message" id="player-message">Chargement de la lecture…</div></section>';
        document.getElementById("player-back").addEventListener("click", function () { renderContent(content); });

        try {
            const source = await NakaApi.streamingSource(content.id);
            const video = document.getElementById("naka-player");
            const message = document.getElementById("player-message");
            const streamUrl = NakaApi.resolveUrl(source.url);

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
                if (subtitle.default) track.default = true;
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
