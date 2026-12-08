(function () {
  const GLOSSARY = {
    // A - L
    aan: { en: 'on / to / at (or separable prefix)' },
    aankomt: { en: 'arrives / approaches', base: 'aankomen' },
    aanvragen: { en: 'to apply for / request' },
    actueel: { en: 'current / topical (not actual!)' },
    advies: { en: 'advice' },
    af: { en: 'off / finished (separable prefix)' },
    afdeling: { en: 'department' },
    afhankelijk: { en: 'dependent' },
    afschrikken: { en: 'to deter / scare off' },
    afspraak: { en: 'appointment / arrangement' },
    afspreken: { en: 'to make plans / agree to meet' },
    agenda: { en: 'planner / calendar' },
    ai: { en: 'AI (artificial intelligence)' },
    al: { en: 'already / for (time)' },
    alle: { en: 'all' },
    alleen: { en: 'only / alone' },
    allerbeste: { en: 'very best', base: 'goed' },
    als: { en: 'if / when / as' },
    alsjeblieft: { en: 'please / here you go (informal)' },
    alstublieft: { en: 'please / here you go (formal)' },
    altijd: { en: 'always' },
    amsterdam: { en: 'Amsterdam' },
    anderzijds: { en: 'on the other hand' },
    appartement: { en: 'apartment' },
    auto: { en: 'car' },
    autorijden: { en: 'driving a car' },
    autoverkeer: { en: 'car traffic' },
    autovrije: { en: 'car-free', base: 'autovrij' },
    avond: { en: 'evening' },
    avondeten: { en: 'dinner / evening meal' },
    baan: { en: 'job / lane' },
    bakker: { en: 'baker / bakery' },
    balans: { en: 'balance' },
    bedachten: { en: 'came up with / devised (past)', base: 'bedenken' },
    bedankt: { en: 'thanks / thank you' },
    bedoeld: { en: 'meant / intended', base: 'bedoelen' },
    bedoelde: { en: 'meant (past)', base: 'bedoelen' },
    bedrijven: { en: 'companies', base: 'bedrijf' },
    beetje: { en: 'a little / a bit' },
    begin: { en: 'beginning / start' },
    begint: { en: 'begins / starts', base: 'beginnen' },
    begon: { en: 'began / started (past)', base: 'beginnen' },
    begrijp: { en: 'understand (I)', base: 'begrijpen' },
    beide: { en: 'both' },
    bel: { en: 'call (I)', base: 'bellen' },
    belangrijk: { en: 'important' },
    belangrijke: { en: 'important', base: 'belangrijk' },
    belastingdienst: { en: 'tax authority (Dutch IRS)' },
    beleid: { en: 'policy' },
    bellen: { en: 'to call (by phone)' },
    ben: { en: 'am (I)', base: 'zijn' },
    bent: { en: 'are (you)', base: 'zijn' },
    bereid: { en: 'prepare (I, from voorbereiden)', base: 'voorbereiden' },
    bereikten: { en: 'reached (past)', base: 'bereiken' },
    beroemd: { en: 'famous' },
    beste: { en: 'best', base: 'goed' },
    bestelde: { en: 'ordered (past)', base: 'bestellen' },
    bestuur: { en: 'board / management' },
    betalen: { en: 'to pay' },
    beter: { en: 'better', base: 'goed' },
    betrokkenheid: { en: 'involvement / engagement' },
    bewaken: { en: 'to guard / protect' },
    bewoners: { en: 'residents', base: 'bewoner' },
    beïnvloeden: { en: 'to influence / affect' },
    biedt: { en: 'offers', base: 'bieden' },
    bij: { en: 'at / by / near' },
    bijna: { en: 'almost / nearly' },
    binnen: { en: 'inside / within' },
    binnensteden: { en: 'city centers', base: 'binnenstad' },
    bitterballen: { en: 'crispy Dutch ragout croquettes' },
    blijf: { en: 'stay / remain', base: 'blijven' },
    blijft: { en: 'stays / remains', base: 'blijven' },
    blijven: { en: 'to stay / remain' },
    bloemen: { en: 'flowers', base: 'bloem' },
    blokje: { en: 'small cube / block', base: 'blok' },
    boek: { en: 'book' },
    bonuskaart: { en: 'loyalty discount card (AH)' },
    boodschappen: { en: 'groceries / shopping' },
    borrel: { en: 'casual drinks & snacks' },
    bos: { en: 'bunch (of flowers) / forest' },
    bouwen: { en: 'to build' },
    bouwt: { en: 'builds', base: 'bouwen' },
    bovendien: { en: 'moreover / furthermore' },
    breed: { en: 'broad / wide' },
    brief: { en: 'letter (mail)' },
    brood: { en: 'bread' },
    broodje: { en: 'sandwich / bread roll', base: 'brood' },
    brutaal: { en: 'cheeky / rude (not brutal!)' },
    bui: { en: 'rain shower' },
    buren: { en: 'neighbors', base: 'buur' },
    buurt: { en: 'neighborhood' },
    café: { en: 'café / pub' },
    centraal: { en: 'central' },
    cijfers: { en: 'figures / numbers / grades', base: 'cijfer' },
    collega: { en: 'colleague' },
    combineren: { en: 'to combine' },
    compromis: { en: 'compromise' },
    concert: { en: 'concert' },
    contracten: { en: 'contracts', base: 'contract' },
    controle: { en: 'oversight / control / check' },
    creatieve: { en: 'creative', base: 'creatief' },
    daarna: { en: 'after that / afterward' },
    daarom: { en: 'therefore / that is why' },
    dag: { en: 'day' },
    dagelijks: { en: 'daily / every day' },
    dagelijkse: { en: 'daily', base: 'dagelijks' },
    dagen: { en: 'days', base: 'dag' },
    daken: { en: 'roofs', base: 'dak' },
    dan: { en: 'than / then' },
    dank: { en: 'thanks (dank je wel)' },
    dankzij: { en: 'thanks to' },
    dat: { en: 'that' },
    de: { en: 'the (common gender & plural)' },
    deadline: { en: 'deadline' },
    debat: { en: 'debate' },
    deelden: { en: 'shared (past)', base: 'delen' },
    deeltijd: { en: 'part-time' },
    delft: { en: 'Delft (Dutch city)' },
    dertig: { en: 'thirty (30)' },
    desondanks: { en: 'nevertheless / nonetheless' },
    deur: { en: 'door' },
    deze: { en: 'this / these' },
    die: { en: 'that / those / who / which' },
    digitalisering: { en: 'digitalization' },
    dijk: { en: 'dike / levee' },
    dijken: { en: 'dikes / levees', base: 'dijk' },
    diner: { en: 'dinner' },
    direct: { en: 'immediately / directly' },
    directe: { en: 'direct / blunt', base: 'direct' },
    directheid: { en: 'directness' },
    dit: { en: 'this (het-words)' },
    doe: { en: 'do (I / you inv.)', base: 'doen' },
    donderdag: { en: 'Thursday' },
    door: { en: 'through / by / because of' },
    doordeweeks: { en: 'on weekdays' },
    draagt: { en: 'carries / wears', base: 'dragen' },
    draagvlak: { en: 'public support / buy-in' },
    draaien: { en: 'to turn / beat around' },
    drankje: { en: 'drink / beverage', base: 'drank' },
    dringen: { en: 'to push (terugdringen = push back)' },
    drink: { en: 'drink (I)', base: 'drinken' },
    drinkwater: { en: 'drinking water' },
    droog: { en: 'dry' },
    drukke: { en: 'busy', base: 'druk' },
    duidelijk: { en: 'clear' },
    duurde: { en: 'lasted / took (past)', base: 'duren' },
    duurzaam: { en: 'sustainable' },
    duurzame: { en: 'sustainable', base: 'duurzaam' },
    echt: { en: 'really / truly' },
    een: { en: 'a / an / one' },
    eerlijk: { en: 'honest / fair / honestly' },
    eerst: { en: 'first' },
    eet: { en: 'eat (I / imperative)', base: 'eten' },
    eettafel: { en: 'dining table' },
    eeuwenlang: { en: 'for centuries' },
    efficiënt: { en: 'efficient / efficiently' },
    eigenlijk: { en: 'actually / really' },
    elk: { en: 'every / each (het-words)' },
    elkaar: { en: 'each other / one another' },
    elke: { en: 'every / each (de-words)' },
    emma: { en: 'Emma (name)' },
    en: { en: 'and' },
    energie: { en: 'energy' },
    enerzijds: { en: 'on the one hand' },
    enige: { en: 'only' },
    enorme: { en: 'huge / enormous', base: 'enorm' },
    er: { en: 'there / of them / it (magic word!)' },
    erbij: { en: 'with it / along / present' },
    erg: { en: 'very / bad' },
    eromheen: { en: 'around it (eromheen draaien = beat around the bush)' },
    ervaring: { en: 'experience' },
    ervoor: { en: 'for it (kiezen ervoor = choose to)' },
    even: { en: 'just / briefly / for a moment' },
    eventueel: { en: 'possibly / optionally (not eventually!)' },
    examen: { en: 'exam' },
    expats: { en: 'expats', base: 'expat' },
    extra: { en: 'extra' },
    familie: { en: 'family' },
    feedback: { en: 'feedback' },
    feestje: { en: 'party', base: 'feest' },
    fel: { en: 'heated / fierce / bright' },
    festival: { en: 'festival' },
    fiets: { en: 'bicycle (or: cycle)' },
    fietsen: { en: 'to cycle / bicycles' },
    fietsers: { en: 'cyclists', base: 'fietser' },
    fietslampen: { en: 'bike lights', base: 'fietslamp' },
    fietspad: { en: 'bike lane / cycle path' },
    fietssleutel: { en: 'bike key' },
    fietsverkeer: { en: 'cycling traffic' },
    fijner: { en: 'nicer / more pleasant', base: 'fijn' },
    file: { en: 'traffic jam' },
    film: { en: 'film / movie' },
    flexibel: { en: 'flexible' },
    flink: { en: 'heavily / sharply / quite' },
    fruit: { en: 'fruit' },
    ga: { en: 'go (I)', base: 'gaan' },
    gaan: { en: 'to go' },
    gaat: { en: 'goes', base: 'gaan' },
    gebruikt: { en: 'uses / use', base: 'gebruiken' },
    geconcentreerd: { en: 'focused / concentrated' },
    gedeelde: { en: 'shared', base: 'delen' },
    geen: { en: 'no / not a' },
    gefeliciteerd: { en: 'congratulations' },
    gegaan: { en: 'gone / went (participle)', base: 'gaan' },
    gegeven: { en: 'given (participle)', base: 'geven' },
    geheten: { en: 'welcomed (welkom geheten)', base: 'heten' },
    gek: { en: 'crazy / silly' },
    gekocht: { en: 'bought (participle)', base: 'kopen' },
    gele: { en: 'yellow', base: 'geel' },
    gelegd: { en: 'put / laid (participle)', base: 'leggen' },
    gelezen: { en: 'read (participle)', base: 'lezen' },
    gelukkig: { en: 'fortunately / thankfully / happy' },
    gemaakt: { en: 'made (participle)', base: 'maken' },
    gemeente: { en: 'municipality / city hall' },
    generaties: { en: 'generations', base: 'generatie' },
    genoeg: { en: 'enough' },
    gestegen: { en: 'risen (participle)', base: 'stijgen' },
    gevolgen: { en: 'consequences', base: 'gevolg' },
    gevonden: { en: 'found (participle)', base: 'vinden' },
    gewoon: { en: 'just / simply / normal' },
    gewoonte: { en: 'habit / custom' },
    gezegd: { en: 'said (eerlijk gezegd = honestly)', base: 'zeggen' },
    gezellig: { en: 'cozy / convivial / warm' },
    glas: { en: 'glass' },
    goed: { en: 'good / well' },
    goede: { en: 'good', base: 'goed' },
    goedemorgen: { en: 'good morning' },
    graag: { en: 'gladly / like to' },
    gracht: { en: 'canal' },
    groen: { en: 'greenery / green' },
    groene: { en: 'green', base: 'groen' },
    groot: { en: 'big / great' },
    grootste: { en: 'biggest / greatest', base: 'groot' },
    grote: { en: 'big / large', base: 'groot' },
    groter: { en: 'bigger', base: 'groot' },
    haar: { en: 'her' },
    halen: { en: 'to fetch / get / pass' },
    half: { en: 'half (half vijf = 4:30!)' },
    harde: { en: 'strong / hard', base: 'hard' },
    heb: { en: 'have (I)', base: 'hebben' },
    hebben: { en: 'to have' },
    hebt: { en: 'have (you)', base: 'hebben' },
    heeft: { en: 'has', base: 'hebben' },
    heel: { en: 'very / whole' },
    heerlijk: { en: 'delicious / wonderful' },
    heet: { en: 'am called (ik heet)', base: 'heten' },
    helaas: { en: 'unfortunately' },
    heldere: { en: 'clear / bright', base: 'helder' },
    hele: { en: 'whole / entire / very', base: 'heel' },
    helpt: { en: 'helps', base: 'helpen' },
    het: { en: 'the (neuter) / it' },
    hier: { en: 'here' },
    hij: { en: 'he' },
    hoe: { en: 'how' },
    hoek: { en: 'corner' },
    hoewel: { en: 'although / even though' },
    hoge: { en: 'high / tall', base: 'hoog' },
    hogere: { en: 'higher', base: 'hoog' },
    hoog: { en: 'high / rapid' },
    hoogte: { en: 'height (op de hoogte = informed)' },
    houd: { en: 'keep / hold (imperative / I)', base: 'houden' },
    houden: { en: 'to keep / hold' },
    huis: { en: 'house / home' },
    huisarts: { en: 'GP / family doctor' },
    hulp: { en: 'help' },
    hun: { en: 'their' },
    huur: { en: 'rent' },
    hybride: { en: 'hybrid' },
    idee: { en: 'idea' },
    iedere: { en: 'every / each' },
    iedereen: { en: 'everyone' },
    ik: { en: 'I' },
    in: { en: 'in / into' },
    inburgeringsexamen: { en: 'civic integration exam' },
    informele: { en: 'informal', base: 'informeel' },
    ingenieurs: { en: 'engineers', base: 'ingenieur' },
    initiatieven: { en: 'initiatives', base: 'initiatief' },
    innovatieve: { en: 'innovative', base: 'innovatief' },
    inschrijven: { en: 'to register / sign up' },
    intensief: { en: 'intensively / intensive' },
    intercity: { en: 'intercity express train' },
    internationale: { en: 'international', base: 'internationaal' },
    investeert: { en: 'invests', base: 'investeren' },
    investeren: { en: 'to invest' },
    invoeren: { en: 'to introduce / implement' },
    is: { en: 'is', base: 'zijn' },
    jaar: { en: 'year / years' },
    jammer: { en: 'a pity / too bad' },
    jaren: { en: 'years', base: 'jaar' },
    je: { en: 'you / your' },
    jongeren: { en: 'young people', base: 'jongere' },
    juist: { en: 'on the contrary / precisely' },
    kaartje: { en: 'ticket / card', base: 'kaart' },
    kaartjes: { en: 'tickets', base: 'kaartje' },
    kaas: { en: 'cheese' },
    kaaskraam: { en: 'cheese stall' },
    kans: { en: 'chance / opportunity' },
    kantoor: { en: 'office' },
    kennen: { en: 'to know (person/place)' },
    keuken: { en: 'kitchen' },
    kiezen: { en: 'to choose' },
    kijk: { en: 'look (I)', base: 'kijken' },
    klanten: { en: 'customers / clients', base: 'klant' },
    klein: { en: 'small / little' },
    kleine: { en: 'small / little', base: 'klein' },
    klimaat: { en: 'climate' },
    klimaatbeleid: { en: 'climate policy' },
    koffie: { en: 'coffee' },
    koffieautomaat: { en: 'coffee machine' },
    kom: { en: 'come / arrive', base: 'komen' },
    komen: { en: 'to come / arrive' },
    koopt: { en: 'buy / buys', base: 'kopen' },
    kop: { en: 'cup' },
    kopen: { en: 'to buy' },
    kopje: { en: 'cup (diminutive)', base: 'kop' },
    korte: { en: 'short', base: 'kort' },
    korting: { en: 'discount' },
    kortom: { en: 'in short / to sum up' },
    kost: { en: 'costs / takes', base: 'kosten' },
    koud: { en: 'cold' },
    kraanwater: { en: 'tap water' },
    kreeg: { en: 'received / got (past)', base: 'krijgen' },
    krijg: { en: 'get / receive', base: 'krijgen' },
    kun: { en: 'can (you inv.)', base: 'kunnen' },
    kunnen: { en: 'can / to be able' },
    kunt: { en: 'can (you/u)', base: 'kunnen' },
    kust: { en: 'coast' },
    kwaliteit: { en: 'quality' },
    kwart: { en: 'quarter (1/4)' },
    laatste: { en: 'last / recent', base: 'laat' },
    land: { en: 'country / land' },
    lang: { en: 'long / tall' },
    langer: { en: 'longer', base: 'lang' },
    langs: { en: 'along / past' },
    langzaam: { en: 'slowly / slow' },
    langzamer: { en: 'slower', base: 'langzaam' },
    laptops: { en: 'laptops', base: 'laptop' },
    leefbare: { en: 'livable', base: 'leefbaar' },
    leer: { en: 'learn (I)', base: 'leren' },
    lekker: { en: 'tasty / nice / cozy' },
    leren: { en: 'to learn / teach' },
    les: { en: 'lesson / class' },
    leveren: { en: 'deliver / yield (opleveren)' },
    lezen: { en: 'to read' },
    liever: { en: 'rather / prefer to', base: 'graag' },
    lijkt: { en: 'seems / looks like', base: 'lijken' },
    lokale: { en: 'local', base: 'lokaal' },
    loopt: { en: 'walks / walk', base: 'lopen' },
    lucht: { en: 'air / sky' },
    luisteren: { en: 'to listen' },
    lukt: { en: 'succeeds / works out', base: 'lukken' },
  };

  window.__NL_GLOSSARY_PART1 = GLOSSARY;
})();

