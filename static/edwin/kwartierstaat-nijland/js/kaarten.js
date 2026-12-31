/*
 * De gezinskaarten en ledenkaarten als tekst, overgeschreven van de scans.
 * De sleutels zijn dezelfde als die van 'documenten' in gegevens.js.
 *
 * soort:     'gezinskaart' of 'ledenkaart'; bepaalt de kleur.
 * vakken:    de vakken van de kaart, op een raster van 12 kolommen:
 *            { breed, hoog, titel, naam, regels: [...], lijst: [[datum, tekst], ...] }
 * tabel:     { titel, kolommen: [[nummer, kop], ...], rijkop, rijen: [[...], ...] }
 *            rijkop is de kolom die de rij benoemt.
 * uitleg:    [[afkorting, betekenis], ...]; komt onder de kaart.
 *
 * In de tekst:
 *   {...}    handschrift of stempel; in 'lijst' en 'tabel' is alles handschrift
 *   {}       niet ingevuld
 *   ~~...~~  doorgehaald
 *   "        aanhalingsteken als hele cel: hetzelfde als erboven
 *   (?)      lezing onzeker
 *   […]      onleesbaar
 */
window.KAARTTEKSTEN = {

  /* Alleen op deze kaart staan ook kinderen van Herman en Bertha (regel 3 tot en met 5). */
  nijland: {
    soort: 'gezinskaart',
    vakken: [
      { breed: 4, naam: 'Nyland', regels: ['{N}'] },
      { breed: 2, titel: 'Voornamen', regels: ['1. {Hermanus}', '2. {Johannes}'] },
      { breed: 3, titel: 'Woonplaats', regels: ['{Westerstraat}', 'No. {13}, buurt {OO I (?)}', 't/h van {hs (v […])}'] },
      { breed: 3, titel: 'Adresverandering', regels: ['1. {27/11 ’31 (?)}', '{Bestevaerstraat}', 'No. {111}, buurt {SU (?)}', 't/h van {II (?) […]}'] }
    ],
    tabel: {
      titel: 'Personen op de gezinskaart van Nijland',
      kolommen: [[null, 'Nr.'], [null, 'Naam'], [null, 'Voornamen'], [null, 'S.'], [null, 'Verh.'], [null, 'Geboorte'], [null, 'Plaats'], [null, 'Burg. S.'],
        [null, 'K.'], [null, 'Nat.'], [null, 'Beroep'], [null, 'Van waar'], [null, 'Waarheen'], [null, 'O.'], [null, 'Aanmerk.']],
      rijkop: 2,
      rijen: [
        ['1', 'Nyland', 'Hermanus Johannes', 'M', 'H', '8-8 1908', 'Mülheim (Duitschl.) Styrum', 'H […]', 'RK', 'ned', 'INV: WET\nkabelmaker',
          '21-10 1930\nkaart Plyter ’74', '', '', 'Ong. […]\nIR […]\nR'],
        ['2', 'Jubels', 'Bertha Cornelia', 'v', 'v', '12/8 1910', 'Adam', '[…]', 'NH', 'ned', '',
          '25/5 1934 (?)\nJohannes Jacobus Jubels […]', '', '', ''],
        ['3', 'Nyland', 'Bertha Cornelia', '"', 'd.', '11-4 1935', '"', '', '—', 'ned', '', '', '', '', ''],
        ['4', '"', 'Hermanus Hendrikus (?)', 'm', 'z', '[…]', '"', '', '', 'ned', '', '', '', '', ''],
        ['5', '"', 'Marina', 'v.', 'd.', '14-7 1938', '[…]', '', 'geen (?)', 'ned', '', '', '', '', '[…]']
      ]
    },
    onder: 'Z.O.Z.',
    uitleg: [
      ['t/h van', 'ten huize van'],
      ['hs, II', 'begane grond (huis), tweede verdieping'],
      ['S.', 'sekse: M is man, v is vrouw'],
      ['Verh.', 'verhouding tot het hoofd van het gezin: H is hoofd, v is vrouw, d is dochter, z is zoon'],
      ['Plaats', 'Op de kaart staat één kop, Geboorte, boven de datum en de plaats.'],
      ['Burg. S.', 'burgerlijke staat: H is gehuwd'],
      ['K.', 'kerk: RK is rooms-katholiek, NH is Nederlands-hervormd'],
      ['ned', 'stempel: Nederlandse nationaliteit'],
      ['INV: WET, IR', 'stempels: uitkering volgens de Invaliditeitswet, invaliditeitsrente'],
      ['O.', 'overleden']
    ]
  },

  jubels: {
    soort: 'gezinskaart',
    vakken: [
      { breed: 3, titel: 'Ingeschreven', regels: ['Buurt {XX}, Deel {C 19}, Fo. {45}', '{Da Costakade} No. {176 (?)}', 't/h van {3/h voor}', '{TH.}'] },
      { breed: 4, titel: 'Naam', naam: 'Jubels.', regels: ['{19-1-23 […]}'] },
      { breed: 2, titel: 'Voornamen', regels: ['1. {Johannes}', '2. {Jacobus}'] },
      { breed: 3, titel: 'Verhuizingen binnen de gemeente', regels: [
        '1. {1/7 05}, {GG Elandsgr.} No. {140}, Dl. {G 12}, Fo. {56}, t/h van {1 hoog}',
        '2. {9/11 05}, {KK Kinkerstraat} No. {11}, Dl. {K 20}, Fo. {35}, t/h van {1 hoog voor}',
        'Zie verder ommezijde'] }
    ],
    tabel: {
      titel: 'Personen op de gezinskaart van Jubels',
      kolommen: [[1, 'Nr.'], [2, 'Naam'], [3, 'Voornamen'], [4, 'Geslacht'], [5, 'Relatie'], [6, 'Geboren'], [7, 'Geboorteplaats'], [8, 'Kerk'],
        [9, 'Burg. staat'], [10, 'Sinds'], [11, 'Beroep'], [12, 'Ingeschreven'], [13, 'Van waar'], [14, 'Vertrokken'], [15, 'Waarheen'],
        [16, 'Overleden'], [17, 'Aanmerkingen']],
      rijkop: 2,
      rijen: [
        ['1', '~~Jubels~~', 'Johannes Jacobus', 'M', 'H', '17/6 82', 'Amstm', 'NH', 'H', '28/12 04', 'diamantversteller', '28/12 04', 'Johannes Jacobus Jubels',
          '24/12 1909', 'Hilversum', '', 'Irisstr: 29\n[…]'],
        ['2', '~~Jurgens~~', 'Maria Sophia', 'v', 'v', '14/12 80', '"', '"', '"', '"', '', '"', 'Eigen kaart', '"', '"', '', '"'],
        ['3', '~~Jubels~~', 'Maria Sophia', 'V', 'D', '28/4 (?) 1905', '"', '"', '', '', '', '', '', '', '†', '21/7/06', ''],
        ['4', '~~"~~', 'Sophia Wilhelmina', '"', '"', '30/8/07', '"', '"', '', '', '', '', '', '24/12 1909', 'Hilversum', '', '"'],
        ['5', '~~"~~', 'Maria Suzanna', 'v', 'd', '1/2 09', '"', '"', '', '', '', '', '', '"', '"', '', '"'],
        ['6\n1910', 'Jubels', 'Johannes Jacobus', 'M', 'H', '17.6.82', '"', '"', 'H', '28/12 1904', '~~diamantversteller (?)~~\n[…] v. Gend en Loos', '26/1 ’10', 'Hilversum', '', '', '', ''],
        ['7', 'Jurgens', 'Maria Sophia', 'v.', 'v.', '14.12.80', '"', '"', '"', '"', '', '"', '"', '', '', '', ''],
        ['8', '~~Jubels~~\n[…] 32', 'Sophia Wilhelmina', '"', 'd', '30.8.07', '"', '"', '[…]', '', 'Bank kant. bed.', '"', '"', '[…] 32', 'Gerardus Adrianus van Delden', '', '[…]'],
        ['9', '~~"~~', 'Maria Suzanna', '"', '"', '1.2.09', '"', '"', 'H', '10/5 33\nAugust Egidius Tap', 'dag db.', '"', '"', '12/5/33', 'Smedemansplein 8 (?)\nN. Amstel', '', '[…]'],
        ['10', '~~"~~', 'Bertha Cornelia', '"', '"', '12/8 10', '"', '"', '', '', 'dag db.', '', '', '25-1 32', 'Eig. krt', '', '[…]'],
        ['11', '~~"~~', 'Johannes Jacobus', 'M', 'Z', '1/3 1913', '"', '[…]', '', '16/9 36\n[…]', '[…] banketbakker', '', '', '16/9 36', 'Eig. krt.', '', '[…]\nMIL. […]'],
        ['12', '"\n22-3-38', 'Anna', 'v', 'd', '1 (?)/12 1920', '"', 'NH', '', '', 'winkeljuffr. (?)', '', '', '', '', '', ''],
        ['[…]', '~~"~~', 'Bertha Cornelia', 'v', 'd', '12-8 1910', '"', '"', 'H', '9/5/34', 'db', '13/9 33 (?)', 'Eig. krt', '25/5/34 (?)', 'Hermanus Johannes Nyland', '', '']
      ]
    },
    uitleg: [
      ['Koppen', 'Op de kaart hebben de kolommen alleen een nummer. De namen erbij zijn voor deze site toegevoegd.'],
      ['Doorgehaald', 'Wie van de kaart ging, werd doorgehaald. Het gezin vertrok in 1909 naar Hilversum en kwam in 1910 terug. Daarom staan dezelfde mensen er twee keer op.'],
      ['Dl., Fo.', 'deel en folio (bladzijde) van het bevolkingsregister'],
      ['t/h van', 'ten huize van'],
      ['Relatie', 'H is hoofd van het gezin, v is vrouw, Z is zoon, D is dochter'],
      ['Kerk', 'NH is Nederlands-hervormd'],
      ['Burg. staat', 'H is gehuwd'],
      ['Eig. krt', 'eigen kaart: deze persoon had ook een eigen gezinskaart'],
      ['db.', 'dienstbode'],
      ['kant. bed.', 'kantoorbediende'],
      ['N. Amstel', 'Nieuwer-Amstel, nu Amstelveen']
    ]
  },

  plijter: {
    soort: 'gezinskaart',
    vakken: [
      { breed: 3, titel: '1e Woonplaats*)', regels: ['Buurt {MM I}', '{Egelantiersgr. 211}', 't/h van {2 hoog}'] },
      { breed: 4, naam: 'Plijter', regels: ['{D.C. 31/34}'] },
      { breed: 2, titel: 'Voornamen', regels: ['1. {Martinus}'] },
      { breed: 3, titel: 'Adressen binnen de gemeente', regels: ['1. {27/5 1929}', '{2e Looi. dwstr.}', 'No. {16}, buurt {GG I}', 't/h van {II v + a}', 'Zie verder ommezijde'] }
    ],
    tabel: {
      titel: 'Personen op de gezinskaart van Plijter',
      kolommen: [[1, 'Nr.'], [2, 'Geslachtsnaam'], [3, 'Voornamen'], [4, 'Geslacht'], [5, 'Betrekking tot het hoofd'], [6, 'Geboren'],
        [7, 'Plaats van geboorte'], [8, 'Burg. staat'], [9, 'Verandering'], [10, 'Kerk'], [11, 'Nationaliteit'], [12, 'Ambt, beroep of bedrijf'],
        [15, 'Inschrijving'], [16, 'Plaats van waar'], [17, 'Afschrijving'], [18, 'Plaats waarheen'], [19, 'Overleden'], [20, 'Aanmerkingen']],
      rijkop: 2,
      rijen: [
        ['1\n[…] 1928', '~~Plijter~~', 'Martinus', 'm', 'h', '30-7 1874', 'Purmerend', 'H', '19/4 1928\nDeventer', 'Ger', 'Ned', 'los werkman', '25-10 1928', 'Deventer', '', '', '5.1 1930', 'BG'],
        ['2', '~~Joosten~~', 'Geertruida', 'v', 'v', '8-10 1882', 'Deventer', 'W.', '', 'RK.', '"', 'werkster', '"', '"', '12/1 33', 'Apeldoorn', '', 'Molenstraat 26 (?)'],
        ['3', '~~Nijland~~', 'Hermanus Johannes', 'm', 'st z', '8-8 1908', 'Styrum', 'O', '', '"', '"', 'kabelmaker', '"', '"', '21-10 1930', 'eige kaart.', '', ''],
        ['4', '~~"~~', 'Bernardus', '"', '"', '3-11 1914', 'Deventer', '"', '', '"', '"', 'apoth. bed.', '"', '"', '18/7 1933 (?)', 'Deventer', '', 'Rozenstr. 3 bij B. Treur (?)'],
        ['5\n[…] 29', '~~"~~', 'Johanna Maria', 'v', 'st dr', '14-9 1912', '"', '"', '', '"', '"', 'fabr. arb. (?)\n~~[…]~~', '15-2 1929', '"', '9/12 29', 'Eig. krt.', '', ''],
        ['6\n[…] 1929', '~~"~~', 'Geertruida Wilhelmina Gerritdina', '', '"', '14-6 1906', '"', '"', '', '"', '"', '—', '28 (?)-9 1929', '"', '12/1 33', 'Apeldoorn', '', ''],
        ['7', '~~"~~', 'Johanna Maria', 'v', 'st d', '14-9 1912', '"', '"', '', '"', '', 'db', '1-3 1930', 'Eigen kaart', '4/1 ’33', 'eig. krt.', '', '']
      ]
    },
    onder: '*) Onder aanduiding van wijk, dorp, gehucht of buurtschap, straat en nummer van het huis, dan wel naam en voorgeschreven kenmerk van het vaartuig of den woonwagen met de gebruikelijke ligplaats of standplaats.',
    uitleg: [
      ['Koppen', 'De gedrukte koppen zijn hier ingekort. Kolom 13, voor een later beroep, is leeg en weggelaten. Een kolom 14 heeft de kaart niet.'],
      ['Doorgehaald', 'Wie van de kaart ging, werd doorgehaald. Johanna Maria kwam in 1930 terug en staat er daarom twee keer op.'],
      ['2e Looi. dwstr.', '2e Looiersdwarsstraat'],
      ['t/h van', 'ten huize van'],
      ['II v + a', 'tweede verdieping, voor en achter'],
      ['Betrekking', 'h is hoofd van het gezin, v is vrouw, st z is stiefzoon, st d en st dr zijn stiefdochter'],
      ['Burg. staat', 'H is gehuwd, W. is weduwe, O is ongehuwd'],
      ['Kerk', 'Ger is gereformeerd, RK. is rooms-katholiek'],
      ['apoth. bed.', 'apothekersbediende'],
      ['db', 'dienstbode'],
      ['eig. krt.', 'eigen kaart: deze persoon kreeg een eigen gezinskaart of kwam daarvandaan']
    ]
  },

  ledenkaart1: {
    soort: 'ledenkaart',
    vakken: [
      { breed: 12, regels: ['{~~6230~~ 10549}', '{1}'], rand: true },
      { breed: 3, titel: 'Naam', naam: 'Jubels' },
      { breed: 4, titel: 'Voornamen', naam: 'Johannes Jacobus' },
      { breed: 2, titel: 'Geboren te', regels: ['{}'] },
      { breed: 3, titel: 'Op', regels: ['{17 ~~Juli 1883~~ Juni 1882}'] },
      { breed: 7, titel: 'Naam der Vrouw', regels: ['Naam: {}', 'Overleden: {}', 'Indien vrouw vakgenoote: Vakgroep {}, No. {}'] },
      { breed: 5, hoog: 2, titel: 'Lidmaatschap', regels: [
        'Lidmaatschap ving aan op {5 December 1898}',
        'Lid van Vakgroep {6}, No. {104}',
        'Op {21 Januari 1902} naar Vakgr. {6}, No. {392}',
        'Op {19 Aug. 1946} naar Vakgr. {6}, No. {1592}',
        'Bedankte op {}, wegens {}',
        'Geschrapt op {December 1900}, wegens {schuld}',
        'Geschrapt op {11 Januari 1923}, wegens {2e lid art. 6}',
        'Weder toegelaten op {21 Januari 1902}. Voorwaarde van weder-toelating: {besl. HB 11-11-01 Vakgr. 6-392}',
        'Weder toegelaten op {17 Maart 1924}. Voorwaarde van weder-toelating: {Nieuw lid}',
        'Vertrok naar {} op {}',
        'Teruggekeerd op {}',
        'Overleden op {}'] },
      { breed: 7, titel: 'Kinderen', regels: ['Naam: {}', 'Geboren: {}', 'Overleden: {}', 'Indien kinderen vakgenooten: Naam {}, Vakgr. {}, No. {}'] },
      { breed: 5, titel: 'Woonplaats', lijst: [
        ['', 'Jac. v. Lennepstr. 171 huis'],
        ['', 'Baliestraat 117 huis'],
        ['', 'Nic. Beetsstraat 41 I'],
        ['', 'Marnixstraat 114 huis'],
        ['', 'Westerkade 2 huis'],
        ['27/6-16', 'Marnixstraat 225 I'],
        ['21/8 20 (?)', 'Marnixstraat 130 III'],
        ['27/5 25', 'Agatha Dekenstr. 7 I'],
        ['22/8 26 (?)', 'Amstelveenscheweg 918 II'],
        ['8/3.27', 'Admiralengracht 144 II'],
        ['23/12 ’27', 'Hornweg 355 D, West (?)'],
        ['24/11.28', 'Adm. de Ruijterweg 310 III'],
        ['5/11.29', 'Adm. de Ruijterweg 298 I'],
        ['16/7 ’30', 'Hazebroekstr. 65 III'],
        ['20/12 32', 'Ag: Dekenstraat 21 III'],
        ['19/8-46', 'Marnixstr. 138 III']] },
      { breed: 7, titel: 'Geschiedenis', regels: ['{Afgeschreven wegens verwaarloozing van het lidmaatschap 17.12.1935}', '{19/8-46 Opnieuw lid.}'] }
    ],
    uitleg: [
      ['Vakgr.', 'vakgroep'],
      ['besl. HB', 'besluit van het hoofdbestuur'],
      ['huis, I, II, III', 'begane grond, eerste, tweede en derde verdieping']
    ]
  },

  ledenkaart2: {
    soort: 'ledenkaart',
    vakken: [
      { breed: 3, titel: 'Naam', naam: 'Jubels.' },
      { breed: 5, titel: 'Voornaam', naam: 'Johannes Jacobus' },
      { breed: 3, titel: 'Geboren', regels: ['{17 Juni 1882}'] },
      { breed: 1, regels: ['{2}'] },
      { breed: 3, hoog: 2, titel: 'Woonplaats', lijst: [
        ['', 'Marnixstr. 138 III'],
        ['13/5-48', 'Westerkade 1 I'],
        ['23/10-51 (?)', 'Da Costastr. 54 I']] },
      { breed: 5, titel: 'Lidmaatschap', regels: [
        'Aanvang lidmaatschap: {19 Aug 1946}',
        'Erboven: {m/r. 5/5-45}',
        'Lid van vakgroep: {6}, No. {1592}, Gem.: {}',
        'op {} vakgr. {} No. {} Gem.: {} (twee lege regels)'] },
      { breed: 4, regels: ['op {} vakgr. {} No. {} Gem.: {} (vier lege regels)'] },
      { breed: 5, titel: 'Datum', lijst: [['29-11-55', 'Overleden']] },
      { breed: 4, titel: 'Datum', regels: ['{}'] },
      { breed: 12, titel: 'Algemeene opmerkingen', regels: ['{Uitk. uitk. fonds N.V.V. f 50.= […] a Wed. v. J. Jubels dd 13/1.56 (?) + uitk. 65 jar. […]}'] }
    ],
    uitleg: [
      ['Gem.', 'gemeente'],
      ['I, III', 'eerste en derde verdieping'],
      ['uitk.', 'uitkering'],
      ['N.V.V.', 'Nederlands Verbond van Vakverenigingen'],
      ['Wed. v.', 'weduwe van']
    ]
  }
};
