// RITMAVO — banner dei cookie del sito. Il sito non usa cookie; l'unico servizio esterno facoltativo sono i caratteri di
// Google (Google Fonts): si caricano SOLO dopo il consenso. La scelta resta in questo browser per 6 mesi.
(() => {
  const KEY = 'ritmavo-preferenze-cookie';
  const VERSION = 1; // aumentare se si aggiunge un servizio: la scelta viene richiesta di nuovo
  const SIX_MONTHS = 182 * 24 * 60 * 60 * 1000;
  const FONTS = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@700;800&display=swap';

  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      const age = Date.now() - saved.at;
      return saved.v === VERSION && typeof saved.fonts === 'boolean' && age >= 0 && age < SIX_MONTHS ? saved : null;
    } catch { return null; }
  }

  function applyFonts(on) {
    const link = document.getElementById('google-fonts');
    if (!on) { link?.remove(); return; }
    if (link) return;
    const added = document.createElement('link');
    added.id = 'google-fonts';
    added.rel = 'stylesheet';
    added.href = FONTS;
    document.head.append(added);
  }

  let banner = null;
  let opener = null;

  function choose(fonts) {
    try { localStorage.setItem(KEY, JSON.stringify({ v: VERSION, fonts, at: Date.now() })); } catch { /* vale solo per questa pagina */ }
    applyFonts(fonts);
    banner?.remove();
    banner = null;
    opener?.focus();
    opener = null;
  }

  function open(from = null) {
    if (banner) return;
    opener = from;
    banner = document.createElement('section');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Preferenze cookie');
    banner.tabIndex = -1;
    banner.innerHTML = `
      <button type="button" class="cookie-close" data-choice="necessary" aria-label="Chiudi e usa solo gli strumenti necessari">×</button>
      <h2>Cookie e servizi esterni</h2>
      <p>Questo sito non usa cookie di pubblicità o statistica. Con il tuo consenso carica i caratteri di testo da Google,
        che riceve il tuo indirizzo IP. <a href="/privacy/">Privacy Policy</a></p>
      <fieldset hidden>
        <legend>Le tue preferenze</legend>
        <label><input type="checkbox" checked disabled> <span><b>Necessari</b> — ricordano questa scelta. Sempre attivi.</span></label>
        <label><input type="checkbox" name="fonts"> <span><b>Caratteri di Google</b> — solo aspetto del testo. Senza, il sito funziona lo stesso.</span></label>
      </fieldset>
      <div class="cookie-actions">
        <button type="button" data-choice="necessary">Solo necessari</button>
        <button type="button" data-choice="all">Accetta tutto</button>
        <button type="button" class="cookie-more" data-choice="custom" aria-expanded="false">Personalizza</button>
      </div>`;
    const options = banner.querySelector('fieldset');
    const fonts = banner.querySelector('[name="fonts"]');
    fonts.checked = read()?.fonts ?? false;
    banner.addEventListener('click', (event) => {
      const button = event.target.closest('[data-choice]');
      if (!button) return;
      const choice = button.dataset.choice;
      if (choice === 'necessary') choose(false);
      else if (choice === 'all') choose(true);
      else if (options.hidden) {
        options.hidden = false;
        button.setAttribute('aria-expanded', 'true');
        button.textContent = 'Salva le scelte';
      } else choose(fonts.checked);
    });
    document.body.append(banner);
    if (from) banner.focus();
  }

  const saved = read();
  if (saved) applyFonts(saved.fonts);

  function start() {
    const footer = document.querySelector('.footer-contact');
    if (footer) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'cookie-preferences';
      button.textContent = 'Preferenze cookie';
      button.addEventListener('click', () => open(button));
      footer.append(button);
    }
    if (!saved) open();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
