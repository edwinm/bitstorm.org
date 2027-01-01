/*
 * Gegevens van de kwartierstaat Nijland.
 *
 * Nummering (Ahnentafel): vader van n = 2n, moeder van n = 2n + 1.
 * Nummer 1 is de groep kinderen van Herman en Bertha (2 en 3); zij hebben dezelfde voorouders.
 * De kinderen zelf staan bewust niet in deze gegevens. Ze staan alleen op de gezinskaart van Nijland (scan, en tekst in kaarten.js).
 *
 * Datums:       'JJJJ-MM-DD', 'JJJJ-MM', of vrije tekst zoals 'ca. 1856'.
 * Gebeurtenis:  [datum, plaats, toelichting]; laat weg wat onbekend is (null).
 * Partner (tr): [naam, datum, plaats].
 * vaktekst:     eigen verdeling van een lange naam over twee regels in het diagram.
 * verhaal:      { titel, alineas: [...] }; een eigen kopje met tekst, na de bijzonderheden.
 * bronnen:      onderaan dit bestand: [titel, adres]; zonder adres (null) wordt het [titel, null, vindplaats].
 * documenten:   sleutels van de scans onderaan dit bestand; de tekst van elke scan staat in kaarten.js.
 *
 * Een foto toevoegen (kan bij elke persoon, partner en elk kind):
 *   foto: { src: 'afbeeldingen/naam.jpg', alt: 'Portret van ...', breedte: 240, hoogte: 300, bijschrift: '...' }
 */
