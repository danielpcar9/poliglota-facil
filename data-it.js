(function (g) {
  g.POLIGLOTA_DATA = g.POLIGLOTA_DATA || {};
  g.POLIGLOTA_DATA.it = {
    lang: 'it', name: 'Italiano', flag: '🇮🇹', code: 'it-IT',
    themes: [
      {
        id: 'cafeteria', title: 'Cafetería y saludos', icon: '☕', desc: 'Saludar y pedir su café con calma',
        words: [
          { w: 'Buongiorno', pron: 'Buon-yór-no', es: 'Buenos días', emoji: '👋', cw: 'BUONGIORNO' },
          { w: 'Il caffè', pron: 'il caf-fé', es: 'El café', emoji: '☕', cw: 'CAFFÈ' },
          { w: 'Il cornetto', pron: 'il cor-nét-to', es: 'El cuernito (croissant)', emoji: '🥐', cw: 'CORNETTO' },
          { w: "L'acqua", pron: 'lá-cua', es: 'El agua', emoji: '💧', cw: 'ACQUA' },
          { w: 'Il latte', pron: 'il lát-te', es: 'La leche', emoji: '🥛', cw: 'LATTE' },
          { w: 'Il conto', pron: 'il cón-to', es: 'La cuenta', emoji: '🧾', cw: 'CONTO' },
          { w: 'Grazie', pron: 'grá-tsie', es: 'Gracias', emoji: '🙏', cw: 'GRAZIE' },
          { w: 'Buonasera', pron: 'buo-na-sé-ra', es: 'Buenas tardes / buenas noches', emoji: '🌆', cw: 'BUONASERA' }
        ],
        blank: { before: 'Vorrei un ', after: ', per favore.', options: ['caffè', 'biglietto', 'medico'], answer: 'caffè', es: 'Quisiera un café, por favor.', pron: 'vo-rréi un caf-fé, per fa-vó-re' },
        build: { es: 'Disculpe, ¿dónde está el baño?', target: "Mi scusi, dov'è il bagno?", words: ['Mi', 'scusi,', "dov'è", 'il', 'bagno?'], distractors: ['treno', 'domani'], pron: 'mi scú-si, do-vé il bá-ño?' },
        complex: { es: 'Tomo el café sin azúcar porque debo cuidar mi salud.', target: 'Prendo il caffè senza zucchero perché devo stare attento alla salute.', words: ['Prendo', 'il', 'caffè', 'senza', 'zucchero', 'perché', 'devo', 'stare', 'attento', 'alla', 'salute.'], distractors: ['ieri', 'stazione'], pron: 'prén-do il caf-fé sén-tsa tsúc-ke-ro per-ké dé-vo stá-re at-tén-to ál-la sa-lú-te', tip: 'perché = porque. Sirve para explicar el motivo, igual que en español.' },
        conversation: { title: 'En la cafetería', turns: [
          { other: 'Buongiorno! Che cosa desidera?', otherEs: '¡Buenos días! ¿Qué desea?', otherPron: 'Buon-yór-no! ke có-sa de-sí-de-ra?',
            options: [
              { t: 'Vorrei un caffè e un cornetto, per favore.', es: 'Quisiera un café y un cuernito, por favor.' },
              { t: 'Cerco una camera per due notti.', es: 'Busco un cuarto para dos noches.' },
              { t: 'Mi fa male la schiena da ieri.', es: 'Me duele la espalda desde ayer.' }
            ], answer: 'Vorrei un caffè e un cornetto, per favore.' },
          { other: 'Il caffè lo vuole con latte o senza?', otherEs: 'El café, ¿lo quiere con leche o sin leche?', otherPron: 'il caf-fé lo vuó-le con lát-te o sén-tsa?',
            options: [
              { t: 'Lo prendo domani mattina presto.', es: 'Lo tomo mañana temprano.' },
              { t: 'Senza latte e senza zucchero, grazie.', es: 'Sin leche y sin azúcar, gracias.' },
              { t: 'Preferisco una stanza silenziosa.', es: 'Prefiero un cuarto silencioso.' }
            ], answer: 'Senza latte e senza zucchero, grazie.' },
          { other: 'Ecco a Lei. Sono quattro euro e cinquanta.', otherEs: 'Aquí tiene. Son cuatro euros con cincuenta.', otherPron: 'éc-co a léi. só-no cuát-tro éu-ro e chin-cuán-ta',
            options: [
              { t: 'Pago quando parto, domenica.', es: 'Pago cuando me vaya, el domingo.' },
              { t: 'Il treno parte alle nove.', es: 'El tren sale a las nueve.' },
              { t: 'Ecco dieci euro, grazie.', pron: 'Éc-co dié-chi éu-ro, grá-tsie.', es: 'Aquí tiene diez euros, gracias.' }
            ], answer: 'Ecco dieci euro, grazie.' }
        ]},
        note: 'En Italia «un caffè» («un caf-fé») es un espresso chiquito y fuerte, y mucha gente lo toma de pie en la barra, «al banco» («al bán-co»). Sentado en mesa suele costar un poco más, pero se disfruta sin prisa.'
      },
      {
        id: 'numeros',
        title: 'Números, horas y días',
        icon: '🕒',
        desc: 'Contar, preguntar la hora y quedar con alguien.',
        words: [
          { w: 'Uno, due, tre', pron: 'ú-no, dú-e, tre', es: 'Uno, dos, tres', emoji: '🔢', cw: 'TRE' },
          { w: 'Dieci', pron: 'dié-chi', es: 'Diez', emoji: '🔟', cw: 'DIECI' },
          { w: 'Venti euro', pron: 'vén-ti éu-ro', es: 'Veinte euros', emoji: '💶', cw: 'VENTI' },
          { w: 'Che ore sono?', pron: 'ke ó-re só-no?', es: '¿Qué hora es?', emoji: '🕒', cw: 'ORE' },
          { w: 'Mezzogiorno', pron: 'med-dzo-yór-no', es: 'Mediodía', emoji: '🕛', cw: 'MEZZOGIORNO' },
          { w: 'Oggi', pron: 'ó-yi', es: 'Hoy', emoji: '📅', cw: 'OGGI' },
          { w: 'Domani', pron: 'do-má-ni', es: 'Mañana', emoji: '⏭️', cw: 'DOMANI' },
          { w: 'Lunedì', pron: 'lu-ne-dí', es: 'Lunes', emoji: '🗓️', cw: 'LUNEDÌ' }
        ],
        blank: {
          before: 'Il negozio apre alle nove di ',
          after: '.',
          options: ['mattina', 'treno', 'pane'],
          answer: 'mattina',
          es: 'La tienda abre a las nueve de la mañana.',
          pron: 'il ne-gó-tsio á-pre ál-le nó-ve di mat-tí-na'
        },
        build: {
          es: 'Nos vemos mañana a las diez.',
          target: 'Ci vediamo domani alle dieci.',
          words: ['Ci', 'vediamo', 'domani', 'alle', 'dieci.'],
          distractors: ['chiesa', 'valigia'],
          pron: 'chi ve-diá-mo do-má-ni ál-le dié-chi'
        },
        complex: {
          es: 'El lunes no puedo, pero el martes estoy libre toda la tarde.',
          target: 'Lunedì non posso, ma martedì sono libero tutto il pomeriggio.',
          words: ['Lunedì', 'non', 'posso,', 'ma', 'martedì', 'sono', 'libero', 'tutto', 'il', 'pomeriggio.'],
          distractors: ['binario', 'conto'],
          pron: 'lu-ne-dí non pós-so, ma mar-te-dí só-no lí-be-ro tút-to il po-me-rí-yo',
          tip: 'Los días van sin artículo: «lunedì» = el lunes. Y «pomeriggio» (po-me-rí-yo) es la tarde.'
        },
        conversation: {
          title: 'Quedando con un amigo',
          turns: [
            {
              other: 'Prendiamo un caffè insieme questa settimana?',
              otherEs: '¿Tomamos un café juntos esta semana?',
              otherPron: 'pren-diá-mo un caf-fé in-sié-me cués-ta set-ti-má-na?',
              options: [
                { t: 'Volentieri! Mercoledì le va bene?', es: '¡Con gusto! ¿El miércoles le queda bien?' },
                { t: 'Il treno è in ritardo.', es: 'El tren trae retraso.' },
                { t: 'Mi fa male la schiena.', es: 'Me duele la espalda.' }
              ],
              answer: 'Volentieri! Mercoledì le va bene?'
            },
            {
              other: 'Mercoledì va benissimo. A che ora?',
              otherEs: 'El miércoles me queda perfecto. ¿A qué hora?',
              otherPron: 'mer-co-le-dí va be-nís-si-mo. a ke ó-ra?',
              options: [
                { t: 'Un chilo di pomodori, grazie.', es: 'Un kilo de jitomates, gracias.' },
                { t: 'Verso le dieci e mezza, al bar della piazza.', es: 'Como a las diez y media, en el café de la plaza.' },
                { t: 'La mia camera è al secondo piano.', es: 'Mi habitación está en el segundo piso.' }
              ],
              answer: 'Verso le dieci e mezza, al bar della piazza.'
            },
            {
              other: 'Perfetto, allora a mercoledì!',
              otherEs: '¡Perfecto, entonces hasta el miércoles!',
              otherPron: 'per-fét-to, al-ló-ra a mer-co-le-dí!',
              options: [
                { t: 'Giri a destra al semaforo.', es: 'Dé vuelta a la derecha en el semáforo.' },
                { t: 'Quanto costa?', es: '¿Cuánto cuesta?' },
                { t: 'A mercoledì, buona giornata!', pron: 'A mer-co-le-dí, buó-na yor-ná-ta!', es: '¡Hasta el miércoles, que tenga buen día!' }
              ],
              answer: 'A mercoledì, buona giornata!'
            }
          ]
        },
        note: 'En horarios de trenes y tiendas verá la hora en formato de 24: «15:00» se lee «le quindici» (le cuín-di-chi), las tres de la tarde. Y en Italia el «bar» (bar) es la cafetería de la esquina, donde se toma el café de la mañana, no una cantina.'
      },
      {
        id: 'mercado', title: 'Mercado y compras', icon: '🧺', desc: 'Comprar pan, fruta y queso como en casa',
        words: [
          { w: 'Il pane', pron: 'il pá-ne', es: 'El pan', emoji: '🍞', cw: 'PANE' },
          { w: 'La frutta', pron: 'la frút-ta', es: 'La fruta', emoji: '🍎', cw: 'FRUTTA' },
          { w: 'Il formaggio', pron: 'il for-má-yo', es: 'El queso', emoji: '🧀', cw: 'FORMAGGIO' },
          { w: 'I pomodori', pron: 'i po-mo-dó-ri', es: 'Los jitomates', emoji: '🍅', cw: 'POMODORI' },
          { w: 'Le uova', pron: 'le uó-va', es: 'Los huevos', emoji: '🥚', cw: 'UOVA' },
          { w: 'La busta', pron: 'la bús-ta', es: 'La bolsa', emoji: '🛍️', cw: 'BUSTA' },
          { w: 'Il prezzo', pron: 'il prét-tso', es: 'El precio', emoji: '🏷️', cw: 'PREZZO' },
          { w: 'I soldi', pron: 'i sól-di', es: 'El dinero', emoji: '💶', cw: 'SOLDI' }
        ],
        blank: { before: 'Quanto costa questo ', after: '?', options: ['treno', 'formaggio', 'albergo'], answer: 'formaggio', es: '¿Cuánto cuesta este queso?', pron: 'cuán-to cós-ta cués-to for-má-yo?' },
        build: { es: 'Deme medio kilo, por favor.', target: 'Me ne dia mezzo chilo, per favore.', words: ['Me', 'ne', 'dia', 'mezzo', 'chilo,', 'per', 'favore.'], distractors: ['notte', 'sinistra'], pron: 'me ne dí-a méd-tso kí-lo, per fa-vó-re' },
        complex: { es: 'La fruta se ve buena, pero hoy compro solo las manzanas para mi esposa.', target: 'La frutta è bella, ma oggi compro solo le mele per mia moglie.', words: ['La', 'frutta', 'è', 'bella,', 'ma', 'oggi', 'compro', 'solo', 'le', 'mele', 'per', 'mia', 'moglie.'], distractors: ['ieri', 'treno'], pron: 'la frút-ta é bél-la, ma ó-yi cóm-pro só-lo le mé-le per mí-a mó-lie', tip: 'ma = pero. Ojo: no es «más»; en italiano «ma» siempre contrasta, como nuestro pero.' },
        conversation: { title: 'En el puesto del mercado', turns: [
          { other: 'Buongiorno, signore! Che cosa Le do oggi?', otherEs: '¡Buenos días, señor! ¿Qué le doy hoy?', otherPron: 'Buon-yór-no, si-ñó-re! ke có-sa le do ó-yi?',
            options: [
              { t: 'Una camera doppia con bagno.', es: 'Un cuarto doble con baño.' },
              { t: 'Mezzo chilo di pomodori maturi, per favore.', es: 'Medio kilo de jitomates maduros, por favor.' },
              { t: 'Vado dal dottore alle tre.', es: 'Voy al doctor a las tres.' }
            ], answer: 'Mezzo chilo di pomodori maturi, per favore.' },
          { other: 'Vuole anche il basilico fresco?', otherEs: '¿Quiere también albahaca fresca?', otherPron: 'vuó-le án-ke il ba-sí-li-co frés-co?',
            options: [
              { t: 'Sì, un mazzetto, grazie. Così faccio la salsa.', es: 'Sí, un manojito, gracias. Así hago la salsa.' },
              { t: 'No, il treno è già partito.', es: 'No, el tren ya salió.' },
              { t: 'Preferisco viaggiare di mattina.', es: 'Prefiero viajar en la mañana.' }
            ], answer: 'Sì, un mazzetto, grazie. Così faccio la salsa.' },
          { other: 'Sono sei euro in tutto. Le serve una busta?', otherEs: 'Son seis euros en total. ¿Necesita una bolsa?', otherPron: 'só-no séi éu-ro in tút-to. le sér-ve ú-na bús-ta?',
            options: [
              { t: 'La chiave è in camera.', es: 'La llave está en el cuarto.' },
              { t: 'Torno a casa lunedì.', es: 'Vuelvo a casa el lunes.' },
              { t: 'Sì, grazie. Ecco dieci euro.', pron: 'Si, grá-tsie. Éc-co dié-chi éu-ro.', es: 'Sí, gracias. Aquí tiene diez euros.' }
            ], answer: 'Sì, grazie. Ecco dieci euro.' }
        ]},
        note: 'En el mercado no piden gramos, piden «etti»: «due etti di prosciutto» («dú-e ét-ti di pro-shút-to») son 200 gramos de jamón. Con decir «due etti» ya suena usted de la casa.'
      },
      {
        id: 'restaurante',
        title: 'En la trattoria',
        icon: '🍝',
        desc: 'Pedir mesa, la pasta del día y el postre.',
        words: [
          { w: 'Il menù', pron: 'il me-nú', es: 'El menú', emoji: '📜', cw: 'MENÙ' },
          { w: 'Il primo', pron: 'il prí-mo', es: 'El primer plato (la pasta)', emoji: '🍝', cw: 'PRIMO' },
          { w: 'Il secondo', pron: 'il se-cón-do', es: 'El segundo plato (carne o pescado)', emoji: '🍖', cw: 'SECONDO' },
          { w: 'Il vino della casa', pron: 'il ví-no dél-la cá-sa', es: 'El vino de la casa', emoji: '🍷', cw: 'VINO' },
          { w: "L'acqua frizzante", pron: 'lá-cua frid-dzán-te', es: 'Agua mineral con gas', emoji: '🫧', cw: 'FRIZZANTE' },
          { w: 'Il dolce', pron: 'il dól-che', es: 'El postre', emoji: '🍰', cw: 'DOLCE' },
          { w: 'Il coperto', pron: 'il co-pér-to', es: 'El cargo por pan y servicio', emoji: '🍞', cw: 'COPERTO' },
          { w: 'Buonissimo!', pron: 'buo-nís-si-mo!', es: '¡Riquísimo!', emoji: '😋', cw: 'BUONISSIMO' }
        ],
        blank: {
          before: 'Come primo prendo gli spaghetti al ',
          after: '.',
          options: ['pomodoro', 'binario', 'biglietto'],
          answer: 'pomodoro',
          es: 'De primer plato pido los espaguetis con jitomate.',
          pron: 'có-me prí-mo prén-do li spa-guét-ti al po-mo-dó-ro'
        },
        build: {
          es: 'Una mesa para dos, tengo una reservación.',
          target: 'Un tavolo per due, ho una prenotazione.',
          words: ['Un', 'tavolo', 'per', 'due,', 'ho', 'una', 'prenotazione.'],
          distractors: ['treno', 'lunedì'],
          pron: 'un tá-vo-lo per dú-e, o ú-na pre-no-ta-tsió-ne'
        },
        complex: {
          es: 'La pasta estaba riquísima, pero ya no tengo lugar para el postre.',
          target: 'La pasta era buonissima, ma non ho più posto per il dolce.',
          words: ['La', 'pasta', 'era', 'buonissima,', 'ma', 'non', 'ho', 'più', 'posto', 'per', 'il', 'dolce.'],
          distractors: ['binario', 'chiesa'],
          pron: 'la pás-ta é-ra buo-nís-si-ma, ma non o piú pós-to per il dól-che',
          tip: '«-issimo» es como nuestro «-ísimo»: buono = bueno, buonissimo = buenísimo.'
        },
        conversation: {
          title: 'Cenando en una trattoria',
          turns: [
            {
              other: 'Buonasera! Avete prenotato?',
              otherEs: '¡Buenas noches! ¿Tienen reservación?',
              otherPron: 'buo-na-sé-ra! a-vé-te pre-no-tá-to?',
              options: [
                { t: 'Sì, un tavolo per due a nome García.', es: 'Sí, una mesa para dos a nombre de García.' },
                { t: 'Il binario numero tre.', es: 'El andén número tres.' },
                { t: 'Ho la febbre.', es: 'Tengo fiebre.' }
              ],
              answer: 'Sì, un tavolo per due a nome García.'
            },
            {
              other: 'Cosa prendete?',
              otherEs: '¿Qué van a pedir?',
              otherPron: 'có-sa pren-dé-te?',
              options: [
                { t: 'Un biglietto per Roma.', es: 'Un boleto para Roma.' },
                { t: "Per me le lasagne e un'acqua frizzante.", es: 'Para mí la lasaña y un agua mineral.' },
                { t: 'Mia figlia abita a Milano.', es: 'Mi hija vive en Milán.' }
              ],
              answer: "Per me le lasagne e un'acqua frizzante."
            },
            {
              other: 'Tutto bene? Vi è piaciuto?',
              otherEs: '¿Todo bien? ¿Les gustó?',
              otherPron: 'tút-to bé-ne? vi e pia-chú-to?',
              options: [
                { t: "Dov'è la farmacia?", es: '¿Dónde está la farmacia?' },
                { t: 'Ci vediamo domani.', es: 'Nos vemos mañana.' },
                { t: 'Buonissimo, grazie! Il conto, per favore.', pron: 'Buo-nís-si-mo, grá-tsie! Il cón-to, per fa-vó-re.', es: '¡Riquísimo, gracias! La cuenta, por favor.' }
              ],
              answer: 'Buonissimo, grazie! Il conto, per favore.'
            }
          ]
        },
        note: 'En Italia la pasta es el «primo», el primer plato, y la carne o el pescado vienen después como «secondo». No tiene que pedir los dos: con un primo basta. En la cuenta verá «coperto» (co-pér-to), un cargo fijo por el pan y el servicio de mesa; es normal, no es un error.'
      },
      {
        id: 'hotel', title: 'Hotel y viaje', icon: '🏨', desc: 'Llegar, descansar y seguir el camino',
        words: [
          { w: "L'albergo", pron: 'lal-bér-go', es: 'El hotel', emoji: '🏨', cw: 'ALBERGO' },
          { w: 'La camera', pron: 'la cá-me-ra', es: 'El cuarto', emoji: '🛏️', cw: 'CAMERA' },
          { w: 'La chiave', pron: 'la kiá-ve', es: 'La llave', emoji: '🔑', cw: 'CHIAVE' },
          { w: 'La valigia', pron: 'la va-lí-ya', es: 'La maleta', emoji: '🧳', cw: 'VALIGIA' },
          { w: 'La colazione', pron: 'la co-la-tsió-ne', es: 'El desayuno', emoji: '🍳', cw: 'COLAZIONE' },
          { w: "L'ascensore", pron: 'la-shen-só-re', es: 'El elevador', emoji: '🛗', cw: 'ASCENSORE' },
          { w: 'Il passaporto', pron: 'il pas-sa-pór-to', es: 'El pasaporte', emoji: '🛂', cw: 'PASSAPORTO' },
          { w: 'Il treno', pron: 'il tré-no', es: 'El tren', emoji: '🚆', cw: 'TRENO' }
        ],
        blank: { before: 'Ho una ', after: ' per due notti.', options: ['medicina', 'insalata', 'prenotazione'], answer: 'prenotazione', es: 'Tengo una reservación para dos noches.', pron: 'o ú-na pre-no-ta-tsió-ne per dú-e nót-ti' },
        build: { es: '¿A qué hora es el desayuno?', target: 'A che ora è la colazione?', words: ['A', 'che', 'ora', 'è', 'la', 'colazione?'], distractors: ['quanto', 'sinistra'], pron: 'a ke ó-ra é la co-la-tsió-ne?' },
        complex: { es: 'Cuando llego al hotel, llamo a mi hija para decirle que estoy bien.', target: 'Quando arrivo in albergo, chiamo mia figlia per dirle che sto bene.', words: ['Quando', 'arrivo', 'in', 'albergo,', 'chiamo', 'mia', 'figlia', 'per', 'dirle', 'che', 'sto', 'bene.'], distractors: ['formaggio', 'sempre'], pron: 'cuán-do ar-rí-vo in al-bér-go, kiá-mo mí-a fí-lia per dír-le ke sto bé-ne', tip: 'quando = cuando. Casi igual que en español, solo cambia la c por q.' },
        conversation: { title: 'En la recepción del hotel', turns: [
          { other: 'Buonasera, benvenuto. Ha una prenotazione?', otherEs: 'Buenas noches, bienvenido. ¿Tiene una reservación?', otherPron: 'buo-na-sé-ra, ben-ve-nú-to. a ú-na pre-no-ta-tsió-ne?',
            options: [
              { t: 'Sì, una camera doppia per tre notti.', es: 'Sí, un cuarto doble para tres noches.' },
              { t: 'Vorrei mezzo chilo di formaggio.', es: 'Quisiera medio kilo de queso.' },
              { t: 'Mi fa male un ginocchio.', es: 'Me duele una rodilla.' }
            ], answer: 'Sì, una camera doppia per tre notti.' },
          { other: 'Mi dà un documento, per favore?', otherEs: '¿Me da una identificación, por favor?', otherPron: 'mi dá un do-cu-mén-to, per fa-vó-re?',
            options: [
              { t: 'Ecco il conto del ristorante.', es: 'Aquí está la cuenta del restaurante.' },
              { t: 'La stazione è vicino a qui?', es: '¿La estación está cerca de aquí?' },
              { t: 'Certo, ecco il mio passaporto.', es: 'Claro, aquí está mi pasaporte.' }
            ], answer: 'Certo, ecco il mio passaporto.' },
          { other: "La Sua camera è al secondo piano. L'ascensore è là.", otherEs: 'Su cuarto está en el segundo piso. El elevador está allá.', otherPron: 'la sú-a cá-me-ra é al se-cón-do piá-no. la-shen-só-re é lá',
            options: [
              { t: 'Allora prendo due biglietti.', es: 'Entonces compro dos boletos.' },
              { t: 'Grazie. A che ora è la colazione?', pron: 'Grá-tsie. A ke ó-ra e la co-la-tsió-ne?', es: 'Gracias. ¿A qué hora es el desayuno?' },
              { t: 'La medicina la prendo la sera.', es: 'La medicina la tomo en la noche.' }
            ], answer: 'Grazie. A che ora è la colazione?' }
        ]},
        note: 'Cuidado con los pisos: la planta baja es «piano terra» («piá-no tér-ra») y el «primo piano» («prí-mo piá-no») ya es un piso arriba. Si duda, pida el elevador y no se canse las rodillas.'
      },
      {
        id: 'doctor', title: 'Doctor y salud', icon: '🩺', desc: 'Decir qué le duele y pedir ayuda',
        words: [
          { w: 'Il dottore', pron: 'il dot-tó-re', es: 'El doctor', emoji: '🩺', cw: 'DOTTORE' },
          { w: "L'ospedale", pron: 'los-pe-dá-le', es: 'El hospital', emoji: '🏥', cw: 'OSPEDALE' },
          { w: 'Il dolore', pron: 'il do-ló-re', es: 'El dolor', emoji: '🤕', cw: 'DOLORE' },
          { w: 'La febbre', pron: 'la féb-bre', es: 'La fiebre', emoji: '🌡️', cw: 'FEBBRE' },
          { w: 'Il cuore', pron: 'il cuó-re', es: 'El corazón', emoji: '❤️', cw: 'CUORE' },
          { w: 'La medicina', pron: 'la me-di-chí-na', es: 'La medicina', emoji: '💊', cw: 'MEDICINA' },
          { w: 'Il ginocchio', pron: 'il yi-nóc-kio', es: 'La rodilla', emoji: '🦵', cw: 'GINOCCHIO' },
          { w: 'La ricetta', pron: 'la ri-chét-ta', es: 'La receta médica', emoji: '📋', cw: 'RICETTA' }
        ],
        blank: { before: 'Mi fa male il ', after: ' da ieri.', options: ['ginocchio', 'cornetto', 'biglietto'], answer: 'ginocchio', es: 'Me duele la rodilla desde ayer.', pron: 'mi fa má-le il yi-nóc-kio da ié-ri' },
        build: { es: 'Tomo esta medicina dos veces al día.', target: 'Prendo questa medicina due volte al giorno.', words: ['Prendo', 'questa', 'medicina', 'due', 'volte', 'al', 'giorno.'], distractors: ['albergo', 'sinistra'], pron: 'prén-do cués-ta me-di-chí-na dú-e vól-te al yór-no' },
        complex: { es: 'Aunque me siento mejor, sigo tomando la medicina cada mañana.', target: 'Anche se mi sento meglio, continuo a prendere la medicina ogni mattina.', words: ['Anche', 'se', 'mi', 'sento', 'meglio,', 'continuo', 'a', 'prendere', 'la', 'medicina', 'ogni', 'mattina.'], distractors: ['treno', 'domenica'], pron: 'án-ke se mi sén-to mé-lio, con-tí-nuo a prén-de-re la me-di-chí-na ó-ñi mat-tí-na', tip: 'anche se = aunque. Dos palabritas que juntas valen por nuestro aunque.' },
        conversation: { title: 'Con el doctor', turns: [
          { other: 'Buongiorno, mi dica. Che cosa La disturba?', otherEs: 'Buenos días, dígame. ¿Qué le molesta?', otherPron: 'Buon-yór-no, mi dí-ca. ke có-sa la dis-túr-ba?',
            options: [
              { t: 'Vorrei una camera silenziosa.', es: 'Quisiera un cuarto silencioso.' },
              { t: 'Mi fa male il ginocchio da tre giorni.', es: 'Me duele la rodilla desde hace tres días.' },
              { t: 'Compro il pane ogni mattina.', es: 'Compro el pan cada mañana.' }
            ], answer: 'Mi fa male il ginocchio da tre giorni.' },
          { other: 'Ha anche la febbre o solo dolore?', otherEs: '¿Tiene también fiebre o solo dolor?', otherPron: 'a án-ke la féb-bre o só-lo do-ló-re?',
            options: [
              { t: 'Solo dolore, soprattutto quando salgo le scale.', es: 'Solo dolor, sobre todo cuando subo las escaleras.' },
              { t: 'La colazione è alle sette.', es: 'El desayuno es a las siete.' },
              { t: 'Pago in contanti, grazie.', es: 'Pago en efectivo, gracias.' }
            ], answer: 'Solo dolore, soprattutto quando salgo le scale.' },
          { other: 'Riposi due giorni e prenda questa medicina la sera.', otherEs: 'Descanse dos días y tome esta medicina en la noche.', otherPron: 'ri-pó-si dú-e yór-ni e prén-da cués-ta me-di-chí-na la sé-ra',
            options: [
              { t: 'Allora prenoto il treno per Roma.', es: 'Entonces reservo el tren a Roma.' },
              { t: 'Il formaggio è troppo salato.', es: 'El queso está demasiado salado.' },
              { t: "Va bene, dottore. Posso camminare un po'?", pron: 'Va bé-ne, dot-tó-re. Pós-so cam-mi-ná-re un po?', es: 'Está bien, doctor. ¿Puedo caminar un poco?' }
            ], answer: "Va bene, dottore. Posso camminare un po'?" }
        ]},
        note: 'La farmacia en Italia se reconoce por la cruz verde encendida, y ahí ayudan mucho sin cita. Para decir dónde duele basta «mi fa male» («mi fa má-le», me duele) y señalar con la mano.'
      },
      {
        id: 'familia', title: 'Familia y casa', icon: '🏠', desc: 'Los suyos, la casa y el domingo juntos',
        words: [
          { w: 'La moglie', pron: 'la mó-lie', es: 'La esposa', emoji: '💍', cw: 'MOGLIE' },
          { w: 'Il figlio', pron: 'il fí-lio', es: 'El hijo', emoji: '👨', cw: 'FIGLIO' },
          { w: 'I nipoti', pron: 'i ni-pó-ti', es: 'Los nietos', emoji: '🧒', cw: 'NIPOTI' },
          { w: 'La casa', pron: 'la cá-sa', es: 'La casa', emoji: '🏠', cw: 'CASA' },
          { w: 'La cucina', pron: 'la cu-chí-na', es: 'La cocina', emoji: '🍲', cw: 'CUCINA' },
          { w: 'Il giardino', pron: 'il yar-dí-no', es: 'El jardín', emoji: '🌻', cw: 'GIARDINO' },
          { w: 'La foto', pron: 'la fó-to', es: 'La foto', emoji: '📸', cw: 'FOTO' },
          { w: 'La domenica', pron: 'la do-mé-ni-ca', es: 'El domingo', emoji: '📅', cw: 'DOMENICA' }
        ],
        blank: { before: 'I miei ', after: ' vengono a trovarmi la domenica.', options: ['biglietti', 'nipoti', 'pomodori'], answer: 'nipoti', es: 'Mis nietos vienen a verme el domingo.', pron: 'i miéi ni-pó-ti vén-go-no a tro-vár-mi la do-mé-ni-ca' },
        build: { es: 'Mi esposa cocina muy bien los domingos.', target: 'Mia moglie cucina molto bene la domenica.', words: ['Mia', 'moglie', 'cucina', 'molto', 'bene', 'la', 'domenica.'], distractors: ['treno', 'ieri'], pron: 'mí-a mó-lie cu-chí-na mól-to bé-ne la do-mé-ni-ca' },
        complex: { es: 'Los nietos llegan el sábado, así que preparamos una cena grande para toda la familia.', target: 'I nipoti arrivano sabato, quindi prepariamo una cena grande per tutta la famiglia.', words: ['I', 'nipoti', 'arrivano', 'sabato,', 'quindi', 'prepariamo', 'una', 'cena', 'grande', 'per', 'tutta', 'la', 'famiglia.'], distractors: ['stazione', 'sempre'], pron: 'i ni-pó-ti ar-rí-va-no sá-ba-to, cuín-di pre-pa-riá-mo ú-na ché-na grán-de per tút-ta la fa-mí-lia', tip: 'quindi = así que, por eso. Anuncia lo que sigue, como nuestro «entonces».' },
        conversation: { title: 'Una llamada con su hija', turns: [
          { other: 'Ciao, papà! Come stai oggi?', otherEs: '¡Hola, papá! ¿Cómo estás hoy?', otherPron: 'cháo, pa-pá! có-me stái ó-yi?',
            options: [
              { t: 'Bene, grazie. E i bambini come stanno?', es: 'Bien, gracias. ¿Y los niños cómo están?' },
              { t: 'Vorrei il conto, per favore.', es: 'Quisiera la cuenta, por favor.' },
              { t: 'La camera è al secondo piano.', es: 'El cuarto está en el segundo piso.' }
            ], answer: 'Bene, grazie. E i bambini come stanno?' },
          { other: 'Stanno bene. Veniamo da voi domenica, va bene?', otherEs: 'Están bien. Vamos con ustedes el domingo, ¿está bien?', otherPron: 'stán-no bé-ne. ve-niá-mo da vói do-mé-ni-ca, va bé-ne?',
            options: [
              { t: 'Il treno parte dal binario tre.', es: 'El tren sale del andén tres.' },
              { t: 'Certo! Tua madre prepara qualcosa di buono.', es: '¡Claro! Tu mamá prepara algo rico.' },
              { t: 'Prendo la medicina la sera.', es: 'Tomo la medicina en la noche.' }
            ], answer: 'Certo! Tua madre prepara qualcosa di buono.' },
          { other: 'Porto io il dolce, allora.', otherEs: 'Yo llevo el postre, entonces.', otherPron: 'pór-to í-o il dól-che, al-ló-ra',
            options: [
              { t: 'La farmacia chiude alle otto.', es: 'La farmacia cierra a las ocho.' },
              { t: 'Pago con la carta, grazie.', es: 'Pago con tarjeta, gracias.' },
              { t: 'Perfetto. Vi aspettiamo a mezzogiorno.', pron: 'Per-fét-to. Vi as-pet-tiá-mo a med-dzo-yór-no.', es: 'Perfecto. Los esperamos al mediodía.' }
            ], answer: 'Perfetto. Vi aspettiamo a mezzogiorno.' }
        ]},
        note: '«Nipoti» («ni-pó-ti») sirve para los nietos y también para los sobrinos: en Italia la familia se nombra con el corazón, no con el árbol genealógico. El domingo, «la domenica», casi siempre huele a comida en casa de los abuelos.'
      },
      {
        id: 'ciudad', title: 'Ciudad y direcciones', icon: '🗺️', desc: 'Preguntar el camino sin perderse',
        words: [
          { w: 'La strada', pron: 'la strá-da', es: 'La calle', emoji: '🛣️', cw: 'STRADA' },
          { w: 'La piazza', pron: 'la piát-tsa', es: 'La plaza', emoji: '⛲', cw: 'PIAZZA' },
          { w: 'La chiesa', pron: 'la kié-sa', es: 'La iglesia', emoji: '⛪', cw: 'CHIESA' },
          { w: 'La stazione', pron: 'la sta-tsió-ne', es: 'La estación', emoji: '🚉', cw: 'STAZIONE' },
          { w: "L'autobus", pron: 'láu-to-bus', es: 'El camión (autobús)', emoji: '🚌', cw: 'AUTOBUS' },
          { w: 'Il ponte', pron: 'il pón-te', es: 'El puente', emoji: '🌉', cw: 'PONTE' },
          { w: 'La mappa', pron: 'la máp-pa', es: 'El mapa', emoji: '🗺️', cw: 'MAPPA' },
          { w: 'Il biglietto', pron: 'il bi-liét-to', es: 'El boleto', emoji: '🎫', cw: 'BIGLIETTO' }
        ],
        blank: { before: "Scusi, dov'è la ", after: '?', options: ['stazione', 'febbre', 'domenica'], answer: 'stazione', es: 'Disculpe, ¿dónde está la estación?', pron: 'scú-si, do-vé la sta-tsió-ne?' },
        build: { es: 'Disculpe, ¿cómo llego a la estación central?', target: 'Scusi, come arrivo alla stazione centrale?', words: ['Scusi,', 'come', 'arrivo', 'alla', 'stazione', 'centrale?'], distractors: ['quanto', 'cucina'], pron: 'scú-si, có-me ar-rí-vo ál-la sta-tsió-ne chen-trá-le?' },
        complex: { es: 'Si llueve, tomamos el camión en vez de caminar hasta la plaza.', target: "Se piove, prendiamo l'autobus invece di camminare fino alla piazza.", words: ['Se', 'piove,', 'prendiamo', "l'autobus", 'invece', 'di', 'camminare', 'fino', 'alla', 'piazza.'], distractors: ['ieri', 'formaggio'], pron: 'se pió-ve, pren-diá-mo láu-to-bus in-vé-che di cam-mi-ná-re fí-no ál-la piát-tsa', tip: 'se = si, el de la condición («si llueve…»). Y invece = en vez de.' },
        conversation: { title: 'Preguntando el camino', turns: [
          { other: 'Buongiorno, Le serve aiuto?', otherEs: 'Buenos días, ¿necesita ayuda?', otherPron: 'Buon-yór-no, le sér-ve a-iú-to?',
            options: [
              { t: 'Vorrei due etti di prosciutto.', es: 'Quisiera doscientos gramos de jamón.' },
              { t: 'Sì, grazie. Cerco la stazione centrale.', es: 'Sí, gracias. Busco la estación central.' },
              { t: 'Mi fa male la schiena.', es: 'Me duele la espalda.' }
            ], answer: 'Sì, grazie. Cerco la stazione centrale.' },
          { other: 'Vada dritto fino alla piazza, poi giri a destra.', otherEs: 'Vaya derecho hasta la plaza, luego dé vuelta a la derecha.', otherPron: 'vá-da drít-to fí-no ál-la piát-tsa, pói yí-ri a dés-tra',
            options: [
              { t: 'È lontano da qui?', es: '¿Está lejos de aquí?' },
              { t: 'La colazione è inclusa?', es: '¿El desayuno está incluido?' },
              { t: 'Porto io il dolce domenica.', es: 'Yo llevo el postre el domingo.' }
            ], answer: 'È lontano da qui?' },
          { other: 'No, cinque minuti a piedi. La vede già dal ponte.', otherEs: 'No, cinco minutos a pie. Ya se ve desde el puente.', otherPron: 'no, chín-cue mi-nú-ti a pié-di. la vé-de yá dal pón-te',
            options: [
              { t: 'Allora mi dia la chiave.', es: 'Entonces deme la llave.' },
              { t: 'Il conto, per favore.', es: 'La cuenta, por favor.' },
              { t: 'Grazie mille, Lei è molto gentile.', pron: 'Grá-tsie míl-le, léi e mól-to yen-tí-le.', es: 'Muchísimas gracias, usted es muy amable.' }
            ], answer: 'Grazie mille, Lei è molto gentile.' }
        ]},
        note: 'Si le dicen «sempre dritto» («sém-pre drít-to», siempre derecho), no hay pierde: siga derecho sin dar vueltas. Y un «grazie mille» («grá-tsie míl-le») al final abre cualquier puerta en Italia.'
      },
      {
        id: 'tren',
        title: 'En el tren y en Roma',
        icon: '🚆',
        desc: 'Comprar su boleto, validarlo y llegar al Coliseo.',
        words: [
          { w: 'Il biglietto', pron: 'il bi-liét-to', es: 'El boleto', emoji: '🎟️', cw: 'BIGLIETTO' },
          { w: 'Il treno', pron: 'il tré-no', es: 'El tren', emoji: '🚆', cw: 'TRENO' },
          { w: 'Il binario', pron: 'il bi-ná-rio', es: 'El andén', emoji: '🛤️', cw: 'BINARIO' },
          { w: 'In ritardo', pron: 'in ri-tár-do', es: 'Con retraso', emoji: '⏳', cw: 'RITARDO' },
          { w: 'Andata e ritorno', pron: 'an-dá-ta e ri-tór-no', es: 'Ida y vuelta', emoji: '↔️', cw: 'RITORNO' },
          { w: 'Convalidare', pron: 'con-va-li-dá-re', es: 'Validar (el boleto)', emoji: '✅', cw: 'CONVALIDARE' },
          { w: 'Il finestrino', pron: 'il fi-nes-trí-no', es: 'La ventanilla', emoji: '🪟', cw: 'FINESTRINO' },
          { w: 'Il Colosseo', pron: 'il co-los-sé-o', es: 'El Coliseo', emoji: '🏛️', cw: 'COLOSSEO' }
        ],
        blank: {
          before: 'Il treno per Roma parte dal ',
          after: ' numero tre.',
          options: ['binario', 'conto', 'dolce'],
          answer: 'binario',
          es: 'El tren a Roma sale del andén número tres.',
          pron: 'il tré-no per ró-ma pár-te dal bi-ná-rio nú-me-ro tre'
        },
        build: {
          es: 'Un boleto de ida y vuelta a Roma, por favor.',
          target: 'Un biglietto di andata e ritorno per Roma, per favore.',
          words: ['Un', 'biglietto', 'di', 'andata', 'e', 'ritorno', 'per', 'Roma,', 'per', 'favore.'],
          distractors: ['dolce', 'lunedì'],
          pron: 'un bi-liét-to di an-dá-ta e ri-tór-no per ró-ma, per fa-vó-re'
        },
        complex: {
          es: 'Antes de subir al tren, valido el boleto en la máquina.',
          target: 'Prima di salire sul treno, convalido il biglietto alla macchinetta.',
          words: ['Prima', 'di', 'salire', 'sul', 'treno,', 'convalido', 'il', 'biglietto', 'alla', 'macchinetta.'],
          distractors: ['conto', 'chiesa'],
          pron: 'prí-ma di sa-lí-re sul tré-no, con-vá-li-do il bi-liét-to ál-la mak-ki-nét-ta',
          tip: '«Prima di» (prí-ma di) = antes de. Y validar el boleto de papel es obligatorio: sin el sello, aunque lo haya pagado, lo pueden multar.'
        },
        conversation: {
          title: 'En la taquilla de la estación',
          turns: [
            {
              other: 'Buongiorno, dove va?',
              otherEs: 'Buenos días, ¿a dónde va?',
              otherPron: 'buon-yór-no, dó-ve va?',
              options: [
                { t: 'Mi fa male la gola.', es: 'Me duele la garganta.' },
                { t: 'A Roma, andata e ritorno, per favore.', es: 'A Roma, ida y vuelta, por favor.' },
                { t: 'Un tavolo per due.', es: 'Una mesa para dos.' }
              ],
              answer: 'A Roma, andata e ritorno, per favore.'
            },
            {
              other: 'Il prossimo treno parte alle nove, binario tre.',
              otherEs: 'El próximo tren sale a las nueve, andén tres.',
              otherPron: 'il prós-si-mo tré-no pár-te ál-le nó-ve, bi-ná-rio tre',
              options: [
                { t: 'Perfetto. Devo convalidare il biglietto?', es: 'Perfecto. ¿Tengo que validar el boleto?' },
                { t: 'Questi pomodori sono bellissimi.', es: 'Estos jitomates están preciosos.' },
                { t: 'Oggi riposo a letto.', es: 'Hoy descanso en cama.' }
              ],
              answer: 'Perfetto. Devo convalidare il biglietto?'
            },
            {
              other: 'Sì, alla macchinetta verde. Buon viaggio!',
              otherEs: 'Sí, en la maquinita verde. ¡Buen viaje!',
              otherPron: 'sí, ál-la mak-ki-nét-ta vér-de. buon viá-yo!',
              options: [
                { t: "La farmacia è all'angolo.", es: 'La farmacia está en la esquina.' },
                { t: 'Domenica mangiamo da mia figlia.', es: 'El domingo comemos en casa de mi hija.' },
                { t: 'Grazie mille, vado a vedere il Colosseo!', pron: 'Grá-tsie míl-le, vá-do a ve-dé-re il co-los-sé-o!', es: '¡Mil gracias, voy a ver el Coliseo!' }
              ],
              answer: 'Grazie mille, vado a vedere il Colosseo!'
            }
          ]
        },
        note: 'En los tableros de la estación verá «partenze» (par-tén-tse, salidas) y «arrivi» (ar-rí-vi, llegadas). Las máquinas para validar son pequeñas, verdes o amarillas, y están antes de llegar al andén.'
      },
      {
        id: 'conversar',
        title: 'Conversar y opinar',
        icon: '💬',
        desc: 'Dar su opinión, estar de acuerdo y platicar de verdad.',
        words: [
          { w: 'Secondo me', pron: 'se-cón-do me', es: 'En mi opinión', emoji: '💭', cw: 'SECONDO' },
          { w: 'Perché', pron: 'per-ké', es: 'Porque', emoji: '💡', cw: 'PERCHÉ' },
          { w: 'Però', pron: 'pe-ró', es: 'Pero, sin embargo', emoji: '🤔', cw: 'PERÒ' },
          { w: "Sono d'accordo", pron: 'só-no dac-cór-do', es: 'Estoy de acuerdo', emoji: '👍', cw: 'ACCORDO' },
          { w: 'Non sono sicuro', pron: 'non só-no si-cú-ro', es: 'No estoy seguro', emoji: '🤷', cw: 'SICURO' },
          { w: 'Certo', pron: 'chér-to', es: 'Claro', emoji: '✅', cw: 'CERTO' },
          { w: 'Prima di tutto', pron: 'prí-ma di tút-to', es: 'Primero que nada', emoji: '1️⃣', cw: 'PRIMA' },
          { w: 'Davvero?', pron: 'dav-vé-ro?', es: '¿De verdad?', emoji: '😮', cw: 'DAVVERO' }
        ],
        blank: {
          before: 'Secondo ',
          after: ', Roma è bellissima in primavera.',
          options: ['me', 'treno', 'conto'],
          answer: 'me',
          es: 'En mi opinión, Roma es preciosa en primavera.',
          pron: 'se-cón-do me, ró-ma e bel-lís-si-ma in pri-ma-vé-ra'
        },
        build: {
          es: 'Estoy de acuerdo con usted, es verdad.',
          target: "Sono d'accordo con lei, è vero.",
          words: ['Sono', "d'accordo", 'con', 'lei,', 'è', 'vero.'],
          distractors: ['binario', 'dolce'],
          pron: 'só-no dac-cór-do con léi, e vé-ro'
        },
        complex: {
          es: 'Me gusta vivir aquí, pero a veces extraño a mi familia.',
          target: 'Mi piace vivere qui, però a volte mi manca la mia famiglia.',
          words: ['Mi', 'piace', 'vivere', 'qui,', 'però', 'a', 'volte', 'mi', 'manca', 'la', 'mia', 'famiglia.'],
          distractors: ['biglietto', 'conto'],
          pron: 'mi piá-che ví-ve-re cui, pe-ró a vól-te mi mán-ca la mí-a fa-mí-lia',
          tip: '«Mi manca» (mi mán-ca) = la extraño, literalmente «me hace falta». Igual que en español: me falta mi familia.'
        },
        conversation: {
          title: 'Una plática en la plaza',
          turns: [
            {
              other: 'Le piace vivere qui in Italia?',
              otherEs: '¿Le gusta vivir aquí en Italia?',
              otherPron: 'le piá-che ví-ve-re cui in i-tá-lia?',
              options: [
                { t: 'Sì, molto, però a volte mi manca la mia famiglia.', es: 'Sí, mucho, pero a veces extraño a mi familia.' },
                { t: 'Binario tre, grazie.', es: 'Andén tres, gracias.' },
                { t: 'Un chilo di pere mature.', es: 'Un kilo de peras maduras.' }
              ],
              answer: 'Sì, molto, però a volte mi manca la mia famiglia.'
            },
            {
              other: "E l'italiano, è difficile?",
              otherEs: 'Y el italiano, ¿es difícil?',
              otherPron: 'e li-ta-liá-no, e dif-fí-chi-le?',
              options: [
                { t: "L'ascensore è a destra.", es: 'El elevador está a la derecha.' },
                { t: "Un po', però studio ogni giorno.", es: 'Un poco, pero estudio todos los días.' },
                { t: 'Pago in contanti, grazie.', es: 'Pago en efectivo, gracias.' }
              ],
              answer: "Un po', però studio ogni giorno."
            },
            {
              other: 'Ma parla già benissimo!',
              otherEs: '¡Pero si ya habla muy bien!',
              otherPron: 'ma pár-la yá be-nís-si-mo!',
              options: [
                { t: 'Ho la febbre da ieri.', es: 'Tengo fiebre desde ayer.' },
                { t: 'Giri a sinistra dopo il ponte.', es: 'Dé vuelta a la izquierda después del puente.' },
                { t: 'Grazie! Secondo me, la cosa più importante è parlare senza paura.', pron: 'Grá-tsie! Se-cón-do me, la có-sa piu im-por-tán-te e par-lá-re sén-tsa pa-ú-ra.', es: '¡Gracias! En mi opinión, lo más importante es hablar sin miedo.' }
              ],
              answer: 'Grazie! Secondo me, la cosa più importante è parlare senza paura.'
            }
          ]
        },
        note: 'Usted lleva ventaja: muchas palabras se parecen al español. Pero ojo con los «falsos amigos»: «burro» es mantequilla, «salire» es subir (no salir) y «caldo» quiere decir caliente. Y en la plática, un «Davvero?» (dav-vé-ro) o un «Certo!» (chér-to) a tiempo hacen que todo fluya.'
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
