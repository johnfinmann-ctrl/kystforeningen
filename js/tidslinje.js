/* ═══════════════════════════════════════════════════════════════════
   Kompakt tidslinje – Kystforeningen Djursland (v1.0.64)

   OPDATERING AF EN TIDSLINJE
   Tilføj en ny begivenhed ved at indsætte ét objekt i listen for den
   pågældende sag (kronologisk – ældste først, "næste skridt" sidst).
     dato    : vises over cirklen, fx 'Jan. 2026' eller '19. nov.'
     datoLang: valgfri fuld dato i forklaringen, fx '19. november 2026'
     titel   : kort overskrift (ca. 22 tegn)
     tekst   : kort forklaring, 1–3 sætninger – kun dokumenterede forhold
     kilde   : hvor oplysningen stammer fra
     seneste : true på PRÆCIS ÉN begivenhed (gylden markering).
               Flyt markeringen til den nye begivenhed.
     kommer  : true på "næste skridt" (stiplet cirkel). Udelad, hvis der
               ikke er et kendt næste skridt.
   Gem filen, upload den – ingen øvrige ændringer er nødvendige.
   Tegn der kan bryde JavaScript (apostrof) skrives som ’ eller \'.
   ═══════════════════════════════════════════════════════════════════ */
var KFD_TIDSLINJER = {

  grobund: [
    { dato: 'Jan. 2022', titel: 'Planarbejde igangsættes',
      tekst: 'Erhvervs- og planudvalget i Syddjurs Kommune satte i januar 2022 gang i arbejdet med en helhedsplan for Ålerne. Kommunen havde i 2021 modtaget en ansøgning fra en privat aktør om en lokalplan for et bolig- og erhvervsområde.',
      kilde: 'Syddjurs Kommune, Helhedsplan for Ålerne (endelig version)' },
    { dato: 'Juni 2025', titel: 'Helhedsplan vedtaget',
      tekst: 'Byrådet vedtog den 25. juni 2025 Helhedsplan for Ålerne. Planen er ikke juridisk bindende og giver ikke i sig selv ret til at bygge – en lokalplan skal vedtages særskilt.',
      kilde: 'Syddjurs Kommune' },
    { dato: 'Sep. 2026', titel: 'Spildevandsrapport',
      tekst: 'Grobunds Plancirkel offentliggjorde den 20. september 2026 en teknisk rapport om spildevand og human gødning via Åben Indsigt. Rapporten er Grobunds egen vurdering – ikke en kommunal godkendelse.',
      kilde: 'Åben Indsigt / Grobunds Plancirkel' },
    { dato: 'Nov. 2026', titel: 'Klagesag',
      tekst: 'Kommunen imødekom delvist Grobunds ønske om forlængelse af dispensationen på Kaarsbergsvej 2. Foreningen mener, dispensationen er for vidtgående, og har engageret en advokat til at indgive klage til Planklagenævnet.',
      kilde: 'Nyhedsbrev 12, november 2026' },
    { dato: 'Dec. 2026', titel: 'Kommunens status', seneste: true,
      tekst: 'Syddjurs Kommunes administration vurderer i punkt 259, at lokalplanprocessen er udfordret af lovgivningsmæssige krav til spildevandsløsninger. Dokumentet er en administrativ orientering – ikke en politisk beslutning eller myndighedsgodkendelse.',
      kilde: 'Syddjurs Kommune, punkt 259' },
    { dato: 'Næste skridt', titel: 'Afventer afklaring', kommer: true,
      tekst: 'Spildevandsforholdene skal afklares, før lokalplanarbejdet kan fortsætte. Der er ikke meddelt en dato for næste skridt.',
      kilde: 'Syddjurs Kommune, punkt 259' }
  ],

  draby: [
    { dato: 'Sep. 2026', titel: 'Byrådet sender i høring',
      tekst: 'Syddjurs Byråd vedtog den 17. september 2026 med 21 stemmer mod 6 at sende Lokalplan 474 i offentlig høring. Spildevandsafledning var uafklaret og afventer statslig vejledning.',
      kilde: 'Din Avis, 17. september 2026' },
    { dato: 'Okt. 2026', titel: 'Høring åbnet',
      tekst: 'Lokalplan 474 om op til 108 sommerhuse blev den 21. oktober 2026 sendt i offentlig høring med frist 16. december 2026 kl. 23.59.',
      kilde: 'Syddjurs Kommune' },
    { dato: 'Nov. 2026', titel: 'Borgermøde',
      tekst: 'Syddjurs Kommune afholdt borgermøde den 2. november 2026. Ca. 150 borgere deltog og rejste spørgsmål om trafik, kloakering og bygherre.',
      kilde: 'Nyhedsbrev 12, november 2026' },
    { dato: '19. nov.', datoLang: '19. november 2026', titel: 'DN klager',
      tekst: 'Ifølge Danmarks Naturfredningsforenings (DN) høringssvar klagede DN den 19. november 2026 til Planklagenævnet over retlige forhold i lokalplanen. Det er DN’s klage. Kommunens høringsside oplyser ikke, at nævnet har truffet afgørelse.',
      kilde: 'DN’s høringssvar på Syddjurs Kommunes høringsside' },
    { dato: '8. dec.', datoLang: '8. december 2026', titel: 'DN’s svar',
      tekst: 'DN’s høringssvar er registreret 8. december 2026 kl. 20.55. DN anmoder om, at lokalplanen og screeningsafgørelsen erklæres ugyldige, at sagen hjemvises til fornyet behandling i kommunen, og om en fuld miljøvurdering. Det er DN’s anmodninger – ikke en afgørelse fra Planklagenævnet.',
      kilde: 'Syddjurs Kommune, høringsside for Lokalplan 474' },
    { dato: '10. dec.', datoLang: '10. december 2026 kl. 08.19', titel: 'Foreningens svar',
      tekst: 'Kystforeningen Djurslands høringssvar til Lokalplan 474 fremgår af kommunens høringsside med tidsstempel 10. december 2026 kl. 08.19. Foreningen anbefaler, at Byrådet ikke vedtager lokalplanen i dens nuværende form. Høringssvaret kan læses som PDF på siden.',
      kilde: 'Syddjurs Kommune, høringsside for Lokalplan 474' },
    { dato: '10. dec.', datoLang: '10. december 2026', titel: 'Ny høring afvist', seneste: true,
      tekst: 'Ifølge Din Avis (10. december 2026) fastholder Syddjurs Kommune, at forkerte datoer i høringsmaterialet ikke nødvendiggør en ny otte ugers høring, og at kortbilag og visualiseringer ikke er vildledende. Høringsfristen er uændret 16. december.',
      kilde: 'Din Avis, 10. december 2026' },
    { dato: '16. dec.', datoLang: '16. december 2026 kl. 23.59', titel: 'Høringsfrist', kommer: true,
      tekst: 'Den offentlige høring af Lokalplan 474 udløber den 16. december 2026 kl. 23.59.',
      kilde: 'Syddjurs Kommune' }
  ],

  vosnaes: [
    { dato: 'Jan. 2025', titel: 'Foreningens høringssvar',
      tekst: 'Kystforeningen Djursland indsendte i januar 2025 høringssvar med indsigelse mod de planlagte vindmøller ved Ebeltoft Færgehavn.',
      kilde: 'Kystforeningen Djursland' },
    { dato: 'Juli 2025', titel: 'Syddjurs lægger veto',
      tekst: 'Syddjurs Kommune nedlagde veto mod Aarhus Kommunes lokalplan for vindmøllerne ved Vosnæs. Kommunerne afholdt mæglingsmøde uden at nå til enighed.',
      kilde: 'Din Avis' },
    { dato: 'Aug. 2025', titel: '784 høringssvar',
      tekst: 'Den offentlige høring om Lokalplan 1237 sluttede den 14. august 2025 med 784 indsendte svar.',
      kilde: 'Aarhus Kommune' },
    { dato: 'Okt. 2026', titel: 'Ministerafgørelse',
      tekst: 'Ministeren for Byer og Landdistrikter ophævede den 22. oktober 2026 Syddjurs Kommunes indsigelse. Afgørelsen er ikke en tilladelse til at opføre vindmøllerne – Aarhus Byråd skal fortsat beslutte, om planerne vedtages.',
      kilde: 'Ministeriet for Byer og Landdistrikter, 22. oktober 2026' },
    { dato: 'Nov. 2026', titel: 'Forslag om pause', seneste: true,
      tekst: 'Aarhus Byråd har besluttet at sende et forslag om at sætte projektet på pause til videre forberedelse i Teknik og Miljø. Forslaget er endnu ikke vedtaget.',
      kilde: 'Aarhus Avis, 23. november 2026' },
    { dato: 'Næste skridt', titel: 'Afventer Aarhus Byråd', kommer: true,
      tekst: 'Forvaltningen skal forberede sagen, inden den igen kommer til politisk behandling i Aarhus Byråd. Der er ikke truffet en endelig beslutning om planerne.',
      kilde: 'Aarhus Avis, 23. november 2026' }
  ],

  fjellerup: [
    { dato: 'Marts 2026', titel: 'Lokalplanforslag',
      tekst: 'Natur-, Miljø- og Teknikudvalget offentliggjorde den 23. marts 2026 forslag til Lokalplan 134-707 og Kommuneplantillæg nr. 3 med miljørapport.',
      kilde: 'Norddjurs Kommune' },
    { dato: 'Juni 2026', titel: 'Høringsfrist udløbet',
      tekst: 'Høringsfristen udløb den 25. juni 2026. Der indkom 13 høringssvar, herunder ét fra Styrelsen for Grøn Arealomlægning og Vandmiljø.',
      kilde: 'Norddjurs Kommune' },
    { dato: 'Aug. 2026', titel: 'Ny frist for tillæg',
      tekst: 'Kommuneplantillæg nr. 3 blev sendt i høring igen efter en teknisk fejl på Plandata.dk. Ny frist: 27. august 2026.',
      kilde: 'Norddjurs Kommune' },
    { dato: 'Okt. 2026', titel: 'Lokalplan vedtaget', seneste: true,
      tekst: 'Norddjurs Kommunalbestyrelse vedtog den 6. oktober 2026 Lokalplan 134-707 og Kommuneplantillæg nr. 3. Vedtagelsen er ikke en fuld anlægsgodkendelse – der kræves fortsat øvrige tilladelser.',
      kilde: 'Kommunalbestyrelsens beslutningsprotokol, 6. oktober 2026' },
    { dato: '17. dec.', datoLang: '17. december 2026', titel: 'Klagefrist', kommer: true,
      tekst: 'Ifølge Norddjurs Kommunes projektside kan lokalplanen påklages indtil 17. december 2026.',
      kilde: 'Norddjurs Kommune, Fjellerup Udvikling' },
    { dato: 'Næste skridt', titel: 'Valg i starten af 2027', kommer: true,
      tekst: 'Kommunalbestyrelsen skal i starten af 2027 træffe valg om tre kommunale anlægselementer. Ifølge kommunens projektside udestår flere myndighedstilladelser (bl.a. fra Norddjurs Kommune og Kystdirektoratet), og kommunen forventer at indgå aftale med et rådgivningsfirma inden udgangen af 2026. Ved nedslag 4 skal omkring 450 m² jord med gamle teglsten og andet byggeaffald håndteres. Kommunens nedslag (1, 2 og 4) forventes klar fra sommeren 2028.',
      kilde: 'Norddjurs Kommune, Fjellerup Udvikling' }
  ],

  hjelm: [
    { dato: 'Feb. 2026', titel: 'Tilladelse meddelt',
      tekst: 'Miljøstyrelsen (statslig myndighed) meddelte den 6. februar 2026 Aarhus Havn og Aarhus Vand tilladelse til at indvinde op til 8 mio. m³ sand sydøst for Hjelm (afgørelse 506-JA).',
      kilde: 'Miljøstyrelsen' },
    { dato: 'Marts 2026', titel: 'Aarhus Kommunes svar', seneste: true,
      tekst: 'Aarhus Kommune besvarede den 10. marts 2026 en 10-dages forespørgsel om råstofindvindingen ved Hjelm Banke.',
      kilde: 'Aarhus Kommune, sagsnr. EMN-2024-031353' },
    { dato: 'Næste skridt', titel: 'Foreningen følger sagen', kommer: true,
      tekst: 'Kystforeningen følger sagen og vil orientere om eventuelle høringer eller initiativer. Foreningen har endnu ikke iværksat konkrete indgreb. Der er ikke meddelt en dato for næste skridt.',
      kilde: 'Kystforeningen Djursland' }
  ]
};

