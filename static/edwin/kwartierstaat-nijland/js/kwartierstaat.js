(() => {
  'use strict';

  const { personen, gezinnen, documenten, stambomen, bronnen } = window.KWARTIERSTAAT;
  const kaartteksten = window.KAARTTEKSTEN;
  const $ = id => document.getElementById(id);

  /* ---------- Hulpfuncties ---------- */

  const MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli',
    'augustus', 'september', 'oktober', 'november', 'december'];

  const GENERATIES = [null,
    { cijfer: 'I', titel: 'Kinderen' },
    { cijfer: 'II', titel: 'Ouders', man: 'Vader', vrouw: 'Moeder' },
    { cijfer: 'III', titel: 'Grootouders', man: 'Grootvader', vrouw: 'Grootmoeder' },
    { cijfer: 'IV', titel: 'Overgrootouders', man: 'Overgrootvader', vrouw: 'Overgrootmoeder' },
    { cijfer: 'V', titel: 'Betovergrootouders', man: 'Betovergrootvader', vrouw: 'Betovergrootmoeder' },
    { cijfer: 'VI', titel: 'Oudouders', man: 'Oudvader', vrouw: 'Oudmoeder' },
    { cijfer: 'VII', titel: 'Oudgrootouders', man: 'Oudgrootvader', vrouw: 'Oudgrootmoeder' },
    { cijfer: 'VIII', titel: 'Oudovergrootouders', man: 'Oudovergrootvader', vrouw: 'Oudovergrootmoeder' },
    { cijfer: 'IX', titel: 'Oudbetovergrootouders', man: 'Oudbetovergrootvader', vrouw: 'Oudbetovergrootmoeder' },
    { cijfer: 'X', titel: 'Stamouders', man: 'Stamvader', vrouw: 'Stammoeder' },
    { cijfer: 'XI', titel: 'Stamgrootouders', man: 'Stamgrootvader', vrouw: 'Stamgrootmoeder' },
    { cijfer: 'XII', titel: 'Stamovergrootouders', man: 'Stamovergrootvader', vrouw: 'Stamovergrootmoeder' },
    { cijfer: 'XIII', titel: 'Stambetovergrootouders', man: 'Stambetovergrootvader', vrouw: 'Stambetovergrootmoeder' }
  ];

  const TAKKEN = { 4: 'nijland', 5: 'joosten', 6: 'jubels', 7: 'jurgens' };

  const nummers = Object.keys(personen).map(Number).sort((a, b) => a - b);
  const generatie = nr => Math.floor(Math.log2(nr)) + 1;

  function tak(nr) {
    while (nr > 7) nr >>= 1;
    return TAKKEN[nr] ?? { 1: 'kinderen', 2: 'vader', 3: 'moeder' }[nr];
  }

  function el(naam, eigenschappen = {}, ...inhoud) {
    const element = document.createElement(naam);
    for (const [sleutel, waarde] of Object.entries(eigenschappen)) {
      if (waarde != null && waarde !== false) element.setAttribute(sleutel, waarde === true ? '' : waarde);
    }
    element.append(...inhoud.flat(Infinity).filter(deel => deel != null && deel !== false && deel !== ''));
    return element;
  }

  const volledigeNaam = nr => `${personen[nr].voornamen} ${personen[nr].achternaam}`;
  const weergavenaam = nr => personen[nr].groep ?? volledigeNaam(nr);

  function datum(tekst) {
    const [, jaar, maand, dag] = /^(\d{4})-(\d\d)(?:-(\d\d))?$/.exec(tekst) ?? [];
    if (!jaar) return tekst;
    return [dag && Number(dag), MAANDEN[maand - 1], jaar].filter(Boolean).join(' ');
  }

  /** Kort jaartal voor het diagram en de lijst; niet bij 'vóór ...', 'na ...' of 'tussen ...', want dat is geen vast jaar. */
  function jaartal(gebeurtenis) {
    const tekst = gebeurtenis?.[0];
    if (/^(vóór|na|tussen) /.test(tekst)) return undefined;
    const jaar = tekst?.match(/\d{4}/)?.[0];
    return jaar && (tekst.startsWith('ca.') ? `ca. ${jaar}` : jaar);
  }

  function levensjaren({ geb, ged, ovl }) {
    const begin = jaartal(geb), doop = jaartal(ged), eind = jaartal(ovl);
    if ((begin || doop) && eind) return `${begin || doop}–${eind}`;
    if (begin) return `geb. ${begin}`;
    if (doop) return `ged. ${doop}`;
    return eind ? `ovl. ${eind}` : '';
  }

  /** Datum en plaats als lopende tekst: '15 augustus 1879, Deventer' */
  const datumEnPlaats = ([wanneer, waar] = []) => [wanneer && datum(wanneer), waar].filter(Boolean).join(', ');

  function leeftijd(geb, ovl) {
    const volledig = /^(\d{4})-(\d\d-\d\d)$/;
    const van = volledig.exec(geb?.[0]), tot = volledig.exec(ovl?.[0]);
    if (!van || !tot) return null;
    return tot[1] - van[1] - (tot[2] < van[2] ? 1 : 0);
  }

  function verwantschap(nr) {
    if (nr === 1) return 'Middelpunt van deze kwartierstaat';
    const soort = GENERATIES[generatie(nr)][nr % 2 ? 'vrouw' : 'man'];
    if (nr < 4) return soort;
    const kant = nr >> (generatie(nr) - 2) === 2 ? 'vaderskant' : 'moederskant';
    return `${soort} van ${kant}`;
  }

  const persoonslink = (nr, tekst = weergavenaam(nr), extra = {}) => el('a', { href: `#nr-${nr}`, ...extra }, tekst);

  /** '1 document' of '3 documenten'; leeg als er geen scan is. */
  function documenttelling(nr) {
    const aantal = personen[nr].documenten?.length;
    return aantal ? `${aantal} ${aantal > 1 ? 'documenten' : 'document'}` : '';
  }

  /* ---------- Diagram ---------- */

  const SVG = 'http://www.w3.org/2000/svg';
  // Straal per generatie: binnenrand en buitenrand, met lettergrootte.
  const RINGEN = [null, [0, 74, 15], [74, 134, 15.5], [134, 204, 15], [204, 294, 14.5], [294, 396, 14],
    [396, 516, 14], [516, 632, 13.5]];
  // Voor oudere generaties is een vak te smal voor tekst. Zij krijgen een rechthoekje van vaste grootte.
  const EERSTE_BLOKJES = RINGEN.length;
  const BLOKJE = 32, TUSSENRUIMTE = 14;
  while (RINGEN.length < GENERATIES.length) {
    const binnen = RINGEN.at(-1)[1] + TUSSENRUIMTE;
    RINGEN.push([binnen, binnen + BLOKJE]);
  }
  const isBlokje = nr => generatie(nr) >= EERSTE_BLOKJES;
  const KADER = { x: -632, y: -824, breedte: 1399, hoogte: 1706 };

  const svgEl = (naam, eigenschappen = {}, ...inhoud) => {
    const element = document.createElementNS(SVG, naam);
    for (const [sleutel, waarde] of Object.entries(eigenschappen)) element.setAttribute(sleutel, waarde);
    element.append(...inhoud);
    return element;
  };

  /** Punt op de cirkel; hoek in graden, met de klok mee vanaf onderaan. */
  function punt(straal, hoek) {
    const rad = hoek * Math.PI / 180;
    return [-straal * Math.sin(rad), straal * Math.cos(rad)];
  }
  const xy = (straal, hoek) => punt(straal, hoek).map(n => n.toFixed(2)).join(' ');

  /**
   * Begin- en eindhoek van een vak. De nummers lopen vanaf bovenaan tegen de klok in:
   * vaderskant links, moederskant rechts. De oudste generaties steken bovenaan en onderaan uit.
   */
  function hoeken(nr) {
    if (isBlokje(nr)) return blokhoeken.get(nr);
    const aantal = 2 ** (generatie(nr) - 1);
    const breedte = 360 / aantal;
    const eind = 180 - (nr - aantal) * breedte;
    return [eind - breedte, eind];
  }
  const middelhoek = nr => hoeken(nr).reduce((a, b) => a + b) / 2;

  /**
   * Begin- en eindhoek van de rechthoekjes. Ouders staan zo dicht mogelijk bij hun kind: de vader links
   * en de moeder rechts ervan, net als in de ringen. Waar dat niet past, schuiven buren samen opzij,
   * maar nooit over de lijn tussen vaderskant en moederskant.
   */
  const blokhoeken = new Map();
  for (let gen = EERSTE_BLOKJES; gen < RINGEN.length; gen++) {
    const [binnen, buiten] = RINGEN[gen];
    const breedte = BLOKJE / ((binnen + buiten) / 2) * 180 / Math.PI;
    for (const [kant, grens] of [[2, 0], [3, -180]]) {
      // De nummers lopen af, zodat de hoeken oplopen.
      const rij = nummers.filter(nr => generatie(nr) === gen && nr >> (gen - 2) === kant).reverse();
      const gemiddelde = groep => groep.som / groep.leden.length;
      const groepen = []; // aaneengesloten rechthoekjes; som van de gewenste hoek van het eerste rechthoekje in de rij
      rij.forEach((nr, i) => {
        const wens = middelhoek(nr >> 1) + (nr % 2 ? -breedte : breedte) / 2;
        groepen.push({ leden: [nr], som: wens - i * breedte });
        while (groepen.length > 1 && gemiddelde(groepen.at(-2)) > gemiddelde(groepen.at(-1))) {
          const { leden, som } = groepen.pop();
          groepen.at(-1).leden.push(...leden);
          groepen.at(-1).som += som;
        }
      });
      let plek = 0;
      for (const groep of groepen) {
        const begin = Math.max(grens, Math.min(grens + 180 - rij.length * breedte, gemiddelde(groep) - breedte / 2));
        for (const nr of groep.leden) {
          const van = begin + plek++ * breedte;
          blokhoeken.set(nr, [van, van + breedte]);
        }
      }
    }
  }

  /** Lijntje van een persoon naar het midden van de ouders, als die als rechthoekje in het diagram staan. */
  function ouderlijn(nr) {
    const ouders = [2 * nr, 2 * nr + 1].filter(n => blokhoeken.has(n));
    if (!ouders.length) return null;
    const midden = ouders.map(middelhoek).reduce((a, b) => a + b) / ouders.length;
    return `M${xy(RINGEN[generatie(nr)][1], middelhoek(nr))}L${xy(RINGEN[generatie(nr) + 1][0], midden)}`;
  }

  function vakPad(nr) {
    const [binnen, buiten] = RINGEN[generatie(nr)];
    if (nr === 1) return `M0 ${buiten}A${buiten} ${buiten} 0 1 1 0 ${-buiten}A${buiten} ${buiten} 0 1 1 0 ${buiten}Z`;
    const [van, tot] = hoeken(nr);
    return `M${xy(buiten, van)}A${buiten} ${buiten} 0 0 1 ${xy(buiten, tot)}`
      + `L${xy(binnen, tot)}A${binnen} ${binnen} 0 0 0 ${xy(binnen, van)}Z`;
  }

  /** Tekstregels in een vak: gebogen in de binnenste ringen, langs de straal in de buitenste. */
  function vakTekst(nr, regels) {
    const gen = generatie(nr);
    const [binnen, buiten, letter] = RINGEN[gen];
    const regelhoogte = letter * 1.22;
    const groep = svgEl('g', { class: 'vak__tekst', 'aria-hidden': 'true', 'font-size': letter });

    if (nr === 1) {
      regels.forEach((regel, i) => groep.append(svgEl('text', {
        class: regel.klasse, y: (i - (regels.length - 1) / 2) * 19 + 5, 'data-ruimte': 2 * buiten - 14
      }, regel.tekst), ' '));
      return groep;
    }

    const [van, tot] = hoeken(nr);
    const midden = (van + tot) / 2;
    const straal = (binnen + buiten) / 2;

    if (gen <= 5) {
      const onder = Math.abs(midden) < 90;
      regels.forEach((regel, i) => {
        const verschuiving = ((regels.length - 1) / 2 - i) * regelhoogte;
        const r = onder ? straal - verschuiving + letter * 0.35 : straal + verschuiving - letter * 0.35;
        const id = `boog-${nr}-${i}`;
        const d = onder ? `M${xy(r, tot)}A${r} ${r} 0 0 0 ${xy(r, van)}` : `M${xy(r, van)}A${r} ${r} 0 0 1 ${xy(r, tot)}`;
        groep.append(
          svgEl('path', { id, d, fill: 'none' }),
          svgEl('text', { class: regel.klasse, 'data-ruimte': (tot - van) * Math.PI / 180 * r - 14 },
            svgEl('textPath', { href: `#${id}`, startOffset: '50%' }, regel.tekst)),
          ' '
        );
      });
      return groep;
    }

    const [x, y] = punt(straal, midden);
    const draai = Math.atan2(y, x) * 180 / Math.PI + (x < 0 ? 180 : 0);
    regels.forEach((regel, i) => groep.append(svgEl('text', {
      class: regel.klasse,
      transform: `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${draai.toFixed(2)})`,
      y: ((i - (regels.length - 1) / 2) * regelhoogte + letter * 0.35).toFixed(2),
      'data-ruimte': buiten - binnen - 12
    }, regel.tekst), ' '));
    return groep;
  }

  function regelsVoor(nr) {
    const p = personen[nr];
    if (nr === 1) {
      return [
        { tekst: 'Kinderen', klasse: 'naam naam--groot' },
        { tekst: 'van Herman', klasse: 'naam' },
        { tekst: 'en Bertha', klasse: 'naam' }
      ];
    }
    const jaren = levensjaren(p) ? [{ tekst: levensjaren(p), klasse: 'jaren' }] : [];
    if (generatie(nr) <= 3 || isBlokje(nr)) return [{ tekst: volledigeNaam(nr), klasse: 'naam' }, ...jaren];
    const [boven, onder] = p.vaktekst ?? [p.voornamen, p.achternaam];
    return [{ tekst: boven, klasse: 'voornaam' }, { tekst: onder, klasse: 'naam' }, ...jaren];
  }

  // Hetzelfde icoon als --icoon-tekst in iconen.css ('file-text' van Lucide; de licentie staat daar).
  const DOCUMENTICOON = ['M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z',
    'M14 2v5a1 1 0 0 0 1 1h5', 'M10 9H8', 'M16 13H8', 'M16 17H8'];

  /** Houdt achter de laatste regel van een vak een lege plek vrij (een em-spatie) voor het documenticoon. */
  function reserveerIcoon(vak) {
    const regel = [...vak.querySelectorAll('text')].at(-1);
    regel.classList.add('met-icoon');
    regel.dataset.ruimte = Number(regel.dataset.ruimte) + 6; // het icoon heeft zelf al een lege rand
    (regel.querySelector('textPath') ?? regel).append('\u00a0\u2003');
  }

  /** Tekent de iconen op de vrijgehouden plekken. Zo draaien ze mee met de tekst, ook op een boog. */
  function tekenIconen() {
    for (const regel of svg.querySelectorAll('.met-icoon')) {
      const plek = regel.getNumberOfChars() - 1;
      const begin = regel.getStartPositionOfChar(plek), eind = regel.getEndPositionOfChar(plek);
      const maat = parseFloat(getComputedStyle(regel).fontSize);
      regel.after(svgEl('use', {
        href: '#icoon-document', class: 'vak__icoon', x: -maat / 2, y: -0.85 * maat, width: maat, height: maat,
        transform: `${regel.getAttribute('transform') ?? ''} translate(${(begin.x + eind.x) / 2} ${(begin.y + eind.y) / 2})`
          + ` rotate(${regel.getRotationOfChar(plek)})`
      }));
    }
  }

  /** Het documenticoon midden in een rechthoekje. */
  function blokicoon(nr) {
    const midden = middelhoek(nr);
    const maat = BLOKJE * 0.6;
    return svgEl('use', {
      href: '#icoon-document', class: 'vak__icoon', x: -maat / 2, y: -maat / 2, width: maat, height: maat,
      transform: `translate(${xy(RINGEN[generatie(nr)][0] + BLOKJE / 2, midden)})`
        + ` rotate(${(Math.abs(midden) < 90 ? midden : midden + 180).toFixed(2)})`
    });
  }

  const vakken = new Map();
  let svg, accenten, focusrand;

  /* Een rechthoekje heeft geen tekst. De naam komt erboven als het wordt aangewezen of de focus krijgt. */
  const naamkaartje = el('div', { class: 'naamkaartje', 'aria-hidden': 'true', hidden: true });
  let aangewezen = null;

  function toonNaam(vak) {
    const nr = Number(vak?.dataset.nr);
    aangewezen = vak && isBlokje(nr) ? vak : null;
    naamkaartje.hidden = !aangewezen;
    if (!aangewezen) return;
    naamkaartje.replaceChildren(...regelsVoor(nr).map(({ tekst, klasse }) => el('span', { class: klasse }, tekst)));
    plaatsNaam();
  }

  function plaatsNaam() {
    if (!aangewezen) return;
    const RUIMTE = 8;
    const r = aangewezen.getBoundingClientRect();
    const { offsetWidth: breedte, offsetHeight: hoogte } = naamkaartje;
    const links = Math.min(r.left + (r.width - breedte) / 2, document.documentElement.clientWidth - breedte - RUIMTE);
    const boven = r.top - hoogte - RUIMTE;
    naamkaartje.style.left = `${Math.max(RUIMTE, links)}px`;
    naamkaartje.style.top = `${boven < RUIMTE ? r.bottom + RUIMTE : boven}px`;
  }

  function stelNaamkaartjeIn() {
    document.body.append(naamkaartje);
    svg.addEventListener('pointerover', e => { if (e.pointerType !== 'touch') toonNaam(e.target.closest('.vak')); });
    svg.addEventListener('pointerleave', () => toonNaam(null));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') toonNaam(null); });
    window.addEventListener('scroll', plaatsNaam, { capture: true, passive: true });
  }

  function tekenDiagram() {
    svg = svgEl('svg', {
      viewBox: `${KADER.x} ${KADER.y} ${KADER.breedte} ${KADER.hoogte}`,
      role: 'tree', 'aria-label': 'Kwartierstaat van de kinderen van Herman Nijland en Bertha Jubels'
    });
    const onbekend = svgEl('g', { 'aria-hidden': 'true' });
    svg.append(svgEl('symbol', { id: 'icoon-document', viewBox: '0 0 24 24' }, ...DOCUMENTICOON.map(d => svgEl('path', { d }))), onbekend);

    // Onbekende voorouders: alleen tot en met de laatste volledige ring.
    for (let nr = 2; nr < 64; nr++) {
      if (personen[nr]) continue;
      onbekend.append(svgEl('g', { class: 'leeg' },
        svgEl('path', { d: vakPad(nr) }), vakTekst(nr, [{ tekst: 'onbekend', klasse: 'jaren' }])));
    }

    for (const nr of nummers) {
      const d = ouderlijn(nr);
      if (d) svg.append(svgEl('path', { class: `ouderlijn tak-${tak(nr)}`, d, 'aria-hidden': 'true' }));
    }

    for (const nr of nummers) {
      const inRing = nummers.filter(n => generatie(n) === generatie(nr));
      // Het label begint met precies de zichtbare tekst, zodat spraakbediening het vak herkent (WCAG 2.5.3).
      const regels = regelsVoor(nr);
      const zichtbaar = regels.map(regel => regel.tekst).join(' ');
      const vak = svgEl('g', {
        class: `vak tak-${tak(nr)} ${isBlokje(nr) ? 'blokje' : `gen-${generatie(nr)}`}`, role: 'treeitem', id: `vak-${nr}`, 'data-nr': nr,
        tabindex: nr === 1 ? 0 : -1, 'aria-selected': 'false', 'aria-level': generatie(nr),
        'aria-posinset': inRing.indexOf(nr) + 1, 'aria-setsize': inRing.length,
        'aria-label': [zichtbaar, !zichtbaar.includes(weergavenaam(nr)) && weergavenaam(nr), nr > 1 && verwantschap(nr), documenttelling(nr)]
          .filter(Boolean).join(', ')
      }, svgEl('path', { class: 'vak__vlak', d: vakPad(nr) }));
      if (!isBlokje(nr)) vak.append(vakTekst(nr, regels));
      if (personen[nr].documenten) {
        if (isBlokje(nr)) vak.append(blokicoon(nr));
        else reserveerIcoon(vak);
      }
      vakken.set(nr, vak);
      svg.append(vak);
    }

    accenten = svgEl('g', { class: 'accenten', 'aria-hidden': 'true' });
    focusrand = svgEl('g', { class: 'focusrand', 'aria-hidden': 'true' });
    svg.append(accenten, focusrand);
    $('diagram').append(svg);

    // Te lange regels passend maken.
    for (const tekst of svg.querySelectorAll('text')) {
      const lengte = tekst.getComputedTextLength(), ruimte = Number(tekst.dataset.ruimte);
      if (lengte > ruimte) {
        const nu = parseFloat(getComputedStyle(tekst).fontSize);
        tekst.style.fontSize = `${(nu * ruimte / lengte).toFixed(2)}px`;
      }
    }
    tekenIconen();

    svg.addEventListener('click', e => {
      const vak = e.target.closest('.vak');
      if (vak && !gesleept) kies(Number(vak.dataset.nr));
    });
    svg.addEventListener('keydown', opToets);
    svg.addEventListener('focusin', e => {
      const vak = e.target.closest('.vak');
      if (!vak) return;
      maakTabstop(vak);
      const d = vakPad(Number(vak.dataset.nr));
      const zichtbaar = vak.matches(':focus-visible');
      focusrand.replaceChildren(...(zichtbaar
        ? [svgEl('path', { d, class: 'focusrand__buiten' }), svgEl('path', { d, class: 'focusrand__binnen' })] : []));
      toonNaam(zichtbaar ? vak : null);
    });
    svg.addEventListener('focusout', () => {
      focusrand.replaceChildren();
      toonNaam(null);
    });
    stelNaamkaartjeIn();
  }

  function maakTabstop(vak) {
    svg.querySelector('.vak[tabindex="0"]')?.setAttribute('tabindex', '-1');
    vak.setAttribute('tabindex', '0');
  }

  function buurvak(nr, toets) {
    const ring = nummers.filter(n => generatie(n) === generatie(nr));
    const plek = ring.indexOf(nr);
    switch (toets) {
      case 'ArrowUp': return [2 * nr, 2 * nr + 1].find(n => vakken.has(n));
      case 'ArrowDown': return nr > 1 ? nr >> 1 : undefined;
      // Rechts is met de klok mee; de nummers lopen tegen de klok in.
      case 'ArrowRight': return ring.length > 1 ? ring.at(plek - 1) : undefined;
      case 'ArrowLeft': return ring.length > 1 ? ring[(plek + 1) % ring.length] : undefined;
      case 'Home': return 1;
      case 'End': return nummers.at(-1);
    }
  }

  function opToets(e) {
    const vak = e.target.closest('.vak');
    if (!vak || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    const nr = Number(vak.dataset.nr);
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      kies(nr);
      return;
    }
    const doel = vakken.get(buurvak(nr, e.key));
    if (!doel) return;
    e.preventDefault();
    doel.focus({ preventScroll: true });
    doel.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  /** Markeer de gekozen persoon en de lijn terug naar het midden. */
  function markeer(nr) {
    for (const [n, vak] of vakken) vak.setAttribute('aria-selected', String(n === nr));
    maakTabstop(vakken.get(nr));
    const lijn = [];
    for (let n = nr >> 1; n >= 1; n >>= 1) {
      // Een rechthoekje krijgt alleen een rand als het zelf gekozen is; de lijn loopt daar via de verbindingslijntjes.
      const d = (isBlokje(n) ? '' : vakPad(n)) + (ouderlijn(n) ?? '');
      lijn.push(svgEl('path', { d, class: 'accent-lijn' }));
    }
    accenten.replaceChildren(...lijn, svgEl('path', { d: vakPad(nr), class: 'accent-keuze' }));
    for (const rij of document.querySelectorAll('.rij')) {
      rij.classList.toggle('rij--gekozen', Number(rij.dataset.nr) === nr);
    }
  }

  /* ---------- Vergroten en verschuiven ---------- */

  const ZOOMSTAPPEN = [1, 1.25, 1.5, 2, 2.5, 3, 4];
  const LEESBAAR = 860; // onder deze breedte (px) is het diagram te klein om te lezen
  let zoom = 1;

  function zetZoom(nieuw) {
    const kader = $('diagram');
    const verhouding = (kader.scrollLeft + kader.clientWidth / 2) / (svg.getBoundingClientRect().width || 1);
    zoom = nieuw;
    svg.style.width = `${kader.clientWidth * zoom}px`;
    kader.scrollLeft = verhouding * kader.clientWidth * zoom - kader.clientWidth / 2;
    kader.classList.toggle('diagram--groot', zoom > 1);
    $('zoom-stand').textContent = `${Math.round(zoom * 100)}%`;
    $('zoom-uit').setAttribute('aria-disabled', String(zoom <= 1));
    $('zoom-in').setAttribute('aria-disabled', String(zoom >= ZOOMSTAPPEN.at(-1)));
  }

  function stelZoomIn() {
    const breedte = $('diagram').clientWidth;
    zetZoom(breedte < LEESBAAR ? ZOOMSTAPPEN.find(z => breedte * z >= LEESBAAR) ?? ZOOMSTAPPEN.at(-1) : 1);
    $('diagram').scrollLeft = (svg.getBoundingClientRect().width - breedte) / 2;

    $('zoom-uit').addEventListener('click', () => zetZoom(ZOOMSTAPPEN.findLast(z => z < zoom) ?? zoom));
    $('zoom-in').addEventListener('click', () => zetZoom(ZOOMSTAPPEN.find(z => z > zoom) ?? zoom));
    $('zoom-passend').addEventListener('click', () => zetZoom(1));

    let vorige = breedte;
    new ResizeObserver(() => {
      if ($('diagram').clientWidth === vorige) return;
      vorige = $('diagram').clientWidth;
      zetZoom(zoom);
    }).observe($('diagram'));
  }

  // Slepen met de muis; aanraken en trackpad schuiven al vanzelf.
  let gesleept = false;
  function stelSlepenIn() {
    const kader = $('diagram');
    let start = null;
    kader.addEventListener('pointerdown', e => {
      gesleept = false;
      if (e.pointerType === 'mouse' && e.button === 0 && zoom > 1) start = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('pointermove', e => {
      if (!start) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (!gesleept && Math.hypot(dx, dy) < 6) return;
      gesleept = true;
      kader.classList.add('diagram--slepen');
      kader.scrollLeft -= dx;
      window.scrollBy(0, -dy);
      start = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('pointerup', () => {
      start = null;
      kader.classList.remove('diagram--slepen');
    });
  }

  /* ---------- Lijst per generatie ---------- */

  function tekenLijst() {
    for (let gen = 1; gen < GENERATIES.length; gen++) {
      const { cijfer, titel } = GENERATIES[gen];
      const totaal = 2 ** (gen - 1);
      const bekend = nummers.filter(nr => generatie(nr) === gen);
      const kop = el('h3', { id: `generatie-${gen}` }, `Generatie ${cijfer}: ${titel}`);
      const telling = gen > 1 && bekend.length < totaal
        && el('p', { class: 'telling' }, `${bekend.length} van de ${totaal} zijn bekend.`);
      const lijst = el('ul', { class: 'rijen', 'aria-labelledby': `generatie-${gen}` }, bekend.map(nr => {
        const p = personen[nr];
        const documenten = documenttelling(nr);
        const plaatsen = [...new Set([p.geb?.[1] ?? p.ged?.[1], p.ovl?.[1]].filter(Boolean))].join(' – ');
        return el('li', { class: `rij tak-${tak(nr)}`, 'data-nr': nr },
          el('span', { class: 'rij__nr' }, el('span', { class: 'verborgen' }, 'Nummer '), String(nr)),
          el('span', { class: 'rij__naam' }, persoonslink(nr), documenten
            && el('span', { class: 'rij__document', role: 'img', 'aria-label': documenten, title: documenten })),
          el('span', { class: 'rij__jaren' }, levensjaren(p)),
          el('span', { class: 'rij__plaats' }, plaatsen || p.woonde?.[0]),
          el('span', { class: 'rij__beroep' }, p.beroep));
      }));
      $('generatielijst').append(...[kop, telling, lijst].filter(Boolean));
    }
  }

  /* ---------- Gegevens van een persoon ---------- */

  function gebeurtenis(gegeven, extra) {
    const notitie = [extra, gegeven[2]].filter(Boolean).join('; ');
    return el('dd', {}, datumEnPlaats(gegeven) || 'datum onbekend',
      notitie && el('span', { class: 'toelichting' }, ` (${notitie})`));
  }

  const partnerVan = (gezin, nr) => gezin.man === nr ? gezin.vrouw : gezin.man;
  const partnernaam = partner => typeof partner === 'number' ? persoonslink(partner) : partner?.naam;

  function gezinnenVan(nr) {
    // Sorteer vanaf het eerste jaartal, zodat ook 'vóór 28 juni 1671' op de goede plek komt.
    const sleutel = ({ tr }) => tr?.[0].match(/\d{4}.*/)?.[0] ?? '';
    return gezinnen.filter(g => g.man === nr || g.vrouw === nr)
      .sort((a, b) => sleutel(a).localeCompare(sleutel(b)));
  }

  const fotobeeld = ({ src, alt, breedte, hoogte, bijschrift }) => el('span', { class: 'portret' },
    el('img', { src, alt, width: breedte, height: hoogte, loading: 'lazy' }),
    bijschrift && el('span', { class: 'detail toelichting' }, bijschrift));

  /** Korte levensbeschrijving voor kinderen en partners buiten de kwartierstaat. */
  function levensloop({ geb, ged, ovl, beroep, tr = [], toelichting, foto }) {
    const regel = (woord, gegeven) => gegeven
      && `${woord} ${datumEnPlaats(gegeven)}${gegeven[2] ? ` (${gegeven[2]})` : ''}`;
    const leven = [regel('geb.', geb), regel('ged.', ged), regel('ovl.', ovl)].filter(Boolean).join(' · ');
    const huwelijken = tr.map(([naam, ...rest]) => {
      const waar = datumEnPlaats(rest);
      return el('span', { class: 'detail' }, `Getrouwd met ${naam}${waar ? ` (${waar})` : ''}`);
    });
    return [
      leven && el('span', { class: 'detail' }, leven),
      beroep && el('span', { class: 'detail' }, `Beroep: ${beroep}`),
      huwelijken,
      toelichting && el('span', { class: 'detail toelichting' }, toelichting),
      foto && fotobeeld(foto)
    ].flat();
  }

  function kinderlijst(kinderen) {
    return el('ul', { class: 'kinderen' }, kinderen.map(kind => kind.nr
      ? el('li', { class: 'kinderen__lijn' }, persoonslink(kind.nr),
        levensloop({ geb: personen[kind.nr].geb, ged: personen[kind.nr].ged, ovl: personen[kind.nr].ovl }))
      : el('li', {}, el('span', { class: 'kinderen__naam' }, kind.naam), levensloop(kind))));
  }

  function externeLink([titel, url, vindplaats]) {
    const tekst = titel.replace(/(\d)-(?=\d)/g, '$1\u2011'); // datums niet afbreken op het streepje
    return el('li', {}, url ? el('a', { class: 'extern', href: url }, tekst) : tekst,
      el('span', { class: 'detail' }, vindplaats ?? new URL(url).hostname.replace(/^www\./, '')));
  }

  function afstamming(nr) {
    if (nr < 4) return null;
    const stappen = [];
    for (let n = nr >> 1; n >= 1; n >>= 1) stappen.unshift(n);
    return el('nav', { class: 'afstamming', 'aria-label': 'Lijn naar het midden' },
      el('ol', {}, stappen.map(n => el('li', {}, persoonslink(n, n === 1 ? 'Kinderen' : volledigeNaam(n))))));
  }
  function persoonskaart(nr) {
    const p = personen[nr];
    const huwelijken = gezinnenVan(nr);
    const deel = (titel, ...inhoud) => [el('h3', {}, titel), ...inhoud];

    const feiten = el('dl', { class: 'feiten' });
    const feit = (term, ...waarden) => waarden.length && feiten.append(el('div', {}, el('dt', {}, term), waarden));
    if (p.geb) feit('Geboren', gebeurtenis(p.geb));
    if (p.ged) feit('Gedoopt', gebeurtenis(p.ged));
    feit('Getrouwd', ...huwelijken.filter(g => g.tr).map(g => {
      const dd = gebeurtenis(g.tr);
      dd.append(el('span', { class: 'detail' }, 'met ', partnernaam(partnerVan(g, nr))));
      return dd;
    }));
    if (p.ovl) {
      const jaren = leeftijd(p.geb, p.ovl);
      feit('Overleden', gebeurtenis(p.ovl, jaren !== null && `${jaren} jaar`));
    }
    if (p.beroep) {
      feit('Beroep', el('dd', {}, p.beroep,
        p.beroepElders && el('span', { class: 'toelichting' }, ` (volgens MyHeritage ook: ${p.beroepElders})`)));
    }
    if (p.woonde) feit('Woonde in', ...p.woonde.map(plaats => el('dd', {}, plaats)));

    const ouders = [2 * nr, 2 * nr + 1].filter(n => personen[n]);
    if (ouders.length) feit('Ouders', ...ouders.map(n => el('dd', {}, persoonslink(n))));
    else if (nr > 1) feit('Ouders', el('dd', {}, 'onbekend'));

    const kinderdelen = huwelijken.flatMap(g => {
      const partner = partnerVan(g, nr);
      const buitenstaander = partner && typeof partner !== 'number';
      if (!g.kinderen.length && !buitenstaander) return [];
      return [
        partner && el('h4', {}, 'Met ', partnernaam(partner)),
        buitenstaander && el('p', { class: 'partner' }, levensloop(partner)),
        g.kinderen.length ? kinderlijst(g.kinderen) : el('p', { class: 'partner' }, 'Geen kinderen bekend.')
      ].filter(Boolean);
    });
    const aantal = huwelijken.reduce((som, g) => som + g.kinderen.length, 0);
    const broersZussen = gezinnen.find(g => g.kinderen.some(kind => kind.nr === nr))
      ?.kinderen.filter(kind => kind.nr !== nr) ?? [];

    return el('article', { class: `persoon tak-${tak(nr)}` },
      el('header', { class: 'persoon__kop' },
        el('p', { class: 'persoon__rol' }, nr === 1 ? verwantschap(1) : `Nummer ${nr}. ${verwantschap(nr)}`),
        el('h2', { id: 'persoon-naam', tabindex: -1 }, weergavenaam(nr)),
        p.roepnaam && el('p', { class: 'persoon__ook' }, `Roepnaam: ${p.roepnaam}`),
        p.ook && el('p', { class: 'persoon__ook' }, `Ook: ${p.ook}`)),
      afstamming(nr),
      p.onbevestigd && el('p', { class: 'melding' }, 'Deze persoon is alleen bekend uit stambomen op MyHeritage. Er is nog geen akte gevonden.'),
      p.uitleg && el('p', { class: 'melding' }, p.uitleg),
      p.foto && fotobeeld(p.foto),
      feiten,
      p.bijzonderheden && deel('Bijzonderheden', p.bijzonderheden.map(tekst => el('p', {}, tekst))),
      p.verhaal && deel(p.verhaal.titel, p.verhaal.alineas.map(tekst => el('p', {}, tekst))),
      kinderdelen.length ? deel(aantal ? `Kinderen (${aantal})` : 'Huwelijk', kinderdelen) : null,
      broersZussen.length ? el('details', {}, el('summary', {}, `Broers en zussen (${broersZussen.length})`), kinderlijst(broersZussen)) : null,
      p.documenten && deel(p.documenten.length > 1 ? 'Documenten' : 'Document', p.documenten.map(sleutel => {
        const { src, alt, bijschrift, breedte, hoogte } = documenten[sleutel];
        const knop = el('button', { type: 'button', class: 'vergroot', 'aria-haspopup': 'dialog' },
          el('img', { src, alt: `${alt}.`, width: breedte, height: hoogte, loading: 'lazy' }), ' ',
          el('span', { class: 'vergroot__label' }, 'Vergroten'));
        knop.addEventListener('click', () => toonDocument(sleutel));
        const leesknop = el('button', { type: 'button', class: 'knop', 'aria-haspopup': 'dialog' },
          'Lees als tekst', el('span', { class: 'verborgen' }, `: ${bijschrift}`));
        leesknop.addEventListener('click', () => toonDocument(sleutel, true));
        return el('figure', {}, knop, el('figcaption', {}, bijschrift), leesknop);
      })),
      deel('Bronnen', el('ul', { class: 'bronnen' }, p.bronnen.map(sleutel => externeLink(bronnen[sleutel])))),
      p.stambomen && el('details', {}, el('summary', {}, `In stambomen van anderen (${p.stambomen.length})`),
        el('ul', { class: 'bronnen' }, p.stambomen.map(([sleutel, pad]) => {
          const [naam, kenmerk] = stambomen[sleutel];
          return externeLink([`Stamboom ${naam}`, `https://www.myheritage.nl/profile-${kenmerk}-${pad}`]);
        })))
    );
  }

  /* ---------- Een kaart als tekst (gegevens en notatie: kaarten.js) ---------- */

  /** Zet de notatie om: {handschrift}, {} voor niet ingevuld, ~~doorgehaald~~ en regeleinden. */
  function opgemaakt(tekst) {
    return tekst.split(/(\{[^}]*\}|~~.+?~~|\n)/).filter(Boolean).map(deel => {
      if (deel === '\n') return el('br');
      if (deel === '{}') return el('span', { class: 'kaart__leeg', role: 'img', 'aria-label': 'niet ingevuld' }, '…………');
      if (deel.startsWith('{')) return el('span', { class: 'kaart__hand' }, opgemaakt(deel.slice(1, -1)));
      if (deel.startsWith('~~')) return el('s', {}, opgemaakt(deel.slice(2, -2)));
      return deel;
    });
  }

  function kaartvak({ breed, hoog = 1, rand, titel, naam, regels, lijst }) {
    return el('div', { class: `kaart__vak${rand ? ' kaart__vak--rand' : ''}`, style: `--breed: ${breed}; --hoog: ${hoog}` },
      titel && el('h3', {}, titel),
      naam && el('p', { class: 'kaart__naam' }, naam),
      regels && regels.map(regel => el('p', {}, opgemaakt(regel))),
      lijst && el('ul', { class: 'kaart__lijst' }, lijst.map(([dag, tekst]) =>
        el('li', {}, el('span', { class: 'kaart__hand' }, opgemaakt(dag)), ' ', el('span', { class: 'kaart__hand' }, opgemaakt(tekst))))));
  }

  function kaarttabel({ titel, kolommen, rijkop, rijen }) {
    const erboven = []; // per kolom de laatste waarde, om een aanhalingsteken te kunnen aanvullen
    const inhoud = (tekst, k) => {
      if (!/^(~~)?"/.test(tekst)) {
        if (tekst) erboven[k] = tekst.split('\n')[0].replaceAll('~~', '');
        return opgemaakt(tekst);
      }
      const [idem, ...rest] = tekst.split('\n');
      return [el(idem.startsWith('~~') ? 's' : 'span', { class: 'kaart__idem' }, '″\u00a0(', opgemaakt(erboven[k]), ')'),
        rest.map(regel => [el('br'), opgemaakt(regel)])];
    };
    return el('table', { class: 'kaart__tabel' },
      el('caption', { class: 'verborgen' }, titel),
      el('thead', {}, el('tr', {}, kolommen.map(([nr, kop], k) =>
        el('th', { scope: 'col', class: k === rijkop && 'kaart__vast' }, nr && el('span', { class: 'kaart__kolomnr' }, nr), kop)))),
      el('tbody', {}, rijen.map(rij =>
        el('tr', {}, rij.map((tekst, k) =>
          el(k === rijkop ? 'th' : 'td', { scope: k === rijkop && 'row', class: k === rijkop ? 'kaart__vast' : !tekst && 'kaart__niets' },
            // Op een smal scherm valt de kopregel weg; dan staat de kop in de cel zelf.
            el('span', { class: 'kaart__celkop' }, `${kolommen[k][1]}: `),
            el('span', { class: 'kaart__hand' }, inhoud(tekst, k))))))));
  }

  function kaartAlsTekst({ soort, vakken, tabel, onder, uitleg }) {
    const heeftIdem = tabel?.rijen.some(rij => rij.some(tekst => tekst.includes('"')));
    return [
      el('div', { class: `kaart kaart--${soort}` },
        el('div', { class: 'kaart__vakken' }, vakken.map(kaartvak)),
        tabel && kaarttabel(tabel),
        onder && el('p', { class: 'kaart__onder' }, onder)),
      el('div', { class: 'kaartuitleg' },
        el('h3', {}, 'Uitleg bij deze tekst'),
        el('p', {}, 'Wat met de hand is geschreven of gestempeld, staat hier vet en blauw. De tekst is van de scan overgeschreven. Kijk bij twijfel op de scan.'),
        el('dl', {}, [
          ['(?)', 'lezing onzeker'],
          ['[…]', 'niet te lezen'],
          heeftIdem && ['″', 'hetzelfde als in de regel erboven; tussen haakjes staat wat dat is'],
          ...uitleg
        ].filter(Boolean).map(([term, betekenis]) => el('div', {}, el('dt', {}, term), el('dd', {}, betekenis)))))
    ];
  }

  /* ---------- Lichtbak: een document groot in beeld, als scan of als tekst ---------- */

  const lichtbak = $('lichtbak');
  let getoond = null; // sleutel van het document in de lichtbak

  function toonDocument(sleutel, alsTekst = false) {
    const { bijschrift, breedte, hoogte } = documenten[sleutel];
    getoond = sleutel;
    $('lichtbak-titel').textContent = bijschrift;
    lichtbak.style.setProperty('--verhouding', breedte / hoogte);
    kiesWeergave(alsTekst);
    lichtbak.showModal();
    $('lichtbak-beeld').scrollTo(0, 0); // de browser onthoudt de stand van de vorige kaart
  }

  const isTekst = () => lichtbak.classList.contains('lichtbak--tekst');

  function kiesWeergave(alsTekst) {
    const { src, alt, breedte, hoogte } = documenten[getoond];
    zoomDocument(false);
    lichtbak.classList.toggle('lichtbak--tekst', alsTekst);
    $('lichtbak-weergave').textContent = alsTekst ? 'Bekijk de scan' : 'Lees als tekst';
    $('lichtbak-zoom').hidden = alsTekst;
    $('lichtbak-beeld').replaceChildren(...(alsTekst
      ? kaartAlsTekst(kaartteksten[getoond])
      : [el('img', { src, alt, width: breedte, height: hoogte })]));
    maakVerschuifbaar(alsTekst && 'Tekst van het document');
    $('lichtbak-beeld').scrollTo(0, 0);
  }

  /** Een vlak dat kan schuiven, moet ook met de pijltjestoetsen bereikbaar zijn. */
  function maakVerschuifbaar(label) {
    for (const [naam, waarde] of [['tabindex', 0], ['role', 'region'], ['aria-label', label]]) {
      if (label) $('lichtbak-beeld').setAttribute(naam, waarde);
      else $('lichtbak-beeld').removeAttribute(naam);
    }
  }

  /** Zoomt in of uit; het punt (x, y), als deel van de afbeelding, komt in het midden. Standaard linksboven, bij de namen. */
  function zoomDocument(groot, x = .25, y = .25) {
    const vlak = $('lichtbak-beeld');
    lichtbak.classList.toggle('lichtbak--groot', groot);
    $('lichtbak-zoom').textContent = groot ? 'Uitzoomen' : 'Inzoomen';
    maakVerschuifbaar(groot && 'Ingezoomd document, verschuifbaar');
    vlak.scrollTo(x * vlak.scrollWidth - vlak.clientWidth / 2, y * vlak.scrollHeight - vlak.clientHeight / 2);
  }

  function stelLichtbakIn() {
    const isGroot = () => lichtbak.classList.contains('lichtbak--groot');
    $('lichtbak-sluiten').addEventListener('click', () => lichtbak.close());
    $('lichtbak-weergave').addEventListener('click', () => kiesWeergave(!isTekst()));
    $('lichtbak-zoom').addEventListener('click', () => zoomDocument(!isGroot()));
    $('lichtbak-beeld').addEventListener('click', e => {
      if (e.target.localName !== 'img') return;
      const r = e.target.getBoundingClientRect();
      zoomDocument(!isGroot(), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    });

    // Safari kent closedby nog niet: sluit daar zelf bij een klik naast het venster.
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const ernaast = e => {
        const r = lichtbak.getBoundingClientRect();
        return e.target === lichtbak && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
      };
      // Wie tekst selecteert en de muis pas buiten het venster loslaat, wil niet sluiten.
      let begonErnaast = false;
      lichtbak.addEventListener('pointerdown', e => { begonErnaast = ernaast(e); });
      lichtbak.addEventListener('click', e => { if (begonErnaast && ernaast(e)) lichtbak.close(); });
    }
  }

  /* ---------- Zijbalk (breed scherm) of lade (smal scherm) ---------- */

  const breed = window.matchMedia('(min-width: 70rem)');
  const lade = $('lade');
  let huidig = null;
  let teruggang = null; // element dat de focus terugkrijgt

  function toon(nr, { focus = true } = {}) {
    huidig = nr;
    const kaart = persoonskaart(nr);
    markeer(nr);
    if (breed.matches) {
      $('zijbalk').replaceChildren(kaart);
      $('zijbalk').scrollTop = 0;
    } else {
      $('lade-inhoud').replaceChildren(kaart);
      if (!focus) return;
      if (!lade.open) lade.showModal();
      lade.scrollTop = 0;
    }
    if (focus) $('persoon-naam').focus({ preventScroll: true });
  }

  const nrUitAdres = () => {
    const nr = Number(/^#nr-(\d+)$/.exec(location.hash)?.[1]);
    return personen[nr] ? nr : null;
  };

  function kies(nr) {
    if (!lade.open && !$('zijbalk').contains(document.activeElement)) teruggang = document.activeElement;
    if (nrUitAdres() === nr) toon(nr);
    else location.hash = `nr-${nr}`; // hashchange toont de persoon
  }

  function stelNavigatieIn() {
    window.addEventListener('hashchange', () => {
      const nr = nrUitAdres();
      if (nr) toon(nr);
      else if (lade.open) lade.close();
    });

    document.addEventListener('click', e => {
      const nr = /^#nr-(\d+)$/.exec(e.target.closest('a')?.getAttribute('href') ?? '')?.[1];
      if (!nr || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      kies(Number(nr));
    });

    $('lade-sluiten').addEventListener('click', () => lade.close());
    lade.addEventListener('click', e => {
      const r = lade.getBoundingClientRect();
      if (e.target === lade && e.clientX < r.left) lade.close();
    });
    lade.addEventListener('close', () => {
      if (nrUitAdres()) history.replaceState(null, '', location.pathname + location.search);
      naarVorigePlek();
    });

    // Escape in de zijbalk brengt de focus terug naar het diagram of de lijst.
    $('zijbalk').addEventListener('keydown', e => {
      if (e.key === 'Escape') naarVorigePlek();
    });

    breed.addEventListener('change', () => {
      if (lade.open) {
        const nr = huidig;
        lade.close();
        $('lade-inhoud').replaceChildren();
        toon(nr, { focus: false });
      } else {
        $('zijbalk').replaceChildren();
        $('lade-inhoud').replaceChildren();
        toon(huidig ?? 1, { focus: false });
      }
    });
  }

  function naarVorigePlek() {
    const doel = teruggang?.isConnected && teruggang !== document.body ? teruggang : vakken.get(huidig ?? 1);
    doel.focus({ preventScroll: true });
    doel.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  /* ---------- Zoeken ---------- */

  const kaal = tekst => tekst.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

  function zoekvelden(nr) {
    const p = personen[nr];
    const huwelijken = gezinnenVan(nr);
    return [
      ['naam', [p.roepnaam, weergavenaam(nr), p.ook].filter(Boolean).join(' ')],      ['geboren', p.geb && datumEnPlaats(p.geb)],
      ['gedoopt', p.ged && datumEnPlaats(p.ged)],
      ['overleden', p.ovl && datumEnPlaats(p.ovl)],
      ...huwelijken.filter(g => g.tr).map(g => ['getrouwd', datumEnPlaats(g.tr)]),
      ['beroep', [p.beroep, p.beroepElders].filter(Boolean).join(', ')],
      ...(p.woonde ?? []).map(plaats => ['woonde in', plaats]),
      ...huwelijken.map(g => partnerVan(g, nr)).filter(partner => partner?.naam).map(partner => ['getrouwd met', partner.naam])
    ].filter(([, tekst]) => tekst).map(([soort, tekst]) => ({ soort, tekst, zoektekst: kaal(tekst) }));
  }

  function stelZoekenIn() {
    const veld = $('zoekveld'), lijst = $('zoeklijst'), status = $('zoekstatus');
    const index = nummers.map(nr => ({ nr, velden: zoekvelden(nr) }));
    const TOON = 8;
    let resultaten = [];

    const markeerTreffers = () => {
      const gevonden = new Set(resultaten.map(r => r.nr));
      for (const [nr, vak] of vakken) vak.classList.toggle('vak--treffer', gevonden.has(nr));
    };

    const zoek = () => {
      const vraag = kaal(veld.value.trim());
      resultaten = vraag.length < 2 ? [] : index.flatMap(({ nr, velden }) => {
        const inNaam = vraag.split(/\s+/).every(woord => velden[0].zoektekst.includes(woord));
        const veldMetTreffer = inNaam ? velden[0] : velden.find(v => v.zoektekst.includes(vraag));
        return veldMetTreffer ? [{ nr, veld: veldMetTreffer }] : [];
      }).sort((a, b) => (b.veld.soort === 'naam') - (a.veld.soort === 'naam') || a.nr - b.nr);
      markeerTreffers();

      lijst.hidden = vraag.length < 2;
      lijst.replaceChildren(...resultaten.slice(0, TOON).map(({ nr, veld: { soort, tekst } }) =>
        el('li', { class: `tak-${tak(nr)}` }, persoonslink(nr),
          el('span', { class: 'detail' }, soort === 'naam' ? `${nr}. ${verwantschap(nr)}` : `${soort}: ${tekst}`))));
      const aantal = resultaten.length;
      const meer = aantal > TOON ? ` De eerste ${TOON} staan hier; alle zijn geel in het diagram.` : '';
      const melding = `${aantal === 1 ? '1 persoon' : `${aantal || 'Geen'} personen`} gevonden.${meer}`;
      if (vraag.length >= 2 && (!aantal || meer)) lijst.append(el('li', { class: 'zoeken__meer' }, melding));
      status.textContent = vraag.length < 2 ? '' : melding;
    };

    veld.addEventListener('input', zoek);
    veld.addEventListener('focus', () => { if (veld.value.trim().length > 1) zoek(); });
    $('zoeken').addEventListener('submit', e => {
      e.preventDefault();
      if (resultaten.length) { lijst.hidden = true; kies(resultaten[0].nr); }
    });
    $('zoeken').addEventListener('focusout', e => {
      if (!$('zoeken').contains(e.relatedTarget)) lijst.hidden = true;
    });
    $('zoeken').addEventListener('keydown', e => {
      if (e.key !== 'Escape' || lijst.hidden) return;
      e.preventDefault();
      veld.focus();
      lijst.hidden = true;
    });
    // De muisklik op een resultaat mag de lijst niet sluiten voordat de link werkt.
    lijst.addEventListener('mousedown', e => e.preventDefault());
    lijst.addEventListener('click', e => { if (e.target.closest('a')) lijst.hidden = true; });
  }

  /* ---------- Start ---------- */

  tekenDiagram();
  tekenLijst();
  stelZoomIn();
  stelSlepenIn();
  stelLichtbakIn();
  stelNavigatieIn();
  stelZoekenIn();
  const begin = nrUitAdres();
  toon(begin ?? 1, { focus: begin !== null });
})();
