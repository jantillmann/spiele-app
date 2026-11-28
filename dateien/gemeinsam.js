// Gemeinsame Helfer für alle Spiele
const Opa = {
  laden(name) {
    try {
      const t = localStorage.getItem('opa_' + name);
      return t ? JSON.parse(t) : null;
    } catch (e) { return null; }
  },
  speichern(name, wert) {
    try { localStorage.setItem('opa_' + name, JSON.stringify(wert)); } catch (e) {}
  },
  status(text, art) {
    const el = document.getElementById('status');
    el.textContent = text;
    el.className = 'status' + (art ? ' ' + art : '');
  },
  mischen(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  dialogOffen() { return !!document.querySelector('.schleier'); },
  // knoepfe: [{t: 'Text', w: wert, haupt: true}]
  dialog(titel, text, knoepfe) {
    return new Promise(fertig => {
      const schleier = document.createElement('div');
      schleier.className = 'schleier';
      const f = document.createElement('div');
      f.className = 'fenster';
      f.innerHTML = '<h2></h2><p></p><div class="reihe"></div>';
      f.querySelector('h2').textContent = titel;
      f.querySelector('p').textContent = text || '';
      const reihe = f.querySelector('.reihe');
      const zu = w => {
        schleier.remove();
        document.removeEventListener('keydown', esc, true);
        fertig(w);
      };
      const esc = e => { if (e.key === 'Escape') { e.stopPropagation(); zu(null); } };
      knoepfe.forEach(k => {
        const b = document.createElement('button');
        b.className = 'knopf' + (k.haupt ? ' haupt' : '');
        b.textContent = k.t;
        b.onclick = () => zu(k.w);
        reihe.appendChild(b);
      });
      schleier.appendChild(f);
      document.body.appendChild(schleier);
      document.addEventListener('keydown', esc, true);
    });
  },
  frageNeu() {
    return Opa.dialog('Neues Spiel', 'Soll ein neues Spiel beginnen?', [
      { t: 'Ja, neues Spiel', w: true, haupt: true },
      { t: 'Nein, weiterspielen', w: null }
    ]);
  },
  frageStufe(aktuell) {
    return Opa.dialog('Neues Spiel', 'Wie stark soll der Computer spielen?', [
      { t: 'Leicht', w: 'leicht', haupt: aktuell === 'leicht' },
      { t: 'Mittel', w: 'mittel', haupt: aktuell === 'mittel' },
      { t: 'Schwer', w: 'schwer', haupt: aktuell === 'schwer' },
      { t: 'Abbrechen', w: null }
    ]);
  },
  stufenName: { leicht: 'Leicht', mittel: 'Mittel', schwer: 'Schwer' },
  MONATE: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  TAGE: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  // Liest die Liste aus Geburtstage.txt und sortiert nach dem nächsten Termin
  geburtstage() {
    const text = (typeof Geburtstage === 'string') ? Geburtstage : '';
    const kurz = ['jan', 'feb', 'mär', 'apr', 'mai', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dez'];
    const heute = new Date(); heute.setHours(0, 0, 0, 0);
    const aus = [];
    for (let z of text.split('\n')) {
      z = z.trim();
      if (!z || z.startsWith('#')) continue;
      let tag, monat, jahr, m;
      if ((m = z.match(/(\d{1,2})\.\s*(\d{1,2})\.?\s*(\d{4})?/))) {
        tag = +m[1]; monat = +m[2]; jahr = m[3] ? +m[3] : null;
      } else if ((m = z.match(/(\d{1,2})\.?\s*([A-Za-zäÄ]{3,})\.?\s*(\d{4})?/))) {
        const k = m[2].toLowerCase().slice(0, 3).replace('mae', 'mär').replace('mar', 'mär').replace('mrz', 'mär');
        tag = +m[1]; monat = kurz.indexOf(k) + 1; jahr = m[3] ? +m[3] : null;
      } else continue;
      const name = z.replace(m[0], ' ').replace(/[,;]/g, ' ').replace(/\s+/g, ' ').trim();
      if (!name || tag < 1 || tag > 31 || monat < 1 || monat > 12) continue;
      let datum = new Date(heute.getFullYear(), monat - 1, tag);
      if (datum < heute) datum = new Date(heute.getFullYear() + 1, monat - 1, tag);
      aus.push({
        name, tag, monat, datum,
        tage: Math.round((datum - heute) / 86400000),
        alter: jahr ? datum.getFullYear() - jahr : null
      });
    }
    return aus.sort((a, b) => a.tage - b.tage || a.name.localeCompare(b.name));
  }
};

// ---------- Anleitung: Knopf in jeder Kopfzeile, Erklärung Schritt für Schritt mit Bildern ----------
Opa.dialogOffen = () => !!document.querySelector('.schleier, .anl');
Opa.anleitung = function (app) {
  const A = ANLEITUNGEN[app];
  if (!A || document.querySelector('.anl')) return;
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  let nr = 0;
  const f = document.createElement('div');
  f.className = 'anl';
  f.innerHTML = '<div class="kopf"><h1></h1><button class="knopf" data-a="zu">Anleitung schließen ✕</button></div>' +
    '<div class="anl-mitte"><img alt=""><div class="anl-rechts">' +
    '<div class="anl-inhalt"><div class="anl-nr"></div><div class="anl-text"></div></div>' +
    '<div class="anl-bedienung"><div class="anl-knoepfe"><button class="knopf" data-a="vor">◀ Zurück</button><button class="knopf haupt" data-a="nach"></button></div>' +
    '<button class="knopf anl-zu" data-a="zu">Anleitung schließen ✕</button></div></div></div>';
  f.querySelector('h1').textContent = 'Anleitung: ' + A.titel;
  const zeige = () => {
    const s = A.schritte[nr], letzter = nr === A.schritte.length - 1;
    const bild = f.querySelector('img');
    bild.style.visibility = 'visible';
    bild.onerror = () => { bild.style.visibility = 'hidden'; };
    bild.src = 'anleitung/' + app + '-' + (s.bild || nr + 1) + '.jpg';
    f.querySelector('.anl-nr').textContent = 'Schritt ' + (nr + 1) + ' von ' + A.schritte.length;
    f.querySelector('.anl-text').innerHTML = s.text;
    f.querySelector('[data-a=vor]').disabled = nr === 0;
    f.querySelector('[data-a=nach]').textContent = letzter ? 'Fertig ✓' : 'Weiter ▶';
  };
  const zu = () => { f.remove(); document.removeEventListener('keydown', taste, true); };
  const schritt = d => {
    if (d > 0 && nr === A.schritte.length - 1) return zu();
    nr = Math.max(0, nr + d); zeige();
  };
  const taste = e => {
    e.stopPropagation();
    if (e.key === 'Escape') zu();
    else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); schritt(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); schritt(-1); }
    else if (e.key.length === 1 || e.key === 'Backspace') e.preventDefault();
  };
  f.addEventListener('click', e => {
    const a = e.target.closest('[data-a]');
    if (!a) return;
    if (a.dataset.a === 'zu') zu(); else schritt(a.dataset.a === 'nach' ? 1 : -1);
  });
  document.addEventListener('keydown', taste, true);
  document.body.appendChild(f);
  zeige();
};
Opa.ORT = document.currentScript ? document.currentScript.src : location.href;   // Adresse dieser Datei
(function () {
  const app = (location.pathname.split('/').pop() || '').replace('.html', '');
  const kopf = document.querySelector('.kopf');
  if (!kopf || !kopf.querySelector('.knopf')) return;
  const s = document.createElement('script');
  s.src = new URL('anleitungen.js', Opa.ORT).href;
  s.onload = () => {
    if (typeof ANLEITUNGEN === 'undefined' || !ANLEITUNGEN[app]) return;
    const b = document.createElement('button');
    b.className = 'knopf anl-knopf';
    b.id = 'anleitung';
    b.textContent = 'Anleitung';
    b.onclick = () => Opa.anleitung(app);
    kopf.insertBefore(b, kopf.querySelector('h1'));
  };
  document.head.appendChild(s);
})();

// Als installiertes Programm (über die Internetadresse): Offline-Speicher einschalten
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register(new URL('../sw.js', Opa.ORT).href).catch(() => {});
}
