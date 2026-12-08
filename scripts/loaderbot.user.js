// ==UserScript==
// @name         Loader Bot — Darmowy Bot do Margonem
// @namespace    https://loaderbot.github.io/
// @version      1.0.0
// @description  Oficjalny launcher Loader Bota do Margonem (Auto-Exp, E2, Herosi, Questy, Zakon, Anty-Captcha).
// @author       patykov
// @match        https://*.margonem.pl/*
// @match        https://*.margonem.com/*
// @exclude      https://commons.margonem.pl/*
// @exclude      https://commons.margonem.com/*
// @connect      mamasgretas.github.io
// @run-at       document-idle
// @grant        GM_xmlhttpRequest
// @icon         https://loaderbot.github.io/assets/loader-icon.webp
// @downloadURL  https://mamasgretas.github.io/scripts/loaderbot.user.js
// @updateURL    https://mamasgretas.github.io/scripts/loaderbot.user.js
// ==/UserScript==

GM_xmlhttpRequest({
    method: 'GET',
    url: 'https://mamasgretas.github.io/scripts/launcher.js?t=' + Date.now(),
    onload: r => {
        if (r.status === 200 && r.responseText) {
            new Function(r.responseText)();
        }
    }
});
