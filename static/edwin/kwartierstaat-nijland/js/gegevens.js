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
      documenten: ['huwelijk1934', 'nijland', 'plijter'],
      bronnen: ['gkn', 'gkp', 'h1934', 'kr', 'pk'],
      stambomen: [['maij', '1500016/hermanus-johannus-nijland']]
    },
    3: {
      voornamen: 'Bertha Cornelia', achternaam: 'Jubels',
      geb: ['1910-08-12', 'Amsterdam'],
      ovl: ['2012-03-12', 'Amsterdam', 'opgave van Edwin Martin'],
      foto: { src: 'afbeeldingen/portret-bertha-jubels.jpg', breedte: 240, hoogte: 320,
        alt: 'Zwart-witfoto van Bertha Jubels als jonge vrouw, lachend, met kort donker haar',
        bijschrift: 'Foto via MyHeritage' },
      beroep: 'dagdienstbode (1932)',
      bijzonderheden: [
        'Ging op 25 januari 1932, 21 jaar oud, het huis uit en kreeg een eigen gezinskaart. Ze woonde in bij anderen, op Nieuwe Leliestraat 58, Hasebroekstraat 51 en P.C. Hooftstraat 51. In september 1933 kwam ze terug bij haar ouders. In mei 1934 trouwde ze.',
        'Haar persoonskaart loopt tot 7 maart 1986 (Berthold Brechtstraat) en vermeldt geen sterfdatum.'
      ],
      documenten: ['huwelijk1934', 'nijland', 'bertha', 'jubels'],
      bronnen: ['gkn', 'gkb', 'gkj', 'h1934', 'kr', 'pk']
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
      bronnen: ['g1879', 'h1903', 'o1915', 'h1934', 'o1949'],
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
      bronnen: ['g1882', 'h1903', 'o1915', 'h1928', 'h1934', 'o1949', 'gkp'],
      stambomen: [['cauwenberghe', '1126628/geertruida-joosten']]
    },
    6: {
      voornamen: 'Johannes Jacobus', achternaam: 'Jubels',
      geb: ['1882-06-17', 'Amsterdam'],
      ovl: ['1955-11-29', 'Amsterdam', 'akte 13-504 volgens zijn archiefkaart'],
      beroep: 'diamantslijper en diamantversteller; bankloper (1934); incasseerder bij een expeditiebedrijf',
      foto: { src: 'afbeeldingen/portret-johannes-jacobus-jubels.jpg', breedte: 211, hoogte: 270,
        alt: 'Foto van Johannes Jacobus Jubels in donker pak met stropdas en bolhoed',
        bijschrift: 'Uitsnede van een foto van een huwelijk in Amsterdam, tussen 1938 en 1942. Via MyHeritage' },
      woonde: ['Amsterdam', 'Hilversum (december 1909 tot januari 1910)'],
      bijzonderheden: [
        'Verhuisde vaak: zijn gezinskaart telt 28 verhuizingen binnen Amsterdam, van juli 1905 tot februari 1938. In 1938 kwam het gezin op Marnixstraat 138. Daar woonde hij in 1946 nog.',
        'Op de gezinskaart staat bij zijn beroep ook ‘v. Gend en Loos’, het bekende expeditiebedrijf.',
        'Hoefde in 1901 niet in militaire dienst, omdat een broer al diende. Het militieregister beschrijft hem: 1,735 meter lang, een ovaal gezicht, bruine ogen en blond haar.'
      ],
      verhaal: {
        titel: 'Lid van de diamantbewerkersbond',
        alineas: [
          'Johannes werd op 5 december 1898 lid van de Algemeene Nederlandsche Diamantbewerkersbond (ANDB), met lidnummer 104. Hij was toen zestien. Volgens zijn ledenkaarten werkte hij als roosjesversteller.',
          'Zijn lidmaatschap is drie keer onderbroken. Op 19 augustus 1946 werd hij opnieuw lid, met nummer 1592. Hij woonde toen op Marnixstraat 138/III in Amsterdam. Bij 29 november 1955 staat op zijn kaart ‘Overleden’.',
          'In de index van het archief heeft de oudste kaart 1886 als geboortejaar. Dat is een leesfout: op de kaart zelf is ‘juli 1883’ doorgestreept en verbeterd in ‘juni 1882’. Ook staat de inschrijving uit 1946 op beide kaarten.',
          'De ANDB ontstond in 1894 na een grote staking, met onder anderen Henri Polak en Jan van Zutphen als oprichters. In 1911 voerde de bond als eerste vakbond in Europa de achturendag in. Berlage ontwierp het bondsgebouw, ‘De Burcht’. Johannes was geen bekende man, maar wel lid van een beweging die veel heeft betekend.'
        ]
      },
      documenten: ['huwelijk1904', 'jubels', 'jubels1854', 'ledenkaart1', 'ledenkaart2'],
      bronnen: ['h1904', 'h1934', 'gkj', 'gkj54', 'ak6', 'mil6', 'andb1', 'andb2', 'andbgesch', 'andbburcht'],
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
      woonde: ['Amsterdam', 'Blaricum, Rijksstraatweg 1 (vanaf 17 februari 1969)'],
      bijzonderheden: [
        'Hertrouwde drie jaar na de dood van Johannes, 77 jaar oud.',
        'Haar archiefkaart eindigt met het vertrek naar Blaricum in 1969. Waar en wanneer zij overleed, is nog niet gevonden.'
      ],
      documenten: ['huwelijk1904', 'jubels', 'jurgens1847'],
      bronnen: ['h1904', 'h1934', 'gkj', 'gkl', 'ak7']
    },

    /* Generatie IV: overgrootouders */
    8: {
      voornamen: 'Jan', achternaam: 'Nijland',
      geb: ['1828-06-17', 'Deventer'], ovl: ['1893-05-19', 'Deventer'],
      beroep: 'landbouwer, later stadsarbeider', beroepElders: 'werkman, landarbeider',
      bijzonderheden: [
        'Kreeg met Gerridina twaalf kinderen. Acht van hen werden niet ouder dan acht jaar.',
        'In het najaar van 1870 stierven binnen vijf weken twee zoons: Johannes op 23 oktober en Gradus op 26 november.'
      ],
      bronnen: ['g1828', 'h1859', 'o1893', 'g1879', 'h1903', 'o1906', 'o1915'],
      stambomen: [
        ['groenklos', '1000113/jan-nijland'],
        ['cauwenberghe', '1126642/jan-nijland'],
        ['maij', '1511767/jan-nijland']
      ]
    },
    9: {
      voornamen: 'Gerridina', achternaam: 'Runneboom',
      geb: ['1836-08-07', 'Wijhe'], ovl: ['1906-11-10', 'Deventer'],
      bijzonderheden: [
        'Had dezelfde naam als een ouder zusje uit 1830, dat waarschijnlijk al was overleden.',
        'Was twaalf keer moeder. Vier van haar kinderen werden volwassen.'
      ],
      bronnen: ['g1836', 'h1859', 'o1906', 'g1879', 'o1893', 'h1903', 'o1915'],
      stambomen: [['cauwenberghe', '1126643/gerridina-runneboom']]
    },
    10: {
      voornamen: 'Bernardus', achternaam: 'Joosten',
      geb: ['1833-04-12', 'Driel'], ovl: ['1904-09-20', 'Deventer'],
      beroep: 'daglooner',
      bijzonderheden: [
        'Had dezelfde naam als een halfbroer uit het eerste huwelijk van zijn vader. Die was in 1831 overleden, vijf jaar oud.',
        'Was vijf toen zijn moeder overleed. Zijn vader hertrouwde ruim vier maanden later, in mei 1839.'
      ],
      bronnen: ['g1833', 'h1865', 'o1904', 'g1882', 'o1898', 'h1903', 'h1928', 'o1949'],
      stambomen: [
        ['kleinekort', '1004406/bernardus-joosten'],
        ['anders', '1500017/bernardus-joosten']
      ]
    },
    11: {
      voornamen: 'Wilhelmina', achternaam: 'van den Boogaard',
      geb: ['1843-09-25', 'Appeltern'], ovl: ['1898-12-06', 'Deventer'],
      bijzonderheden: [
        'In haar geboorteakte staat geen vader. Het bevolkingsregister van Deventer noemt ook 24 september 1843 als geboortedatum.',
        'Haar kinderen Sebastina, Roelof en Allegonda zijn waarschijnlijk genoemd naar familie in Appeltern: haar tante Sebastiana, haar oom Roelof Roelofs en haar moeder Alagonda.'
      ],
      bronnen: ['g1843', 'h1865', 'o1898', 'br11', 'g1882', 'h1903', 'o1904', 'h1928', 'o1949'],
      stambomen: [['anders', '1500018/wilhelmina-joosten-geboren-bogaard-van-den']]
    },
    12: {
      voornamen: 'Johannes Jacobus', achternaam: 'Jubels',
      geb: ['1854-01-21', 'Amsterdam'],
      ovl: ['1931-05', null, 'de dag op de gezinskaart is onduidelijk: 23, 25 of 27 mei'],
      beroep: 'kistenmaker; pakhuisknecht (1884-1888), bakker, later werkman', beroepElders: 'koffiebrander',
      woonde: ['Amsterdam, onder meer Wagenaarstraat 129 (1884-1885), Nieuwe Leliestraat (nummers 164, 184, 187 en 194, 1885-1888) en Marnixstraat 279 (1889-1893)'],
      bijzonderheden: [
        'Kwam in juli 1878 in zijn werkplaats bij de Lijnbaansgracht met zijn linkerhand in de zaagmachine. De hand werd voor een deel verbrijzeld. Hij lag van 15 tot 29 juli in het Binnengasthuis. Een jaar later trouwde hij.',
        'Hoefde in 1874 niet in militaire dienst, omdat een broer al diende. Het militieregister beschrijft hem: 1,62 meter lang, een ovaal gezicht, bruine ogen en bruin haar.',
        'De gezinskaart, het bevolkingsregister en het militieregister noemen 20 januari 1854 als geboortedatum.',
        'Zijn gezinskaart telt ruim twintig verhuizingen in zestien jaar, van oktober 1893 tot oktober 1909. Het gezin woonde steeds in de Jordaan, Oud-West en omgeving.',
        'Van de elf kinderen overleden er zeven voor hun vierde verjaardag.'
      ],
      documenten: ['huwelijk1879', 'jubels1854'],
      bronnen: ['h1879', 'h1904', 'gkj54', 'pat12', 'mil12', 'br24', 'br12a', 'br12b', 'br12c', 'br12d'],
      stambomen: [['leeuwerik', '1500882/johannes-jacobus-jubels']]
    },
    13: {
      voornamen: 'Maria Susanna', achternaam: 'Beekman',
      geb: ['1855-08-14', 'Amsterdam'], ovl: ['1924-06-22'],
      beroep: 'dienstbode',
      bijzonderheden: [
        'Was tien toen haar moeder overleed. Haar vader hertrouwde in november 1867.',
        'Kreeg elf kinderen. Zeven van hen overleden voor hun vierde verjaardag.',
        'Kon schrijven: zij tekende in 1879 haar eigen huwelijksakte en in 1904 die van haar zoon.'
      ],
      documenten: ['huwelijk1879', 'jubels1854'],
      bronnen: ['h1879', 'h1904', 'gkj54', 'br26'],
      stambomen: [['beekman', '1500673/maria-susanna-beekman']]
    },
    14: {
      voornamen: 'Leendert', achternaam: 'Jurgens',
      geb: ['1847-09-14', 'Amsterdam'], ovl: ['1931-12-03', 'Amsterdam'],
      beroep: 'kruier, later werkman; nachtwaker (1905-1921)',
      woonde: ['Amsterdam, onder meer Passeerdersgracht 13, Elandsgracht 142 en 140 (1903-1906) en Da Costakade 125 (vanaf 1911)'],
      bijzonderheden: [
        'Was van 4 mei 1867 tot 3 mei 1872 in militaire dienst bij de Grenadiers en Jagers. Het militieregister beschrijft hem: een rond gezicht, blauwe ogen, een kleine neus en blond haar.',
        'De bevolkingsregisters en de gezinskaart noemen 12 of 13 september 1847 als geboortedatum.',
        'Werd op 8 december 1931 in Amsterdam begraven.',
        'Het gezin heeft twee gezinskaarten. Op de tweede staan familieleden die vanaf 1907 inwoonden.'
      ],
      documenten: ['huwelijk1873', 'jurgens1847', 'jurgens1847b'],
      bronnen: ['h1873', 'h1904', 'o1934', 'gkl', 'mil14'],
      stambomen: [['beekman', '1500838/leendert-jurgens-jurggens']]
    },
    15: {
      voornamen: 'Sophia Wilhelmina', achternaam: 'van der Nolden',
      geb: ['1852-12-23', 'Amsterdam'], ovl: ['1934-12-23', 'Haarlem'],
      woonde: ['Amsterdam, het laatst in de Orteliusstraat (1932-1933)', 'Haarlem, Van ’t Hoffstraat 105 (vanaf eind juli 1933)'],
      bijzonderheden: [
        'Verhuisde als weduwe naar Haarlem, samen met haar ongetrouwde kinderen Leendert en Anna Margaretha. Ze overleed op haar 82e verjaardag en werd op 27 december 1934 in Amsterdam begraven.',
        'Erfde als kind van vier ƒ 12,09 van haar grootvader Grotjohann, omdat haar moeder al was overleden. Haar vader tekende op 28 augustus 1857 voor het geld.'
      ],
      verhaal: {
        titel: 'Erkend door haar vader',
        alineas: [
          'Sophia was een kind van de ongehuwde dienstbode Sophia Wilhelmina Grotjohann. In het bevolkingsregister staat zij eerst als ‘Grootjohan, vader onbekend’. Die naam is doorgehaald en vervangen door ‘Van der Nolden’. Ernaast staat in potlood: ‘kind van Sophia Wilhelmina Grootjohan, bij afzonderlijke acte van den B.S. erkend onder den naam Van der Nolden’.',
          'Ze woonde eerst met haar moeder bij haar grootouders Grotjohann op de Rozengracht. In augustus 1853 ging haar moeder ergens anders in dienst en eind september overleed haar grootmoeder. In december werd Sophia ingeschreven bij een broer van haar vader, in de Boomstraat.',
          'Haar vader trouwde in mei 1854 met Geertruij Kijser. Een paar weken later, in juni, kwam Sophia bij hen in huis. Daar groeide ze op, met twee halfbroers en twee halfzussen.'
        ]
      },
      documenten: ['huwelijk1873', 'jurgens1847', 'jurgens1847b'],
      bronnen: ['h1873', 'h1904', 'o1934', 'gkl', 'br15a', 'br15b', 'br62', 'br30a', 'boe62'],
      stambomen: [['beekman', '1500839/sophia-wilhelmina-van-der-nolden']]
    },

    /* Generatie V: betovergrootouders */
    16: {
      voornamen: 'Gradus (Gerardus)', achternaam: 'Nijland', ook: 'Gerrit Nijland, Gerardus Lambers',
      ged: ['1794-12-10', 'Raalte'], ovl: ['1865-10-04', 'Deventer', '70 jaar'],
      beroep: 'landbouwer; dagloner (1822-1828), bouwman (1840) en karman (1841)',
      bijzonderheden: [
        'Zijn ouders woonden op het erf Nijland in Luttenberg, bij Raalte. Hij was drie jaar of jonger toen zijn vader overleed. Zijn moeder hertrouwde twee keer.',
        'Wilhelmina Henrici hield hem ten doop. Zij was waarschijnlijk een zus van zijn moeder.',
        'Hertrouwde op 13 augustus 1840 in Deventer met Aaltje Krudde, anderhalf jaar na de dood van Joanna. Deze akte en zijn overlijdensakte noemen hem Gerardus Lambers of Nijland.',
        'Zijn overlijdensakte geeft Deventer als geboorteplaats. Dat is een vergissing: hij is in Raalte gedoopt en beide huwelijksakten noemen Raalte.'
      ],
      documenten: ['doop1794'],
      bronnen: ['d1794', 'h1820', 'g1822', 'g1825', 'g1828', 'o1839', 'h1840n', 'g1841', 'h1847n', 'h1856', 'h1859', 'h1863', 'o1865', 'o1893'],
      stambomen: [
        ['groenklos', '1000140/gradus-nijland'],
        ['cauwenberghe', '1126690/gerardus-gradus-nijland'],
        ['devries', '30063048/gerardus-nijland']
      ]
    },
    17: {
      voornamen: 'Joanna', achternaam: 'Santkamp', ook: 'Joanna Jansen, Jenneken Zandkamp',
      ged: ['1790-10-06', 'Boskamp (Olst)'],
      ovl: ['1839-01-10', 'Deventer', '48 jaar'],
      beroep: 'dienstbode',
      bijzonderheden: [
        'Haar ouders woonden bij haar doop op het erf Santkamp in Welsum. Daar komt haar achternaam vandaan.',
        'In de huwelijksakte heet zij Joanna Jansen of Santkamp. Haar overlijdensakte noemt haar Jenneken Zandkamp.',
        'Haar overlijdensakte noemt Twello als geboorteplaats.'
      ],
      documenten: ['doop1790'],
      bronnen: ['d1790', 'h1820', 'g1822', 'g1825', 'g1828', 'o1839', 'h1847n', 'h1856', 'h1859', 'o1893'],
      stambomen: [['cauwenberghe', '1126691/joanna-jenneken-santkamp-zandkamp-of-jansen']]
    },
    18: {
      voornamen: 'Gerrit', achternaam: 'Runneboom',
      geb: ['ca. maart 1787', 'Tongeren (Wijhe)'], ged: ['1787-03-06', 'Raalte'],
      ovl: ['1846-06-10', 'Hengeveld (Wijhe)', '57 jaar volgens de akte'],
      beroep: 'boerenknecht (1823), later bouwman',
      bijzonderheden: [
        'Zijn ouders woonden “aan de Runneboom” in Tongeren. Die buurtschap lag in de gemeente Wijhe, maar hoorde bij de parochie Raalte.',
        'In de huwelijksakte van 1823 heet hij Gerrit Gerritsen Keijzer, 36 jaar en geboren in Raalte. De naam Keijzer komt van het erf Keijser, waar zijn vader voor zijn huwelijk woonde.',
        'Volgens de leeftijd in de overlijdensakte zou hij rond 1789 geboren zijn. Dat klopt niet: in juni 1789 lieten zijn ouders een dochter dopen.'
      ],
      documenten: ['doop1787'],
      bronnen: ['d1787', 'h1776', 'h1823', 'o1846', 'g1836', 'h1859', 'o1906'],
      stambomen: [['cauwenberghe', '1126692/gerrit-runneboom']]
    },
    19: {
      voornamen: 'Gerrigje', achternaam: 'Veldhuis', ook: 'Gergjen Veldhuis',
      geb: ['1799-07-13', 'Olst'], ged: ['1799-07-14', 'Olst'],
      ovl: ['1872-02-01', 'Raalte', 'volgens MyHeritage, geen akte gevonden'],
      beroep: 'dienstmeid (1823)',
      bijzonderheden: [
        'Haar ouders woonden bij haar doop op het erf Veldhuis in Olst.',
        'In de huwelijksakte van 1823 heet zij Gergjen Veldhuis, 23 jaar en geboren in Olst.',
        'Had waarschijnlijk al een kind voordat zij trouwde. Op 27 december 1822 overleed in Olst Gerrit Veldhuis, zes maanden oud. De akte noemt alleen zijn moeder, Gerrigje Veldhuis. Twaalf dagen later trouwde zij met Gerrit Runneboom.'
      ],
      bronnen: ['ol1791', 'o1822v', 'h1823', 'o1846', 'g1836', 'h1859', 'o1906'],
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
      bronnen: ['h1832', 'g1833', 'o1838', 'h1865', 'o1904'],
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
      bijzonderheden: [
        'Overleed 42 jaar oud, ruim acht maanden na de geboorte van haar jongste dochter Anna Maria.',
        'Binnen een maand stierf ook haar zoontje Wilhelmus. Anna Maria overleed in juli 1839, een jaar oud.'
      ],
      bronnen: ['h1832', 'g1833', 'o1838', 'h1865', 'o1904'],
      stambomen: [
        ['cauwenberghe', '1126695/geertruida-groenen'],
        ['kleinekort', '1002353/geertruida-groenen'],
        ['zanden', '2006432/gertruida-trui-groenen']
      ]
    },
    23: {
      voornamen: 'Alagonda', achternaam: 'van den Boogaard', ook: 'Allegunda van den Bogaerd',
      ged: ['1805-01-20', 'Appeltern'], ovl: ['1863-08-05', 'Appeltern', '58 jaar'],
      beroep: 'arbeidster', woonde: ['Appeltern'],
      bijzonderheden: [
        'Rooms-katholiek gedoopt. Getuigen waren Henrica van der Heijden en Antonius Tunnisen.',
        'Was 38 jaar toen haar dochter Wilhelmina werd geboren. Een huwelijk is niet gevonden. Haar overlijdensakte noemt geen man.'
      ],
      bronnen: ['d1805', 'g1843', 'o1863', 'h1865', 'o1898']
    },
    24: {
      voornamen: 'Willem', achternaam: 'Jubels',
      geb: ['1823-10-06', 'Amsterdam'], ged: ['1823-10-12', 'Westerkerk, Amsterdam'],
      ovl: ['1897-07-15', 'Amsterdam'],
      beroep: 'wijnkopersknecht, later aanspreker en koster', beroepElders: 'schoenmaker',
      woonde: ['Anjelierstraat 506, Amsterdam (tussen 1853 en 1863)', 'Bloemgracht 96, Amsterdam (tussen 1874 en 1893)', 'Anjelierstraat 289, Amsterdam'],
      bijzonderheden: [
        'Kwam op 22 augustus 1840 in het Diaconieweeshuis in Amsterdam, zes dagen na de dood van zijn moeder. Hij was zestien en leerde voor schoenmaker. Zijn vader was al in 1829 overleden.',
        'Werd op 28 april 1842 ingelijfd bij de infanterie. Het weeshuis was toen zijn voogd. Volgens het militieregister was hij 1,647 meter lang.',
        'Kreeg met zijn gezin ’s winters armenzorg, van 1854 tot en met 1859 en van 1861 tot en met 1863.'
      ],
      documenten: ['huwelijk1847'],
      bronnen: ['h1847', 'h1879', 'br24', 'boe49', 'mil24', 'arm24', 'od24'],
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
      bijzonderheden: [
        'Kreeg negen kinderen. Vier van hen overleden voor hun eerste verjaardag.',
        'Kreeg met haar gezin tussen 1854 en 1863 bijna elke winter armenzorg.',
        'Het bevolkingsregister van 1853-1863 noemt 28 maart 1822 als geboortedatum.'
      ],
      documenten: ['huwelijk1847'],
      bronnen: ['h1847', 'h1879', 'br24', 'arm24'],
      stambomen: [
        ['leeuwerik', '1500014/adriana-maria-jubels'],
        ['hienen', '8502498/adriana-maria-kok']
      ]
    },
    26: {
      voornamen: 'Dirk', achternaam: 'Beekman',
      geb: ['1830-12-21', 'Amsterdam'], ovl: ['na 6 december 1901'],
      beroep: 'koperslager, blikslager',
      woonde: ['Anjelierstraat 508, Amsterdam (tussen 1853 en 1863)', 'Tuinstraat 169, Amsterdam (1889)', 'Bilderdijkkade 82 en 74, Amsterdam (1895-1900)'],
      bijzonderheden: [
        'Werd in november 1897 aangereden in de Utrechtsestraat, 66 jaar oud. Hij brak zijn scheenbeen en kuitbeen en lag van 20 november tot 21 januari in het Binnengasthuis.',
        'Lag ook in het voorjaar van 1889 in het Binnengasthuis, 75 dagen, met longemfyseem.',
        'Volgens het militieregister was hij 1,598 meter lang. Hij kreeg een jaar vrijstelling, omdat een broer al diende.',
        'In dezelfde registerperiode woonde het gezin van Willem Jubels en Adriana Maria Kok op Anjelierstraat 506. Hun zoon Johannes Jacobus trouwde in 1879 met zijn dochter Maria Susanna.',
        'Het bevolkingsregister noemt hem later ook bierbrouwer. Zijn tweede vrouw overleed in december 1900. Een jaar later, op 6 december 1901, ging hij naar het gezin van Dirk van Marle. Wanneer hij overleed, is nog niet gevonden.'
      ],
      documenten: ['huwelijk1853'],
      bronnen: ['h1853', 'h1879', 'br26', 'br24', 'mil26', 'pat26a', 'pat26b', 'od26'],
      stambomen: [
        ['beekman', '1500637/dirk-beekman'],
        ['vanlaun', '1500047/dirk-beekman']
      ]
    },
    27: {
      voornamen: 'Suzanna Maria', achternaam: 'Visser',
      geb: ['1830-02-22', 'Amsterdam'],
      ovl: ['1866-06-28', 'Amsterdam', 'volgens MyHeritage, geen akte gevonden'],
      woonde: ['Anjelierstraat 508, Amsterdam (tussen 1853 en 1866)'],
      bijzonderheden: [
        'Lag van 16 januari tot 28 februari 1866 in het Binnengasthuis. Haar dochter Hillegonda Regina, één jaar oud, werd op dezelfde dag opgenomen en mocht op 9 februari naar huis. Vier maanden later overleed Suzanna Maria, 36 jaar oud.',
        'Kreeg zes kinderen. Zeker drie van hen overleden als baby of peuter.',
        'Tekende haar huwelijksakte zelf.'
      ],
      documenten: ['huwelijk1853'],
      bronnen: ['h1853', 'h1879', 'br26', 'pat27'],
      stambomen: [['beekman', '1500672/susanna-maria-visser']]
    },
    28: {
      voornamen: 'Johannes', achternaam: 'Jurgens',
      geb: ['1803-11-26', 'Amsterdam'], ged: ['1803-12-04', 'Westerkerk, Amsterdam'],
      ovl: ['1896-06-27', 'Amsterdam', 'volgens MyHeritage, geen akte gevonden'],
      beroep: 'touwslager, later kruier',
      bijzonderheden: [
        'Was in militaire dienst van 1 mei 1822 tot 10 maart 1827.',
        'Kreeg met zijn gezin armenzorg van 1840 tot en met 1854. In 1855 nam de diaconie de zorg over.'
      ],
      documenten: ['doop1803', 'huwelijk1840'],
      bronnen: ['ad1803', 'h1840', 'h1873', 'arm29'],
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
      bijzonderheden: [
        'Trouwde elf jaar na de geboorte van haar oudste zoon. Zij en Johannes hadden toen al vier kinderen.',
        'Tekende haar huwelijksakte zelf.',
        'Stond vanaf 1840 met haar man en kinderen in het register van de armenzorg. In 1843 werd zij lidmaat van de kerk, in 1850 ook haar man.'
      ],
      documenten: ['huwelijk1840'],
      bronnen: ['h1840', 'h1873', 'arm29'],
      stambomen: [
        ['wettenkaskens', '2511983/anna-margaretha-dresselhuis-dresselhuys-jurgens'],
        ['vankooten', '1510356/anna-margaretha-dresselhuis']
      ]
    },
    30: {
      voornamen: 'Nicolaas', achternaam: 'van der Nolden',
      geb: ['1831-08-24', 'Amsterdam'], ovl: ['1885-10-13', 'Amsterdam'],
      beroep: 'winkelier en milicien (1854), tapper (1856-1877)',
      woonde: ['Lindenstraat 404, Amsterdam (1856-1862)', 'Tweede Boomdwarsstraat, Amsterdam (1862-1877)', 'Baarsjes, Sloten (vanaf 24 mei 1877)'],
      bijzonderheden: [
        'Erkende zijn dochter Sophia Wilhelmina, het kind van Sophia Wilhelmina Grotjohann. Een huwelijk met haar moeder is niet gevonden. In 1854 trouwde hij met Geertruij Kijser.',
        'Tekende op 28 augustus 1857 voor het erfdeel van zijn dochter, ƒ 12,09 uit de boedel van Hermann Henrich Grotjohann. Hij noemde hem ‘wijlen mijnen schoonvader’, hoewel hij niet met de moeder getrouwd was.',
        'Een tapper had een tapperij: een kroeg.',
        'Overleed in het Buitengasthuis, een week nadat hij daar was opgenomen.'
      ],
      bronnen: ['h1873', 'o1934', 'h1854', 'br15a', 'br30a', 'br30b', 'br30c', 'br30d', 'br30e', 'boe62', 'pat30']
    },
    31: {
      voornamen: 'Sophia Wilhelmina', achternaam: 'Grotjohann', ook: 'Sophia Willemina Grotjohan, Grootjohan',
      geb: ['1831-09-19', 'Amsterdam'], ovl: ['vóór 28 augustus 1857'],
      beroep: 'dienstbode',
      woonde: ['Rozengracht, Amsterdam, bij haar ouders (tot 1853)', 'Herengracht 265 en Singel 51, Amsterdam, als dienstbode (tot 1855)'],
      bijzonderheden: [
        'Was 21 jaar en ongehuwd toen haar dochter werd geboren.',
        'Het bevolkingsregister van 1853-1863 noemt 19 december 1831 als geboortedatum.',
        'Werd niet ouder dan 25. Op 28 augustus 1857 kreeg haar dochter een deel van de erfenis van haar grootvader, ‘wegens het overlijden harer moeder’. Haar overlijdensakte is nog niet gevonden.'
      ],
      bronnen: ['h1873', 'o1934', 'br15a', 'br62', 'boe62']
    },

    /* Generatie VI: oudouders */
    32: {
      voornamen: 'Wilhelmus', achternaam: 'Lamberts of Nijland',
      vaktekst: ['Wilhelmus Lamberts', 'of Nijland'], ook: 'Wilhelmus Lamberti, Wilhelmus Lambers',
      geb: ['1761', null, 'volgens MyHeritage'],
      ovl: ['tussen 1794 en 16 april 1798'],
      woonde: ['erf Nijland, Luttenberg (bij Raalte)'],
      bijzonderheden: [
        'De familienaam Nijland begint bij hem. Waarschijnlijk komt die van het erf van zijn eerste vrouw: op 6 september 1782 trouwde hij in Raalte met Hermina Everardi “aan ’t Nijlandt”. Zijn eigen achternaam was een vadersnaam: zoon van Lambert.',
        'Hun zoon Lambertus werd op 22 juni 1783 gedoopt. Waarschijnlijk overleed Hermina ruim vijf weken later: op 31 juli werd het begraafgeld betaald voor ‘Nijlands vrau’ in Luttenberg. In juni 1784 trouwde Wilhelmus als weduwnaar met Johanna.',
        'Zijn jongste kind, Gerardus, werd in december 1794 gedoopt. Op 16 april 1798 hertrouwde Johanna als weduwe. In die jaren is hij overleden. In het register van het begraafgeld staat hij niet herkenbaar, maar dat register is niet volledig.'
      ],
      documenten: ['trouw1784'],
      bronnen: ['h1782', 'h1784', 'bg1783', 'd1794', 'rkd1776', 'rkt1756', 'h1820', 'h1824n', 'h1840n', 'o1865', 'mh2'],
      stambomen: [
        ['cauwenberghe', '1127611/wilhelmus-nijland-of-lamberts'],
        ['devries', '30048405/wilhelmus-lamberti-nijland']
      ]
    },
    33: {
      voornamen: 'Johanna', achternaam: 'Hendriks', ook: 'Joanna Henrici, Janna Klink, Janna Nijland',
      geb: ['ca. 1759', null, 'volgens haar leeftijd bij overlijden'],
      ovl: ['1810-02', 'Luttenberg (bij Raalte)', 'aangegeven op 28 februari; 50 jaar'],
      woonde: ['erf Nijland, Luttenberg (bij Raalte)'],
      bijzonderheden: [
        'Trouwde drie keer en bleef op het erf Nijland wonen. Na Wilhelmus trouwde zij op 16 april 1798 met Hermannus Antonii en op 23 december 1800 met Martinus Joannis. Ook haar derde man kreeg de naam van het erf: hij heet later Marten Jansen Nijland.',
        'Waarschijnlijk is zij de Janna Nijland uit Luttenberg van wie het overlijden op 28 februari 1810 werd aangegeven. Zij liet vijf ongehuwde kinderen na. Martinus hertrouwde op 14 juni 1810 als haar weduwnaar.',
        'Heette ook Klink. Die naam geven de huwelijksakte (1840) en de overlijdensakte (1854) van haar jongste dochter, Maria. In de indexen op de kerkboeken van Raalte staat hij niet, en haar ouders zijn nog niet gevonden.',
        'Gerardina, Maria en Wilhelmina Henrici hielden vier van haar kinderen ten doop. Waarschijnlijk waren dat haar zussen.',
        'Volgens MyHeritage is zij in 1763 geboren. Dat past niet bij de leeftijd van 50 jaar in 1810.'
      ],
      documenten: ['trouw1784', 'overlijden1810'],
      bronnen: ['h1784', 'd1794', 'rkd1776', 'rkd1794', 'rkt1756', 'o1810', 'vt1811', 'h1820', 'h1824n', 'h1840n', 'h1840k', 'o1854n', 'o1865', 'mh2'],
      stambomen: [
        ['cauwenberghe', '1127612/johanna-hendriks'],
        ['devries', '30048401/janna-hendriks-nijland-geboren-klink']
      ]
    },
    34: {
      voornamen: 'Jan', achternaam: 'Jansen of Santkamp', vaktekst: ['Jan Jansen', 'of Santkamp'], ook: 'Jan Zandkamp',
      woonde: ['erf Santkamp, Welsum (1790)'],
      bijzonderheden: [
        'Noemde zich naar het erf Santkamp in Welsum, waar hij in 1790 woonde. Jansen is een vadersnaam: zoon van Jan.',
        'Waarschijnlijk overleed hij voor november 1807. Toen was zijn vrouw hertrouwd.'
      ],
      documenten: ['trouw1789'],
      bronnen: ['h1789', 'd1790', 'h1807', 'o1815', 'h1820', 'h1828z', 'o1839']
    },
    35: {
      voornamen: 'Gerritje', achternaam: 'Jansen of Lipman', vaktekst: ['Gerritje Jansen', 'of Lipman'],
      ook: 'Gerritjen of Gerrigen Jansen, Gerredina Lipman, Gerarda Lipman',
      ged: ['1762-03-22', 'Colmschate', 'waarschijnlijk'],
      ovl: ['1833-01-12', 'Deventer', 'waarschijnlijk; 70 jaar'],
      beroep: 'werkvrouw (1820), naaister (1828)',
      woonde: ['de Groote Lippe, Averlo (voor haar huwelijk)', 'erf Santkamp, Welsum (1790)'],
      bijzonderheden: [
        'Het trouwboek van 1789 noemt haar Gerritjen Jansen van de Groote Lippe. Dat was een erf in Averlo, bij Deventer. Twee akten van haar dochters, uit 1828 en 1839, noemen haar Lipman.',
        'Waarschijnlijk is zij de Gerarda Lipman uit Averlo die in 1762 werd gedoopt. Haar vader heette Jan, zoals de vadersnaam Jansen zegt, en een andere Gerritje Lipman is in de akten niet gevonden.',
        'Dan trouwde zij later nog twee keer. In 1807, tussen mei en november, hertrouwde Gerritjen Lipmans in Deventer, waarschijnlijk met Jurrien Gernard. Die bladzijde uit het trouwboek is verloren, maar het huwelijk staat op een lijst die het archief maakte uit een oude index. De naam van de man is daarop maar voor een deel te lezen.',
        'Jurrien overleed in maart 1816. Op 28 februari 1817 trouwde zij op het stadhuis met de schoenmaker Eimert Koolman, en op 1 maart in de kerk. Hij was 21 jaar jonger. Het trouwboek noemt haar weduwe van Georgius Gardener en afkomstig uit Colmschate. Daar trouwde Gerritje in 1789.',
        'Het bewijs is nog niet rond: geen van deze akten noemt haar ook weduwe van Jan Santkamp.',
        'De huwelijksakte van 1817 noemt een doop op 2 maart 1760 in Diepenveen. Dat past niet bij het doopboek en ook niet bij haar ouders, die pas in augustus 1760 trouwden.'
      ],
      documenten: ['trouw1789', 'trouw1817', 'doop1762l'],
      bronnen: ['h1789', 'd1762l', 'd1790', 'h1798j', 'h1807', 'o1815', 'h1817', 'h1817k', 'h1820', 'h1828z', 'o1833', 'o1839']
    },
    36: {
      voornamen: 'Gerrit', achternaam: 'Runneboom', ook: 'Gerardus Gerardi, Gerrit Gerritsen',
      woonde: ['erf Keijser (voor zijn huwelijk)', 'erf Runneboom, Tongeren bij Wijhe (vanaf ongeveer 1779)'],
      bijzonderheden: [
        'Noemde zich naar het erf Runneboom in Tongeren. Bij zijn huwelijk in 1776 kwam hij van het erf Keijser. Zijn zoon Gerrit heet daarom in 1823 nog Keijzer. De naam Keijser kwam voor in Tongeren, Linderte en Tijenraan; van welk erf hij kwam, is niet bekend.',
        'Mogelijk is hij de bouwman Gerrit Keijzer die op 15 oktober 1819 in Wijhe overleed, 68 jaar oud. Die akte noemt geen vrouw of ouders.'
      ],
      documenten: ['trouw1776'],
      bronnen: ['h1776', 'rkd1776', 'd1787', 'rkd1794', 'o1819k', 'h1823', 'o1824', 'o1846', 'mh2']
    },
    37: {
      voornamen: 'Gerritdina', achternaam: 'Schoots', ook: 'Gerarda Gerardi, Gerridina Gerrits, Gardina Keijser',
      ovl: ['1824-11-25', 'Wijhe', 'waarschijnlijk'],
      beroep: 'boerin (1823)',
      woonde: ['erf Schotmanshuis, Assendorperhoek bij Raalte (voor haar huwelijk)', 'erf Runneboom, Tongeren bij Wijhe (vanaf ongeveer 1779)'],
      bijzonderheden: [
        'Kwam van het erf Schotmanshuis, ook de Schoot genoemd. Daar komt de naam Schoots vandaan.',
        'In de huwelijksakte van haar zoon uit 1823 heet zij Gerridina Gerrits aan de Runneboom.',
        'Was in 1765, 1767 en 1771 doopgetuige van een jonger broertje of zusje. In het doopboek staat dan “Gerarda sorore prolis”: Gerarda, de zus van het kind.',
        'Waarschijnlijk is zij de Gardina Keijser, vrouw van Gerrit Runneboom, die op 25 november 1824 in Wijhe overleed. De 82 jaar in die akte is waarschijnlijk te hoog: dan was zij ongeveer vijftig bij de geboorte van haar zoon Henricus in 1792.'
      ],
      documenten: ['trouw1776'],
      bronnen: ['rkd1756', 'h1776', 'rkd1776', 'd1787', 'rkd1794', 'h1823', 'o1824', 'o1846', 'mh2']
    },
    38: {
      voornamen: 'Teunis', achternaam: 'Veldhuis', ook: 'Teunis Velthuis',
      geb: ['ca. februari 1762', 'Olst', 'waarschijnlijk'], ged: ['1762-02-07', 'Olst', 'waarschijnlijk'],
      ovl: ['1837-02-07', 'Olst', '75 jaar'],
      beroep: 'bouwman (1818-1823), later daghuurder',
      woonde: ['Hengvorden (1790)', 'erf Veldhuis, Olst (vanaf 1792)'],
      bijzonderheden: [
        'Waarschijnlijk is hij de Tonis die op 7 februari 1762 in Olst werd gedoopt, als zoon van Lammert Tonis en Jennigjen Jansen. Dat past bij de naam van zijn moeder en precies bij zijn leeftijd in 1837. Zijn oudste dochter heette Lammerdine en kan naar zijn vader Lammert zijn genoemd.',
        'Overleed 26 dagen voor zijn vrouw.'
      ],
      documenten: ['trouw1790', 'doop1762t'],
      bronnen: ['d1762t', 'h1790', 'ol1731', 'ol1791', 'b1806', 'h1823', 'o1837a', 'o1837b', 'mh2']
    },
    39: {
      voornamen: 'Maria', achternaam: 'van der Haar',
      geb: ['ca. 1758', 'Holten', 'afgeleid uit de overlijdensakte'],
      ovl: ['1837-03-05', 'Olst', '78 jaar'],
      beroep: 'daghuurdersche',
      woonde: ['Olst'],
      bijzonderheden: [
        'Kwam volgens haar overlijdensakte uit Holten. Er zijn online geen doopboeken van Holten uit die tijd gevonden. Haar ouders zijn daarom nog niet bekend.',
        'Overleed 26 dagen na haar man.'
      ],
      documenten: ['trouw1790'],
      bronnen: ['h1790', 'ol1731', 'ol1791', 'h1823', 'o1837a', 'o1837b', 'mh2']
    },
    40: {
      voornamen: 'Bernardus', achternaam: 'Joosten',
      geb: ['1762', 'Driel'], ovl: ['1832-03-17', 'Driel'],
      bijzonderheden: [
        'Overleed drie maanden voor het huwelijk van zijn zoon Gerardus met Geertruida Groenen.',
        'Zijn zoon Wilhelmus was flankeur, een soldaat bij de lichte infanterie. Hij overleed in 1827 in Doesburg, 23 jaar oud.'
      ],
      bronnen: ['h1832', 'mh2'],
      stambomen: [['dehaan', '1500040/berent-joosten']]
    },
    41: {
      voornamen: 'Wilhelmina', achternaam: 'Sennekes',
      geb: ['ca. 1775', 'Heteren'],
      beroep: 'arbeidster',
      bijzonderheden: ['Was drie maanden weduwe toen haar zoon Gerardus in juni 1832 trouwde.'],
      bronnen: ['h1832', 'mh2'],
      stambomen: [['dehaan', '1500041/wilhelmina-joosten']]
    },
    42: {
      voornamen: 'Hermen', achternaam: 'Groenen',
      geb: ['1764'],
      bijzonderheden: ['Kreeg met Antonia negen kinderen. Drie dochters heetten Maria. De eerste twee zijn waarschijnlijk jong overleden.'],
      bronnen: ['h1832', 'o1838', 'mh2'],
      stambomen: [['cauwenberghe', '1127596/hermanus-hermen-groenen']]
    },
    43: {
      voornamen: 'Antonia', achternaam: 'Wilbers',
      geb: ['ca. november 1759'], ovl: ['1833-09-30', 'Driel'],
      beroep: 'arbeidster',
      bijzonderheden: ['Was 43 jaar toen haar jongste zoon Petrus in 1803 werd geboren.'],
      bronnen: ['h1832', 'o1838', 'mh2'],
      stambomen: [['cauwenberghe', '1127597/antonia-wilbers']]
    },
    46: {
      voornamen: 'Josephus', achternaam: 'van den Boogaard', roepnaam: 'Joost', ook: 'Joseph van den Bogard, Josephus van den Boegaert',
      ged: ['1756-06-21', 'Appeltern'], ovl: ['1812-08-12', 'Appeltern', '56 jaar'],
      beroep: 'arbeider',
      bijzonderheden: [
        'Rooms-katholiek gedoopt. Getuigen waren Joannes van den Boegaert en Johanna van Dornick.',
        'In Appeltern woonde nog een Joost van den Boogaard (1777-1831). Dat was een zoon van Jan van den Boogaard en Agnes Jansen.'
      ],
      bronnen: ['d1756', 'h1797', 'h1797rk', 'd1798', 'd1799', 'd1805', 'o1812', 'o1850', 'o1863'],
      stambomen: [['vandoesburg', '9008708/josephus-van-der-boogaard']]
    },
    47: {
      voornamen: 'Hermina', achternaam: 'van der Heijden',
      geb: ['1764', 'Altforst', 'de plaats staat in haar overlijdensakte'], ged: ['1764-11-09', 'Appeltern'],
      ovl: ['1850-06-10', 'Appeltern', '85 jaar'],
      beroep: 'arbeidster',
      bijzonderheden: ['Rooms-katholiek gedoopt. Overleefde haar man bijna 38 jaar.'],
      bronnen: ['d1764', 'h1797', 'h1797rk', 'd1798', 'd1799', 'd1805', 'o1812', 'o1850', 'o1863'],
      stambomen: [['vandoesburg', '9008707/hermina-van-der-heijden']]
    },
    48: {
      voornamen: 'Willem', achternaam: 'Jubels',
      geb: ['1797-07-21', 'Amsterdam'],
      ovl: ['1829-08-03', 'Amsterdam'],
      beroep: 'schoenmaker, later schoenmakersknecht', beroepElders: 'schoenlapper',
      woonde: ['Tuinstraat 146, Amsterdam (1816)', 'Blindemanssteeg, Amsterdam (1819)'],
      bijzonderheden: [
        'Trouwde op zijn negentiende en tekende zijn huwelijksakte zelf.',
        'Lag in 1819 twee keer in het Buitengasthuis: van 18 september tot later die maand, en van 9 oktober tot begin november.',
        'Overleed 32 jaar oud, vier dagen voor de geboorte van zijn zoon Carel Hendrik.',
        'Zijn oudste dochter Christina Catharina overleed in 1842 in Veenhuizen, 24 jaar oud.'
      ],
      documenten: ['huwelijk1816'],
      bronnen: ['h1816', 'h1847', 'boe49', 'pat48a', 'pat48b', 'mh2']
    },
    49: {
      voornamen: 'Pieternella Christina', achternaam: 'Hoogendorp', ook: 'Petronella Christina Hogendorp',
      vaktekst: ['Pieternella Chr.', 'Hoogendorp'],
      geb: ['1793-01-20', 'Amsterdam'], ged: ['1793-01-23', 'Noorderkerk, Amsterdam'],
      ovl: ['1840-08-16', 'Binnengasthuis, Amsterdam'],
      woonde: ['Bakkerssteeg bij de Pijpenmarkt, Amsterdam (1840)'],
      bijzonderheden: [
        'Had een tweelingbroer, Isaak Sierag. Ze werden samen gedoopt.',
        'De huwelijksakte van 1816 schrijft Pieternella Christina Hoogendorp. Eerder stond zij op MyHeritage als Petronella Christina Hogendorp.',
        'Ze verklaarde bij haar huwelijk dat ze niet kon schrijven.'
      ],
      verhaal: {
        titel: 'Een boedel van veertien gulden',
        alineas: [
          'In augustus 1829 overleed haar man Willem. Vier dagen later kreeg Pieternella een zoon, Carel Hendrik. Hij werd vier maanden oud.',
          'Ze stond er daarna alleen voor. Van de diaconie kreeg zij in totaal ƒ 112,55 steun. Op 16 augustus 1840 overleed ze in het Binnengasthuis, 47 jaar oud.',
          'Een dag later schreef de diaconie op wat er in haar kamer stond: onder meer één bed, drie hoofdkussens, twee dekens, een laken, twee stoelen en een tafel. Alles samen was ƒ 14,30 waard. Er was nog een schuld van ƒ 2,40 aan huur en ƒ 6 aan de apotheker.',
          'De boedelpapieren noemen twee kinderen: Petronella Wilhelmina van 19 en Willem van 16. Op 22 augustus 1840 ging Willem naar het Diaconieweeshuis.'
        ]
      },
      documenten: ['huwelijk1816'],
      bronnen: ['d1793', 'h1816', 'h1847', 'boe49']
    },
    50: {
      voornamen: 'Anthonie', achternaam: 'Kok', ook: 'Antonius Kok',
      geb: ['1793-12-06', 'Utrecht'],
      beroep: 'opkorter',
      woonde: ['Anjelierstraat 506, Amsterdam (tot januari 1855)', 'Diaconie-oudemannenhuis, Amsterdam (vanaf januari 1855)'],
      bijzonderheden: ['Woonde als weduwnaar bij het gezin van zijn dochter Adriana Maria. In januari 1855 ging hij naar het oudemannenhuis van de diaconie.'],
      bronnen: ['h1847', 'br24']
    },
    51: {
      voornamen: 'Maria', achternaam: 'Pelgrim',
      ged: ['1791-09-07', 'Amsterdam'],
      ovl: ['1847-07-05', 'Amsterdam', 'volgens MyHeritage, geen akte gevonden'],
      bijzonderheden: ['Overleed zeven weken voor het huwelijk van haar dochter Adriana Maria.'],
      bronnen: ['h1847', 'mh2'],
      stambomen: [['leeuwerik', '1500869/maria-pelgrim']]
    },
    52: {
      voornamen: 'Jan Theodorus', achternaam: 'Beekman',
      geb: ['1795-06-05', 'Amsterdam'], ged: ['1795-07-03', 'De Posthoorn, Amsterdam'],
      beroep: 'zilversmidsknecht (1824); metselaar (1853); sigarenmaker', beroepElders: 'sjouwerman',
      bijzonderheden: [
        'Rooms-katholiek gedoopt. Getuigen waren Jan Hermanus Brans en Alida Munk.',
        'Verklaarde in 1824, en opnieuw bij het huwelijk van zijn zoon Dirk in 1853, dat hij niet kon schrijven.',
        'Kreeg met zijn gezin armenzorg van 1827 tot 1853.'
      ],
      documenten: ['huwelijk1824'],
      bronnen: ['h1824', 'h1853', 'arm53', 'mh2'],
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
      bijzonderheden: [
        'Verklaarde bij haar huwelijk dat ze niet kon schrijven.',
        'Stond van 1827 tot 1853 met haar gezin in het register van de armenzorg. Daarin staat dat zij in 1817 lidmaat van de kerk was geworden en dat haar man rooms-katholiek was.',
        'Overleed een maand voor het huwelijk van haar zoon Dirk.'
      ],
      documenten: ['huwelijk1824'],
      bronnen: ['h1824', 'h1853', 'arm53', 'mh2'],
      stambomen: [
        ['beekman', '1500635/jannetje-swart'],
        ['vanlaun', '1500039/jannetje-beekman']
      ]
    },
    54: {
      voornamen: 'Johannes', achternaam: 'Visser',
      geb: ['ca. 1795', 'Amsterdam'], ovl: ['tussen november 1853 en januari 1866'],
      beroep: 'timmerman',
      bijzonderheden: [
        'Kreeg met zijn gezin armenzorg vanaf 1834. Na de dood van zijn vrouw in 1847 stond hij nog kort in het register, met alleen zijn dochter Suzanna Maria.',
        'Was in 1853 bij het huwelijk van Suzanna Maria en tekende zelf, met ‘J Visser’.'
      ],
      bronnen: ['h1853', 'arm55', 'arm54', 'pat27']
    },
    55: {
      voornamen: 'Maria', achternaam: 'van der Droog', ook: 'Maria van den Droog',
      geb: ['ca. 1795', 'Amsterdam'], ovl: ['1847-04-29', 'Amsterdam'],
      bijzonderheden: [
        'Kreeg met haar gezin armenzorg van 1834 tot haar dood. Vanwege haar gebreken kreeg zij extra brood. Daarvoor had ze een attest.',
        'Was luthers. Haar man was gereformeerd.'
      ],
      bronnen: ['h1853', 'arm55']
    },
    56: { voornamen: 'Jan', achternaam: 'Jurgens', ovl: ['vóór 30 september 1840'], woonde: ['Amsterdam (1803)'], bijzonderheden: ['Was al overleden toen zijn zoon Johannes in 1840 trouwde.'], bronnen: ['ad1803', 'h1840'] },
    57: { voornamen: 'Cornelia', achternaam: 'Lena', ovl: ['vóór 30 september 1840'], woonde: ['Amsterdam (1803)'], bijzonderheden: ['Was al overleden toen haar zoon Johannes in 1840 trouwde.'], bronnen: ['ad1803', 'h1840'] },
    58: {
      voornamen: 'Frans Willem', achternaam: 'Dresselhuis', ovl: ['vóór 30 september 1840'],
      woonde: ['Sloterdijk (1806)', 'Sloten (1808-1821)'],
      bijzonderheden: [
        'Verloor in juni 1820 zijn vrouw. In januari 1821 overleden binnen twee weken drie van hun kinderen: Jan van 6, Johanna van 12 en Frans Wilhelm van 9 jaar.',
        'Was al overleden toen zijn dochter Anna Margaretha in 1840 trouwde. Waar hij vandaan kwam, is niet bekend.'
      ],
      bronnen: ['h1840', 'o1820', 'o1821a', 'o1821b', 'o1821c']
    },
    59: {
      voornamen: 'Sara', achternaam: 'Faber',
      ged: ['1770-03-14', 'Oosterkerk, Amsterdam'], ovl: ['1820-06-13', 'Sloten'],
      woonde: ['Grote Wittenburgerstraat, Amsterdam (1790)', 'Sloterdijk (1806)', 'Sloten (1808-1820)'],
      bijzonderheden: [
        'Ging in 1790 in ondertrouw met Willem Bosdijker, een lutherse weduwnaar uit de streek van Osnabrück (Duitsland). Haar vader was erbij. Ze tekende zelf, met ‘Saara Faber’.',
        'Willem Bosdijker werd in augustus 1793 begraven. Haar huwelijk met Frans Willem is niet gevonden.',
        'Volgens de overlijdensakte werd zij 48 jaar. Volgens het doopboek was zij 50.',
        'Haar dochter Anna Margaretha noemde in 1835 een kind Engelina. Zo heette ook de dochter uit Sara’s eerste huwelijk.'
      ],
      documenten: ['doop1770', 'ondertrouw1790'],
      bronnen: ['h1840', 'ad1770', 'ot59', 'ab1793', 'ad1791', 'h1819b', 'o1820', 'o1821a', 'o1821b', 'o1821c']
    },
    60: {
      voornamen: 'Jakop Filiep', achternaam: 'van der Nolden', ook: 'Jakop Fieliep van der Nolden',
      geb: ['ca. 1795', 'Doesburg', 'afgeleid uit de huwelijksakte'], ovl: ['vóór 1854'],
      beroep: 'opperman',
      bijzonderheden: ['Trouwde in Amsterdam. Zijn vader kwam daarvoor over uit Leiden. Hij tekende zelf, met ‘j f van der nolden’.'],
      documenten: ['huwelijk1826'],
      bronnen: ['h1826', 'h1854']
    },
    61: {
      voornamen: 'Grietje', achternaam: 'Dekker',
      geb: ['1794-06-04', 'Amsterdam'], ged: ['1794-07-04', 'Westerkerk, Amsterdam', 'volgens de huwelijksakte'],
      beroep: 'werkster, later winkelierster',
      bijzonderheden: ['Haar ouders en grootouders waren al overleden toen zij in 1826 trouwde. Ze tekende zelf, met ‘greetje dekker’.'],
      documenten: ['huwelijk1826'],
      bronnen: ['h1826', 'h1854', 'br15b']
    },
    62: {
      voornamen: 'Hermann Henrich', achternaam: 'Grotjohann', ook: 'Herman Hendrik Grootjohan',
      geb: ['1805-03-02', 'Erder (Varenholz, Lippe, Duitsland)'],
      ovl: ['1857-08-16', 'Amsterdam'],
      beroep: 'suikerbakkersknecht, later suikerbakker',
      woonde: ['Rozengracht, Amsterdam', 'Lijnbaansgracht 333, Amsterdam (1855)', 'Bloemstraat 154, Amsterdam (1855-1857)', 'Tweede Rozendwarsstraat 174, Amsterdam (1857)'],
      bijzonderheden: [
        'Kwam uit een boerenfamilie in het vorstendom Lippe. Veel Duitsers werkten in de negentiende eeuw in de suikerraffinaderijen van Amsterdam.',
        'Trouwde drie keer. Na de dood van Geertruij Haselaar hertrouwde hij in 1854 en nog eens in 1857.'
      ],
      verhaal: {
        titel: 'Begraven op kosten van de fabriek',
        alineas: [
          'Hermann overleed een halfjaar na zijn derde huwelijk. De fabriek waar hij werkte, betaalde zijn begrafenis. Ook kreeg zijn weduwe Jantje Dibbink ƒ 50 uit een begrafenisfonds.',
          'De diaconie schatte zijn boedel op ƒ 172. Er waren onder meer twee bedden, twaalf stoelen, een Friese klok, een chiffonnière, zes schilderijen en twee zijden hoeden. Daar stond ƒ 56,90 aan schulden tegenover, zoals 21 weken huur en twintig bezoeken van de dokter.',
          'De erfenis werd op 28 augustus 1857 verdeeld. Jantje kreeg ƒ 84,64. Ze tekende met een kruisje, omdat ze niet kon schrijven. Kleindochter Sophia van der Nolden kreeg het deel van haar overleden moeder.',
          'Zijn jongste zoon Willem was dertien en wees. Hij werd opgenomen in het Diaconieweeshuis. Op 15 juli 1858 kwam hij aan in Veenhuizen, de kolonie van de Maatschappij van Weldadigheid. Daar bleef hij tot 5 april 1861. Zijn zakboekje is bewaard gebleven.'
        ]
      },
      documenten: ['huwelijk1829'],
      bronnen: ['h1829', 'br15a', 'br62', 'br62b', 'br62c', 'br62d', 'h1854t', 'h1857', 'h1860', 'boe62']
    },
    63: {
      voornamen: 'Geertruij', achternaam: 'Haselaar',
      geb: ['1801-08-04', 'Oud-Loosdrecht'],
      ged: ['1801-08-09', 'Oud-Loosdrecht'],
      ovl: ['1853-09-29', 'Amsterdam', 'volgens de boedelpapieren van haar man; het bevolkingsregister noemt november 1853'],
      beroep: 'dienstbode',
      woonde: ['Rozengracht, Amsterdam'],
      bijzonderheden: [
        'Haar ouders en grootouders waren al overleden toen zij in 1829 trouwde. Ze tekende zelf, met ‘gt haselaar’.',
        'Haar jongste zoon Willem was negen toen zij stierf. Haar man hertrouwde binnen acht maanden.'
      ],
      documenten: ['huwelijk1829'],
      bronnen: ['h1829', 'br15a', 'br62', 'h1860', 'boe62', 'old1797']
    },

    /* Generatie VII: oudgrootouders */
    70: {
      voornamen: 'Jan', achternaam: 'Lipman', ook: 'Joannes Lipman',
      uitleg: 'Hij is waarschijnlijk de vader van Gerritje. Zij kwam in 1789 van de Groote Lippe in Averlo, heette Jansen naar haar vader en werd later Lipman genoemd.',
      woonde: ['Averlo, bij Deventer (1760 en 1762)'],
      bijzonderheden: [
        'Noemde zich naar het erf de Lippe in Averlo. Die buurtschap hoorde bij Colmschate.',
        'In 1748 woonde in Averlo een Swier Lipman, met zijn vrouw en zeven kinderen. Misschien was Jan een van hen. Dat is niet bewezen.'
      ],
      documenten: ['trouw1760'],
      bronnen: ['vt1748', 'h1760', 'd1762l', 'h1817', 'o1833', 'o1833m', 'o1837l', 'o1839l']
    },
    71: {
      voornamen: 'Jenneke', achternaam: 'Veldkamp', ook: 'Jenneke Veltkamp, Joanna Lipman',
      uitleg: 'Zij is waarschijnlijk de moeder van Gerritje. Zie de uitleg bij haar man Jan Lipman.',
      woonde: ['Heeten, bij Raalte (voor haar huwelijk)', 'Averlo, bij Deventer (1762)'],
      bijzonderheden: [
        'In het doopboek van 1762 heet zij Joanna Lipman, naar haar man. De index op een ander exemplaar van dat doopboek noemt haar Jenneke Jans: dochter van Jan.'
      ],
      documenten: ['trouw1760'],
      bronnen: ['h1760', 'd1762l', 'cod1694', 'h1817', 'o1833', 'o1833m', 'o1837l', 'o1839l']
    },
    74: {
      voornamen: 'Gerrit', achternaam: 'Hermsen', ook: 'Gerardus Herms, Gerardus Hermani',
      woonde: ['erf Schotmanshuis (de Schoot), Assendorperhoek bij Raalte'],
      bijzonderheden: [
        'Zijn achternaam is een vadersnaam: zoon van Herman.',
        'Dat hij de vader van Gerritdina is, blijkt uit de kerkboeken van Raalte. Gerritdina trouwde in 1776 vanaf dit erf, met haar zus Antonia als getuige. Een Antonia werd hier in 1760 gedoopt. Ook was Gerarda, de zus van het kind, bij drie van zijn jongste kinderen doopgetuige.'
      ],
      bronnen: ['rkd1756', 'h1776']
    },
    75: {
      voornamen: 'Derkje', achternaam: 'Berends', ook: 'Diderica Bernardi, Theodora Bernardi',
      ovl: ['na 9 juli 1790'],
      woonde: ['erf Schotmanshuis (de Schoot), Assendorperhoek bij Raalte'],
      bijzonderheden: [
        'Hield van 1779 tot 1790 zeven kinderen van haar dochter Gerritdina ten doop, onder wie Gerrit in 1787. In 1780, 1787 en 1789 staat erbij dat zij “matre matris” is: de moeder van de moeder.',
        'Haar naam staat op verschillende manieren in het doopboek. In 1756 is het Derkje Beerends, later Diderica of Theodora Bernardi. Dat zijn Latijnse vormen van Derkje. In 1787 heet zij Theodora Gerardi, naar haar man.'
      ],
      bronnen: ['rkd1756', 'rkd1776', 'd1787']
    },
    76: {
      voornamen: 'Lammert', achternaam: 'Teunissen', ook: 'Lammert Tonis, Lambert Teunissen',
      uitleg: 'Hij is waarschijnlijk de vader van Teunis Veldhuis. De uitleg staat bij Teunis.',
      woonde: ['Olst'],
      bijzonderheden: ['Zijn achternaam is een vadersnaam: zoon van Teunis.'],
      bronnen: ['d1762t', 'ol1731']
    },
    77: {
      voornamen: 'Jennigje', achternaam: 'Jansen', ook: 'Jennigjen Jansen',
      geb: ['ca. 1730', null, 'volgens haar leeftijd bij overlijden'],
      ovl: ['1806-01', 'Olst', 'aangegeven op 13 januari; ongeveer 75 jaar'],
      woonde: ['Olst'],
      bijzonderheden: ['Het overlijdensregister noemt haar de moeder van Teunis Veldhuis. Zij liet twee kinderen na, allebei uit hetzelfde huwelijk.'],
      bronnen: ['b1806', 'd1762t', 'ol1731']
    },
    86: { voornamen: 'Joannes', achternaam: 'Wilbers', onbevestigd: true, bronnen: ['mh2'] },
    87: { voornamen: 'Wilhelma', achternaam: 'Tunissen', onbevestigd: true, bronnen: ['mh2'] },
    92: {
      voornamen: 'Segebertus', achternaam: 'van den Boogaard', ook: 'Sebert, Sibbert of Sigisbert van den Bogaert',
      ovl: ['1775-06-28', 'Appeltern'],
      bijzonderheden: ['De akten schrijven zijn voornaam steeds anders: Segebertus, Sighbertus, Sibrandus, Sebart, Sibbert en Sigisbert.'],
      bronnen: ['h1751', 'h1755', 'd1756', 'd1758', 'b1775', 'o1812']
    },
    93: {
      voornamen: 'Joanna', achternaam: 'van Doornick', ook: 'Jenneke van Doornick, Jeanne van Doornik, Joanna Willems, Joanna Fransen',
      geb: ['ca. 1730', 'Haren', 'gedoopt in 1729 of 1732'],
      ovl: ['1813-06-06', 'Megen', '86 jaar volgens de akte'],
      woonde: ['Haren bij Megen (voor haar eerste huwelijk)', 'Appeltern', 'Megen (bij haar zoon Willem)'],
      bijzonderheden: [
        'Haar ouders lieten in Haren twee dochters Joanna dopen: op 18 augustus 1729 en op 6 september 1732. Het is niet zeker welke van de twee zij is. De 86 jaar in haar overlijdensakte klopt met geen van beide.',
        'Haar overlijdensakte noemt Haren als geboorteplaats, haar huwelijksinschrijving van 1780 Macharen.',
        'Hertrouwde in november 1780 in Appeltern met Willem van Geenen. Beide inschrijvingen noemen haar weduwe van Sibbert of Segebertus van den Bogaart. In 1813 was zij ook van Willem weduwe.',
        'Was in 1798 getuige bij de doop van haar kleindochter Segerdina.'
      ],
      documenten: ['overleden1813'],
      bronnen: ['o1813', 'd1732', 'd1729', 'h1755', 'd1756', 'd1758', 'h1780', 'h1780rk', 'd1798', 'o1812', 'h1815'],
      stambomen: [['put', '1509452/joanna-willems-van-doernick-born-van-doornik']]
    },
    94: {
      voornamen: 'Gerardus', achternaam: 'van der Heijden', ook: 'Gradus van der Heijden, Gerardus van der Hijden',
      geb: ['ca. 1737', 'Altforst', 'volgens MyHeritage'],
      ovl: ['1816-12-20', null, 'volgens MyHeritage, geen akte gevonden'],
      woonde: ['Altforst'],
      bijzonderheden: ['Was in 1799 samen met zijn vrouw getuige bij de doop van hun kleindochter Maria van den Boogaard.'],
      bronnen: ['h1764', 'h1764rk', 'd1764', 'd1799', 'b1807', 'h1819', 'o1850'],
      stambomen: [['vandoesburg', '9004821/gerardus-van-der-hijdenvan-der-heide']]
    },
    95: {
      voornamen: 'Maria', achternaam: 'Aarts de Kleijn', ook: 'Maria Aarts, Maria de Kleijn',
      geb: ['ca. 1739', null, 'volgens haar leeftijd bij overlijden'],
      ovl: ['1807-01-30', 'Altforst', '67 jaar'],
      woonde: ['Linden (voor haar huwelijk in 1764)', 'Altforst'],
      bijzonderheden: [
        'De akten noemen haar Maria Aarts, Maria de Kleijn of Maria Aarts de Klein. Aarts is waarschijnlijk een vadersnaam: dochter van Aart.',
        'Het overlijdensregister van Altforst noemt haar getrouwd geweest met G. van der Heijden. Zij liet vijf volwassen kinderen na.',
        'De stamboom Van Doesburg op MyHeritage laat haar op 30 maart 1787 overlijden. Dat was een naamgenote: in 1799 was zij nog getuige bij een doop.'
      ],
      bronnen: ['h1764', 'h1764rk', 'd1764', 'd1799', 'b1807', 'h1819', 'o1850'],
      stambomen: [['vandoesburg', '9004822/maria-aerts-de-kleijn']]
    },
    96: {
      voornamen: 'Johannes', achternaam: 'Jubels',
      ovl: ['1800-12-05', 'Amsterdam'],
      beroep: 'kleermaker',
      woonde: ['Aldenhoven, Duitsland (herkomst)', 'Anjelierstraat, Amsterdam (1797)'],
      bijzonderheden: [
        'Kwam uit Aldenhoven in het hertogdom Gulik, nu in Duitsland bij Aken. Hij was rooms-katholiek.',
        'Was weduwnaar van Jannetje Klaases toen hij op 14 april 1797 in ondertrouw ging met Stijntje. Hij tekende zelf.',
        'Overleden in het Spin- en Werkhuis, het Amsterdamse werkhuis voor armlastigen. Zijn zoon Willem was toen drie.'
      ],
      bronnen: ['ot96', 'o1800', 'h1816', 'pat48a', 'mh2']
    },
    97: {
      voornamen: 'Stijntje', achternaam: 'Klijssen',
      geb: ['ca. 1753', 'Amsterdam'],
      ovl: ['1827-09-09', 'Amsterdam', 'volgens MyHeritage, geen akte gevonden'],
      woonde: ['Anjelierstraat, Amsterdam (1797)'],
      bijzonderheden: [
        'Was ongeveer 45 jaar toen zij in april 1797 in ondertrouw ging. De leeftijd in de inschrijving is moeilijk te lezen. Drie maanden later werd haar zoon Willem geboren.',
        'Was gereformeerd en tekende met een kruisje. Haar vader Willem was erbij.'
      ],
      bronnen: ['ot96', 'h1816', 'mh2', 'fs97']
    },
    98: {
      voornamen: 'Jan', achternaam: 'Hoogendorp', ook: 'Jan Hogendorp',
      ovl: ['vóór 11 december 1816'],
      bijzonderheden: [
        'Bij de doop van zijn zoon Nanning in 1779 waren Nanning Hogendorp en Lijsebet van Slingerland getuige. Misschien waren zij Jans ouders.',
        'Liet op 23 januari 1793 in de Noorderkerk in Amsterdam een tweeling dopen: Isaak Sierag en Pieternella Christina.',
        'Was al overleden toen Pieternella Christina in 1816 trouwde.'
      ],
      bronnen: ['ot98', 'd1779', 'd1793', 'h1816']
    },
    99: {
      voornamen: 'Kristina', achternaam: 'Sierag', ook: 'Christina Sierag of Sirag',
      ged: ['1758-07-20', 'Hooglandse Kerk, Leiden'],
      bijzonderheden: [
        'Bij haar ondertrouw in 1779 staat dat zij uit Leiden kwam en dat Catrina Witmans haar moeder was.',
        'Kreeg op 20 januari 1793 een tweeling. De jongen kreeg haar achternaam als tweede voornaam: Isaak Sierag.',
        'De huwelijksakte van haar dochter uit 1816 noemt haar overleden, maar ook aanwezig. Waarschijnlijk is een van de twee een vergissing.'
      ],
      bronnen: ['ld1758', 'ot98', 'd1779', 'd1793', 'h1816']
    },
    104: {
      voornamen: 'Dirck', achternaam: 'Beekman', ook: 'Dirk Beekman',
      geb: ['ca. 1756', 'Rees, Duitsland'], ovl: ['vóór 10 november 1824'],
      woonde: ['Prinsengracht, Amsterdam (1784)'],
      bijzonderheden: [
        'Kwam uit Rees, een stad aan de Rijn in Duitsland. Hij was rooms-katholiek.',
        'Was 28 jaar toen hij op 19 november 1784 in Amsterdam in ondertrouw ging. Zijn ouders waren al overleden. Hij tekende met een kruisje.',
        'De huwelijksakte van 1824 schrijft Dirck. Eerder stond hij op MyHeritage als Dirk.'
      ],
      bronnen: ['ot104', 'h1824', 'mh2']
    },
    105: {
      voornamen: 'Anna Margaretha', achternaam: 'Brans', ook: 'Anna Margareta Prans',
      geb: ['ca. 1760', null, 'waarschijnlijk in Gescher, Duitsland'], ovl: ['na 10 november 1824'],
      woonde: ['Rokin, Amsterdam (1784)'],
      bijzonderheden: [
        'Kwam volgens de ondertrouw uit ‘Gesker’. Dat is waarschijnlijk Gescher in Westfalen. Ze was rooms-katholiek.',
        'Was 24 jaar toen zij in 1784 in ondertrouw ging. Haar ouders waren al overleden. Ze tekende met een kruisje.',
        'Was weduwe toen haar zoon Jan Theodorus in 1824 trouwde.'
      ],
      bronnen: ['ot104', 'h1824', 'mh2']
    },
    106: {
      voornamen: 'Casper', achternaam: 'Swart',
      geb: ['ca. 1777', 'Amsterdam'],
      beroep: 'turfdrager',
      woonde: ['Goudsbloemgracht, Amsterdam (1797)'],
      bijzonderheden: [
        'Ging op 5 mei 1797 in ondertrouw, 21 jaar oud. Zijn vader Jeremias Swart was erbij. Casper tekende toen nog met een kruisje.',
        'Kreeg met zijn gezin armenzorg van 1806 tot en met 1816.',
        'Was getuige bij het huwelijk van zijn dochter Jannetje in 1824, 47 jaar oud, en bij dat van zijn kleinzoon Dirk Beekman in 1853, 75 jaar oud. Hij tekende beide keren zelf. Volgens deze leeftijden is hij rond 1777 geboren.'
      ],
      bronnen: ['ot106', 'arm107', 'h1824', 'h1853', 'mh2']
    },
    107: {
      voornamen: 'Jacoba', achternaam: 'Boekstue', ook: 'Jacoba Boekstal',
      geb: ['ca. 1775'],
      woonde: ['Goudsbloemgracht, Amsterdam (1797)'],
      bijzonderheden: [
        'Was 22 jaar toen zij in 1797 in ondertrouw ging. Haar vader Jacobus Boekstal was erbij. Ze tekende met een kruisje.',
        'De huwelijksakte van 1824 schrijft Boekstue. Eerder stond zij op MyHeritage als Boekstal. Ook de ondertrouw en het register van de armenzorg schrijven Boekstal.',
        'Het register van de armenzorg noemt haar dochter Jacoba overleden.'
      ],
      bronnen: ['ot106', 'arm107', 'h1824', 'mh2']
    },
    118: {
      voornamen: 'David', achternaam: 'Faber',
      ged: ['1742-08-12', 'Oosterkerk, Amsterdam'], ovl: ['na 4 mei 1791'],
      woonde: ['Wittenburg, Amsterdam (1769)', 'Grote Wittenburgerstraat, Amsterdam (1790)'],
      bijzonderheden: [
        'Kocht in februari 1788 samen met Jacob Faber, waarschijnlijk zijn broer, een huis in de Grote Wittenburgerstraat. In november kocht hij van Jacob een half huis in die straat, waarschijnlijk hetzelfde. In de gevel stond De Vergulde Klok.',
        'Was in 1791 samen met Grietje getuige bij de doop van zijn kleindochter Engelina Bosdijker.',
        'Kon schrijven: hij tekende zelf bij zijn ondertrouw.'
      ],
      documenten: ['doop1742', 'ondertrouw1769'],
      bronnen: ['ad1742', 'ot118', 'ad1770', 'ad1771', 'ad1775', 'kw1788a', 'kw1788b', 'ot59', 'ad1791', 'o1820']
    },
    119: {
      voornamen: 'Margaretha', achternaam: 'Ranning', ook: 'Grietje Ranning, Margaretha Ransing',
      ged: ['1738-11-16', 'Zuiderkerk, Amsterdam'], ovl: ['na 4 mei 1791'],
      woonde: ['Kattenburg, Amsterdam (1769)'],
      bijzonderheden: [
        'Ging in 1769 als Grietje Ranning in ondertrouw. Haar vader Willem was erbij. Ze tekende zelf.',
        'De overlijdensakte van haar dochter Sara noemt haar Margaretha Ransing.'
      ],
      documenten: ['doop1738', 'ondertrouw1769'],
      bronnen: ['ad1738', 'ot118', 'ad1770', 'ad1771', 'ad1775', 'ad1791', 'o1820']
    },
    120: {
      voornamen: 'Derk', achternaam: 'van der Nolden',
      woonde: ['Leiden (1826)'],
      bijzonderheden: ['Kwam in december 1826 uit Leiden naar het huwelijk van zijn zoon in Amsterdam. Hij tekende met ‘Dirk van der nolle’.'],
      bronnen: ['h1826']
    },
    121: { voornamen: 'Sophia Jacoba', achternaam: 'Ox', ovl: ['vóór 27 december 1826'], bijzonderheden: ['Was al overleden toen haar zoon in 1826 trouwde.'], bronnen: ['h1826'] },
    122: { voornamen: 'Nikolaas', achternaam: 'Dekker', ovl: ['vóór 27 december 1826'], bijzonderheden: ['Was al overleden toen zijn dochter Grietje in 1826 trouwde.'], bronnen: ['h1826'] },
    123: { voornamen: 'Maria', achternaam: 'Heins', ovl: ['vóór 27 december 1826'], bijzonderheden: ['Was al overleden toen haar dochter Grietje in 1826 trouwde.'], bronnen: ['h1826'] },
    124: {
      voornamen: 'Johann Herman', achternaam: 'Grotjohann', beroep: 'landman',
      woonde: ['Erder, Duitsland (1829)'],
      bijzonderheden: ['Gaf in 1829 vanuit Erder schriftelijk toestemming voor het huwelijk van zijn zoon in Amsterdam.'],
      bronnen: ['h1829', 'h1854t', 'h1857']
    },
    125: {
      voornamen: 'Marie Sophie', achternaam: 'Nolten',
      woonde: ['Erder, Duitsland (1829)'],
      bijzonderheden: ['Gaf in 1829 samen met haar man schriftelijk toestemming voor het huwelijk van haar zoon in Amsterdam.'],
      bronnen: ['h1829', 'h1854t', 'h1857']
    },
    126: {
      voornamen: 'Aalbert', achternaam: 'Haselaar', ook: 'Albert Haselaar',
      ovl: ['vóór 25 maart 1829'],
      woonde: ['Oud-Loosdrecht'],
      bijzonderheden: [
        'Kwam waarschijnlijk uit Blaricum. Was weduwnaar toen hij in 1789 met Wijntje Pos trouwde.',
        'Was al overleden toen zijn dochter Geertruij in 1829 trouwde.'
      ],
      bronnen: ['olt1776', 'old1785', 'old1797', 'h1829']
    },
    127: {
      voornamen: 'Wijntje', achternaam: 'Pos',
      ged: ['1760-07', 'Oud-Loosdrecht', 'de dag is niet te lezen'],
      ovl: ['tussen 17 juli 1808 en 25 maart 1829'],
      woonde: ['Oud-Loosdrecht'],
      bijzonderheden: [
        'Was op 17 juli 1808 in Oud-Loosdrecht nog getuige bij een doop.',
        'Was al overleden toen haar dochter Geertruij in 1829 trouwde.'
      ],
      bronnen: ['old1750', 'olt1776', 'old1785', 'old1797', 'h1829']
    },

    /* Generatie VIII: oudovergrootouders */
    186: {
      voornamen: 'Willem', achternaam: 'van Doornik', ook: 'Willem of Wilhelmus Fransen',
      ged: ['1705-02-01', 'Berghem', 'waarschijnlijk'],
      ovl: ['vóór 6 juni 1813'],
      woonde: ['Berghem (voor zijn huwelijk)', 'Haren bij Megen'],
      bijzonderheden: [
        'De overlijdensakte van zijn dochter Joanna uit 1813 noemt hem Guillaume van Doornik. In het trouwboek en het doopboek van Haren heet hij Willem of Wilhelmus Fransen: zoon van Frans.',
        'Geen akte noemt hem met beide namen. Dat het om dezelfde man gaat, blijkt uit de naam van zijn vrouw en uit latere dopen in Haren. Daar heten zijn kinderen Franciscus, Petrus en Petronella van Dornick of van Doornik.',
        'Zijn doop is waarschijnlijk die van Guilielmus, zoon van Franciscus Gerit Sebers. Van de andere kinderen uit dat gezin heetten Reijnerus en Adrianus later eerst Fransen en toen Van Doornick, en Ida in 1747 ook Van Doornick. Gerardus en Adrianus Fransen waren getuige bij de doop van kinderen van Willem.',
        'Op 19 februari 1785 overleed in Megen een Wilhelmus van Doornick. Het is niet zeker dat hij dit was.'
      ],
      documenten: ['doop1705', 'trouw1728'],
      bronnen: ['o1813', 'd1705', 'h1728o', 'h1728', 'd1729', 'd1732', 'd1741', 'd1747', 'd1760', 'd1765', 'b1785']
    },
    187: {
      voornamen: 'Arnoldina', achternaam: 'van Osch', ook: 'Arnolda Willems van Oss',
      ged: ['1700-01-01', 'Haren', 'waarschijnlijk'],
      woonde: ['Haren bij Megen'],
      bijzonderheden: [
        'De overlijdensakte van haar dochter Joanna uit 1813 noemt haar Arnoldine van Osch. Het trouwboek van Haren schrijft Arnolda Willems van Oss: dochter van Willem.',
        'Haar doop is waarschijnlijk die van Arnolda, dochter van Willem Gerits. Zij was dan 48 jaar toen haar jongste zoon in 1748 werd gedoopt. Dat kan, maar het is laat.',
        'Een Arnolda Willems was op 16 augustus 1760 in Haren getuige bij de doop van Joannes van Dornick, een zoon van Franciscus. Waarschijnlijk was zij dit.',
        'Op 2 juni 1762 overleed in Haren Ercke van Dornik, een volwassen vrouw. Ercke kan een roepnaam voor Arnolda zijn, maar zeker is dat niet.'
      ],
      documenten: ['doop1700', 'trouw1728'],
      bronnen: ['o1813', 'd1700', 'h1728o', 'h1728', 'd1729', 'd1732', 'd1760', 'b1762e']
    },
    188: {
      voornamen: 'Hermannus', achternaam: 'van der Heijden', ook: 'Hermanes van der Heide', onbevestigd: true,
      bijzonderheden: [
        'De stamboom Van Doesburg noemt hem als vader van Gerardus, zonder datums of bron.',
        'Op 13 juli 1762 overleed in Altforst een Hermannus van der Heijden. Het is niet zeker dat hij dit is. Wel noemde Gerardus zijn oudste dochter Hermina en drie zonen Hermanus.'
      ],
      bronnen: ['b1762'],
      stambomen: [['vandoesburg', '9011666/hermanes-van-der-heide']]
    },
    194: {
      voornamen: 'Willem', achternaam: 'Klijssen', ook: 'Willem Kleijsen', woonde: ['Anjelierstraat, Amsterdam (1797)'],
      bijzonderheden: ['Was op 14 april 1797 bij de ondertrouw van zijn dochter Stijntje. Hij woonde in dezelfde straat als zij.'],
      bronnen: ['ot96', 'mh2', 'fs194']
    },
    195: {
      voornamen: 'Hester', achternaam: 'van Riensdijk', woonde: ['Amsterdam'], onbevestigd: true,
      bronnen: ['mh2', 'fs195']
    },
    198: {
      voornamen: 'Isaak', achternaam: 'Sirag', ook: 'Isaac Sirag of Sierag',
      ged: ['1726-01-27', 'Hooglandse Kerk, Leiden'],
      beroep: 'wolwasser',
      woonde: ['Langegracht, Leiden (1748)'],
      bijzonderheden: [
        'Het doopboek schrijft zijn naam als Isaack Zievraij. Getuigen waren zijn grootvader Isaack de Jongh en diens vrouw Geertruijdt Lamars.',
        'Zijn vader Pieter was in 1748 getuige bij de ondertrouw.'
      ],
      bronnen: ['ld1726', 'lo1748', 'ld1758', 'sierag']
    },
    199: {
      voornamen: 'Catharina', achternaam: 'Witmans', ook: 'Catrina Witmans',
      geb: [null, 'Leiden'],
      woonde: ['Koppenhinksteeg, Leiden (1748)'],
      bijzonderheden: [
        'Haar moeder Stijntie Kleijnenbergh was in 1748 getuige bij de ondertrouw.',
        'Volgens de stamboom Sierag is zij op 22 juli 1727 in Leiden gedoopt als dochter van Isaak Witmans. Die doop is nog niet nagekeken.'
      ],
      bronnen: ['lo1748', 'ld1758', 'ot98', 'sierag']
    },
    236: {
      voornamen: 'Pieter', achternaam: 'Faber',
      geb: ['ca. 1707', 'Bolsward'], ovl: ['na 14 april 1769'],
      woonde: ['Kattenburg, Amsterdam (1733)'],
      bijzonderheden: [
        'Kwam uit Bolsward in Friesland. Was 25 jaar bij zijn ondertrouw in 1733. Zijn vader Jacob was erbij.',
        'Was in 1769 getuige bij de ondertrouw van zijn zoon David.',
        'Kon schrijven: hij tekende zelf bij zijn ondertrouw.'
      ],
      documenten: ['ondertrouw1733'],
      bronnen: ['ot236', 'ad1734', 'ad1736', 'ad1738f', 'ad1742', 'ad1745', 'ot118']
    },
    237: {
      voornamen: 'Sara', achternaam: 'Verkuijlen', ook: 'Sara Verkuijle',
      ged: ['1702-02-21', 'Nieuwe Kerk, Amsterdam', 'waarschijnlijk'], ovl: ['na 31 januari 1745'],
      woonde: ['Looiersgracht, Amsterdam (1733)'],
      bijzonderheden: [
        'Haar ouders waren al overleden toen zij in 1733 in ondertrouw ging. Jan Wielinga stond haar bij. Hij kwam ook uit Bolsward en was waarschijnlijk haar zwager.',
        'De leeftijd in die akte is slecht te lezen: 24 of 28 jaar. Volgens het doopboek was zij 31. Ze tekende met een kruisje.',
        'De index van het archief geeft 22 februari 1702 als doopdatum. In het doopboek staat zij bij 21 februari.'
      ],
      documenten: ['doop1702', 'ondertrouw1733'],
      bronnen: ['ad1702', 'ot1726', 'ot236', 'ad1734', 'ad1736', 'ad1738f', 'ad1742', 'ad1745']
    },
    238: {
      voornamen: 'Willem', achternaam: 'Ranning', ook: 'Willem Rannich',
      geb: ['ca. 1707', 'Amsterdam'], ovl: ['na 17 oktober 1779'],
      woonde: ['Kattenburg, Amsterdam (1736-1767)', 'Grote Kattenburgerstraat, Amsterdam (1779)'],
      bijzonderheden: [
        'Was 29 jaar bij zijn ondertrouw in 1736. Zijn moeder was erbij.',
        'Kon niet schrijven: hij tekende in 1736 met een kruisje en in 1779 met een merk.',
        'Maakte op 17 oktober 1779 samen met Elsje een testament.',
        'Op 7 april 1793 werd op het Sint-Anthonieskerkhof een Willem Ranning begraven. Het is niet zeker dat hij dit was.'
      ],
      documenten: ['ondertrouw1736'],
      bronnen: ['ot238', 'ad1737', 'ad1738', 'ad1740', 'ad1742t', 'ad1744', 'na1745', 'ot1765', 'ot1767', 'ot118', 'na1779', 'ab1793r']
    },
    239: {
      voornamen: 'Elsje Tjerks', achternaam: 'Haring', ook: 'Elsje Tjerks',
      ged: ['1710-11-18', 'Lutherse Kerk, Amsterdam'], ovl: ['na 17 oktober 1779'],
      woonde: ['Uilenburg, Amsterdam (1736)', 'Grote Kattenburgerstraat, Amsterdam (1779)'],
      bijzonderheden: [
        'Tjerks betekent: dochter van Tjerk. De naam Haring komt voor het eerst voor in 1731, toen zij en haar broer Claas getuigen waren bij een doop.',
        'Verklaarde in 1745 bij een notaris wie de erfgenamen waren van haar zwager Frederik. Hij was met de VOC naar Oost-Indië gevaren en zou op die reis zijn overleden.',
        'Kon schrijven. Ze tekende in 1736 met ‘elsie terks’ en in 1779 met ‘elsie haring’.'
      ],
      documenten: ['doop1710', 'ondertrouw1736'],
      bronnen: ['ad1710', 'ad1731', 'ot238', 'ad1737', 'ad1738', 'ad1740', 'ad1742t', 'ad1744', 'na1745', 'na1779']
    },
    254: {
      voornamen: 'Markus Jacobsz', achternaam: 'Pos',
      ged: ['1728-09-26', 'Oud-Loosdrecht'],
      ovl: ['na 13 november 1774'],
      woonde: ['Oud-Loosdrecht'],
      bijzonderheden: [
        'Jacobsz betekent: zoon van Jacob. Het doopboek noemt zijn ouders Jacob Harmensze Pos en Weijntje Jans. Getuige was Marritje Jans, waarschijnlijk een zus van zijn moeder.',
        'Noemde zijn oudste dochter Wijntje, net als zijn moeder, en zijn zoon Jacob, net als zijn vader. Bij de doop van Jacob in 1774 was de tweede vrouw van zijn vader getuige.'
      ],
      bronnen: ['old1726', 'olt1710', 'old1750', 'old1764']
    },
    255: {
      voornamen: 'Annetje Jans', achternaam: 'Dorland',
      ovl: ['na 13 november 1774'],
      woonde: ['Oud-Loosdrecht'],
      bijzonderheden: [
        'Jans betekent: dochter van Jan. Zij kwam uit Oud-Loosdrecht. Haar doop is niet gevonden.',
        'Haar ouders zijn waarschijnlijk Jan Dirksz Dorland en Aaltje Adriaans Meijers. Zij noemde twee dochters Aaltje en Jantje. Bij de dopen van haar kinderen waren Jans tweede vrouw en waarschijnlijk zijn zus getuige.'
      ],
      bronnen: ['olt1710', 'old1750', 'old1764']
    },

    /* Generatie IX: oudbetovergrootouders */
    372: {
      voornamen: 'Franciscus', achternaam: 'Gerit Sebers', ook: 'Frans Gerit Sebers, Franciscus Geerits',
      uitleg: 'Hij is waarschijnlijk de vader van Willem van Doornik. Het bewijs is indirect: geen akte noemt hem zelf Van Doornik.',
      ovl: ['1728-08-25', 'Berghem', 'datum van de begrafenis'],
      woonde: ['Berghem'],
      bijzonderheden: [
        'Gerit is waarschijnlijk zijn vadersnaam: Franciscus, zoon van Gerit Sebers.',
        'Het doopboek van Berghem noemt zijn kinderen Geerits of Sebers. In latere akten heten zij Fransen: zoon of dochter van Frans. Vanaf ongeveer 1740 gebruikten sommigen de naam Van Doornick.',
        'Petronella Fransen was tussen 1724 en 1741 vaak getuige bij dopen in deze familie. Waarschijnlijk was zij ook een dochter, maar haar doop is niet gevonden.',
        'Op 3 maart 1704 werd in Berghem een kind van hem begraven. Het begraafboek noemt geen naam.',
        'De index van Open Archieven geeft 1727 als jaar van zijn begrafenis. In het begraafboek zelf staat hij onder 1728.'
      ],
      documenten: ['begraven1728'],
      bronnen: ['d1698', 'd1699', 'd1701', 'd1705', 'd1715', 'b1728', 'd1741', 'd1747']
    },
    373: {
      voornamen: 'Petronella', achternaam: 'Reijnders',
      uitleg: 'Zij is waarschijnlijk de moeder van Willem van Doornik. Het bewijs is indirect.',
      woonde: ['Gemert (herkomst)', 'Berghem'],
      bijzonderheden: [
        'Alleen de doopinschrijving van Reijnerus uit 1701 noemt haar vadersnaam Reijnders. Bij Godefridus in 1699 en bij Ida in 1715 staat dat zij uit Gemert kwam.',
        'Haar huwelijk, doop en overlijden zijn niet gevonden.'
      ],
      bronnen: ['d1698', 'd1699', 'd1701', 'd1705', 'd1715']
    },
    374: {
      voornamen: 'Willem', achternaam: 'Gerits', ook: 'Wilhelmus Gerits of Gerarts, waarschijnlijk ook Willem van Oss',
      uitleg: 'Hij is waarschijnlijk de vader van Arnoldina van Osch. Het bewijs is indirect: geen akte zegt dat Willem Gerits en Willem van Oss dezelfde man zijn.',
      woonde: ['Haren bij Megen'],
      bijzonderheden: [
        'Zes van zijn zeven kinderen hebben dezelfde voornaam als latere kinderen van een Willem van Oss in Haren: Joanna, Arnolda, Arnoldus, Elisabetha, Gerardus en Marcellus. Adriana Gerits, zijn andere dochter, was in 1734 getuige bij de doop van een zoon van Marcellus van Oss.',
        'Een Willem van Oss was in 1728 getuige bij de ondertrouw van Arnolda en in 1729 bij het huwelijk van Arnoldus.',
        'Op 3 augustus 1754 werd in Haren een Wilhelmus van Oss begraven. Het is niet zeker dat hij dit was.'
      ],
      documenten: ['trouw1697'],
      bronnen: ['h1697', 'd1700', 'd1701h', 'h1701', 'h1728o', 'd1734', 'b1754']
    },
    375: {
      voornamen: 'Elisabeth', achternaam: 'Aerts', ook: 'Elisabeth Arts',
      uitleg: 'Zij is waarschijnlijk de moeder van Arnoldina van Osch. Het bewijs is indirect.',
      ovl: ['tussen 16 februari en 21 mei 1701', null, 'haar jongste zoon werd op 16 februari gedoopt en haar man ging op 21 mei opnieuw in ondertrouw'],
      woonde: ['Haren bij Megen'],
      documenten: ['trouw1697'],
      bronnen: ['h1697', 'd1700', 'd1701h', 'h1701']
    },
    396: {
      voornamen: 'Pieter', achternaam: 'Sirag', ook: 'Pieter Sirach',
      ged: ['1702-08-30', 'Pieterskerk, Leiden'],
      ovl: ['na 9 november 1748'],
      beroep: 'lakenwerker',
      woonde: ['Middelstegracht, Leiden (1725)', 'Oude Voldersgracht, Leiden (1731)'],
      bijzonderheden: [
        'Het doopboek noemt zijn ouders Gabriel Andriesz en Anna Tregele. Gabriel Sirag was later getuige bij zijn beide ondertrouwen.',
        'Was in 1748 getuige bij de ondertrouw van zijn zoon Isaak.'
      ],
      bronnen: ['ld1702p', 'lo1725', 'ld1726', 'lo1731', 'lo1748', 'sierag']
    },
    397: {
      voornamen: 'Eva', achternaam: 'de Jong', ook: 'Eva de Jongh',
      ged: ['1705-07-14', 'Hooglandse Kerk, Leiden'],
      ovl: ['vóór 13 oktober 1731'],
      woonde: ['Middelstegracht, Leiden (1725)'],
      bijzonderheden: ['Bij haar ondertrouw in 1725 was Geertruit Lamars getuige. Dat was haar stiefmoeder, met wie haar vader in 1716 in ondertrouw was gegaan.'],
      bronnen: ['ld1705', 'lo1725', 'ld1726', 'lo1731']
    },
    472: {
      voornamen: 'Jacob', achternaam: 'Faber',
      ovl: ['na 17 april 1733'],
      woonde: ['Bolsward (rond 1707)'],
      bijzonderheden: [
        'Was in 1733 getuige bij de ondertrouw van zijn zoon Pieter.',
        'Waarschijnlijk was hij ook de Jacob Faber die in 1738 getuige was bij de doop van Pieters dochter Antje. De naam van zijn vrouw is niet gevonden.'
      ],
      bronnen: ['ot236', 'ad1738f']
    },
    474: {
      voornamen: 'David', achternaam: 'Verkuijlen', ook: 'Davit Verkuijle',
      uitleg: 'Hij is waarschijnlijk de vader van Sara Verkuijlen. Het bewijs is indirect. Jan Wielinga van de Looiersgracht trouwde in 1726 met Davids dochter Maria. Hij stond Sara in 1733 bij, en zij woonde toen ook op de Looiersgracht.',
      ged: ['1671-02-04', 'Zuiderkerk, Amsterdam'], ovl: ['tussen 18 oktober 1726 en 17 april 1733'],
      beroep: 'schilder (1694)',
      woonde: ['Amsterdam, ‘in het Klooster’ (1694)'],
      bijzonderheden: [
        'Zijn ouders waren al overleden toen hij in 1694 in ondertrouw ging. Hij was nog minderjarig en had geen voogden. Daarom vroeg hij de burgemeesters om toestemming. Hij tekende zelf.',
        'Was in 1698 een van de erfgenamen van Geurt Wouters, een voorvader van zijn moeder. Het ging om een graf.',
        'Was in 1726 getuige bij de ondertrouw van zijn dochter Maria.'
      ],
      documenten: ['doop1671', 'ondertrouw1694'],
      bronnen: ['ad1671', 'ot474', 'na1698', 'ad1702', 'ot1726']
    },
    475: {
      voornamen: 'Sara', achternaam: 'van Hoboken',
      uitleg: 'Zij is waarschijnlijk de moeder van Sara Verkuijlen. Het bewijs is indirect, net als bij David Verkuijlen.',
      geb: ['ca. 1669', 'Utrecht'], ovl: ['vóór 17 april 1733'],
      woonde: ['Bierkaai, Amsterdam (1694)'],
      bijzonderheden: [
        'Was 25 jaar bij haar ondertrouw in 1694. Haar ouders waren toen al overleden. Ze tekende met een kruisje.'
      ],
      documenten: ['ondertrouw1694'],
      bronnen: ['ot474', 'ad1702']
    },
    476: {
      voornamen: 'Jurgen', achternaam: 'Ranning', ook: 'Jurriaan Rannick',
      ovl: ['vóór 26 januari 1745', null, 'waarschijnlijk al vóór 13 mei 1735'],
      bijzonderheden: [
        'Bij de ondertrouw van zijn zonen Hendrik en Willem, in 1735 en 1736, was alleen hun moeder aanwezig.',
        'Zijn zoon Frederik voer in 1742 met de VOC naar Oost-Indië. Een verklaring uit 1745 noemt Jurgen en zijn hele gezin.'
      ],
      bronnen: ['na1745', 'ot1735', 'ad1735']
    },
    477: {
      voornamen: 'Margaretha', achternaam: 'Minke', ook: 'Grietje Hendriks',
      ovl: ['na 26 januari 1745'],
      woonde: ['Amsterdam (1735-1745)'],
      bijzonderheden: [
        'Hendriks betekent: dochter van Hendrik. Zo heet zij bij de ondertrouw van haar zoon Willem in 1736. Een jaar eerder, bij zoon Hendrik, heet zij Margreta Minke.',
        'Was in 1735, 1737 en 1744 getuige bij de doop van kleinkinderen.',
        'Was in 1745 weduwe. Haar zoon Frederik zou toen op reis naar Oost-Indië zijn overleden.'
      ],
      bronnen: ['na1745', 'ot1735', 'ad1735', 'ot238', 'ad1737', 'ad1744']
    },
    478: {
      voornamen: 'Tjerk', achternaam: 'Ulders', ook: 'Tjerk Ulderich, mogelijk Tjerk Haring',
      geb: ['ca. 1686', 'Norden, Oost-Friesland (Duitsland)'], ovl: ['na 24 april 1714'],
      beroep: 'zeeman',
      woonde: ['Uilenburg, Amsterdam (1709)'],
      bijzonderheden: [
        'Was 22 jaar bij zijn ondertrouw in 1709. Zijn ouders waren toen al overleden. De akte noemt hem ‘varentman’: zeeman. Hij tekende met een kruisje.',
        'Ulders betekent: zoon van Ulder of Ulderich. Zijn kinderen werden luthers gedoopt en gebruikten later de naam Haring.',
        'In 1750 waren Tjerk Haring en Marretje Claas getuigen bij de doop van een kind van zoon Claas. Waarschijnlijk waren zij dat.'
      ],
      documenten: ['ondertrouw1709'],
      bronnen: ['ot478', 'ad1710', 'ad1714', 'ad1750']
    },
    479: {
      voornamen: 'Marretje', achternaam: 'Claas', ook: 'Marike Claas',
      geb: ['ca. 1672', 'Tonderen (Tønder, nu Denemarken)'], ovl: ['na 19 oktober 1736'],
      woonde: ['Binnen-Amstel, Amsterdam (1702)', 'Uilenburg, Amsterdam (1709)'],
      bijzonderheden: [
        'Claas betekent: dochter van Claas. Was 29 jaar bij haar eerste ondertrouw in 1702. Haar ouders waren toen al overleden.',
        'Was weduwe van de zeeman Mangenus Andriesse, ook uit Tonderen, toen zij met Tjerk trouwde. Zij was ongeveer veertien jaar ouder dan Tjerk.',
        'Tekende in 1702 en in 1709 met een kruisje.',
        'Was in 1736 getuige bij de ondertrouw van haar dochter Elsje, en waarschijnlijk in 1750 nog bij een doop.'
      ],
      documenten: ['ondertrouw1702', 'ondertrouw1709'],
      bronnen: ['ot479', 'ad1702c', 'ad1704', 'ot478', 'ad1710', 'ad1714', 'ot238', 'ad1750']
    },
    508: {
      voornamen: 'Jacob Harmensz', achternaam: 'Pos', ook: 'Jacob Hemensse Pos',
      ovl: ['na 27 december 1752'],
      woonde: ['Oud-Loosdrecht'],
      bijzonderheden: [
        'Harmensz betekent: zoon van Harmen. Zijn oudste zoon heette ook Harmen. Zijn eigen doop en zijn ouders zijn nog niet gezocht.',
        'Hertrouwde op 27 december 1752. Het trouwboek noemt hem weduwnaar van Wijntje Jans Groen.'
      ],
      bronnen: ['olts1710', 'old1723', 'old1726', 'old1730', 'old1737', 'olt1710']
    },
    509: {
      voornamen: 'Wijntje Jans', achternaam: 'Groen', ook: 'Weijntje Jans',
      ovl: ['tussen 9 november 1738 en 27 december 1752'],
      woonde: ['Oud-Loosdrecht'],
      bijzonderheden: [
        'Jans betekent: dochter van Jan. De doopboeken noemen haar alleen Wijntje Jans. Haar familienaam Groen staat in het trouwboek, bij het tweede huwelijk van haar man.',
        'Haar kleindochter Wijntje Pos is naar haar genoemd. Bij die doop in 1760 was Annetje Jans Groen getuige, waarschijnlijk een zus.'
      ],
      bronnen: ['olts1710', 'old1723', 'old1726', 'old1730', 'old1737', 'olt1710', 'old1750']
    },
    510: {
      voornamen: 'Jan Dirksz', achternaam: 'Dorland',
      uitleg: 'Hij is waarschijnlijk de vader van Annetje Jans Dorland. Het bewijs is indirect: haar doop is niet gevonden.',
      ged: ['1712-12-11', 'Oud-Loosdrecht'],
      ovl: ['na 11 maart 1764'],
      woonde: ['Oud-Loosdrecht'],
      bijzonderheden: ['Dirksz betekent: zoon van Dirk. Zijn moeder stierf jong: in januari 1714 was zijn vader al weduwnaar en ging hij hertrouwen.'],
      bronnen: ['old1709', 'olt1710', 'old1750']
    },
    511: {
      voornamen: 'Aaltje Adriaans', achternaam: 'Meijers', ook: 'Aaltje Aris Meijers',
      uitleg: 'Zij is waarschijnlijk de moeder van Annetje Jans Dorland. Het bewijs is indirect: Annetjes doop is niet gevonden.',
      ged: ['1715-07-07', 'Oud-Loosdrecht'],
      ovl: ['tussen 2 december 1753 en 5 februari 1758'],
      woonde: ['Oud-Loosdrecht'],
      bijzonderheden: ['Getuige bij haar doop was Willemtje Pieters de Noij, waarschijnlijk een zus van haar moeder.'],
      bronnen: ['old1713', 'olt1710', 'old1750']
    },

    /* Generatie X: stamouders */
    794: {
      voornamen: 'Isack', achternaam: 'de Jongh', ook: 'Isaac de Jong',
      geb: [null, 'Leiden'],
      ovl: ['tussen 27 januari 1726 en 11 januari 1738'],
      beroep: 'lakenwerker',
      woonde: ['Oostwestgracht, Leiden (1701)', 'Knottersteeg, Leiden (1716)'],
      bijzonderheden: [
        'Zijn vader Abraham de Jongh was in 1701 getuige bij de ondertrouw.',
        'Bij zijn ondertrouw in 1716 had hij één kind.',
        'Was in 1726 getuige bij de doop van zijn kleinzoon Isaak Sirag.'
      ],
      bronnen: ['lo1701', 'ld1702s', 'ld1705', 'ld1708', 'ld1711', 'lo1716', 'ld1726', 'lo1738']
    },
    795: {
      voornamen: 'Maria', achternaam: 'Besijn',
      ged: ['1673-01-15', 'Hooglandse Kerk, Leiden'],
      ovl: ['tussen 8 november 1711 en 13 november 1716'],
      woonde: ['Raamsteeg, Leiden (1701)'],
      bijzonderheden: [
        'Haar grootmoeder Katalijntje Goodschalk was getuige bij haar doop.',
        'Haar moeder Eva Jacobs was in 1701 getuige bij haar ondertrouw.'
      ],
      bronnen: ['ld1673', 'lo1701', 'ld1702s', 'ld1705', 'ld1708', 'ld1711', 'lo1716']
    },
    948: {
      voornamen: 'Jan Melisz', achternaam: 'Verkuijlen', ook: 'Jan Melisz',
      uitleg: 'Hij is waarschijnlijk een voorouder. Dat hangt af van één stap: dat zijn zoon David de vader van Sara Verkuijlen was.',
      geb: [null, 'Amsterdam'], ovl: ['tussen 26 januari 1682 en 8 oktober 1694'],
      beroep: 'goudsmid (1642); pottenbakker (?) (1660)',
      woonde: ['Halsteeg, Amsterdam (1642)', 'Prinsengracht, Amsterdam (1660)', 'Kleine Kattenburgerstraat, Amsterdam (1682)'],
      bijzonderheden: [
        'Melisz betekent: zoon van Melis. Zijn moeder was in 1642 getuige bij zijn eerste ondertrouw. De akte noemt hem goudsmid.',
        'Kreeg zeven kinderen met zijn eerste vrouw Sara van Mansdale en ten minste drie met Elisabeth.',
        'Kocht in 1656 een huis aan de Prinsengracht. Albert van IJsselmuijden, later zijn schoonvader, komt in dezelfde akte voor.',
        'Verkocht in 1677 een pakhuis op de hoek van de Prinsengracht en het Molenpad.'
      ],
      documenten: ['ondertrouw1642', 'ondertrouw1660'],
      bronnen: ['ot1642', 'na1656', 'ot948', 'ad1671', 'kw1677', 'ad1682', 'ab1682', 'na1698']
    },
    949: {
      voornamen: 'Elisabeth', achternaam: 'van IJsselmuijden', ook: 'Lijsbeth van IJsselmuijden',
      uitleg: 'Zij is waarschijnlijk een voorouder. Dat hangt af van één stap: dat haar zoon David de vader van Sara Verkuijlen was.',
      ged: ['1634-02-09', 'Oude Kerk, Amsterdam'],
      ovl: ['1682-02-05', 'Amsterdam', 'datum van de begrafenis in de Oosterkerk'],
      woonde: ['Keizersgracht, Amsterdam (1660)', 'Prinsengracht, Amsterdam', 'Kleine Kattenburgerstraat, Amsterdam (1682)'],
      bijzonderheden: [
        'Haar vader was in 1660 getuige bij haar ondertrouw. Ze tekende zelf.',
        'Werd begraven tien dagen na de doop van haar jongste dochter Elisabet. Ze was 47 of net 48 jaar. De begrafenis kostte 20 gulden en 15 stuivers.'
      ],
      documenten: ['doop1634', 'ondertrouw1660', 'begraven1682'],
      bronnen: ['ad1634', 'ot948', 'ad1671', 'ad1682', 'ab1682', 'na1698']
    },
    1020: {
      voornamen: 'Dirk Vreke', achternaam: 'Dorland',
      uitleg: 'Hij is waarschijnlijk een voorouder. Dat hangt af van één stap: dat Jan Dirksz Dorland de vader van Annetje Jans Dorland was.',
      ovl: ['na januari 1714'],
      woonde: ['Oud-Loosdrecht'],
      bijzonderheden: ['Vreke betekent: zoon van Vreek. Dat is een korte vorm van Frederik.'],
      bronnen: ['olt1710', 'old1709']
    },
    1021: {
      voornamen: 'Annetje Jans', achternaam: 'Hage',
      uitleg: 'Zij is waarschijnlijk een voorouder. Dat hangt af van één stap: dat Jan Dirksz Dorland de vader van Annetje Jans Dorland was.',
      ovl: ['tussen 11 december 1712 en januari 1714'],
      woonde: ['Oud-Loosdrecht'],
      bijzonderheden: ['Annetje Dorland is waarschijnlijk naar haar genoemd.'],
      bronnen: ['olt1710', 'old1709']
    },
    1022: {
      voornamen: 'Arie Meijertsz', achternaam: 'Meijers', ook: 'Adriaan Meijers',
      uitleg: 'Hij is waarschijnlijk een voorouder. Dat hangt af van één stap: dat Aaltje Meijers de moeder van Annetje Jans Dorland was.',
      ovl: ['na 3 februari 1737'],
      woonde: ['Oud-Loosdrecht'],
      bronnen: ['olt1692', 'old1709', 'old1713', 'olt1710']
    },
    1023: {
      voornamen: 'Rijkje Pieters', achternaam: 'de Noij',
      uitleg: 'Zij is waarschijnlijk een voorouder. Dat hangt af van één stap: dat Aaltje Meijers de moeder van Annetje Jans Dorland was.',
      ged: ['1682-02-11', 'Nieuw-Loosdrecht', 'waarschijnlijk'],
      ovl: ['vóór 3 februari 1737'],
      woonde: ['Nieuw-Loosdrecht (voor haar huwelijk)', 'Oud-Loosdrecht'],
      bijzonderheden: [
        'Haar doop is waarschijnlijk die van Rijck, kind van Pieter Dircksz de Nooij. Het doopboek zegt niet of het een jongen of een meisje was.',
        'Toen haar man in 1737 hertrouwde, schreef men haar voornaam anders. Die is slecht te lezen, misschien Lijsje.'
      ],
      bronnen: ['olt1692', 'nld1676', 'old1713', 'olt1710']
    },

    /* Generatie XI: stamgrootouders */
    1590: {
      voornamen: 'Samuel', achternaam: 'Besijn', ook: 'Samuel Vosijn',
      ged: ['1646-03-27', 'Hooglandse Kerk, Leiden', 'waarschijnlijk'],
      ovl: ['tussen 10 november 1682 en 25 mei 1686'],
      bijzonderheden: [
        'Het doopboek schrijft Samuel Vosijn. Vosijn en Besijn zijn dezelfde naam: ook zijn broer Adriaen en zijn vader Jan komen met beide namen voor.',
        'Erfde in 1682 met zijn broers en zussen van hun tante Barbara Gootschalk. Die akte noemt zijn ouders. Samuel tekende zelf.'
      ],
      bronnen: ['ld1646', 'lo1656', 'ld1671', 'ld1673', 'ld1676', 'ld1678', 'ld1680', 'ln1682', 'lo1686']
    },
    1591: {
      voornamen: 'Eva Jacobs', achternaam: 'Terie', ook: 'Eva Terio of Ferje',
      ovl: ['na 2 juni 1702'],
      woonde: ['Koepoortsgracht, Leiden (1686)', 'Raamsteeg, Leiden (1701)'],
      bijzonderheden: [
        'Jacobs betekent: dochter van Jacob. Alleen de doopboeken noemen haar achternaam, steeds anders gespeld. Waar zij vandaan kwam, is niet bekend.',
        'Was in 1702 nog getuige bij de doop van haar kleinzoon Samuel de Jong.'
      ],
      bronnen: ['ld1671', 'ld1673', 'ld1676', 'ld1678', 'ld1680', 'lo1686', 'lo1701', 'ld1702s']
    },
    1897: {
      voornamen: 'Risgie (?)', achternaam: 'Jans',
      uitleg: 'Zij is waarschijnlijk een voorouder. Dat hangt af van één stap: dat haar kleinzoon David de vader van Sara Verkuijlen was.',
      ovl: ['na 28 februari 1642'],
      woonde: ['Amsterdam'],
      bijzonderheden: [
        'Jans betekent: dochter van Jan. Haar voornaam is slecht te lezen.',
        'Was in 1642 getuige bij de ondertrouw van haar zoon Jan. Haar man heette Melis. Meer is over hem niet bekend.'
      ],
      bronnen: ['ot1642']
    },
    1898: {
      voornamen: 'Albert Albertsz', achternaam: 'van IJsselmuijden',
      uitleg: 'Hij is waarschijnlijk een voorouder. Dat hangt af van één stap: dat zijn kleinzoon David de vader van Sara Verkuijlen was.',
      ovl: ['na 7 september 1669'],
      woonde: ['Keizersgracht, Amsterdam (1660-1669)'],
      bijzonderheden: [
        'Albertsz betekent: zoon van Albert.',
        'Kocht in 1642 samen met Joris Hendricksz van Stamhorst een huis aan de Blauwburgwal.',
        'Was in 1669 als oom getuige bij de ondertrouw van Lijsbet, een dochter van zijn broer Geurt.',
        'Op 30 september 1670 werd in de Nieuwezijds Kapel een Albert van IJsselmuijden begraven. Het is niet zeker dat hij dit was.'
      ],
      bronnen: ['ad1634', 'kw1642', 'ad1647', 'ad1649', 'ot948', 'ot1669', 'ab1670', 'na1698']
    },
    1899: {
      voornamen: 'Aeltje Joris', achternaam: 'van Stamhorst',
      uitleg: 'Zij is waarschijnlijk een voorouder. Dat hangt af van één stap: dat haar kleinzoon David de vader van Sara Verkuijlen was.',
      ovl: ['na 10 oktober 1649'],
      woonde: ['Amsterdam'],
      bijzonderheden: ['Joris betekent hier: dochter van Joris. Haar ondertrouw is niet gevonden.'],
      bronnen: ['ad1634', 'ad1647', 'ad1649']
    },
    2046: {
      voornamen: 'Pieter Dircksz', achternaam: 'de Nooij',
      uitleg: 'Hij is waarschijnlijk de vader van Rijkje Pieters de Noij. Het bewijs is indirect: haar vadersnaam, haar herkomst en de doop van Rijck in 1682.',
      woonde: ['Nieuw-Loosdrecht'],
      bronnen: ['nld1676', 'nld1682']
    },
    2047: {
      voornamen: 'Aeltie', achternaam: 'Adriaens',
      uitleg: 'Zij is waarschijnlijk de moeder van Rijkje Pieters de Noij. Het bewijs is indirect.',
      woonde: ['Nieuw-Loosdrecht'],
      bijzonderheden: ['Adriaens betekent: dochter van Adriaen. Een achternaam is niet bekend.'],
      bronnen: ['nld1676', 'nld1682']
    },

    /* Generatie XII: stamovergrootouders */
    3180: {
      voornamen: 'Jan', achternaam: 'Vosijn', ook: 'Jan Besijn',
      ovl: ['vóór 10 november 1682'],
      beroep: 'saaiwerker',
      woonde: ['Kijfhoekstraat, Leiden (1630)', 'St. Jacobsgracht, Leiden (1656)'],
      bijzonderheden: [
        'Een saaiwerker maakte saai, een lichte wollen stof.',
        'Bij de ondertrouw van zijn zoon Adriaen Besijn in 1656 staat ‘Jan Vosijn sijn Vader’. Zo is te zien dat Vosijn en Besijn dezelfde naam zijn.'
      ],
      bronnen: ['lo1630', 'ld1646', 'lo1656', 'ln1682', 'lvosijn']
    },
    3181: {
      voornamen: 'Cathalijna', achternaam: 'Gootschalk', ook: 'Katalijntje Goodschalk',
      ovl: ['tussen 15 januari 1673 en 10 november 1682'],
      woonde: ['Kijfhoekstraat, Leiden (1630)'],
      bijzonderheden: [
        'Was in 1673 getuige bij de doop van haar kleindochter Maria Besijn.',
        'Haar zus Barbara liet haar erfenis na aan de kinderen van Cathalijna en Jan.'
      ],
      bronnen: ['lo1630', 'ld1646', 'ld1673', 'ln1682']
    },
    3796: {
      voornamen: 'Albert Jansz', achternaam: 'van IJsselmuijden',
      uitleg: 'Hij is waarschijnlijk een voorouder. Dat hangt af van één stap: dat zijn achterkleinzoon David de vader van Sara Verkuijlen was.',
      bijzonderheden: [
        'Jansz betekent: zoon van Jan. Hij is alleen bekend uit een verklaring over een erfenis uit 1698. Hij was toen al lang overleden.',
        'Had met Lijsbeth vier zonen: Albert, Jan, Claas en Geurt. Er was ook een dochter.'
      ],
      bronnen: ['na1698']
    },
    3797: {
      voornamen: 'Lijsbeth', achternaam: 'Geurts',
      uitleg: 'Zij is waarschijnlijk een voorouder. Dat hangt af van één stap: dat haar achterkleinzoon David de vader van Sara Verkuijlen was.',
      bijzonderheden: ['Geurts betekent: dochter van Geurt. Haar kleindochter Elisabeth van IJsselmuijden is waarschijnlijk naar haar genoemd.'],
      bronnen: ['na1698']
    },
    3798: {
      voornamen: 'Joris Hendricksz', achternaam: 'van Stamhorst',
      uitleg: 'Hij is waarschijnlijk de vader van Aeltje Joris van Stamhorst. Het bewijs is indirect: haar vadersnaam, de doop van haar dochter Elisabeth in 1634, waar een Joris Hendricksz getuige was, en het huis dat hij in 1642 samen met haar man kocht.',
      ovl: ['tussen 12 mei 1645 en 3 januari 1648'],
      woonde: ['Amsterdam'],
      bijzonderheden: [
        'Hendricksz betekent: zoon van Hendrick.',
        'Kocht in 1642 met Albert van IJsselmuijden een huis aan de Blauwburgwal. Zijn erfgenamen verkochten in 1648 een half huis op dezelfde gracht.'
      ],
      bronnen: ['kw1642', 'kw1645', 'kw1648', 'ad1634']
    },

    /* Generatie XIII: stambetovergrootouders */
    6360: {
      voornamen: 'Adriaen', achternaam: 'Vosijn', ook: 'Ariaen Voisijn',
      geb: ['ca. 1579', 'Hondschoote'],
      ovl: ['na 14 september 1639'],
      beroep: 'saaiwerker, later saaidrapier',
      woonde: ['Kijfhoekstraat, Leiden (1630)'],
      bijzonderheden: [
        'De ondertrouw van 1630 noemt hem als vader van Jan. Waarschijnlijk is hij de Adriaen Vosijn uit Hondschoote die in 1603 in Leiden trouwde: naam, vak en straat zijn gelijk.',
        'Een saaidrapier liet saai maken, een lichte wollen stof, en verkocht die.',
        'Werd op 10 oktober 1622 poorter (burger) van Leiden. Hij tekende met een A.'
      ],
      verhaal: {
        titel: 'Uit Vlaanderen naar Leiden',
        alineas: [
          'In de familie gaat het verhaal dat er Hugenoten onder de voorouders waren. Dat past het best bij Adriaen. Zijn geboorteplaats Hondschoote ligt nu in Frankrijk, maar hoorde toen bij Vlaanderen.',
          'Hondschoote was bekend om zijn saai. Veel wevers vertrokken door oorlog en geloofsvervolging, en een deel ging naar Leiden. Adriaen was daar in 1603. Dat is ruim tachtig jaar voordat de meeste Hugenoten naar Nederland kwamen.',
          'Strikt genomen was hij dus geen Hugenoot, maar een Vlaming. Of hij om zijn geloof vertrok, staat in geen akte. Zijn beide huwelijken staan wel in de ondertrouwboeken van de gereformeerde kerk.'
        ]
      },
      bronnen: ['lo1603', 'lo1605', 'lp1622', 'lo1630', 'ln1639']
    },
    6361: {
      voornamen: 'Neeltgen', achternaam: 'Victoors',
      uitleg: 'Zij is waarschijnlijk de moeder van Jan Vosijn. Dat is niet bewezen: Jan kan ook uit het eerste huwelijk van Adriaen zijn.',
      geb: [null, 'Beveren, Vlaanderen'],
      woonde: ['Leiden'],
      bijzonderheden: ['Haar moeder Janneken Victoors was in 1605 getuige bij de ondertrouw.'],
      bronnen: ['lo1605']
    },
    6363: {
      voornamen: 'Janneken', achternaam: 'Godtschalck',
      ovl: ['na 26 april 1630'],
      woonde: ['Kijfhoekstraat, Leiden (1630)'],
      bijzonderheden: ['Was in 1630 getuige bij de ondertrouw van haar dochter Cathalijna. Het is niet bekend of Godtschalck haar eigen naam was of die van haar man.'],
      bronnen: ['lo1630']
    },
    7594: {
      voornamen: 'Geurt', achternaam: 'Wouters',
      uitleg: 'Hij is waarschijnlijk een voorouder. Dat hangt af van één stap: dat David Verkuijlen, een nazaat van hem, de vader van Sara Verkuijlen was.',
      beroep: 'slotenmaker',
      bijzonderheden: ['Wouters betekent: zoon van Wouter. Zijn achterkleindochter Elisabeth werd in 1634 gedoopt. Hij leefde dus waarschijnlijk in de tweede helft van de zestiende eeuw.'],
      verhaal: {
        titel: 'Het graf van Geurt',
        alineas: [
          'Geurt is alleen bekend doordat hij een graf had: nummer 339 in wat waarschijnlijk de ‘grote Capel’ heette. De index op de akte noemt Leiden.',
          'In 1698 wilden zijn nazaten laten vastleggen dat het graf van hen was. Twee vrouwen uit de familie vertelden een notaris in Amsterdam wie van wie afstamde, van Geurt tot en met de kinderen van Jan Melisz Verkuijlen.',
          'De akte volgt ook andere takken. Een neef overleed in Oost-Indië. Een andere was volgens de akte ‘geworden een renegaat in Turkijen’. Dat betekende dat hij zijn geloof had opgegeven.'
        ]
      },
      bronnen: ['na1698']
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
      { naam: 'Maria Sophia Jubels', geb: ['1905-04', 'Amsterdam', 'de dag op de gezinskaart is onduidelijk'], ovl: ['1906-07-21', 'Amsterdam'] },
      { naam: 'Sophia Wilhelmina Jubels', geb: ['1907-08-30', 'Amsterdam'], beroep: 'winkelierster',
        tr: [['Gerardus Adrianus van Delden', '1932-09-15', 'Amsterdam']] },
      { naam: 'Maria Suzanna Jubels', geb: ['1909-02-01', 'Amsterdam'], tr: [['August Egidius Tap', '1933-05-10', 'Amsterdam']] },
      { nr: 3 },
      { naam: 'Johannes Jacobus Jubels', geb: ['1913-03-01', 'Amsterdam'], beroep: 'brood- en banketbakker',
        tr: [['Johanna Tjaltje Haagsma', '1936-09-16', 'Amsterdam']] },
      { naam: 'Anna Jubels', geb: ['1920-12-01', 'Amsterdam'], tr: [['Johan Borst', '1943-03-18', 'Amsterdam']] }
    ] },
    { man: { naam: 'Christiaan Wipper', geb: ['1884-08-21'], ovl: ['1965-03-28', 'Amsterdam'] },
      vrouw: 7, tr: ['1958-12-03', 'Amsterdam'], kinderen: [] },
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
    { vrouw: 11, kinderen: [
      { naam: 'Bernardus van den Boogaard', geb: ['1865-03-06', 'Deventer'], ovl: ['1865-06-10', 'Deventer'],
        toelichting: 'Geboren een half jaar voor haar huwelijk met Bernardus Joosten. De akte noemt geen vader.' }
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
    { man: 12, vrouw: 13, tr: ['1879-07-30', 'Amsterdam'], kinderen: [
      { naam: 'Willem Jubels', geb: ['1880-06-08', 'Amsterdam'], beroep: 'diamantslijper',
        tr: [['Wilhelmina Adriana Pronk', '1904-12-07', 'Amsterdam']] },
      { nr: 6 },
      { naam: 'Dirk Cornelis Jubels', geb: ['1884-08-25', 'Amsterdam'], ovl: ['1885-01', 'Amsterdam', '17 of 18 januari'] },
      { naam: 'Dirk Jacobus Jubels', geb: ['1885-10-19', 'Amsterdam'], ovl: ['1885-12', 'Amsterdam'] },
      { naam: 'Dirk Cornelis Jubels', geb: ['1886-10-14', 'Amsterdam'], ovl: ['1889-10-25', 'Amsterdam'] },
      { naam: 'Alida Jubels', geb: ['1887-10-13', 'Amsterdam'], ovl: ['1887-12-09', 'Amsterdam'] },
      { naam: 'Maria Susanna Jubels', geb: ['1888-12-09', 'Amsterdam'], ovl: ['1889-05-19', 'Amsterdam'] },
      { naam: 'Maria Jubels', geb: ['1890-05-08', 'Amsterdam'], ovl: ['1907-07-09'] },
      { naam: 'Adriana Maria Jubels', geb: ['1892-03-22', 'Amsterdam'], ovl: ['1892-04-11'] },
      { naam: 'Anna Susanna Jubels', geb: ['1894-10-12', 'Amsterdam'], ovl: ['1922-01-26'] },
      { naam: 'Hermanus Hendrikus Jubels', geb: ['1897-09-27', 'Amsterdam'], ovl: ['1898'] }
    ] },
    { man: 14, vrouw: 15, tr: ['1873-09-10', 'Amsterdam'], kinderen: [
      { naam: 'Leendert Jurgens', geb: ['1874-03-07', 'Amsterdam'], ovl: ['1966-01-17'], toelichting: 'Bleef ongetrouwd.' },
      { naam: 'Sophia Wilhelmina Jurgens', geb: ['1876-04-15', 'Amsterdam'], ovl: ['1964-03-27'],
        tr: [['Lodewijk Franciscus van Rooijen', '1905-04-27', 'Amsterdam']] },
      { naam: 'Maria Sophia Jurgens', geb: ['1878-11-09', 'Amsterdam'], ovl: ['1879-11-06', 'Amsterdam'] },
      { nr: 7 },
      { naam: 'Louisa Geertruida Jurgens', geb: ['1882-10-05', 'Amsterdam'], ovl: ['1946-08-12'], beroep: 'strijkster',
        tr: [['Leonardus Johannes Henderikus Fransen', '1908-04-30', 'Amsterdam']] },
      { naam: 'Anna Margaretha Jurgens', geb: ['1884-04', 'Amsterdam', '15 april op de gezinskaart, 17 april op haar archiefkaart'],
        ovl: ['1968-02-19'], toelichting: 'Bleef ongetrouwd.' },
      { naam: 'Engelina Jurgens', geb: ['1886-11-19', 'Amsterdam'], ovl: ['1972-06-17'],
        tr: [['Hendrik Reinhart Kop', '1908-12-31', 'Amsterdam']] },
      { naam: 'Albert Jurgens', geb: ['1890-12-29', 'Amsterdam'], ovl: ['1971-10-19'], beroep: 'kassiersloper',
        tr: [['Jacoba Maria Best', '1919-03-20', 'Amsterdam']] },
      { naam: 'Bertha Cornelia Jurgens', geb: ['1893-02-03', 'Amsterdam'], ovl: ['1988-04-25'],
        tr: [['Roelof van Bunnik', '1921-07-21', 'Amsterdam']] }
    ] },
    { man: 16, vrouw: 17, tr: ['1820-05-03', 'Deventer'], kinderen: [
      { naam: 'Willem Nijland', geb: ['1822-05-12', 'Deventer'], beroep: 'bouwman', tr: [['Johanna Harink', '1856-04-24', 'Deventer']] },
      { naam: 'Gerritjen Nijland', geb: ['1825-12-04', 'Deventer'], tr: [['Gerrit Jan Rietman', '1847-09-23', 'Deventer']] },
      { nr: 8 }
    ] },
    { man: 16, vrouw: { naam: 'Aaltje Krudde', geb: ['ca. 1804', 'Diepenveen'], beroep: 'dienstbode',
      toelichting: 'Dochter van Bertus en Janna Krudde.' },
      tr: ['1840-08-13', 'Deventer'], kinderen: [
      { naam: 'Jenneken Nijland', geb: ['1841-12-12', 'Deventer'], tr: [['Frans Eduward Scheer', '1863-02-05', 'Deventer']] }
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
        tr: [['Willem Jan Morison', '1874-02-04', 'Amsterdam']] },
      { naam: 'Catharina Anna Jubels', geb: ['1849-08-30', 'Amsterdam'], ovl: ['1918', 'Amsterdam'], beroep: 'dienstbode',
        tr: [['Dooitze Poletiek', '1882-06-01', 'Amsterdam']] },
      { naam: 'Willem Jubels', geb: ['1851-01-08', 'Amsterdam'], ovl: ['1937-04-17', 'Amsterdam'], beroep: 'bakkersknecht, kruier, tapijtklopper',
        tr: [['(Johanna) Christina van der Hagen', '1875-04-28', 'Amsterdam']] },
      { naam: 'Petronella Christina Jubels', geb: ['1852-12-30', 'Amsterdam'], ovl: ['1853-11-10', 'Amsterdam'] },
      { nr: 12 },
      { naam: 'Adriana Maria Jubels', geb: ['1855-04-03', 'Amsterdam'], ovl: ['1855-07-20', 'Amsterdam'] },
      { naam: 'Petronella Christina Jubels', geb: ['1856-12-28', 'Amsterdam'], ovl: ['1857-11-14', 'Amsterdam'] },
      { naam: 'Dirk Jubels', geb: ['1859-03-14', 'Amsterdam'], ovl: ['1859-11-16', 'Amsterdam'] },
      { naam: 'Adriana Maria (Jansje) Jubels', geb: ['1862-01-05', 'Amsterdam'], ovl: ['1936-10-01', 'Amsterdam'], beroep: 'dienstbode',
        tr: [['Hermanus Hendricus van der Lichte', '1883-11-01']] }
    ] },
    { man: 24, vrouw: { naam: 'Alida Steijling', geb: ['1831-06-15', 'Amsterdam', '1833 volgens het bevolkingsregister'], ovl: ['ca. 1898'],
      toelichting: 'Ging na de dood van Willem, op 28 september 1897, naar het gezin van zijn dochter Adriana Maria en Hermanus Hendricus van der Lichte. Over haar verscheen in 1982 ‘De levensroman van Alida Steijling’ van Ina de Vries-van der Lichte.' },
      tr: ['1878-06-26', 'Amsterdam'], kinderen: [] },
    { man: 26, vrouw: 27, tr: ['1853-11-23', 'Amsterdam'], kinderen: [
      { nr: 13 },
      { naam: 'Jacoba Margaretha Beekman', geb: ['1857-03-15', 'Amsterdam'], ovl: ['1858-11-27', 'Amsterdam'] },
      { naam: 'Jannetje Jacoba Beekman', geb: ['1860-01-17', 'Amsterdam'], ovl: ['1860-05', 'Amsterdam'] },
      { naam: 'Anna Susanna Beekman', geb: ['1861-10-23', 'Amsterdam'], ovl: ['1947-06-06', 'Amsterdam'], tr: [['Jan Harmen van der Pol']] },
      { naam: 'Dirk Beekman', geb: ['1863-03-13', 'Amsterdam'], ovl: ['1863-05-08', 'Amsterdam'] },
      { naam: 'Hillegonda Regina Beekman', geb: ['1864-08-31', 'Amsterdam'] }
    ] },
    { man: 26, vrouw: { naam: 'Johanna Cornelia Sanou', geb: ['1837-07-19', 'Amsterdam'], ovl: ['1900-12-03', 'Amsterdam'], beroep: 'dienstbaar' },
      tr: ['1867-11-13', 'Amsterdam'], kinderen: [
      { naam: 'Jacoba Beekman', geb: ['1871-03'] },
      { naam: 'Dirk Beekman', geb: ['1873-02-10'] },
      { naam: 'Casparus Dirk Beekman', geb: ['1875-11-18'] }
    ] },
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
    { man: 30, vrouw: { naam: 'Geertruij Kijser', geb: ['1829-08-18', 'Amsterdam'], beroep: 'naaister',
      toelichting: 'Dochter van Gerrit Kijser en Fredrika Dorothea Feijerike.' },
      tr: ['1854-05-24', 'Amsterdam'], kinderen: [
      { naam: 'Nicolaas Philip van der Nolden', geb: ['1856-10-17', 'Amsterdam'], beroep: 'diamantslijper' },
      { naam: 'Ferdinand Nicolaas van der Nolden', geb: ['1859-07-15', 'Amsterdam'], tr: [['Suzanna Dorothea Burger']],
        toelichting: 'Vader van Geertruida Susanna (1885), de nicht op de gezinskaarten van Jurgens.' },
      { naam: 'Nicolaas Arnold van der Nolden', geb: ['1861-10-11', 'Amsterdam'], ovl: ['1861-10-30', 'Amsterdam'] },
      { naam: 'Maria Sophia Wilhelmina van der Nolden', geb: ['1864-03-19', 'Amsterdam'], tr: [['George Wüstefeld']] },
      { naam: 'Louisa Geertruida van der Nolden', geb: ['1866-05-18', 'Amsterdam'] }
    ] },
    { man: 32, vrouw: { naam: 'Hermina Everardi', ovl: ['waarschijnlijk juli 1783', 'Luttenberg (bij Raalte)'],
      toelichting: 'Kwam waarschijnlijk van het erf Nijland in Luttenberg. Everardi is een vadersnaam: dochter van Evert. Het doopboek noemt haar in 1783 Wilhelmina.' },
      tr: ['1782-09-06', 'Raalte'], kinderen: [
      { naam: 'Lambertus Nijland', ged: ['1783-06-22', 'Raalte'] }
    ] },
    { man: 32, vrouw: 33, tr: ['1784-06-06', 'Raalte'], kinderen: [
      { naam: 'Hermannus Nijland', ged: ['1785-04-30', 'Raalte'], beroep: 'boerwerker (1824)',
        tr: [['Janna Smit'], ['Luberta Willemsen', '1824-05-08', 'Hellendoorn']],
        toelichting: 'Waarschijnlijk is hij de Mannes uit de huwelijksakte van 1824. De leeftijd van 30 jaar klopt niet met zijn doop, maar de akte noemt dezelfde ouders.' },
      { naam: 'Joannes Nijland', ged: ['1787-01-10', 'Raalte'] },
      { naam: 'Jan Lamberts Nijland', ged: ['1788-11-23', 'Raalte'] },
      { naam: 'Joanna Nijland', ged: ['1791-02-01', 'Raalte'] },
      { naam: 'Hermina Nijland', ged: ['1793-01-18', 'Raalte'] },
      { nr: 16 }
    ] },
    { man: { naam: 'Hermannus Antonii', ovl: ['tussen 1798 en 23 december 1800'] }, vrouw: 33, tr: ['1798-04-16', 'Raalte'], kinderen: [
      { naam: 'Cornelius, zoon van Hermannus Antonii', ged: ['1799-02-24', 'Raalte'] }
    ] },
    { man: { naam: 'Martinus Joannis', geb: ['1761', 'Ramele (bij Raalte)', 'volgens de volkstelling van 1811'], beroep: 'bouwman (1811)',
      toelichting: 'Heette later Marten Jansen Nijland, naar het erf. Hertrouwde op 14 juni 1810 in Raalte met Aleijdis Wilhelmi.' },
      vrouw: 33, tr: ['1800-12-23', 'Raalte'], kinderen: [
      { naam: 'Maria Nijland', ged: ['1803-03-28', 'Raalte'], ovl: ['1854-12-05', 'Raalte'], beroep: 'dienstmeid (1840)',
        tr: [['Willem Derksen of Rietman', '1840-09-10', 'Raalte']] }
    ] },
    { man: 34, vrouw: 35, tr: ['1789-10-18', 'Colmschate'], kinderen: [
      { nr: 17 },
      { naam: 'Johanna Zandkamp', geb: ['1794-01-04', 'Voorst'], ged: ['1794-01-04', 'Duistervoorde'],
        tr: [['Antonie (Antonius) Struik', '1828-05-08', 'Kampen']] },
      { naam: 'Gardiena Santkamp', ged: ['1796-05-25', 'Duistervoorde', 'volgens MyHeritage'], ovl: ['1815-05-25', 'Deventer', '18 jaar'] }
    ] },
    { man: { naam: 'Jurrien Gernard', geb: ['ca. 1746'], ovl: ['1816-03-09', 'Deventer'],
      toelichting: 'De huwelijksakte van 1817 noemt hem als eerdere man van Gerarda Lipman. Dat Gerarda dezelfde vrouw is als Gerritje, is waarschijnlijk, maar niet bewezen. In het trouwboek van 1817 heet hij Georgius Gardener. Waarschijnlijk is hij ook de Jurrien Gertenar uit Gorinchem die op 23 november 1798 in Deventer trouwde met Maria Derks Biesterbos.' },
      vrouw: 35, tr: ['1807', 'Deventer', 'waarschijnlijk; tussen mei en november'], kinderen: [] },
    { man: { naam: 'Eimert Koolman', ged: ['1783-07-22', 'Lichtenvoorde'], beroep: 'schoenmaker',
      toelichting: 'Trouwde met Gerarda Lipman. Dat zij dezelfde vrouw is als Gerritje, is waarschijnlijk, maar niet bewezen.' },
      vrouw: 35, tr: ['1817-02-28', 'Deventer', 'in de kerk op 1 maart'], kinderen: [] },
    { man: 36, vrouw: 37, tr: ['1776-05-12', 'Raalte'], kinderen: [
      { naam: 'Gerardina Runneboom', ged: ['1777-03-08', 'Raalte'],
        toelichting: 'Waarschijnlijk hun eerste kind. Het gezin woonde toen nog niet op de Runneboom, maar “aan de Scholte” in Tijenraan. De moeder van de moeder was doopgetuige.' },
      { naam: 'Joanna Runneboom', ged: ['1779-03-17', 'Raalte'] },
      { naam: 'Joanna Runneboom', ged: ['1780-12-12', 'Raalte'] },
      { naam: 'Bernardus Runneboom', ged: ['1782-12-11', 'Raalte'],
        toelichting: 'Waarschijnlijk de bouwman Berend Runneboom, man van Hendrika Velderman, die op 6 juli 1833 in Wijhe overleed, 52 jaar oud.' },
      { naam: 'Joannes Runneboom', ged: ['1785-06-03', 'Raalte'] },
      { nr: 18 },
      { naam: 'Henrica Runneboom', ged: ['1789-06-17', 'Raalte'] },
      { naam: 'Henricus Runneboom', ged: ['1790-07-09', 'Raalte'] },
      { naam: 'Henricus Runneboom', ged: ['1792-08-14', 'Raalte'] },
      { naam: 'Gerardus Joannes Runneboom', ged: ['1796-10-27', 'Raalte'],
        toelichting: 'Volgens de index op het doopboek. Zijn moeder was toen ouder dan veertig, dus het is niet zeker dat hij bij dit gezin hoort.' }
    ] },
    { man: 38, vrouw: 39, tr: ['1790-04-08', 'Olst', 'datum van de inschrijving'], kinderen: [
      { naam: 'Lammerdina Veldhuis', ged: ['1791-03-27', 'Olst'], ovl: ['1869-12-18', 'Olst'],
        tr: [['Herbert Jan Sondorp', '1813-09-30', 'Olst']] },
      { naam: 'Janna Veldhuis', geb: ['1792-12-12', 'Olst'], ged: ['1792-12-16', 'Olst'],
        tr: [['Willem Jan Bakker', '1818-11-10', 'Deventer']] },
      { naam: 'Hendrik Veldhuis', geb: ['1794-10-25', 'Olst'], ged: ['1794-10-26', 'Olst'], beroep: 'daghuurder',
        tr: [['Jenneken Groote Haar', '1827-05-04', 'Olst']] },
      { naam: 'Anna Veldhuis', geb: ['1797-02-19', 'Olst'], ged: ['1797-02-26', 'Olst'], ovl: ['1867-01-24', 'Deventer'],
        beroep: 'dienstmeid', tr: [['Hendrikus Albartus Smeenk', '1829-04-30', 'Deventer']] },
      { nr: 19 },
      { naam: 'Hendrika Veldhuis', geb: ['1802-01-27', 'Olst'], ged: ['1802-01-31', 'Olst'] }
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
    { man: 46, vrouw: 47, tr: ['1797-03-07', 'Appeltern', 'rooms-katholiek getrouwd op 16 mei 1797'], kinderen: [
      { naam: 'Segerdina van den Boogaard', ged: ['1798-02-25', 'Appeltern'] },
      { naam: 'Maria van den Boogaard', ged: ['1799-06-01', 'Appeltern'], ovl: ['1889-03-06', 'Batenburg'],
        beroep: 'arbeidster', tr: [['Roelof Roelofs', '1834-06-07', 'Appeltern']],
        toelichting: 'Kinderen, geboren in Appeltern: Maria (13 maart 1835), Josephus Hermanus (16 mei 1838) en Hermina (27 augustus 1840). Roelof was arbeider en weduwnaar van Maria van der Wielen. Hij overleed op 20 februari 1873 in Appeltern.' },
      { naam: 'Sebastiana van den Boogaard', ged: ['1801-01-25', 'Altforst'] },
      { naam: 'Antonius van den Boogaard', ged: ['1802-10-06', 'Appeltern'] },
      { naam: 'Henrica van den Boogaard', ged: ['1804-01-03', 'Appeltern'] },
      { nr: 23 }
    ] },
    { man: 48, vrouw: 49, tr: ['1816-12-11', 'Amsterdam'], kinderen: [
      { naam: 'Christina Catharina Jubels', geb: ['1818-02-18', 'Amsterdam'], ovl: ['1842-12-18', 'Veenhuizen'] },
      { naam: 'Petronella Wilhelmina Jubels', geb: ['1821-01-15', 'Amsterdam'],
        toelichting: 'Woonde in 1890 in het diaconiehuis voor oude mannen en vrouwen aan de Amstel.' },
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
    { man: { naam: 'Willem Bosdijker', ovl: ['1793-08-27', 'Amsterdam', 'datum van de begrafenis'],
        toelichting: 'Was weduwnaar van Jannetje de Wijman.' },
      vrouw: 59, tr: ['1790-05-07', 'Amsterdam', 'datum van de ondertrouw'], kinderen: [
      { naam: 'Engelina Bosdijker', geb: ['1791-05-01', 'Amsterdam'], ged: ['1791-05-04', 'Nieuwe Kerk, Amsterdam'],
        tr: [['Nicolaas van der Horst', '1819-08-04', 'Amsterdam']] }
    ] },
    { man: 58, vrouw: 59, kinderen: [
      { nr: 29 },
      { naam: 'Johanna Dresselhuis', geb: ['ca. 1808', 'Sloten'], ovl: ['1821-01-18', 'Sloten'] },
      { naam: 'Frans Wilhelm Dresselhuis', geb: ['ca. 1811', 'Sloten'], ovl: ['1821-01-19', 'Sloten'] },
      { naam: 'Jan Dresselhuis', geb: ['ca. 1814', 'Sloten'], ovl: ['1821-01-06', 'Sloten'] }
    ] },
    { man: 60, vrouw: 61, tr: ['1826-12-27', 'Amsterdam'], kinderen: [
      { naam: 'Maria Sofia van der Nolden', geb: ['ca. 1829'], tr: [['Harmanus van Raam', '1846-11-04', 'Amsterdam']] },
      { naam: 'Jacob Dirk van der Nolden', geb: ['1830-05-02', 'Amsterdam'], beroep: 'suikerbakker',
        tr: [['Antonia Kroon', '1852-05-12', 'Amsterdam']],
        toelichting: 'Bij hem in de Boomstraat werd zijn nichtje Sophia Wilhelmina eind 1853 ingeschreven.' },
      { nr: 30 }
    ] },
    { man: 62, vrouw: 63, tr: ['1829-03-25', 'Amsterdam'], kinderen: [
      { nr: 31 },
      { naam: 'Albert Wilhelm Hermann Grotjohann', geb: ['1833-12-06', 'Amsterdam'], beroep: 'smidsknecht',
        tr: [['Maria Johanna Gerrits', '1855-08-22', 'Amsterdam']] },
      { naam: 'Herman Grotjohann', geb: ['1836-07-06', 'Amsterdam'], beroep: 'werkman',
        tr: [['Anna Alexandrina Carpentier', '1859-11-16', 'Amsterdam']],
        toelichting: 'De bevolkingsregisters verwisselen soms de geboortedatums van Herman en Albert. Deze datums passen bij de leeftijden in hun huwelijksakten.' },
      { naam: 'Matje Grotjohann', geb: ['1840-01-05', 'Amsterdam'],
        tr: [['Jan Hendrik Schainck', '1860-02-01', 'Amsterdam'], ['Wilhelmus Joannes van der Laan', '1869-08-11', 'Amsterdam']] },
      { naam: 'Willem Grotjohann', geb: ['1843-12-25', 'Amsterdam'], ged: ['1844-01-14', 'Westerkerk, Amsterdam'],
        toelichting: 'Kwam als wees in Veenhuizen, van 15 juli 1858 tot 5 april 1861.' }
    ] },
    { man: 62, vrouw: { naam: 'Margaretha Torley', ovl: ['1855-01-17', 'Amsterdam'] }, tr: ['1854-05-17', 'Amsterdam'], kinderen: [] },
    { man: 62, vrouw: { naam: 'Jantje Dibbink', geb: ['ca. 1821', 'Ede'] }, tr: ['1857-02-04', 'Amsterdam'], kinderen: [] },
    { man: 70, vrouw: 71, tr: ['1760-08-10', 'Colmschate'], kinderen: [
      { nr: 35 },
      { naam: 'Maria Lipman', geb: ['ca. 1767', 'Colmschate'], ovl: ['1833-12-13', 'Deventer'], tr: [['Jacob Bartijn']] },
      { naam: 'Hendrikus Lipman', geb: ['ca. 1771', 'Bathmen'], ovl: ['1839-07-07', 'Terwolde'], beroep: 'daghuurder', tr: [['Theodora Derks']] },
      { naam: 'Antonie Lipman', geb: ['ca. 1778', 'Averlo'], ovl: ['1837-02-11', 'Deventer'], beroep: 'winkelier', tr: [['Johanna Oostewegel']] }
    ] },
    { man: 74, vrouw: 75, kinderen: [
      { nr: 37 },
      { naam: 'Joannes, zoon van Gerrit Hermsen', ged: ['1756-08-29', 'Raalte'] },
      { naam: 'Antonius, zoon van Gerrit Hermsen', ged: ['1759-09-14', 'Raalte'] },
      { naam: 'Antonia, dochter van Gerrit Hermsen', ged: ['1760-12-17', 'Raalte'],
        toelichting: 'Was in 1776 getuige bij het huwelijk van haar zus Gerritdina.' },
      { naam: 'Joannes, zoon van Gerrit Hermsen', ged: ['1764-01-31', 'Raalte'] },
      { naam: 'Joannes, zoon van Gerrit Hermsen', ged: ['1765-06-01', 'Raalte'] },
      { naam: 'Joanna, dochter van Gerrit Hermsen', ged: ['1767-08-03', 'Raalte'] },
      { naam: 'Joanna, dochter van Gerrit Hermsen', ged: ['1771-05-04', 'Raalte'] }
    ] },
    { man: 76, vrouw: 77, kinderen: [
      { nr: 38 },
      { naam: 'Jan, zoon van Lammert Teunissen', ged: ['1763-11-27', 'Olst'] },
      { naam: 'Willem, zoon van Lammert Teunissen', ged: ['1766-02-23', 'Olst'] },
      { naam: 'Hendrik, zoon van Lammert Teunissen', ged: ['1768-07-10', 'Olst'] }
    ] },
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
    { man: 92, vrouw: { naam: 'Alegonda van Woesick' }, tr: ['1751-09-18', 'Appeltern'], kinderen: [] },
    { man: 92, vrouw: 93, tr: ['1754-12-25', 'Appeltern', 'de index noemt 1755, maar in dit trouwboek begon het jaar 1755 op 25 december 1754'], kinderen: [
      { nr: 46 },
      { naam: 'Wilhelmus van den Boogaard', ged: ['1758-03-17', 'Appeltern'], ovl: ['1820-01-18', 'Megen'], beroep: 'visser',
        tr: [['Mechtildis van Leeuwen', '1799-04-30', 'Appeltern']],
        toelichting: 'Zijn moeder overleed in 1813 bij hem thuis in Megen. Mechtildis kwam uit Oijen en overleed op 24 februari 1818 in Megen, 54 jaar oud.' },
      { naam: 'Hendricus van den Boogaard', ged: ['1760-04-14', 'Appeltern'] },
      { naam: 'Hendrina van den Boogaard', ged: ['1761-08-18', 'Appeltern'] },
      { naam: 'Everardus van den Boogaard', ged: ['1763-12-04', 'Appeltern'],
        toelichting: 'Waarschijnlijk de Everardus die op 17 januari 1800 in Appeltern werd begraven.' },
      { naam: 'Joanna Dorothea van den Boogaard', ged: ['1766-01-20', 'Appeltern'] },
      { naam: 'Frances van den Boogaard', ged: ['1768-01-27', 'Appeltern'] },
      { naam: 'Albertus van den Boogaard', ged: ['1773-06-24', 'Appeltern'], ovl: ['1835-01-17', 'Megen'], beroep: 'klompenmaker, visser',
        tr: [['Elisabeth van Oirschot', '1815-05-02', 'Megen']],
        toelichting: 'Elisabeth werd op 19 januari 1785 in Berghem geboren en overleed op 4 december 1869 in Megen. Zijn overlijdensakte noemt zijn vader Lambert, maar zijn huwelijksakte noemt hem Sebert.' }
    ] },
    { man: { naam: 'Willem van Geenen', ovl: ['vóór 6 juni 1813'] }, vrouw: 93,
      tr: ['1780-11', 'Appeltern', 'inschrijving van 10 tot 25 november, rooms-katholiek getrouwd op 28 november'], kinderen: [] },
    { man: 94, vrouw: 95, tr: ['1764-02-18', 'Altforst', 'rooms-katholiek getrouwd op 5 maart 1764 in Appeltern'], kinderen: [
      { nr: 47 },
      { naam: 'Joannes van der Heijden', ged: ['1766-09-05', 'Appeltern'] },
      { naam: 'Arnoldus Aert van der Heijden', geb: ['1768-11-16', 'Altforst'], ged: ['1768-11-16', 'Appeltern'], ovl: ['1838-08-16', 'Megen'],
        tr: [['Joanna Mechteld van den Kerckhoff'], ['Jacoba Breedijkx', '1819-11-04', 'Megen']] },
      { naam: 'Hermanus van der Heijden', ged: ['1771-02-11', 'Appeltern'] },
      { naam: 'Arnoldus van der Heijden', ged: ['1773-10-11', 'Appeltern'],
        toelichting: 'Volgens de stamboom Van Doesburg op MyHeritage trouwde hij met Annigje van der Seis en overleed hij op 9 juli 1849 in Wilnis. De overlijdensakte noemt zijn ouders niet.' },
      { naam: 'Aldegondis van der Heijden', ged: ['1775-12-30', 'Appeltern'] },
      { naam: 'Henrica van der Heijden', ged: ['1777-01-17', 'Appeltern'] },
      { naam: 'Hermanus van der Heijden', ged: ['1780-06-04', 'Appeltern'] },
      { naam: 'Hermanus van der Heijden', ged: ['1782-09-29', 'Appeltern'] }
    ] },
    { man: 96, vrouw: 97, tr: ['1797-04-14', 'Amsterdam', 'datum van de ondertrouw'], kinderen: [{ nr: 48 }] },
    { man: 98, vrouw: 99, tr: ['1779-01-15', 'Amsterdam', 'datum van de ondertrouw'], kinderen: [
      { naam: 'Nanning Hogendorp', ged: ['1779-11-07', 'Westerkerk, Amsterdam'] },
      { nr: 49 },
      { naam: 'Isaak Sierag Hoogendorp', geb: ['1793-01-20', 'Amsterdam'], ged: ['1793-01-23', 'Noorderkerk, Amsterdam'],
        toelichting: 'Tweelingbroer van Pieternella Christina.' }
    ] },
    { man: 104, vrouw: 105, tr: ['1784-11-19', 'Amsterdam', 'datum van de ondertrouw'], kinderen: [
      { naam: 'Kaatje Beekman', geb: ['ca. juni 1787', 'Amsterdam'] },
      { naam: 'Jan Beekman', geb: ['ca. mei 1789', 'Amsterdam'] },
      { naam: 'Alida Beekman', geb: ['ca. juli 1793', 'Amsterdam'] },
      { nr: 52 },
      { naam: 'Joseph Beekman', geb: ['ca. juli 1799', 'Amsterdam'] }
    ] },
    { man: 106, vrouw: 107, tr: ['1797-05-05', 'Amsterdam', 'datum van de ondertrouw'], kinderen: [
      { naam: 'Jeremias Swart', geb: ['1798-03-09', 'Amsterdam'] },
      { nr: 53 },
      { naam: 'Jakoba Swart', geb: ['1804-03-31', 'Amsterdam'] },
      { naam: 'Margretha Swart', geb: ['1806-07-20', 'Amsterdam'] },
      { naam: 'Casper Swart', geb: ['1810-01-07', 'Amsterdam'] }
    ] },
    { man: 118, vrouw: 119, tr: ['1769-04-14', 'Amsterdam', 'datum van de ondertrouw'], kinderen: [
      { nr: 59 },
      { naam: 'Willem Faber', ged: ['1771-08-18', 'Zuiderkerk, Amsterdam'] },
      { naam: 'Pieter Faber', ged: ['1775-08-06', 'Oudezijds Kapel, Amsterdam'] }
    ] },
    { man: 120, vrouw: 121, kinderen: [{ nr: 60 }] },
    { man: 122, vrouw: 123, kinderen: [{ nr: 61 }] },
    { man: 124, vrouw: 125, kinderen: [{ nr: 62 }] },
    { man: 126, vrouw: { naam: 'Hendrikje Man' }, kinderen: [
      { naam: 'Vrouwtje Haselaar', ged: ['1788-03-16', 'Oud-Loosdrecht'] }
    ] },
    { man: 126, vrouw: 127, tr: ['1789-08-02', 'Oud-Loosdrecht'], kinderen: [
      { naam: 'Lambertje Haselaar', ged: ['1792-07-19', 'Oud-Loosdrecht'] },
      { naam: 'Annetje Haselaar', geb: ['1794-09-09'], ged: ['1794-09-14', 'Oud-Loosdrecht'] },
      { naam: 'Annetje Haselaar', geb: ['1798-04-10'], ged: ['1798-04-15', 'Oud-Loosdrecht'] },
      { nr: 63 }
    ] },
    { man: 186, vrouw: 187, tr: ['1728-05-30', 'Haren', 'ondertrouw op 15 mei'], kinderen: [
      { nr: 93 },
      { naam: 'Elisabetha van Doornik', ged: ['1731-03-03', 'Haren'], ovl: ['1745-02-28', 'Haren'],
        toelichting: 'Het doopboek noemt alle kinderen Fransen.' },
      { naam: 'Franciscus van Doornik', ged: ['1734-03-16', 'Haren'] },
      { naam: 'Petrus van Doornik', ged: ['1736-11-09', 'Haren'] },
      { naam: 'Anna van Doornik', ged: ['1738-04-12', 'Haren'] },
      { naam: 'Maria van Doornik', ged: ['1740-05-23', 'Haren'] },
      { naam: 'Petronella van Doornik', ged: ['1745-11-03', 'Haren'] },
      { naam: 'Arnoldus van Doornik', ged: ['1748-05-30', 'Haren'] }
    ] },
    { man: 188, kinderen: [{ nr: 94 }] },
    { man: 194, vrouw: 195, kinderen: [{ nr: 97 }] },
    { man: 198, vrouw: 199, tr: ['1748-11-09', 'Leiden', 'datum van de ondertrouw'], kinderen: [
      { naam: 'Pieter Sirag', ged: ['1750-02-08', 'Leiden'], tr: [['Jannetje van Boksel', '1769', 'Leiden']] },
      { naam: 'Stijntje Sirag', ged: ['1751-10-20', 'Leiden'] },
      { naam: 'Geertruij Sirag', ged: ['1753-09-20', 'Leiden'] },
      { naam: 'Catharina Sirag', ged: ['1756-03-21', 'Leiden'] },
      { nr: 99 },
      { naam: 'Isaak Sirag', ged: ['1760-10-22', 'Leiden'], tr: [['Alida Lebbing', '1785', 'Amsterdam'], ['Hendrika Haller', '1808', 'Amsterdam']] },
      { naam: 'Johannes Sirag', ged: ['1763-04-21', 'Leiden'] },
      { naam: 'Abraham Sirag', ged: ['1764-07-08', 'Leiden'] },
      { naam: 'Eva Agatha Sirag', ged: ['1767-09-02', 'Leiden'] },
      { naam: 'Jannetje Sirag', ged: ['1769-12-03', 'Leiden'] }
    ] },
    { man: 236, vrouw: 237, tr: ['1733-04-17', 'Amsterdam', 'datum van de ondertrouw'], kinderen: [
      { naam: 'Jacobus Faber', ged: ['1734-02-17', 'Zuiderkerk, Amsterdam'] },
      { naam: 'David Faber', ged: ['1736-12-25', 'Amsterdam'], ovl: ['vóór 12 augustus 1742'] },
      { naam: 'Antje Faber', ged: ['1738-12-04', 'Amstelkerk, Amsterdam'] },
      { nr: 118 },
      { naam: 'Sara Faber', ged: ['1745-01-31', 'Oosterkerk, Amsterdam'] }
    ] },
    { man: 238, vrouw: 239, tr: ['1736-10-19', 'Amsterdam', 'datum van de ondertrouw'], kinderen: [
      { naam: 'Jurian Ranning', ged: ['1737-07-28', 'Nieuwe Kerk, Amsterdam'] },
      { nr: 119 },
      { naam: 'Catharina (Caatje) Ranning', ged: ['1740-08-28', 'Zuiderkerk, Amsterdam'],
        tr: [['Willem Brent (?)', '1765', 'Amsterdam']] },
      { naam: 'Tjerk Ranning', ged: ['1742-10-26', 'Oude Kerk, Amsterdam'] },
      { naam: 'Pieternelletje Ranning', ged: ['1744-11-01', 'Oude Kerk, Amsterdam'],
        tr: [['Jacob Baalen', '1767', 'Amsterdam']], toelichting: 'De index op het doopboek noemt haar Pieter.' }
    ] },
    { man: 254, vrouw: 255, tr: ['1759-04-22', 'Oud-Loosdrecht'], kinderen: [
      { nr: 127 },
      { naam: 'Aaltje Pos', ged: ['1764-11-11', 'Oud-Loosdrecht'] },
      { naam: 'Jantje Pos', ged: ['1769-01-20', 'Oud-Loosdrecht'] },
      { naam: 'Jacob Pos', ged: ['1774-11-13', 'Oud-Loosdrecht'] }
    ] },
    { man: 372, vrouw: 373, kinderen: [
      { naam: 'Gerardus Fransen', ged: ['1698-09-30', 'Berghem'],
        tr: [['Joanna Jansen', 'vóór 1724'], ['Petronella Hendrick Willems', '1729-12-04', 'Berghem']] },
      { naam: 'Godefridus Fransen', ged: ['1699-05-20', 'Berghem'],
        toelichting: 'Gedoopt nog geen acht maanden na Gerardus, dus waarschijnlijk te vroeg geboren.' },
      { naam: 'Lucas Fransen', ged: ['1700-07-17', 'Berghem'] },
      { naam: 'Reijnerus van Doornick', ged: ['1701-08-27', 'Berghem'],
        toelichting: 'Heette eerst Reijnerus Fransen, in 1747 Reinerus Francisci van Doornick.' },
      { naam: 'Anna Maria Fransen', ged: ['1703-08-29', 'Berghem'] },
      { nr: 186 },
      { naam: 'Margaretha Fransen', ged: ['1706-09-22', 'Berghem'] },
      { naam: 'Petrus Fransen', ged: ['1709-07-31', 'Berghem'] },
      { naam: 'Adrianus van Doornik', ged: ['1711-08-15', 'Berghem'],
        tr: [['Cornelia van Beugen', '1735-02-21', 'Haren']],
        toelichting: 'Heette bij zijn huwelijk Fransen en in 1741 Van Dornik.' },
      { naam: 'Helena Fransen', ged: ['1714-02-03', 'Berghem'] },
      { naam: 'Ida van Doornick', ged: ['1715-09-09', 'Berghem'],
        tr: [['Gerardus Petri van Seelant', 'vóór december 1747']] }
    ] },
    { man: 374, vrouw: 375, tr: ['1697-01-24', 'Haren', 'ondertrouw op 5 januari'], kinderen: [
      { naam: 'Joanna van Oss', ged: ['1697-10-27', 'Haren'], toelichting: 'Het doopboek noemt alle kinderen Gerits of Gerarts.' },
      { nr: 187 },
      { naam: 'Arnoldus van Oss', ged: ['1701-02-16', 'Haren'], tr: [['Aquila Jansen', '1729-10-30', 'Haren']] }
    ] },
    { man: 374, vrouw: { naam: 'Godefrida Joachims', toelichting: 'Mogelijk is zij de Godefrida Willems van Oss die op 23 november 1732 in Haren overleed. Het begraafboek noemt geen familie.' },
      tr: ['1701-05-29', 'Haren', 'ondertrouw op 21 mei'], kinderen: [
      { naam: 'Elisabetha van Oss', ged: ['1702-03-02', 'Haren'], tr: [['Nicolaus van de Camp', '1725-02-04', 'Haren']] },
      { naam: 'Adriana Gerits', ged: ['1703-10-22', 'Haren'] },
      { naam: 'Gerardus van Oss', ged: ['1706-02-05', 'Haren'] },
      { naam: 'Marcellus van Oss', ged: ['1711-01-18', 'Haren'],
        tr: [['Maria Bans', 'vóór november 1732'], ['Nicolaa van Beugen', '1737', 'Haren']],
        toelichting: 'Heette later meestal Marcellinus. Zijn eerste vrouw werd op 16 december 1736 in Haren begraven; op 25 januari 1737 ging hij opnieuw in ondertrouw.' }
    ] },
    { man: 396, vrouw: 397, tr: ['1725-05-19', 'Leiden', 'datum van de ondertrouw'], kinderen: [
      { nr: 198 },
      { naam: 'Anna Sirag', ged: ['1727-03-19', 'Leiden'] },
      { naam: 'Geertruij Sirag', ged: ['1729-08-03', 'Leiden'] },
      { naam: 'Maria Sirag', ged: ['1731-06-05', 'Leiden'] }
    ] },
    { man: 396, vrouw: { naam: 'Catharina van Meppen', ged: ['1695-10-25', 'Leiden'] },
      tr: ['1731-10-13', 'Leiden', 'datum van de ondertrouw'], kinderen: [
      { naam: 'Catharina Sirag', ged: ['1733-07-02', 'Leiden'] },
      { naam: 'Pieter Sirag', ged: ['1735-07-06', 'Leiden'] },
      { naam: 'Agatha Sirag', ged: ['1742-01-07', 'Leiden'] }
    ] },
    { man: 472, kinderen: [{ nr: 236 }] },
    { man: 474, vrouw: 475, tr: ['1694-10-08', 'Amsterdam', 'datum van de ondertrouw'], kinderen: [
      { naam: 'Johannis Verkuijlen', ged: ['1696-07-20', 'Westerkerk, Amsterdam'] },
      { naam: 'Maria Elisabeth Verkuijlen', ged: ['1698-08-24', 'Nieuwezijds Kapel, Amsterdam'],
        tr: [['Jan Wielinga', '1726', 'Amsterdam']] },
      { naam: 'Sara Verkuijlen', ged: ['1700-10-27', 'Nieuwe Kerk, Amsterdam'], ovl: ['vóór 21 februari 1702'] },
      { nr: 237 },
      { naam: 'David Verkuijlen', ged: ['1704-10-29', 'Amsterdam'], tr: [['Anna Doorte Lutjens', '1742', 'Amsterdam']] },
      { naam: 'Jacob Verkuijlen', ged: ['1707-09-16', 'Oude Kerk, Amsterdam'], ovl: ['vóór 12 mei 1709'] },
      { naam: 'Jacob Verkuijlen', ged: ['1709-05-12', 'Nieuwe Kerk, Amsterdam'] }
    ] },
    { man: 476, vrouw: 477, kinderen: [
      { naam: 'Hendrik Ranning', geb: ['ca. 1703', 'Amsterdam'], tr: [['Elisabeth Uurling', '1735', 'Amsterdam']] },
      { nr: 238 },
      { naam: 'Johanna Ranning', geb: ['ca. 1709'] },
      { naam: 'Egbert Ranning', geb: ['ca. 1714'], tr: [['Trijntje de Bruijn', '1750', 'Amsterdam']] },
      { naam: 'Frederik Ranning', geb: [null, 'Amsterdam'], ovl: ['tussen 1742 en 26 januari 1745', null, 'volgens de verklaring van zijn familie'],
        beroep: 'matroos', toelichting: 'Voer in 1742 voor de VOC met het schip Nieuwerkerk naar Oost-Indië.' }
    ] },
    { man: { naam: 'Mangenus Andriesse', geb: ['ca. 1680', 'Tonderen (Tønder, nu Denemarken)'], ovl: ['tussen 16 november 1704 en 5 april 1709'], beroep: 'zeeman' },
      vrouw: 479, tr: ['1702-02-18', 'Amsterdam', 'datum van de ondertrouw'], kinderen: [
      { naam: 'Christina, dochter van Mangenus', ged: ['1702-11-08', 'Lutherse Kerk, Amsterdam'], tr: [['Cornelis de Bruijn', 'vóór 23 augustus 1731']],
        toelichting: 'Heette later Christina Magnus de Graaf.' },
      { naam: 'Catharina, dochter van Mangenus', ged: ['1704-11-16', 'Lutherse Kerk, Amsterdam'] }
    ] },
    { man: 478, vrouw: 479, tr: ['1709-04-05', 'Amsterdam', 'datum van de ondertrouw'], kinderen: [
      { nr: 239 },
      { naam: 'Claas Tjerks Haring', ged: ['1714-04-24', 'Lutherse Kerk, Amsterdam'], beroep: 'scheepstimmerman',
        tr: [['Anna Burggraaff'], ['Aaltje ten Poel', '1749', 'Amsterdam']] }
    ] },
    { man: 508, vrouw: 509, tr: ['ca. maart 1722', 'Oud-Loosdrecht', 'waarschijnlijk; de inschrijving is bijna niet te lezen'], kinderen: [
      { naam: 'Harmen Pos', ged: ['1725-01-03', 'Oud-Loosdrecht'], tr: [['Aaltje Groenhof', '1753-11-11', 'Oud-Loosdrecht']] },
      { naam: 'Jan Pos', ged: ['1726-09-27', 'Oud-Loosdrecht'], tr: [['Dievertje Gerrits Krijt', '1752-05-24', 'Oud-Loosdrecht']] },
      { nr: 254 },
      { naam: 'Theunis Pos', ged: ['1731-04-22', 'Oud-Loosdrecht'], toelichting: 'Tweelingbroer van Jacob.' },
      { naam: 'Jacob Pos', ged: ['1731-04-22', 'Oud-Loosdrecht'], toelichting: 'Tweelingbroer van Theunis.' },
      { naam: 'Klaas Pos', ged: ['1738-11-09', 'Oud-Loosdrecht'], tr: [['Marritje Soetbrood', '1762-05-02', 'Oud-Loosdrecht']] }
    ] },
    { man: 508, vrouw: { naam: 'Ariaantje Reijers van der Vliet', ovl: ['na 13 november 1774'],
        toelichting: 'Was weduwe van Jan Cornelisz Timmer.' },
      tr: ['1752-12-27', 'Oud-Loosdrecht'], kinderen: [] },
    { man: 510, vrouw: 511, tr: ['1737-04-14', 'Oud-Loosdrecht'], kinderen: [{ nr: 255 }] },
    { man: 510, vrouw: { naam: 'Crijntje Fransse Groen', toelichting: 'Was weduwe van Jasper van der Helm.' },
      tr: ['1758-02-05', 'Oud-Loosdrecht'], kinderen: [
      { naam: 'Jannigje Dorland', ged: ['1760-06-01', 'Oud-Loosdrecht'] },
      { naam: 'Dirkje Dorland', ged: ['1764-03-11', 'Oud-Loosdrecht'] }
    ] },
    { man: 794, vrouw: 795, tr: ['1701-07-23', 'Leiden', 'datum van de ondertrouw'], kinderen: [
      { naam: 'Samuel de Jong', ged: ['1702-06-02', 'Pieterskerk, Leiden'] },
      { nr: 397 },
      { naam: 'Abraham de Jongh', ged: ['1708-07-24', 'Hooglandse Kerk, Leiden'] },
      { naam: 'Lijsbet de Jong', ged: ['1711-11-08', 'Hooglandse Kerk, Leiden'] }
    ] },
    { man: 794, vrouw: { naam: 'Geertruijt Lammens', toelichting: 'Alleen bekend uit de ondertrouw van 1716. Het huwelijk zelf is niet gevonden.' },
      tr: ['tussen 1711 en 1716'], kinderen: [] },
    { man: 794, vrouw: { naam: 'Geertruijt la Mars', toelichting: 'Ging op 11 januari 1738 als weduwe in ondertrouw met Johannes Boomhouwer.' },
      tr: ['1716-11-13', 'Leiden', 'datum van de ondertrouw'], kinderen: [] },
    { man: 948, vrouw: { naam: 'Sara van Mansdale', geb: ['ca. 1618', 'Amsterdam'], ovl: ['1658-10-11', 'Amsterdam', 'datum van de begrafenis'] },
      tr: ['1642-02-28', 'Amsterdam', 'datum van de ondertrouw'], kinderen: [
      { naam: 'David, zoon van Jan Melisz', ged: ['1643-01-22', 'Oude Kerk, Amsterdam'], ovl: ['vóór 16 september 1649'] },
      { naam: 'Johannis, zoon van Jan Melisz', ged: ['1644-04-03', 'Oude Kerk, Amsterdam'] },
      { naam: 'Sara Verkuijlen', ged: ['1646-05-15', 'Oude Kerk, Amsterdam'], ovl: ['na 21 februari 1702'],
        tr: [['Michiel Hages', '1668', 'Amsterdam']], toelichting: 'Vertelde in 1698 bij de notaris wie de nazaten van Geurt Wouters waren.' },
      { naam: 'Melis, zoon van Jan Melisz', ged: ['1647-11-24', 'Oude Kerk, Amsterdam'] },
      { naam: 'David, zoon van Jan Melisz', ged: ['1649-09-16', 'Nieuwe Kerk, Amsterdam'], ovl: ['vóór 4 februari 1671'] },
      { naam: 'Anneken, dochter van Jan Melisz', ged: ['1652-12-03', 'Nieuwe Kerk, Amsterdam'] },
      { naam: 'Jacob, zoon van Jan Melisz', ged: ['1655-05-09', 'Zuiderkerk, Amsterdam'] }
    ] },
    { man: 948, vrouw: 949, tr: ['1660-01-22', 'Amsterdam', 'datum van de ondertrouw'], kinderen: [
      { naam: 'Anneke Verkuijlen', ged: ['1665-10-28', 'Westerkerk, Amsterdam'], ovl: ['vóór 8 maart 1698'] },
      { nr: 474 },
      { naam: 'Elisabet Verkuijlen', ged: ['1682-01-26', 'Oosterkerk, Amsterdam'], ovl: ['na 8 maart 1698'] }
    ] },
    { man: 1020, vrouw: 1021, tr: ['1712-03-13', 'Oud-Loosdrecht'], kinderen: [{ nr: 510 }] },
    { man: 1022, vrouw: 1023, tr: ['1703-03-11', 'Oud-Loosdrecht', 'datum van de ondertrouw'], kinderen: [
      { naam: 'Geertje Meijers', ged: ['1712-10-23', 'Oud-Loosdrecht'] },
      { nr: 511 }
    ] },
    { man: 1022, vrouw: { naam: 'Johanna de Brae', toelichting: 'Kwam uit Amsterdam en was weduwe.' },
      tr: ['1737-02-03', 'Oud-Loosdrecht', 'datum van de ondertrouw'], kinderen: [] },
    { man: 1590, vrouw: 1591, tr: ['vóór 28 juni 1671'], kinderen: [
      { naam: 'Jacobus Besijn', ged: ['1671-06-28', 'Hooglandse Kerk, Leiden'] },
      { nr: 795 },
      { naam: 'Joannes Besijn', ged: ['1676-02-19', 'Pieterskerk, Leiden'] },
      { naam: 'Jacobus Besijn', ged: ['1678-11-30', 'Pieterskerk, Leiden'] },
      { naam: 'Katrina Besijn', ged: ['1680-12-25', 'Hooglandse Kerk, Leiden'] }
    ] },
    { man: { naam: 'Lucas Schoute', toelichting: 'Was weduwnaar van Cornelia Besijn, een zus van Samuel.' }, vrouw: 1591,
      tr: ['1686-05-25', 'Leiden', 'datum van de ondertrouw'], kinderen: [] },
    { vrouw: 1897, kinderen: [{ nr: 948 }] },
    { man: 1898, vrouw: 1899, tr: ['vóór 9 februari 1634'], kinderen: [
      { nr: 949 },
      { naam: 'Aeltje van IJsselmuijden', ged: ['1647-03-03', 'Oude Kerk, Amsterdam'] },
      { naam: 'Claas van IJsselmuijden', ged: ['1649-10-10', 'Nieuwe Kerk, Amsterdam'], ovl: ['vóór 8 maart 1698'] },
      { naam: 'Joris van IJsselmuijden', ovl: ['vóór 8 maart 1698'], tr: [['Sara Stuurmans']] },
      { naam: 'Albert van IJsselmuijden' }
    ] },
    { man: 2046, vrouw: 2047, kinderen: [
      { naam: 'Dirck de Nooij', ged: ['1677-06-07', 'Nieuw-Loosdrecht'] },
      { nr: 1023 },
      { naam: 'Neeltie de Nooij', ged: ['zomer 1684', 'Nieuw-Loosdrecht'] },
      { naam: 'Adriaen de Nooij', ged: ['1686-11-10', 'Nieuw-Loosdrecht'] }
    ] },
    { man: 3180, vrouw: 3181, tr: ['1630-04-26', 'Leiden', 'datum van de ondertrouw'], kinderen: [
      { naam: 'Adriaen Besijn', ged: ['1633-01-01', 'Leiden'], ovl: ['vóór 10 november 1682'], beroep: 'greinwerker',
        tr: [['Jannetgen de Roseau', '1656', 'Waalse kerk, Leiden']] },
      { naam: 'Neeltjen Vosijn', ged: ['1636-11-23', 'Leiden'] },
      { naam: 'Pieter Vosijn', ged: ['1641-01-02', 'Leiden'] },
      { naam: 'Een kind', ged: ['1642-12-14', 'Leiden'] },
      { naam: 'Janneken Vosijn', ged: ['1644-09-11', 'Leiden'] },
      { nr: 1590 },
      { naam: 'Catharina Besijn', ged: ['1650-05-25', 'Leiden'], tr: [['Isaac Krenaer', 'vóór 1682']] },
      { naam: 'Johannes Vosijn', tr: [['Sara Mortiers', '1654', 'Leiden']] },
      { naam: 'Cornelia Besijn', ovl: ['vóór 25 mei 1686'], tr: [['Jan Jansz Bitter'], ['Lucas Schoute']] },
      { naam: 'Jacob Besijn' }
    ] },
    { man: 3796, vrouw: 3797, kinderen: [
      { nr: 1898 },
      { naam: 'Jan Albertsz van IJsselmuijden' },
      { naam: 'Claas Albertsz van IJsselmuijden' },
      { naam: 'Geurt Albertsz van IJsselmuijden' }
    ] },
    { man: 3798, kinderen: [{ nr: 1899 }] },
    { man: 6360, vrouw: { naam: 'Tannetgen Blommaerts', geb: [null, 'Nieuwpoort, Vlaanderen'], ovl: ['vóór 1 juni 1605'] },
      tr: ['1603-10-17', 'Leiden', 'datum van de ondertrouw'], kinderen: [] },
    { man: 6360, vrouw: 6361, tr: ['1605-06-01', 'Leiden', 'datum van de ondertrouw'], kinderen: [{ nr: 3180 }] },
    { vrouw: 6363, kinderen: [{ nr: 3181 }] },
    { man: 7594, kinderen: [{ nr: 3797 }] }
  ],

  documenten: {
    nijland: {
      src: 'afbeeldingen/gezinskaart-nijland.jpg', breedte: 1500, hoogte: 1953,
      alt: 'Scan van de voor- en achterkant van de handgeschreven gezinskaart op naam van Hermanus Johannes Nijland',
      bijschrift: 'Gezinskaart van Hermanus Johannes Nijland, voor- en achterkant. Stadsarchief Amsterdam.'
    },
    bertha: {
      src: 'afbeeldingen/gezinskaart-bertha-jubels.jpg', breedte: 1500, hoogte: 1909,
      alt: 'Scan van de voor- en achterkant van de handgeschreven gezinskaart op naam van Bertha Cornelia Jubels, met alleen haarzelf erop',
      bijschrift: 'Eigen gezinskaart van Bertha Cornelia Jubels, 1932-1933, voor- en achterkant. Stadsarchief Amsterdam.'
    },
    jubels: {
      src: 'afbeeldingen/gezinskaart-jubels.jpg', breedte: 1500, hoogte: 1917,
      alt: 'Scan van de voor- en achterkant van de handgeschreven gezinskaart op naam van Johannes Jacobus Jubels, geboren in 1882',
      bijschrift: 'Gezinskaart van Johannes Jacobus Jubels (1882-1955), voor- en achterkant. Stadsarchief Amsterdam.'
    },
    jubels1854: {
      src: 'afbeeldingen/gezinskaart-jubels-1854.jpg', breedte: 1500, hoogte: 1929,
      alt: 'Scan van de voor- en achterkant van de handgeschreven gezinskaart op naam van Johannes Jacobus Jubels, geboren in 1854, met zijn vrouw en zes kinderen',
      bijschrift: 'Gezinskaart van Johannes Jacobus Jubels (1854-1931), voor- en achterkant. Stadsarchief Amsterdam.'
    },
    jurgens1847: {
      src: 'afbeeldingen/gezinskaart-jurgens-1847.jpg', breedte: 1500, hoogte: 1904,
      alt: 'Scan van de voor- en achterkant van de eerste handgeschreven gezinskaart op naam van Leendert Jurgens, met zijn vrouw, acht kinderen en een nicht',
      bijschrift: 'Eerste gezinskaart van Leendert Jurgens (1847-1931), voor- en achterkant. Stadsarchief Amsterdam.'
    },
    jurgens1847b: {
      src: 'afbeeldingen/gezinskaart-jurgens-1847-2.jpg', breedte: 1500, hoogte: 922,
      alt: 'Scan van de tweede handgeschreven gezinskaart op naam van Leendert Jurgens, met inwonende familieleden',
      bijschrift: 'Tweede gezinskaart van Leendert Jurgens, met familieleden die vanaf 1907 inwoonden. Stadsarchief Amsterdam.'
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
      src: 'afbeeldingen/gezinskaart-plijter.jpg', breedte: 1500, hoogte: 1943,
      alt: 'Scan van de voor- en achterkant van de handgeschreven gezinskaart op naam van Martinus Plijter',
      bijschrift: 'Gezinskaart van Martinus Plijter, tweede man van Geertruida Joosten, voor- en achterkant. Stadsarchief Amsterdam.'
    },
    doop1787: {
      src: 'afbeeldingen/doopboek-raalte-1787.jpg', breedte: 1540, hoogte: 370,
      alt: 'Uitsnede van een bladzijde uit het doopboek van Raalte, met de handgeschreven Latijnse inschrijving van 6 maart 1787',
      bijschrift: 'Doop van Gerrit Runneboom op 6 maart 1787, uit het rooms-katholieke doopboek van Raalte. Foto: Historische Vereniging Raalte en Henk Melenhorst, via Van Papier Naar Digitaal.'
    },
    doop1794: {
      src: 'afbeeldingen/doopboek-raalte-1794.jpg', breedte: 1590, hoogte: 310,
      alt: 'Uitsnede van een bladzijde uit het doopboek van Raalte, met de handgeschreven Latijnse inschrijving van 10 december 1794',
      bijschrift: 'Doop van Gerardus (Gradus) Nijland op 10 december 1794, uit het rooms-katholieke doopboek van Raalte. Foto: Historische Vereniging Raalte en Henk Melenhorst, via Van Papier Naar Digitaal.'
    },
    doop1790: {
      src: 'afbeeldingen/doopboek-olst-1790.jpg', breedte: 1400, hoogte: 307,
      alt: 'Uitsnede van een bladzijde uit het doopboek van de statie Boskamp bij Olst, met de handgeschreven Latijnse inschrijving van 6 oktober 1790',
      bijschrift: 'Doop van Joanna Santkamp op 6 oktober 1790, uit het rooms-katholieke doopboek van de statie Boskamp bij Olst. Collectie Overijssel. Foto: Peter Klunder, via Van Papier Naar Digitaal.'
    },
    trouw1784: {
      src: 'afbeeldingen/trouwboek-raalte-1784.jpg', breedte: 1520, hoogte: 325,
      alt: 'Uitsnede van een bladzijde uit het trouwboek van Raalte, met de handgeschreven Latijnse inschrijving van 6 juni 1784',
      bijschrift: 'Huwelijk van Wilhelmus Lamberts en Johanna Hendriks op 6 juni 1784, uit het rooms-katholieke trouwboek van Raalte. Foto: Historische Vereniging Raalte en Henk Melenhorst, via Van Papier Naar Digitaal.'
    },
    overlijden1810: {
      src: 'afbeeldingen/overlijden-raalte-1810.jpg', breedte: 1500, hoogte: 246,
      alt: 'Uitsnede van een bladzijde uit het overlijdensregister van Raalte, met de handgeschreven aangifte van 28 februari 1810',
      bijschrift: 'Aangifte van het overlijden van Janna Nijland op 28 februari 1810. Waarschijnlijk is zij Johanna Hendriks. Uit het register van aangegeven lijken van Raalte, 1806-1812. Collectie Overijssel, inventarisnummer 357. Foto: Peter Klunder, via Van Papier Naar Digitaal.'
    },
    trouw1789: {
      src:'afbeeldingen/trouwboek-colmschate-1789.jpg', breedte: 1240, hoogte: 630,
      alt: 'Uitsnede van een bladzijde uit het trouwboek van Colmschate, met de handgeschreven Latijnse inschrijving van 18 oktober 1789',
      bijschrift: 'Huwelijk van Jan Jansen Santkamp en Gerritje Jansen van de Groote Lippe op 18 oktober 1789, uit het rooms-katholieke trouwboek van Colmschate. Foto: Peter Klunder, via Van Papier Naar Digitaal.'
    },
    trouw1817: {
      src: 'afbeeldingen/trouwboek-deventer-1817.jpg', breedte: 1312, hoogte: 429,
      alt: 'Uitsnede van een bladzijde uit het trouwboek van Deventer, met de handgeschreven Latijnse inschrijving van 1 maart 1817',
      bijschrift: 'Huwelijk van Eimert Koolman en Gerarda Lipman op 1 maart 1817. Waarschijnlijk is zij Gerritje Jansen. Uit het rooms-katholieke trouwboek van Deventer. Foto: Peter Klunder, via Van Papier Naar Digitaal.'
    },
    trouw1776: {
      src: 'afbeeldingen/trouwboek-raalte-1776.jpg', breedte: 1500, hoogte: 375,
      alt: 'Uitsnede van een bladzijde uit het trouwboek van Raalte, met de handgeschreven Latijnse inschrijving van 12 mei 1776',
      bijschrift: 'Huwelijk van Gerrit, later Runneboom, en Gerritdina Schoots op 12 mei 1776, uit het rooms-katholieke trouwboek van Raalte. Foto: Historische Vereniging Raalte en Henk Melenhorst, via Van Papier Naar Digitaal.'
    },
    trouw1790: {
      src: 'afbeeldingen/trouwboek-olst-1790.jpg', breedte: 1400, hoogte: 190,
      alt: 'Uitsnede van een bladzijde uit het trouwboek van Olst, met de handgeschreven inschrijving van 8 april 1790',
      bijschrift: 'Inschrijving voor het huwelijk van Teunis Veldhuis en Maria van der Haar op 8 april 1790, uit het gereformeerde trouwboek van Olst. Collectie Overijssel. Foto: Eric Strunk of Peter Klunder, via Van Papier Naar Digitaal.'
    },
    doop1762t: {
      src: 'afbeeldingen/doopboek-olst-1762.jpg', breedte: 1400, hoogte: 142,
      alt: 'Uitsnede van twee regels uit het doopboek van Olst, met de handgeschreven inschrijvingen van 7 februari 1762',
      bijschrift: 'Doop van Tonis, zoon van Lammert Tonis, op 7 februari 1762 (onderste regel). Waarschijnlijk is hij Teunis Veldhuis. Uit het gereformeerde doopboek van Olst. Collectie Overijssel. Foto: Eric Strunk of Peter Klunder, via Van Papier Naar Digitaal.'
    },
    doop1762l: {
      src: 'afbeeldingen/doopboek-colmschate-1762.jpg', breedte: 1350, hoogte: 255,
      alt: 'Uitsnede van een bladzijde uit een afschrift van het doopboek van Colmschate, met de handgeschreven Latijnse inschrijving van 22 maart 1762',
      bijschrift: 'Doop van Gerarda Lipman op 22 maart 1762. Waarschijnlijk is zij Gerritje Jansen. Uit een oud afschrift van het rooms-katholieke doopboek van Colmschate. Foto: Peter Klunder, via Van Papier Naar Digitaal.'
    },
    trouw1760: {
      src: 'afbeeldingen/trouwboek-colmschate-1760.jpg', breedte: 1400, hoogte: 299,
      alt: 'Uitsnede van een bladzijde uit het trouwboek van Colmschate, met de handgeschreven Latijnse inschrijving van 10 augustus 1760',
      bijschrift: 'Huwelijk van Jan Lipman en Jenneke Veldkamp op 10 augustus 1760, uit het rooms-katholieke trouwboek van Colmschate. Foto: Peter Klunder, via Van Papier Naar Digitaal.'
    },
    trouw1697: {
      src: 'afbeeldingen/trouwboek-haren-1697.jpg', breedte: 1184, hoogte: 1091,
      alt: 'Uitsnede uit het trouwboek van Haren, met de handgeschreven Latijnse inschrijvingen van de ondertrouw op 5 januari en het huwelijk op 24 januari 1697',
      bijschrift: 'Ondertrouw en huwelijk van Willem Gerits en Elisabeth Aerts, 5 en 24 januari 1697, uit het trouwboek van Haren. BHIC.'
    },
    doop1700: {
      src: 'afbeeldingen/doopboek-haren-1700.jpg', breedte: 1167, hoogte: 610,
      alt: 'Uitsnede uit het doopboek van Haren, met de handgeschreven Latijnse inschrijving van 1 januari 1700',
      bijschrift: 'Doop van Arnolda, dochter van Willem Gerits, op 1 januari 1700. Waarschijnlijk is zij Arnoldina van Osch. Uit het doopboek van Haren. BHIC.'
    },
    doop1705: {
      src: 'afbeeldingen/doopboek-berghem-1705.jpg', breedte: 1320, hoogte: 471,
      alt: 'Uitsnede uit het doopboek van Berghem, met de handgeschreven Latijnse inschrijving van 1 februari 1705',
      bijschrift: 'Doop van Guilielmus, zoon van Franciscus Gerit Sebers, op 1 februari 1705. Waarschijnlijk is hij Willem van Doornik. Uit het doopboek van Berghem. BHIC.'
    },
    trouw1728: {
      src: 'afbeeldingen/trouwboek-haren-1728.jpg', breedte: 1220, hoogte: 1012,
      alt: 'Uitsnede uit het trouwboek van Haren, met de handgeschreven Latijnse inschrijvingen van de ondertrouw op 15 mei en het huwelijk op 30 mei 1728',
      bijschrift: 'Ondertrouw en huwelijk van Willem Fransen en Arnolda Willems van Oss, 15 en 30 mei 1728, uit het trouwboek van Haren. BHIC.'
    },
    begraven1728: {
      src: 'afbeeldingen/begraafboek-berghem-1728.jpg', breedte: 1165, hoogte: 491,
      alt: 'Uitsnede uit het begraafboek van Berghem, met de handgeschreven regels van juli tot september 1728',
      bijschrift: 'Begrafenis van Franciscus Gerit Sebers op 25 augustus 1728, uit het begraafboek van Berghem. BHIC.'
    },
    ondertrouw1642: {
      src: 'afbeeldingen/ondertrouw-amsterdam-1642.jpg', breedte: 1500, hoogte: 821,
      alt: 'Uitsnede uit het ondertrouwregister van Amsterdam, met de inschrijving van Jan Melisz en Sara van Mansdale en hun handtekeningen',
      bijschrift: 'Eerste ondertrouw van Jan Melisz Verkuijlen, met Sara van Mansdale, Amsterdam, 28 februari 1642. Stadsarchief Amsterdam, archief 5001, inventaris 457.'
    },
    ondertrouw1660: {
      src: 'afbeeldingen/ondertrouw-amsterdam-1660.jpg', breedte: 1500, hoogte: 836,
      alt: 'Uitsnede uit het ondertrouwregister van Amsterdam, met de inschrijving van Jan Melisz Verkuijlen en Elisabeth van IJsselmuijden en hun handtekeningen',
      bijschrift: 'Ondertrouw van Jan Melisz Verkuijlen en Elisabeth van IJsselmuijden, Amsterdam, 22 januari 1660. Stadsarchief Amsterdam, archief 5001, inventaris 480.'
    },
    ondertrouw1694: {
      src: 'afbeeldingen/ondertrouw-amsterdam-1694.jpg', breedte: 1500, hoogte: 716,
      alt: 'Uitsnede uit het ondertrouwregister van Amsterdam, met de inschrijving van David Verkuijlen en Sara van Hoboken, een aantekening in de kantlijn, zijn handtekening en haar kruisje',
      bijschrift: 'Ondertrouw van David Verkuijlen en Sara van Hoboken, Amsterdam, 8 oktober 1694. Stadsarchief Amsterdam, archief 5001, inventaris 523.'
    },
    ondertrouw1702: {
      src: 'afbeeldingen/ondertrouw-amsterdam-1702.jpg', breedte: 1500, hoogte: 827,
      alt: 'Uitsnede uit het ondertrouwregister van Amsterdam, met de inschrijving van Mangenus Andriesse en Marike Claas en twee kruisjes',
      bijschrift: 'Eerste ondertrouw van Marretje Claas, met Mangenus Andriesse, Amsterdam, 18 februari 1702. Stadsarchief Amsterdam, archief 5001, inventaris 534.'
    },
    ondertrouw1709: {
      src: 'afbeeldingen/ondertrouw-amsterdam-1709.jpg', breedte: 1500, hoogte: 746,
      alt: 'Uitsnede uit het ondertrouwregister van Amsterdam, met de inschrijving van Tjerk Ulders en Marretje Claas en twee kruisjes',
      bijschrift: 'Ondertrouw van Tjerk Ulders en Marretje Claas, Amsterdam, 5 april 1709. Stadsarchief Amsterdam, archief 5001, inventaris 706.'
    },
    ondertrouw1733: {
      src: 'afbeeldingen/ondertrouw-amsterdam-1733.jpg', breedte: 1500, hoogte: 949,
      alt: 'Uitsnede uit het ondertrouwregister van Amsterdam, met de inschrijving van Pieter Faber en Sara Verkuijlen, zijn handtekening en haar kruisje',
      bijschrift: 'Ondertrouw van Pieter Faber en Sara Verkuijlen, Amsterdam, 17 april 1733. Stadsarchief Amsterdam, archief 5001, inventaris 574.'
    },
    ondertrouw1736: {
      src: 'afbeeldingen/ondertrouw-amsterdam-1736.jpg', breedte: 1500, hoogte: 834,
      alt: 'Uitsnede uit het ondertrouwregister van Amsterdam, met de inschrijving van Willem Ranning en Elsje Tjerks, zijn kruisje en haar handtekening',
      bijschrift: 'Ondertrouw van Willem Ranning en Elsje Tjerks Haring, Amsterdam, 19 oktober 1736. Stadsarchief Amsterdam, archief 5001, inventaris 579.'
    },
    ondertrouw1769: {
      src: 'afbeeldingen/ondertrouw-amsterdam-1769.jpg', breedte: 1500, hoogte: 961,
      alt: 'Uitsnede uit het ondertrouwregister van Amsterdam, met de inschrijving van David Faber en Grietje Ranning en hun handtekeningen',
      bijschrift: 'Ondertrouw van David Faber en Margaretha (Grietje) Ranning, Amsterdam, 14 april 1769. Stadsarchief Amsterdam, archief 5001, inventaris 614.'
    },
    ondertrouw1790: {
      src: 'afbeeldingen/ondertrouw-amsterdam-1790.jpg', breedte: 1500, hoogte: 769,
      alt: 'Uitsnede uit het ondertrouwregister van Amsterdam, met de inschrijving van Willem Bosdijker en Sara Faber en hun handtekeningen',
      bijschrift: 'Ondertrouw van Sara Faber met haar eerste man, Willem Bosdijker, Amsterdam, 7 mei 1790. Stadsarchief Amsterdam, archief 5001, inventaris 758.'
    },
    doop1634: {
      src: 'afbeeldingen/doopboek-amsterdam-1634.jpg', breedte: 1500, hoogte: 147,
      alt: 'Uitsnede van twee regels uit het doopboek van de Oude Kerk in Amsterdam, met de handgeschreven inschrijving van 9 februari 1634',
      bijschrift: 'Doop van Elisabeth van IJsselmuijden op 9 februari 1634, uit het gereformeerde doopboek van de Oude Kerk in Amsterdam. Stadsarchief Amsterdam, archief 5001, inventaris 6.'
    },
    doop1671: {
      src: 'afbeeldingen/doopboek-amsterdam-1671.jpg', breedte: 1500, hoogte: 347,
      alt: 'Uitsnede uit het doopboek van de Zuiderkerk in Amsterdam, met twee handgeschreven inschrijvingen van 4 februari 1671',
      bijschrift: 'Doop van David Verkuijlen op 4 februari 1671 (onderste inschrijving), uit het gereformeerde doopboek van de Zuiderkerk in Amsterdam. Stadsarchief Amsterdam, archief 5001, inventaris 96.'
    },
    doop1702: {
      src: 'afbeeldingen/doopboek-amsterdam-1702.jpg', breedte: 1110, hoogte: 606,
      alt: 'Uitsnede uit het doopboek van de Nieuwe Kerk in Amsterdam, met de handgeschreven inschrijving van Sara, dochter van David Verkuijlen en Sara van Hoboken',
      bijschrift: 'Doop van Sara, dochter van David Verkuijlen, op 21 februari 1702. Waarschijnlijk is zij de Sara Verkuijlen die met Pieter Faber trouwde. Uit het gereformeerde doopboek van de Nieuwe Kerk in Amsterdam. Stadsarchief Amsterdam, archief 5001, inventaris 47.'
    },
    doop1710: {
      src: 'afbeeldingen/doopboek-amsterdam-1710.jpg', breedte: 962, hoogte: 577,
      alt: 'Uitsnede uit het doopboek van de Lutherse Kerk in Amsterdam, met de handgeschreven inschrijving van 18 november 1710',
      bijschrift: 'Doop van Elsje, dochter van Tjerk Ulderich, op 18 november 1710, uit het doopboek van de Lutherse Kerk in Amsterdam. Stadsarchief Amsterdam, archief 5001, inventaris 194.'
    },
    doop1738: {
      src: 'afbeeldingen/doopboek-amsterdam-1738.jpg', breedte: 1500, hoogte: 327,
      alt: 'Uitsnede uit het doopboek van de Zuiderkerk in Amsterdam, met twee handgeschreven inschrijvingen van 16 november 1738',
      bijschrift: 'Doop van Margaretha Ranning op 16 november 1738 (onderste inschrijving), uit het gereformeerde doopboek van de Zuiderkerk in Amsterdam. Stadsarchief Amsterdam, archief 5001, inventaris 101.'
    },
    doop1742: {
      src: 'afbeeldingen/doopboek-amsterdam-1742.jpg', breedte: 1500, hoogte: 203,
      alt: 'Uitsnede uit het doopboek van de Oosterkerk in Amsterdam, met de handgeschreven inschrijving van 12 augustus 1742',
      bijschrift: 'Doop van David Faber op 12 augustus 1742, uit het gereformeerde doopboek van de Oosterkerk in Amsterdam. Stadsarchief Amsterdam, archief 5001, inventaris 90.'
    },
    doop1770: {
      src: 'afbeeldingen/doopboek-amsterdam-1770.jpg', breedte: 1500, hoogte: 239,
      alt: 'Uitsnede uit het doopboek van de Oosterkerk in Amsterdam, met de handgeschreven inschrijving van 14 maart 1770',
      bijschrift: 'Doop van Sara Faber op 14 maart 1770, uit het gereformeerde doopboek van de Oosterkerk in Amsterdam. Stadsarchief Amsterdam, archief 5001, inventaris 91.'
    },
    doop1803: {
      src: 'afbeeldingen/doopboek-amsterdam-1803.jpg', breedte: 1500, hoogte: 760,
      alt: 'Uitsnede uit het doopboek van de Westerkerk in Amsterdam, met de handgeschreven inschrijving van 4 december 1803',
      bijschrift: 'Doop van Johannes Jurgens op 4 december 1803, uit het gereformeerde doopboek van de Westerkerk in Amsterdam. Stadsarchief Amsterdam, archief 5001, inventaris 114.'
    },
    begraven1682: {
      src: 'afbeeldingen/begraafboek-amsterdam-1682.jpg', breedte: 1500, hoogte: 376,
      alt: 'Uitsnede uit het begraafboek van de Oosterkerk in Amsterdam, met de handgeschreven inschrijving van 5 februari 1682 en de kosten',
      bijschrift: 'Begrafenis van Elisabeth van IJsselmuijden op 5 februari 1682, uit het begraafboek van de Oosterkerk in Amsterdam. Stadsarchief Amsterdam, archief 5001, inventaris 1086.'
    },
    overleden1813: {
      src: 'afbeeldingen/overlijden-megen-1813.jpg', breedte: 1500, hoogte: 2029,
      alt: 'Scan van de Franstalige overlijdensakte van Jeanne van Doornik, deels gedrukt en deels met de hand ingevuld',
      bijschrift: 'Overlijdensakte van Joanna van Doornick, Megen, 6 juni 1813, in het Frans. Haar ouders staan erin. BHIC.'
    },
    huwelijk1816: {
      src: 'afbeeldingen/huwelijk-amsterdam-1816.jpg', breedte: 1500, hoogte: 2078,
      alt: 'Scan van de huwelijksakte van Willem Jubels en Pieternella Christina Hoogendorp, met handtekeningen onderaan',
      bijschrift: 'Huwelijksakte van Willem Jubels en Pieternella Christina Hoogendorp, Amsterdam, 11 december 1816. Noord-Hollands Archief.'
    },
    huwelijk1824: {
      src: 'afbeeldingen/huwelijk-amsterdam-1824.jpg', breedte: 1500, hoogte: 2163,
      alt: 'Scan van de huwelijksakte van Jan Theodorus Beekman en Jannetje Swart, met handtekeningen onderaan',
      bijschrift: 'Huwelijksakte van Jan Theodorus Beekman en Jannetje Swart, Amsterdam, 10 november 1824. Noord-Hollands Archief.'
    },
    huwelijk1826: {
      src: 'afbeeldingen/huwelijk-amsterdam-1826.jpg', breedte: 1500, hoogte: 2108,
      alt: 'Scan van de huwelijksakte van Jakop Fieliep van der Nolden en Grietje Dekker, met handtekeningen onderaan',
      bijschrift: 'Huwelijksakte van Jakop Filiep van der Nolden en Grietje Dekker, Amsterdam, 27 december 1826. Noord-Hollands Archief.'
    },
    huwelijk1829: {
      src: 'afbeeldingen/huwelijk-amsterdam-1829.jpg', breedte: 1500, hoogte: 2148,
      alt: 'Scan van de huwelijksakte van Hermann Henrich Grotjohann en Geertruij Haselaar, met handtekeningen onderaan',
      bijschrift: 'Huwelijksakte van Hermann Henrich Grotjohann en Geertruij Haselaar, Amsterdam, 25 maart 1829. Noord-Hollands Archief.'
    },
    huwelijk1840: {
      src: 'afbeeldingen/huwelijk-amsterdam-1840.jpg', breedte: 1500, hoogte: 2130,
      alt: 'Scan van de huwelijksakte van Johannes Jurgens en Anna Margaretha Dresselhuis, met handtekeningen onderaan',
      bijschrift: 'Huwelijksakte van Johannes Jurgens en Anna Margaretha Dresselhuis, Amsterdam, 30 september 1840. Noord-Hollands Archief.'
    },
    huwelijk1847: {
      src: 'afbeeldingen/huwelijk-amsterdam-1847.jpg', breedte: 1500, hoogte: 2444,
      alt: 'Scan van de huwelijksakte van Willem Jubels en Adriana Maria Kok, met handtekeningen onderaan',
      bijschrift: 'Huwelijksakte van Willem Jubels en Adriana Maria Kok, Amsterdam, 25 augustus 1847. Noord-Hollands Archief.'
    },
    huwelijk1853: {
      src: 'afbeeldingen/huwelijk-amsterdam-1853.jpg', breedte: 1500, hoogte: 2414,
      alt: 'Scan van de huwelijksakte van Dirk Beekman en Suzanna Maria Visser, met handtekeningen onderaan',
      bijschrift: 'Huwelijksakte van Dirk Beekman en Suzanna Maria Visser, Amsterdam, 23 november 1853. Noord-Hollands Archief.'
    },
    huwelijk1873: {
      src: 'afbeeldingen/huwelijk-amsterdam-1873.jpg', breedte: 1500, hoogte: 2429,
      alt: 'Scan van de huwelijksakte van Leendert Jurgens en Sophia Wilhelmina van der Nolden, met een verbetering en handtekeningen in de kantlijn',
      bijschrift: 'Huwelijksakte van Leendert Jurgens en Sophia Wilhelmina van der Nolden, Amsterdam, 10 september 1873. Noord-Hollands Archief.'
    },
    huwelijk1879: {
      src: 'afbeeldingen/huwelijk-amsterdam-1879.jpg', breedte: 1500, hoogte: 2358,
      alt: 'Scan van de huwelijksakte van Johannes Jacobus Jubels en Maria Susanna Beekman, met handtekeningen onderaan',
      bijschrift: 'Huwelijksakte van Johannes Jacobus Jubels en Maria Susanna Beekman, Amsterdam, 30 juli 1879. Noord-Hollands Archief.'
    },
    huwelijk1904: {
      src: 'afbeeldingen/huwelijk-amsterdam-1904.jpg', breedte: 1500, hoogte: 2415,
      alt: 'Scan van de huwelijksakte van Johannes Jacobus Jubels en Maria Sophia Jurgens, met een blauw zegel en de handtekeningen van het paar en hun ouders',
      bijschrift: 'Huwelijksakte van Johannes Jacobus Jubels en Maria Sophia Jurgens, Amsterdam, 28 december 1904. Noord-Hollands Archief.'
    },
    huwelijk1934: {
      src: 'afbeeldingen/huwelijk-amsterdam-1934.jpg', breedte: 1500, hoogte: 2368,
      alt: 'Scan van de huwelijksakte van Hermanus Johannes Nijland en Bertha Cornelia Jubels, met de handtekeningen van het paar, zijn moeder en haar ouders',
      bijschrift: 'Huwelijksakte van Herman Nijland en Bertha Jubels, Amsterdam, 9 mei 1934. Noord-Hollands Archief.'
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
    put: ['Put', 'OYYV7IFOKXKH5KYHCLUR6GQ5JGARF5Y'],
    smitsarts: ['Smits-Arts', 'OYYV7G4RSIXEJVVAGOHPRW7KZQX7JWA'],
    vandoesburg: ['Van Doesburg', 'OYYV7B3NIHDPSVJISRTGXHYYXTYKPNY'],
    vankooten: ['Van Kooten', 'OYYV7A4PC5AGRAHXL446CFN7RWJYD6Q'],
    vanlaun: ['Van Laun', 'OYYV7WKLVJ56OIUBPJGSI3DLZPNFRGY'],
    wettenkaskens: ['Wetten - Kaskens', 'OYYV7GYUMXU6RTEFCOVCFGAGE7B75TY'],
    zanden: ['Zanden', 'OYYV66R2PJRYVT2LTZKXE3XLYJMNSJA']
  },

  bronnen: {
    mh2: ['Stamboom ‘Kwartierstaat Nijland’', 'https://www.myheritage.nl/family-trees/martin/OYYV7F7T4R5UQQY5BAG64MWXEAHFBRI?familyTreeID=2'],
    gkn: ['Gezinskaart Hermanus Johannes Nijland (archief 5422, inventaris 1075)', 'https://archief.amsterdam/indexen/deeds/98533445-78b6-56a3-e053-b784100ade19'],
    gkj: ['Gezinskaart Johannes Jacobus Jubels (archief 5422, inventaris 704)', 'https://archief.amsterdam/indexen/deeds/98533441-5c62-56a3-e053-b784100ade19'],
    gkb: ['Gezinskaart Bertha Cornelia Jubels (archief 5422, inventaris 704)', 'https://archief.amsterdam/indexen/deeds/9853344e-6196-56a3-e053-b784100ade19'],
    gkj54: ['Gezinskaart Johannes Jacobus Jubels, geboren in 1854 (archief 5422, inventaris 704)', 'https://archief.amsterdam/indexen/deeds/9853343f-8042-56a3-e053-b784100ade19'],
    gkl: ['Gezinskaarten Leendert Jurgens (archief 5422, inventaris 705)', 'https://archief.amsterdam/indexen/deeds/98533448-cd92-56a3-e053-b784100ade19'],
    gkp: ['Gezinskaart Martinus Plijter (archief 5422, inventaris 1148)', 'https://archief.amsterdam/indexen/deeds/9853343e-1c36-56a3-e053-b784100ade19'],
    ak6: ['Archiefkaart Johannes Jacobus Jubels (archief 30238, inventaris 402)', 'https://archief.amsterdam/indexen/deeds/98533421-4156-56a3-e053-b784100ade19'],
    ak7: ['Archiefkaart Maria Sophia Jurgens (archief 30238, inventaris 1534)', 'https://archief.amsterdam/indexen/deeds/985333df-3b71-56a3-e053-b784100ade19'],
    br12a: ['Bevolkingsregister 1874-1893, Wagenaarstraat 129 (archief 5000, inventaris 2252)', 'https://archief.amsterdam/indexen/deeds/e778f47f-9169-40a4-a74f-af8a866f84ea'],
    br12b: ['Bevolkingsregister 1874-1893, Nieuwe Leliestraat 164 (archief 5000, inventaris 1905)', 'https://archief.amsterdam/indexen/deeds/cffba0b1-d0ae-4841-8343-bfb9e6c3455f'],
    br12c: ['Bevolkingsregister 1874-1893, Nieuwe Leliestraat 194 (archief 5000, inventaris 1905)', 'https://archief.amsterdam/indexen/deeds/df06309c-72dc-4f88-8c0e-2b85393ae308'],
    br12d: ['Bevolkingsregister 1874-1893, Marnixstraat 279 (archief 5000, inventaris 1957)', 'https://archief.amsterdam/indexen/deeds/a4be20db-7e4a-42d8-9f0a-0d35ed0ea09b'],
    br15a: ['Bevolkingsregister 1851-1853, Rozengracht, gezin Grotjohann (archief 5000, inventaris 701)', 'https://archief.amsterdam/indexen/deeds/70dd040a-ed1b-4ceb-8705-52faf1013008'],
    br15b: ['Bevolkingsregister 1853-1863, Boomstraat 604 (archief 5000, inventaris 866)', 'https://archief.amsterdam/indexen/deeds/d5a22388-0937-4bf5-9608-7722cddc506b'],
    br24: ['Bevolkingsregister 1853-1863, Anjelierstraat 506 (archief 5000, inventaris 835)', 'https://archief.amsterdam/indexen/deeds/8e5876fd-b3d6-4705-b0ea-24bf456ac8f3'],
    br26: ['Bevolkingsregister 1853-1863, Anjelierstraat 508 (archief 5000, inventaris 835)', 'https://archief.amsterdam/indexen/deeds/3d0a9683-1a8b-4d80-bb70-edca7461ee5f'],
    br30a: ['Bevolkingsregister 1853-1863, Lindenstraat 404 (archief 5000, inventaris 857)', 'https://archief.amsterdam/indexen/deeds/2b0208ae-2999-415a-a9bb-10d4f90e7c7a'],
    br30b: ['Bevolkingsregister 1853-1863, Tweede Boomdwarsstraat 390 (archief 5000, inventaris 863)', 'https://archief.amsterdam/indexen/deeds/a5459272-f8e3-4be0-ac76-607f00995526'],
    br30c: ['Bevolkingsregister 1874-1893, Tweede Boomdwarsstraat 2 (archief 5000, inventaris 1615)', 'https://archief.amsterdam/indexen/deeds/f6e09c3b-3154-487c-aa53-bcb75d8b626d'],
    br30d: ['Bevolkingsregister Sloten, Baarsjes D 44 (archief 5008, inventaris 3)', 'https://archief.amsterdam/indexen/deeds/98533467-6103-56a3-e053-b784100ade19'],
    br30e: ['Bevolkingsregister Sloten, met het overlijden van Nicolaas van der Nolden (archief 5008, inventaris 11)', 'https://archief.amsterdam/indexen/deeds/9853346e-3df7-56a3-e053-b784100ade19'],
    br62: ['Bevolkingsregister 1853-1863, Rozengracht 210 (archief 5000, inventaris 703)', 'https://archief.amsterdam/indexen/deeds/a1c76148-df62-45d8-9053-b13a53106e3b'],
    br62b: ['Bevolkingsregister 1853-1863, Lijnbaansgracht 333 (archief 5000, inventaris 696)', 'https://archief.amsterdam/indexen/deeds/2a18da72-cea0-434b-bca7-553d2c8a68cd'],
    br62c: ['Bevolkingsregister 1853-1863, Bloemstraat 154 (archief 5000, inventaris 690)', 'https://archief.amsterdam/indexen/deeds/2a63e9b2-dff7-4313-b3b7-bd9c125d08e0'],
    br62d: ['Bevolkingsregister 1853-1863, Tweede Rozendwarsstraat 174 (archief 5000, inventaris 703)', 'https://archief.amsterdam/indexen/deeds/5c2ad655-f234-450b-bf21-a962699ff7ba'],
    od24: ['Bevolkingsregister, overgenomen delen, Willem Jubels (archief 5416, inventaris 34)', 'https://archief.amsterdam/indexen/deeds/651a8ab6-f744-451a-add7-9895f1412b56'],
    od26: ['Bevolkingsregister, overgenomen delen, Dirk Beekman (archief 5416, inventaris 62)', 'https://archief.amsterdam/indexen/deeds/077a65f2-04ab-4940-ae5f-10c4a9c09475'],
    mil6: ['Militieregister Johannes Jacobus Jubels, geboren in 1882 (archief 5182, inventaris 4365)', 'https://archief.amsterdam/indexen/deeds/98533454-288e-56a3-e053-b784100ade19'],
    mil12: ['Militieregister Johannes Jacobus Jubels, geboren in 1854 (archief 5182, inventaris 4309)', 'https://archief.amsterdam/indexen/deeds/9853345a-c09c-56a3-e053-b784100ade19'],
    mil14: ['Militieregister Leendert Jurgens (archief 5182, inventaris 4296)', 'https://archief.amsterdam/indexen/deeds/9853345a-b53e-56a3-e053-b784100ade19'],
    mil24: ['Militieregister Willem Jubels (archief 5182, inventaris 4081)', 'https://archief.amsterdam/indexen/deeds/98533459-2c78-56a3-e053-b784100ade19'],
    mil26: ['Militieregister Dirk Beekman (archief 5182, inventaris 4111)', 'https://archief.amsterdam/indexen/deeds/98533456-780a-56a3-e053-b784100ade19'],
    pat12: ['Patiëntenregister Binnengasthuis, Johannes Jacobus Jubels, juli 1878 (archief 5268, inventaris 2567)', 'https://archief.amsterdam/indexen/deeds/6af55769-e1c8-4ba1-ad34-77b37c4e5024'],
    pat26a: ['Patiëntenregister Binnengasthuis, Dirk Beekman, maart-mei 1889 (archief 5268, inventaris 2589)', 'https://archief.amsterdam/indexen/deeds/cc30731c-4081-4ad1-8349-c452983621be'],
    pat26b: ['Patiëntenregister Binnengasthuis, Dirk Beekman, november 1897-januari 1898 (archief 5268, inventaris 2607)', 'https://archief.amsterdam/indexen/deeds/63cb5f44-66e1-4140-a70c-6cdc9e94a2a7'],
    pat27: ['Patiëntenregister Binnengasthuis, Susanna Maria Visser, januari-februari 1866 (archief 5268, inventaris 2544)', 'https://archief.amsterdam/indexen/deeds/2a066a64-a649-4990-9043-17d7a474442d'],
    pat30: ['Patiëntenregister Buitengasthuis, Nicolaas van der Nolden, oktober 1885 (archief 5268, inventaris 2491)', 'https://archief.amsterdam/indexen/deeds/f3cd1c8c-5475-4e37-91ae-5c9f1ece71b2'],
    pat48a: ['Patiëntenregister Buitengasthuis, Willem Jubels, september 1819 (archief 5268, inventaris 2425)', 'https://archief.amsterdam/indexen/deeds/a7792d5d-426f-47b5-9e6d-7c2fc12b9b3e'],
    pat48b: ['Patiëntenregister Buitengasthuis, Willem Jubels, oktober-november 1819 (archief 5268, inventaris 2425)', 'https://archief.amsterdam/indexen/deeds/fa509f90-f5e6-42a6-9f54-294693f229ea'],
    arm24: ['Armenzorg Huiszittenhuizen, gezin Jubels-Kok, 1854-1863 (archief 349, inventaris 869)', 'https://archief.amsterdam/indexen/deeds/8ab95b1b-0dca-481d-a74f-47f7cdcf2400'],
    arm29: ['Armenzorg Huiszittenhuizen, gezin Jurgens-Dresselhuis, 1840-1855 (archief 349, inventaris 867)', 'https://archief.amsterdam/indexen/deeds/f24d2c69-30d7-4339-8351-05af462f22d9'],
    arm53: ['Armenzorg Huiszittenhuizen, gezin Beekman-Swart, 1827-1853 (archief 349, inventaris 868)', 'https://archief.amsterdam/indexen/deeds/b9873913-f0cf-4007-8571-41fb66fdce6a'],
    arm54: ['Armenzorg Huiszittenhuizen, Johannes Visser, 1847-1848 (archief 349, inventaris 868)', 'https://archief.amsterdam/indexen/deeds/800b2c09-0634-423a-86e2-4bb88b35c362'],
    arm55: ['Armenzorg Huiszittenhuizen, gezin Visser-van der Droog, 1834-1847 (archief 349, inventaris 867)', 'https://archief.amsterdam/indexen/deeds/aa73b571-5fa2-4081-a6d4-70def9ad533c'],
    arm107: ['Armenzorg Huiszittenhuizen, gezin Swart-Boekstal, 1806-1817 (archief 349, inventaris 865)', 'https://archief.amsterdam/indexen/deeds/308f8e84-4aa8-4115-a6e2-3bb5e94c83be'],
    boe49: ['Boedelpapieren Pieternella Christina Hoogendorp, Diaconieweeshuis, 1840 (archief 446, inventaris 594)', 'https://archief.amsterdam/indexen/deeds/99e580fa-0844-6cd7-e053-b784100a0240'],
    boe62: ['Boedelpapieren Hermann Henrich Grotjohann, Diaconieweeshuis, 1857 (archief 446, inventaris 616)', 'https://archief.amsterdam/indexen/deeds/99e87e10-ed11-2bb2-e053-b784100a6a2e'],
    ot96: ['Ondertrouw Jubels × Kleijsen, Amsterdam 14-4-1797 (archief 5001, inventaris 642)', 'https://archief.amsterdam/indexen/deeds/0b98a2d4-4b53-4db6-9820-114d4ff33947'],
    ot104: ['Ondertrouw Beekman × Prans, Amsterdam 19-11-1784 (archief 5001, inventaris 754)', 'https://archief.amsterdam/indexen/deeds/9e564a8a-862a-483a-883e-0ce4eba3b943'],
    ot106: ['Ondertrouw Swart × Boekstal, Amsterdam 5-5-1797 (archief 5001, inventaris 642)', 'https://archief.amsterdam/indexen/deeds/34e150b1-2782-4f0b-a817-3e9cd7bd69e8'],
    d1793: ['Doop Isaak Sierag en Pieternella Christina Hoogendorp, Noorderkerk, Amsterdam 23-1-1793 (archief 5001, inventaris 85)', 'https://archief.amsterdam/indexen/deeds/88660b1a-955b-4a95-b14f-0eb7298d0c44'],
    ot59: ['Ondertrouw Bosdijker × Faber, Amsterdam 7-5-1790 (archief 5001, inventaris 758)', 'https://www.openarchieven.nl/saa:02ce686d-46c5-4cb3-9968-af0460da55b5'],
    ot118: ['Ondertrouw Faber × Ranning, Amsterdam 14-4-1769 (archief 5001, inventaris 614)', 'https://www.openarchieven.nl/saa:6f90005b-8fc6-43c8-89f7-ebf2d98ad323'],
    ot236: ['Ondertrouw Faber × Verkuijlen, Amsterdam 17-4-1733 (archief 5001, inventaris 574)', 'https://www.openarchieven.nl/saa:239d304f-5d85-41bf-934e-ccb726e2c685'],
    ot238: ['Ondertrouw Ranning × Tjerks, Amsterdam 19-10-1736 (archief 5001, inventaris 579)', 'https://www.openarchieven.nl/saa:07744c9c-62b0-48e8-92df-9c1a07868503'],
    ot474: ['Ondertrouw Verkuijlen × van Hoboken, Amsterdam 8-10-1694 (archief 5001, inventaris 523)', 'https://www.openarchieven.nl/saa:bbcf48a7-4484-45aa-9557-7a0e0f5c2a57'],
    ot478: ['Ondertrouw Ulders × Claas, Amsterdam 5-4-1709 (archief 5001, inventaris 706)', 'https://www.openarchieven.nl/saa:f10b1d53-957b-4cc6-9ac9-8936bf1b450a'],
    ot479: ['Ondertrouw Andriesse × Claas, Amsterdam 18-2-1702 (archief 5001, inventaris 534)', 'https://www.openarchieven.nl/saa:73a8af66-a808-4cb6-981b-2413226ebe11'],
    ot948: ['Ondertrouw Verkuijlen × van IJsselmuijden, Amsterdam 22-1-1660 (archief 5001, inventaris 480)', 'https://www.openarchieven.nl/saa:742e1696-8739-4dd2-8af5-d174fb35867f'],
    ot1642: ['Ondertrouw Melisz × van Mansdale, Amsterdam 28-2-1642 (archief 5001, inventaris 457)', 'https://www.openarchieven.nl/saa:775c0e49-f105-41cd-85e9-aec1f03d2453'],
    ot1669: ['Ondertrouw Meijnderts × van IJsselmuijden, Amsterdam 7-9-1669', 'https://www.openarchieven.nl/saa:76fa82a7-b327-4fa2-97d7-b809d5570d55'],
    ot1726: ['Ondertrouw Wielinga × Verkuijlen, Amsterdam 18-10-1726 (archief 5001, inventaris 565)', 'https://www.openarchieven.nl/saa:9e4c06d3-51cf-4585-8267-30c98f04825f'],
    ot1735: ['Ondertrouw Ranning × Uurling, Amsterdam 13-5-1735 (archief 5001, inventaris 577)', 'https://www.openarchieven.nl/saa:ef31d5ee-cf08-42c7-b9c9-44efe747e7ce'],
    ot1765: ['Ondertrouw Brent × Ranning, Amsterdam 7-6-1765', 'https://www.openarchieven.nl/saa:a9a49a55-5e1b-4c4b-bad1-dd9bc4ec66f7'],
    ot1767: ['Ondertrouw Baalen × Ranning, Amsterdam 8-5-1767', 'https://www.openarchieven.nl/saa:f7763767-73ea-44fe-9727-01f00ad5acee'],
    ad1634: ['Doop Elisabeth van IJsselmuijden, Oude Kerk, Amsterdam 9-2-1634 (archief 5001, inventaris 6)', 'https://www.openarchieven.nl/saa:dec4bbd8-7545-4386-b2b4-709597bcf3f5'],
    ad1647: ['Doop Aeltje van IJsselmuijden, Oude Kerk, Amsterdam 3-3-1647', 'https://www.openarchieven.nl/saa:0cd2c4c6-24ae-4aef-b034-979d1bcb62d9'],
    ad1649: ['Doop Claas van IJsselmuijden, Nieuwe Kerk, Amsterdam 10-10-1649 (archief 5001, inventaris 43)', 'https://www.openarchieven.nl/saa:c39b8121-f700-4573-b5b9-f55baa485f02'],
    ad1671: ['Doop David Verkuijlen, Zuiderkerk, Amsterdam 4-2-1671 (archief 5001, inventaris 96)', 'https://www.openarchieven.nl/saa:401d07f0-c5ed-4d93-9593-140e47782012'],
    ad1682: ['Doop Elisabet Verkuijlen, Oosterkerk, Amsterdam 26-1-1682', 'https://www.openarchieven.nl/saa:e9548067-7674-45c5-a0af-b107731ddc3c'],
    ad1702: ['Doop Sara Verkuijlen, Nieuwe Kerk, Amsterdam 21-2-1702 (archief 5001, inventaris 47)', 'https://www.openarchieven.nl/saa:e1281362-6fb7-4738-8b5b-b4d4bfb92ca1'],
    ad1702c: ['Doop Christina, dochter van Mangenus Andriesse, Lutherse Kerk, Amsterdam 8-11-1702', 'https://www.openarchieven.nl/saa:da7f240c-164e-44ac-a5c9-fa5b19138f09'],
    ad1704: ['Doop Catharina, dochter van Mangenus Andriesse, Lutherse Kerk, Amsterdam 16-11-1704', 'https://www.openarchieven.nl/saa:173180f4-c08b-4df7-8e09-46a79b5327fc'],
    ad1710: ['Doop Elsje, dochter van Tjerk Ulderich, Lutherse Kerk, Amsterdam 18-11-1710 (archief 5001, inventaris 194)', 'https://www.openarchieven.nl/saa:99984213-a7c6-4d19-827c-f7ece8370312'],
    ad1714: ['Doop Claas, zoon van Tjerk Ulderich, Lutherse Kerk, Amsterdam 24-4-1714 (archief 5001, inventaris 198)', 'https://www.openarchieven.nl/saa:19c185fe-9295-4f50-ae74-eb8d0c94d92b'],
    ad1731: ['Doop van een kind van Cornelis de Bruijn, met Elsje en Claas Haring als getuigen, Amsterdam 23-8-1731', 'https://www.openarchieven.nl/saa:dff91afb-bb47-49e4-b01d-84b620aac733'],
    ad1734: ['Doop Jacobus Faber, Zuiderkerk, Amsterdam 17-2-1734', 'https://www.openarchieven.nl/saa:943d0c32-6060-4c8f-900f-3d1e45794949'],
    ad1735: ['Doop Jurrian, zoon van Hendrik Ranning, Amsterdam 2-10-1735', 'https://www.openarchieven.nl/saa:9e3229ee-90a7-4d5c-8b11-9dd6fd6daece'],
    ad1736: ['Doop van de eerste David Faber, Amsterdam 25-12-1736', 'https://www.openarchieven.nl/saa:54db9d6e-c123-496a-ab22-564a2edf6519'],
    ad1737: ['Doop Jurian Ranning, Nieuwe Kerk, Amsterdam 28-7-1737 (archief 5001, inventaris 52)', 'https://www.openarchieven.nl/saa:f59497d6-3067-42aa-a48c-c563a1422688'],
    ad1738: ['Doop Margaretha Ranning, Zuiderkerk, Amsterdam 16-11-1738 (archief 5001, inventaris 101)', 'https://www.openarchieven.nl/saa:4e4a4661-50e1-4366-a78c-b378230bb108'],
    ad1738f: ['Doop Antje Faber, Amstelkerk, Amsterdam 4-12-1738', 'https://www.openarchieven.nl/saa:960d5bd4-3d3e-4a0a-8712-7de1fa25d7b8'],
    ad1740: ['Doop Catharina Ranning, Zuiderkerk, Amsterdam 28-8-1740 (archief 5001, inventaris 101)', 'https://www.openarchieven.nl/saa:933d9178-1167-412d-84b6-c5eec72552ea'],
    ad1742: ['Doop David Faber, Oosterkerk, Amsterdam 12-8-1742 (archief 5001, inventaris 90)', 'https://www.openarchieven.nl/saa:3a69778e-441e-45b8-9f99-2491ca3a614d'],
    ad1742t: ['Doop Tjerk Ranning, Oude Kerk, Amsterdam 26-10-1742 (archief 5001, inventaris 24)', 'https://www.openarchieven.nl/saa:72604ddf-0376-4007-924d-77a99ef6d3c5'],
    ad1744: ['Doop Pieternelletje Ranning, Oude Kerk, Amsterdam 1-11-1744 (archief 5001, inventaris 24)', 'https://www.openarchieven.nl/saa:06b6094b-ff37-40c8-b597-324a85e96814'],
    ad1745: ['Doop Sara Faber, Oosterkerk, Amsterdam 31-1-1745', 'https://www.openarchieven.nl/saa:12c752ce-1f2e-4889-a51e-3473cdeb161a'],
    ad1750: ['Doop van een kind van Claas Haring, Amsterdam 3-1-1750', 'https://www.openarchieven.nl/saa:af2ab5fb-85c7-4e37-b243-67bc635b813a'],
    ad1770: ['Doop Sara Faber, Oosterkerk, Amsterdam 14-3-1770 (archief 5001, inventaris 91)', 'https://www.openarchieven.nl/saa:65d552cc-7a38-404f-b2a9-2f0020991dc3'],
    ad1771: ['Doop Willem Faber, Zuiderkerk, Amsterdam 18-8-1771', 'https://www.openarchieven.nl/saa:faa7b22a-3d1f-4dfd-9c7a-51d10b71f97f'],
    ad1775: ['Doop Pieter Faber, Oudezijds Kapel, Amsterdam 6-8-1775', 'https://www.openarchieven.nl/saa:5bb24cbf-b9ec-44d9-a268-5843f00247ea'],
    ad1791: ['Doop Engelina Bosdijker, Nieuwe Kerk, Amsterdam 4-5-1791 (archief 5001, inventaris 59)', 'https://www.openarchieven.nl/saa:91f25e51-c775-47c7-a9a3-a33476f317ad'],
    ad1803: ['Doop Johannes Jurgens, Westerkerk, Amsterdam 4-12-1803 (archief 5001, inventaris 114)', 'https://www.openarchieven.nl/saa:36e65430-3b4f-461c-88ee-ac0aa26d1e6b'],
    ab1670: ['Begrafenis Albert van IJsselmuijden, Nieuwezijds Kapel, Amsterdam 30-9-1670 (archief 5001, inventaris 1068; mogelijk deze persoon)', 'https://www.openarchieven.nl/saa:5f896da1-790d-4e5c-bf1f-a7393a23f38e'],
    ab1682: ['Begrafenis Elisabeth van IJsselmuijden, Oosterkerk, Amsterdam 5-2-1682 (archief 5001, inventaris 1086)', 'https://www.openarchieven.nl/saa:9eaaab87-cc02-448d-a204-6220cd4e349d'],
    ab1793: ['Begrafenis Willem Bosdijker, Amsterdam 27-8-1793', 'https://www.openarchieven.nl/saa:8988751e-aadd-48e8-9837-f3ffac676f7c'],
    ab1793r: ['Begrafenis Willem Ranning, Sint-Anthonieskerkhof, Amsterdam 7-4-1793 (mogelijk deze persoon)', 'https://www.openarchieven.nl/saa:04386f81-321b-4ea2-919a-a7a9df554e6d'],
    na1656: ['Koop van een huis aan de Prinsengracht door Jan Melisz Verkuijlen, Amsterdam 19-10-1656, notaris Joris de Wijse', 'https://www.openarchieven.nl/saa:b21a5c6d-46ad-6a83-e053-b784100a6e32'],
    na1698: ['Verklaring over de nazaten van Geurt Wouters, Amsterdam 8-3-1698, notaris David des Pommare (archief 5075, inventaris 6933)', 'https://www.openarchieven.nl/saa:9d6d21e1-3594-666d-e053-b784100a1840'],
    na1745: ['Verklaring over de familie van Frederik Ranning, Amsterdam 26-1-1745, notaris Benjamin Phaff (archief 5075, inventaris 10231)', 'https://www.openarchieven.nl/saa:a3cb51cc-7ed2-50ee-e053-b784100a6caf'],
    na1779: ['Testament Willem Ranning en Elsje Haring, Amsterdam 17-10-1779, notaris Abraham Meijsenheijm (archief 5075, inventaris 16432)', 'https://www.openarchieven.nl/saa:ec1346cc-982f-1855-d9ce-416bfd09885c'],
    kw1642: ['Koop van een huis aan de Blauwburgwal door Albert van IJsselmuijden en Joris Hendricksz van Stamhorst, Amsterdam 19-5-1642', 'https://www.openarchieven.nl/saa:03fa1cea-80da-4873-9684-3559f235becb'],
    kw1645: ['Koop door Joris Hendricksz van Stamhorst, Amsterdam 12-5-1645', 'https://www.openarchieven.nl/saa:8c1bc7de-838a-40d0-a70b-988607f86408'],
    kw1648: ['Verkoop van een half huis aan de Blauwburgwal door de erven van Joris van Stamhorst, Amsterdam 3-1-1648', 'https://www.openarchieven.nl/saa:78fdb94b-c2a6-4e92-a9a3-0854b70ad05f'],
    kw1677: ['Verkoop van een pakhuis aan de Prinsengracht door Jan Melisz Verkuijlen, Amsterdam 14-12-1677', 'https://www.openarchieven.nl/saa:95f16581-f052-4861-8af7-1afcac680c46'],
    kw1788a: ['Koop van een huis in de Grote Wittenburgerstraat door Jacob en David Faber, Amsterdam 26-2-1788 (archief 5062, inventaris 162)', 'https://www.openarchieven.nl/saa:bf489426-6bf2-4a60-980c-6f239cdca8ec'],
    kw1788b: ['Koop van een half huis in de Grote Wittenburgerstraat door David Faber, Amsterdam 19-11-1788', 'https://www.openarchieven.nl/saa:69738c00-52ff-49eb-8877-54feb02631bb'],
    h1819b: ['Huwelijk van der Horst × Bosdijker, Amsterdam 4-8-1819', 'https://www.openarchieven.nl/nha:780C6FA2-AF7C-4D7D-A9C2-6E2386A4BA93'],
    o1820: ['Overlijden Sara Faber, Sloten 13-6-1820', 'https://www.openarchieven.nl/nha:D19A7A26-3A3A-4FBF-BC73-1073CEE8D4A5'],
    o1821a: ['Overlijden Jan Dresselhuis, Sloten 6-1-1821', 'https://www.openarchieven.nl/nha:262136F2-C6AC-4607-B24D-748DE429AF76'],
    o1821b: ['Overlijden Johanna Dresselhuis, Sloten 18-1-1821', 'https://www.openarchieven.nl/nha:1948046D-9119-446E-A57A-AC5BE0897F48'],
    o1821c: ['Overlijden Frans Wilhelm Dresselhuis, Sloten 19-1-1821', 'https://www.openarchieven.nl/nha:1842C4A8-54BD-4BF8-87A1-1236DD01D5BE'],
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
    h1860: ['Huwelijk Schainck × Grotjohann (dochter Matje), Amsterdam 1-2-1860', 'https://www.openarchieven.nl/nha:59093963-CC5E-4F02-A8C6-AD3496509822'],
    h1857: ['Huwelijk Grotjohann × Dibbink, Amsterdam 4-2-1857', 'https://www.openarchieven.nl/nha:1EF43626-661D-4F01-9C4B-CFCDA53BCC9F'],
    h1854: ['Huwelijk van der Nolden × Kijser, Amsterdam 24-5-1854', 'https://www.openarchieven.nl/nha:F4CF3587-840F-4027-AA9B-79966E96739B'],
    h1854t: ['Huwelijk Grotjohann × Torley, Amsterdam 17-5-1854', 'https://www.openarchieven.nl/nha:B68E92C0-3B7C-4C32-92A9-74A75DE1E517'],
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
    h1829: ['Huwelijk Grotjohann × Haselaar, Amsterdam 25-3-1829', 'https://www.openarchieven.nl/nha:E15E982D-C76E-45EA-B85F-0FB13C6AA7A1'],
    h1826: ['Huwelijk van der Nolden × Dekker, Amsterdam 27-12-1826', 'https://www.openarchieven.nl/nha:F25244E5-435C-40A3-A559-5020A8D17B3C'],
    g1828: ['Geboorte Jan Nijland, Deventer 17-6-1828', 'https://www.openarchieven.nl/hco:EFE0366D-189E-4E39-9B9B-C50155C3B199'],
    h1824: ['Huwelijk Beekman × Swart, Amsterdam 10-11-1824', 'https://www.openarchieven.nl/nha:0E33FA01-1211-47A0-9405-C440E2CFC3EE'],
    h1823: ['Huwelijk Runneboom (Keijzer) × Veldhuis, Wijhe 8-1-1823', 'https://www.openarchieven.nl/hco:62456E5D-A1EF-4755-9B17-E16FB601B0E9'],
    h1820: ['Huwelijk Nijland × Santkamp, Deventer 3-5-1820', 'https://www.openarchieven.nl/hco:86CED6F3-4E86-4423-99CF-B07A07FFC476'],
    h1816: ['Huwelijk Jubels × Hoogendorp, Amsterdam 11-12-1816', 'https://www.openarchieven.nl/nha:012C2768-D2A1-45F7-B510-F12B377625C2'],
    br11: ['Bevolkingsregister Deventer, Wilhelmina van den Boogaard', 'https://www.openarchieven.nl/dev:8CF90A4D-1461-4DB0-B834-79407E3F4A74'],
    o1863: ['Overlijden Alagonda van den Boogaard, Appeltern 5-8-1863', 'https://www.openarchieven.nl/gld:80B53098-6587-44BE-B112-BFAB88AF94C6'],
    o1850: ['Overlijden Hermina van der Heijden, Appeltern 10-6-1850', 'https://www.openarchieven.nl/gld:23B7DE4F-3AE1-4C88-A65B-7D9311358EA9'],
    h1819: ['Huwelijk van der Hijden × Breedijkx (zoon Arnoldus), Megen 4-11-1819', 'https://www.openarchieven.nl/bhi:78f53b1a-fd45-01f5-d715-ef3511f170de'],
    h1815: ['Huwelijk van den Bogaard × van Oirschot (zoon Albertus), Megen 2-5-1815', 'https://www.openarchieven.nl/bhi:579fcdb9-1e2a-92ff-8e4c-d881b9af5641'],
    o1813: ['Overlijden Jeanne van Doornik, Megen 6-6-1813', 'https://www.openarchieven.nl/bhi:5bd60d48-b89a-8399-0440-e91755b1158b'],
    o1812: ['Overlijden Joseph van den Bogard, Appeltern 12-8-1812', 'https://www.openarchieven.nl/gld:F8BF4874-9F5C-4746-B381-E251187D23C6'],
    b1807: ['Overlijden Maria de Klein, Altforst 30-1-1807', 'https://www.openarchieven.nl/gld:F4D2D461-A32A-4CCD-B6E4-97AA281E1756'],
    d1805: ['Doop Allegunda van den Bogaerd, Appeltern 20-1-1805', 'https://www.openarchieven.nl/gld:6EFBEE17-010A-400E-92CC-32BDB46CC76C'],
    d1799: ['Doop Maria van den Boogaard (dochter van Josephus), Appeltern 1-6-1799', 'https://www.openarchieven.nl/gld:1705C717-E610-4DEE-A318-9E0868F7147E'],
    d1798: ['Doop Segerdina van den Boogaard (dochter van Josephus), Appeltern 25-2-1798', 'https://www.openarchieven.nl/gld:B0E0C07D-30BE-4DD6-8594-EBDC19E93949'],
    h1797: ['Huwelijk van den Boogaard × van der Heijden, Appeltern 7-3-1797', 'https://www.openarchieven.nl/gld:4413B215-7E07-400A-9A17-BBF43F861DAA'],
    h1797rk: ['Huwelijk van den Boogaard × van der Heijden, r.k. kerk Appeltern 16-5-1797', 'https://www.openarchieven.nl/gld:D6942895-9CEE-4E1A-9CAF-B094FC29F295'],
    h1780: ['Huwelijk van Geenen × van Doornick, Appeltern 10-11-1780', 'https://www.openarchieven.nl/gld:208BD27D-4042-466A-BC21-6D6DA002F44D'],
    h1780rk: ['Huwelijk van Geenen × van Doornick, r.k. kerk Appeltern 28-11-1780', 'https://www.openarchieven.nl/gld:023302CE-6F20-432F-BC9B-B741BC693981'],
    b1775: ['Overlijden Segebertus van den Boogaert, Appeltern 28-6-1775', 'https://www.openarchieven.nl/gld:027D1862-6B57-4A6A-BD86-931A217840C8'],
    d1765: ['Doop Woutherus van Doornik (kleinzoon), Haren 5-9-1765', 'https://www.openarchieven.nl/bhi:84f62b8c-844a-d406-c200-c9d7641592a6'],
    d1764: ['Doop Hermina van der Heijden, Appeltern 9-11-1764', 'https://www.openarchieven.nl/gld:AE009ECA-5607-42AA-9E4B-E5CB4CF8F087'],
    h1764: ['Huwelijk van der Heijden × Aarts, Altforst 18-2-1764', 'https://www.openarchieven.nl/gld:2A5BCF3D-42F6-42C2-8880-47F90AC16809'],
    h1764rk: ['Huwelijk van der Heijden × Aarts, r.k. kerk Appeltern 5-3-1764', 'https://www.openarchieven.nl/gld:B58A4BF8-A1EE-445F-A5DF-C2DD84C3B64A'],
    b1762: ['Overlijden Hermannus van der Heijden, Altforst 13-7-1762 (mogelijk deze persoon)', 'https://www.openarchieven.nl/gld:69F201D3-2186-418F-8B11-576EEFFA181E'],
    d1760: ['Doop Joannes van Dornick (kleinzoon), Haren 16-8-1760', 'https://www.openarchieven.nl/bhi:9ce0246a-e354-5583-0182-5d279dd83a25'],
    d1758: ['Doop Wilhelmus van den Boogaard (zoon), Appeltern 17-3-1758', 'https://www.openarchieven.nl/gld:01DEE09B-49ED-4DFC-8353-A940BA133762'],
    d1756: ['Doop Josephus van den Boegaert, Appeltern 21-6-1756', 'https://www.openarchieven.nl/gld:B9B10238-69A6-47A7-B9C9-EF7F8878FF84'],
    h1755: ['Huwelijk van den Boogaard × van Doornick, Appeltern 25-12-1754 (index: 1755)', 'https://www.openarchieven.nl/gld:63F9580A-E700-46E8-A007-064D10A6CA89'],
    h1751: ['Huwelijk van den Boogaard × van Woesick, Appeltern 18-9-1751', 'https://www.openarchieven.nl/gld:9289BCC7-FF2C-43C9-BBCD-39E83C6EBE10'],
    d1732: ['Doop Joanna Fransen, Haren 6-9-1732', 'https://www.openarchieven.nl/bhi:f1aa6b68-4628-11e3-a747-d206bceb4d38'],
    d1729: ['Doop Joanna Fransen, Haren 18-8-1729', 'https://www.openarchieven.nl/bhi:f1aa0a60-4628-11e3-a747-d206bceb4d38'],
    h1728: ['Huwelijk Fransen × van Oss, Haren 30-5-1728', 'https://www.openarchieven.nl/bhi:76594e1a-4629-11e3-a747-d206bceb4d38'],
    h1728o: ['Ondertrouw Fransen × van Oss, Haren 15-5-1728', 'https://www.openarchieven.nl/bhi:7658ef74-4629-11e3-a747-d206bceb4d38'],
    b1785: ['Overlijden Wilhelmus van Doornick, Megen 19-2-1785 (mogelijk deze persoon)', 'https://www.openarchieven.nl/bhi:7e70a1e9-965b-818a-c817-151826450e9d'],
    b1762e: ['Overlijden Ercke van Dornik, Haren 2-6-1762 (mogelijk deze persoon)', 'https://www.openarchieven.nl/bhi:0d4ec2c8-8dbb-0b15-4e28-990ee407f677'],
    b1754: ['Begrafenis Wilhelmus van Oss, Haren 3-8-1754 (mogelijk deze persoon)', 'https://www.openarchieven.nl/bhi:2278fca9-ccbc-04de-d2cd-cbc9ba9cc421'],
    d1747: ['Doop Petronilla van Seelant (dochter van Ida van Doornick), Berghem 2-12-1747', 'https://www.openarchieven.nl/bhi:9f02881a-b921-bf26-d025-1d84a4b71a7e'],
    d1741: ['Doop Petronilla van Dornik (dochter van Adrianus), Haren 20-2-1741', 'https://www.openarchieven.nl/bhi:f15b952e-4628-11e3-a747-d206bceb4d38'],
    d1734: ['Doop Gerardus van Oss (zoon van Marcellus), Haren 17-12-1734', 'https://www.openarchieven.nl/bhi:f1e665c8-4628-11e3-a747-d206bceb4d38'],
    b1728: ['Begrafenis Franciscus Gerit Sebers, Berghem 25-8-1728 (index: 1727)', 'https://www.openarchieven.nl/bhi:cd409a0b-bf1a-ab50-52f0-868ad5e37865'],
    d1715: ['Doop Ida Sebers, Berghem 9-9-1715', 'https://www.openarchieven.nl/bhi:67150a8c-66c6-5ba2-2b5a-50ae4c690181'],
    d1705: ['Doop Guilielmus Sebers, Berghem 1-2-1705', 'https://www.openarchieven.nl/bhi:db6f9e1a-ecc6-d241-18c8-3fa2adb95c20'],
    d1701: ['Doop Reijnerus Sebers, Berghem 27-8-1701', 'https://www.openarchieven.nl/bhi:a06ca154-4c57-3cbf-3207-04bd74f46c31'],
    h1701: ['Huwelijk Gerits × Joachims, Haren 29-5-1701', 'https://www.openarchieven.nl/bhi:7646fe22-4629-11e3-a747-d206bceb4d38'],
    d1701h: ['Doop Arnoldus Gerarts, Haren 16-2-1701', 'https://www.openarchieven.nl/bhi:f1ae37e8-4628-11e3-a747-d206bceb4d38'],
    d1700: ['Doop Arnolda Gerarts, Haren 1-1-1700', 'https://www.openarchieven.nl/bhi:f1ae0840-4628-11e3-a747-d206bceb4d38'],
    d1699: ['Doop Godefridus Geerits, Berghem 20-5-1699', 'https://www.openarchieven.nl/bhi:4292458a-af70-76a6-b461-064270b90f09'],
    d1698: ['Doop Gerardus Geerits, Berghem 30-9-1698', 'https://www.openarchieven.nl/bhi:39326c14-f0e8-fc25-c939-a27fcadbc927'],
    h1697: ['Huwelijk Gerits × Arts, Haren 24-1-1697', 'https://www.openarchieven.nl/bhi:7641605c-4629-11e3-a747-d206bceb4d38'],
    ot98: ['Ondertrouw Hogendorp × Sirag, Amsterdam 15-1-1779 (archief 5001, inventaris 623)', 'https://archief.amsterdam/indexen/deeds/54c52b37-b110-45ec-9886-c2bab3a05a77'],
    d1779: ['Doop Nanning Hogendorp, Westerkerk, Amsterdam 7-11-1779 (archief 5001, inventaris 112)', 'https://archief.amsterdam/indexen/deeds/ae11b6a7-4b1c-472e-ae0a-97c6b79f5fa2'],
    ld1758: ['Doop Christina Sirag, Leiden 20-7-1758 (archief 1004, inventaris 252)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/499a955b-bec6-cf9a-4a27-302cb373d9d4'],
    lo1748: ['Ondertrouw Sirag × Witmans, Leiden 9-11-1748 (archief 1004, inventaris 39)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/b023afbd-0f06-6c58-ed74-719c444a0a38'],
    lo1738: ['Ondertrouw Boomhouwer × Lamars, Leiden 11-1-1738 (archief 1004, inventaris 37)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/dad382ff-daf3-84c3-1d7c-9fc5a8ffcc30'],
    lo1731: ['Ondertrouw Sirach × van Meppen, Leiden 13-10-1731 (archief 1004, inventaris 35)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/e60aa30b-3b01-d805-6beb-c50825d3c640'],
    ld1726: ['Doop Isaack Zievraij (Sirag), Leiden 27-1-1726 (archief 1004, inventaris 248)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/ecd6ff2a-d0a0-5627-898e-530153f3690b'],
    lo1725: ['Ondertrouw Sirach × de Jongh, Leiden 19-5-1725 (archief 1004, inventaris 34)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/9758ad32-b599-8176-c249-d47ec1bf077b'],
    lo1716: ['Ondertrouw de Jongh × la Mars, Leiden 13-11-1716 (archief 1004, inventaris 31)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/97002742-0a42-2a8c-1b56-3830eb134ad5'],
    ld1711: ['Doop Lijsbet de Jong, Leiden 8-11-1711 (archief 1004, inventaris 247)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/18cd0df7-c024-7dfb-b757-bc230385e51b'],
    ld1708: ['Doop Abraham de Jongh, Leiden 24-7-1708 (archief 1004, inventaris 246)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/a51733aa-e67a-1306-1917-8382994f19e3'],
    ld1705: ['Doop Eva de Jong, Leiden 14-7-1705 (archief 1004, inventaris 245)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/0093f4cd-f3e6-50d8-6e29-cee42631b037'],
    ld1702p: ['Doop Pieter, zoon van Gabriel Andriesz, Leiden 30-8-1702 (archief 1004, inventaris 226)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/9e1d3960-a9bf-32ad-2b5d-b8e3f873cb98'],
    ld1702s: ['Doop Samuel de Jong, Leiden 2-6-1702 (archief 1004, inventaris 226)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/fbb4c624-2f46-058b-e51e-fc06c097390a'],
    lo1701: ['Ondertrouw de Jongh × Besijn, Leiden 23-7-1701 (archief 1004, inventaris 27)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/5b9e6407-4a64-cf22-fa43-4bcf1ffe5eb3'],
    lo1686: ['Ondertrouw Schoute × Jacobs, Leiden 25-5-1686 (archief 1004, inventaris 24)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/8c89ad6f-38d8-60a9-148e-6b585e55103a'],
    ln1682: ['Notariële akte van de erfgenamen van Barbara Gootschalk, Leiden 10-11-1682 (archief 0506, inventaris 1244, akte 95)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/eaf482e3-e309-710a-1060-b4eb07818072'],
    ld1680: ['Doop Katrina Besijn, Leiden 25-12-1680 (archief 1004, inventaris 240)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/7ae83d89-0255-3df8-f876-d13f15a094be'],
    ld1678: ['Doop Jacobus Besijn, Leiden 30-11-1678 (archief 1004, inventaris 223)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/ca0c7310-1dcd-f2d1-2f8b-b519a4f5f364'],
    ld1676: ['Doop Joannes Besijn, Leiden 19-2-1676 (archief 1004, inventaris 223)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/20543ea2-3fa2-bb0b-3d7d-099b40cf7f51'],
    ld1673: ['Doop Maria Besijn, Leiden 15-1-1673 (archief 1004, inventaris 238)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/c765a830-c3ba-2f50-0a74-b187da491c36'],
    ld1671: ['Doop Jacobus Besijn, Leiden 28-6-1671 (archief 1004, inventaris 238)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/0e4e34ef-6245-ff45-82a3-b26894ddb434'],
    lo1656: ['Ondertrouw Besijn × de Roseau, Leiden 31-3-1656 (archief 1004, inventaris 15)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/798fb724-3032-2f45-eb8f-29f390682edc'],
    ld1646: ['Doop Samuel Vosijn, Leiden 27-3-1646 (archief 1004, inventaris 235)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/c7037cf7-a06d-b6c8-510e-c556ff3ed76c'],
    ln1639: ['Notariële akten van Adriaen Vosijn, Leiden 14-9-1639 (archief 0506, inventaris 271, akten 57 en 58)', 'https://collecties.erfgoedleiden.nl/collecties/archieven/archievenoverzicht/01585301-49de-36c0-87b2-c7fdbe5bd4dc'],
    lo1630: ['Ondertrouw Vosijn × Gootschalk, Leiden 26-4-1630 (archief 1004, inventaris 10)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/0303d201-712c-ddc9-7292-9c9e9b4d5c83'],
    lp1622: ['Inschrijving van Adriaen Vosijn als poorter, Leiden 10-10-1622', null, 'Erfgoed Leiden, archief 0501A, inventaris 1267, blad 148v'],
    lo1605: ['Ondertrouw Vosijn × Victoors, Leiden 1-6-1605 (archief 1004, inventaris 6)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/8a0eb81c-6661-82e6-8e20-136206c3ee21'],
    lo1603: ['Ondertrouw Vosijn × Blommaerts, Leiden 17-10-1603 (archief 1004, inventaris 5)', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/74b403e6-a93a-8d9f-9f6d-0baaac385792'],
    lvosijn: ['Leidse doop- en trouwboeken, index op Vosijn', 'https://collecties.erfgoedleiden.nl/collecties/personen/zoek-op-personen/persons?rows=100&ss=%7B%22q%22:%22Vosijn%22%7D'],
    sierag: ['Stamboom van de familie Sierag op Mijn Stambomen', 'https://www.mijnstambomen.nl/leiden/sirag.htm'],
    old1797: ['Doopboek Oud-Loosdrecht 1797-1808, index van Frans Teutscher (pdf)', 'https://vpnd.nl/bronnen/nh/oudloosdrecht/oud-loosdrecht_index_ref-dopen-1797-1808.pdf'],
    old1785: ['Doopboek Oud-Loosdrecht 1785-1797, index van Frans Teutscher (pdf)', 'https://vpnd.nl/bronnen/nh/oudloosdrecht/oud-loosdrecht_index_ref-dopen-1785-1797.pdf'],
    old1764: ['Doopboek Oud-Loosdrecht 1764-1775, index van Frans Teutscher (pdf)', 'https://vpnd.nl/bronnen/nh/oudloosdrecht/oud-loosdrecht_index_ref-dopen-1764-1775.pdf'],
    old1750: ['Doopboek Oud-Loosdrecht 1750-1764, index van Frans Teutscher (pdf)', 'https://vpnd.nl/bronnen/nh/oudloosdrecht/oud-loosdrecht_index_ref-dopen-1750-1764.pdf'],
    old1737: ['Doopboek Oud-Loosdrecht 1737-1739 (scans, pdf)', 'https://vpnd.nl/bronnen/nh/oudloosdrecht/oudloosdrecht_doop_17371739.pdf'],
    old1730: ['Doopboek Oud-Loosdrecht 1730-1733 (scans, pdf)', 'https://vpnd.nl/bronnen/nh/oudloosdrecht/oudloosdrecht_doop_17301733.pdf'],
    old1726: ['Doopboek Oud-Loosdrecht 1726-1730 (scans, pdf)', 'https://vpnd.nl/bronnen/nh/oudloosdrecht/oudloosdrecht_doop_17261730.pdf'],
    old1723: ['Doopboek Oud-Loosdrecht 1723-1726 (scans, pdf)', 'https://vpnd.nl/bronnen/nh/oudloosdrecht/oudloosdrecht_doop_17231726.pdf'],
    old1713: ['Doopboek Oud-Loosdrecht 1713-1716 (scans, pdf)', 'https://vpnd.nl/bronnen/nh/oudloosdrecht/oudloosdrecht_doop_17131716.pdf'],
    old1709: ['Doopboek Oud-Loosdrecht 1709-1713 (scans, pdf)', 'https://vpnd.nl/bronnen/nh/oudloosdrecht/oudloosdrecht_doop_17091713.pdf'],
    olt1776: ['Trouwboek Oud-Loosdrecht 1776-1814, index van Frans Teutscher (pdf)', 'https://vpnd.nl/bronnen/nh/oudloosdrecht/oud-loosdrecht_index_ref-trouwen-1776-1814.pdf'],
    olt1710: ['Trouwboek Oud-Loosdrecht 1710-1776, index van Frans Teutscher (pdf)', 'https://vpnd.nl/bronnen/nh/oudloosdrecht/oud-loosdrecht_index_ref-trouwen-1710-1776.pdf'],
    olts1710: ['Trouwboek Oud-Loosdrecht 1710-1730 (scans, pdf)', 'https://vpnd.nl/bronnen/nh/oudloosdrecht/oudloosdrecht_tr_1710-1730.pdf'],
    olt1692: ['Trouwboek Oud-Loosdrecht 1692-1710 (scans, pdf)', 'https://vpnd.nl/bronnen/nh/oudloosdrecht/oudloosdrecht_tr_1692-1710.pdf'],
    nld1682: ['Doopboek Nieuw-Loosdrecht 1682-1688 (scans, pdf)', 'https://vpnd.nl/bronnen/nh/nw_loosdrecht/nw_loosdrecht_doop_16821688.pdf'],
    nld1676: ['Doopboek Nieuw-Loosdrecht 1676-1682 (scans, pdf)', 'https://vpnd.nl/bronnen/nh/nw_loosdrecht/nw_loosdrecht_doop_16761682.pdf'],
    o1800: ['Overlijden Johannes Jubels, Amsterdam 5-12-1800 (Spin- en Werkhuis)', 'https://www.openarchieven.nl/saa:39dc83e1-481a-407a-b28a-4d61311a39ee'],
    d1787: ['Doop Gerrit Runneboom, Raalte 6-3-1787 (r.k. doopboek, scan 5, pdf)', 'https://www.vpnd.nl/bronnen/ov/raalte/raalte_dooprk_178603-178705.pdf'],
    d1794: ['Doop Gerardus Nijland, Raalte 10-12-1794 (r.k. doopboek, scan 3, pdf)', 'https://www.vpnd.nl/bronnen/ov/raalte/raalte_dooprk_179408-179509.pdf'],
    d1790: ['Doop Joanna Santkamp, Boskamp (Olst) 6-10-1790 (r.k. doopboek, scan 4, pdf)', 'https://www.vpnd.nl/bronnen/ov/olst/olst_dooprk_17881794.pdf'],
    h1789: ['Huwelijk Jansen Santkamp × Jansen van de Groote Lippe, Colmschate 18-10-1789 (r.k. trouwboek, scan 3, pdf)', 'https://www.vpnd.nl/bronnen/ov/colmschate/colmschate_trrk_17841804.pdf'],
    h1784: ['Huwelijk Lamberti × Henrici, Raalte 6-6-1784 (r.k. trouwboek, scan 6, pdf)', 'https://www.vpnd.nl/bronnen/ov/raalte/raalte_trrk_1780-1785.pdf'],
    h1782: ['Huwelijk Lamberti × Everardi, Raalte 6-9-1782 (r.k. trouwboek, scan 4, pdf)', 'https://www.vpnd.nl/bronnen/ov/raalte/raalte_trrk_1780-1785.pdf'],
    bg1783: ['Begraafgeld ‘Nijlands vrau’, Luttenberg 31-7-1783 (Doode Geld, Raalte, deel 15, scan 2, pdf; waarschijnlijk Hermina Everardi)', 'https://www.vpnd.nl/bronnen/ov/raalte/raalte_480_kr_1756-1814_15.pdf'],
    o1810: ['Overlijden Janna Nijland, Luttenberg, aangegeven 28-2-1810 (overlijdensregister Raalte, scan 2, pdf; waarschijnlijk deze persoon)', 'https://www.vpnd.nl/bronnen/ov/raalte/raalte_ovciv_181001-181011.pdf'],
    h1776: ['Huwelijk Keijser × Scholtmanshuis, Raalte 12-5-1776(r.k. trouwboek, scan 1, pdf; index: 12-3-1776)', 'https://www.vpnd.nl/bronnen/ov/raalte/raalte_trrk_1776-1780.pdf'],
    h1790: ['Huwelijk Velthuis × van der Haar, Olst, ingeschreven 8-4-1790 (trouwboek, scan 5, pdf)', 'https://www.vpnd.nl/bronnen/ov/olst/olst_tr_17881791.pdf'],
    d1762t: ['Doop Tonis, zoon van Lammert Tonis, Olst 7-2-1762 (doopboek, scan 5, pdf)', 'https://www.vpnd.nl/bronnen/ov/olst/olst_doop_17571767.pdf'],
    d1762l: ['Doop Gerarda Lipman, Colmschate 22-3-1762 (r.k. doopboek, scan 3, pdf)', 'https://www.vpnd.nl/bronnen/ov/colmschate/colmschate_dooprkc_1762-1771.pdf'],
    h1760: ['Huwelijk Lipman × Veltkamp, Colmschate 10-8-1760 (r.k. trouwboek, scan 7, pdf)', 'https://www.vpnd.nl/bronnen/ov/colmschate/colmschate_trrk_17431762.pdf'],
    b1806: ['Overlijden Jennigjen Jansen, Olst, aangegeven 13-1-1806 (transcriptie van Jan Hekhuis, pdf)', 'https://www.vpnd.nl/bronnen/ov/olst/olst_transcriptie_civ-overlijden_1806-1813%20(324).pdf'],
    rkd1756: ['Rooms-katholiek doopboek Raalte 1756-1777, index van de Historische Vereniging Raalte (pdf)', 'https://www.vpnd.nl/bronnen/ov/raalte/raalte_index_rk-dopen-1756-1777.pdf'],
    rkd1776: ['Rooms-katholiek doopboek Raalte 1776-1794, index van de Historische Vereniging Raalte (pdf)', 'https://www.vpnd.nl/bronnen/ov/raalte/raalte_index_rk-dopen-1776-1794.pdf'],
    rkd1794: ['Rooms-katholiek doopboek Raalte 1794-1812, index van de Historische Vereniging Raalte (pdf)', 'https://www.vpnd.nl/bronnen/ov/raalte/raalte_index_rk-dopen-1794-1812.pdf'],
    rkt1756: ['Rooms-katholiek trouwboek Raalte 1756-1812, index van de Historische Vereniging Raalte (pdf)', 'https://www.vpnd.nl/bronnen/ov/raalte/raalte_index_rk-trouwen-1756-1812.pdf'],
    cod1694: ['Rooms-katholiek doopboek Colmschate 1694-1763, index van Guus Edelenbosch (pdf)', 'https://www.vpnd.nl/bronnen/ov/colmschate/colmschate_index_rk-dopen_1694-1763%20(52).pdf'],
    ol1731: ['Doopboek Olst 1731-1791, index van Jan Hekhuis (pdf)', 'https://www.vpnd.nl/bronnen/ov/olst/olst_index_ref-dopen_1731-1791%20(315).pdf'],
    ol1791: ['Doopboek Olst 1791-1813, index van Jan Hekhuis (pdf)', 'https://www.vpnd.nl/bronnen/ov/olst/olst_index_ref-dopen_1791-1813%20(315).pdf'],
    vt1748: ['Volkstelling 1748 van Bathmen, Holten en Colmschate, Averlo nummer 10 (pdf)', 'https://collectieoverijssel.nl/wp-content/uploads/2021/10/volkstelling_1748_bathmen_holten_colmschate.pdf'],
    vt1811: ['Naamlijst der ingezetenen van de gemeente Raalte, augustus 1811, Luttenberg huis 17 (transcriptie, pdf; haar derde man)', 'https://raalte-historie.nl/uploads/documenten/Raalte_1811/raalte1811.pdf'],
    o1815: ['Overlijden Gardiena Santkamp,Deventer 25-5-1815', 'https://www.openarchieven.nl/hco:BE4D27F5-1F1C-4A68-A27C-580A7D24D598'],
    h1798j: ['Huwelijk Gertenar × Biesterbos, Deventer 23-11-1798 (r.k. trouwboek, scan 3, pdf; waarschijnlijk haar latere man)', 'https://www.vpnd.nl/bronnen/ov/deventer/deventer_trrk_17961802.pdf'],
    h1807: ['Huwelijk Gerritjen Lipmans, Deventer 1807 (lijst van verloren inschrijvingen uit het r.k. trouwboek, schemert door op scan 1, pdf)', 'https://www.vpnd.nl/bronnen/ov/deventer/deventer_trrk_18111817.pdf'],
    h1817: ['Huwelijk Koolman × Lipman, Deventer 28-2-1817 (waarschijnlijk deze persoon)', 'https://www.openarchieven.nl/hco:8A8A30F5-5675-420A-969C-8E72A52ECDD1'],
    h1817k: ['Kerkelijk huwelijk Koolman × Lipman, Deventer 1-3-1817 (r.k. trouwboek, scan 10, pdf; waarschijnlijk deze persoon)', 'https://www.vpnd.nl/bronnen/ov/deventer/deventer_trrk_18111817.pdf'],
    o1819k: ['Overlijden Gerrit Keijzer, Wijhe 15-10-1819 (mogelijk deze persoon)', 'https://www.openarchieven.nl/hco:354A4BB2-A4ED-45E0-8CC4-7EB75D7E1A7C'],
    g1822: ['Geboorte Willem Nijland, Deventer 12-5-1822', 'https://www.openarchieven.nl/hco:0E4ED38F-81BA-4A9C-B604-BD4B89B12559'],
    o1822v: ['Overlijden Gerrit Veldhuis, Olst 27-12-1822', 'https://www.openarchieven.nl/hco:D33C7155-8F6E-479B-9862-0FC2CC710DC9'],
    o1824: ['Overlijden Gardina Keijser, Wijhe 25-11-1824 (waarschijnlijk deze persoon)', 'https://www.openarchieven.nl/hco:3EFE9D39-EE92-4A1D-BBB6-0BB470B8DBBD'],
    h1824n: ['Huwelijk Mannes Nijland × Willemsen, Hellendoorn 8-5-1824', 'https://www.openarchieven.nl/hco:C70B512C-1436-4494-8BE6-F9B7F4FA4585'],
    g1825: ['Geboorte Gerritjen Nijland, Deventer 4-12-1825', 'https://www.openarchieven.nl/hco:E3700703-772B-4EDB-9895-FA9693D58740'],
    h1828z: ['Huwelijk Struik × Zandkamp, Kampen 8-5-1828', 'https://www.openarchieven.nl/hco:9BE52F9F-3A2C-45F9-B5F0-DDB153536314'],
    o1833: ['Overlijden Gerritjen Lipman, Deventer 12-1-1833 (waarschijnlijk deze persoon)', 'https://www.openarchieven.nl/hco:5C9E8448-9298-4077-8F36-2F2C57FE70B0'],
    o1833m: ['Overlijden Maria Lipman, Deventer 13-12-1833', 'https://www.openarchieven.nl/hco:459C1814-2DF1-4FAE-88AC-7871983F70C5'],
    o1837l: ['Overlijden Antonie Lipman, Deventer 11-2-1837', 'https://www.openarchieven.nl/hco:1F268ED0-A31C-4ADB-9FBE-94347D5908B2'],
    o1839: ['Overlijden Jenneken Zandkamp, Deventer 10-1-1839', 'https://www.openarchieven.nl/hco:B7531E8B-776F-443D-9E15-6759C935D2EC'],
    o1839l: ['Overlijden Hendrikus Lipman, Terwolde 7-7-1839', 'https://www.openarchieven.nl/gld:66ED31BE-EB3B-416D-9CF8-893B805DBAAE'],
    h1840n: ['Huwelijk Nijland × Krudde, Deventer 13-8-1840', 'https://www.openarchieven.nl/hco:1FE11AB2-C342-4360-86E6-8B25564249E4'],
    h1840k: ['Huwelijk Derksen × Maria Nijland, Raalte 10-9-1840 (noemt haar Janna Klink)', 'https://www.openarchieven.nl/hco:9912EEE0-BC58-4365-BE3B-D9046B135963'],
    o1854n: ['Overlijden Maria Nijland, Raalte 5-12-1854 (noemt haar Janna Klink)', 'https://www.openarchieven.nl/hco:7208C5FA-53F6-4EBE-81C3-6863636717F1'],
    g1841: ['Geboorte Jenneken Nijland, Deventer 12-12-1841', 'https://www.openarchieven.nl/hco:77C0D9F9-27DC-4530-ADD1-D40C4010D4A8'],
    h1847n: ['Huwelijk Rietman × Nijland, Deventer 23-9-1847', 'https://www.openarchieven.nl/hco:4928C427-0D49-4488-B3B7-A7E64C1CFF40'],
    h1856: ['Huwelijk Nijland × Harink, Deventer 24-4-1856', 'https://www.openarchieven.nl/hco:81D66CE0-00C2-4FE8-9C56-A2FAE70241ED'],
    h1863: ['Huwelijk Scheer × Nijland, Deventer 5-2-1863', 'https://www.openarchieven.nl/hco:EE42FD58-C39D-4C61-91D9-224C0B8BFDD3'],
    o1865: ['Overlijden Gerardus Lambers of Nijland, Deventer 4-10-1865', 'https://www.openarchieven.nl/hco:AFE01F9A-9CA9-4102-94BB-A943D2EF3F24'],
    fs97: ['Stijntje Klijssen in de FamilySearch-stamboom', 'https://www.myheritage.nl/research/collection/familysearch-family-tree/colid-40001?itemId=13650503&action=showRecord&perm_id=T_x1v3977xj633792b_6e1377vvx3b92b27'],
    fs194: ['Willem Klijssen in de FamilySearch-stamboom', 'https://www.myheritage.nl/research/collection/familysearch-family-tree/colid-40001?itemId=1924285437&action=showRecord&perm_id=T_x1v3977xj633792b_6e1377vvx3b92b27'],
    fs195: ['Hester van Riensdijk in de FamilySearch-stamboom', 'https://www.myheritage.nl/research/collection/familysearch-family-tree/colid-40001?itemId=1924285438&action=showRecord&perm_id=T_x1v3977xj633792b_6e1377vvx3b92b27']
  }
};
