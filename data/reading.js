(function () {
  const PASSAGES = [
    // ==================== 1. A1: EEN OCHTEND IN AMSTERDAM ====================
    {
      id: 'rd_a1_amsterdam',
      level: 'A1',
      icon: '☕',
      nlTitle: 'Een ochtend in Amsterdam',
      title: { en: 'A Morning in Amsterdam', nl: 'Een ochtend in Amsterdam' },
      summary: {
        en: 'Follow Emma as she gets coffee by the canal and cycles to her Dutch class.',
        nl: 'Volg Emma tijdens haar ochtendkoffie aan de gracht en fietstocht naar de Nederlandse les.',
      },
      sentences: [
        {
          text: 'Goedemorgen! Ik heet Emma en ik woon nu zes maanden in Amsterdam.',
          trans: { en: 'Good morning! My name is Emma and I have now lived in Amsterdam for six months.', nl: 'Emma stelt zich voor en vertelt hoe lang ze al in Amsterdam woont.' },
          chunks: [
            { src: 'Ik heet Emma', meaning: { en: 'My name is Emma', nl: 'naam voorstellen' } },
            { src: 'ik woon nu zes maanden', meaning: { en: 'I have lived for six months now (present tense!)', nl: 'tegenwoordige tijd voor duur tot nu' } },
            { src: 'in Amsterdam', meaning: { en: 'in Amsterdam', nl: 'woonplaats' } },
          ],
          note: { en: 'Dutch uses the PRESENT tense ("ik woon nu zes maanden") for ongoing duration up to now, where English uses "have lived".', nl: 'Voor iets wat nog steeds bezig is, gebruikt het Nederlands de tegenwoordige tijd ("ik woon nu...").' },
        },
        {
          text: 'Elke ochtend drink ik een kopje koffie met melk in een klein café langs de gracht.',
          trans: { en: 'Every morning I drink a cup of coffee with milk in a small café along the canal.', nl: 'Elke ochtend drinkt ze koffie bij de gracht.' },
          chunks: [
            { src: 'Elke ochtend drink ik', meaning: { en: 'Every morning I drink (V2 inversion!)', nl: 'V2-inversie na tijdsaanduiding' } },
            { src: 'een kopje koffie', meaning: { en: 'a cup of coffee (diminutive -je)', nl: 'verkleinwoord voor een kop' } },
            { src: 'in een klein café', meaning: { en: 'in a small café (het café → klein, no -e!)', nl: 'een + klein + het-woord zonder -e' } },
          ],
          note: { en: 'Notice TWO classic Dutch rules in one sentence: V2 inversion ("Elke ochtend drink ik") and "een klein café" (no -e before singular het-word!).', nl: 'Twee kernregels in één zin: inversie ("drink ik") en geen -e bij "een klein café" (het café).' },
        },
        {
          text: 'Het broodje kaas is vers en het personeel is altijd heel vriendelijk.',
          trans: { en: 'The cheese roll is fresh and the staff are always very friendly.', nl: 'Het broodje kaas is vers en de mensen in het café zijn aardig.' },
          chunks: [
            { src: 'Het broodje kaas', meaning: { en: 'The cheese sandwich/roll (diminutive → het)', nl: 'verkleinwoord → altijd het' } },
            { src: 'het personeel is', meaning: { en: 'the staff is (singular in Dutch!)', nl: 'enkelvoudig werkwoord bij personeel' } },
            { src: 'altijd heel vriendelijk', meaning: { en: 'always very friendly', nl: 'bijwoord + bijvoeglijk naamwoord' } },
          ],
          note: { en: '"het personeel" (the staff) takes a SINGULAR verb ("is") in Dutch, unlike British English "the staff are".', nl: '"het personeel" is enkelvoud, dus altijd met "is".' },
        },
        {
          text: 'Na het ontbijt pak ik mijn fiets en fiets ik snel naar mijn Nederlandse les.',
          trans: { en: 'After breakfast I grab my bicycle and cycle quickly to my Dutch class.', nl: 'Na het ontbijt fietst ze naar haar Nederlandse les.' },
          chunks: [
            { src: 'Na het ontbijt pak ik', meaning: { en: 'After breakfast I grab (V2 inversion!)', nl: 'inversie na "Na het ontbijt"' } },
            { src: 'mijn fiets', meaning: { en: 'my bicycle', nl: 'bezittelijk voornaamwoord' } },
            { src: 'naar mijn Nederlandse les', meaning: { en: 'to my Dutch class', nl: 'richting met "naar"' } },
          ],
          note: { en: '"pakken" (to grab/take) is super natural everyday Dutch for taking a bike, train, or coffee: "ik pak de fiets / de trein".', nl: '"pakken" wordt in dagelijks Nederlands heel vaak gebruikt voor vervoer: de fiets of trein pakken.' },
        },
      ],
      cloze: {
        parts: [
          'Goedemorgen! Ik ',
          ' Emma en ik woon nu zes maanden in Amsterdam. Elke ochtend ',
          ' ik een ',
          ' koffie in een klein café langs de gracht. Het broodje kaas ',
          ' vers. Na het ontbijt pak ik mijn fiets en fiets ik ',
          ' mijn Nederlandse les.',
        ],
        blanks: [
          { answer: 'heet', options: ['heet', 'ben', 'heb', 'woon'], explain: { en: '"Ik heet..." is the standard way to say "My name is...".', nl: 'Je naam stel je voor met "Ik heet...".' } },
          { answer: 'drink', options: ['drink', 'drinkt', 'drinken', 'dronk'], explain: { en: 'V2 inversion with "ik": Elke ochtend drink ik.', nl: 'Inversie met "ik": stam zonder -t (drink).' } },
          { answer: 'kopje', options: ['kopje', 'koppen', 'kaartje', 'huisje'], explain: { en: 'A cup of coffee is naturally "een kopje koffie".', nl: 'Nederlanders zeggen bijna altijd "een kopje koffie".' } },
          { answer: 'is', options: ['is', 'zijn', 'ben', 'heeft'], explain: { en: 'Singular subject "Het broodje kaas" takes "is".', nl: 'Enkelvoud "Het broodje kaas" krijgt "is".' } },
          { answer: 'naar', options: ['in', 'op', 'naar', 'van'], explain: { en: 'Movement toward a destination uses "naar" (naar mijn les).', nl: 'Richting naar een plek gebruikt "naar".' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'How long has Emma lived in Amsterdam?', nl: 'Hoe lang woont Emma al in Amsterdam?' },
          options: [
            { en: 'Two weeks', nl: 'Twee weken' },
            { en: 'Six months', nl: 'Zes maanden' },
            { en: 'Three years', nl: 'Drie jaar' },
            { en: 'One month', nl: 'Eén maand' },
          ],
          answer: 1,
          evidence: 'ik woon nu zes maanden in Amsterdam.',
          explain: { en: 'Sentence 1 states she has lived there for six months ("zes maanden").', nl: 'In zin 1 staat "zes maanden".' },
        },
        {
          prompt: { en: 'Where is the little café located?', nl: 'Waar ligt het kleine café?' },
          options: [
            { en: 'Inside the train station', nl: 'In het treinstation' },
            { en: 'Along the canal', nl: 'Langs de gracht' },
            { en: 'By the beach', nl: 'Aan het strand' },
            { en: 'Next to the airport', nl: 'Naast het vliegveld' },
          ],
          answer: 1,
          evidence: 'in een klein café langs de gracht.',
          explain: { en: 'Sentence 2 says "langs de gracht" (along the canal).', nl: 'Zin 2 noemt "langs de gracht".' },
        },
        {
          prompt: { en: 'What does Emma eat for breakfast?', nl: 'Wat eet Emma bij haar koffie?' },
          options: [
            { en: 'Apple pie', nl: 'Appeltaart' },
            { en: 'A fresh cheese roll', nl: 'Een vers broodje kaas' },
            { en: 'Tomato soup', nl: 'Tomatensoep' },
            { en: 'Pancakes', nl: 'Pannenkoeken' },
          ],
          answer: 1,
          evidence: 'Het broodje kaas is vers',
          explain: { en: 'Sentence 3 mentions "Het broodje kaas" (the cheese roll).', nl: 'In zin 3 eet ze een broodje kaas.' },
        },
        {
          prompt: { en: 'How does Emma get to her Dutch class?', nl: 'Hoe gaat Emma naar haar Nederlandse les?' },
          options: [
            { en: 'By tram', nl: 'Met de tram' },
            { en: 'By bicycle', nl: 'Op de fiets' },
            { en: 'By car', nl: 'Met de auto' },
            { en: 'On foot', nl: 'Te voet' },
          ],
          answer: 1,
          evidence: 'pak ik mijn fiets en fiets ik snel naar mijn Nederlandse les.',
          explain: { en: 'Sentence 4 says she grabs her bike and cycles to class.', nl: 'In zin 4 pakt ze haar fiets.' },
        },
      ],
    },

    // ==================== 2. A1: OP DE ZATERDAGMARKT ====================
    {
      id: 'rd_a1_markt',
      level: 'A1',
      icon: '🌷',
      nlTitle: 'Op de zaterdagmarkt',
      title: { en: 'At the Saturday Market', nl: 'Op de zaterdagmarkt' },
      summary: {
        en: 'Visit a classic Dutch open-air market for aged cheese, warm stroopwafels, and bright tulips.',
        nl: 'Bezoek een echte Nederlandse markt voor oude kaas, warme stroopwafels en tulpen.',
      },
      sentences: [
        {
          text: 'Op zaterdagochtend gaan wij graag samen naar de grote markt op het plein.',
          trans: { en: 'On Saturday morning we love going together to the big market on the square.', nl: 'Zaterdagochtend gaan ze samen naar de markt.' },
          chunks: [
            { src: 'Op zaterdagochtend gaan wij', meaning: { en: 'On Saturday morning we go (V2!)', nl: 'inversie na dagdeel' } },
            { src: 'graag samen', meaning: { en: 'gladly / love to together', nl: '"graag" = iets leuk vinden' } },
            { src: 'naar de grote markt', meaning: { en: 'to the big market', nl: 'de markt → grote (met -e)' } },
          ],
          note: { en: 'Dutch loves the adverb "graag" (gladly) to express "like/love doing": "wij gaan graag" = "we love going".', nl: 'Met "graag" geef je aan dat je iets leuk vindt om te doen.' },
        },
        {
          text: 'Bij de kaaskraam kopen we een stuk oude kaas en proeven we een klein blokje.',
          trans: { en: 'At the cheese stall we buy a piece of aged cheese and taste a small cube.', nl: 'Ze kopen oude kaas en proeven een blokje.' },
          chunks: [
            { src: 'Bij de kaaskraam', meaning: { en: 'At the cheese stall', nl: 'locatie met "bij"' } },
            { src: 'een stuk oude kaas', meaning: { en: 'a piece of aged cheese (no "of"!)', nl: 'hoeveelheid zonder "van"' } },
            { src: 'proeven we een klein blokje', meaning: { en: 'we taste a small cube', nl: 'inversie blijft gelden' } },
          ],
          note: { en: 'Notice there is NO "of" ("van") after quantities in Dutch: "een stuk kaas", "een kopje koffie", "een glas water".', nl: 'Na hoeveelheden gebruik je in het Nederlands geen "van": een stuk kaas, een glas water.' },
        },
        {
          text: 'Daarna halen we twee warme stroopwafels, want die ruiken echt heerlijk!',
          trans: { en: 'After that we get two warm stroopwafels, because they smell truly delicious!', nl: 'Daarna halen ze warme stroopwafels.' },
          chunks: [
            { src: 'Daarna halen we', meaning: { en: 'After that we fetch/get (V2!)', nl: 'inversie na "Daarna"' } },
            { src: 'want die ruiken echt heerlijk', meaning: { en: 'because those smell truly delicious (normal order after want!)', nl: 'normale volgorde na "want"' } },
          ],
          note: { en: 'After "want" (because), Dutch keeps NORMAL word order (die ruiken), unlike "omdat" which kicks the verb to the end.', nl: 'Na "want" blijft de woordvolgorde gewoon normaal: die ruiken.' },
        },
        {
          text: 'Tot slot nemen we een bos gele tulpen mee voor op de eettafel thuis.',
          trans: { en: 'Finally we take a bunch of yellow tulips along for the dining table at home.', nl: 'Tot slot nemen ze tulpen mee voor thuis.' },
          chunks: [
            { src: 'Tot slot nemen we ... mee', meaning: { en: 'Finally we bring along (separable meenemen!)', nl: 'scheidbaar werkwoord: nemen ... mee' } },
            { src: 'een bos gele tulpen', meaning: { en: 'a bunch of yellow tulips', nl: 'hoeveelheid zonder "van"' } },
            { src: 'voor op de eettafel', meaning: { en: 'for on the dining table', nl: 'dubbel voorzetsel "voor op"' } },
          ],
          note: { en: 'Separable verb "meenemen" splits wide across the sentence: "nemen we ... mee"!', nl: 'Het voorvoegsel "mee" van meenemen staat helemaal achteraan bij het onderwerp.' },
        },
      ],
      cloze: {
        parts: [
          'Op zaterdagochtend ',
          ' wij graag naar de grote markt. Bij de kraam kopen we een stuk ',
          ' kaas. Daarna halen we warme stroopwafels, ',
          ' die ruiken heerlijk! Tot slot ',
          ' we een bos gele tulpen ',
          ' voor thuis.',
        ],
        blanks: [
          { answer: 'gaan', options: ['ga', 'gaat', 'gaan', 'ging'], explain: { en: 'Plural "wij" takes "gaan" in V2 position.', nl: 'Meervoud "wij" krijgt "gaan".' } },
          { answer: 'oude', options: ['oud', 'oude', 'ouden', 'oudje'], explain: { en: '"de kaas" is a de-word → adjective takes -e (oude kaas).', nl: 'de-woord "kaas" krijgt -e: oude kaas.' } },
          { answer: 'want', options: ['omdat', 'want', 'hoewel', 'dat'], explain: { en: 'Normal word order ("die ruiken") requires "want".', nl: 'Normale volgorde na het voegwoord → "want".' } },
          { answer: 'nemen', options: ['neem', 'neemt', 'nemen', 'genomen'], explain: { en: 'Plural "we" + V2 after "Tot slot" → nemen.', nl: 'Meervoud "we" krijgt "nemen".' } },
          { answer: 'mee', options: ['op', 'uit', 'mee', 'af'], explain: { en: 'Separable verb "meenemen" (bring along) splits into "nemen ... mee".', nl: '"meenemen" splitst in "nemen ... mee".' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'When do they visit the market?', nl: 'Wanneer gaan ze naar de markt?' },
          options: [
            { en: 'Friday night', nl: 'Vrijdagavond' },
            { en: 'Saturday morning', nl: 'Zaterdagochtend' },
            { en: 'Sunday afternoon', nl: 'Zondagmiddag' },
            { en: 'Monday morning', nl: 'Maandagochtend' },
          ],
          answer: 1,
          evidence: 'Op zaterdagochtend gaan wij graag samen naar de grote markt',
          explain: { en: 'Sentence 1 says "Op zaterdagochtend" (on Saturday morning).', nl: 'In zin 1 staat "Op zaterdagochtend".' },
        },
        {
          prompt: { en: 'What do they taste at the cheese stall?', nl: 'Wat proeven ze bij de kaaskraam?' },
          options: [
            { en: 'A piece of bread', nl: 'Een stuk brood' },
            { en: 'A small cube of cheese', nl: 'Een klein blokje kaas' },
            { en: 'Warm milk', nl: 'Warme melk' },
            { en: 'Fresh strawberries', nl: 'Verse aardbeien' },
          ],
          answer: 1,
          evidence: 'proeven we een klein blokje.',
          explain: { en: 'Sentence 2 says they taste a small cube ("een klein blokje").', nl: 'Zin 2 noemt een klein blokje.' },
        },
        {
          prompt: { en: 'Why do they buy stroopwafels?', nl: 'Waarom halen ze stroopwafels?' },
          options: [
            { en: 'Because they are free', nl: 'Omdat ze gratis zijn' },
            { en: 'Because they smell delicious', nl: 'Want die ruiken echt heerlijk' },
            { en: 'For a colleague’s birthday', nl: 'Voor een jarige collega' },
            { en: 'Because the cheese is sold out', nl: 'Omdat de kaas op is' },
          ],
          answer: 1,
          evidence: 'want die ruiken echt heerlijk!',
          explain: { en: 'Sentence 3 explains they smell truly delicious.', nl: 'In zin 3 staat "want die ruiken echt heerlijk".' },
        },
        {
          prompt: { en: 'What color are the tulips they take home?', nl: 'Welke kleur hebben de tulpen?' },
          options: [
            { en: 'Red', nl: 'Rood' },
            { en: 'Yellow', nl: 'Geel' },
            { en: 'Purple', nl: 'Paars' },
            { en: 'White', nl: 'Wit' },
          ],
          answer: 1,
          evidence: 'een bos gele tulpen',
          explain: { en: 'Sentence 4 mentions "gele tulpen" (yellow tulips).', nl: 'Zin 4 noemt "gele tulpen".' },
        },
      ],
    },

    // ==================== 3. A2: FIETSEN DOOR DE REGEN ====================
    {
      id: 'rd_a2_fiets',
      level: 'A2',
      icon: '🚲',
      nlTitle: 'Fietsen door de regen',
      title: { en: 'Cycling Through the Rain', nl: 'Fietsen door de regen' },
      summary: {
        en: 'Why a sudden Dutch rain shower never stops locals—thanks to Buienradar and a good raincoat.',
        nl: 'Waarom een regenbui Nederlanders niet tegenhoudt dankzij Buienradar en een goed regenpak.',
      },
      sentences: [
        {
          text: 'In Nederland zeggen mensen vaak dat je niet van suiker bent gemaakt.',
          trans: { en: 'In the Netherlands people often say that you are not made of sugar.', nl: 'Een bekend Nederlands gezegde over fietsen in de regen.' },
          chunks: [
            { src: 'zeggen mensen vaak', meaning: { en: 'people often say (V2!)', nl: 'inversie na "In Nederland"' } },
            { src: 'dat je niet van suiker bent gemaakt', meaning: { en: 'that you are not made of sugar (dat-clause!)', nl: 'bijzin met werkwoorden achteraan' } },
          ],
          note: { en: '"Je bent niet van suiker!" ("You aren’t made of sugar—you won’t melt!") is a classic Dutch phrase when it starts raining.', nl: 'Typische Nederlandse uitdrukking om gewoon door te fietsen in de regen.' },
        },
        {
          text: 'Voordat ik de deur uitga, kijk ik altijd even op de regenradar op mijn telefoon.',
          trans: { en: 'Before I leave the house, I always check the rain radar on my phone for a moment.', nl: 'Eerst even de regenradar checken voor vertrek.' },
          chunks: [
            { src: 'Voordat ik de deur uitga,', meaning: { en: 'Before I go out the door (separable uitgaan rejoins!)', nl: 'bijzin: werkwoord aan elkaar achteraan' } },
            { src: 'kijk ik altijd even', meaning: { en: 'I always take a quick look (inversion!)', nl: 'inversie na beginbijzin' } },
          ],
          note: { en: 'Notice how "even" softens actions ("just / for a moment")—Dutch speakers sprinkle "even" into almost every sentence!', nl: '"even" maakt een actie lichter en vriendelijker ("kijk ik even").' },
        },
        {
          text: 'Als er een korte bui aankomt, wacht ik liever tien minuten binnen met een kop thee.',
          trans: { en: 'If a short shower is coming, I prefer waiting ten minutes inside with a cup of tea.', nl: 'Bij een korte bui wacht hij liever even binnen.' },
          chunks: [
            { src: 'Als er een korte bui aankomt,', meaning: { en: 'If a short shower is approaching', nl: 'als-bijzin met "er" + aankomen' } },
            { src: 'wacht ik liever tien minuten', meaning: { en: 'I prefer waiting ten minutes', nl: '"liever" = bij voorkeur' } },
          ],
          note: { en: '"liever" is the comparative of "graag" and means "prefer to / rather": "ik wacht liever" = "I’d rather wait".', nl: '"liever" gebruik je om een voorkeur uit te drukken.' },
        },
        {
          text: 'Met een goede regenjas en sterke fietslampen kom je toch veilig en droog thuis aan.',
          trans: { en: 'With a good raincoat and bright bike lights you still arrive home safely and dry.', nl: 'Met goede spullen kom je veilig thuis aan.' },
          chunks: [
            { src: 'Met een goede regenjas', meaning: { en: 'With a good raincoat', nl: 'de regenjas → goede' } },
            { src: 'kom je toch veilig ... aan', meaning: { en: 'you still arrive safely (separable aankomen!)', nl: '"toch" + scheidbaar aankomen' } },
          ],
          note: { en: '"toch" adds the meaning "still / anyway / despite that" and makes your Dutch sound remarkably natural.', nl: '"toch" benadrukt dat het ondanks de regen gewoon lukt.' },
        },
      ],
      cloze: {
        parts: [
          'In Nederland ',
          ' mensen dat je niet van suiker bent. Voordat ik de deur ',
          ', kijk ik even op mijn telefoon. Als ',
          ' een bui aankomt, wacht ik ',
          ' tien minuten binnen. Met een goede regenjas kom je toch droog thuis ',
          '.',
        ],
        blanks: [
          { answer: 'zeggen', options: ['zeg', 'zegt', 'zeggen', 'gezegd'], explain: { en: 'Plural subject "mensen" + V2 inversion → zeggen.', nl: 'Meervoud "mensen" krijgt "zeggen".' } },
          { answer: 'uitga', options: ['ga uit', 'uitga', 'uitgaan', 'ging uit'], explain: { en: 'Inside a "Voordat" subclause, separable "uitgaan" rejoins at the end: uitga.', nl: 'In een bijzin blijft "uitgaan" aan elkaar achteraan: uitga.' } },
          { answer: 'er', options: ['het', 'er', 'daar', 'ze'], explain: { en: 'Indefinite subject "een bui" pairs with existential "er".', nl: 'Onbepaald onderwerp ("een bui") vraagt om "er".' } },
          { answer: 'liever', options: ['graag', 'liever', 'beter', 'meer'], explain: { en: '"wacht ik liever" means "I’d rather wait".', nl: 'Voorkeur druk je uit met "liever".' } },
          { answer: 'aan', options: ['op', 'uit', 'aan', 'mee'], explain: { en: 'Separable verb "aankomen" (arrive) splits into "kom ... aan".', nl: '"aankomen" splitst in "kom ... aan".' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'What does "je bent niet van suiker" mean in Dutch culture?', nl: 'Wat bedoelen Nederlanders met "je bent niet van suiker"?' },
          options: [
            { en: 'You should eat less candy', nl: 'Je moet minder snoep eten' },
            { en: 'A little rain will not melt you', nl: 'Je smelt niet van een beetje regen' },
            { en: 'Cycling is too sweet', nl: 'Fietsen is te zoet' },
            { en: 'Stay inside when it rains', nl: 'Blijf altijd binnen bij regen' },
          ],
          answer: 1,
          evidence: 'zeggen mensen vaak dat je niet van suiker bent gemaakt.',
          explain: { en: 'It humorously means you won’t dissolve in the rain!', nl: 'Het is een grapje dat je best tegen een beetje regen kunt.' },
        },
        {
          prompt: { en: 'What does the speaker check before leaving?', nl: 'Waar kijkt de spreker naar voordat hij weggaat?' },
          options: [
            { en: 'Train departures', nl: 'Treintijden' },
            { en: 'The rain radar on their phone', nl: 'De regenradar op de telefoon' },
            { en: 'Work emails', nl: 'Werkmails' },
            { en: 'The TV news', nl: 'Het journaal' },
          ],
          answer: 1,
          evidence: 'kijk ik altijd even op de regenradar op mijn telefoon.',
          explain: { en: 'Sentence 2 says they check the rain radar on their phone.', nl: 'In zin 2 kijkt hij op de regenradar.' },
        },
        {
          prompt: { en: 'What do they do if a short shower is coming?', nl: 'Wat doet de spreker als er een korte bui aankomt?' },
          options: [
            { en: 'Call a taxi', nl: 'Een taxi bellen' },
            { en: 'Wait ten minutes inside with tea', nl: 'Tien minuten binnen wachten met thee' },
            { en: 'Cancel all plans', nl: 'Alle plannen afzeggen' },
            { en: 'Walk instead', nl: 'Gaan lopen' },
          ],
          answer: 1,
          evidence: 'wacht ik liever tien minuten binnen met een kop thee.',
          explain: { en: 'Sentence 3 says they wait ten minutes inside with tea.', nl: 'In zin 3 wacht hij tien minuten binnen met thee.' },
        },
        {
          prompt: { en: 'What two items help you arrive home safely and dry?', nl: 'Welke twee dingen helpen om veilig en droog thuis te komen?' },
          options: [
            { en: 'Sunglasses and a map', nl: 'Zonnebril en kaart' },
            { en: 'A good raincoat and bright bike lights', nl: 'Een goede regenjas en sterke fietslampen' },
            { en: 'A heavy coat and gloves', nl: 'Een winterjas en handschoenen' },
            { en: 'Boots and a helmet', nl: 'Laarzen en een helm' },
          ],
          answer: 1,
          evidence: 'Met een goede regenjas en sterke fietslampen',
          explain: { en: 'Sentence 4 names a good raincoat and strong bike lights.', nl: 'Zin 4 noemt een goede regenjas en sterke fietslampen.' },
        },
      ],
    },

    // ==================== 4. A2: VRIJDAGMIDDAGBORREL ====================
    {
      id: 'rd_a2_borrel',
      level: 'A2',
      icon: '🍻',
      nlTitle: 'De vrijdagmiddagborrel (VrijMiBo)',
      title: { en: 'Friday Afternoon Drinks (VrijMiBo)', nl: 'De vrijdagmiddagborrel' },
      summary: {
        en: 'Experience a beloved Dutch workplace tradition: wrapping up the week with colleagues over drinks and bitterballen.',
        nl: 'Maak kennis met de Nederlandse VrijMiBo: samen met collega’s de werkweek gezellig afsluiten.',
      },
      sentences: [
        {
          text: 'Op vrijdag rond half vijf sluiten veel Nederlandse teams hun laptops af voor de borrel.',
          trans: { en: 'On Friday around 4:30 many Dutch teams shut down their laptops for casual drinks.', nl: 'Rond half vijf sluiten veel teams hun laptops af voor de borrel.' },
          chunks: [
            { src: 'rond half vijf', meaning: { en: 'around 4:30! (half vijf = half TO five)', nl: 'half vijf = 16:30 uur' } },
            { src: 'sluiten ... af', meaning: { en: 'shut down / wrap up (separable afsluiten)', nl: 'scheidbaar werkwoord afsluiten' } },
          ],
          note: { en: 'Watch Dutch clock time! "half vijf" means 4:30 (halfway TO five), NOT 5:30!', nl: 'Let op de Nederlandse tijd: "half vijf" is 4:30 (half uur vóór vijf), niet 5:30!' },
        },
        {
          text: 'We zijn vorige week met de hele afdeling naar een gezellig café op de hoek gegaan.',
          trans: { en: 'Last week we went with the whole department to a cozy café on the corner.', nl: 'Vorige week ging de hele afdeling naar het café op de hoek.' },
          chunks: [
            { src: 'We zijn ... gegaan', meaning: { en: 'We went (Perfectum with zijn!)', nl: 'perfectum van gaan met "zijn"' } },
            { src: 'met de hele afdeling', meaning: { en: 'with the whole department', nl: 'de afdeling → hele' } },
          ],
          note: { en: '"gaan" forms its Perfectum with "zijn" (we zijn ... gegaan), with the participle sitting at the very end.', nl: '"gaan" krijgt in het perfectum "zijn" en "gegaan" staat achteraan.' },
        },
        {
          text: 'Iedereen bestelde een drankje en we deelden twee schalen warme bitterballen met mosterd.',
          trans: { en: 'Everyone ordered a drink and we shared two platters of warm bitterballen with mustard.', nl: 'Iedereen bestelde iets te drinken en deelde bitterballen.' },
          chunks: [
            { src: 'Iedereen bestelde', meaning: { en: 'Everyone ordered (singular + Imperfectum)', nl: 'iedereen is altijd enkelvoud' } },
            { src: 'warme bitterballen met mosterd', meaning: { en: 'warm crispy Dutch croquettes with mustard', nl: 'typische borrelhapjes' } },
          ],
          note: { en: '"Iedereen" (everyone) is always SINGULAR in Dutch (iedereen bestelde / iedereen is).', nl: '"Iedereen" krijgt altijd een enkelvoudig werkwoord.' },
        },
        {
          text: 'Zulke momenten maken het makkelijk om collega’s op een informele manier beter te leren kennen.',
          trans: { en: 'Such moments make it easy to get to know colleagues better in an informal way.', nl: 'Zo leer je collega’s informeel beter kennen.' },
          chunks: [
            { src: 'om collega’s ... beter te leren kennen', meaning: { en: 'to get to know colleagues better (om ... te)', nl: 'om ... te + twee infinitieven' } },
            { src: 'op een informele manier', meaning: { en: 'in an informal way (op een ... manier)', nl: 'vaste combinatie met "op"' } },
          ],
          note: { en: 'English says "IN a way", whereas Dutch always says "OP een manier" (op een informele manier)!', nl: 'In het Nederlands zeg je altijd "op een ... manier" (niet "in").' },
        },
      ],
      cloze: {
        parts: [
          'Op vrijdag rond ',
          ' vijf sluiten teams hun laptops ',
          '. Vorige week ',
          ' we met de hele afdeling naar een café gegaan. Iedereen ',
          ' een drankje en we deelden bitterballen. Het is fijn ',
          ' collega’s beter te leren kennen.',
        ],
        blanks: [
          { answer: 'half', options: ['half', 'kwart', 'uur', 'bijna'], explain: { en: '4:30 in Dutch is "half vijf".', nl: '16:30 uur heet "half vijf".' } },
          { answer: 'af', options: ['op', 'af', 'mee', 'in'], explain: { en: '"afsluiten" (shut down / wrap up) splits into "sluiten ... af".', nl: '"afsluiten" splitst in "sluiten ... af".' } },
          { answer: 'zijn', options: ['hebben', 'zijn', 'waren', 'worden'], explain: { en: '"gaan" takes auxiliary "zijn" in the Perfectum.', nl: '"gaan" gebruikt "zijn" in het perfectum.' } },
          { answer: 'bestelde', options: ['bestelde', 'bestelden', 'bestelt', 'besteld'], explain: { en: '"Iedereen" is singular → Imperfectum "bestelde".', nl: '"Iedereen" is enkelvoud → bestelde.' } },
          { answer: 'om', options: ['voor', 'om', 'dat', 'van'], explain: { en: 'Adjective ("fijn") + infinitive requires "om ... te".', nl: 'Na "Het is fijn" gebruik je "om ... te".' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'What time is "half vijf" in English?', nl: 'Hoe laat is "half vijf" precies?' },
          options: [
            { en: '5:30 PM', nl: '17:30 uur' },
            { en: '4:30 PM', nl: '16:30 uur' },
            { en: '5:15 PM', nl: '17:15 uur' },
            { en: '4:15 PM', nl: '16:15 uur' },
          ],
          answer: 1,
          evidence: 'Op vrijdag rond half vijf',
          explain: { en: 'In Dutch, "half vijf" means half an hour before five: 4:30!', nl: 'Half vijf is altijd 4:30 (een half uur vóór vijf).' },
        },
        {
          prompt: { en: 'Where did the department go last week?', nl: 'Waar ging de afdeling vorige week heen?' },
          options: [
            { en: 'To the park', nl: 'Naar het park' },
            { en: 'To a cozy café on the corner', nl: 'Naar een gezellig café op de hoek' },
            { en: 'To a cinema', nl: 'Naar de bioscoop' },
            { en: 'To the train station', nl: 'Naar het station' },
          ],
          answer: 1,
          evidence: 'naar een gezellig café op de hoek gegaan.',
          explain: { en: 'Sentence 2 says they went to a cozy café on the corner.', nl: 'In zin 2 gingen ze naar een gezellig café op de hoek.' },
        },
        {
          prompt: { en: 'What classic Dutch snack did they share?', nl: 'Welk hapje deelden ze samen?' },
          options: [
            { en: 'Cheese sandwiches', nl: 'Broodjes kaas' },
            { en: 'Warm bitterballen with mustard', nl: 'Warme bitterballen met mosterd' },
            { en: 'Apple pie', nl: 'Appeltaart' },
            { en: 'Fresh herring', nl: 'Verse haring' },
          ],
          answer: 1,
          evidence: 'we deelden twee schalen warme bitterballen met mosterd.',
          explain: { en: 'Sentence 3 mentions two platters of warm bitterballen with mustard.', nl: 'In zin 3 deelden ze warme bitterballen met mosterd.' },
        },
        {
          prompt: { en: 'Why are VrijMiBo moments appreciated according to the text?', nl: 'Waarom zijn deze momenten fijn volgens de tekst?' },
          options: [
            { en: 'Because you get extra salary', nl: 'Omdat je extra salaris krijgt' },
            { en: 'They make it easy to get to know colleagues informally', nl: 'Je leert collega’s informeel beter kennen' },
            { en: 'You finish work at noon', nl: 'Je stopt al om twaalf uur' },
            { en: 'They replace Monday meetings', nl: 'Ze vervangen vergaderingen' },
          ],
          answer: 1,
          evidence: 'om collega’s op een informele manier beter te leren kennen.',
          explain: { en: 'Sentence 4 highlights getting to know colleagues in an informal way.', nl: 'Zin 4 noemt informeel beter leren kennen.' },
        },
      ],
    },

    // ==================== 5. B1: THUISWERKEN IN NEDERLAND ====================
    {
      id: 'rd_b1_thuiswerken',
      level: 'B1',
      icon: '💻',
      nlTitle: 'Thuiswerken en werk-privébalans',
      title: { en: 'Working from Home & Work-Life Balance', nl: 'Thuiswerken en werk-privébalans' },
      summary: {
        en: 'Explore Dutch hybrid work culture, part-time norms, and subclauses with omdat & hoewel.',
        nl: 'Ontdek de Nederlandse hybride werkcultuur en oefen met bijzinnen (omdat, hoewel).',
      },
      sentences: [
        {
          text: 'Steeds meer mensen in Nederland werken deeltijd of combineren kantoor met twee dagen thuiswerken.',
          trans: { en: 'More and more people in the Netherlands work part-time or combine the office with two days of working from home.', nl: 'Veel Nederlanders combineren kantoor met deeltijd of thuiswerken.' },
          chunks: [
            { src: 'Steeds meer mensen', meaning: { en: 'More and more people ("steeds" + comparative)', nl: 'toename aangeven met "steeds"' } },
            { src: 'werken deeltijd', meaning: { en: 'work part-time (very common in NL!)', nl: 'parttime werken' } },
          ],
          note: { en: '"steeds + comparative" translates English "more and more / better and better": steeds meer, steeds beter, steeds sneller.', nl: '"steeds + vergrotende trap" betekent een gestage groei (steeds meer/beter).' },
        },
        {
          text: 'Omdat je geen reistijd hebt, houd je op een thuiswerkdag veel meer energie over voor sport of familie.',
          trans: { en: 'Because you have no commute time, you keep much more energy left over on a remote day for sports or family.', nl: 'Zonder reistijd blijft er meer energie over.' },
          chunks: [
            { src: 'Omdat je geen reistijd hebt,', meaning: { en: 'Because you have no commute (verb "hebt" at end!)', nl: 'bijzin met "omdat" + geen' } },
            { src: 'houd je ... over', meaning: { en: 'you have left over (inversion + separable overhouden)', nl: 'inversie + scheidbaar overhouden' } },
          ],
          note: { en: 'Notice TWO B1 moves at once: "omdat ... hebt" (verb at end) followed immediately by inversion "houd je" (dropping -t before "je"!).', nl: 'Omdat-bijzin voorop gevolgd door inversie zonder -t bij "je": houd je ... over.' },
        },
        {
          text: 'Hoewel geconcentreerd werken thuis erg prettig is, missen sommige collega’s het spontane praatje bij de koffieautomaat.',
          trans: { en: 'Although focused work at home is very pleasant, some colleagues miss the spontaneous chat by the coffee machine.', nl: 'Thuiswerken is fijn, maar het praatje bij de koffieautomaat wordt soms gemist.' },
          chunks: [
            { src: 'Hoewel ... erg prettig is,', meaning: { en: 'Although ... is very pleasant (verb at end!)', nl: 'hoewel-bijzin met "is" achteraan' } },
            { src: 'het spontane praatje', meaning: { en: 'the spontaneous little chat (diminutive → het)', nl: 'verkleinwoord van "praat"' } },
          ],
          note: { en: '"Hoewel" (although) always kicks its verb ("is") to the end and triggers inversion ("missen sommige collega’s") in the main clause.', nl: 'Na een hoewel-bijzin volgt direct het werkwoord van de hoofdzin: missen collega’s.' },
        },
        {
          text: 'Daarom kiezen veel bedrijven uiteindelijk voor een hybride rooster dat het beste van beide werelden biedt.',
          trans: { en: 'Therefore many companies eventually choose a hybrid schedule that offers the best of both worlds.', nl: 'Veel bedrijven kiezen daarom voor hybride werken.' },
          chunks: [
            { src: 'Daarom kiezen veel bedrijven', meaning: { en: 'Therefore many companies choose (V2!)', nl: 'inversie na "Daarom"' } },
            { src: 'uiteindelijk', meaning: { en: 'eventually / in the end (NOT eventueel!)', nl: 'ten slotte / op het einde' } },
            { src: 'dat ... biedt', meaning: { en: 'that offers (relative clause for het-word "rooster")', nl: 'betrekkelijke bijzin bij het-woord' } },
          ],
          note: { en: 'Relative pronoun matches the noun’s article: "het rooster" (het-word) takes "dat", while de-words take "die"!', nl: 'Betrekkelijk voornaamwoord volgt de/het: het rooster → dat (de-woorden → die).' },
        },
      ],
      cloze: {
        parts: [
          '',
          ' meer mensen werken hybride in Nederland. ',
          ' je geen reistijd hebt, houd je meer energie ',
          '. Hoewel thuiswerken fijn ',
          ', missen collega’s soms het praatje op kantoor. Daarom kiezen teams voor een rooster ',
          ' flexibiliteit biedt.',
        ],
        blanks: [
          { answer: 'Steeds', options: ['Steeds', 'Altijd', 'Nooit', 'Reeds'], explain: { en: '"Steeds meer" means "more and more".', nl: '"Steeds meer" = meer en meer.' } },
          { answer: 'Omdat', options: ['Want', 'Omdat', 'Maar', 'Dus'], explain: { en: 'The verb "hebt" is at the end, so it must be subordinating "Omdat".', nl: 'Het werkwoord staat achteraan (hebt), dus gebruik "Omdat".' } },
          { answer: 'over', options: ['op', 'over', 'uit', 'af'], explain: { en: 'Separable verb "overhouden" (to have left over) splits into "houd ... over".', nl: '"overhouden" splitst in "houd ... over".' } },
          { answer: 'is', options: ['is', 'ben', 'zijn', 'was'], explain: { en: '"Hoewel" pushes singular verb "is" to the end of its clause.', nl: 'Na "Hoewel" staat "is" aan het eind van de bijzin.' } },
          { answer: 'dat', options: ['die', 'dat', 'wat', 'wie'], explain: { en: '"het rooster" is a het-word → relative pronoun "dat".', nl: '"het rooster" is een het-woord, dus betrekkelijk voornaamwoord "dat".' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'What work pattern is becoming increasingly common in the Netherlands?', nl: 'Welke manier van werken komt steeds vaker voor?' },
          options: [
            { en: 'Working seven days a week', nl: 'Zeven dagen per week werken' },
            { en: 'Part-time work or combining office and remote days', nl: 'Deeltijd of kantoor combineren met thuiswerken' },
            { en: 'Night shifts only', nl: 'Alleen nachtdiensten' },
            { en: 'Closing all offices forever', nl: 'Alle kantoren sluiten' },
          ],
          answer: 1,
          evidence: 'werken deeltijd of combineren kantoor met twee dagen thuiswerken.',
          explain: { en: 'Sentence 1 describes part-time and hybrid work.', nl: 'Zin 1 noemt deeltijd en hybride werken.' },
        },
        {
          prompt: { en: 'Why do workers have more energy on a remote day?', nl: 'Waarom houd je op een thuiswerkdag meer energie over?' },
          options: [
            { en: 'Because they have no commuting time', nl: 'Omdat je geen reistijd hebt' },
            { en: 'Because meetings are banned', nl: 'Omdat vergaderingen verboden zijn' },
            { en: 'Because coffee is stronger at home', nl: 'Omdat thuis de koffie sterker is' },
            { en: 'Because work starts at noon', nl: 'Omdat het werk pas om twaalf uur begint' },
          ],
          answer: 0,
          evidence: 'Omdat je geen reistijd hebt, houd je op een thuiswerkdag veel meer energie over',
          explain: { en: 'Sentence 2 points directly to having no commute time.', nl: 'In zin 2 staat "Omdat je geen reistijd hebt".' },
        },
        {
          prompt: { en: 'What do some colleagues miss when working from home?', nl: 'Wat missen sommige collega’s bij thuiswerken?' },
          options: [
            { en: 'Traffic jams', nl: 'Files op de snelweg' },
            { en: 'The spontaneous chat by the coffee machine', nl: 'Het spontane praatje bij de koffieautomaat' },
            { en: 'Long presentations', nl: 'Lange presentaties' },
            { en: 'Office printers', nl: 'De printer op kantoor' },
          ],
          answer: 1,
          evidence: 'missen sommige collega’s het spontane praatje bij de koffieautomaat.',
          explain: { en: 'Sentence 3 mentions the spontaneous chat at the coffee machine.', nl: 'Zin 3 noemt het spontane praatje bij de koffieautomaat.' },
        },
        {
          prompt: { en: 'What does "uiteindelijk" mean in Sentence 4?', nl: 'Wat betekent "uiteindelijk" in zin 4?' },
          options: [
            { en: 'Possibly / optionally', nl: 'Misschien / eventueel' },
            { en: 'Eventually / in the end', nl: 'Ten slotte / uiteindelijk' },
            { en: 'Suddenly', nl: 'Plotseling' },
            { en: 'Rarely', nl: 'Zelden' },
          ],
          answer: 1,
          evidence: 'kiezen veel bedrijven uiteindelijk voor een hybride rooster',
          explain: { en: '"uiteindelijk" = eventually/in the end (unlike false friend "eventueel" = possibly).', nl: '"uiteindelijk" betekent ten slotte / in the end.' },
        },
      ],
    },

    // ==================== 6. B1: NEDERLANDSE DIRECTHEID ====================
    {
      id: 'rd_b1_directheid',
      level: 'B1',
      icon: '💬',
      nlTitle: 'Nederlandse directheid begrijpen',
      title: { en: 'Understanding Dutch Directness', nl: 'Nederlandse directheid begrijpen' },
      summary: {
        en: 'Decode why Dutch colleagues give candid feedback—and why it is meant as helpful honesty, not rudeness.',
        nl: 'Waarom Nederlandse collega’s zo open feedback geven en hoe je dat goed kunt interpreteren.',
      },
      sentences: [
        {
          text: 'Toen ik net in Nederland begon te werken, schrok ik soms van de directe feedback van mijn collega’s.',
          trans: { en: 'When I had just started working in the Netherlands, I was sometimes startled by my colleagues’ direct feedback.', nl: 'In het begin schrok de schrijver soms van directe feedback.' },
          chunks: [
            { src: 'Toen ik net ... begon te werken,', meaning: { en: 'When I had just started working (past "toen"!)', nl: '"toen" voor één moment in het verleden' } },
            { src: 'schrok ik soms van', meaning: { en: 'I was sometimes startled by (schrikken van)', nl: 'sterk werkwoord: schrikken → schrok' } },
          ],
          note: { en: 'Use "toen" (NOT "wanneer") for a specific past time ("When I started working..."), always paired with Imperfectum!', nl: 'Voor het verleden gebruik je altijd "toen" + imperfectum (begon, schrok).' },
        },
        {
          text: 'Als een plan niet duidelijk was, zeiden ze dat meteen zonder eromheen te draaien.',
          trans: { en: 'If a plan was not clear, they said so immediately without beating around the bush.', nl: 'Ze zeiden direct wat ze vonden, zonder omwegen.' },
          chunks: [
            { src: 'zonder eromheen te draaien', meaning: { en: 'without beating around the bush (idiom!)', nl: 'uitdrukking: direct zeggen waar het op staat' } },
            { src: 'zeiden ze dat meteen', meaning: { en: 'they said that right away (zeggen → zeiden)', nl: 'onregelmatig imperfectum van zeggen' } },
          ],
          note: { en: '"zonder ... te + infinitive" means "without doing X" ("zonder eromheen te draaien").', nl: '"zonder ... te" vertaalt het Engelse "without -ing".' },
        },
        {
          text: 'Al snel merkte ik dat deze openheid niet brutaal bedoeld was, maar juist heel efficiënt werkte.',
          trans: { en: 'Soon I noticed that this openness was not meant to be rude, but actually worked very efficiently.', nl: 'Al snel bleek dat de openheid juist efficiënt was.' },
          chunks: [
            { src: 'niet brutaal bedoeld was', meaning: { en: 'was not meant to be cheeky/rude', nl: 'false friend: brutaal = onbeleefd' } },
            { src: 'maar juist heel efficiënt', meaning: { en: 'but on the contrary very efficient', nl: '"juist" benadrukt het tegenovergestelde' } },
          ],
          note: { en: '"juist" after a negation means "on the contrary / in fact" — a super useful B1/B2 nuance word!', nl: '"juist" na een ontkenning geeft extra nadruk op het tegenovergestelde.' },
        },
        {
          text: 'Je weet altijd precies waar je aan toe bent, en problemen worden sneller opgelost.',
          trans: { en: 'You always know exactly where you stand, and problems get solved faster.', nl: 'Je weet waar je aan toe bent en problemen worden sneller opgelost.' },
          chunks: [
            { src: 'waar je aan toe bent', meaning: { en: 'where you stand (top Dutch idiom!)', nl: 'weten wat je kunt verwachten' } },
            { src: 'worden sneller opgelost', meaning: { en: 'get solved faster (passive voice!)', nl: 'passief met "worden" + oplossen' } },
          ],
          note: { en: '"weten waar je aan toe bent" literally means "know what you are up to" = "know where you stand".', nl: 'Vaste uitdrukking: precies weten wat je kunt verwachten.' },
        },
      ],
      cloze: {
        parts: [
          '',
          ' ik net in Nederland begon te werken, ',
          ' ik soms van directe feedback. Collega’s zeiden hun mening ',
          ' eromheen te draaien. Het was niet ',
          ' bedoeld, maar juist efficiënt. Problemen ',
          ' daardoor veel sneller opgelost.',
        ],
        blanks: [
          { answer: 'Toen', options: ['Toen', 'Wanneer', 'Als', 'Want'], explain: { en: 'Single past timeframe ("When I started...") uses "Toen".', nl: 'Voor één moment in het verleden gebruik je "Toen".' } },
          { answer: 'schrok', options: ['schrik', 'schrok', 'geschrokken', 'schrikte'], explain: { en: 'Strong Imperfectum of schrikken (ik) is "schrok".', nl: 'Sterk werkwoord: schrikken → ik schrok.' } },
          { answer: 'zonder', options: ['met', 'zonder', 'voor', 'om'], explain: { en: '"zonder ... te" translates "without -ing".', nl: '"zonder ... te" betekent "without -ing".' } },
          { answer: 'brutaal', options: ['brutaal', 'slim', 'eventueel', 'actueel'], explain: { en: '"brutaal" means cheeky/rude (false friend for English brutal!).', nl: '"brutaal" betekent onbeleefd/vrijpostig.' } },
          { answer: 'worden', options: ['hebben', 'worden', 'zijn', 'zullen'], explain: { en: 'Present plural passive process uses "worden": worden opgelost.', nl: 'Tegenwoordige passief meervoud gebruikt "worden".' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'How did the writer react at first to Dutch feedback?', nl: 'Hoe reageerde de schrijver in het begin?' },
          options: [
            { en: 'They immediately loved it', nl: 'Hij vond het meteen geweldig' },
            { en: 'They were sometimes startled by how direct it was', nl: 'Hij schrok soms van de directe feedback' },
            { en: 'They quit their job', nl: 'Hij nam ontslag' },
            { en: 'They did not notice any difference', nl: 'Hij merkte geen verschil' },
          ],
          answer: 1,
          evidence: 'schrok ik soms van de directe feedback van mijn collega’s.',
          explain: { en: 'Sentence 1 says they were sometimes startled ("schrok ik soms").', nl: 'In zin 1 staat "schrok ik soms".' },
        },
        {
          prompt: { en: 'What does "zonder eromheen te draaien" mean?', nl: 'Wat betekent "zonder eromheen te draaien"?' },
          options: [
            { en: 'Without turning left', nl: 'Zonder linksaf te slaan' },
            { en: 'Without beating around the bush', nl: 'Direct zeggen wat je bedoelt' },
            { en: 'Without drinking coffee', nl: 'Zonder koffie te drinken' },
            { en: 'Without speaking Dutch', nl: 'Zonder Nederlands te praten' },
          ],
          answer: 1,
          evidence: 'zeiden ze dat meteen zonder eromheen te draaien.',
          explain: { en: 'It is the exact Dutch idiom for "without beating around the bush".', nl: 'Het betekent direct en eerlijk zeggen waar het op staat.' },
        },
        {
          prompt: { en: 'What did the writer realize soon afterward?', nl: 'Wat merkte de schrijver al snel?' },
          options: [
            { en: 'Colleagues were trying to be rude', nl: 'Collega’s wilden onbeleefd zijn' },
            { en: 'The openness was not meant rudely and worked efficiently', nl: 'De openheid was niet brutaal bedoeld en werkte efficiënt' },
            { en: 'Nobody wanted to collaborate', nl: 'Niemand wilde samenwerken' },
            { en: 'Only managers were direct', nl: 'Alleen managers waren direct' },
          ],
          answer: 1,
          evidence: 'dat deze openheid niet brutaal bedoeld was, maar juist heel efficiënt werkte.',
          explain: { en: 'Sentence 3 clarifies it wasn’t meant rudely, but worked efficiently.', nl: 'In zin 3 staat dat het niet brutaal bedoeld was maar efficiënt werkte.' },
        },
        {
          prompt: { en: 'What is a key benefit mentioned in Sentence 4?', nl: 'Welk voordeel noemt zin 4?' },
          options: [
            { en: 'Meetings last twice as long', nl: 'Vergaderingen duren langer' },
            { en: 'You know where you stand and problems get solved faster', nl: 'Je weet waar je aan toe bent en problemen worden sneller opgelost' },
            { en: 'Everyone gets extra holidays', nl: 'Iedereen krijgt extra vakantie' },
            { en: 'Emails are no longer needed', nl: 'E-mails zijn niet meer nodig' },
          ],
          answer: 1,
          evidence: 'Je weet altijd precies waar je aan toe bent, en problemen worden sneller opgelost.',
          explain: { en: 'Sentence 4 highlights clarity and faster problem-solving.', nl: 'Zin 4 benadrukt duidelijkheid en snellere oplossingen.' },
        },
      ],
    },

    // ==================== 7. B2: LEVEN MET HET WATER ====================
    {
      id: 'rd_b2_water',
      level: 'B2',
      icon: '🌊',
      nlTitle: 'Leven met het water',
      title: { en: 'Living with the Water (Polders & Dikes)', nl: 'Leven met het water' },
      summary: {
        en: 'A B2 feature on Dutch water engineering, polder consensus culture, passive voice, and conditional zou.',
        nl: 'Een B2-artikel over Nederlandse waterbouw, polderen, de lijdende vorm en het gebruik van zou.',
      },
      sentences: [
        {
          text: 'Zonder sterke dijken en slimme waterwerken zou ruim een kwart van Nederland onder water staan.',
          trans: { en: 'Without strong dikes and smart waterworks, well over a quarter of the Netherlands would be underwater.', nl: 'Zonder dijken zou meer dan een kwart van Nederland onder water staan.' },
          chunks: [
            { src: 'zou ruim een kwart ... onder water staan', meaning: { en: 'well over a quarter would be underwater (conditional zou!)', nl: 'voorwaardelijke wijs met "zou"' } },
            { src: 'slimme waterwerken', meaning: { en: 'smart water engineering works (slim = smart!)', nl: 'slim = intelligent/doordacht' } },
          ],
          note: { en: '"ruim" before a number means "well over / generously more than" (ruim een kwart = well over a quarter).', nl: '"ruim" voor een hoeveelheid betekent "meer dan".' },
        },
        {
          text: 'Al eeuwenlang wordt er in de polders intensief samengewerkt om het land veilig en droog te houden.',
          trans: { en: 'For centuries people in the polders have cooperated intensively to keep the land safe and dry.', nl: 'Eeuwenlang wordt er samengewerkt in de polders.' },
          chunks: [
            { src: 'wordt er ... samengewerkt', meaning: { en: 'impersonal passive: "there is cooperation" (er wordt + participle)', nl: 'onpersoonlijke passief met "er wordt"' } },
            { src: 'om het land veilig ... te houden', meaning: { en: 'in order to keep the land safe', nl: 'doelbepaling met "om ... te"' } },
          ],
          note: { en: 'Impersonal passive "wordt er samengewerkt" focuses on the collective action rather than a single actor—a hallmark of B2 Dutch!', nl: 'Onpersoonlijke lijdende vorm ("wordt er samengewerkt") legt de nadruk op de gezamenlijke actie.' },
        },
        {
          text: 'Uit die noodzaak is zelfs het werkwoord "polderen" ontstaan, waarmee overleg en compromis worden bedoeld.',
          trans: { en: 'From that necessity even the verb "polderen" arose, by which consultation and compromise are meant.', nl: 'Zo is het begrip "polderen" ontstaan.' },
          chunks: [
            { src: 'is ... ontstaan', meaning: { en: 'arose / came into being (ontstaan takes zijn & no ge-!)', nl: 'ontstaan krijgt "zijn" en geen "ge-"' } },
            { src: 'waarmee ... worden bedoeld', meaning: { en: 'by which ... are meant (waar + mee + passive!)', nl: 'voornaamwoordelijk bijwoord "waarmee"' } },
          ],
          note: { en: 'Just as "met + het" becomes "ermee", relative "met + dat/die" (for things) becomes "waarmee" (by which / with which)!', nl: '"met + betrekkelijk voornaamwoord" voor zaken wordt altijd "waarmee".' },
        },
        {
          text: 'Door de stijgende zeespiegel worden rivieren tegenwoordig meer ruimte gegeven in plaats van alleen hogere dijken te bouwen.',
          trans: { en: 'Because of the rising sea level, rivers are nowadays given more room instead of only building higher dikes.', nl: 'Rivieren krijgen nu meer ruimte om hoogwater op te vangen.' },
          chunks: [
            { src: 'Door de stijgende zeespiegel', meaning: { en: 'Because of the rising sea level', nl: 'oorzaak met "Door"' } },
            { src: 'in plaats van ... te bouwen', meaning: { en: 'instead of building ("in plaats van ... te")', nl: 'tegenstelling met "in plaats van ... te"' } },
          ],
          note: { en: 'The famous Dutch "Ruimte voor de Rivier" (Room for the River) strategy gives water controlled floodplains instead of fighting it with taller walls alone.', nl: '"Ruimte voor de Rivier" is een beroemde Nederlandse aanpak voor klimaatadaptatie.' },
        },
      ],
      cloze: {
        parts: [
          'Zonder sterke dijken ',
          ' een kwart van Nederland onder water staan. Al eeuwenlang ',
          ' er in de polders samengewerkt ',
          ' het land droog te houden. Zo ',
          ' het begrip "polderen" ontstaan, ',
          ' overleg en compromis worden bedoeld.',
        ],
        blanks: [
          { answer: 'zou', options: ['zou', 'zouden', 'wordt', 'werd'], explain: { en: 'Singular hypothetical subject ("een kwart") takes "zou".', nl: 'Enkelvoud hypothetisch ("een kwart") gebruikt "zou".' } },
          { answer: 'wordt', options: ['wordt', 'worden', 'is', 'heeft'], explain: { en: 'Impersonal passive with "er" always uses singular "wordt".', nl: 'Onpersoonlijke passief met "er" is altijd enkelvoud: wordt.' } },
          { answer: 'om', options: ['voor', 'om', 'dat', 'van'], explain: { en: 'Purpose ("in order to") requires "om ... te".', nl: 'Doel druk je uit met "om ... te".' } },
          { answer: 'is', options: ['heeft', 'is', 'was', 'wordt'], explain: { en: '"ontstaan" (change/origin) takes auxiliary "zijn": is ontstaan.', nl: '"ontstaan" gebruikt altijd "zijn": is ontstaan.' } },
          { answer: 'waarmee', options: ['met dat', 'waarmee', 'waarvan', 'ermee'], explain: { en: 'Relative "with/by which" for a concept is "waarmee".', nl: 'Betrekkelijk "met + zaak" wordt "waarmee".' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'How much of the Netherlands would be underwater without dikes?', nl: 'Hoeveel van Nederland zou zonder dijken onder water staan?' },
          options: [
            { en: 'About five percent', nl: 'Ongeveer vijf procent' },
            { en: 'Well over a quarter', nl: 'Ruim een kwart' },
            { en: 'Exactly half', nl: 'Precies de helft' },
            { en: 'Only one small island', nl: 'Alleen één eiland' },
          ],
          answer: 1,
          evidence: 'zou ruim een kwart van Nederland onder water staan.',
          explain: { en: 'Sentence 1 states "ruim een kwart" (well over a quarter).', nl: 'In zin 1 staat "ruim een kwart".' },
        },
        {
          prompt: { en: 'What does the verb "polderen" refer to?', nl: 'Wat wordt bedoeld met het werkwoord "polderen"?' },
          options: [
            { en: 'Swimming in canals', nl: 'Zwemmen in de gracht' },
            { en: 'Consultation and reaching compromise together', nl: 'Overleg en samen compromissen sluiten' },
            { en: 'Building wind turbines', nl: 'Windmolens bouwen' },
            { en: 'Cycling against the wind', nl: 'Tegen de wind in fietsen' },
          ],
          answer: 1,
          evidence: 'het werkwoord "polderen" ontstaan, waarmee overleg en compromis worden bedoeld.',
          explain: { en: 'Sentence 3 defines polderen as consultation and compromise.', nl: 'Zin 3 legt uit dat het om overleg en compromis gaat.' },
        },
        {
          prompt: { en: 'How are the Netherlands adapting to rising sea levels today?', nl: 'Hoe gaat Nederland tegenwoordig om met de stijgende zeespiegel?' },
          options: [
            { en: 'By draining every river completely', nl: 'Door alle rivieren leeg te pompen' },
            { en: 'By giving rivers more room in addition to dikes', nl: 'Door rivieren meer ruimte te geven naast hogere dijken' },
            { en: 'By moving all cities to mountains', nl: 'Door steden naar bergen te verplaatsen' },
            { en: 'By stopping all construction', nl: 'Door niets meer te bouwen' },
          ],
          answer: 1,
          evidence: 'worden rivieren tegenwoordig meer ruimte gegeven in plaats van alleen hogere dijken te bouwen.',
          explain: { en: 'Sentence 4 describes giving rivers more space.', nl: 'Zin 4 beschrijft dat rivieren meer ruimte krijgen.' },
        },
        {
          prompt: { en: 'True or False: Cooperation in the polders only started in the last twenty years.', nl: 'Waar of Niet waar: Samenwerking in de polders begon pas twintig jaar geleden.' },
          options: [
            { en: 'True', nl: 'Waar' },
            { en: 'False — it has gone on for centuries ("Al eeuwenlang")', nl: 'Niet waar — het gebeurt al eeuwenlang' },
          ],
          answer: 1,
          evidence: 'Al eeuwenlang wordt er in de polders intensief samengewerkt',
          explain: { en: 'False: Sentence 2 explicitly says "Al eeuwenlang" (for centuries).', nl: 'Niet waar: zin 2 begint met "Al eeuwenlang".' },
        },
      ],
    },

    // ==================== 8. B2: DE FIETSSTAD VAN DE TOEKOMST ====================
    {
      id: 'rd_b2_duurzaam',
      level: 'B2',
      icon: '🌿',
      nlTitle: 'De fietsstad van de toekomst',
      title: { en: 'The Cycling City of the Future', nl: 'De fietsstad van de toekomst' },
      summary: {
        en: 'Examine B2 debate connectors (enerzijds...anderzijds, bovendien, desondanks) in urban sustainability.',
        nl: 'Oefen B2-signaalwoorden (enerzijds...anderzijds, bovendien, desondanks) in een tekst over duurzame steden.',
      },
      sentences: [
        {
          text: 'Steeds meer Nederlandse binnensteden kiezen ervoor om autoverkeer terug te dringen en ruimte te maken voor groen.',
          trans: { en: 'More and more Dutch city centers choose to push back car traffic and make room for greenery.', nl: 'Binnensteden dringen autoverkeer terug voor meer groen.' },
          chunks: [
            { src: 'kiezen ervoor om ... terug te dringen', meaning: { en: 'choose to push back (kiezen VOOR → ervoor!)', nl: 'kiezen voor + om ... te → ervoor' } },
            { src: 'ruimte te maken voor groen', meaning: { en: 'to make room for greenery', nl: 'groen = parken en bomen' } },
          ],
          note: { en: 'B2 powerhouse pattern: "kiezen VOOR" + infinitive clause requires anticipatory "ervoor" ("kiezen ervoor om...").', nl: 'Werkwoorden met vast voorzetsel (kiezen voor) krijgen vaak "ervoor" vóór "om ... te".' },
        },
        {
          text: 'Enerzijds vrezen sommige ondernemers dat minder parkeerplaatsen klanten zullen afschrikken.',
          trans: { en: 'On the one hand some business owners fear that fewer parking spaces will deter customers.', nl: 'Sommige ondernemers vrezen minder klanten door minder parkeerplekken.' },
          chunks: [
            { src: 'Enerzijds vrezen sommige ondernemers', meaning: { en: 'On the one hand some entrepreneurs fear (V2!)', nl: 'inversie na "Enerzijds"' } },
            { src: 'dat ... zullen afschrikken', meaning: { en: 'that ... will deter (two verbs at end of dat-clause)', nl: 'werkwoordcluster achteraan in bijzin' } },
          ],
          note: { en: '"Enerzijds ... anderzijds" is the gold-standard B2 pair for presenting balanced arguments in essays and debates.', nl: '"Enerzijds ... anderzijds" geeft structuur aan voor- en tegenargumenten.' },
        },
        {
          text: 'Anderzijds toont onderzoek aan dat fietsers en voetgangers vaker stoppen bij lokale winkels en bovendien langer blijven.',
          trans: { en: 'On the other hand research demonstrates that cyclists and pedestrians stop more often at local shops and moreover stay longer.', nl: 'Onderzoek toont aan dat fietsers vaker stoppen bij lokale winkels.' },
          chunks: [
            { src: 'toont onderzoek aan', meaning: { en: 'research demonstrates (separable aantonen!)', nl: 'scheidbaar werkwoord aantonen' } },
            { src: 'en bovendien langer blijven', meaning: { en: 'and moreover stay longer', nl: '"bovendien" = extra argument' } },
          ],
          note: { en: '"bovendien" (moreover/furthermore) smoothly adds a second supporting point to your argument.', nl: 'Met "bovendien" voeg je een sterk tweede argument toe.' },
        },
        {
          text: 'Kortom, wie investeert in veilig fietsverkeer en schoon openbaar vervoer, bouwt aan een leefbare stad voor iedereen.',
          trans: { en: 'In short, whoever invests in safe cycling traffic and clean public transport is building a livable city for everyone.', nl: 'Kortom, investeren in fiets en OV maakt de stad leefbaar.' },
          chunks: [
            { src: 'Kortom,', meaning: { en: 'In short / To sum up', nl: 'concluderend signaalwoord' } },
            { src: 'wie investeert in ..., bouwt aan', meaning: { en: 'whoever invests in ..., builds toward ("wie" = whoever)', nl: 'algemene "wie"-zin' } },
            { src: 'een leefbare stad', meaning: { en: 'a livable city (leef + baar = livable)', nl: 'achtervoegsel -baar = -able' } },
          ],
          note: { en: 'The Dutch suffix "-baar" works just like English "-able": leefbaar (livable), betaalbaar (affordable), bereikbaar (reachable).', nl: 'Met "-baar" vorm je handige bijvoeglijke naamwoorden: leefbaar, betaalbaar, bereikbaar.' },
        },
      ],
      cloze: {
        parts: [
          'Binnensteden kiezen ',
          ' om autoverkeer terug te dringen. ',
          ' vrezen sommige ondernemers minder parkeerplaatsen. Anderzijds toont onderzoek ',
          ' dat fietsers vaker bij lokale winkels stoppen en ',
          ' langer blijven. ',
          ', investeren in fietsverkeer maakt de stad leefbaarder.',
        ],
        blanks: [
          { answer: 'ervoor', options: ['ervoor', 'ervan', 'ermee', 'erover'], explain: { en: '"kiezen VOOR" + om ... te requires anticipatory "ervoor".', nl: 'Bij "kiezen voor" hoort het voorlopig voorwerp "ervoor".' } },
          { answer: 'Enerzijds', options: ['Enerzijds', 'Anderzijds', 'Kortom', 'Desondanks'], explain: { en: 'First side of a two-sided argument paired with "Anderzijds".', nl: 'Eerste kant van de balans tegenover "Anderzijds".' } },
          { answer: 'aan', options: ['op', 'aan', 'uit', 'mee'], explain: { en: '"aantonen" (demonstrate) splits into "toont ... aan".', nl: '"aantonen" splitst in "toont ... aan".' } },
          { answer: 'bovendien', options: ['hoewel', 'bovendien', 'toch', 'helaas'], explain: { en: '"bovendien" means "moreover / furthermore".', nl: '"bovendien" voegt een extra argument toe.' } },
          { answer: 'Kortom', options: ['Kortom', 'Omdat', 'Hoewel', 'Terwijl'], explain: { en: '"Kortom," signals a concise concluding summary ("In short,").', nl: '"Kortom" leidt de samenvattende conclusie in.' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'What are Dutch city centers trying to make more room for?', nl: 'Waarvoor maken steeds meer binnensteden ruimte?' },
          options: [
            { en: 'Wider highways', nl: 'Bredere snelwegen' },
            { en: 'Greenery (and reducing car traffic)', nl: 'Groen (door autoverkeer terug te dringen)' },
            { en: 'Larger parking garages', nl: 'Grotere parkeergarages' },
            { en: 'More factories', nl: 'Meer fabrieken' },
          ],
          answer: 1,
          evidence: 'om autoverkeer terug te dringen en ruimte te maken voor groen.',
          explain: { en: 'Sentence 1 highlights reducing cars and creating space for greenery.', nl: 'Zin 1 noemt minder autoverkeer en meer groen.' },
        },
        {
          prompt: { en: 'What concern do some business owners express?', nl: 'Welke zorg hebben sommige ondernemers?' },
          options: [
            { en: 'That bike lanes are too colorful', nl: 'Dat fietspaden te kleurrijk zijn' },
            { en: 'That fewer parking spots might deter customers', nl: 'Dat minder parkeerplaatsen klanten zullen afschrikken' },
            { en: 'That rents will fall too much', nl: 'Dat de huur te sterk daalt' },
            { en: 'That shops must close on weekends', nl: 'Dat winkels in het weekend moeten sluiten' },
          ],
          answer: 1,
          evidence: 'vrezen sommige ondernemers dat minder parkeerplaatsen klanten zullen afschrikken.',
          explain: { en: 'Sentence 2 explains their fear that fewer parking spots will deter customers.', nl: 'In zin 2 vrezen ze dat klanten wegblijven.' },
        },
        {
          prompt: { en: 'What does research show about cyclists and pedestrians?', nl: 'Wat toont onderzoek aan over fietsers en voetgangers?' },
          options: [
            { en: 'They never shop downtown', nl: 'Ze winkelen nooit in het centrum' },
            { en: 'They stop more often at local shops and stay longer', nl: 'Ze stoppen vaker bij lokale winkels en blijven langer' },
            { en: 'They only travel in summer', nl: 'Ze reizen alleen in de zomer' },
            { en: 'They prefer online shopping', nl: 'Ze kopen alleen online' },
          ],
          answer: 1,
          evidence: 'dat fietsers en voetgangers vaker stoppen bij lokale winkels en bovendien langer blijven.',
          explain: { en: 'Sentence 3 shows they stop more frequently and stay longer.', nl: 'Zin 3 zegt dat ze vaker stoppen en langer blijven.' },
        },
        {
          prompt: { en: 'What does "leefbare" mean in the final sentence?', nl: 'Wat betekent "leefbare" in de laatste zin?' },
          options: [
            { en: 'Expensive', nl: 'Duur' },
            { en: 'Livable / pleasant to live in', nl: 'Prettig om in te wonen en leven' },
            { en: 'Crowded', nl: 'Overvol' },
            { en: 'Ancient', nl: 'Eeuwenoud' },
          ],
          answer: 1,
          evidence: 'bouwt aan een leefbare stad voor iedereen.',
          explain: { en: '"leefbaar" (live + -able) means livable / pleasant to live in.', nl: '"leefbaar" betekent fijn en gezond om in te leven.' },
        },
      ],
    },
  ];

  window.ReadingData = { PASSAGES };
})();
