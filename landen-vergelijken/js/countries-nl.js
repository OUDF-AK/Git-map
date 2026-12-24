/**
 * Nederlandse regio- en landnamen, snelkeuzes en offline fallback-data
 * voor de module "Landen cijfers vergelijken" (ak-oudf.nl).
 *
 * Bron indicatoren: World Bank Open Data (World Development Indicators, CC BY 4.0).
 * De fallback-data bevat afgeronde richtwaarden zodat de module ook offline
 * bruikbaar blijft; bij internetverbinding worden altijd de actuele cijfers
 * live opgehaald bij api.worldbank.org.
 */
(function () {
  'use strict';

  const REGION_ORDER = ['EAS', 'ECS', 'LCN', 'MEA', 'NAC', 'SAS', 'SSF'];

  const REGION_LABELS = {
    WLD: 'Wereldwijd totaal',
    EAS: 'Oost-Azië & Pacific',
    ECS: 'Europa & Centraal-Azië',
    LCN: 'Latijns-Amerika & Cariben',
    MEA: 'Midden-Oosten & Noord-Afrika',
    NAC: 'Noord-Amerika',
    SAS: 'Zuid-Azië',
    SSF: 'Sub-Sahara Afrika'
  };

  // Aanvullende/voorkeursnamen in natuurlijk onderbouw-Nederlands per ISO3-code.
  // Ontbrekende codes worden automatisch aangevuld via Intl.DisplayNames(['nl']).
  const COUNTRY_NAMES_NL = {
    WLD: 'Wereld (totaal)',
    AFG: 'Afghanistan',
    ALB: 'Albanië',
    DZA: 'Algerije',
    ASM: 'Amerikaans-Samoa',
    AND: 'Andorra',
    AGO: 'Angola',
    ATG: 'Antigua en Barbuda',
    ARG: 'Argentinië',
    ARM: 'Armenië',
    ABW: 'Aruba',
    AUS: 'Australië',
    AUT: 'Oostenrijk',
    AZE: 'Azerbeidzjan',
    BHS: "Bahama's",
    BHR: 'Bahrein',
    BGD: 'Bangladesh',
    BRB: 'Barbados',
    BLR: 'Belarus',
    BEL: 'België',
    BLZ: 'Belize',
    BEN: 'Benin',
    BMU: 'Bermuda',
    BTN: 'Bhutan',
    BOL: 'Bolivia',
    BIH: 'Bosnië en Herzegovina',
    BWA: 'Botswana',
    BRA: 'Brazilië',
    BRN: 'Brunei',
    BGR: 'Bulgarije',
    BFA: 'Burkina Faso',
    BDI: 'Burundi',
    CPV: 'Kaapverdië',
    KHM: 'Cambodja',
    CMR: 'Kameroen',
    CAN: 'Canada',
    CYM: 'Kaaimaneilanden',
    CAF: 'Centraal-Afrikaanse Republiek',
    TCD: 'Tsjaad',
    CHI: 'Kanaaleilanden',
    CHL: 'Chili',
    CHN: 'China',
    COL: 'Colombia',
    COM: 'Comoren',
    COD: 'Congo (DRC)',
    COG: 'Congo-Brazzaville',
    CRI: 'Costa Rica',
    CIV: 'Ivoorkust',
    HRV: 'Kroatië',
    CUB: 'Cuba',
    CUW: 'Curaçao',
    CYP: 'Cyprus',
    CZE: 'Tsjechië',
    DNK: 'Denemarken',
    DJI: 'Djibouti',
    DMA: 'Dominica',
    DOM: 'Dominicaanse Republiek',
    ECU: 'Ecuador',
    EGY: 'Egypte',
    SLV: 'El Salvador',
    GNQ: 'Equatoriaal-Guinea',
    ERI: 'Eritrea',
    EST: 'Estland',
    SWZ: 'Eswatini',
    ETH: 'Ethiopië',
    FRO: 'Faeröer',
    FJI: 'Fiji',
    FIN: 'Finland',
    FRA: 'Frankrijk',
    PYF: 'Frans-Polynesië',
    GAB: 'Gabon',
    GMB: 'Gambia',
    GEO: 'Georgië',
    DEU: 'Duitsland',
    GHA: 'Ghana',
    GIB: 'Gibraltar',
    GRC: 'Griekenland',
    GRL: 'Groenland',
    GRD: 'Grenada',
    GUM: 'Guam',
    GTM: 'Guatemala',
    GIN: 'Guinee',
    GNB: 'Guinee-Bissau',
    GUY: 'Guyana',
    HTI: 'Haïti',
    HND: 'Honduras',
    HKG: 'Hongkong',
    HUN: 'Hongarije',
    ISL: 'IJsland',
    IND: 'India',
    IDN: 'Indonesië',
    IRN: 'Iran',
    IRQ: 'Irak',
    IRL: 'Ierland',
    IMN: 'Eiland Man',
    ISR: 'Israël',
    ITA: 'Italië',
    JAM: 'Jamaica',
    JPN: 'Japan',
    JOR: 'Jordanië',
    KAZ: 'Kazachstan',
    KEN: 'Kenia',
    KIR: 'Kiribati',
    PRK: 'Noord-Korea',
    KOR: 'Zuid-Korea',
    XKX: 'Kosovo',
    KWT: 'Koeweit',
    KGZ: 'Kirgizië',
    LAO: 'Laos',
    LVA: 'Letland',
    LBN: 'Libanon',
    LSO: 'Lesotho',
    LBR: 'Liberia',
    LBY: 'Libië',
    LIE: 'Liechtenstein',
    LTU: 'Litouwen',
    LUX: 'Luxemburg',
    MAC: 'Macau',
    MDG: 'Madagaskar',
    MWI: 'Malawi',
    MYS: 'Maleisië',
    MDV: 'Maldiven',
    MLI: 'Mali',
    MLT: 'Malta',
    MHL: 'Marshalleilanden',
    MRT: 'Mauritanië',
    MUS: 'Mauritius',
    MEX: 'Mexico',
    FSM: 'Micronesië',
    MDA: 'Moldavië',
    MCO: 'Monaco',
    MNG: 'Mongolië',
    MNE: 'Montenegro',
    MAR: 'Marokko',
    MOZ: 'Mozambique',
    MMR: 'Myanmar',
    NAM: 'Namibië',
    NRU: 'Nauru',
    NPL: 'Nepal',
    NLD: 'Nederland',
    NCL: 'Nieuw-Caledonië',
    NZL: 'Nieuw-Zeeland',
    NIC: 'Nicaragua',
    NER: 'Niger',
    NGA: 'Nigeria',
    MKD: 'Noord-Macedonië',
    MNP: 'Noordelijke Marianen',
    NOR: 'Noorwegen',
    OMN: 'Oman',
    PAK: 'Pakistan',
    PLW: 'Palau',
    PAN: 'Panama',
    PNG: 'Papoea-Nieuw-Guinea',
    PRY: 'Paraguay',
    PER: 'Peru',
    PHL: 'Filipijnen',
    POL: 'Polen',
    PRT: 'Portugal',
    PRI: 'Puerto Rico',
    QAT: 'Qatar',
    ROU: 'Roemenië',
    RUS: 'Rusland',
    RWA: 'Rwanda',
    WSM: 'Samoa',
    SMR: 'San Marino',
    STP: 'Sao Tomé en Principe',
    SAU: 'Saoedi-Arabië',
    SEN: 'Senegal',
    SRB: 'Servië',
    SYC: 'Seychellen',
    SLE: 'Sierra Leone',
    SGP: 'Singapore',
    SXM: 'Sint Maarten',
    SVK: 'Slowakije',
    SVN: 'Slovenië',
    SLB: 'Salomonseilanden',
    SOM: 'Somalië',
    ZAF: 'Zuid-Afrika',
    SSD: 'Zuid-Soedan',
    ESP: 'Spanje',
    LKA: 'Sri Lanka',
    KNA: 'Saint Kitts en Nevis',
    LCA: 'Saint Lucia',
    MAF: 'Saint-Martin',
    VCT: 'Saint Vincent en de Grenadines',
    SDN: 'Soedan',
    SUR: 'Suriname',
    SWE: 'Zweden',
    CHE: 'Zwitserland',
    SYR: 'Syrië',
    TJK: 'Tadzjikistan',
    TZA: 'Tanzania',
    THA: 'Thailand',
    TLS: 'Oost-Timor',
    TGO: 'Togo',
    TON: 'Tonga',
    TTO: 'Trinidad en Tobago',
    TUN: 'Tunesië',
    TUR: 'Turkije',
    TKM: 'Turkmenistan',
    TCA: 'Turks- en Caicoseilanden',
    TUV: 'Tuvalu',
    UGA: 'Oeganda',
    UKR: 'Oekraïne',
    ARE: 'Verenigde Arabische Emiraten',
    GBR: 'Verenigd Koninkrijk',
    USA: 'Verenigde Staten',
    URY: 'Uruguay',
    UZB: 'Oezbekistan',
    VUT: 'Vanuatu',
    VEN: 'Venezuela',
    VNM: 'Vietnam',
    VIR: 'Amerikaanse Maagdeneilanden',
    PSE: 'Palestijnse gebieden',
    YEM: 'Jemen',
    ZMB: 'Zambia',
    ZWE: 'Zimbabwe'
  };

  // Onderbouw-relevante snelkeuzelanden (passend bij Klas 1–3 ak-oudf.nl)
  const QUICK_PICKS = ['WLD', 'NLD', 'AUS', 'JPN', 'IDN', 'BRA', 'CHN', 'NGA', 'USA', 'CHL', 'IND'];

  const displayNamesNl =
    typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function'
      ? new Intl.DisplayNames(['nl'], { type: 'region' })
      : null;

  function resolveCountryNameNl(iso3, iso2, fallbackNameEn) {
    if (iso3 && COUNTRY_NAMES_NL[iso3]) return COUNTRY_NAMES_NL[iso3];
    if (iso2 && displayNamesNl && /^[A-Z]{2}$/.test(iso2)) {
      try {
        const localized = displayNamesNl.of(iso2);
        if (localized && localized !== iso2) return localized;
      } catch (_) {
        // Gebruik Engelse fallback
      }
    }
    return fallbackNameEn || iso3 || 'Onbekend';
  }

  function resolveRegionNl(regionId, fallbackEn) {
    if (regionId && REGION_LABELS[regionId]) return REGION_LABELS[regionId];
    return fallbackEn || 'Overig';
  }

  // Jaren gebruikt in de compacte offline fallback-tijdreeksen
  const FB_YEARS = [1960, 1970, 1980, 1990, 2000, 2010, 2020, 2024];

  function toSeries(values) {
    return FB_YEARS.map((year, idx) => ({ year, value: values[idx] })).filter(
      (pt) => typeof pt.value === 'number' && Number.isFinite(pt.value)
    );
  }

  // Compacte, realistische offline richtwaarden (World Bank WDI orde van grootte)
  // zodat de module bij netwerkproblemen of offline gebruik netjes werkt.
  const FALLBACK_DATA = {
    WLD: {
      iso3: 'WLD',
      iso2: '1W',
      nameEn: 'World',
      regionId: 'WLD',
      metrics: {
        pop: { value: 8140000000, year: 2024 },
        growth: { value: 0.9, year: 2024 },
        birth: { value: 16.0, year: 2023 },
        death: { value: 7.5, year: 2023 },
        life: { value: 73.3, year: 2023 },
        fertility: { value: 2.2, year: 2023 },
        urban: { value: 57.5, year: 2024 },
        density: { value: 62.0, year: 2023 }
      },
      series: {
        'SP.POP.TOTL': toSeries([3031e6, 3695e6, 4444e6, 5316e6, 6162e6, 7003e6, 7840e6, 8140e6]),
        'SP.DYN.CBRT.IN': toSeries([34.2, 32.8, 27.6, 25.6, 21.7, 19.6, 17.0, 16.0]),
        'SP.DYN.CDRT.IN': toSeries([17.5, 12.1, 10.3, 9.2, 8.6, 7.9, 8.0, 7.5]),
        'SP.DYN.LE00.IN': toSeries([50.9, 57.5, 62.1, 65.1, 67.7, 70.7, 72.2, 73.3]),
        'SP.URB.TOTL.IN.ZS': toSeries([33.6, 36.5, 39.3, 43.0, 46.7, 51.6, 56.2, 57.5])
      }
    },
    NLD: {
      iso3: 'NLD',
      iso2: 'NL',
      nameEn: 'Netherlands',
      regionId: 'ECS',
      metrics: {
        pop: { value: 18000000, year: 2024 },
        growth: { value: 0.65, year: 2024 },
        birth: { value: 9.2, year: 2023 },
        death: { value: 9.5, year: 2023 },
        life: { value: 81.9, year: 2023 },
        fertility: { value: 1.43, year: 2023 },
        urban: { value: 93.2, year: 2024 },
        density: { value: 530.0, year: 2023 }
      },
      series: {
        'SP.POP.TOTL': toSeries([11486631, 13038526, 14149800, 14951510, 15925513, 16615394, 17441500, 18000000]),
        'SP.DYN.CBRT.IN': toSeries([20.8, 18.3, 12.8, 13.2, 13.0, 11.1, 9.7, 9.2]),
        'SP.DYN.CDRT.IN': toSeries([7.7, 8.4, 8.1, 8.6, 8.8, 8.2, 9.7, 9.5]),
        'SP.DYN.LE00.IN': toSeries([73.4, 73.7, 75.8, 77.0, 78.0, 80.8, 81.4, 81.9]),
        'SP.URB.TOTL.IN.ZS': toSeries([59.8, 61.7, 64.7, 68.7, 76.8, 87.1, 92.2, 93.2])
      }
    },
    AUS: {
      iso3: 'AUS',
      iso2: 'AU',
      nameEn: 'Australia',
      regionId: 'EAS',
      metrics: {
        pop: { value: 27200000, year: 2024 },
        growth: { value: 2.0, year: 2024 },
        birth: { value: 10.9, year: 2023 },
        death: { value: 6.9, year: 2023 },
        life: { value: 83.2, year: 2023 },
        fertility: { value: 1.5, year: 2023 },
        urban: { value: 86.6, year: 2024 },
        density: { value: 3.5, year: 2023 }
      },
      series: {
        'SP.POP.TOTL': toSeries([10276477, 12507000, 14692000, 17065128, 19028802, 22031750, 25649248, 27200000]),
        'SP.DYN.CBRT.IN': toSeries([22.4, 20.6, 15.3, 15.4, 13.0, 13.7, 11.5, 10.9]),
        'SP.DYN.CDRT.IN': toSeries([8.6, 9.0, 7.4, 7.0, 6.7, 6.5, 6.3, 6.9]),
        'SP.DYN.LE00.IN': toSeries([70.8, 70.9, 74.5, 77.0, 79.2, 81.7, 83.2, 83.2]),
        'SP.URB.TOTL.IN.ZS': toSeries([81.5, 85.2, 85.8, 85.4, 84.2, 85.2, 86.2, 86.6])
      }
    },
    JPN: {
      iso3: 'JPN',
      iso2: 'JP',
      nameEn: 'Japan',
      regionId: 'EAS',
      metrics: {
        pop: { value: 123900000, year: 2024 },
        growth: { value: -0.45, year: 2024 },
        birth: { value: 6.0, year: 2023 },
        death: { value: 12.7, year: 2023 },
        life: { value: 84.0, year: 2023 },
        fertility: { value: 1.2, year: 2023 },
        urban: { value: 92.1, year: 2024 },
        density: { value: 341.0, year: 2023 }
      },
      series: {
        'SP.POP.TOTL': toSeries([93216000, 104345000, 116782000, 123537000, 126843000, 128070000, 126261000, 123900000]),
        'SP.DYN.CBRT.IN': toSeries([17.2, 18.8, 13.6, 10.0, 9.4, 8.5, 6.8, 6.0]),
        'SP.DYN.CDRT.IN': toSeries([7.6, 6.9, 6.2, 6.7, 7.7, 9.5, 11.1, 12.7]),
        'SP.DYN.LE00.IN': toSeries([67.7, 71.9, 76.1, 78.8, 81.1, 82.8, 84.6, 84.0]),
        'SP.URB.TOTL.IN.ZS': toSeries([63.3, 71.9, 76.2, 77.3, 78.6, 90.8, 91.8, 92.1])
      }
    },
    IDN: {
      iso3: 'IDN',
      iso2: 'ID',
      nameEn: 'Indonesia',
      regionId: 'EAS',
      metrics: {
        pop: { value: 283500000, year: 2024 },
        growth: { value: 0.8, year: 2024 },
        birth: { value: 15.8, year: 2023 },
        death: { value: 6.9, year: 2023 },
        life: { value: 71.1, year: 2023 },
        fertility: { value: 2.1, year: 2023 },
        urban: { value: 59.1, year: 2024 },
        density: { value: 149.0, year: 2023 }
      },
      series: {
        'SP.POP.TOTL': toSeries([88296070, 114834780, 148177096, 182159874, 214072421, 244016173, 271857970, 283500000]),
        'SP.DYN.CBRT.IN': toSeries([43.5, 39.2, 33.4, 25.4, 21.3, 19.6, 16.5, 15.8]),
        'SP.DYN.CDRT.IN': toSeries([21.3, 15.8, 11.4, 8.6, 7.3, 7.1, 7.4, 6.9]),
        'SP.DYN.LE00.IN': toSeries([46.6, 52.8, 58.3, 63.2, 66.4, 68.4, 68.8, 71.1]),
        'SP.URB.TOTL.IN.ZS': toSeries([14.6, 17.1, 22.1, 30.6, 42.0, 49.9, 56.6, 59.1])
      }
    },
    BRA: {
      iso3: 'BRA',
      iso2: 'BR',
      nameEn: 'Brazil',
      regionId: 'LCN',
      metrics: {
        pop: { value: 212000000, year: 2024 },
        growth: { value: 0.4, year: 2024 },
        birth: { value: 12.2, year: 2023 },
        death: { value: 7.0, year: 2023 },
        life: { value: 75.8, year: 2023 },
        fertility: { value: 1.6, year: 2023 },
        urban: { value: 88.0, year: 2024 },
        density: { value: 25.4, year: 2023 }
      },
      series: {
        'SP.POP.TOTL': toSeries([73092515, 96369875, 122288383, 150706446, 175873720, 196353492, 208660842, 212000000]),
        'SP.DYN.CBRT.IN': toSeries([43.1, 36.4, 31.1, 24.1, 20.1, 15.6, 13.0, 12.2]),
        'SP.DYN.CDRT.IN': toSeries([13.2, 10.6, 8.2, 6.8, 6.1, 6.1, 7.2, 7.0]),
        'SP.DYN.LE00.IN': toSeries([53.5, 58.6, 63.0, 66.2, 70.0, 73.7, 74.0, 75.8]),
        'SP.URB.TOTL.IN.ZS': toSeries([46.1, 55.9, 65.5, 73.9, 81.2, 84.3, 87.1, 88.0])
      }
    },
    CHN: {
      iso3: 'CHN',
      iso2: 'CN',
      nameEn: 'China',
      regionId: 'EAS',
      metrics: {
        pop: { value: 1409000000, year: 2024 },
        growth: { value: -0.1, year: 2024 },
        birth: { value: 6.4, year: 2023 },
        death: { value: 7.9, year: 2023 },
        life: { value: 78.6, year: 2023 },
        fertility: { value: 1.0, year: 2023 },
        urban: { value: 65.8, year: 2024 },
        density: { value: 150.0, year: 2023 }
      },
      series: {
        'SP.POP.TOTL': toSeries([667070000, 818315000, 981235000, 1135185000, 1262645000, 1337705000, 1411100000, 1409000000]),
        'SP.DYN.CBRT.IN': toSeries([20.9, 33.4, 18.2, 21.1, 14.0, 11.9, 8.5, 6.4]),
        'SP.DYN.CDRT.IN': toSeries([25.4, 7.6, 6.3, 6.7, 6.5, 7.1, 7.1, 7.9]),
        'SP.DYN.LE00.IN': toSeries([43.7, 58.7, 66.8, 69.1, 71.9, 75.6, 78.1, 78.6]),
        'SP.URB.TOTL.IN.ZS': toSeries([16.2, 17.4, 19.4, 26.4, 35.9, 49.2, 61.4, 65.8])
      }
    },
    NGA: {
      iso3: 'NGA',
      iso2: 'NG',
      nameEn: 'Nigeria',
      regionId: 'SSF',
      metrics: {
        pop: { value: 232700000, year: 2024 },
        growth: { value: 2.1, year: 2024 },
        birth: { value: 33.0, year: 2023 },
        death: { value: 12.1, year: 2023 },
        life: { value: 54.5, year: 2023 },
        fertility: { value: 4.5, year: 2023 },
        urban: { value: 55.0, year: 2024 },
        density: { value: 251.0, year: 2023 }
      },
      series: {
        'SP.POP.TOTL': toSeries([44928342, 55569264, 72951439, 95214257, 122851984, 160952853, 208327405, 232700000]),
        'SP.DYN.CBRT.IN': toSeries([47.4, 46.5, 45.8, 44.1, 43.2, 41.0, 35.0, 33.0]),
        'SP.DYN.CDRT.IN': toSeries([26.2, 22.8, 19.6, 18.2, 17.2, 14.3, 13.0, 12.1]),
        'SP.DYN.LE00.IN': toSeries([37.2, 40.9, 45.6, 46.1, 47.2, 50.9, 52.9, 54.5]),
        'SP.URB.TOTL.IN.ZS': toSeries([15.4, 17.8, 22.0, 29.7, 34.8, 43.5, 52.0, 55.0])
      }
    },
    USA: {
      iso3: 'USA',
      iso2: 'US',
      nameEn: 'United States',
      regionId: 'NAC',
      metrics: {
        pop: { value: 340100000, year: 2024 },
        growth: { value: 0.9, year: 2024 },
        birth: { value: 10.7, year: 2023 },
        death: { value: 9.2, year: 2023 },
        life: { value: 78.4, year: 2023 },
        fertility: { value: 1.62, year: 2023 },
        urban: { value: 83.5, year: 2024 },
        density: { value: 37.0, year: 2023 }
      },
      series: {
        'SP.POP.TOTL': toSeries([180671000, 205052000, 227225000, 249623000, 282162411, 309327143, 331511512, 340100000]),
        'SP.DYN.CBRT.IN': toSeries([23.7, 18.4, 15.9, 16.7, 14.4, 13.0, 10.9, 10.7]),
        'SP.DYN.CDRT.IN': toSeries([9.5, 9.5, 8.8, 8.6, 8.5, 8.0, 10.3, 9.2]),
        'SP.DYN.LE00.IN': toSeries([69.8, 70.8, 73.7, 75.2, 76.6, 78.5, 77.0, 78.4]),
        'SP.URB.TOTL.IN.ZS': toSeries([70.0, 73.6, 73.7, 75.3, 79.1, 80.8, 82.7, 83.5])
      }
    },
    CHL: {
      iso3: 'CHL',
      iso2: 'CL',
      nameEn: 'Chile',
      regionId: 'LCN',
      metrics: {
        pop: { value: 19760000, year: 2024 },
        growth: { value: 0.5, year: 2024 },
        birth: { value: 9.8, year: 2023 },
        death: { value: 6.4, year: 2023 },
        life: { value: 81.2, year: 2023 },
        fertility: { value: 1.17, year: 2023 },
        urban: { value: 88.1, year: 2024 },
        density: { value: 26.5, year: 2023 }
      },
      series: {
        'SP.POP.TOTL': toSeries([8132990, 9820481, 11469828, 13342868, 15351799, 17004162, 19300315, 19760000]),
        'SP.DYN.CBRT.IN': toSeries([36.8, 27.6, 22.8, 22.6, 16.5, 14.3, 10.6, 9.8]),
        'SP.DYN.CDRT.IN': toSeries([12.9, 8.9, 6.7, 5.9, 5.3, 5.7, 6.6, 6.4]),
        'SP.DYN.LE00.IN': toSeries([57.1, 63.1, 69.2, 73.6, 76.9, 78.7, 79.4, 81.2]),
        'SP.URB.TOTL.IN.ZS': toSeries([67.8, 75.2, 81.2, 83.3, 86.1, 87.1, 87.7, 88.1])
      }
    },
    IND: {
      iso3: 'IND',
      iso2: 'IN',
      nameEn: 'India',
      regionId: 'SAS',
      metrics: {
        pop: { value: 1451000000, year: 2024 },
        growth: { value: 0.9, year: 2024 },
        birth: { value: 16.1, year: 2023 },
        death: { value: 6.6, year: 2023 },
        life: { value: 72.0, year: 2023 },
        fertility: { value: 1.98, year: 2023 },
        urban: { value: 36.9, year: 2024 },
        density: { value: 486.0, year: 2023 }
      },
      series: {
        'SP.POP.TOTL': toSeries([445954579, 557501301, 696828385, 870452165, 1059633675, 1240613620, 1396387127, 1451000000]),
        'SP.DYN.CBRT.IN': toSeries([42.0, 39.0, 35.1, 30.8, 26.1, 21.0, 16.8, 16.1]),
        'SP.DYN.CDRT.IN': toSeries([22.7, 17.5, 13.0, 10.6, 8.6, 7.6, 7.4, 6.6]),
        'SP.DYN.LE00.IN': toSeries([41.1, 47.7, 53.9, 58.6, 62.7, 66.9, 70.1, 72.0]),
        'SP.URB.TOTL.IN.ZS': toSeries([17.9, 19.8, 23.1, 25.5, 27.7, 30.9, 34.9, 36.9])
      }
    }
  };

  // Compacte offline fallback-piramides (% van totale bevolking, 17 vijfjaarsgroepen 0–4 t/m 80+)
  // alleen gebruikt wanneer de live World Bank API tijdelijk onbereikbaar is.
  const FALLBACK_PYRAMIDS = {
    NLD: {
      1960: {
        m: [5.2, 5.0, 4.9, 4.1, 3.6, 3.4, 3.3, 3.2, 2.9, 2.8, 2.6, 2.3, 1.9, 1.6, 1.2, 0.8, 0.6],
        f: [4.9, 4.8, 4.7, 3.9, 3.5, 3.3, 3.3, 3.3, 3.0, 2.9, 2.7, 2.5, 2.2, 1.8, 1.4, 1.0, 0.8]
      },
      2024: {
        m: [2.5, 2.5, 2.7, 2.9, 3.2, 3.4, 3.4, 3.2, 3.0, 3.0, 3.4, 3.6, 3.4, 2.9, 2.5, 2.2, 1.9],
        f: [2.4, 2.4, 2.6, 2.7, 3.0, 3.2, 3.2, 3.1, 3.0, 3.0, 3.4, 3.6, 3.4, 3.0, 2.7, 2.5, 2.9]
      }
    },
    NGA: {
      1960: {
        m: [9.0, 7.2, 6.0, 5.0, 4.3, 3.7, 3.2, 2.7, 2.3, 1.9, 1.5, 1.2, 0.9, 0.6, 0.4, 0.2, 0.1],
        f: [8.8, 7.0, 5.8, 4.9, 4.2, 3.7, 3.2, 2.7, 2.3, 1.9, 1.5, 1.2, 0.9, 0.6, 0.4, 0.2, 0.1]
      },
      2024: {
        m: [7.8, 7.2, 6.6, 5.6, 4.7, 3.9, 3.2, 2.7, 2.2, 1.8, 1.4, 1.1, 0.8, 0.6, 0.4, 0.2, 0.1],
        f: [7.5, 7.0, 6.3, 5.4, 4.5, 3.8, 3.1, 2.6, 2.1, 1.7, 1.4, 1.1, 0.8, 0.6, 0.4, 0.3, 0.2]
      }
    },
    JPN: {
      1960: {
        m: [4.2, 5.0, 5.9, 4.9, 4.5, 4.4, 4.0, 2.9, 2.4, 2.4, 2.2, 1.9, 1.5, 1.1, 0.7, 0.4, 0.3],
        f: [4.0, 4.8, 5.7, 4.8, 4.5, 4.4, 4.1, 3.6, 2.9, 2.7, 2.3, 2.0, 1.6, 1.3, 1.0, 0.6, 0.5]
      },
      2024: {
        m: [1.7, 2.0, 2.2, 2.3, 2.5, 2.6, 2.6, 2.9, 3.1, 3.5, 3.9, 3.4, 3.1, 2.9, 3.3, 3.1, 3.7],
        f: [1.6, 1.9, 2.1, 2.2, 2.4, 2.5, 2.5, 2.8, 3.0, 3.4, 3.8, 3.3, 3.1, 3.0, 3.6, 3.7, 6.1]
      }
    },
    CHN: {
      1960: {
        m: [7.4, 6.9, 5.7, 4.5, 4.2, 4.0, 3.6, 3.2, 2.8, 2.5, 2.1, 1.7, 1.2, 0.8, 0.5, 0.2, 0.1],
        f: [6.9, 6.4, 5.2, 4.1, 3.8, 3.6, 3.2, 2.9, 2.6, 2.4, 2.1, 1.8, 1.4, 1.0, 0.6, 0.3, 0.2]
      },
      2024: {
        m: [2.1, 2.8, 3.1, 3.1, 3.0, 3.1, 3.8, 4.2, 3.6, 3.4, 4.2, 4.2, 3.3, 2.5, 2.1, 1.2, 1.0],
        f: [1.9, 2.5, 2.7, 2.7, 2.7, 2.9, 3.6, 3.9, 3.4, 3.2, 4.1, 4.1, 3.2, 2.6, 2.3, 1.5, 1.7]
      }
    },
    IND: {
      1960: {
        m: [8.0, 6.9, 5.9, 5.0, 4.5, 4.0, 3.5, 3.0, 2.6, 2.2, 1.8, 1.4, 1.1, 0.7, 0.4, 0.2, 0.1],
        f: [7.6, 6.5, 5.5, 4.7, 4.2, 3.7, 3.2, 2.7, 2.3, 2.0, 1.6, 1.3, 1.0, 0.7, 0.4, 0.2, 0.1]
      },
      2024: {
        m: [4.2, 4.2, 4.4, 4.6, 4.6, 4.4, 4.2, 3.9, 3.5, 3.1, 2.7, 2.3, 1.9, 1.5, 1.1, 0.6, 0.4],
        f: [3.9, 3.9, 4.0, 4.2, 4.2, 4.0, 3.9, 3.7, 3.3, 3.0, 2.6, 2.3, 1.9, 1.6, 1.2, 0.8, 0.6]
      }
    },
    WLD: {
      1960: {
        m: [7.3, 6.3, 5.4, 4.5, 4.1, 3.7, 3.4, 2.9, 2.5, 2.2, 1.9, 1.6, 1.2, 0.9, 0.6, 0.3, 0.2],
        f: [7.0, 6.0, 5.1, 4.3, 4.0, 3.6, 3.3, 2.9, 2.5, 2.3, 2.0, 1.7, 1.4, 1.0, 0.7, 0.5, 0.3]
      },
      2024: {
        m: [4.1, 4.2, 4.2, 4.1, 4.0, 3.9, 3.9, 3.7, 3.3, 3.0, 2.9, 2.6, 2.1, 1.7, 1.3, 0.8, 0.6],
        f: [3.9, 4.0, 3.9, 3.8, 3.7, 3.7, 3.7, 3.6, 3.2, 3.0, 2.9, 2.6, 2.2, 1.9, 1.5, 1.1, 1.0]
      }
    }
  };

  window.LANDEN_NL = {
    REGION_ORDER,
    REGION_LABELS,
    COUNTRY_NAMES_NL,
    QUICK_PICKS,
    FALLBACK_DATA,
    FALLBACK_PYRAMIDS,
    resolveCountryNameNl,
    resolveRegionNl
  };
})();
