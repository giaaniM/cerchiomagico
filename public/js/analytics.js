/* Optional services never load before consent. No names, phrases or solutions
   are included in gameplay events. localhost is excluded from measurement. */
(() => {
    const key = 'magicspin_stats_v1';
    const id = 'G-KWHRW9CS9F';
    const production = location.hostname === 'magicspingame.com';
    let preferences = null;
    try { preferences = JSON.parse(localStorage.getItem(key)); } catch {}
    let analyticsLoaded = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
        analytics_storage: 'denied', ad_storage: 'denied',
        ad_user_data: 'denied', ad_personalization: 'denied'
    });
    function load(src) {
        const script = document.createElement('script');
        script.async = true; script.src = src; document.head.append(script);
    }
    function apply() {
        window[`ga-disable-${id}`] = !preferences?.analytics;
        if (!production) return;
        if (preferences?.analytics === true && !analyticsLoaded) {
            analyticsLoaded = true;
            window.gtag('consent', 'update', { analytics_storage: 'granted' });
            window.gtag('js', new Date());
            window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
            load(`https://www.googletagmanager.com/gtag/js?id=${id}`);
        }
    }
    window.trackGameEvent = (event, params = {}) => {
        if (production && preferences?.analytics && analyticsLoaded) window.gtag('event', event, params);
    };
    const panel = document.createElement('section');
    panel.className = 'privacy-banner'; panel.setAttribute('aria-label', 'Preferenze privacy');
    panel.innerHTML = `<p><strong>La tua privacy</strong><br>Il gioco funziona senza tracciamento. Puoi consentire statistiche Google Analytics per misurare le visite. <a href="/privacy.html">Informativa</a></p>
        <label><input type="checkbox" id="privacy-analytics"> Statistiche</label>
        <div class="privacy-buttons"><button type="button" data-choice="reject">Solo necessari</button><button type="button" data-choice="save">Salva scelte</button></div>`;
    panel.hidden = !!preferences;
    document.body.append(panel);
    function open() {
        panel.querySelector('#privacy-analytics').checked = !!preferences?.analytics;
        panel.hidden = false;
        panel.querySelector('input').focus();
    }
    document.querySelectorAll('.privacy-settings').forEach(button => button.addEventListener('click', open));
    panel.querySelectorAll('[data-choice]').forEach(button => button.addEventListener('click', () => {
        const reject = button.dataset.choice === 'reject';
        const next = { analytics: !reject && panel.querySelector('#privacy-analytics').checked };
        const revoke = (analyticsLoaded && !next.analytics);
        preferences = next;
        try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
        panel.hidden = true;
        window[`ga-disable-${id}`] = !next.analytics;
        if (!next.analytics) {
            window.gtag('consent', 'update', { analytics_storage: 'denied' });
            for (const item of document.cookie.split(';')) {
                const name = item.split('=')[0].trim();
                if (!name.startsWith('_ga')) continue;
                for (const domain of ['', '; domain=magicspingame.com', '; domain=.magicspingame.com']) {
                    document.cookie = `${name}=; max-age=0; path=/${domain}`;
                }
            }
        }
        // Unload optional scripts on revocation; scripts cannot be reliably
        // stopped simply by removing their <script> nodes.
        if (revoke) location.reload(); else apply();
    }));
    apply();
})();