window.KWARTIERSTAAT = {

  personen: {
    1: {
      groep: 'Kinderen van Herman en Bertha',
      uitleg: 'Deze kwartierstaat geldt voor alle kinderen van Herman Nijland en Bertha Jubels. Zij hebben dezelfde voorouders.',
      bronnen: ['mh2']
    },

    /* Generatie II: ouders */
    2: {
      voornamen: 'Hermanus Johannes', achternaam: 'Nijland', roepnaam: 'Herman',
      geb: ['1908-08-08', 'Styrum (Mülheim an der Ruhr, Duitsland)'],
      ovl: ['1984-09-25', 'Amstelveen'],
      beroep: 'kabelmaker; handlanger (1934)',
      foto: { src: 'afbeeldingen/portret-herman-nijland.jpg', breedte: 240, hoogte: 365,
        alt: 'Kleurenfoto van Herman Nijland op latere leeftijd, lachend, met bril, stropdas en gestreept vest',
        bijschrift: 'Foto via MyHeritage, stamboom Groen Klos Van Haarlem' },
      bijzonderheden: [
        'Had de Nederlandse nationaliteit. Verhuisde in 1928 met zijn moeder en stiefvader Martinus Plijter van Deventer naar Amsterdam.',
        'Staat in het Amsterdamse register ‘Tewerkgestelden ’40-’45’ (1944): hij werd in de oorlog tewerkgesteld. Stadsarchief Amsterdam, archief 5236, deel 1347.',
        'De sterfdatum komt van de persoonskaart van Bertha: het huwelijk werd op 25 september 1984 in Amstelveen ontbonden door overlijden.'
      ],
      documenten: ['nijland', 'plijter'],
      bronnen: ['gkn', 'gkp', 'h1934', 'kr', 'h1928', 'pk'],
      stambomen: [['maij', '1500016/hermanus-johannus-nijland']]
    },
    3: {
      voornamen: 'Bertha Cornelia', achternaam: 'Jubels',
      geb: ['1910-08-12', 'Amsterdam'],
      ovl: ['2012-03-12', 'Amsterdam', 'opgave van Edwin Martin'],
      foto: { src: 'afbeeldingen/portret-bertha-jubels.jpg', breedte: 240, hoogte: 320,
        alt: 'Zwart-witfoto van Bertha Jubels als jonge vrouw, lachend, met kort donker haar',
        bijschrift: 'Foto via MyHeritage' },
      bijzonderheden: [
        'Haar persoonskaart loopt tot 7 maart 1986 (Berthold Brechtstraat) en vermeldt geen sterfdatum.'
      ],
      documenten: ['nijland', 'jubels'],
      bronnen: ['gkn', 'gkj', 'h1934', 'kr', 'pk']
    },

    /* Generatie III: grootouders */
    4: {
      voornamen: 'Hermanus Hendrikus', achternaam: 'Nijland',
      geb: ['1879-08-15', 'Deventer'], ovl: ['1915-11-29', 'Deventer'],
      beroep: 'stadsarbeider, later dagloner',
      bijzonderheden: [
        'Had een tweelingbroer, Gradus, geboren op dezelfde dag.',
        'Werkte rond 1908 in Duitsland.'
      ],
      bronnen: ['g1879', 'h1903', 'o1915'],
      stambomen: [
        ['groenklos', '1000112/hermanus-hendrikus-nijland'],
        ['cauwenberghe', '1126627/hermanus-hendrikus-nijland'],
        ['mierlo', '1500022/hermanus-hendrikus-nijland']
      ]
    },
    5: {
      voornamen: 'Geertruida', achternaam: 'Joosten',
      geb: ['1882-10-08', 'Deventer'], ovl: ['1949-02-08', 'Apeldoorn'],
      beroep: 'dienstbode, later werkster',
      bijzonderheden: ['Verhuisde op 25 oktober 1928 met haar tweede man naar Amsterdam.'],
      documenten: ['plijter'],
      bronnen: ['g1882', 'h1903', 'h1928', 'o1949', 'gkp'],
      stambomen: [['cauwenberghe', '1126628/geertruida-joosten']]
    },
    6: {
      voornamen: 'Johannes Jacobus', achternaam: 'Jubels',
      geb: ['1882-06-17', 'Amsterdam'],
      ovl: ['ca. november 1955', null, 'volgens zijn ledenkaart van de diamantbewerkersbond, geen akte gevonden'],
      beroep: 'diamantversteller (1904); bankloper (1934)',
      foto: { src: 'afbeeldingen/portret-johannes-jacobus-jubels.jpg', breedte: 211, hoogte: 270,
        alt: 'Foto van Johannes Jacobus Jubels in donker pak met stropdas en bolhoed',
        bijschrift: 'Uitsnede van een foto van een huwelijk in Amsterdam, tussen 1938 en 1942. Via MyHeritage' },
      woonde: ['Amsterdam', 'Hilversum (december 1909 tot januari 1910)'],
      verhaal: {
        titel: 'Lid van de diamantbewerkersbond',
        alineas: [
          'Johannes werd op 5 december 1898 lid van de Algemeene Nederlandsche Diamantbewerkersbond (ANDB), met lidnummer 104. Hij was toen zestien. Volgens zijn ledenkaarten werkte hij als roosjesversteller.',
          'Zijn lidmaatschap is drie keer onderbroken. Op 19 augustus 1946 werd hij opnieuw lid, met nummer 1592. Hij woonde toen op Marnixstraat 138/III in Amsterdam. Bij 29 november 1955 staat op zijn kaart ‘Overleden’.',
          'In de index van het archief heeft de oudste kaart 1886 als geboortejaar. Dat is een leesfout: op de kaart zelf is ‘juli 1883’ doorgestreept en verbeterd in ‘juni 1882’. Ook staat de inschrijving uit 1946 op beide kaarten.',
          'De ANDB ontstond in 1894 na een grote staking, met onder anderen Henri Polak en Jan van Zutphen als oprichters. In 1911 voerde de bond als eerste vakbond in Europa de achturendag in. Berlage ontwierp het bondsgebouw, ‘De Burcht’. Johannes was geen bekende man, maar wel lid van een beweging die veel heeft betekend.'
        ]
      },
      documenten: ['jubels', 'ledenkaart1', 'ledenkaart2'],
      bronnen: ['h1904', 'h1934', 'gkj', 'andb1', 'andb2', 'andbgesch', 'andbburcht'],
      stambomen: [
        ['leeuwerik', '1501109/johannus-jacobus-jubels'],
        ['familiesite', '8001571/johannes-jacobus-jubels']
      ]
    },
    7: {
      voornamen: 'Maria Sophia', achternaam: 'Jurgens',
      geb: ['1880-12-14', 'Amsterdam'],
      foto: { src: 'afbeeldingen/portret-maria-sophia-jurgens.jpg', breedte: 240, hoogte: 253,
        alt: 'Zwart-witfoto van Maria Sophia Jurgens op latere leeftijd, met grijs haar en een donkere hoed',
        bijschrift: 'Foto via MyHeritage' },
      documenten: ['jubels'],
      bronnen: ['h1904', 'gkj']
    },

    /* Generatie IV: overgrootouders */
    8: {
      voornamen: 'Jan', achternaam: 'Nijland',
      geb: ['1828-06-17', 'Deventer'], ovl: ['1893-05-19', 'Deventer'],
      beroep: 'landbouwer, later stadsarbeider', beroepElders: 'werkman, landarbeider',
      bronnen: ['g1828', 'h1859', 'o1893'],
      stambomen: [
        ['groenklos', '1000113/jan-nijland'],
        ['cauwenberghe', '1126642/jan-nijland'],
        ['maij', '1511767/jan-nijland']
      ]
    },
    9: {
      voornamen: 'Gerridina', achternaam: 'Runneboom',
      geb: ['1836-08-07', 'Wijhe'], ovl: ['1906-11-10', 'Deventer'],
      bronnen: ['g1836', 'h1859', 'o1906'],
      stambomen: [['cauwenberghe', '1126643/gerridina-runneboom']]
    },
    10: {
      voornamen: 'Bernardus', achternaam: 'Joosten',
      geb: ['1833-04-12', 'Driel'], ovl: ['1904-09-20', 'Deventer'],
      beroep: 'daglooner',
      bronnen: ['g1833', 'h1865', 'o1904'],
      stambomen: [
        ['kleinekort', '1004406/bernardus-joosten'],
        ['anders', '1500017/bernardus-joosten']
      ]
    },
    11: {
      voornamen: 'Wilhelmina', achternaam: 'van den Boogaard',
      geb: ['1843-09-25', 'Appeltern'], ovl: ['1898-12-06', 'Deventer'],
      bijzonderheden: ['In haar geboorteakte staat geen vader.'],
      bronnen: ['g1843', 'h1865', 'o1898'],
      stambomen: [['anders', '1500018/wilhelmina-joosten-geboren-bogaard-van-den']]
    },
    12: {
      voornamen: 'Johannes Jacobus', achternaam: 'Jubels',
      geb: ['1854-01-21', 'Amsterdam'],
      beroep: 'kistenmaker, later werkman', beroepElders: 'koffiebrander',
      woonde: ['Nieuwe Leliestraat 184, Amsterdam (tussen 1874 en 1893)'],
      bijzonderheden: ['Het bevolkingsregister noemt 20 januari 1854 als geboortedatum.'],
      bronnen: ['h1879', 'h1904'],
      stambomen: [['leeuwerik', '1500882/johannes-jacobus-jubels']]
    },
    13: {
      voornamen: 'Maria Susanna', achternaam: 'Beekman',
      geb: ['ca. 1856', 'Amsterdam'],
      beroep: 'dienstbode',
      bronnen: ['h1879', 'h1904'],
      stambomen: [['beekman', '1500673/maria-susanna-beekman']]
    },
    14: {
      voornamen: 'Leendert', achternaam: 'Jurgens',
      geb: ['1847-09-14', 'Amsterdam'],
      beroep: 'kruier, later werkman',
      bronnen: ['h1873', 'h1904'],
      stambomen: [['beekman', '1500838/leendert-jurgens-jurggens']]
    },
    15: {
      voornamen: 'Sophia Wilhelmina', achternaam: 'van der Nolden',
      geb: ['1852-12-23', 'Amsterdam'], ovl: ['1934-12-23', 'Haarlem'],
      bronnen: ['h1873', 'o1934'],
      stambomen: [['beekman', '1500839/sophia-wilhelmina-van-der-nolden']]
    },

    /* Generatie V: betovergrootouders */
    16: {
      voornamen: 'Gradus (Gerardus)', achternaam: 'Nijland',
      ged: ['1794-12-10', 'Raalte'],
      beroep: 'landbouwer; dagloner (1828)', beroepElders: 'bouwman',
      bronnen: ['h1820', 'g1828'],
      stambomen: [
        ['groenklos', '1000140/gradus-nijland'],
        ['cauwenberghe', '1126690/gerardus-gradus-nijland'],
        ['devries', '30063048/gerardus-nijland']
      ]
    },
    17: {
      voornamen: 'Joanna', achternaam: 'Santkamp', ook: 'Joanna Jansen',
      ged: ['1790-10-06', 'Olst'],
      ovl: ['1839-01-10', 'Deventer', 'volgens MyHeritage, geen akte gevonden'],
      beroep: 'dienstbode',
      bijzonderheden: [
        'In de huwelijksakte heet zij Joanna Jansen of Santkamp.',
        'Haar overlijden is niet terug te vinden in Open Archieven, terwijl Deventer daar goed gedekt is.'
      ],
      bronnen: ['h1820'],
      stambomen: [['cauwenberghe', '1126691/joanna-jenneken-santkamp-zandkamp-of-jansen']]
    },
    18: {
      voornamen: 'Gerrit', achternaam: 'Runneboom',
      geb: ['ca. 1789', 'Wijhe', 'afgeleid uit de overlijdensakte'],
      ovl: ['1846-06-10', 'Hengeveld (Wijhe)', '57 jaar'],
      beroep: 'bouwman',
      bijzonderheden: [
        'MyHeritage noemt ca. 1784 als geboortejaar en een doop op 6 maart 1787 in Raalte. De overlijdensakte noemt 57 jaar en Wijhe als geboorteplaats. Die doop hoort dus bij een naamgenoot.'
      ],
      bronnen: ['o1846', 'g1836', 'h1859'],
      stambomen: [['cauwenberghe', '1126692/gerrit-runneboom']]
    },
    19: {
      voornamen: 'Gerrigje', achternaam: 'Veldhuis',
      geb: ['1799-07-13', 'Olst'],
      ovl: ['1872-02-01', 'Raalte', 'volgens MyHeritage, geen akte gevonden'],
      bronnen: ['o1846', 'g1836', 'h1859'],
      stambomen: [['cauwenberghe', '1126693/gerregien-gerrigje-veldhuis']]
    },
    20: {
      voornamen: 'Gerardus (Gerrit)', achternaam: 'Joosten',
      geb: ['1801-08-30', 'Driel (Heteren)'],
      ovl: ['1888-08-10', 'Arnhem', 'volgens MyHeritage, geen akte gevonden'],
      beroep: 'arbeider, daglooner', beroepElders: 'gemeentebesteller, bezembinder',
      bijzonderheden: [
        'Was weduwnaar van Anna Maria Jansen toen hij met Geertruida Groenen trouwde.',
        'De Gerardus Joosten die in 1893 in Arnhem overleed, is een naamgenoot uit Huissen.'
      ],
      bronnen: ['h1832', 'g1833', 'h1865'],
      stambomen: [
        ['junicke', '2026342/gerardus-joosten'],
        ['kleinekort', '1004208/gerardus-gradus-gerrit-gradus-joosten'],
        ['dehaan', '1500030/gerardus-gerrit-of-gradus-joosten']
      ]
    },
    21: {
      voornamen: 'Geertruida', achternaam: 'Groenen',
      geb: ['1796-09-19', 'Elst'], ovl: ['1838-12-26', 'Driel'],
      beroep: 'arbeidster',
      bronnen: ['h1832', 'o1838'],
      stambomen: [
        ['cauwenberghe', '1126695/geertruida-groenen'],
        ['kleinekort', '1002353/geertruida-groenen'],
        ['zanden', '2006432/gertruida-trui-groenen']
      ]
    },
    23: {
      voornamen: 'Alagonda', achternaam: 'van den Boogaard',
      beroep: 'arbeidster', woonde: ['Appeltern'],
      bronnen: ['g1843', 'o1898']
    },
    24: {
      voornamen: 'Willem', achternaam: 'Jubels',
      geb: ['1823-10-06', 'Amsterdam'],
      ovl: ['1897-07-15', 'Amsterdam', 'volgens MyHeritage, geen akte gevonden'],
      beroep: 'wijnkopersknecht, later aanspreker', beroepElders: 'schoenmaker',
      woonde: ['Bloemgracht 96, Amsterdam (tussen 1874 en 1893)', 'Anjelierstraat 289, Amsterdam'],
      bijzonderheden: [
        'Kwam na het overlijden van zijn moeder op 22 augustus 1840 in het weeshuis in Amsterdam, zestien jaar oud. Zijn vader was al in 1829 overleden.'
      ],
      bronnen: ['h1847', 'h1879'],
      stambomen: [
        ['leeuwerik', '1500013/willem-jubels'],
        ['hienen', '8502497/willem-jubels'],
        ['smitsarts', '1001047/willem-jubels']
      ]
    },
    25: {
      voornamen: 'Adriana Maria', achternaam: 'Kok',
      geb: ['1821-03-23', 'Amsterdam'],
      ovl: ['1877-12-09', 'Amsterdam', 'volgens MyHeritage, geen akte gevonden'],
      bronnen: ['h1847', 'h1879'],
      stambomen: [
        ['leeuwerik', '1500014/adriana-maria-jubels'],
        ['hienen', '8502498/adriana-maria-kok']
      ]
    },
    26: {
      voornamen: 'Dirk', achternaam: 'Beekman',
      geb: ['1830-12-21', 'Amsterdam'],
      beroep: 'koperslager',
      bronnen: ['h1853', 'h1879'],
      stambomen: [
        ['beekman', '1500637/dirk-beekman'],
        ['vanlaun', '1500047/dirk-beekman']
      ]
    },
    27: {
      voornamen: 'Suzanna Maria', achternaam: 'Visser',
      geb: ['ca. 1830', 'Amsterdam'],
      ovl: ['1866-06-28', 'Amsterdam', 'volgens MyHeritage, geen akte gevonden'],
      bronnen: ['h1853', 'h1879'],
      stambomen: [['beekman', '1500672/susanna-maria-visser']]
    },
    28: {
      voornamen: 'Johannes', achternaam: 'Jurgens',
      geb: ['1803-11-26', 'Amsterdam'], ged: ['1803-12-04', 'Westerkerk, Amsterdam'],
      ovl: ['1896-06-27', 'Amsterdam', 'volgens MyHeritage, geen akte gevonden'],
      beroep: 'touwslager, later kruier',
      bijzonderheden: ['Was in militaire dienst van 1 mei 1822 tot 10 maart 1827.'],
      bronnen: ['h1840', 'h1873'],
      stambomen: [
        ['wettenkaskens', '2511982/johannes-jurgens'],
        ['vankooten', '1510355/johannes-jurgens']
      ]
    },
    29: {
      voornamen: 'Anna Margaretha', achternaam: 'Dresselhuis',
      geb: ['1806-04-24', 'Sloterdijk'],
      ovl: ['1860-05-18', 'Amsterdam', 'volgens MyHeritage, geen akte gevonden'],
      beroep: 'wasvrouw',
      bronnen: ['h1840', 'h1873'],
      stambomen: [
        ['wettenkaskens', '2511983/anna-margaretha-dresselhuis-dresselhuys-jurgens'],
        ['vankooten', '1510356/anna-margaretha-dresselhuis']
      ]
    },
    30: {
      voornamen: 'Nicolaas', achternaam: 'van der Nolden',
      woonde: ['Amsterdam'],
      bronnen: ['h1873', 'o1934']
    },
    31: {
      voornamen: 'Sophia Willemina', achternaam: 'Grotjohan', ook: 'Grotjohann',
      woonde: ['Amsterdam'],
      bronnen: ['h1873', 'o1934']
    },

    /* Generatie VI: oudouders */
    32: {
      voornamen: 'Wilhelmus', achternaam: 'Lamberts of Nijland',
      vaktekst: ['Wilhelmus Lamberts', 'of Nijland'],
      geb: ['1761'],
      bronnen: ['h1820', 'mh2'],
      stambomen: [
        ['cauwenberghe', '1127611/wilhelmus-nijland-of-lamberts'],
        ['devries', '30048405/wilhelmus-lamberti-nijland']
      ]
    },
    33: {
      voornamen: 'Johanna', achternaam: 'Hendriks',
      geb: ['1763'],
      bronnen: ['h1820', 'mh2'],
      stambomen: [
        ['cauwenberghe', '1127612/johanna-hendriks'],
        ['devries', '30048401/janna-hendriks-nijland-geboren-klink']
      ]
    },
    34: {
      voornamen: 'Jan', achternaam: 'Jansen of Santkamp', vaktekst: ['Jan Jansen', 'of Santkamp'],
      bronnen: ['h1820']
    },
    35: { voornamen: 'Gerrigen', achternaam: 'Jansen', beroep: 'werkvrouw', bronnen: ['h1820'] },
    36: { voornamen: 'Gerrit', achternaam: 'Runneboom', bronnen: ['o1846', 'mh2'] },
    37: { voornamen: 'Gerritdina', achternaam: 'Schoots', bronnen: ['o1846', 'mh2'] },
    38: {
      voornamen: 'Teunis', achternaam: 'Veldhuis',
      geb: ['ca. 1762', 'Olst', 'afgeleid uit de overlijdensakte'],
      ovl: ['1837-02-07', 'Olst', '75 jaar'],
      beroep: 'daghuurder',
      bronnen: ['o1837a', 'mh2']
    },
    39: {
      voornamen: 'Maria', achternaam: 'van der Haar',
      geb: ['ca. 1759', 'Holten', 'afgeleid uit de overlijdensakte'],
      ovl: ['1837-03-05', 'Olst', '78 jaar'],
      beroep: 'daghuurdersche',
      bronnen: ['o1837b', 'mh2']
    },
    40: {
      voornamen: 'Bernardus', achternaam: 'Joosten',
      geb: ['1762', 'Driel'], ovl: ['1832-03-17', 'Driel'],
      bronnen: ['h1832', 'mh2'],
      stambomen: [['dehaan', '1500040/berent-joosten']]
    },
    41: {
      voornamen: 'Wilhelmina', achternaam: 'Sennekes',
      geb: ['ca. 1775', 'Heteren'],
      beroep: 'arbeidster',
      bronnen: ['h1832', 'mh2'],
      stambomen: [['dehaan', '1500041/wilhelmina-joosten']]
    },
    42: {
      voornamen: 'Hermen', achternaam: 'Groenen',
      geb: ['1764'],
      bronnen: ['h1832', 'o1838', 'mh2'],
      stambomen: [['cauwenberghe', '1127596/hermanus-hermen-groenen']]
    },
    43: {
      voornamen: 'Antonia', achternaam: 'Wilbers',
      geb: ['ca. november 1759'], ovl: ['1833-09-30', 'Driel'],
      beroep: 'arbeidster',
      bronnen: ['h1832', 'o1838', 'mh2'],
      stambomen: [['cauwenberghe', '1127597/antonia-wilbers']]
    },
    48: {
      voornamen: 'Willem', achternaam: 'Jubels',
      geb: ['1797-07-21', 'Amsterdam'],
      ovl: ['1829-08-03', 'Amsterdam', 'volgens MyHeritage, geen akte gevonden'],
      beroep: 'schoenmaker, later schoenmakersknecht', beroepElders: 'schoenlapper',
      woonde: ['Tuinstraat 146, Amsterdam (1816)'],
      bronnen: ['h1816', 'h1847', 'mh2']
    },
    49: {
      voornamen: 'Pieternella Christina', achternaam: 'Hoogendorp', ook: 'Petronella Christina Hogendorp',
      vaktekst: ['Pieternella Chr.', 'Hoogendorp'],
      geb: ['ca. 1793', 'Amsterdam'],
      bijzonderheden: [
        'MyHeritage schrijft Petronella Christina Hogendorp. De huwelijksakte van 1816 schrijft Pieternella Christina Hoogendorp.'
      ],
      bronnen: ['h1816', 'h1847']
    },
    50: { voornamen: 'Anthonie', achternaam: 'Kok', beroep: 'opkorter', bronnen: ['h1847'] },
    51: {
      voornamen: 'Maria', achternaam: 'Pelgrim',
      ged: ['1791-09-07', 'Amsterdam'],
      ovl: ['1847-07-05', 'Amsterdam', 'volgens MyHeritage, geen akte gevonden'],
      bronnen: ['h1847', 'mh2'],
      stambomen: [['leeuwerik', '1500869/maria-pelgrim']]
    },
    52: {
      voornamen: 'Jan Theodorus', achternaam: 'Beekman',
      geb: ['1795-06-05', 'Amsterdam'], ged: ['1795-07-03', 'Amsterdam'],
      beroep: 'metselaar; later sigarenmaker en zilversmidsknecht', beroepElders: 'sjouwerman',
      bijzonderheden: ['Rooms-katholiek gedoopt. Getuigen waren Jan Hermanus Brans en Alida Munk.'],
      bronnen: ['h1824', 'h1853', 'mh2'],
      stambomen: [
        ['beekman', '1500594/jan-theodorus-beekman'],
        ['vanlaun', '1500038/jan-theodorus-beekman']
      ]
    },
    53: {
      voornamen: 'Jannetje', achternaam: 'Swart',
      geb: ['1799-12-14', 'Amsterdam'], ged: ['1799-12-15', 'Noorderkerk, Amsterdam'],
      ovl: ['1853-10-21', 'Amsterdam'],
      beroep: 'werkster',
      bronnen: ['h1853', 'mh2'],
      stambomen: [
        ['beekman', '1500635/jannetje-swart'],
        ['vanlaun', '1500039/jannetje-beekman']
      ]
    },
    54: { voornamen: 'Johannes', achternaam: 'Visser', beroep: 'timmerman', bronnen: ['h1853'] },
    55: { voornamen: 'Maria', achternaam: 'van der Droog', bronnen: ['h1853'] },
    56: { voornamen: 'Jan', achternaam: 'Jurgens', bronnen: ['h1840'] },
    57: { voornamen: 'Cornelia', achternaam: 'Lena', bronnen: ['h1840'] },
    58: { voornamen: 'Frans Willem', achternaam: 'Dresselhuis', bronnen: ['h1840'] },
    59: { voornamen: 'Sara', achternaam: 'Faber', bronnen: ['h1840'] },

    /* Generatie VII: oudgrootouders */
    86: { voornamen: 'Joannes', achternaam: 'Wilbers', onbevestigd: true, bronnen: ['mh2'] },
    87: { voornamen: 'Wilhelma', achternaam: 'Tunissen', onbevestigd: true, bronnen: ['mh2'] },
    96: {
      voornamen: 'Johannes', achternaam: 'Jubels',
      ovl: ['1800-12-05', 'Amsterdam'],
      bijzonderheden: ['Overleden in het Spin- en Werkhuis, het Amsterdamse werkhuis voor armlastigen.'],
      bronnen: ['o1800', 'h1816', 'mh2']
    },
    97: {
      voornamen: 'Stijntje', achternaam: 'Klijssen',
      geb: ['ca. 1753', 'Amsterdam'],
      ovl: ['1827-09-09', 'Amsterdam', 'volgens MyHeritage, geen akte gevonden'],
      bronnen: ['h1816', 'mh2', 'fs97']
    },
    98: { voornamen: 'Jan', achternaam: 'Hoogendorp', bronnen: ['h1816'] },
    99: { voornamen: 'Kristina', achternaam: 'Sierag', bronnen: ['h1816'] },
    104: {
      voornamen: 'Dirck', achternaam: 'Beekman', ook: 'Dirk Beekman',
      bijzonderheden: ['MyHeritage schrijft Dirk; de huwelijksakte van 1824 schrijft Dirck.'],
      bronnen: ['h1824', 'mh2']
    },
    105: { voornamen: 'Anna Margaretha', achternaam: 'Brans', bronnen: ['h1824', 'mh2'] },
    106: { voornamen: 'Casper', achternaam: 'Swart', beroep: 'turfdrager', bronnen: ['h1824', 'mh2'] },
    107: {
      voornamen: 'Jacoba', achternaam: 'Boekstue', ook: 'Jacoba Boekstal',
      bijzonderheden: ['MyHeritage schrijft Boekstal; de huwelijksakte van 1824 schrijft Boekstue.'],
      bronnen: ['h1824', 'mh2']
    },

    /* Generatie VIII: oudovergrootouders */
    194: {
      voornamen: 'Willem', achternaam: 'Klijssen', woonde: ['Amsterdam'], onbevestigd: true,
      bronnen: ['mh2', 'fs194']
    },
    195: {
      voornamen: 'Hester', achternaam: 'van Riensdijk', woonde: ['Amsterdam'], onbevestigd: true,
      bronnen: ['mh2', 'fs195']
    }
  },

  /*
   * Gezinnen: man en vrouw zijn nummers uit de kwartierstaat, of een
   * beschrijving als de partner zelf niet in de kwartierstaat staat.
   */
  gezinnen: [
    { man: 2, vrouw: 3, tr: ['1934-05-09', 'Amsterdam'], kinderen: [] },
    { man: 4, vrouw: 5, tr: ['1903-09-03', 'Deventer'], kinderen: [
      { naam: 'Hermanus Bernardus Jan Nijland', geb: ['1904-05-06', 'Deventer'], ovl: ['1905-09-06'] },
      { naam: 'Geertruida Wilhelmina Gerritdina Nijland', geb: ['1906-06-14', 'Deventer'], ovl: ['1966-10-25', 'Apeldoorn'],
        tr: [['Jannes Uiterwijk', '1934-06-21', 'Apeldoorn'], ['Jan Gijtenbeek']],
        foto: { src: 'afbeeldingen/portret-geertruida-wilhelmina-gerritdina-nijland.jpg', breedte: 98, hoogte: 98,
          alt: 'Portret van Geertruida Wilhelmina Gerritdina Nijland met bril', bijschrift: 'Foto via MyHeritage' } },
      { nr: 2 },
      { naam: 'Gertruda Katharina Nijland', geb: ['1910-12-11', 'Oberhausen, Duitsland'], ovl: ['2007'],
        beroep: 'fabrieksarbeidster', tr: [['Bernhard Prins', '1928-01-26', 'Deventer']] },
      { naam: 'Johanna Maria Nijland', geb: ['1912-09-14', 'Deventer'], tr: [['Gerardus Jacobus Pieters', '1935-10-23', 'Deventer']] },
      { naam: 'Bernardus Nijland', geb: ['1914-11-03', 'Deventer'], ovl: [null, 'Rheden'], beroep: 'schoenmaker',
        tr: [['Jantje Wijers (Weijers)', '1938-04-27', 'Arnhem']] }
    ] },
    { man: { naam: 'Martinus Plijter', geb: ['1874-07-30', 'Purmerend'], ovl: ['1930-01-05'], beroep: 'los werkman' },
      vrouw: 5, tr: ['1928-04-19', 'Deventer'], kinderen: [] },
    { man: 6, vrouw: 7, tr: ['1904-12-28', 'Amsterdam'], kinderen: [
      { naam: 'Maria Sophia Jubels', geb: ['1905'] },
      { naam: 'Sophia Wilhelmina Jubels', geb: ['1907'], tr: [['Gerardus Adrianus van Delden', '1932-09-15', 'Amsterdam']] },
      { naam: 'Maria Suzanna Jubels', geb: ['1909', 'Amsterdam'], tr: [['August Egidius Tap', '1933-05-10', 'Amsterdam']] },
      { nr: 3 },
      { naam: 'Johannes Jacobus Jubels', geb: ['1913-03-01', 'Amsterdam'], tr: [['Johanna Tjaltje Haagsma', '1936-09-16', 'Amsterdam']] },
      { naam: 'Anna Jubels', geb: ['1920'] }
    ] },
    { man: 8, vrouw: 9, tr: ['1859-04-28', 'Deventer'], kinderen: [
      { naam: 'Gradus Johannes Nijland', geb: ['1860', 'Deventer'], ovl: ['1863-11-08', 'Deventer'] },
      { naam: 'Gradus Nijland', geb: ['1862', 'Deventer'], ovl: ['1870-11-26', 'Deventer'] },
      { naam: 'Johanna Maria Nijland', geb: ['1864', 'Deventer'], ovl: ['1940-04-03', 'Deventer'] },
      { naam: 'Gerritje Nijland', geb: ['1865-11', 'Deventer'], ovl: ['1866-01-16', 'Deventer'] },
      { naam: 'Johannes Nijland', geb: ['1867', 'Deventer'], ovl: ['1870-10-23', 'Deventer'] },
      { naam: 'Gerritje Nijland', geb: ['1868-08', 'Deventer'], ovl: ['1869-04-14', 'Deventer'] },
      { naam: 'Johannes Franciscus Nijland', geb: ['1870', 'Deventer'], ovl: ['1948-12-23', 'Venray'], beroep: 'daglooner, stadsarbeider' },
      { naam: 'Gerritdina Nijland', geb: ['1871-12', 'Deventer'], ovl: ['1872-08-05', 'Deventer'] },
      { naam: 'Gradus Johannes Nijland', geb: ['1874', 'Deventer'], ovl: ['1943-02-20', 'Deventer'] },
      { naam: 'Gerritdina Nijland', geb: ['1876', 'Deventer'], ovl: ['1878-12-24', 'Deventer'] },
      { nr: 4 },
      { naam: 'Gradus Nijland', geb: ['1880', 'Deventer', 'volgens MyHeritage'], ovl: ['1882-01-07', 'Deventer'],
        toelichting: 'Waarschijnlijk de tweelingbroer van Hermanus Hendrikus. Dan is hij geboren op 15 augustus 1879.' }
    ] },
    { man: 10, vrouw: 11, tr: ['1865-09-07', 'Deventer', 'datum van de akte'], kinderen: [
      { naam: 'Bernardus Joosten', geb: ['1867-09-16', 'Deventer'], ovl: ['1941-05-25', 'Deventer'], beroep: 'trompetter',
        tr: [['Willemina Stegeman', '1894-01-04', 'Deventer']] },
      { naam: 'Sebastina Joosten', geb: ['1870-08-15', 'Deventer'], ovl: ['1943-02-17', 'Zutphen'], beroep: 'dienstbode',
        tr: [['Gerrit Plijter', '1894-06-20', 'Den Haag']] },
      { naam: 'Roelof Joosten', geb: ['1873-12-08', 'Deventer'] },
      { naam: 'Allegonda Joosten', geb: ['1877-07-17', 'Deventer'], tr: [['Albert Schuitemaker', '1900-11-11', 'Edam']] },
      { nr: 5 }
    ] },
    { man: 12, vrouw: 13, tr: ['1879-07-30', 'Amsterdam'], kinderen: [{ nr: 6 }] },
    { man: 14, vrouw: 15, tr: ['1873-09-10', 'Amsterdam'], kinderen: [
      { naam: 'Maria Sophia Jurgens', geb: ['1878-11-09', 'Amsterdam'], ovl: ['1879-11-06', 'Amsterdam'] },
      { nr: 7 },
      { naam: 'Louisa Geertruida Jurgens', geb: ['1882-10-07', 'Amsterdam'],
        tr: [['Leonardus Johannes Henderikus Fransen', '1908-04-30', 'Amsterdam']] },
      { naam: 'Engelina Jurgens', geb: ['1886'] },
      { naam: 'Albert Jurgens', geb: ['1891'] },
      { naam: 'Bertha Cornelia Jurgens', geb: ['1893'] }
    ] },
    { man: 16, vrouw: 17, tr: ['1820-05-03', 'Deventer'], kinderen: [
      { naam: 'Willem Nijland', geb: ['1822-05-12', 'Deventer'], beroep: 'bouwman' },
      { nr: 8 }
    ] },
    { man: 18, vrouw: 19, tr: ['1823-01-08', 'Wijhe'], kinderen: [
      { naam: 'Gerrit Runneboom', geb: ['1823-10-17', 'Wijhe'], ged: ['1823-10-17', 'Boerhaar'], ovl: ['1893-08-21', 'Raalte'] },
      { naam: 'Maria Runneboom', geb: ['1826-03-05', 'Wijhe'] },
      { naam: 'Gerrit Jan Runneboom', geb: ['1828-03-21', 'Wijhe'] },
      { naam: 'Gerridina Runneboom', geb: ['1830-01-12', 'Wijhe'], ovl: ['vóór augustus 1836'] },
      { naam: 'Hendrikus Runneboom', geb: ['1831-05-17', 'Wijhe'] },
      { naam: 'Johannes Runneboom', geb: ['1834-10-22', 'Wijhe'] },
      { nr: 9 },
      { naam: 'Antonia Runneboom', geb: ['1838-05-11', 'Wijhe'] },
      { naam: 'Johanna Runneboom', geb: ['1841-07-24', 'Wijhe'], ovl: ['vóór augustus 1845'] },
      { naam: 'Johanna Runneboom', geb: ['1845-08-12', 'Wijhe'] }
    ] },
    { man: 20, vrouw: { naam: 'Anna Maria Jansen', geb: ['1798-01-05', 'Driel (Heteren)'], ovl: ['1830-03-30', 'Driel (Heteren)'], beroep: 'arbeidster' },
      tr: ['1825-11-26', 'Heteren'], kinderen: [
      { naam: 'Bernardus Joosten', geb: ['1825-11-15', 'Driel (Heteren)'], ovl: ['1831-11-14', 'Driel (Heteren)'] },
      { naam: 'Johannis Joosten', geb: ['1827-05-11', 'Driel (Heteren)'], ovl: ['1837-12-30', 'Driel (Heteren)'] },
      { naam: 'Hendrikus Wilhelmus Joosten', geb: ['1828-12-10', 'Driel (Heteren)'], ovl: ['1830-08-12', 'Driel (Heteren)'] },
      { naam: 'Aleida Joosten', geb: ['1830-01-18', 'Driel (Heteren)'], ovl: ['1830-02-02', 'Driel (Heteren)'] }
    ] },
    { man: 20, vrouw: 21, tr: ['1832-06-14', 'Heteren'], kinderen: [
      { nr: 10 },
      { naam: 'Antonia (Tonia) Joosten', geb: ['1834-09-01', 'Driel (Heteren)'], ovl: ['1888-11-23', 'Elden (Elst)'], beroep: 'dienstbode',
        tr: [['Johannes Peters', '1865-05-10', 'Elst']] },
      { naam: 'Wilhelmus Joosten', geb: ['1837-04-14', 'Driel (Heteren)'], ovl: ['1839-01-24', 'Driel (Heteren)'] },
      { naam: 'Anna Maria Joosten', geb: ['1838-04-04', 'Driel (Heteren)'], ovl: ['1839-07-31', 'Driel (Heteren)'] }
    ] },
    { man: 20, vrouw: { naam: 'Johanna Jansen', geb: ['1816-01-21', 'Ochten'], ovl: ['1905-06-05', 'Arnhem'] },
      tr: ['1839-05-03', 'Heteren'], kinderen: [
      { naam: 'Johannes Joosten', geb: ['1840-07-19', 'Driel (Heteren)'], ovl: ['1841-10-30', 'Driel (Heteren)'] },
      { naam: 'Jacoba Joosten', geb: ['1840-07-19', 'Driel (Heteren)'], ovl: ['1842-07-07', 'Driel (Heteren)'] },
      { naam: 'Bastiaan Joosten', geb: ['1842-03-17', 'Driel (Heteren)'], ovl: ['1866-09-13', 'Arnhem'], beroep: 'opperman' },
      { naam: 'Jan Theodorus Joosten', geb: ['1844-06-11', 'Driel (Heteren)'], ovl: ['1881-04-25', 'Arnhem'], beroep: 'metselaar, arbeider',
        tr: [['Maria Meijer', '1871-09-20', 'Arnhem']] },
      { naam: 'Jacoba Joosten', geb: ['1847-01-26', 'Driel (Heteren)'], ovl: ['1890-08-16', 'Arnhem'],
        tr: [['Everhardus Westerveld', '1870-10-26', 'Arnhem']] },
      { naam: 'Willemina Joosten', geb: ['1849-07-02', 'Driel (Heteren)'], ovl: ['1855-08-11', 'Arnhem'] },
      { naam: 'Johanna Joosten', geb: ['1851-06-20', 'Driel (Heteren)'], ovl: ['1854-12-19', 'Arnhem'] },
      { naam: 'Gerarda Joosten', geb: ['1853-04-25', 'Driel (Heteren)'], ovl: ['1931-01-22', 'Arnhem'],
        tr: [['Johannes Hendrikus Hengeveld', '1877-11-28', 'Arnhem']] },
      { naam: 'Jan Willem Joosten', geb: ['1856-11-22', 'Arnhem'], ovl: ['1857-03-20', 'Arnhem'] },
      { naam: 'Johanna Willemina Joosten', geb: ['1858-06-02', 'Arnhem'], ovl: ['1941-05-03', 'Arnhem'],
        tr: [['Wouter Peeters', '1879-12-17', 'Arnhem']] },
      { naam: 'Elisabeth Joosten', geb: ['1861-09-08', 'Arnhem'], ovl: ['1862-11-26', 'Arnhem'] }
    ] },
    { vrouw: 23, kinderen: [{ nr: 11 }] },
    { man: 24, vrouw: 25, tr: ['1847-08-25', 'Amsterdam'], kinderen: [
      { naam: 'Maria Jubels', geb: ['1848-06-11', 'Amsterdam'], ovl: ['1890-01-23', 'Amsterdam'], beroep: 'dienstbode',
        tr: [['Willem Jan Morison', '1874-02-10', 'Amsterdam']] },
      { naam: 'Catharina Anna Jubels', geb: ['1849-08-30', 'Amsterdam'], ovl: ['1918', 'Amsterdam'], beroep: 'dienstbode',
        tr: [['Dooitze Poletiek', '1882-06-01', 'Amsterdam']] },
      { naam: 'Willem Jubels', geb: ['1851-01-08', 'Amsterdam'], ovl: ['1937-04-17', 'Amsterdam'], beroep: 'bakkersknecht, kruier, tapijtklopper',
        tr: [['(Johanna) Christina van der Hagen', '1875-04-28', 'Amsterdam']] },
      { naam: 'Petronella Christina Jubels', geb: ['1853'], ovl: ['1853-11-10', 'Amsterdam'] },
      { nr: 12 },
      { naam: 'Adriana Maria (Jansje) Jubels', geb: ['1862-01-05', 'Amsterdam'], ovl: ['1936-10-01', 'Amsterdam'], beroep: 'dienstbode',
        tr: [['Hermanus Hendricus van der Lichte', '1883-11-01']] }
    ] },
    { man: 24, vrouw: { naam: 'Alida Steijling', geb: ['1831-06-15', 'Amsterdam'], ovl: ['ca. 1898'],
      toelichting: 'Over haar verscheen in 1982 ‘De levensroman van Alida Steijling’ van Ina de Vries-van der Lichte.' },
      tr: ['1878-06-26', 'Amsterdam'], kinderen: [] },
    { man: 26, vrouw: 27, tr: ['1853-11-23', 'Amsterdam'], kinderen: [
      { nr: 13 },
      { naam: 'Anna Suzanna Beekman', geb: ['1862-10-23', 'Amsterdam'] }
    ] },
    { man: 26, vrouw: { naam: 'Johanna Cornelia Sanou', geb: ['1837', 'Amsterdam'], beroep: 'dienstbaar' },
      tr: ['1867-11-13', 'Amsterdam'], kinderen: [] },
    { man: 28, vrouw: 29, tr: ['1840-09-30', 'Amsterdam'], kinderen: [
      { naam: 'Johannes Jurgens', geb: ['1829-05-16', 'Amsterdam'], ovl: ['tussen 1899 en 1904'], beroep: 'lantaarnontsteker',
        tr: [['Cornelia Hendrika Offerman', '1854-07-19', 'Amsterdam']] },
      { naam: 'Anna Cornelia Jurgens', geb: ['1832', 'Amsterdam'] },
      { naam: 'Engelina Jurgens', geb: ['1835', 'Amsterdam'] },
      { naam: 'Jan Jurgens', geb: ['ca. 1838', 'Amsterdam'], beroep: 'kruier' },
      { naam: 'Anna Margaretha Jurgens', geb: ['1841-10-19', 'Amsterdam'], ovl: ['1918-07-08', 'Amsterdam'],
        tr: [['Albertus Cornelisz Karskens', '1902-06-19', 'Amsterdam']],
        foto: { src: 'afbeeldingen/portret-anna-margaretha-jurgens.jpg', breedte: 134, hoogte: 180,
          alt: 'Foto van Anna Margaretha Jurgens op latere leeftijd, staand voor een raam met sierhek', bijschrift: 'Foto via MyHeritage' } },
      { naam: 'Franciscus Wilhelm Jurgens', geb: ['1844-09-15', 'Amsterdam'], beroep: 'kurkensnijder' },
      { nr: 14 },
      { naam: 'Rolina Juliana Jurgens', geb: ['1849-01-11', 'Amsterdam'], ovl: ['1870-10-11', 'Amsterdam'] },
      { naam: 'Hendrik Jurgens', geb: ['1851-10-18', 'Amsterdam'], ovl: ['1921-05-17', 'Amsterdam'], beroep: 'diamantslijper',
        tr: [['Anna Elisabeth Filee', '1874-02-05', 'Amsterdam']] }
    ] },
    { man: 30, vrouw: 31, kinderen: [{ nr: 15 }] },
    { man: 32, vrouw: 33, tr: ['1784-06-06', 'Raalte', 'volgens MyHeritage'], kinderen: [
      { naam: 'Hermannus Nijland', ged: ['1785-04-30', 'Raalte'] },
      { naam: 'Joannes Nijland', ged: ['1787-01-10', 'Raalte'] },
      { naam: 'Jan Lamberts Nijland', ged: ['1788-11-23', 'Raalte'] },
      { naam: 'Joanna Nijland', ged: ['1791-02-01', 'Raalte'] },
      { naam: 'Hermina Nijland', ged: ['1793-01-18', 'Raalte'] },
      { nr: 16 }
    ] },
    { man: 34, vrouw: 35, kinderen: [
      { nr: 17 },
      { naam: 'Johanna Zandkamp', geb: ['1794-01-04', 'Voorst'], ged: ['1794-01-04', 'Duistervoorde'],
        tr: [['Antonie (Antonius) Struik', '1828-05-08', 'Kampen']] },
      { naam: 'Gardiena Santkamp', ged: ['1796-05-25', 'Duistervoorde'], ovl: ['1815-08-25', 'Deventer'] }
    ] },
    { man: 36, vrouw: 37, kinderen: [{ nr: 18 }] },
    { man: 38, vrouw: 39, kinderen: [
      { naam: 'Lammerdina Veldhuis', geb: ['ca. 1791', 'Olst'] },
      { naam: 'Janna Veldhuis', geb: ['ca. december 1792', 'Olst'] },
      { naam: 'Hendrik Veldhuis', geb: ['1794-10-25', 'Olst'] },
      { naam: 'Anna Veldhuis', geb: ['1797-02-19', 'Olst'], ovl: ['1867-01-24', 'Deventer'] },
      { nr: 19 }
    ] },
    { man: 40, vrouw: 41, kinderen: [
      { naam: 'Alijda Joosten', geb: ['1796-04-14', 'Elst'] },
      { nr: 20 },
      { naam: 'Wilhelmus Joosten', geb: ['1804-06-11', 'Heteren'], ovl: ['1827-07-18', 'Doesburg'], beroep: 'flankeur' }
    ] },
    { man: 42, vrouw: 43, tr: ['1787-05-01', 'Eimeren', 'volgens MyHeritage'], kinderen: [
      { naam: 'Aleijda Groenen', geb: ['1788-03-30', 'Eimeren'] },
      { naam: 'Joannes Groenen', geb: ['1789-04', 'Elst (in de Laar)'], ged: ['1789-04-30', 'Elst'] },
      { naam: 'Maria Groenen', geb: ['1790-10', 'Hollanderbroek, Eimeren'], ged: ['1790-10-16', 'Valburg'] },
      { naam: 'Maria Groenen', geb: ['1792-02-01', 'Eimeren'], ovl: ['vóór december 1794', 'Eimeren'] },
      { naam: 'Aalbert Groenen', geb: ['1793-03', 'Hollanderbroek, Eimeren'], ged: ['1793-03-07', 'Eimeren'], ovl: ['1822-06-21', 'Elst'], beroep: 'arbeider' },
      { naam: 'Maria Groenen', geb: ['1794-12-10', 'Eimeren'], ovl: ['1851-06-22', 'Driel'], beroep: 'arbeidster' },
      { nr: 21 },
      { naam: 'Nelke Groenen', geb: ['1799-12', 'Hollanderbroek, Elst'], ged: ['1799-12-25', 'Valburg'] },
      { naam: 'Petrus Groenen', geb: ['1803-06', 'Elst'], ged: ['1803-06-04', 'Hollanderbroek, Eimeren'], ovl: ['1869-01-29', 'Elst'], beroep: 'tabaksplanter, arbeider' }
    ] },
    { man: 48, vrouw: 49, tr: ['1816-12-11', 'Amsterdam'], kinderen: [
      { naam: 'Christina Catharina Jubels', geb: ['1818-02-18', 'Amsterdam'], ovl: ['1842-12-18', 'Veenhuizen'] },
      { nr: 24 },
      { naam: 'Carel Hendrik Jubels', geb: ['1829-08-07', 'Amsterdam'], ovl: ['1829-12-20', 'Amsterdam'] }
    ] },
    { man: 50, vrouw: 51, kinderen: [
      { naam: 'Dirk Kok', geb: ['1813-06-04', 'Amsterdam'], ovl: ['1875-04-03', 'Amsterdam'] },
      { nr: 25 },
      { naam: 'Maria Kok', geb: ['ca. 1827', 'Amsterdam'], ovl: ['1874-09-03', 'Amsterdam'] }
    ] },
    { man: 52, vrouw: { naam: 'Wilhelmina van den Berg', geb: ['ca. 1795', 'Amsterdam'], ovl: ['vóór 10 november 1824'] },
      tr: ['1817-09-24', 'Amsterdam'], kinderen: [
      { naam: 'Johanna Wilhelmina Beekman', geb: ['ca. 1818', 'Amsterdam'] },
      { naam: 'Lena Beekman', geb: ['ca. 1822', 'Amsterdam'] }
    ] },
    { man: 52, vrouw: 53, tr: ['1824-11-10', 'Amsterdam'], kinderen: [
      { naam: 'Casparus Dirk Beekman', geb: ['1827-12-23', 'Amsterdam'], beroep: 'vergulder' },
      { nr: 26 },
      { naam: 'Jacoba Beekman', geb: ['1833', 'Amsterdam'], ged: ['1833-06-29', 'Amsterdam'] },
      { naam: 'Margaretha Beekman', geb: ['1838', 'Amsterdam'], beroep: 'dienstbaar' }
    ] },
    { man: 54, vrouw: 55, kinderen: [{ nr: 27 }] },
    { man: 56, vrouw: 57, kinderen: [{ nr: 28 }] },
    { man: 58, vrouw: 59, kinderen: [{ nr: 29 }] },
    { man: 86, vrouw: 87, kinderen: [
      { naam: 'Jacobus Wilbers', geb: ['ca. april 1755', 'Eimeren'] },
      { naam: 'Elisabetha Wilbers', geb: ['ca. januari 1757', 'Eimeren'] },
      { naam: 'Lucas Wilbers', geb: ['ca. september 1758', 'Eimeren'] },
      { nr: 43 },
      { naam: 'Lucas Wilbers', geb: ['ca. augustus 1761', 'Eimeren'] },
      { naam: 'Lucas Wilbers', geb: ['ca. november 1762', 'Eimeren'] },
      { naam: 'Petrus Wilbers', geb: ['ca. maart 1764', 'Eimeren'] },
      { naam: 'Wilhelmus Wilbers', geb: ['ca. januari 1767', 'Eimeren'] },
      { naam: 'Gerardus Wilbers', geb: ['ca. maart 1768', 'Eimeren'] },
      { naam: 'Joannes Wilbers', geb: ['ca. juli 1774', 'Eimeren'] }
    ] },
    { man: 96, vrouw: 97, tr: ['1797-04-14', 'Amsterdam'], kinderen: [{ nr: 48 }] },
    { man: 98, vrouw: 99, kinderen: [{ nr: 49 }] },
    { man: 104, vrouw: 105, kinderen: [
      { naam: 'Kaatje Beekman', geb: ['ca. juni 1787', 'Amsterdam'] },
      { naam: 'Jan Beekman', geb: ['ca. mei 1789', 'Amsterdam'] },
      { naam: 'Alida Beekman', geb: ['ca. juli 1793', 'Amsterdam'] },
      { nr: 52 },
      { naam: 'Joseph Beekman', geb: ['ca. juli 1799', 'Amsterdam'] }
    ] },
    { man: 106, vrouw: 107, kinderen: [
      { naam: 'Jeremias Swart', geb: ['1798-03-09', 'Amsterdam'] },
      { nr: 53 },
      { naam: 'Jakoba Swart', geb: ['1804-03-31', 'Amsterdam'] },
      { naam: 'Margretha Swart', geb: ['1806-07-20', 'Amsterdam'] },
      { naam: 'Casper Swart', geb: ['1810-01-07', 'Amsterdam'] }
    ] },
    { man: 194, vrouw: 195, kinderen: [{ nr: 97 }] }
  ],

  documenten: {
    nijland: {
      src: 'afbeeldingen/gezinskaart-nijland.jpg', breedte: 800, hoogte: 509,
      alt: 'Scan van de handgeschreven gezinskaart op naam van Hermanus Johannes Nijland',
      bijschrift: 'Gezinskaart van Hermanus Johannes Nijland. Stadsarchief Amsterdam.'
    },
    jubels: {
      src: 'afbeeldingen/gezinskaart-jubels.jpg', breedte: 800, hoogte: 504,
      alt: 'Scan van de handgeschreven gezinskaart op naam van Johannes Jacobus Jubels',
      bijschrift: 'Gezinskaart van Johannes Jacobus Jubels. Stadsarchief Amsterdam.'
    },
    ledenkaart1: {
      src: 'afbeeldingen/ledenkaart-jubels-1898.jpg', breedte: 1500, hoogte: 1124,
      alt: 'Scan van de eerste, handgeschreven ledenkaart van Johannes Jacobus Jubels bij de diamantbewerkersbond, met zijn lidnummers, schrappingen en adressen',
      bijschrift: 'Eerste ledenkaart van Johannes Jacobus Jubels, vanaf 1898. Archief ANDB, IISG Amsterdam, nummer 9570.1.'
    },
    ledenkaart2: {
      src: 'afbeeldingen/ledenkaart-jubels-1946.jpg', breedte: 1500, hoogte: 1144,
      alt: 'Scan van de tweede, handgeschreven ledenkaart van Johannes Jacobus Jubels bij de diamantbewerkersbond, met drie adressen en de aantekening ‘Overleden’ bij 29 november 1955',
      bijschrift: 'Tweede ledenkaart van Johannes Jacobus Jubels, vanaf 1946. Archief ANDB, IISG Amsterdam, nummer 9570.1.'
    },
    plijter: {
      src: 'afbeeldingen/gezinskaart-plijter.jpg', breedte: 800, hoogte: 502,
      alt: 'Scan van de handgeschreven gezinskaart op naam van Martinus Plijter',
      bijschrift: 'Gezinskaart van Martinus Plijter, tweede man van Geertruida Joosten. Stadsarchief Amsterdam.'
    }
  },

  /* Stambomen van anderen op MyHeritage: [naam, kenmerk van de site] */
  stambomen: {
    anders: ['van een andere onderzoeker', 'OYYV7HYR3IEZAE6DA56A4AJRN3LMYTI'],
    beekman: ['Beekman', 'OYYV6SCO24PLS5WDJDMFM2EMVM7BBHQ'],
    cauwenberghe: ['Van Cauwenberghe', 'OYYV7V2GBPBHZMDQZA374OT2QBIK4LY'],
    dehaan: ['De Haan', 'OYYV7S2FVNXIKNMZ5IRFQYRW3CKMWUI'],
    devries: ['De Vries', 'OYYV6QDUSHIHKOVW7ODQMOVNOUTOC6A'],
    familiesite: ['Familie site', 'OYYV7G2AJNUIGYS32N2VJ4TF76RQHGY'],
    groenklos: ['Groen Klos Van Haarlem', 'OYYV6OGU4IUGNGAUG6SZXS6YX44JWAI'],
    hienen: ['Van Hienen', 'OYYV6UY6ZJNHDZIB526Y245RHSMFNQA'],
    junicke: ['Junicke', 'OYYV65GUS2OMUYGDLWBAVU5YWYIEGKY'],
    kleinekort: ['Kleinekort', 'OYYV7I7RFGBEFX3XVZDQT3HGZRZWLNQ'],
    leeuwerik: ['Leeuwerik', 'OYYV6OQCN5WUTBMIZA4UHHZIKHWIOLY'],
    maij: ['Maij', 'OYYV7ARYUIMJWCE3GJ3YX4PYLZ75I5Q'],
    mierlo: ['Van Mierlo', 'OYYV7NMESMHGXHH44XGRVDQOSNHKM4I'],
    smitsarts: ['Smits-Arts', 'OYYV7G4RSIXEJVVAGOHPRW7KZQX7JWA'],
    vankooten: ['Van Kooten', 'OYYV7A4PC5AGRAHXL446CFN7RWJYD6Q'],
    vanlaun: ['Van Laun', 'OYYV7WKLVJ56OIUBPJGSI3DLZPNFRGY'],
    wettenkaskens: ['Wetten - Kaskens', 'OYYV7GYUMXU6RTEFCOVCFGAGE7B75TY'],
    zanden: ['Zanden', 'OYYV66R2PJRYVT2LTZKXE3XLYJMNSJA']
  },

  bronnen: {
    mh2: ['Stamboom ‘Kwartierstaat Nijland’', 'https://www.myheritage.nl/family-trees/martin/OYYV7F7T4R5UQQY5BAG64MWXEAHFBRI?familyTreeID=2'],
    gkn: ['Gezinskaart Hermanus Johannes Nijland (archief 5422, inventaris 1075)', 'https://archief.amsterdam/indexen/deeds/98533445-78b6-56a3-e053-b784100ade19'],
    gkj: ['Gezinskaart Johannes Jacobus Jubels (archief 5422, inventaris 704)', 'https://archief.amsterdam/indexen/deeds/98533441-5c62-56a3-e053-b784100ade19'],
    gkp: ['Gezinskaart Martinus Plijter (archief 5422, inventaris 1148)', 'https://archief.amsterdam/indexen/deeds/9853343e-1c36-56a3-e053-b784100ade19'],
    kr: ['Huwelijksaankondiging in De Telegraaf van 10-5-1934 en Het Volk van 11-5-1934', null, 'gevonden via MyHeritage'],
    pk: ['Persoonskaart Bertha Cornelia Jubels (archief 30408, inventaris 243)', 'https://archief.amsterdam/indexen/deeds/9cde6c96-fce3-42ce-ab1a-b25bdef49f7c'],
    andb1: ['Ledenkaart 1 van de ANDB, lid vanaf 5-12-1898', 'https://diamantbewerkers.nl/nl/card?id=https%3A%2F%2Fiisg.amsterdam%2Fid%2Fandb%2F26236'],
    andb2: ['Ledenkaart 2 van de ANDB, lid vanaf 19-8-1946', 'https://diamantbewerkers.nl/nl/card?id=https%3A%2F%2Fiisg.amsterdam%2Fid%2Fandb%2F26299'],
    andbgesch: ['De diamantindustrie in Hilversum en de ANDB (Steengoed Hilversum)', 'https://steengoedhilversum.nl/de-geschiedenis-van-de-diamantindustrie-in-hilversum/'],
    andbburcht: ['De ANDB en De Burcht (Joods Cultureel Kwartier)', 'https://jck.nl/verhalen-en-verdieping/amsterdam-de-burcht-andb-gebouw'],
    h1934: ['Huwelijk Nijland × Jubels, Amsterdam 9-5-1934', 'https://www.openarchieven.nl/nha:D7C0F9B6-24A3-407F-99C5-55762BA30583'],
    h1928: ['Huwelijk Plijter × Joosten, Deventer 19-4-1928', 'https://www.openarchieven.nl/hco:4FAFDB2B-7CBB-4C50-9870-654EB27F8273'],
    o1949: ['Overlijden Geertruida Joosten, Apeldoorn 8-2-1949', 'https://www.openarchieven.nl/gld:50E6881C-1028-429E-9A3D-E2C9B4936C88'],
    o1934: ['Overlijden S.W. van der Nolden, Haarlem 23-12-1934', 'https://www.openarchieven.nl/nha:21EE99DD-D403-450F-A167-2CDD4EC7B5CE'],
    o1915: ['Overlijden H.H. Nijland, Deventer 29-11-1915', 'https://www.openarchieven.nl/hco:F3CDB214-DF28-49E2-94BB-0EE8DC33FEDD'],
    o1906: ['Overlijden Gerridina Runneboom, Deventer 10-11-1906', 'https://www.openarchieven.nl/hco:DB26B6B5-7CE7-40E1-BA04-48E2CE57BEF5'],
    h1904: ['Huwelijk Jubels × Jurgens, Amsterdam 28-12-1904', 'https://www.openarchieven.nl/nha:8A030020-72BF-4D97-BC7D-CE70FB7C3715'],
    o1904: ['Overlijden Bernardus Joosten, Deventer 20-9-1904', 'https://www.openarchieven.nl/hco:2C19DC74-11B3-48CB-A526-20419EFA8135'],
    h1903: ['Huwelijk Nijland × Joosten, Deventer 1903 (akte 3-9-1903)', 'https://www.openarchieven.nl/hco:B0095835-C5C5-4A66-BC32-070E17B03452'],
    o1898: ['Overlijden Wilhelmina van den Boogaard, Deventer 6-12-1898', 'https://www.openarchieven.nl/hco:B3D01CF5-10D6-47E3-8BFE-F827D7189EA8'],
    o1893: ['Overlijden Jan Nijland, Deventer 19-5-1893', 'https://www.openarchieven.nl/hco:DADFBDD1-6C66-462B-A302-11340D249565'],
    g1882: ['Geboorte Geertruida Joosten, Deventer 8-10-1882', 'https://www.openarchieven.nl/hco:BD3486BE-64C8-4015-B414-19C92FE0B940'],
    g1879: ['Geboorte Hermanus Hendrikus Nijland, Deventer 15-8-1879', 'https://www.openarchieven.nl/hco:CBA2D3CD-2C11-4496-B15C-9076DCBED4A9'],
    h1879: ['Huwelijk Jubels × Beekman, Amsterdam 30-7-1879', 'https://www.openarchieven.nl/nha:7FA043FB-D1F6-4028-841B-520BD624BE3A'],
    h1873: ['Huwelijk Jurgens × van der Nolden, Amsterdam 10-9-1873', 'https://www.openarchieven.nl/nha:22A1E77C-1FE9-4963-904E-34EFFD229796'],
    h1865: ['Huwelijk Joosten × van den Boogaard, Deventer 1865 (akte 7-9-1865)', 'https://www.openarchieven.nl/hco:3DFF3A2A-C767-4A76-B804-FA80A4A14C75'],
    h1859: ['Huwelijk Nijland × Runneboom, Deventer 28-4-1859', 'https://www.openarchieven.nl/hco:9CA43296-F8C9-48D7-9F54-2CBC2DE21F0A'],
    h1853: ['Huwelijk Beekman × Visser, Amsterdam 23-11-1853', 'https://www.openarchieven.nl/nha:4E47D97B-4EE7-45DF-A9B3-9B6122254170'],
    h1847: ['Huwelijk Jubels × Kok, Amsterdam 25-8-1847', 'https://www.openarchieven.nl/nha:9A389F5B-C165-43B2-AF72-D8D49EDF9F40'],
    o1846: ['Overlijden Gerrit Runneboom, Hengeveld (Wijhe) 10-6-1846', 'https://www.openarchieven.nl/hco:EFD60635-E4EE-4DCA-8476-235397D8056E'],
    g1843: ['Geboorte Wilhelmina van den Boogaard, Appeltern 25-9-1843', 'https://www.openarchieven.nl/gld:4C034D00-D3C8-45FA-8A33-0B0B2FFB380F'],
    h1840: ['Huwelijk Jurgens × Dresselhuis, Amsterdam 30-9-1840', 'https://www.openarchieven.nl/nha:47B06A4A-A775-456C-836A-39F97025012A'],
    o1838: ['Overlijden Geertruida Groenen, Driel 26-12-1838', 'https://www.openarchieven.nl/gld:B4461E62-7564-43D2-A56C-723F8E37EABE'],
    o1837a: ['Overlijden Teunis Veldhuis, Olst 7-2-1837', 'https://www.openarchieven.nl/hco:1512EAAD-6268-474E-B278-68B19C08F6BB'],
    o1837b: ['Overlijden Maria van der Haar, Olst 5-3-1837', 'https://www.openarchieven.nl/hco:9DB168D4-E9C3-4411-98BA-79621D996302'],
    g1836: ['Geboorte Gerridina Runneboom, Wijhe 7-8-1836', 'https://www.openarchieven.nl/hco:BC24A921-AE46-4762-8226-7359FA2A11B5'],
    g1833: ['Geboorte Bernardus Joosten, Driel 12-4-1833', 'https://www.openarchieven.nl/gld:731BF3B9-E609-4897-8350-C20379BB06D5'],
    h1832: ['Huwelijk Joosten × Groenen, Heteren 14-6-1832', 'https://www.openarchieven.nl/gld:34E8BF75-F08E-4DB1-860B-F772E2A5550F'],
    g1828: ['Geboorte Jan Nijland, Deventer 17-6-1828', 'https://www.openarchieven.nl/hco:EFE0366D-189E-4E39-9B9B-C50155C3B199'],
    h1824: ['Huwelijk Beekman × Swart, Amsterdam 10-11-1824', 'https://www.openarchieven.nl/nha:0E33FA01-1211-47A0-9405-C440E2CFC3EE'],
    h1820: ['Huwelijk Nijland × Santkamp, Deventer 3-5-1820', 'https://www.openarchieven.nl/hco:86CED6F3-4E86-4423-99CF-B07A07FFC476'],
    h1816: ['Huwelijk Jubels × Hoogendorp, Amsterdam 11-12-1816', 'https://www.openarchieven.nl/nha:012C2768-D2A1-45F7-B510-F12B377625C2'],
    o1800: ['Overlijden Johannes Jubels, Amsterdam 5-12-1800 (Spin- en Werkhuis)', 'https://www.openarchieven.nl/saa:39dc83e1-481a-407a-b28a-4d61311a39ee'],
    fs97: ['Stijntje Klijssen in de FamilySearch-stamboom', 'https://www.myheritage.nl/research/collection/familysearch-family-tree/colid-40001?itemId=13650503&action=showRecord&perm_id=T_x1v3977xj633792b_6e1377vvx3b92b27'],
    fs194: ['Willem Klijssen in de FamilySearch-stamboom', 'https://www.myheritage.nl/research/collection/familysearch-family-tree/colid-40001?itemId=1924285437&action=showRecord&perm_id=T_x1v3977xj633792b_6e1377vvx3b92b27'],
    fs195: ['Hester van Riensdijk in de FamilySearch-stamboom', 'https://www.myheritage.nl/research/collection/familysearch-family-tree/colid-40001?itemId=1924285438&action=showRecord&perm_id=T_x1v3977xj633792b_6e1377vvx3b92b27']
  }
};
