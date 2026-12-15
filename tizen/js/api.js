(function () {
    "use strict";

    const isLocalDevelopment =
        location.hostname === "localhost" ||
        location.hostname === "127.0.0.1" ||
        location.hostname === "::1";
    const BASE_URL = isLocalDevelopment ? "/api/v1" : "https://naka.cx/api/v1";
    const APP_KEY = "69f19b469f07581b9192aafe21dc73569586acc2d3102abe088c3ed601738fc1";

    class ApiError extends Error {
        constructor(message, status, body) {
            super(message || "Erreur réseau");
            this.status = status || 0;
            this.body = body;
        }
    }

    async function request(path, options) {
        const settings = options || {};
        const headers = Object.assign({
            "Accept": "application/json",
            "Content-Type": "application/json",
            "X-Naka-App": APP_KEY
        }, settings.headers || {});

        const auth = NakaStorage.get("auth", null);
        if (!settings.skipAuth && auth && auth.accessToken) {
            headers.Authorization = "Bearer " + auth.accessToken;
        }
        const profile = NakaStorage.get("profile", null);
        if (!settings.skipProfile && profile && profile.id) {
            headers["X-Profile-Id"] = String(profile.id);
        }
        if (window.console && console.debug) {
            console.debug("[Naka] requête", settings.method || "GET", path, {
                authenticated: !!(auth && auth.accessToken),
                profileId: profile && profile.id ? String(profile.id) : null,
                body: settings.body === undefined ? undefined : settings.body
            });
        }

        const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timeout = setTimeout(function () {
            if (controller) controller.abort();
        }, settings.timeout || 20000);

        let response;
        try {
            response = await fetch(BASE_URL + path, {
                method: settings.method || "GET",
                headers: headers,
                body: settings.body === undefined ? undefined : JSON.stringify(settings.body),
                cache: settings.cache || "default",
                signal: controller ? controller.signal : undefined
            });
        } catch (error) {
            throw new ApiError("Impossible de joindre Naka", 0);
        } finally {
            clearTimeout(timeout);
        }

        let data = null;
        try {
            data = await response.json();
        } catch (_) {
            data = null;
        }

        if (!response.ok) {
            const message =
                data && (
                    data.message ||
                    data.error ||
                    (Array.isArray(data.errors) && data.errors[0] && data.errors[0].message)
                ) ||
                "Requête impossible";
            throw new ApiError(message, response.status, data);
        }
        return data;
    }

    window.NakaApi = {
        request: request,
        resolveUrl(url) {
            if (!url) return "";
            if (/^https?:\/\//.test(url)) return url;
            if (isLocalDevelopment && url.startsWith("/api/")) return url;
            return "https://naka.cx" + (url.startsWith("/") ? "" : "/") + url;
        },
        pairClaim(code) {
            return request("/auth/pair/claim", {
                method: "POST",
                skipAuth: true,
                skipProfile: true,
                body: { code: code.trim().toUpperCase(), device: "tv" }
            });
        },
        me() { return request("/auth/me"); },
        updateMe(body) { return request("/auth/me", { method: "PUT", body: body }); },
        logout() { return request("/auth/logout", { method: "DELETE" }); },
        profiles() { return request("/profiles"); },
        selectProfile(id) { return request("/profiles/" + encodeURIComponent(id) + "/select", { method: "POST" }); },
        unlockProfile(id, pin) {
            return request("/profiles/" + encodeURIComponent(id) + "/unlock", {
                method: "POST",
                body: { pin: pin }
            });
        },
        // Mêmes appels que le site : PATCH /profiles/{id}, POST /profiles/{id}/pin, DELETE /profiles/{id}
        updateProfile(id, body) {
     return request("/profiles/" + encodeURIComponent(id), { method: "PATCH", body: body });
        },
        setProfilePin(id, pin, extra) {
            return request("/profiles/" + encodeURIComponent(id) + "/pin", {
  method: "POST",
  body: Object.assign({ pin: pin }, extra || {})
     });
        },
        removeProfile(id, pin, password) {
     const body = {};
     if (pin) body.pin = pin;
            if (password) body.password = password;
     return request("/profiles/" + encodeURIComponent(id), Object.assign(
  { method: "DELETE" },
         pin || password ? { body: body } : {}
     ));
 },
        discover() { return request("/browse/discover"); },
        continueWatching() { return request("/history?inProgress=1&limit=20"); },
        catalog(params) {
            const query = params ? "?" + new URLSearchParams(params).toString() : "";
            return request("/browse/catalog" + query);
        },
        genres() { return request("/browse/genres"); },
        history() { return request("/history", { skipProfile: false }); },
        show(id) { return request("/browse/" + encodeURIComponent(id)); },
        availableSeasons(id) { return request("/browse/" + encodeURIComponent(id) + "/available-seasons"); },
        season(id, season) {
            return request("/browse/" + encodeURIComponent(id) + "/season/" + encodeURIComponent(season));
        },
        credits(id) { return request("/browse/" + encodeURIComponent(id) + "/credits"); },
        similar(id) { return request("/browse/" + encodeURIComponent(id) + "/similar"); },
        search(query) { return request("/browse/search?q=" + encodeURIComponent(query)); },
        playlist() { return request("/playlist", { cache: "no-store" }); },
        playlists() { return request("/playlists?covers=0", { cache: "no-store" }); },
        playlistById(id, page) { return request("/playlists/" + encodeURIComponent(id) + "?page=" + encodeURIComponent(page || 1), { cache: "no-store" }); },
        // Mêmes appels que le site (naka.cx, index-zwaYYLpu.js → playlists.create / rename / remove)
        createPlaylist(name) { return request("/playlists", { method: "POST", body: { name: name } }); },
        renamePlaylist(id, name) { return request("/playlists/" + encodeURIComponent(id), { method: "PATCH", body: { name: name } }); },
        deletePlaylist(id) { return request("/playlists/" + encodeURIComponent(id), { method: "DELETE" }); },
        addToList(id) { return request("/playlist", { method: "POST", body: { contentId: id } }); },
        removeFromList(id) { return request("/playlist/" + encodeURIComponent(id), { method: "DELETE" }); },
        setWatched(id, watched) { return request("/history/watched", { method: "PUT", body: { contentId: id, watched: !!watched } }); },
        userReactions() { return request("/browse/contents/user-reactions", { cache: "no-store" }); },
        react(id, type) {
            return request("/browse/contents/" + encodeURIComponent(id) + "/react", {
                method: "POST",
                body: { type: type },
                cache: "no-store"
            }).then(function (data) {
                console.info("[Naka] réaction enregistrée", { contentId: id, type: type, response: data });
                return data;
            });
        },
        unreact(id) {
            return request("/browse/contents/" + encodeURIComponent(id) + "/react", {
                method: "DELETE",
                cache: "no-store"
            }).then(function (data) {
                console.info("[Naka] réaction retirée", { contentId: id, response: data });
                return data;
            });
        },
        videos(id, language) { return request("/browse/" + encodeURIComponent(id) + "/videos" + (language ? "?language=" + encodeURIComponent(language) : "")); },
        streamingSource(id, params) {
            const query = params ? "?" + new URLSearchParams(params).toString() : "";
            return request("/streaming/source/" + encodeURIComponent(id) + query);
        }
    };
}());
