/* Libro: «Vingt mille lieues sous les mers», de Jules Verne.
   Partes que siguen la historia, para acompañar la lectura del libro.
   Las primeras van al ritmo de los capítulos de la edición CLE
   International A1 (un capítulo largo se parte en dos: 2a y 2b). Las frases, lecturas y conversaciones están escritas aquí en
   francés sencillo (nivel A1) para practicar: no son el texto de
   ninguna edición del libro. Cada parte funciona como un tema normal
   (palabras, oraciones, conversación, crucigrama) y además trae una
   lectura con preguntas («reading») y sus oraciones extra («extra»). */
(function (g) {
  g.POLIGLOTA_BOOKS = g.POLIGLOTA_BOOKS || {};
  g.POLIGLOTA_BOOKS.fr = g.POLIGLOTA_BOOKS.fr || [];
  g.POLIGLOTA_BOOKS.fr.push({
    id: 'verne',
    title: 'Vingt mille lieues sous les mers',
    author: 'Jules Verne',
    icon: '📚',
    titleEs: 'Veinte mil leguas de viaje submarino',
    parts: [
      {
        id: 'verne-monstre',
        title: '1. El monstruo y la carta',
        icon: '✉️',
        desc: 'Capítulo 1 (págs. 5 y 6): un monstruo en el mar, un narval gigante y una carta para el profesor.',
        words: [
          { w: 'Un navire', pron: 'An na-vír', es: 'Un barco (grande)', emoji: '🚢', cw: 'NAVIRE' },
          { w: 'Une baleine', pron: 'Un ba-lén', es: 'Una ballena', emoji: '🐋', cw: 'BALEINE' },
          { w: 'Un monstre marin', pron: 'An monstr ma-rán', es: 'Un monstruo marino', emoji: '👹', cw: 'MONSTRE' },
          { w: 'Un narval', pron: 'An nar-vál', es: 'Un narval (ballena con un cuerno largo)', emoji: '🦄', cw: 'NARVAL' },
          { w: 'Une lettre', pron: 'Un letr', es: 'Una carta', emoji: '✉️', cw: 'LETTRE' },
          { w: 'Le commandant', pron: 'Le co-man-dán', es: 'El comandante', emoji: '👨‍✈️', cw: 'COMMANDANT' },
          { w: 'Une cabine', pron: 'Un ca-bín', es: 'Un camarote', emoji: '🛏️', cw: 'CABINE' },
          { w: 'Les bagages', pron: 'Le ba-gásh', es: 'El equipaje', emoji: '🧳', cw: 'BAGAGES' }
        ],
        reading: {
          title: 'La carta',
          fr: "Nous sommes en 1866. Des navires voient une chose énorme dans la mer. Elle est plus grande qu'une baleine. Le professeur Aronnax est à New York. Pour lui, c'est un narval géant. Un jour, il reçoit une lettre : il peut partir sur l'Abraham Lincoln. Il accepte et il fait ses bagages avec Conseil.",
          es: 'Estamos en 1866. Unos barcos ven una cosa enorme en el mar. Es más grande que una ballena. El profesor Aronnax está en Nueva York. Para él, es un narval gigante. Un día recibe una carta: puede irse en el Abraham Lincoln. Acepta y hace su equipaje con Conseil.',
          questions: [
            {
              q: '¿Qué cree el profesor que es el monstruo?',
              options: ['Una ballena blanca', 'Un narval gigante', 'Un submarino'],
              answer: 'Un narval gigante'
            },
            {
              q: '¿Qué recibe el profesor en Nueva York?',
              options: ['Una carta', 'Un regalo', 'Un mapa'],
              answer: 'Una carta'
            },
            {
              q: '¿Quién lo ayuda con el equipaje?',
              options: ['El comandante Farragut', 'Ned Land', 'Conseil, su ayudante'],
              answer: 'Conseil, su ayudante'
            }
          ]
        },
        blank: {
          before: "Le monstre est plus grand qu'une ",
          after: '.',
          options: ['baleine', 'cabine', 'lettre'],
          answer: 'baleine',
          es: 'El monstruo es más grande que una ballena.',
          pron: 'Le monstr e plu gran kun ba-lén'
        },
        build: {
          es: 'El profesor recibe una carta.',
          target: 'Le professeur reçoit une lettre.',
          words: ['Le', 'professeur', 'reçoit', 'une', 'lettre.'],
          distractors: ['glace', 'perle'],
          pron: 'Le pro-fe-sér re-suá un letr'
        },
        complex: {
          es: 'El profesor acepta y hace su equipaje con Conseil.',
          target: 'Le professeur accepte et il fait ses bagages avec Conseil.',
          words: ['Le', 'professeur', 'accepte', 'et', 'il', 'fait', 'ses', 'bagages', 'avec', 'Conseil.'],
          distractors: ['requin', 'glace'],
          pron: 'Le pro-fe-sér ak-sépt e il fe se ba-gásh a-véc Con-séi',
          tip: '«Faire ses bagages» (fer se ba-gásh) = hacer las maletas. También le sirve a usted antes de un viaje.'
        },
        conversation: {
          title: 'Antes del viaje, con Conseil',
          turns: [
            {
              other: 'Monsieur, une lettre pour vous.',
              otherEs: 'Señor, una carta para usted.',
              otherPron: 'Me-sié, un letr pur vu.',
              options: [
                { t: 'Merci, Conseil. Elle vient du gouvernement américain !', es: '¡Gracias, Conseil! ¡Viene del gobierno estadounidense!' },
                { t: "Un café crème, s'il vous plaît.", es: 'Un café con leche, por favor.' },
                { t: 'Le train a du retard.', es: 'El tren trae retraso.' }
              ],
              answer: 'Merci, Conseil. Elle vient du gouvernement américain !'
            },
            {
              other: "Vous partez sur l'Abraham Lincoln, monsieur ?",
              otherEs: '¿Se va usted en el Abraham Lincoln, señor?',
              otherPron: 'Vu par-té sur la-bra-ám lin-cóln, me-sié?',
              options: [
                { t: "Il fait froid aujourd'hui.", es: 'Hoy hace frío.' },
                { t: 'Oui, et vous venez avec moi, Conseil.', es: 'Sí, y usted viene conmigo, Conseil.' },
                { t: "J'ai mal au dos.", es: 'Me duele la espalda.' }
              ],
              answer: 'Oui, et vous venez avec moi, Conseil.'
            },
            {
              other: 'Très bien, monsieur. Je fais les bagages.',
              otherEs: 'Muy bien, señor. Hago el equipaje.',
              otherPron: 'Tre bián, me-sié. Ye fe le ba-gásh.',
              options: [
                { t: 'Ça fait vingt euros.', es: 'Son veinte euros.' },
                { t: 'La pharmacie est à gauche.', es: 'La farmacia está a la izquierda.' },
                { t: 'Merci, Conseil. Nous partons dans trois heures !', es: '¡Gracias, Conseil! ¡Salimos en tres horas!' }
              ],
              answer: 'Merci, Conseil. Nous partons dans trois heures !'
            }
          ]
        },
        note: 'Varias palabras de esta parte son las que su libro marca con asterisco (*): navire, baleine, narval, commandant y cabine. Aronnax cree que el monstruo es un narval gigante: una ballena del Ártico con un cuerno largo, como de unicornio. Conseil, su ayudante, tiene unos treinta años, diez menos que el profesor. Y «la Marine» (la ma-rín) es la Marina, la armada.',
        extra: {
          blanks: [
            {
              before: 'Le ',
              after: ' Farragut a une cabine pour le professeur.',
              options: ['commandant', 'narval', 'navire'],
              answer: 'commandant',
              es: 'El comandante Farragut tiene un camarote para el profesor.',
              pron: 'Le co-man-dán Fa-ra-gút a un ca-bín pur le pro-fe-sér'
            },
            {
              before: 'Pour le professeur, le monstre est un ',
              after: ' géant.',
              options: ['narval', 'navire', 'commandant'],
              answer: 'narval',
              es: 'Para el profesor, el monstruo es un narval gigante.',
              pron: 'Pur le pro-fe-sér, le monstr e tan nar-vál ye-án'
            }
          ],
          builds: [
            {
              es: 'El barco se llama Abraham Lincoln.',
              target: "Le bateau s'appelle Abraham Lincoln.",
              words: ['Le', 'bateau', "s'appelle", 'Abraham', 'Lincoln.'],
              distractors: ['glace', 'perle'],
              pron: 'Le ba-tó sa-pél A-bra-ám Lin-cóln'
            },
            {
              es: 'El profesor está en Nueva York.',
              target: 'Le professeur est à New York.',
              words: ['Le', 'professeur', 'est', 'à', 'New', 'York.'],
              distractors: ['requin', 'glace'],
              pron: 'Le pro-fe-sér e ta Niu York'
            }
          ],
          complexes: [
            {
              es: 'El monstruo golpea un barco y el barco queda muy dañado.',
              target: 'Le monstre frappe un navire et le navire est très abîmé.',
              words: ['Le', 'monstre', 'frappe', 'un', 'navire', 'et', 'le', 'navire', 'est', 'très', 'abîmé.'],
              distractors: ['perle', 'glace'],
              pron: 'Le monstr frap an na-vír e le na-vír e tre a-bi-mé',
              tip: '«Abîmé» (a-bi-mé) = dañado, estropeado. Sirve para cualquier cosa rota.'
            },
            {
              es: 'Conseil es fuerte y tranquilo, y es más joven que el profesor.',
              target: 'Conseil est fort et calme, et il est plus jeune que le professeur.',
              words: ['Conseil', 'est', 'fort', 'et', 'calme,', 'et', 'il', 'est', 'plus', 'jeune', 'que', 'le', 'professeur.'],
              distractors: ['requin', 'glace'],
              pron: 'Con-séi e for e calm, e il e plu yen ke le pro-fe-sér',
              tip: '«Plus jeune que» (plu yen ke) = más joven que. Igual que en español: plus = más.'
            }
          ]
        }
      },
      {
        id: 'verne-caza',
        title: '2a. Ned Land y la caza',
        icon: '🔱',
        desc: 'Capítulo 2, primera mitad (págs. 7 a 11): a bordo, Ned Land el arponero y la noche de la luz en el mar.',
        words: [
          { w: 'Un marin', pron: 'An ma-rán', es: 'Un marinero', emoji: '🧑‍✈️', cw: 'MARIN' },
          { w: 'Le pont', pron: 'Le pon', es: 'La cubierta (del barco)', emoji: '🛳️', cw: 'PONT' },
          { w: 'Un cétacé', pron: 'An se-ta-sé', es: 'Un cetáceo (ballena o delfín)', emoji: '🐳', cw: 'CÉTACÉ' },
          { w: 'Un harpon', pron: 'An ar-pón', es: 'Un arpón', emoji: '🔱', cw: 'HARPON' },
          { w: "L'équipage", pron: 'Le-ki-pásh', es: 'La tripulación', emoji: '👥', cw: 'ÉQUIPAGE' },
          { w: 'Tribord', pron: 'Tri-bór', es: 'Estribor (lado derecho del barco)', emoji: '➡️', cw: 'TRIBORD' },
          { w: 'Bâbord', pron: 'Ba-bór', es: 'Babor (lado izquierdo del barco)', emoji: '⬅️', cw: 'BÂBORD' },
          { w: 'La lumière', pron: 'La lu-miér', es: 'La luz', emoji: '💡', cw: 'LUMIÈRE' }
        ],
        reading: {
          title: 'Ned Land y la caza',
          fr: "Le professeur et Conseil arrivent sur l'Abraham Lincoln. Le commandant Farragut leur donne une cabine. Sur le navire, il y a aussi Ned Land. C'est un harponneur canadien, grand et fort. Ned et le professeur parlent tous les deux français, alors ils deviennent amis. Le navire cherche le monstre pendant des mois, mais il ne trouve rien. Le commandant décide : encore trois jours, et le navire rentre. Un soir, Ned crie : « Le voilà ! » Dans la mer, il y a une grande lumière électrique.",
          es: 'El profesor y Conseil llegan al Abraham Lincoln. El comandante Farragut les da un camarote. En el barco también está Ned Land. Es un arponero canadiense, alto y fuerte. Ned y el profesor hablan francés los dos, así que se hacen amigos. El barco busca al monstruo durante meses, pero no encuentra nada. El comandante decide: tres días más, y el barco regresa. Una noche, Ned grita: «¡Ahí está!». En el mar hay una gran luz eléctrica.',
          questions: [
            {
              q: '¿Quién es Ned Land?',
              options: ['Un arponero canadiense', 'El comandante del barco', 'Un profesor de Nueva York'],
              answer: 'Un arponero canadiense'
            },
            {
              q: '¿Por qué se hacen amigos Ned y el profesor?',
              options: ['Los dos son de Quebec', 'Los dos hablan francés', 'Los dos son marineros'],
              answer: 'Los dos hablan francés'
            },
            {
              q: '¿Cuánto tiempo buscan al monstruo?',
              options: ['Dos días', 'Un año entero', 'Varios meses'],
              answer: 'Varios meses'
            },
            {
              q: '¿Qué ven en el mar esa noche?',
              options: ['Una gran luz eléctrica', 'Una barca', 'Una isla'],
              answer: 'Una gran luz eléctrica'
            }
          ]
        },
        blank: {
          before: 'Ned Land lance son ',
          after: '.',
          options: ['harpon', 'pont', 'marin'],
          answer: 'harpon',
          es: 'Ned Land lanza su arpón.',
          pron: 'Ned Land lans son ar-pón'
        },
        build: {
          es: 'Ned Land es un arponero.',
          target: 'Ned Land est un harponneur.',
          words: ['Ned', 'Land', 'est', 'un', 'harponneur.'],
          distractors: ['perle', 'glace'],
          pron: 'Ned Land e tan ar-po-nér'
        },
        complex: {
          es: 'El monstruo está a estribor y toda la tripulación mira el mar.',
          target: "Le monstre est à tribord et tout l'équipage regarde la mer.",
          words: ['Le', 'monstre', 'est', 'à', 'tribord', 'et', 'tout', "l'équipage", 'regarde', 'la', 'mer.'],
          distractors: ['perle', 'requin'],
          pron: 'Le monstr e ta tri-bór e tu le-ki-pásh re-gárd la mer',
          tip: 'Truco de los franceses para no confundirse: «BA-TRI», como en «batterie». Primero bâbord (izquierda), luego tribord (derecha), en el orden en que se lee.'
        },
        conversation: {
          title: 'En la cubierta, con Ned Land',
          turns: [
            {
              other: 'Bonjour ! Je suis Ned Land, harponneur.',
              otherEs: '¡Buenos días! Soy Ned Land, arponero.',
              otherPron: 'Bon-yúr! Ye swi Ned Land, ar-po-nér.',
              options: [
                { t: "Une baguette, s'il vous plaît.", es: 'Una baguette, por favor.' },
                { t: 'Enchanté ! Je suis le professeur Aronnax.', es: '¡Mucho gusto! Soy el profesor Aronnax.' },
                { t: 'Où est la gare ?', es: '¿Dónde está la estación?' }
              ],
              answer: 'Enchanté ! Je suis le professeur Aronnax.'
            },
            {
              other: 'Vous parlez français, professeur ?',
              otherEs: '¿Habla usted francés, profesor?',
              otherPron: 'Vu par-lé fran-sé, pro-fe-sér?',
              options: [
                { t: 'Oui, je suis français. Et vous ?', es: 'Sí, soy francés. ¿Y usted?' },
                { t: 'Il est huit heures.', es: 'Son las ocho.' },
                { t: "J'aime le fromage.", es: 'Me gusta el queso.' }
              ],
              answer: 'Oui, je suis français. Et vous ?'
            },
            {
              other: 'Regardez ! Là, à tribord ! Le monstre !',
              otherEs: '¡Mire! ¡Ahí, a estribor! ¡El monstruo!',
              otherPron: 'Re-gar-dé! La, a tri-bór! Le monstr!',
              options: [
                { t: 'Bonne nuit, à demain.', es: 'Buenas noches, hasta mañana.' },
                { t: "C'est combien ?", es: '¿Cuánto cuesta?' },
                { t: 'Oui, je vois une lumière dans la mer !', es: '¡Sí, veo una luz en el mar!' }
              ],
              answer: 'Oui, je vois une lumière dans la mer !'
            }
          ]
        },
        note: 'Su libro marca con asterisco (*) varias palabras de esta parte: marin, pont, cétacé, équipage, tribord y bâbord. Ojo: aquí «le pont» no es un puente, es la cubierta del barco. «Un cétacé» es cualquier ballena o delfín. «Le bastingage» (le bas-tan-gásh), también con asterisco, es la baranda del barco, donde se apoya el profesor. Y las notas al pie explican «harpon», «harponneur» y «sang-froid» (san fruá): la calma, la sangre fría de Ned.',
        extra: {
          blanks: [
            {
              before: 'Le professeur regarde la mer sur le ',
              after: ' du navire.',
              options: ['pont', 'harpon', 'cétacé'],
              answer: 'pont',
              es: 'El profesor mira el mar desde la cubierta del barco.',
              pron: 'Le pro-fe-sér re-gárd la mer sur le pon du na-vír'
            },
            {
              before: 'Dans la mer, il y a une grande ',
              after: ' électrique.',
              options: ['lumière', 'équipage', 'harpon'],
              answer: 'lumière',
              es: 'En el mar hay una gran luz eléctrica.',
              pron: 'Dan la mer, il ia un gran lu-miér e-lec-trík'
            }
          ],
          builds: [
            {
              es: 'Ned y el profesor son amigos.',
              target: 'Ned et le professeur sont amis.',
              words: ['Ned', 'et', 'le', 'professeur', 'sont', 'amis.'],
              distractors: ['glace', 'perle'],
              pron: 'Ned e le pro-fe-sér son a-mí'
            },
            {
              es: 'El barco busca al monstruo.',
              target: 'Le navire cherche le monstre.',
              words: ['Le', 'navire', 'cherche', 'le', 'monstre.'],
              distractors: ['perle', 'requin'],
              pron: 'Le na-vír shérsh le monstr'
            }
          ],
          complexes: [
            {
              es: 'Ned Land es alto y fuerte, y habla francés.',
              target: 'Ned Land est grand et fort, et il parle français.',
              words: ['Ned', 'Land', 'est', 'grand', 'et', 'fort,', 'et', 'il', 'parle', 'français.'],
              distractors: ['glace', 'perle'],
              pron: 'Ned Land e gran e for, e il parl fran-sé',
              tip: 'Usted también ya puede decirlo: «Je parle un peu français» (ye parl an pe fran-sé) = hablo un poco de francés.'
            },
            {
              es: 'El comandante espera tres días más y luego el barco regresa.',
              target: 'Le commandant attend encore trois jours, puis le navire rentre.',
              words: ['Le', 'commandant', 'attend', 'encore', 'trois', 'jours,', 'puis', 'le', 'navire', 'rentre.'],
              distractors: ['requin', 'glace'],
              pron: 'Le co-man-dán a-tán an-cór truá yur, pui le na-vír rantr',
              tip: "«Encore» (an-cór) = más, todavía. En un café le sirve: «Encore un café, s'il vous plaît» = otro café, por favor."
            }
          ]
        }
      },
      {
        id: 'verne-naufrage',
        title: '2b. ¡Al agua! Es un submarino',
        icon: '🌊',
        desc: 'Capítulo 2, segunda mitad (págs. 11 a 16): el choque, la noche nadando y el «monstruo» de acero.',
        words: [
          { w: 'La mer', pron: 'La mer', es: 'El mar', emoji: '🌊', cw: 'MER' },
          { w: 'Nager', pron: 'Na-yé', es: 'Nadar', emoji: '🏊', cw: 'NAGER' },
          { w: 'Le gouvernail', pron: 'Le gu-ver-nái', es: 'El timón', emoji: '☸️', cw: 'GOUVERNAIL' },
          { w: 'Une barque', pron: 'Un bark', es: 'Una barca, un bote', emoji: '🚣', cw: 'BARQUE' },
          { w: "L'épaule", pron: 'Le-pól', es: 'El hombro', emoji: '💪', cw: 'ÉPAULE' },
          { w: 'Les vêtements', pron: 'Le vet-mán', es: 'La ropa', emoji: '👕', cw: 'VÊTEMENTS' },
          { w: "L'acier", pron: 'La-sié', es: 'El acero', emoji: '🔩', cw: 'ACIER' },
          { w: 'Un panneau', pron: 'An pa-nó', es: 'Una escotilla (puerta plana)', emoji: '🚪', cw: 'PANNEAU' }
        ],
        reading: {
          title: '¡Al agua!',
          fr: "Le navire attaque. Ned lance son harpon, mais le harpon touche quelque chose de dur. Il y a un grand choc et le professeur tombe à la mer. Conseil saute dans l'eau pour l'aider. Le gouvernail du navire est cassé : le navire ne peut pas venir. Les deux hommes nagent toute la nuit. Enfin, ils trouvent Ned sur le dos du monstre. Ce n'est pas un animal : c'est un bateau en acier, un sous-marin ! Le matin, un panneau s'ouvre et huit hommes les font entrer.",
          es: 'El barco ataca. Ned lanza su arpón, pero el arpón pega contra algo duro. Hay un gran choque y el profesor se cae al mar. Conseil salta al agua para ayudarlo. El timón del barco está roto: el barco no puede ir por ellos. Los dos hombres nadan toda la noche. Por fin encuentran a Ned sobre el lomo del monstruo. ¡No es un animal: es un barco de acero, un submarino! En la mañana se abre una escotilla y ocho hombres los hacen entrar.',
          questions: [
            {
              q: '¿Qué le pasa al profesor?',
              options: ['Se queda dormido', 'Se cae al mar', 'Se enferma'],
              answer: 'Se cae al mar'
            },
            {
              q: '¿Quién salta al agua para ayudarlo?',
              options: ['Conseil', 'Ned Land', 'El comandante'],
              answer: 'Conseil'
            },
            {
              q: '¿Por qué el barco no puede ir a buscarlos?',
              options: ['No tiene luz', 'Hay mucha niebla', 'El timón está roto'],
              answer: 'El timón está roto'
            },
            {
              q: '¿De qué está hecho el «monstruo»?',
              options: ['De madera', 'De acero', 'De hueso'],
              answer: 'De acero'
            },
            {
              q: '¿Qué pasa en la mañana?',
              options: ['Llega el Abraham Lincoln', 'Ned mata al monstruo', 'Se abre una escotilla y unos hombres los meten'],
              answer: 'Se abre una escotilla y unos hombres los meten'
            }
          ]
        },
        blank: {
          before: 'Le professeur tombe à la ',
          after: '.',
          options: ['mer', 'barque', 'épaule'],
          answer: 'mer',
          es: 'El profesor se cae al mar.',
          pron: 'Le pro-fe-sér tomb a la mer'
        },
        build: {
          es: 'Conseil ayuda al profesor.',
          target: 'Conseil aide le professeur.',
          words: ['Conseil', 'aide', 'le', 'professeur.'],
          distractors: ['glace', 'perle'],
          pron: 'Con-séi ed le pro-fe-sér'
        },
        complex: {
          es: 'El monstruo no es un animal, es un barco de acero.',
          target: "Le monstre n'est pas un animal, c'est un bateau en acier.",
          words: ['Le', 'monstre', "n'est", 'pas', 'un', 'animal,', "c'est", 'un', 'bateau', 'en', 'acier.'],
          distractors: ['perle', 'glace'],
          pron: 'Le monstr ne pa zan a-ni-mál, se tan ba-tó an a-sié',
          tip: 'Para decir de qué está hecha una cosa, el francés usa «en»: «en acier» (an a-sié) = de acero, «en bois» (an buá) = de madera.'
        },
        conversation: {
          title: 'En el agua, con Conseil y Ned',
          turns: [
            {
              other: 'Monsieur ! Appuyez-vous sur mon épaule.',
              otherEs: '¡Señor! Apóyese en mi hombro.',
              otherPron: 'Me-sié! A-pui-ié vu sur mon e-pól.',
              options: [
                { t: 'Merci, Conseil. Vous êtes un vrai ami.', es: 'Gracias, Conseil. Usted es un verdadero amigo.' },
                { t: 'Je voudrais un thé.', es: 'Quisiera un té.' },
                { t: 'Le magasin est fermé.', es: 'La tienda está cerrada.' }
              ],
              answer: 'Merci, Conseil. Vous êtes un vrai ami.'
            },
            {
              other: 'Le navire ne vient pas. Le gouvernail est cassé.',
              otherEs: 'El barco no viene. El timón está roto.',
              otherPron: 'Le na-vír ne vián pa. Le gu-ver-nái e ka-sé.',
              options: [
                { t: 'La chambre est au premier étage.', es: 'El cuarto está en el primer piso.' },
                { t: 'Alors, nous nageons. Courage !', es: 'Entonces, a nadar. ¡Ánimo!' },
                { t: 'Il fait très beau.', es: 'Hace muy buen tiempo.' }
              ],
              answer: 'Alors, nous nageons. Courage !'
            },
            {
              other: 'Professeur ! Ici ! Ce monstre est en acier !',
              otherEs: '¡Profesor! ¡Aquí! ¡Este monstruo es de acero!',
              otherPron: 'Pro-fe-sér! I-sí! Se monstr e tan a-sié!',
              options: [
                { t: 'Il pleut beaucoup.', es: 'Llueve mucho.' },
                { t: 'Le musée ouvre à dix heures.', es: 'El museo abre a las diez.' },
                { t: "Ned ! Alors, c'est un bateau sous-marin !", es: '¡Ned! ¡Entonces es un barco submarino!' }
              ],
              answer: "Ned ! Alors, c'est un bateau sous-marin !"
            }
          ]
        },
        note: 'En esta parte, su libro marca con asterisco (*) «gouvernail» y «barque». «Le gouvernail» es el timón: el monstruo lo rompe y por eso el barco ya no puede ir por ellos. «Un panneau» viene en la nota al pie: una puerta plana que se abre y se cierra, como la escotilla por donde entran al submarino. Y fíjese en «sous-marin» (su-ma-rán): «sous» = debajo y «marin» = del mar.',
        extra: {
          blanks: [
            {
              before: 'Conseil et le professeur ',
              after: ' toute la nuit.',
              options: ['nagent', 'dorment', 'mangent'],
              answer: 'nagent',
              es: 'Conseil y el profesor nadan toda la noche.',
              pron: 'Con-séi e le pro-fe-sér nash tut la nuí'
            },
            {
              before: 'Le ',
              after: ' du navire est cassé.',
              options: ['gouvernail', 'panneau', 'barque'],
              answer: 'gouvernail',
              es: 'El timón del barco está roto.',
              pron: 'Le gu-ver-nái du na-vír e ka-sé'
            }
          ],
          builds: [
            {
              es: 'Se abre una escotilla.',
              target: "Un panneau s'ouvre.",
              words: ['Un', 'panneau', "s'ouvre."],
              distractors: ['glace', 'perle'],
              pron: 'An pa-nó su-vr'
            },
            {
              es: 'Ned está sobre el monstruo.',
              target: 'Ned est sur le monstre.',
              words: ['Ned', 'est', 'sur', 'le', 'monstre.'],
              distractors: ['perle', 'requin'],
              pron: 'Ned e sur le monstr'
            }
          ],
          complexes: [
            {
              es: 'La ropa pesa mucho y el profesor está muy cansado.',
              target: 'Les vêtements sont lourds et le professeur est très fatigué.',
              words: ['Les', 'vêtements', 'sont', 'lourds', 'et', 'le', 'professeur', 'est', 'très', 'fatigué.'],
              distractors: ['requin', 'glace'],
              pron: 'Le vet-mán son lur e le pro-fe-sér e tre fa-ti-gué',
              tip: '«Fatigué» (fa-ti-gué) = cansado. «Je suis fatigué» (ye swi fa-ti-gué) = estoy cansado.'
            },
            {
              es: 'En la mañana llegan ocho hombres y los hacen entrar al submarino.',
              target: 'Le matin, huit hommes arrivent et les font entrer dans le sous-marin.',
              words: ['Le', 'matin,', 'huit', 'hommes', 'arrivent', 'et', 'les', 'font', 'entrer', 'dans', 'le', 'sous-marin.'],
              distractors: ['perle', 'glace'],
              pron: 'Le ma-tán, ui tom a-rív e le fon an-tré dan le su-ma-rán',
              tip: '«Huit» (uit) = ocho. Antes de «hommes» se dice todo junto: «ui tom».'
            }
          ]
        }
      },
      {
        id: 'verne-nautilus',
        title: 'Prisioneros en el Nautilus',
        icon: '⚓',
        desc: 'El monstruo es un submarino y su dueño es el capitán Nemo.',
        words: [
          { w: 'Un sous-marin', pron: 'An su-ma-rán', es: 'Un submarino', emoji: '⚓', cw: 'SOUSMARIN' },
          { w: 'Le capitaine', pron: 'Le ca-pi-tén', es: 'El capitán', emoji: '👨‍✈️', cw: 'CAPITAINE' },
          { w: 'Un prisonnier', pron: 'An pri-so-nié', es: 'Un prisionero', emoji: '🔒', cw: 'PRISONNIER' },
          { w: "L'électricité", pron: 'Le-lec-tri-si-té', es: 'La electricidad', emoji: '⚡', cw: 'ÉLECTRICITÉ' },
          { w: 'Le salon', pron: 'Le sa-lón', es: 'La sala', emoji: '🛋️', cw: 'SALON' },
          { w: 'La bibliothèque', pron: 'La bi-blio-ték', es: 'La biblioteca', emoji: '📚', cw: 'BIBLIOTHÈQUE' },
          { w: 'Le hublot', pron: 'Le u-bló', es: 'La ventanilla redonda', emoji: '🪟', cw: 'HUBLOT' },
          { w: 'La liberté', pron: 'La li-ber-té', es: 'La libertad', emoji: '🕊️', cw: 'LIBERTÉ' }
        ],
        reading: {
          title: 'Dentro del monstruo',
          fr: "Le monstre n'est pas un animal. C'est un sous-marin, le Nautilus. Le capitaine s'appelle Nemo. Il est mystérieux. Le professeur, Conseil et Ned Land sont prisonniers, mais ils mangent bien et ils dorment bien.",
          es: 'El monstruo no es un animal. Es un submarino, el Nautilus. El capitán se llama Nemo. Es misterioso. El profesor, Conseil y Ned Land son prisioneros, pero comen bien y duermen bien.',
          questions: [
            {
              q: '¿Qué es en realidad el monstruo?',
              options: ['Una ballena gigante', 'Un submarino', 'Una isla'],
              answer: 'Un submarino'
            },
            {
              q: '¿Cómo se llama el capitán?',
              options: ['Nemo', 'Farragut', 'Aronnax'],
              answer: 'Nemo'
            },
            {
              q: '¿Cómo los tratan a bordo?',
              options: ['Mal, sin comida', 'Los dejan en una isla', 'Bien: comen y duermen bien'],
              answer: 'Bien: comen y duermen bien'
            }
          ]
        },
        blank: {
          before: 'Le Nautilus est un ',
          after: ' électrique.',
          options: ['sous-marin', 'poulpe', 'harpon'],
          answer: 'sous-marin',
          es: 'El Nautilus es un submarino eléctrico.',
          pron: 'Le No-ti-lús e tan su-ma-rán e-lec-trík'
        },
        build: {
          es: 'El capitán Nemo está en la sala.',
          target: 'Le capitaine Nemo est dans le salon.',
          words: ['Le', 'capitaine', 'Nemo', 'est', 'dans', 'le', 'salon.'],
          distractors: ['glace', 'harpon'],
          pron: 'Le ca-pi-tén Ne-mó e dan le sa-lón'
        },
        complex: {
          es: 'Somos prisioneros, pero el capitán es amable con nosotros.',
          target: 'Nous sommes prisonniers, mais le capitaine est gentil avec nous.',
          words: ['Nous', 'sommes', 'prisonniers,', 'mais', 'le', 'capitaine', 'est', 'gentil', 'avec', 'nous.'],
          distractors: ['baleine', 'perle'],
          pron: 'Nu som pri-so-nié, me le ca-pi-tén e yan-tí a-véc nu',
          tip: '«Gentil» (yan-tí) quiere decir amable. Y «avec nous» (a-véc nu) = con nosotros.'
        },
        conversation: {
          title: 'Hablando con el capitán Nemo',
          turns: [
            {
              other: 'Je suis le capitaine Nemo. Bienvenue sur le Nautilus.',
              otherEs: 'Soy el capitán Nemo. Bienvenido al Nautilus.',
              otherPron: 'Ye suí le ca-pi-tén Ne-mó. Bian-ve-nú sur le No-ti-lús.',
              options: [
                { t: 'Le train part à neuf heures.', es: 'El tren sale a las nueve.' },
                { t: 'Merci, capitaine. Votre sous-marin est magnifique.', es: 'Gracias, capitán. Su submarino es magnífico.' },
                { t: "J'ai mal à la tête.", es: 'Me duele la cabeza.' }
              ],
              answer: 'Merci, capitaine. Votre sous-marin est magnifique.'
            },
            {
              other: 'Vous ne pouvez pas partir. Vous restez ici.',
              otherEs: 'No pueden irse. Se quedan aquí.',
              otherPron: 'Vu ne pu-vé pa par-tír. Vu res-té i-sí.',
              options: [
                { t: 'Alors, nous sommes prisonniers ?', es: 'Entonces, ¿somos prisioneros?' },
                { t: "Un aller-retour, s'il vous plaît.", es: 'Un boleto de ida y vuelta, por favor.' },
                { t: 'Le dessert est délicieux.', es: 'El postre está delicioso.' }
              ],
              answer: 'Alors, nous sommes prisonniers ?'
            },
            {
              other: 'Oui, mais vous pouvez lire dans ma bibliothèque.',
              otherEs: 'Sí, pero pueden leer en mi biblioteca.',
              otherPron: 'Ui, me vu pu-vé lir dan ma bi-blio-ték.',
              options: [
                { t: 'Je cherche la pharmacie.', es: 'Busco la farmacia.' },
                { t: 'Ça fait vingt euros.', es: 'Son veinte euros.' },
                { t: "Merci, j'aime beaucoup les livres.", es: 'Gracias, me gustan mucho los libros.' }
              ],
              answer: "Merci, j'aime beaucoup les livres."
            }
          ]
        },
        note: 'El lema del Nautilus es «Mobilis in mobili», en latín: «móvil dentro de lo móvil», es decir, que se mueve dentro del mar, que también se mueve. «Nemo» significa «nadie» en latín: el capitán no quiere tener nombre ni patria. Ned Land nunca acepta ser prisionero; Aronnax, en cambio, está feliz de estudiar el mar.',
        extra: {
          blanks: [
            {
              before: "Le Nautilus marche à l'",
              after: '.',
              options: ['électricité', 'harpon', 'huître'],
              answer: 'électricité',
              es: 'El Nautilus funciona con electricidad.',
              pron: 'Le No-ti-lús marsh a le-lec-tri-si-té'
            },
            {
              before: 'Par le ',
              after: ', on voit les poissons.',
              options: ['hublot', 'capitaine', 'harpon'],
              answer: 'hublot',
              es: 'Por la ventanilla se ven los peces.',
              pron: 'Par le u-bló, on vuá le pua-són'
            }
          ],
          builds: [
            {
              es: 'Hay doce mil libros en la biblioteca.',
              target: 'Il y a douze mille livres dans la bibliothèque.',
              words: ['Il', 'y', 'a', 'douze', 'mille', 'livres', 'dans', 'la', 'bibliothèque.'],
              distractors: ['glace', 'harpon'],
              pron: 'Il i a duz mil livr dan la bi-blio-ték'
            },
            {
              es: 'Ned Land quiere su libertad.',
              target: 'Ned Land veut sa liberté.',
              words: ['Ned', 'Land', 'veut', 'sa', 'liberté.'],
              distractors: ['perle', 'salon'],
              pron: 'Ned Land ve sa li-ber-té'
            }
          ],
          complexes: [
            {
              es: 'El capitán Nemo no quiere vivir en la tierra, prefiere el mar.',
              target: 'Le capitaine Nemo ne veut pas vivre sur la terre, il préfère la mer.',
              words: ['Le', 'capitaine', 'Nemo', 'ne', 'veut', 'pas', 'vivre', 'sur', 'la', 'terre,', 'il', 'préfère', 'la', 'mer.'],
              distractors: ['perle', 'poulpe'],
              pron: 'Le ca-pi-tén Ne-mó ne ve pa vivr sur la ter, il pre-fér la mer',
              tip: '«Ne… pas» rodea al verbo para negar: il ne veut pas = no quiere.'
            },
            {
              es: 'El profesor está contento porque puede estudiar los peces.',
              target: "Le professeur est content parce qu'il peut étudier les poissons.",
              words: ['Le', 'professeur', 'est', 'content', 'parce', "qu'il", 'peut', 'étudier', 'les', 'poissons.'],
              distractors: ['glace', 'harpon'],
              pron: 'Le pro-fe-sér e con-tán pars kil pe e-tu-dié le pua-són',
              tip: '«Il peut» (il pe) = puede. Junto con «il veut» (quiere), son dos verbos que se usan todo el tiempo.'
            }
          ]
        }
      },
      {
        id: 'verne-foret',
        title: 'Paseo por el fondo del mar',
        icon: '🤿',
        desc: 'Escafandras, bosques bajo el agua y una isla con sorpresas.',
        words: [
          { w: 'Le scaphandre', pron: 'Le sca-fándr', es: 'La escafandra', emoji: '🤿', cw: 'SCAPHANDRE' },
          { w: 'Le poisson', pron: 'Le pua-són', es: 'El pez', emoji: '🐟', cw: 'POISSON' },
          { w: 'La forêt', pron: 'La fo-ré', es: 'El bosque', emoji: '🌳', cw: 'FORÊT' },
          { w: 'Le corail', pron: 'Le co-rái', es: 'El coral', emoji: '🪸', cw: 'CORAIL' },
          { w: 'Marcher', pron: 'Mar-shé', es: 'Caminar', emoji: '🚶', cw: 'MARCHER' },
          { w: "L'île", pron: 'Lil', es: 'La isla', emoji: '🏝️', cw: 'ÎLE' },
          { w: 'Respirer', pron: 'Res-pi-ré', es: 'Respirar', emoji: '🫁', cw: 'RESPIRER' },
          { w: 'La lumière', pron: 'La lu-miér', es: 'La luz', emoji: '💡', cw: 'LUMIÈRE' }
        ],
        reading: {
          title: 'Un paseo bajo el mar',
          fr: "Le capitaine Nemo invite le professeur et Conseil. Ils mettent un scaphandre. Ils marchent sous la mer, dans une forêt d'algues. Il y a des poissons et du corail. C'est un monde silencieux et très beau.",
          es: 'El capitán Nemo invita al profesor y a Conseil. Se ponen una escafandra. Caminan bajo el mar, en un bosque de algas. Hay peces y coral. Es un mundo silencioso y muy bonito.',
          questions: [
            {
              q: '¿Qué se ponen para caminar bajo el mar?',
              options: ['Un sombrero', 'Una escafandra', 'Un abrigo'],
              answer: 'Una escafandra'
            },
            {
              q: '¿Qué hay en el bosque?',
              options: ['Peces y coral', 'Árboles de manzanas', 'Casas'],
              answer: 'Peces y coral'
            },
            {
              q: '¿Cómo es ese mundo?',
              options: ['Ruidoso y feo', 'Oscuro y triste', 'Silencioso y muy bonito'],
              answer: 'Silencioso y muy bonito'
            }
          ]
        },
        blank: {
          before: 'Avec le ',
          after: ', on respire sous la mer.',
          options: ['scaphandre', 'salon', 'bateau'],
          answer: 'scaphandre',
          es: 'Con la escafandra se respira bajo el mar.',
          pron: 'A-véc le sca-fándr, on res-pír su la mer'
        },
        build: {
          es: 'Caminamos en un bosque bajo el mar.',
          target: 'Nous marchons dans une forêt sous la mer.',
          words: ['Nous', 'marchons', 'dans', 'une', 'forêt', 'sous', 'la', 'mer.'],
          distractors: ['glace', 'harpon'],
          pron: 'Nu mar-shón dan zun fo-ré su la mer'
        },
        complex: {
          es: 'Los peces son de todos los colores y el coral es muy bonito.',
          target: 'Les poissons sont de toutes les couleurs et le corail est très beau.',
          words: ['Les', 'poissons', 'sont', 'de', 'toutes', 'les', 'couleurs', 'et', 'le', 'corail', 'est', 'très', 'beau.'],
          distractors: ['glace', 'capitaine'],
          pron: 'Le pua-són son de tut le cu-lér e le co-rái e tre bo',
          tip: '«Très beau» (tre bo) = muy bonito. «Beau» va con palabras masculinas; con las femeninas se dice «belle» (bel).'
        },
        conversation: {
          title: 'Bajo el agua, con Conseil',
          turns: [
            {
              other: 'Monsieur, regardez ces poissons !',
              otherEs: 'Señor, ¡mire esos peces!',
              otherPron: 'Me-sié, re-gar-dé se pua-són!',
              options: [
                { t: 'Oui, ils sont magnifiques, Conseil !', es: 'Sí, ¡son magníficos, Conseil!' },
                { t: "L'addition, s'il vous plaît.", es: 'La cuenta, por favor.' },
                { t: 'Je pars demain en train.', es: 'Me voy mañana en tren.' }
              ],
              answer: 'Oui, ils sont magnifiques, Conseil !'
            },
            {
              other: "On peut respirer ici, c'est incroyable !",
              otherEs: '¡Se puede respirar aquí, es increíble!',
              otherPron: 'On pe res-pi-ré i-sí, se tan-cruá-iabl!',
              options: [
                { t: 'Il fait froid à Paris.', es: 'Hace frío en París.' },
                { t: 'Oui, grâce au scaphandre.', es: 'Sí, gracias a la escafandra.' },
                { t: 'Une table pour deux, merci.', es: 'Una mesa para dos, gracias.' }
              ],
              answer: 'Oui, grâce au scaphandre.'
            },
            {
              other: 'Le capitaine nous appelle. On rentre ?',
              otherEs: 'El capitán nos llama. ¿Regresamos?',
              otherPron: 'Le ca-pi-tén nu za-pél. On rantr?',
              options: [
                { t: 'Bonne nuit, madame.', es: 'Buenas noches, señora.' },
                { t: 'Ça coûte combien ?', es: '¿Cuánto cuesta?' },
                { t: 'Oui, on rentre au Nautilus.', es: 'Sí, regresamos al Nautilus.' }
              ],
              answer: 'Oui, on rentre au Nautilus.'
            }
          ]
        },
        note: 'En la novela, Nemo invita a Aronnax a cazar en un bosque submarino cerca de la isla Crespo, con escafandras y armas eléctricas. Más tarde el Nautilus queda varado cerca de Nueva Guinea y los habitantes de una isla intentan subir: Nemo los aleja con una descarga eléctrica en la escalera, sin hacerles daño grave.',
        extra: {
          blanks: [
            {
              before: 'Il y a beaucoup de ',
              after: ' dans la mer.',
              options: ['poissons', 'livres', 'trains'],
              answer: 'poissons',
              es: 'Hay muchos peces en el mar.',
              pron: 'Il i a bo-cú de pua-són dan la mer'
            },
            {
              before: "Le Nautilus s'arrête près d'une ",
              after: '.',
              options: ['île', 'gare', 'chambre'],
              answer: 'île',
              es: 'El Nautilus se detiene cerca de una isla.',
              pron: 'Le No-ti-lús sa-rét pre dun il'
            }
          ],
          builds: [
            {
              es: 'La luz del submarino es muy fuerte.',
              target: 'La lumière du sous-marin est très forte.',
              words: ['La', 'lumière', 'du', 'sous-marin', 'est', 'très', 'forte.'],
              distractors: ['perle', 'glace'],
              pron: 'La lu-miér du su-ma-rán e tre fort'
            },
            {
              es: 'Conseil camina detrás del profesor.',
              target: 'Conseil marche derrière le professeur.',
              words: ['Conseil', 'marche', 'derrière', 'le', 'professeur.'],
              distractors: ['poulpe', 'glace'],
              pron: 'Con-séi marsh de-riér le pro-fe-sér'
            }
          ],
          complexes: [
            {
              es: 'No hablamos bajo el agua, pero nos entendemos con las manos.',
              target: "On ne parle pas sous l'eau, mais on se comprend avec les mains.",
              words: ['On', 'ne', 'parle', 'pas', 'sous', "l'eau,", 'mais', 'on', 'se', 'comprend', 'avec', 'les', 'mains.'],
              distractors: ['harpon', 'glace'],
              pron: 'On ne parl pa su lo, me on se com-prán a-véc le man',
              tip: '«Sous l’eau» (su lo) = bajo el agua. «On» aquí quiere decir «nosotros».'
            },
            {
              es: 'Después del paseo estamos cansados, pero muy contentos.',
              target: 'Après la promenade, nous sommes fatigués mais très contents.',
              words: ['Après', 'la', 'promenade,', 'nous', 'sommes', 'fatigués', 'mais', 'très', 'contents.'],
              distractors: ['harpon', 'pôle'],
              pron: 'A-pré la prom-nád, nu som fa-ti-gué me tre con-tán',
              tip: '«Fatigué» (fa-ti-gué) = cansado. Útil también al final de un día de viaje.'
            }
          ]
        }
      },
      {
        id: 'verne-perles',
        title: 'Perlas y tiburones',
        icon: '🦪',
        desc: 'Un pescador de perlas, un tiburón y un capitán valiente.',
        words: [
          { w: 'La perle', pron: 'La perl', es: 'La perla', emoji: '💎', cw: 'PERLE' },
          { w: "L'huître", pron: 'Luítr', es: 'La ostra', emoji: '🦪', cw: 'HUÎTRE' },
          { w: 'Le pêcheur', pron: 'Le pe-shér', es: 'El pescador', emoji: '🎣', cw: 'PÊCHEUR' },
          { w: 'Le requin', pron: 'Le re-kán', es: 'El tiburón', emoji: '🦈', cw: 'REQUIN' },
          { w: 'Le couteau', pron: 'Le cu-tó', es: 'El cuchillo', emoji: '🔪', cw: 'COUTEAU' },
          { w: 'Sauver', pron: 'So-vé', es: 'Salvar', emoji: '🛟', cw: 'SAUVER' },
          { w: 'Courageux', pron: 'Cu-ra-yé', es: 'Valiente', emoji: '💪', cw: 'COURAGEUX' },
          { w: 'Le danger', pron: 'Le dan-yé', es: 'El peligro', emoji: '⚠️', cw: 'DANGER' }
        ],
        reading: {
          title: 'Las perlas de Ceilán',
          fr: "Le Nautilus arrive à Ceylan. Ici, les pêcheurs cherchent des perles dans la mer. Un pauvre pêcheur est en danger : un requin arrive ! Le capitaine Nemo prend son couteau et sauve l'homme.",
          es: 'El Nautilus llega a Ceilán. Aquí los pescadores buscan perlas en el mar. Un pescador pobre está en peligro: ¡llega un tiburón! El capitán Nemo toma su cuchillo y salva al hombre.',
          questions: [
            {
              q: '¿Qué buscan los pescadores?',
              options: ['Peces de colores', 'Un tesoro de oro', 'Perlas'],
              answer: 'Perlas'
            },
            {
              q: '¿Qué animal ataca?',
              options: ['Un tiburón', 'Una ballena', 'Un pulpo'],
              answer: 'Un tiburón'
            },
            {
              q: '¿Quién salva al pescador?',
              options: ['Conseil', 'El capitán Nemo', 'Nadie'],
              answer: 'El capitán Nemo'
            }
          ]
        },
        blank: {
          before: 'Dans cette huître, il y a une ',
          after: ' énorme.',
          options: ['perle', 'île', 'gare'],
          answer: 'perle',
          es: 'En esta ostra hay una perla enorme.',
          pron: 'Dan set uítr, il i a un perl e-nórm'
        },
        build: {
          es: 'Un tiburón ataca al pescador.',
          target: 'Un requin attaque le pêcheur.',
          words: ['Un', 'requin', 'attaque', 'le', 'pêcheur.'],
          distractors: ['salon', 'glace'],
          pron: 'An re-kán a-ták le pe-shér'
        },
        complex: {
          es: 'El capitán Nemo es valiente, salva al pescador con su cuchillo.',
          target: 'Le capitaine Nemo est courageux, il sauve le pêcheur avec son couteau.',
          words: ['Le', 'capitaine', 'Nemo', 'est', 'courageux,', 'il', 'sauve', 'le', 'pêcheur', 'avec', 'son', 'couteau.'],
          distractors: ['glace', 'salon'],
          pron: 'Le ca-pi-tén Ne-mó e cu-ra-yé, il sov le pe-shér a-véc son cu-tó',
          tip: '«Courageux» (cu-ra-yé) = valiente. Y «il sauve» (il sov) = salva.'
        },
        conversation: {
          title: 'Después del tiburón, con Ned Land',
          turns: [
            {
              other: 'Le capitaine a sauvé le pêcheur !',
              otherEs: '¡El capitán salvó al pescador!',
              otherPron: 'Le ca-pi-tén a so-vé le pe-shér!',
              options: [
                { t: 'Oui, Ned, il est très courageux.', es: 'Sí, Ned, es muy valiente.' },
                { t: 'Je voudrais une table libre.', es: 'Quisiera una mesa libre.' },
                { t: 'Mon train a du retard.', es: 'Mi tren trae retraso.' }
              ],
              answer: 'Oui, Ned, il est très courageux.'
            },
            {
              other: 'Et moi, avec mon harpon, je tue le requin !',
              otherEs: 'Y yo, con mi arpón, ¡mato al tiburón!',
              otherPron: 'E muá, a-véc mon ar-pón, ye tu le re-kán!',
              options: [
                { t: 'La pharmacie est fermée.', es: 'La farmacia está cerrada.' },
                { t: 'Bravo, Ned ! Vous êtes un grand harponneur.', es: '¡Bravo, Ned! Usted es un gran arponero.' },
                { t: 'Il est trois heures.', es: 'Son las tres.' }
              ],
              answer: 'Bravo, Ned ! Vous êtes un grand harponneur.'
            },
            {
              other: 'Le capitaine donne des perles au pêcheur. Pourquoi ?',
              otherEs: 'El capitán le da perlas al pescador. ¿Por qué?',
              otherPron: 'Le ca-pi-tén don de perl o pe-shér. Pur-kuá?',
              options: [
                { t: 'Le café est froid.', es: 'El café está frío.' },
                { t: 'Je ne mange pas de viande.', es: 'No como carne.' },
                { t: 'Parce que le pêcheur est pauvre. Nemo a un bon cœur.', es: 'Porque el pescador es pobre. Nemo tiene buen corazón.' }
              ],
              answer: 'Parce que le pêcheur est pauvre. Nemo a un bon cœur.'
            }
          ]
        },
        note: 'Esto pasa en Ceilán, hoy Sri Lanka, famosa por sus perlas. Nemo le enseña a Aronnax una ostra gigante con una perla enorme que él guarda en secreto. Aunque odia a muchos gobiernos, Nemo siempre ayuda a los pobres y a los que sufren.',
        extra: {
          blanks: [
            {
              before: 'Attention ! Il y a un ',
              after: ' !',
              options: ['requin', 'livre', 'salon'],
              answer: 'requin',
              es: '¡Cuidado! ¡Hay un tiburón!',
              pron: 'A-tan-sión! Il i a an re-kán!'
            },
            {
              before: 'Le pêcheur est ',
              after: ', mais il est vivant.',
              options: ['fatigué', 'électricité', 'bibliothèque'],
              answer: 'fatigué',
              es: 'El pescador está cansado, pero está vivo.',
              pron: 'Le pe-shér e fa-ti-gué, me il e vi-ván'
            }
          ],
          builds: [
            {
              es: 'Las perlas están en las ostras.',
              target: 'Les perles sont dans les huîtres.',
              words: ['Les', 'perles', 'sont', 'dans', 'les', 'huîtres.'],
              distractors: ['glace', 'salon'],
              pron: 'Le perl son dan le zuítr'
            },
            {
              es: 'El capitán le da perlas al pescador.',
              target: 'Le capitaine donne des perles au pêcheur.',
              words: ['Le', 'capitaine', 'donne', 'des', 'perles', 'au', 'pêcheur.'],
              distractors: ['harpon', 'glace'],
              pron: 'Le ca-pi-tén don de perl o pe-shér'
            }
          ],
          complexes: [
            {
              es: 'El pescador baja al fondo del mar sin escafandra.',
              target: 'Le pêcheur descend au fond de la mer sans scaphandre.',
              words: ['Le', 'pêcheur', 'descend', 'au', 'fond', 'de', 'la', 'mer', 'sans', 'scaphandre.'],
              distractors: ['salon', 'glace'],
              pron: 'Le pe-shér de-sán o fon de la mer san sca-fándr',
              tip: '«Sans» (san) = sin. Es lo contrario de «avec» (a-véc), con.'
            },
            {
              es: 'Ned Land mata al tiburón con su arpón y todos están contentos.',
              target: 'Ned Land tue le requin avec son harpon et tout le monde est content.',
              words: ['Ned', 'Land', 'tue', 'le', 'requin', 'avec', 'son', 'harpon', 'et', 'tout', 'le', 'monde', 'est', 'content.'],
              distractors: ['glace', 'salon'],
              pron: 'Ned Land tu le re-kán a-véc son ar-pón e tu le mond e con-tán',
              tip: '«Tout le monde» (tu le mond) = todos, todo el mundo.'
            }
          ]
        }
      },
      {
        id: 'verne-pole',
        title: 'Atrapados en el hielo',
        icon: '🧊',
        desc: 'El Polo Sur, el hielo y el aire que se acaba.',
        words: [
          { w: 'Le pôle Sud', pron: 'Le pol sud', es: 'El Polo Sur', emoji: '🧭', cw: 'PÔLE' },
          { w: 'La glace', pron: 'La glas', es: 'El hielo', emoji: '🧊', cw: 'GLACE' },
          { w: 'Le froid', pron: 'Le fruá', es: 'El frío', emoji: '🥶', cw: 'FROID' },
          { w: "L'air", pron: 'Ler', es: 'El aire', emoji: '💨', cw: 'AIR' },
          { w: 'Le drapeau', pron: 'Le dra-pó', es: 'La bandera', emoji: '🏴', cw: 'DRAPEAU' },
          { w: 'Le soleil', pron: 'Le so-léi', es: 'El sol', emoji: '☀️', cw: 'SOLEIL' },
          { w: 'Creuser', pron: 'Cre-sé', es: 'Excavar', emoji: '⛏️', cw: 'CREUSER' },
          { w: "L'eau chaude", pron: 'Lo shod', es: 'El agua caliente', emoji: '♨️', cw: 'CHAUDE' }
        ],
        reading: {
          title: 'El Polo Sur',
          fr: "Le Nautilus va au pôle Sud. Il fait très froid. Le capitaine Nemo met un drapeau noir sur la glace. Mais après, le sous-marin est prisonnier sous la glace. Il n'y a plus beaucoup d'air. Tout le monde creuse.",
          es: 'El Nautilus va al Polo Sur. Hace mucho frío. El capitán Nemo pone una bandera negra sobre el hielo. Pero después, el submarino queda atrapado bajo el hielo. Ya no queda mucho aire. Todos excavan.',
          questions: [
            {
              q: '¿De qué color es la bandera de Nemo?',
              options: ['Negra', 'Blanca', 'Azul'],
              answer: 'Negra'
            },
            {
              q: '¿Qué problema tienen bajo el hielo?',
              options: ['No tienen comida', 'Se acaba el aire', 'Se rompe el motor'],
              answer: 'Se acaba el aire'
            },
            {
              q: '¿Qué hacen todos?',
              options: ['Duermen', 'Pescan', 'Excavan el hielo'],
              answer: 'Excavan el hielo'
            }
          ]
        },
        blank: {
          before: 'Au pôle Sud, il y a beaucoup de ',
          after: '.',
          options: ['glace', 'perles', 'livres'],
          answer: 'glace',
          es: 'En el Polo Sur hay mucho hielo.',
          pron: 'O pol sud, il i a bo-cú de glas'
        },
        build: {
          es: 'El capitán pone su bandera negra en el Polo Sur.',
          target: 'Le capitaine met son drapeau noir au pôle Sud.',
          words: ['Le', 'capitaine', 'met', 'son', 'drapeau', 'noir', 'au', 'pôle', 'Sud.'],
          distractors: ['requin', 'salon'],
          pron: 'Le ca-pi-tén me son dra-pó nuár o pol sud'
        },
        complex: {
          es: 'El submarino queda atrapado bajo el hielo y no hay mucho aire.',
          target: "Le sous-marin est prisonnier sous la glace et il n'y a pas beaucoup d'air.",
          words: ['Le', 'sous-marin', 'est', 'prisonnier', 'sous', 'la', 'glace', 'et', 'il', "n'y", 'a', 'pas', 'beaucoup', "d'air."],
          distractors: ['perle', 'requin'],
          pron: 'Le su-ma-rán e pri-so-nié su la glas e il ni a pa bo-cú der',
          tip: '«Il n’y a pas» (il ni a pa) = no hay. Es la forma negativa de «il y a» (hay).'
        },
        conversation: {
          title: 'Bajo el hielo, con Conseil',
          turns: [
            {
              other: "Monsieur, il fait très froid et l'air est mauvais.",
              otherEs: 'Señor, hace mucho frío y el aire está malo.',
              otherPron: 'Me-sié, il fe tre fruá e ler e mo-vé.',
              options: [
                { t: 'Courage, Conseil. Nous allons sortir.', es: 'Ánimo, Conseil. Vamos a salir.' },
                { t: "Un croissant, s'il vous plaît.", es: 'Un croissant, por favor.' },
                { t: 'Le musée ouvre à dix heures.', es: 'El museo abre a las diez.' }
              ],
              answer: 'Courage, Conseil. Nous allons sortir.'
            },
            {
              other: "Les hommes creusent la glace. C'est difficile !",
              otherEs: 'Los hombres excavan el hielo. ¡Es difícil!',
              otherPron: 'Le zom creus la glas. Se di-fi-síl!',
              options: [
                { t: "J'aime le fromage.", es: 'Me gusta el queso.' },
                { t: 'Je vais creuser avec eux.', es: 'Voy a excavar con ellos.' },
                { t: 'Ma fille habite ici.', es: 'Mi hija vive aquí.' }
              ],
              answer: 'Je vais creuser avec eux.'
            },
            {
              other: 'Ça y est ! Le Nautilus est libre !',
              otherEs: '¡Ya está! ¡El Nautilus está libre!',
              otherPron: 'Sa i é! Le No-ti-lús e libr!',
              options: [
                { t: 'Le train part du quai cinq.', es: 'El tren sale del andén cinco.' },
                { t: 'Il fait beau à Paris.', es: 'Hace buen tiempo en París.' },
                { t: "Enfin de l'air ! Je respire !", es: '¡Por fin aire! ¡Respiro!' }
              ],
              answer: "Enfin de l'air ! Je respire !"
            }
          ]
        },
        note: 'Según la novela, Nemo llega al Polo Sur el 21 de marzo de 1868 y planta una bandera negra con una N dorada. De regreso, una montaña de hielo los encierra. La tripulación excava durante días y Nemo usa chorros de agua hirviendo para que el hielo no se cierre. Salen casi sin aire.',
        extra: {
          blanks: [
            {
              before: 'Il fait très ',
              after: ' au pôle Sud.',
              options: ['froid', 'chaud', 'beau'],
              answer: 'froid',
              es: 'Hace mucho frío en el Polo Sur.',
              pron: 'Il fe tre fruá o pol sud'
            },
            {
              before: "Nous avons besoin d'",
              after: '.',
              options: ['air', 'huître', 'harpon'],
              answer: 'air',
              es: 'Necesitamos aire.',
              pron: 'Nu za-vón be-suán der'
            }
          ],
          builds: [
            {
              es: 'El sol está bajo y el día es corto.',
              target: 'Le soleil est bas et le jour est court.',
              words: ['Le', 'soleil', 'est', 'bas', 'et', 'le', 'jour', 'est', 'court.'],
              distractors: ['requin', 'perle'],
              pron: 'Le so-léi e ba e le yur e cur'
            },
            {
              es: 'Los hombres excavan el hielo día y noche.',
              target: 'Les hommes creusent la glace jour et nuit.',
              words: ['Les', 'hommes', 'creusent', 'la', 'glace', 'jour', 'et', 'nuit.'],
              distractors: ['perle', 'salon'],
              pron: 'Le zom creus la glas yur e nuí'
            }
          ],
          complexes: [
            {
              es: 'El capitán usa agua caliente para detener el hielo.',
              target: "Le capitaine utilise de l'eau chaude pour arrêter la glace.",
              words: ['Le', 'capitaine', 'utilise', 'de', "l'eau", 'chaude', 'pour', 'arrêter', 'la', 'glace.'],
              distractors: ['perle', 'requin'],
              pron: 'Le ca-pi-tén u-ti-lís de lo shod pur a-re-té la glas',
              tip: '«Pour» (pur) + verbo = para. Pour arrêter = para detener.'
            },
            {
              es: 'Conseil le da su aire al profesor porque es un buen amigo.',
              target: "Conseil donne son air au professeur parce que c'est un bon ami.",
              words: ['Conseil', 'donne', 'son', 'air', 'au', 'professeur', 'parce', 'que', "c'est", 'un', 'bon', 'ami.'],
              distractors: ['requin', 'salon'],
              pron: 'Con-séi don son er o pro-fe-sér pars ke se tan bon a-mí',
              tip: '«Un bon ami» (an bon a-mí) = un buen amigo. La n de «bon» se une con «ami».'
            }
          ]
        }
      },
      {
        id: 'verne-fin',
        title: 'Los pulpos y la huida',
        icon: '🐙',
        desc: 'Pulpos gigantes, una tormenta y la huida final.',
        words: [
          { w: 'Le poulpe', pron: 'Le pulp', es: 'El pulpo', emoji: '🐙', cw: 'POULPE' },
          { w: 'Le bras', pron: 'Le bra', es: 'El brazo', emoji: '💪', cw: 'BRAS' },
          { w: 'La tempête', pron: 'La tan-pét', es: 'La tormenta', emoji: '⛈️', cw: 'TEMPÊTE' },
          { w: 'Le canot', pron: 'Le ca-nó', es: 'El bote', emoji: '🚣', cw: 'CANOT' },
          { w: 'La fuite', pron: 'La fuít', es: 'La huida', emoji: '🏃', cw: 'FUITE' },
          { w: 'Le tourbillon', pron: 'Le tur-bi-yón', es: 'El remolino', emoji: '🌀', cw: 'TOURBILLON' },
          { w: 'La Norvège', pron: 'La Nor-vésh', es: 'Noruega', emoji: '🇳🇴', cw: 'NORVÈGE' },
          { w: 'Le secret', pron: 'Le se-cré', es: 'El secreto', emoji: '🤫', cw: 'SECRET' }
        ],
        reading: {
          title: 'El final del viaje',
          fr: "Un jour, des poulpes géants attaquent le Nautilus. C'est terrible. Ned Land veut partir. Une nuit, les trois amis prennent le canot. Il y a une tempête et un énorme tourbillon. Après, ils se réveillent en Norvège. Ils sont libres !",
          es: 'Un día, unos pulpos gigantes atacan el Nautilus. Es terrible. Ned Land quiere irse. Una noche, los tres amigos toman el bote. Hay una tormenta y un remolino enorme. Después, despiertan en Noruega. ¡Son libres!',
          questions: [
            {
              q: '¿Qué animales atacan el Nautilus?',
              options: ['Tiburones', 'Pulpos gigantes', 'Ballenas'],
              answer: 'Pulpos gigantes'
            },
            {
              q: '¿Cómo se escapan los tres amigos?',
              options: ['En el bote del submarino', 'Nadando', 'En un avión'],
              answer: 'En el bote del submarino'
            },
            {
              q: '¿Dónde despiertan?',
              options: ['En París', 'En el Polo Sur', 'En Noruega'],
              answer: 'En Noruega'
            }
          ]
        },
        blank: {
          before: 'Le poulpe a huit ',
          after: ' très longs.',
          options: ['bras', 'livres', 'perles'],
          answer: 'bras',
          es: 'El pulpo tiene ocho brazos muy largos.',
          pron: 'Le pulp a uí bra tre lon'
        },
        build: {
          es: 'Ned Land, Conseil y el profesor se van en el bote.',
          target: 'Ned Land, Conseil et le professeur partent dans le canot.',
          words: ['Ned', 'Land,', 'Conseil', 'et', 'le', 'professeur', 'partent', 'dans', 'le', 'canot.'],
          distractors: ['glace', 'salon'],
          pron: 'Ned Land, Con-séi e le pro-fe-sér part dan le ca-nó'
        },
        complex: {
          es: 'Hay una tormenta terrible y el bote cae en un remolino.',
          target: 'Il y a une tempête terrible et le canot tombe dans un tourbillon.',
          words: ['Il', 'y', 'a', 'une', 'tempête', 'terrible', 'et', 'le', 'canot', 'tombe', 'dans', 'un', 'tourbillon.'],
          distractors: ['perle', 'salon'],
          pron: 'Il i a un tan-pét te-ríbl e le ca-nó tomb dan zan tur-bi-yón',
          tip: '«Tomber» (ton-bé) = caer. Il tombe: cae.'
        },
        conversation: {
          title: 'La huida, con Ned Land',
          turns: [
            {
              other: "Professeur, c'est le moment. On part ce soir !",
              otherEs: 'Profesor, es el momento. ¡Nos vamos esta noche!',
              otherPron: 'Pro-fe-sér, se le mo-mán. On par se suár!',
              options: [
                { t: "D'accord, Ned. Je suis prêt.", es: 'De acuerdo, Ned. Estoy listo.' },
                { t: 'Je voudrais un verre de vin rouge.', es: 'Quisiera una copa de vino tinto.' },
                { t: 'Le magasin ouvre à neuf heures.', es: 'La tienda abre a las nueve.' }
              ],
              answer: "D'accord, Ned. Je suis prêt."
            },
            {
              other: 'Il y a une tempête. Vous avez peur ?',
              otherEs: 'Hay una tormenta. ¿Tiene miedo?',
              otherPron: 'Il i a un tan-pét. Vu za-vé per?',
              options: [
                { t: 'Lundi, je suis libre.', es: 'El lunes estoy libre.' },
                { t: 'Un peu, mais je veux ma liberté.', es: 'Un poco, pero quiero mi libertad.' },
                { t: 'Où est la gare ?', es: '¿Dónde está la estación?' }
              ],
              answer: 'Un peu, mais je veux ma liberté.'
            },
            {
              other: 'Nous sommes en Norvège ! Nous sommes vivants !',
              otherEs: '¡Estamos en Noruega! ¡Estamos vivos!',
              otherPron: 'Nu som zan Nor-vésh! Nu som vi-ván!',
              options: [
                { t: 'Le plat du jour, merci.', es: 'El platillo del día, gracias.' },
                { t: "J'ai mal au dos.", es: 'Me duele la espalda.' },
                { t: 'Quelle aventure ! Mais je pense au capitaine Nemo.', es: '¡Qué aventura! Pero pienso en el capitán Nemo.' }
              ],
              answer: 'Quelle aventure ! Mais je pense au capitaine Nemo.'
            }
          ]
        },
        note: 'Al final de la novela nadie sabe qué pasa con el capitán Nemo ni con el Nautilus. Aronnax despierta en la cabaña de un pescador en las islas Lofoten, en Noruega, sin saber cómo llegó. Años después, Julio Verne cuenta el final de Nemo en otra novela: «La isla misteriosa».',
        extra: {
          blanks: [
            {
              before: 'La ',
              after: ' est très forte cette nuit.',
              options: ['tempête', 'perle', 'bibliothèque'],
              answer: 'tempête',
              es: 'La tormenta es muy fuerte esta noche.',
              pron: 'La tan-pét e tre fort set nuí'
            },
            {
              before: 'Le capitaine Nemo garde son ',
              after: '.',
              options: ['secret', 'canot', 'requin'],
              answer: 'secret',
              es: 'El capitán Nemo guarda su secreto.',
              pron: 'Le ca-pi-tén Ne-mó gard son se-cré'
            }
          ],
          builds: [
            {
              es: 'Los pulpos son enormes y muy fuertes.',
              target: 'Les poulpes sont énormes et très forts.',
              words: ['Les', 'poulpes', 'sont', 'énormes', 'et', 'très', 'forts.'],
              distractors: ['perle', 'salon'],
              pron: 'Le pulp son te-nórm e tre for'
            },
            {
              es: 'Ned Land ya no quiere estar en el submarino.',
              target: 'Ned Land ne veut plus être dans le sous-marin.',
              words: ['Ned', 'Land', 'ne', 'veut', 'plus', 'être', 'dans', 'le', 'sous-marin.'],
              distractors: ['perle', 'glace'],
              pron: 'Ned Land ne ve plu etr dan le su-ma-rán'
            }
          ],
          complexes: [
            {
              es: 'El profesor no sabe dónde está el Nautilus, pero no lo olvida.',
              target: "Le professeur ne sait pas où est le Nautilus, mais il ne l'oublie pas.",
              words: ['Le', 'professeur', 'ne', 'sait', 'pas', 'où', 'est', 'le', 'Nautilus,', 'mais', 'il', 'ne', "l'oublie", 'pas.'],
              distractors: ['requin', 'glace'],
              pron: 'Le pro-fe-sér ne se pa u e le No-ti-lús, me il ne lu-blí pa',
              tip: '«Il ne sait pas» (il ne se pa) = no sabe. Y «oublier» (u-blié) = olvidar.'
            },
            {
              es: 'Después de diez meses bajo el mar, los tres amigos están en tierra.',
              target: 'Après dix mois sous la mer, les trois amis sont sur la terre.',
              words: ['Après', 'dix', 'mois', 'sous', 'la', 'mer,', 'les', 'trois', 'amis', 'sont', 'sur', 'la', 'terre.'],
              distractors: ['perle', 'salon'],
              pron: 'A-pré di muá su la mer, le truá za-mí son sur la ter',
              tip: '«Sous» (su) = bajo, debajo. «Sur» (sur) = sobre, encima.'
            }
          ]
        }
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
