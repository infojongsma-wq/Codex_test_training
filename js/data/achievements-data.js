// Badge and achievement definitions

export const ACHIEVEMENTS = [
  // === Progress Badges ===
  {
    id: 'eerste_stap',
    name: 'Eerste Stap',
    description: 'Je eerste les afgerond!',
    icon: '🎯',
    category: 'progress',
    condition: { type: 'lessons_completed', threshold: 1 }
  },
  {
    id: 'vijf_lessen',
    name: 'Op Dreef',
    description: '5 lessen afgerond!',
    icon: '📚',
    category: 'progress',
    condition: { type: 'lessons_completed', threshold: 5 }
  },
  {
    id: 'weekkampioen',
    name: 'Weekkampioen',
    description: 'Een complete week afgerond!',
    icon: '🏆',
    category: 'progress',
    condition: { type: 'week_completed', threshold: 1 }
  },
  {
    id: 'halverwege',
    name: 'Halverwege',
    description: '50% van het curriculum afgerond!',
    icon: '⭐',
    category: 'progress',
    condition: { type: 'overall_progress', threshold: 50 }
  },
  {
    id: 'afgestudeerd',
    name: 'Afgestudeerd',
    description: 'Het volledige curriculum afgerond!',
    icon: '🎓',
    category: 'progress',
    condition: { type: 'overall_progress', threshold: 100 }
  },

  // === Streak Badges ===
  {
    id: 'op_gang',
    name: 'Op Gang',
    description: '3 dagen achter elkaar geoefend!',
    icon: '🔥',
    category: 'streak',
    condition: { type: 'streak', threshold: 3 }
  },
  {
    id: 'doorzetter',
    name: 'Doorzetter',
    description: '7 dagen achter elkaar geoefend!',
    icon: '💪',
    category: 'streak',
    condition: { type: 'streak', threshold: 7 }
  },
  {
    id: 'constante_leerling',
    name: 'Constante Leerling',
    description: '14 dagen achter elkaar geoefend!',
    icon: '🌟',
    category: 'streak',
    condition: { type: 'streak', threshold: 14 }
  },
  {
    id: 'maandkampioen',
    name: 'Maandkampioen',
    description: '30 dagen achter elkaar geoefend!',
    icon: '👑',
    category: 'streak',
    condition: { type: 'streak', threshold: 30 }
  },
  {
    id: 'onverwoestbaar',
    name: 'Onverwoestbaar',
    description: '60 dagen achter elkaar geoefend!',
    icon: '🏅',
    category: 'streak',
    condition: { type: 'streak', threshold: 60 }
  },

  // === Skill Badges ===
  {
    id: 'woordmeester',
    name: 'Woordmeester',
    description: '100 Spaanse woorden geleerd!',
    icon: '📖',
    category: 'skill',
    condition: { type: 'words_learned', threshold: 100 }
  },
  {
    id: 'taalvirtuoos',
    name: 'Taalvirtuoos',
    description: '500 Spaanse woorden geleerd!',
    icon: '🎭',
    category: 'skill',
    condition: { type: 'words_learned', threshold: 500 }
  },
  {
    id: 'foutloos',
    name: 'Foutloos',
    description: '10 lessen zonder fouten afgerond!',
    icon: '💎',
    category: 'skill',
    condition: { type: 'perfect_lessons', threshold: 10 }
  },
  {
    id: 'snelle_leerling',
    name: 'Snelle Leerling',
    description: 'Een les in minder dan 3 minuten afgerond!',
    icon: '⚡',
    category: 'skill',
    condition: { type: 'fast_lesson', threshold: 180 }
  },
  {
    id: 'herhaalkampioen',
    name: 'Herhaalkampioen',
    description: '50 herhalingssessies voltooid!',
    icon: '🔄',
    category: 'skill',
    condition: { type: 'review_sessions', threshold: 50 }
  },
  {
    id: 'eerste_perfecte',
    name: 'Perfectionist',
    description: 'Je eerste perfecte les (0 fouten)!',
    icon: '✨',
    category: 'skill',
    condition: { type: 'perfect_lessons', threshold: 1 }
  },

  // === Topic Badges (per week) ===
  {
    id: 'week_1_complete',
    name: 'Gastvrij',
    description: 'Week 1 afgerond: Welkom & Hola!',
    icon: '👋',
    category: 'topic',
    condition: { type: 'specific_week', threshold: 1 }
  },
  {
    id: 'week_2_complete',
    name: 'Beleefd',
    description: 'Week 2 afgerond: Beleefdheden!',
    icon: '🤝',
    category: 'topic',
    condition: { type: 'specific_week', threshold: 2 }
  },
  {
    id: 'week_3_complete',
    name: 'Restaurantkenner',
    description: 'Week 3 afgerond: Het Restaurant!',
    icon: '🍽️',
    category: 'topic',
    condition: { type: 'specific_week', threshold: 3 }
  },
  {
    id: 'week_4_complete',
    name: 'Nummerkraker',
    description: 'Week 4 afgerond: Getallen & Prijzen!',
    icon: '💰',
    category: 'topic',
    condition: { type: 'specific_week', threshold: 4 }
  },
  {
    id: 'week_5_complete',
    name: 'Tijdmeester',
    description: 'Week 5 afgerond: Dagen & Tijden!',
    icon: '⏰',
    category: 'topic',
    condition: { type: 'specific_week', threshold: 5 }
  },
  {
    id: 'week_6_complete',
    name: 'Drankenexpert',
    description: 'Week 6 afgerond: Dranken!',
    icon: '🍷',
    category: 'topic',
    condition: { type: 'specific_week', threshold: 6 }
  },
  {
    id: 'week_7_complete',
    name: 'Bestelprofessional',
    description: 'Week 7 afgerond: Eten bestellen!',
    icon: '📝',
    category: 'topic',
    condition: { type: 'specific_week', threshold: 7 }
  },
  {
    id: 'week_8_complete',
    name: 'Menukenner',
    description: 'Week 8 afgerond: Vlees & Vis!',
    icon: '🥩',
    category: 'topic',
    condition: { type: 'specific_week', threshold: 8 }
  },

  // === Special Badges ===
  {
    id: 'vroege_vogel',
    name: 'Vroege Vogel',
    description: 'Geoefend vóór 8 uur \'s ochtends!',
    icon: '🐦',
    category: 'special',
    condition: { type: 'time_of_day', threshold: 'early' }
  },
  {
    id: 'nachtuil',
    name: 'Nachtuil',
    description: 'Geoefend na 23:00!',
    icon: '🦉',
    category: 'special',
    condition: { type: 'time_of_day', threshold: 'late' }
  },
  {
    id: 'dubbelaar',
    name: 'Dubbelaar',
    description: '2 lessen op één dag afgerond!',
    icon: '✌️',
    category: 'special',
    condition: { type: 'lessons_today', threshold: 2 }
  },
  {
    id: 'comeback',
    name: 'Comeback Kid',
    description: 'Teruggekomen na een pauze!',
    icon: '🦸',
    category: 'special',
    condition: { type: 'comeback', threshold: 3 }
  }
];

