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
              { t: 'Ecco dieci euro, grazie.', es: 'Aquí tiene diez euros, gracias.' }
            ], answer: 'Ecco dieci euro, grazie.' }
        ]},
        note: 'En Italia «un caffè» («un caf-fé») es un espresso chiquito y fuerte, y mucha gente lo toma de pie en la barra, «al banco» («al bán-co»). Sentado en mesa suele costar un poco más, pero se disfruta sin prisa.'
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
              { t: 'Sì, grazie. Ecco dieci euro.', es: 'Sí, gracias. Aquí tiene diez euros.' }
            ], answer: 'Sì, grazie. Ecco dieci euro.' }
        ]},
        note: 'En el mercado no piden gramos, piden «etti»: «due etti di prosciutto» («dú-e ét-ti di pro-shút-to») son 200 gramos de jamón. Con decir «due etti» ya suena usted de la casa.'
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
              { t: 'Grazie. A che ora è la colazione?', es: 'Gracias. ¿A qué hora es el desayuno?' },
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
              { t: "Va bene, dottore. Posso camminare un po'?", es: 'Está bien, doctor. ¿Puedo caminar un poco?' }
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
              { t: 'Perfetto. Vi aspettiamo a mezzogiorno.', es: 'Perfecto. Los esperamos al mediodía.' }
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
              { t: 'Grazie mille, Lei è molto gentile.', es: 'Muchísimas gracias, usted es muy amable.' }
            ], answer: 'Grazie mille, Lei è molto gentile.' }
        ]},
        note: 'Si le dicen «sempre dritto» («sém-pre drít-to», siempre derecho), no hay pierde: siga derecho sin dar vueltas. Y un «grazie mille» («grá-tsie míl-le») al final abre cualquier puerta en Italia.'
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
