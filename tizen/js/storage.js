(function () {
    "use strict";

    const prefix = "naka.tizen.";

    window.NakaStorage = {
        get(key, fallback) {
            try {
                const value = localStorage.getItem(prefix + key);
                return value === null ? fallback : JSON.parse(value);
            } catch (_) {
                return fallback;
            }
        },
        set(key, value) {
            localStorage.setItem(prefix + key, JSON.stringify(value));
        },
        remove(key) {
            localStorage.removeItem(prefix + key);
        }
    };
}());
