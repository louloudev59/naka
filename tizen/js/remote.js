(function () {
    "use strict";

    const handlers = [];

    function registerTizenKeys() {
        if (typeof tizen === "undefined" || !tizen.tvinputdevice) return;
        ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Enter", "Return"].forEach(function (key) {
            try { tizen.tvinputdevice.registerKey(key); } catch (_) {}
        });
    }

    function keyFromEvent(event) {
        if (event.keyIdentifier) return event.keyIdentifier;
        return event.key;
    }

    function normalizeKey(key) {
        const map = {
            "ArrowLeft": "LEFT",
            "ArrowRight": "RIGHT",
            "ArrowUp": "UP",
            "ArrowDown": "DOWN",
            "Enter": "OK",
            "OK": "OK",
            "Return": "BACK",
            "Back": "BACK",
            "XF86Back": "BACK",
            "XF86AudioPlay": "PLAY",
            "MediaPlayPause": "PLAY",
            "MediaFastForward": "FORWARD",
            "MediaRewind": "REWIND"
        };
        return map[key] || key;
    }

    window.addEventListener("keydown", function (event) {
        const key = normalizeKey(keyFromEvent(event));
        if (["LEFT", "RIGHT", "UP", "DOWN", "OK", "BACK", "PLAY", "FORWARD", "REWIND"].indexOf(key) !== -1) {
            event.preventDefault();
            handlers.slice().reverse().forEach(function (handler) {
                if (handler(key, event) === false) return;
            });
        }
    });

    registerTizenKeys();

    window.NakaRemote = {
        on(handler) {
            handlers.push(handler);
            return function () {
                const index = handlers.indexOf(handler);
                if (index >= 0) handlers.splice(index, 1);
            };
        }
    };
}());
