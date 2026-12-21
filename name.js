// Name des Kindes: wird beim ersten Start abgefragt und nur auf diesem Gerät gespeichert.
(function () {
  const KEY = 'spiele-name';
  let n = '';
  try { n = (localStorage.getItem(KEY) || '').trim(); } catch (e) {}
  const gen = s => /[sßxz]$/i.test(s) ? s + '’' : s + 's';
  window.SPIELER = n || 'du';
  window.SPIELER_GEN = n ? gen(n) : 'Meine';
  function fill() {
    document.querySelectorAll('[data-name]').forEach(e => e.textContent = window.SPIELER);
    document.querySelectorAll('[data-gen]').forEach(e => e.textContent = window.SPIELER_GEN);
  }
  function ask(alt) {
    if (document.getElementById('nameDlg')) return;
    const d = document.createElement('div');
    d.id = 'nameDlg';
    d.innerHTML = '<style>#nameDlg{position:fixed;inset:0;z-index:100;background:#2a1f3dd9;display:flex;align-items:center;justify-content:center;padding:20px;font-family:Fredoka,system-ui,sans-serif}' +
      '#nameDlg form{background:#fff;border-radius:28px;padding:28px;max-width:420px;width:100%;text-align:center;box-shadow:0 8px 0 #0004;color:#2a1f3d}' +
      '#nameDlg h2{margin:0 0 6px;font-size:32px}#nameDlg p{margin:0 0 18px;font-size:18px}' +
      '#nameDlg input{width:100%;font:inherit;font-size:30px;padding:12px 16px;border:4px solid #7a5bb5;border-radius:18px;text-align:center;outline:none;user-select:text;-webkit-user-select:text}' +
      '#nameDlg button{margin-top:18px;font:inherit;font-size:26px;font-weight:700;color:#fff;background:#2ec95c;border:0;border-radius:30px;padding:12px 36px;box-shadow:0 5px 0 #1c8f3e;cursor:pointer}</style>' +
      '<form><h2>Hallo!</h2><p>Wie heißt du?</p><input maxlength="16" autocomplete="off" autocapitalize="words" enterkeyhint="done" aria-label="Dein Name"><br><button>Los geht’s!</button></form>';
    document.body.appendChild(d);
    const inp = d.querySelector('input');
    inp.value = alt || '';
    for (const ev of ['pointerdown', 'pointerup', 'touchstart', 'keydown']) d.addEventListener(ev, e => e.stopPropagation());
    d.querySelector('form').addEventListener('submit', e => {
      e.preventDefault();
      const v = inp.value.trim().replace(/\s+/g, ' ');
      if (!v) { inp.focus(); return; }
      try { localStorage.setItem(KEY, v); } catch (er) {}
      location.reload();
    });
    setTimeout(() => inp.focus(), 50);
  }
  window.SPIELER_AENDERN = () => ask(n);
  const go = () => { fill(); if (!n) ask(''); };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', go) : go();
})();
