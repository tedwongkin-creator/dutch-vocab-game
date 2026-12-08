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
        en: 'Follow Emma through her Amsterdam morning—waking by the canal, ordering coffee in Dutch, and cycling to class.',
        nl: 'Volg Emma op een ochtend in Amsterdam: wakker worden aan de gracht, koffie bestellen en naar de Nederlandse les fietsen.',
      },
      sentences: [
        // Paragraph 1
        {
          para: 1,
          text: 'Goedemorgen! Ik heet Emma en ik woon nu zes maanden in Amsterdam.',
          trans: {
            en: 'Good morning! My name is Emma and I have now lived in Amsterdam for six months.',
            nl: 'Emma stelt zich voor en vertelt dat ze nu een half jaar in Amsterdam woont.',
          },
          chunks: [
            { src: 'Ik heet Emma', meaning: { en: 'My name is Emma', nl: 'jezelf voorstellen' } },
            { src: 'ik woon nu zes maanden', meaning: { en: 'I have lived for six months now (present tense!)', nl: 'tegenwoordige tijd voor duur tot nu' } },
            { src: 'in Amsterdam', meaning: { en: 'in Amsterdam', nl: 'woonplaats' } },
          ],
          note: {
            en: 'Dutch uses the PRESENT tense ("ik woon nu zes maanden") for ongoing duration up to now, where English uses "have lived".',
            nl: 'Voor iets dat nog steeds bezig is, gebruikt het Nederlands de tegenwoordige tijd ("ik woon nu...").',
          },
        },
        {
          para: 1,
          text: 'Op doordeweekse dagen sta ik om zeven uur op en open ik meteen het raam.',
          trans: {
            en: 'On weekdays I get up at seven o’clock and immediately open the window.',
            nl: 'Doordeweeks staat ze om zeven uur op en zet ze het raam open.',
          },
          chunks: [
            { src: 'Op doordeweekse dagen', meaning: { en: 'On weekdays (Mon–Fri)', nl: 'maandag tot en met vrijdag' } },
            { src: 'sta ik om zeven uur op', meaning: { en: 'I get up at 7 o’clock (V2 + opstaan!)', nl: 'inversie + scheidbaar werkwoord opstaan' } },
            { src: 'open ik meteen het raam', meaning: { en: 'I immediately open the window', nl: 'meteen = direct' } },
          ],
          note: {
            en: 'Separable verb "opstaan" splits in the main clause ("sta ik ... op"), and starting with a time phrase triggers V2 inversion ("sta ik").',
            nl: 'Na een tijdsaanduiding vooraan krijg je inversie ("sta ik") en "op" van opstaan gaat naar het einde.',
          },
        },
        {
          para: 1,
          text: 'Buiten schijnt de zon op het water en varen er al kleine bootjes door de gracht.',
          trans: {
            en: 'Outside the sun is shining on the water and small boats are already sailing through the canal.',
            nl: 'Buiten schijnt de zon en varen er bootjes in de gracht.',
          },
          chunks: [
            { src: 'Buiten schijnt de zon', meaning: { en: 'Outside the sun shines (V2!)', nl: 'inversie na plaatsbepaling "Buiten"' } },
            { src: 'varen er al kleine bootjes', meaning: { en: 'small boats are already sailing ("varen" = travel by boat)', nl: 'er + varen + verkleinwoord meervoud' } },
          ],
          note: {
            en: 'Dutch uses the dedicated verb "varen" for traveling on water (boats/ferries), and diminutive "-je" makes plural "-jes" (boot → bootjes).',
            nl: 'Voor boten gebruik je altijd "varen" (niet rijden), en verkleinwoorden in het meervoud eindigen op -jes (bootjes).',
          },
        },
        // Paragraph 2
        {
          para: 2,
          text: 'Elke ochtend drink ik een kopje koffie met melk in een klein café langs de gracht.',
          trans: {
            en: 'Every morning I drink a cup of coffee with milk in a small café along the canal.',
            nl: 'Elke ochtend drinkt ze koffie met melk in een café aan de gracht.',
          },
          chunks: [
            { src: 'Elke ochtend drink ik', meaning: { en: 'Every morning I drink (V2 inversion!)', nl: 'V2-inversie na tijdsaanduiding' } },
            { src: 'een kopje koffie', meaning: { en: 'a cup of coffee (diminutive -je)', nl: 'verkleinwoord voor een kop' } },
            { src: 'in een klein café', meaning: { en: 'in a small café (het café → klein, no -e!)', nl: 'een + klein + het-woord zonder -e' } },
          ],
          note: {
            en: 'Notice TWO classic Dutch rules in one sentence: V2 inversion ("Elke ochtend drink ik") and "een klein café" (no -e before a singular het-word!).',
            nl: 'Twee kernregels in één zin: inversie ("drink ik") en geen -e bij "een klein café" (het café).',
          },
        },
        {
          para: 2,
          text: 'Het broodje kaas is vers en het personeel is altijd heel vriendelijk.',
          trans: {
            en: 'The cheese roll is fresh and the staff are always very friendly.',
            nl: 'Het broodje kaas is vers en de mensen in het café zijn altijd aardig.',
          },
          chunks: [
            { src: 'Het broodje kaas', meaning: { en: 'The cheese roll/sandwich (diminutive → het)', nl: 'verkleinwoord → altijd het' } },
            { src: 'het personeel is', meaning: { en: 'the staff is (singular in Dutch!)', nl: 'enkelvoudig werkwoord bij personeel' } },
            { src: 'altijd heel vriendelijk', meaning: { en: 'always very friendly', nl: 'bijwoord + bijvoeglijk naamwoord' } },
          ],
          note: {
            en: '"het personeel" (the staff) always takes a SINGULAR verb ("is") in Dutch, unlike British English "the staff are".',
            nl: '"het personeel" is enkelvoud, dus altijd met "is".',
          },
        },
        {
          para: 2,
          text: 'Ik probeer mijn bestelling altijd in het Nederlands te doen, ook als het druk is.',
          trans: {
            en: 'I always try to place my order in Dutch, even when it is busy.',
            nl: 'Ze bestelt altijd in het Nederlands, zelfs als het druk is in het café.',
          },
          chunks: [
            { src: 'Ik probeer ... te doen', meaning: { en: 'I try to do (proberen + te + infinitive)', nl: 'proberen + te + heel werkwoord' } },
            { src: 'in het Nederlands', meaning: { en: 'in Dutch (article "het" with languages!)', nl: 'talen krijgen vaak "in het ..."' } },
            { src: 'ook als het druk is', meaning: { en: 'even when it is busy (als-clause: verb at end)', nl: 'bijzin met "als" + werkwoord achteraan' } },
          ],
          note: {
            en: 'When you speak IN a language, Dutch includes "het": "in het Nederlands", "in het Engels".',
            nl: 'Bij "in een taal" gebruik je altijd "het": in het Nederlands, in het Engels.',
          },
        },
        {
          para: 2,
          text: 'De eigenaar lacht warm en praat rustig met mij, zodat ik alles goed kan verstaan.',
          trans: {
            en: 'The owner smiles warmly and speaks calmly with me, so that I can understand everything well.',
            nl: 'De eigenaar glimlacht en praat rustig zodat Emma alles verstaat.',
          },
          chunks: [
            { src: 'De eigenaar lacht warm', meaning: { en: 'The owner smiles warmly', nl: 'de eigenaar = baas van het café' } },
            { src: 'zodat ik alles goed kan verstaan', meaning: { en: 'so that I can hear/understand everything clearly', nl: 'bijzin met "zodat" + werkwoorden achteraan' } },
          ],
          note: {
            en: 'Notice "verstaan" vs "begrijpen": "verstaan" means to hear/make out spoken words, while "begrijpen" means to grasp the meaning.',
            nl: '"verstaan" gaat over het goed kunnen horen van woorden; "begrijpen" over de inhoud snappen.',
          },
        },
        // Paragraph 3
        {
          para: 3,
          text: 'Na het ontbijt pak ik mijn fiets en fiets ik snel naar mijn Nederlandse les.',
          trans: {
            en: 'After breakfast I grab my bicycle and cycle quickly to my Dutch class.',
            nl: 'Na het ontbijt pakt ze haar fiets en rijdt ze snel naar de les.',
          },
          chunks: [
            { src: 'Na het ontbijt pak ik', meaning: { en: 'After breakfast I grab (V2 inversion!)', nl: 'inversie na "Na het ontbijt"' } },
            { src: 'mijn fiets', meaning: { en: 'my bicycle', nl: 'bezittelijk voornaamwoord' } },
            { src: 'naar mijn Nederlandse les', meaning: { en: 'to my Dutch class', nl: 'richting met "naar"' } },
          ],
          note: {
            en: '"pakken" (to grab/take) is super natural everyday Dutch for taking a bike, train, or coffee: "ik pak de fiets / de trein".',
            nl: '"pakken" wordt in dagelijks Nederlands heel vaak gebruikt voor vervoer: de fiets of trein pakken.',
          },
        },
        {
          para: 3,
          text: 'Onderweg rijd ik langs een groen park waar mensen hardlopen en hun hond uitlaten.',
          trans: {
            en: 'Along the way I ride past a green park where people are jogging and walking their dog.',
            nl: 'Onderweg fietst ze langs een park met hardlopers en mensen met honden.',
          },
          chunks: [
            { src: 'Onderweg rijd ik langs', meaning: { en: 'Along the way I ride past (V2!)', nl: 'inversie na "Onderweg"' } },
            { src: 'een groen park', meaning: { en: 'a green park (het park → no -e!)', nl: 'een + groen + het-woord zonder -e' } },
            { src: 'hun hond uitlaten', meaning: { en: 'walk their dog (uitlaten)', nl: 'vaste combinatie: de hond uitlaten' } },
          ],
          note: {
            en: 'To walk a dog in Dutch is specifically "de hond uitlaten" (literally "let the dog out"), not "de hond lopen".',
            nl: 'In het Nederlands zeg je altijd "de hond uitlaten".',
          },
        },
        {
          para: 3,
          text: 'In de klas ontmoet ik leuke medestudenten uit de hele wereld en voel ik mij echt thuis.',
          trans: {
            en: 'In class I meet nice fellow students from all over the world and I truly feel at home.',
            nl: 'In de les ontmoet ze aardige medestudenten en voelt ze zich thuis.',
          },
          chunks: [
            { src: 'ontmoet ik leuke medestudenten', meaning: { en: 'I meet nice classmates', nl: 'ontmoeten = leren kennen / zien' } },
            { src: 'uit de hele wereld', meaning: { en: 'from all over the world', nl: 'de wereld → hele' } },
            { src: 'voel ik mij echt thuis', meaning: { en: 'I truly feel at home (zich thuis voelen)', nl: 'wederkerend werkwoord: zich thuis voelen' } },
          ],
          note: {
            en: '"zich thuis voelen" (to feel at home) is reflexive: "ik voel mij thuis" (or informally "ik voel me thuis").',
            nl: '"zich thuis voelen" is een wederkerend werkwoord: ik voel mij/me thuis.',
          },
        },
      ],
      cloze: {
        parts: [
          'Goedemorgen! Ik ',
          ' Emma en ik woon nu zes maanden in Amsterdam. Op doordeweekse dagen sta ik om zeven uur ',
          ' en open ik het raam.\n\nElke ochtend ',
          ' ik een ',
          ' koffie met melk in een klein café langs de gracht. Het broodje kaas ',
          ' vers en ik bestel altijd in het Nederlands, ook als het druk is.\n\nNa het ontbijt ',
          ' ik mijn fiets en fiets ik ',
          ' mijn Nederlandse les. In de klas voel ik mij echt ',
          '.',
        ],
        blanks: [
          { answer: 'heet', options: ['heet', 'ben', 'heb', 'woon'], explain: { en: '"Ik heet..." is the standard way to say "My name is...".', nl: 'Je naam stel je voor met "Ik heet...".' } },
          { answer: 'op', options: ['op', 'uit', 'af', 'mee'], explain: { en: 'Separable verb "opstaan" (get up) splits into "sta ... op".', nl: '"opstaan" splitst in "sta ... op".' } },
          { answer: 'drink', options: ['drink', 'drinkt', 'drinken', 'dronk'], explain: { en: 'V2 inversion with "ik": Elke ochtend drink ik.', nl: 'Inversie met "ik": stam zonder -t (drink).' } },
          { answer: 'kopje', options: ['kopje', 'koppen', 'kaartje', 'bootje'], explain: { en: 'A cup of coffee is naturally "een kopje koffie".', nl: 'Nederlanders zeggen bijna altijd "een kopje koffie".' } },
          { answer: 'is', options: ['is', 'zijn', 'ben', 'heeft'], explain: { en: 'Singular subject "Het broodje kaas" takes "is".', nl: 'Enkelvoud "Het broodje kaas" krijgt "is".' } },
          { answer: 'pak', options: ['pak', 'pakt', 'pakken', 'gepakt'], explain: { en: 'V2 inversion with "ik" after "Na het ontbijt" → pak ik.', nl: 'Inversie met "ik": pak ik.' } },
          { answer: 'naar', options: ['in', 'op', 'naar', 'van'], explain: { en: 'Movement toward a destination uses "naar" (naar mijn les).', nl: 'Richting naar een plek gebruikt "naar".' } },
          { answer: 'thuis', options: ['thuis', 'huis', 'buiten', 'snel'], explain: { en: '"zich thuis voelen" means "to feel at home".', nl: '"zich thuis voelen" betekent op je gemak zijn als thuis.' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'What is the main topic of this article?', nl: 'Wat is het hoofdonderwerp van deze tekst?' },
          options: [
            { en: 'Emma’s daily morning routine in Amsterdam', nl: 'Emma’s dagelijkse ochtendroutine in Amsterdam' },
            { en: 'How to buy a boat in the Netherlands', nl: 'Hoe je een boot koopt in Nederland' },
            { en: 'A weekend trip to the beach', nl: 'Een weekendje naar het strand' },
            { en: 'Problems with public transport', nl: 'Problemen met het openbaar vervoer' },
          ],
          answer: 0,
          evidence: 'Elke ochtend drink ik een kopje koffie met melk in een klein café langs de gracht.',
          explain: { en: 'All three paragraphs trace Emma’s weekday morning from waking up to reaching Dutch class.', nl: 'Alle drie de alinea’s beschrijven Emma’s ochtend van opstaan tot haar les.' },
        },
        {
          prompt: { en: 'What time does Emma get up on weekdays?', nl: 'Hoe laat staat Emma op doordeweekse dagen op?' },
          options: [
            { en: 'At six o’clock', nl: 'Om zes uur' },
            { en: 'At seven o’clock', nl: 'Om zeven uur' },
            { en: 'At half past eight', nl: 'Om half negen' },
            { en: 'At nine o’clock', nl: 'Om negen uur' },
          ],
          answer: 1,
          evidence: 'Op doordeweekse dagen sta ik om zeven uur op',
          explain: { en: 'Paragraph 1 states she gets up at seven o’clock ("om zeven uur").', nl: 'In alinea 1 staat "om zeven uur".' },
        },
        {
          prompt: { en: 'Why does the café owner speak calmly with Emma?', nl: 'Waarom praat de eigenaar van het café rustig met Emma?' },
          options: [
            { en: 'Because he is tired in the morning', nl: 'Omdat hij moe is in de ochtend' },
            { en: 'So that she can understand everything clearly in Dutch', nl: 'Zodat ze alles goed kan verstaan in het Nederlands' },
            { en: 'Because the café has no other customers', nl: 'Omdat er geen andere klanten zijn' },
            { en: 'Because he does not speak English', nl: 'Omdat hij geen Engels spreekt' },
          ],
          answer: 1,
          evidence: 'De eigenaar lacht warm en praat rustig met mij, zodat ik alles goed kan verstaan.',
          explain: { en: 'Paragraph 2 explains he speaks calmly so she can hear and understand everything well.', nl: 'Alinea 2 legt uit dat hij rustig praat zodat Emma alles goed kan verstaan.' },
        },
        {
          prompt: { en: 'What does "hun hond uitlaten" mean in Paragraph 3?', nl: 'Wat betekent "hun hond uitlaten" in alinea 3?' },
          options: [
            { en: 'Feeding their dog', nl: 'Hun hond eten geven' },
            { en: 'Walking their dog', nl: 'Met hun hond wandelen' },
            { en: 'Leaving their dog at home', nl: 'Hun hond thuis achterlaten' },
            { en: 'Buying a new dog', nl: 'Een nieuwe hond kopen' },
          ],
          answer: 1,
          evidence: 'waar mensen hardlopen en hun hond uitlaten.',
          explain: { en: '"een hond uitlaten" is the idiomatic Dutch phrase for walking a dog.', nl: '"de hond uitlaten" betekent een wandeling maken met de hond.' },
        },
        {
          prompt: { en: 'How does Emma feel about her life and class in Amsterdam?', nl: 'Hoe voelt Emma zich over haar leven en les in Amsterdam?' },
          options: [
            { en: 'Homesick and lonely', nl: 'Eenzaam en met heimwee' },
            { en: 'Warm, positive, and genuinely at home', nl: 'Positief en ze voelt zich echt thuis' },
            { en: 'Frustrated with Dutch coffee', nl: 'Gefrustreerd over de koffie' },
            { en: 'Bored with her classmates', nl: 'Verveeld door haar medestudenten' },
          ],
          answer: 1,
          evidence: 'In de klas ontmoet ik leuke medestudenten uit de hele wereld en voel ik mij echt thuis.',
          explain: { en: 'The final sentence shows her warm, positive attitude—she truly feels at home.', nl: 'De laatste zin laat haar positieve gevoel zien: ze voelt zich echt thuis.' },
        },
        {
          prompt: { en: 'True or False: Emma only orders in Dutch when the café is empty.', nl: 'Waar of Niet waar: Emma bestelt alleen in het Nederlands als het rustig is.' },
          options: [
            { en: 'True', nl: 'Waar' },
            { en: 'False — she tries to order in Dutch even when it is busy', nl: 'Niet waar — ze probeert het ook als het druk is' },
          ],
          answer: 1,
          evidence: 'Ik probeer mijn bestelling altijd in het Nederlands te doen, ook als het druk is.',
          explain: { en: 'False: Paragraph 2 says "ook als het druk is" (even when it is busy).', nl: 'Niet waar: er staat juist "ook als het druk is".' },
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
        en: 'Stroll through a lively Dutch open-air market for aged cheese, warm stroopwafels, fresh fruit, and yellow tulips.',
        nl: 'Wandel over een levendige Nederlandse markt voor oude kaas, warme stroopwafels, vers fruit en gele tulpen.',
      },
      sentences: [
        // Paragraph 1
        {
          para: 1,
          text: 'Op zaterdagochtend gaan wij graag samen naar de grote markt op het plein.',
          trans: {
            en: 'On Saturday morning we love going together to the big market on the square.',
            nl: 'Op zaterdagochtend gaan ze graag samen naar de markt op het plein.',
          },
          chunks: [
            { src: 'Op zaterdagochtend gaan wij', meaning: { en: 'On Saturday morning we go (V2!)', nl: 'inversie na dagdeel' } },
            { src: 'graag samen', meaning: { en: 'gladly / love to together', nl: '"graag" = iets leuk vinden' } },
            { src: 'naar de grote markt', meaning: { en: 'to the big market', nl: 'de markt → grote (met -e)' } },
          ],
          note: {
            en: 'Dutch loves the adverb "graag" (gladly) to express "like/love doing": "wij gaan graag" = "we love going".',
            nl: 'Met "graag" geef je aan dat je iets leuk vindt om te doen.',
          },
        },
        {
          para: 1,
          text: 'Het is al vroeg gezellig druk en overal staan kramen met verse producten.',
          trans: {
            en: 'It is already pleasantly busy early on and everywhere there are stalls with fresh produce.',
            nl: 'Het is vroeg al gezellig druk met kramen vol verse producten.',
          },
          chunks: [
            { src: 'gezellig druk', meaning: { en: 'pleasantly / cozily busy (classic Dutch pair!)', nl: 'typische combinatie: druk maar sfeervol' } },
            { src: 'overal staan kramen', meaning: { en: 'everywhere stalls stand (V2 + staan!)', nl: 'inversie + positiewerkwoord staan' } },
          ],
          note: {
            en: 'Dutch uses posture verbs ("staan", "liggen", "zitten") instead of "to be": stalls stand ("staan"), fruit lies ("ligt").',
            nl: 'Nederlands gebruikt vaak positiewerkwoorden: kramen staan, appels liggen.',
          },
        },
        {
          para: 1,
          text: 'De verkopers roepen vrolijk hun aanbiedingen en begroeten vaste klanten bij naam.',
          trans: {
            en: 'The vendors cheerfully call out their deals and greet regular customers by name.',
            nl: 'De marktlui roepen vrolijk hun aanbiedingen en kennen hun vaste klanten.',
          },
          chunks: [
            { src: 'De verkopers roepen vrolijk', meaning: { en: 'The vendors call out cheerfully', nl: 'de verkoper = marktkoopman' } },
            { src: 'vaste klanten', meaning: { en: 'regular customers', nl: 'klanten die elke week komen' } },
          ],
          note: {
            en: '"vast" means fixed/steady, so "vaste klanten" = regular customers, and "een vaste baan" = a permanent job.',
            nl: '"vaste klanten" zijn klanten die steeds terugkomen.',
          },
        },
        // Paragraph 2
        {
          para: 2,
          text: 'Bij de kaaskraam kopen we een stuk oude kaas en proeven we een klein blokje.',
          trans: {
            en: 'At the cheese stall we buy a piece of aged cheese and taste a small cube.',
            nl: 'Bij de kaaskraam kopen ze oude kaas en proeven ze een blokje.',
          },
          chunks: [
            { src: 'Bij de kaaskraam', meaning: { en: 'At the cheese stall', nl: 'locatie met "bij"' } },
            { src: 'een stuk oude kaas', meaning: { en: 'a piece of aged cheese (no "of"!)', nl: 'hoeveelheid zonder "van"' } },
            { src: 'proeven we een klein blokje', meaning: { en: 'we taste a small cube', nl: 'inversie blijft gelden' } },
          ],
          note: {
            en: 'Notice there is NO "of" ("van") after quantities in Dutch: "een stuk kaas", "een kopje koffie", "een glas water".',
            nl: 'Na hoeveelheden gebruik je in het Nederlands geen "van": een stuk kaas, een glas water.',
          },
        },
        {
          para: 2,
          text: 'Naast de kaasboer staat een bakker die knapperig volkorenbrood verkoopt.',
          trans: {
            en: 'Next to the cheesemonger stands a baker who sells crusty whole-wheat bread.',
            nl: 'Naast de kaaskraam verkoopt een bakker knapperig brood.',
          },
          chunks: [
            { src: 'Naast de kaasboer staat', meaning: { en: 'Next to the cheesemonger stands (V2!)', nl: 'inversie na "Naast de kaasboer"' } },
            { src: 'die knapperig volkorenbrood verkoopt', meaning: { en: 'who sells crusty whole-wheat bread', nl: 'betrekkelijke bijzin met "die"' } },
          ],
          note: {
            en: 'Dutch compound nouns join tightly into one word: "volkoren" + "brood" = "volkorenbrood" (whole-wheat bread).',
            nl: 'Samenstellingen schrijf je in het Nederlands aan elkaar: volkorenbrood, kaaskraam.',
          },
        },
        {
          para: 2,
          text: 'Daarna halen we twee warme stroopwafels, want die ruiken echt heerlijk!',
          trans: {
            en: 'After that we get two warm stroopwafels, because they smell truly delicious!',
            nl: 'Daarna halen ze warme stroopwafels omdat die heerlijk ruiken.',
          },
          chunks: [
            { src: 'Daarna halen we', meaning: { en: 'After that we fetch/get (V2!)', nl: 'inversie na "Daarna"' } },
            { src: 'want die ruiken echt heerlijk', meaning: { en: 'because those smell truly delicious (normal order after want!)', nl: 'normale volgorde na "want"' } },
          ],
          note: {
            en: 'After "want" (because), Dutch keeps NORMAL word order ("die ruiken"), unlike "omdat" which kicks the verb to the end.',
            nl: 'Na "want" blijft de woordvolgorde gewoon normaal: die ruiken.',
          },
        },
        {
          para: 2,
          text: 'We eten ze meteen op terwijl de warme stroop nog zacht is.',
          trans: {
            en: 'We eat them up right away while the warm syrup is still soft.',
            nl: 'Ze eten de stroopwafels direct op als de stroop nog warm is.',
          },
          chunks: [
            { src: 'eten ze meteen op', meaning: { en: 'eat them up right away (opeten!)', nl: 'scheidbaar werkwoord opeten' } },
            { src: 'terwijl de warme stroop nog zacht is', meaning: { en: 'while the warm syrup is still soft', nl: 'bijzin met "terwijl" + werkwoord achteraan' } },
          ],
          note: {
            en: '"opeten" (eat up completely) is separable: "we eten ze op". Use it whenever you finish a whole snack or meal!',
            nl: '"opeten" betekent helemaal opmaken; het splitst in "eten ... op".',
          },
        },
        // Paragraph 3
        {
          para: 3,
          text: 'Vervolgens vullen we onze boodschappentas met zoete aardbeien, appels en verse groenten.',
          trans: {
            en: 'Next we fill our shopping bag with sweet strawberries, apples, and fresh vegetables.',
            nl: 'Daarna kopen ze aardbeien, appels en verse groenten.',
          },
          chunks: [
            { src: 'Vervolgens vullen we', meaning: { en: 'Next / Subsequently we fill (V2!)', nl: 'inversie na "Vervolgens"' } },
            { src: 'onze boodschappentas', meaning: { en: 'our shopping bag (de tas → onze)', nl: 'de-woord krijgt "onze"' } },
            { src: 'zoete aardbeien', meaning: { en: 'sweet strawberries', nl: 'meervoud van aardbei' } },
          ],
          note: {
            en: 'Use "ons" before singular het-words ("ons huis") and "onze" before de-words and ALL plurals ("onze tas", "onze appels").',
            nl: 'Gebruik "onze" bij de-woorden en meervouden, en "ons" bij enkelvoudige het-woorden.',
          },
        },
        {
          para: 3,
          text: 'Tot slot nemen we een bos gele tulpen mee voor op de eettafel thuis.',
          trans: {
            en: 'Finally we take a bunch of yellow tulips along for the dining table at home.',
            nl: 'Tot slot nemen ze een bos gele tulpen mee voor op tafel.',
          },
          chunks: [
            { src: 'Tot slot nemen we ... mee', meaning: { en: 'Finally we bring along (separable meenemen!)', nl: 'scheidbaar werkwoord: nemen ... mee' } },
            { src: 'een bos gele tulpen', meaning: { en: 'a bunch of yellow tulips', nl: 'hoeveelheid zonder "van"' } },
            { src: 'voor op de eettafel', meaning: { en: 'for on the dining table', nl: 'dubbel voorzetsel "voor op"' } },
          ],
          note: {
            en: 'Separable verb "meenemen" splits wide across the sentence: "nemen we ... mee"!',
            nl: 'Het voorvoegsel "mee" van meenemen staat helemaal achteraan bij de actie.',
          },
        },
        {
          para: 3,
          text: 'Thuis zetten we de bloemen in een vaas en genieten we met een kop thee van het weekend.',
          trans: {
            en: 'At home we put the flowers in a vase and enjoy the weekend with a cup of tea.',
            nl: 'Thuis gaan de bloemen in een vaas en drinken ze lekker thee.',
          },
          chunks: [
            { src: 'zetten we de bloemen in een vaas', meaning: { en: 'we put the flowers in a vase ("zetten" = stand upright)', nl: '"zetten" voor iets rechtop plaatsen' } },
            { src: 'genieten we ... van het weekend', meaning: { en: 'we enjoy the weekend (genieten VAN!)', nl: 'vaste combinatie: genieten van' } },
          ],
          note: {
            en: '"genieten" ALWAYS pairs with the preposition "van": "genieten van het weekend", "genieten van de zon".',
            nl: '"genieten" krijgt altijd het vaste voorzetsel "van".',
          },
        },
      ],
      cloze: {
        parts: [
          'Op zaterdagochtend ',
          ' wij graag samen naar de grote markt. Het is al vroeg gezellig druk en overal ',
          ' kramen met verse producten.\n\nBij de kaaskraam kopen we een stuk ',
          ' kaas. Daarna halen we twee warme stroopwafels, ',
          ' die ruiken echt heerlijk! We eten ze meteen ',
          ' terwijl de stroop nog zacht is.\n\nVervolgens vullen we ',
          ' boodschappentas met fruit. Tot slot nemen we een bos gele tulpen ',
          ' en genieten we thuis ',
          ' het weekend.',
        ],
        blanks: [
          { answer: 'gaan', options: ['ga', 'gaat', 'gaan', 'ging'], explain: { en: 'Plural "wij" takes "gaan" in V2 position.', nl: 'Meervoud "wij" krijgt "gaan".' } },
          { answer: 'staan', options: ['staan', 'liggen', 'zitten', 'gaan'], explain: { en: 'Market stalls stand upright → posture verb "staan".', nl: 'Kramen staan op het plein (positiewerkwoord staan).' } },
          { answer: 'oude', options: ['oud', 'oude', 'ouden', 'oudje'], explain: { en: '"de kaas" is a de-word → adjective takes -e (oude kaas).', nl: 'de-woord "kaas" krijgt -e: oude kaas.' } },
          { answer: 'want', options: ['omdat', 'want', 'hoewel', 'dat'], explain: { en: 'Normal word order ("die ruiken") requires "want".', nl: 'Normale volgorde na het voegwoord → "want".' } },
          { answer: 'op', options: ['op', 'uit', 'af', 'in'], explain: { en: '"opeten" (eat up completely) splits into "eten ... op".', nl: '"opeten" splitst in "eten ... op".' } },
          { answer: 'onze', options: ['ons', 'onze', 'mijn', 'hun'], explain: { en: '"de boodschappentas" is a de-word → "onze".', nl: 'de-woord "boodschappentas" krijgt "onze".' } },
          { answer: 'mee', options: ['op', 'uit', 'mee', 'af'], explain: { en: 'Separable verb "meenemen" (bring along) splits into "nemen ... mee".', nl: '"meenemen" splitst in "nemen ... mee".' } },
          { answer: 'van', options: ['op', 'met', 'van', 'voor'], explain: { en: '"genieten" always takes the fixed preposition "van".', nl: 'Vaste combinatie: genieten van.' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'What is the overall atmosphere of the Saturday market in the article?', nl: 'Wat is de sfeer op de zaterdagmarkt volgens het artikel?' },
          options: [
            { en: 'Quiet and almost empty', nl: 'Stil en bijna leeg' },
            { en: 'Lively, friendly, and pleasantly busy', nl: 'Levendig, vriendelijk en gezellig druk' },
            { en: 'Stressful and too expensive', nl: 'Stresserend en te duur' },
            { en: 'Cold and rainy', nl: 'Koud en regenachtig' },
          ],
          answer: 1,
          evidence: 'Het is al vroeg gezellig druk en overal staan kramen met verse producten.',
          explain: { en: 'Paragraph 1 describes it as "gezellig druk" with cheerful vendors greeting regulars.', nl: 'Alinea 1 noemt het "gezellig druk" met vrolijke verkopers.' },
        },
        {
          prompt: { en: 'What stall is located right next to the cheesemonger?', nl: 'Welke kraam staat naast de kaasboer?' },
          options: [
            { en: 'A flower shop', nl: 'Een bloemenkraam' },
            { en: 'A baker selling crusty whole-wheat bread', nl: 'Een bakker met knapperig volkorenbrood' },
            { en: 'A fish stall', nl: 'Een viskraam' },
            { en: 'A coffee truck', nl: 'Een koffiekraam' },
          ],
          answer: 1,
          evidence: 'Naast de kaasboer staat een bakker die knapperig volkorenbrood verkoopt.',
          explain: { en: 'Paragraph 2 places the baker with crusty whole-wheat bread next to the cheesemonger.', nl: 'In alinea 2 staat een bakker met volkorenbrood naast de kaasboer.' },
        },
        {
          prompt: { en: 'Why do they eat the stroopwafels immediately?', nl: 'Waarom eten ze de stroopwafels meteen op?' },
          options: [
            { en: 'Because they forgot their shopping bag', nl: 'Omdat ze hun tas zijn vergeten' },
            { en: 'Because they smell delicious and the warm syrup is still soft', nl: 'Omdat ze heerlijk ruiken en de warme stroop nog zacht is' },
            { en: 'Because the market is closing', nl: 'Omdat de markt bijna sluit' },
            { en: 'Because the vendor asked them to', nl: 'Omdat de verkoper het vroeg' },
          ],
          answer: 1,
          evidence: 'We eten ze meteen op terwijl de warme stroop nog zacht is.',
          explain: { en: 'Paragraph 2 explains they smell great and are eaten while the warm syrup is still soft.', nl: 'In alinea 2 eten ze ze direct op terwijl de stroop nog warm en zacht is.' },
        },
        {
          prompt: { en: 'What does "vaste klanten" mean in Paragraph 1?', nl: 'Wat betekent "vaste klanten" in alinea 1?' },
          options: [
            { en: 'Fast customers', nl: 'Snelle klanten' },
            { en: 'Regular customers who come back often', nl: 'Klanten die elke week terugkomen' },
            { en: 'Tourists visiting once', nl: 'Toeristen die één keer komen' },
            { en: 'Shop owners', nl: 'Winkeleigenaren' },
          ],
          answer: 1,
          evidence: 'De verkopers roepen vrolijk hun aanbiedingen en begroeten vaste klanten bij naam.',
          explain: { en: '"vast" here means steady/regular (not English "fast"!), so "vaste klanten" are regulars.', nl: '"vaste klanten" zijn terugkerende klanten die de verkoper goed kent.' },
        },
        {
          prompt: { en: 'What do they do once they get back home?', nl: 'Wat doen ze als ze weer thuis zijn?' },
          options: [
            { en: 'Cook dinner immediately', nl: 'Meteen avondeten koken' },
            { en: 'Put the tulips in a vase and enjoy the weekend with tea', nl: 'De bloemen in een vaas zetten en met thee van het weekend genieten' },
            { en: 'Go back to the supermarket', nl: 'Nog een keer naar de supermarkt gaan' },
            { en: 'Take a long nap', nl: 'Een dutje doen' },
          ],
          answer: 1,
          evidence: 'Thuis zetten we de bloemen in een vaas en genieten we met een kop thee van het weekend.',
          explain: { en: 'The final sentence describes putting the flowers in a vase and relaxing with tea.', nl: 'In de laatste zin zetten ze de bloemen in een vaas en drinken ze thee.' },
        },
        {
          prompt: { en: 'True or False: They buy red roses for the dining table.', nl: 'Waar of Niet waar: Ze kopen rode rozen voor op de eettafel.' },
          options: [
            { en: 'True', nl: 'Waar' },
            { en: 'False — they buy a bunch of yellow tulips', nl: 'Niet waar — ze nemen een bos gele tulpen mee' },
          ],
          answer: 1,
          evidence: 'Tot slot nemen we een bos gele tulpen mee voor op de eettafel thuis.',
          explain: { en: 'False: Paragraph 3 specifically says "een bos gele tulpen" (yellow tulips).', nl: 'Niet waar: ze kopen gele tulpen, geen rode rozen.' },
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
        en: 'Discover why rain showers rarely stop Dutch cyclists—from Buienradar timing to bright bike lights and rain gear.',
        nl: 'Ontdek waarom regenbuien Nederlandse fietsers niet tegenhouden: van regenradar tot goede fietslampen en regenpak.',
      },
      sentences: [
        // Paragraph 1
        {
          para: 1,
          text: 'In Nederland zeggen mensen vaak dat je niet van suiker bent gemaakt.',
          trans: {
            en: 'In the Netherlands people often say that you are not made of sugar.',
            nl: 'Een bekend Nederlands gezegde over gewoon doorfietsen in de regen.',
          },
          chunks: [
            { src: 'zeggen mensen vaak', meaning: { en: 'people often say (V2!)', nl: 'inversie na "In Nederland"' } },
            { src: 'dat je niet van suiker bent gemaakt', meaning: { en: 'that you are not made of sugar (dat-clause!)', nl: 'bijzin met werkwoorden achteraan' } },
          ],
          note: {
            en: '"Je bent niet van suiker!" ("You aren’t made of sugar—you won’t melt!") is a classic Dutch phrase when it starts raining.',
            nl: 'Typische Nederlandse uitdrukking om gewoon door te fietsen in de regen.',
          },
        },
        {
          para: 1,
          text: 'Er zijn in dit kleine land zelfs meer fietsen dan inwoners.',
          trans: {
            en: 'In this small country there are even more bicycles than inhabitants.',
            nl: 'In Nederland zijn er zelfs meer fietsen dan mensen.',
          },
          chunks: [
            { src: 'Er zijn ... zelfs meer fietsen', meaning: { en: 'There are even more bicycles', nl: 'er zijn + vergelijking met "dan"' } },
            { src: 'in dit kleine land', meaning: { en: 'in this small country (dit + het-word → kleine!)', nl: 'na "dit" krijgt het bijvoeglijk naamwoord wel -e' } },
          ],
          note: {
            en: 'Compare "een klein land" (no -e after "een") vs "dit kleine land" (takes -e after "het / dit / dat")!',
            nl: 'Let op: "een klein land", maar "het/dit kleine land" (wel -e na dit/dat/het).',
          },
        },
        {
          para: 1,
          text: 'Zowel scholieren als ouders en directeuren fietsen bijna elke dag naar school of werk.',
          trans: {
            en: 'Schoolchildren as well as parents and company directors cycle almost every day to school or work.',
            nl: 'Iedereen — van scholieren tot directeuren — pakt dagelijks de fiets.',
          },
          chunks: [
            { src: 'Zowel ... als ...', meaning: { en: 'Both ... and ... / ... as well as ...', nl: 'opsomming: zowel ... als ...' } },
            { src: 'bijna elke dag', meaning: { en: 'almost every day', nl: 'bijna = niet helemaal maar vaak' } },
          ],
          note: {
            en: '"zowel A als B" is a crisp A2/B1 connector meaning "both A and B".',
            nl: 'Met "zowel ... als ..." verbind je twee groepen op een nette manier.',
          },
        },
        {
          para: 1,
          text: 'Daarom laat bijna niemand zich tegenhouden door een beetje herfstwind of motregen.',
          trans: {
            en: 'Therefore almost nobody lets themselves be stopped by a bit of autumn wind or drizzle.',
            nl: 'Een beetje wind of motregen houdt bijna niemand tegen.',
          },
          chunks: [
            { src: 'laat bijna niemand zich tegenhouden', meaning: { en: 'almost nobody lets themselves be held back', nl: 'zich laten + tegenhouden' } },
            { src: 'door een beetje herfstwind of motregen', meaning: { en: 'by a bit of autumn wind or drizzle', nl: 'motregen = hele fijne regen' } },
          ],
          note: {
            en: '"motregen" is the wonderful Dutch word for light misty drizzle—the kind that looks harmless until you cycle five minutes in it!',
            nl: '"motregen" is hele fijne, lichte regen.',
          },
        },
        // Paragraph 2
        {
          para: 2,
          text: 'Voordat ik de deur uitga, kijk ik altijd even op de regenradar op mijn telefoon.',
          trans: {
            en: 'Before I leave the house, I always check the rain radar on my phone for a moment.',
            nl: 'Eerst even de regenradar checken voor vertrek.',
          },
          chunks: [
            { src: 'Voordat ik de deur uitga,', meaning: { en: 'Before I go out the door (separable uitgaan rejoins!)', nl: 'bijzin: werkwoord aan elkaar achteraan' } },
            { src: 'kijk ik altijd even', meaning: { en: 'I always take a quick look (inversion!)', nl: 'inversie na beginbijzin' } },
          ],
          note: {
            en: 'Notice how "even" softens actions ("just / for a moment")—Dutch speakers sprinkle "even" into almost every sentence!',
            nl: '"even" maakt een actie lichter en vriendelijker ("kijk ik even").',
          },
        },
        {
          para: 2,
          text: 'Op de kaart zie je precies hoe laat de donkere wolken over de stad trekken.',
          trans: {
            en: 'On the map you see exactly what time the dark clouds are moving across the city.',
            nl: 'Op de kaart zie je precies wanneer de wolken overtrekken.',
          },
          chunks: [
            { src: 'Op de kaart zie je precies', meaning: { en: 'On the map you see precisely (kaart = map!)', nl: 'let op: kaart = map, map = folder!' } },
            { src: 'hoe laat de donkere wolken ... trekken', meaning: { en: 'what time the dark clouds pass over', nl: 'bijzin met werkwoord achteraan' } },
          ],
          note: {
            en: 'False-friend alert! A geographic map in Dutch is "de kaart" (NOT "de map", which means a binder/folder!).',
            nl: 'Let op het verschil: een landkaart is "de kaart" (niet "de map").',
          },
        },
        {
          para: 2,
          text: 'Als er een korte bui aankomt, wacht ik liever tien minuten binnen met een kop thee.',
          trans: {
            en: 'If a short shower is coming, I prefer waiting ten minutes inside with a cup of tea.',
            nl: 'Bij een korte bui wacht hij liever even binnen met thee.',
          },
          chunks: [
            { src: 'Als er een korte bui aankomt,', meaning: { en: 'If a short shower is approaching', nl: 'als-bijzin met "er" + aankomen' } },
            { src: 'wacht ik liever tien minuten', meaning: { en: 'I prefer waiting ten minutes', nl: '"liever" = bij voorkeur' } },
          ],
          note: {
            en: '"liever" is the comparative of "graag" and means "prefer to / rather": "ik wacht liever" = "I’d rather wait".',
            nl: '"liever" gebruik je om een voorkeur uit te drukken.',
          },
        },
        {
          para: 2,
          text: 'Maar als het de hele middag blijft regenen, trek ik gewoon een waterdichte regenbroek aan.',
          trans: {
            en: 'But if it keeps raining all afternoon, I simply pull on waterproof rain trousers.',
            nl: 'Als het de hele middag regent, gaat gewoon de regenbroek aan.',
          },
          chunks: [
            { src: 'als het ... blijft regenen', meaning: { en: 'if it keeps raining (blijven + infinitive)', nl: '"blijven + heel ww." = doorgaan met' } },
            { src: 'trek ik ... een waterdichte regenbroek aan', meaning: { en: 'I put on waterproof rain pants (aantrekken!)', nl: 'scheidbaar werkwoord aantrekken' } },
          ],
          note: {
            en: 'For putting on clothes, Dutch uses separable "aantrekken" ("ik trek mijn jas/regenbroek aan"), while "blijven + inf." means "keep doing".',
            nl: 'Kleding doe je aan met "aantrekken", en "blijven regenen" betekent dat de regen doorgaat.',
          },
        },
        // Paragraph 3
        {
          para: 3,
          text: 'Met een goede regenjas en sterke fietslampen kom je toch veilig en droog thuis aan.',
          trans: {
            en: 'With a good raincoat and bright bike lights you still arrive home safely and dry.',
            nl: 'Met goede spullen kom je veilig en droog thuis aan.',
          },
          chunks: [
            { src: 'Met een goede regenjas', meaning: { en: 'With a good raincoat', nl: 'de regenjas → goede' } },
            { src: 'kom je toch veilig ... aan', meaning: { en: 'you still arrive safely (separable aankomen!)', nl: '"toch" + scheidbaar aankomen' } },
          ],
          note: {
            en: '"toch" adds the meaning "still / anyway / despite that" and makes your Dutch sound remarkably natural.',
            nl: '"toch" benadrukt dat het ondanks de regen gewoon lukt.',
          },
        },
        {
          para: 3,
          text: 'In het donker zijn werkende lampen verplicht, omdat automobilisten je anders niet goed zien.',
          trans: {
            en: 'In the dark working lights are mandatory, because drivers otherwise cannot see you well.',
            nl: 'Fietsverlichting is verplicht in het donker voor je veiligheid.',
          },
          chunks: [
            { src: 'In het donker', meaning: { en: 'In the dark', nl: 'tijd/omstandigheid' } },
            { src: 'zijn werkende lampen verplicht', meaning: { en: 'working lights are mandatory (V2!)', nl: 'inversie + verplicht' } },
            { src: 'omdat automobilisten je anders niet goed zien', meaning: { en: 'because drivers otherwise don’t see you well', nl: 'omdat-bijzin met werkwoord achteraan' } },
          ],
          note: {
            en: 'In the Netherlands you can actually get a police fine for cycling without front and rear lights after dark—safety first!',
            nl: 'Fietsen zonder licht in het donker kan in Nederland een boete opleveren.',
          },
        },
        {
          para: 3,
          text: 'Bovendien raden ervaren fietsers aan om geen paraplu op de fiets te gebruiken bij harde wind.',
          trans: {
            en: 'Moreover experienced cyclists advise not to use an umbrella on a bike in strong wind.',
            nl: 'Ervaren fietsers raden een paraplu af als het hard waait.',
          },
          chunks: [
            { src: 'raden ervaren fietsers aan', meaning: { en: 'experienced cyclists advise (aanraden!)', nl: 'scheidbaar werkwoord aanraden' } },
            { src: 'om geen paraplu ... te gebruiken', meaning: { en: 'not to use an umbrella (om ... te + geen)', nl: 'om ... te + ontkenning met geen' } },
          ],
          note: {
            en: 'Negating an indefinite noun uses "geen" ("geen paraplu"), not "niet een paraplu".',
            nl: '"niet + een" wordt altijd "geen": geen paraplu.',
          },
        },
        {
          para: 3,
          text: 'Een frisse rit met rode wangen is uiteindelijk veel fijner dan lang in de file staan.',
          trans: {
            en: 'A fresh ride with rosy cheeks is ultimately much nicer than sitting in a traffic jam for a long time.',
            nl: 'Fris op de fiets is uiteindelijk fijner dan in de file staan.',
          },
          chunks: [
            { src: 'met rode wangen', meaning: { en: 'with rosy cheeks', nl: 'de wang → wangen' } },
            { src: 'veel fijner dan', meaning: { en: 'much nicer than (comparative + dan!)', nl: 'vergrotende trap krijgt altijd "dan"' } },
            { src: 'in de file staan', meaning: { en: 'to sit/be stuck in traffic ("staan"!)', nl: 'Nederlanders "staan" in de file' } },
          ],
          note: {
            en: 'In Dutch you "stand" in a traffic jam ("in de file staan"), and comparatives always use "dan" ("fijner dan"), never "als".',
            nl: 'Na een vergrotende trap (fijner) gebruik je altijd "dan".',
          },
        },
      ],
      cloze: {
        parts: [
          'In Nederland ',
          ' mensen vaak dat je niet van suiker bent gemaakt. Er zijn in dit kleine land zelfs meer fietsen ',
          ' inwoners.\n\nVoordat ik de deur ',
          ', kijk ik even op de regenradar. Als ',
          ' een korte bui aankomt, wacht ik ',
          ' tien minuten binnen met thee. Maar als het blijft regenen, trek ik gewoon een regenbroek ',
          '.\n\nMet een goede regenjas en sterke fietslampen kom je ',
          ' veilig en droog thuis ',
          '.',
        ],
        blanks: [
          { answer: 'zeggen', options: ['zeg', 'zegt', 'zeggen', 'gezegd'], explain: { en: 'Plural subject "mensen" + V2 inversion → zeggen.', nl: 'Meervoud "mensen" krijgt "zeggen".' } },
          { answer: 'dan', options: ['als', 'dan', 'dat', 'van'], explain: { en: 'Comparisons with "meer" always take "dan" (more ... than).', nl: 'Na "meer" gebruik je altijd "dan".' } },
          { answer: 'uitga', options: ['ga uit', 'uitga', 'uitgaan', 'ging uit'], explain: { en: 'Inside a "Voordat" subclause, separable "uitgaan" rejoins at the end: uitga.', nl: 'In een bijzin blijft "uitgaan" aan elkaar achteraan: uitga.' } },
          { answer: 'er', options: ['het', 'er', 'daar', 'ze'], explain: { en: 'Indefinite subject "een korte bui" pairs with existential "er".', nl: 'Onbepaald onderwerp ("een bui") vraagt om "er".' } },
          { answer: 'liever', options: ['graag', 'liever', 'beter', 'meer'], explain: { en: '"wacht ik liever" means "I’d rather wait".', nl: 'Voorkeur druk je uit met "liever".' } },
          { answer: 'aan', options: ['aan', 'op', 'uit', 'mee'], explain: { en: 'Separable verb "aantrekken" (put on clothing) splits into "trek ... aan".', nl: '"aantrekken" splitst in "trek ... aan".' } },
          { answer: 'toch', options: ['toch', 'nooit', 'niet', 'want'], explain: { en: '"toch" means "still / anyway / despite the rain".', nl: '"toch" benadrukt dat het ondanks de regen lukt.' } },
          { answer: 'aan', options: ['op', 'uit', 'aan', 'af'], explain: { en: 'Separable verb "aankomen" (arrive) splits into "kom ... aan".', nl: '"aankomen" splitst in "kom ... aan".' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'What is the main message of this article?', nl: 'Wat is de belangrijkste boodschap van deze tekst?' },
          options: [
            { en: 'Never cycle in the Netherlands during autumn', nl: 'Fiets nooit in de herfst in Nederland' },
            { en: 'With smart timing and the right gear, cycling in Dutch rain is easy and enjoyable', nl: 'Met slimme planning en goede spullen is fietsen in de regen prima te doen' },
            { en: 'Driving a car is always faster than cycling', nl: 'Autorijden is altijd sneller dan fietsen' },
            { en: 'Rain radar apps are usually wrong', nl: 'Regenradar-apps kloppen meestal niet' },
          ],
          answer: 1,
          evidence: 'Met een goede regenjas en sterke fietslampen kom je toch veilig en droog thuis aan.',
          explain: { en: 'Across all three paragraphs, the author shows how locals handle rain practically and cheerfully.', nl: 'Het hele artikel laat zien hoe je slim en veilig door de regen fietst.' },
        },
        {
          prompt: { en: 'What does "je bent niet van suiker" mean in Dutch culture?', nl: 'Wat bedoelen Nederlanders met "je bent niet van suiker"?' },
          options: [
            { en: 'You should eat less candy', nl: 'Je moet minder snoep eten' },
            { en: 'A little rain will not melt you', nl: 'Je smelt niet van een beetje regen' },
            { en: 'Cycling is too sweet', nl: 'Fietsen is te zoet' },
            { en: 'Stay inside whenever it rains', nl: 'Blijf altijd binnen bij regen' },
          ],
          answer: 1,
          evidence: 'In Nederland zeggen mensen vaak dat je niet van suiker bent gemaakt.',
          explain: { en: 'It humorously means you won’t dissolve in a bit of rain!', nl: 'Het is een grapje dat je best tegen een beetje regen kunt.' },
        },
        {
          prompt: { en: 'What does the speaker do if rain is forecast for the entire afternoon?', nl: 'Wat doet de spreker als het de hele middag blijft regenen?' },
          options: [
            { en: 'Waits ten minutes with tea until it stops', nl: 'Tien minuten binnen wachten met thee' },
            { en: 'Pulls on waterproof rain trousers and cycles anyway', nl: 'Een waterdichte regenbroek aantrekken en toch fietsen' },
            { en: 'Takes a taxi home', nl: 'Een taxi nemen' },
            { en: 'Uses a big umbrella on the bike', nl: 'Een grote paraplu meenemen op de fiets' },
          ],
          answer: 1,
          evidence: 'Maar als het de hele middag blijft regenen, trek ik gewoon een waterdichte regenbroek aan.',
          explain: { en: 'Waiting 10 minutes is for short showers; for all-afternoon rain they put on waterproof rain trousers.', nl: 'Bij aanhoudende regen trekt de schrijver een waterdichte regenbroek aan.' },
        },
        {
          prompt: { en: 'Why are working bike lights mandatory in the dark?', nl: 'Waarom zijn werkende fietslampen verplicht in het donker?' },
          options: [
            { en: 'Because otherwise drivers cannot see you well', nl: 'Omdat automobilisten je anders niet goed zien' },
            { en: 'To keep your hands warm', nl: 'Om je handen warm te houden' },
            { en: 'To scare away rain clouds', nl: 'Om wolken weg te jagen' },
            { en: 'Only for children cycling to school', nl: 'Alleen voor scholieren' },
          ],
          answer: 0,
          evidence: 'In het donker zijn werkende lampen verplicht, omdat automobilisten je anders niet goed zien.',
          explain: { en: 'Paragraph 3 explicitly links mandatory lights to visibility for drivers.', nl: 'In alinea 3 staat dat automobilisten je anders niet goed zien.' },
        },
        {
          prompt: { en: 'What does "de kaart" mean in Paragraph 2 ("Op de kaart zie je precies...")?', nl: 'Wat betekent "de kaart" in alinea 2?' },
          options: [
            { en: 'A binder or folder', nl: 'Een ordner of map' },
            { en: 'The weather map on the rain radar', nl: 'De weerkaart op de regenradar' },
            { en: 'A restaurant menu', nl: 'Een menukaart' },
            { en: 'A train ticket', nl: 'Een treinkaartje' },
          ],
          answer: 1,
          evidence: 'Op de kaart zie je precies hoe laat de donkere wolken over de stad trekken.',
          explain: { en: 'Here "de kaart" refers to the map on the rain radar app (contrast with false friend "de map" = folder).', nl: 'Hier bedoelt de schrijver de weerkaart waarop de wolken te zien zijn.' },
        },
        {
          prompt: { en: 'True or False: Experienced cyclists recommend holding an umbrella when riding in strong wind.', nl: 'Waar of Niet waar: Ervaren fietsers raden aan om bij harde wind een paraplu op de fiets te gebruiken.' },
          options: [
            { en: 'True', nl: 'Waar' },
            { en: 'False — they advise NOT to use an umbrella in strong wind', nl: 'Niet waar — ze raden juist aan geen paraplu te gebruiken' },
          ],
          answer: 1,
          evidence: 'Bovendien raden ervaren fietsers aan om geen paraplu op de fiets te gebruiken bij harde wind.',
          explain: { en: 'False: Paragraph 3 advises NOT using an umbrella in strong wind ("geen paraplu").', nl: 'Niet waar: ze raden juist aan om GEEN paraplu te gebruiken.' },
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
        en: 'Step into a beloved Dutch workplace ritual: ending the workweek with colleagues, drinks, and piping-hot bitterballen.',
        nl: 'Maak kennis met de Nederlandse VrijMiBo: de werkweek gezellig afsluiten met collega’s, drankjes en warme bitterballen.',
      },
      sentences: [
        // Paragraph 1
        {
          para: 1,
          text: 'Op vrijdag rond half vijf sluiten veel Nederlandse teams hun laptops af voor de borrel.',
          trans: {
            en: 'On Friday around 4:30 many Dutch teams shut down their laptops for casual drinks.',
            nl: 'Rond half vijf sluiten veel teams hun laptops af voor de borrel.',
          },
          chunks: [
            { src: 'rond half vijf', meaning: { en: 'around 4:30! (half vijf = half TO five)', nl: 'half vijf = 16:30 uur' } },
            { src: 'sluiten ... af', meaning: { en: 'shut down / wrap up (separable afsluiten)', nl: 'scheidbaar werkwoord afsluiten' } },
          ],
          note: {
            en: 'Watch Dutch clock time! "half vijf" means 4:30 (halfway TO five), NOT 5:30!',
            nl: 'Let op de Nederlandse tijd: "half vijf" is 4:30 (een half uur vóór vijf), niet 5:30!',
          },
        },
        {
          para: 1,
          text: 'Deze traditie heet de vrijdagmiddagborrel, maar iedereen kort het woord af tot VrijMiBo.',
          trans: {
            en: 'This tradition is called the Friday afternoon drinks, but everyone shortens the word to VrijMiBo.',
            nl: 'De vrijdagmiddagborrel wordt bijna altijd afgekort tot VrijMiBo.',
          },
          chunks: [
            { src: 'Deze traditie heet', meaning: { en: 'This tradition is called (de traditie → deze)', nl: 'aanwijzend voornaamwoord "deze"' } },
            { src: 'kort het woord af tot', meaning: { en: 'shortens the word to (afkorten!)', nl: 'scheidbaar werkwoord afkorten' } },
          ],
          note: {
            en: 'Dutch loves playful syllable abbreviations like "VrijMiBo" (Vrijdag-Middag-Borrel) and "BuZa" (Buitenlandse Zaken).',
            nl: 'In het Nederlands worden lange woorden vaak speels afgekort, zoals VrijMiBo.',
          },
        },
        {
          para: 1,
          text: 'Soms blijven collega’s gewoon op kantoor met muziek en een volle koelkast.',
          trans: {
            en: 'Sometimes colleagues simply stay at the office with music and a full fridge.',
            nl: 'Soms blijft het team op kantoor met muziek en drankjes.',
          },
          chunks: [
            { src: 'Soms blijven collega’s', meaning: { en: 'Sometimes colleagues stay (V2!)', nl: 'inversie na "Soms"' } },
            { src: 'op kantoor', meaning: { en: 'at the office (fixed preposition "op"!)', nl: 'vaste combinatie: op kantoor' } },
            { src: 'een volle koelkast', meaning: { en: 'a full refrigerator', nl: 'de koelkast → volle' } },
          ],
          note: {
            en: 'Notice the fixed preposition: Dutch says "op kantoor" (at the office), "op school", and "op het werk".',
            nl: 'In het Nederlands zeg je altijd "op kantoor" en "op het werk".',
          },
        },
        {
          para: 1,
          text: 'Op andere weken spreken we af in een gezellig bruin café in de buurt.',
          trans: {
            en: 'In other weeks we meet up in a cozy traditional Dutch pub in the neighborhood.',
            nl: 'Andere weken spreken ze af in een bruin café in de buurt.',
          },
          chunks: [
            { src: 'spreken we af', meaning: { en: 'we arrange to meet (afspreken!)', nl: 'scheidbaar werkwoord afspreken' } },
            { src: 'een gezellig bruin café', meaning: { en: 'a cozy traditional wood-paneled Dutch pub', nl: 'klassiek Nederlands eetcafé/kroeg' } },
          ],
          note: {
            en: 'A "bruin café" (literally "brown café") is a classic Dutch neighborhood pub named after its warm dark-wood interior.',
            nl: 'Een "bruin café" is een traditioneel, sfeervol Nederlands café met veel donker hout.',
          },
        },
        // Paragraph 2
        {
          para: 2,
          text: 'We zijn vorige week met de hele afdeling naar een café op de hoek gegaan.',
          trans: {
            en: 'Last week we went with the whole department to a café on the corner.',
            nl: 'Vorige week ging de hele afdeling naar het café op de hoek.',
          },
          chunks: [
            { src: 'We zijn ... gegaan', meaning: { en: 'We went (Perfectum with zijn!)', nl: 'perfectum van gaan met "zijn"' } },
            { src: 'met de hele afdeling', meaning: { en: 'with the whole department', nl: 'de afdeling → hele' } },
          ],
          note: {
            en: '"gaan" forms its Perfectum with "zijn" ("we zijn ... gegaan"), with the participle sitting at the very end.',
            nl: '"gaan" krijgt in het perfectum "zijn" en "gegaan" staat helemaal achteraan.',
          },
        },
        {
          para: 2,
          text: 'Iedereen bestelde een drankje, van een koud biertje tot een fris glas alcoholvrije limonade.',
          trans: {
            en: 'Everyone ordered a drink, from a cold beer to a refreshing glass of alcohol-free lemonade.',
            nl: 'Iedereen bestelde iets te drinken, met of zonder alcohol.',
          },
          chunks: [
            { src: 'Iedereen bestelde', meaning: { en: 'Everyone ordered (singular + Imperfectum)', nl: 'iedereen is altijd enkelvoud' } },
            { src: 'een fris glas alcoholvrije limonade', meaning: { en: 'a refreshing glass of alcohol-free lemonade (het glas → fris!)', nl: 'een + fris + het-woord zonder -e' } },
          ],
          note: {
            en: '"Iedereen" (everyone) is always SINGULAR in Dutch ("iedereen bestelde" / "iedereen is").',
            nl: '"Iedereen" krijgt altijd een enkelvoudig werkwoord.',
          },
        },
        {
          para: 2,
          text: 'Daarna deelden we twee grote schalen warme bitterballen met scherpe mosterd.',
          trans: {
            en: 'Afterward we shared two large platters of warm bitterballen with sharp mustard.',
            nl: 'Daarna deelden ze twee schalen bitterballen met mosterd.',
          },
          chunks: [
            { src: 'Daarna deelden we', meaning: { en: 'Afterward we shared (V2 + Imperfectum)', nl: 'inversie + verleden tijd delen' } },
            { src: 'warme bitterballen met scherpe mosterd', meaning: { en: 'warm crispy ragout croquettes with tangy mustard', nl: 'typische Nederlandse borrelhapjes' } },
          ],
          note: {
            en: 'Bitterballen are the undisputed king of Dutch borrel snacks—crunchy breadcrumbs outside, hot savory ragout inside.',
            nl: 'Bitterballen met mosterd horen bij bijna elke Nederlandse borrel.',
          },
        },
        {
          para: 2,
          text: 'Een nieuwe collega nam meteen een grote hap, maar hij verbrandde bijna zijn tong omdat ze gloeiend heet waren!',
          trans: {
            en: 'A new colleague immediately took a big bite, but he almost burned his tongue because they were piping hot!',
            nl: 'Een nieuwe collega hapte te snel en verbrandde bijna zijn tong.',
          },
          chunks: [
            { src: 'nam meteen een grote hap', meaning: { en: 'immediately took a big bite (nemen → nam)', nl: 'sterk werkwoord: nemen → nam' } },
            { src: 'verbrandde bijna zijn tong', meaning: { en: 'almost burned his tongue', nl: 'verbranden → verbrandde (dubbele d!)' } },
            { src: 'omdat ze gloeiend heet waren', meaning: { en: 'because they were scorching hot', nl: 'omdat-bijzin met "waren" achteraan' } },
          ],
          note: {
            en: 'Classic rookie mistake in the Netherlands: always bite a tiny hole in a bitterbal and let steam escape first! Also note double-d spelling in "verbrandde".',
            nl: 'Gouden tip bij bitterballen: eerst even laten afkoelen! En let op dubbel-d bij verbrandde (stam verbrand + de).',
          },
        },
        // Paragraph 3
        {
          para: 3,
          text: 'Tijdens de borrel praten we bewust weinig over deadlines of lastige e-mails.',
          trans: {
            en: 'During the borrel we deliberately talk little about deadlines or tricky emails.',
            nl: 'Tijdens de borrel gaat het bewust weinig over werk en deadlines.',
          },
          chunks: [
            { src: 'praten we bewust weinig over', meaning: { en: 'we deliberately talk little about (praten over)', nl: 'vaste combinatie: praten over' } },
            { src: 'lastige e-mails', meaning: { en: 'tricky / annoying emails', nl: 'lastig = moeilijk of vervelend' } },
          ],
          note: {
            en: '"weinig" (little/few) contrasts with "veel" (much/many); "bewust" means consciously/deliberately.',
            nl: '"bewust weinig" = met opzet bijna niet.',
          },
        },
        {
          para: 3,
          text: 'In plaats daarvan vertellen mensen over hun weekendplannen, favoriete films of sportwedstrijden.',
          trans: {
            en: 'Instead people talk about their weekend plans, favorite movies, or sports matches.',
            nl: 'In plaats daarvan praten mensen over het weekend, films en sport.',
          },
          chunks: [
            { src: 'In plaats daarvan', meaning: { en: 'Instead of that / Instead (V2 follows!)', nl: 'signaalwoord van tegenstelling' } },
            { src: 'vertellen mensen over', meaning: { en: 'people tell about (V2 inversion!)', nl: 'inversie na "In plaats daarvan"' } },
          ],
          note: {
            en: '"In plaats daarvan" (Instead of that) is a great A2/B1 transition phrase—remember V2 inversion right after it!',
            nl: 'Na "In plaats daarvan" volgt altijd inversie: vertellen mensen.',
          },
        },
        {
          para: 3,
          text: 'Niemand is verplicht om te blijven, dus wie vroeg naar huis wil, neemt gewoon vrolijk afscheid.',
          trans: {
            en: 'Nobody is obligated to stay, so whoever wants to go home early simply says goodbye cheerfully.',
            nl: 'Blijven is niet verplicht; wie vroeg weg wil, neemt gewoon afscheid.',
          },
          chunks: [
            { src: 'Niemand is verplicht om te blijven', meaning: { en: 'Nobody is required to stay (om ... te)', nl: 'verplicht zijn om ... te' } },
            { src: 'neemt gewoon vrolijk afscheid', meaning: { en: 'simply says goodbye cheerfully (afscheid nemen)', nl: 'vaste uitdrukking: afscheid nemen' } },
          ],
          note: {
            en: 'Dutch says "afscheid nemen" (literally "take farewell") for saying goodbye when leaving a gathering.',
            nl: '"afscheid nemen" is de normale uitdrukking voor dag zeggen bij vertrek.',
          },
        },
        {
          para: 3,
          text: 'Zulke momenten maken het makkelijk om collega’s op een informele manier beter te leren kennen.',
          trans: {
            en: 'Such moments make it easy to get to know colleagues better in an informal way.',
            nl: 'Zo leer je collega’s op een ontspannen manier beter kennen.',
          },
          chunks: [
            { src: 'om collega’s ... beter te leren kennen', meaning: { en: 'to get to know colleagues better (om ... te)', nl: 'om ... te + twee infinitieven' } },
            { src: 'op een informele manier', meaning: { en: 'in an informal way (op een ... manier)', nl: 'vaste combinatie met "op"' } },
          ],
          note: {
            en: 'English says "IN a way", whereas Dutch ALWAYS says "OP een manier" ("op een informele manier")!',
            nl: 'In het Nederlands zeg je altijd "op een ... manier" (niet "in").',
          },
        },
      ],
      cloze: {
        parts: [
          'Op vrijdag rond ',
          ' vijf sluiten veel Nederlandse teams hun laptops ',
          ' voor de VrijMiBo. Soms blijven collega’s gewoon ',
          ' kantoor met muziek.\n\nVorige week ',
          ' we met de hele afdeling naar een café op de hoek gegaan. Iedereen ',
          ' een drankje en we deelden twee schalen warme bitterballen met mosterd.\n\nNiemand is verplicht ',
          ' te blijven. Zulke momenten maken het makkelijk om collega’s ',
          ' een informele manier beter te leren ',
          '.',
        ],
        blanks: [
          { answer: 'half', options: ['half', 'kwart', 'uur', 'bijna'], explain: { en: '4:30 in Dutch is "half vijf".', nl: '16:30 uur heet "half vijf".' } },
          { answer: 'af', options: ['op', 'af', 'mee', 'in'], explain: { en: '"afsluiten" (shut down / wrap up) splits into "sluiten ... af".', nl: '"afsluiten" splitst in "sluiten ... af".' } },
          { answer: 'op', options: ['op', 'in', 'aan', 'bij'], explain: { en: 'Fixed preposition for "at the office" is "op kantoor".', nl: 'Vaste combinatie: op kantoor.' } },
          { answer: 'zijn', options: ['hebben', 'zijn', 'waren', 'worden'], explain: { en: '"gaan" takes auxiliary "zijn" in the Perfectum.', nl: '"gaan" gebruikt "zijn" in het perfectum.' } },
          { answer: 'bestelde', options: ['bestelde', 'bestelden', 'bestelt', 'besteld'], explain: { en: '"Iedereen" is singular → Imperfectum "bestelde".', nl: '"Iedereen" is enkelvoud → bestelde.' } },
          { answer: 'om', options: ['voor', 'om', 'dat', 'van'], explain: { en: '"verplicht" + infinitive takes "om ... te".', nl: 'Na "verplicht" gebruik je "om ... te".' } },
          { answer: 'op', options: ['in', 'op', 'met', 'door'], explain: { en: 'Dutch always uses "op een ... manier" (not "in").', nl: 'Het is altijd "op een manier".' } },
          { answer: 'kennen', options: ['weten', 'kennen', 'leren', 'zien'], explain: { en: '"leren kennen" means "to get to know" a person.', nl: 'Mensen leer je "kennen" (niet weten).' } },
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
          evidence: 'Op vrijdag rond half vijf sluiten veel Nederlandse teams hun laptops af',
          explain: { en: 'In Dutch, "half vijf" means half an hour before five: 4:30!', nl: 'Half vijf is altijd 4:30 (een half uur vóór vijf).' },
        },
        {
          prompt: { en: 'What happened to the new colleague at the café last week?', nl: 'Wat gebeurde er vorige week met een nieuwe collega?' },
          options: [
            { en: 'He spilled lemonade on his laptop', nl: 'Hij morste limonade op zijn laptop' },
            { en: 'He almost burned his tongue because the bitterballen were piping hot', nl: 'Hij verbrandde bijna zijn tong omdat de bitterballen gloeiend heet waren' },
            { en: 'He got lost looking for the pub', nl: 'Hij verdwaalde op weg naar het café' },
            { en: 'He forgot to bring mustard', nl: 'Hij vergat mosterd mee te nemen' },
          ],
          answer: 1,
          evidence: 'Een nieuwe collega nam meteen een grote hap, maar hij verbrandde bijna zijn tong omdat ze gloeiend heet waren!',
          explain: { en: 'Paragraph 2 recounts the classic bitterbal hazard—biting too fast when they are piping hot.', nl: 'In alinea 2 nam hij meteen een grote hap van een gloeiend hete bitterbal.' },
        },
        {
          prompt: { en: 'What do colleagues usually talk about during the VrijMiBo?', nl: 'Waar praten collega’s meestal over tijdens de VrijMiBo?' },
          options: [
            { en: 'Urgent deadlines and tricky emails', nl: 'Deadlines en lastige e-mails' },
            { en: 'Weekend plans, favorite movies, and sports', nl: 'Weekendplannen, favoriete films en sportwedstrijden' },
            { en: 'Next quarter’s budget', nl: 'Het budget voor volgend kwartaal' },
            { en: 'Only office rules', nl: 'Alleen kantoorregels' },
          ],
          answer: 1,
          evidence: 'In plaats daarvan vertellen mensen over hun weekendplannen, favoriete films of sportwedstrijden.',
          explain: { en: 'Paragraph 3 notes they deliberately avoid work talk and chat about weekend plans, films, and sports.', nl: 'In alinea 3 gaat het over weekendplannen, films en sport.' },
        },
        {
          prompt: { en: 'What is a "bruin café" mentioned in Paragraph 1?', nl: 'Wat is een "bruin café" uit alinea 1?' },
          options: [
            { en: 'A café that only sells coffee', nl: 'Een café dat alleen koffie verkoopt' },
            { en: 'A cozy traditional neighborhood pub', nl: 'Een gezellig traditioneel buurtcafé' },
            { en: 'An office cafeteria', nl: 'Een bedrijfskantine' },
            { en: 'A bakery on the corner', nl: 'Een bakkerij op de hoek' },
          ],
          answer: 1,
          evidence: 'Op andere weken spreken we af in een gezellig bruin café in de buurt.',
          explain: { en: 'A "bruin café" is a warm, traditional wood-paneled Dutch pub.', nl: 'Een bruin café is een klassiek, sfeervol buurtcafé.' },
        },
        {
          prompt: { en: 'What is the writer’s attitude toward the VrijMiBo tradition?', nl: 'Hoe staat de schrijver tegenover de VrijMiBo?' },
          options: [
            { en: 'Appreciative — it is relaxed, optional, and builds team connection', nl: 'Positief — het is ontspannen, vrijblijvend en goed voor het teamcontact' },
            { en: 'Critical — it wastes too much time', nl: 'Kritisch — het kost te veel tijd' },
            { en: 'Annoyed because alcohol is required', nl: 'Geïrriteerd omdat alcohol verplicht is' },
            { en: 'Indifferent — they never attend', nl: 'Onverschillig — hij gaat nooit mee' },
          ],
          answer: 0,
          evidence: 'Zulke momenten maken het makkelijk om collega’s op een informele manier beter te leren kennen.',
          explain: { en: 'The article highlights how inclusive, optional, and helpful for bonding the tradition is.', nl: 'De schrijver benadrukt hoe fijn en laagdrempelig deze traditie is.' },
        },
        {
          prompt: { en: 'True or False: All employees are required to stay for the VrijMiBo and drink beer.', nl: 'Waar of Niet waar: Alle werknemers zijn verplicht om te blijven en bier te drinken.' },
          options: [
            { en: 'True', nl: 'Waar' },
            { en: 'False — staying is optional and alcohol-free drinks are normal too', nl: 'Niet waar — blijven is niet verplicht en alcoholvrij is ook normaal' },
          ],
          answer: 1,
          evidence: 'Niemand is verplicht om te blijven, dus wie vroeg naar huis wil, neemt gewoon vrolijk afscheid.',
          explain: { en: 'False: Nobody is required to stay, and Paragraph 2 mentions alcohol-free lemonade as well.', nl: 'Niet waar: niemand is verplicht te blijven en er wordt ook alcoholvrije limonade besteld.' },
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
        en: 'Explore Dutch part-time norms, remote-work benefits, and why hybrid schedules require clear boundaries.',
        nl: 'Ontdek Nederlandse deeltijdcultuur, voordelen van thuiswerken en waarom hybride werken duidelijke grenzen vraagt.',
      },
      sentences: [
        // Paragraph 1
        {
          para: 1,
          text: 'Steeds meer mensen in Nederland werken deeltijd of combineren kantoor met twee dagen thuiswerken.',
          trans: {
            en: 'More and more people in the Netherlands work part-time or combine the office with two days of working from home.',
            nl: 'Veel Nederlanders werken in deeltijd of combineren kantoor met thuiswerken.',
          },
          chunks: [
            { src: 'Steeds meer mensen', meaning: { en: 'More and more people ("steeds" + comparative)', nl: 'toename aangeven met "steeds"' } },
            { src: 'werken deeltijd', meaning: { en: 'work part-time (very common in NL!)', nl: 'parttime werken' } },
          ],
          note: {
            en: '"steeds + comparative" translates English "more and more / better and better": steeds meer, steeds beter, steeds sneller.',
            nl: '"steeds + vergrotende trap" betekent een gestage groei (steeds meer/beter).',
          },
        },
        {
          para: 1,
          text: 'Binnen Europa staat Nederland zelfs bovenaan als het gaat om parttime werk en flexibele werktijden.',
          trans: {
            en: 'Within Europe the Netherlands even ranks at the top when it comes to part-time work and flexible working hours.',
            nl: 'Nederland loopt in Europa voorop met deeltijdwerk en flexibele tijden.',
          },
          chunks: [
            { src: 'staat Nederland zelfs bovenaan', meaning: { en: 'the Netherlands even ranks at the top (V2!)', nl: 'bovenaan staan = nummer één zijn' } },
            { src: 'als het gaat om', meaning: { en: 'when it comes to (top B1 connector!)', nl: 'vaste uitdrukking: wat betreft' } },
          ],
          note: {
            en: '"als het gaat om ..." ("when it comes to ...") is an indispensable B1/B2 phrase for essays and discussions.',
            nl: '"als het gaat om" is een sterke B1-uitdrukking om een onderwerp te introduceren.',
          },
        },
        {
          para: 1,
          text: 'Een vierdaagse werkweek is hier heel normaal en wordt zelden als minder ambitieus gezien.',
          trans: {
            en: 'A four-day workweek is completely normal here and is rarely seen as less ambitious.',
            nl: 'Vier dagen werken is hier heel gewoon en niet minder ambitieus.',
          },
          chunks: [
            { src: 'Een vierdaagse werkweek', meaning: { en: 'A four-day workweek', nl: 'vier dagen per week werken' } },
            { src: 'wordt zelden ... gezien', meaning: { en: 'is rarely seen as (passive: worden + gezien)', nl: 'passief met "worden" + "als"' } },
          ],
          note: {
            en: 'Many Dutch professionals work 32 or 36 hours (often taking Wednesday or Friday as a family/personal day).',
            nl: 'Veel Nederlanders werken 32 of 36 uur om werk en privé in balans te houden.',
          },
        },
        {
          para: 1,
          text: 'Werkgevers merken immers dat uitgeruste medewerkers vaak productiever en creatiever zijn.',
          trans: {
            en: 'After all, employers notice that well-rested employees are often more productive and creative.',
            nl: 'Werkgevers zien immers dat uitgeruste werknemers beter presteren.',
          },
          chunks: [
            { src: 'merken immers dat', meaning: { en: 'notice after all that ("immers" = after all)', nl: '"immers" geeft een bekende verklaring' } },
            { src: 'uitgeruste medewerkers', meaning: { en: 'well-rested employees', nl: 'uitrusten → uitgerust' } },
          ],
          note: {
            en: '"immers" ("after all / as is well known") sits inside the middle of the main clause and adds polished B1/B2 argumentation.',
            nl: '"immers" gebruik je voor een uitleg die de lezer eigenlijk al herkent.',
          },
        },
        // Paragraph 2
        {
          para: 2,
          text: 'Omdat je geen reistijd hebt, houd je op een thuiswerkdag veel meer energie over voor sport of familie.',
          trans: {
            en: 'Because you have no commute time, you keep much more energy left over on a remote day for sports or family.',
            nl: 'Zonder reistijd blijft er op thuiswerkdagen meer energie over.',
          },
          chunks: [
            { src: 'Omdat je geen reistijd hebt,', meaning: { en: 'Because you have no commute (verb "hebt" at end!)', nl: 'bijzin met "omdat" + geen' } },
            { src: 'houd je ... over', meaning: { en: 'you have left over (inversion + separable overhouden)', nl: 'inversie + scheidbaar overhouden' } },
          ],
          note: {
            en: 'Notice TWO B1 moves at once: "omdat ... hebt" (verb at end) followed immediately by inversion "houd je" (dropping -t before "je"!).',
            nl: 'Omdat-bijzin voorop gevolgd door inversie zonder -t bij "je": houd je ... over.',
          },
        },
        {
          para: 2,
          text: 'Bovendien kun je thuis zonder afleiding werken aan complexe taken die veel concentratie vragen.',
          trans: {
            en: 'Moreover you can work at home without distraction on complex tasks that require a lot of concentration.',
            nl: 'Thuis kun je bovendien rustig werken aan ingewikkelde taken.',
          },
          chunks: [
            { src: 'zonder afleiding werken aan', meaning: { en: 'work without distraction on (werken aan)', nl: 'vaste combinatie: werken aan' } },
            { src: 'die veel concentratie vragen', meaning: { en: 'that require much concentration (relative "die")', nl: 'betrekkelijke bijzin bij meervoud "taken"' } },
          ],
          note: {
            en: 'Relative pronoun "die" is used for ALL plural nouns ("taken die..."), even if the singular noun is a het-word!',
            nl: 'In het meervoud gebruik je altijd "die" als betrekkelijk voornaamwoord.',
          },
        },
        {
          para: 2,
          text: 'Toch schuilt er ook een valkuil in thuiswerken: de grens tussen werk en vrije tijd vervaagt snel.',
          trans: {
            en: 'Yet there is also a pitfall hidden in working from home: the boundary between work and free time blurs quickly.',
            nl: 'Er is wel een valkuil: werk en privé lopen thuis sneller door elkaar.',
          },
          chunks: [
            { src: 'Toch schuilt er ook een valkuil in', meaning: { en: 'Yet a pitfall also lurks in (schuilen in)', nl: 'valkuil = verborgen risico' } },
            { src: 'de grens ... vervaagt snel', meaning: { en: 'the boundary blurs quickly', nl: 'vervagen = minder duidelijk worden' } },
          ],
          note: {
            en: '"Toch" at the start of a sentence means "Yet / Still / However" and triggers V2 inversion ("Toch schuilt er...").',
            nl: '"Toch" vooraan de zin leidt een contrast in en zorgt voor inversie.',
          },
        },
        {
          para: 2,
          text: 'Wie zijn laptop ’s avonds niet dichtklapt, controleert al snel nog even berichten op de bank.',
          trans: {
            en: 'Whoever does not close their laptop in the evening quickly checks messages for a moment on the sofa.',
            nl: 'Als je je laptop niet dichtdoet, check je ’s avonds snel nog werkberichten.',
          },
          chunks: [
            { src: 'Wie zijn laptop ... niet dichtklapt,', meaning: { en: 'Whoever does not shut their laptop (dichtklappen!)', nl: 'algemene "wie"-bijzin + dichtklappen' } },
            { src: 'controleert al snel nog even', meaning: { en: 'quickly checks for a moment', nl: 'al snel = voordat je het weet' } },
          ],
          note: {
            en: '"’s avonds" is short for old genitive "des avonds" (in the evening); similarly "’s morgens" (in the morning) and "’s nachts" (at night).',
            nl: '"’s avonds" betekent in de avond — de s met apostrof is een oude naamvalsvorm.',
          },
        },
        // Paragraph 3
        {
          para: 3,
          text: 'Hoewel geconcentreerd werken thuis erg prettig is, missen sommige collega’s het spontane praatje bij de koffieautomaat.',
          trans: {
            en: 'Although focused work at home is very pleasant, some colleagues miss the spontaneous chat by the coffee machine.',
            nl: 'Thuiswerken is fijn, maar het praatje bij de koffieautomaat wordt soms gemist.',
          },
          chunks: [
            { src: 'Hoewel ... erg prettig is,', meaning: { en: 'Although ... is very pleasant (verb at end!)', nl: 'hoewel-bijzin met "is" achteraan' } },
            { src: 'het spontane praatje', meaning: { en: 'the spontaneous little chat (diminutive → het)', nl: 'verkleinwoord van "praat"' } },
          ],
          note: {
            en: '"Hoewel" (although) always kicks its verb ("is") to the end and triggers inversion ("missen sommige collega’s") in the main clause.',
            nl: 'Na een hoewel-bijzin volgt direct het werkwoord van de hoofdzin: missen collega’s.',
          },
        },
        {
          para: 3,
          text: 'Vooral voor nieuwe werknemers is het via een beeldscherm lastiger om de bedrijfscultuur echt aan te voelen.',
          trans: {
            en: 'Especially for new employees it is harder via a screen to truly get a feel for the company culture.',
            nl: 'Vooral nieuwe collega’s leren de sfeer lastiger kennen via een scherm.',
          },
          chunks: [
            { src: 'via een beeldscherm', meaning: { en: 'via a screen / monitor', nl: 'beeldscherm = computerscherm' } },
            { src: 'om de bedrijfscultuur ... aan te voelen', meaning: { en: 'to sense/feel out the company culture (aanvoelen!)', nl: 'scheidbaar aanvoelen → aan te voelen' } },
          ],
          note: {
            en: 'With separable verbs in an "om ... te" clause, "te" slips RIGHT BETWEEN the prefix and stem: "aan te voelen"!',
            nl: 'Bij scheidbare werkwoorden staat "te" tussen het voorvoegsel en het werkwoord: aan te voelen.',
          },
        },
        {
          para: 3,
          text: 'Daarom kiezen veel bedrijven uiteindelijk voor een hybride rooster met twee vaste teamdagen op kantoor.',
          trans: {
            en: 'Therefore many companies eventually choose a hybrid schedule with two fixed team days at the office.',
            nl: 'Veel bedrijven kiezen uiteindelijk voor hybride werken met vaste kantoordagen.',
          },
          chunks: [
            { src: 'Daarom kiezen veel bedrijven', meaning: { en: 'Therefore many companies choose (V2!)', nl: 'inversie na "Daarom"' } },
            { src: 'uiteindelijk', meaning: { en: 'eventually / in the end (NOT eventueel!)', nl: 'ten slotte / uiteindelijk' } },
            { src: 'twee vaste teamdagen', meaning: { en: 'two fixed team days', nl: 'vast = afgesproken / regelmatig' } },
          ],
          note: {
            en: 'Watch the classic false friend: "uiteindelijk" = eventually/in the end, whereas "eventueel" = possibly/optionally!',
            nl: 'Let op: "uiteindelijk" is Engels "eventually", terwijl "eventueel" betekent "misschien/mogelijk".',
          },
        },
        {
          para: 3,
          text: 'Zo ontstaat er een gezonde balans die rust, vertrouwen en persoonlijke samenwerking verbindt.',
          trans: {
            en: 'In this way a healthy balance arises that connects calm, trust, and personal collaboration.',
            nl: 'Zo ontstaat een gezonde balans tussen rust, vertrouwen en samenwerking.',
          },
          chunks: [
            { src: 'Zo ontstaat er een gezonde balans', meaning: { en: 'Thus a healthy balance emerges (V2 + ontstaan)', nl: 'ontstaan = tot stand komen' } },
            { src: 'die ... verbindt', meaning: { en: 'that connects (relative "die" for de-word "balans")', nl: 'betrekkelijke bijzin bij de-woord "balans"' } },
          ],
          note: {
            en: 'Relative pronoun matches the noun’s article: "de balans" (de-word) takes "die", while singular het-words like "het rooster" take "dat"!',
            nl: 'Het betrekkelijk voornaamwoord volgt het lidwoord: "de balans" krijgt "die" (het-woorden krijgen "dat").',
          },
        },
      ],
      cloze: {
        parts: [
          '',
          ' meer mensen in Nederland combineren kantoor met thuiswerken. Binnen Europa staat Nederland bovenaan ',
          ' het gaat om flexibele werktijden.\n\n',
          ' je geen reistijd hebt, houd je op een thuiswerkdag veel meer energie ',
          '. Toch schuilt ',
          ' ook een valkuil: de grens tussen werk en vrije tijd vervaagt snel.\n\n',
          ' geconcentreerd werken thuis prettig is, missen collega’s soms het spontane praatje. Daarom kiezen bedrijven ',
          ' voor een hybride rooster met twee vaste teamdagen op ',
          '.',
        ],
        blanks: [
          { answer: 'Steeds', options: ['Steeds', 'Altijd', 'Nooit', 'Reeds'], explain: { en: '"Steeds meer" means "more and more".', nl: '"Steeds meer" = meer en meer.' } },
          { answer: 'als', options: ['als', 'dan', 'dat', 'want'], explain: { en: 'Fixed B1 expression: "als het gaat om" (when it comes to).', nl: 'Vaste uitdrukking: als het gaat om.' } },
          { answer: 'Omdat', options: ['Want', 'Omdat', 'Maar', 'Dus'], explain: { en: 'The verb "hebt" is at the end, so it must be subordinating "Omdat".', nl: 'Het werkwoord staat achteraan (hebt), dus gebruik "Omdat".' } },
          { answer: 'over', options: ['op', 'over', 'uit', 'af'], explain: { en: 'Separable verb "overhouden" (to have left over) splits into "houd ... over".', nl: '"overhouden" splitst in "houd ... over".' } },
          { answer: 'er', options: ['het', 'er', 'daar', 'dat'], explain: { en: 'Indefinite subject "een valkuil" pairs with existential "er".', nl: 'Bij onbepaald onderwerp "een valkuil" hoort "er".' } },
          { answer: 'Hoewel', options: ['Hoewel', 'Want', 'Daarom', 'Dus'], explain: { en: 'Contrastive subclause with verb "is" at the end requires "Hoewel" (Although).', nl: 'Tegenstelling in een bijzin met werkwoord achteraan → "Hoewel".' } },
          { answer: 'uiteindelijk', options: ['eventueel', 'uiteindelijk', 'actueel', 'brutaal'], explain: { en: '"uiteindelijk" means "eventually / in the end" (unlike false friend "eventueel" = possibly).', nl: '"uiteindelijk" = ten slotte / uiteindelijk.' } },
          { answer: 'kantoor', options: ['kantoor', 'school', 'straat', 'strand'], explain: { en: 'Fixed phrase for team days at the workplace: "op kantoor".', nl: 'Teamdagen vinden plaats "op kantoor".' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'What is the main theme of this article?', nl: 'Wat is de hoofdgedachte van dit artikel?' },
          options: [
            { en: 'Why offices in the Netherlands are permanently closing', nl: 'Waarom kantoren in Nederland definitief sluiten' },
            { en: 'The pros, pitfalls, and balanced hybrid approach to working from home in the Netherlands', nl: 'De voordelen, valkuilen en hybride balans van thuiswerken in Nederland' },
            { en: 'How to buy a better home laptop', nl: 'Hoe je een betere laptop voor thuis koopt' },
            { en: 'Why part-time work hurts productivity', nl: 'Waarom deeltijdwerk slecht is voor de productiviteit' },
          ],
          answer: 1,
          evidence: 'Daarom kiezen veel bedrijven uiteindelijk voor een hybride rooster met twee vaste teamdagen op kantoor.',
          explain: { en: 'The article weighs Dutch part-time norms, remote benefits, blurring boundaries, and hybrid solutions.', nl: 'Het artikel weegt voordelen, risico’s en de hybride oplossing tegen elkaar af.' },
        },
        {
          prompt: { en: 'Why do Dutch employers often support a four-day workweek?', nl: 'Waarom staan Nederlandse werkgevers vaak positief tegenover een vierdaagse werkweek?' },
          options: [
            { en: 'Because well-rested employees are often more productive and creative', nl: 'Omdat uitgeruste medewerkers vaak productiever en creatiever zijn' },
            { en: 'Because offices have no heating on Fridays', nl: 'Omdat de verwarming op vrijdag uitstaat' },
            { en: 'Because European law forbids five-day weeks', nl: 'Omdat vijf dagen werken verboden is' },
            { en: 'Because commuting is illegal on Wednesdays', nl: 'Omdat reizen op woensdag verboden is' },
          ],
          answer: 0,
          evidence: 'Werkgevers merken immers dat uitgeruste medewerkers vaak productiever en creatiever zijn.',
          explain: { en: 'Paragraph 1 notes that employers see higher productivity and creativity from well-rested staff.', nl: 'In alinea 1 merken werkgevers dat uitgeruste mensen productiever en creatiever zijn.' },
        },
        {
          prompt: { en: 'What pitfall of working from home is highlighted in Paragraph 2?', nl: 'Welke valkuil van thuiswerken noemt alinea 2?' },
          options: [
            { en: 'Commuting takes much longer', nl: 'De reistijd wordt langer' },
            { en: 'The boundary between work and free time blurs quickly', nl: 'De grens tussen werk en vrije tijd vervaagt snel' },
            { en: 'Coffee is more expensive at home', nl: 'Koffie is thuis duurder' },
            { en: 'Colleagues talk too loudly at home', nl: 'Collega’s praten thuis te hard' },
          ],
          answer: 1,
          evidence: 'Toch schuilt er ook een valkuil in thuiswerken: de grens tussen werk en vrije tijd vervaagt snel.',
          explain: { en: 'Paragraph 2 warns that not closing your laptop leads to checking work messages on the couch in the evening.', nl: 'Alinea 2 waarschuwt dat werk en vrije tijd snel door elkaar lopen.' },
        },
        {
          prompt: { en: 'What does "uiteindelijk" mean in Paragraph 3?', nl: 'Wat betekent "uiteindelijk" in alinea 3?' },
          options: [
            { en: 'Possibly / optionally', nl: 'Misschien / eventueel' },
            { en: 'Eventually / in the end', nl: 'Ten slotte / uiteindelijk' },
            { en: 'Suddenly', nl: 'Plotseling' },
            { en: 'Rarely', nl: 'Zelden' },
          ],
          answer: 1,
          evidence: 'Daarom kiezen veel bedrijven uiteindelijk voor een hybride rooster',
          explain: { en: '"uiteindelijk" = eventually/in the end (unlike false friend "eventueel" = possibly).', nl: '"uiteindelijk" betekent ten slotte / in the end.' },
        },
        {
          prompt: { en: 'How would you describe the author’s tone in this article?', nl: 'Hoe is de toon van de schrijver in dit artikel?' },
          options: [
            { en: 'Balanced and nuanced, presenting both advantages and challenges', nl: 'Evenwichtig en genuanceerd, met zowel voordelen als nadelen' },
            { en: 'Strongly opposed to remote work', nl: 'Fel tegen thuiswerken' },
            { en: 'Sarcastic about Dutch companies', nl: 'Sarcastisch over Nederlandse bedrijven' },
            { en: 'Strictly focused on salaries', nl: 'Alleen gericht op salarissen' },
          ],
          answer: 0,
          evidence: 'Hoewel geconcentreerd werken thuis erg prettig is, missen sommige collega’s het spontane praatje bij de koffieautomaat.',
          explain: { en: 'Using connectors like "Bovendien", "Toch", and "Hoewel", the author gives a balanced view.', nl: 'Door signaalwoorden als "Toch" en "Hoewel" schetst de schrijver een evenwichtig beeld.' },
        },
        {
          prompt: { en: 'True or False: According to Paragraph 3, new employees easily absorb company culture through a screen alone.', nl: 'Waar of Niet waar: Volgens alinea 3 voelen nieuwe werknemers de bedrijfscultuur makkelijk aan via een beeldscherm.' },
          options: [
            { en: 'True', nl: 'Waar' },
            { en: 'False — it is harder for new employees to sense company culture via a screen', nl: 'Niet waar — het is via een beeldscherm juist lastiger' },
          ],
          answer: 1,
          evidence: 'Vooral voor nieuwe werknemers is het via een beeldscherm lastiger om de bedrijfscultuur echt aan te voelen.',
          explain: { en: 'False: Paragraph 3 explicitly states it is "lastiger" (harder) for new hires via a screen.', nl: 'Niet waar: in alinea 3 staat dat het juist lastiger is via een beeldscherm.' },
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
        en: 'Decode candid Dutch feedback, flat workplace hierarchies, and how to balance honesty with nuance.',
        nl: 'Begrijp open Nederlandse feedback, platte organisaties en de balans tussen eerlijkheid en nuance.',
      },
      sentences: [
        // Paragraph 1
        {
          para: 1,
          text: 'Toen ik net in Nederland begon te werken, schrok ik soms van de directe feedback van mijn collega’s.',
          trans: {
            en: 'When I had just started working in the Netherlands, I was sometimes startled by my colleagues’ direct feedback.',
            nl: 'In het begin schrok de schrijver soms van de directe feedback.',
          },
          chunks: [
            { src: 'Toen ik net ... begon te werken,', meaning: { en: 'When I had just started working (past "toen"!)', nl: '"toen" voor één moment in het verleden' } },
            { src: 'schrok ik soms van', meaning: { en: 'I was sometimes startled by (schrikken van)', nl: 'sterk werkwoord: schrikken → schrok' } },
          ],
          note: {
            en: 'Use "toen" (NOT "wanneer") for a specific past time ("When I started working..."), always paired with Imperfectum!',
            nl: 'Voor het verleden gebruik je altijd "toen" + imperfectum (begon, schrok).',
          },
        },
        {
          para: 1,
          text: 'Als een plan niet duidelijk was, zeiden ze dat meteen zonder eromheen te draaien.',
          trans: {
            en: 'If a plan was not clear, they said so immediately without beating around the bush.',
            nl: 'Ze zeiden direct wat ze vonden, zonder omwegen.',
          },
          chunks: [
            { src: 'zonder eromheen te draaien', meaning: { en: 'without beating around the bush (idiom!)', nl: 'uitdrukking: direct zeggen waar het op staat' } },
            { src: 'zeiden ze dat meteen', meaning: { en: 'they said that right away (zeggen → zeiden)', nl: 'onregelmatig imperfectum van zeggen' } },
          ],
          note: {
            en: '"zonder ... te + infinitive" means "without doing X" ("zonder eromheen te draaien").',
            nl: '"zonder ... te" vertaalt het Engelse "without -ing".',
          },
        },
        {
          para: 1,
          text: 'Tijdens mijn eerste vergadering zei een teamgenoot rustig dat mijn voorstel nog te ingewikkeld was.',
          trans: {
            en: 'During my first meeting a teammate calmly said that my proposal was still too complicated.',
            nl: 'In de eerste vergadering zei een collega rustig dat het voorstel te ingewikkeld was.',
          },
          chunks: [
            { src: 'Tijdens mijn eerste vergadering', meaning: { en: 'During my first meeting', nl: 'de vergadering = overleg' } },
            { src: 'dat mijn voorstel nog te ingewikkeld was', meaning: { en: 'that my proposal was still too complicated', nl: 'dat-bijzin met werkwoord achteraan' } },
          ],
          note: {
            en: 'Notice "ingewikkeld" (complicated)—literally "wrapped up / entangled", a super common B1 adjective!',
            nl: '"ingewikkeld" betekent moeilijk of complex.',
          },
        },
        {
          para: 1,
          text: 'In het land waar ik vandaan kom, verpakken mensen kritiek meestal in zachte complimenten.',
          trans: {
            en: 'In the country where I come from, people usually wrap criticism in soft compliments.',
            nl: 'In het thuisland van de schrijver wordt kritiek meestal voorzichtig verpakt.',
          },
          chunks: [
            { src: 'waar ik vandaan kom', meaning: { en: 'where I come from (vandaan komen)', nl: 'vaste combinatie: ergens vandaan komen' } },
            { src: 'verpakken mensen kritiek', meaning: { en: 'people wrap/package criticism (V2!)', nl: 'figuurlijk: kritiek zacht brengen' } },
          ],
          note: {
            en: 'To say where someone is from, Dutch uses "waar ... vandaan komen": "Waar kom je vandaan?" = "Where are you from?"',
            nl: 'Herkomst vraag en geef je aan met "vandaan komen".',
          },
        },
        // Paragraph 2
        {
          para: 2,
          text: 'Al snel merkte ik dat deze openheid niet brutaal bedoeld was, maar juist heel efficiënt werkte.',
          trans: {
            en: 'Soon I noticed that this openness was not meant to be rude, but actually worked very efficiently.',
            nl: 'Al snel bleek dat deze openheid niet onbeleefd was, maar juist efficiënt werkte.',
          },
          chunks: [
            { src: 'niet brutaal bedoeld was', meaning: { en: 'was not meant to be cheeky/rude', nl: 'false friend: brutaal = onbeleefd' } },
            { src: 'maar juist heel efficiënt', meaning: { en: 'but on the contrary very efficient', nl: '"juist" benadrukt het tegenovergestelde' } },
          ],
          note: {
            en: '"juist" after a negation means "on the contrary / in fact"—and watch false friend "brutaal" (rude/cheeky, NOT brutal!).',
            nl: '"juist" na een ontkenning geeft extra nadruk op het tegenovergestelde.',
          },
        },
        {
          para: 2,
          text: 'In veel Nederlandse organisaties is de hiërarchie opvallend plat en mag iedereen meedenken.',
          trans: {
            en: 'In many Dutch organizations the hierarchy is remarkably flat and everyone is allowed to think along.',
            nl: 'Nederlandse bedrijven zijn vaak plat georganiseerd en iedereen mag meedenken.',
          },
          chunks: [
            { src: 'is de hiërarchie opvallend plat', meaning: { en: 'the hierarchy is strikingly flat (V2!)', nl: 'platte organisatie = weinig afstand tot de baas' } },
            { src: 'mag iedereen meedenken', meaning: { en: 'everyone may contribute ideas (meedenken!)', nl: 'meedenken = actief ideeën delen' } },
          ],
          note: {
            en: 'Notice the trema (diaeresis) on "hiërarchie": in Dutch, ¨ marks the start of a new syllable (hi-ër-ar-chie), never a German umlaut!',
            nl: 'Het trema in "hiërarchie" geeft aan waar de nieuwe lettergreep begint (hi-er-ar-chie).',
          },
        },
        {
          para: 2,
          text: 'Zelfs een stagiair kan een kritische vraag stellen aan de directeur zonder dat iemand raar opkijkt.',
          trans: {
            en: 'Even an intern can ask a critical question to the director without anyone looking up strangely.',
            nl: 'Zelfs een stagiair mag de directeur kritisch bevragen.',
          },
          chunks: [
            { src: 'Zelfs een stagiair', meaning: { en: 'Even an intern (de stagiair)', nl: 'iemand die stage loopt' } },
            { src: 'een kritische vraag stellen', meaning: { en: 'ask a critical question (een vraag stellen!)', nl: 'vaste combinatie: een vraag stellen' } },
            { src: 'zonder dat iemand raar opkijkt', meaning: { en: 'without anyone looking surprised', nl: 'zonder dat + bijzin' } },
          ],
          note: {
            en: 'In Dutch you don’t "ask a question" with "vragen"—you "pose" it: "een vraag stellen"!',
            nl: 'De vaste combinatie is altijd "een vraag stellen" (niet een vraag vragen).',
          },
        },
        {
          para: 2,
          text: 'Eerlijkheid wordt hier namelijk gezien als een teken van betrokkenheid en respect voor elkaars tijd.',
          trans: {
            en: 'After all, honesty is seen here as a sign of engagement and respect for each other’s time.',
            nl: 'Eerlijkheid geldt als teken van betrokkenheid en respect voor elkaars tijd.',
          },
          chunks: [
            { src: 'wordt hier namelijk gezien als', meaning: { en: 'is namely seen here as (passive + namelijk)', nl: 'passief met "worden" + "namelijk"' } },
            { src: 'respect voor elkaars tijd', meaning: { en: 'respect for each other’s time (elkaars!)', nl: 'bezittelijke vorm van elkaar' } },
          ],
          note: {
            en: '"namelijk" ("namely / because you see") explains the previous sentence smoothly, just like "immers".',
            nl: '"namelijk" geeft een verklaring binnen de hoofdzin.',
          },
        },
        // Paragraph 3
        {
          para: 3,
          text: 'Je weet altijd precies waar je aan toe bent, en problemen worden sneller opgelost.',
          trans: {
            en: 'You always know exactly where you stand, and problems get solved faster.',
            nl: 'Je weet precies waar je aan toe bent en problemen worden sneller opgelost.',
          },
          chunks: [
            { src: 'waar je aan toe bent', meaning: { en: 'where you stand (top Dutch idiom!)', nl: 'weten wat je kunt verwachten' } },
            { src: 'worden sneller opgelost', meaning: { en: 'get solved faster (passive voice!)', nl: 'passief met "worden" + oplossen' } },
          ],
          note: {
            en: '"weten waar je aan toe bent" literally means "know what you are up to" = "know where you stand".',
            nl: 'Vaste uitdrukking: precies weten wat je kunt verwachten.',
          },
        },
        {
          para: 3,
          text: 'Natuurlijk blijft het belangrijk om onderscheid te maken tussen duidelijk zijn en bot overkomen.',
          trans: {
            en: 'Of course it remains important to distinguish between being clear and coming across as blunt.',
            nl: 'Het blijft wel belangrijk om het verschil tussen duidelijk en bot te bewaken.',
          },
          chunks: [
            { src: 'onderscheid te maken tussen', meaning: { en: 'to make a distinction between', nl: 'onderscheid maken = verschil zien' } },
            { src: 'bot overkomen', meaning: { en: 'to come across as blunt/abrupt (overkomen)', nl: 'bot = onvriendelijk direct' } },
          ],
          note: {
            en: '"overkomen" means "to come across / make an impression": "vriendelijk overkomen" vs "bot overkomen".',
            nl: '"overkomen" gaat over de indruk die je op anderen maakt.',
          },
        },
        {
          para: 3,
          text: 'Goede feedback richt zich altijd op de inhoud van het werk en nooit op de persoon zelf.',
          trans: {
            en: 'Good feedback always focuses on the content of the work and never on the person themselves.',
            nl: 'Goede feedback gaat over de inhoud en niet over de persoon.',
          },
          chunks: [
            { src: 'richt zich altijd op', meaning: { en: 'always focuses on (zich richten op)', nl: 'wederkerend werkwoord + vast voorzetsel "op"' } },
            { src: 'de inhoud van het werk', meaning: { en: 'the content/substance of the work', nl: 'de inhoud = waar het over gaat' } },
          ],
          note: {
            en: 'Dutch speakers even have a motto for this: "hard op de inhoud, zacht op de relatie" (tough on content, gentle on the relationship).',
            nl: 'Een bekend Nederlands principe: scherp op de inhoud, vriendelijk op de relatie.',
          },
        },
        {
          para: 3,
          text: 'Inmiddels waardeer ik deze cultuur enorm, al voeg ik zelf nog graag een glimlach en een nuance toe.',
          trans: {
            en: 'By now I appreciate this culture enormously, although I myself still gladly add a smile and a touch of nuance.',
            nl: 'Inmiddels waardeert de schrijver deze cultuur enorm, met een eigen glimlach en nuance.',
          },
          chunks: [
            { src: 'Inmiddels waardeer ik', meaning: { en: 'By now / Meanwhile I appreciate (V2!)', nl: 'inversie na "Inmiddels"' } },
            { src: 'al voeg ik ... toe', meaning: { en: 'even though I add ("al" + inversion + toevoegen!)', nl: '"al" als voegwoord van tegenstelling + toevoegen' } },
          ],
          note: {
            en: 'Advanced gem: "al" at the start of a clause followed by V2 inversion ("al voeg ik ... toe") means "even though / although"!',
            nl: '"al + werkwoord + onderwerp" is een fraaie manier om "hoewel" uit te drukken.',
          },
        },
      ],
      cloze: {
        parts: [
          '',
          ' ik net in Nederland begon te werken, ',
          ' ik soms van directe feedback. Collega’s zeiden hun mening meteen ',
          ' eromheen te draaien.\n\nAl snel merkte ik dat deze openheid niet ',
          ' bedoeld was, maar ',
          ' heel efficiënt werkte. Zelfs een stagiair kan de directeur een kritische vraag ',
          '.\n\nJe weet altijd precies waar je aan toe bent, en problemen ',
          ' sneller opgelost. Goede feedback richt zich altijd ',
          ' de inhoud van het werk.',
        ],
        blanks: [
          { answer: 'Toen', options: ['Toen', 'Wanneer', 'Als', 'Want'], explain: { en: 'Single past timeframe ("When I started...") uses "Toen".', nl: 'Voor één moment in het verleden gebruik je "Toen".' } },
          { answer: 'schrok', options: ['schrik', 'schrok', 'geschrokken', 'schrikte'], explain: { en: 'Strong Imperfectum of schrikken (ik) is "schrok".', nl: 'Sterk werkwoord: schrikken → ik schrok.' } },
          { answer: 'zonder', options: ['met', 'zonder', 'voor', 'om'], explain: { en: '"zonder ... te" translates "without -ing".', nl: '"zonder ... te" betekent "without -ing".' } },
          { answer: 'brutaal', options: ['brutaal', 'slim', 'eventueel', 'actueel'], explain: { en: '"brutaal" means cheeky/rude (false friend for English brutal!).', nl: '"brutaal" betekent onbeleefd/vrijpostig.' } },
          { answer: 'juist', options: ['juist', 'nooit', 'helaas', 'misschien'], explain: { en: '"niet X, maar juist Y" means "not X, but on the contrary Y".', nl: '"juist" versterkt het tegenovergestelde na een ontkenning.' } },
          { answer: 'stellen', options: ['stellen', 'vragen', 'maken', 'doen'], explain: { en: 'Fixed collocation: "een vraag stellen" (to ask a question).', nl: 'Vaste combinatie: een vraag stellen.' } },
          { answer: 'worden', options: ['hebben', 'worden', 'zijn', 'zullen'], explain: { en: 'Present plural passive process uses "worden": worden opgelost.', nl: 'Tegenwoordige passief meervoud gebruikt "worden".' } },
          { answer: 'op', options: ['op', 'in', 'met', 'aan'], explain: { en: 'Fixed reflexive verb + preposition: "zich richten op" (to focus on).', nl: 'Vaste combinatie: zich richten op.' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'What is the central point of this article?', nl: 'Wat is de kernboodschap van deze tekst?' },
          options: [
            { en: 'Dutch directness can surprise newcomers, but it stems from egalitarian efficiency rather than rudeness', nl: 'Nederlandse directheid kan verrassen, maar komt voort uit openheid en efficiëntie, niet uit onbeleefdheid' },
            { en: 'Interns should never speak in meetings', nl: 'Stagiairs mogen nooit praten in vergaderingen' },
            { en: 'Compliments are forbidden in Dutch offices', nl: 'Complimenten zijn verboden op Nederlandse kantoren' },
            { en: 'Direct feedback always damages teamwork', nl: 'Directe feedback maakt samenwerking kapot' },
          ],
          answer: 0,
          evidence: 'Al snel merkte ik dat deze openheid niet brutaal bedoeld was, maar juist heel efficiënt werkte.',
          explain: { en: 'The writer traces their shift from initial surprise to understanding and appreciating Dutch directness.', nl: 'De schrijver beschrijft hoe schrik veranderde in waardering voor Nederlandse openheid.' },
        },
        {
          prompt: { en: 'What happened during the writer’s very first meeting?', nl: 'Wat gebeurde er tijdens de eerste vergadering van de schrijver?' },
          options: [
            { en: 'The director canceled the project', nl: 'De directeur stopte het project' },
            { en: 'A teammate calmly said the writer’s proposal was still too complicated', nl: 'Een teamgenoot zei rustig dat het voorstel nog te ingewikkeld was' },
            { en: 'Everyone praised the proposal without changes', nl: 'Iedereen prees het voorstel zonder opmerkingen' },
            { en: 'The writer forgot their presentation', nl: 'De schrijver vergat de presentatie' },
          ],
          answer: 1,
          evidence: 'Tijdens mijn eerste vergadering zei een teamgenoot rustig dat mijn voorstel nog te ingewikkeld was.',
          explain: { en: 'Paragraph 1 gives this concrete example of direct feedback.', nl: 'Alinea 1 geeft dit concrete voorbeeld uit de eerste vergadering.' },
        },
        {
          prompt: { en: 'Why can an intern ask a critical question to the director in many Dutch workplaces?', nl: 'Waarom kan een stagiair in Nederland een kritische vraag stellen aan de directeur?' },
          options: [
            { en: 'Because hierarchies are flat and everyone is encouraged to think along', nl: 'Omdat de hiërarchie plat is en iedereen mag meedenken' },
            { en: 'Because directors do not attend meetings', nl: 'Omdat directeuren niet bij vergaderingen zijn' },
            { en: 'Because interns manage the company', nl: 'Omdat stagiairs het bedrijf leiden' },
            { en: 'Because it is a prank tradition', nl: 'Omdat het een grap is' },
          ],
          answer: 0,
          evidence: 'In veel Nederlandse organisaties is de hiërarchie opvallend plat en mag iedereen meedenken.',
          explain: { en: 'Paragraph 2 connects flat hierarchy with open participation at every level.', nl: 'Alinea 2 koppelt de platte hiërarchie aan open meedenken door iedereen.' },
        },
        {
          prompt: { en: 'What does false friend "brutaal" mean in Paragraph 2?', nl: 'Wat betekent "brutaal" in alinea 2?' },
          options: [
            { en: 'Violent or physically brutal', nl: 'Gewelddadig' },
            { en: 'Rude, cheeky, or impolite', nl: 'Onbeleefd of vrijpostig' },
            { en: 'Shy and quiet', nl: 'Verlegen en stil' },
            { en: 'Careful and polite', nl: 'Voorzichtig en beleefd' },
          ],
          answer: 1,
          evidence: 'dat deze openheid niet brutaal bedoeld was, maar juist heel efficiënt werkte.',
          explain: { en: '"brutaal" is a classic Dutch–English false friend meaning rude/cheeky, not violent/brutal.', nl: '"brutaal" betekent onbeleefd/vrijpostig, niet gewelddadig.' },
        },
        {
          prompt: { en: 'How has the writer’s personal attitude changed by the end of the article?', nl: 'Hoe denkt de schrijver aan het einde van het artikel over deze cultuur?' },
          options: [
            { en: 'They still dislike direct feedback', nl: 'Hij vindt directe feedback nog steeds vervelend' },
            { en: 'They now appreciate it greatly while blending in their own smile and nuance', nl: 'Hij waardeert het inmiddels enorm, met behoud van eigen glimlach en nuance' },
            { en: 'They decided to leave the Netherlands', nl: 'Hij wil terug naar zijn thuisland' },
            { en: 'They avoid giving feedback altogether', nl: 'Hij geeft zelf nooit meer feedback' },
          ],
          answer: 1,
          evidence: 'Inmiddels waardeer ik deze cultuur enorm, al voeg ik zelf nog graag een glimlach en een nuance toe.',
          explain: { en: 'The closing sentence expresses strong appreciation paired with personal warmth and nuance.', nl: 'De slotzin toont grote waardering gecombineerd met eigen nuance.' },
        },
        {
          prompt: { en: 'True or False: According to Paragraph 3, good direct feedback focuses on the person’s character rather than the work.', nl: 'Waar of Niet waar: Volgens alinea 3 richt goede feedback zich op de persoon in plaats van op de inhoud.' },
          options: [
            { en: 'True', nl: 'Waar' },
            { en: 'False — good feedback focuses on the content of the work, never on the person', nl: 'Niet waar — goede feedback richt zich altijd op de inhoud en nooit op de persoon' },
          ],
          answer: 1,
          evidence: 'Goede feedback richt zich altijd op de inhoud van het werk en nooit op de persoon zelf.',
          explain: { en: 'False: Paragraph 3 states the exact opposite—always on content, never on the person.', nl: 'Niet waar: goede feedback gaat altijd over de inhoud, nooit over de persoon.' },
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
        en: 'A B2 feature on Dutch flood engineering, polder consensus culture, the Deltawerken, and Room for the River.',
        nl: 'Een B2-artikel over Nederlandse waterbouw, polderen, de Deltawerken en Ruimte voor de Rivier.',
      },
      sentences: [
        // Paragraph 1
        {
          para: 1,
          text: 'Zonder sterke dijken en slimme waterwerken zou ruim een kwart van Nederland onder water staan.',
          trans: {
            en: 'Without strong dikes and smart waterworks, well over a quarter of the Netherlands would be underwater.',
            nl: 'Zonder dijken zou meer dan een kwart van Nederland onder water staan.',
          },
          chunks: [
            { src: 'zou ruim een kwart ... onder water staan', meaning: { en: 'well over a quarter would be underwater (conditional zou!)', nl: 'voorwaardelijke wijs met "zou"' } },
            { src: 'slimme waterwerken', meaning: { en: 'smart water engineering works (slim = smart!)', nl: 'slim = intelligent/doordacht' } },
          ],
          note: {
            en: '"ruim" before a number means "well over / generously more than" ("ruim een kwart" = well over a quarter).',
            nl: '"ruim" voor een hoeveelheid betekent "meer dan".',
          },
        },
        {
          para: 1,
          text: 'Zelfs de drukste regio met grote steden en luchthaven Schiphol ligt enkele meters onder zeeniveau.',
          trans: {
            en: 'Even the busiest region with major cities and Schiphol Airport lies several meters below sea level.',
            nl: 'Ook de drukste regio met Schiphol ligt meters onder zeeniveau.',
          },
          chunks: [
            { src: 'de drukste regio', meaning: { en: 'the busiest region (superlative: druk → drukst)', nl: 'overtreffende trap: drukste' } },
            { src: 'ligt enkele meters onder zeeniveau', meaning: { en: 'lies several meters below sea level ("liggen"!)', nl: 'geografische ligging gebruikt altijd "liggen"' } },
          ],
          note: {
            en: 'Geographic locations in Dutch always use "liggen" (to lie): "Amsterdam ligt in Noord-Holland", "Schiphol ligt onder zeeniveau".',
            nl: 'Voor de ligging van steden en gebieden gebruik je altijd "liggen".',
          },
        },
        {
          para: 1,
          text: 'Juist omdat het land zo laag ligt, vormt waterbeheer al sinds de middeleeuwen een zaak van levensbelang.',
          trans: {
            en: 'Precisely because the country lies so low, water management has been a matter of vital importance since the Middle Ages.',
            nl: 'Omdat het land zo laag ligt, is waterbeheer al eeuwen van levensbelang.',
          },
          chunks: [
            { src: 'Juist omdat het land zo laag ligt,', meaning: { en: 'Precisely because the land lies so low', nl: 'nadrukkelijke oorzaak met "Juist omdat"' } },
            { src: 'een zaak van levensbelang', meaning: { en: 'a matter of vital / life-or-death importance', nl: 'levensbelang = cruciaal om te overleven' } },
          ],
          note: {
            en: '"Juist omdat ..." ("Precisely because ...") is a classic B2 opener that adds emphasis to a causal subclause.',
            nl: '"Juist omdat" benadrukt een belangrijke oorzaak aan het begin van de zin.',
          },
        },
        // Paragraph 2
        {
          para: 2,
          text: 'Al eeuwenlang wordt er in de polders intensief samengewerkt om het land veilig en droog te houden.',
          trans: {
            en: 'For centuries people in the polders have cooperated intensively to keep the land safe and dry.',
            nl: 'Eeuwenlang wordt er in de polders intensief samengewerkt.',
          },
          chunks: [
            { src: 'wordt er ... samengewerkt', meaning: { en: 'impersonal passive: "there is cooperation" (er wordt + participle)', nl: 'onpersoonlijke passief met "er wordt"' } },
            { src: 'om het land veilig ... te houden', meaning: { en: 'in order to keep the land safe', nl: 'doelbepaling met "om ... te"' } },
          ],
          note: {
            en: 'Impersonal passive "wordt er samengewerkt" focuses on the collective action rather than a single actor—a hallmark of B2 Dutch!',
            nl: 'Onpersoonlijke lijdende vorm ("wordt er samengewerkt") legt de nadruk op de gezamenlijke actie.',
          },
        },
        {
          para: 2,
          text: 'Boeren, burgers en lokale bestuurders moesten vroeger immers samen de dijken en molens onderhouden.',
          trans: {
            en: 'After all, farmers, citizens, and local administrators formerly had to maintain the dikes and windmills together.',
            nl: 'Boeren, burgers en bestuurders onderhielden vroeger samen dijken en molens.',
          },
          chunks: [
            { src: 'Boeren, burgers en lokale bestuurders', meaning: { en: 'Farmers, citizens, and local administrators', nl: 'alle groepen in de gemeenschap' } },
            { src: 'moesten vroeger immers samen ... onderhouden', meaning: { en: 'formerly had to maintain together after all', nl: 'imperfectum van moeten + onderhouden' } },
          ],
          note: {
            en: 'The Dutch "waterschappen" (regional water boards) are among the oldest democratic institutions in the world—still elected today!',
            nl: 'De waterschappen zijn de oudste democratische instellingen van Nederland.',
          },
        },
        {
          para: 2,
          text: 'Wanneer één buurman zijn deel verwaarloosde, liep immers het hele dorp gevaar bij een storm.',
          trans: {
            en: 'Whenever one neighbor neglected his share, the entire village after all ran into danger during a storm.',
            nl: 'Als één buurman zijn dijk verwaarloosde, liep het hele dorp gevaar.',
          },
          chunks: [
            { src: 'zijn deel verwaarloosde', meaning: { en: 'neglected his part (verwaarlozen)', nl: 'verwaarlozen = niet goed verzorgen' } },
            { src: 'liep ... het hele dorp gevaar', meaning: { en: 'the whole village was in danger (gevaar lopen!)', nl: 'vaste uitdrukking: gevaar lopen' } },
          ],
          note: {
            en: 'Notice the idiomatic collocation "gevaar lopen" (to run a risk / be in danger), Imperfectum "liep gevaar".',
            nl: 'Vaste uitdrukking: "gevaar lopen" (risico lopen).',
          },
        },
        {
          para: 2,
          text: 'Uit die noodzaak is zelfs het werkwoord "polderen" ontstaan, waarmee overleg en compromis worden bedoeld.',
          trans: {
            en: 'From that necessity even the verb "polderen" arose, by which consultation and compromise are meant.',
            nl: 'Zo is het begrip "polderen" voor overleg en compromis ontstaan.',
          },
          chunks: [
            { src: 'is ... ontstaan', meaning: { en: 'arose / came into being (ontstaan takes zijn & no ge-!)', nl: 'ontstaan krijgt "zijn" en geen "ge-"' } },
            { src: 'waarmee ... worden bedoeld', meaning: { en: 'by which ... are meant (waar + mee + passive!)', nl: 'voornaamwoordelijk bijwoord "waarmee"' } },
          ],
          note: {
            en: 'Just as "met + het" becomes "ermee", relative "met + dat/die" (for things) becomes "waarmee" (by which / with which)!',
            nl: '"met + betrekkelijk voornaamwoord" voor zaken wordt altijd "waarmee".',
          },
        },
        // Paragraph 3
        {
          para: 3,
          text: 'Na de verwoestende watersnoodramp van negentienhonderddrieënvijftig besloot Nederland dat zoiets nooit meer mocht gebeuren.',
          trans: {
            en: 'After the devastating North Sea flood of 1953, the Netherlands decided that something like that must never happen again.',
            nl: 'Na de Watersnoodramp van 1953 besloot Nederland de kust blijvend te beveiligen.',
          },
          chunks: [
            { src: 'de verwoestende watersnoodramp', meaning: { en: 'the devastating flood disaster (1953)', nl: 'historische ramp in Zeeland en Zuid-Holland' } },
            { src: 'besloot Nederland dat ... nooit meer mocht gebeuren', meaning: { en: 'the Netherlands decided that ... must never happen again', nl: 'besluiten → besloot' } },
          ],
          note: {
            en: 'The February 1953 Watersnoodramp reshaped modern Dutch coastal policy and led directly to the Delta Plan.',
            nl: 'De Watersnoodramp van 1953 was het keerpunt voor het moderne Nederlandse kustbeleid.',
          },
        },
        {
          para: 3,
          text: 'Ingenieurs bouwden daarom de wereldberoemde Deltawerken, een netwerk van dammen, sluizen en beweegbare stormvloedkeringen.',
          trans: {
            en: 'Engineers therefore built the world-famous Delta Works, a network of dams, locks, and movable storm surge barriers.',
            nl: 'Daarom werden de wereldberoemde Deltawerken met dammen en stormvloedkeringen gebouwd.',
          },
          chunks: [
            { src: 'de wereldberoemde Deltawerken', meaning: { en: 'the world-famous Delta Works', nl: 'beroemd Nederlands waterbouwproject' } },
            { src: 'beweegbare stormvloedkeringen', meaning: { en: 'movable storm surge barriers', nl: 'keringen die bij storm automatisch sluiten' } },
          ],
          note: {
            en: 'Watch the suffix "-baar" in "beweegbare" (movable, from bewegen): just like English "-able"!',
            nl: 'Het achtervoegsel "-baar" (beweegbaar) geeft aan dat iets kan bewegen.',
          },
        },
        {
          para: 3,
          text: 'Bij normaal weer blijven de schuiven open voor schepen en vissen, maar bij extreem hoogwater sluiten ze automatisch.',
          trans: {
            en: 'In normal weather the gates stay open for ships and fish, but during extreme high water they close automatically.',
            nl: 'Bij normaal weer blijven de schuiven open, maar bij hoogwater sluiten ze vanzelf.',
          },
          chunks: [
            { src: 'blijven de schuiven open', meaning: { en: 'the sluice gates remain open (V2!)', nl: 'schuiven = grote bewegende deuren' } },
            { src: 'bij extreem hoogwater', meaning: { en: 'during extreme high water / surge', nl: 'hoogwater = gevaarlijk hoge waterstand' } },
          ],
          note: {
            en: 'The Oosterscheldekering and Maeslantkering protect the coast while preserving tidal ecosystems and shipping lanes.',
            nl: 'Zo worden zowel de natuur als de scheepvaart beschermd.',
          },
        },
        // Paragraph 4
        {
          para: 4,
          text: 'Door de stijgende zeespiegel worden rivieren tegenwoordig meer ruimte gegeven in plaats van alleen hogere dijken te bouwen.',
          trans: {
            en: 'Because of the rising sea level, rivers are nowadays given more room instead of only building higher dikes.',
            nl: 'Rivieren krijgen nu meer ruimte om hoogwater veilig op te vangen.',
          },
          chunks: [
            { src: 'Door de stijgende zeespiegel', meaning: { en: 'Because of the rising sea level', nl: 'oorzaak met "Door"' } },
            { src: 'in plaats van ... te bouwen', meaning: { en: 'instead of building ("in plaats van ... te")', nl: 'tegenstelling met "in plaats van ... te"' } },
          ],
          note: {
            en: 'The famous Dutch "Ruimte voor de Rivier" (Room for the River) strategy gives water controlled floodplains instead of fighting it with taller walls alone.',
            nl: '"Ruimte voor de Rivier" is een beroemde Nederlandse aanpak voor klimaatadaptatie.',
          },
        },
        {
          para: 4,
          text: 'Langs steden als Nijmegen zijn nevengeulen gegraven die bij hevige regenval overtollig water veilig opvangen.',
          trans: {
            en: 'Along cities like Nijmegen side channels have been dug that safely absorb excess water during heavy rainfall.',
            nl: 'Bij steden als Nijmegen vangen nevengeulen overtollig water op.',
          },
          chunks: [
            { src: 'zijn nevengeulen gegraven', meaning: { en: 'side channels have been dug (perfect passive: zijn + gegraven)', nl: 'voltooid passief met "zijn"' } },
            { src: 'overtollig water veilig opvangen', meaning: { en: 'safely absorb/catch excess water', nl: 'overtollig = te veel' } },
          ],
          note: {
            en: 'Present passive uses "worden" ("worden gegeven"), while completed Perfectum passive uses "zijn" ("zijn gegraven", NOT "zijn geworden")!',
            nl: 'In het voltooid passief gebruik je alleen "zijn" + voltooid deelwoord (zijn gegraven).',
          },
        },
        {
          para: 4,
          text: 'Bovendien delen Nederlandse experts deze kennis wereldwijd met kwetsbare kuststeden die met klimaatverandering kampen.',
          trans: {
            en: 'Moreover Dutch experts share this knowledge worldwide with vulnerable coastal cities struggling with climate change.',
            nl: 'Nederlandse experts delen deze waterkennis wereldwijd met kwetsbare kuststeden.',
          },
          chunks: [
            { src: 'kwetsbare kuststeden', meaning: { en: 'vulnerable coastal cities (kwetsbaar)', nl: 'kwetsbaar = gevoelig voor schade' } },
            { src: 'die met klimaatverandering kampen', meaning: { en: 'that struggle/contend with climate change (kampen met)', nl: 'vaste B2-combinatie: kampen met' } },
          ],
          note: {
            en: '"kampen met" ("to struggle / grapple with") is a hallmark B2/C1 journalistic verb: "kampen met tekorten / klimaatverandering".',
            nl: '"kampen met" is een veelgebruikt B2-werkwoord in krantenartikelen.',
          },
        },
        {
          para: 4,
          text: 'Zo blijft de eeuwenoude strijd tegen het water langzaam veranderen in een slimme samenwerking mét de natuur.',
          trans: {
            en: 'In this way the centuries-old battle against the water keeps slowly transforming into a smart partnership with nature.',
            nl: 'De strijd tegen het water verandert zo steeds meer in samenwerken mét de natuur.',
          },
          chunks: [
            { src: 'blijft ... langzaam veranderen in', meaning: { en: 'continues to slowly transform into', nl: 'blijven + heel werkwoord' } },
            { src: 'samenwerking mét de natuur', meaning: { en: 'cooperation WITH nature (accent marks spoken stress!)', nl: 'klemtoonteken op "mét" voor contrast met "tegen"' } },
          ],
          note: {
            en: 'In Dutch, an acute accent on a normal word ("mét", "één", "zó") indicates vocal emphasis—contrasting "tegen" (against) with "mét" (with)!',
            nl: 'Een accent aigu op "mét" legt extra nadruk in tegenstelling tot "tegen".',
          },
        },
      ],
      cloze: {
        parts: [
          'Zonder sterke dijken ',
          ' ruim een kwart van Nederland onder water staan. Zelfs luchthaven Schiphol ',
          ' enkele meters onder zeeniveau.\n\nAl eeuwenlang ',
          ' er in de polders intensief samengewerkt ',
          ' het land droog te houden. Uit die noodzaak ',
          ' het werkwoord "polderen" ontstaan, ',
          ' overleg en compromis worden bedoeld.\n\nDoor de stijgende zeespiegel worden rivieren meer ruimte gegeven ',
          ' plaats van alleen hogere dijken te bouwen. Langs steden als Nijmegen ',
          ' nevengeulen gegraven om overtollig water op te vangen.',
        ],
        blanks: [
          { answer: 'zou', options: ['zou', 'zouden', 'wordt', 'werd'], explain: { en: 'Singular hypothetical subject ("ruim een kwart") takes "zou".', nl: 'Enkelvoud hypothetisch ("een kwart") gebruikt "zou".' } },
          { answer: 'ligt', options: ['ligt', 'staat', 'zit', 'loopt'], explain: { en: 'Geographic location always uses "liggen": Schiphol ligt.', nl: 'Geografische ligging gebruikt altijd "liggen".' } },
          { answer: 'wordt', options: ['wordt', 'worden', 'is', 'heeft'], explain: { en: 'Impersonal passive with "er" always uses singular "wordt".', nl: 'Onpersoonlijke passief met "er" is altijd enkelvoud: wordt.' } },
          { answer: 'om', options: ['voor', 'om', 'dat', 'van'], explain: { en: 'Purpose ("in order to") requires "om ... te".', nl: 'Doel druk je uit met "om ... te".' } },
          { answer: 'is', options: ['heeft', 'is', 'was', 'wordt'], explain: { en: '"ontstaan" (change/origin) takes auxiliary "zijn": is ontstaan.', nl: '"ontstaan" gebruikt altijd "zijn": is ontstaan.' } },
          { answer: 'waarmee', options: ['met dat', 'waarmee', 'waarvan', 'ermee'], explain: { en: 'Relative "with/by which" for a concept is "waarmee".', nl: 'Betrekkelijk "met + zaak" wordt "waarmee".' } },
          { answer: 'in', options: ['in', 'op', 'aan', 'met'], explain: { en: 'Fixed expression: "in plaats van ... te" (instead of).', nl: 'Vaste uitdrukking: in plaats van ... te.' } },
          { answer: 'zijn', options: ['hebben', 'zijn', 'worden', 'zullen'], explain: { en: 'Completed passive (Perfectum) uses "zijn" + participle: zijn gegraven.', nl: 'Voltooid passief gebruikt "zijn" (niet hebben of geworden).' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'What overarching shift in Dutch water policy does this article describe?', nl: 'Welke grote verschuiving in het Nederlandse waterbeleid beschrijft dit artikel?' },
          options: [
            { en: 'From fighting water solely with walls toward smart cooperation with nature', nl: 'Van alleen vechten met hogere muren naar slimme samenwerking mét de natuur' },
            { en: 'From building dikes to abandoning coastal cities', nl: 'Van dijken bouwen naar het verlaten van kuststeden' },
            { en: 'From modern pumps back to wooden windmills', nl: 'Van moderne gemalen terug naar houten molens' },
            { en: 'From international cooperation to keeping knowledge secret', nl: 'Van kennis delen naar alles geheim houden' },
          ],
          answer: 0,
          evidence: 'Zo blijft de eeuwenoude strijd tegen het water langzaam veranderen in een slimme samenwerking mét de natuur.',
          explain: { en: 'The article moves from historic dikes and 1953 barriers to Room for the River and working with nature.', nl: 'Het artikel schetst de ontwikkeling van dijken en Deltawerken naar samenwerken mét de natuur.' },
        },
        {
          prompt: { en: 'Why did the verb "polderen" emerge from polder life?', nl: 'Hoe is het werkwoord "polderen" ontstaan?' },
          options: [
            { en: 'Because farmers and citizens had to consult and compromise to maintain dikes together', nl: 'Omdat boeren en burgers samen moesten overleggen en compromissen sluiten voor dijkonderhoud' },
            { en: 'Because ships needed faster routes to Amsterdam', nl: 'Omdat schepen snellere routes naar Amsterdam nodig hadden' },
            { en: 'Because it was invented after the 1953 flood', nl: 'Omdat het pas na 1953 is verzonnen' },
            { en: 'Because one person controlled all the windmills alone', nl: 'Omdat één persoon alle molens alleen bestuurde' },
          ],
          answer: 0,
          evidence: 'Uit die noodzaak is zelfs het werkwoord "polderen" ontstaan, waarmee overleg en compromis worden bedoeld.',
          explain: { en: 'Paragraph 2 links shared survival and dike maintenance directly to consultation and compromise.', nl: 'Alinea 2 koppelt gezamenlijk dijkonderhoud direct aan overleg en compromis.' },
        },
        {
          prompt: { en: 'Why do the movable Delta Works storm surge barriers stay open during normal weather?', nl: 'Waarom blijven de beweegbare stormvloedkeringen bij normaal weer open?' },
          options: [
            { en: 'To save electricity', nl: 'Om stroom te besparen' },
            { en: 'For ships and fish to pass through freely', nl: 'Voor schepen en vissen' },
            { en: 'Because they can only close once a year', nl: 'Omdat ze maar één keer per jaar dicht kunnen' },
            { en: 'To let seawater flood the polders', nl: 'Om zeewater de polders in te laten' },
          ],
          answer: 1,
          evidence: 'Bij normaal weer blijven de schuiven open voor schepen en vissen, maar bij extreem hoogwater sluiten ze automatisch.',
          explain: { en: 'Paragraph 3 notes they stay open for ships and fish until extreme high water triggers them to close.', nl: 'In alinea 3 blijven ze open voor schepen en vissen.' },
        },
        {
          prompt: { en: 'What does "slimme" mean in Paragraph 1 ("slimme waterwerken")?', nl: 'Wat betekent "slimme" in alinea 1?' },
          options: [
            { en: 'Narrow or thin', nl: 'Smal of dun' },
            { en: 'Smart, clever, and well-engineered', nl: 'Intelligent en doordacht' },
            { en: 'Temporary', nl: 'Tijdelijk' },
            { en: 'Ancient', nl: 'Oeroud' },
          ],
          answer: 1,
          evidence: 'Zonder sterke dijken en slimme waterwerken zou ruim een kwart van Nederland onder water staan.',
          explain: { en: '"slim" is a classic false friend: it means smart/clever in Dutch, never "slim/thin"!', nl: '"slim" betekent intelligent/doordacht (niet dun!).' },
        },
        {
          prompt: { en: 'What is the purpose of the side channels ("nevengeulen") dug near cities like Nijmegen?', nl: 'Wat is het doel van de nevengeulen bij steden als Nijmegen?' },
          options: [
            { en: 'To safely absorb excess water during heavy rainfall', nl: 'Om bij hevige regenval overtollig water veilig op te vangen' },
            { en: 'To replace train stations', nl: 'Om treinstations te vervangen' },
            { en: 'To build taller walls along the sea', nl: 'Om hogere muren langs de zee te bouwen' },
            { en: 'To drain all rivers completely dry', nl: 'Om alle rivieren helemaal droog te leggen' },
          ],
          answer: 0,
          evidence: 'Langs steden als Nijmegen zijn nevengeulen gegraven die bij hevige regenval overtollig water veilig opvangen.',
          explain: { en: 'Paragraph 4 explains that side channels give rivers room to hold excess water safely.', nl: 'In alinea 4 vangen nevengeulen overtollig regenwater veilig op.' },
        },
        {
          prompt: { en: 'True or False: Dutch water experts keep their flood-management knowledge strictly inside the Netherlands.', nl: 'Waar of Niet waar: Nederlandse waterexperts houden hun kennis strikt binnen Nederland.' },
          options: [
            { en: 'True', nl: 'Waar' },
            { en: 'False — they share it worldwide with vulnerable coastal cities', nl: 'Niet waar — ze delen deze kennis wereldwijd met kwetsbare kuststeden' },
          ],
          answer: 1,
          evidence: 'Bovendien delen Nederlandse experts deze kennis wereldwijd met kwetsbare kuststeden die met klimaatverandering kampen.',
          explain: { en: 'False: Paragraph 4 highlights worldwide knowledge sharing with coastal cities facing climate change.', nl: 'Niet waar: Nederlandse experts delen deze kennis juist wereldwijd.' },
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
        en: 'Examine B2 debate structure (enerzijds...anderzijds, bovendien, desondanks, kortom) in sustainable Dutch urban design.',
        nl: 'Oefen B2-betoogstructuur (enerzijds...anderzijds, bovendien, desondanks, kortom) in een artikel over duurzame steden.',
      },
      sentences: [
        // Paragraph 1
        {
          para: 1,
          text: 'Steeds meer Nederlandse binnensteden kiezen ervoor om autoverkeer terug te dringen en ruimte te maken voor groen.',
          trans: {
            en: 'More and more Dutch city centers choose to push back car traffic and make room for greenery.',
            nl: 'Steeds meer binnensteden dringen autoverkeer terug voor meer groen.',
          },
          chunks: [
            { src: 'kiezen ervoor om ... terug te dringen', meaning: { en: 'choose to push back (kiezen VOOR → ervoor!)', nl: 'kiezen voor + om ... te → ervoor' } },
            { src: 'ruimte te maken voor groen', meaning: { en: 'to make room for greenery', nl: 'groen = parken en bomen' } },
          ],
          note: {
            en: 'B2 powerhouse pattern: "kiezen VOOR" + infinitive clause requires anticipatory "ervoor" ("kiezen ervoor om...").',
            nl: 'Werkwoorden met vast voorzetsel (kiezen voor) krijgen vaak "ervoor" vóór "om ... te".',
          },
        },
        {
          para: 1,
          text: 'In grote steden als Amsterdam en Utrecht geldt op steeds meer straten een maximumsnelheid van dertig kilometer per uur.',
          trans: {
            en: 'In major cities like Amsterdam and Utrecht a speed limit of thirty kilometers per hour applies on more and more streets.',
            nl: 'In steden als Amsterdam en Utrecht geldt steeds vaker een limiet van 30 km/u.',
          },
          chunks: [
            { src: 'geldt ... een maximumsnelheid', meaning: { en: 'a speed limit applies (gelden!)', nl: 'gelden = van kracht zijn' } },
            { src: 'van dertig kilometer per uur', meaning: { en: 'of 30 kilometers per hour', nl: 'kilometer blijft enkelvoud na een getal!' } },
          ],
          note: {
            en: 'Measurements like "kilometer", "meter", "euro", and "uur" stay SINGULAR after a number ("dertig kilometer", "tien euro")!',
            nl: 'Maateenheden blijven na een telwoord enkelvoud: dertig kilometer, vijf uur.',
          },
        },
        {
          para: 1,
          text: 'Oude parkeerplekken maken zo langzaam plaats voor brede fietspaden, gezellige terrassen en schaduwrijke bomen.',
          trans: {
            en: 'Old parking spots thus slowly give way to wide bike lanes, cozy patios, and shady trees.',
            nl: 'Parkeerplekken maken plaats voor brede fietspaden, terrassen en bomen.',
          },
          chunks: [
            { src: 'maken ... plaats voor', meaning: { en: 'make way / give way to (plaatsmaken voor)', nl: 'vaste uitdrukking: plaatsmaken voor' } },
            { src: 'schaduwrijke bomen', meaning: { en: 'shady / shade-rich trees', nl: 'schaduw + rijk = veel schaduw biedend' } },
          ],
          note: {
            en: 'Dutch compound adjectives with "-rijk" ("rich in") are vivid and concise: "schaduwrijk" (shady), "kleurrijk" (colorful), "succesvol".',
            nl: 'Met "-rijk" maak je beeldende bijvoeglijke naamwoorden: schaduwrijk, kleurrijk.',
          },
        },
        // Paragraph 2
        {
          para: 2,
          text: 'Enerzijds vrezen sommige ondernemers dat minder parkeerplaatsen klanten zullen afschrikken.',
          trans: {
            en: 'On the one hand some business owners fear that fewer parking spaces will deter customers.',
            nl: 'Enerzijds vrezen ondernemers minder klanten door minder parkeerplaatsen.',
          },
          chunks: [
            { src: 'Enerzijds vrezen sommige ondernemers', meaning: { en: 'On the one hand some entrepreneurs fear (V2!)', nl: 'inversie na "Enerzijds"' } },
            { src: 'dat ... zullen afschrikken', meaning: { en: 'that ... will deter (two verbs at end of dat-clause)', nl: 'werkwoordcluster achteraan in bijzin' } },
          ],
          note: {
            en: '"Enerzijds ... anderzijds" is the gold-standard B2 pair for presenting balanced arguments in essays and debates.',
            nl: '"Enerzijds ... anderzijds" geeft structuur aan voor- en tegenargumenten.',
          },
        },
        {
          para: 2,
          text: 'Vooral winkeliers die zware goederen verkopen, wijzen erop dat bezorgbusjes de straat nog wel moeten kunnen bereiken.',
          trans: {
            en: 'Especially shopkeepers who sell heavy goods point out that delivery vans still need to be able to reach the street.',
            nl: 'Winkeliers met zware spullen wijzen op de bereikbaarheid voor bezorgbusjes.',
          },
          chunks: [
            { src: 'wijzen erop dat', meaning: { en: 'point out that (wijzen OP → erop!)', nl: 'voorlopig voorwerp "erop" bij wijzen op' } },
            { src: 'nog wel moeten kunnen bereiken', meaning: { en: 'still must be able to reach (3-verb cluster!)', nl: 'werkwoordcluster van drie werkwoorden achteraan' } },
          ],
          note: {
            en: 'Classic B2 verb cluster: "moeten kunnen bereiken" (auxiliary + modal + main infinitive stacked neatly at the end of a subclause)!',
            nl: 'In een bijzin staan meerdere werkwoorden achteraan in een nette volgorde: moeten kunnen bereiken.',
          },
        },
        {
          para: 2,
          text: 'Daarnaast vragen oudere bewoners zich af of het centrum zonder auto wel goed bereikbaar blijft.',
          trans: {
            en: 'In addition, older residents wonder whether the city center will still remain easily accessible without a car.',
            nl: 'Oudere bewoners vragen zich af of het centrum wel bereikbaar blijft.',
          },
          chunks: [
            { src: 'vragen oudere bewoners zich af', meaning: { en: 'older residents wonder (zich afvragen!)', nl: 'scheidbaar wederkerend werkwoord: zich afvragen' } },
            { src: 'of het centrum ... bereikbaar blijft', meaning: { en: 'whether the center remains accessible ("of" = whether)', nl: 'indirecte vraag met "of"' } },
          ],
          note: {
            en: '"zich afvragen" (to wonder) always introduces an indirect yes/no question with "of" (whether) + verb at the end.',
            nl: 'Na "zich afvragen" gebruik je "of" voor een ja/nee-vraag in de bijzin.',
          },
        },
        {
          para: 2,
          text: 'Zulke zorgen verdienen een serieus antwoord in het gemeentelijke debat.',
          trans: {
            en: 'Such concerns deserve a serious answer in the municipal debate.',
            nl: 'Die zorgen verdienen een serieus antwoord van de gemeente.',
          },
          chunks: [
            { src: 'Zulke zorgen verdienen', meaning: { en: 'Such concerns deserve', nl: 'verdienen = recht hebben op' } },
            { src: 'in het gemeentelijke debat', meaning: { en: 'in the municipal debate', nl: 'gemeentelijk = van de gemeente' } },
          ],
          note: {
            en: 'Notice "verdienen" has two useful meanings: "to earn" (geld verdienen) and "to deserve" (een antwoord verdienen).',
            nl: '"verdienen" betekent zowel geld verdienen als iets waard zijn.',
          },
        },
        // Paragraph 3
        {
          para: 3,
          text: 'Anderzijds toont onderzoek aan dat fietsers en voetgangers vaker stoppen bij lokale winkels en bovendien langer blijven.',
          trans: {
            en: 'On the other hand research demonstrates that cyclists and pedestrians stop more often at local shops and moreover stay longer.',
            nl: 'Onderzoek toont aan dat fietsers vaker stoppen bij lokale winkels en langer blijven.',
          },
          chunks: [
            { src: 'toont onderzoek aan', meaning: { en: 'research demonstrates (separable aantonen!)', nl: 'scheidbaar werkwoord aantonen' } },
            { src: 'en bovendien langer blijven', meaning: { en: 'and moreover stay longer', nl: '"bovendien" = extra argument' } },
          ],
          note: {
            en: '"bovendien" (moreover/furthermore) smoothly adds a second supporting point to your argument.',
            nl: 'Met "bovendien" voeg je een sterk tweede argument toe.',
          },
        },
        {
          para: 3,
          text: 'Minder uitlaatgassen en verkeerslawaai zorgen daarnaast voor schonere lucht en veel meer rust in woonwijken.',
          trans: {
            en: 'Fewer exhaust fumes and less traffic noise additionally ensure cleaner air and much more peace in residential neighborhoods.',
            nl: 'Minder uitlaatgassen en lawaai zorgen voor schonere lucht en rust.',
          },
          chunks: [
            { src: 'Minder uitlaatgassen en verkeerslawaai', meaning: { en: 'Fewer exhaust fumes and traffic noise', nl: 'lawaai = hard, hinderlijk geluid' } },
            { src: 'zorgen ... voor schonere lucht', meaning: { en: 'provide / ensure cleaner air (zorgen voor)', nl: 'vaste combinatie: zorgen voor' } },
          ],
          note: {
            en: '"zorgen voor" means both "to care for" (someone) and "to result in / provide" (zorgen voor schonere lucht).',
            nl: '"zorgen voor" betekent hier "leiden tot / opleveren".',
          },
        },
        {
          para: 3,
          text: 'Groene daken en geveltuinen houden tijdens hete zomers de stad merkbaar koeler en vangen regenwater op.',
          trans: {
            en: 'Green roofs and facade gardens keep the city noticeably cooler during hot summers and capture rainwater.',
            nl: 'Groene daken en geveltuinen verkoelen de stad en vangen regenwater op.',
          },
          chunks: [
            { src: 'Groene daken en geveltuinen', meaning: { en: 'Green roofs and tiny sidewalk facade gardens', nl: 'geveltuin = smal tuintje tegen de voorgevel' } },
            { src: 'vangen regenwater op', meaning: { en: 'capture/absorb rainwater (opvangen!)', nl: 'scheidbaar werkwoord opvangen' } },
          ],
          note: {
            en: 'A "geveltuin" (facade garden) is a beloved Dutch urban habit: residents lift a row of sidewalk tiles by their front door to plant climbers and flowers!',
            nl: 'Een geveltuin is een smalle strook planten langs de gevel die straten groener en koeler maakt.',
          },
        },
        // Paragraph 4
        {
          para: 4,
          text: 'Desondanks verloopt zo’n stedelijke overgang alleen soepel als gemeenten ook in betaalbaar openbaar vervoer investeren.',
          trans: {
            en: 'Nevertheless, such an urban transition only runs smoothly if municipalities also invest in affordable public transport.',
            nl: 'Toch slaagt de overgang pas echt als het openbaar vervoer betaalbaar en goed blijft.',
          },
          chunks: [
            { src: 'Desondanks verloopt ... soepel', meaning: { en: 'Nevertheless ... runs smoothly (V2 after Desondanks!)', nl: 'formeel B2-signaalwoord van tegenstelling' } },
            { src: 'in betaalbaar openbaar vervoer investeren', meaning: { en: 'invest in affordable public transport', nl: 'betaalbaar = niet te duur' } },
          ],
          note: {
            en: '"Desondanks" ("Nevertheless / In spite of that") is a high-scoring B2 discourse marker; note "zo’n" = "zo een" (such a).',
            nl: '"Desondanks" is een krachtig B2-verbindingswoord voor een nuance of voorwaarde.',
          },
        },
        {
          para: 4,
          text: 'Goede overstappunten aan de rand van de stad helpen bezoekers om hun auto buiten het centrum te laten staan.',
          trans: {
            en: 'Good transfer hubs at the edge of the city help visitors leave their car outside the center.',
            nl: 'Overstappunten (P+R) aan de stadsrand helpen bezoekers om buiten het centrum te parkeren.',
          },
          chunks: [
            { src: 'aan de rand van de stad', meaning: { en: 'at the edge of the city', nl: 'de rand = buitenkant' } },
            { src: 'om hun auto ... te laten staan', meaning: { en: 'to leave their car parked (laten staan!)', nl: 'laten + infinitief = niet meenemen' } },
          ],
          note: {
            en: 'Dutch cities use P+R (Parkeren + Reizen) hubs at the city edge where cheap parking includes a fast tram or metro ticket downtown.',
            nl: 'P+R-terreinen maken overstappen van auto naar tram of metro aantrekkelijk.',
          },
        },
        {
          para: 4,
          text: 'Door bewoners vroeg bij het ontwerp te betrekken, groeit bovendien het draagvlak voor blijvende veranderingen.',
          trans: {
            en: 'By involving residents early in the design, public support for lasting changes also grows.',
            nl: 'Door bewoners vroeg te betrekken groeit het draagvlak voor verandering.',
          },
          chunks: [
            { src: 'Door bewoners vroeg ... te betrekken,', meaning: { en: 'By involving residents early (door ... te!)', nl: '"door ... te" = middel aangeven' } },
            { src: 'groeit ... het draagvlak', meaning: { en: 'public support/buy-in grows (V2!)', nl: 'het draagvlak = steun in de samenleving' } },
          ],
          note: {
            en: '"door ... te + infinitive" translates English "by doing X", and "het draagvlak" (public support/buy-in) is a favorite Dutch policy word.',
            nl: '"door ... te" geeft een middel aan; "draagvlak" betekent brede steun.',
          },
        },
        {
          para: 4,
          text: 'Kortom, wie investeert in veilig fietsverkeer en schoon openbaar vervoer, bouwt aan een leefbare stad voor iedereen.',
          trans: {
            en: 'In short, whoever invests in safe cycling traffic and clean public transport is building a livable city for everyone.',
            nl: 'Kortom, investeren in fiets en OV maakt de stad leefbaar voor iedereen.',
          },
          chunks: [
            { src: 'Kortom,', meaning: { en: 'In short / To sum up', nl: 'concluderend signaalwoord' } },
            { src: 'wie investeert in ..., bouwt aan', meaning: { en: 'whoever invests in ..., builds toward ("wie" = whoever)', nl: 'algemene "wie"-zin' } },
            { src: 'een leefbare stad', meaning: { en: 'a livable city (leef + baar = livable)', nl: 'achtervoegsel -baar = -able' } },
          ],
          note: {
            en: 'The Dutch suffix "-baar" works just like English "-able": leefbaar (livable), betaalbaar (affordable), bereikbaar (reachable).',
            nl: 'Met "-baar" vorm je handige bijvoeglijke naamwoorden: leefbaar, betaalbaar, bereikbaar.',
          },
        },
      ],
      cloze: {
        parts: [
          'Steeds meer Nederlandse binnensteden kiezen ',
          ' om autoverkeer terug te dringen. ',
          ' vrezen sommige ondernemers dat minder parkeerplaatsen klanten zullen afschrikken. Winkeliers wijzen ',
          ' dat bezorgbusjes de straat moeten kunnen bereiken.\n\nAnderzijds toont onderzoek ',
          ' dat fietsers vaker bij lokale winkels stoppen en ',
          ' langer blijven.\n\n',
          ' verloopt zo’n overgang alleen soepel met betaalbaar openbaar vervoer. ',
          ' bewoners vroeg bij het ontwerp te betrekken, groeit het draagvlak. ',
          ', investeren in fietsverkeer bouwt aan een leefbare stad.',
        ],
        blanks: [
          { answer: 'ervoor', options: ['ervoor', 'ervan', 'ermee', 'erover'], explain: { en: '"kiezen VOOR" + om ... te requires anticipatory "ervoor".', nl: 'Bij "kiezen voor" hoort het voorlopig voorwerp "ervoor".' } },
          { answer: 'Enerzijds', options: ['Enerzijds', 'Anderzijds', 'Kortom', 'Desondanks'], explain: { en: 'First side of a two-sided argument paired with "Anderzijds".', nl: 'Eerste kant van de balans tegenover "Anderzijds".' } },
          { answer: 'erop', options: ['erop', 'ervan', 'ermee', 'erin'], explain: { en: '"wijzen OP" + dat-clause requires anticipatory "erop".', nl: '"wijzen op" + dat-zin vraagt om "erop".' } },
          { answer: 'aan', options: ['op', 'aan', 'uit', 'mee'], explain: { en: '"aantonen" (demonstrate) splits into "toont ... aan".', nl: '"aantonen" splitst in "toont ... aan".' } },
          { answer: 'bovendien', options: ['hoewel', 'bovendien', 'toch', 'helaas'], explain: { en: '"bovendien" means "moreover / furthermore".', nl: '"bovendien" voegt een extra argument toe.' } },
          { answer: 'Desondanks', options: ['Desondanks', 'Omdat', 'Want', 'Zodra'], explain: { en: '"Desondanks" ("Nevertheless") introduces a necessary caveat with V2 inversion.', nl: '"Desondanks" leidt een tegenwerping of voorwaarde in.' } },
          { answer: 'Door', options: ['Door', 'Zonder', 'Om', 'Met'], explain: { en: '"Door ... te + infinitive" means "By doing X".', nl: '"Door ... te" geeft het middel aan.' } },
          { answer: 'Kortom', options: ['Kortom', 'Omdat', 'Hoewel', 'Terwijl'], explain: { en: '"Kortom," signals a concise concluding summary ("In short,").', nl: '"Kortom" leidt de samenvattende conclusie in.' } },
        ],
      },
      comprehension: [
        {
          prompt: { en: 'What is the main argument of this B2 article?', nl: 'Wat is de kernboodschap van dit B2-artikel?' },
          options: [
            { en: 'Cars should be banned immediately without consulting anyone', nl: 'Auto’s moeten direct verboden worden zonder overleg' },
            { en: 'Greener, bike-friendly city centers bring major benefits, provided concerns about access and transit are addressed seriously', nl: 'Groenere fietssteden bieden grote voordelen, mits bereikbaarheid, OV en draagvlak serieus worden meegenomen' },
            { en: 'Local shops always lose money when bike lanes expand', nl: 'Lokale winkels verliezen altijd geld door fietspaden' },
            { en: 'Only Amsterdam is testing 30 km/h speed limits', nl: 'Alleen Amsterdam test een limiet van 30 km/u' },
          ],
          answer: 1,
          evidence: 'Kortom, wie investeert in veilig fietsverkeer en schoon openbaar vervoer, bouwt aan een leefbare stad voor iedereen.',
          explain: { en: 'The essay weighs concerns (businesses, elderly access) against research benefits and emphasizes transit & dialogue.', nl: 'Het artikel weegt zorgen en voordelen tegen elkaar af en benadrukt OV en inspraak.' },
        },
        {
          prompt: { en: 'What practical concern do shopkeepers selling heavy goods raise?', nl: 'Welke praktische zorg noemen winkeliers die zware goederen verkopen?' },
          options: [
            { en: 'Delivery vans still need to be able to reach the street', nl: 'Bezorgbusjes moeten de straat nog wel kunnen bereiken' },
            { en: 'Facade gardens attract too many birds', nl: 'Geveltuinen trekken te veel vogels aan' },
            { en: 'Bicycles are louder than trucks', nl: 'Fietsen maken meer lawaai dan vrachtwagens' },
            { en: 'Customers stay too long in their shops', nl: 'Klanten blijven te lang in de winkel' },
          ],
          answer: 0,
          evidence: 'Vooral winkeliers die zware goederen verkopen, wijzen erop dat bezorgbusjes de straat nog wel moeten kunnen bereiken.',
          explain: { en: 'Paragraph 2 specifically highlights delivery van access for shops with heavy merchandise.', nl: 'Alinea 2 noemt bereikbaarheid voor bezorgbusjes bij zware goederen.' },
        },
        {
          prompt: { en: 'What two benefits of green roofs and facade gardens are mentioned in Paragraph 3?', nl: 'Welke twee voordelen van groene daken en geveltuinen noemt alinea 3?' },
          options: [
            { en: 'They increase parking capacity and car speed', nl: 'Ze zorgen voor meer parkeerplekken en hogere snelheid' },
            { en: 'They keep the city cooler in hot summers and capture rainwater', nl: 'Ze houden de stad koeler in hete zomers en vangen regenwater op' },
            { en: 'They replace public buses and trams', nl: 'Ze vervangen bussen en trams' },
            { en: 'They lower electricity prices for factories', nl: 'Ze verlagen de stroomprijs voor fabrieken' },
          ],
          answer: 1,
          evidence: 'Groene daken en geveltuinen houden tijdens hete zomers de stad merkbaar koeler en vangen regenwater op.',
          explain: { en: 'Paragraph 3 notes both summer cooling and rainwater capture.', nl: 'Alinea 3 noemt verkoeling in de zomer en opvang van regenwater.' },
        },
        {
          prompt: { en: 'What do the "-baar" adjectives "bereikbaar", "betaalbaar", and "leefbaar" have in common?', nl: 'Wat hebben de woorden "bereikbaar", "betaalbaar" en "leefbaar" gemeen?' },
          options: [
            { en: 'They all refer to expensive buildings', nl: 'Ze gaan allemaal over dure gebouwen' },
            { en: 'They use "-baar" (like English "-able"): reachable, affordable, livable', nl: 'Ze eindigen op "-baar": bereikbaar, betaalbaar en prettig om in te leven' },
            { en: 'They are all past-tense verbs', nl: 'Het zijn werkwoorden in de verleden tijd' },
            { en: 'They mean the opposite of sustainable', nl: 'Ze betekenen het tegenovergestelde van duurzaam' },
          ],
          answer: 1,
          evidence: 'bouwt aan een leefbare stad voor iedereen.',
          explain: { en: 'Suffix "-baar" mirrors English "-able": bereikbaar (accessible), betaalbaar (affordable), leefbaar (livable).', nl: 'Het achtervoegsel "-baar" geeft aan dat iets mogelijk of geschikt is.' },
        },
        {
          prompt: { en: 'How does the author view the concerns of business owners and older residents?', nl: 'Hoe beoordeelt de schrijver de zorgen van ondernemers en oudere bewoners?' },
          options: [
            { en: 'As outdated objections that should be ignored', nl: 'Als achterhaalde bezwaren die genegeerd moeten worden' },
            { en: 'As legitimate concerns that deserve serious answers and early involvement', nl: 'Als serieuze zorgen die een goed antwoord en vroege betrokkenheid verdienen' },
            { en: 'As proof that cycling cities cannot work', nl: 'Als bewijs dat fietssteden niet werken' },
            { en: 'As irrelevant to local government', nl: 'Als onbelangrijk voor de gemeente' },
          ],
          answer: 1,
          evidence: 'Zulke zorgen verdienen een serieus antwoord in het gemeentelijke debat.',
          explain: { en: 'The author treats these concerns respectfully and stresses affordable transit, P+R hubs, and resident involvement.', nl: 'De schrijver neemt de zorgen serieus en pleit voor goed OV en inspraak.' },
        },
        {
          prompt: { en: 'True or False: Research shows that cyclists and pedestrians stop less often at local shops than car drivers.', nl: 'Waar of Niet waar: Onderzoek toont aan dat fietsers en voetgangers minder vaak bij lokale winkels stoppen.' },
          options: [
            { en: 'True', nl: 'Waar' },
            { en: 'False — research shows they stop more often and stay longer', nl: 'Niet waar — onderzoek toont aan dat ze juist vaker stoppen en langer blijven' },
          ],
          answer: 1,
          evidence: 'Anderzijds toont onderzoek aan dat fietsers en voetgangers vaker stoppen bij lokale winkels en bovendien langer blijven.',
          explain: { en: 'False: Paragraph 3 explicitly states cyclists and pedestrians stop MORE often and stay longer.', nl: 'Niet waar: in alinea 3 staat dat ze juist vaker stoppen en langer blijven.' },
        },
      ],
    },
  ];

  window.ReadingData = { PASSAGES };
})();
