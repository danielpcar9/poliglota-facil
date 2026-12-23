(function (g) {
  g.POLIGLOTA_DATA = g.POLIGLOTA_DATA || {};
  g.POLIGLOTA_DATA.fr = {
    lang: 'fr', name: 'Francés', flag: '🇫🇷', code: 'fr-FR',
    themes: [
      {
        id: 'cafeteria', title: 'Cafetería y saludos', icon: '☕',
        desc: 'Saludar, pedir un café con calma y pagar la cuenta.',
        words: [
          { w: 'Bonjour', pron: 'Bon-yur', es: 'Buenos días / Hola', emoji: '👋', cw: 'BONJOUR' },
          { w: "S'il vous plaît", pron: 'Sil vu plé', es: 'Por favor', emoji: '🙏', cw: 'PLAÎT' },
          { w: 'Merci beaucoup', pron: 'Mer-sí bo-cú', es: 'Muchas gracias', emoji: '❤️', cw: 'MERCI' },
          { w: 'Un café crème', pron: 'An ca-fé crem', es: 'Un café con leche', emoji: '☕', cw: 'CAFÉ' },
          { w: 'Un croissant', pron: 'An crua-sán', es: 'Un croissant (cuernito)', emoji: '🥐', cw: 'CROISSANT' },
          { w: "L'addition", pron: 'La-di-sión', es: 'La cuenta', emoji: '🧾', cw: 'ADDITION' },
          { w: 'Une table libre', pron: 'Un tabl libr', es: 'Una mesa libre', emoji: '🪑', cw: 'TABLE' },
          { w: 'Bonne journée', pron: 'Bon yur-né', es: 'Que tenga buen día', emoji: '🌅', cw: 'JOURNÉE' }
        ],
        blank: {
          before: 'Pour moi, un ', after: ", s'il vous plaît.",
          options: ['croissant', 'billet', 'hôtel'], answer: 'croissant',
          es: 'Para mí, un croissant, por favor.',
          pron: 'Pur muá, an crua-sán, sil vu plé'
        },
        build: {
          es: 'Buenos días, una mesa para dos, por favor.',
          target: "Bonjour, une table pour deux, s'il vous plaît.",
          words: ['Bonjour,', 'une', 'table', 'pour', 'deux,', "s'il", 'vous', 'plaît.'],
          distractors: ['train', 'hier'],
          pron: 'Bon-yur, un tabl pur de, sil vu plé'
        },
        complex: {
          es: 'Me siento en la terraza porque hoy hace buen tiempo.',
          target: "Je m'assois à la terrasse parce qu'il fait beau aujourd'hui.",
          words: ['Je', "m'assois", 'à', 'la', 'terrasse', 'parce', "qu'il", 'fait', 'beau', "aujourd'hui."],
          distractors: ['demain', 'chambre'],
          pron: 'Ye ma-suá a la te-rrás pars kil fe bo o-yur-duí',
          tip: 'parce que = porque. Delante de «il» se acorta a «parce qu’il», como en «parce qu’il fait beau».'
        },
        conversation: {
          title: 'En la cafetería',
          turns: [
            {
              other: 'Bonjour monsieur, vous désirez ?',
              otherEs: 'Buenos días, señor, ¿qué desea?',
              otherPron: 'Bon-yur me-sié, vu de-zi-ré?',
              options: [
                { t: "Un café crème et un croissant, s'il vous plaît.", es: 'Un café con leche y un croissant, por favor.' },
                { t: 'Ma chambre est au deuxième étage.', es: 'Mi habitación está en el segundo piso.' },
                { t: 'Le train part à neuf heures.', es: 'El tren sale a las nueve.' }
              ],
              answer: "Un café crème et un croissant, s'il vous plaît."
            },
            {
              other: 'Tout de suite. Vous voulez autre chose ?',
              otherEs: 'En seguida. ¿Quiere algo más?',
              otherPron: 'Tu de suít. Vu vu-lé otr shoz?',
              options: [
                { t: 'Je cherche la gare, merci.', es: 'Busco la estación de tren, gracias.' },
                { t: "Un verre d'eau aussi, merci.", es: 'Un vaso de agua también, gracias.' },
                { t: "J'ai mal au dos depuis hier.", es: 'Me duele la espalda desde ayer.' }
              ],
              answer: "Un verre d'eau aussi, merci."
            },
            {
              other: 'Voilà, ça fera six euros cinquante.',
              otherEs: 'Aquí tiene, serán seis euros cincuenta.',
              otherPron: 'Vua-lá, sa fe-rá sis e-ró san-cánt',
              options: [
                { t: 'Je voudrais réserver une chambre.', es: 'Quisiera reservar una habitación.' },
                { t: 'À gauche, après le pont.', es: 'A la izquierda, después del puente.' },
                { t: 'Merci beaucoup, je paie par carte.', pron: 'Mer-sí bo-cú, ye pe par cart.', es: 'Muchas gracias, pago con tarjeta.' }
              ],
              answer: 'Merci beaucoup, je paie par carte.'
            }
          ]
        },
        note: 'En el libro se saluda «Bonjour, comment allez-vous ?» (bon-yur, co-mán ta-lé vu), pero en la calle, con confianza, casi todos dicen «Salut, ça va ?» (sa-lú, sa va). Con el mesero quédese con «Bonjour»: en Francia saludar al entrar abre todas las puertas.'
      },
      {
        id: 'numeros',
        title: 'Números, horas y días',
        icon: '🕒',
        desc: 'Contar, preguntar la hora y quedar con alguien.',
        words: [
          { w: 'Un, deux, trois', pron: 'An, de, truá', es: 'Uno, dos, tres', emoji: '🔢', cw: 'TROIS' },
          { w: 'Dix', pron: 'Dis', es: 'Diez', emoji: '🔟', cw: 'DIX' },
          { w: 'Vingt euros', pron: 'Van-te-ró', es: 'Veinte euros', emoji: '💶', cw: 'VINGT' },
          { w: 'Quelle heure est-il ?', pron: 'Kel er e-tíl?', es: '¿Qué hora es?', emoji: '🕒', cw: 'HEURE' },
          { w: 'Midi', pron: 'Mi-dí', es: 'Mediodía', emoji: '🕛', cw: 'MIDI' },
          { w: "Aujourd'hui", pron: 'O-yur-duí', es: 'Hoy', emoji: '📅', cw: 'AUJOURDHUI' },
          { w: 'Demain', pron: 'De-mán', es: 'Mañana', emoji: '⏭️', cw: 'DEMAIN' },
          { w: 'Lundi', pron: 'Lan-dí', es: 'Lunes', emoji: '🗓️', cw: 'LUNDI' }
        ],
        blank: {
          before: 'Le magasin ouvre à neuf ',
          after: ' du matin.',
          options: ['heures', 'euros', 'jours'],
          answer: 'heures',
          es: 'La tienda abre a las nueve de la mañana.',
          pron: 'Le ma-ga-sán uvr a ne-vér du ma-tán'
        },
        build: {
          es: 'Nos vemos mañana a las diez.',
          target: 'On se voit demain à dix heures.',
          words: ['On', 'se', 'voit', 'demain', 'à', 'dix', 'heures.'],
          distractors: ['gare', 'fromage'],
          pron: 'On se vuá de-mán a di-zér'
        },
        complex: {
          es: 'El lunes no puedo, pero el martes estoy libre toda la tarde.',
          target: "Lundi je ne peux pas, mais mardi je suis libre tout l'après-midi.",
          words: ['Lundi', 'je', 'ne', 'peux', 'pas,', 'mais', 'mardi', 'je', 'suis', 'libre', 'tout', "l'après-midi."],
          distractors: ['billet', 'quai'],
          pron: 'Lan-dí ye ne pe pa, me mar-dí ye suí libr tu la-pre-mi-dí',
          tip: 'Los días van sin «le»: «lundi» = el lunes. Y «l’après-midi» (la-pre-mi-dí) es la tarde, literalmente «después del mediodía».'
        },
        conversation: {
          title: 'Quedando con un amigo',
          turns: [
            {
              other: 'On prend un café ensemble cette semaine ?',
              otherEs: '¿Tomamos un café juntos esta semana?',
              otherPron: 'On pran an ca-fé an-sámbl set se-mén?',
              options: [
                { t: 'Avec plaisir ! Mercredi, ça vous va ?', es: '¡Con gusto! ¿El miércoles le queda bien?' },
                { t: 'Le train a du retard.', es: 'El tren trae retraso.' },
                { t: "J'ai mal au dos.", es: 'Me duele la espalda.' }
              ],
              answer: 'Avec plaisir ! Mercredi, ça vous va ?'
            },
            {
              other: 'Mercredi, parfait. À quelle heure ?',
              otherEs: 'El miércoles, perfecto. ¿A qué hora?',
              otherPron: 'Mer-cre-dí, par-fé. A kel er?',
              options: [
                { t: 'Un kilo de tomates, merci.', es: 'Un kilo de jitomates, gracias.' },
                { t: 'Vers dix heures et demie, au café de la place.', es: 'Como a las diez y media, en el café de la plaza.' },
                { t: 'Ma chambre est au deuxième étage.', es: 'Mi habitación está en el segundo piso.' }
              ],
              answer: 'Vers dix heures et demie, au café de la place.'
            },
            {
              other: "D'accord, à mercredi alors !",
              otherEs: '¡De acuerdo, hasta el miércoles entonces!',
              otherPron: 'Da-cór, a mer-cre-dí a-lór!',
              options: [
                { t: 'Tournez à droite au feu.', es: 'Dé vuelta a la derecha en el semáforo.' },
                { t: "Je cherche l'hôpital.", es: 'Busco el hospital.' },
                { t: 'Parfait, à mercredi, bonne journée !', pron: 'Par-fé, a mer-cre-dí, bon yur-né!', es: 'Perfecto, hasta el miércoles, ¡que tenga buen día!' }
              ],
              answer: 'Parfait, à mercredi, bonne journée !'
            }
          ]
        },
        note: 'Los números del 70 al 99 tienen su truco: 70 es «soixante-dix» (suá-sant-dis, sesenta y diez), 80 es «quatre-vingts» (catr-ván, cuatro veintes) y 90 es «quatre-vingt-dix». Al pagar, si no entiende la cantidad, pida «Vous pouvez l’écrire ?» (vu pu-vé le-crír, ¿me lo puede escribir?).'
      },
      {
        id: 'mercado', title: 'Mercado y compras', icon: '🧺',
        desc: 'Preguntar precios y llevar fruta, pan y queso a casa.',
        words: [
          { w: 'Combien ça coûte ?', pron: 'Com-bián sa cut?', es: '¿Cuánto cuesta esto?', emoji: '❓', cw: 'COMBIEN' },
          { w: 'Un kilo de poires', pron: 'An ki-ló de puár', es: 'Un kilo de peras', emoji: '🍐', cw: 'POIRES' },
          { w: 'Du fromage', pron: 'Du fro-másh', es: 'Queso', emoji: '🧀', cw: 'FROMAGE' },
          { w: 'Du pain frais', pron: 'Du pan fré', es: 'Pan fresco', emoji: '🥖', cw: 'PAIN' },
          { w: 'Des tomates mûres', pron: 'De to-mát mur', es: 'Tomates maduros', emoji: '🍅', cw: 'TOMATES' },
          { w: "C'est trop cher", pron: 'Se tro sher', es: 'Es muy caro', emoji: '🏷️', cw: 'CHER' },
          { w: 'Un sac, merci', pron: 'An sac, mer-sí', es: 'Una bolsa, gracias', emoji: '🛍️', cw: 'SAC' },
          { w: 'La monnaie', pron: 'La mo-né', es: 'El cambio / las monedas', emoji: '🪙', cw: 'MONNAIE' }
        ],
        blank: {
          before: 'Je voudrais un kilo de ', after: ", s'il vous plaît.",
          options: ['tomates', 'billets', 'clés'], answer: 'tomates',
          es: 'Quisiera un kilo de tomates, por favor.',
          pron: 'Ye vu-dré an ki-ló de to-mát, sil vu plé'
        },
        build: {
          es: 'Quisiera un kilo de peras bien maduras.',
          target: 'Je voudrais un kilo de poires bien mûres.',
          words: ['Je', 'voudrais', 'un', 'kilo', 'de', 'poires', 'bien', 'mûres.'],
          distractors: ['train', 'chambre'],
          pron: 'Ye vu-dré an ki-ló de puár bián mur'
        },
        complex: {
          es: 'Estos tomates se ven bonitos, pero prefiero los del mercado.',
          target: 'Ces tomates sont belles, mais je préfère celles du marché.',
          words: ['Ces', 'tomates', 'sont', 'belles,', 'mais', 'je', 'préfère', 'celles', 'du', 'marché.'],
          distractors: ['hier', 'valise'],
          pron: 'Se to-mát son bel, me ye pre-fér sel du mar-shé',
          tip: 'mais = pero. Sirve para oponer dos ideas: algo está bien, pero usted prefiere otra cosa.'
        },
        conversation: {
          title: 'En el mercado',
          turns: [
            {
              other: "Bonjour monsieur, les poires sont très bonnes aujourd'hui !",
              otherEs: 'Buenos días, señor, ¡hoy las peras están muy buenas!',
              otherPron: 'Bon-yur me-sié, le puár son tre bon o-yur-duí!',
              options: [
                { t: "Parfait, j'en voudrais un kilo, s'il vous plaît.", es: 'Perfecto, quisiera un kilo, por favor.' },
                { t: 'Ma chambre donne sur la cour.', es: 'Mi habitación da al patio.' },
                { t: 'Je descends à la prochaine station.', es: 'Me bajo en la próxima estación.' }
              ],
              answer: "Parfait, j'en voudrais un kilo, s'il vous plaît."
            },
            {
              other: 'Voilà. Et avec ça ?',
              otherEs: 'Aquí tiene. ¿Y algo más?',
              otherPron: 'Vua-lá. E a-véc sa?',
              options: [
                { t: 'Le musée ferme à six heures.', es: 'El museo cierra a las seis.' },
                { t: 'Je suis né au Mexique.', es: 'Nací en México.' },
                { t: 'Un peu de fromage aussi, merci.', es: 'Un poco de queso también, gracias.' }
              ],
              answer: 'Un peu de fromage aussi, merci.'
            },
            {
              other: 'Ça fera neuf euros. Vous payez comment ?',
              otherEs: 'Serán nueve euros. ¿Cómo paga?',
              otherPron: 'Sa fe-rá nef e-ró. Vu pe-yé co-mán?',
              options: [
                { t: 'En espèces, voilà dix euros.', pron: 'An nes-pés, vua-lá di ze-ró.', es: 'En efectivo, aquí tiene diez euros.' },
                { t: 'À gauche, après le pont.', es: 'A la izquierda, después del puente.' },
                { t: 'Je prends ce médicament le matin.', es: 'Tomo esta medicina en la mañana.' }
              ],
              answer: 'En espèces, voilà dix euros.'
            }
          ]
        },
        note: 'En el mercado le van a preguntar «Et avec ça ?» (e a-véc sa), que en el libro sería «¿desea algo más?». Si ya terminó, responda con una sonrisa: «Ce sera tout, merci» (se se-rá tu, mer-sí), «eso es todo, gracias».'
      },
      {
        id: 'restaurante',
        title: 'En el restaurante',
        icon: '🍽️',
        desc: 'Reservar, pedir del menú y decir qué le gustó.',
        words: [
          { w: 'Le menu', pron: 'Le me-nú', es: 'El menú del día (entrada y plato)', emoji: '📜', cw: 'MENU' },
          { w: 'Le plat du jour', pron: 'Le pla du yur', es: 'El platillo del día', emoji: '🍲', cw: 'PLAT' },
          { w: "L'entrée", pron: 'Lan-tré', es: 'La entrada (primer plato)', emoji: '🥗', cw: 'ENTRÉE' },
          { w: 'Le vin rouge', pron: 'Le van rush', es: 'El vino tinto', emoji: '🍷', cw: 'VIN' },
          { w: 'Une carafe d’eau', pron: 'Un ca-ráf do', es: 'Una jarra de agua', emoji: '🚰', cw: 'CARAFE' },
          { w: 'Le dessert', pron: 'Le de-sér', es: 'El postre', emoji: '🍰', cw: 'DESSERT' },
          { w: "C'était délicieux", pron: 'Se-té de-li-sié', es: 'Estuvo delicioso', emoji: '😋', cw: 'DÉLICIEUX' },
          { w: 'Une réservation', pron: 'Un re-ser-va-sión', es: 'Una reservación', emoji: '📞', cw: 'RÉSERVATION' }
        ],
        blank: {
          before: 'Comme dessert, je voudrais une ',
          after: ' au chocolat.',
          options: ['mousse', 'gare', 'chambre'],
          answer: 'mousse',
          es: 'De postre, quisiera una mousse de chocolate.',
          pron: 'Com de-sér, ye vu-dré un mus o sho-co-lá'
        },
        build: {
          es: 'Una mesa para dos, tengo una reservación.',
          target: "Une table pour deux, j'ai une réservation.",
          words: ['Une', 'table', 'pour', 'deux,', "j'ai", 'une', 'réservation.'],
          distractors: ['billet', 'lundi'],
          pron: 'Un tabl pur de, ye un re-ser-va-sión'
        },
        complex: {
          es: 'Voy a pedir el platillo del día porque se ve muy rico.',
          target: "Je vais prendre le plat du jour parce qu'il a l'air délicieux.",
          words: ['Je', 'vais', 'prendre', 'le', 'plat', 'du', 'jour', 'parce', "qu'il", 'a', "l'air", 'délicieux.'],
          distractors: ['quai', 'valise'],
          pron: 'Ye ve prandr le pla du yur pars kil a ler de-li-sié',
          tip: '«Je vais prendre» (ye ve prandr) = voy a pedir. Es la forma más natural de ordenar en un restaurante.'
        },
        conversation: {
          title: 'Cenando en un bistró',
          turns: [
            {
              other: 'Bonsoir, vous avez réservé ?',
              otherEs: 'Buenas noches, ¿tiene reservación?',
              otherPron: 'Bon-suár, vu za-vé re-ser-vé?',
              options: [
                { t: 'Oui, une table pour deux au nom de García.', es: 'Sí, una mesa para dos a nombre de García.' },
                { t: 'Le quai numéro cinq, merci.', es: 'El andén número cinco, gracias.' },
                { t: "J'ai de la fièvre.", es: 'Tengo fiebre.' }
              ],
              answer: 'Oui, une table pour deux au nom de García.'
            },
            {
              other: 'Vous avez choisi ?',
              otherEs: '¿Ya eligió?',
              otherPron: 'Vu za-vé shua-sí?',
              options: [
                { t: 'Un aller-retour pour Paris.', es: 'Un boleto de ida y vuelta a París.' },
                { t: "Oui, le plat du jour et une carafe d'eau, s'il vous plaît.", es: 'Sí, el platillo del día y una jarra de agua, por favor.' },
                { t: 'Ma fille habite à Lyon.', es: 'Mi hija vive en Lyon.' }
              ],
              answer: "Oui, le plat du jour et une carafe d'eau, s'il vous plaît."
            },
            {
              other: "Tout s'est bien passé ?",
              otherEs: '¿Todo estuvo bien?',
              otherPron: 'Tu se bián pa-sé?',
              options: [
                { t: 'Je cherche la pharmacie.', es: 'Busco la farmacia.' },
                { t: 'Le train part à neuf heures.', es: 'El tren sale a las nueve.' },
                { t: "C'était délicieux, merci ! L'addition, s'il vous plaît.", pron: 'Se-té de-li-sié, mer-sí! La-di-sión, sil vu plé.', es: 'Estuvo delicioso, ¡gracias! La cuenta, por favor.' }
              ],
              answer: "C'était délicieux, merci ! L'addition, s'il vous plaît."
            }
          ]
        },
        note: 'En Francia «l’entrée» (lan-tré) es el primer plato, no el plato fuerte, y «le menu» es la comida completa a precio fijo; la carta se llama «la carte». La jarra de agua de la llave es gratis: puede pedirla sin pena. La propina ya viene incluida en la cuenta; dejar unas monedas es un detalle, no una obligación.'
      },
      {
        id: 'hotel', title: 'Hotel y viaje', icon: '🏨',
        desc: 'Llegar, descansar bien y desayunar sin prisas.',
        words: [
          { w: 'Une chambre calme', pron: 'Un shámbr calm', es: 'Una habitación tranquila', emoji: '🛏️', cw: 'CHAMBRE' },
          { w: "J'ai une réservation", pron: 'Ye un re-ser-va-sión', es: 'Tengo una reservación', emoji: '📅', cw: 'RÉSERVÉ' },
          { w: 'La clé', pron: 'La clé', es: 'La llave', emoji: '🔑', cw: 'CLÉ' },
          { w: "L'ascenseur", pron: 'La-san-sér', es: 'El elevador', emoji: '🛗', cw: 'ASCENSEUR' },
          { w: 'Le petit déjeuner', pron: 'Le pe-tí de-ye-né', es: 'El desayuno', emoji: '🍳', cw: 'DÉJEUNER' },
          { w: 'La valise', pron: 'La va-líz', es: 'La maleta', emoji: '🧳', cw: 'VALISE' },
          { w: 'Le passeport', pron: 'Le pas-pór', es: 'El pasaporte', emoji: '🛂', cw: 'PASSEPORT' },
          { w: 'Le mot de passe du wifi', pron: 'Le mo de pas du ui-fí', es: 'La clave del wifi', emoji: '📶', cw: 'WIFI' }
        ],
        blank: {
          before: 'Je voudrais une chambre pour deux ', after: ", s'il vous plaît.",
          options: ['nuits', 'kilos', 'cafés'], answer: 'nuits',
          es: 'Quisiera una habitación por dos noches, por favor.',
          pron: 'Ye vu-dré un shámbr pur de nuí, sil vu plé'
        },
        build: {
          es: '¿A qué hora es el desayuno?',
          target: 'À quelle heure est le petit déjeuner ?',
          words: ['À', 'quelle', 'heure', 'est', 'le', 'petit', 'déjeuner', '?'],
          distractors: ['gare', 'hier'],
          pron: 'A kel er e le pe-tí de-ye-né?'
        },
        complex: {
          es: 'Cuando llego al hotel, descanso un poco.',
          target: "Quand j'arrive à l'hôtel, je me repose un peu.",
          words: ['Quand', "j'arrive", 'à', "l'hôtel,", 'je', 'me', 'repose', 'un', 'peu.'],
          distractors: ['demain', 'fromage'],
          pron: 'Can ya-rív a lo-tél, ye me re-póz an pe',
          tip: 'quand = cuando. Pone primero el momento y luego lo que usted hace, igual que en español.'
        },
        conversation: {
          title: 'Llegada al hotel',
          turns: [
            {
              other: 'Bonsoir monsieur, vous avez une réservation ?',
              otherEs: 'Buenas tardes, señor, ¿tiene una reservación?',
              otherPron: 'Bon-suár me-sié, vu za-vé un re-ser-va-sión?',
              options: [
                { t: 'Un kilo de tomates, merci.', es: 'Un kilo de tomates, gracias.' },
                { t: 'Oui, une chambre calme pour deux nuits.', es: 'Sí, una habitación tranquila por dos noches.' },
                { t: 'Je cherche le quai numéro cinq.', es: 'Busco el andén número cinco.' }
              ],
              answer: 'Oui, une chambre calme pour deux nuits.'
            },
            {
              other: "Parfait. Votre passeport, s'il vous plaît.",
              otherEs: 'Perfecto. Su pasaporte, por favor.',
              otherPron: 'Par-fé. Votr pas-pór, sil vu plé',
              options: [
                { t: 'Le voilà, et je paie par carte.', es: 'Aquí está, y pago con tarjeta.' },
                { t: 'Ces poires sont très mûres.', es: 'Estas peras están muy maduras.' },
                { t: "J'ai de la fièvre depuis hier.", es: 'Tengo fiebre desde ayer.' }
              ],
              answer: 'Le voilà, et je paie par carte.'
            },
            {
              other: "Chambre douze, l'ascenseur est à droite.",
              otherEs: 'Habitación doce, el elevador está a la derecha.',
              otherPron: 'Shámbr dus, la-san-sér e ta druát',
              options: [
                { t: "Je suis d'accord avec vous.", es: 'Estoy de acuerdo con usted.' },
                { t: 'Un aller-retour pour Paris.', es: 'Un boleto de ida y vuelta a París.' },
                { t: 'Merci, à quelle heure est le petit déjeuner ?', pron: 'Mer-sí, a kel er e le pe-tí de-ye-né?', es: 'Gracias, ¿a qué hora es el desayuno?' }
              ],
              answer: 'Merci, à quelle heure est le petit déjeuner ?'
            }
          ]
        },
        note: 'Ojo cariñoso: en Francia la planta baja es «le rez-de-chaussée» (le re-de-sho-sé) y el «premier étage» (pre-mié e-tásh) ya es un piso arriba. Si las escaleras le pesan, pida «près de l’ascenseur» (pre de la-san-sér), cerca del elevador.'
      },
      {
        id: 'doctor', title: 'Doctor y salud', icon: '🩺',
        desc: 'Decir qué le duele y entender la receta.',
        words: [
          { w: "J'ai mal au dos", pron: 'Ye mal o do', es: 'Me duele la espalda', emoji: '🦴', cw: 'DOS' },
          { w: 'Le médecin', pron: 'Le med-sán', es: 'El médico', emoji: '👨‍⚕️', cw: 'MÉDECIN' },
          { w: 'La pharmacie', pron: 'La far-ma-sí', es: 'La farmacia', emoji: '💚', cw: 'PHARMACIE' },
          { w: 'Le médicament', pron: 'Le me-di-ca-mán', es: 'La medicina', emoji: '💊', cw: 'MÉDICAMENT' },
          { w: 'La fièvre', pron: 'La fiévr', es: 'La fiebre', emoji: '🌡️', cw: 'FIÈVRE' },
          { w: 'La douleur', pron: 'La du-lér', es: 'El dolor', emoji: '😖', cw: 'DOULEUR' },
          { w: 'La tension', pron: 'La tan-sión', es: 'La presión arterial', emoji: '🩺', cw: 'TENSION' },
          { w: 'Un rendez-vous', pron: 'An ran-de-vú', es: 'Una cita', emoji: '⏰', cw: 'RENDEZVOUS' }
        ],
        blank: {
          before: "J'ai mal à la ", after: ' depuis hier.',
          options: ['gorge', 'gare', 'table'], answer: 'gorge',
          es: 'Me duele la garganta desde ayer.',
          pron: 'Ye mal a la gorsh de-puí iér'
        },
        build: {
          es: 'Tomo esta medicina dos veces al día.',
          target: 'Je prends ce médicament deux fois par jour.',
          words: ['Je', 'prends', 'ce', 'médicament', 'deux', 'fois', 'par', 'jour.'],
          distractors: ['train', 'jardin'],
          pron: 'Ye pran se me-di-ca-mán de fuá par yur'
        },
        complex: {
          es: 'Tengo fiebre, así que hoy me quedo en cama.',
          target: "J'ai de la fièvre, donc je reste au lit aujourd'hui.",
          words: ["J'ai", 'de', 'la', 'fièvre,', 'donc', 'je', 'reste', 'au', 'lit', "aujourd'hui."],
          distractors: ['demain', 'musée'],
          pron: 'Ye de la fiévr, donc ye rest o li o-yur-duí',
          tip: 'donc = así que, por eso. Primero la causa, luego la consecuencia: tengo fiebre, donc descanso.'
        },
        conversation: {
          title: 'Con el médico',
          turns: [
            {
              other: "Bonjour monsieur, qu'est-ce qui ne va pas ?",
              otherEs: 'Buenos días, señor, ¿qué le pasa?',
              otherPron: 'Bon-yur me-sié, kes ki ne va pa?',
              options: [
                { t: "J'ai mal au dos depuis trois jours.", es: 'Me duele la espalda desde hace tres días.' },
                { t: 'Je voudrais une table en terrasse.', es: 'Quisiera una mesa en la terraza.' },
                { t: 'Mon train part à neuf heures.', es: 'Mi tren sale a las nueve.' }
              ],
              answer: "J'ai mal au dos depuis trois jours."
            },
            {
              other: 'Vous avez de la fièvre aussi ?',
              otherEs: '¿También tiene fiebre?',
              otherPron: 'Vu za-vé de la fiévr o-sí?',
              options: [
                { t: 'Oui, un aller-retour pour Paris.', es: 'Sí, un boleto de ida y vuelta a París.' },
                { t: 'Non, mais je dors très mal la nuit.', es: 'No, pero duermo muy mal en la noche.' },
                { t: 'La boulangerie est au coin de la rue.', es: 'La panadería está en la esquina.' }
              ],
              answer: 'Non, mais je dors très mal la nuit.'
            },
            {
              other: 'Reposez-vous et prenez ce médicament le soir.',
              otherEs: 'Descanse y tome esta medicina en la noche.',
              otherPron: 'Re-po-zé vu e pre-né se me-di-ca-mán le suár',
              options: [
                { t: 'Parfait, je prends le croissant.', es: 'Perfecto, me llevo el croissant.' },
                { t: 'Ma fille habite près du jardin.', es: 'Mi hija vive cerca del jardín.' },
                { t: "D'accord, merci docteur, je vais me reposer.", pron: 'Da-cór, mer-sí doc-tér, ye ve me re-po-zé.', es: 'De acuerdo, gracias, doctor, voy a descansar.' }
              ],
              answer: "D'accord, merci docteur, je vais me reposer."
            }
          ]
        },
        note: 'En el libro el dolor es «la douleur» (la du-lér), pero en la calle la gente dice «ça fait mal» (sa fe mal), «duele». Y un dato que ayuda: las farmacias en Francia se reconocen por su cruz verde encendida, y ahí le toman la presión con gusto.'
      },
      {
        id: 'familia', title: 'Familia y casa', icon: '🏠',
        desc: 'Hablar de los suyos, la comida del domingo y el jardín.',
        words: [
          { w: 'Ma femme', pron: 'Ma fam', es: 'Mi esposa', emoji: '💐', cw: 'FEMME' },
          { w: 'Mon fils', pron: 'Mon fis', es: 'Mi hijo', emoji: '🧔', cw: 'FILS' },
          { w: 'Ma fille', pron: 'Ma fiy', es: 'Mi hija', emoji: '👩', cw: 'FILLE' },
          { w: 'Les petits-enfants', pron: 'Le pe-tí zan-fán', es: 'Los nietos', emoji: '👶', cw: 'ENFANTS' },
          { w: 'La maison', pron: 'La me-zón', es: 'La casa', emoji: '🏡', cw: 'MAISON' },
          { w: 'Le jardin', pron: 'Le yar-dán', es: 'El jardín', emoji: '🌻', cw: 'JARDIN' },
          { w: 'Un câlin', pron: 'An ca-lán', es: 'Un abrazo', emoji: '🤗', cw: 'CÂLIN' },
          { w: 'On mange ensemble', pron: 'On mansh an-sámbl', es: 'Comemos juntos', emoji: '🍽️', cw: 'ENSEMBLE' }
        ],
        blank: {
          before: 'Ma fille habite dans une maison avec un grand ', after: '.',
          options: ['jardin', 'billet', 'café'], answer: 'jardin',
          es: 'Mi hija vive en una casa con un jardín grande.',
          pron: 'Ma fiy a-bít dan zun me-zón a-véc an gran yar-dán'
        },
        build: {
          es: 'Mis nietos vienen el domingo a comer.',
          target: 'Mes petits-enfants viennent dimanche pour le repas.',
          words: ['Mes', 'petits-enfants', 'viennent', 'dimanche', 'pour', 'le', 'repas.'],
          distractors: ['train', 'hôtel'],
          pron: 'Me pe-tí zan-fán vién di-mánsh pur le re-pá'
        },
        complex: {
          es: 'Mi hija cocina muy bien, entonces seguido comemos en su casa.',
          target: 'Ma fille cuisine très bien, alors on mange souvent chez elle.',
          words: ['Ma', 'fille', 'cuisine', 'très', 'bien,', 'alors', 'on', 'mange', 'souvent', 'chez', 'elle.'],
          distractors: ['hier', 'gare'],
          pron: 'Ma fiy cui-zín tre bián, a-lór on mansh su-ván she el',
          tip: 'alors = entonces. Es la palabrita que los franceses usan a cada rato para seguir la historia.'
        },
        conversation: {
          title: 'Una visita en casa',
          turns: [
            {
              other: 'Bonjour ! Vos petits-enfants sont là dimanche ?',
              otherEs: '¡Buenos días! ¿Sus nietos vienen el domingo?',
              otherPron: 'Bon-yur! Vo pe-tí zan-fán son la di-mánsh?',
              options: [
                { t: 'Le train a du retard ce matin.', es: 'El tren trae retraso esta mañana.' },
                { t: 'Oui, on mange tous ensemble à la maison.', es: 'Sí, comemos todos juntos en la casa.' },
                { t: "J'ai de la fièvre depuis hier.", es: 'Tengo fiebre desde ayer.' }
              ],
              answer: 'Oui, on mange tous ensemble à la maison.'
            },
            {
              other: 'Quelle chance ! Qui cuisine ?',
              otherEs: '¡Qué suerte! ¿Quién cocina?',
              otherPron: 'Kel shans! Ki cui-zín?',
              options: [
                { t: 'Ma fille cuisine, et moi je prépare le café.', es: 'Mi hija cocina, y yo preparo el café.' },
                { t: 'Je descends à la prochaine station.', es: 'Me bajo en la próxima estación.' },
                { t: "C'est au deuxième étage.", es: 'Es en el segundo piso.' }
              ],
              answer: 'Ma fille cuisine, et moi je prépare le café.'
            },
            {
              other: 'Vous avez un très beau jardin.',
              otherEs: 'Tiene usted un jardín muy bonito.',
              otherPron: 'Vu za-vé an tre bo yar-dán',
              options: [
                { t: "L'addition, s'il vous plaît.", es: 'La cuenta, por favor.' },
                { t: 'Je suis perdu, excusez-moi.', es: 'Estoy perdido, disculpe.' },
                { t: 'Merci, venez prendre un café avec nous !', pron: 'Mer-sí, ve-né prandr an ca-fé a-vék nu!', es: '¡Gracias, venga a tomarse un café con nosotros!' }
              ],
              answer: 'Merci, venez prendre un café avec nous !'
            }
          ]
        },
        note: 'Con la familia no se usa «vous» sino «tu», y a los nietos se les dice con cariño «les petits» (le pe-tí), los chiquitos. En la calle, «on» (on) casi siempre reemplaza a «nous»: «on mange» suena mucho más natural que el «nous mangeons» del libro.'
      },
      {
        id: 'ciudad', title: 'Ciudad y direcciones', icon: '🗺️',
        desc: 'Preguntar por una calle y llegar caminando sin perderse.',
        words: [
          { w: 'Tout droit', pron: 'Tu druá', es: 'Todo derecho', emoji: '⬆️', cw: 'DROIT' },
          { w: 'Le pont', pron: 'Le pon', es: 'El puente', emoji: '🌉', cw: 'PONT' },
          { w: 'La rue', pron: 'La ru', es: 'La calle', emoji: '🛣️', cw: 'RUE' },
          { w: 'Le musée', pron: 'Le mu-zé', es: 'El museo', emoji: '🏛️', cw: 'MUSÉE' },
          { w: 'La boulangerie', pron: 'La bu-lan-ye-rí', es: 'La panadería', emoji: '🥖', cw: 'BOULANGER' },
          { w: 'Je suis perdu', pron: 'Ye suí per-dú', es: 'Estoy perdido', emoji: '🧭', cw: 'PERDU' },
          { w: 'Le feu rouge', pron: 'Le fe rush', es: 'El semáforo en rojo', emoji: '🚦', cw: 'ROUGE' },
          { w: "C'est loin ?", pron: 'Se luán?', es: '¿Está lejos?', emoji: '📏', cw: 'LOIN' }
        ],
        blank: {
          before: 'Après le pont, tournez à ', after: ' vers la gare.',
          options: ['gauche', 'faim', 'demain'], answer: 'gauche',
          es: 'Después del puente, dé vuelta a la izquierda hacia la estación.',
          pron: 'A-pré le pon, tur-né a gosh ver la gar'
        },
        build: {
          es: 'Disculpe, ¿la estación está lejos de aquí?',
          target: "Excusez-moi, la gare est loin d'ici ?",
          words: ['Excusez-moi,', 'la', 'gare', 'est', 'loin', "d'ici", '?'],
          distractors: ['fromage', 'hier'],
          pron: 'Ex-cu-zé muá, la gar e luán di-sí?'
        },
        complex: {
          es: 'Aunque la ciudad es grande, paseo sin miedo.',
          target: 'Bien que la ville soit grande, je me promène sans peur.',
          words: ['Bien', 'que', 'la', 'ville', 'soit', 'grande,', 'je', 'me', 'promène', 'sans', 'peur.'],
          distractors: ['demain', 'valise'],
          pron: 'Bián ke la vil suá grand, ye me pro-mén san per',
          tip: 'bien que = aunque. Después el verbo cambia un poquito: «la ville soit grande», no «est». Suena elegante y se usa mucho.'
        },
        conversation: {
          title: 'Preguntar una dirección',
          turns: [
            {
              other: 'Bonjour, vous cherchez quelque chose ?',
              otherEs: 'Buenos días, ¿busca algo?',
              otherPron: 'Bon-yur, vu sher-shé kelk shoz?',
              options: [
                { t: "Oui, le musée, s'il vous plaît. C'est loin ?", es: 'Sí, el museo, por favor. ¿Está lejos?' },
                { t: 'Un kilo de poires bien mûres.', es: 'Un kilo de peras bien maduras.' },
                { t: 'Je prends ce médicament le soir.', es: 'Tomo esta medicina en la noche.' }
              ],
              answer: "Oui, le musée, s'il vous plaît. C'est loin ?"
            },
            {
              other: 'Non, tout droit, puis à gauche après le pont.',
              otherEs: 'No, todo derecho y luego a la izquierda después del puente.',
              otherPron: 'Non, tu druá, puí a gosh a-pré le pon',
              options: [
                { t: 'Ma chambre est très calme.', es: 'Mi habitación es muy tranquila.' },
                { t: 'Tout droit, puis à gauche. Merci beaucoup !', es: '¡Todo derecho y luego a la izquierda. Muchas gracias!' },
                { t: 'Je voudrais un croissant, merci.', es: 'Quisiera un croissant, gracias.' }
              ],
              answer: 'Tout droit, puis à gauche. Merci beaucoup !'
            },
            {
              other: 'Vous y serez dans dix minutes à pied.',
              otherEs: 'Llegará en diez minutos caminando.',
              otherPron: 'Vu zi se-ré dan di mi-nút a pié',
              options: [
                { t: 'Le train part du quai cinq.', es: 'El tren sale del andén cinco.' },
                { t: 'Mes petits-enfants viennent dimanche.', es: 'Mis nietos vienen el domingo.' },
                { t: 'Parfait, je vais marcher tranquillement. Bonne journée !', pron: 'Par-fé, ye ve mar-shé tran-kil-mán. Bon yur-né!', es: 'Perfecto, voy a caminar con calma. ¡Que tenga buen día!' }
              ],
              answer: 'Parfait, je vais marcher tranquillement. Bonne journée !'
            }
          ]
        },
        note: 'Antes de preguntar una dirección, en Francia se empieza siempre con «Excusez-moi, bonjour» (ex-cu-zé muá, bon-yur). Sin el saludo suena brusco; con él, hasta le acompañan media cuadra. Y «à pied» (a pié) es caminando, literalmente «a pie».'
      },
      {
        id: 'tren', title: 'En el tren y en París', icon: '🚆',
        desc: 'Comprar su boleto y llegar a ver la Torre Eiffel.',
        words: [
          { w: 'Le billet', pron: 'Le bi-yé', es: 'El boleto', emoji: '🎟️', cw: 'BILLET' },
          { w: 'Le train', pron: 'Le tran', es: 'El tren', emoji: '🚆', cw: 'TRAIN' },
          { w: 'La gare', pron: 'La gar', es: 'La estación de tren', emoji: '🏢', cw: 'GARE' },
          { w: 'Le quai', pron: 'Le ke', es: 'El andén', emoji: '🛤️', cw: 'QUAI' },
          { w: 'Le retard', pron: 'Le re-tár', es: 'El retraso', emoji: '⏳', cw: 'RETARD' },
          { w: 'Un aller-retour', pron: 'An na-lé re-túr', es: 'Un boleto de ida y vuelta', emoji: '↔️', cw: 'RETOUR' },
          { w: 'La Tour Eiffel', pron: 'La tur e-fél', es: 'La Torre Eiffel', emoji: '🗼', cw: 'EIFFEL' },
          { w: 'Une place côté fenêtre', pron: 'Un plas co-té fe-nétr', es: 'Un asiento junto a la ventana', emoji: '🪟', cw: 'FENÊTRE' }
        ],
        blank: {
          before: 'Le train pour Paris part du ', after: ' numéro cinq.',
          options: ['quai', 'jardin', 'café'], answer: 'quai',
          es: 'El tren a París sale del andén número cinco.',
          pron: 'Le tran pur Pa-rí par du ke nu-me-ró sank'
        },
        build: {
          es: 'Un boleto de ida y vuelta a París, por favor.',
          target: "Un aller-retour pour Paris, s'il vous plaît.",
          words: ['Un', 'aller-retour', 'pour', 'Paris,', "s'il", 'vous', 'plaît.'],
          distractors: ['fromage', 'hier'],
          pron: 'An na-lé re-túr pur Pa-rí, sil vu plé'
        },
        complex: {
          es: 'Cuando llega el tren, me subo con mi maleta.',
          target: 'Quand le train arrive, je monte avec ma valise.',
          words: ['Quand', 'le', 'train', 'arrive,', 'je', 'monte', 'avec', 'ma', 'valise.'],
          distractors: ['demain', 'musée'],
          pron: 'Can le tran a-rív, ye mont a-véc ma va-líz',
          tip: 'quand = cuando. En la estación le sirve para todo: «quand le train arrive», cuando llega el tren.'
        },
        conversation: {
          title: 'En la taquilla de la estación',
          turns: [
            {
              other: 'Bonjour, vous allez où ?',
              otherEs: 'Buenos días, ¿a dónde va?',
              otherPron: 'Bon-yur, vu za-lé u?',
              options: [
                { t: "J'ai mal à la gorge.", es: 'Me duele la garganta.' },
                { t: 'Une table pour deux, merci.', es: 'Una mesa para dos, gracias.' },
                { t: "À Paris, un aller-retour, s'il vous plaît.", es: 'A París, un boleto de ida y vuelta, por favor.' }
              ],
              answer: "À Paris, un aller-retour, s'il vous plaît."
            },
            {
              other: 'Le prochain train part à neuf heures, quai cinq.',
              otherEs: 'El próximo tren sale a las nueve, andén cinco.',
              otherPron: 'Le pro-shán tran par a nef er, ke sank',
              options: [
                { t: 'Parfait, une place côté fenêtre si possible.', es: 'Perfecto, un asiento junto a la ventana si se puede.' },
                { t: 'Ces tomates sont très belles.', es: 'Estos tomates se ven muy bonitos.' },
                { t: "Je me repose au lit aujourd'hui.", es: 'Hoy descanso en cama.' }
              ],
              answer: 'Parfait, une place côté fenêtre si possible.'
            },
            {
              other: 'Voilà votre billet. Bon voyage !',
              otherEs: 'Aquí está su boleto. ¡Buen viaje!',
              otherPron: 'Vua-lá votr bi-yé. Bon vua-yásh!',
              options: [
                { t: 'La pharmacie est au coin de la rue.', es: 'La farmacia está en la esquina.' },
                { t: 'Merci beaucoup, je vais voir la Tour Eiffel !', pron: 'Mer-sí bo-cú, ye ve vuar la tur e-fél!', es: '¡Muchas gracias, voy a ver la Torre Eiffel!' },
                { t: 'On mange chez ma fille dimanche.', es: 'El domingo comemos en casa de mi hija.' }
              ],
              answer: 'Merci beaucoup, je vais voir la Tour Eiffel !'
            }
          ]
        },
        note: 'En los letreros de la estación verá «départs» (de-pár, salidas) y «arrivées» (a-ri-vé, llegadas). Y en la calle nadie dice «la Tour Eiffel» completa todo el día: con «la Tour» (la tur) todos en París saben de cuál habla.'
      },
      {
        id: 'conversar', title: 'Conversar y opinar', icon: '💬',
        desc: 'Dar su opinión, estar de acuerdo y platicar de verdad.',
        words: [
          { w: 'À mon avis', pron: 'A mon na-ví', es: 'En mi opinión', emoji: '💭', cw: 'AVIS' },
          { w: 'Parce que', pron: 'Pars ke', es: 'Porque', emoji: '💡', cw: 'PARCEQUE' },
          { w: 'Pourtant', pron: 'Pur-tán', es: 'Sin embargo', emoji: '🤔', cw: 'POURTANT' },
          { w: 'En revanche', pron: 'An re-vánsh', es: 'En cambio', emoji: '⚖️', cw: 'REVANCHE' },
          { w: "D'abord", pron: 'Da-bór', es: 'Primero, para empezar', emoji: '1️⃣', cw: 'ABORD' },
          { w: 'Enfin', pron: 'An-fán', es: 'Por fin / en fin', emoji: '🏁', cw: 'ENFIN' },
          { w: "Je suis d'accord", pron: 'Ye suí da-cór', es: 'Estoy de acuerdo', emoji: '👍', cw: 'ACCORD' },
          { w: 'Je ne suis pas sûr', pron: 'Ye ne suí pa sur', es: 'No estoy seguro', emoji: '🤷', cw: 'SÛR' }
        ],
        blank: {
          before: 'À mon ', after: ', Paris est magnifique au printemps.',
          options: ['avis', 'train', 'kilo'], answer: 'avis',
          es: 'En mi opinión, París es precioso en primavera.',
          pron: 'A mon na-ví, Pa-rí e ma-ñi-fíc o pran-tán'
        },
        build: {
          es: 'Estoy de acuerdo con usted, es verdad.',
          target: "Je suis d'accord avec vous, c'est vrai.",
          words: ['Je', 'suis', "d'accord", 'avec', 'vous,', "c'est", 'vrai.'],
          distractors: ['train', 'demain'],
          pron: 'Ye suí da-cór a-véc vu, se vre'
        },
        complex: {
          es: 'París es precioso en primavera, pero hay mucha gente.',
          target: 'Paris est magnifique au printemps, mais il y a beaucoup de monde.',
          words: ['Paris', 'est', 'magnifique', 'au', 'printemps,', 'mais', 'il', 'y', 'a', 'beaucoup', 'de', 'monde.'],
          distractors: ['hier', 'valise'],
          pron: 'Pa-rí e ma-ñi-fíc o pran-tán, me il i a bo-cú de mond',
          tip: 'mais = pero, y «il y a» (il i a) = hay. Con esas dos ya puede opinar de cualquier lugar: es bonito, mais il y a…'
        },
        conversation: {
          title: 'Una plática en el parque',
          turns: [
            {
              other: 'Vous aimez vivre ici, en France ?',
              otherEs: '¿Le gusta vivir aquí, en Francia?',
              otherPron: 'Vu ze-mé vivr i-sí, an Frans?',
              options: [
                { t: 'Oui, beaucoup, mais ma famille me manque parfois.', es: 'Sí, mucho, pero a veces extraño a mi familia.' },
                { t: 'Le quai numéro cinq, merci.', es: 'El andén número cinco, gracias.' },
                { t: 'Un kilo de poires bien mûres.', es: 'Un kilo de peras bien maduras.' }
              ],
              answer: 'Oui, beaucoup, mais ma famille me manque parfois.'
            },
            {
              other: "Et le français, c'est difficile ?",
              otherEs: 'Y el francés, ¿es difícil?',
              otherPron: 'E le fran-sé, se di-fi-síl?',
              options: [
                { t: "L'ascenseur est à droite.", es: 'El elevador está a la derecha.' },
                { t: "Un peu, pourtant j'apprends tous les jours.", es: 'Un poco, sin embargo aprendo todos los días.' },
                { t: 'Je paie en espèces, merci.', es: 'Pago en efectivo, gracias.' }
              ],
              answer: "Un peu, pourtant j'apprends tous les jours."
            },
            {
              other: 'Vous parlez déjà très bien !',
              otherEs: '¡Ya habla usted muy bien!',
              otherPron: 'Vu par-lé de-yá tre bián!',
              options: [
                { t: "J'ai de la fièvre depuis hier.", es: 'Tengo fiebre desde ayer.' },
                { t: 'Tournez à gauche après le pont.', es: 'Dé vuelta a la izquierda después del puente.' },
                { t: 'Merci, à mon avis, il faut surtout oser parler.', pron: 'Mer-sí, a mon na-ví, il fo sur-tú o-zé par-lé.', es: 'Gracias, en mi opinión, sobre todo hay que atreverse a hablar.' }
              ],
              answer: 'Merci, à mon avis, il faut surtout oser parler.'
            }
          ]
        },
        note: 'Libro contra calle: el libro dice «je ne suis pas sûr» (ye ne suí pa sur), pero en la calle el «ne» se cae y queda «je suis pas sûr» (ye suí pa sur). No se preocupe por decirlo completo: se entiende perfecto y suena educado. Y «d’accord» se acorta con cariño a «d’acc» (dac).'
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
