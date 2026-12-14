/* Fælles visning af høringssvar – Kystforeningen Djursland (v1.0.66)
   Både menuen "Høringssvar" og siden "Dokumenter" fyldes fra ./hoeringssvar-register.json.
   Nye høringssvar tilføjes KUN i registret (se _meta i JSON-filen). */
(function () {
  var CSS = '.hs-knapper{display:flex;gap:.4rem;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end}' +
    '.hs-knap{display:inline-block;font-size:.78rem;font-weight:700;padding:.35rem .65rem;border-radius:4px;border:1px solid var(--c-navy);color:var(--c-navy);background:transparent;text-decoration:none;white-space:nowrap}' +
    '.hs-knap.prim{background:var(--c-navy);color:#fff}' +
    '.hs-knap:hover{text-decoration:underline}' +
    '.hs-fejl{font-size:.85rem;color:var(--c-muted)}' +
    '@media(max-width:600px){.hs-register .dok-row{flex-wrap:wrap}.hs-register .hs-knapper{width:100%;justify-content:flex-start}}';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function raekke(h) {
    var meta = [h.dato, h.sagsnr ? 'Sagsnr. ' + h.sagsnr : '', h.beskr, h.afsender ? 'Afsender: ' + h.afsender : ''].filter(Boolean).join(' · ');
    var url = esc(h.pdf);
    return '<div class="dok-row"><span class="icon">📄</span><div class="info"><strong>' + esc(h.titel) + '</strong>' +
      (meta ? '<span>' + esc(meta) + '</span>' : '') + '</div>' +
      '<div class="hs-knapper"><a class="hs-knap prim" href="' + url + '" target="_blank" rel="noopener">Læs høringssvar</a>' +
      '<a class="hs-knap" href="' + url + '" download>Download PDF</a></div></div>';
  }
  function vis(reg) {
    var html = '';
    (reg.kategorier || []).forEach(function (kat) {
      var liste = (reg.hoeringssvar || []).filter(function (h) { return h.kategori === kat; });
      if (!liste.length) return;
      html += '<div class="dok-section"><div class="dok-cat-title">' + esc(kat) + '</div><div class="dok-list">' + liste.map(raekke).join('') + '</div></div>';
    });
    document.querySelectorAll('[data-hs-visning]').forEach(function (el) { el.classList.add('hs-register'); el.innerHTML = html; });
  }
  function fejl() {
    document.querySelectorAll('[data-hs-visning]').forEach(function (el) { el.innerHTML = '<p class="hs-fejl">Høringssvarene kunne ikke indlæses lige nu. Prøv igen om lidt.</p>'; });
  }
  function start() {
    if (!document.querySelector('[data-hs-visning]')) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    fetch('./hoeringssvar-register.json?v=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(vis).catch(fejl);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
