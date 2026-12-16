/**
 * GeoAtlas — Lesinhoud, begrippen en checkvragen (Onderbouw HAVO/VWO)
 *
 * TIP VOOR DE DOCENT:
 * Je kunt hier heel makkelijk teksten, leerjaren, begrippen en klasvragen aanpassen.
 * Sla dit bestand op en ververs de browser (F5) om je wijziging direct te zien.
 */

window.GEO_DATA = {
  models: [
    {
      id: 'plate-tectonics',
      title: 'Platentektoniek & Aardbevingen',
      shortTitle: 'Platentektoniek',
      theme: 'Fysisch',
      themeLabel: 'Fysische aardrijkskunde',
      grades: ['1', '2'],
      gradeLabel: 'Klas 1–2 havo/vwo',
      bannerClass: 'theme-tectonics',
      summary:
        'Ontdek hoe aardplaten bewegen door convectiestromen in de aardmantel en hoe convergente, divergente en transforme plaatgrenzen zorgen voor aardbevingen en vulkanen.',
      steps: [
        {
          title: 'Motor onder de aardkorst',
          text: 'In de hete, stroperige aardmantel (asthenosfeer) ontstaan convectiestromen: warm gesteente stijgt op, koelt bovenin iets af en zakt weer terug. Daardoor schuiven de aardplaten langzaam mee (enkele centimeters per jaar).'
        },
        {
          title: 'Convergent (naar elkaar toe — subductie)',
          text: 'Wanneer een zware oceanische plaat tegen een lichtere continentale plaat botst, duikt de oceanische plaat eronder (subductie). Er ontstaat een diepe trog, zware aardbevingen en explosief vulkanisme op het continent (zoals bij de Andes).'
        },
        {
          title: 'Divergent (uit elkaar)',
          text: 'Platen bewegen van elkaar weg. Magma uit de mantel stijgt op, stolt en vormt nieuwe oceanische korst. Dit zie je bij de Midden-Atlantische Rug en op IJsland.'
        },
        {
          title: 'Transform (langs elkaar)',
          text: 'Platen schuren horizontaal langs elkaar heen. Ze haken vaak vast waardoor spanning opbouwt. Als de spanning plotseling losschiet, ontstaat een ondiepe, vaak krachtige aardbeving (zoals bij de San Andreasbreuk).'
        }
      ],
      glossary: [
        {
          term: 'Subductie',
          def: 'Het proces waarbij een zwaardere oceanische aardplaat onder een lichtere continentale (of andere oceanische) plaat de aardmantel in duikt.'
        },
        {
          term: 'Convectiestroom',
          def: 'Een langzame kringloop van heet opstijgend en iets koeler dalend materiaal in de aardmantel die platen laat bewegen.'
        },
        {
          term: 'Trog',
          def: 'Een zeer diepe, langgerekte geul op de oceaanbodem die ontstaat op de plek waar een oceanische plaat onder een andere plaat duikt.'
        },
        {
          term: 'Midoceanische rug',
          def: 'Een onderzees gebergte langs een divergente plaatgrens waar magma omhoog komt en nieuwe zeebodem vormt.'
        },
        {
          term: 'Hypocentrum & Epicentrum',
          def: 'Het hypocentrum is de plek diep in de aarde waar een aardbeving ontstaat; het epicentrum ligt recht erboven aan het aardoppervlak.'
        },
        {
          term: 'Stratovulkaan',
          def: 'Een steile, explosieve vulkaan die vaak voorkomt bij subductiezones door taai, gasrijk magma.'
        }
      ],
      questions: [
        {
          q: 'Waarom duikt bij een botsing tussen een oceanische en een continentale plaat altijd de oceanische plaat naar beneden?',
          a: 'Oceanische korst bestaat vooral uit basalt en heeft een hogere dichtheid (is zwaarder) dan continentale korst (vooral graniet).'
        },
        {
          q: 'Komen bij een transforme plaatgrens veel vulkanen voor? Leg uit waarom wel of niet.',
          a: 'Nee, nauwelijks. De platen schuren langs elkaar zonder dat er een plaat de mantel in duikt of dat er een grote spleet ontstaat waar magma opstijgt.'
        }
      ]
    },
    {
      id: 'demographic-transition',
      title: 'Demografisch Transitiemodel',
      shortTitle: 'Demografische transitie',
      theme: 'Sociaal',
      themeLabel: 'Bevolking & ruimte',
      grades: ['2', '3'],
      gradeLabel: 'Klas 2–3 havo/vwo',
      bannerClass: 'theme-demography',
      summary:
        'Volg hoe het geboortecijfer, sterftecijfer en de totale bevolkingsomvang van een land veranderen naarmate de welvaart en gezondheidszorg stijgen.',
      steps: [
        {
          title: 'Fase 1: Hoog geboorte- en sterftecijfer',
          text: 'Beide cijfers zijn hoog (rond 35–40‰) en schommelen door ziekten of misoogsten. De natuurlijke bevolkingsgroei is daardoor klein. Tegenwoordig bevinden vrijwel geen hele landen zich meer in fase 1.'
        },
        {
          title: 'Fase 2: Sterftecijfer daalt snel',
          text: 'Betere voeding, schoon drinkwater en medicijnen zorgen dat het sterftecijfer scherp daalt. Het geboortecijfer blijft nog hoog: er ontstaat een groot geboorteoverschot en snelle bevolkingsgroei (bijv. Niger, Tsjaad).'
        },
        {
          title: 'Fase 3: Geboortecijfer daalt mee',
          text: 'Door verstedelijking, beter onderwijs (vooral voor meisjes), anticonceptie en lagere kindersterfte kiezen gezinnen voor minder kinderen. De bevolking groeit nog wel, maar steeds minder snel (bijv. India, Mexico).'
        },
        {
          title: 'Fase 4 & 5: Laag evenwicht en vergrijzing',
          text: 'In fase 4 zijn geboorte- en sterftecijfer beide laag (bijv. Nederland, VS). In fase 5 stijgt het sterftecijfer licht door vergrijzing en daalt het geboortecijfer onder het sterftecijfer: er ontstaat natuurlijke bevolkingskrimp (bijv. Japan, Italië).'
        }
      ],
      glossary: [
        {
          term: 'Geboortecijfer (‰)',
          def: 'Het aantal levendgeborenen per 1.000 inwoners in één jaar (uitgedrukt in promille).'
        },
        {
          term: 'Sterftecijfer (‰)',
          def: 'Het aantal overledenen per 1.000 inwoners in één jaar.'
        },
        {
          term: 'Geboorteoverschot',
          def: 'Er worden in een jaar meer mensen geboren dan er sterven: de bevolking groeit op natuurlijke wijze.'
        },
        {
          term: 'Sterfteoverschot',
          def: 'Er sterven in een jaar meer mensen dan er geboren worden (kenmerkend voor fase 5).'
        },
        {
          term: 'Vergrijzing',
          def: 'Het aandeel ouderen (65+) binnen de totale bevolking neemt toe, onder andere door hogere levensverwachting en minder geboorten.'
        },
        {
          term: 'Demografische transitie',
          def: 'De overgang van een bevolking met hoge geboorte- en sterftecijfers naar lage geboorte- en sterftecijfers.'
        }
      ],
      questions: [
        {
          q: 'In welke fase groeit de bevolking het allersnelst, en hoe zie je dat aan de grafiek?',
          a: 'In fase 2 (en het begin van fase 3). De verticale afstand tussen het geboortecijfer en het sterftecijfer is daar het grootst.'
        },
        {
          q: 'Waarom stijgt het sterftecijfer in fase 5 weer iets, terwijl de gezondheidszorg juist heel goed is?',
          a: 'Door sterke vergrijzing is een groot deel van de bevolking op hoge leeftijd, waardoor er relatief meer mensen per 1.000 inwoners overlijden.'
        }
      ]
    },
    {
      id: 'orographic-rain',
      title: 'Stuwingsregen & Waterkringloop',
      shortTitle: 'Stuwingsregen',
      theme: 'Klimaat',
      themeLabel: 'Klimaat & weer',
      grades: ['1', '2'],
      gradeLabel: 'Klas 1–2 havo/vwo',
      bannerClass: 'theme-rain',
      summary:
        'Zie stap voor stap waarom het aan de loefzijde van een gebergte veel regent en waarom achter het gebergte een droge regenschaduw ontstaat.',
      steps: [
        {
          title: 'Verdamping boven zee (aanlandige wind)',
          text: 'De zon verwarmt het zeewater, waardoor water verdampt tot onzichtbare waterdamp. Een aanlandige wind blaast deze warme, vochtige lucht richting het land en het gebergte.'
        },
        {
          title: 'Stijgen & afkoelen aan de loefzijde',
          text: 'De lucht botst tegen de berghelling (de loefzijde) en wordt gedwongen op te stijgen. Hoe hoger je komt, hoe kouder het wordt (gemiddeld 0,6 °C tot 1 °C kouder per 100 meter).'
        },
        {
          title: 'Condensatie en stuwingsregen',
          text: 'Koude lucht kan minder waterdamp vasthouden dan warme lucht. De waterdamp condenseert tot wolkendruppels en valt als stuwingsregen (of sneeuw op grote hoogte) aan de loefzijde.'
        },
        {
          title: 'Dalende lucht & regenschaduw (lijzijde)',
          text: 'Over de bergtop heen is de lucht het meeste vocht kwijt. Aan de achterkant (de lijzijde) daalt de lucht, warmt weer op en neemt juist vocht op. Hier ligt de droge regenschaduw.'
        }
      ],
      glossary: [
        {
          term: 'Loefzijde',
          def: 'De kant van een gebergte waar de wind tegenaan waait. Hier stijgt de lucht en valt veel stuwingsregen.'
        },
        {
          term: 'Lijzijde',
          def: 'De beschutte achterkant van een gebergte (uit de wind). Hier daalt de lucht en is het veel droger.'
        },
        {
          term: 'Regenschaduw',
          def: 'Het droge gebied aan de lijzijde van een gebergte omdat de wolken aan de loefzijde al zijn uitgeregend.'
        },
        {
          term: 'Condensatie',
          def: 'De overgang van onzichtbare waterdamp (gas) naar kleine waterdruppeltjes (wolken) wanneer lucht afkoelt.'
        },
        {
          term: 'Aanlandige wind',
          def: 'Wind die vanaf zee het land op waait en daardoor vaak veel vocht meeneemt.'
        },
        {
          term: 'Stuwingsregen',
          def: 'Neerslag die ontstaat doordat vochtige lucht tegen een gebergte omhoog wordt gestuwd, afkoelt en condenseert.'
        }
      ],
      questions: [
        {
          q: 'Wat gebeurt er met de hoeveelheid regen en het klimaat aan de lijzijde als je de berg in het model hoger maakt?',
          a: 'De lucht moet hoger stijgen en koelt sterker af, waardoor nog meer vocht aan de loefzijde uitregent en de regenschaduw aan de lijzijde nog droger wordt.'
        },
        {
          q: 'Waarom verdwijnen wolken vaak zodra de lucht over de bergtop naar beneden zakt?',
          a: 'Dalende lucht warmt op. Warmere lucht kan meer waterdamp bevatten, waardoor de wolkendruppeltjes weer verdampen.'
        }
      ]
    },
    {
      id: 'global-circulation',
      title: 'Mondiale Luchtcirculatie & Winden',
      shortTitle: 'Mondiale luchtcirculatie',
      theme: 'Klimaat',
      themeLabel: 'Klimaat & weer',
      grades: ['2', '3'],
      gradeLabel: 'Klas 2–3 havo/vwo',
      bannerClass: 'theme-atmosphere',
      summary:
        'Begrijp hoe zonnewarmte, lagedruk- en hogedrukgebieden, de Hadleycel en het corioliseffect zorgen voor passaten, westenwinden en klimaatzones op aarde.',
      steps: [
        {
          title: 'Lagedruk bij de evenaar (ITCZ)',
          text: 'Bij de evenaar schijnt de zon recht van boven. De lucht warmt sterk op, stijgt op, koelt hoog in de atmosfeer af en vormt zware regenwolken (tropisch regenwoud). Aan het aardoppervlak ontstaat een lagedrukgebied (minimum).'
        },
        {
          title: 'Hogedruk rond 30° NB en ZB (Hadleycel)',
          text: 'De opgestegen lucht stroomt hoog in de atmosfeer richting 30° breedte, koelt af en daalt daar weer naar de aarde. Dalende lucht warmt op en is droog: hier liggen veel grote woestijnen (zoals de Sahara).'
        },
        {
          title: 'Wind waait van Hoog naar Laag',
          text: 'Aan het aardoppervlak stroomt lucht altijd van een hogedrukgebied (30°) naar een lagedrukgebied (0° en 60°). Zo ontstaan de passaatwinden richting de evenaar en westenwinden richting Nederland (rond 52° NB).'
        },
        {
          title: 'Het Corioliseffect (Wet van Buys Ballot)',
          text: 'Omdat de aarde om haar as draait, waait wind niet rechtuit. Op het noordelijk halfrond krijgt elke wind een afwijking naar rechts; op het zuidelijk halfrond naar links.'
        }
      ],
      glossary: [
        {
          term: 'ITCZ',
          def: 'Intertropische Convergentiezone: de gordel van lagedruk en stijgende lucht rond de evenaar waar de passaten samenkomen.'
        },
        {
          term: 'Hadleycel',
          def: 'De grote luchtcirculatie tussen de evenaar (opstijgende lucht) en 30° NB/ZB (dalende lucht).'
        },
        {
          term: 'Corioliseffect',
          def: 'De schijnbare afbuiging van bewegende lucht (wind) door de draaiing van de aarde: naar rechts op het noordelijk halfrond en naar links op het zuidelijk halfrond.'
        },
        {
          term: 'Passaatwinden',
          def: 'Vaste winden die vanaf de hogedrukgebieden bij 30° naar de evenaar waaien (NO-passaat op NH, ZO-passaat op ZH).'
        },
        {
          term: 'Hogedrukgebied (Maximum)',
          def: 'Gebied waar lucht daalt en opwarmt; vaak zonnig en droog weer (rond 30° NB/ZB en de polen).'
        },
        {
          term: 'Lagedrukgebied (Minimum)',
          def: 'Gebied waar lucht opstijgt en afkoelt; vaak bewolkt en nat weer (rond 0° en 60° NB/ZB).'
        }
      ],
      questions: [
        {
          q: 'Waarom liggen veel grote woestijnen (zoals de Sahara en de Australische Outback) rond 30° NB en 30° ZB?',
          a: 'Daar ligt een permanent hogedrukgebied met dalende lucht. Dalende lucht warmt op en droogt uit, waardoor er nauwelijks wolken of regen ontstaan.'
        },
        {
          q: 'Schakel in het model tussen juni en december. Wat gebeurt er met de ITCZ en waarom?',
          a: 'De ITCZ schuift mee met de hoogste zonnestand: in juni ligt hij ten noorden van de evenaar en in december ten zuiden van de evenaar.'
        }
      ]
    },
    {
      id: 'river-profile',
      title: 'Rivierprofiel, Erosie & Sedimentatie',
      shortTitle: 'Rivierprofiel',
      theme: 'Water',
      themeLabel: 'Water & landschap',
      grades: ['1', '2'],
      gradeLabel: 'Klas 1–2 havo/vwo',
      bannerClass: 'theme-river',
      summary:
        'Volg een rivier van bron tot monding en bekijk hoe verval en stroomsnelheid bepalen waar gesteente wordt uitgeschuurd (erosie) en waar grind, zand en klei bezinken (sedimentatie).',
      steps: [
        {
          title: 'Bovenloop: steil verhang en sterke erosie',
          text: 'Hoog in het gebergte is de helling steil en stroomt het water snel. De rivier snijdt zich diep in de bodem (diepte-erosie), vormt een V-vormig dal en neemt grote stenen en grind mee.'
        },
        {
          title: 'Middenloop: transport en meanders',
          text: 'Het landschap wordt vlakker en de stroomsnelheid neemt iets af. Zwaar grind blijft achter. De rivier gaat kronkelen (meanderen): in de buitenbocht stroomt het water sneller (erosie) en in de binnenbocht langzamer (sedimentatie).'
        },
        {
          title: 'Benedenloop: vlak land en sedimentatie',
          text: 'Dicht bij zee (zoals in Nederland) is het verhang heel klein. De rivier stroomt traag en zet fijn materiaal (zand en klei) af in uiterwaarden en bij de monding (delta of estuarium).'
        },
        {
          title: 'Hoogwater en uiterwaarden',
          text: 'Bij veel smeltwater of neerslag stijgt de waterstand. In de benedenloop overstromen de uiterwaarden tussen de zomer- en winterdijk, waardoor vruchtbare rivierklei wordt afgezet.'
        }
      ],
      glossary: [
        {
          term: 'Erosie',
          def: 'Het uitschuren en meenemen van gesteente en bodemmateriaal door stromend water (of ijs en wind).'
        },
        {
          term: 'Sedimentatie',
          def: 'Het bezinken en neerleggen van vervoerd materiaal (grind, zand, klei) zodra de stroomsnelheid van het water afneemt.'
        },
        {
          term: 'Verhang',
          def: 'Het gemiddelde hoogteverschil per kilometer rivierlengte. Groot verhang = snelle stroming.'
        },
        {
          term: 'Meander',
          def: 'Een natuurlijke, kronkelende bocht in een rivier in de midden- en benedenloop.'
        },
        {
          term: 'Buitenbocht & Binnenbocht',
          def: 'In de buitenbocht stroomt het water het snelst (erosie/slijting); in de binnenbocht het traagst (sedimentatie/zandbank).'
        },
        {
          term: 'Uiterwaarden',
          def: 'Het buitendijkse gebied tussen de zomerdijk en de winterdijk dat bij hoogwater onder water mag lopen.'
        }
      ],
      questions: [
        {
          q: 'Waarom vind je in de bergen vooral grote keien en grind in de rivier, en in Nederland vooral zand en klei?',
          a: 'Hoe sneller het water stroomt, hoe zwaardere deeltjes het kan vervoeren. Zodra de rivier vlakker en trager wordt, bezinkt eerst het zware grind, daarna zand en pas helemaal aan het eind de lichte klei.'
        },
        {
          q: 'Als een rivier meandert, aan welke kant van de bocht (binnen of buiten) moet je liever géén huis bouwen?',
          a: 'Niet aan de buitenbocht! Daar is de stroomsnelheid het hoogst en slijt de oever door erosie steeds verder weg.'
        }
      ]
    },
    {
      id: 'gletsjer-simulatie-3d',
      title: 'Alpiene Gletsjersimulatie (3D)',
      shortTitle: 'Gletsjersimulatie 3D',
      theme: 'Water',
      themeLabel: 'Water & landschap',
      grades: ['1', '2', '3'],
      gradeLabel: 'Klas 1–3 havo/vwo',
      bannerClass: 'theme-glacier',
      is3D: true,
      previewImage: 'gletsjer-simulatie-3d/img/gletsjermeer-praktijk.jpg',
      externalUrl: 'gletsjer-simulatie-3d/index.html',
      summary:
        'Verken in interactief 3D hoe een Alpiene gletsjer ontstaat uit firn, een V-dal uitschuurt tot een U-dal, morenen afzet, smeltwatertunnels vormt en zich terugtrekt door klimaatverandering.',
      steps: [
        {
          title: 'Van sneeuw naar firn en gletsjerijs',
          text: 'Boven de sneeuwgrens blijft sneeuw liggen, klinkt in tot korrelige firn en wordt onder hoge druk omgevormd tot gletsjerijs.'
        },
        {
          title: 'Gletsjererosie: van V-dal naar U-dal',
          text: 'De bewegende ijsmassa schuurt met meegenomen puin (abrasie) de dalwanden en bodem uit tot een breed, steil U-dal.'
        },
        {
          title: 'Morenen en smeltwater',
          text: 'De gletsjer vervoert en deponeert gesteente als zij-, midden-, grond- en eindmorene. Onder het ijs stroomt smeltwater via de gletsjerpoort naar buiten.'
        }
      ],
      glossary: [
        {
          term: 'Firn',
          def: 'Oude, samengeperste korrelige sneeuw die de tussenstap vormt tussen verse sneeuw en massief gletsjerijs.'
        },
        {
          term: 'U-dal',
          def: 'Een breed dal met steile wanden en een vlakke bodem, uitgeschuurd door een gletsjer (in tegenstelling tot het V-dal van een rivier).'
        },
        {
          term: 'Abrasie',
          def: 'Het schurende effect van stenen en puin die aan de onderkant van een bewegende gletsjer over de rotsbodem krassen.'
        },
        {
          term: 'Morene',
          def: 'Puin, stenen en zand die door een gletsjer worden meegenomen en afgezet (zoals zijmorene, grondmorene en eindmorene).'
        },
        {
          term: 'Gletsjerpoort',
          def: 'De tunnelopening aan het uiteinde (de tong) van een gletsjer waaruit het smeltwater als gletsjerrivier naar buiten stroomt.'
        },
        {
          term: 'Terugtrekking',
          def: 'Het korter en dunner worden van een gletsjer wanneer er door opwarming meer ijs smelt dan er bovenin aan nieuwe sneeuw bijkomt.'
        }
      ],
      questions: []
    },
    {
      id: 'waterval-schaffhausen-3d',
      title: 'Waterval bij Schaffhausen (3D)',
      shortTitle: 'Rheinfall 3D',
      theme: 'Water',
      themeLabel: 'Water & landschap',
      grades: ['1', '2', '3'],
      gradeLabel: 'Klas 1–3 havo/vwo',
      bannerClass: 'theme-waterfall',
      is3D: true,
      externalUrl: 'waterval-schaffhausen-3d/index.html',
      summary:
        'Volg in interactief 3D de 3 fases van de Rheinfall bij Schaffhausen: van waterval over hard gesteente (laag A) en ondermijning in zacht gesteente (laag B) tot terugschrijdende erosie en stroomversnelling.',
      steps: [
        {
          title: 'Fase 1: Ontstaan & uitholling',
          text: 'De Rijn stort over een harde gesteentelaag (laag A) naar beneden en schuurt een diep kolkgat uit in het zachtere gesteente (laag B) eronder.'
        },
        {
          title: 'Fase 2: Ondermijning & terugschrijdende erosie',
          text: 'Het zachte gesteente holt verder uit onder de harde laag. Overhangende stukken hard gesteente breken af en vallen in het kolkgat, waardoor de waterval stroomopwaarts opschuift.'
        },
        {
          title: 'Fase 3: Stroomversnelling (geleidelijke helling)',
          text: 'Na duizenden jaren verdwijnt de steile val: beide gesteentelagen slijten schuin af en de waterval verandert in een snelle stroomversnelling.'
        }
      ],
      glossary: [
        {
          term: 'Hard gesteente (Laag A)',
          def: 'Stevig gesteente (zoals kalksteen bij Schaffhausen) dat slechts langzaam erodeert en de rand van de waterval vormt.'
        },
        {
          term: 'Zacht gesteente (Laag B)',
          def: 'Minder stevig gesteente onder laag A dat veel sneller wegschuurt door het neerstortende water.'
        },
        {
          term: 'Ondermijning',
          def: 'Het uithollen van zacht gesteente onder een harde laag, waardoor deze gaat overhangen en afbrokkelt.'
        },
        {
          term: 'Kolkgat',
          def: 'De diepe, uitgeschuurde kom onderaan een waterval waarin afgebroken stenen rondwervelen.'
        },
        {
          term: 'Terugschrijdende erosie',
          def: 'Het langzaam stroomopwaarts verplaatsen van een waterval door voortdurende ondermijning en afbrokkeling.'
        },
        {
          term: 'Stroomversnelling',
          def: 'Een schuin aflopend, snel stromend stuk rivier dat overblijft wanneer een verticale waterval op lange termijn is afgesleten.'
        }
      ],
      questions: []
    }
  ]
};
