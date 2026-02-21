// Phrases and dialogues for lessons

export const PHRASES = [
  // Week 1 dialogues
  {
    id: 'p001',
    week: 1,
    lesson: 3,
    type: 'dialogue',
    context: 'Jezelf voorstellen aan een collega',
    lines: [
      { speaker: 'camarero', spanish: '¡Hola! Me llamo Carlos. Mucho gusto.', dutch: 'Hallo! Ik heet Carlos. Aangenaam.' },
      { speaker: 'cliente', spanish: '¡Hola! Me llamo Ana. Mucho gusto.', dutch: 'Hallo! Ik heet Ana. Aangenaam.' },
      { speaker: 'camarero', spanish: '¿De dónde eres?', dutch: 'Waar kom je vandaan?' },
      { speaker: 'cliente', spanish: 'Soy de Holanda.', dutch: 'Ik kom uit Nederland.' }
    ],
    vocabularyIds: ['v011', 'v012', 'v013']
  },
  {
    id: 'p002',
    week: 1,
    lesson: 5,
    type: 'dialogue',
    context: 'Afscheid nemen van een gast',
    lines: [
      { speaker: 'camarero', spanish: 'Gracias por su visita.', dutch: 'Bedankt voor uw bezoek.' },
      { speaker: 'cliente', spanish: 'Gracias, todo estaba muy bueno.', dutch: 'Bedankt, alles was erg lekker.' },
      { speaker: 'camarero', spanish: '¡Hasta luego! Que tenga un buen día.', dutch: 'Tot ziens! Fijne dag nog.' },
      { speaker: 'cliente', spanish: '¡Adiós!', dutch: 'Dag!' }
    ],
    vocabularyIds: ['v021', 'v022', 'v023', 'v024']
  },

  // Week 2 dialogues
  {
    id: 'p003',
    week: 2,
    lesson: 1,
    type: 'dialogue',
    context: 'Een gast begroeten (formeel)',
    lines: [
      { speaker: 'camarero', spanish: 'Buenas tardes. ¿Cómo está usted?', dutch: 'Goedemiddag. Hoe gaat het met u?' },
      { speaker: 'cliente', spanish: 'Muy bien, gracias. ¿Y usted?', dutch: 'Heel goed, dank u. En u?' },
      { speaker: 'camarero', spanish: 'Bien, gracias. Bienvenido al restaurante.', dutch: 'Goed, dank u. Welkom in het restaurant.' }
    ],
    vocabularyIds: ['v026', 'v027', 'v028']
  },
  {
    id: 'p004',
    week: 2,
    lesson: 3,
    type: 'dialogue',
    context: 'Beleefd reageren op een probleem',
    lines: [
      { speaker: 'cliente', spanish: 'Perdón, ¿puede ayudarme?', dutch: 'Pardon, kunt u mij helpen?' },
      { speaker: 'camarero', spanish: 'Por supuesto. No se preocupe.', dutch: 'Natuurlijk. Maakt u zich geen zorgen.' },
      { speaker: 'cliente', spanish: 'Muchas gracias. Es usted muy amable.', dutch: 'Heel erg bedankt. U bent erg vriendelijk.' },
      { speaker: 'camarero', spanish: 'De nada. Encantado de ayudarle.', dutch: 'Graag gedaan. Het is me een genoegen u te helpen.' }
    ],
    vocabularyIds: ['v033', 'v034', 'v035']
  },

  // Week 3 dialogues
  {
    id: 'p005',
    week: 3,
    lesson: 2,
    type: 'dialogue',
    context: 'Een gast welkom heten en naar de tafel brengen',
    lines: [
      { speaker: 'camarero', spanish: 'Buenas tardes. ¿Tiene reserva?', dutch: 'Goedemiddag. Heeft u een reservering?' },
      { speaker: 'cliente', spanish: 'No, no tenemos reserva. ¿Tienen una mesa para dos?', dutch: 'Nee, we hebben geen reservering. Heeft u een tafel voor twee?' },
      { speaker: 'camarero', spanish: 'Sí, por supuesto. Por aquí, por favor.', dutch: 'Ja, natuurlijk. Hierheen, alstublieft.' },
      { speaker: 'cliente', spanish: 'Gracias. ¿Podemos sentarnos en la terraza?', dutch: 'Dank u. Kunnen we op het terras zitten?' },
      { speaker: 'camarero', spanish: '¡Claro que sí! Aquí tienen el menú.', dutch: 'Natuurlijk! Hier is het menu.' }
    ],
    vocabularyIds: ['v046', 'v047', 'v048', 'v049', 'v050']
  },
  {
    id: 'p006',
    week: 3,
    lesson: 5,
    type: 'dialogue',
    context: 'Collega\'s in het restaurant',
    lines: [
      { speaker: 'camarero', spanish: 'Mesa cinco necesita un camarero.', dutch: 'Tafel vijf heeft een ober nodig.' },
      { speaker: 'cliente', spanish: 'Yo voy. ¿Ya han visto la carta?', dutch: 'Ik ga. Hebben ze de kaart al gezien?' },
      { speaker: 'camarero', spanish: 'Sí, creo que están listos para pedir.', dutch: 'Ja, ik denk dat ze klaar zijn om te bestellen.' }
    ],
    vocabularyIds: ['v061', 'v062', 'v063']
  },

  // Week 4 dialogues
  {
    id: 'p007',
    week: 4,
    lesson: 4,
    type: 'dialogue',
    context: 'De rekening vragen en betalen',
    lines: [
      { speaker: 'cliente', spanish: 'La cuenta, por favor.', dutch: 'De rekening, alstublieft.' },
      { speaker: 'camarero', spanish: 'Sí, enseguida. Son cuarenta y cinco euros.', dutch: 'Ja, meteen. Het is vijfenveertig euro.' },
      { speaker: 'cliente', spanish: '¿Puedo pagar con tarjeta?', dutch: 'Kan ik met pinpas betalen?' },
      { speaker: 'camarero', spanish: 'Sí, por supuesto. Aquí tiene el datáfono.', dutch: 'Ja, natuurlijk. Hier is het pinapparaat.' },
      { speaker: 'cliente', spanish: 'Gracias. Quédese con el cambio.', dutch: 'Dank u. Houd het wisselgeld maar.' }
    ],
    vocabularyIds: ['v081', 'v082', 'v083', 'v084', 'v085']
  }
];

export function getPhrasesForLesson(week, lesson) {
  return PHRASES.filter(p => p.week === week && p.lesson === lesson);
}

export function getPhraseById(id) {
  return PHRASES.find(p => p.id === id);
}
