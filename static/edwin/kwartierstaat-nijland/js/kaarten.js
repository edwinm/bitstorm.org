/*
 * De gezinskaarten, ledenkaarten en doopinschrijving als tekst, overgeschreven van de scans.
 * De sleutels zijn dezelfde als die van 'documenten' in gegevens.js.
 *
 * soort:     'gezinskaart', 'ledenkaart' of 'doopboek'; bepaalt de kleur.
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
    soort: 'doopboek',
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
      ['Matre Matris', 'de moeder van de moeder, dus zijn grootmoeder'],
      ['Reuneboom', 'de Runneboom, waar het gezin woonde en waar de familienaam vandaan komt']
    ]
  }
};
