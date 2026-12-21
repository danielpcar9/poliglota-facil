(function (g) {
  g.POLIGLOTA_EXTRA = g.POLIGLOTA_EXTRA || {};
  g.POLIGLOTA_EXTRA.fr = {
    cafeteria: {
      blanks: [
        {
          before: "L'addition, s'il vous plaît, je paie par ", after: '.',
          options: ['carte', 'train', 'valise'], answer: 'carte',
          es: 'La cuenta, por favor, pago con tarjeta.',
          pron: 'La-di-sión, sil vu plé, ye pe par cart'
        },
        {
          before: 'Il y a une table ', after: ' près de la fenêtre ?',
          options: ['libre', 'mûre', 'calme'], answer: 'libre',
          es: '¿Hay una mesa libre cerca de la ventana?',
          pron: 'Il i a un tabl libr pre de la fe-nétr?'
        }
      ],
      builds: [
        {
          es: 'Quisiera un café con leche, gracias.',
          target: 'Je voudrais un café crème, merci.',
          words: ['Je', 'voudrais', 'un', 'café', 'crème,', 'merci.'],
          distractors: ['croissant', 'addition'],
          pron: 'Ye vu-dré an ca-fé crem, mer-sí'
        },
        {
          es: '¡Que tenga buen día y muchas gracias!',
          target: 'Bonne journée, et merci beaucoup !',
          words: ['Bonne', 'journée,', 'et', 'merci', 'beaucoup', '!'],
          distractors: ['bonsoir', 'terrasse'],
          pron: 'Bon yur-né, e mer-sí bo-cú!'
        }
      ],
      complexes: [
        {
          es: 'El café es chico, pero está muy bueno.',
          target: 'Le café est petit, mais il est très bon.',
          words: ['Le', 'café', 'est', 'petit,', 'mais', 'il', 'est', 'très', 'bon.'],
          distractors: ['froid', 'croissant'],
          pron: 'Le ca-fé e pe-tí, me il e tre bon',
          tip: 'mais = pero. Primero una cosa, luego la contraria: es chico, mais está bueno.'
        },
        {
          es: 'Cuando estoy cansado, me tomo un café con leche.',
          target: 'Quand je suis fatigué, je prends un café crème.',
          words: ['Quand', 'je', 'suis', 'fatigué,', 'je', 'prends', 'un', 'café', 'crème.'],
          distractors: ['croissant', 'terrasse'],
          pron: 'Can ye suí fa-ti-gué, ye pran zan ca-fé crem',
          tip: 'quand = cuando. Va al principio, igual que en español: «quand je suis fatigué», cuando estoy cansado.'
        },
        {
          es: 'Está lloviendo afuera, así que me quedo en el café.',
          target: 'Il pleut dehors, donc je reste dans le café.',
          words: ['Il', 'pleut', 'dehors,', 'donc', 'je', 'reste', 'dans', 'le', 'café.'],
          distractors: ['soleil', 'addition'],
          pron: 'Il ple de-ór, donc ye rest dan le ca-fé',
          tip: 'donc = así que, por eso. Primero la razón y luego lo que usted hace.'
        },
        {
          es: 'Si tiene una mesa libre, me siento aquí.',
          target: "Si vous avez une table libre, je m'assois ici.",
          words: ['Si', 'vous', 'avez', 'une', 'table', 'libre,', 'je', "m'assois", 'ici.'],
          distractors: ['terrasse', 'croissant'],
          pron: 'Si vu za-vé un tabl libr, ye ma-suá i-sí',
          tip: 'si = si, para poner una condición. El verbo va normal, sin cambios: «si vous avez», si usted tiene.'
        }
      ]
    },
    mercado: {
      blanks: [
        {
          before: 'Ce fromage est trop ', after: ', merci.',
          options: ['cher', 'loin', 'calme'], answer: 'cher',
          es: 'Este queso es muy caro, gracias.',
          pron: 'Se fro-másh e tro sher, mer-sí'
        },
        {
          before: 'Vous avez du pain ', after: ' ce matin ?',
          options: ['frais', 'rouge', 'libre'], answer: 'frais',
          es: '¿Tiene pan fresco esta mañana?',
          pron: 'Vu za-vé du pan fré se ma-tán?'
        }
      ],
      builds: [
        {
          es: '¿Cuánto cuesta este queso?',
          target: 'Combien ça coûte, ce fromage ?',
          words: ['Combien', 'ça', 'coûte,', 'ce', 'fromage', '?'],
          distractors: ['tomates', 'sac'],
          pron: 'Com-bián sa cut, se fro-másh?'
        },
        {
          es: 'Quédese con el cambio, muchas gracias.',
          target: 'Gardez la monnaie, merci beaucoup.',
          words: ['Gardez', 'la', 'monnaie,', 'merci', 'beaucoup.'],
          distractors: ['sac', 'pain'],
          pron: 'Gar-dé la mo-né, mer-sí bo-cú'
        }
      ],
      complexes: [
        {
          es: 'Compro pan fresco porque a mi esposa le gusta.',
          target: "J'achète du pain frais parce que ma femme l'aime.",
          words: ["J'achète", 'du', 'pain', 'frais', 'parce', 'que', 'ma', 'femme', "l'aime."],
          distractors: ['fromage', 'marché'],
          pron: 'Ya-shét du pan fré pars ke ma fam lem',
          tip: 'parce que = porque. Explica la razón de lo que usted hace.'
        },
        {
          es: 'Cuando los tomates están maduros, compro un kilo.',
          target: "Quand les tomates sont mûres, j'en achète un kilo.",
          words: ['Quand', 'les', 'tomates', 'sont', 'mûres,', "j'en", 'achète', 'un', 'kilo.'],
          distractors: ['poires', 'sac'],
          pron: 'Can le to-mát son mur, yan a-shét an ki-ló',
          tip: 'quand = cuando. Y «j’en achète» (yan a-shét) es «compro de eso», muy útil en el mercado.'
        },
        {
          es: 'Aunque es un poco caro, este queso es excelente.',
          target: "Même si c'est un peu cher, ce fromage est excellent.",
          words: ['Même', 'si', "c'est", 'un', 'peu', 'cher,', 'ce', 'fromage', 'est', 'excellent.'],
          distractors: ['pain', 'marché'],
          pron: 'Mem si se tan pe sher, se fro-másh e texe-lán',
          tip: 'même si = aunque. Es el «aunque» fácil: el verbo va normal, sin cambios raros.'
        },
        {
          es: 'El mercado cierra temprano, entonces voy en la mañana.',
          target: "Le marché ferme tôt, alors j'y vais le matin.",
          words: ['Le', 'marché', 'ferme', 'tôt,', 'alors', "j'y", 'vais', 'le', 'matin.'],
          distractors: ['tomates', 'sac'],
          pron: 'Le mar-shé ferm to, a-lór yi ve le ma-tán',
          tip: 'alors = entonces. Sirve para decir qué hace usted después de saber algo.'
        }
      ]
    },
    hotel: {
      blanks: [
        {
          before: 'Voici mon ', after: ", j'ai une réservation.",
          options: ['passeport', 'croissant', 'jardin'], answer: 'passeport',
          es: 'Aquí está mi pasaporte, tengo una reservación.',
          pron: 'Vua-sí mon pas-pór, ye un re-ser-va-sión'
        },
        {
          before: 'Quel est le mot de passe du ', after: ' ?',
          options: ['wifi', 'café', 'train'], answer: 'wifi',
          es: '¿Cuál es la clave del wifi?',
          pron: 'Kel e le mo de pas du ui-fí?'
        }
      ],
      builds: [
        {
          es: 'Mi maleta está cerca del elevador.',
          target: "Ma valise est près de l'ascenseur.",
          words: ['Ma', 'valise', 'est', 'près', 'de', "l'ascenseur."],
          distractors: ['clé', 'chambre'],
          pron: 'Ma va-líz e pre de la-san-sér'
        },
        {
          es: 'Quisiera una habitación tranquila, por favor.',
          target: "Je voudrais une chambre calme, s'il vous plaît.",
          words: ['Je', 'voudrais', 'une', 'chambre', 'calme,', "s'il", 'vous', 'plaît.'],
          distractors: ['valise', 'passeport'],
          pron: 'Ye vu-dré un shámbr calm, sil vu plé'
        }
      ],
      complexes: [
        {
          es: 'Duermo bien aquí porque la habitación es tranquila.',
          target: 'Je dors bien ici parce que la chambre est calme.',
          words: ['Je', 'dors', 'bien', 'ici', 'parce', 'que', 'la', 'chambre', 'est', 'calme.'],
          distractors: ['ascenseur', 'valise'],
          pron: 'Ye dor bián i-sí pars ke la shámbr e calm',
          tip: 'parce que = porque. Después viene la razón completa, como en español.'
        },
        {
          es: 'El hotel es sencillo, pero el desayuno es bueno.',
          target: "L'hôtel est simple, mais le petit déjeuner est bon.",
          words: ["L'hôtel", 'est', 'simple,', 'mais', 'le', 'petit', 'déjeuner', 'est', 'bon.'],
          distractors: ['chambre', 'clé'],
          pron: 'Lo-tél e sámpl, me le pe-tí de-ye-né e bon',
          tip: 'mais = pero. Perfecto para dar su opinión con amabilidad: sencillo, mais bueno.'
        },
        {
          es: 'Si el elevador no funciona, llamo a recepción.',
          target: "Si l'ascenseur ne marche pas, j'appelle la réception.",
          words: ['Si', "l'ascenseur", 'ne', 'marche', 'pas,', "j'appelle", 'la', 'réception.'],
          distractors: ['valise', 'chambre'],
          pron: 'Si la-san-sér ne marsh pa, ya-pél la re-sep-sión',
          tip: 'si = si. Y «ne marche pas» (ne marsh pa) es «no funciona», para cualquier aparato.'
        },
        {
          es: 'Mientras mi esposa descansa, yo bajo al café.',
          target: 'Pendant que ma femme se repose, je descends au café.',
          words: ['Pendant', 'que', 'ma', 'femme', 'se', 'repose,', 'je', 'descends', 'au', 'café.'],
          distractors: ['valise', 'passeport'],
          pron: 'Pan-dán ke ma fam se re-póz, ye de-sán o ca-fé',
          tip: 'pendant que = mientras. Une dos cosas que pasan al mismo tiempo.'
        }
      ]
    },
    doctor: {
      blanks: [
        {
          before: 'La pharmacie est au coin de la ', after: '.',
          options: ['rue', 'fièvre', 'valise'], answer: 'rue',
          es: 'La farmacia está en la esquina de la calle.',
          pron: 'La far-ma-sí e to cuán de la ru'
        },
        {
          before: 'Je voudrais un ', after: ' avec le médecin.',
          options: ['rendez-vous', 'croissant', 'billet'], answer: 'rendez-vous',
          es: 'Quisiera una cita con el médico.',
          pron: 'Ye vu-dré an ran-de-vú a-véc le med-sán'
        }
      ],
      builds: [
        {
          es: 'Mi presión está bien hoy, doctor.',
          target: "Ma tension est bonne aujourd'hui, docteur.",
          words: ['Ma', 'tension', 'est', 'bonne', "aujourd'hui,", 'docteur.'],
          distractors: ['fièvre', 'douleur'],
          pron: 'Ma tan-sión e bon o-yur-duí, doc-tér'
        },
        {
          es: 'El dolor es menos fuerte esta mañana.',
          target: 'La douleur est moins forte ce matin.',
          words: ['La', 'douleur', 'est', 'moins', 'forte', 'ce', 'matin.'],
          distractors: ['fièvre', 'pharmacie'],
          pron: 'La du-lér e muán fort se ma-tán'
        }
      ],
      complexes: [
        {
          es: 'Cuando me duele la espalda, camino despacio.',
          target: "Quand j'ai mal au dos, je marche doucement.",
          words: ['Quand', "j'ai", 'mal', 'au', 'dos,', 'je', 'marche', 'doucement.'],
          distractors: ['fièvre', 'médecin'],
          pron: 'Can ye mal o do, ye marsh dus-mán',
          tip: 'quand = cuando. Con el doctor sirve para decir cuándo le duele algo.'
        },
        {
          es: 'Estoy cansado, pero ya no tengo fiebre.',
          target: "Je suis fatigué, mais je n'ai plus de fièvre.",
          words: ['Je', 'suis', 'fatigué,', 'mais', 'je', "n'ai", 'plus', 'de', 'fièvre.'],
          distractors: ['douleur', 'tension'],
          pron: 'Ye suí fa-ti-gué, me ye ne plu de fiévr',
          tip: 'mais = pero, y «ne… plus» es «ya no»: «je n’ai plus de fièvre», ya no tengo fiebre.'
        },
        {
          es: 'Voy a la farmacia porque tengo una receta.',
          target: "Je vais à la pharmacie parce que j'ai une ordonnance.",
          words: ['Je', 'vais', 'à', 'la', 'pharmacie', 'parce', 'que', "j'ai", 'une', 'ordonnance.'],
          distractors: ['médecin', 'médicament'],
          pron: 'Ye ve a la far-ma-sí pars ke ye un or-do-náns',
          tip: 'parce que = porque. Y la receta del doctor se dice «une ordonnance» (un or-do-náns).'
        },
        {
          es: 'Si el dolor vuelve, llamo al médico en seguida.',
          target: "Si la douleur revient, j'appelle le médecin tout de suite.",
          words: ['Si', 'la', 'douleur', 'revient,', "j'appelle", 'le', 'médecin', 'tout', 'de', 'suite.'],
          distractors: ['fièvre', 'pharmacie'],
          pron: 'Si la du-lér re-vián, ya-pél le med-sán tu de suít',
          tip: 'si = si. Muy útil con el doctor: si pasa esto, hago aquello.'
        }
      ]
    },
    familia: {
      blanks: [
        {
          before: 'Je fais un grand ', after: ' à mes petits-enfants.',
          options: ['câlin', 'train', 'billet'], answer: 'câlin',
          es: 'Les doy un gran abrazo a mis nietos.',
          pron: 'Ye fe zan gran ca-lán a me pe-tí zan-fán'
        },
        {
          before: 'Ma femme prépare le café dans la ', after: '.',
          options: ['cuisine', 'gare', 'fièvre'], answer: 'cuisine',
          es: 'Mi esposa prepara el café en la cocina.',
          pron: 'Ma fam pre-pár le ca-fé dan la cui-zín'
        }
      ],
      builds: [
        {
          es: 'Mi hijo llama a su madre cada domingo.',
          target: 'Mon fils appelle sa mère chaque dimanche.',
          words: ['Mon', 'fils', 'appelle', 'sa', 'mère', 'chaque', 'dimanche.'],
          distractors: ['jardin', 'maison'],
          pron: 'Mon fis a-pél sa mer shak di-mánsh'
        },
        {
          es: 'Comemos juntos en el jardín.',
          target: 'On mange ensemble dans le jardin.',
          words: ['On', 'mange', 'ensemble', 'dans', 'le', 'jardin.'],
          distractors: ['maison', 'fille'],
          pron: 'On mansh an-sámbl dan le yar-dán'
        }
      ],
      complexes: [
        {
          es: 'Cuando llegan mis nietos, la casa se llena de risas.',
          target: 'Quand mes petits-enfants arrivent, la maison est pleine de rires.',
          words: ['Quand', 'mes', 'petits-enfants', 'arrivent,', 'la', 'maison', 'est', 'pleine', 'de', 'rires.'],
          distractors: ['jardin', 'dimanche'],
          pron: 'Can me pe-tí zan-fán a-rív, la me-zón e plen de rir',
          tip: 'quand = cuando. Primero el momento, luego lo que pasa en la casa.'
        },
        {
          es: 'Estoy feliz porque mi familia está aquí.',
          target: 'Je suis heureux parce que ma famille est ici.',
          words: ['Je', 'suis', 'heureux', 'parce', 'que', 'ma', 'famille', 'est', 'ici.'],
          distractors: ['jardin', 'fils'],
          pron: 'Ye suí e-ré pars ke ma fa-míy e ti-sí',
          tip: 'parce que = porque. La razón más bonita de todas: la familia está aquí.'
        },
        {
          es: 'Aunque mi hijo vive lejos, nos hablamos seguido.',
          target: 'Même si mon fils habite loin, on se parle souvent.',
          words: ['Même', 'si', 'mon', 'fils', 'habite', 'loin,', 'on', 'se', 'parle', 'souvent.'],
          distractors: ['jardin', 'maison'],
          pron: 'Mem si mon fis a-bít luán, on se parl su-ván',
          tip: 'même si = aunque, con el verbo normal. «On se parle» es «nos hablamos».'
        },
        {
          es: 'Mientras mi hija cocina, yo juego con los chiquitos.',
          target: 'Pendant que ma fille cuisine, je joue avec les petits.',
          words: ['Pendant', 'que', 'ma', 'fille', 'cuisine,', 'je', 'joue', 'avec', 'les', 'petits.'],
          distractors: ['jardin', 'dimanche'],
          pron: 'Pan-dán ke ma fiy cui-zín, ye yu a-véc le pe-tí',
          tip: 'pendant que = mientras. Y a los nietos, con cariño, «les petits» (le pe-tí).'
        }
      ]
    },
    ciudad: {
      blanks: [
        {
          before: "On s'arrête au feu ", after: '.',
          options: ['rouge', 'frais', 'libre'], answer: 'rouge',
          es: 'Nos detenemos en el semáforo en rojo.',
          pron: 'On sa-rét o fe rush'
        },
        {
          before: 'La boulangerie est au bout de la ', after: '.',
          options: ['rue', 'fièvre', 'valise'], answer: 'rue',
          es: 'La panadería está al final de la calle.',
          pron: 'La bu-lan-ye-rí e to bu de la ru'
        }
      ],
      builds: [
        {
          es: 'El museo está después del puente.',
          target: 'Le musée est après le pont.',
          words: ['Le', 'musée', 'est', 'après', 'le', 'pont.'],
          distractors: ['gare', 'rue'],
          pron: 'Le mu-zé e ta-pré le pon'
        },
        {
          es: 'Disculpe, estoy perdido, señor.',
          target: 'Excusez-moi, je suis perdu, monsieur.',
          words: ['Excusez-moi,', 'je', 'suis', 'perdu,', 'monsieur.'],
          distractors: ['musée', 'droit'],
          pron: 'Ex-cu-zé muá, ye suí per-dú, me-sié'
        }
      ],
      complexes: [
        {
          es: 'Si estoy perdido, le pregunto a alguien que pasa.',
          target: 'Si je suis perdu, je demande à un passant.',
          words: ['Si', 'je', 'suis', 'perdu,', 'je', 'demande', 'à', 'un', 'passant.'],
          distractors: ['musée', 'pont'],
          pron: 'Si ye suí per-dú, ye de-mánd a an pa-sán',
          tip: 'si = si. Y «un passant» (an pa-sán) es la persona que va pasando por la calle.'
        },
        {
          es: 'El museo está lejos, así que tomo el camión.',
          target: 'Le musée est loin, donc je prends le bus.',
          words: ['Le', 'musée', 'est', 'loin,', 'donc', 'je', 'prends', 'le', 'bus.'],
          distractors: ['rue', 'pont'],
          pron: 'Le mu-zé e luán, donc ye pran le bus',
          tip: 'donc = así que, por eso. Está lejos, donc no camino: tomo el camión.'
        },
        {
          es: 'Mientras camino, miro las calles bonitas.',
          target: 'Pendant que je marche, je regarde les belles rues.',
          words: ['Pendant', 'que', 'je', 'marche,', 'je', 'regarde', 'les', 'belles', 'rues.'],
          distractors: ['pont', 'gare'],
          pron: 'Pan-dán ke ye marsh, ye re-gárd le bel ru',
          tip: 'pendant que = mientras. Dos cosas a la vez: caminar y mirar.'
        },
        {
          es: 'La calle es larga, pero la panadería está cerca.',
          target: 'La rue est longue, mais la boulangerie est proche.',
          words: ['La', 'rue', 'est', 'longue,', 'mais', 'la', 'boulangerie', 'est', 'proche.'],
          distractors: ['musée', 'feu'],
          pron: 'La ru e long, me la bu-lan-ye-rí e prosh',
          tip: 'mais = pero. «Proche» (prosh) es cerca, lo contrario de «loin», lejos.'
        }
      ]
    },
    tren: {
      blanks: [
        {
          before: 'Mon train a dix minutes de ', after: '.',
          options: ['retard', 'café', 'jardin'], answer: 'retard',
          es: 'Mi tren trae diez minutos de retraso.',
          pron: 'Mon tran a di mi-nút de re-tár'
        },
        {
          before: 'Je voudrais une place côté ', after: '.',
          options: ['fenêtre', 'gare', 'fièvre'], answer: 'fenêtre',
          es: 'Quisiera un asiento junto a la ventana.',
          pron: 'Ye vu-dré un plas co-té fe-nétr'
        }
      ],
      builds: [
        {
          es: 'Aquí está mi boleto, señor, gracias.',
          target: 'Voici mon billet, monsieur, merci.',
          words: ['Voici', 'mon', 'billet,', 'monsieur,', 'merci.'],
          distractors: ['quai', 'gare'],
          pron: 'Vua-sí mon bi-yé, me-sié, mer-sí'
        },
        {
          es: 'La Torre Eiffel es preciosa en la noche.',
          target: 'La Tour Eiffel est magnifique le soir.',
          words: ['La', 'Tour', 'Eiffel', 'est', 'magnifique', 'le', 'soir.'],
          distractors: ['gare', 'train'],
          pron: 'La tur e-fél e ma-ñi-fíc le suár'
        }
      ],
      complexes: [
        {
          es: 'Llego temprano a la estación porque no me gusta correr.',
          target: "J'arrive tôt à la gare parce que je n'aime pas courir.",
          words: ["J'arrive", 'tôt', 'à', 'la', 'gare', 'parce', 'que', 'je', "n'aime", 'pas', 'courir.'],
          distractors: ['billet', 'quai'],
          pron: 'Ya-rív to a la gar pars ke ye nem pa cu-rír',
          tip: 'parce que = porque. Y «je n’aime pas» (ye nem pa) es «no me gusta».'
        },
        {
          es: 'El tren trae retraso, pero yo me quedo tranquilo.',
          target: 'Le train a du retard, mais je reste tranquille.',
          words: ['Le', 'train', 'a', 'du', 'retard,', 'mais', 'je', 'reste', 'tranquille.'],
          distractors: ['gare', 'billet'],
          pron: 'Le tran a du re-tár, me ye rest tran-kíl',
          tip: 'mais = pero. Hay retraso, mais usted tranquilo, como debe ser.'
        },
        {
          es: 'Estoy en París, entonces voy a ver la Torre Eiffel.',
          target: 'Je suis à Paris, alors je vais voir la Tour Eiffel.',
          words: ['Je', 'suis', 'à', 'Paris,', 'alors', 'je', 'vais', 'voir', 'la', 'Tour', 'Eiffel.'],
          distractors: ['gare', 'billet'],
          pron: 'Ye suí a Pa-rí, a-lór ye ve vuár la tur e-fél',
          tip: 'alors = entonces. Y «je vais voir» es «voy a ver», igualito que en español.'
        },
        {
          es: 'Si cambia el andén, escucho bien los avisos.',
          target: "Si le quai change, j'écoute bien les annonces.",
          words: ['Si', 'le', 'quai', 'change,', "j'écoute", 'bien', 'les', 'annonces.'],
          distractors: ['billet', 'retard'],
          pron: 'Si le ke shansh, ye-cút bián le za-nóns',
          tip: 'si = si. En la estación, «les annonces» (le za-nóns) son los avisos por altavoz.'
        }
      ]
    },
    conversar: {
      blanks: [
        {
          before: 'Je ne suis pas ', after: ' de comprendre.',
          options: ['sûr', 'loin', 'mûr'], answer: 'sûr',
          es: 'No estoy seguro de entender.',
          pron: 'Ye ne suí pa sur de com-prándr'
        },
        {
          before: "D'abord on mange, ", after: ' on se repose.',
          options: ['enfin', 'hier', 'loin'], answer: 'enfin',
          es: 'Primero comemos, por fin descansamos.',
          pron: 'Da-bór on mansh, an-fán on se re-póz'
        }
      ],
      builds: [
        {
          es: 'En mi opinión, hay que hablar despacio.',
          target: 'À mon avis, il faut parler doucement.',
          words: ['À', 'mon', 'avis,', 'il', 'faut', 'parler', 'doucement.'],
          distractors: ['pourtant', 'enfin'],
          pron: 'A mon na-ví, il fo par-lé dus-mán'
        },
        {
          es: '¡Por fin estamos en casa!',
          target: 'Enfin, nous sommes à la maison !',
          words: ['Enfin,', 'nous', 'sommes', 'à', 'la', 'maison', '!'],
          distractors: ['pourtant', 'avis'],
          pron: 'An-fán, nu som a la me-zón!'
        }
      ],
      complexes: [
        {
          es: 'El francés es difícil, sin embargo me gusta mucho.',
          target: "Le français est difficile, pourtant je l'aime beaucoup.",
          words: ['Le', 'français', 'est', 'difficile,', 'pourtant', 'je', "l'aime", 'beaucoup.'],
          distractors: ['enfin', 'avis'],
          pron: 'Le fran-sé e di-fi-síl, pur-tán ye lem bo-cú',
          tip: 'pourtant = sin embargo. Es como un «pero» más elegante, de buena plática.'
        },
        {
          es: 'París es grande. En cambio, mi pueblo es tranquilo.',
          target: 'Paris est grand. En revanche, mon village est tranquille.',
          words: ['Paris', 'est', 'grand.', 'En', 'revanche,', 'mon', 'village', 'est', 'tranquille.'],
          distractors: ['pourtant', 'enfin'],
          pron: 'Pa-rí e gran. An re-vánsh, mon vi-lásh e tran-kíl',
          tip: 'en revanche = en cambio. Sirve para comparar dos lugares o dos ideas.'
        },
        {
          es: 'Aprendo francés porque me gusta hablar con la gente.',
          target: "J'apprends le français parce que j'aime parler avec les gens.",
          words: ["J'apprends", 'le', 'français', 'parce', 'que', "j'aime", 'parler', 'avec', 'les', 'gens.'],
          distractors: ['enfin', 'avis'],
          pron: 'Ya-prán le fran-sé pars ke yem par-lé a-véc le yan',
          tip: 'parce que = porque. Con esto ya puede explicar por qué aprende francés.'
        },
        {
          es: 'Aunque estoy cansado, todavía quiero platicar.',
          target: 'Bien que je sois fatigué, je veux encore parler.',
          words: ['Bien', 'que', 'je', 'sois', 'fatigué,', 'je', 'veux', 'encore', 'parler.'],
          distractors: ['pourtant', 'avis'],
          pron: 'Bián ke ye suá fa-ti-gué, ye ve an-cór par-lé',
          tip: 'bien que = aunque. Ojo cariñoso: después el verbo cambia, «je sois» y no «je suis».'
        }
      ]
    },
    numeros: {
      blanks: [
        {
          before: 'Ça fait vingt ',
          after: ', madame.',
          options: ['euros', 'heures', 'trains'],
          answer: 'euros',
          es: 'Son veinte euros, señora.',
          pron: 'Sa fe van-te-ró, ma-dám'
        },
        {
          before: 'On se voit ',
          after: ' matin ?',
          options: ['demain', 'fenêtre', 'fromage'],
          answer: 'demain',
          es: '¿Nos vemos mañana en la mañana?',
          pron: 'On se vuá de-mán ma-tán?'
        }
      ],
      builds: [
        {
          es: 'Son las tres y media de la tarde.',
          target: "Il est trois heures et demie de l'après-midi.",
          words: ['Il', 'est', 'trois', 'heures', 'et', 'demie', 'de', "l'après-midi."],
          distractors: ['gare', 'quai'],
          pron: 'Il e truá-zér e de-mí de la-pre-mi-dí'
        },
        {
          es: 'Hoy es lunes, mañana es martes.',
          target: "Aujourd'hui c'est lundi, demain c'est mardi.",
          words: ["Aujourd'hui", "c'est", 'lundi,', 'demain', "c'est", 'mardi.'],
          distractors: ['midi', 'gare'],
          pron: 'O-yur-duí se lan-dí, de-mán se mar-dí'
        }
      ],
      complexes: [
        {
          es: 'El museo abre a las diez, así que primero desayunamos con calma.',
          target: "Le musée ouvre à dix heures, alors d'abord on prend le petit-déjeuner tranquillement.",
          words: ['Le', 'musée', 'ouvre', 'à', 'dix', 'heures,', 'alors', "d'abord", 'on', 'prend', 'le', 'petit-déjeuner', 'tranquillement.'],
          distractors: ['quai', 'billet'],
          pron: 'Le mu-zé uvr a di-zér, a-lór da-bór on pran le pe-tí de-ye-né tran-kil-mán',
          tip: '«On» (on) se usa muchísimo para decir «nosotros»: «on prend» = tomamos.'
        },
        {
          es: 'Si el tren sale a las ocho, tengo que levantarme a las seis.',
          target: 'Si le train part à huit heures, je dois me lever à six heures.',
          words: ['Si', 'le', 'train', 'part', 'à', 'huit', 'heures,', 'je', 'dois', 'me', 'lever', 'à', 'six', 'heures.'],
          distractors: ['fromage', 'valise'],
          pron: 'Si le tran par a uí-ter, ye duá me le-vé a si-zér',
          tip: '«Je dois» (ye duá) = tengo que. Con eso organiza todo el día: je dois partir, je dois manger…'
        }
      ]
    },
    restaurante: {
      blanks: [
        {
          before: 'Je voudrais un verre de vin ',
          after: ', merci.',
          options: ['rouge', 'quai', 'lundi'],
          answer: 'rouge',
          es: 'Quisiera una copa de vino tinto, gracias.',
          pron: 'Ye vu-dré an ver de van rush, mer-sí'
        },
        {
          before: "Qu'est-ce que vous avez comme ",
          after: ' ?',
          options: ['dessert', 'billet', 'fièvre'],
          answer: 'dessert',
          es: '¿Qué tienen de postre?',
          pron: 'Kes ke vu za-vé com de-sér?'
        }
      ],
      builds: [
        {
          es: 'Voy a pedir el platillo del día, por favor.',
          target: "Je vais prendre le plat du jour, s'il vous plaît.",
          words: ['Je', 'vais', 'prendre', 'le', 'plat', 'du', 'jour,', "s'il", 'vous', 'plaît.'],
          distractors: ['gare', 'lundi'],
          pron: 'Ye ve prandr le pla du yur, sil vu plé'
        },
        {
          es: 'La cuenta, por favor, todo estuvo delicioso.',
          target: "L'addition, s'il vous plaît, tout était délicieux.",
          words: ["L'addition,", "s'il", 'vous', 'plaît,', 'tout', 'était', 'délicieux.'],
          distractors: ['quai', 'train'],
          pron: 'La-di-sión, sil vu plé, tu-te-té de-li-sié'
        }
      ],
      complexes: [
        {
          es: 'No como carne, así que voy a pedir el pescado con verduras.',
          target: 'Je ne mange pas de viande, alors je vais prendre le poisson avec des légumes.',
          words: ['Je', 'ne', 'mange', 'pas', 'de', 'viande,', 'alors', 'je', 'vais', 'prendre', 'le', 'poisson', 'avec', 'des', 'légumes.'],
          distractors: ['billet', 'gare'],
          pron: 'Ye ne mansh pa de viánd, a-lór ye ve prandr le pua-són a-véc de le-gúm',
          tip: '«Je ne mange pas de…» (ye ne mansh pa de) = no como… Muy útil si algo no le cae bien.'
        },
        {
          es: 'El postre se ve rico, pero ya no tengo hambre.',
          target: "Le dessert a l'air bon, mais je n'ai plus faim.",
          words: ['Le', 'dessert', 'a', "l'air", 'bon,', 'mais', 'je', "n'ai", 'plus', 'faim.'],
          distractors: ['quai', 'lundi'],
          pron: 'Le de-sér a ler bon, me ye ne plu fan',
          tip: '«Je n’ai plus faim» (ye ne plu fan) = ya no tengo hambre. «Ne… plus» quiere decir «ya no».'
        }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