(function () {
  const PART2 = {
    // M - Z
    maakt: { en: 'makes / matters', base: 'maken' },
    maand: { en: 'month' },
    maanden: { en: 'months', base: 'maand' },
    maar: { en: 'but / just' },
    maatregelen: { en: 'measures', base: 'maatregel' },
    maatschappij: { en: 'society' },
    mag: { en: 'may (I)', base: 'mogen' },
    maken: { en: 'to make' },
    makkelijk: { en: 'easy / easily' },
    manier: { en: 'way / manner' },
    map: { en: 'folder / binder (not map!)' },
    markt: { en: 'market' },
    me: { en: 'me / myself' },
    media: { en: 'media' },
    mee: { en: 'along / with (separable prefix)' },
    meer: { en: 'more' },
    meestal: { en: 'usually / mostly' },
    melk: { en: 'milk' },
    mening: { en: 'opinion' },
    mensen: { en: 'people', base: 'mens' },
    merkte: { en: 'noticed (past)', base: 'merken' },
    met: { en: 'with' },
    meteen: { en: 'immediately / right away' },
    mij: { en: 'me' },
    mijn: { en: 'my' },
    milieu: { en: 'environment' },
    minder: { en: 'fewer / less' },
    minuten: { en: 'minutes', base: 'minuut' },
    missen: { en: 'to miss' },
    moet: { en: 'must / have to', base: 'moeten' },
    moeten: { en: 'must / to have to' },
    mogelijk: { en: 'possible' },
    mogen: { en: 'may / to be allowed' },
    momenten: { en: 'moments', base: 'moment' },
    mooie: { en: 'pretty / beautiful', base: 'mooi' },
    morgen: { en: 'tomorrow / morning' },
    morgenochtend: { en: 'tomorrow morning' },
    mosterd: { en: 'mustard' },
    museum: { en: 'museum' },
    na: { en: 'after' },
    naar: { en: 'to / toward' },
    nadeel: { en: 'disadvantage' },
    nederland: { en: 'the Netherlands' },
    nederlanders: { en: 'Dutch people', base: 'Nederlander' },
    nederlands: { en: 'Dutch (language)' },
    nederlandse: { en: 'Dutch (adj.)', base: 'Nederlands' },
    neem: { en: 'take (imperative / I)', base: 'nemen' },
    nemen: { en: 'to take' },
    net: { en: 'just / neatly' },
    netjes: { en: 'neatly / tidily' },
    niet: { en: 'not' },
    nieuw: { en: 'new' },
    nieuwe: { en: 'new', base: 'nieuw' },
    nieuws: { en: 'news' },
    nieuwsbrief: { en: 'newsletter' },
    nodigt: { en: 'invites (uitnodigen)', base: 'uitnodigen' },
    nog: { en: 'still / yet' },
    nogal: { en: 'rather / quite' },
    noodzaak: { en: 'necessity / need' },
    nooit: { en: 'never' },
    notities: { en: 'notes', base: 'notitie' },
    nu: { en: 'now' },
    nuance: { en: 'nuance' },
    ochtend: { en: 'morning' },
    oefenen: { en: 'to practice' },
    oefent: { en: 'practices', base: 'oefenen' },
    of: { en: 'or / whether' },
    officiële: { en: 'official', base: 'officieel' },
    om: { en: 'at (time) / in order to (om...te) / about' },
    omdat: { en: 'because (verb to end!)' },
    ondanks: { en: 'despite' },
    onder: { en: 'under / among' },
    onderhoud: { en: 'maintenance' },
    ondernemers: { en: 'business owners / entrepreneurs', base: 'ondernemer' },
    ondersteunt: { en: 'supports', base: 'ondersteunen' },
    onderwerp: { en: 'topic / subject' },
    onderzoek: { en: 'research / study' },
    online: { en: 'online' },
    ons: { en: 'us / our' },
    ontbijt: { en: 'breakfast' },
    ontspannen: { en: 'relaxed / smoothly' },
    ontstaan: { en: 'arisen / originated' },
    onwennig: { en: 'unfamiliar / awkward' },
    onze: { en: 'our' },
    op: { en: 'on / at / up (or separable prefix)' },
    open: { en: 'open' },
    openbaar: { en: 'public (openbaar vervoer)' },
    openheid: { en: 'openness' },
    opgelost: { en: 'solved (participle)', base: 'oplossen' },
    oplossing: { en: 'solution' },
    oude: { en: 'old / aged', base: 'oud' },
    over: { en: 'in (time) / about / over' },
    overleg: { en: 'consultation / discussion' },
    overtuigen: { en: 'to convince / persuade' },
    pak: { en: 'grab / take (I)', base: 'pakken' },
    paraplu: { en: 'umbrella' },
    park: { en: 'park' },
    parkeerplaatsen: { en: 'parking spaces', base: 'parkeerplaats' },
    parken: { en: 'parks', base: 'park' },
    partijen: { en: 'parties / sides', base: 'partij' },
    pas: { en: 'be careful (pas op!) / only' },
    paspoort: { en: 'passport' },
    passen: { en: 'adapt (zich aanpassen) / fit' },
    per: { en: 'per / by' },
    personeel: { en: 'staff / personnel' },
    plaats: { en: 'place (in plaats van = instead of)' },
    plan: { en: 'plan' },
    planning: { en: 'schedule / planning' },
    plein: { en: 'square / plaza' },
    polder: { en: 'polder (reclaimed land)' },
    polderen: { en: 'consensus-building through dialogue' },
    polders: { en: 'polders', base: 'polder' },
    praatje: { en: 'small chat', base: 'praat' },
    prachtig: { en: 'magnificent / gorgeous' },
    precies: { en: 'exactly / precisely' },
    presentatie: { en: 'presentation' },
    prettig: { en: 'pleasant / nice' },
    prijzen: { en: 'prices', base: 'prijs' },
    problemen: { en: 'problems', base: 'probleem' },
    procent: { en: 'percent' },
    proeven: { en: 'to taste' },
    project: { en: 'project' },
    pubquiz: { en: 'pub quiz' },
    recent: { en: 'recent' },
    regen: { en: 'rain' },
    regenen: { en: 'to rain' },
    regenjas: { en: 'raincoat' },
    regenradar: { en: 'rain radar (weather app)' },
    reistijd: { en: 'travel / commute time' },
    rekening: { en: 'bill / account (rekening houden met)' },
    respectvol: { en: 'respectfully / respectful' },
    richt: { en: 'focuses (zich richten op)', base: 'richten' },
    rivieren: { en: 'rivers', base: 'rivier' },
    rond: { en: 'around' },
    rooster: { en: 'schedule / timetable' },
    rotterdam: { en: 'Rotterdam (Dutch city)' },
    ruiken: { en: 'to smell' },
    ruim: { en: 'well over / spacious' },
    ruime: { en: 'extensive / spacious', base: 'ruim' },
    ruimen: { en: 'tidy up (opruimen)', base: 'opruimen' },
    ruimte: { en: 'room / space' },
    rustig: { en: 'calmly / quietly' },
    rustige: { en: 'quiet / calm', base: 'rustig' },
    s: { en: 'plural/possessive ending (collega’s)' },
    samen: { en: 'together' },
    samengewerkt: { en: 'cooperated (participle)', base: 'samenwerken' },
    samenleving: { en: 'society / community' },
    schalen: { en: 'platters / bowls', base: 'schaal' },
    schijnt: { en: 'shines', base: 'schijnen' },
    schone: { en: 'clean', base: 'schoon' },
    schoner: { en: 'cleaner', base: 'schoon' },
    schoon: { en: 'clean' },
    schrok: { en: 'was startled (past)', base: 'schrikken' },
    serieus: { en: 'seriously / serious' },
    slim: { en: 'smart / clever (not thin!)' },
    slimme: { en: 'smart / clever', base: 'slim' },
    slot: { en: 'end (tot slot = finally) / lock' },
    sluit: { en: 'closes', base: 'sluiten' },
    sluiten: { en: 'shut down / close (afsluiten)' },
    smakelijk: { en: 'tasty / enjoy your meal!' },
    snel: { en: 'fast / quickly' },
    snelheid: { en: 'speed' },
    snelle: { en: 'quick / fast', base: 'snel' },
    sneller: { en: 'faster', base: 'snel' },
    snelst: { en: 'fastest', base: 'snel' },
    sociale: { en: 'social', base: 'sociaal' },
    soep: { en: 'soup' },
    sollicitatie: { en: 'job application' },
    sommige: { en: 'some' },
    soms: { en: 'sometimes' },
    spits: { en: 'rush hour' },
    spontane: { en: 'spontaneous', base: 'spontaan' },
    spoor: { en: 'platform / railway track' },
    sport: { en: 'sports' },
    spreek: { en: 'speak (I)', base: 'spreken' },
    spreken: { en: 'to speak / meet (afspreken)' },
    sta: { en: 'get up / stand (I)', base: 'opstaan / staan' },
    staan: { en: 'to stand / be located' },
    staat: { en: 'stands / is stuck (in de file)', base: 'staan' },
    stad: { en: 'city' },
    stap: { en: 'transfer / step (overstappen)', base: 'overstappen' },
    stappen: { en: 'steps', base: 'stap' },
    station: { en: 'station' },
    steden: { en: 'cities', base: 'stad' },
    steeds: { en: 'more and more / continuously' },
    sterk: { en: 'strongly / strong' },
    sterke: { en: 'strong / bright', base: 'sterk' },
    stijgende: { en: 'rising', base: 'stijgen' },
    stoppen: { en: 'to stop' },
    straat: { en: 'street' },
    stroopwafel: { en: 'Dutch caramel waffle' },
    stroopwafels: { en: 'Dutch caramel waffles', base: 'stroopwafel' },
    stuk: { en: 'piece' },
    suiker: { en: 'sugar' },
    taal: { en: 'language' },
    tandarts: { en: 'dentist' },
    te: { en: 'to (before infinitive) / too' },
    team: { en: 'team' },
    teams: { en: 'teams', base: 'team' },
    tegen: { en: 'against / disappoint (tegenvallen)' },
    tegenwoordig: { en: 'nowadays' },
    telefoon: { en: 'phone' },
    tempo: { en: 'pace / speed' },
    terras: { en: 'outdoor café patio' },
    terug: { en: 'back (terugdringen = push back)' },
    tevreden: { en: 'satisfied / content' },
    thee: { en: 'tea' },
    thuis: { en: 'at home / home' },
    thuiswerkdag: { en: 'work-from-home day' },
    thuiswerken: { en: 'working from home' },
    tien: { en: 'ten (10)' },
    tijd: { en: 'time' },
    tijdens: { en: 'during' },
    toch: { en: 'still / anyway / yet' },
    toe: { en: 'to / up to (waar je aan toe bent)' },
    toekomstige: { en: 'future', base: 'toekomstig' },
    toen: { en: 'when (past) / then' },
    toont: { en: 'shows / demonstrates (aantonen)', base: 'aantonen' },
    tot: { en: 'until / to (tot ziens = see you!)' },
    trein: { en: 'train' },
    treinen: { en: 'trains', base: 'trein' },
    trouwens: { en: 'by the way' },
    tuin: { en: 'garden / yard' },
    tulpen: { en: 'tulips', base: 'tulp' },
    tussen: { en: 'between' },
    twee: { en: 'two (2)' },
    u: { en: 'you (polite/formal)' },
    uit: { en: 'out / from (or separable prefix)' },
    uitdaging: { en: 'challenge' },
    uiteindelijk: { en: 'eventually / in the end' },
    uitga: { en: 'go out (I, from uitgaan)', base: 'uitgaan' },
    uitleggen: { en: 'to explain' },
    uitverkocht: { en: 'sold out' },
    uitwaaien: { en: 'clear one’s head in the wind' },
    uitzicht: { en: 'view / outlook' },
    updates: { en: 'updates', base: 'update' },
    utrecht: { en: 'Utrecht (Dutch city)' },
    uur: { en: 'hour / o’clock' },
    vaak: { en: 'often' },
    vaker: { en: 'more often', base: 'vaak' },
    van: { en: 'of / from' },
    vanaf: { en: 'from (starting point)' },
    vanavond: { en: 'tonight / this evening' },
    vandaag: { en: 'today' },
    vanmiddag: { en: 'this afternoon' },
    vanzelfsprekend: { en: 'self-evident / taken for granted' },
    veel: { en: 'much / many / a lot' },
    veilig: { en: 'safe / safely' },
    verandert: { en: 'changes', base: 'veranderen' },
    verantwoordelijkheid: { en: 'responsibility' },
    verbindt: { en: 'connects', base: 'verbinden' },
    verbouwing: { en: 'renovation' },
    verdelen: { en: 'to distribute / divide' },
    verder: { en: 'further / onward' },
    vereist: { en: 'requires', base: 'vereisen' },
    vergadering: { en: 'meeting' },
    vergaderingen: { en: 'meetings', base: 'vergadering' },
    vergelijken: { en: 'to compare' },
    verhuizen: { en: 'to move house' },
    verjaardag: { en: 'birthday' },
    verliep: { en: 'went / proceeded (past)', base: 'verlopen' },
    verloren: { en: 'lost', base: 'verliezen' },
    verplicht: { en: 'mandatory / required' },
    verrassend: { en: 'surprisingly / surprising' },
    vers: { en: 'fresh' },
    verschil: { en: 'difference' },
    verschoven: { en: 'moved / postponed (participle)', base: 'verschuiven' },
    verse: { en: 'fresh', base: 'vers' },
    versterkt: { en: 'reinforced / strengthened', base: 'versterken' },
    vertraging: { en: 'delay' },
    vertrekt: { en: 'departs', base: 'vertrekken' },
    vervoer: { en: 'transport' },
    via: { en: 'via / through' },
    viel: { en: 'turned out / fell (past)', base: 'meevallen / tegenvallen' },
    vier: { en: 'four (4)' },
    vijf: { en: 'five (5)' },
    vind: { en: 'find / think (I)', base: 'vinden' },
    vinden: { en: 'to find / think' },
    voelt: { en: 'feels (aanvoelen)', base: 'voelen' },
    voeren: { en: 'implement (invoeren)', base: 'invoeren' },
    voetgangers: { en: 'pedestrians', base: 'voetganger' },
    vol: { en: 'full' },
    voldoende: { en: 'enough / sufficient' },
    volgen: { en: 'to follow' },
    volgend: { en: 'next', base: 'volgend' },
    volgende: { en: 'next / following', base: 'volgend' },
    volgens: { en: 'according to' },
    voor: { en: 'for / before / in front of' },
    voordat: { en: 'before (conjunction)' },
    voordeel: { en: 'advantage' },
    vorige: { en: 'last / previous' },
    vraag: { en: 'question' },
    vraagt: { en: 'asks / requires', base: 'vragen' },
    vrezen: { en: 'to fear' },
    vriend: { en: 'friend / boyfriend' },
    vriendelijk: { en: 'friendly / warmly' },
    vrijdag: { en: 'Friday' },
    vrijdagmiddag: { en: 'Friday afternoon' },
    vrije: { en: 'free (vrije tijd = free time)', base: 'vrij' },
    vrijwilligers: { en: 'volunteers', base: 'vrijwilliger' },
    vrolijk: { en: 'cheerfully / happily' },
    waar: { en: 'where / true' },
    waarmee: { en: 'with which / by which' },
    wacht: { en: 'wait (imperative / I)', base: 'wachten' },
    wandelen: { en: 'to walk / stroll' },
    wanneer: { en: 'when' },
    want: { en: 'because (normal word order!)' },
    warm: { en: 'warm' },
    warme: { en: 'warm', base: 'warm' },
    was: { en: 'was', base: 'zijn' },
    wat: { en: 'what / something' },
    water: { en: 'water' },
    waterwerken: { en: 'waterworks / flood engineering' },
    we: { en: 'we' },
    week: { en: 'week' },
    weekend: { en: 'weekend' },
    weer: { en: 'weather / again' },
    weerbericht: { en: 'weather forecast' },
    weet: { en: 'know / knows', base: 'weten' },
    wekelijkse: { en: 'weekly', base: 'wekelijks' },
    wel: { en: 'certainly / well (dank je wel)' },
    welke: { en: 'which' },
    welkom: { en: 'welcome' },
    werelden: { en: 'worlds', base: 'wereld' },
    werk: { en: 'work' },
    werkdruk: { en: 'workload / work pressure' },
    werken: { en: 'to work' },
    werkt: { en: 'works', base: 'werken' },
    werkte: { en: 'worked (past)', base: 'werken' },
    werkweek: { en: 'workweek' },
    werkwoord: { en: 'verb' },
    weten: { en: 'to know (a fact)' },
    wie: { en: 'who / whoever' },
    wij: { en: 'we' },
    wil: { en: 'wants / want', base: 'willen' },
    wind: { en: 'wind' },
    winkel: { en: 'shop / store' },
    winkels: { en: 'shops / stores', base: 'winkel' },
    winst: { en: 'gain / profit' },
    wisten: { en: 'knew / managed to (past)', base: 'weten' },
    woensdag: { en: 'Wednesday' },
    woningmarkt: { en: 'housing market' },
    woon: { en: 'live (I)', base: 'wonen' },
    woont: { en: 'lives', base: 'wonen' },
    worden: { en: 'to become / passive auxiliary' },
    wordt: { en: 'becomes / is (passive)', base: 'worden' },
    yoghurt: { en: 'yogurt' },
    zaterdag: { en: 'Saturday' },
    zaterdagochtend: { en: 'Saturday morning' },
    ze: { en: 'they / she' },
    zee: { en: 'sea' },
    zeespiegel: { en: 'sea level' },
    zeggen: { en: 'to say' },
    zeiden: { en: 'said (past)', base: 'zeggen' },
    zelfs: { en: 'even' },
    zes: { en: 'six (6)' },
    zeven: { en: 'seven (7)' },
    zich: { en: 'oneself / themselves' },
    ziens: { en: 'seeing (tot ziens = see you!)' },
    zij: { en: 'she / they' },
    zijn: { en: 'to be / are / his' },
    zit: { en: 'sits / is located', base: 'zitten' },
    zodra: { en: 'as soon as' },
    zoek: { en: 'look up / figure out (uitzoeken)', base: 'uitzoeken' },
    zon: { en: 'sun' },
    zonder: { en: 'without' },
    zone: { en: 'zone' },
    zonnig: { en: 'sunny' },
    zonnige: { en: 'sunny', base: 'zonnig' },
    zorgt: { en: 'ensures / takes care of', base: 'zorgen' },
    zorgverzekering: { en: 'health insurance' },
    zou: { en: 'would (singular)', base: 'zullen' },
    zulke: { en: 'such' },
    zullen: { en: 'shall / will' },
    zwolle: { en: 'Zwolle (Dutch city)' },
  };

  const GLOSSARY = Object.assign({}, window.__NL_GLOSSARY_PART1 || {}, PART2);
  const ARTICLES = new Set(['de', 'het', 'een']);

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripAccents(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function getTargetTokens(targetWord) {
    if (!targetWord || !targetWord.nl) return new Set();
    const rawTokens = targetWord.nl.match(/[A-Za-zÁÉÍÓÚÀÈÌÒÙÄËÏÖÜáéíóúàèìòùäëïöü]+/g) || [];
    const meaningful = rawTokens
      .map((t) => t.toLowerCase())
      .filter((t) => !ARTICLES.has(t));
    return new Set(meaningful.length ? meaningful : rawTokens.map((t) => t.toLowerCase()));
  }

  function lookup(token) {
    if (!token) return null;
    const lower = token.toLowerCase();
    if (GLOSSARY[lower]) return GLOSSARY[lower];
    const allWords = window.Storage ? window.Storage.getAllWords() : [];
    for (const w of allWords) {
      const stripped = w.nl.replace(/^(de|het|een)\s+/i, '').trim().toLowerCase();
      if (w.nl.toLowerCase() === lower || stripped === lower) {
        return { en: w.en || w.nlDef };
      }
    }
    const noAcc = stripAccents(lower);
    for (const [k, v] of Object.entries(GLOSSARY)) {
      if (stripAccents(k) === noAcc) return v;
    }
    return null;
  }

  function extractUniqueTokens(exampleNl) {
    const matches = String(exampleNl || '').match(/[A-Za-zÁÉÍÓÚÀÈÌÒÙÄËÏÖÜáéíóúàèìòùäëïöü]+/g) || [];
    const seen = new Set();
    const list = [];
    for (const raw of matches) {
      const lower = raw.toLowerCase();
      if (seen.has(lower)) continue;
      seen.add(lower);
      const entry = lookup(lower);
      if (entry) list.push({ raw, lower, entry });
    }
    return list;
  }

  function renderInteractiveExample(exampleNl, targetWord, options = {}) {
    if (!exampleNl) return '';
    const t = window.I18n ? window.I18n.t.bind(window.I18n) : (k) => k;
    const targetTokens = getTargetTokens(targetWord);
    const uid = options.uid || 'ex_' + Math.random().toString(36).slice(2, 8);
    const expanded = Boolean(options.expanded);

    const parts = String(exampleNl).split(/([A-Za-zÁÉÍÓÚÀÈÌÒÙÄËÏÖÜáéíóúàèìòùäëïöü]+)/g);
    const tokensHtml = parts
      .map((part) => {
        if (!part) return '';
        if (!/^[A-Za-zÁÉÍÓÚÀÈÌÒÙÄËÏÖÜáéíóúàèìòùäëïöü]+$/.test(part)) {
          return escapeHtml(part);
        }
        const lower = part.toLowerCase();
        const entry = lookup(lower);
        const isTarget =
          targetTokens.has(lower) ||
          (entry && entry.base && targetTokens.has(entry.base.toLowerCase()));
        if (!entry) {
          return `<span class="${isTarget ? 'ex-word-target-plain' : ''}">${escapeHtml(part)}</span>`;
        }
        const titleAttr = entry.base ? `${entry.en} (${entry.base})` : entry.en;
        return `<button type="button" class="ex-word ${isTarget ? 'is-target' : ''}" data-ex-token="${escapeHtml(
          lower
        )}" data-ex-raw="${escapeHtml(part)}" data-ex-uid="${uid}" title="${escapeHtml(
          titleAttr
        )}">${escapeHtml(part)}</button>`;
      })
      .join('');

    const uniqueItems = extractUniqueTokens(exampleNl);
    if (options.compact) {
      return `
        <div class="interactive-example interactive-example-compact" data-ex-block="${uid}">
          <div class="ex-sentence-line">${tokensHtml}</div>
          <div class="ex-word-popover is-hidden" id="popover-${uid}"></div>
        </div>
      `;
    }

    const breakdownChips = uniqueItems
      .map(({ raw, lower, entry }) => {
        const isTarget =
          targetTokens.has(lower) ||
          (entry && entry.base && targetTokens.has(entry.base.toLowerCase()));
        return `
          <button type="button" class="gloss-chip ${isTarget ? 'is-target' : ''}" data-gloss-speak="${escapeHtml(
          raw
        )}" title="${escapeHtml(t('listenTitle'))}">
            <span class="gloss-nl">${escapeHtml(raw)}</span>
            ${entry.base ? `<span class="gloss-base">(${escapeHtml(entry.base)})</span>` : ''}
            <span class="gloss-meaning">${escapeHtml(entry.en)}</span>
          </button>
        `;
      })
      .join('');

    return `
      <div class="interactive-example" data-ex-block="${uid}">
        <div class="ex-sentence-line">${tokensHtml}</div>
        <div class="ex-word-popover is-hidden" id="popover-${uid}"></div>
        <div class="ex-tools-row">
          <span class="ex-tap-hint">${escapeHtml(t('exampleTapWordHint'))}</span>
          ${
            uniqueItems.length
              ? `<button type="button" class="btn-gloss-toggle ${
                  expanded ? 'is-open' : ''
                }" data-gloss-toggle="${uid}">
                  📖 ${escapeHtml(expanded ? t('hideWordBreakdown') : t('showWordBreakdown'))}
                </button>`
              : ''
          }
        </div>
        ${
          uniqueItems.length
            ? `<div class="ex-gloss-drawer ${expanded ? '' : 'is-hidden'}" id="drawer-${uid}">
                ${breakdownChips}
              </div>`
            : ''
        }
      </div>
    `;
  }

  function attachDelegatedHandlers(rootEl) {
    if (!rootEl || rootEl.dataset.glossBound === '1') return;
    rootEl.dataset.glossBound = '1';

    rootEl.addEventListener('click', (e) => {
      const wordBtn = e.target.closest('.ex-word');
      if (wordBtn) {
        e.stopPropagation();
        const uid = wordBtn.dataset.exUid;
        const token = wordBtn.dataset.exToken;
        const raw = wordBtn.dataset.exRaw;
        const block = wordBtn.closest(`[data-ex-block="${uid}"]`);
        const popover = document.getElementById(`popover-${uid}`);
        if (!popover) return;

        const alreadySelected = wordBtn.classList.contains('is-active-word');
        if (block) {
          block.querySelectorAll('.ex-word.is-active-word').forEach((el) =>
            el.classList.remove('is-active-word')
          );
        }

        if (alreadySelected) {
          popover.classList.add('is-hidden');
          popover.innerHTML = '';
          return;
        }

        wordBtn.classList.add('is-active-word');
        const entry = lookup(token);
        if (!entry) return;
        const t = window.I18n.t.bind(window.I18n);
        const baseHtml = entry.base
          ? `<span class="pop-base">${escapeHtml(t('baseFormLabel'))}: ${escapeHtml(
              entry.base
            )}</span>`
          : '';

        popover.innerHTML = `
          <div class="pop-left">
            <strong class="pop-nl">${escapeHtml(raw)}</strong>
            <span class="pop-meaning">${escapeHtml(entry.en)}</span>
            ${baseHtml}
          </div>
          <button type="button" class="btn-mini-audio pop-speak" data-gloss-speak="${escapeHtml(
            raw
          )}" title="${escapeHtml(t('listenTitle'))}">🔊</button>
        `;
        popover.classList.remove('is-hidden');
        return;
      }

      const toggleBtn = e.target.closest('[data-gloss-toggle]');
      if (toggleBtn) {
        e.stopPropagation();
        const uid = toggleBtn.dataset.glossToggle;
        const drawer = document.getElementById(`drawer-${uid}`);
        if (!drawer) return;
        const isNowOpen = drawer.classList.toggle('is-hidden') === false;
        toggleBtn.classList.toggle('is-open', isNowOpen);
        const t = window.I18n.t.bind(window.I18n);
        toggleBtn.textContent = `📖 ${
          isNowOpen ? t('hideWordBreakdown') : t('showWordBreakdown')
        }`;
        return;
      }

      const speakEl = e.target.closest('[data-gloss-speak]');
      if (speakEl) {
        e.stopPropagation();
        window.AudioFX.speak(speakEl.dataset.glossSpeak);
      }
    });
  }

  window.ExampleGlossary = {
    GLOSSARY,
    lookup,
    renderInteractiveExample,
    attachDelegatedHandlers,
  };
})();