(function () {
  var CSS = '' +
  '.tl{--tl-dark:#0d2233;--tl-gold:#c8a45a;--tl-ocean:#1a6e8e;background:var(--tl-dark);border-radius:8px;padding:.35rem .6rem .7rem;margin:.6rem 0 1rem;max-width:900px;color:#fff;font-family:inherit;line-height:1.3}' +
  '.tl-liste{list-style:none;margin:0;padding:0;display:flex;position:relative}' +
  '.tl-liste::before{content:"";position:absolute;left:var(--tl-kant,8.33%);right:var(--tl-kant,8.33%);top:calc(1.1rem + 7px);height:2px;background:rgba(255,255,255,.22)}' +
  '.tl-liste li{flex:1 1 0;min-width:0;position:relative;margin:0;padding:0;list-style:none}' +
  '.tl-knap{all:unset;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;width:100%;cursor:pointer;padding:0 .15rem .15rem;text-align:center;color:#fff}' +
  '.tl .tl-dato{width:auto;max-width:100%;padding:0;flex-shrink:1;font-size:.7rem;line-height:1.1rem;height:1.1rem;color:rgba(255,255,255,.72);white-space:nowrap}' +
  '.tl-cirkel{width:14px;height:14px;border-radius:50%;background:var(--tl-dark);border:2px solid #7fb6cc;position:relative;z-index:1;margin:0 0 .3rem;transition:transform .15s;box-sizing:border-box}' +
  '.tl-titel{font-size:.72rem;line-height:1.2;color:#fff;max-width:100%;hyphens:auto;-webkit-hyphens:auto;overflow-wrap:break-word}' +
  '.tl-knap:hover .tl-cirkel{transform:scale(1.25)}' +
  '.tl-knap:focus-visible{outline:2px solid var(--tl-gold);outline-offset:2px;border-radius:4px}' +
  '.tl-seneste .tl-cirkel{background:var(--tl-gold);border-color:var(--tl-gold);box-shadow:0 0 0 3px rgba(200,164,90,.28)}' +
  '.tl-seneste .tl-dato,.tl-seneste .tl-titel{color:var(--tl-gold);font-weight:600}' +
  '.tl-kommer .tl-cirkel{border-style:dashed;border-color:rgba(255,255,255,.6)}' +
  '.tl-kommer .tl-titel{color:rgba(255,255,255,.78);font-style:italic}' +
  '.tl-knap[aria-expanded="true"] .tl-cirkel{transform:scale(1.3);border-color:#fff}' +
  '.tl-seneste .tl-knap[aria-expanded="true"] .tl-cirkel{border-color:var(--tl-gold)}' +
  '.tl-forklaring{margin-top:.6rem;background:rgba(255,255,255,.08);border-left:3px solid var(--tl-ocean);border-radius:6px;padding:.65rem .85rem;color:#fff;font-size:.88rem;text-align:left}' +
  '.tl-forklaring[hidden]{display:none}' +
  '.tl-forklaring.gyldent{border-left-color:var(--tl-gold)}' +
  '.tl-forklaring h3{margin:0 0 .2rem;font-size:.95rem;color:#fff;font-family:inherit}' +
  '.tl-forklaring h3 span{font-weight:400;color:rgba(255,255,255,.7);font-size:.8rem;margin-left:.4rem}' +
  '.tl-forklaring p{margin:.2rem 0 0;color:#fff;font-size:.88rem;max-width:none}' +
  '.tl-forklaring p.tl-kilde{font-size:.76rem;color:rgba(255,255,255,.65)}' +
  '.tl-luk{all:unset;cursor:pointer;float:right;font-size:1.2rem;line-height:1;color:rgba(255,255,255,.75);padding:.1rem .3rem}' +
  '.tl-luk:focus-visible{outline:2px solid var(--tl-gold)}' +
  '@media (max-width:520px){.tl{padding-left:.3rem;padding-right:.3rem}.tl .tl-dato{font-size:.58rem}.tl-titel{font-size:.66rem}}';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function byg(boks) {
    var sag = boks.getAttribute('data-sag');
    var data = KFD_TIDSLINJER[sag];
    if (!data || !data.length) { boks.hidden = true; return; }
    boks.setAttribute('aria-label', 'Tidslinje for sagen');
    boks.style.setProperty('--tl-kant', (50 / data.length) + '%');
    var liste = document.createElement('ol'); liste.className = 'tl-liste';
    var fork = document.createElement('div'); fork.className = 'tl-forklaring'; fork.hidden = true;
    fork.setAttribute('role', 'region'); fork.setAttribute('aria-live', 'polite');
    var aaben = -1;

    function luk() {
      aaben = -1; fork.hidden = true;
      liste.querySelectorAll('.tl-knap').forEach(function (k) { k.setAttribute('aria-expanded', 'false'); });
    }
    function vis(i) {
      if (aaben === i) { luk(); return; }
      aaben = i;
      liste.querySelectorAll('.tl-knap').forEach(function (k, j) { k.setAttribute('aria-expanded', j === i ? 'true' : 'false'); });
      var h = data[i];
      fork.className = 'tl-forklaring' + (h.seneste ? ' gyldent' : '');
      fork.innerHTML = '<button type="button" class="tl-luk" aria-label="Luk forklaring">×</button>' +
        '<h3>' + esc(h.titel) + '<span>' + esc(h.datoLang || h.dato) + '</span></h3><p>' + esc(h.tekst) + '</p>' +
        '<p class="tl-kilde">Kilde: ' + esc(h.kilde) + '</p>';
      fork.querySelector('.tl-luk').addEventListener('click', luk);
      fork.hidden = false;
    }
    data.forEach(function (h, i) {
      var li = document.createElement('li');
      li.className = h.seneste ? 'tl-seneste' : (h.kommer ? 'tl-kommer' : '');
      li.innerHTML = '<button type="button" class="tl-knap" aria-expanded="false">' +
        '<span class="tl-dato">' + esc(h.dato) + '</span><span class="tl-cirkel" aria-hidden="true"></span>' +
        '<span class="tl-titel">' + esc(h.titel) + '</span></button>';
      li.firstChild.addEventListener('click', function () { vis(i); });
      liste.appendChild(li);
    });
    boks.appendChild(liste); boks.appendChild(fork);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') luk(); });
  }

  function start() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    document.querySelectorAll('.tl[data-sag]').forEach(byg);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
