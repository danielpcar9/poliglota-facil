(function (g) {
  g.POLIGLOTA_EXTRA = g.POLIGLOTA_EXTRA || {};
  g.POLIGLOTA_EXTRA.it = {
    cafeteria: {
      blanks: [
        { before: "Buonasera, vorrei un bicchiere d'", after: ', per favore.', options: ['conto', 'acqua', 'cornetto'], answer: 'acqua', es: 'Buenas tardes, quisiera un vaso de agua, por favor.', pron: 'buo-na-sé-ra, vo-rréi un bik-kié-re dá-cua, per fa-vó-re' },
        { before: 'Mi scusi, mi porta il ', after: ', per favore?', options: ['conto', 'passaporto', 'biglietto'], answer: 'conto', es: 'Disculpe, ¿me trae la cuenta, por favor?', pron: 'mi scú-si, mi pór-ta il cón-to, per fa-vó-re?' }
      ],
      builds: [
        { es: 'El cuernito está caliente y muy rico.', target: 'Il cornetto è caldo e molto buono.', words: ['Il', 'cornetto', 'è', 'caldo', 'e', 'molto', 'buono.'], distractors: ['domani', 'stazione'], pron: 'il cor-nét-to é cál-do e mól-to buó-no' },
        { es: 'Quisiera un café con poca leche.', target: 'Vorrei un caffè con poco latte.', words: ['Vorrei', 'un', 'caffè', 'con', 'poco', 'latte.'], distractors: ['chiave', 'ieri'], pron: 'vo-rréi un caf-fé con pó-co lát-te' }
      ],
      complexes: [
        { es: 'Mientras espero el café, miro a la gente en la plaza.', target: 'Mentre aspetto il caffè, guardo la gente nella piazza.', words: ['Mentre', 'aspetto', 'il', 'caffè,', 'guardo', 'la', 'gente', 'nella', 'piazza.'], distractors: ['medicina', 'treno'], pron: 'mén-tre as-pét-to il caf-fé, guár-do la yén-te nél-la piát-tsa', tip: 'mentre = mientras. Sirve cuando dos cosas pasan al mismo tiempo, sin prisa.' },
        { es: 'Es tarde, así que pago la cuenta y me voy al hotel.', target: 'È tardi, quindi pago il conto e vado in albergo.', words: ['È', 'tardi,', 'quindi', 'pago', 'il', 'conto', 'e', 'vado', 'in', 'albergo.'], distractors: ['sempre', 'formaggio'], pron: 'é tár-di, cuín-di pá-go il cón-to e vá-do in al-bér-go', tip: 'quindi = así que, por eso. Primero la razón y luego, con quindi, lo que uno hace.' }
      ]
    },
    mercado: {
      blanks: [
        { before: 'Compro il ', after: ' fresco ogni mattina.', options: ['prezzo', 'pane', 'treno'], answer: 'pane', es: 'Compro el pan fresco cada mañana.', pron: 'cóm-pro il pá-ne frés-co ó-ñi mat-tí-na' },
        { before: 'Mi dà una ', after: ' per la frutta, per favore?', options: ['chiave', 'ricetta', 'busta'], answer: 'busta', es: '¿Me da una bolsa para la fruta, por favor?', pron: 'mi dá ú-na bús-ta per la frút-ta, per fa-vó-re?' }
      ],
      builds: [
        { es: 'Estos jitomates están maduros y cuestan poco.', target: 'Questi pomodori sono maturi e costano poco.', words: ['Questi', 'pomodori', 'sono', 'maturi', 'e', 'costano', 'poco.'], distractors: ['albergo', 'notte'], pron: 'cués-ti po-mo-dó-ri só-no ma-tú-ri e cós-ta-no pó-co' },
        { es: 'El precio del queso está demasiado alto.', target: 'Il prezzo del formaggio è troppo alto.', words: ['Il', 'prezzo', 'del', 'formaggio', 'è', 'troppo', 'alto.'], distractors: ['domenica', 'sinistra'], pron: 'il prét-tso del for-má-yo é tróp-po ál-to' }
      ],
      complexes: [
        { es: 'Compro la fruta aquí porque está fresca y cuesta poco.', target: 'Compro la frutta qui perché è fresca e costa poco.', words: ['Compro', 'la', 'frutta', 'qui', 'perché', 'è', 'fresca', 'e', 'costa', 'poco.'], distractors: ['ieri', 'ospedale'], pron: 'cóm-pro la frút-ta cuí per-ké é frés-ca e cós-ta pó-co', tip: 'perché = porque. Después va el verbo normal, como en español: perché è fresca, porque está fresca.' },
        { es: 'Si el pan está caliente, compro dos para la cena.', target: 'Se il pane è caldo, ne compro due per la cena.', words: ['Se', 'il', 'pane', 'è', 'caldo,', 'ne', 'compro', 'due', 'per', 'la', 'cena.'], distractors: ['stazione', 'sempre'], pron: 'se il pá-ne é cál-do, ne cóm-pro dú-e per la ché-na', tip: 'se = si, el de la condición. Y ese ne chiquito quiere decir «de eso»: ne compro due, compro dos de esos.' }
      ]
    },
    hotel: {
      blanks: [
        { before: 'La mia ', after: ' è pesante, può aiutarmi?', options: ['valigia', 'colazione', 'febbre'], answer: 'valigia', es: 'Mi maleta está pesada, ¿puede ayudarme?', pron: 'la mí-a va-lí-ya é pe-sán-te, puó a-iu-tár-mi?' },
        { before: "Prendo l'", after: ' perché la camera è al terzo piano.', options: ['albergo', 'ascensore', 'autobus'], answer: 'ascensore', es: 'Tomo el elevador porque el cuarto está en el tercer piso.', pron: 'prén-do la-shen-só-re per-ké la cá-me-ra é al tér-tso piá-no' }
      ],
      builds: [
        { es: 'La llave del cuarto está en mi bolsa.', target: 'La chiave della camera è nella mia borsa.', words: ['La', 'chiave', 'della', 'camera', 'è', 'nella', 'mia', 'borsa.'], distractors: ['pomodori', 'domani'], pron: 'la kiá-ve dél-la cá-me-ra é nél-la mí-a bór-sa' },
        { es: 'Mi pasaporte está en el cuarto.', target: 'Il mio passaporto è in camera.', words: ['Il', 'mio', 'passaporto', 'è', 'in', 'camera.'], distractors: ['cornetto', 'ieri'], pron: 'il mí-o pas-sa-pór-to é in cá-me-ra' }
      ],
      complexes: [
        { es: 'Aunque estoy cansado, doy una caminata después del desayuno.', target: 'Anche se sono stanco, faccio una passeggiata dopo la colazione.', words: ['Anche', 'se', 'sono', 'stanco,', 'faccio', 'una', 'passeggiata', 'dopo', 'la', 'colazione.'], distractors: ['treno', 'uova'], pron: 'án-ke se só-no stán-co, fát-cho ú-na pas-se-yá-ta dó-po la co-la-tsió-ne', tip: 'anche se = aunque. Dos palabritas juntas y el verbo va normal, sin complicarse.' },
        { es: 'Cuando vuelvo al hotel, descanso una hora antes de la cena.', target: "Quando torno in albergo, riposo un'ora prima della cena.", words: ['Quando', 'torno', 'in', 'albergo,', 'riposo', "un'ora", 'prima', 'della', 'cena.'], distractors: ['formaggio', 'sempre'], pron: 'cuán-do tór-no in al-bér-go, ri-pó-so un-ó-ra prí-ma dél-la ché-na', tip: 'quando = cuando. Casi igual que en español; solo recuerde la q al principio.' }
      ]
    },
    doctor: {
      blanks: [
        { before: 'Ho la ', after: ' da due giorni e sono stanco.', options: ['chiave', 'febbre', 'mappa'], answer: 'febbre', es: 'Tengo fiebre desde hace dos días y estoy cansado.', pron: 'o la féb-bre da dú-e yór-ni e só-no stán-co' },
        { before: 'Il dottore mi ha dato una ', after: ' per la medicina.', options: ['busta', 'camera', 'ricetta'], answer: 'ricetta', es: 'El doctor me dio una receta para la medicina.', pron: 'il dot-tó-re mi a dá-to ú-na ri-chét-ta per la me-di-chí-na' }
      ],
      builds: [
        { es: '¿Dónde está el hospital más cercano, por favor?', target: "Dov'è l'ospedale più vicino, per favore?", words: ["Dov'è", "l'ospedale", 'più', 'vicino,', 'per', 'favore?'], distractors: ['quanto', 'domenica'], pron: 'do-vé los-pe-dá-le piú vi-chí-no, per fa-vó-re?' },
        { es: 'Hoy el dolor de espalda es más ligero.', target: 'Oggi il dolore alla schiena è più leggero.', words: ['Oggi', 'il', 'dolore', 'alla', 'schiena', 'è', 'più', 'leggero.'], distractors: ['cornetto', 'stazione'], pron: 'ó-yi il do-ló-re ál-la skié-na é piú le-yé-ro' }
      ],
      complexes: [
        { es: 'La rodilla todavía duele, pero camino mejor.', target: 'Il ginocchio fa ancora male, ma cammino meglio.', words: ['Il', 'ginocchio', 'fa', 'ancora', 'male,', 'ma', 'cammino', 'meglio.'], distractors: ['ieri', 'biglietto'], pron: 'il yi-nóc-kio fa an-có-ra má-le, ma cam-mí-no mé-lio', tip: 'ma = pero. Ojo: no es «más»; sirve para dar la buena noticia después de la mala.' },
        { es: 'Voy al doctor porque quiero revisarme el corazón.', target: 'Vado dal dottore perché voglio controllare il cuore.', words: ['Vado', 'dal', 'dottore', 'perché', 'voglio', 'controllare', 'il', 'cuore.'], distractors: ['domani', 'frutta'], pron: 'vá-do dal dot-tó-re per-ké vó-lio con-trol-lá-re il cuó-re', tip: 'perché = porque. El verbo que sigue va normal: perché voglio, porque quiero.' }
      ]
    },
    familia: {
      blanks: [
        { before: 'Mio figlio abita vicino alla nostra ', after: '.', options: ['casa', 'febbre', 'busta'], answer: 'casa', es: 'Mi hijo vive cerca de nuestra casa.', pron: 'mí-o fí-lio á-bi-ta vi-chí-no ál-la nós-tra cá-sa' },
        { before: 'Nel ', after: ' ci sono fiori e un albero grande.', options: ['conto', 'giardino', 'treno'], answer: 'giardino', es: 'En el jardín hay flores y un árbol grande.', pron: 'nel yar-dí-no chi só-no fió-ri e un ál-be-ro grán-de' }
      ],
      builds: [
        { es: 'Esta foto de los nietos es mi favorita.', target: 'Questa foto dei nipoti è la mia preferita.', words: ['Questa', 'foto', 'dei', 'nipoti', 'è', 'la', 'mia', 'preferita.'], distractors: ['stazione', 'ieri'], pron: 'cués-ta fó-to déi ni-pó-ti é la mí-a pre-fe-rí-ta' },
        { es: 'La cocina huele a pan caliente.', target: 'La cucina profuma di pane caldo.', words: ['La', 'cucina', 'profuma', 'di', 'pane', 'caldo.'], distractors: ['biglietto', 'domani'], pron: 'la cu-chí-na pro-fú-ma di pá-ne cál-do' }
      ],
      complexes: [
        { es: 'Cuando los nietos llaman por teléfono, mi esposa está muy contenta.', target: 'Quando i nipoti telefonano, mia moglie è molto felice.', words: ['Quando', 'i', 'nipoti', 'telefonano,', 'mia', 'moglie', 'è', 'molto', 'felice.'], distractors: ['sempre', 'ospedale'], pron: 'cuán-do i ni-pó-ti te-le-fó-na-no, mí-a mó-lie é mól-to fe-lí-che', tip: 'quando = cuando. Primero lo que pasa y luego cómo se siente uno, como en español.' },
        { es: 'Aunque vivimos lejos, nos vemos cada domingo.', target: 'Anche se abitiamo lontano, ci vediamo ogni domenica.', words: ['Anche', 'se', 'abitiamo', 'lontano,', 'ci', 'vediamo', 'ogni', 'domenica.'], distractors: ['treno', 'ieri'], pron: 'án-ke se a-bi-tiá-mo lon-tá-no, chi ve-diá-mo ó-ñi do-mé-ni-ca', tip: 'anche se = aunque. Anche solo es «también», pero con se se vuelve nuestro aunque.' }
      ]
    },
    ciudad: {
      blanks: [
        { before: 'Attraversiamo il ', after: ' e arriviamo alla piazza.', options: ['caffè', 'ponte', 'ginocchio'], answer: 'ponte', es: 'Cruzamos el puente y llegamos a la plaza.', pron: 'at-tra-ver-siá-mo il pón-te e ar-ri-viá-mo ál-la piát-tsa' },
        { before: "Vorrei un ", after: " per l'autobus, per favore.", options: ['biglietto', 'cornetto', 'passaporto'], answer: 'biglietto', es: 'Quisiera un boleto para el camión, por favor.', pron: 'vo-rréi un bi-liét-to per láu-to-bus, per fa-vó-re' }
      ],
      builds: [
        { es: 'La iglesia está al final de la calle.', target: 'La chiesa è in fondo alla strada.', words: ['La', 'chiesa', 'è', 'in', 'fondo', 'alla', 'strada.'], distractors: ['quanto', 'medicina'], pron: 'la kié-sa é in fón-do ál-la strá-da' },
        { es: 'Miro el mapa antes de salir.', target: 'Guardo la mappa prima di partire.', words: ['Guardo', 'la', 'mappa', 'prima', 'di', 'partire.'], distractors: ['uova', 'ieri'], pron: 'guár-do la máp-pa prí-ma di par-tí-re' }
      ],
      complexes: [
        { es: 'Mientras espero el camión, miro el mapa de la ciudad.', target: "Mentre aspetto l'autobus, guardo la mappa della città.", words: ['Mentre', 'aspetto', "l'autobus,", 'guardo', 'la', 'mappa', 'della', 'città.'], distractors: ['domani', 'formaggio'], pron: 'mén-tre as-pét-to láu-to-bus, guár-do la máp-pa dél-la chit-tá', tip: 'mentre = mientras. Ideal para aprovechar la espera sin desesperarse.' },
        { es: 'Si usted se pierde, pida ayuda en una tienda cercana.', target: 'Se si perde, chieda aiuto in un negozio vicino.', words: ['Se', 'si', 'perde,', 'chieda', 'aiuto', 'in', 'un', 'negozio', 'vicino.'], distractors: ['sempre', 'stazione'], pron: 'se si pér-de, kié-da a-iú-to in un ne-gó-tsio vi-chí-no', tip: 'se = si, el de la condición. Y chieda es «pida» de usted, con respeto, como debe ser.' }
      ]
    },
    numeros: {
      blanks: [
        {
          before: 'Sono venti ',
          after: ', signora.',
          options: ['euro', 'ore', 'treni'],
          answer: 'euro',
          es: 'Son veinte euros, señora.',
          pron: 'só-no vén-ti éu-ro, si-ñó-ra'
        },
        {
          before: 'Ci vediamo ',
          after: ' mattina?',
          options: ['domani', 'pane', 'binario'],
          answer: 'domani',
          es: '¿Nos vemos mañana en la mañana?',
          pron: 'chi ve-diá-mo do-má-ni mat-tí-na?'
        }
      ],
      builds: [
        {
          es: 'Son las tres y media.',
          target: 'Sono le tre e mezza.',
          words: ['Sono', 'le', 'tre', 'e', 'mezza.'],
          distractors: ['chiesa', 'conto'],
          pron: 'só-no le tre e méd-dza'
        },
        {
          es: 'Hoy es lunes y mañana es martes.',
          target: 'Oggi è lunedì e domani è martedì.',
          words: ['Oggi', 'è', 'lunedì', 'e', 'domani', 'è', 'martedì.'],
          distractors: ['mezzogiorno', 'conto'],
          pron: 'ó-yi e lu-ne-dí e do-má-ni e mar-te-dí'
        }
      ],
      complexes: [
        {
          es: 'El museo abre a las diez, así que primero desayunamos con calma.',
          target: 'Il museo apre alle dieci, quindi prima facciamo colazione con calma.',
          words: ['Il', 'museo', 'apre', 'alle', 'dieci,', 'quindi', 'prima', 'facciamo', 'colazione', 'con', 'calma.'],
          distractors: ['binario', 'conto'],
          pron: 'il mu-sé-o á-pre ál-le dié-chi, cuín-di prí-ma fa-chá-mo co-la-tsió-ne con cál-ma',
          tip: '«Quindi» (cuín-di) = así que, entonces. Y «fare colazione» es desayunar.'
        },
        {
          es: 'Si el tren sale a las ocho, tengo que levantarme a las seis.',
          target: 'Se il treno parte alle otto, devo alzarmi alle sei.',
          words: ['Se', 'il', 'treno', 'parte', 'alle', 'otto,', 'devo', 'alzarmi', 'alle', 'sei.'],
          distractors: ['conto', 'chiesa'],
          pron: 'se il tré-no pár-te ál-le ót-to, dé-vo al-tsár-mi ál-le séi',
          tip: '«Devo» (dé-vo) = tengo que. Y «se» sin acento es «si»: se il treno parte…'
        }
      ]
    },
    restaurante: {
      blanks: [
        {
          before: 'Vorrei un bicchiere di vino ',
          after: ', grazie.',
          options: ['rosso', 'binario', 'lunedì'],
          answer: 'rosso',
          es: 'Quisiera una copa de vino tinto, gracias.',
          pron: 'vor-réi un bic-kié-re di ví-no rós-so, grá-tsie'
        },
        {
          before: 'Cosa avete come ',
          after: '?',
          options: ['dolce', 'biglietto', 'febbre'],
          answer: 'dolce',
          es: '¿Qué tienen de postre?',
          pron: 'có-sa a-vé-te có-me dól-che?'
        }
      ],
      builds: [
        {
          es: 'De primero voy a pedir la lasaña.',
          target: 'Come primo prendo le lasagne.',
          words: ['Come', 'primo', 'prendo', 'le', 'lasagne.'],
          distractors: ['treno', 'binario'],
          pron: 'có-me prí-mo prén-do le la-sá-ñe'
        },
        {
          es: 'La cuenta, por favor, todo estuvo riquísimo.',
          target: 'Il conto, per favore, era tutto buonissimo.',
          words: ['Il', 'conto,', 'per', 'favore,', 'era', 'tutto', 'buonissimo.'],
          distractors: ['treno', 'chiesa'],
          pron: 'il cón-to, per fa-vó-re, é-ra tút-to buo-nís-si-mo'
        }
      ],
      complexes: [
        {
          es: 'No como carne, así que voy a pedir el pescado con verduras.',
          target: 'Non mangio carne, quindi prendo il pesce con le verdure.',
          words: ['Non', 'mangio', 'carne,', 'quindi', 'prendo', 'il', 'pesce', 'con', 'le', 'verdure.'],
          distractors: ['binario', 'biglietto'],
          pron: 'non mán-yo cár-ne, cuín-di prén-do il pé-she con le ver-dú-re',
          tip: '«Non mangio…» (non mán-yo) = no como… Muy útil si algo no le cae bien.'
        },
        {
          es: 'El postre se ve rico, pero ya no tengo hambre.',
          target: 'Il dolce sembra buono, ma non ho più fame.',
          words: ['Il', 'dolce', 'sembra', 'buono,', 'ma', 'non', 'ho', 'più', 'fame.'],
          distractors: ['treno', 'chiesa'],
          pron: 'il dól-che sém-bra buó-no, ma non o piú fá-me',
          tip: '«Non… più» = ya no. «Non ho più fame» (non o piú fá-me): ya no tengo hambre.'
        }
      ]
    },
    tren: {
      blanks: [
        {
          before: 'Il mio treno è in ',
          after: ' di dieci minuti.',
          options: ['ritardo', 'dolce', 'conto'],
          answer: 'ritardo',
          es: 'Mi tren trae diez minutos de retraso.',
          pron: 'il mí-o tré-no e in ri-tár-do di dié-chi mi-nú-ti'
        },
        {
          before: 'Vorrei un posto vicino al ',
          after: '.',
          options: ['finestrino', 'conto', 'dolce'],
          answer: 'finestrino',
          es: 'Quisiera un asiento junto a la ventanilla.',
          pron: 'vor-réi un pós-to vi-chí-no al fi-nes-trí-no'
        }
      ],
      builds: [
        {
          es: 'Aquí está mi boleto, señor, gracias.',
          target: 'Ecco il mio biglietto, signore, grazie.',
          words: ['Ecco', 'il', 'mio', 'biglietto,', 'signore,', 'grazie.'],
          distractors: ['binario', 'dolce'],
          pron: 'éc-co il mí-o bi-liét-to, si-ñó-re, grá-tsie'
        },
        {
          es: 'El Coliseo es precioso en la noche.',
          target: 'Il Colosseo è bellissimo di sera.',
          words: ['Il', 'Colosseo', 'è', 'bellissimo', 'di', 'sera.'],
          distractors: ['treno', 'conto'],
          pron: 'il co-los-sé-o e bel-lís-si-mo di sé-ra'
        }
      ],
      complexes: [
        {
          es: 'Llego temprano a la estación porque no me gusta correr.',
          target: 'Arrivo presto in stazione perché non mi piace correre.',
          words: ['Arrivo', 'presto', 'in', 'stazione', 'perché', 'non', 'mi', 'piace', 'correre.'],
          distractors: ['biglietto', 'binario'],
          pron: 'ar-rí-vo prés-to in sta-tsió-ne per-ké non mi piá-che cór-re-re',
          tip: '«Perché» (per-ké) = porque, y también «¿por qué?». Ojo: «presto» es temprano, no prestado.'
        },
        {
          es: 'El tren trae retraso, pero yo me quedo tranquilo.',
          target: 'Il treno è in ritardo, ma io resto tranquillo.',
          words: ['Il', 'treno', 'è', 'in', 'ritardo,', 'ma', 'io', 'resto', 'tranquillo.'],
          distractors: ['conto', 'dolce'],
          pron: 'il tré-no e in ri-tár-do, ma í-o rés-to tran-cuíl-lo',
          tip: '«Ma» (ma) = pero. Corto y fácil: es lento, ma va bene.'
        }
      ]
    },
    conversar: {
      blanks: [
        {
          before: 'Sono ',
          after: ' con lei, è una buona idea.',
          options: ["d'accordo", 'binario', 'dolce'],
          answer: "d'accordo",
          es: 'Estoy de acuerdo con usted, es una buena idea.',
          pron: 'só-no dac-cór-do con léi, e ú-na buó-na i-dé-a'
        },
        {
          before: 'Non sono ',
          after: ', ma credo di sì.',
          options: ['sicuro', 'treno', 'conto'],
          answer: 'sicuro',
          es: 'No estoy seguro, pero creo que sí.',
          pron: 'non só-no si-cú-ro, ma cré-do di sí'
        }
      ],
      builds: [
        {
          es: 'Claro, con mucho gusto.',
          target: 'Certo, con piacere.',
          words: ['Certo,', 'con', 'piacere.'],
          distractors: ['binario', 'dolce'],
          pron: 'chér-to, con pia-ché-re'
        },
        {
          es: 'Creo que tiene razón.',
          target: 'Credo che lei abbia ragione.',
          words: ['Credo', 'che', 'lei', 'abbia', 'ragione.'],
          distractors: ['treno', 'conto'],
          pron: 'cré-do ke léi áb-bia ra-yó-ne'
        }
      ],
      complexes: [
        {
          es: 'Primero que nada, gracias por la invitación, la pasé muy bien.',
          target: "Prima di tutto, grazie per l'invito, mi sono divertito molto.",
          words: ['Prima', 'di', 'tutto,', 'grazie', 'per', "l'invito,", 'mi', 'sono', 'divertito', 'molto.'],
          distractors: ['binario', 'conto'],
          pron: 'prí-ma di tút-to, grá-tsie per lin-ví-to, mi só-no di-ver-tí-to mól-to',
          tip: '«Mi sono divertito» (mi só-no di-ver-tí-to) = la pasé muy bien. Perfecta para despedirse.'
        },
        {
          es: 'Aquí hace frío, pero la gente es muy cálida.',
          target: 'Qui fa freddo, però la gente è molto calorosa.',
          words: ['Qui', 'fa', 'freddo,', 'però', 'la', 'gente', 'è', 'molto', 'calorosa.'],
          distractors: ['biglietto', 'dolce'],
          pron: 'cui fa fréd-do, pe-ró la yén-te e mól-to ca-lo-ró-sa',
          tip: '«Fa freddo» (fa fréd-do) = hace frío, igualito que en español: el clima «hace».'
        }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
