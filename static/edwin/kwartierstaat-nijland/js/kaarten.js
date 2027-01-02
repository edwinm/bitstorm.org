/*
 * De gezinskaarten, ledenkaarten, kerkboeken en akten als tekst, overgeschreven van de scans.
 * De sleutels zijn dezelfde als die van 'documenten' in gegevens.js.
 *
 * soort:     'gezinskaart', 'ledenkaart', 'kerkboek' of 'akte'; bepaalt de kleur.
 * vakken:    de vakken van de kaart, op een raster van 12 kolommen:
 *            { breed, hoog, titel, naam, regels: [...], lijst: [[datum, tekst], ...] }
 * tabel:     { titel, kolommen: [[nummer, kop], ...], rijkop, rijen: [[...], ...] }
 *            rijkop is de kolom die de rij benoemt.
 * uitleg:    [[afkorting, betekenis], ...]; komt onder de kaart.
 * De achterzijde van een kaart (meestal adressen) is een vak met een lijst.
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
      { breed: 3, titel: 'Woonplaats', regels: ['{Westerstraat}', 'No. {13}, buurt {OO I}', 't/h van {hs (v. […])}'] },
      { breed: 3, titel: 'Adresverandering', regels: ['1. {[…] ’31 (?)}', '{Bestevaerstraat}', 'No. {111}, buurt {SU}', 't/h van {I Wed. […]}'] },
      { breed: 7, titel: 'Achterzijde: adressen binnen de gemeente', lijst: [
        ['2. […] 31 (?)', '[…]straat 7, buurt SU, t/h van I de Leeuw'],
        ['3. 13/8 1931', 'Adm. de Ruijterweg 22, buurt SU, t/h van II […]'],
        ['4. 30/9 31', 'Van Speykstraat 48, buurt S.V., t/h van 3 hoog […]'],
        ['5. 21/3 1934', 'Jan Evertsenstraat 69, buurt SW […], t/h van III a/ Hartman (?) […]'],
        ['6. 12/5 1934', 'Elandsgracht 69, buurt GG […], t/h van III a'],
        ['7. 30/9 ’35', 'Da Costakade 127 (?), buurt […], t/h van III']] },
      { breed: 5, titel: 'Achterzijde: aantekening', regels: ['{vader Hermanus Hendrikus Nyland, geb. 15-8-79 te Deventer […]}'] }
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
      ['hs, I, II, III a', 'begane grond (huis), eerste, tweede en derde verdieping, achter'],
      ['Datum 1', 'De dag en maand van de eerste adresverandering zijn niet te lezen. Ze liggen vóór 13 augustus 1931, de datum van de derde.'],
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
        'Zie verder ommezijde'] },
      { breed: 6, titel: 'Achterzijde: verhuizingen 3 tot en met 15', lijst: [
        ['3. 23/1 06', 'MM Marnixstr. 279, 1 hoog'],
        ['4. 7/6 [06]', 'ONA Ten Katestraat 88, 1 hoog'],
        ['5. 23/9 (?) 06', 'XX (?) Kinkerstr. 59, 2 hoog'],
        ['6. 22/4 1908', 'ONA J.P. Heijestraat 98, 1 hoog'],
        ['7. 27/7 08', 'XX da Costakade 203, 2 hoog'],
        ['8. 8/4 09', 'XX da Costakade 174, 3 hoog'],
        ['9. 25/1 1910', 'SG Kinkerstraat 13, 2 hoog voor'],
        ['10. 15/8 ’10', 'SF Kinkerstraat 86, 2 hoog'],
        ['11. 3/4 1911', 'SN Jac. v. Lennepstr. 163, huis'],
        ['12. 14/7 1911', 'SO Hasebroekstr. 15, 1 hoog'],
        ['13. 23/2 1912', 'SN Jac. v. Lennepstraat 171, huis'],
        ['14. 26/5 13', 'WB Balistraat 117, huis'],
        ['15. 18/10 ’13', 'SO N. Beetsstraat 47 (?), 1 hoog']] },
      { breed: 6, titel: 'Achterzijde: verhuizingen 16 tot en met 28', lijst: [
        ['16. 18/12 1913', 'OO II Marnixstraat 114, huis rechts'],
        ['17. 1/12 14', 'OO II Westerkade 2, huis'],
        ['18. 14/6 ’16', 'OO Marnixstr. 225, 1 hoog […]'],
        ['19. 17/8 1920', 'NN II Marnixstraat 130, 3 hoog […] kamers'],
        ['20. 19/5 25', 'SO A. Dekenstr. 7, 1 h.'],
        ['21. […] 1926', '[…] Amstelveenscheweg 918, II'],
        ['22. 1/3 1927', 'Admiralengracht 144, II hoog'],
        ['23. 5/12 1927', '355d oud Sl. […] Hornweg, ~~[…]~~'],
        ['24. 19/11 28', 'Adm. de Ruijterweg 310, III'],
        ['25. 28/10 1929', 'ST Adm. de Ruijterweg 298, I'],
        ['26. 10/7 1930', 'SO Hasebroekstraat 65, III'],
        ['27. 13/12 32', 'Ag. Dekenstraat 21, III'],
        ['28. 19/2 38', 'NN I Marnixstr. 138, III links']] }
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
      ['N. Amstel', 'Nieuwer-Amstel, nu Amstelveen'],
      ['XX, OO II', 'lettercode van de buurt'],
      ['oud Sl.', 'waarschijnlijk oud-Sloten: de gemeente Sloten hoorde sinds 1921 bij Amsterdam'],
      ['Huisnummer 47', 'Zijn ledenkaart van de diamantbewerkersbond noemt Nicolaas Beetsstraat 41.']
    ]
  },

  /* De eigen kaart van Bertha: van januari 1932 tot september 1933 woonde zij niet bij haar ouders. */
  bertha: {
    soort: 'gezinskaart',
    vakken: [
      { breed: 4, naam: 'Jubels', regels: ['{D.C. 31/34}'] },
      { breed: 2, titel: 'Voornamen', regels: ['1. {Bertha}', '2. {Cornelia}'] },
      { breed: 3, titel: 'Woonplaats', regels: ['{Nwe Leliestraat}', 'No. {58}, buurt {MM I}', 't/h van {I Verschuren}'] },
      { breed: 3, titel: 'Adresverandering', regels: ['1. {20/12 32}', '{Hasebroekstr.}', 'No. {51}, buurt {SO I}', 't/h van {I […]}'] },
      { breed: 12, titel: 'Achterzijde: adressen binnen de gemeente', lijst: [
        ['2. 18-2-33', 'P.C. Hooftstraat 51, buurt O.C II, t/h van Chr. Elzinga']] }
    ],
    tabel: {
      titel: 'Persoon op de gezinskaart van Bertha Cornelia Jubels',
      kolommen: [[null, 'Nr.'], [null, 'Naam'], [null, 'Voornamen'], [null, 'S.'], [null, 'Verh.'], [null, 'Geboorte'], [null, 'Plaats'], [null, 'Burg. St.'],
        [null, 'K.'], [null, 'Nat.'], [null, 'Beroep'], [null, 'Van waar'], [null, 'Waarheen'], [null, 'O.'], [null, 'Aanmerk.']],
      rijkop: 2,
      rijen: [
        ['1', '~~Jubels~~', 'Bertha Cornelia', 'V', '', '12-8 1910', 'A’dam', '', 'NH', 'ned', 'ddb',
          '25-1 32\nJohannes Jacobus Jubels 82', '13/9 (?) 33\nJoh. Jac. Jubels 82', '', '']
      ]
    },
    uitleg: [
      ['Van waar', 'Zij kwam van de kaart van haar vader, geboren in 1882, en ging daar in september 1933 weer naar terug.'],
      ['ddb', 'dagdienstbode'],
      ['t/h van', 'ten huize van'],
      ['I', 'eerste verdieping'],
      ['S.', 'sekse: V is vrouw'],
      ['Plaats', 'Op de kaart staat één kop, Geboorte, boven de datum en de plaats.'],
      ['K.', 'kerk: NH is Nederlands-hervormd'],
      ['ned', 'stempel: Nederlandse nationaliteit'],
      ['O.', 'overleden']
    ]
  },

  jubels1854: {
    soort: 'gezinskaart',
    vakken: [
      { breed: 3, titel: 'Ingeschreven', regels: ['Ring {5}, Buurt {MM}, Deel {308 D}, Fo. {124}', '{Marnix}straat No. {279}', 't/h van {}'] },
      { breed: 4, titel: 'Naam', naam: 'Jubels', regels: ['{D.C. 31/34}', '{[…]}'] },
      { breed: 2, titel: 'Voornamen', regels: ['1. {Johannes}', '2. {Jacobus}'] },
      { breed: 3, titel: 'Verhuizingen binnen de gemeente', regels: [
        '1. {9/10 1893}, {NN 3e Egelantiersdw.str.} No. {11}, Dl. {80}, Fo. {127 (?)}, t/h van {}',
        '2. {7/5 ’94}, {NN 3e (?) Egelantiersdw.str.} No. {1}, Dl. {80}, Fo. {1}, t/h van {}',
        'Zie verder ommezijde'] },
      { breed: 6, titel: 'Achterzijde: verhuizingen 3 tot en met 12', lijst: [
        ['3. 19/4 95', 'XX J. v. Lennepstr. 416'],
        ['4. 15/6 96', 'KK Bilderdijkkade 84'],
        ['5. 2/1 97', 'OO Westerstraat 95'],
        ['6. 3/5 97 (?)', 'QQ Marnixstraat 177'],
        ['7. 7/3 98', 'OO Lijnbaansgracht 74, 2 hoog'],
        ['8. 8/6 98', 'MM Nieuwe Leliestr. 80, 3 hoog'],
        ['9. 20/11 99', 'QQ Marnixstraat 67, 1 v.'],
        ['10. 10/4 190[…]', 'NN Marnixstr. 249, 1 hoog rechts'],
        ['11. 15/4 02', 'WW Fagelstraat 50, 1 hoog'],
        ['12. 8/3 04', 'KK J. v. Lennepstr. 116 (?), 3 h. voor']] },
      { breed: 6, titel: 'Achterzijde: verhuizingen 13 tot en met 22', lijst: [
        ['13. 7/1 05', 'ONA Kinkerstr. 169, 1 h. v.'],
        ['14. Corr. 3/4 05', 'ONA Kinkerstr. 171, 1 hoog'],
        ['15. 5/7 05', 'ONA Borgerstraat 61, 1 hoog'],
        ['16. 27/3 06', 'MM Marnixstraat 271, 1 hoog'],
        ['17. 16/5 06', 'ONA Kinkerstraat 332, 1 hoog'],
        ['18. ~~[…]/6 06~~', '~~ONA Ten Katestraat […]~~'],
        ['19. 12/6 06', 'MM Marnixstraat 271, 1 hoog'],
        ['20. 22/11 07', 'WW v. Oldenb. straat 90, t/h van Alberdingk'],
        ['21. 16/5 (?) 1908', 'NN Marnixstr. 247, huis […]'],
        ['22. 18/10 1909', 'OO II Marnixstraat 223, 2 hoog kamer 38']] }
    ],
    tabel: {
      titel: 'Personen op de gezinskaart van Jubels, geboren in 1854',
      kolommen: [[null, 'Nr.'], [2, 'Naam'], [3, 'Voornamen'], [4, 'Geslacht'], [5, 'Relatie'], [6, 'Geboren'], [7, 'Geboorteplaats'], [8, 'Kerk'],
        [9, 'Burg. staat'], [10, 'Sinds'], [11, 'Beroep'], [12, 'Ingeschreven'], [13, 'Van waar'], [14, 'Vertrokken'], [15, 'Waarheen'],
        [16, 'Overleden'], [17, 'Aanmerkingen']],
      rijkop: 2,
      rijen: [
        ['1', '~~Jubels~~', 'Johannes Jacobus', 'M', 'H', '20 Jan 1854', 'Amsterdam', 'NH', '~~H~~\nW', '30/7 79\nalhier',
          '[…]kistenmaker\n~~Bakker~~\n~~pakhuisknecht (?)~~\n[…]NTE', '[…] 89', '273/218', '', '', '2[…].5.1931', 'BZ (?)'],
        ['2', '~~Beekman~~', 'Maria Susanna', 'v', 'v', '14 Aug 1855', '"', '"', '"', '"', '[…]', '"', '"', '', '', '22.6 1924', 'Bg'],
        ['3', '~~Jubels~~', 'Willem', 'M', 'Z', '8 Juni 1880', '"', '"', '', '', 'diamantslijper', '"', '"', '14/11 03 (?)', 'Eigen kaart J 17/78', '', ''],
        ['4', '~~"~~', 'Johannes Jacobus', '"', '"', '17 Juni 1882', '"', '"', '', '', 'diamantslijper', '"', '"', '28/12 04', 'Eigen kaart C 19/45', '', ''],
        ['5', '~~"~~', 'Maria', 'v', 'D', '8 Mei 1890', '"', '"', '', '', '', '', '', '', '', '9 Juli 1907', ''],
        ['6', '~~"~~', 'Adriana Maria', '"', '"', '22 Mrt 1892', '"', '"', '', '', '', '', '', '', '', '11 Apr 92', ''],
        ['7', '~~"~~', 'Anna Susanna', 'v', 'D', '12 Oct 1894', '"', '"', '', '', 'Zonder', '', '', '', '', '26.1 1922', ''],
        ['8', '~~"~~', 'Hermanus Hendrikus', 'M', 'Z', '27/9 97', '"', '"', '', '', '', '', '', '', '', '22/[…] 98', ''],
        ['9', '~~"~~', 'Willem', 'm', 'zn', '8/6 1880', '"', '"', '', '', '', '3/12 04', 'v. Eigen kaart J 17/78', '7/12 1904', 'Eigen kaart J 23/173', '', '']
      ]
    },
    uitleg: [
      ['Koppen', 'Op de kaart hebben de kolommen alleen een nummer. De namen erbij zijn voor deze site toegevoegd.'],
      ['Doorgehaald', 'Wie van de kaart ging of overleed, werd doorgehaald. Zoon Willem kwam in december 1904 een paar dagen terug en trouwde daarna. Daarom staat hij er twee keer op.'],
      ['Burg. staat', 'H is gehuwd. De H is vervangen door W, weduwnaar, na het overlijden van zijn vrouw in 1924.'],
      ['Sterfdatum', 'De dag van overlijden in mei 1931 is niet zeker: 23, 25 of 27.'],
      ['Verhuizing 18', 'Dit is de verhuizing van zoon Johannes Jacobus. Die staat op zijn eigen kaart bij 7 juni 1906 en is hier doorgehaald.'],
      ['Van waar', '273/218 is deel en blad van het vorige bevolkingsregister'],
      ['Dl., Fo.', 'deel en folio (bladzijde) van het bevolkingsregister'],
      ['t/h van', 'ten huize van'],
      ['h. v.', 'hoog voor'],
      ['Corr.', 'correctie'],
      ['XX, ONA', 'lettercode van de buurt'],
      ['Relatie', 'H is hoofd van het gezin, v is vrouw, Z en zn zijn zoon, D is dochter'],
      ['Kerk', 'NH is Nederlands-hervormd'],
      ['Eigen kaart', 'deze persoon kreeg een eigen gezinskaart'],
      ['v. Oldenb. straat', 'Van Oldenbarneveldtstraat']
    ]
  },

  jurgens1847: {
    soort: 'gezinskaart',
    vakken: [
      { breed: 3, titel: 'Ingeschreven', regels: ['Ring {4 (?)}, Buurt {HH}, Deel {316 (?)}, Fo. {10[…]}', '{Passeerder}gracht No. {13}', 't/h van {}'] },
      { breed: 4, titel: 'Naam', naam: 'Jurgens', regels: ['{I – II}', '{D.C. 31-34}'] },
      { breed: 2, titel: 'Voornamen', regels: ['1. {Leendert}'] },
      { breed: 3, titel: 'Verhuizingen binnen de gemeente', regels: [
        '1. {[…]/3 97}, {[…] Kinkerstraat} No. {248 (?)}, Dl. {[…]}, Fo. {[…]}, t/h van {[…] hoog}',
        '2. {11/2 99}, {HH da Costakade} No. {141}, Dl. {16}, Fo. {194}, t/h van {3 hoog}',
        'Zie verder ommezijde'] },
      { breed: 12, titel: 'Achterzijde: verhuizingen binnen de gemeente', lijst: [
        ['3. 8/9 1902', 'FF Elandsstraat 160, huis'],
        ['4. 22/5 03', 'GG Elandsgracht 142, 2 hoog'],
        ['5. 8/4 (?) 05', 'GG Elandsgracht 140, 2 hoog'],
        ['6. 31/7 06', 'KK J. v. Lennepstraat 67 (?), 2 hoog'],
        ['7. 5/2 09', 'ONA Kanaalstraat 68 (?), 1 hoog'],
        ['8. 3/3 09', '~~[…]~~ da Costakade 105, 1 hoog'],
        ['9. 7/6 1911', 'da Costakade 125, ~~1 hoog~~ huis'],
        ['10. 13/7 (?) 32', 'Orteliusstraat 323 (?), huis']] }
    ],
    tabel: {
      titel: 'Personen op de eerste gezinskaart van Jurgens',
      kolommen: [[null, 'Nr.'], [2, 'Naam'], [3, 'Voornamen'], [4, 'Geslacht'], [5, 'Relatie'], [6, 'Geboren'], [7, 'Geboorteplaats'], [8, 'Kerk'],
        [9, 'Burg. staat'], [10, 'Sinds'], [11, 'Beroep'], [12, 'Ingeschreven'], [13, 'Van waar'], [14, 'Vertrokken'], [15, 'Waarheen'],
        [16, 'Overleden'], [17, 'Aanmerkingen']],
      rijkop: 2,
      rijen: [
        ['1', '~~Jurgens~~', 'Leendert', 'M', 'H', '13 (?) Sept 1847', 'Amsterdam', 'NH', 'H', '10/9 1873\nAmsterdam', '~~[…]~~', '1/4 1891', '681/9', '', '', '3.12.1931', 'opg. B.S.'],
        ['2', '~~Nolden v/der~~', 'Sophia Wilhelmina', 'v', 'v', '23 (?) dec 1852', '"', '"', '"\nW', '"', '', '"', '"', '31/7 (?) 33', 'Haarlem\nPensioenraad', '', 'Van ’t Hoffstr. 105'],
        ['3', '~~Jurgens~~', 'Leendert', 'M', 'Z', '7 Maart 1874', '"', '"', '', '', '~~gasfitter (?)~~\n~~[…]~~', '"', '"', '"', '"', '', '"'],
        ['4', '~~"~~', 'Sophia Wilhelmina', 'v', 'd', '15 April 1876', '"', '"', '', '', '', '"', '"', '27/4 05', 'Lodewijk Franciscus van Rooijen 1879', '', ''],
        ['5', '~~"~~', 'Maria Sophia', '"', '"', '14 dec 1880', '"', '"', '', '', '', '"', '"', '[…] 1900', 'eigen kaart', '', ''],
        ['6', '~~"~~', 'Louisa Geertruida', '"', '"', '5 oct 1882', '"', '"', '', '', '', '"', '"', '[…] 99', 'Eigen krt', '', ''],
        ['7', '~~Jurgens~~', 'Anna Margaretha', '"', '"', '15 April 1884', '"', '"', '', '', '', '"', '"', '23/12 1919 (?)', 'Eig. krt B 26/137', '', ''],
        ['8', '~~"~~', 'Engelina', '"', '"', '19 nov 1886', '"', '"', 'H', '31/12 08', '', '"', '"', '11/2 09', 'Hendrik Reinhard Kop', '', ''],
        ['9', '~~"~~', 'Albert', 'M', 'Z', '29 dec 1890', '"', '"', '', '', '', '"', '"', '24/3 19', 'Eig. kaart Z 17/169', '', ''],
        ['10', '~~"~~', 'Bertha Cornelia', 'V', 'D', '3 Feb 1893', '"', '"', 'H', '21-7 21', '', '', '', '27/7 21', 'Roelof van Bunnik ’94 C 16/154', '', ''],
        ['11', '~~"~~', 'Maria Sophia', 'v', 'd', '14/12 80', '"', '', '', '', '', '21/2 1902', 'Eigen kaart', '28/12 04', 'eig. kaart K 44/127', '', ''],
        ['12', '~~Nolden v/der~~', 'Geertruida Susanna', '', 'nicht', '12/11 85', '"', '', '', '', '', '14/[…] 1905', 'Nolden v. der Ferdinand Nic.', '6/[…] 06', 'Hermanus Jacobus Gerardus Bleekemolen K 15/151', '', '']
      ]
    },
    uitleg: [
      ['Koppen', 'Op de kaart hebben de kolommen alleen een nummer. De namen erbij zijn voor deze site toegevoegd.'],
      ['I – II', 'Het gezin heeft twee kaarten: wie na 1907 terugkwam, staat op de tweede.'],
      ['Doorgehaald', 'Wie van de kaart ging of overleed, werd doorgehaald. Maria Sophia kwam in 1902 terug en staat er daarom twee keer op.'],
      ['Nicht', 'Geertruida Susanna was een dochter van Ferdinand Nicolaas van der Nolden, een halfbroer van de moeder.'],
      ['Van waar', '681/9 is deel en blad van het vorige bevolkingsregister'],
      ['Dl., Fo.', 'deel en folio (bladzijde) van het bevolkingsregister'],
      ['opg. B.S.', 'opgave van de burgerlijke stand'],
      ['Pensioenraad', 'stempel: de Pensioenraad ging over de pensioenen van overheidspersoneel'],
      ['t/h van', 'ten huize van'],
      ['FF, ONA', 'lettercode van de buurt'],
      ['Relatie', 'H is hoofd van het gezin, v is vrouw, Z is zoon, d is dochter'],
      ['Kerk', 'NH is Nederlands-hervormd'],
      ['Burg. staat', 'H is gehuwd, W is weduwe'],
      ['Eig. krt', 'eigen kaart: deze persoon had ook een eigen gezinskaart']
    ]
  },

  jurgens1847b: {
    soort: 'gezinskaart',
    vakken: [
      { breed: 3, titel: 'Ingeschreven', regels: ['Buurt {}, Deel {}, Fo. {}', 't/h van {}'] },
      { breed: 4, titel: 'Naam', naam: 'Jurgens', regels: ['{II}'] },
      { breed: 2, titel: 'Voornamen', regels: ['{Leendert}', '{12 (?)-9-47}'] },
      { breed: 3, titel: 'Verhuizingen binnen de gemeente', regels: ['1. {}', '2. {}', 'Zie verder ommezijde'] }
    ],
    tabel: {
      titel: 'Personen op de tweede gezinskaart van Jurgens',
      kolommen: [[1, 'Nr.'], [2, 'Naam'], [3, 'Voornamen'], [4, 'Geslacht'], [5, 'Relatie'], [6, 'Geboren'], [7, 'Geboorteplaats'], [8, 'Kerk'],
        [9, 'Burg. staat'], [10, 'Sinds'], [11, 'Beroep'], [12, 'Ingeschreven'], [13, 'Van waar'], [14, 'Vertrokken'], [15, 'Waarheen'],
        [16, 'Overleden'], [17, 'Aanmerkingen']],
      rijkop: 2,
      rijen: [
        ['1', '~~Nolden van der~~', 'Geertruida Suzanna', 'v', 'nt', '12/11 ’85', 'Amst', 'NH', '', '', 'costuumnaaister (?)', '22/8 07', 'Hermanus Jacobus […] Bleekemolen K 15/151', '29/12 (?) 09', 'Eigen kaart […]', '', ''],
        ['2', '~~Jurgens~~', 'Louisa Geertruida', '', 'D', '5/10 1882', '"', 'NH', '', '', 'strijkster', '2/9 07', 'Ambtshalve (?)', '30/4 1908', 'Leonardus Joh. Hend. Fransen', '', '[…] 1899/1900'],
        ['3', '~~Kop~~', 'Hendrik Reinhard', 'M', 'beh. z', '29/11.84', '"', 'DG', 'H', '31/12 08', 'kantoorbediende', '31/12 08', 'Eigen kaart', '11/2 09', 'Eigen kaart H 39/202', '', ''],
        ['4\n[…] 14', '~~Fransen~~', 'Leonardus Johannes Henderikus', 'm', 'schoonz.', '27/12 1883', 'N. Amstel', 'NH', 'H', '', 'barbier (O)', '19/3 1914', 'Sloten (N.H.)', '22/4 14', 'Leonardus Johannes Hendk. Fransen', '', ''],
        ['5', '~~Jurgens~~', 'Louisa Geertruida', 'v', 'd', '5/10 1882', 'Amsterdam', '"', '"', '', '', '"', '"', '"', '"', '', ''],
        ['6', '~~Fransen~~', 'Leendert', 'm', 'kl. z.', '12/3 1909', '"', '"', '', '', '', '"', '"', '"', '"', '', ''],
        ['7', '~~"~~', 'Annegje (?) Marianna Cornelia', 'v', 'kl. d.', '24/1 1912', 'Sloten (N.H.)', '"', '', '', '', '"', '"', '"', '"', '', ''],
        ['8', '~~"~~', 'Antonius Johannes', 'm', 'kl. z.', '8/10 (?) 1913', '"', '"', '', '', '', '"', '"', '"', '"', '', ''],
        ['9', '~~Jurgens~~', 'Anna Margaretha', 'v', 'd.', '15-4 1884', 'A’dam', 'NH', '', '', '[…]', '14-12 1920', 'Eigen kaart B 26/137', '31-7 1933', 'Haarlem', '', 'Van ’t Hoffstr. 105']
      ]
    },
    uitleg: [
      ['Koppen', 'Op de kaart hebben de kolommen alleen een nummer. De namen erbij zijn voor deze site toegevoegd.'],
      ['Wie is wie', 'Dit zijn mensen die vanaf 1907 bij Leendert en Sophia inwoonden: een nicht, twee dochters, twee schoonzoons en drie kleinkinderen.'],
      ['Doorgehaald', 'Wie van de kaart ging, werd doorgehaald. Louisa Geertruida trouwde in 1908 en woonde in 1914 een maand met haar gezin bij haar ouders in. Daarom staat zij er twee keer op.'],
      ['Relatie', 'nt is nicht, D is dochter, beh. z is behuwdzoon (schoonzoon), schoonz. is schoonzoon, kl. z. en kl. d. zijn kleinzoon en kleindochter'],
      ['Ambtshalve', 'ingeschreven door de gemeente zelf, zonder aangifte'],
      ['Sloten (N.H.)', 'Sloten in Noord-Holland, nu een deel van Amsterdam'],
      ['N. Amstel', 'Nieuwer-Amstel, nu Amstelveen'],
      ['Kerk', 'NH is Nederlands-hervormd, DG is doopsgezind'],
      ['Burg. staat', 'H is gehuwd'],
      ['(O)', 'ondergeschikte: werkte in loondienst']
    ]
  },

  plijter: {
    soort: 'gezinskaart',
    vakken: [
      { breed: 3, titel: '1e Woonplaats*)', regels: ['Buurt {MM I}', '{Egelantiersgr. 211}', 't/h van {2 hoog}'] },
      { breed: 4, naam: 'Plijter', regels: ['{D.C. 31/34}'] },
      { breed: 2, titel: 'Voornamen', regels: ['1. {Martinus}'] },
      { breed: 3, titel: 'Adressen binnen de gemeente', regels: ['1. {27/5 1929}', '{2e Looi. dwstr.}', 'No. {16}, buurt {GG I}', 't/h van {II v + a}', 'Zie verder ommezijde'] },
      { breed: 12, titel: 'Achterzijde: adressen binnen de gemeente', lijst: [
        ['2. 15/8 1929', 'Laurierstraat 6, buurt EE I, t/h van I achter'],
        ['3. 19-5 31', 'Passeerdersstraat 41, buurt HH I a, t/h van I a']] }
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
      ['II v + a, I a', 'tweede verdieping, voor en achter; eerste verdieping, achter'],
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
  },

  doop1787: {
    soort: 'kerkboek',
    vakken: [
      { breed: 2, titel: 'Datum', regels: ['{6ta Martii}'] },
      { breed: 8, titel: 'Inschrijving', regels: [
        '{Gerardus F. L. Gerardi Gerardi et}',
        '{Gerardæ Gerardi aan de Reuneboom}',
        '{levante Theodora Gerardi Matre}',
        '{Matris.}'] },
      { breed: 2, titel: 'Buurtschap', regels: ['{Tongeren}'] },
      { breed: 12, titel: 'Vertaling uit het Latijn', regels: [
        '6 maart. Gerardus, wettige zoon van Gerardus Gerardi en Gerarda Gerardi aan de Reuneboom. Ten doop gehouden door Theodora Gerardi, de moeder van de moeder. Tongeren.'] }
    ],
    uitleg: [
      ['Koppen', 'In het doopboek staan geen koppen. Die zijn voor deze site toegevoegd, net als de vertaling. Het jaar 1787 staat bovenaan de bladzijde.'],
      ['Gerardus', 'Latijnse vorm van Gerrit. De pastoor schreef de voornamen in het Latijn.'],
      ['Gerardi', 'vadersnaam: kind van Gerardus, in het Nederlands Gerrits of Gerritsen'],
      ['F. L.', 'filius legitimus: wettige zoon'],
      ['levante', 'degene die het kind boven de doopvont hield'],
      ['Theodora Gerardi', 'zijn grootmoeder Derkje Berends. De pastoor gaf haar hier de vadersnaam van haar man, Gerrit Hermsen, of vergiste zich. Bij andere kinderen noemt hij haar Theodora Bernardi.'],
      ['Matre Matris', 'de moeder van de moeder, dus zijn grootmoeder'],
      ['Reuneboom', 'de Runneboom, waar het gezin woonde en waar de familienaam vandaan komt']
    ]
  },

  /* ---------- Kerkboeken van Raalte, Olst en Colmschate (Van Papier Naar Digitaal) ---------- */

  doop1794: {
    soort: 'kerkboek',
    vakken: [
      { breed: 2, titel: 'Datum', regels: ['{10ma}', '{Decemb.}'] },
      { breed: 8, titel: 'Inschrijving', regels: [
        '{Gerardus. F. L. Wilhelmi}',
        '{Lamberti et Joannæ Henrici}',
        '{lev. Wilhelminá Henrici aan Nijland}'] },
      { breed: 2, titel: 'Buurtschap', regels: ['{Lottenberg}'] },
      { breed: 12, titel: 'Vertaling uit het Latijn', regels: [
        '10 december. Gerardus, wettige zoon van Wilhelmus Lamberti en Joanna Henrici. Ten doop gehouden door Wilhelmina Henrici. Aan Nijland. Luttenberg.'] }
    ],
    uitleg: [
      ['Koppen', 'In het doopboek staan geen koppen. Die zijn voor deze site toegevoegd, net als de vertaling. Het jaar is 1794.'],
      ['Gerardus', 'Latijnse vorm van Gerrit. Later heette hij ook Gradus.'],
      ['F. L.', 'filius legitimus: wettige zoon'],
      ['Lamberti', 'vadersnaam: zoon van Lambert'],
      ['Henrici', 'vadersnaam: dochter van Hendrik'],
      ['lev.', 'levante: degene die het kind boven de doopvont hield'],
      ['Nijland', 'het erf waar het gezin woonde en waar de familienaam vandaan komt'],
      ['Lottenberg', 'Luttenberg, een buurtschap bij Raalte']
    ]
  },

  doop1790: {
    soort: 'kerkboek',
    vakken: [
      { breed: 3, titel: 'Kantlijn', regels: ['{ex}', '{Santkamp}', '{in}', '{Welsum}'] },
      { breed: 9, titel: 'Inschrijving', regels: [
        '{6 octobris Bapta est Joanna, Pater}',
        '{Jan Jansen, Mater Gerrigen Jansen}',
        '{Matrina Gertruidt Wilmsen.}',
        '{Nederhoff (?)}'] },
      { breed: 12, titel: 'Vertaling uit het Latijn', regels: [
        'Van Santkamp in Welsum. Op 6 oktober is Joanna gedoopt. Vader Jan Jansen, moeder Gerrigen Jansen, doopmoeder Gertruidt Wilmsen. Nederhoff.'] }
    ],
    uitleg: [
      ['Koppen', 'In het doopboek staan geen koppen. Die zijn voor deze site toegevoegd, net als de vertaling. Het jaar is 1790.'],
      ['Bapta', 'baptizata: gedoopt'],
      ['Santkamp', 'het erf waar het gezin woonde en waar de familienaam vandaan komt'],
      ['Matrina', 'doopmoeder (peettante)'],
      ['Nederhoff', 'waarschijnlijk de woonplaats of de achternaam van de doopmoeder']
    ]
  },

  trouw1784: {
    soort: 'kerkboek',
    vakken: [
      { breed: 2, titel: 'Datum', regels: ['{6ta}', '{junij}'] },
      { breed: 8, titel: 'Inschrijving', regels: [
        '{juncti sunt Wilhelmus Lamberti}',
        '{viduus op t’ Nijlant en Joanna}',
        '{Henrici testibus Catharina Hampsink}',
        '{uxore Gerhardi Waanders et E Beumers}'] },
      { breed: 2, titel: 'Buurtschap', regels: ['{Lottenberg}'] },
      { breed: 12, titel: 'Vertaling uit het Latijn', regels: [
        '6 juni. Getrouwd zijn Wilhelmus Lamberti, weduwnaar, op ’t Nijlant, en Joanna Henrici. Getuigen waren Catharina Hampsink, vrouw van Gerhardus Waanders, en E. Beumers. Luttenberg.'] }
    ],
    uitleg: [
      ['Koppen', 'In het trouwboek staan geen koppen. Die zijn voor deze site toegevoegd, net als de vertaling. Het jaar is 1784.'],
      ['Lamberti', 'vadersnaam: zoon van Lambert'],
      ['Henrici', 'vadersnaam: dochter van Hendrik'],
      ['viduus', 'weduwnaar. Zijn eerste vrouw was Hermina Everardi.'],
      ['Nijlant', 'het erf waar Wilhelmus woonde en waar de familienaam Nijland vandaan komt'],
      ['Lottenberg', 'Luttenberg, een buurtschap bij Raalte']
    ]
  },

  overlijden1810: {
    soort: 'akte',
    vakken: [
      { breed: 3, titel: 'Datum', regels: ['{aangegeven}', '{de 28. Febr.}', '{1810}'] },
      { breed: 9, titel: 'Aangifte', regels: [
        '{Het Lijk van Janna Nijland}',
        '{in Luttenberg oud 50 (?) jaar}',
        '{Nalatend 5 kinder alle ongehuwd}'] }
    ],
    uitleg: [
      ['Koppen', 'In het register staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['Nijland', 'het erf waar Janna woonde. Haar eigen naam was Hendriks of Klink.'],
      ['50', 'Het tweede cijfer is onduidelijk. 58 jaar kan niet: haar jongste kind is in 1803 gedoopt.'],
      ['Waarom zij?', 'Haar man Marten, die op het erf Nijland woonde, hertrouwde ruim drie maanden later als weduwnaar van Joanna Henrici.']
    ]
  },

  trouw1776: {
    soort: 'kerkboek',
    vakken: [
      { breed: 2, titel: 'Datum', regels: ['{12}'] },
      { breed: 8, titel: 'Inschrijving', regels: [
        '{Conjuncti sunt Gerardus}',
        '{Gerardi op de Keijser, et Gerarda}',
        '{Gerardi aan Scholtmanshuis,}',
        '{testibus Antonia Sorore Sponsæ,}',
        '{et Elisabetha hoenderlaage.}'] },
      { breed: 2, titel: 'Buurtschap', regels: ['{assen}', '{dorper}', '{hoek}'] },
      { breed: 12, titel: 'Vertaling uit het Latijn', regels: [
        '12 mei. Getrouwd zijn Gerardus Gerardi op de Keijser en Gerarda Gerardi aan Scholtmanshuis. Getuigen waren Antonia, de zus van de bruid, en Elisabetha Hoenderlaage. Assendorperhoek.'] }
    ],
    uitleg: [
      ['Koppen', 'In de inschrijving staan geen koppen. Die zijn voor deze site toegevoegd, net als de vertaling. Bovenaan de bladzijde staat ‘1776 Majus’: mei 1776.'],
      ['Gerardi', 'vadersnaam: kind van Gerardus, in het Nederlands Gerrits of Gerritsen'],
      ['Keijser', 'het erf van de bruidegom. Zijn zoon Gerrit heet daarom in 1823 Keijzer.'],
      ['Scholtmanshuis', 'het erf van de bruid, ook de Schoot genoemd. Daar komt de naam Schoots vandaan.'],
      ['Sorore Sponsæ', 'de zus van de bruid'],
      ['assen dorper hoek', 'Assendorperhoek: de hoek bij Assendorp, een buurtschap bij Raalte']
    ]
  },

  trouw1789: {
    soort: 'kerkboek',
    vakken: [
      { breed: 3, titel: 'Datum', regels: ['{Die}', '{18va}', '{octobris}'] },
      { breed: 9, titel: 'Inschrijving', regels: [
        '{Matrimonio juncti sunt}',
        '{Jan Jansen Santkamp,}',
        '{et Gerritjen Jansen van}',
        '{de groote Lippe. testibus}',
        '{Gerhardo Eskens et Anna (?)}',
        '{van Alstede.}'] },
      { breed: 12, titel: 'Vertaling uit het Latijn', regels: [
        'Op 18 oktober zijn in het huwelijk verbonden Jan Jansen Santkamp en Gerritjen Jansen van de Groote Lippe. Getuigen waren Gerhardus Eskens en Anna van Alstede.'] }
    ],
    uitleg: [
      ['Koppen', 'In het trouwboek staan geen koppen. Die zijn voor deze site toegevoegd, net als de vertaling. Het jaar is 1789.'],
      ['Jansen', 'vadersnaam: kind van Jan. Bruid en bruidegom hadden allebei een vader die Jan heette.'],
      ['Santkamp', 'een erf in Welsum, bij Olst'],
      ['de groote Lippe', 'een erf in Averlo, bij Deventer. Later heet de bruid Lipman.']
    ]
  },

  trouw1790: {
    soort: 'kerkboek',
    vakken: [
      { breed: 3, titel: 'Datum', regels: ['{8 April}'] },
      { breed: 9, titel: 'Inschrijving', regels: [
        '{Teunis Velthuijs J.M. in Hengvorden}',
        '{Maria van der Haar J.D. in Olst. — 0}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd. Boven de bladzijde staat: ‘1790 Persoonen ten huwelijk ingetekend’. De datum is dus die van de inschrijving, niet van de trouwdag.'],
      ['J.M.', 'jongeman: nog niet eerder getrouwd'],
      ['J.D.', 'jongedochter: nog niet eerder getrouwd'],
      ['Hengvorden', 'Hengforden, een buurtschap bij Olst']
    ]
  },

  doop1762t: {
    soort: 'kerkboek',
    vakken: [
      { breed: 2, titel: 'Datum', regels: ['{7}', '{—}'] },
      { breed: 3, titel: 'Kind', regels: ['{Hendrikus}', '{Tonis}'] },
      { breed: 3, titel: 'Vader', regels: ['{Herman Jacobs}', '{Lammert Tonis}'] },
      { breed: 4, titel: 'Moeder', regels: ['{Hendrina Gerrits}', '{Jennigjen Jansen}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd. De bladzijde gaat over februari 1762.'],
      ['Eerste regel', 'Hendrikus is een kind uit een ander gezin. Zijn regel staat erbij omdat de datum daar staat.'],
      ['—', 'dezelfde datum als de regel erboven: 7 februari'],
      ['Tonis', 'andere vorm van Teunis. Waarschijnlijk is hij Teunis Veldhuis.'],
      ['Lammert Tonis', 'Tonis is hier een vadersnaam: Lammert, zoon van Teunis']
    ]
  },

  doop1762l: {
    soort: 'kerkboek',
    vakken: [
      { breed: 2, titel: 'Datum', regels: ['{22.}'] },
      { breed: 10, titel: 'Inschrijving', regels: [
        '{Baptizata est Gerarda filia Legitima}',
        '{Joannis Lipman et Joanna Lipman.}',
        '{Suscepit Antonia Malberg. Ex Overloo.}'] },
      { breed: 12, titel: 'Vertaling uit het Latijn', regels: [
        '22 maart. Gedoopt is Gerarda, wettige dochter van Joannes Lipman en Joanna Lipman. Ten doop gehouden door Antonia Malberg. Uit Averlo.'] }
    ],
    uitleg: [
      ['Koppen', 'In het doopboek staan geen koppen. Die zijn voor deze site toegevoegd, net als de vertaling. De bladzijde gaat over maart 1762.'],
      ['Afschrift', 'Dit is een later afschrift van het doopboek. De index op een ander exemplaar noemt de moeder Jenneke Jans.'],
      ['Gerarda', 'Latijnse vorm van Gerritje. Waarschijnlijk is zij de Gerritje Jansen die in 1789 trouwde.'],
      ['Suscepit', 'heeft opgenomen: hield het kind boven de doopvont'],
      ['Overloo', 'Averlo, een buurtschap bij Deventer']
    ]
  },

  trouw1760: {
    soort: 'kerkboek',
    vakken: [
      { breed: 2, titel: 'Datum', regels: ['{Augustus}', '{10}'] },
      { breed: 10, titel: 'Inschrijving', regels: [
        '{Matrimonio juncti St joes lipman}',
        '{in overloo, et jenneke veltkamp uijt}',
        '{hete coram testib-}'] },
      { breed: 12, titel: 'Vertaling uit het Latijn', regels: [
        '10 augustus. In het huwelijk verbonden zijn Joannes Lipman in Averlo en Jenneke Veltkamp uit Heeten, in het bijzijn van getuigen.'] }
    ],
    uitleg: [
      ['Koppen', 'In de inschrijving staan geen koppen. Die zijn voor deze site toegevoegd, net als de vertaling. Het jaar is 1760.'],
      ['St', 'sunt: zijn'],
      ['joes', 'Joannes, in het Nederlands Jan'],
      ['overloo', 'Averlo, een buurtschap bij Deventer'],
      ['hete', 'Heeten, een dorp bij Raalte'],
      ['testib-', 'testibus: getuigen. De pastoor schreef hun namen niet op.']
    ]
  },

  trouw1817: {
    soort: 'kerkboek',
    vakken: [
      { breed: 2, titel: 'Datum', regels: ['{1817. Maart}', '{1.}'] },
      { breed: 10, titel: 'Inschrijving', regels: [
        '{Eimert Koolman ex Lichtenvoorde}',
        '{et}',
        '{Gerharda Lipman vidua Georgii}',
        '{Gardener ex Colmschate}',
        '{testibus Maria Hensen (?) et Maria Willemsen}'] },
      { breed: 12, titel: 'Vertaling uit het Latijn', regels: [
        '1 maart 1817. Eimert Koolman uit Lichtenvoorde en Gerharda Lipman, weduwe van Georgius Gardener, uit Colmschate. Getuigen waren Maria Hensen (?) en Maria Willemsen.'] }
    ],
    uitleg: [
      ['Koppen', 'In de inschrijving staan geen koppen. Die zijn voor deze site toegevoegd, net als de vertaling. Het stadhuis schreef dit huwelijk in op 28 februari 1817.'],
      ['Gerharda', 'Gerarda, in het Nederlands Gerritje'],
      ['vidua', 'weduwe'],
      ['Georgii Gardener', 'van Georgius Gardener. Georgius is Latijn voor Jurrien. De huwelijksakte van 28 februari noemt hem Jurriën Gernard.'],
      ['ex', 'uit']
    ]
  },

  /* ---------- Kerkboeken en een akte uit Haren, Berghem en Megen (BHIC) ---------- */

  trouw1697: {
    soort: 'kerkboek',
    vakken: [
      { breed: 12, titel: 'Ondertrouw van een ander paar', regels: [
        '{1697  5 January}',
        '{Contraxerunt sponsalia Joes Arts et gertrudis gerits coram me Cornelio Verschout pastore & testibus Antonio Peeters et Henrico Cornelissen}'] },
      { breed: 6, titel: 'Ondertrouw', regels: [
        '{Item Contraxerunt sponsalia coram ijsdem prenominatis Willem gerits et Elisabetz Arts}'] },
      { breed: 6, titel: 'Huwelijk', regels: [
        '{24 Contraxerunt matrimonium coram me Cornelio Verschout Parocho Willem gerits & Elisabetz Arts. testibus Petro vanden heuvel et francisco ploeyden (?)}'] },
      { breed: 12, titel: 'Vertaling uit het Latijn', regels: [
        '1697, 5 januari. Joannes Arts en Gertrudis Gerits gingen in ondertrouw voor mij, pastoor Cornelius Verschout, en de getuigen Antonius Peeters en Henricus Cornelissen.',
        'Ook Willem Gerits en Elisabeth Arts gingen in ondertrouw, voor dezelfde personen.',
        '24 januari. Willem Gerits en Elisabeth Arts trouwden voor mij, pastoor Cornelius Verschout. Getuigen waren Petrus van den Heuvel en Franciscus Ploeyden.'] }
    ],
    uitleg: [
      ['Koppen', 'In het trouwboek staan geen koppen. Die zijn voor deze site toegevoegd, net als de vertaling.'],
      ['sponsalia', 'ondertrouw: de belofte om te trouwen'],
      ['matrimonium', 'huwelijk'],
      ['coram', 'voor, in aanwezigheid van'],
      ['testibus', 'met als getuigen'],
      ['Joes', 'afkorting van Joannes']
    ]
  },

  doop1700: {
    soort: 'kerkboek',
    vakken: [
      { breed: 2, titel: 'Jaar', regels: ['{Aº 1700}'] },
      { breed: 10, titel: 'Inschrijving', regels: [
        '{1 Janu: bapta est Arnolda filia}',
        '{Wilhelmi gerarts et Elisabetz}',
        '{~~Jan […]~~ Aerts coniugum susceperunt}',
        '{Joannes Aerts et Elisabetz}',
        '{gerit Willems}'] },
      { breed: 12, titel: 'Vertaling uit het Latijn', regels: [
        'In het jaar 1700, 1 januari. Gedoopt is Arnolda, dochter van de echtgenoten Wilhelmus Gerarts en Elisabeth Aerts. Ten doop gehouden door Joannes Aerts en Elisabeth Gerit Willems.'] }
    ],
    uitleg: [
      ['Koppen', 'In het doopboek staan geen koppen. Die zijn voor deze site toegevoegd, net als de vertaling.'],
      ['Arnolda', 'Waarschijnlijk is dit Arnoldina van Osch (187). Het bewijs is indirect.'],
      ['Aerts', 'De pastoor schreef eerst een andere naam. Die streepte hij door en hij zette ‘Aerts’ erboven.'],
      ['bapta est', 'baptizata est: is gedoopt'],
      ['susceperunt', 'zij hielden het kind boven de doopvont: de peetouders']
    ]
  },

  doop1705: {
    soort: 'kerkboek',
    vakken: [
      { breed: 3, titel: 'Datum', regels: ['{februarius. 1.}'] },
      { breed: 9, titel: 'Inschrijving', regels: [
        '{Bapt: a me P. Hack}',
        '{Guilielmus}',
        '{fil: legit: francisci geerit sebers et}',
        '{Petronellæ uxoris suæ susc: guilielmus}',
        '{sebers et}'] },
      { breed: 12, titel: 'Vertaling uit het Latijn', regels: [
        '1 februari. Door mij, P. Hack, is gedoopt Guilielmus, wettige zoon van Franciscus Geerit Sebers en zijn vrouw Petronella. Ten doop gehouden door Guilielmus Sebers en …'] }
    ],
    uitleg: [
      ['Koppen', 'In het doopboek staan geen koppen. Die zijn voor deze site toegevoegd, net als de vertaling. Het jaar 1705 staat niet op deze uitsnede.'],
      ['Guilielmus', 'Latijnse vorm van Willem. Waarschijnlijk is dit Willem van Doornik (186). Het bewijs is indirect.'],
      ['fil: legit:', 'filius legitimus: wettige zoon'],
      ['susc:', 'suscepit of susceperunt: hielden het kind boven de doopvont'],
      ['sebers et', 'Na ‘en’ staat niets. De pastoor heeft de naam van de tweede peetouder niet ingevuld.']
    ]
  },

  trouw1728: {
    soort: 'kerkboek',
    vakken: [
      { breed: 6, titel: 'Ondertrouw, 15 mei', regels: [
        '{1728}',
        '{15. Maji coram me J.H.R. sponsalia contraxerunt Willem fransen ex Berchem & Arnolda Willems van oss. ex Haren testes fuerunt Willem van Oss & Antonius Schippers.}'] },
      { breed: 6, titel: 'Huwelijk, 30 mei', regels: [
        '{30. Maji 1728 post trinas dnicis diebus denunciationes matrimonio juncti sunt coram R. D. Lievermans vigore commissionis meæ Willem fransen ex Berchem & Arnolda Willems van oss. ex Haeren testes fuerunt J B V Duyffelick (?) & ~~mulier ex (?)~~ M C Rinckens (?)}'] },
      { breed: 12, titel: 'Vertaling uit het Latijn', regels: [
        '15 mei 1728. Voor mij, J.H.R., gingen in ondertrouw Willem Fransen uit Berghem en Arnolda Willems van Oss uit Haren. Getuigen waren Willem van Oss en Antonius Schippers.',
        '30 mei 1728. Na drie afkondigingen op zondagen zijn in het huwelijk verbonden, voor de eerwaarde heer Lievermans en met mijn volmacht, Willem Fransen uit Berghem en Arnolda Willems van Oss uit Haren. Getuigen waren J.B.V. Duyffelick en M.C. Rinckens.'] }
    ],
    uitleg: [
      ['Koppen', 'In het trouwboek staan geen koppen. Die zijn voor deze site toegevoegd, net als de vertaling.'],
      ['18 mei', 'Tussen de twee inschrijvingen staat die van een ander paar: Joannes Tyssen en Anna Hendrix. Die is hier weggelaten.'],
      ['J.H.R.', 'de voorletters van de pastoor die het boek bijhield'],
      ['Fransen', 'vadersnaam: zoon van Frans. Later heette het gezin Van Doornik.'],
      ['Willems', 'vadersnaam: dochter van Willem'],
      ['dnicis diebus', 'dominicis diebus: op zondagen'],
      ['R. D.', 'Reverendo Domino: de eerwaarde heer']
    ]
  },

  begraven1728: {
    soort: 'kerkboek',
    vakken: [
      { breed: 3, titel: 'Datum', regels: ['{August. 2}', '{25}'] },
      { breed: 9, titel: 'Inschrijving', regels: [
        '{# Joannes petri van dep (?) – vig (?)}',
        '{# franciscus gerit sebers}'] },
      { breed: 12, titel: 'Vertaling uit het Latijn', regels: [
        '2 augustus. Joannes Petri van Dep.',
        '25 augustus. Franciscus Gerit Sebers.'] }
    ],
    uitleg: [
      ['Koppen', 'In het begraafboek staan geen koppen. Die zijn voor deze site toegevoegd, net als de vertaling.'],
      ['Jaar', 'Het jaar 1728 staat hoger op de bladzijde, buiten deze uitsnede. De index van Open Archieven geeft 1727. Dat is een fout.'],
      ['Andere regels', 'Erboven en eronder staan andere begrafenissen. Die zijn hier weggelaten.'],
      ['#', 'Dit teken staat bij een deel van de namen. De betekenis is niet bekend.']
    ]
  },

  /* ---------- Ondertrouwen, dopen en een begrafenis in Amsterdam (Stadsarchief Amsterdam) ---------- */

  ondertrouw1642: {
    soort: 'akte',
    vakken: [
      { breed: 12, titel: 'Datum', regels: ['{Den lesten february 1642}'] },
      { breed: 12, titel: 'Inschrijving', regels: [
        'Compareerden {voor Heyndrick Reynst & Jacob bicker Jacobsz Jan meliss van A, goutsmit, geasst met Risgie (?) Jans zyn moeder, woonen inde halsteech & Sara van mansdale van A, out 23 Jaer geen ouders hebbende woonende Inde Nes, geasst met haer neve & voocht (?) Jan van Mansdaele}',
        'Versoeckende hare drye Sondaeghse uytroepingen, omme naer de selve de voorsz. trouwe te solemniseren, ende in alles te voltrecken, so verre daer anders gene wettige verhinderinge voor en valle. Ende naer dien zy by de waerheyt verclaerden datse vrye Persoonen waren, ende malcanderen in bloede waer door een Christelijck Huwelijck mochte verhindert worden, niet en bestonden, zijn hun hare gheboden verwillighet.'] },
      { breed: 12, titel: 'Ondertekening', regels: ['{Jan melisz}', '{Sara van mansdale}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd.'],
      ['den lesten february', 'de laatste dag van februari: de 28ste'],
      ['Compareerden', 'verschenen. Heyndrick Reynst en Jacob Bicker waren de commissarissen die de akte opmaakten.'],
      ['Jan meliss', 'Jan Melisz Verkuijlen (948). De akte noemt zijn achternaam niet, maar die staat wel in zijn tweede ondertrouw, van 1660.'],
      ['A', 'Amsterdam'],
      ['goutsmit', 'goudsmid'],
      ['geasst', 'geassisteerd: bijgestaan door'],
      ['neve & voocht', 'neef en voogd. Sara had geen ouders meer.'],
      ['Gedrukte tekst', 'Het paar vraagt om op drie zondagen te worden afgekondigd. Het verklaart dat beiden vrij zijn om te trouwen en geen naaste familie van elkaar zijn. De afkondigingen worden toegestaan.']
    ]
  },

  ondertrouw1660: {
    soort: 'akte',
    vakken: [
      { breed: 3, titel: 'Kantlijn', regels: ['{hij heeft den 14 Jan 1660 de weescamer voldaen}'] },
      { breed: 9, titel: 'Inschrijving', regels: [
        'Compareerden {als vooren Jan melis vercuijlen van A pottebacker (?) wedr van Sara van mansdalen woonende op ’t eijnde vande Princegraft & Elisabeth van eijsselmuijde van A out 26 Jaer geasstr met Albert van eijsselmuijde haer vader op de Kaysersgraft}',
        'Versoeckende hare drye Sondaeghse uytroepingen, omme naer de selve de voorsz trouwe te solemniseren ende in alles te voltrecken, so verre daer anders gene wettige verhinderinge voor en valle. Ende naer dien sy by waerheyt verklaerden datse vrye Persoonen waren, ende malkanderen in bloede waer door een Christelijck Huwelijck mochte verhindert worden, niet en bestonden, zijn hun hare geboden verwillighet.'] },
      { breed: 12, titel: 'Ondertekening', regels: ['{Jan Melisen Verkuijlen}', '{Elisabeth van Iselmuijden}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd. De datum, 22 januari 1660, staat bovenaan de bladzijde, buiten deze uitsnede.'],
      ['vercuijlen', 'Deze naam is later boven de regel bijgeschreven.'],
      ['A', 'Amsterdam'],
      ['pottebacker', 'pottenbakker. De schrijver heeft in dit woord iets verbeterd. Daardoor is het slecht te lezen.'],
      ['wedr', 'weduwnaar'],
      ['weescamer voldaen', 'Een weduwnaar met kinderen moest voor een nieuw huwelijk bij de weeskamer regelen wat zij van hun moeder erfden. Dat had Jan op 14 januari gedaan.'],
      ['geasstr', 'geassisteerd: bijgestaan door'],
      ['Gedrukte tekst', 'Het paar vraagt om op drie zondagen te worden afgekondigd. Het verklaart dat beiden vrij zijn om te trouwen en geen naaste familie van elkaar zijn. De afkondigingen worden toegestaan.']
    ]
  },

  ondertrouw1694: {
    soort: 'akte',
    vakken: [
      { breed: 3, titel: 'Kantlijn', regels: [
        '{Also de bruijdegom minderjarig sijnde van A geboortig & geen ouders nog voogden hebbende voor burgemrn gecompareert is hebben haer EGA (?) d’Inteekening toegestaen & is sulx door de bode A: van Heusden (?) aende Hrn Commiss: gerapporteert}'] },
      { breed: 9, titel: 'Inschrijving', regels: [
        'Compareerden als voren {davit verkuijle van A: schilder oud 24 jaren int klooster ouders doot geassist met sijn halve broedr reijnier […]elder, & Sara van hoboke van utrecht oud 25 jaren op de o: bierkaij ouders doot geassist met Catrina harmens}',
        'Versoekende hare drie Sondaagse uytroepinge, omme naar de selve de voorsz. trouwe te solemniseren en in alles te voltrekken, soo verre daar anders geene wettige verhinderige voor en valle. En naar dien sy by waarheyd verklaarden datse vrye Persoonen waren, en malkanderen in bloede niet en bestonden, waar door een Christelijk Huwelijk mochte verhindert worden, zijn hun hare geboden verwilliget.'] },
      { breed: 12, titel: 'Ondertekening', regels: ['{David Verkuijlen}', '{+}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd. De datum, 8 oktober 1694, staat bovenaan de bladzijde, buiten deze uitsnede.'],
      ['Kantlijn', 'David was nog minderjarig en had geen ouders of voogden. Daarom vroeg hij de burgemeesters om toestemming. De stadsbode meldde dat zij die hadden gegeven.'],
      ['haer EGA', 'waarschijnlijk: hun Edele Groot Achtbaren, de burgemeesters'],
      ['A', 'Amsterdam'],
      ['geassist', 'geassisteerd: bijgestaan door'],
      ['[…]elder', 'De kantlijn loopt door de eerste letter van deze naam heen.'],
      ['o: bierkaij', 'waarschijnlijk: oude Bierkaai'],
      ['+', 'Sara van Hoboken zette een kruisje.'],
      ['Gedrukte tekst', 'Het paar vraagt om op drie zondagen te worden afgekondigd. Het verklaart dat beiden vrij zijn om te trouwen en geen naaste familie van elkaar zijn. De afkondigingen worden toegestaan.']
    ]
  },

  ondertrouw1702: {
    soort: 'akte',
    vakken: [
      { breed: 12, titel: 'Inschrijving', regels: [
        'Compareerden als voren {Mangenus andriesse van tonderen varentman oud 21 Jaren Inde binnevisserstraat ouders doodt geasst: met zijn neeff hans roelofsz & Marike Claas van tonderen oud 29 Jaren opde binnen amstel ouders doodt geasst: met haar nigt marretie Christiaanse}',
        'Versoekende hare dire Sondaagse uytroepinge, omme naar de selve de voorsz. trouwe te solemniseren en in alles te voltrekken, soo verre daar anders geene wettige verhinderinge voor en valle. En naar dien sy by waarheyd verklaarden datse vrye Persoonen waren, en malkanderen in bloede niet en bestonden, waar door een Christelijk Huwelijk mochte verhindert worden, zijn hun hare geboden verwilliget.'] },
      { breed: 12, titel: 'Ondertekening', regels: ['{+}', '{+}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd. De datum, 18 februari 1702, staat bovenaan de bladzijde, buiten deze uitsnede.'],
      ['Marike Claas', 'Marretje Claas (479). Dit is haar eerste huwelijk.'],
      ['tonderen', 'Tønder, nu in Denemarken'],
      ['varentman', 'zeeman'],
      ['geasst:', 'geassisteerd: bijgestaan door'],
      ['nigt', 'nicht'],
      ['dire', 'een zetfout op het formulier, voor ‘drie’'],
      ['+', 'Bruid en bruidegom zetten allebei een kruisje.'],
      ['Gedrukte tekst', 'Het paar vraagt om op drie zondagen te worden afgekondigd. Het verklaart dat beiden vrij zijn om te trouwen en geen naaste familie van elkaar zijn. De afkondigingen worden toegestaan.']
    ]
  },

  ondertrouw1709: {
    soort: 'akte',
    vakken: [
      { breed: 3, titel: 'Kantlijn', regels: ['{~~Sij WKamer~~ Voldaan den 6 april 1709}'] },
      { breed: 9, titel: 'Inschrijving', regels: [
        '{~~mans doot~~ goet}',
        'Compareerden als voren {tjerk ulders van norden varentman oud 22 Jaren op uijlenburg ouders doot geasst: met roelof roelofsz & marretje Claas van holsburg (?) wedue mangenus andriese woont als voorn}',
        'Versoekende hare drie Sondaagse uytroepingen, omme, naar de selve, de voorsz. trouwe te solemniseren, en in alles te voltrekken, so verre daar anders gene wettige verhinderinge voor en valle. En naar dien sy by waarheyd verklaarden, dat sy vrye Personen waren, en malkanderen in bloede niet en bestonden, waar door een Christelijk Huwelijk mochte verhinderd worden, zijn hun hare geboden verwilliget.'] },
      { breed: 12, titel: 'Ondertekening', regels: ['{+}', '{+}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd. De datum, 5 april 1709, staat bovenaan de bladzijde, buiten deze uitsnede.'],
      ['mans doot goet', 'Het bewijs dat haar eerste man was overleden, is in orde bevonden.'],
      ['Sij WKamer voldaan', 'Een weduwe met kinderen moest voor een nieuw huwelijk bij de weeskamer regelen wat zij van hun vader erfden. Dat deed Marretje op 6 april, een dag na deze inschrijving.'],
      ['norden', 'Norden in Oost-Friesland, nu in Duitsland'],
      ['varentman', 'zeeman'],
      ['geasst:', 'geassisteerd: bijgestaan door'],
      ['holsburg', 'De eerste letter is onzeker; er kan ook ‘golsburg’ staan. In 1702 was zij volgens de akte ‘van tonderen’.'],
      ['woont als voorn', 'woont op dezelfde plek: ook op Uilenburg'],
      ['+', 'Bruid en bruidegom zetten allebei een kruisje.'],
      ['Gedrukte tekst', 'Het paar vraagt om op drie zondagen te worden afgekondigd. Het verklaart dat beiden vrij zijn om te trouwen en geen naaste familie van elkaar zijn. De afkondigingen worden toegestaan.']
    ]
  },

  ondertrouw1733: {
    soort: 'akte',
    vakken: [
      { breed: 12, titel: 'Inschrijving', regels: [
        'Compareerden als vooren {Pieter Faber van bolswaard oud 25 Jaar op kattenburg geasst. met Syn Vader Jacob Faber & Sara Verkuijlen van a. oud 28 (?) Jaar op de looyersgraft ouders dood geasst. met Jan Wielinga}',
        'Verzoekende hare drie Sondaagse uytroepingen, omme, naar deselve, de voorsz. trouwe te solemniseren, en in alles te voltrekken, so verre daar anders gene wettige verhinderinge voor en valle. En naar dien sy by waarheyd verklaarden, dat sy vrye Personen waren, en malkander in bloede niet en bestonden, waar door een Christelyk Huwelyk mochte verhindert worden, zyn hun hare geboden verwilliget.'] },
      { breed: 12, titel: 'Ondertekening', regels: ['{Pieter faber}', '{+}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd. De datum, 17 april 1733, staat bovenaan de bladzijde, buiten deze uitsnede.'],
      ['bolswaard', 'Bolsward in Friesland'],
      ['geasst.', 'geassisteerd: bijgestaan door'],
      ['van a.', 'van Amsterdam'],
      ['28', 'Het tweede cijfer is verbeterd. Er kan ook 24 staan.'],
      ['looyersgraft', 'Looiersgracht'],
      ['+', 'Sara Verkuijlen zette een kruisje.'],
      ['Gedrukte tekst', 'Het paar vraagt om op drie zondagen te worden afgekondigd. Het verklaart dat beiden vrij zijn om te trouwen en geen naaste familie van elkaar zijn. De afkondigingen worden toegestaan.']
    ]
  },

  ondertrouw1736: {
    soort: 'akte',
    vakken: [
      { breed: 12, titel: 'Inschrijving', regels: [
        'Compareerden als vooren {Willem Ranne. van Am oud 29 Jaar op Cattenburg Geasst met Syn Moeder Grietje Hendriks &, Elsje Tjerks, van Am oud 25 Jaar op Uijlenburg, Geasst met haar Moeder Marritje Claasz}',
        'Versoekende hare drie Sondaagse uytroepingen, omme, naar deselve, de voorsz. trouwe te solemniseren, en in alles te voltrekken, so verre daar anders gene wettige verhinderinge voor en valle. En naar dien sy by waarheyt verklaarden, dat sy vrye Personen waren, en malkanderen in bloede niet en bestonden, waar door een Christelyk Huwelyk mochte verhindert worden, zyn hun hare geboden verwilliget.'] },
      { breed: 12, titel: 'Ondertekening', regels: ['{+}', '{elsie terks}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd. De datum, 19 oktober 1736, staat bovenaan de bladzijde, buiten deze uitsnede.'],
      ['Ranne', 'In andere akten heet hij Ranning. Op twee letters van de naam zit een vlek.'],
      ['Am', 'Amsterdam'],
      ['Geasst', 'geassisteerd: bijgestaan door'],
      ['Tjerks', 'vadersnaam: dochter van Tjerk. Later heette zij Haring.'],
      ['+', 'Willem Ranning zette een kruisje.'],
      ['Gedrukte tekst', 'Het paar vraagt om op drie zondagen te worden afgekondigd. Het verklaart dat beiden vrij zijn om te trouwen en geen naaste familie van elkaar zijn. De afkondigingen worden toegestaan.']
    ]
  },

  ondertrouw1769: {
    soort: 'akte',
    vakken: [
      { breed: 12, titel: 'Inschrijving', regels: [
        'Compareerden als vooren {David Faber, Van Amst Gereform. oud 27 Jaren op Wittenburg geadst met Syn Vader, Pieter Faber}',
        '{Grietje Ranning, Van Amst Gereformeerd Oud 29 Jaren op Cattenburg, geadst met haar Vader Willem Ranning}',
        'Versoekende hare drie Sondaagse uytroepingen, omme, naar deselve, de voorsz. trouwe te solemniseren, en in alles te voltrekken, so verre daar anders gene wettige verhinderingen voor en valle. En naar dien sy by waarheid verklaaren, dat sy vrye Personen waren, en malkanderen in bloede niet en bestonden, waar door een Christelyk Huwelyk mochte verhindert worden, zyn hun hare geboden verwilliget.'] },
      { breed: 12, titel: 'Ondertekening', regels: ['{David Faber}', '{Grietje ranning}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd. De datum, 14 april 1769, staat bovenaan de bladzijde, buiten deze uitsnede.'],
      ['Amst', 'Amsterdam'],
      ['geadst', 'geadsisteerd: bijgestaan door'],
      ['Wittenburg, Cattenburg', 'Wittenburg en Kattenburg, twee eilanden in het oosten van de stad, bij de scheepswerven'],
      ['27 en 29 jaren', 'Volgens de doopboeken was David 26 en Grietje 30.'],
      ['Gedrukte tekst', 'Het paar vraagt om op drie zondagen te worden afgekondigd. Het verklaart dat beiden vrij zijn om te trouwen en geen naaste familie van elkaar zijn. De afkondigingen worden toegestaan.']
    ]
  },

  ondertrouw1790: {
    soort: 'akte',
    vakken: [
      { breed: 3, titel: 'Kantlijn', regels: ['{Kerk}', '{Huysen}', '{hy vrous doot goet}'] },
      { breed: 9, titel: 'Inschrijving', regels: [
        'Compareerden als vooren {Willem Bosdijker van Boor in ’t Osnabrugse Luthers wedr van Jannetje de Wijman woont onder Huijsen}',
        '{Sara Faber, van Amsterdam Gerefor: Oud 21 (?) Jaar op wittenburg inde Grootestraat over de Werf de Boot Geadst met haar Vader David Faber Woont als boven}',
        'Versoekende hare drie Sondaagse uytroepingen, omme, naar deselve, de voorsz. trouwe te solemniseren, en in alles te voltrekken, so verre daar anders gene wettige verhinderinge voor en valle. En naar dien sy by waarheyd verklaaren, dat sy vrye Personen waren, en malkanderen in bloede niet en bestonden, waar door een Christelyk Huwelyk mochte verhindert worden, zyn hun hare geboden verwilliget.'] },
      { breed: 12, titel: 'Ondertekening', regels: ['{wilem bosdijker}', '{Saara Faber}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd. De datum, 7 mei 1790, staat bovenaan de bladzijde, buiten deze uitsnede.'],
      ['hy vrous doot goet', 'Het bewijs dat zijn eerste vrouw was overleden, is in orde bevonden.'],
      ['’t Osnabrugse', 'de streek rond Osnabrück, nu in Duitsland'],
      ['wedr', 'weduwnaar'],
      ['Huijsen', 'Huizen in het Gooi'],
      ['Gerefor:', 'gereformeerd'],
      ['21', 'Er kan ook 25 staan. Volgens het doopboek was Sara 20.'],
      ['Grootestraat', 'de Grote Wittenburgerstraat'],
      ['Geadst', 'geadsisteerd: bijgestaan door'],
      ['Andere regels', 'Onderaan, naast de handtekening van Sara, begint de inschrijving van een ander paar. Die is hier weggelaten.'],
      ['Gedrukte tekst', 'Het paar vraagt om op drie zondagen te worden afgekondigd. Het verklaart dat beiden vrij zijn om te trouwen en geen naaste familie van elkaar zijn. De afkondigingen worden toegestaan.']
    ]
  },

  doop1634: {
    soort: 'kerkboek',
    vakken: [
      { breed: 9, titel: 'Inschrijving', regels: [
        '{Albert Albertsz van ijselmonde Aeltjen Joris van Stamhorst en}',
        '{Joris hendrixsz hester Albers en Elijsabet Adriaens brachten.}'] },
      { breed: 3, titel: 'Kind', regels: ['{Elijsabet}'] }
    ],
    uitleg: [
      ['Koppen', 'In het doopboek staan geen koppen. Die zijn voor deze site toegevoegd. De datum staat hoger op de bladzijde, buiten deze uitsnede: ‘Opdonderdach 9 dijto’, donderdag 9 februari 1634.'],
      ['ijselmonde', 'Zo staat het er. In andere akten heet de vader van IJsselmuijden.'],
      ['Joris hendrixsz', 'waarschijnlijk Joris Hendricksz van Stamhorst (3798), de vader van Aeltje'],
      ['brachten', 'De laatste drie namen zijn van de getuigen. Zij brachten het kind ten doop.'],
      ['Andere regels', 'Erboven staan inschrijvingen van andere kinderen. Die zijn hier weggelaten.']
    ]
  },

  doop1671: {
    soort: 'kerkboek',
    vakken: [
      { breed: 12, titel: 'Datum', regels: ['{Den 4 februwarij 1671 van Do: Lourentius}'] },
      { breed: 9, titel: 'Ouders en getuige', regels: [
        'V {Jan Melisz Verkuijlen}',
        'M {Elisabet van Isselmuijden}',
        'G {Margrita Smits}'] },
      { breed: 3, titel: 'Kind', regels: ['{David}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd.'],
      ['Do:', 'dominee'],
      ['V, M, G', 'vader, moeder en getuige. Ook deze letters zijn met de hand geschreven.'],
      ['Andere regels', 'Erboven staat de doop van een ander kind, Johannes. Die is hier weggelaten.']
    ]
  },

  doop1702: {
    soort: 'kerkboek',
    vakken: [
      { breed: 6, titel: 'Ouders', regels: ['{davit verkuijlen}', '{Sara van hoboken}'] },
      { breed: 6, titel: 'Getuigen', regels: ['{mighiel hages}', '{Sara verkuijlen}'] },
      { breed: 12, titel: 'Kind', regels: ['{Sara}'] }
    ],
    uitleg: [
      ['Koppen', 'In het doopboek staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['Datum', 'De datums staan in de kantlijn, buiten deze uitsnede. Sara staat in de groep van ‘den 21 feb’. De volgende datum, ‘den 22 feb’, staat pas bij het kind na haar. De index van het archief geeft 22 februari 1702.'],
      ['Sara', 'Waarschijnlijk is het kind de Sara Verkuijlen (237) die in 1733 met Pieter Faber in ondertrouw ging. Het bewijs is indirect.'],
      ['Getuigen', 'Sara Verkuijlen was een halfzus van de vader. Michiel Hages was haar man.']
    ]
  },

  doop1710: {
    soort: 'kerkboek',
    vakken: [
      { breed: 6, titel: 'Datum', regels: ['{18 november D. waker}'] },
      { breed: 6, titel: 'Kind', regels: ['{Elsje}'] },
      { breed: 12, titel: 'Ouders en getuigen', regels: [
        'V {tjerk ulderich}',
        'M {marretje klaas}',
        'G {jakob roelofse}, {leijsbet roelofs}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd. Het jaar 1710 staat bovenaan de bladzijde.'],
      ['D. waker', 'dominee Waker (?)'],
      ['V, M, G', 'vader, moeder en getuigen. Ook deze letters zijn met de hand geschreven.'],
      ['ulderich', 'vadersnaam: zoon van Ulderich. Bij de ondertrouw in 1709 stond er ‘ulders’.']
    ]
  },

  doop1738: {
    soort: 'kerkboek',
    vakken: [
      { breed: 12, titel: 'Datum', regels: ['{Sondagh den 16 dito door Do Haring 2 kinderen}'] },
      { breed: 9, titel: 'Ouders en getuigen', regels: [
        'V {Willem Rannich}',
        'M {Elsie Treeks}',
        'G {Christiaan Smit. & Johanna margreta Rannich}'] },
      { breed: 3, titel: 'Kind', regels: ['{Margreta}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd.'],
      ['16 dito', '16 november 1738. De maand en het jaar staan bovenaan de bladzijde.'],
      ['Do', 'dominee'],
      ['V, M, G', 'vader, moeder en getuigen. Ook deze letters zijn met de hand geschreven.'],
      ['Treeks', 'Zo staat het er. Haar naam was Tjerks: dochter van Tjerk.'],
      ['Andere regels', 'Erboven staat de doop van een ander kind, Samuel. Die is hier weggelaten.']
    ]
  },

  doop1742: {
    soort: 'kerkboek',
    vakken: [
      { breed: 3, titel: 'Datum en kind', regels: ['{12 dito}', '{David}'] },
      { breed: 9, titel: 'Dominee, ouders en getuigen', regels: [
        '{Do. Houthoff.}',
        'O {Pieter Faber. Sara verKuijle.}',
        'G {Cornelis van der Putten. Hillitie Faber.}'] }
    ],
    uitleg: [
      ['Koppen', 'In het doopboek staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['12 dito', '12 augustus 1742. De maand en het jaar staan hoger op de bladzijde.'],
      ['Do.', 'dominee'],
      ['O, G', 'ouders en getuigen. Ook deze letters zijn met de hand geschreven.']
    ]
  },

  doop1770: {
    soort: 'kerkboek',
    vakken: [
      { breed: 3, titel: 'Datum en kind', regels: ['{14 dito}', '{Sara}'] },
      { breed: 9, titel: 'Dominee, ouders en getuigen', regels: [
        '{~~Oud~~ dito van Essen.}',
        '{Ouds David Faber Grietie Ranning}',
        '{Getuij Jacob Faber Antie Faber}'] }
    ],
    uitleg: [
      ['Koppen', 'In het doopboek staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['14 dito', '14 maart 1770. De maand en het jaar staan hoger op de bladzijde.'],
      ['dito van Essen', 'dezelfde dominee Van Essen als bij de doop erboven'],
      ['Ouds', 'ouders'],
      ['Getuij', 'getuigen']
    ]
  },

  doop1803: {
    soort: 'kerkboek',
    vakken: [
      { breed: 12, titel: 'Datum', regels: ['{Zondag den 4o December s’avonds door Ds Takens (?).}'] },
      { breed: 4, titel: 'Kind', regels: ['{No 628.}', '{Johannes}', '{No 1}', '{Geb: 26 Novr}'] },
      { breed: 8, titel: 'Ouders en getuigen', regels: [
        '{Jan Jurgens}',
        '{Cornelia Lena}',
        '{Getuygen}',
        '{Lourens de Bruyn}',
        '{Johanna Jurgens.}'] }
    ],
    uitleg: [
      ['Koppen', 'Deze koppen zijn voor de site toegevoegd. Het jaar 1803 staat bovenaan de bladzijde.'],
      ['Ds', 'dominee'],
      ['No 628', 'het volgnummer van de doop'],
      ['No 1', 'Dit is later bijgeschreven, met andere inkt. De betekenis is niet bekend.']
    ]
  },

  begraven1682: {
    soort: 'kerkboek',
    vakken: [
      { breed: 3, titel: 'Datum', regels: ['{5 febrew.}'] },
      { breed: 9, titel: 'Inschrijving', regels: [
        '{Elijsabet van Isellmuijden huijsvrou van Jan Melise Verkuijlen inde cleijne cattenburg straet voor aen … 436}',
        '{voor de roef (?)}',
        '{ady 16 febrewary 1682 betaelt}'] },
      { breed: 12, titel: 'Kosten', regels: ['{20 –}', '{– 15}', '{20 – 15}'] }
    ],
    uitleg: [
      ['Koppen', 'In het begraafboek staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['huijsvrou', 'echtgenote'],
      ['cleijne cattenburg straet', 'de Kleine Kattenburgerstraat'],
      ['436', 'waarschijnlijk het nummer van het graf'],
      ['roef', 'waarschijnlijk het verhoogde deksel van de kist. Daarvoor werd extra betaald.'],
      ['ady', 'op de dag van'],
      ['Kosten', 'in guldens en stuivers: 20 gulden en 15 stuivers']
    ]
  },

  overleden1813: {
    soort: 'akte',
    vakken: [
      { breed: 12, titel: 'Kop', regels: [
        '{Le 6. Juin.}',
        '{Jeanne van Doornik, veuve de feu Guillme van Geenen.}'] },
      { breed: 12, titel: 'Akte', regels: [
        'L’AN mil huit cent {Treize}, le {Six Juin} à {Dix} heures du {Soir}, devant nous Maire, Officier de l’État civil de la commune de {Megen}, Département des Bouches du Rhin, sont comparus {Charles Smitz Chirurgien}, demeurant à {Megen}, âgé de {quarante Sept} ans, qui a dit être {le Chirurgien} de {la} défunte; et {Renier Stockum Chandelier}, demeurant à {Megen}, âgé de {quarante Sept} ans, qui a dit être {le Voisin} de {la} défunte; lesquels nous ont déclaré, que {Jeanne van Doornik, veuve de feu Guillaume van Geenen}, fille de {feu Guillaume van Doornik} et de {Arnoldine van Osch}, âgée de {quatre vingt Six Ans}, née à {Haren}, Département {des Bouches du Rhin}, demeurant en dernier lieu à {Megen}, Département {des Bouches du Rhin}, est décédé le {Six Juin}, mil huit cent {Treize}, domicile {chez Son fils Guillme van den Bogerd à Dix} heures du {Soir}.',
        'Après qu’il a été donné lecture du présent Acte de Décès aux déclarans, ils ont {Signé avec nous}.'] },
      { breed: 6, titel: 'Handtekeningen van de aangevers', regels: ['{Signature des Declarans.}', '{R. Stockum}', '{C. Smitz}'] },
      { breed: 6, titel: 'Handtekening van de burgemeester', regels: ['Le Maire, Officier de l’État civil.', '{F. Goessen (?)}'] },
      { breed: 12, titel: 'Vertaling uit het Frans', regels: [
        'In het jaar 1813, op 6 juni om tien uur ’s avonds, zijn voor ons, burgemeester en ambtenaar van de burgerlijke stand van de gemeente Megen, departement Monden van de Rijn, verschenen: Charles Smitz, chirurgijn, wonend in Megen, 47 jaar, die zei de chirurgijn van de overledene te zijn, en Renier Stockum, kaarsenmaker, wonend in Megen, 47 jaar, die zei de buurman van de overledene te zijn.',
        'Zij verklaarden dat Jeanne van Doornik, weduwe van wijlen Guillaume van Geenen, dochter van wijlen Guillaume van Doornik en van Arnoldine van Osch, 86 jaar oud, geboren in Haren, laatst wonend in Megen, op 6 juni 1813 om tien uur ’s avonds is overleden in het huis van haar zoon Guillaume van den Bogerd.',
        'Nadat deze overlijdensakte aan de aangevers was voorgelezen, hebben zij met ons getekend.'] }
    ],
    uitleg: [
      ['Frans', 'Van 1810 tot 1813 hoorde Nederland bij Frankrijk. Daarom is de akte in het Frans en zijn de voornamen Frans gemaakt.'],
      ['Jeanne', 'Joanna van Doornick (93)'],
      ['Guillaume', 'Franse vorm van Willem, soms afgekort tot ‘Guillme’. Zo heten hier haar vader, haar tweede man en haar zoon.'],
      ['86 jaar', 'Dit klopt niet met haar doop in 1729 of 1732. Ze was 83 of 80 jaar.'],
      ['Koppen', 'De koppen en de vertaling zijn voor deze site toegevoegd.']
    ]
  },

  /* ---------- Huwelijksakten uit Amsterdam (Noord-Hollands Archief) ---------- */

  huwelijk1816: {
    soort: 'akte',
    vakken: [
      { breed: 12, titel: 'Aanhef', regels: [
        'Op heden den {Elfden December} des Jaars Achttienhonderd en Zestien, des {Voormidd.} ten {Elf} uren, zijn voor ons {Mr C Backer de Jonge} Raad en Lid van de Kommissie tot den Burgerlijken Stand der Stad Amsterdam, verschenen, ten einde een Huwelijk aan te gaan,'] },
      { breed: 6, titel: 'Bruidegom', regels: [
        '{Willem Jubels van Amsterdam Schoenmaker oud negentien Jaren, wonende alhier, minderjarige Zoon van Johannes Jubels overleden en Stijntje Klijssen, buiten beroep, mede wonende alhier ter Eene Zijde}'] },
      { breed: 6, titel: 'Bruid', regels: [
        '{en Pieternella Christina Hoogendorp van Amsterdam, buiten beroep oud drie en twintig Jaren wonende alhier, meerderjarige dochter van Jan Hoogendorp overleden, en Christina Sierag overleden, mede alhier woonachtig, ter andere Zijde}'] },
      { breed: 12, titel: 'Toestemming', regels: [
        '{En verklaarde ons de beide moederen der aanstaande Echtgenoten, thans alhier tegenwoordig, hunne toestemming te geven tot het voorschreve huwelijk}'] },
      { breed: 12, titel: 'Afkondigingen en stukken', regels: [
        'De voorafgaande Acten, welke, nevens het zesde Hoofdstuk van het Huwelijk, volgens de Wet van 25 Ventose van het Jaar Elf, voorgelezen zijn, bestaan, ten eersten: in een Extract uit het Register der Afkondigingen, behoorlijk {alhier geschied den Eersten en achtste December laatstleden, ten tweeden de Doopcedullen der verloofden, ten derden de beide doodcedullen hunner Vaderen}'] },
      { breed: 12, titel: 'Jawoord en getuigen', regels: [
        'Waarna wij hun, bij name en afzonderlijk, hebben afgevraagd: of zij elkander aannamen als Man en Vrouw; het welk door hun, ieder in het bijzonder, met ja beantwoord zijnde, hebben wij in naam der Wet uitspraak gedaan: dat zij door het Huwelijk zijn verëenigd; alles ingevolge het derde Hoofdstuk der Wet van 20 Ventose van het Jaar Elf, en in tegenwoordigheid van {Hendrik van Alken buiten beroep oud twee en Zestig Jaren, Jan Hendrik Regnierse Schoenmakersknegt oud Zes en twintig Jaren, Willem van Dijk Zakjesplakker oud Zeven en vijftig Jaren, en Jan Fonk timmerman oud Zes (?) en twintig Jaren alle wonende alhier}'] },
      { breed: 12, titel: 'Slot en handtekeningen', regels: [
        'Zijnde deze Acte door ons vervaardigd en voorgelezen aan de Comparanten, welke met ons hebben geteekend. {uitgezonderd de Echtgenoote, die verklaarde niet te kunnen schrijven}',
        '{W Jubels}, {H V Alken}, {J H Reinierse}, {W van Dijk}, {Jan Fonk}, {C Backer de Jonge}'] }
    ],
    uitleg: [
      ['Koppen', 'In de akte staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['alhier', 'hier, dus in Amsterdam'],
      ['Sierag', 'De akte noemt Christina Sierag ‘overleden’. Dat is waarschijnlijk een vergissing: kort daarna staat dat beide moeders erbij waren en toestemming gaven.'],
      ['laatstleden', 'De afkondigingen waren op 1 en 8 december 1816.'],
      ['Doopcedul', 'bewijs van doop; een doodcedul is een bewijs van overlijden'],
      ['Zakjesplakker', 'maakte papieren zakjes'],
      ['Ventose', 'maand in de Franse republikeinse kalender. Het jaar Elf liep van september 1802 tot september 1803.']
    ]
  },

  huwelijk1824: {
    soort: 'akte',
    vakken: [
      { breed: 12, titel: 'Aanhef', regels: [
        'Op heden den {Tienden November} des Jaars Achttienhonderd Vier-en-Twintig, des {morgens} ten {Elf} uren, zijn voor ons {Mr C Backer de Jonge} Lid van den Raad dezer Stad, als daartoe ingevolge het Besluit van Z. M. van 14 Febr. 1823, Nº. 59, gedelegeerd, verschenen, ten einde een Huwelijk aan te gaan,'] },
      { breed: 6, titel: 'Bruidegom', regels: [
        '{Jan Theodorus Beekman Zilversmidsknecht, geb. en wonende alhier, oud negen en twintig Jaren, (gedt Posthoorn 3 July 1795) weduwenaar van Wilhelmina van den Berg, Zoon van Dirck Beekman overleden en Anna Margaretha Brans geen beroep wonende alhier ter Eene}'] },
      { breed: 6, titel: 'Bruid', regels: [
        '{Jannetje Swart, werkster geb. en wonende alhier oud vier en twintig Jaren, (gedt Noorderkerk 15 Decbr. 1799) Dochter van Casper Swart Turfdrager en Jacoba Boekstue (?) wonende alhier ter andere Zijde}'] },
      { breed: 12, titel: 'Afkondigingen, stukken en toestemming', regels: [
        'De voorafgaande Acten, welke, nevens het zesde Hoofdstuk van het Huwelijk, volgens de Wet van 25 Ventose van het Jaar Elf, voorgelezen zijn, bestaan, ten eersten: in een Extract uit het Register der Afkondigingen, behoorlijk {alhier geschied den 31 October en 7 dezer, ten 2den de doopcedullen der verloofden, ten 3den doodcedul van de vorige vrouw des bruidegoms, ten 4den die Zijns vaders, en konsenteerden Zijn moeder en de ouders der bruid in deze Echt}'] },
      { breed: 12, titel: 'Jawoord en getuigen', regels: [
        'Waarna wij hun, bij name en afzonderlijk, hebben afgevraagd: of zij elkander aannamen als Man en Vrouw; het welk door hun, ieder in het bijzonder, met ja beantwoord zijnde, hebben wij in naam der Wet uitspraak gedaan: dat zij door het Huwelijk zijn verëenigd; alles ingevolge het derde Hoofdstuk der Wet van 20 Ventose van het Jaar Elf, en in tegenwoordigheid van {Johannes Josephus van der Veer (?) Zilversmid oud acht en twintig, Casper Swart Turfdrager oud Zeven en Veertig, Gerrit Geerkens Zilversmid oud Een en Zestig (?), en Jan Toorenman schilder (?), oud Vier en Veertig (?) Jaren alle wonende alhier}'] },
      { breed: 12, titel: 'Slot en handtekeningen', regels: [
        'Zijnde deze Acte door ons vervaardigd en voorgelezen aan de Comparanten, welke met ons hebben geteekend. {behalve de Gehuwden, die verklaarden niet te kunnen schrijven}',
        '{C. Swart}, {J van der Veer (?)}, {G. Geerkens}, {J Toorenman}, {C Backer de Jonge}'] }
    ],
    uitleg: [
      ['Koppen', 'In de akte staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['alhier', 'hier, dus in Amsterdam'],
      ['gedt', 'gedoopt. De datum is die van de doop, niet van de geboorte.'],
      ['Posthoorn', 'De Posthoorn, een rooms-katholieke kerk in Amsterdam'],
      ['7 dezer', '7 van deze maand, dus 7 november 1824'],
      ['Doopcedul', 'bewijs van doop; een doodcedul is een bewijs van overlijden'],
      ['C. Swart', 'De vader van de bruid was getuige en zette zijn handtekening. Bruid en bruidegom konden niet schrijven.'],
      ['Ventose', 'maand in de Franse republikeinse kalender. Het jaar Elf liep van september 1802 tot september 1803.']
    ]
  },

  huwelijk1826: {
    soort: 'akte',
    vakken: [
      { breed: 12, titel: 'Aanhef', regels: [
        'Op heden den {Zeven en Twintig December} des Jaars Achttienhonderd Zes-en-Twintig, des {morgens} ten {Elf} uren, zijn voor ons {Mr C: Backer de Jonge} Lid van den Raad dezer Stad, als daartoe ingevolge het Besluit van Z. M. van 14 Febr. 1823, Nº. 59, gedelegeerd, verschenen, ten einde een Huwelijk aan te gaan,'] },
      { breed: 6, titel: 'Bruidegom', regels: [
        '{Jakop Fieliep van der Nolden, opperman, geboren te Doesborgh, wonende Alhier, oud Een en dertig Jaren, Meerderjarige Zoon van Derk van der Nolden, geen beroep, wonende te Leyden, en wylen Sophia Jacoba Ox, ter Eene;}'] },
      { breed: 6, titel: 'Bruid', regels: [
        '{En Grietje Dekker, werkster, Geboren en wonende Alhier, oud Twee en Dertig Jaren (gedt Westerkerk 4 July 1794) Meerderjarige Dochter van Nikolaas Dekker, en Maria Heins, beide overleden ter andere Zyde.}'] },
      { breed: 12, titel: 'Toestemming', regels: ['{En konsenteerde de vader des Bruidegoms personeel in deze Echt.}'] },
      { breed: 12, titel: 'Afkondigingen en stukken', regels: [
        'De voorafgaande Acten, welke, nevens het zesde Hoofdstuk van het Huwelijk, volgens de Wet van 25 Ventose van het Jaar Elf, voorgelezen zijn, bestaan, ten eersten: in een Extract uit het Register der Afkondigingen, behoorlijk {Alhier geschied den 17 en 24 dezer}',
        '{ten 2en de Doop Cedullen der verloofden. De Bruidegom verklaarde ons met Zynen Vader en de ondergeteekende getuigen onder aanbod van eede den Dood Zyner Moeder.}',
        '{ten 3en de Dood Cedullen van de ouders der Bruid die ons mede in opgemelde voege verklaarde den Dood harer Groot ouders.}'] },
      { breed: 12, titel: 'Jawoord en getuigen', regels: [
        'Waarna wij hun, bij name en afzonderlijk, hebben afgevraagd: of zij elkander aannamen als Man en Vrouw; het welk door hun, ieder in het bijzonder, met ja beantwoord zijnde, hebben wij in naam der Wet uitspraak gedaan: dat zij door het Huwelijk zijn verëenigd; alles ingevolge het derde Hoofdstuk der Wet van 20 Ventose van het Jaar Elf, en in tegenwoordigheid van {Pieter Brouwer, Kastenmaker, oud veertig, Justus van der Velden, Schoenmaker, oud vier en dertig, Hendricus Meyer, Schoenmaker, oud Een en Dertig en Fredrik Kniese, Timmerman, oud Vyf en Dertig Jaren Alle wonende Alhier}'] },
      { breed: 12, titel: 'Slot en handtekeningen', regels: [
        'Zijnde deze Acte door ons vervaardigd en voorgelezen aan de Comparanten, welke met ons hebben geteekend.',
        '{j f van der nolden}, {greetje dekker}, {Dirk van der nolle}, {P. Brouwer}, {J. van Der Velden}, {F. Knies}, {H Meijer}, {C Backer de Jonge}'] }
    ],
    uitleg: [
      ['Koppen', 'In de akte staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['alhier', 'hier, dus in Amsterdam'],
      ['opperman', 'hulp van een metselaar'],
      ['gedt', 'gedoopt. De datum is die van de doop, niet van de geboorte.'],
      ['personeel', 'persoonlijk: zijn vader was erbij'],
      ['dezer', 'van deze maand, dus december 1826'],
      ['Dirk', 'De vader van de bruidegom heet in de akte Derk van der Nolden. Hij tekende met ‘Dirk van der nolle’.'],
      ['Doop Cedul', 'bewijs van doop; een Dood Cedul is een bewijs van overlijden'],
      ['Ventose', 'maand in de Franse republikeinse kalender. Het jaar Elf liep van september 1802 tot september 1803.']
    ]
  },

  huwelijk1829: {
    soort: 'akte',
    vakken: [
      { breed: 12, titel: 'Aanhef', regels: [
        'Op heden den {Vyf en Twintig Maart} des Jaars Achttienhonderd Negen-en-Twintig, des {morgens} ten {Elf} uren, zijn voor ons Ondergeteekende, als Lid van den Raad dezer Stad, daartoe ingevolge de Besluiten van Z. M. van 14 Febr. 1823, Nº. 59 en van 11 Jan. 1828, Nº. 108, gedelegeerd, verschenen, ten einde een Huwelijk aan te gaan,'] },
      { breed: 6, titel: 'Bruidegom', regels: [
        '{Hermann Henrich Grotjohann, Suikerbakkersknecht Geboren te Eerden, Ambt Varenholz (Lippe) wonende Alhier oud Vier en Twintig Jaren, Meerderjarige Zoon van Johann Herman Grotjohann, Landman, en Marie Sophie Nolten, wonende te Eerden, ter Eene;}'] },
      { breed: 6, titel: 'Bruid', regels: [
        '{En Geertruij Haselaar. Dienstbode, Geboren te Oud Loosdrecht, wonende Alhier, oud Zeven en Twintig Jaren Meerderjarige Dochter van Aalbert Haselaar, en Wyntje Pos, beide overleden, ter andere Zyde.}'] },
      { breed: 12, titel: 'Afkondigingen, stukken en toestemming', regels: [
        'De voorafgaande Acten, welke, nevens het zesde Hoofdstuk van het Huwelijk, volgens de Wet van 25 Ventose van het Jaar Elf, voorgelezen zijn, bestaan, ten eersten: in een Extract uit het Register der Afkondigingen, behoorlijk zonder verhindering {Alhier geschied den Vyftienden en Twee en Twintig dezer.}',
        '{ten 2en de Doop Cedullen der Verloofden.}',
        '{ten 3en Konsent van de Ouders des Bruidegoms.}',
        '{ten 4en de Dood Cedullen der Ouders van de Bruid: die ons met de ondergemelde Getuigen onder aanbod van eede verklaarde den dood harer Groot Ouders.}'] },
      { breed: 12, titel: 'Jawoord en getuigen', regels: [
        'waarna wij hun, bij name en afzonderlijk, hebben afgevraagd: of zij elkander aannamen als Man en Vrouw; het welk door hun, ieder in het bijzonder, met ja beantwoord zijnde, hebben wij in naam der Wet uitspraak gedaan: dat zij door het Huwelijk zijn verëenigd; alles ingevolge het derde Hoofdstuk der Wet van 20 Ventose van het Jaar Elf, en in tegenwoordigheid van {Hendricus Antonius Jansen, Koopman, oud Negen en Dertig, Johann Fredrik Wehrbein, Tapper, oud Drie en dertig, Cornelis Spurs (?), geen beroep, oud Vier en Veertig, en Johann Hermann Möhle, Suikerrafinadeursknecht, oud Een en dertig Jaren. Allen wonende Alhier}'] },
      { breed: 12, titel: 'Slot en handtekeningen', regels: [
        'Zijnde deze Acte door ons vervaardigd en voorgelezen aan de Comparanten, welke met ons hebben geteekend.',
        '{H H Groottjohnn}, {gt haselaar}, {H A Jansen}, {J. F. Wehrbein}, {Corns Spurs (?)}, {J H Mehle (?)}, {Van Winter}'] }
    ],
    uitleg: [
      ['Koppen', 'In de akte staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['alhier', 'hier, dus in Amsterdam'],
      ['Eerden', 'Erder, een dorp in het vorstendom Lippe in Duitsland'],
      ['Suikerbakker', 'werkte in een suikerraffinaderij'],
      ['Konsent', 'schriftelijke toestemming'],
      ['dezer', 'van deze maand, dus maart 1829'],
      ['Doop Cedul', 'bewijs van doop; een Dood Cedul is een bewijs van overlijden'],
      ['Ventose', 'maand in de Franse republikeinse kalender. Het jaar Elf liep van september 1802 tot september 1803.']
    ]
  },

  huwelijk1840: {
    soort: 'akte',
    vakken: [
      { breed: 12, titel: 'Aanhef', regels: [
        'Op heden den {Dertigsten September} Achttienhonderd Veertig, zijn voor ons ondergeteekende Ambtenaar van den Burgerlijken Stand der Stad Amsterdam, in het huis der Gemeente, verschenen, ten einde een Huwelijk aan te gaan'] },
      { breed: 6, titel: 'Bruidegom', regels: [
        '{Johannes Jurgens, touwslager, geboren en wonende alhier oud zes en dertig jaren, meerderjarige zoon van Jan Jurgens en Cornelia Lena, beide overleden ter Eene, en}'] },
      { breed: 6, titel: 'Bruid', regels: [
        '{Anna Margaretha Dresselhuis, waschvrouw, geboren te Sloterdijk, wonende alhier oud vier en dertig jaren, meerderjarige dochter van Frans Willem Dresselhuis en Sara Faber, beide overleden ter andere zijde.}'] },
      { breed: 12, titel: 'Afkondigingen en stukken', regels: [
        'En zijn tot dat einde aan ons overgelegd, vooreerst: de Akten waaruit blijkt, dat de {beide} afkondiging{en} onverhinderd {zijn} geschied, alhier {den twintigsten en zeven en twintigsten dezer. – ten tweeden de doop Cedullen der verloofden}'] },
      { breed: 12, titel: 'Jawoord en getuigen', regels: [
        'Waarna wij hun hebben afgevraagd of zij elkander aannemen tot Echtgenooten, en getrouwelijk alle de pligten zullen vervullen, welke door de Wet aan den Huwelijken Staat verbonden zijn: hetwelk door hen, uitdrukkelijk met JA, beantwoord zijnde, hebben wij in naam der Wet uitspraak gedaan, dat zij door het Huwelijk aan elkander zijn verbonden. In tegenwoordigheid van: {Nicolaas van der Horst, Smid oud zeven en veertig, Nicolaas van der Horst, Smid oud vier en twintig, Jan Abraham Mulder winkelier oud vijf en vijftig, en Hendrik Berg, mandenmaker oud Een en dertig jaren wonende allen alhier}'] },
      { breed: 12, titel: 'Slot en handtekeningen', regels: [
        'En is hiervan door ons opgemaakt deze Akte, welke na voorlezing, door de Komparanten, de Getuigen en ons is onderteekend.',
        '{J Jurgens}, {A: Margaretha Dresselhuis}, {N vanderhorst}, {N van der Horst}, {J. A. Mulder}, {H Berg}, {Deutz}'] }
    ],
    uitleg: [
      ['Koppen', 'In de akte staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['alhier', 'hier, dus in Amsterdam'],
      ['touwslager', 'maakte touw'],
      ['dezer', 'van deze maand, dus september 1840'],
      ['doop Cedul', 'bewijs van doop']
    ]
  },

  huwelijk1847: {
    soort: 'akte',
    vakken: [
      { breed: 12, titel: 'Aanhef', regels: [
        'Op heden {Vyfentwintig Augustus} Achttienhonderd Zeven-en-Veertig, zijn voor ons ondergeteekende Ambtenaar van den Burgerlijken Stand der Stad Amsterdam, in het huis der Gemeente, verschenen, ten einde een Huwelijk aan te gaan'] },
      { breed: 6, titel: 'Bruidegom', regels: [
        '{Willem Jubels, Wynkoopersknecht, geboren en wonende Alhier, oud Drieentwintig jaren, meerderjarige Zoon van Willem Jubels, en Petronella Christina Hogendorp, beide overleden. ter Eene;}'] },
      { breed: 6, titel: 'Bruid', regels: [
        '{Adriana Maria Kok, zonder beroep, geboren en wonende Alhier, oud Zesentwintig jaren meerderjarige Dochter van Anthonie Kok, opkorter, wonende Alhier en Maria Pelgrim overleden. ter andere Zyde.}'] },
      { breed: 12, titel: 'Toestemming', regels: [
        '{En verklaarde de Vader der Bruid, Alhier tegenwoordig, toetestemmen in dezen Echt.}'] },
      { breed: 12, titel: 'Afkondigingen en stukken', regels: [
        'De {beide} afkondiging{en} tot dit Huwelijk {zyn} onverhinderd geschied, alhier {den vyftienden en tweeentwintigsten dezer. Voorts zyn aan ons overgelegd ten eersten de Geboorte Cedullen, der Verloofden. ten tweeden. de Doodcedullen van de Ouders des Bruidegoms, en de Moeder der Bruid}'] },
      { breed: 12, titel: 'Jawoord en getuigen', regels: [
        'Waarna wij hun hebben afgevraagd of zij elkander aannemen tot Echtgenooten, en getrouwelijk alle de pligten zullen vervullen, welke door de Wet aan den Huwelijken Staat verbonden zijn: hetwelk door hen, uitdrukkelijk met JA, beantwoord zijnde, hebben wij in naam der Wet uitspraak gedaan, dat zij door het Huwelijk aan elkander zijn verbonden. In tegenwoordigheid van: {David de Lo, Oom des Echtgenoots, Winkelier, oud Een en vyftig, Jacques de Lo, corchettenmaker, oud Negen en Veertig, Johannes Koch, tapper, oud vyftig, en Adrianus Richard Veldhuis, kleermaker, oud Zesentwintig jaren. wonende Allen Alhier.}'] },
      { breed: 12, titel: 'Slot en handtekeningen', regels: [
        'En is hiervan door ons opgemaakt deze Akte, welke na voorlezing, door de Komparanten, de Getuigen en ons is onderteekend.',
        '{W Jubels}, {A M Kok}, {A Kok}, {D. De Lo}, {J De Lo}, {J: Koch}, {A R Veldhuis}, {Jan Brouwer Ancher}'] }
    ],
    uitleg: [
      ['Koppen', 'In de akte staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['alhier', 'hier, dus in Amsterdam'],
      ['dezer', 'van deze maand, dus augustus 1847'],
      ['Cedul', 'bewijs: een Geboorte Cedul van geboorte, een Doodcedul van overlijden'],
      ['Oom', 'David de Lo was een oom van de bruidegom. Hoe precies, staat er niet bij.'],
      ['tapper', 'kroegbaas']
    ]
  },

  huwelijk1853: {
    soort: 'akte',
    vakken: [
      { breed: 12, titel: 'Aanhef', regels: [
        'Op heden {Drie en twintig November} Achttienhonderd Drie-en-Vijftig, zijn voor ons ondergeteekende Ambtenaar van den Burgerlijken Stand der Stad Amsterdam, in het huis der Gemeente, verschenen, ten einde een Huwelijk aan te gaan'] },
      { breed: 6, titel: 'Bruidegom', regels: [
        '{Dirk Beekman koperslager geboren en wonende alhier, oud twee en twintig jaren, minderjarige zoon van Jan Theodorus Beekman metselaar wonende alhier en Jannetje Swart overleden ter Eenre}'] },
      { breed: 6, titel: 'Bruid', regels: [
        '{Suzanna Maria Visser zonder beroep geboren en wonende alhier, oud drie en twintig jaren, meerderjarige dochter van Johannes Visser timmerman wonende alhier en Maria van den Droog overleden ter andere zijde.}'] },
      { breed: 12, titel: 'Toestemming', regels: [
        '{En verklaarden de beide vaders voor ons tegenwoordig toe te stemmen in dezen Echt.}'] },
      { breed: 12, titel: 'Afkondigingen en stukken', regels: [
        'De {beide} afkondiging{en} tot dit Huwelijk {zijn} onverhinderd geschied, alhier {den dertienden en twintigsten dezer. voorts zijn aan ons overgelegd ten eersten de geboorte-acten der verloofden, ten tweeden de doodacten hunner moeders.}'] },
      { breed: 12, titel: 'Jawoord en getuigen', regels: [
        'Waarna wij hun hebben afgevraagd of zij elkander aannemen tot Echtgenooten, en getrouwelijk alle de pligten zullen vervullen, welke door de Wet aan den Huwelijken Staat verbonden zijn: hetwelk door hen, uitdrukkelijk met JA, beantwoord zijnde, hebben wij in naam der Wet uitspraak gedaan, dat zij door het Huwelijk aan elkander zijn verbonden. In tegenwoordigheid van: {Jacobus Johannes Kuipers schoenmaker oud drie en dertig, Gerardus Hendricus Mollenkramer tabakswerker oud dertig, Casper Swart turfdrager oud vijf en zeventig en Jacobus Hansen metselaar oud zeven en dertig jaren, wonende allen alhier}'] },
      { breed: 12, titel: 'Slot en handtekeningen', regels: [
        'En is hiervan door ons opgemaakt deze Akte, welke na voorlezing, door de Komparanten, de Getuigen en ons is onderteekend. {uitgezonderd de vader des Echtgenoots, die verklaarde niet te kunnen schrijven}',
        '{D Beekman}, {S: M Visser}, {J Visser}, {J J Kuiper}, {G: H: Mollenkramer}, {C. Swart}, {Jacobus Hansen}, {[…]}'] }
    ],
    uitleg: [
      ['Koppen', 'In de akte staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['alhier', 'hier, dus in Amsterdam'],
      ['ter Eenre', 'aan de ene kant'],
      ['dezer', 'van deze maand, dus november 1853'],
      ['C. Swart', 'Casper Swart, turfdrager, was de grootvader van de bruidegom. Hij was in 1824 ook getuige bij het huwelijk van Dirks ouders.'],
      ['Droog', 'De akte schrijft Maria van den Droog, de site Van der Droog.'],
      ['[…]', 'Het laatste teken is de paraaf van de ambtenaar.']
    ]
  },

  huwelijk1873: {
    soort: 'akte',
    vakken: [
      { breed: 12, titel: 'Aanhef', regels: [
        'Op heden {den Tienden September} Achttienhonderd Drie-en-Zeventig, zijn voor ons ondergeteekende Ambtenaar van den Burgerlijken Stand van Amsterdam, in het huis der Gemeente, verschenen, ten einde een Huwelijk aan te gaan'] },
      { breed: 6, titel: 'Bruidegom', regels: [
        '{Leendert Jurgens kruijer geboren en wonende alhier oud vyfentwintig jaren meerderjarige zoon van Johannes Jurgens kruijer wonende alhier en Anna Margaretha Dresselhuis overleden ter Eene En}'] },
      { breed: 6, titel: 'Bruid', regels: [
        '{Sophia Wilhelmina van der Nolden zonder beroep geboren en wonende alhier oud twintig jaren minderjarige dochter van en Erkend door Nicolaas van der Nolden zonder beroep wonende alhier en Sophia Willemina Grotjohan overleden ter andere zyde}'] },
      { breed: 12, titel: 'Toestemming', regels: [
        '{En verklaarden ~~de~~ beider Vaders ~~van Bruidegom (?)~~ voor ons tegenwoordig toetestemmen in dezen Echt}'] },
      { breed: 12, titel: 'Afkondigingen en stukken', regels: [
        'De {beide} afkondiging{en} tot dit Huwelijk {zyn} onverhinderd geschied, alhier {den Eenendertigsten Augustus laatstleden en den Zevenden dezer Voorts zyn aan ons overgelegd ten Eersten de geboorte acten der Verloofden ten tweeden de dood acte van de Moeder des Bruidegoms}'] },
      { breed: 12, titel: 'In de kantlijn', regels: [
        '{Goedgekeurd de doorhaling van drie woorden en de bovenstelling van Een woord}',
        '{L Jurgens}, {S W van der Nolden}, {Jurgens}, {N. van der Nolden (?)}, {J. Jurgens}, {J. Jurgens}, {Ph C. Meijer}, {N M Berkhoff}, {Wettenberg (?)}'] },
      { breed: 12, titel: 'Jawoord en getuigen', regels: [
        'Waarna wij hun hebben afgevraagd of zij elkander aannemen tot Echtgenooten, en getrouwelijk alle de pligten zullen vervullen, welke door de Wet aan den Huwelijken Staat verbonden zijn: hetwelk door hen, uitdrukkelijk met JA, beantwoord zijnde, hebben wij in naam der Wet uitspraak gedaan, dat zij door het Huwelijk aan elkander zijn verbonden. In tegenwoordigheid van: {Johannes Jurgens kruijer oud vier en veertig (?) Jan Jurgens als voren oud Zevendertig (?) beiden broeders des Echtgenoots Nicolaas Martinus Berkhoff zonder beroep oud vier en twintig en Philippus Cornelis Meyer diamantslyper oud achtentwintig jaren wonende allen alhier}'] },
      { breed: 12, titel: 'Slot en handtekeningen', regels: [
        'En is hiervan door ons opgemaakt deze Akte, welke na voorlezing, door de Komparanten, de Getuigen en ons is onderteekend.',
        '{L Jurgens}, {S W van der Nolden}, {Jurgens}, {N van der Nolden (?)}, {J. Jurgens}, {J: Jurgens}, {Ph C. Meijer}, {N M Berkhoff}, {Wettenberg (?)}'] }
    ],
    uitleg: [
      ['Koppen', 'In de akte staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['alhier', 'hier, dus in Amsterdam'],
      ['kruijer', 'kruier: vervoerde goederen, vaak met een handkar'],
      ['Erkend door', 'Haar ouders waren niet getrouwd. Haar vader erkende haar later als zijn dochter.'],
      ['beider', 'Dit woord staat boven de regel, op de plaats van het doorgehaalde ‘de’.'],
      ['dezer', 'van deze maand, dus september 1873'],
      ['als voren', 'zoals hiervoor: ook Jan was kruier']
    ]
  },

  huwelijk1879: {
    soort: 'akte',
    vakken: [
      { breed: 2, titel: 'Nummer', regels: ['Nº. {1396}'] },
      { breed: 10, titel: 'Aanhef', regels: [
        'Op heden {Dertig Julij} Achttienhonderd Negen-en-Zeventig, zijn voor ons ondergeteekende Ambtenaar van den Burgerlijken Stand van Amsterdam, in het huis der Gemeente, verschenen, ten einde een Huwelijk aan te gaan'] },
      { breed: 6, titel: 'Bruidegom', regels: [
        '{Johannes Jacobus Jubels, kistenmaker, geboren en wonende alhier, oud vijfentwintig jaren, meerderjarige Zoon van Willem Jubels aanspreker, wonende alhier en Adriana Maria Kok, overleden, ter Eenre en}'] },
      { breed: 6, titel: 'Bruid', regels: [
        '{Maria Susanna Beekman, dienstbode, geboren en wonende alhier, oud drieentwintig jaren, meerderjarige dochter van Dirk Beekman, koperslager, wonende alhier en Susanna Maria Visser, overleden, ter andere Zijde.}'] },
      { breed: 12, titel: 'Toestemming', regels: [
        '{En verklaarden de beide vaders, voor ons tegenwoordig, toe te stemmen in dezen echt.}'] },
      { breed: 12, titel: 'Afkondigingen en stukken', regels: [
        'De {beide} afkondiging{en} tot dit Huwelijk {zijn} onverhinderd geschied, alhier {den twintigsten en Zevenentwintigsten dezer. Voorts zijn aan ons overgelegd, ten eersten: de geboorte acten der verloofden, ten tweeden: de doodacten van de beide moeders.}'] },
      { breed: 12, titel: 'Jawoord en getuigen', regels: [
        'Waarna wij hun hebben afgevraagd of zij elkander aannemen tot Echtgenooten, en getrouwelijk alle de pligten zullen vervullen, welke door de Wet aan den Huwelijken Staat verbonden zijn: hetwelk door hen, uitdrukkelijk met JA, beantwoord zijnde, hebben wij in naam der Wet uitspraak gedaan, dat zij door het Huwelijk aan elkander zijn verbonden. In tegenwoordigheid van: {Willem Jubels, broeder des echtgenoots, kruijer, oud negenentwintig, Willem Jan Morison, timmerman, oud Zevenentwintig, Dirk Maas, timmerman, oud Zesenvijftig en Cornelis Pieter Smink, werkman, oud negenenveertig jaren, wonende allen alhier}'] },
      { breed: 12, titel: 'Slot en handtekeningen', regels: [
        'En is hiervan door ons opgemaakt deze Akte, welke na voorlezing, door de Komparanten, de Getuigen en ons is onderteekend.',
        '{J J Jubels}, {M S Beekman}, {W Jubels}, {D Beekman}, {W. Jubels}, {W J Morison}, {D Maas}, {C: P Smink}, {[…]}'] }
    ],
    uitleg: [
      ['Koppen', 'In de akte staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['alhier', 'hier, dus in Amsterdam'],
      ['aanspreker', 'bracht het nieuws van een overlijden rond en regelde begrafenissen'],
      ['ter Eenre', 'aan de ene kant'],
      ['dezer', 'van deze maand, dus juli 1879'],
      ['Morison', 'Willem Jan Morison was een zwager van de bruidegom. Hij trouwde in 1874 met een van diens zussen.'],
      ['[…]', 'De laatste handtekening is die van de ambtenaar.']
    ]
  },

  huwelijk1904: {
    soort: 'akte',
    vakken: [
      { breed: 2, titel: 'Nummer', regels: ['Nº. {4224}'] },
      { breed: 10, titel: 'Aanhef', regels: [
        'Heden {achtentwintig December} negentienhonderd vier, zijn voor ons, Ambtenaar van den burgerlijken stand van Amsterdam, in het openbaar, in het huis der gemeente, verschenen, ten einde een huwelijk aan te gaan:'] },
      { breed: 6, titel: 'Bruidegom', regels: [
        '{Johannes Jacobus Jubels, diamantversteller, geboren en wonende alhier, oud tweeentwintig jaren, minderjarige zoon van Johannes Jacobus Jubels, werkman en Maria Susanna Beekman, wonende alhier, ter eenre en}'] },
      { breed: 6, titel: 'Bruid', regels: [
        '{Maria Sophia Jurgens, zonder beroep, geboren en wonende alhier, oud vierentwintig jaren, meerderjarige dochter van Leendert Jurgens, werkman en Sophia Wilhelmina van der Nolden, wonende alhier, ter andere zijde.}'] },
      { breed: 12, titel: 'Toestemming', regels: [
        '{En verklaarden beider ouders voor ons tegenwoordig toe te stemmen in dezen echt}'] },
      { breed: 12, titel: 'Afkondigingen', regels: [
        'De beide afkondigingen tot dit huwelijk zijn onverhinderd geschied, alhier {den achttienden en vijfentwintigsten dezer.}'] },
      { breed: 12, titel: 'Jawoord en getuigen', regels: [
        'Wij hebben hun afgevraagd of zij elkander nemen tot echtgenooten, en getrouwelijk alle de plichten zullen vervullen, welke door de wet aan den huwelijken staat verbonden zijn. Nadat deze vraag door hen bevestigend beantwoord werd, hebben wij, in naam der wet, uitspraak gedaan dat zij door het huwelijk aan elkander zijn verbonden.',
        'Als getuigen waren tegenwoordig: {Leendert Jurgens, broeder der echtgenoote, gasfitter, oud dertig jaren, Willem Jubels, broeder des echtgenoots, diamantbewerker, oud vierentwintig jaren, Lodewijk Franciscus van Rooijen, klerk, oud vijfentwintig jaren en Petrus Paulus Cornelis de Vries, diamantbewerker, oud eenendertig jaren, wonende allen alhier.}'] },
      { breed: 12, titel: 'Slot en handtekeningen', regels: [
        'En is hiervan door ons opgemaakt deze akte, die, na voorlezing, door de comparanten, de getuigen en ons is onderteekend.',
        '{J J Jubels}, {M S Jurgens}, {J J Jubels}, {M S Beekman}, {L Jurgens}, {S W van der Nolden}, {L. Jurgens Jr}, {W. Jubels}, {L F van Rooijen}, {P. P. C. de Vries}, {J Bredée (?)}'] }
    ],
    uitleg: [
      ['Koppen', 'In de akte staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['Getekend', 'Het paar en hun vier ouders hebben allemaal zelf getekend.'],
      ['alhier', 'hier, dus in Amsterdam'],
      ['minderjarig', 'Tot 1905 was iemand pas met 23 jaar meerderjarig. De bruidegom was 22.'],
      ['versteller', 'Een diamantversteller zette de diamant vast, zodat de slijper hem kon bewerken.'],
      ['gasfitter', 'legde gasleidingen aan'],
      ['dezer', 'van deze maand, dus december 1904'],
      ['Stempel', 'Rechtsboven staat een zegel van 50 cent. Op officiële stukken moest belasting worden betaald: het zegelrecht.']
    ]
  },

  huwelijk1934: {
    soort: 'akte',
    vakken: [
      { breed: 2, titel: 'Nummer', regels: ['Nº. {245}'] },
      { breed: 10, titel: 'Aanhef', regels: [
        'Heden {negen Mei} negentienhonderd vier en dertig, verschenen voor mij, Ambtenaar van den Burgerlijken Stand van Amsterdam, ten einde een huwelijk aan te gaan:'] },
      { breed: 6, titel: 'Bruidegom', regels: [
        '{Hermanus Johannes Nijland, handlanger, geboren te Mülheim aan de Ruhr-Styrum in Duitschland, wonende alhier, oud vijfentwintig jaren, meerderjarige zoon van: Hermanus Hendrikus Nijland, overleden en Geertruida Joosten, oud éénenvijftig jaren, werkster, wonende te Apeldoorn en}'] },
      { breed: 6, titel: 'Bruid', regels: [
        '{Bertha Cornelia Jubels, zonder beroep, geboren en wonende alhier, oud drieëntwintig jaren, meerderjarige dochter van: Johannes Jacobus Jubels, oud éénenvijftig jaren, banklooper en Maria Sophia Jurgens, oud drieënvijftig jaren, zonder beroep, beiden wonende alhier.}'] },
      { breed: 12, titel: 'Toestemming', regels: [
        '{De moeder des bruidegoms en de ouders der bruid verklaarden mij toestemming tot dit huwelijk te geven.}'] },
      { breed: 12, titel: 'Afkondiging', regels: [
        'De afkondiging tot dit huwelijk is onverhinderd geschied, alhier {den achtentwintigsten April laatstleden.}'] },
      { breed: 12, titel: 'Jawoord en getuigen', regels: [
        'Bruidegom en bruid verklaarden mij, elkander aan te nemen tot echtgenooten en getrouwelijk alle plichten te zullen vervullen, welke door de wet aan den huwelijken staat zijn verbonden. Daarop heb ik, in naam der wet, verklaard, dat zij door het huwelijk aan elkander zijn verbonden.',
        'Als getuigen waren tegenwoordig: {Sophia Wilhelmina Jubels, oud zesentwintig jaren en Maria Suzanna Jubels, oud vijfentwintig jaren, beiden zuster der bruid, zonder beroep en wonende alhier}'] },
      { breed: 12, titel: 'Slot en handtekeningen', regels: [
        'Waarvan akte, welke overeenkomstig de wet is voorgelezen.',
        '{H. J. Nijland}, {B. C. Jubels}, {G Joosten}, {J J Jubels}, {M S Jurgens}, {S. W. Jubels}, {M. S Jubels}, {Van Soest}'] }
    ],
    uitleg: [
      ['Koppen', 'In de akte staan geen koppen. Die zijn voor deze site toegevoegd.'],
      ['Getekend', 'Herman en Bertha tekenden zelf, net als zijn moeder en haar ouders.'],
      ['alhier', 'hier, dus in Amsterdam'],
      ['handlanger', 'hulp van een vakman, bijvoorbeeld een metselaar'],
      ['banklooper', 'bracht geld en papieren rond voor een bank'],
      ['Van Soest', 'de ambtenaar van de burgerlijke stand']
    ]
  }
};
