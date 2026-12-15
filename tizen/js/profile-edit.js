(function () {
    "use strict";

    function escapeHtml(value) {
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    }

    function avatarUrl(profile) {
        const value = profile.avatarUrl || profile.avatar || profile.avatarPath;
        if (!value) return "";
        const url = String(value);
        if (/^https?:\/\//.test(url)) return url;
        return "https://naka.cx" + (url.startsWith("/") ? "" : "/") + url;
    }

    function icon(name, size) {
        const icons = {
            x: '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
            pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path><path d="m15 5 4 4"></path>',
            key: '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>',
            search: '<circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path>',
            shuffle: '<path d="m18 14 4 4-4 4"></path><path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7L14 7.7C14.8 6.6 16 6 17.3 6H22"></path><path d="m18 2 4 4-4 4"></path><path d="M2 6h1.9c1.2 0 2.4.5 3.2 1.5l1 1.2"></path>',
            check: '<path d="m20 6-11 11-5-5"></path>',
            trash: '<path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="M19 6l-1 14H6L5 6"></path>'
        };
        return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[name] || "") + "</svg>";
    }

    function removeOverlays() {
        Array.from(document.querySelectorAll(".nh-pe")).forEach(function (node) { node.remove(); });
    }

    function openAvatarPicker(initialUrl, onConfirm) {
        const catalog = window.NakaAvatarCatalog || [];
        const backdrop = document.createElement("div");
        backdrop.className = "nh-pe";
        backdrop.innerHTML =
            '<div class="nh-modal nh-avatars" role="dialog" aria-modal="true" aria-labelledby="avatar-picker-title">' +
            '<div class="nh-avatars-head"><div><h2 id="avatar-picker-title" class="nh-h3">Choisissez votre avatar</h2><p class="nh-meta">Une icône parmi plus de 2 000 personnages.</p></div>' +
            '<button type="button" class="nh-ico nh-36 nh-ico-muted" data-avatar-close aria-label="Fermer">' + icon("x", 16) + "</button></div>" +
            '<div class="nh-avatars-tools"><label class="nh-avatars-search">' + icon("search", 15) +
            '<input type="search" class="nh-input nh-40" placeholder="Un personnage, une série…" aria-label="Rechercher un avatar"><button type="button" class="nh-ico nh-32 nh-ico-muted nh-avatars-clear" data-avatar-clear aria-label="Effacer" style="display:none">' + icon("x", 14) + "</button></label>" +
            '<button type="button" class="nh-btn nh-btn-secondary nh-40" data-avatar-random>' + icon("shuffle", 13) + ' <span class="nh-avatars-random-label">Au hasard</span></button></div>' +
            '<div class="nh-avatars-scroll" data-avatar-scroll></div>' +
            '<div class="nh-avatars-foot"><span class="nh-meta nh-tnum" data-avatar-count></span><div class="nh-actions"><button type="button" class="nh-btn nh-btn-secondary nh-44" data-avatar-cancel>Annuler</button><button type="button" class="nh-btn nh-btn-primary nh-44" data-avatar-confirm disabled>' + icon("check", 14) + " Valider</button></div></div></div>";
        document.body.appendChild(backdrop);

        let selected = initialUrl || null;
        const scroll = backdrop.querySelector("[data-avatar-scroll]");
        const search = backdrop.querySelector("input");
        const clear = backdrop.querySelector("[data-avatar-clear]");
        const confirm = backdrop.querySelector("[data-avatar-confirm]");
        const count = backdrop.querySelector("[data-avatar-count]");
        const all = catalog.flatMap(function (category) { return category.icons.map(function (item) { return { category: category.category, name: item.name, file: item.file }; }); });
        confirm.disabled = !selected;

        function close() { backdrop.remove(); }
        function paint(filter) {
            const query = (filter || "").trim().toLocaleLowerCase("fr");
            let shown = 0;
            const groups = catalog.map(function (category) {
                const icons = category.icons.filter(function (item) {
                    return !query || (item.name + " " + category.category).toLocaleLowerCase("fr").includes(query);
                });
                shown += icons.length;
                return icons.length ? '<div class="nh-avatars-cat"><div class="nh-avatars-cat-head"><span class="nh-eyebrow nh-ellipsis" style="font-size:12px">' + escapeHtml(category.category) + '</span><span class="nh-meta nh-tnum">' + icons.length + "</span></div>" +
                    '<div class="nh-avatars-row">' + icons.map(function (item) {
                        const url = "https://naka.cx" + item.file;
                        const on = selected === item.file || selected === url;
                        return '<button type="button" class="nh-avatars-item' + (on ? " is-on" : "") + '" data-avatar-file="' + escapeHtml(item.file) + '" title="' + escapeHtml(item.name) + '" aria-pressed="' + (on ? "true" : "false") + '"><img src="' + escapeHtml(url) + '" alt="' + escapeHtml(item.name) + '" loading="lazy" width="96" height="96">' + (on ? '<span class="nh-avatars-check">' + icon("check", 11) + "</span>" : "") + "</button>";
                    }).join("") + "</div></div>" : "";
            }).join("");
            scroll.innerHTML = groups || '<p class="nh-meta nh-avatars-empty">Aucune icône pour « ' + escapeHtml(filter) + " ».</p>";
            count.textContent = query ? shown + " résultat" + (shown > 1 ? "s" : "") : all.length + " icônes";
            clear.style.display = query ? "inline-flex" : "none";
        }

        paint("");
        search.addEventListener("input", function () { paint(search.value); });
        clear.addEventListener("click", function () { search.value = ""; paint(""); search.focus(); });
        backdrop.querySelector("[data-avatar-close]").addEventListener("click", close);
        backdrop.querySelector("[data-avatar-cancel]").addEventListener("click", close);
        backdrop.querySelector("[data-avatar-random]").addEventListener("click", function () {
            if (!all.length) return;
            selected = all[Math.floor(Math.random() * all.length)].file;
            confirm.disabled = false;
            paint(search.value);
            const chosen = backdrop.querySelector('.nh-avatars-item.is-on');
            if (chosen) chosen.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" });
        });
        scroll.addEventListener("click", function (event) {
            const button = event.target.closest("[data-avatar-file]");
            if (!button) return;
            selected = button.dataset.avatarFile;
            confirm.disabled = false;
            paint(search.value);
        });
        confirm.addEventListener("click", function () {
            if (!selected) return;
            onConfirm(selected);
            close();
        });
        backdrop.addEventListener("click", function (event) { if (event.target === backdrop) close(); });
        search.focus();
    }

    function pinField(value, placeholder, onInput, error) {
        return '<label class="nh-field"><input autocomplete="off" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="' + escapeHtml(placeholder) +
            '" value="' + escapeHtml(value) + '" class="nh-input nh-44 nh-profile-pin' + (error ? " is-error" : "") + '" data-pin-input></label>';
    }

    function openEdit(profile, onRefresh) {
        removeOverlays();
        const backdrop = document.createElement("div");
        backdrop.className = "nh-pe";
        let name = profile.name || "";
        let avatar = profile.avatar || profile.avatarUrl || profile.avatarPath || "";
        let pinMode = "idle";
        let currentPin = "";
        let newPin = "";
        let busy = false;

        backdrop.innerHTML =
            '<div class="nh-modal nh-md nh-takeover" role="dialog" aria-modal="true" aria-labelledby="edit-profile-title">' +
            '<button type="button" class="nh-ico nh-36 nh-ico-muted nh-takeover-close" data-close aria-label="Fermer">' + icon("x", 16) + "</button>" +
            '<form class="nh-stack nh-stack-16" data-profile-form><h2 id="edit-profile-title" class="nh-h3">Modifier le profil</h2>' +
            '<div style="display:flex;justify-content:center"><button type="button" aria-label="Changer l\'avatar du profil" class="nh-settings-avatar nh-profile-pick" data-avatar-button>' +
            (avatar ? '<img alt="" src="' + escapeHtml(avatarUrl(profile)) + '">' : "") + '<span class="nh-settings-avatar-edit">' + icon("pencil", 12) + "</span></button></div>" +
            '<label class="nh-field"><span>Nom du profil</span><input maxlength="30" class="nh-input nh-44" value="' + escapeHtml(name) + '" data-profile-name autocomplete="off" data-1p-ignore=""></label>' +
            '<div class="nh-actions is-end"><button type="submit" class="nh-btn nh-btn-primary nh-44" data-save disabled> Enregistrer</button></div></form>' +
            '<div class="nh-profile-pin-block" data-pin-block></div></div>';
        document.body.appendChild(backdrop);

        const nameInput = backdrop.querySelector("[data-profile-name]");
        const save = backdrop.querySelector("[data-save]");
        const avatarButton = backdrop.querySelector("[data-avatar-button]");
        const pinBlock = backdrop.querySelector("[data-pin-block]");

        function close() { backdrop.remove(); }
        function paintSave() {
            const changed = nameInput.value.trim() !== (profile.name || "") ||
                avatar !== (profile.avatar || profile.avatarUrl || profile.avatarPath || "");
            save.disabled = !nameInput.value.trim() || busy || !changed;
        }
        function paintAvatar() {
            const img = avatarButton.querySelector("img");
            const url = avatar ? (avatarUrl({ avatar: avatar }) || avatar) : "";
            if (url && (!img || img.getAttribute("src") !== url)) {
                if (img) img.setAttribute("src", url);
                else avatarButton.insertAdjacentHTML("afterbegin", '<img alt="" src="' + escapeHtml(url) + '">');
            } else if (!url && img) {
                img.remove();
            }
        }
        function paintPin() {
            let html = '<div class="nh-settings-cardhead" style="margin-bottom:8px"><h3 class="nh-h4" style="display:inline-flex;align-items:center;gap:8px">' +
                icon("key", 15) + " Code PIN</h3>";
            if (profile.hasPin && pinMode === "idle") html += '<span class="nh-badge nh-badge-soft">Activé</span>';
            html += "</div>";
            if (pinMode === "idle") {
                html += '<p class="nh-meta" style="margin-bottom:12px">' + (profile.hasPin ? "Ce profil est protégé par un code PIN." : "Ce profil n'a pas de code PIN.") + "</p>";
                html += '<div class="nh-actions">';
                html += profile.hasPin
                    ? '<button type="button" class="nh-btn nh-btn-secondary nh-40" data-pin-change>Modifier</button><button type="button" class="nh-btn nh-btn-danger nh-40" data-pin-remove>Supprimer</button>'
                    : '<button type="button" class="nh-btn nh-btn-secondary nh-40" data-pin-add>Ajouter un code PIN</button>';
                html += "</div>";
            } else {
                html += '<div class="nh-stack nh-stack-16" style="gap:10px">';
                if (pinMode === "change" || pinMode === "remove") {
                    html += pinField(currentPin, "PIN actuel", null, false);
                }
                if (pinMode === "add" || pinMode === "change") {
                    html += pinField(newPin, "Nouveau PIN", null, false);
                }
                html += '<p class="nh-field-error" data-pin-error></p><div class="nh-actions is-end">' +
                    '<button type="button" class="nh-btn nh-btn-secondary nh-40" data-pin-cancel>Annuler</button>' +
                    '<button type="button" class="nh-btn nh-40 ' + (pinMode === "remove" ? "nh-btn-danger is-solid" : "nh-btn-primary") + '" data-pin-confirm disabled>Confirmer</button></div></div>';
            }
            pinBlock.innerHTML = html;
            if (!profile.isDefault) {
                pinBlock.insertAdjacentHTML("beforeend", '<p class="nh-meta" style="margin-top:16px;text-align:center"><button type="button" class="nh-link-muted" data-profile-delete>Supprimer ce profil</button></p>');
                pinBlock.querySelector("[data-profile-delete]").addEventListener("click", function () {
                    openDelete(profile, onRefresh);
                });
            }

            pinBlock.querySelectorAll("[data-pin-input]").forEach(function (input) {
                input.addEventListener("input", function () {
                    input.value = input.value.replace(/\D/g, "").slice(0, 4);
                    if (input.placeholder === "PIN actuel") currentPin = input.value;
                    if (input.placeholder === "Nouveau PIN") newPin = input.value;
                    updatePinConfirm();
                });
            });
            const change = pinBlock.querySelector("[data-pin-change]");
            const remove = pinBlock.querySelector("[data-pin-remove]");
            const add = pinBlock.querySelector("[data-pin-add]");
            if (change) change.addEventListener("click", function () { pinMode = "change"; currentPin = ""; newPin = ""; paintPin(); });
            if (remove) remove.addEventListener("click", function () { pinMode = "remove"; currentPin = ""; newPin = ""; paintPin(); });
            if (add) add.addEventListener("click", function () { pinMode = "add"; currentPin = ""; newPin = ""; paintPin(); });
            const cancel = pinBlock.querySelector("[data-pin-cancel]");
            if (cancel) cancel.addEventListener("click", function () { pinMode = "idle"; paintPin(); });
            const confirm = pinBlock.querySelector("[data-pin-confirm]");
            if (confirm) confirm.addEventListener("click", submitPin);
            updatePinConfirm();
        }
        function updatePinConfirm() {
            const confirm = pinBlock.querySelector("[data-pin-confirm]");
            if (!confirm) return;
            const valid = pinMode === "add"
                ? /^\d{4}$/.test(newPin)
                : pinMode === "change"
                    ? /^\d{4}$/.test(currentPin) && /^\d{4}$/.test(newPin)
                    : pinMode === "remove" ? /^\d{4}$/.test(currentPin) : false;
            confirm.disabled = !valid || busy;
        }
        async function submitPin() {
            if (busy) return;
            busy = true;
            updatePinConfirm();
            const error = pinBlock.querySelector("[data-pin-error]");
            try {
                if (pinMode === "add") await NakaApi.setProfilePin(profile.id, newPin);
                if (pinMode === "change") await NakaApi.setProfilePin(profile.id, newPin, { currentPin: currentPin });
                if (pinMode === "remove") await NakaApi.setProfilePin(profile.id, null, { currentPin: currentPin });
                profile.hasPin = pinMode !== "remove";
                pinMode = "idle";
                busy = false;
                paintPin();
                if (onRefresh) onRefresh();
            } catch (err) {
                busy = false;
                if (error) error.textContent = err && err.message ? err.message : "Opération impossible.";
                updatePinConfirm();
            }
        }

        backdrop.querySelector("[data-close]").addEventListener("click", close);
        backdrop.addEventListener("click", function (event) { if (event.target === backdrop) close(); });
        nameInput.addEventListener("input", paintSave);
        avatarButton.addEventListener("click", function () {
            openAvatarPicker(avatar, function (selected) {
                avatar = selected;
                paintAvatar();
                paintSave();
            });
        });
        backdrop.querySelector("[data-profile-form]").addEventListener("submit", async function (event) {
            event.preventDefault();
            if (busy || save.disabled) return;
            busy = true;
            save.disabled = true;
            try {
                await NakaApi.updateProfile(profile.id, { name: nameInput.value.trim(), avatar: avatar });
                close();
                if (onRefresh) onRefresh();
            } catch (err) {
                busy = false;
                save.disabled = false;
                let notice = backdrop.querySelector("[data-save-error]");
                if (!notice) {
                    notice = document.createElement("p");
                    notice.className = "nh-notice is-danger";
                    notice.dataset.saveError = "";
                    backdrop.querySelector("[data-profile-form]").appendChild(notice);
                }
                notice.textContent = err && err.message ? err.message : "Modification impossible.";
            }
        });
        paintSave();
        paintPin();
    }

    function openDelete(profile, onRefresh) {
        removeOverlays();
        const backdrop = document.createElement("div");
        backdrop.className = "nh-pe";
        let pin = "";
        let busy = false;
        backdrop.innerHTML =
            '<div class="nh-modal nh-md nh-takeover is-center" role="dialog" aria-modal="true" aria-labelledby="delete-profile-title">' +
            '<button type="button" class="nh-ico nh-36 nh-ico-muted nh-takeover-close" data-delete-close aria-label="Fermer">' + icon("x", 16) + "</button>" +
            '<form class="nh-stack nh-stack-16" style="align-items:center;width:100%"><span class="nh-tile-ico nh-tile-56 is-danger">' + icon("trash", 24) +
            '</span><h2 id="delete-profile-title" class="nh-h3">Supprimer ce profil ?</h2><p class="nh-body is-muted">Le profil <strong>' + escapeHtml(profile.name) +
            "</strong> et toutes ses données seront supprimés définitivement.</p>" +
            (profile.hasPin ? '<label class="nh-field" style="width:100%"><span>Code PIN du profil</span><input autocomplete="off" inputmode="numeric" maxlength="4" placeholder="4 chiffres" class="nh-input nh-44 nh-profile-pin" data-delete-pin></label>' : "") +
            '<p class="nh-field-error" data-delete-error></p><div class="nh-actions" style="width:100%">' +
            '<button type="button" class="nh-btn nh-btn-secondary nh-44" style="flex:1" data-delete-cancel>Annuler</button>' +
            '<button type="submit" class="nh-btn nh-btn-danger is-solid nh-44" style="flex:1" data-delete-confirm ' + (profile.hasPin ? "disabled" : "") + ">" + icon("trash", 15) + " Supprimer</button></div></form></div>";
        document.body.appendChild(backdrop);
        const close = function () { backdrop.remove(); };
        backdrop.querySelector("[data-delete-close]").addEventListener("click", close);
        backdrop.querySelector("[data-delete-cancel]").addEventListener("click", close);
        const pinInput = backdrop.querySelector("[data-delete-pin]");
        const confirm = backdrop.querySelector("[data-delete-confirm]");
        if (pinInput) pinInput.addEventListener("input", function () {
            pinInput.value = pinInput.value.replace(/\D/g, "").slice(0, 4);
            pin = pinInput.value;
            confirm.disabled = !/^\d{4}$/.test(pin);
        });
        backdrop.querySelector("form").addEventListener("submit", async function (event) {
            event.preventDefault();
            if (busy || (profile.hasPin && !/^\d{4}$/.test(pin))) return;
            busy = true;
            confirm.disabled = true;
            try {
                await NakaApi.removeProfile(profile.id, profile.hasPin ? pin : null, null);
                close();
                if (onRefresh) onRefresh();
            } catch (err) {
                busy = false;
                confirm.disabled = false;
                backdrop.querySelector("[data-delete-error]").textContent = err && err.message ? err.message : "Suppression impossible.";
            }
        });
    }

    window.NakaProfileEdit = {
        setup(app, profiles, onRefresh) {
            const manage = app.querySelector("#profiles-manage");
            const title = app.querySelector(".nh-profiles-title");
            const lead = app.querySelector(".nh-lead");
            let managing = false;
            if (!manage) return;

            function renderMode() {
                manage.classList.toggle("nh-btn-primary", managing);
                manage.classList.toggle("nh-btn-secondary", !managing);
                manage.innerHTML = managing
                    ? '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m20 6-11 11-5-5"></path></svg>Terminé'
                    : '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 17H5"></path><path d="M19 7h-9"></path><circle cx="17" cy="17" r="3"></circle><circle cx="7" cy="7" r="3"></circle></svg>Gérer les profils';
                if (title) title.innerHTML = managing ? "Gérer les profils" : 'Qui <span class="nh-squig">regarde ?<svg aria-hidden="true" viewBox="0 0 200 14" preserveAspectRatio="none"><path d="M3 10 C30 4 60 4 95 8 S150 12 197 5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"></path></svg></span>';
                if (lead) lead.textContent = managing ? "Touchez un profil pour changer son nom, son avatar ou son code." : profiles.length + " profil" + (profiles.length === 1 ? "" : "s") + " sur 7";
                app.querySelectorAll("[data-profile-index]").forEach(function (button) {
                    const profile = profiles[Number(button.dataset.profileIndex)];
                    const locked = !!profile.isLocked;
                    button.classList.toggle("is-editing", managing && !locked);
                    button.classList.toggle("is-locked", locked);
                    button.disabled = managing && locked;
                    const busy = button.querySelector(".nh-profile-busy");
                    if (managing && !locked && !busy) {
                        button.querySelector(".nh-profile-avatar").insertAdjacentHTML("beforeend", '<span class="nh-profile-busy">' + icon("pencil", 22) + "</span>");
                    }
                    if ((!managing || locked) && busy) busy.remove();
                });
            }

            manage.addEventListener("click", function () {
                managing = !managing;
                renderMode();
            });
            app.querySelectorAll("[data-profile-index]").forEach(function (button) {
                button.addEventListener("click", function (event) {
                    if (!managing) return;
                    event.preventDefault();
                    event.stopImmediatePropagation();
                    openEdit(profiles[Number(button.dataset.profileIndex)], onRefresh);
                }, true);
            });
        }
    };
}());
