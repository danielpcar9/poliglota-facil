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
    // Lo que cubren las partes que van con el libro. Las marcadas con
    // «resumen: true» ya no siguen los capítulos: cuentan en corto lo demás.
    chapters: 'Capítulos 1 a 4',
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
                { t: 'Merci, Conseil. Nous partons dans trois heures !', pron: 'Mer-sí, Con-séy. Nu par-tón dan truá zer!', es: '¡Gracias, Conseil! ¡Salimos en tres horas!' }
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
                { t: 'Oui, je vois une lumière dans la mer !', pron: 'Uí, ye vuá un lu-miér dan la mer!', es: '¡Sí, veo una luz en el mar!' }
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
              pron: 'Ned e le pro-fe-sér son ta-mí'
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
          pron: 'Le monstr ne pa zan na-ni-mál, se tan ba-tó an na-sié',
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
                { t: "Ned ! Alors, c'est un bateau sous-marin !", pron: 'Ned! A-lór, se tan ba-tó su-ma-rán!', es: '¡Ned! ¡Entonces es un barco submarino!' }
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
              pron: 'Le ma-tán, ui tom a-rív e le fon tan-tré dan le su-ma-rán',
              tip: '«Huit» (uit) = ocho. Antes de «hommes» se dice todo junto: «ui tom».'
            }
          ]
        }
      },
      {
        id: 'verne-cabine',
        title: '3a. Encerrados en el camarote',
        icon: '🔑',
        desc: 'Capítulo 3, primera mitad (págs. 17 a 19): la puerta con llave, el jefe que no habla, la comida con la letra N y un sueño muy largo.',
        words: [
          { w: 'La clé', pron: 'La clé', es: 'La llave', emoji: '🔑', cw: 'CLÉ' },
          { w: 'Le verrou', pron: 'Le ve-rú', es: 'El cerrojo', emoji: '🔒', cw: 'VERROU' },
          { w: 'La colère', pron: 'La co-lér', es: 'El enojo', emoji: '😠', cw: 'COLÈRE' },
          { w: 'Une langue', pron: 'Un lang', es: 'Un idioma', emoji: '🗣️', cw: 'LANGUE' },
          { w: 'Le repas', pron: 'Le re-pá', es: 'La comida', emoji: '🍽️', cw: 'REPAS' },
          { w: 'Le poisson', pron: 'Le pua-són', es: 'El pescado, el pez', emoji: '🐟', cw: 'POISSON' },
          { w: "L'argent", pron: 'Lar-yán', es: 'La plata (y también el dinero)', emoji: '🥄', cw: 'ARGENT' },
          { w: 'Dormir', pron: 'Dor-mír', es: 'Dormir', emoji: '😴', cw: 'DORMIR' }
        ],
        reading: {
          title: 'Encerrados',
          fr: 'On conduit le professeur, Conseil et Ned dans une cabine et on ferme la porte à clé. Ned est en colère. Une demi-heure après, deux hommes entrent. Le grand homme est le chef. Il parle une langue étrange. Le professeur raconte leur histoire, mais le chef ne dit rien. Puis on leur sert un bon repas de poissons. Sur les couverts, il y a une lettre : N. Après le repas, les trois hommes dorment très, très longtemps.',
          es: 'Llevan al profesor, a Conseil y a Ned a un camarote y cierran la puerta con llave. Ned está enojado. Media hora después entran dos hombres. El hombre alto es el jefe. Habla un idioma extraño. El profesor cuenta su historia, pero el jefe no dice nada. Luego les sirven una buena comida de pescado. En los cubiertos hay una letra: N. Después de la comida, los tres hombres duermen muchísimo tiempo.',
          questions: [
            {
              q: '¿Cómo está Ned?',
              options: ['Contento', 'Enojado', 'Dormido'],
              answer: 'Enojado'
            },
            {
              q: '¿Qué idioma habla el jefe?',
              options: ['Francés', 'Inglés', 'Un idioma que el profesor no entiende'],
              answer: 'Un idioma que el profesor no entiende'
            },
            {
              q: '¿Qué les sirven de comer?',
              options: ['Pescado', 'Carne', 'Pan y queso'],
              answer: 'Pescado'
            },
            {
              q: '¿Qué letra tienen los cubiertos?',
              options: ['La A', 'La M', 'La N'],
              answer: 'La N'
            },
            {
              q: '¿Cuánto tiempo duermen?',
              options: ['Una hora', 'Mucho tiempo, casi un día', 'Casi nada'],
              answer: 'Mucho tiempo, casi un día'
            }
          ]
        },
        blank: {
          before: 'Ned est en ',
          after: '.',
          options: ['colère', 'langue', 'clé'],
          answer: 'colère',
          es: 'Ned está enojado.',
          pron: 'Ned e tan co-lér'
        },
        build: {
          es: 'La puerta está cerrada con llave.',
          target: 'La porte est fermée à clé.',
          words: ['La', 'porte', 'est', 'fermée', 'à', 'clé.'],
          distractors: ['perle', 'glace'],
          pron: 'La port e fer-mé a clé'
        },
        complex: {
          es: 'La comida está muy buena, con mucho pescado.',
          target: 'Le repas est très bon, avec beaucoup de poisson.',
          words: ['Le', 'repas', 'est', 'très', 'bon,', 'avec', 'beaucoup', 'de', 'poisson.'],
          distractors: ['requin', 'glace'],
          pron: 'Le re-pá e tre bon, a-vék bo-kú de pua-són',
          tip: '«Beaucoup de» (bo-kú de) = mucho. Le sirve en cualquier restaurante: «beaucoup de pain», «beaucoup de café».'
        },
        conversation: {
          title: 'En el camarote, con Ned y Conseil',
          turns: [
            {
              other: 'Ils ferment la porte à clé ! Je suis en colère !',
              otherEs: '¡Cierran la puerta con llave! ¡Estoy enojado!',
              otherPron: 'Il ferm la port a clé! Ye swi zan co-lér!',
              options: [
                { t: 'Calmez-vous, Ned. Nous attendons.', es: 'Cálmese, Ned. Vamos a esperar.' },
                { t: "Deux billets, s'il vous plaît.", es: 'Dos boletos, por favor.' },
                { t: "Il fait beau aujourd'hui.", es: 'Hoy hace buen tiempo.' }
              ],
              answer: 'Calmez-vous, Ned. Nous attendons.'
            },
            {
              other: 'Monsieur, cet homme parle une langue étrange.',
              otherEs: 'Señor, este hombre habla un idioma extraño.',
              otherPron: 'Me-sié, set om parl un lang e-tránsh.',
              options: [
                { t: 'Le magasin ferme à sept heures.', es: 'La tienda cierra a las siete.' },
                { t: 'Oui, je ne comprends pas. Je lui parle en français.', es: 'Sí, no entiendo. Le hablo en francés.' },
                { t: 'Je voudrais une chambre.', es: 'Quisiera un cuarto.' }
              ],
              answer: 'Oui, je ne comprends pas. Je lui parle en français.'
            },
            {
              other: "J'ai faim ! Ah, voilà le repas !",
              otherEs: '¡Tengo hambre! ¡Ah, ahí viene la comida!',
              otherPron: 'Ye fán! A, vua-lá le re-pá!',
              options: [
                { t: 'Le train part à midi.', es: 'El tren sale a mediodía.' },
                { t: 'Où sont les toilettes ?', es: '¿Dónde está el baño?' },
                { t: 'Très bien ! Du poisson, et des couverts en argent !', pron: 'Tre bián! Du pua-són, e de cu-vér an nar-yán!', es: '¡Muy bien! Pescado, ¡y cubiertos de plata!' }
              ],
              answer: 'Très bien ! Du poisson, et des couverts en argent !'
            }
          ]
        },
        note: "Las notas al pie de esta parte explican «un verrou» (an ve-rú), el cerrojo que bloquea la puerta, y «un coquin» (an co-kán), un bribón, una mala persona: así llama Ned a esos hombres. Ojo con «l'argent» (lar-yán): es la plata, el metal, y también el dinero. Y en los cubiertos está el lema del submarino, en latín: «Mobilis in mobile», móvil en el elemento móvil, es decir, en el agua.",
        extra: {
          blanks: [
            {
              before: 'Deux hommes entrent dans la ',
              after: '.',
              options: ['cabine', 'langue', 'colère'],
              answer: 'cabine',
              es: 'Dos hombres entran en el camarote.',
              pron: 'De zom ántr dan la ca-bín'
            },
            {
              before: 'Après le repas, ils ',
              after: ' longtemps.',
              options: ['dorment', 'mangent', 'nagent'],
              answer: 'dorment',
              es: 'Después de la comida, duermen mucho tiempo.',
              pron: 'A-pré le re-pá, il dorm lon-tán'
            }
          ],
          builds: [
            {
              es: 'Ned tiene mucha hambre.',
              target: 'Ned a très faim.',
              words: ['Ned', 'a', 'très', 'faim.'],
              distractors: ['perle', 'glace'],
              pron: 'Ned a tre fán'
            },
            {
              es: 'El jefe no dice nada.',
              target: 'Le chef ne dit rien.',
              words: ['Le', 'chef', 'ne', 'dit', 'rien.'],
              distractors: ['requin', 'perle'],
              pron: 'Le shef ne di rián'
            }
          ],
          complexes: [
            {
              es: 'Los tres hombres duermen casi veinticuatro horas.',
              target: 'Les trois hommes dorment presque vingt-quatre heures.',
              words: ['Les', 'trois', 'hommes', 'dorment', 'presque', 'vingt-quatre', 'heures.'],
              distractors: ['glace', 'perle'],
              pron: 'Le trua zom dorm presk van-ka-trér',
              tip: '«Presque» (presk) = casi. «Vingt-quatre heures» (van-katr ér) = veinticuatro horas, un día entero.'
            },
            {
              es: 'El profesor cuenta su historia, pero el jefe no contesta.',
              target: 'Le professeur raconte leur histoire, mais le chef ne répond pas.',
              words: ['Le', 'professeur', 'raconte', 'leur', 'histoire,', 'mais', 'le', 'chef', 'ne', 'répond', 'pas.'],
              distractors: ['requin', 'glace'],
              pron: 'Le pro-fe-sér ra-cónt ler is-tuár, me le shef ne re-pón pa',
              tip: '«Raconter» (ra-con-té) = contar, narrar. «Je raconte une histoire» = cuento una historia.'
            }
          ]
        }
      },
      {
        id: 'verne-nautilus',
        title: '3b. El capitán Nemo',
        icon: '⚓',
        desc: 'Capítulo 3, segunda mitad (págs. 19 a 24): el jefe habla francés, ahora son sus prisioneros, la comida del mar, la biblioteca y el museo.',
        words: [
          { w: 'Le capitaine', pron: 'Le ca-pi-tén', es: 'El capitán', emoji: '👨‍✈️', cw: 'CAPITAINE' },
          { w: 'Un prisonnier', pron: 'An pri-zo-nié', es: 'Un prisionero', emoji: '⛓️', cw: 'PRISONNIER' },
          { w: 'La liberté', pron: 'La li-ber-té', es: 'La libertad', emoji: '🕊️', cw: 'LIBERTÉ' },
          { w: 'La bibliothèque', pron: 'La bi-blio-ték', es: 'La biblioteca', emoji: '📚', cw: 'BIBLIOTHÈQUE' },
          { w: 'Un livre', pron: 'An livr', es: 'Un libro', emoji: '📖', cw: 'LIVRE' },
          { w: 'Un orgue', pron: 'An norg', es: 'Un órgano (el instrumento)', emoji: '🎹', cw: 'ORGUE' },
          { w: 'Un coquillage', pron: 'An co-ki-yásh', es: 'Una concha de mar', emoji: '🐚', cw: 'COQUILLAGE' },
          { w: 'Le musée', pron: 'Le mu-zé', es: 'El museo', emoji: '🏛️', cw: 'MUSÉE' }
        ],
        reading: {
          title: 'El capitán Nemo',
          fr: 'Le chef revient. Maintenant, il parle français ! Il parle aussi anglais, allemand et latin. Il dit : « Vous êtes libres sur mon bateau, mais vous ne pouvez plus partir. » Les trois hommes sont donc prisonniers. Le chef connaît le livre du professeur. Il dit : « Je suis le capitaine Nemo. » Ils mangent ensemble, et tout vient de la mer. Puis Nemo montre son bateau, le Nautilus : une bibliothèque de douze mille livres, un orgue et un musée de coquillages.',
          es: 'El jefe regresa. ¡Ahora habla francés! También habla inglés, alemán y latín. Dice: «Ustedes son libres en mi barco, pero ya no pueden irse». Así que los tres hombres son prisioneros. El jefe conoce el libro del profesor. Dice: «Soy el capitán Nemo». Comen juntos, y todo viene del mar. Luego Nemo enseña su barco, el Nautilus: una biblioteca de doce mil libros, un órgano y un museo de conchas.',
          questions: [
            {
              q: '¿Qué idiomas habla el capitán?',
              options: ['Solo francés', 'Francés, inglés, alemán y latín', 'Solo un idioma raro'],
              answer: 'Francés, inglés, alemán y latín'
            },
            {
              q: '¿Pueden irse del submarino?',
              options: ['Sí, cuando quieran', 'Sí, en una semana', 'No, ya nunca'],
              answer: 'No, ya nunca'
            },
            {
              q: '¿De dónde viene toda la comida?',
              options: ['Del mar', 'De una isla', 'De Francia'],
              answer: 'Del mar'
            },
            {
              q: '¿Cuántos libros tiene la biblioteca?',
              options: ['Seiscientos', 'Doce mil', 'Mil'],
              answer: 'Doce mil'
            },
            {
              q: '¿Qué guarda Nemo en su museo?',
              options: ['Cuadros de reyes', 'Monedas de oro', 'Conchas y cosas del mar'],
              answer: 'Conchas y cosas del mar'
            }
          ]
        },
        blank: {
          before: 'Le Nautilus a une grande ',
          after: '.',
          options: ['bibliothèque', 'liberté', 'prisonnier'],
          answer: 'bibliothèque',
          es: 'El Nautilus tiene una gran biblioteca.',
          pron: 'Le No-ti-lús a un grand bi-blio-ték'
        },
        build: {
          es: 'Soy el capitán Nemo.',
          target: 'Je suis le capitaine Nemo.',
          words: ['Je', 'suis', 'le', 'capitaine', 'Nemo.'],
          distractors: ['perle', 'glace'],
          pron: 'Ye suí le ca-pi-tén Ne-mó'
        },
        complex: {
          es: 'Somos libres en el barco, pero no podemos irnos.',
          target: 'Nous sommes libres sur le bateau, mais nous ne pouvons pas partir.',
          words: ['Nous', 'sommes', 'libres', 'sur', 'le', 'bateau,', 'mais', 'nous', 'ne', 'pouvons', 'pas', 'partir.'],
          distractors: ['requin', 'glace'],
          pron: 'Nu som libr sur le ba-tó, me nu ne pu-vón pa par-tír',
          tip: '«Nous ne pouvons pas» (nu ne pu-vón pa) = no podemos. El «ne… pas» rodea al verbo, como un sándwich.'
        },
        conversation: {
          title: 'A la mesa, con el capitán Nemo',
          turns: [
            {
              other: 'Bonjour, monsieur Aronnax. Je parle français.',
              otherEs: 'Buenos días, señor Aronnax. Hablo francés.',
              otherPron: 'Bon-yúr, me-sié A-ro-náx. Ye parl fran-sé.',
              options: [
                { t: "Un kilo de pommes, s'il vous plaît.", es: 'Un kilo de manzanas, por favor.' },
                { t: 'Vous parlez français ! Mais qui êtes-vous ?', es: '¡Habla francés! Pero ¿quién es usted?' },
                { t: 'Il est trois heures.', es: 'Son las tres.' }
              ],
              answer: 'Vous parlez français ! Mais qui êtes-vous ?'
            },
            {
              other: 'Asseyez-vous et mangez. Tout vient de la mer.',
              otherEs: 'Siéntese y coma. Todo viene del mar.',
              otherPron: 'A-se-ié vu e man-yé. Tu vián de la mer.',
              options: [
                { t: "Merci, capitaine. C'est délicieux !", es: 'Gracias, capitán. ¡Está delicioso!' },
                { t: 'Le bus est en retard.', es: 'El camión viene tarde.' },
                { t: 'Où est la banque ?', es: '¿Dónde está el banco?' }
              ],
              answer: "Merci, capitaine. C'est délicieux !"
            },
            {
              other: 'Voici ma bibliothèque. Il y a douze mille livres.',
              otherEs: 'Aquí está mi biblioteca. Hay doce mil libros.',
              otherPron: 'Vua-sí ma bi-blio-ték. Il ia dus mil livr.',
              options: [
                { t: "J'ai mal à la tête.", es: 'Me duele la cabeza.' },
                { t: 'Je voudrais un café.', es: 'Quisiera un café.' },
                { t: "C'est merveilleux ! Je peux lire vos livres ?", pron: 'Se mer-ve-yé! Ye pe lir vo livr?', es: '¡Es maravilloso! ¿Puedo leer sus libros?' }
              ],
              answer: "C'est merveilleux ! Je peux lire vos livres ?"
            }
          ]
        },
        note: 'Su libro marca con asterisco (*) «capitaine» y «coquillage»: una concha de mar. Las notas al pie explican «un orgue» (an org), el órgano, un instrumento grande como un piano con tubos, y «fournir aux besoins» (fur-nír o be-suán): darle a alguien todo lo que necesita, como el mar hace con Nemo. Fíjese también: el profesor lo llama «commandant» y «capitaine». Las dos palabras sirven.',
        extra: {
          blanks: [
            {
              before: 'Le capitaine a un petit ',
              after: ' de coquillages.',
              options: ['musée', 'orgue', 'livre'],
              answer: 'musée',
              es: 'El capitán tiene un pequeño museo de conchas.',
              pron: 'Le ca-pi-tén a an pe-tí mu-sé de co-ki-yásh'
            },
            {
              before: 'Les trois hommes sont ',
              after: ' sur le Nautilus.',
              options: ['prisonniers', 'coquillages', 'livres'],
              answer: 'prisonniers',
              es: 'Los tres hombres son prisioneros en el Nautilus.',
              pron: 'Le trua zom son pri-zo-nié sur le No-ti-lús'
            }
          ],
          builds: [
            {
              es: 'La biblioteca está llena de libros.',
              target: 'La bibliothèque est pleine de livres.',
              words: ['La', 'bibliothèque', 'est', 'pleine', 'de', 'livres.'],
              distractors: ['perle', 'requin'],
              pron: 'La bi-blio-ték e plen de livr'
            },
            {
              es: 'El mar es todo para él.',
              target: 'La mer est tout pour lui.',
              words: ['La', 'mer', 'est', 'tout', 'pour', 'lui.'],
              distractors: ['glace', 'perle'],
              pron: 'La mer e tu pur luí'
            }
          ],
          complexes: [
            {
              es: 'El capitán Nemo habla francés, inglés, alemán y latín.',
              target: 'Le capitaine Nemo parle français, anglais, allemand et latin.',
              words: ['Le', 'capitaine', 'Nemo', 'parle', 'français,', 'anglais,', 'allemand', 'et', 'latin.'],
              distractors: ['requin', 'glace'],
              pron: 'Le ca-pi-tén Ne-mó parl fran-sé, an-glé, al-mán e la-tán',
              tip: 'En francés, los idiomas van con minúscula: «français», «anglais», «italien».'
            },
            {
              es: 'El camarote del profesor está al lado del camarote del capitán.',
              target: 'La cabine du professeur est à côté de la cabine du capitaine.',
              words: ['La', 'cabine', 'du', 'professeur', 'est', 'à', 'côté', 'de', 'la', 'cabine', 'du', 'capitaine.'],
              distractors: ['perle', 'requin'],
              pron: 'La ca-bín du pro-fe-sér e ta co-té de la ca-bín du ca-pi-tén',
              tip: "«À côté de» (a co-té de) = al lado de. En un viaje le sirve: «La pharmacie est à côté de l'hôtel»."
            }
          ]
        }
      },
      {
        id: 'verne-chasse',
        title: '4a. Una invitación de caza',
        icon: '🤿',
        desc: 'Capítulo 4, primera mitad (págs. 25 a 30): la carta de Nemo, una cacería en el mar, las escafandras y el paseo por la arena.',
        words: [
          { w: 'Une invitation', pron: 'Un an-vi-ta-sión', es: 'Una invitación', emoji: '💌', cw: 'INVITATION' },
          { w: 'La chasse', pron: 'La shas', es: 'La caza, la cacería', emoji: '🏹', cw: 'CHASSE' },
          { w: 'La viande', pron: 'La viánd', es: 'La carne', emoji: '🥩', cw: 'VIANDE' },
          { w: 'Un fusil', pron: 'An fu-sí', es: 'Un fusil', emoji: '🎯', cw: 'FUSIL' },
          { w: "L'air", pron: 'Ler', es: 'El aire', emoji: '💨', cw: 'AIR' },
          { w: 'Le scaphandre', pron: 'Le sca-fándr', es: 'La escafandra', emoji: '🤿', cw: 'SCAPHANDRE' },
          { w: 'Le sable', pron: 'Le sabl', es: 'La arena', emoji: '🏖️', cw: 'SABLE' },
          { w: 'Les algues', pron: 'Le zalg', es: 'Las algas', emoji: '🌿', cw: 'ALGUES' }
        ],
        reading: {
          title: 'Una invitación',
          fr: "Un jour, le professeur trouve une lettre dans sa cabine. Le capitaine Nemo l'invite à une chasse. Ned est content : il veut manger de la viande, pas du poisson ! Mais la chasse est dans la mer, à pied. Le capitaine explique : avec une provision d'air, on peut marcher sous l'eau pendant neuf ou dix heures. Les hommes mettent un scaphandre et prennent un fusil. Puis ils marchent sur le sable, au fond de la mer, au milieu des poissons et des algues.",
          es: 'Un día, el profesor encuentra una carta en su camarote. El capitán Nemo lo invita a una cacería. Ned está contento: ¡quiere comer carne, no pescado! Pero la cacería es en el mar, a pie. El capitán explica: con una reserva de aire, se puede caminar bajo el agua nueve o diez horas. Los hombres se ponen una escafandra y toman un fusil. Luego caminan sobre la arena, en el fondo del mar, entre peces y algas.',
          questions: [
            {
              q: '¿Qué encuentra el profesor en su camarote?',
              options: ['Una carta', 'Un regalo', 'Un mapa'],
              answer: 'Una carta'
            },
            {
              q: '¿Por qué está contento Ned?',
              options: ['Quiere irse a su casa', 'Quiere comer carne y no pescado', 'Quiere dormir'],
              answer: 'Quiere comer carne y no pescado'
            },
            {
              q: '¿Dónde es la cacería?',
              options: ['En una isla', 'En un bosque de tierra firme', 'En el fondo del mar'],
              answer: 'En el fondo del mar'
            },
            {
              q: '¿Cuántas horas pueden caminar bajo el agua?',
              options: ['Una hora', 'Nueve o diez horas', 'Dos días'],
              answer: 'Nueve o diez horas'
            },
            {
              q: '¿Sobre qué caminan?',
              options: ['Sobre arena', 'Sobre hielo', 'Sobre piedras'],
              answer: 'Sobre arena'
            }
          ]
        },
        blank: {
          before: 'Ned veut manger de la ',
          after: '.',
          options: ['viande', 'chasse', 'sable'],
          answer: 'viande',
          es: 'Ned quiere comer carne.',
          pron: 'Ned ve man-yé de la viánd'
        },
        build: {
          es: 'El capitán invita al profesor.',
          target: 'Le capitaine invite le professeur.',
          words: ['Le', 'capitaine', 'invite', 'le', 'professeur.'],
          distractors: ['perle', 'glace'],
          pron: 'Le ca-pi-tén an-vít le pro-fe-sér'
        },
        complex: {
          es: 'Con el aire de la escafandra se puede caminar bajo el agua.',
          target: "Avec l'air du scaphandre, on peut marcher sous l'eau.",
          words: ['Avec', "l'air", 'du', 'scaphandre,', 'on', 'peut', 'marcher', 'sous', "l'eau."],
          distractors: ['perle', 'glace'],
          pron: 'A-véc ler du sca-fándr, on pe mar-shé su lo',
          tip: '«On peut» (on pe) = se puede. Le sirve mucho de viaje: «On peut payer par carte ?» (on pe pe-ié par cart) = ¿se puede pagar con tarjeta?'
        },
        conversation: {
          title: 'La carta de Nemo, con Ned',
          turns: [
            {
              other: "Une lettre ? Qu'est-ce qu'elle dit, monsieur ?",
              otherEs: '¿Una carta? ¿Qué dice, señor?',
              otherPron: 'Un letr? Kes kel di, me-sié?',
              options: [
                { t: 'Le capitaine nous invite à une chasse.', es: 'El capitán nos invita a una cacería.' },
                { t: 'La boulangerie est fermée.', es: 'La panadería está cerrada.' },
                { t: 'Il est midi.', es: 'Es mediodía.' }
              ],
              answer: 'Le capitaine nous invite à une chasse.'
            },
            {
              other: 'Super ! Je veux manger de la viande.',
              otherEs: '¡Qué bien! Quiero comer carne.',
              otherPron: 'Su-pér! Ye ve man-yé de la viánd.',
              options: [
                { t: 'Un aller simple pour Lyon.', es: 'Un boleto sencillo a Lyon.' },
                { t: 'Mais Ned, la chasse est dans la mer !', es: '¡Pero Ned, la cacería es en el mar!' },
                { t: "J'ai froid aux pieds.", es: 'Tengo frío en los pies.' }
              ],
              answer: 'Mais Ned, la chasse est dans la mer !'
            },
            {
              other: 'Dans la mer ? Avec ce scaphandre ? Il est très lourd !',
              otherEs: '¿En el mar? ¿Con esta escafandra? ¡Pesa mucho!',
              otherPron: 'Dan la mer? A-véc se sca-fándr? Il e tre lur!',
              options: [
                { t: "Je voudrais de l'eau.", es: 'Quisiera agua.' },
                { t: "C'est à droite.", es: 'Es a la derecha.' },
                { t: "Dans l'eau, il ne pèse plus rien.", pron: 'Dan lo, il ne pez plu rián.', es: 'En el agua ya no pesa nada.' }
              ],
              answer: "Dans l'eau, il ne pèse plus rien."
            }
          ]
        },
        note: 'La nota al pie explica «le scaphandre» (le sca-fándr): un casco y un traje para respirar bajo el agua. El fusil del capitán es un «fusil à vent» (fu-sí a ván), de aire y no de pólvora. Y fíjese en las fechas de la carta: «le 16 novembre», «le 17 novembre». En francés se dice el número normal, igual que en español; solo el día primero es distinto: «le premier» (le pre-mié).',
        extra: {
          blanks: [
            {
              before: 'Ils marchent sur le ',
              after: ' au fond de la mer.',
              options: ['sable', 'fusil', 'air'],
              answer: 'sable',
              es: 'Caminan sobre la arena en el fondo del mar.',
              pron: 'Il marsh sur le sabl o fon de la mer'
            },
            {
              before: 'Chaque homme prend un ',
              after: '.',
              options: ['fusil', 'sable', 'repas'],
              answer: 'fusil',
              es: 'Cada hombre toma un fusil.',
              pron: 'Shak om pran an fu-sí'
            }
          ],
          builds: [
            {
              es: 'Ned ya no quiere pescado.',
              target: 'Ned ne veut plus de poisson.',
              words: ['Ned', 'ne', 'veut', 'plus', 'de', 'poisson.'],
              distractors: ['perle', 'glace'],
              pron: 'Ned ne ve plu de pua-són'
            },
            {
              es: 'Caminamos en el fondo del mar.',
              target: 'Nous marchons au fond de la mer.',
              words: ['Nous', 'marchons', 'au', 'fond', 'de', 'la', 'mer.'],
              distractors: ['perle', 'glace'],
              pron: 'Nu mar-shón o fon de la mer'
            }
          ],
          complexes: [
            {
              es: 'En la mañana, el capitán y el profesor desayunan juntos.',
              target: 'Le matin, le capitaine et le professeur prennent le petit déjeuner ensemble.',
              words: ['Le', 'matin,', 'le', 'capitaine', 'et', 'le', 'professeur', 'prennent', 'le', 'petit', 'déjeuner', 'ensemble.'],
              distractors: ['perle', 'glace'],
              pron: 'Le ma-tán, le ca-pi-tén e le pro-fe-sér pren le pe-tí de-ye-né an-sámbl',
              tip: '«Le petit déjeuner» (le pe-tí de-ye-né) = el desayuno. En el hotel le sirve preguntar: «Le petit déjeuner est à quelle heure ?» = ¿a qué hora es el desayuno?'
            },
            {
              es: 'Bajo el agua, la escafandra ya no pesa nada.',
              target: "Sous l'eau, le scaphandre ne pèse plus rien.",
              words: ['Sous', "l'eau,", 'le', 'scaphandre', 'ne', 'pèse', 'plus', 'rien.'],
              distractors: ['perle', 'requin'],
              pron: 'Su lo, le sca-fándr ne pes plu rián',
              tip: '«Ne… plus» (ne… plu) = ya no. «Il ne pleut plus» (il ne ple plu) = ya no llueve.'
            }
          ]
        }
      },
      {
        id: 'verne-foret',
        title: '4b. El bosque, la araña y los tiburones',
        icon: '🌿',
        desc: 'Capítulo 4, segunda mitad (págs. 30 a 32): el bosque de plantas marinas, la siesta, la araña de mar, la nutria y dos tiburones.',
        words: [
          { w: 'La forêt', pron: 'La fo-ré', es: 'El bosque', emoji: '🌳', cw: 'FORÊT' },
          { w: 'Une plante', pron: 'Un plant', es: 'Una planta', emoji: '🪴', cw: 'PLANTE' },
          { w: 'Se reposer', pron: 'Se re-po-sé', es: 'Descansar', emoji: '😌', cw: 'REPOSER' },
          { w: 'Une araignée de mer', pron: 'Un a-re-ñé de mer', es: 'Una araña de mar (cangrejo de patas largas)', emoji: '🕷️', cw: 'ARAIGNÉE' },
          { w: 'Une loutre de mer', pron: 'Un lutr de mer', es: 'Una nutria de mar', emoji: '🦦', cw: 'LOUTRE' },
          { w: 'Un requin', pron: 'An re-kán', es: 'Un tiburón', emoji: '🦈', cw: 'REQUIN' },
          { w: 'Se coucher', pron: 'Se cu-shé', es: 'Acostarse', emoji: '🛌', cw: 'COUCHER' },
          { w: 'Le dîner', pron: 'Le di-né', es: 'La cena', emoji: '🍲', cw: 'DÎNER' }
        ],
        reading: {
          title: 'El bosque bajo el mar',
          fr: "Les hommes arrivent dans une forêt de plantes marines. À une heure, le capitaine dit : on se repose. Ils se couchent sur le sable et le professeur dort un peu. Quand il ouvre les yeux, il voit une énorme araignée de mer ! Un marin la tue avec son fusil. Sur le chemin du retour, le capitaine chasse une belle loutre de mer. Tout à coup, deux requins passent au-dessus d'eux. Les hommes se couchent par terre. Heureusement, les requins voient mal : ils passent sans les voir. Le soir, au Nautilus, ils dînent et ils vont dormir.",
          es: 'Los hombres llegan a un bosque de plantas marinas. A la una, el capitán dice: vamos a descansar. Se acuestan sobre la arena y el profesor duerme un poco. Cuando abre los ojos, ¡ve una enorme araña de mar! Un marinero la mata con su fusil. En el camino de regreso, el capitán caza una bonita nutria de mar. De repente, dos tiburones pasan por encima de ellos. Los hombres se acuestan en el suelo. Por suerte, los tiburones ven mal: pasan sin verlos. En la noche, en el Nautilus, cenan y se van a dormir.',
          questions: [
            {
              q: '¿Qué hacen a la una?',
              options: ['Comen', 'Descansan sobre la arena', 'Regresan al barco'],
              answer: 'Descansan sobre la arena'
            },
            {
              q: '¿Qué ve el profesor al abrir los ojos?',
              options: ['Una enorme araña de mar', 'Un tiburón', 'Un pulpo'],
              answer: 'Una enorme araña de mar'
            },
            {
              q: '¿Qué caza el capitán de regreso?',
              options: ['Un pez espada', 'Una tortuga', 'Una nutria de mar'],
              answer: 'Una nutria de mar'
            },
            {
              q: '¿Qué hacen cuando pasan los tiburones?',
              options: ['Corren', 'Se acuestan en el suelo', 'Les disparan'],
              answer: 'Se acuestan en el suelo'
            },
            {
              q: '¿Por qué los tiburones no los ven?',
              options: ['Porque ven mal', 'Porque es de noche', 'Porque están dormidos'],
              answer: 'Porque ven mal'
            }
          ]
        },
        blank: {
          before: 'Une énorme ',
          after: ' de mer regarde le professeur.',
          options: ['araignée', 'plante', 'forêt'],
          answer: 'araignée',
          es: 'Una enorme araña de mar mira al profesor.',
          pron: 'Un e-nórm a-re-ñé de mer re-gárd le pro-fe-sér'
        },
        build: {
          es: 'Hay dos tiburones.',
          target: 'Il y a deux requins.',
          words: ['Il', 'y', 'a', 'deux', 'requins.'],
          distractors: ['perle', 'glace'],
          pron: 'Il ia de re-kán'
        },
        complex: {
          es: 'Por suerte, los tiburones ven mal y pasan sin vernos.',
          target: 'Heureusement, les requins voient mal et ils passent sans nous voir.',
          words: ['Heureusement,', 'les', 'requins', 'voient', 'mal', 'et', 'ils', 'passent', 'sans', 'nous', 'voir.'],
          distractors: ['perle', 'glace'],
          pron: 'E-re-ze-mán, le re-kán vuá mal e il pas san nu vuar',
          tip: '«Heureusement» (e-re-se-mán) = por suerte, menos mal. Se usa muchísimo: «Heureusement, il fait beau !» = ¡menos mal que hace buen tiempo!'
        },
        conversation: {
          title: 'En el bosque, con Conseil',
          turns: [
            {
              other: 'Monsieur, regardez cette forêt ! Quelles belles plantes !',
              otherEs: 'Señor, ¡mire este bosque! ¡Qué plantas tan bonitas!',
              otherPron: 'Me-sié, re-gar-dé set fo-ré! Kel bel plant!',
              options: [
                { t: "Oui, Conseil, c'est magnifique !", es: '¡Sí, Conseil, es magnífico!' },
                { t: "La gare est loin d'ici.", es: 'La estación está lejos de aquí.' },
                { t: 'Je prends le menu du jour.', es: 'Quiero el menú del día.' }
              ],
              answer: "Oui, Conseil, c'est magnifique !"
            },
            {
              other: 'Attention ! Une araignée de mer, derrière vous !',
              otherEs: '¡Cuidado! ¡Una araña de mar detrás de usted!',
              otherPron: 'A-tan-sión! Un a-re-ñé de mer, de-riér vu!',
              options: [
                { t: 'Bonne journée !', es: '¡Que tenga buen día!' },
                { t: 'Au secours ! Elle est énorme !', es: '¡Auxilio! ¡Es enorme!' },
                { t: "C'est trop cher.", es: 'Es demasiado caro.' }
              ],
              answer: 'Au secours ! Elle est énorme !'
            },
            {
              other: "Des requins ! Qu'est-ce qu'on fait ?",
              otherEs: '¡Tiburones! ¿Qué hacemos?',
              otherPron: 'De re-kán! Kes kon fe?',
              options: [
                { t: 'On va au cinéma.', es: 'Vamos al cine.' },
                { t: 'Il est neuf heures.', es: 'Son las nueve.' },
                { t: 'Couchez-vous par terre, vite !', pron: 'Cu-shé-vu par ter, vit!', es: '¡Acuéstese en el suelo, rápido!' }
              ],
              answer: 'Couchez-vous par terre, vite !'
            }
          ]
        },
        note: 'Su libro marca con asterisco (*) «araignée de mer», «loutre de mer» y «requin». La araña de mar es un cangrejo de patas muy largas; la nutria de mar, un animal de pelo suave que vive en el agua. Los «tintoréas» del libro son una clase de tiburón. Y las notas al pie explican «la crosse» (la cros), la parte del fusil que se apoya en el hombro; «une masse» (un mas), una cosa enorme sin forma clara, y «vorace» (vo-rás): que come muchísimo.',
        extra: {
          blanks: [
            {
              before: 'À une heure, les hommes se ',
              after: ' sur le sable.',
              options: ['reposent', 'dînent', 'nagent'],
              answer: 'reposent',
              es: 'A la una, los hombres descansan sobre la arena.',
              pron: 'A un ér, le zom se re-pós sur le sabl'
            },
            {
              before: 'Le capitaine chasse une ',
              after: ' de mer.',
              options: ['loutre', 'forêt', 'plante'],
              answer: 'loutre',
              es: 'El capitán caza una nutria de mar.',
              pron: 'Le ca-pi-tén shas un lutr de mer'
            }
          ],
          builds: [
            {
              es: 'Me acuesto en el suelo.',
              target: 'Je me couche par terre.',
              words: ['Je', 'me', 'couche', 'par', 'terre.'],
              distractors: ['perle', 'glace'],
              pron: 'Ye me cush par ter'
            },
            {
              es: 'El profesor duerme un poco.',
              target: 'Le professeur dort un peu.',
              words: ['Le', 'professeur', 'dort', 'un', 'peu.'],
              distractors: ['perle', 'glace'],
              pron: 'Le pro-fe-sér dor an pe'
            }
          ],
          complexes: [
            {
              es: 'En la noche cenan bien y se van a dormir muy cansados.',
              target: 'Le soir, ils dînent bien et ils vont dormir très fatigués.',
              words: ['Le', 'soir,', 'ils', 'dînent', 'bien', 'et', 'ils', 'vont', 'dormir', 'très', 'fatigués.'],
              distractors: ['perle', 'glace'],
              pron: 'Le suár, il din bián e il von dor-mír tre fa-ti-gué',
              tip: '«Le soir» (le suár) = en la noche. Al llegar a un lugar de noche se saluda con «Bonsoir» (bon-suár) = buenas noches.'
            },
            {
              es: 'En el bosque, las plantas son grandes como árboles.',
              target: 'Dans la forêt, les plantes sont grandes comme des arbres.',
              words: ['Dans', 'la', 'forêt,', 'les', 'plantes', 'sont', 'grandes', 'comme', 'des', 'arbres.'],
              distractors: ['perle', 'glace'],
              pron: 'Dan la fo-ré, le plant son grand com de zarbr',
              tip: '«Comme» (com) = como, para comparar: «grand comme une maison» = grande como una casa.'
            }
          ]
        }
      },
      {
        id: 'verne-perles',
        resumen: true,
        title: 'Perlas y tiburones',
        icon: '🦪',
        desc: 'Un pescador de perlas, un tiburón y un capitán valiente.',
        words: [
          { w: 'La perle', pron: 'La perl', es: 'La perla', emoji: '💎', cw: 'PERLE' },
          { w: "L'huître", pron: 'Luítr', es: 'La ostra', emoji: '🦪', cw: 'HUÎTRE' },
          { w: 'Le pêcheur', pron: 'Le pe-shér', es: 'El pescador', emoji: '🎣', cw: 'PÊCHEUR' },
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
                { t: 'Parce que le pêcheur est pauvre. Nemo a un bon cœur.', pron: 'Pars ke le pe-shér e povr. Ne-mó a an bon ker.', es: 'Porque el pescador es pobre. Nemo tiene buen corazón.' }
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
        resumen: true,
        title: 'Atrapados en el hielo',
        icon: '🧊',
        desc: 'El Polo Sur, el hielo y el aire que se acaba.',
        words: [
          { w: 'Le pôle Sud', pron: 'Le pol sud', es: 'El Polo Sur', emoji: '🧭', cw: 'PÔLE' },
          { w: 'La glace', pron: 'La glas', es: 'El hielo', emoji: '🧊', cw: 'GLACE' },
          { w: 'Le froid', pron: 'Le fruá', es: 'El frío', emoji: '🥶', cw: 'FROID' },
          { w: 'Le drapeau', pron: 'Le dra-pó', es: 'La bandera', emoji: '🏴', cw: 'DRAPEAU' },
          { w: 'Le soleil', pron: 'Le so-léi', es: 'El sol', emoji: '☀️', cw: 'SOLEIL' },
          { w: 'Creuser', pron: 'Cre-zé', es: 'Excavar', emoji: '⛏️', cw: 'CREUSER' },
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
                { t: "Enfin de l'air ! Je respire !", pron: 'An-fán de ler! Ye res-pír!', es: '¡Por fin aire! ¡Respiro!' }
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
              pron: 'Le zom crez la glas yur e nuí'
            }
          ],
          complexes: [
            {
              es: 'El capitán usa agua caliente para detener el hielo.',
              target: "Le capitaine utilise de l'eau chaude pour arrêter la glace.",
              words: ['Le', 'capitaine', 'utilise', 'de', "l'eau", 'chaude', 'pour', 'arrêter', 'la', 'glace.'],
              distractors: ['perle', 'requin'],
              pron: 'Le ca-pi-tén u-ti-líz de lo shod pur a-re-té la glas',
              tip: '«Pour» (pur) + verbo = para. Pour arrêter = para detener.'
            },
            {
              es: 'Conseil le da su aire al profesor porque es un buen amigo.',
              target: "Conseil donne son air au professeur parce que c'est un bon ami.",
              words: ['Conseil', 'donne', 'son', 'air', 'au', 'professeur', 'parce', 'que', "c'est", 'un', 'bon', 'ami.'],
              distractors: ['requin', 'salon'],
              pron: 'Con-séi don son ner o pro-fe-sér pars ke se tan bo-na-mí',
              tip: '«Un bon ami» (an bon a-mí) = un buen amigo. La n de «bon» se une con «ami».'
            }
          ]
        }
      },
      {
        id: 'verne-fin',
        resumen: true,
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
                { t: 'Quelle aventure ! Mais je pense au capitaine Nemo.', pron: 'Kel a-van-túr! Me ye pans o ca-pi-tén Ne-mó.', es: '¡Qué aventura! Pero pienso en el capitán Nemo.' }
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
