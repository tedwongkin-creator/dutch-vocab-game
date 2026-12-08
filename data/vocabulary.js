(function () {
  const CATEGORIES = [
    { id: 'greetings', icon: '👋', en: 'Greetings & Gezellig', nl: 'Begroetingen & Gezellig' },
    { id: 'food', icon: '🧀', en: 'Food, Café & Borrel', nl: 'Eten, Café & Borrel' },
    { id: 'travel', icon: '🚲', en: 'Cycling & City', nl: 'Fietsen & Stad' },
    { id: 'daily', icon: '🏠', en: 'Home & Daily Life', nl: 'Thuis & Dagelijks Leven' },
    { id: 'verbs', icon: '⚡', en: 'Core & Separable Verbs', nl: 'Werkwoorden' },
    { id: 'work', icon: '💼', en: 'Work & Inburgering', nl: 'Werk & Inburgering' },
    { id: 'false-friends', icon: '⚠️', en: 'False Friends & Idioms', nl: 'Valse Vrienden & Taal' },
    { id: 'debate', icon: '🏛️', en: 'Society & Opinions', nl: 'Maatschappij & Mening' },
  ];

  const WORDS = [
    // ==================== A1 (32 words) ====================
    {
      id: 'nl_001', nl: 'goedemorgen', pron: 'khoo-duh-MOR-khuh', en: 'good morning', nlDef: 'groet in de ochtend',
      pos: 'phrase', category: 'greetings', level: 'A1',
      exampleNl: 'Goedemorgen, hoe gaat het vandaag?', exampleEn: 'Good morning, how are you today?',
    },
    {
      id: 'nl_002', nl: 'alsjeblieft', pron: 'ahl-shuh-BLEEFT', en: 'please / here you go (informal)', nlDef: 'beleefd woord bij vragen of geven',
      pos: 'phrase', category: 'greetings', level: 'A1',
      exampleNl: 'Een koffie met melk, alsjeblieft.', exampleEn: 'One coffee with milk, please.',
    },
    {
      id: 'nl_003', nl: 'dank je wel', pron: 'dahnk yuh vel', en: 'thank you very much', nlDef: 'vriendelijke manier om te bedanken',
      pos: 'phrase', category: 'greetings', level: 'A1',
      exampleNl: 'Dank je wel voor je snelle hulp!', exampleEn: 'Thank you very much for your quick help!',
    },
    {
      id: 'nl_004', nl: 'tot ziens', pron: 'tot seens', en: 'see you later / goodbye', nlDef: 'afscheidsgroet',
      pos: 'phrase', category: 'greetings', level: 'A1',
      exampleNl: 'Bedankt voor de koffie, tot ziens!', exampleEn: 'Thanks for the coffee, see you later!',
    },
    {
      id: 'nl_005', nl: 'gezellig', pron: 'khuh-ZEL-likh', en: 'cozy / warm / convivial', nlDef: 'sfeervol, warm en fijn samen zijn',
      pos: 'adj', category: 'greetings', level: 'A1',
      exampleNl: 'Het is heel gezellig in dit kleine café.', exampleEn: 'It is very cozy in this little café.',
    },
    {
      id: 'nl_006', nl: 'lekker', pron: 'LEK-ker', en: 'tasty / nice / pleasant', nlDef: 'smakelijk of gewoon heel fijn',
      pos: 'adj', category: 'greetings', level: 'A1',
      exampleNl: 'Deze verse stroopwafel is echt lekker!', exampleEn: 'This fresh stroopwafel is really tasty!',
    },
    {
      id: 'nl_007', nl: 'de koffie', pron: 'duh KOF-fee', en: 'the coffee', nlDef: 'warme drank van koffiebonen',
      pos: 'noun-de', category: 'food', level: 'A1',
      exampleNl: 'Ik drink elke ochtend een kopje koffie.', exampleEn: 'I drink a cup of coffee every morning.',
    },
    {
      id: 'nl_008', nl: 'het brood', pron: 'het broht', en: 'the bread', nlDef: 'gebakken voedsel van meel en water',
      pos: 'noun-het', category: 'food', level: 'A1',
      exampleNl: 'Wij kopen vers brood bij de bakker.', exampleEn: 'We buy fresh bread at the bakery.',
    },
    {
      id: 'nl_009', nl: 'de kaas', pron: 'duh kahs', en: 'the cheese', nlDef: 'zuivelproduct van melk',
      pos: 'noun-de', category: 'food', level: 'A1',
      exampleNl: 'Nederland is beroemd om oude kaas.', exampleEn: 'The Netherlands is famous for aged cheese.',
    },
    {
      id: 'nl_010', nl: 'het water', pron: 'het VAH-ter', en: 'the water', nlDef: 'heldere drank zonder smaak',
      pos: 'noun-het', category: 'food', level: 'A1',
      exampleNl: 'Mag ik een glas kraanwater erbij?', exampleEn: 'May I have a glass of tap water with that?',
    },
    {
      id: 'nl_011', nl: 'het ontbijt', pron: 'het ont-BITE', en: 'the breakfast', nlDef: 'eerste maaltijd van de dag',
      pos: 'noun-het', category: 'food', level: 'A1',
      exampleNl: 'Voor het ontbijt eet ik yoghurt met fruit.', exampleEn: 'For breakfast I eat yogurt with fruit.',
    },
    {
      id: 'nl_012', nl: 'de rekening', pron: 'duh RAY-kuh-ning', en: 'the bill / check / account', nlDef: 'overzicht van het bedrag dat je moet betalen',
      pos: 'noun-de', category: 'food', level: 'A1',
      exampleNl: 'Mogen wij de rekening betalen, alstublieft?', exampleEn: 'May we pay the bill, please?',
    },
    {
      id: 'nl_013', nl: 'de fiets', pron: 'duh feets', en: 'the bicycle', nlDef: 'vervoermiddel met twee wielen en trappers',
      pos: 'noun-de', category: 'travel', level: 'A1',
      exampleNl: 'Ik ga bijna altijd op de fiets naar werk.', exampleEn: 'I almost always go to work by bicycle.',
    },
    {
      id: 'nl_014', nl: 'de trein', pron: 'duh trine', en: 'the train', nlDef: 'openbaar vervoer op het spoor',
      pos: 'noun-de', category: 'travel', level: 'A1',
      exampleNl: 'De trein naar Utrecht vertrekt over vijf minuten.', exampleEn: 'The train to Utrecht departs in five minutes.',
    },
    {
      id: 'nl_015', nl: 'het station', pron: 'het stah-SHON', en: 'the station', nlDef: 'plek waar treinen aankomen en vertrekken',
      pos: 'noun-het', category: 'travel', level: 'A1',
      exampleNl: 'We spreken af voor het centraal station.', exampleEn: 'We are meeting in front of the central station.',
    },
    {
      id: 'nl_016', nl: 'de gracht', pron: 'duh krakht', en: 'the canal (in a city)', nlDef: 'gegraven waterweg midden in een stad',
      pos: 'noun-de', category: 'travel', level: 'A1',
      exampleNl: 'We wandelen langzaam langs de mooie gracht.', exampleEn: 'We walk slowly along the pretty canal.',
    },
    {
      id: 'nl_017', nl: 'de straat', pron: 'duh straht', en: 'the street', nlDef: 'weg met huizen of winkels',
      pos: 'noun-de', category: 'travel', level: 'A1',
      exampleNl: 'Mijn vriend woont in een rustige straat.', exampleEn: 'My friend lives on a quiet street.',
    },
    {
      id: 'nl_018', nl: 'het kaartje', pron: 'het KAHR-tyuh', en: 'the ticket / small card', nlDef: 'toegangsbewijs of vervoersbewijs (altijd het!)',
      pos: 'noun-het', category: 'travel', level: 'A1',
      exampleNl: 'Ik heb online een kaartje voor het museum gekocht.', exampleEn: 'I bought a ticket for the museum online.',
    },
    {
      id: 'nl_019', nl: 'het huis', pron: 'het hows', en: 'the house', nlDef: 'gebouw waarin mensen wonen',
      pos: 'noun-het', category: 'daily', level: 'A1',
      exampleNl: 'Ons nieuwe huis heeft een zonnige tuin.', exampleEn: 'Our new house has a sunny garden.',
    },
    {
      id: 'nl_020', nl: 'het weer', pron: 'het vair', en: 'the weather', nlDef: 'zon, regen, wind en temperatuur buiten',
      pos: 'noun-het', category: 'daily', level: 'A1',
      exampleNl: 'Het weer in Nederland verandert heel snel.', exampleEn: 'The weather in the Netherlands changes very fast.',
    },
    {
      id: 'nl_021', nl: 'de regen', pron: 'duh RAY-khuh', en: 'the rain', nlDef: 'waterdruppels uit de wolken',
      pos: 'noun-de', category: 'daily', level: 'A1',
      exampleNl: 'Ondanks de regen fietsen mensen vrolijk verder.', exampleEn: 'Despite the rain people cycle happily onward.',
    },
    {
      id: 'nl_022', nl: 'de sleutel', pron: 'duh SLUH-tul', en: 'the key', nlDef: 'voorwerp om een slot te openen',
      pos: 'noun-de', category: 'daily', level: 'A1',
      exampleNl: 'Waar heb ik mijn fietssleutel gelegd?', exampleEn: 'Where did I put my bike key?',
    },
    {
      id: 'nl_023', nl: 'vandaag', pron: 'vahn-DAHKH', en: 'today', nlDef: 'op deze huidige dag',
      pos: 'adv', category: 'daily', level: 'A1',
      exampleNl: 'Vandaag heb ik geen vergaderingen op kantoor.', exampleEn: 'Today I have no meetings at the office.',
    },
    {
      id: 'nl_024', nl: 'morgen', pron: 'MOR-khuh', en: 'tomorrow / morning', nlDef: 'de dag na vandaag',
      pos: 'adv', category: 'daily', level: 'A1',
      exampleNl: 'Morgen gaan we samen naar de markt.', exampleEn: 'Tomorrow we are going to the market together.',
    },
    {
      id: 'nl_025', nl: 'wonen', pron: 'VOH-nuh', en: 'to live / reside', nlDef: 'ergens je vaste woonplaats hebben',
      pos: 'verb', category: 'verbs', level: 'A1',
      exampleNl: 'Ik woon nu twee jaar in Rotterdam.', exampleEn: 'I have lived in Rotterdam for two years now.',
    },
    {
      id: 'nl_026', nl: 'werken', pron: 'VER-kuh', en: 'to work', nlDef: 'een baan of taak uitvoeren',
      pos: 'verb', category: 'verbs', level: 'A1',
      exampleNl: 'Zij werkt vier dagen per week in Delft.', exampleEn: 'She works four days a week in Delft.',
    },
    {
      id: 'nl_027', nl: 'spreken', pron: 'SPRAY-kuh', en: 'to speak', nlDef: 'een taal praten of iets bespreken',
      pos: 'verb', category: 'verbs', level: 'A1',
      exampleNl: 'Ik spreek een beetje Nederlands, maar ik leer snel.', exampleEn: 'I speak a little Dutch, but I learn fast.',
    },
    {
      id: 'nl_028', nl: 'kopen', pron: 'KOH-puh', en: 'to buy', nlDef: 'iets aanschaffen met geld',
      pos: 'verb', category: 'verbs', level: 'A1',
      exampleNl: 'Op zaterdag kopen we verse bloemen op het plein.', exampleEn: 'On Saturday we buy fresh flowers on the square.',
    },
    {
      id: 'nl_029', nl: 'begrijpen', pron: 'buh-KRY-puh', en: 'to understand', nlDef: 'snappen wat iemand bedoelt',
      pos: 'verb', category: 'verbs', level: 'A1',
      exampleNl: 'Kunt u dat langzamer zeggen? Ik begrijp het niet.', exampleEn: 'Could you say that slower? I do not understand.',
    },
    {
      id: 'nl_030', nl: 'de winkel', pron: 'duh VIN-kul', en: 'the shop / store', nlDef: 'zaak waar je spullen kunt kopen',
      pos: 'false-friend', category: 'false-friends', level: 'A1',
      warning: { en: 'Not "wrinkle"! "de winkel" means shop/store.', nl: 'Geen Engels "wrinkle" — betekent gewoon winkel/zaak.' },
      exampleNl: 'De kleine winkel op de hoek sluit om zes uur.', exampleEn: 'The little shop on the corner closes at six o’clock.',
    },
    {
      id: 'nl_031', nl: 'bellen', pron: 'BEL-luh', en: 'to call (by phone)', nlDef: 'telefonisch contact opnemen',
      pos: 'false-friend', category: 'false-friends', level: 'A1',
      warning: { en: 'Not just ringing a bell—it is the main Dutch verb for calling someone on the phone!', nl: 'Het gewone werkwoord voor telefoneren.' },
      exampleNl: 'Ik bel je vanavond zodra ik thuis ben.', exampleEn: 'I will call you tonight as soon as I am home.',
    },
    {
      id: 'nl_032', nl: 'slim', pron: 'slim', en: 'smart / clever', nlDef: 'intelligent of handig bedacht',
      pos: 'false-friend', category: 'false-friends', level: 'A1',
      warning: { en: 'False friend! "slim" means smart/clever, NOT thin ("slank").', nl: 'Valse vriend met Engels: betekent intelligent, niet slank!' },
      exampleNl: 'Dat is echt een heel slim idee voor ons project.', exampleEn: 'That is really a very smart idea for our project.',
    },

    // ==================== A2 (32 words) ====================
    {
      id: 'nl_033', nl: 'de borrel', pron: 'duh BOR-rul', en: 'casual drinks & snacks gathering', nlDef: 'gezellig samenzijn met drankjes en hapjes',
      pos: 'noun-de', category: 'food', level: 'A2',
      exampleNl: 'Vrijdagmiddag hebben we een borrel met collega’s.', exampleEn: 'Friday afternoon we have drinks with colleagues.',
    },
    {
      id: 'nl_034', nl: 'het terras', pron: 'het ter-RAHS', en: 'the outdoor café patio', nlDef: 'buitenzitplek bij een café of restaurant',
      pos: 'noun-het', category: 'food', level: 'A2',
      exampleNl: 'Zodra de zon schijnt, zit elk terras direct vol.', exampleEn: 'As soon as the sun shines, every patio fills up immediately.',
    },
    {
      id: 'nl_035', nl: 'de boodschappen', pron: 'duh BOHT-skhah-puh', en: 'the groceries', nlDef: 'eten en spullen die je in de supermarkt haalt',
      pos: 'noun-de', category: 'food', level: 'A2',
      exampleNl: 'Na werk doe ik snel boodschappen voor het avondeten.', exampleEn: 'After work I quickly do grocery shopping for dinner.',
    },
    {
      id: 'nl_036', nl: 'smakelijk', pron: 'SMAH-kuh-luk', en: 'delicious / enjoy your meal', nlDef: 'lekker van smaak (eet smakelijk!)',
      pos: 'adj', category: 'food', level: 'A2',
      exampleNl: 'Eet smakelijk iedereen, de soep is nog warm!', exampleEn: 'Enjoy your meal everyone, the soup is still warm!',
    },
    {
      id: 'nl_037', nl: 'het fietspad', pron: 'het FEETS-paht', en: 'the bike lane / cycle path', nlDef: 'aparte rode weg speciaal voor fietsers',
      pos: 'noun-het', category: 'travel', level: 'A2',
      exampleNl: 'Pas op dat je niet op het fietspad loopt!', exampleEn: 'Be careful not to walk in the bike lane!',
    },
    {
      id: 'nl_038', nl: 'de vertraging', pron: 'duh ver-TRAH-khing', en: 'the delay', nlDef: 'later aankomen of vertrekken dan gepland',
      pos: 'noun-de', category: 'travel', level: 'A2',
      exampleNl: 'De intercity heeft helaas tien minuten vertraging.', exampleEn: 'The intercity train unfortunately has a ten-minute delay.',
    },
    {
      id: 'nl_039', nl: 'overstappen', pron: 'OH-ver-stah-puh', en: 'to transfer (train/bus)', nlDef: 'van de ene trein of bus naar de andere gaan',
      pos: 'sep-verb', category: 'travel', level: 'A2',
      exampleNl: 'In Zwolle stap je over op spoor vier.', exampleEn: 'In Zwolle you transfer at platform four.',
    },
    {
      id: 'nl_040', nl: 'de buurt', pron: 'duh buurt', en: 'the neighborhood', nlDef: 'de directe omgeving rond je woning',
      pos: 'noun-de', category: 'daily', level: 'A2',
      exampleNl: 'Onze buurt heeft twee parken en een goede bakker.', exampleEn: 'Our neighborhood has two parks and a good bakery.',
    },
    {
      id: 'nl_041', nl: 'de buren', pron: 'duh BUU-ruh', en: 'the neighbors', nlDef: 'mensen die naast je wonen',
      pos: 'noun-de', category: 'daily', level: 'A2',
      exampleNl: 'Onze buren hebben ons vriendelijk welkom geheten.', exampleEn: 'Our neighbors welcomed us warmly.',
    },
    {
      id: 'nl_042', nl: 'de afspraak', pron: 'duh AHF-sprahk', en: 'the appointment / arrangement', nlDef: 'afgesproken tijdstip om elkaar te zien',
      pos: 'noun-de', category: 'daily', level: 'A2',
      exampleNl: 'Ik heb morgenochtend een afspraak bij de tandarts.', exampleEn: 'I have an appointment at the dentist tomorrow morning.',
    },
    {
      id: 'nl_043', nl: 'de agenda', pron: 'duh ah-KHEN-dah', en: 'the calendar / planner', nlDef: 'boekje of app met al je afspraken',
      pos: 'noun-de', category: 'daily', level: 'A2',
      exampleNl: 'Wacht even, ik pak mijn agenda erbij.', exampleEn: 'Hold on, let me grab my planner.',
    },
    {
      id: 'nl_044', nl: 'opstaan', pron: 'OP-stahn', en: 'to get up / wake up', nlDef: 'uit bed komen in de ochtend',
      pos: 'sep-verb', category: 'verbs', level: 'A2',
      exampleNl: 'Doordeweeks sta ik altijd om zeven uur op.', exampleEn: 'On weekdays I always get up at seven o’clock.',
    },
    {
      id: 'nl_045', nl: 'afspreken', pron: 'AHF-spray-kuh', en: 'to make plans / agree to meet', nlDef: 'samen een datum en tijd vastleggen',
      pos: 'sep-verb', category: 'verbs', level: 'A2',
      exampleNl: 'Zullen we volgende week donderdag afspreken?', exampleEn: 'Shall we make plans for next Thursday?',
    },
    {
      id: 'nl_046', nl: 'uitnodigen', pron: 'OWT-noh-duh-khuh', en: 'to invite', nlDef: 'iemand vragen om langs te komen',
      pos: 'sep-verb', category: 'verbs', level: 'A2',
      exampleNl: 'Zij nodigt haar hele familie uit voor het diner.', exampleEn: 'She invites her whole family for dinner.',
    },
    {
      id: 'nl_047', nl: 'meedoen', pron: 'MAY-doon', en: 'to join in / participate', nlDef: 'samen met anderen deelnemen aan een activiteit',
      pos: 'sep-verb', category: 'verbs', level: 'A2',
      exampleNl: 'Doe je vanavond mee met de pubquiz?', exampleEn: 'Are you joining the pub quiz tonight?',
    },
    {
      id: 'nl_048', nl: 'opruimen', pron: 'OP-row-muh', en: 'to tidy up / clean up', nlDef: 'spullen netjes op hun plek zetten',
      pos: 'sep-verb', category: 'verbs', level: 'A2',
      exampleNl: 'Na het feestje ruimen we samen de keuken op.', exampleEn: 'After the party we tidy up the kitchen together.',
    },
    {
      id: 'nl_049', nl: 'meenemen', pron: 'MAY-nay-muh', en: 'to bring along / take away', nlDef: 'iets bij je dragen naar een andere plek',
      pos: 'sep-verb', category: 'verbs', level: 'A2',
      exampleNl: 'Neem een paraplu mee, want het gaat regenen.', exampleEn: 'Bring an umbrella along, because it is going to rain.',
    },
    {
      id: 'nl_050', nl: 'de huisarts', pron: 'duh HOWS-ahrts', en: 'the family doctor / GP', nlDef: 'eerste dokter bij wie je in Nederland terechtkunt',
      pos: 'noun-de', category: 'work', level: 'A2',
      exampleNl: 'In Nederland bel je eerst de huisarts voor advies.', exampleEn: 'In the Netherlands you call the GP first for advice.',
    },
    {
      id: 'nl_051', nl: 'de gemeente', pron: 'duh khuh-MAYN-tuh', en: 'the municipality / city hall', nlDef: 'lokaal bestuur waar je je inschrijft',
      pos: 'noun-de', category: 'work', level: 'A2',
      exampleNl: 'Je moet je binnen vijf dagen bij de gemeente inschrijven.', exampleEn: 'You must register at the municipality within five days.',
    },
    {
      id: 'nl_052', nl: 'de vergadering', pron: 'duh ver-KHAH-duh-ring', en: 'the meeting', nlDef: 'overleg op het werk met collega’s',
      pos: 'noun-de', category: 'work', level: 'A2',
      exampleNl: 'De wekelijkse vergadering begint precies om tien uur.', exampleEn: 'The weekly meeting starts at exactly ten o’clock.',
    },
    {
      id: 'nl_053', nl: 'de collega', pron: 'duh kol-LAY-khah', en: 'the colleague', nlDef: 'iemand met wie je samenwerkt',
      pos: 'noun-de', category: 'work', level: 'A2',
      exampleNl: 'Mijn nieuwe collega helpt me met Nederlands oefenen.', exampleEn: 'My new colleague helps me practice Dutch.',
    },
    {
      id: 'nl_054', nl: 'gefeliciteerd', pron: 'khuh-fay-lee-see-TAIRT', en: 'congratulations!', nlDef: 'felicitatie bij een verjaardag of succes',
      pos: 'phrase', category: 'greetings', level: 'A2',
      exampleNl: 'Gefeliciteerd met je verjaardag en je nieuwe baan!', exampleEn: 'Congratulations on your birthday and your new job!',
    },
    {
      id: 'nl_055', nl: 'jammer', pron: 'YAH-mer', en: 'a pity / too bad', nlDef: 'spijtig, jammer genoeg niet gelukt',
      pos: 'adj', category: 'greetings', level: 'A2',
      exampleNl: 'Wat jammer dat je er vanavond niet bij kunt zijn.', exampleEn: 'What a pity that you cannot be there tonight.',
    },
    {
      id: 'nl_056', nl: 'helaas', pron: 'hay-LAHS', en: 'unfortunately', nlDef: 'jammer genoeg',
      pos: 'adv', category: 'greetings', level: 'A2',
      exampleNl: 'Helaas zijn alle kaartjes voor zaterdag uitverkocht.', exampleEn: 'Unfortunately all tickets for Saturday are sold out.',
    },
    {
      id: 'nl_057', nl: 'het weerbericht', pron: 'het VAIR-buh-rikht', en: 'the weather forecast', nlDef: 'voorspelling van het weer voor de komende dagen',
      pos: 'noun-het', category: 'daily', level: 'A2',
      exampleNl: 'Volgens het weerbericht wordt het weekend zonnig.', exampleEn: 'According to the weather forecast the weekend will be sunny.',
    },
    {
      id: 'nl_058', nl: 'de korting', pron: 'duh KOR-ting', en: 'the discount', nlDef: 'lagere prijs tijdens een aanbieding',
      pos: 'noun-de', category: 'food', level: 'A2',
      exampleNl: 'Met een bonuskaart krijg je dertig procent korting.', exampleEn: 'With a loyalty card you get thirty percent discount.',
    },
    {
      id: 'nl_059', nl: 'op tijd', pron: 'op tite', en: 'on time', nlDef: 'precies op het afgesproken moment',
      pos: 'phrase', category: 'daily', level: 'A2',
      exampleNl: 'Nederlanders vinden het belangrijk om op tijd te komen.', exampleEn: 'Dutch people find it important to arrive on time.',
    },
    {
      id: 'nl_060', nl: 'eigenlijk', pron: 'EYE-khuh-luk', en: 'actually / really', nlDef: 'in werkelijkheid, als je eerlijk bent',
      pos: 'adv', category: 'greetings', level: 'A2',
      exampleNl: 'Eigenlijk vind ik fietsen fijner dan autorijden.', exampleEn: 'Actually I find cycling nicer than driving.',
    },
    {
      id: 'nl_061', nl: 'gewoon', pron: 'khuh-VOHN', en: 'just / simply / ordinary', nlDef: 'normaal of zonder gedoe',
      pos: 'adv', category: 'greetings', level: 'A2',
      exampleNl: 'Doe maar gewoon, dan doe je al gek genoeg.', exampleEn: 'Just act normal, that is crazy enough already (Dutch proverb).',
    },
    {
      id: 'nl_062', nl: 'de taal', pron: 'duh tahl', en: 'the language', nlDef: 'systeem van woorden waarmee mensen communiceren',
      pos: 'noun-de', category: 'work', level: 'A2',
      exampleNl: 'Door dagelijks te lezen leer je de taal sneller.', exampleEn: 'By reading daily you learn the language faster.',
    },
    {
      id: 'nl_063', nl: 'het verschil', pron: 'het ver-SKHIL', en: 'the difference', nlDef: 'waarin twee dingen niet hetzelfde zijn',
      pos: 'noun-het', category: 'daily', level: 'A2',
      exampleNl: 'Wat is het verschil tussen kennen en weten?', exampleEn: 'What is the difference between kennen and weten?',
    },
    {
      id: 'nl_064', nl: 'de kans', pron: 'duh kahns', en: 'the chance / opportunity', nlDef: 'mogelijkheid dat iets gebeurt',
      pos: 'noun-de', category: 'work', level: 'A2',
      exampleNl: 'Er is een grote kans op regen vanmiddag.', exampleEn: 'There is a big chance of rain this afternoon.',
    },

    // ==================== B1 (32 words) ====================
    {
      id: 'nl_065', nl: 'meevallen', pron: 'MAY-vahl-luh', en: 'to turn out better than expected', nlDef: 'beter zijn dan je vooraf had gedacht',
      pos: 'sep-verb', category: 'false-friends', level: 'B1',
      warning: { en: 'Uniquely Dutch verb! Opposite is "tegenvallen" (to disappoint).', nl: 'Typisch Nederlands werkwoord; tegenovergestelde is tegenvallen.' },
      exampleNl: 'Het examen viel gelukkig heel erg mee!', exampleEn: 'The exam thankfully turned out much easier than expected!',
    },
    {
      id: 'nl_066', nl: 'tegenvallen', pron: 'TAY-khuh-vahl-luh', en: 'to disappoint / turn out worse than expected', nlDef: 'minder leuk of moeilijker zijn dan verwacht',
      pos: 'sep-verb', category: 'false-friends', level: 'B1',
      exampleNl: 'De nieuwe film viel ons eerlijk gezegd een beetje tegen.', exampleEn: 'The new film honestly disappointed us a little.',
    },
    {
      id: 'nl_067', nl: 'brutaal', pron: 'bruu-TAHL', en: 'cheeky / impudent / bold', nlDef: 'onbeleefd vrijpostig tegen iemand',
      pos: 'false-friend', category: 'false-friends', level: 'B1',
      warning: { en: 'False friend! "brutaal" means cheeky/rude, NOT violent/brutal ("wreed").', nl: 'Betekent onbeschaamd/vrijpostig, niet gewelddadig.' },
      exampleNl: 'Die vraag was nogal brutaal, maar hij bedoelde het goed.', exampleEn: 'That question was rather cheeky, though he meant well.',
    },
    {
      id: 'nl_068', nl: 'eventueel', pron: 'ay-ven-tuu-AYL', en: 'possibly / if needed / optionally', nlDef: 'als het nodig of handig is',
      pos: 'false-friend', category: 'false-friends', level: 'B1',
      warning: { en: 'False friend! "eventueel" means possibly/optionally, NOT eventually ("uiteindelijk").', nl: 'Betekent mogelijk/indien nodig, niet uiteindelijk!' },
      exampleNl: 'We kunnen eventueel morgenochtend nog even bellen.', exampleEn: 'We could possibly call briefly tomorrow morning if needed.',
    },
    {
      id: 'nl_069', nl: 'actueel', pron: 'ahk-tuu-AYL', en: 'current / up-to-date / topical', nlDef: 'wat nu speelt in het nieuws of de tijd',
      pos: 'false-friend', category: 'false-friends', level: 'B1',
      warning: { en: 'False friend! "actueel" means current/topical, NOT actual ("werkelijk").', nl: 'Betekent huidig/van nu, niet werkelijk.' },
      exampleNl: 'Duurzame energie blijft een heel actueel onderwerp.', exampleEn: 'Sustainable energy remains a very current topic.',
    },
    {
      id: 'nl_070', nl: 'de map', pron: 'duh mahp', en: 'the folder / binder', nlDef: 'omslag of digitale map voor documenten',
      pos: 'false-friend', category: 'false-friends', level: 'B1',
      warning: { en: 'False friend! "de map" is a folder (a geographic map is "de kaart").', nl: 'Geen landkaart ("de kaart"), maar een ordner of computermap.' },
      exampleNl: 'Alle contracten staan netjes in de gedeelde map.', exampleEn: 'All contracts are neatly inside the shared folder.',
    },
    {
      id: 'nl_071', nl: 'de brief', pron: 'duh breef', en: 'the letter (mail)', nlDef: 'geschreven bericht op papier in een envelop',
      pos: 'false-friend', category: 'false-friends', level: 'B1',
      warning: { en: 'False friend! "de brief" means a letter, NOT short/brief ("kort").', nl: 'Betekent een postbrief, niet kort.' },
      exampleNl: 'Ik kreeg vandaag een officiële brief van de belastingdienst.', exampleEn: 'I received an official letter from the tax office today.',
    },
    {
      id: 'nl_072', nl: 'uitwaaien', pron: 'OWT-vah-yuh', en: 'to clear one’s head in the wind', nlDef: 'lekker in de frisse wind wandelen om je hoofd leeg te maken',
      pos: 'sep-verb', category: 'false-friends', level: 'B1',
      exampleNl: 'Na een drukke werkweek gaan we uitwaaien aan zee.', exampleEn: 'After a busy workweek we go clear our heads by the sea.',
    },
    {
      id: 'nl_073', nl: 'de sollicitatie', pron: 'duh sol-lee-see-TAH-tsee', en: 'the job application', nlDef: 'aanmelding voor een openstaande functie',
      pos: 'noun-de', category: 'work', level: 'B1',
      exampleNl: 'Mijn sollicitatie verliep gelukkig heel ontspannen.', exampleEn: 'My job application thankfully went very smoothly.',
    },
    {
      id: 'nl_074', nl: 'de ervaring', pron: 'duh er-VAH-ring', en: 'the experience', nlDef: 'kennis en vaardigheid opgedaan in de praktijk',
      pos: 'noun-de', category: 'work', level: 'B1',
      exampleNl: 'Zij heeft ruime ervaring met internationale teams.', exampleEn: 'She has extensive experience with international teams.',
    },
    {
      id: 'nl_075', nl: 'de werkdruk', pron: 'duh VERK-druk', en: 'the workload / work pressure', nlDef: 'mate van stress en drukte op het werk',
      pos: 'noun-de', category: 'work', level: 'B1',
      exampleNl: 'We moeten de werkdruk beter verdelen binnen het team.', exampleEn: 'We need to distribute the workload better within the team.',
    },
    {
      id: 'nl_076', nl: 'thuiswerken', pron: 'TOWS-ver-kuh', en: 'to work from home', nlDef: 'vanuit huis je werk doen via laptop',
      pos: 'sep-verb', category: 'work', level: 'B1',
      exampleNl: 'Op woensdag en vrijdag werk ik meestal thuis.', exampleEn: 'On Wednesday and Friday I usually work from home.',
    },
    {
      id: 'nl_077', nl: 'het overleg', pron: 'het OH-ver-lekh', en: 'the consultation / discussion', nlDef: 'gesprek om samen tot een besluit te komen',
      pos: 'noun-het', category: 'work', level: 'B1',
      exampleNl: 'In goed overleg hebben we de deadline verschoven.', exampleEn: 'In mutual consultation we moved the deadline.',
    },
    {
      id: 'nl_078', nl: 'de inburgering', pron: 'duh IN-bur-khuh-ring', en: 'civic integration (in NL)', nlDef: 'proces waarbij nieuwkomers taal en samenleving leren kennen',
      pos: 'noun-de', category: 'work', level: 'B1',
      exampleNl: 'Hij oefent elke avond voor zijn inburgeringsexamen.', exampleEn: 'He practices every evening for his civic integration exam.',
    },
    {
      id: 'nl_079', nl: 'de verzekering', pron: 'duh ver-ZAY-kuh-ring', en: 'the insurance', nlDef: 'regeling die onverwachte kosten dekt',
      pos: 'noun-de', category: 'work', level: 'B1',
      exampleNl: 'Een zorgverzekering is verplicht als je hier woont.', exampleEn: 'Health insurance is mandatory when you live here.',
    },
    {
      id: 'nl_080', nl: 'de huur', pron: 'duh huur', en: 'the rent', nlDef: 'maandelijks bedrag voor het huren van een woning',
      pos: 'noun-de', category: 'daily', level: 'B1',
      exampleNl: 'De huur in grote steden is de laatste jaren flink gestegen.', exampleEn: 'Rent in major cities has risen sharply in recent years.',
    },
    {
      id: 'nl_081', nl: 'verhuizen', pron: 'ver-HOW-zuh', en: 'to move house', nlDef: 'naar een andere woning gaan wonen',
      pos: 'verb', category: 'daily', level: 'B1',
      exampleNl: 'Volgende maand verhuizen we naar een groter appartement.', exampleEn: 'Next month we are moving to a bigger apartment.',
    },
    {
      id: 'nl_082', nl: 'aanvragen', pron: 'AHN-vrah-khuh', en: 'to apply for / request', nlDef: 'officieel een document of vergunning vragen',
      pos: 'sep-verb', category: 'verbs', level: 'B1',
      exampleNl: 'Je kunt een nieuw paspoort online aanvragen.', exampleEn: 'You can apply for a new passport online.',
    },
    {
      id: 'nl_083', nl: 'uitzoeken', pron: 'OWT-zoo-kuh', en: 'to figure out / pick out', nlDef: 'onderzoeken hoe iets werkt of iets kiezen',
      pos: 'sep-verb', category: 'verbs', level: 'B1',
      exampleNl: 'Ik zoek vanmiddag uit welke trein het snelst is.', exampleEn: 'I will figure out this afternoon which train is fastest.',
    },
    {
      id: 'nl_084', nl: 'doorgaan', pron: 'DOHR-khahn', en: 'to continue / go ahead', nlDef: 'niet stoppen of volgens plan plaatsvinden',
      pos: 'sep-verb', category: 'verbs', level: 'B1',
      exampleNl: 'Ondanks de wind gaat het concert in het park gewoon door.', exampleEn: 'Despite the wind the concert in the park still goes ahead.',
    },
    {
      id: 'nl_085', nl: 'voorbereiden', pron: 'VOHR-buh-ry-duh', en: 'to prepare', nlDef: 'zorgen dat je klaar bent voor iets',
      pos: 'sep-verb', category: 'verbs', level: 'B1',
      exampleNl: 'Ik bereid mijn presentatie rustig voor met korte notities.', exampleEn: 'I calmly prepare my presentation with short notes.',
    },
    {
      id: 'nl_086', nl: 'uitleggen', pron: 'OWT-lek-khuh', en: 'to explain', nlDef: 'duidelijk maken hoe iets in elkaar zit',
      pos: 'sep-verb', category: 'verbs', level: 'B1',
      exampleNl: 'Kun je me uitleggen wanneer je er gebruikt?', exampleEn: 'Can you explain to me when you use er?',
    },
    {
      id: 'nl_087', nl: 'vergelijken', pron: 'ver-khuh-LY-kuh', en: 'to compare', nlDef: 'kijken naar overeenkomsten en verschillen',
      pos: 'verb', category: 'verbs', level: 'B1',
      exampleNl: 'Het helpt om prijzen rustig te vergelijken voordat je koopt.', exampleEn: 'It helps to compare prices calmly before you buy.',
    },
    {
      id: 'nl_088', nl: 'hoewel', pron: 'hoo-VEL', en: 'although / even though', nlDef: 'voegwoord van tegenstelling (werkwoord achteraan)',
      pos: 'phrase', category: 'debate', level: 'B1',
      exampleNl: 'Hoewel het koud is, fiets ik toch naar kantoor.', exampleEn: 'Although it is cold, I still cycle to the office.',
    },
    {
      id: 'nl_089', nl: 'trouwens', pron: 'TROW-wuns', en: 'by the way', nlDef: 'woord om iets extra’s toe te voegen aan het gesprek',
      pos: 'adv', category: 'greetings', level: 'B1',
      exampleNl: 'Trouwens, heb je dat nieuwe boek al gelezen?', exampleEn: 'By the way, have you read that new book yet?',
    },
    {
      id: 'nl_090', nl: 'uiteindelijk', pron: 'owt-EYE-nduh-luk', en: 'eventually / in the end', nlDef: 'na verloop van tijd als resultaat',
      pos: 'adv', category: 'debate', level: 'B1',
      exampleNl: 'Uiteindelijk hebben we samen een slimme oplossing gevonden.', exampleEn: 'In the end we found a smart solution together.',
    },
    {
      id: 'nl_091', nl: 'het voordeel', pron: 'het VOHR-dayl', en: 'the advantage', nlDef: 'positief punt of gunstige kant',
      pos: 'noun-het', category: 'debate', level: 'B1',
      exampleNl: 'Een groot voordeel van fietsen is dat je nooit in de file staat.', exampleEn: 'A big advantage of cycling is that you are never stuck in traffic.',
    },
    {
      id: 'nl_092', nl: 'het nadeel', pron: 'het NAH-dayl', en: 'the disadvantage', nlDef: 'minpunt of ongunstige kant',
      pos: 'noun-het', category: 'debate', level: 'B1',
      exampleNl: 'Het enige nadeel van de kust is de harde wind.', exampleEn: 'The only disadvantage of the coast is the strong wind.',
    },
    {
      id: 'nl_093', nl: 'de mening', pron: 'duh MAY-ning', en: 'the opinion', nlDef: 'wat iemand persoonlijk ergens van vindt',
      pos: 'noun-de', category: 'debate', level: 'B1',
      exampleNl: 'Naar mijn mening werkt flexibel leren het allerbeste.', exampleEn: 'In my opinion flexible learning works best of all.',
    },
    {
      id: 'nl_094', nl: 'het milieu', pron: 'het meel-YUH', en: 'the environment', nlDef: 'de natuur, lucht en aarde om ons heen',
      pos: 'noun-het', category: 'debate', level: 'B1',
      exampleNl: 'Steeds meer bedrijven nemen maatregelen voor het milieu.', exampleEn: 'More and more companies take measures for the environment.',
    },
    {
      id: 'nl_095', nl: 'de gewoonte', pron: 'duh khuh-VOHN-tuh', en: 'the habit / custom', nlDef: 'iets wat je automatisch en regelmatig doet',
      pos: 'noun-de', category: 'daily', level: 'B1',
      exampleNl: 'Elke dag vijf minuten oefenen wordt snel een goede gewoonte.', exampleEn: 'Practicing five minutes daily quickly becomes a good habit.',
    },
    {
      id: 'nl_096', nl: 'het openbaar vervoer', pron: 'het OH-puh-bahr ver-VOOR', en: 'public transport', nlDef: 'trein, tram, metro en bus voor iedereen',
      pos: 'noun-het', category: 'travel', level: 'B1',
      exampleNl: 'Het openbaar vervoer verbindt bijna alle steden met elkaar.', exampleEn: 'Public transport connects almost all cities with each other.',
    },

    // ==================== B2 (32 words) ====================
    {
      id: 'nl_097', nl: 'duurzaam', pron: 'DUUR-zahm', en: 'sustainable / eco-friendly', nlDef: 'gericht op de toekomst zonder de aarde uit te putten',
      pos: 'adj', category: 'debate', level: 'B2',
      exampleNl: 'Nederlandse steden investeren flink in duurzaam vervoer.', exampleEn: 'Dutch cities invest heavily in sustainable transport.',
    },
    {
      id: 'nl_098', nl: 'de maatschappij', pron: 'duh maht-skhah-PY', en: 'society', nlDef: 'alle mensen die samen een gemeenschap vormen',
      pos: 'noun-de', category: 'debate', level: 'B2',
      exampleNl: 'Digitalisering verandert onze maatschappij in hoog tempo.', exampleEn: 'Digitalization is changing our society at a rapid pace.',
    },
    {
      id: 'nl_099', nl: 'de directheid', pron: 'duh dee-REKT-hite', en: 'directness / bluntness', nlDef: 'open en zonder omwegen zeggen wat je denkt',
      pos: 'noun-de', category: 'debate', level: 'B2',
      exampleNl: 'Nederlandse directheid voelt in het begin soms onwennig aan.', exampleEn: 'Dutch directness sometimes feels unfamiliar at first.',
    },
    {
      id: 'nl_100', nl: 'het compromis', pron: 'het kom-proh-MEE', en: 'the compromise', nlDef: 'oplossing waarbij beide partijen iets toegeven',
      pos: 'noun-het', category: 'debate', level: 'B2',
      exampleNl: 'Dankzij overleg bereikten beide partijen een eerlijk compromis.', exampleEn: 'Thanks to discussion both sides reached a fair compromise.',
    },
    {
      id: 'nl_101', nl: 'polderen', pron: 'POL-duh-ruh', en: 'to reach consensus through dialogue', nlDef: 'samen overleggen tot iedereen zich in het besluit herkent',
      pos: 'verb', category: 'false-friends', level: 'B2',
      warning: { en: 'Cultural keyword! Named after managing polders together—means consensus-building.', nl: 'Typisch Nederlands begrip: door breed overleg tot consensus komen.' },
      exampleNl: 'Polderen kost soms tijd, maar zorgt voor breed draagvlak.', exampleEn: 'Consensus-building sometimes takes time, yet creates broad support.',
    },
    {
      id: 'nl_102', nl: 'het draagvlak', pron: 'het DRAHKH-vlahk', en: 'public support / buy-in', nlDef: 'steun onder mensen voor een plan of maatregel',
      pos: 'noun-het', category: 'debate', level: 'B2',
      exampleNl: 'Zonder voldoende draagvlak lukt het niet om beleid in te voeren.', exampleEn: 'Without enough support it is not possible to implement policy.',
    },
    {
      id: 'nl_103', nl: 'de uitdaging', pron: 'duh OWT-dah-khing', en: 'the challenge', nlDef: 'moeilijke maar interessante opgave',
      pos: 'noun-de', category: 'work', level: 'B2',
      exampleNl: 'De woningmarkt blijft een enorme uitdaging voor jongeren.', exampleEn: 'The housing market remains a huge challenge for young people.',
    },
    {
      id: 'nl_104', nl: 'de oplossing', pron: 'duh OP-los-sing', en: 'the solution', nlDef: 'antwoord waarmee een probleem verdwijnt',
      pos: 'noun-de', category: 'debate', level: 'B2',
      exampleNl: 'Creatieve ingenieurs bedachten een innovatieve oplossing.', exampleEn: 'Creative engineers came up with an innovative solution.',
    },
    {
      id: 'nl_105', nl: 'aantonen', pron: 'AHN-toh-nuh', en: 'to demonstrate / prove', nlDef: 'met bewijzen duidelijk laten zien dat iets klopt',
      pos: 'sep-verb', category: 'debate', level: 'B2',
      exampleNl: 'Recent onderzoek toont aan dat minder auto’s de lucht schoner maken.', exampleEn: 'Recent research shows that fewer cars make the air cleaner.',
    },
    {
      id: 'nl_106', nl: 'beïnvloeden', pron: 'buh-IN-vloo-duh', en: 'to influence / affect', nlDef: 'invloed hebben op hoe iets zich ontwikkelt',
      pos: 'verb', category: 'debate', level: 'B2',
      exampleNl: 'Sociale media beïnvloeden hoe jongeren nieuws volgen.', exampleEn: 'Social media influence how young people follow news.',
    },
    {
      id: 'nl_107', nl: 'overtuigen', pron: 'oh-ver-TOW-khuh', en: 'to convince / persuade', nlDef: 'iemand met goede argumenten laten instemmen',
      pos: 'verb', category: 'debate', level: 'B2',
      exampleNl: 'Haar heldere cijfers wisten het bestuur direct te overtuigen.', exampleEn: 'Her clear figures immediately convinced the board.',
    },
    {
      id: 'nl_108', nl: 'ondersteunen', pron: 'on-der-STUH-nuh', en: 'to support / back up', nlDef: 'hulp of steun bieden aan een plan of persoon',
      pos: 'verb', category: 'work', level: 'B2',
      exampleNl: 'De gemeente ondersteunt lokale initiatieven voor groene daken.', exampleEn: 'The municipality supports local initiatives for green roofs.',
    },
    {
      id: 'nl_109', nl: 'invoeren', pron: 'IN-voo-ruh', en: 'to introduce / implement (a rule)', nlDef: 'een nieuwe regel of systeem officieel laten ingaan',
      pos: 'sep-verb', category: 'debate', level: 'B2',
      exampleNl: 'De stad wil volgend jaar een autovrije zone invoeren.', exampleEn: 'The city wants to introduce a car-free zone next year.',
    },
    {
      id: 'nl_110', nl: 'afhankelijk', pron: 'ahf-HAHNK-uh-luk', en: 'dependent', nlDef: 'iets of iemand nodig hebben om te functioneren',
      pos: 'adj', category: 'debate', level: 'B2',
      exampleNl: 'De planning is sterk afhankelijk van het weer op zee.', exampleEn: 'The schedule is strongly dependent on the weather at sea.',
    },
    {
      id: 'nl_111', nl: 'vanzelfsprekend', pron: 'vahn-zelf-SPRAY-kunt', en: 'self-evident / taken for granted', nlDef: 'zo logisch dat je er bijna niet meer bij stilstaat',
      pos: 'adj', category: 'debate', level: 'B2',
      exampleNl: 'Veilig drinkwater lijkt vanzelfsprekend, maar vereist veel onderhoud.', exampleEn: 'Safe drinking water seems self-evident, yet requires much maintenance.',
    },
    {
      id: 'nl_112', nl: 'desondanks', pron: 'des-on-DAHNKS', en: 'nevertheless / nonetheless', nlDef: 'ondanks dat alles toch',
      pos: 'adv', category: 'debate', level: 'B2',
      exampleNl: 'De verbouwing duurde lang; desondanks zijn alle bewoners tevreden.', exampleEn: 'The renovation took long; nevertheless all residents are satisfied.',
    },
    {
      id: 'nl_113', nl: 'bovendien', pron: 'boh-vuh-DEEN', en: 'moreover / furthermore', nlDef: 'daarnaast ook nog als extra argument',
      pos: 'adv', category: 'debate', level: 'B2',
      exampleNl: 'Treinen zijn snel en bovendien veel beter voor het klimaat.', exampleEn: 'Trains are fast and moreover much better for the climate.',
    },
    {
      id: 'nl_114', nl: 'enerzijds ... anderzijds', pron: 'AY-ner-zites ... AHN-der-zites', en: 'on the one hand ... on the other hand', nlDef: 'twee kanten van een kwestie naast elkaar zetten',
      pos: 'phrase', category: 'debate', level: 'B2',
      exampleNl: 'Enerzijds biedt AI snelheid, anderzijds vraagt het om controle.', exampleEn: 'On the one hand AI offers speed, on the other hand it requires oversight.',
    },
    {
      id: 'nl_115', nl: 'het beleid', pron: 'het buh-LITE', en: 'the policy', nlDef: 'vaste plannen en regels van een overheid of bedrijf',
      pos: 'noun-het', category: 'debate', level: 'B2',
      exampleNl: 'Het nieuwe klimaatbeleid richt zich op schone energie.', exampleEn: 'The new climate policy focuses on clean energy.',
    },
    {
      id: 'nl_116', nl: 'de gevolgen', pron: 'duh khuh-VOL-khuh', en: 'the consequences', nlDef: 'wat er ontstaat als resultaat van een keuze',
      pos: 'noun-de', category: 'debate', level: 'B2',
      exampleNl: 'We moeten de gevolgen voor toekomstige generaties serieus nemen.', exampleEn: 'We must take the consequences for future generations seriously.',
    },
    {
      id: 'nl_117', nl: 'de zeespiegel', pron: 'duh ZAY-spee-khul', en: 'the sea level', nlDef: 'gemiddelde hoogte van het water in de zee',
      pos: 'noun-de', category: 'debate', level: 'B2',
      exampleNl: 'Door de stijgende zeespiegel worden Nederlandse dijken steeds versterkt.', exampleEn: 'Due to rising sea levels Dutch dikes are continuously reinforced.',
    },
    {
      id: 'nl_118', nl: 'de dijk', pron: 'duh dike', en: 'the dike / levee', nlDef: 'hoge waterkering die het land beschermt tegen overstroming',
      pos: 'noun-de', category: 'travel', level: 'B2',
      exampleNl: 'Vanaf de hoge dijk heb je een prachtig uitzicht over de polder.', exampleEn: 'From the high dike you have a magnificent view over the polder.',
    },
    {
      id: 'nl_119', nl: 'de balans', pron: 'duh bah-LAHNS', en: 'the balance', nlDef: 'gezond evenwicht tussen werk en privé',
      pos: 'noun-de', category: 'work', level: 'B2',
      exampleNl: 'Veel Nederlanders bewaken de balans tussen werk en vrije tijd.', exampleEn: 'Many Dutch people guard the balance between work and free time.',
    },
    {
      id: 'nl_120', nl: 'de verantwoordelijkheid', pron: 'duh ver-ahnt-VOHR-duh-luk-hite', en: 'responsibility', nlDef: 'plicht om goed voor iets of iemand te zorgen',
      pos: 'noun-de', category: 'work', level: 'B2',
      exampleNl: 'Iedere afdeling draagt verantwoordelijkheid voor kwaliteit.', exampleEn: 'Every department carries responsibility for quality.',
    },
    {
      id: 'nl_121', nl: 'zich aanpassen', pron: 'zikh AHN-pahs-suh', en: 'to adapt / adjust oneself', nlDef: 'je gedrag aanpassen aan een nieuwe situatie',
      pos: 'sep-verb', category: 'verbs', level: 'B2',
      exampleNl: 'Expats passen zich verrassend snel aan het fietsverkeer aan.', exampleEn: 'Expats adapt surprisingly fast to cycling traffic.',
    },
    {
      id: 'nl_122', nl: 'rekening houden met', pron: 'RAY-kuh-ning HOW-duh met', en: 'to take into account / consider', nlDef: 'ergens bij voorbaat aandacht aan besteden',
      pos: 'phrase', category: 'false-friends', level: 'B2',
      warning: { en: 'Literally "keep bill/account with"—a top B2 phrase for "take into account"!', nl: 'Zeer frequente B2-uitdrukking: vooraf ergens op letten.' },
      exampleNl: 'Houd rekening met extra reistijd tijdens de spits.', exampleEn: 'Take extra travel time into account during rush hour.',
    },
    {
      id: 'nl_123', nl: 'het maakt niet uit', pron: 'het mahkt neet owt', en: 'it does not matter', nlDef: 'het geeft niets, alle opties zijn prima',
      pos: 'phrase', category: 'greetings', level: 'B2',
      exampleNl: 'Koffie of thee? Het maakt mij echt niet uit!', exampleEn: 'Coffee or tea? It really does not matter to me!',
    },
    {
      id: 'nl_124', nl: 'op de hoogte blijven', pron: 'op duh HOHKH-tuh BLY-vuh', en: 'to stay informed / keep up to date', nlDef: 'steeds het nieuwste nieuws over iets weten',
      pos: 'phrase', category: 'work', level: 'B2',
      exampleNl: 'Via de nieuwsbrief blijf je op de hoogte van alle updates.', exampleEn: 'Through the newsletter you stay informed of all updates.',
    },
    {
      id: 'nl_125', nl: 'de nuance', pron: 'duh nuu-AHN-suh', en: 'the nuance / subtle distinction', nlDef: 'fijn verschil dat een mening eerlijker maakt',
      pos: 'noun-de', category: 'debate', level: 'B2',
      exampleNl: 'In een fel debat gaat belangrijke nuance soms verloren.', exampleEn: 'In a heated debate important nuance is sometimes lost.',
    },
    {
      id: 'nl_126', nl: 'de betrokkenheid', pron: 'duh buh-TROK-kuh-hite', en: 'involvement / engagement', nlDef: 'actieve interesse en inzet bij een groep of doel',
      pos: 'noun-de', category: 'work', level: 'B2',
      exampleNl: 'De grote betrokkenheid van vrijwilligers maakt het festival mogelijk.', exampleEn: 'The strong involvement of volunteers makes the festival possible.',
    },
    {
      id: 'nl_127', nl: 'kortom', pron: 'kort-OM', en: 'in short / to sum up', nlDef: 'samenvattend in één korte conclusie',
      pos: 'adv', category: 'debate', level: 'B2',
      exampleNl: 'Kortom, kleine dagelijkse stappen leveren de grootste winst op.', exampleEn: 'In short, small daily steps deliver the biggest gains.',
    },
    {
      id: 'nl_128', nl: 'de samenleving', pron: 'duh SAH-muh-lay-ving', en: 'the community / society', nlDef: 'het samen leven van alle burgers in een land',
      pos: 'noun-de', category: 'debate', level: 'B2',
      exampleNl: 'Een open samenleving begint bij respectvol naar elkaar luisteren.', exampleEn: 'An open society begins with listening respectfully to one another.',
    },
  ];

  window.VocabData = { CATEGORIES, WORDS };
})();
