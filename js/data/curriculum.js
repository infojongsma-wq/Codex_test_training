// Curriculum structure: 30 weeks of hospitality Spanish

export const CURRICULUM = [
  // === FASE 1: BASIS (Week 1-5) ===
  {
    id: 1,
    title: 'Welkom & Hola',
    subtitle: 'Eerste kennismaking',
    description: 'Leer de basisbegroetingen en stel jezelf voor in het Spaans.',
    icon: '👋',
    lessons: [
      {
        id: 1,
        title: 'Begroetingen',
        description: 'Hola, buenos días, buenas tardes...',
        estimatedMinutes: 5,
        vocabularyIds: ['v001', 'v002', 'v003', 'v004', 'v005']
      },
      {
        id: 2,
        title: 'Beleefdheid basis',
        description: 'Por favor, gracias, de nada...',
        estimatedMinutes: 5,
        vocabularyIds: ['v006', 'v007', 'v008', 'v009', 'v010']
      },
      {
        id: 3,
        title: 'Jezelf voorstellen',
        description: 'Me llamo..., soy de..., mucho gusto',
        estimatedMinutes: 5,
        vocabularyIds: ['v011', 'v012', 'v013', 'v014', 'v015']
      },
      {
        id: 4,
        title: 'Ja, nee en sorry',
        description: 'Sí, no, vale, lo siento...',
        estimatedMinutes: 5,
        vocabularyIds: ['v016', 'v017', 'v018', 'v019', 'v020']
      },
      {
        id: 5,
        title: 'Afscheid nemen',
        description: 'Hasta luego, adiós, buen día...',
        estimatedMinutes: 5,
        vocabularyIds: ['v021', 'v022', 'v023', 'v024', 'v025']
      },
      {
        id: 6,
        title: 'Week 1 Herhaling',
        description: 'Alles van deze week oefenen!',
        estimatedMinutes: 6,
        vocabularyIds: ['v001', 'v002', 'v003', 'v006', 'v007', 'v011', 'v016', 'v021'],
        isReview: true
      }
    ]
  },
  {
    id: 2,
    title: 'Beleefdheden',
    subtitle: 'Beleefdheidsvormen',
    description: 'Leer formeel en informeel communiceren en de eerste getallen.',
    icon: '🤝',
    lessons: [
      {
        id: 1,
        title: 'Formeel & informeel',
        description: 'Usted vs tú, ¿cómo está?',
        estimatedMinutes: 5,
        vocabularyIds: ['v025', 'v026', 'v027', 'v028']
      },
      {
        id: 2,
        title: 'Hoe gaat het?',
        description: 'Bien, muy bien, regular, mal...',
        estimatedMinutes: 5,
        vocabularyIds: ['v029', 'v030', 'v031', 'v032', 'v033']
      },
      {
        id: 3,
        title: 'Beleefde uitdrukkingen',
        description: 'Con permiso, no se preocupe...',
        estimatedMinutes: 5,
        vocabularyIds: ['v034', 'v035', 'v036', 'v037']
      },
      {
        id: 4,
        title: 'Getallen 1-10',
        description: 'Uno, dos, tres, cuatro, cinco...',
        estimatedMinutes: 5,
        vocabularyIds: ['v038', 'v039', 'v040', 'v041', 'v042', 'v043', 'v044', 'v045', 'v046', 'v047']
      },
      {
        id: 5,
        title: 'Getallen 11-20',
        description: 'Once, doce, trece...',
        estimatedMinutes: 5,
        vocabularyIds: ['v048', 'v049', 'v050', 'v051', 'v052', 'v053', 'v054', 'v055', 'v056', 'v057']
      },
      {
        id: 6,
        title: 'Week 2 Herhaling',
        description: 'Alles van deze week oefenen!',
        estimatedMinutes: 6,
        vocabularyIds: ['v025', 'v029', 'v034', 'v038', 'v039', 'v048'],
        isReview: true
      }
    ]
  },
  {
    id: 3,
    title: 'Het Restaurant',
    subtitle: 'De basis',
    description: 'Leer de belangrijkste woorden en zinnen voor in het restaurant.',
    icon: '🍽️',
    lessons: [
      {
        id: 1,
        title: 'Het restaurant',
        description: 'Restaurante, mesa, silla, menú...',
        estimatedMinutes: 5,
        vocabularyIds: ['v058', 'v059', 'v060', 'v061', 'v062']
      },
      {
        id: 2,
        title: 'Gasten ontvangen',
        description: 'Bienvenido, una mesa para dos...',
        estimatedMinutes: 5,
        vocabularyIds: ['v063', 'v064', 'v065', 'v066']
      },
      {
        id: 3,
        title: 'Glaswerk & servies',
        description: 'Plato, vaso, copa, taza...',
        estimatedMinutes: 5,
        vocabularyIds: ['v067', 'v068', 'v069', 'v070', 'v071']
      },
      {
        id: 4,
        title: 'Bestek & tafel',
        description: 'Cuchillo, tenedor, cuchara...',
        estimatedMinutes: 5,
        vocabularyIds: ['v072', 'v073', 'v074', 'v075', 'v076']
      },
      {
        id: 5,
        title: 'Personeel & ruimtes',
        description: 'Camarero, cliente, cocina...',
        estimatedMinutes: 5,
        vocabularyIds: ['v077', 'v078', 'v079', 'v080', 'v081']
      },
      {
        id: 6,
        title: 'Week 3 Herhaling',
        description: 'Alles van deze week oefenen!',
        estimatedMinutes: 6,
        vocabularyIds: ['v058', 'v063', 'v067', 'v072', 'v077'],
        isReview: true
      }
    ]
  },
  {
    id: 4,
    title: 'Getallen & Prijzen',
    subtitle: 'Nummers en afrekenen',
    description: 'Leer tellen tot 100, prijzen noemen en afrekenen.',
    icon: '💰',
    lessons: [
      {
        id: 1,
        title: 'Getallen 20-60',
        description: 'Veinte, treinta, cuarenta...',
        estimatedMinutes: 5,
        vocabularyIds: ['v082', 'v083', 'v084', 'v085', 'v086']
      },
      {
        id: 2,
        title: 'Getallen 70-200',
        description: 'Setenta, ochenta, noventa, cien...',
        estimatedMinutes: 5,
        vocabularyIds: ['v087', 'v088', 'v089', 'v090', 'v091']
      },
      {
        id: 3,
        title: 'Prijzen & kosten',
        description: '¿Cuánto cuesta?, euro, céntimo...',
        estimatedMinutes: 5,
        vocabularyIds: ['v092', 'v093', 'v094', 'v095', 'v096']
      },
      {
        id: 4,
        title: 'De rekening',
        description: 'La cuenta, pagar, cobrar...',
        estimatedMinutes: 5,
        vocabularyIds: ['v097', 'v098', 'v099', 'v100', 'v101']
      },
      {
        id: 5,
        title: 'Betaalmethoden',
        description: 'Con tarjeta, en efectivo, recibo...',
        estimatedMinutes: 5,
        vocabularyIds: ['v102', 'v103', 'v104', 'v105', 'v106']
      },
      {
        id: 6,
        title: 'Week 4 Herhaling',
        description: 'Alles van deze week oefenen!',
        estimatedMinutes: 6,
        vocabularyIds: ['v082', 'v087', 'v092', 'v097', 'v102'],
        isReview: true
      }
    ]
  },

  // === FASE 2-6: Structure only (content to be added later) ===
  {
    id: 5, title: 'Dagen & Tijden', subtitle: 'Tijd en planning', description: 'Leer dagen, maanden, tijden en reserveringen.', icon: '⏰',
    lessons: [
      { id: 1, title: 'Dagen van de week', description: 'Lunes, martes, miércoles...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Maanden', description: 'Enero, febrero, marzo...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Tijdstippen', description: '¿Qué hora es?, a las...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Reserveringen', description: 'Reserva, a nombre de...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Planning', description: 'Hoy, mañana, esta semana...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 5 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  {
    id: 6, title: 'Dranken Bestellen', subtitle: 'De drankkaart', description: 'Leer drankbestellingen opnemen.', icon: '🍷',
    lessons: [
      { id: 1, title: 'Water & frisdrank', description: 'Agua, refresco, zumo...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Bier & wijn', description: 'Cerveza, vino tinto/blanco...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Koffie & thee', description: 'Café, té, cortado...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Bestellingen opnemen', description: '¿Qué desea beber?', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Extra\'s', description: 'Con hielo, sin gas...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 6 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  {
    id: 7, title: 'Eten Bestellen', subtitle: 'Bestellingen opnemen', description: 'Leer eetbestellingen opnemen van gasten.', icon: '📝',
    lessons: [
      { id: 1, title: 'Bestelling opnemen', description: '¿Qué van a tomar?', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Voor- en hoofdgerecht', description: 'De primero, de segundo...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Klantwensen', description: 'Para mí, yo quiero...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Speciale wensen', description: 'Sin sal, bien hecho...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Serveren', description: 'Aquí tiene, ¡que aproveche!', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 7 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  {
    id: 8, title: 'Menu: Vlees & Vis', subtitle: 'De menukaart', description: 'Leer vlees- en vissoorten en bereidingswijzen.', icon: '🥩',
    lessons: [
      { id: 1, title: 'Vlees', description: 'Pollo, cerdo, ternera...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Vis & zeevruchten', description: 'Pescado, gambas, pulpo...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Bereidingswijzen', description: 'A la plancha, frito, al horno...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Smaken beschrijven', description: 'Delicioso, picante, dulce...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Gerechten aanbevelen', description: 'Le recomiendo...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 8 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 9, title: 'Groenten & Bijgerechten', subtitle: 'Salades en meer', description: 'Leer groenten, salades en bijgerechten.', icon: '🥗',
    lessons: [
      { id: 1, title: 'Groenten', description: 'Tomate, lechuga, cebolla...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Bijgerechten', description: 'Patatas fritas, arroz, pan...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Salades', description: 'Ensalada mixta, césar...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Ingrediënten noemen', description: 'Lleva..., contiene...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Tapas beschrijven', description: 'Típico, casero, fresco...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 9 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 10, title: 'Allergieën & Dieet', subtitle: 'Speciale wensen', description: 'Leer omgaan met allergieën en dieetwensen.', icon: '⚠️',
    lessons: [
      { id: 1, title: 'Allergieën', description: 'Alergia, alérgico a...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Allergenen', description: 'Gluten, lactosa, frutos secos...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Dieetwensen', description: 'Vegetariano, vegano...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Navragen', description: '¿Este plato lleva...?', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Alternatieven bieden', description: 'Le puedo ofrecer...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 10 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 11, title: 'Aanbevelingen', subtitle: 'Suggesties doen', description: 'Leer gerechten en dranken aanbevelen.', icon: '⭐',
    lessons: [
      { id: 1, title: 'Aanbevelen', description: 'Le recomiendo, le sugiero...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Dagschotel', description: 'El plato del día es...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Specialiteiten', description: 'Especialidad de la casa...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Beschrijvingen', description: 'Casero, fresco, típico...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Combinaties', description: 'Combina bien con...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 11 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 12, title: 'De Rekening', subtitle: 'Afrekenen', description: 'Leer alles over afrekenen en betalen.', icon: '💳',
    lessons: [
      { id: 1, title: 'De rekening vragen', description: 'La cuenta, por favor...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Betaalmethoden', description: 'Efectivo, tarjeta, bizum...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Splitsen', description: 'Por separado, juntos...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Fooi & wisselgeld', description: 'Propina, cambio...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Factuur', description: 'Factura, recibo, IVA...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 12 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 13, title: 'Aanwijzingen', subtitle: 'Richtingen geven', description: 'Leer de weg wijzen in het restaurant en daarbuiten.', icon: '🧭',
    lessons: [
      { id: 1, title: 'Links en rechts', description: 'Izquierda, derecha, recto...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'In het restaurant', description: 'El baño, la terraza, la salida...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Locatiewoorden', description: 'Aquí, allí, al lado de...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Buiten het restaurant', description: 'La playa, el centro...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Vervoer', description: 'Taxi, autobús, andando...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 13 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 14, title: 'Reserveringen', subtitle: 'Aan de telefoon', description: 'Leer telefonische reserveringen afhandelen.', icon: '📞',
    lessons: [
      { id: 1, title: 'Reserveren', description: 'Quisiera reservar...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Details vragen', description: '¿Para cuántas personas?', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Datum & tijd', description: '¿Para qué día?, ¿a qué hora?', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Bevestigen', description: 'Confirmado, le esperamos...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Wijzigen & annuleren', description: 'Cancelar, modificar...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 14 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 15, title: 'Klachten Basis', subtitle: 'Kleine problemen', description: 'Leer omgaan met klachten en problemen.', icon: '😟',
    lessons: [
      { id: 1, title: 'Excuses maken', description: 'Lo siento, disculpe...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Klachten begrijpen', description: 'Está frío, no es lo que pedí...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Oplossingen bieden', description: 'Enseguida, le traigo otro...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Bestek & servies', description: 'Falta un tenedor...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Wachttijd', description: 'Un momento, ahora mismo...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 15 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 16, title: 'De Keuken', subtitle: 'Keukenterminologie', description: 'Leer keukentermen en -communicatie.', icon: '👨‍🍳',
    lessons: [
      { id: 1, title: 'Keukenapparatuur', description: 'Horno, sartén, nevera...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Keukenacties', description: 'Cortar, mezclar, hervir...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Ingrediënten', description: 'Aceite, sal, pimienta, ajo...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Bestellingen doorgeven', description: 'Comanda, marchando...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Temperatuur & staat', description: 'Caliente, frío, crudo...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 16 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 17, title: 'Het Team', subtitle: 'Collega\'s', description: 'Leer communiceren met je team.', icon: '👥',
    lessons: [
      { id: 1, title: 'Functies', description: 'Chef, camarero, barman...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Instructies geven', description: 'Necesito, puedes, hay que...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Teamcommunicatie', description: 'Marchando, oído, vamos...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Diensten', description: 'Turno, relevo, día libre...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Samenwerking', description: '¿Me puedes ayudar?', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 17 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 18, title: 'Small Talk: Weer', subtitle: 'Het weer & reizen', description: 'Leer smalltalk over weer en reizen.', icon: '☀️',
    lessons: [
      { id: 1, title: 'Het weer', description: 'Hace calor, llueve...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Reizen', description: '¿De dónde es?, primera vez...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Hobby\'s', description: '¿Le gusta...?', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Complimenten', description: '¡Qué bonito!, me encanta...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Afscheid smalltalk', description: 'Buen viaje, vuelva pronto...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 18 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 19, title: 'Lokale Tips', subtitle: 'Toeristeninfo', description: 'Leer toeristen tips geven over de omgeving.', icon: '🗺️',
    lessons: [
      { id: 1, title: 'Bezienswaardigheden', description: 'Museo, catedral, mercado...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Aanbevelingen', description: 'Le recomiendo visitar...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Afstanden', description: 'Está cerca, a cinco minutos...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Evenementen', description: 'Fiesta, festival, mercadillo...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Strand & natuur', description: 'La playa, la montaña...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 19 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 20, title: 'Ontbijt & Brunch', subtitle: 'Ochtendservice', description: 'Leer alles over ontbijtservice.', icon: '🥐',
    lessons: [
      { id: 1, title: 'Ontbijtproducten', description: 'Tostada, mermelada, huevos...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Koffiesoorten', description: 'Café con leche, cortado...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Buffet', description: 'Sírvase, puede repetir...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Brunch', description: 'Zumo, cereales, yogur...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Ontbijtservice', description: '¿Qué desea desayunar?', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 20 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 21, title: 'Tapas & Bar', subtitle: 'Bardienst', description: 'Leer tapas en barservice.', icon: '🫒',
    lessons: [
      { id: 1, title: 'Tapas', description: 'Tapa, ración, pincho...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Populaire tapas', description: 'Patatas bravas, tortilla...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Aan de bar', description: 'En la barra, ¿qué le pongo?', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Biersoorten', description: 'Caña, tubo, jarra...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Delen', description: 'Para compartir, tabla...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 21 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 22, title: 'Desserts & Koffie', subtitle: 'Nagerechten', description: 'Leer desserts en koffiecultuur.', icon: '🍮',
    lessons: [
      { id: 1, title: 'Desserts', description: 'Flan, helado, tarta...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Spaanse desserts', description: 'Churros, crema catalana...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Koffiecultuur', description: 'Café solo, cortado...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Digestieven', description: 'Copa, chupito, licor...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Na het eten', description: '¿Desean postre?, café...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 22 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 23, title: 'Evenementen', subtitle: 'Feesten & groepen', description: 'Leer evenementen en groepen bedienen.', icon: '🎉',
    lessons: [
      { id: 1, title: 'Vieringen', description: 'Cumpleaños, boda, aniversario...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Groepsservice', description: 'Menú de grupo, banquete...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Speciale verzoeken', description: 'Tarta especial, decoración...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Toosten', description: '¡Salud!, ¡Felicidades!', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Organisatie', description: 'Reservar salón, horario...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 23 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 24, title: 'Klachten Gevorderd', subtitle: 'Moeilijke situaties', description: 'Leer omgaan met serieuze klachten.', icon: '🛡️',
    lessons: [
      { id: 1, title: 'Serieuze klachten', description: 'No estoy satisfecho...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Verontschuldigen', description: 'Le pido disculpas...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Compensatie', description: 'Le ofrecemos, le invitamos...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Manager erbij halen', description: 'Voy a llamar al encargado...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Opvolging', description: 'Tomamos nota, lo solucionamos...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 24 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 25, title: 'Wijn & Dranken', subtitle: 'Gevorderd', description: 'Leer over wijn en geavanceerde drankkennis.', icon: '🍇',
    lessons: [
      { id: 1, title: 'Wijnsoorten', description: 'Tinto, blanco, rosado...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Wijn beschrijven', description: 'Seco, afrutado, con cuerpo...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Wijnservice', description: 'La carta de vinos, probar...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Cocktails', description: 'Gin tonic, mojito, sangría...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Wijn aanbevelen', description: 'Le sugiero un...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 25 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 26, title: 'Hygiëne & Veiligheid', subtitle: 'HACCP', description: 'Leer hygiëne- en veiligheidstermen.', icon: '🧼',
    lessons: [
      { id: 1, title: 'Schoonmaken', description: 'Limpiar, desinfectar...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Voedselveiligheid', description: 'Fecha de caducidad...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Bescherming', description: 'Guantes, delantal...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Noodgevallen', description: 'Salida de emergencia...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Waarschuwingen', description: 'Cuidado, suelo mojado...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 26 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 27, title: 'Cultuur & Etiquette', subtitle: 'Spaanse gewoonten', description: 'Leer over Spaanse eetcultuur en gewoonten.', icon: '🇪🇸',
    lessons: [
      { id: 1, title: 'Eettijden', description: 'Horario español, sobremesa...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Tafelmanieren', description: 'Buen provecho, salud...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Fooicultuur', description: 'La voluntad, propina...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Feestdagen', description: 'Navidad, Semana Santa...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Regionale verschillen', description: 'Tapas, pintxos, raciones...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 27 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 28, title: 'Het Hotel', subtitle: 'Receptie & service', description: 'Leer hotelreceptie en -service.', icon: '🏨',
    lessons: [
      { id: 1, title: 'Inchecken', description: 'Reserva, pasaporte, firma...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 2, title: 'Kamers', description: 'Habitación, individual, doble...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 3, title: 'Faciliteiten', description: 'Wifi, ascensor, piscina...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 4, title: 'Roomservice', description: 'Servicio de habitaciones...', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 5, title: 'Uitchecken', description: 'La factura, ¿fue todo bien?', estimatedMinutes: 5, vocabularyIds: [] },
      { id: 6, title: 'Week 28 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 29, title: 'Alles Samen', subtitle: 'Simulaties', description: 'Complete service-simulaties van begin tot eind.', icon: '🎭',
    lessons: [
      { id: 1, title: 'Complete restaurantservice', description: 'Van begroeting tot afscheid', estimatedMinutes: 6, vocabularyIds: [] },
      { id: 2, title: 'Moeilijke gast', description: 'Klachten en oplossingen', estimatedMinutes: 6, vocabularyIds: [] },
      { id: 3, title: 'Groepsreservering', description: 'Telefoon tot service', estimatedMinutes: 6, vocabularyIds: [] },
      { id: 4, title: 'Barservice', description: 'Tapas en drankjes', estimatedMinutes: 6, vocabularyIds: [] },
      { id: 5, title: 'Gemixte oefeningen', description: 'Alles door elkaar!', estimatedMinutes: 6, vocabularyIds: [] },
      { id: 6, title: 'Week 29 Herhaling', description: 'Alles van deze week oefenen!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  },
  { id: 30, title: 'Klaar voor Stage!', subtitle: 'Eindreview', description: 'Je bent klaar voor je stage in Spanje!', icon: '🎓',
    lessons: [
      { id: 1, title: 'Begroetingen & beleefdheid', description: 'Eindtoets basis', estimatedMinutes: 6, vocabularyIds: [] },
      { id: 2, title: 'Restaurant & menu', description: 'Eindtoets menu & service', estimatedMinutes: 6, vocabularyIds: [] },
      { id: 3, title: 'Getallen & betalen', description: 'Eindtoets getallen', estimatedMinutes: 6, vocabularyIds: [] },
      { id: 4, title: 'Klachten & problemen', description: 'Eindtoets problemen', estimatedMinutes: 6, vocabularyIds: [] },
      { id: 5, title: 'Alles samen', description: 'Grote eindtoets!', estimatedMinutes: 6, vocabularyIds: [] },
      { id: 6, title: 'Afstuderen!', description: 'Gefeliciteerd, je bent klaar!', estimatedMinutes: 6, vocabularyIds: [], isReview: true }
    ]
  }
];

export function getWeek(weekId) {
  return CURRICULUM.find(w => w.id === weekId);
}

export function getLesson(weekId, lessonId) {
  const week = getWeek(weekId);
  if (!week) return null;
  return week.lessons.find(l => l.id === lessonId);
}

export function getTotalLessons() {
  return CURRICULUM.reduce((sum, week) => sum + week.lessons.length, 0);
}
