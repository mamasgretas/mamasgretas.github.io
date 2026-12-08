(function () {
    'use strict';

    if (window.top !== window.self) return;
    if (document.getElementById('ext-layout-wrapper') || document.getElementById('lb-tm-wrapper')) return;

    const DISCORD_URL = 'https://discord.gg/NyKuZk6Vv6';
    const GUIDE_URL = 'https://loaderbot.github.io/faq.html#instalacja';
    const SITE_URL = 'https://loaderbot.github.io/';
    const HIDE_KEY = 'lb_tm_hidden_until';

    try {
        const hiddenUntil = Number(localStorage.getItem(HIDE_KEY) || 0);
        if (hiddenUntil > Date.now()) return;
    } catch (_) {}

    const style = document.createElement('style');
    style.id = 'lb-tm-style';
    style.textContent = `
        #lb-tm-wrapper {
            --bg-main: #29222e;
            --bg-sidebar: #503a54;
            --bg-card: #3a2f3f;
            --border-color: #655268;
            --border-hover: #b693a5;
            --accent-pink: #f3c8d6;
            --accent-green: #ffd5a6;
            --text-main: #fbf0f0;
            --text-muted: #d2bdcc;
            --text-bright: #fff8f2;
            --selected: #f6cbd7;
            --ink: #392632;
            --cta: #ffdbb0;

            position: fixed;
            top: 72px;
            left: 50%;
            transform: translateX(-50%);
            width: 680px;
            max-width: calc(100vw - 24px);
            height: 430px;
            display: flex;
            border-radius: 12px;
            overflow: hidden;
            z-index: 999999;
            background: var(--bg-main);
            color: var(--text-main);
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            box-shadow: 0 0 0 1px rgb(243 200 214 / 18%), 0 0 16px rgb(243 200 214 / 15%), 0 14px 45px #100d15aa;
            user-select: none;
        }
        #lb-tm-wrapper.minimized {
            width: auto;
            height: auto;
        }
        #lb-tm-wrapper.minimized .lb-tm-main,
        #lb-tm-wrapper.minimized .lb-tm-nav,
        #lb-tm-wrapper.minimized .lb-tm-online,
        #lb-tm-wrapper.minimized .lb-tm-status {
            display: none;
        }
        .lb-tm-sidebar {
            width: 196px;
            flex-shrink: 0;
            background: var(--bg-sidebar);
            border-right: 1px solid var(--border-color);
            display: flex;
            flex-direction: column;
            padding: 14px 12px;
            box-sizing: border-box;
        }
        #lb-tm-wrapper.minimized .lb-tm-sidebar {
            width: auto;
            border-right: none;
            padding: 10px 14px;
        }
        .lb-tm-header {
            cursor: move;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 6px;
            margin-bottom: 12px;
        }
        #lb-tm-wrapper.minimized .lb-tm-header {
            margin-bottom: 0;
        }
        .lb-tm-brand-row {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .lb-tm-badge {
            width: 24px;
            height: 24px;
            border-radius: 6px;
            background: var(--selected);
            color: var(--ink);
            font-weight: 800;
            font-size: 13px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
        }
        .lb-tm-brand-name {
            font-size: 14px;
            font-weight: 800;
            letter-spacing: 1.5px;
            color: var(--text-bright);
        }
        .lb-tm-sub {
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 1px;
            text-transform: uppercase;
            color: var(--text-muted);
        }
        .lb-tm-online {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 4px 10px;
            border-radius: 8px;
            border: 1px solid var(--border-color);
            background: rgba(0, 0, 0, 0.16);
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.6px;
            color: var(--text-main);
            margin-top: 2px;
        }
        .lb-tm-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: var(--accent-green);
        }
        .lb-tm-status {
            margin: 6px 0 12px;
            padding: 9px 10px;
            border-radius: 8px;
            background: var(--cta);
            color: var(--ink);
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 0.8px;
            text-align: center;
            text-decoration: none;
            display: block;
            transition: filter 0.15s ease;
        }
        .lb-tm-status:hover {
            filter: brightness(1.05);
        }
        .lb-tm-nav {
            display: flex;
            flex-direction: column;
            gap: 4px;
            overflow: hidden;
        }
        .lb-tm-nav-btn {
            padding: 7px 10px;
            border-radius: 6px;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.6px;
            color: var(--text-muted);
            background: transparent;
            border: 1px solid transparent;
            text-align: left;
            cursor: default;
            opacity: 0.72;
        }
        .lb-tm-nav-btn.active {
            background: var(--selected);
            color: var(--ink);
            opacity: 1;
        }
        .lb-tm-main {
            flex: 1;
            display: flex;
            flex-direction: column;
            min-width: 0;
        }
        .lb-tm-topbar {
            height: 46px;
            padding: 0 16px;
            border-bottom: 1px solid var(--border-color);
            display: flex;
            align-items: center;
            justify-content: space-between;
            cursor: move;
        }
        .lb-tm-title {
            font-size: 13px;
            font-weight: 800;
            letter-spacing: 1.1px;
            text-transform: uppercase;
            color: var(--text-bright);
        }
        .lb-tm-controls {
            display: flex;
            gap: 6px;
        }
        .lb-tm-ctrl-btn {
            width: 26px;
            height: 26px;
            border-radius: 6px;
            border: 1px solid var(--border-color);
            background: var(--bg-card);
            color: var(--text-main);
            font-size: 14px;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
        }
        .lb-tm-ctrl-btn:hover {
            border-color: var(--border-hover);
        }
        .lb-tm-body {
            flex: 1;
            padding: 16px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            overflow-y: auto;
        }
        .lb-tm-card {
            background: var(--bg-card);
            border: 1px solid var(--border-color);
            border-radius: 10px;
            padding: 14px 16px;
        }
        .lb-tm-card h3 {
            margin: 0 0 8px;
            font-size: 14px;
            font-weight: 800;
            color: var(--accent-pink);
        }
        .lb-tm-card p {
            margin: 0 0 8px;
            font-size: 12.5px;
            line-height: 1.5;
            color: var(--text-main);
        }
        .lb-tm-card p:last-child {
            margin-bottom: 0;
        }
        .lb-tm-steps {
            margin: 8px 0 0;
            padding-left: 18px;
            font-size: 12px;
            line-height: 1.55;
            color: var(--text-muted);
        }
        .lb-tm-actions {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
            margin-top: 4px;
        }
        .lb-tm-btn-primary {
            flex: 1;
            min-width: 190px;
            padding: 11px 14px;
            border-radius: 8px;
            background: var(--selected);
            color: var(--ink);
            font-size: 12.5px;
            font-weight: 800;
            text-align: center;
            text-decoration: none;
            border: none;
            cursor: pointer;
        }
        .lb-tm-btn-primary:hover {
            background: var(--cta);
        }
        .lb-tm-btn-secondary {
            padding: 11px 14px;
            border-radius: 8px;
            background: var(--bg-card);
            color: var(--text-main);
            border: 1px solid var(--border-color);
            font-size: 12px;
            font-weight: 700;
            text-align: center;
            text-decoration: none;
            cursor: pointer;
        }
        .lb-tm-btn-secondary:hover {
            border-color: var(--border-hover);
        }
        .lb-tm-foot {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 11px;
            color: var(--text-muted);
            margin-top: auto;
        }
        .lb-tm-foot a {
            color: var(--accent-pink);
            text-decoration: none;
        }
        .lb-tm-hide-btn {
            background: none;
            border: none;
            color: var(--text-muted);
            font-size: 11px;
            cursor: pointer;
            text-decoration: underline;
            padding: 0;
        }
    `;
    document.head.appendChild(style);

    const wrap = document.createElement('div');
    wrap.id = 'lb-tm-wrapper';
    wrap.innerHTML = `
        <div class="lb-tm-sidebar">
            <div class="lb-tm-header" id="lb-tm-drag-side">
                <div class="lb-tm-brand-row">
                    <span class="lb-tm-badge">L</span>
                    <span class="lb-tm-brand-name">LOADER BOT</span>
                </div>
                <div class="lb-tm-sub">DISCORD: PATYKOV</div>
                <div class="lb-tm-online"><span class="lb-tm-dot"></span><span>DARMOWA LICENCJA</span></div>
            </div>
            <a class="lb-tm-status" href="${DISCORD_URL}" target="_blank" rel="noopener">DOŁĄCZ NA DISCORD</a>
            <div class="lb-tm-nav">
                <button class="lb-tm-nav-btn active" type="button">[ START / DOSTĘP ]</button>
                <button class="lb-tm-nav-btn" type="button">[ WALKA &amp; EXP ]</button>
                <button class="lb-tm-nav-btn" type="button">[ ELITY II ]</button>
                <button class="lb-tm-nav-btn" type="button">[ QUESTY ]</button>
                <button class="lb-tm-nav-btn" type="button">[ HEROSI ]</button>
                <button class="lb-tm-nav-btn" type="button">[ ZAKON ]</button>
            </div>
        </div>
        <div class="lb-tm-main">
            <div class="lb-tm-topbar" id="lb-tm-drag-top">
                <span class="lb-tm-title">AKTYWACJA LOADER BOTA</span>
                <div class="lb-tm-controls">
                    <button class="lb-tm-ctrl-btn" id="lb-tm-min" title="Zwiń / Rozwiń">_</button>
                    <button class="lb-tm-ctrl-btn" id="lb-tm-close" title="Zamknij">×</button>
                </div>
            </div>
            <div class="lb-tm-body">
                <div class="lb-tm-card">
                    <h3>Zaloguj przez Discord i odbierz darmową licencję</h3>
                    <p>Pełna wersja <strong>Loader Bota</strong> (Auto-Exp, E2, Herosi, Questy, Zakon, Anty-Captcha, Handel) działa jako bezpieczne rozszerzenie Chrome zamiast wykrywalnych skryptów Tampermonkey.</p>
                    <ol class="lb-tm-steps">
                        <li>Kliknij <strong>Dołącz na Discord</strong> poniżej.</li>
                        <li>Na kanale <strong>#weryfikacja</strong> kliknij <strong>Odbierz darmową licencję</strong> i podaj ID konta Margonem.</li>
                        <li>Pobierz rozszerzenie z kanału <strong>#klient</strong> i zaloguj się jednym kliknięciem.</li>
                    </ol>
                </div>
                <div class="lb-tm-actions">
                    <a class="lb-tm-btn-primary" href="${DISCORD_URL}" target="_blank" rel="noopener">Dołącz na Discord &amp; Odbierz Licencję ↗</a>
                    <a class="lb-tm-btn-secondary" href="${GUIDE_URL}" target="_blank" rel="noopener">Instrukcja instalacji</a>
                </div>
                <div class="lb-tm-foot">
                    <span>Strona: <a href="${SITE_URL}" target="_blank" rel="noopener">loaderbot.github.io</a></span>
                    <button class="lb-tm-hide-btn" id="lb-tm-hide-24h" type="button">Nie pokazuj przez 24h</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(wrap);

    document.getElementById('lb-tm-min').addEventListener('click', () => {
        wrap.classList.toggle('minimized');
    });
    document.getElementById('lb-tm-close').addEventListener('click', () => {
        wrap.remove();
    });
    document.getElementById('lb-tm-hide-24h').addEventListener('click', () => {
        try { localStorage.setItem(HIDE_KEY, String(Date.now() + 86400000)); } catch (_) {}
        wrap.remove();
    });

    let dragging = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;
    const startDrag = (e) => {
        if (e.target.closest('button, a')) return;
        dragging = true;
        const rect = wrap.getBoundingClientRect();
        wrap.style.transform = 'none';
        wrap.style.left = rect.left + 'px';
        wrap.style.top = rect.top + 'px';
        startX = e.clientX;
        startY = e.clientY;
        origLeft = rect.left;
        origTop = rect.top;
    };
    document.getElementById('lb-tm-drag-side').addEventListener('mousedown', startDrag);
    document.getElementById('lb-tm-drag-top').addEventListener('mousedown', startDrag);
    window.addEventListener('mousemove', (e) => {
        if (!dragging) return;
        wrap.style.left = Math.max(0, origLeft + (e.clientX - startX)) + 'px';
        wrap.style.top = Math.max(0, origTop + (e.clientY - startY)) + 'px';
    });
    window.addEventListener('mouseup', () => { dragging = false; });
})();
