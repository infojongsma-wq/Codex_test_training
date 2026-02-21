/**
 * Vocabulary data for Spanish Hospitality Learning App (Dutch speakers)
 * Weeks 1-4: Greetings, Polite forms, Restaurant basics, Numbers & Prices
 */

export const VOCABULARY = [
  // ============================================================
  // WEEK 1 - Welkom & Hola (Greetings and Basics)
  // ============================================================

  // Week 1, Lesson 1: Basic Greetings
  {
    id: "v001",
    spanish: "hola",
    dutch: "hallo",
    phonetic: "O-la",
    category: "greetings",
    week: 1,
    lesson: 1,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "¡Hola! ¿Cómo está?",
      dutch: "Hallo! Hoe gaat het?"
    },
    tags: ["basic", "informal", "daily"],
    difficulty: 1
  },
  {
    id: "v002",
    spanish: "buenos días",
    dutch: "goedemorgen",
    phonetic: "BWEE-nos DEE-as",
    category: "greetings",
    week: 1,
    lesson: 1,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Buenos días, señor. Bienvenido al restaurante.",
      dutch: "Goedemorgen, meneer. Welkom in het restaurant."
    },
    tags: ["formal", "morning", "daily"],
    difficulty: 1
  },
  {
    id: "v003",
    spanish: "buenas tardes",
    dutch: "goedemiddag",
    phonetic: "BWEE-nas TAR-des",
    category: "greetings",
    week: 1,
    lesson: 1,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Buenas tardes, ¿tiene reserva?",
      dutch: "Goedemiddag, heeft u een reservering?"
    },
    tags: ["formal", "afternoon", "daily"],
    difficulty: 1
  },
  {
    id: "v004",
    spanish: "buenas noches",
    dutch: "goedenavond",
    phonetic: "BWEE-nas NO-tsjes",
    category: "greetings",
    week: 1,
    lesson: 1,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Buenas noches, bienvenidos al restaurante.",
      dutch: "Goedenavond, welkom in het restaurant."
    },
    tags: ["formal", "evening", "daily"],
    difficulty: 1
  },
  {
    id: "v005",
    spanish: "bienvenido/a",
    dutch: "welkom",
    phonetic: "bien-be-NEE-do / bien-be-NEE-da",
    category: "greetings",
    week: 1,
    lesson: 1,
    gender: null,
    partOfSpeech: "adjective",
    exampleSentence: {
      spanish: "¡Bienvenido a nuestro restaurante!",
      dutch: "Welkom in ons restaurant!"
    },
    tags: ["formal", "hospitality", "essential"],
    difficulty: 1
  },

  // Week 1, Lesson 2: Politeness Essentials
  {
    id: "v006",
    spanish: "por favor",
    dutch: "alstublieft",
    phonetic: "por fa-BOR",
    category: "politeness",
    week: 1,
    lesson: 2,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Un café, por favor.",
      dutch: "Een koffie, alstublieft."
    },
    tags: ["essential", "polite", "daily"],
    difficulty: 1
  },
  {
    id: "v007",
    spanish: "gracias",
    dutch: "dank u / bedankt",
    phonetic: "GRA-sias",
    category: "politeness",
    week: 1,
    lesson: 2,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Muchas gracias por su visita.",
      dutch: "Hartelijk dank voor uw bezoek."
    },
    tags: ["essential", "polite", "daily"],
    difficulty: 1
  },
  {
    id: "v008",
    spanish: "de nada",
    dutch: "graag gedaan",
    phonetic: "de NA-da",
    category: "politeness",
    week: 1,
    lesson: 2,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Gracias. — De nada, señora.",
      dutch: "Dank u. — Graag gedaan, mevrouw."
    },
    tags: ["essential", "polite", "response"],
    difficulty: 1
  },
  {
    id: "v009",
    spanish: "perdón",
    dutch: "pardon / sorry",
    phonetic: "per-DON",
    category: "politeness",
    week: 1,
    lesson: 2,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Perdón, ¿puede repetir?",
      dutch: "Pardon, kunt u dat herhalen?"
    },
    tags: ["polite", "apology", "daily"],
    difficulty: 1
  },
  {
    id: "v010",
    spanish: "disculpe",
    dutch: "neemt u mij niet kwalijk",
    phonetic: "dis-KOEL-pe",
    category: "politeness",
    week: 1,
    lesson: 2,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Disculpe, ¿dónde está el baño?",
      dutch: "Neemt u mij niet kwalijk, waar is het toilet?"
    },
    tags: ["formal", "polite", "attention"],
    difficulty: 2
  },

  // Week 1, Lesson 3: Introductions
  {
    id: "v011",
    spanish: "me llamo...",
    dutch: "ik heet...",
    phonetic: "me JA-mo",
    category: "greetings",
    week: 1,
    lesson: 3,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Hola, me llamo Carlos. Soy su camarero.",
      dutch: "Hallo, ik heet Carlos. Ik ben uw ober."
    },
    tags: ["introduction", "personal", "essential"],
    difficulty: 1
  },
  {
    id: "v012",
    spanish: "soy de...",
    dutch: "ik kom uit...",
    phonetic: "soj de",
    category: "greetings",
    week: 1,
    lesson: 3,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Soy de España, pero vivo en los Países Bajos.",
      dutch: "Ik kom uit Spanje, maar ik woon in Nederland."
    },
    tags: ["introduction", "personal", "origin"],
    difficulty: 1
  },
  {
    id: "v013",
    spanish: "mucho gusto",
    dutch: "aangenaam",
    phonetic: "MOE-tsjo GOES-to",
    category: "greetings",
    week: 1,
    lesson: 3,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Mucho gusto, soy su camarero esta noche.",
      dutch: "Aangenaam, ik ben uw ober vanavond."
    },
    tags: ["formal", "introduction", "polite"],
    difficulty: 1
  },
  {
    id: "v014",
    spanish: "señor",
    dutch: "meneer",
    phonetic: "se-NYOR",
    category: "greetings",
    week: 1,
    lesson: 3,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Buenas tardes, señor. ¿Qué desea?",
      dutch: "Goedemiddag, meneer. Wat wenst u?"
    },
    tags: ["formal", "title", "hospitality"],
    difficulty: 1
  },
  {
    id: "v015",
    spanish: "señora",
    dutch: "mevrouw",
    phonetic: "se-NYO-ra",
    category: "greetings",
    week: 1,
    lesson: 3,
    gender: "f",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Señora, su mesa está lista.",
      dutch: "Mevrouw, uw tafel is klaar."
    },
    tags: ["formal", "title", "hospitality"],
    difficulty: 1
  },

  // Week 1, Lesson 4: Basic Responses
  {
    id: "v016",
    spanish: "sí",
    dutch: "ja",
    phonetic: "sie",
    category: "phrases",
    week: 1,
    lesson: 4,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "¿Tiene reserva? — Sí, a nombre de López.",
      dutch: "Heeft u een reservering? — Ja, op naam van López."
    },
    tags: ["basic", "response", "essential"],
    difficulty: 1
  },
  {
    id: "v017",
    spanish: "no",
    dutch: "nee",
    phonetic: "no",
    category: "phrases",
    week: 1,
    lesson: 4,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "¿Desea algo más? — No, gracias.",
      dutch: "Wenst u nog iets? — Nee, dank u."
    },
    tags: ["basic", "response", "essential"],
    difficulty: 1
  },
  {
    id: "v018",
    spanish: "vale",
    dutch: "oké",
    phonetic: "BA-le",
    category: "phrases",
    week: 1,
    lesson: 4,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Vale, le traigo la carta enseguida.",
      dutch: "Oké, ik breng u meteen de kaart."
    },
    tags: ["informal", "agreement", "daily"],
    difficulty: 1
  },
  {
    id: "v019",
    spanish: "lo siento",
    dutch: "het spijt me",
    phonetic: "lo SIEN-to",
    category: "politeness",
    week: 1,
    lesson: 4,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Lo siento, esa mesa está reservada.",
      dutch: "Het spijt me, die tafel is gereserveerd."
    },
    tags: ["polite", "apology", "essential"],
    difficulty: 1
  },
  {
    id: "v020",
    spanish: "no entiendo",
    dutch: "ik begrijp het niet",
    phonetic: "no en-TIEN-do",
    category: "phrases",
    week: 1,
    lesson: 4,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Lo siento, no entiendo. ¿Puede hablar más despacio?",
      dutch: "Het spijt me, ik begrijp het niet. Kunt u langzamer spreken?"
    },
    tags: ["communication", "help", "essential"],
    difficulty: 1
  },

  // Week 1, Lesson 5: Farewells
  {
    id: "v021",
    spanish: "hasta luego",
    dutch: "tot ziens",
    phonetic: "AS-ta LWEE-go",
    category: "greetings",
    week: 1,
    lesson: 5,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Gracias por su visita. ¡Hasta luego!",
      dutch: "Dank u voor uw bezoek. Tot ziens!"
    },
    tags: ["farewell", "daily", "polite"],
    difficulty: 1
  },
  {
    id: "v022",
    spanish: "hasta mañana",
    dutch: "tot morgen",
    phonetic: "AS-ta ma-NYA-na",
    category: "greetings",
    week: 1,
    lesson: 5,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Hasta mañana, que descanse.",
      dutch: "Tot morgen, rust lekker uit."
    },
    tags: ["farewell", "daily", "colleague"],
    difficulty: 1
  },
  {
    id: "v023",
    spanish: "adiós",
    dutch: "dag / tot ziens",
    phonetic: "a-DJOS",
    category: "greetings",
    week: 1,
    lesson: 5,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Adiós, señora. Que tenga un buen día.",
      dutch: "Dag, mevrouw. Fijne dag nog."
    },
    tags: ["farewell", "daily", "essential"],
    difficulty: 1
  },
  {
    id: "v024",
    spanish: "que tenga un buen día",
    dutch: "fijne dag nog",
    phonetic: "ke TEN-ga oen bwen DEE-a",
    category: "greetings",
    week: 1,
    lesson: 5,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Aquí tiene su cuenta. Que tenga un buen día.",
      dutch: "Hier is uw rekening. Fijne dag nog."
    },
    tags: ["farewell", "formal", "hospitality"],
    difficulty: 2
  },

  // ============================================================
  // WEEK 2 - Beleefdheden (Polite Forms)
  // ============================================================

  // Week 2, Lesson 1: Formal vs Informal Address
  {
    id: "v025",
    spanish: "usted",
    dutch: "u (formeel)",
    phonetic: "oes-TED",
    category: "politeness",
    week: 2,
    lesson: 1,
    gender: null,
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "¿Qué desea usted?",
      dutch: "Wat wenst u?"
    },
    tags: ["formal", "pronoun", "essential"],
    difficulty: 1
  },
  {
    id: "v026",
    spanish: "tú",
    dutch: "jij (informeel)",
    phonetic: "toe",
    category: "politeness",
    week: 2,
    lesson: 1,
    gender: null,
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "¿Tú qué quieres tomar?",
      dutch: "Wat wil jij drinken?"
    },
    tags: ["informal", "pronoun", "basic"],
    difficulty: 1
  },
  {
    id: "v027",
    spanish: "¿cómo está usted?",
    dutch: "hoe gaat het met u?",
    phonetic: "KO-mo es-TA oes-TED",
    category: "politeness",
    week: 2,
    lesson: 1,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Buenas tardes, ¿cómo está usted?",
      dutch: "Goedemiddag, hoe gaat het met u?"
    },
    tags: ["formal", "greeting", "polite"],
    difficulty: 2
  },
  {
    id: "v028",
    spanish: "¿qué tal?",
    dutch: "hoe gaat het?",
    phonetic: "ke tal",
    category: "politeness",
    week: 2,
    lesson: 1,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "¡Hola! ¿Qué tal? ¿Todo bien?",
      dutch: "Hallo! Hoe gaat het? Alles goed?"
    },
    tags: ["informal", "greeting", "daily"],
    difficulty: 1
  },

  // Week 2, Lesson 2: How are you? Responses
  {
    id: "v029",
    spanish: "bien",
    dutch: "goed",
    phonetic: "bien",
    category: "phrases",
    week: 2,
    lesson: 2,
    gender: null,
    partOfSpeech: "adjective",
    exampleSentence: {
      spanish: "Estoy bien, gracias. ¿Y usted?",
      dutch: "Het gaat goed, dank u. En met u?"
    },
    tags: ["response", "basic", "daily"],
    difficulty: 1
  },
  {
    id: "v030",
    spanish: "muy bien",
    dutch: "heel goed",
    phonetic: "moej bien",
    category: "phrases",
    week: 2,
    lesson: 2,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "¿Qué tal? — Muy bien, gracias.",
      dutch: "Hoe gaat het? — Heel goed, dank u."
    },
    tags: ["response", "positive", "daily"],
    difficulty: 1
  },
  {
    id: "v031",
    spanish: "regular",
    dutch: "gaat wel",
    phonetic: "re-goe-LAR",
    category: "phrases",
    week: 2,
    lesson: 2,
    gender: null,
    partOfSpeech: "adjective",
    exampleSentence: {
      spanish: "¿Cómo está? — Regular, un poco cansado.",
      dutch: "Hoe gaat het? — Gaat wel, een beetje moe."
    },
    tags: ["response", "neutral", "daily"],
    difficulty: 1
  },
  {
    id: "v032",
    spanish: "mal",
    dutch: "slecht",
    phonetic: "mal",
    category: "phrases",
    week: 2,
    lesson: 2,
    gender: null,
    partOfSpeech: "adjective",
    exampleSentence: {
      spanish: "Hoy me siento mal, pero estoy trabajando.",
      dutch: "Vandaag voel ik me slecht, maar ik werk."
    },
    tags: ["response", "negative", "daily"],
    difficulty: 1
  },
  {
    id: "v033",
    spanish: "más o menos",
    dutch: "min of meer / zo-zo",
    phonetic: "mas o MEE-nos",
    category: "phrases",
    week: 2,
    lesson: 2,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "¿Qué tal el día? — Más o menos.",
      dutch: "Hoe was de dag? — Zo-zo."
    },
    tags: ["response", "neutral", "daily"],
    difficulty: 1
  },

  // Week 2, Lesson 3: Advanced Politeness
  {
    id: "v034",
    spanish: "con permiso",
    dutch: "met uw toestemming / pardon",
    phonetic: "kon per-MEE-so",
    category: "politeness",
    week: 2,
    lesson: 3,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Con permiso, voy a retirar los platos.",
      dutch: "Met uw toestemming, ik ga de borden afruimen."
    },
    tags: ["formal", "polite", "hospitality"],
    difficulty: 2
  },
  {
    id: "v035",
    spanish: "disculpe las molestias",
    dutch: "sorry voor het ongemak",
    phonetic: "dis-KOEL-pe las mo-LES-tias",
    category: "politeness",
    week: 2,
    lesson: 3,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Disculpe las molestias, su mesa estará lista en cinco minutos.",
      dutch: "Sorry voor het ongemak, uw tafel is over vijf minuten klaar."
    },
    tags: ["formal", "apology", "hospitality"],
    difficulty: 2
  },
  {
    id: "v036",
    spanish: "no se preocupe",
    dutch: "maakt u zich geen zorgen",
    phonetic: "no se pre-O-koe-pe",
    category: "politeness",
    week: 2,
    lesson: 3,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Lo siento, he derramado agua. — No se preocupe.",
      dutch: "Sorry, ik heb water gemorst. — Maakt u zich geen zorgen."
    },
    tags: ["formal", "reassurance", "hospitality"],
    difficulty: 2
  },
  {
    id: "v037",
    spanish: "encantado/a",
    dutch: "aangenaam (kennis te maken)",
    phonetic: "en-kan-TA-do / en-kan-TA-da",
    category: "politeness",
    week: 2,
    lesson: 3,
    gender: null,
    partOfSpeech: "adjective",
    exampleSentence: {
      spanish: "Soy María, la encargada. Encantada de conocerle.",
      dutch: "Ik ben María, de bedrijfsleider. Aangenaam kennis te maken."
    },
    tags: ["formal", "introduction", "polite"],
    difficulty: 2
  },

  // Week 2, Lesson 4: Numbers 1-10
  {
    id: "v038",
    spanish: "uno",
    dutch: "een",
    phonetic: "OE-no",
    category: "numbers",
    week: 2,
    lesson: 4,
    gender: "m",
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Una mesa para uno, por favor.",
      dutch: "Een tafel voor een, alstublieft."
    },
    tags: ["number", "basic", "essential"],
    difficulty: 1
  },
  {
    id: "v039",
    spanish: "dos",
    dutch: "twee",
    phonetic: "dos",
    category: "numbers",
    week: 2,
    lesson: 4,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Una mesa para dos, por favor.",
      dutch: "Een tafel voor twee, alstublieft."
    },
    tags: ["number", "basic", "essential"],
    difficulty: 1
  },
  {
    id: "v040",
    spanish: "tres",
    dutch: "drie",
    phonetic: "tres",
    category: "numbers",
    week: 2,
    lesson: 4,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Somos tres personas.",
      dutch: "We zijn met drie personen."
    },
    tags: ["number", "basic", "essential"],
    difficulty: 1
  },
  {
    id: "v041",
    spanish: "cuatro",
    dutch: "vier",
    phonetic: "KWA-tro",
    category: "numbers",
    week: 2,
    lesson: 4,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Mesa para cuatro, por favor.",
      dutch: "Tafel voor vier, alstublieft."
    },
    tags: ["number", "basic", "essential"],
    difficulty: 1
  },
  {
    id: "v042",
    spanish: "cinco",
    dutch: "vijf",
    phonetic: "SIEN-ko",
    category: "numbers",
    week: 2,
    lesson: 4,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Son cinco euros en total.",
      dutch: "Het is vijf euro in totaal."
    },
    tags: ["number", "basic", "essential"],
    difficulty: 1
  },
  {
    id: "v043",
    spanish: "seis",
    dutch: "zes",
    phonetic: "sejs",
    category: "numbers",
    week: 2,
    lesson: 4,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Necesitamos seis sillas.",
      dutch: "We hebben zes stoelen nodig."
    },
    tags: ["number", "basic", "essential"],
    difficulty: 1
  },
  {
    id: "v044",
    spanish: "siete",
    dutch: "zeven",
    phonetic: "SJEE-te",
    category: "numbers",
    week: 2,
    lesson: 4,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "El restaurante abre a las siete.",
      dutch: "Het restaurant opent om zeven uur."
    },
    tags: ["number", "basic", "essential"],
    difficulty: 1
  },
  {
    id: "v045",
    spanish: "ocho",
    dutch: "acht",
    phonetic: "O-tsjo",
    category: "numbers",
    week: 2,
    lesson: 4,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "La reserva es para las ocho.",
      dutch: "De reservering is voor acht uur."
    },
    tags: ["number", "basic", "essential"],
    difficulty: 1
  },
  {
    id: "v046",
    spanish: "nueve",
    dutch: "negen",
    phonetic: "NWEE-be",
    category: "numbers",
    week: 2,
    lesson: 4,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Son nueve euros con cincuenta.",
      dutch: "Het is negen euro vijftig."
    },
    tags: ["number", "basic", "essential"],
    difficulty: 1
  },
  {
    id: "v047",
    spanish: "diez",
    dutch: "tien",
    phonetic: "dies",
    category: "numbers",
    week: 2,
    lesson: 4,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Cerramos a las diez de la noche.",
      dutch: "We sluiten om tien uur 's avonds."
    },
    tags: ["number", "basic", "essential"],
    difficulty: 1
  },

  // Week 2, Lesson 5: Numbers 11-20
  {
    id: "v048",
    spanish: "once",
    dutch: "elf",
    phonetic: "ON-se",
    category: "numbers",
    week: 2,
    lesson: 5,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Son once euros.",
      dutch: "Het is elf euro."
    },
    tags: ["number", "intermediate", "essential"],
    difficulty: 1
  },
  {
    id: "v049",
    spanish: "doce",
    dutch: "twaalf",
    phonetic: "DO-se",
    category: "numbers",
    week: 2,
    lesson: 5,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Tenemos doce mesas disponibles.",
      dutch: "We hebben twaalf tafels beschikbaar."
    },
    tags: ["number", "intermediate", "essential"],
    difficulty: 1
  },
  {
    id: "v050",
    spanish: "trece",
    dutch: "dertien",
    phonetic: "TRE-se",
    category: "numbers",
    week: 2,
    lesson: 5,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "El precio es trece euros.",
      dutch: "De prijs is dertien euro."
    },
    tags: ["number", "intermediate"],
    difficulty: 1
  },
  {
    id: "v051",
    spanish: "catorce",
    dutch: "veertien",
    phonetic: "ka-TOR-se",
    category: "numbers",
    week: 2,
    lesson: 5,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Son catorce con cincuenta.",
      dutch: "Het is veertien vijftig."
    },
    tags: ["number", "intermediate"],
    difficulty: 1
  },
  {
    id: "v052",
    spanish: "quince",
    dutch: "vijftien",
    phonetic: "KIEN-se",
    category: "numbers",
    week: 2,
    lesson: 5,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Hay quince personas en la lista de espera.",
      dutch: "Er staan vijftien personen op de wachtlijst."
    },
    tags: ["number", "intermediate"],
    difficulty: 1
  },
  {
    id: "v053",
    spanish: "dieciséis",
    dutch: "zestien",
    phonetic: "die-si-SEJS",
    category: "numbers",
    week: 2,
    lesson: 5,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "El total es dieciséis euros.",
      dutch: "Het totaal is zestien euro."
    },
    tags: ["number", "intermediate"],
    difficulty: 2
  },
  {
    id: "v054",
    spanish: "diecisiete",
    dutch: "zeventien",
    phonetic: "die-si-SJEE-te",
    category: "numbers",
    week: 2,
    lesson: 5,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Tenemos diecisiete reservas esta noche.",
      dutch: "We hebben zeventien reserveringen vanavond."
    },
    tags: ["number", "intermediate"],
    difficulty: 2
  },
  {
    id: "v055",
    spanish: "dieciocho",
    dutch: "achttien",
    phonetic: "die-si-O-tsjo",
    category: "numbers",
    week: 2,
    lesson: 5,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Son dieciocho euros con veinte céntimos.",
      dutch: "Het is achttien euro en twintig cent."
    },
    tags: ["number", "intermediate"],
    difficulty: 2
  },
  {
    id: "v056",
    spanish: "diecinueve",
    dutch: "negentien",
    phonetic: "die-si-NWEE-be",
    category: "numbers",
    week: 2,
    lesson: 5,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "La mesa diecinueve está lista.",
      dutch: "Tafel negentien is klaar."
    },
    tags: ["number", "intermediate"],
    difficulty: 2
  },
  {
    id: "v057",
    spanish: "veinte",
    dutch: "twintig",
    phonetic: "BEJN-te",
    category: "numbers",
    week: 2,
    lesson: 5,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "El plato del día cuesta veinte euros.",
      dutch: "Het dagmenu kost twintig euro."
    },
    tags: ["number", "intermediate", "essential"],
    difficulty: 1
  },

  // ============================================================
  // WEEK 3 - Het Restaurant (Restaurant Basics)
  // ============================================================

  // Week 3, Lesson 1: Restaurant Furniture & Space
  {
    id: "v058",
    spanish: "el restaurante",
    dutch: "het restaurant",
    phonetic: "el res-tau-RAN-te",
    category: "restaurant",
    week: 3,
    lesson: 1,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Bienvenido a nuestro restaurante.",
      dutch: "Welkom in ons restaurant."
    },
    tags: ["place", "hospitality", "essential"],
    difficulty: 1
  },
  {
    id: "v059",
    spanish: "la mesa",
    dutch: "de tafel",
    phonetic: "la MEE-sa",
    category: "restaurant",
    week: 3,
    lesson: 1,
    gender: "f",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Su mesa está preparada.",
      dutch: "Uw tafel is klaar."
    },
    tags: ["furniture", "essential", "hospitality"],
    difficulty: 1
  },
  {
    id: "v060",
    spanish: "la silla",
    dutch: "de stoel",
    phonetic: "la SIE-ja",
    category: "restaurant",
    week: 3,
    lesson: 1,
    gender: "f",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "¿Necesita una silla más?",
      dutch: "Heeft u nog een stoel nodig?"
    },
    tags: ["furniture", "basic", "hospitality"],
    difficulty: 1
  },
  {
    id: "v061",
    spanish: "el menú / la carta",
    dutch: "het menu / de kaart",
    phonetic: "el me-NOE / la KAR-ta",
    category: "restaurant",
    week: 3,
    lesson: 1,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Aquí tiene el menú. Tómese su tiempo.",
      dutch: "Hier is het menu. Neemt u rustig de tijd."
    },
    tags: ["essential", "hospitality", "service"],
    difficulty: 1
  },
  {
    id: "v062",
    spanish: "la terraza",
    dutch: "het terras",
    phonetic: "la te-RRA-sa",
    category: "restaurant",
    week: 3,
    lesson: 1,
    gender: "f",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "¿Prefiere sentarse en la terraza?",
      dutch: "Wilt u liever op het terras zitten?"
    },
    tags: ["place", "hospitality", "outdoor"],
    difficulty: 1
  },

  // Week 3, Lesson 2: Welcoming Guests Phrases
  {
    id: "v063",
    spanish: "bienvenido al restaurante",
    dutch: "welkom in het restaurant",
    phonetic: "bien-be-NEE-do al res-tau-RAN-te",
    category: "phrases",
    week: 3,
    lesson: 2,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Buenas noches, bienvenido al restaurante.",
      dutch: "Goedenavond, welkom in het restaurant."
    },
    tags: ["hospitality", "greeting", "essential"],
    difficulty: 1
  },
  {
    id: "v064",
    spanish: "una mesa para dos",
    dutch: "een tafel voor twee",
    phonetic: "OE-na MEE-sa PA-ra dos",
    category: "phrases",
    week: 3,
    lesson: 2,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Buenas tardes, una mesa para dos, por favor.",
      dutch: "Goedemiddag, een tafel voor twee, alstublieft."
    },
    tags: ["hospitality", "seating", "essential"],
    difficulty: 1
  },
  {
    id: "v065",
    spanish: "por aquí, por favor",
    dutch: "deze kant op, alstublieft",
    phonetic: "por a-KIE por fa-BOR",
    category: "phrases",
    week: 3,
    lesson: 2,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Por aquí, por favor. Les acompaño a su mesa.",
      dutch: "Deze kant op, alstublieft. Ik breng u naar uw tafel."
    },
    tags: ["hospitality", "service", "essential"],
    difficulty: 2
  },
  {
    id: "v066",
    spanish: "¿tiene reserva?",
    dutch: "heeft u een reservering?",
    phonetic: "TJEE-ne re-SER-ba",
    category: "phrases",
    week: 3,
    lesson: 2,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Buenas noches. ¿Tiene reserva?",
      dutch: "Goedenavond. Heeft u een reservering?"
    },
    tags: ["hospitality", "service", "essential"],
    difficulty: 2
  },

  // Week 3, Lesson 3: Drinkware & Containers
  {
    id: "v067",
    spanish: "el plato",
    dutch: "het bord",
    phonetic: "el PLA-to",
    category: "tableware",
    week: 3,
    lesson: 3,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Le retiro el plato, ¿ha terminado?",
      dutch: "Ik neem het bord weg, bent u klaar?"
    },
    tags: ["tableware", "essential", "service"],
    difficulty: 1
  },
  {
    id: "v068",
    spanish: "el vaso",
    dutch: "het glas (water)",
    phonetic: "el BA-so",
    category: "tableware",
    week: 3,
    lesson: 3,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "¿Le traigo un vaso de agua?",
      dutch: "Zal ik u een glas water brengen?"
    },
    tags: ["tableware", "basic", "drinks"],
    difficulty: 1
  },
  {
    id: "v069",
    spanish: "la copa",
    dutch: "het (wijn)glas",
    phonetic: "la KO-pa",
    category: "tableware",
    week: 3,
    lesson: 3,
    gender: "f",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "¿Desea una copa de vino tinto?",
      dutch: "Wilt u een glas rode wijn?"
    },
    tags: ["tableware", "drinks", "wine"],
    difficulty: 1
  },
  {
    id: "v070",
    spanish: "la taza",
    dutch: "het kopje",
    phonetic: "la TA-sa",
    category: "tableware",
    week: 3,
    lesson: 3,
    gender: "f",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "¿Le sirvo una taza de café?",
      dutch: "Zal ik u een kopje koffie inschenken?"
    },
    tags: ["tableware", "drinks", "coffee"],
    difficulty: 1
  },
  {
    id: "v071",
    spanish: "la botella",
    dutch: "de fles",
    phonetic: "la bo-TE-ja",
    category: "tableware",
    week: 3,
    lesson: 3,
    gender: "f",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "¿Desea una botella de agua con gas o sin gas?",
      dutch: "Wilt u een fles water met of zonder prik?"
    },
    tags: ["tableware", "drinks", "essential"],
    difficulty: 1
  },

  // Week 3, Lesson 4: Cutlery & Table Items
  {
    id: "v072",
    spanish: "el cuchillo",
    dutch: "het mes",
    phonetic: "el koe-TSJIE-jo",
    category: "tableware",
    week: 3,
    lesson: 4,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "¿Necesita otro cuchillo?",
      dutch: "Heeft u een ander mes nodig?"
    },
    tags: ["tableware", "cutlery", "essential"],
    difficulty: 1
  },
  {
    id: "v073",
    spanish: "el tenedor",
    dutch: "de vork",
    phonetic: "el te-ne-DOR",
    category: "tableware",
    week: 3,
    lesson: 4,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Aquí tiene un tenedor limpio.",
      dutch: "Hier is een schone vork."
    },
    tags: ["tableware", "cutlery", "essential"],
    difficulty: 1
  },
  {
    id: "v074",
    spanish: "la cuchara",
    dutch: "de lepel",
    phonetic: "la koe-TSJA-ra",
    category: "tableware",
    week: 3,
    lesson: 4,
    gender: "f",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Le traigo una cuchara para la sopa.",
      dutch: "Ik breng u een lepel voor de soep."
    },
    tags: ["tableware", "cutlery", "essential"],
    difficulty: 1
  },
  {
    id: "v075",
    spanish: "la servilleta",
    dutch: "het servet",
    phonetic: "la ser-bie-JE-ta",
    category: "tableware",
    week: 3,
    lesson: 4,
    gender: "f",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "¿Necesita más servilletas?",
      dutch: "Heeft u meer servetten nodig?"
    },
    tags: ["tableware", "table", "service"],
    difficulty: 1
  },
  {
    id: "v076",
    spanish: "el mantel",
    dutch: "het tafelkleed",
    phonetic: "el man-TEL",
    category: "tableware",
    week: 3,
    lesson: 4,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Voy a cambiar el mantel de su mesa.",
      dutch: "Ik ga het tafelkleed van uw tafel verwisselen."
    },
    tags: ["tableware", "table", "setup"],
    difficulty: 1
  },

  // Week 3, Lesson 5: People & Places in Restaurant
  {
    id: "v077",
    spanish: "el camarero / la camarera",
    dutch: "de ober / de serveerster",
    phonetic: "el ka-ma-RE-ro / la ka-ma-RE-ra",
    category: "restaurant",
    week: 3,
    lesson: 5,
    gender: null,
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "El camarero le atenderá enseguida.",
      dutch: "De ober helpt u zo meteen."
    },
    tags: ["people", "hospitality", "essential"],
    difficulty: 1
  },
  {
    id: "v078",
    spanish: "el/la cliente",
    dutch: "de klant / de gast",
    phonetic: "el/la kli-EN-te",
    category: "restaurant",
    week: 3,
    lesson: 5,
    gender: null,
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "El cliente siempre tiene la razón.",
      dutch: "De klant heeft altijd gelijk."
    },
    tags: ["people", "hospitality", "essential"],
    difficulty: 1
  },
  {
    id: "v079",
    spanish: "la cocina",
    dutch: "de keuken",
    phonetic: "la ko-SIE-na",
    category: "restaurant",
    week: 3,
    lesson: 5,
    gender: "f",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Voy a preguntar en la cocina.",
      dutch: "Ik ga het in de keuken vragen."
    },
    tags: ["place", "restaurant", "essential"],
    difficulty: 1
  },
  {
    id: "v080",
    spanish: "la barra",
    dutch: "de bar",
    phonetic: "la BA-rra",
    category: "restaurant",
    week: 3,
    lesson: 5,
    gender: "f",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "¿Prefiere sentarse en la barra?",
      dutch: "Wilt u liever aan de bar zitten?"
    },
    tags: ["place", "restaurant", "seating"],
    difficulty: 1
  },
  {
    id: "v081",
    spanish: "la entrada",
    dutch: "de ingang",
    phonetic: "la en-TRA-da",
    category: "restaurant",
    week: 3,
    lesson: 5,
    gender: "f",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Espere en la entrada, por favor.",
      dutch: "Wacht bij de ingang, alstublieft."
    },
    tags: ["place", "restaurant", "navigation"],
    difficulty: 1
  },

  // ============================================================
  // WEEK 4 - Getallen & Prijzen (Numbers & Prices)
  // ============================================================

  // Week 4, Lesson 1: Tens (20-60)
  {
    id: "v082",
    spanish: "veinte",
    dutch: "twintig",
    phonetic: "BEJN-te",
    category: "numbers",
    week: 4,
    lesson: 1,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Son veinte euros en total.",
      dutch: "Het is twintig euro in totaal."
    },
    tags: ["number", "tens", "essential"],
    difficulty: 1
  },
  {
    id: "v083",
    spanish: "treinta",
    dutch: "dertig",
    phonetic: "TREJN-ta",
    category: "numbers",
    week: 4,
    lesson: 1,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "El menú del día cuesta treinta euros.",
      dutch: "Het dagmenu kost dertig euro."
    },
    tags: ["number", "tens", "essential"],
    difficulty: 1
  },
  {
    id: "v084",
    spanish: "cuarenta",
    dutch: "veertig",
    phonetic: "kwa-REN-ta",
    category: "numbers",
    week: 4,
    lesson: 1,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "La botella de vino cuesta cuarenta euros.",
      dutch: "De fles wijn kost veertig euro."
    },
    tags: ["number", "tens", "essential"],
    difficulty: 1
  },
  {
    id: "v085",
    spanish: "cincuenta",
    dutch: "vijftig",
    phonetic: "sien-KWEN-ta",
    category: "numbers",
    week: 4,
    lesson: 1,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "El total es cincuenta euros.",
      dutch: "Het totaal is vijftig euro."
    },
    tags: ["number", "tens", "essential"],
    difficulty: 1
  },
  {
    id: "v086",
    spanish: "sesenta",
    dutch: "zestig",
    phonetic: "se-SEN-ta",
    category: "numbers",
    week: 4,
    lesson: 1,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "La cuenta es sesenta euros.",
      dutch: "De rekening is zestig euro."
    },
    tags: ["number", "tens", "essential"],
    difficulty: 1
  },

  // Week 4, Lesson 2: Tens (70-200)
  {
    id: "v087",
    spanish: "setenta",
    dutch: "zeventig",
    phonetic: "se-TEN-ta",
    category: "numbers",
    week: 4,
    lesson: 2,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "Son setenta euros con el postre.",
      dutch: "Het is zeventig euro met het dessert."
    },
    tags: ["number", "tens", "essential"],
    difficulty: 1
  },
  {
    id: "v088",
    spanish: "ochenta",
    dutch: "tachtig",
    phonetic: "o-TSJEN-ta",
    category: "numbers",
    week: 4,
    lesson: 2,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "La cena para dos fue ochenta euros.",
      dutch: "Het diner voor twee was tachtig euro."
    },
    tags: ["number", "tens", "essential"],
    difficulty: 1
  },
  {
    id: "v089",
    spanish: "noventa",
    dutch: "negentig",
    phonetic: "no-BEN-ta",
    category: "numbers",
    week: 4,
    lesson: 2,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "El vino especial cuesta noventa euros.",
      dutch: "De speciale wijn kost negentig euro."
    },
    tags: ["number", "tens", "essential"],
    difficulty: 1
  },
  {
    id: "v090",
    spanish: "cien",
    dutch: "honderd",
    phonetic: "sien",
    category: "numbers",
    week: 4,
    lesson: 2,
    gender: null,
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "El total es cien euros exactos.",
      dutch: "Het totaal is precies honderd euro."
    },
    tags: ["number", "hundred", "essential"],
    difficulty: 1
  },
  {
    id: "v091",
    spanish: "doscientos",
    dutch: "tweehonderd",
    phonetic: "dos-SIEN-tos",
    category: "numbers",
    week: 4,
    lesson: 2,
    gender: "m",
    partOfSpeech: "number",
    exampleSentence: {
      spanish: "La cuenta del grupo es doscientos euros.",
      dutch: "De rekening van de groep is tweehonderd euro."
    },
    tags: ["number", "hundred", "advanced"],
    difficulty: 2
  },

  // Week 4, Lesson 3: Asking About Prices
  {
    id: "v092",
    spanish: "¿cuánto cuesta?",
    dutch: "hoeveel kost het?",
    phonetic: "KWAN-to KWES-ta",
    category: "phrases",
    week: 4,
    lesson: 3,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "Perdón, ¿cuánto cuesta el plato del día?",
      dutch: "Pardon, hoeveel kost het dagmenu?"
    },
    tags: ["price", "question", "essential"],
    difficulty: 2
  },
  {
    id: "v093",
    spanish: "el euro",
    dutch: "de euro",
    phonetic: "el EW-ro",
    category: "restaurant",
    week: 4,
    lesson: 3,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Son quince euros con cincuenta céntimos.",
      dutch: "Het is vijftien euro en vijftig cent."
    },
    tags: ["money", "currency", "essential"],
    difficulty: 1
  },
  {
    id: "v094",
    spanish: "el céntimo",
    dutch: "de cent",
    phonetic: "el SEN-ti-mo",
    category: "restaurant",
    week: 4,
    lesson: 3,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Son veinte euros y cincuenta céntimos.",
      dutch: "Het is twintig euro en vijftig cent."
    },
    tags: ["money", "currency", "essential"],
    difficulty: 1
  },
  {
    id: "v095",
    spanish: "el precio",
    dutch: "de prijs",
    phonetic: "el PRE-sio",
    category: "restaurant",
    week: 4,
    lesson: 3,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Los precios incluyen IVA.",
      dutch: "De prijzen zijn inclusief btw."
    },
    tags: ["money", "price", "essential"],
    difficulty: 1
  },
  {
    id: "v096",
    spanish: "caro / barato",
    dutch: "duur / goedkoop",
    phonetic: "KA-ro / ba-RA-to",
    category: "restaurant",
    week: 4,
    lesson: 3,
    gender: null,
    partOfSpeech: "adjective",
    exampleSentence: {
      spanish: "Este vino no es caro, es bastante barato.",
      dutch: "Deze wijn is niet duur, het is vrij goedkoop."
    },
    tags: ["price", "description", "useful"],
    difficulty: 2
  },

  // Week 4, Lesson 4: Paying the Bill
  {
    id: "v097",
    spanish: "la cuenta",
    dutch: "de rekening",
    phonetic: "la KWEN-ta",
    category: "restaurant",
    week: 4,
    lesson: 4,
    gender: "f",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "La cuenta, por favor.",
      dutch: "De rekening, alstublieft."
    },
    tags: ["payment", "essential", "hospitality"],
    difficulty: 1
  },
  {
    id: "v098",
    spanish: "pagar",
    dutch: "betalen",
    phonetic: "pa-GAR",
    category: "restaurant",
    week: 4,
    lesson: 4,
    gender: null,
    partOfSpeech: "verb",
    exampleSentence: {
      spanish: "¿Dónde puedo pagar?",
      dutch: "Waar kan ik betalen?"
    },
    tags: ["payment", "action", "essential"],
    difficulty: 1
  },
  {
    id: "v099",
    spanish: "cobrar",
    dutch: "afrekenen / incasseren",
    phonetic: "ko-BRAR",
    category: "restaurant",
    week: 4,
    lesson: 4,
    gender: null,
    partOfSpeech: "verb",
    exampleSentence: {
      spanish: "Le cobro en la caja, por favor.",
      dutch: "Ik reken af bij de kassa, alstublieft."
    },
    tags: ["payment", "action", "service"],
    difficulty: 2
  },
  {
    id: "v100",
    spanish: "el cambio",
    dutch: "het wisselgeld",
    phonetic: "el KAM-bio",
    category: "restaurant",
    week: 4,
    lesson: 4,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Aquí tiene su cambio. Gracias.",
      dutch: "Hier is uw wisselgeld. Dank u."
    },
    tags: ["payment", "money", "service"],
    difficulty: 1
  },
  {
    id: "v101",
    spanish: "la propina",
    dutch: "de fooi",
    phonetic: "la pro-PIE-na",
    category: "restaurant",
    week: 4,
    lesson: 4,
    gender: "f",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Quédese con la propina, por favor.",
      dutch: "Houd de fooi maar, alstublieft."
    },
    tags: ["payment", "money", "hospitality"],
    difficulty: 2
  },

  // Week 4, Lesson 5: Payment Methods
  {
    id: "v102",
    spanish: "el total",
    dutch: "het totaal",
    phonetic: "el to-TAL",
    category: "restaurant",
    week: 4,
    lesson: 5,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "El total de su cuenta es cuarenta y cinco euros.",
      dutch: "Het totaal van uw rekening is vijfenveertig euro."
    },
    tags: ["payment", "amount", "essential"],
    difficulty: 1
  },
  {
    id: "v103",
    spanish: "con tarjeta",
    dutch: "met pinpas / met kaart",
    phonetic: "kon tar-CHE-ta",
    category: "phrases",
    week: 4,
    lesson: 5,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "¿Puedo pagar con tarjeta?",
      dutch: "Kan ik met pinpas betalen?"
    },
    tags: ["payment", "method", "essential"],
    difficulty: 2
  },
  {
    id: "v104",
    spanish: "en efectivo",
    dutch: "contant",
    phonetic: "en e-fek-TIE-bo",
    category: "phrases",
    week: 4,
    lesson: 5,
    gender: null,
    partOfSpeech: "phrase",
    exampleSentence: {
      spanish: "¿Paga con tarjeta o en efectivo?",
      dutch: "Betaalt u met kaart of contant?"
    },
    tags: ["payment", "method", "essential"],
    difficulty: 2
  },
  {
    id: "v105",
    spanish: "el recibo",
    dutch: "het bonnetje / de bon",
    phonetic: "el re-SIE-bo",
    category: "restaurant",
    week: 4,
    lesson: 5,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "¿Desea el recibo?",
      dutch: "Wilt u het bonnetje?"
    },
    tags: ["payment", "receipt", "service"],
    difficulty: 2
  },
  {
    id: "v106",
    spanish: "el IVA",
    dutch: "de btw",
    phonetic: "el IE-ba",
    category: "restaurant",
    week: 4,
    lesson: 5,
    gender: "m",
    partOfSpeech: "noun",
    exampleSentence: {
      spanish: "Todos los precios incluyen el IVA.",
      dutch: "Alle prijzen zijn inclusief btw."
    },
    tags: ["payment", "tax", "formal"],
    difficulty: 2
  }
];