export const KUDOS_CORRECT = [
  'Goed gedaan! (¡Bien hecho!)',
  'Uitstekend! (¡Excelente!)',
  'Je bent een ster! (¡Eres una estrella!)',
  'Geweldig! (¡Genial!)',
  'Fantastisch! (¡Fantástico!)',
  'Zo gaat-ie goed! (¡Así se hace!)',
  'Top! (¡Estupendo!)',
  'Bravo! (¡Bravo!)',
  'Lekker bezig! (¡Sigue así!)',
  'Helemaal goed! (¡Perfecto!)',
  'Wat knap! (¡Qué listo/a!)',
  'Daar ga je! (¡Ahí va!)',
  'Je wordt steeds beter! (¡Mejoras cada día!)',
  'Olé! Dat was goed!',
  'Doorgaan zo! (¡Continúa así!)'
];

export const KUDOS_INCORRECT = [
  'Bijna! Probeer nog eens.',
  'Niet erg, oefening baart kunst!',
  'Volgende keer beter!',
  'Goed geprobeerd!',
  'Niet opgeven, je leert ervan!',
  'Foutjes maken mag, zo leer je!'
];

export const KUDOS_LESSON_COMPLETE = [
  'Geweldige les! Je Spaans wordt steeds beter!',
  'Weer een stap dichter bij je stage in Spanje!',
  'Fantastisch gedaan! Kom morgen terug voor meer!',
  'Trots op je! Elke les telt!',
  'Lekker bezig! Je gasten in Spanje zullen onder de indruk zijn!',
  'Goed gedaan! Je maakt echte vooruitgang!',
  'Super! Je vocabulaire groeit elke dag!'
];
