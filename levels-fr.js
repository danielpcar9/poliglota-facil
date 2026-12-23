/* Francés, niveles A2 y B1. Los temas de data-fr.js son el nivel A1.
   Cada tema lleva lo mismo que los de A1 y además:
     level    'A2' o 'B1'
     grammar  la regla del tema en español sencillo, con ejemplos para oír
     reading  una lectura corta con preguntas
     extra    más oraciones para la sección «Crear oraciones»
   Pronunciación con letras del español: «z» es una s suave (zumbido) y
   la liga entre palabras se escribe pegando la consonante a la siguiente. */
(function (g) {
  var fr = g.POLIGLOTA_DATA && g.POLIGLOTA_DATA.fr;
  if (!fr) return;
  fr.themes = fr.themes.concat([
    {
      id: 'a2-finde', level: 'A2', title: 'Mi fin de semana', icon: '🗓️',
      desc: 'Contar lo que ya hizo: «j’ai mangé», «je suis allé».',
      words: [
        { w: 'Hier', pron: 'Iér', es: 'Ayer', emoji: '🕰️', cw: 'HIER' },
        { w: 'Samedi dernier', pron: 'Sam-dí der-nié', es: 'El sábado pasado', emoji: '📅', cw: 'DERNIER' },
        { w: 'Je suis allé', pron: 'Ye suí za-lé', es: 'Fui (yo)', emoji: '🚶', cw: 'ALLÉ' },
        { w: "J'ai mangé", pron: 'Ye man-yé', es: 'Comí', emoji: '🍽️', cw: 'MANGÉ' },
        { w: "J'ai visité", pron: 'Ye vi-zi-té', es: 'Visité', emoji: '🏛️', cw: 'VISITÉ' },
        { w: 'Une promenade', pron: 'Un prom-nád', es: 'Un paseo', emoji: '🌳', cw: 'PROMENADE' },
        { w: "J'ai regardé un film", pron: 'Ye re-gar-dé an film', es: 'Vi una película', emoji: '🎬', cw: 'FILM' },
        { w: "J'ai bien dormi", pron: 'Ye bián dor-mí', es: 'Dormí bien', emoji: '😴', cw: 'DORMI' }
      ],
      grammar: {
        title: 'Lo que ya pasó: «j’ai» o «je suis»',
        text: [
          '👉 Casi siempre: «j’ai» y el verbo con «é». J’ai mangé = comí.',
          '👉 Con ir, llegar, salir y regresar: «je suis». Je suis allé = fui.',
          '👉 Una mujer escribe «allée», con otra «e», pero suena igual.'
        ],
        examples: [
          { t: "J'ai mangé une crêpe.", es: 'Comí una crepa.', pron: 'Ye man-yé un crep' },
          { t: 'Je suis allé au cinéma.', es: 'Fui al cine.', pron: 'Ye suí za-lé o si-ne-má' },
          { t: 'Nous avons visité un musée.', es: 'Visitamos un museo.', pron: 'Nu za-vón vi-zi-té an mu-zé' }
        ]
      },
      reading: {
        title: 'El sábado de Paul',
        fr: "Samedi dernier, Paul est allé au marché avec sa fille. Ils ont acheté des fruits, du pain et du fromage. À midi, ils ont mangé chez des amis. L'après-midi, ils ont fait une promenade au parc. Il faisait beau. Le soir, Paul a regardé un film à la télé. Il a bien dormi.",
        es: 'El sábado pasado, Paul fue al mercado con su hija. Compraron fruta, pan y queso. Al mediodía comieron en casa de unos amigos. En la tarde dieron un paseo por el parque. Hacía buen tiempo. En la noche, Paul vio una película en la tele. Durmió bien.',
        questions: [
          { q: '¿Con quién fue Paul al mercado?', options: ['Con su hija', 'Con su hermano', 'Solo'], answer: 'Con su hija' },
          { q: '¿Dónde comieron al mediodía?', options: ['En un restaurante', 'En casa de unos amigos', 'En el parque'], answer: 'En casa de unos amigos' },
          { q: '¿Qué hizo Paul en la noche?', options: ['Vio una película', 'Fue al cine', 'Leyó un libro'], answer: 'Vio una película' }
        ]
      },
      blank: {
        before: "Hier soir, j'ai ", after: ' un film à la télé.',
        options: ['regardé', 'dormi', 'allé'], answer: 'regardé',
        es: 'Anoche vi una película en la tele.',
        pron: 'Iér suár, ye re-gar-dé an film a la te-lé'
      },
      build: {
        es: 'El sábado pasado fui al mercado.',
        target: 'Samedi dernier, je suis allé au marché.',
        words: ['Samedi', 'dernier,', 'je', 'suis', 'allé', 'au', 'marché.'],
        distractors: ['ai', 'demain'],
        pron: 'Sam-dí der-nié, ye suí za-lé o mar-shé'
      },
      complex: {
        es: 'Ayer visité un museo y después di un paseo por el parque.',
        target: "Hier, j'ai visité un musée et après j'ai fait une promenade au parc.",
        words: ['Hier,', "j'ai", 'visité', 'un', 'musée', 'et', 'après', "j'ai", 'fait', 'une', 'promenade', 'au', 'parc.'],
        distractors: ['suis', 'demain'],
        pron: 'Iér, ye vi-zi-té an mu-zé e a-pré ye fe un prom-nád o park',
        tip: '«J’ai fait» = hice. «Faire une promenade» es dar un paseo.'
      },
      conversation: {
        title: 'El lunes, con un amigo',
        turns: [
          {
            other: 'Salut ! Tu as passé un bon week-end ?',
            otherEs: '¡Hola! ¿Pasaste un buen fin de semana?',
            otherPron: 'Sa-lú! Tu a pa-sé an bon uik-end?',
            options: [
              { t: 'Oui, très bon ! Je suis allé à la mer.', es: 'Sí, muy bueno. Fui al mar.' },
              { t: 'Je voudrais un café crème.', es: 'Quisiera un café con leche.' },
              { t: 'La gare est à gauche.', es: 'La estación está a la izquierda.' }
            ],
            answer: 'Oui, très bon ! Je suis allé à la mer.'
          },
          {
            other: "Super ! Et qu'est-ce que tu as fait là-bas ?",
            otherEs: '¡Qué bien! ¿Y qué hiciste allá?',
            otherPron: 'Su-pér! E kés-ke tu a fe la-bá?',
            options: [
              { t: 'Je cherche une pharmacie.', es: 'Busco una farmacia.' },
              { t: "J'ai nagé et j'ai mangé du poisson.", es: 'Nadé y comí pescado.' },
              { t: 'Le train part à neuf heures.', es: 'El tren sale a las nueve.' }
            ],
            answer: "J'ai nagé et j'ai mangé du poisson."
          },
          {
            other: 'Et tu es rentré quand ?',
            otherEs: '¿Y cuándo regresaste?',
            otherPron: 'E tu e ran-tré kan?',
            options: [
              { t: "Un croissant, s'il vous plaît.", es: 'Un croissant, por favor.' },
              { t: "J'ai deux petits-enfants.", es: 'Tengo dos nietos.' },
              { t: 'Je suis rentré dimanche soir.', pron: 'Ye suí ran-tré di-mánsh suar.', es: 'Regresé el domingo en la noche.' }
            ],
            answer: 'Je suis rentré dimanche soir.'
          }
        ]
      },
      note: "Para decir que le fue muy bien, en Francia se oye «C'était génial !» (se-té ye-niál) o «C'était super !» (se-té su-pér). Y el lunes, con los vecinos o en el café, todos preguntan: «Ça s'est bien passé, ton week-end ?» (sa se bián pa-sé, ton uik-end).",
      extra: {
        blanks: [
          {
            before: 'Dimanche, nous avons fait une ', after: ' au bord de la mer.',
            options: ['promenade', 'addition', 'chambre'], answer: 'promenade',
            es: 'El domingo dimos un paseo a la orilla del mar.',
            pron: 'Di-mánsh, nu za-vón fe un prom-nád o bor de la mer'
          },
          {
            before: 'Samedi, je suis ', after: ' chez mon fils.',
            options: ['allé', 'mangé', 'visité'], answer: 'allé',
            es: 'El sábado fui a casa de mi hijo.',
            pron: 'Sam-dí, ye suí za-lé she mon fis'
          }
        ],
        builds: [
          {
            es: 'Comí en casa de unos amigos.',
            target: "J'ai mangé chez des amis.",
            words: ["J'ai", 'mangé', 'chez', 'des', 'amis.'],
            distractors: ['suis', 'hier'],
            pron: 'Ye man-yé she de za-mí'
          },
          {
            es: 'Anoche dormí muy bien.',
            target: "Hier soir, j'ai très bien dormi.",
            words: ['Hier', 'soir,', "j'ai", 'très', 'bien', 'dormi.'],
            distractors: ['allé', 'demain'],
            pron: 'Iér suár, ye tre bián dor-mí'
          }
        ],
        complexes: [
          {
            es: 'El sábado fuimos al mercado y compramos queso y pan.',
            target: 'Samedi, nous sommes allés au marché et nous avons acheté du fromage et du pain.',
            words: ['Samedi,', 'nous', 'sommes', 'allés', 'au', 'marché', 'et', 'nous', 'avons', 'acheté', 'du', 'fromage', 'et', 'du', 'pain.'],
            distractors: ['ai', 'hier'],
            pron: 'Sam-dí, nu som za-lé o mar-shé e nu za-vón ash-té du fro-másh e du pan',
            tip: '«Nous sommes allés» = fuimos. «Nous avons acheté» = compramos.'
          },
          {
            es: 'No vi la película porque estaba cansado.',
            target: "Je n'ai pas regardé le film parce que j'étais fatigué.",
            words: ['Je', "n'ai", 'pas', 'regardé', 'le', 'film', 'parce', 'que', "j'étais", 'fatigué.'],
            distractors: ['suis', 'demain'],
            pron: 'Ye ne pa re-gar-dé le film pars ke ye-té fa-ti-gué',
            tip: 'Para decir que no: «je n’ai pas» y el verbo. «J’étais» = estaba.'
          }
        ]
      }
    },
    {
      id: 'a2-recuerdos', level: 'A2', title: 'Cuando era joven', icon: '📷',
      desc: 'Contar cómo era antes: «j’habitais», «il y avait».',
      words: [
        { w: "Quand j'étais jeune", pron: 'Kan ye-té yen', es: 'Cuando era joven', emoji: '🧒', cw: 'JEUNE' },
        { w: "J'habitais", pron: 'Ya-bi-té', es: 'Vivía (yo)', emoji: '🏠', cw: 'HABITAIS' },
        { w: 'Je travaillais', pron: 'Ye tra-va-yé', es: 'Trabajaba', emoji: '🧰', cw: 'TRAVAILLAIS' },
        { w: 'Il y avait', pron: 'Il i a-vé', es: 'Había', emoji: '📍', cw: 'AVAIT' },
        { w: 'Le village', pron: 'Le vi-lásh', es: 'El pueblo', emoji: '🏘️', cw: 'VILLAGE' },
        { w: 'Mes parents', pron: 'Me pa-rán', es: 'Mis papás', emoji: '👪', cw: 'PARENTS' },
        { w: 'Souvent', pron: 'Su-ván', es: 'Seguido, a menudo', emoji: '🔁', cw: 'SOUVENT' },
        { w: 'Autrefois', pron: 'O-tre-fuá', es: 'Antes, en otros tiempos', emoji: '📜', cw: 'AUTREFOIS' }
      ],
      grammar: {
        title: 'Cómo era antes: el imperfecto',
        text: [
          '👉 Para lo que pasaba seguido o cómo eran las cosas: «j’habitais», «je travaillais».',
          '👉 Termina en «-ais» y suena «é»: je parlais = yo hablaba.',
          '👉 «C’était» = era o estaba, y «il y avait» = había.'
        ],
        examples: [
          { t: "Quand j'étais jeune, j'habitais à la campagne.", es: 'Cuando era joven, vivía en el campo.', pron: 'Kan ye-té yen, ya-bi-té a la can-páñ' },
          { t: 'Le dimanche, nous mangions chez mes grands-parents.', es: 'Los domingos comíamos en casa de mis abuelos.', pron: 'Le di-mánsh, nu man-yón she me gran-pa-rán' },
          { t: "C'était une belle époque.", es: 'Era una época bonita.', pron: 'Se-té un bel e-póc' }
        ]
      },
      reading: {
        title: 'El pueblo de Marie',
        fr: "Quand Marie était petite, elle habitait dans un petit village près de Lyon. Il y avait une école, une église et une boulangerie. Son père travaillait à la ferme et sa mère était institutrice. Le dimanche, toute la famille allait chez les grands-parents. Il n'y avait pas de télé, alors le soir, ils jouaient aux cartes. Marie dit souvent : « C'était simple, mais on était heureux. »",
        es: 'Cuando Marie era niña, vivía en un pueblito cerca de Lyon. Había una escuela, una iglesia y una panadería. Su papá trabajaba en la granja y su mamá era maestra. Los domingos toda la familia iba a casa de los abuelos. No había tele, así que en la noche jugaban cartas. Marie dice seguido: «Era sencillo, pero éramos felices».',
        questions: [
          { q: '¿Dónde vivía Marie de niña?', options: ['En un pueblito cerca de Lyon', 'En París', 'En Marsella'], answer: 'En un pueblito cerca de Lyon' },
          { q: '¿Qué hacía su mamá?', options: ['Era maestra', 'Trabajaba en la granja', 'Tenía una panadería'], answer: 'Era maestra' },
          { q: '¿Qué hacían en la noche?', options: ['Veían la tele', 'Jugaban cartas', 'Iban al cine'], answer: 'Jugaban cartas' }
        ]
      },
      blank: {
        before: "Quand j'étais jeune, j'", after: ' à la campagne.',
        options: ['habitais', 'habite', 'habiterai'], answer: 'habitais',
        es: 'Cuando era joven, vivía en el campo.',
        pron: 'Kan ye-té yen, ya-bi-té a la can-páñ'
      },
      build: {
        es: 'Antes había un cine en mi pueblo.',
        target: 'Autrefois, il y avait un cinéma dans mon village.',
        words: ['Autrefois,', 'il', 'y', 'avait', 'un', 'cinéma', 'dans', 'mon', 'village.'],
        distractors: ['demain', 'est'],
        pron: 'O-tre-fuá, il i a-vé an si-ne-má dan mon vi-lásh'
      },
      complex: {
        es: 'Cuando era joven, trabajaba en una fábrica y tomaba el autobús cada mañana.',
        target: "Quand j'étais jeune, je travaillais dans une usine et je prenais le bus chaque matin.",
        words: ['Quand', "j'étais", 'jeune,', 'je', 'travaillais', 'dans', 'une', 'usine', 'et', 'je', 'prenais', 'le', 'bus', 'chaque', 'matin.'],
        distractors: ['travaille', 'hier'],
        pron: 'Kan ye-té yen, ye tra-va-yé dan zu-nu-zín e ye pre-né le bus shak ma-tán',
        tip: '«Je prenais» = tomaba (de prendre). Lo que se hacía seguido termina en «-ais».'
      },
      conversation: {
        title: 'Con un vecino, mirando fotos',
        turns: [
          {
            other: "C'est vous, sur la photo ?",
            otherEs: '¿Es usted el de la foto?',
            otherPron: 'Se vu, sur la fo-tó?',
            options: [
              { t: "Oui, j'avais vingt ans. J'étais jeune !", es: 'Sí, tenía veinte años. ¡Era joven!' },
              { t: 'Non, je prends le train demain.', es: 'No, tomo el tren mañana.' },
              { t: "Une table pour deux, s'il vous plaît.", es: 'Una mesa para dos, por favor.' }
            ],
            answer: "Oui, j'avais vingt ans. J'étais jeune !"
          },
          {
            other: "Et où est-ce que vous habitiez ?",
            otherEs: '¿Y dónde vivía usted?',
            otherPron: 'E u és-ke vu za-bi-tié?',
            options: [
              { t: "J'ai mal à la tête.", es: 'Me duele la cabeza.' },
              { t: "J'habitais au Mexique, près de la mer.", es: 'Vivía en México, cerca del mar.' },
              { t: "Je voudrais l'addition.", es: 'Quisiera la cuenta.' }
            ],
            answer: "J'habitais au Mexique, près de la mer."
          },
          {
            other: "Et qu'est-ce que vous faisiez comme travail ?",
            otherEs: '¿Y en qué trabajaba?',
            otherPron: 'E kés-ke vu fe-zié com tra-váy?',
            options: [
              { t: "Il fait beau aujourd'hui.", es: 'Hoy hace buen tiempo.' },
              { t: 'Le musée est fermé.', es: 'El museo está cerrado.' },
              { t: "Je travaillais dans un bureau, c'était intéressant.", pron: 'Ye tra-va-yé dan zan bu-ró, se-té an-te-re-sán.', es: 'Trabajaba en una oficina, era interesante.' }
            ],
            answer: "Je travaillais dans un bureau, c'était intéressant."
          }
        ]
      },
      note: "Para hablar de los recuerdos se oye mucho «À l'époque…» (a le-póc): en aquel entonces. Y para decir que algo era mejor: «C'était le bon temps !» (se-té le bon tan), eran buenos tiempos.",
      extra: {
        blanks: [
          {
            before: 'Le dimanche, nous ', after: ' chez mes grands-parents.',
            options: ['allions', 'allons', 'irons'], answer: 'allions',
            es: 'Los domingos íbamos a casa de mis abuelos.',
            pron: 'Le di-mánsh, nu za-lión she me gran-pa-rán'
          },
          {
            before: "Il n'y ", after: ' pas de télé à la maison.',
            options: ['avait', 'a', 'aura'], answer: 'avait',
            es: 'No había tele en la casa.',
            pron: 'Il ni a-vé pa de te-lé a la me-zón'
          }
        ],
        builds: [
          {
            es: 'Mi papá trabajaba en la granja.',
            target: 'Mon père travaillait à la ferme.',
            words: ['Mon', 'père', 'travaillait', 'à', 'la', 'ferme.'],
            distractors: ['travaille', 'demain'],
            pron: 'Mon per tra-va-yé a la ferm'
          },
          {
            es: 'Antes, en mi pueblo, todo era más sencillo.',
            target: 'Autrefois, dans mon village, tout était plus simple.',
            words: ['Autrefois,', 'dans', 'mon', 'village,', 'tout', 'était', 'plus', 'simple.'],
            distractors: ['est', 'demain'],
            pron: 'O-tre-fuá, dan mon vi-lásh, tu te-té plu sampl'
          }
        ],
        complexes: [
          {
            es: 'Cuando era niño, jugaba futbol en la calle con mis amigos.',
            target: "Quand j'étais petit, je jouais au foot dans la rue avec mes amis.",
            words: ['Quand', "j'étais", 'petit,', 'je', 'jouais', 'au', 'foot', 'dans', 'la', 'rue', 'avec', 'mes', 'amis.'],
            distractors: ['joue', 'demain'],
            pron: 'Kan ye-té pe-tí, ye yu-é o fut dan la ru a-vec me za-mí',
            tip: '«Petit» = chico, de niño. «Jouer au foot» = jugar futbol.'
          },
          {
            es: 'Antes no había internet, así que escribíamos cartas.',
            target: "Autrefois, il n'y avait pas internet, alors on écrivait des lettres.",
            words: ['Autrefois,', 'il', "n'y", 'avait', 'pas', 'internet,', 'alors', 'on', 'écrivait', 'des', 'lettres.'],
            distractors: ['a', 'demain'],
            pron: 'O-tre-fuá, il ni a-vé pa an-ter-nét, a-lór on ne-cri-vé de létr',
            tip: '«On» = nosotros, en la plática de todos los días. «Alors» = así que.'
          }
        ]
      }
    },
    {
      id: 'a2-planes', level: 'A2', title: 'Planes y el clima', icon: '🌦️',
      desc: 'Lo que va a hacer y qué tiempo va a hacer: «je vais partir», «il va pleuvoir».',
      words: [
        { w: 'Je vais partir', pron: 'Ye ve par-tír', es: 'Me voy a ir', emoji: '🧳', cw: 'PARTIR' },
        { w: 'La semaine prochaine', pron: 'La se-mén pro-shén', es: 'La próxima semana', emoji: '📆', cw: 'PROCHAINE' },
        { w: 'Il fait chaud', pron: 'Il fe sho', es: 'Hace calor', emoji: '☀️', cw: 'CHAUD' },
        { w: 'Il fait froid', pron: 'Il fe fruá', es: 'Hace frío', emoji: '🥶', cw: 'FROID' },
        { w: 'Il va pleuvoir', pron: 'Il va ple-vuár', es: 'Va a llover', emoji: '🌧️', cw: 'PLEUVOIR' },
        { w: 'La neige', pron: 'La nesh', es: 'La nieve', emoji: '❄️', cw: 'NEIGE' },
        { w: 'Les vacances', pron: 'Le va-káns', es: 'Las vacaciones', emoji: '🏖️', cw: 'VACANCES' },
        { w: 'La météo', pron: 'La me-te-ó', es: 'El pronóstico del tiempo', emoji: '📺', cw: 'MÉTÉO' }
      ],
      grammar: {
        title: 'Lo que va a pasar: «je vais» + verbo',
        text: [
          '👉 Igual que en español: «je vais» + verbo. Je vais manger = voy a comer.',
          '👉 Con los demás: tu vas, il va, nous allons, vous allez, ils vont.',
          '👉 Para el tiempo: «il fait» chaud, froid, beau. Llueve: «il pleut»; va a llover: «il va pleuvoir».'
        ],
        examples: [
          { t: 'Demain, je vais visiter le musée.', es: 'Mañana voy a visitar el museo.', pron: 'De-mán, ye ve vi-zi-té le mu-zé' },
          { t: 'Nous allons partir en vacances.', es: 'Nos vamos a ir de vacaciones.', pron: 'Nu za-lón par-tír an va-káns' },
          { t: 'Ce soir, il va faire froid.', es: 'Esta noche va a hacer frío.', pron: 'Se suár, il va fer fruá' }
        ]
      },
      reading: {
        title: 'Las vacaciones de Jean y Lucie',
        fr: "La semaine prochaine, Jean et Lucie vont partir en vacances en Bretagne. Ils vont prendre le train lundi matin. D'après la météo, il va faire beau, mais un peu frais. Mardi, ils vont visiter un vieux port. Mercredi, il va pleuvoir, alors ils vont aller au musée. Jeudi, ils vont manger des crêpes et se promener au bord de la mer.",
        es: 'La próxima semana, Jean y Lucie se van a ir de vacaciones a Bretaña. Van a tomar el tren el lunes en la mañana. Según el pronóstico, va a hacer buen tiempo, pero un poco fresco. El martes van a visitar un puerto antiguo. El miércoles va a llover, así que van a ir al museo. El jueves van a comer crepas y a pasear a la orilla del mar.',
        questions: [
          { q: '¿Cómo van a viajar?', options: ['En tren', 'En avión', 'En coche'], answer: 'En tren' },
          { q: '¿Qué tiempo va a hacer el miércoles?', options: ['Va a llover', 'Va a nevar', 'Va a hacer mucho calor'], answer: 'Va a llover' },
          { q: '¿Qué van a hacer el miércoles?', options: ['Ir al museo', 'Ir a la playa', 'Visitar el puerto'], answer: 'Ir al museo' }
        ]
      },
      blank: {
        before: 'Prends un parapluie, il va ', after: ' cet après-midi.',
        options: ['pleuvoir', 'partir', 'manger'], answer: 'pleuvoir',
        es: 'Llévate un paraguas, va a llover esta tarde.',
        pron: 'Pran zan pa-ra-pluí, il va ple-vuár se ta-pre-mi-dí'
      },
      build: {
        es: 'La próxima semana voy a visitar a mi hija.',
        target: 'La semaine prochaine, je vais rendre visite à ma fille.',
        words: ['La', 'semaine', 'prochaine,', 'je', 'vais', 'rendre', 'visite', 'à', 'ma', 'fille.'],
        distractors: ['suis', 'hier'],
        pron: 'La se-mén pro-shén, ye ve randr vi-zít a ma fiy'
      },
      complex: {
        es: 'Si hace buen tiempo el sábado, vamos a comer en el jardín.',
        target: "S'il fait beau samedi, nous allons manger dans le jardin.",
        words: ["S'il", 'fait', 'beau', 'samedi,', 'nous', 'allons', 'manger', 'dans', 'le', 'jardin.'],
        distractors: ['pleut', 'hier'],
        pron: 'Sil fe bo sam-dí, nu za-lón man-yé dan le yar-dán',
        tip: '«Si» + «il» se junta: «s’il». «S’il fait beau» = si hace buen tiempo.'
      },
      conversation: {
        title: 'Por teléfono con su hija',
        turns: [
          {
            other: "Papa, qu'est-ce que tu vas faire ce week-end ?",
            otherEs: 'Papá, ¿qué vas a hacer este fin de semana?',
            otherPron: 'Pa-pá, kés-ke tu va fer se uik-end?',
            options: [
              { t: 'Je vais travailler dans le jardin.', es: 'Voy a trabajar en el jardín.' },
              { t: "J'ai mangé une pizza hier.", es: 'Ayer comí una pizza.' },
              { t: 'La pharmacie est fermée.', es: 'La farmacia está cerrada.' }
            ],
            answer: 'Je vais travailler dans le jardin.'
          },
          {
            other: "Mais la météo dit qu'il va pleuvoir !",
            otherEs: '¡Pero el pronóstico dice que va a llover!',
            otherPron: 'Me la me-te-ó di kil va ple-vuár!',
            options: [
              { t: 'Un aller-retour pour Paris.', es: 'Un boleto de ida y vuelta a París.' },
              { t: 'Alors je vais lire un livre à la maison.', es: 'Entonces voy a leer un libro en la casa.' },
              { t: 'Il fait très chaud au soleil.', es: 'Hace mucho calor al sol.' }
            ],
            answer: 'Alors je vais lire un livre à la maison.'
          },
          {
            other: 'Et dimanche, tu viens manger chez nous ?',
            otherEs: '¿Y el domingo vienes a comer a la casa?',
            otherPron: 'E di-mánsh, tu vián man-yé she nu?',
            options: [
              { t: 'Je suis allé au marché.', es: 'Fui al mercado.' },
              { t: 'Il neige à la montagne.', es: 'Nieva en la montaña.' },
              { t: "Oui, avec plaisir ! Je vais apporter le dessert.", pron: 'Uí, a-vék ple-zír! Ye ve a-por-té le de-sér.', es: '¡Sí, con gusto! Voy a llevar el postre.' }
            ],
            answer: "Oui, avec plaisir ! Je vais apporter le dessert."
          }
        ]
      },
      note: "Los franceses hablan del clima todo el tiempo. Se oye mucho «Quel temps de chien !» (kel tan de shián): ¡qué tiempo tan feo! Y cuando hace buen día: «Il fait un temps magnifique !» (il fe an tan ma-ñi-fíc).",
      extra: {
        blanks: [
          {
            before: 'En hiver, il ', after: ' à la montagne.',
            options: ['neige', 'mange', 'part'], answer: 'neige',
            es: 'En invierno nieva en la montaña.',
            pron: 'An ni-vér, il nesh a la mon-táñ'
          },
          {
            before: 'Nous ', after: ' partir en vacances en juillet.',
            options: ['allons', 'avons', 'sommes'], answer: 'allons',
            es: 'Nos vamos a ir de vacaciones en julio.',
            pron: 'Nu za-lón par-tír an va-káns an yui-yé'
          }
        ],
        builds: [
          {
            es: 'Mañana va a hacer frío.',
            target: 'Demain, il va faire froid.',
            words: ['Demain,', 'il', 'va', 'faire', 'froid.'],
            distractors: ['fait', 'hier'],
            pron: 'De-mán, il va fer fruá'
          },
          {
            es: 'Hoy hace mucho calor.',
            target: "Aujourd'hui, il fait très chaud.",
            words: ["Aujourd'hui,", 'il', 'fait', 'très', 'chaud.'],
            distractors: ['va', 'neige'],
            pron: 'O-yur-duí, il fe tre sho'
          }
        ],
        complexes: [
          {
            es: 'Esta noche voy a ver el pronóstico porque mañana quiero salir temprano.',
            target: 'Ce soir, je vais regarder la météo parce que demain je veux partir tôt.',
            words: ['Ce', 'soir,', 'je', 'vais', 'regarder', 'la', 'météo', 'parce', 'que', 'demain', 'je', 'veux', 'partir', 'tôt.'],
            distractors: ['suis', 'hier'],
            pron: 'Se suár, ye ve re-gar-dé la me-te-ó pars ke de-mán ye ve par-tír to',
            tip: '«Je veux» = quiero. «Tôt» = temprano.'
          },
          {
            es: 'Este verano vamos a ir a la playa con los nietos.',
            target: 'Cet été, nous allons aller à la plage avec les petits-enfants.',
            words: ['Cet', 'été,', 'nous', 'allons', 'aller', 'à', 'la', 'plage', 'avec', 'les', 'petits-enfants.'],
            distractors: ['sommes', 'hier'],
            pron: 'Se te-té, nu za-lón a-lé a la plash a-vec le pe-tí zan-fán',
            tip: '«Nous allons aller» suena raro, pero es correcto: vamos a ir.'
          }
        ]
      }
    },
    {
      id: 'a2-ropa', level: 'A2', title: 'Ropa y tiendas', icon: '👕',
      desc: 'Probarse ropa, pedir otra talla y pagar: «je peux l’essayer ?».',
      words: [
        { w: 'Une chemise', pron: 'Un she-míz', es: 'Una camisa', emoji: '👔', cw: 'CHEMISE' },
        { w: 'Un pantalon', pron: 'An pan-ta-lón', es: 'Un pantalón', emoji: '👖', cw: 'PANTALON' },
        { w: 'Des chaussures', pron: 'De sho-súr', es: 'Unos zapatos', emoji: '👞', cw: 'CHAUSSURES' },
        { w: 'La taille', pron: 'La tay', es: 'La talla', emoji: '📏', cw: 'TAILLE' },
        { w: 'Essayer', pron: 'E-se-yé', es: 'Probarse (ropa)', emoji: '🪞', cw: 'ESSAYER' },
        { w: 'Ça me va bien', pron: 'Sa me va bián', es: 'Me queda bien', emoji: '👌', cw: 'BIEN' },
        { w: 'Trop grand', pron: 'Tro gran', es: 'Demasiado grande', emoji: '🔺', cw: 'GRAND' },
        { w: 'Les soldes', pron: 'Le sold', es: 'Las rebajas', emoji: '🏷️', cw: 'SOLDES' }
      ],
      grammar: {
        title: 'Para no repetir: «le», «la», «les»',
        text: [
          '👉 «Le» en lugar de algo masculino: le pantalon → je le prends (me lo llevo).',
          '👉 «La» para algo femenino: la chemise → je la prends (me la llevo).',
          '👉 «Les» para varios: les chaussures → je les essaie (me los pruebo). Van antes del verbo, como en español.'
        ],
        examples: [
          { t: 'Ce pantalon ? Je le prends.', es: '¿Este pantalón? Me lo llevo.', pron: 'Se pan-ta-lón? Ye le prán' },
          { t: "Cette chemise, je peux l'essayer ?", es: 'Esta camisa, ¿me la puedo probar?', pron: 'Set she-míz, ye pe le-se-yé?' },
          { t: 'Les chaussures ? Je les trouve trop chères.', es: '¿Los zapatos? Se me hacen demasiado caros.', pron: 'Le sho-súr? Ye le truv tro sher' }
        ]
      },
      reading: {
        title: 'Paul compra una chamarra',
        fr: "Paul a besoin d'une veste pour l'hiver. Il entre dans un magasin du centre-ville. C'est la période des soldes, alors il y a beaucoup de monde. Il trouve une belle veste bleue et il l'essaie. Elle est un peu trop petite. La vendeuse lui apporte la taille au-dessus. Cette fois, elle lui va très bien. La veste coûte quatre-vingts euros, mais avec les soldes, elle coûte seulement cinquante euros. Paul la prend.",
        es: 'Paul necesita una chamarra para el invierno. Entra a una tienda del centro. Es temporada de rebajas, así que hay mucha gente. Encuentra una chamarra azul muy bonita y se la prueba. Le queda un poco chica. La vendedora le trae una talla más. Esta vez le queda muy bien. La chamarra cuesta ochenta euros, pero con las rebajas cuesta solo cincuenta. Paul se la lleva.',
        questions: [
          { q: '¿Qué necesita Paul?', options: ['Una chamarra para el invierno', 'Unos zapatos', 'Una camisa blanca'], answer: 'Una chamarra para el invierno' },
          { q: '¿Qué problema tiene la primera chamarra?', options: ['Le queda chica', 'Es muy cara', 'No le gusta el color'], answer: 'Le queda chica' },
          { q: '¿Cuánto paga Paul al final?', options: ['Cincuenta euros', 'Ochenta euros', 'Treinta euros'], answer: 'Cincuenta euros' }
        ]
      },
      blank: {
        before: 'Cette chemise est trop petite. Vous avez la ', after: ' au-dessus ?',
        options: ['taille', 'table', 'salle'], answer: 'taille',
        es: 'Esta camisa me queda chica. ¿Tiene la talla más grande?',
        pron: 'Set she-míz e tro pe-tít. Vu za-vé la tay o-de-sú?'
      },
      build: {
        es: '¿Me puedo probar este pantalón?',
        target: 'Je peux essayer ce pantalon ?',
        words: ['Je', 'peux', 'essayer', 'ce', 'pantalon', '?'],
        distractors: ['vais', 'chemise'],
        pron: 'Ye pe e-se-yé se pan-ta-lón?'
      },
      complex: {
        es: 'Los zapatos me quedan bien, pero están demasiado caros, así que no me los llevo.',
        target: 'Les chaussures me vont bien, mais elles sont trop chères, alors je ne les prends pas.',
        words: ['Les', 'chaussures', 'me', 'vont', 'bien,', 'mais', 'elles', 'sont', 'trop', 'chères,', 'alors', 'je', 'ne', 'les', 'prends', 'pas.'],
        distractors: ['va', 'le'],
        pron: 'Le sho-súr me von bián, me el son tro sher, a-lór ye ne le pran pa',
        tip: '«Je ne les prends pas» = no me los llevo. El «les» va antes del verbo.'
      },
      conversation: {
        title: 'En la tienda de ropa',
        turns: [
          {
            other: 'Bonjour, je peux vous aider ?',
            otherEs: 'Buenos días, ¿le puedo ayudar?',
            otherPron: 'Bon-yur, ye pe vu ze-dé?',
            options: [
              { t: 'Oui, je cherche une chemise blanche.', es: 'Sí, busco una camisa blanca.' },
              { t: 'Le train part à huit heures.', es: 'El tren sale a las ocho.' },
              { t: "J'ai bien dormi, merci.", es: 'Dormí bien, gracias.' }
            ],
            answer: 'Oui, je cherche une chemise blanche.'
          },
          {
            other: 'Quelle taille faites-vous ?',
            otherEs: '¿Qué talla usa?',
            otherPron: 'Kel tay fet-vu?',
            options: [
              { t: 'Il fait froid dehors.', es: 'Hace frío afuera.' },
              { t: 'Je vais au cinéma ce soir.', es: 'Voy al cine esta noche.' },
              { t: 'Je fais du quarante, je crois.', es: 'Uso la cuarenta, creo.' }
            ],
            answer: 'Je fais du quarante, je crois.'
          },
          {
            other: 'Alors, elle vous va ?',
            otherEs: 'Entonces, ¿le queda?',
            otherPron: 'A-lór, el vu va?',
            options: [
              { t: "Non, je n'ai pas faim.", es: 'No, no tengo hambre.' },
              { t: 'Oui, elle me va très bien. Je la prends.', pron: 'Uí, el me va tre bián. Ye la pran.', es: 'Sí, me queda muy bien. Me la llevo.' },
              { t: "C'est au deuxième étage.", es: 'Está en el segundo piso.' }
            ],
            answer: 'Oui, elle me va très bien. Je la prends.'
          }
        ]
      },
      note: "En Francia hay dos temporadas de rebajas al año, en enero y en julio: «les soldes» (le sold). Y si solo quiere mirar, diga: «Je regarde, merci» (ye re-gárd, mer-sí): solo estoy viendo, gracias.",
      extra: {
        blanks: [
          {
            before: 'Je peux payer par ', after: ' ?',
            options: ['carte', 'chemise', 'taille'], answer: 'carte',
            es: '¿Puedo pagar con tarjeta?',
            pron: 'Ye pe pe-yé par cart?'
          },
          {
            before: 'Ces chaussures sont en ', after: ' cette semaine.',
            options: ['soldes', 'vacances', 'retard'], answer: 'soldes',
            es: 'Estos zapatos están en rebaja esta semana.',
            pron: 'Se sho-súr son tan sold set se-mén'
          }
        ],
        builds: [
          {
            es: 'Solo estoy viendo, gracias.',
            target: 'Je regarde, merci.',
            words: ['Je', 'regarde,', 'merci.'],
            distractors: ['prends', 'taille'],
            pron: 'Ye re-gárd, mer-sí'
          },
          {
            es: 'El pantalón me queda demasiado grande.',
            target: 'Le pantalon est trop grand pour moi.',
            words: ['Le', 'pantalon', 'est', 'trop', 'grand', 'pour', 'moi.'],
            distractors: ['petite', 'les'],
            pron: 'Le pan-ta-lón e tro gran pur muá'
          }
        ],
        complexes: [
          {
            es: '¿Tiene esta camisa en azul? La blanca no me gusta mucho.',
            target: 'Vous avez cette chemise en bleu ? La blanche ne me plaît pas beaucoup.',
            words: ['Vous', 'avez', 'cette', 'chemise', 'en', 'bleu', '?', 'La', 'blanche', 'ne', 'me', 'plaît', 'pas', 'beaucoup.'],
            distractors: ['le', 'vont'],
            pron: 'Vu za-vé set she-míz an ble? La blansh ne me ple pa bo-cú',
            tip: '«Ça me plaît» = me gusta. «Ne me plaît pas» = no me gusta.'
          },
          {
            es: 'Me pruebo los zapatos y, si me quedan bien, me los llevo.',
            target: "J'essaie les chaussures et, si elles me vont bien, je les prends.",
            words: ["J'essaie", 'les', 'chaussures', 'et,', 'si', 'elles', 'me', 'vont', 'bien,', 'je', 'les', 'prends.'],
            distractors: ['le', 'va'],
            pron: 'Ye-sé le sho-súr e, si el me von bián, ye le pran',
            tip: '«Elles me vont» = me quedan. En francés «chaussures» es femenino: «elles».'
          }
        ]
      }
    },
    {
      id: 'a2-medico', level: 'A2', title: 'La cita con el médico', icon: '📋',
      desc: 'Pedir cita y contar desde cuándo le duele: «depuis trois jours».',
      words: [
        { w: 'Prendre rendez-vous', pron: 'Prandr ran-de-vú', es: 'Hacer una cita', emoji: '📞', cw: 'PRENDRE' },
        { w: 'Depuis trois jours', pron: 'De-puí truá yur', es: 'Desde hace tres días', emoji: '📆', cw: 'DEPUIS' },
        { w: 'Je tousse', pron: 'Ye tus', es: 'Tengo tos', emoji: '😷', cw: 'TOUSSE' },
        { w: "J'ai mal à la gorge", pron: 'Ye mal a la gorsh', es: 'Me duele la garganta', emoji: '🗣️', cw: 'GORGE' },
        { w: 'Une ordonnance', pron: 'Un or-do-náns', es: 'Una receta médica', emoji: '📝', cw: 'ORDONNANCE' },
        { w: 'Il faut se reposer', pron: 'Il fo se re-po-zé', es: 'Hay que descansar', emoji: '🛌', cw: 'REPOSER' },
        { w: 'Trois fois par jour', pron: 'Truá fuá par yur', es: 'Tres veces al día', emoji: '💊', cw: 'FOIS' },
        { w: 'Je me sens mieux', pron: 'Ye me san mié', es: 'Me siento mejor', emoji: '😊', cw: 'MIEUX' }
      ],
      grammar: {
        title: 'Desde cuándo y qué hay que hacer',
        text: [
          '👉 «Depuis» + tiempo, con el verbo en presente: j’ai mal depuis hier = me duele desde ayer.',
          '👉 «Il faut» + verbo = hay que: il faut boire de l’eau = hay que tomar agua.',
          '👉 «Je me sens» = me siento: je me sens mieux (mejor), je me sens fatigué (cansado).'
        ],
        examples: [
          { t: "J'ai mal à la gorge depuis lundi.", es: 'Me duele la garganta desde el lunes.', pron: 'Ye mal a la gorsh de-puí lan-dí' },
          { t: 'Il faut prendre ce médicament le soir.', es: 'Hay que tomar esta medicina en la noche.', pron: 'Il fo prandr se me-di-ca-mán le suár' },
          { t: "Aujourd'hui, je me sens mieux.", es: 'Hoy me siento mejor.', pron: 'O-yur-duí, ye me san mié' }
        ]
      },
      reading: {
        title: 'Pierre va al médico',
        fr: "Pierre tousse depuis une semaine et il a mal à la gorge. Lundi, il appelle le cabinet médical pour prendre rendez-vous. Le docteur Martin peut le voir mardi à dix heures. Le médecin l'examine et dit : « Ce n'est pas grave. Il faut vous reposer et boire beaucoup d'eau chaude. » Il lui donne une ordonnance. Pierre va à la pharmacie et prend ses médicaments trois fois par jour. Vendredi, il se sent beaucoup mieux.",
        es: 'Pierre tiene tos desde hace una semana y le duele la garganta. El lunes llama al consultorio para hacer una cita. El doctor Martin lo puede ver el martes a las diez. El médico lo revisa y dice: «No es grave. Tiene que descansar y tomar mucha agua caliente». Le da una receta. Pierre va a la farmacia y toma sus medicinas tres veces al día. El viernes se siente mucho mejor.',
        questions: [
          { q: '¿Desde cuándo tiene tos Pierre?', options: ['Desde hace una semana', 'Desde ayer', 'Desde hace un mes'], answer: 'Desde hace una semana' },
          { q: '¿Qué le dice el médico?', options: ['Que descanse y tome agua caliente', 'Que vaya al hospital', 'Que no coma nada'], answer: 'Que descanse y tome agua caliente' },
          { q: '¿Cómo se siente el viernes?', options: ['Mucho mejor', 'Peor', 'Igual'], answer: 'Mucho mejor' }
        ]
      },
      blank: {
        before: "J'ai mal à la tête ", after: ' deux jours.',
        options: ['depuis', 'demain', 'souvent'], answer: 'depuis',
        es: 'Me duele la cabeza desde hace dos días.',
        pron: 'Ye mal a la tet de-puí de yur'
      },
      build: {
        es: 'Quisiera hacer una cita con el médico.',
        target: 'Je voudrais prendre rendez-vous avec le médecin.',
        words: ['Je', 'voudrais', 'prendre', 'rendez-vous', 'avec', 'le', 'médecin.'],
        distractors: ['suis', 'pharmacie'],
        pron: 'Ye vu-dré prandr ran-de-vú a-vec le med-sán'
      },
      complex: {
        es: 'Tengo tos desde el domingo y en la noche no duermo bien.',
        target: 'Je tousse depuis dimanche et la nuit je ne dors pas bien.',
        words: ['Je', 'tousse', 'depuis', 'dimanche', 'et', 'la', 'nuit', 'je', 'ne', 'dors', 'pas', 'bien.'],
        distractors: ['dormi', 'demain'],
        pron: 'Ye tus de-puí di-mánsh e la nuí ye ne dor pa bián',
        tip: '«Je dors» = duermo. Para negar: «je ne dors pas».'
      },
      conversation: {
        title: 'En el consultorio',
        turns: [
          {
            other: "Bonjour monsieur, qu'est-ce qui ne va pas ?",
            otherEs: 'Buenos días, señor, ¿qué le pasa?',
            otherPron: 'Bon-yur me-sié, kés-ki ne va pa?',
            options: [
              { t: "J'ai mal à la gorge et je tousse.", es: 'Me duele la garganta y tengo tos.' },
              { t: 'Je cherche une chemise bleue.', es: 'Busco una camisa azul.' },
              { t: 'Nous allons partir en vacances.', es: 'Nos vamos a ir de vacaciones.' }
            ],
            answer: "J'ai mal à la gorge et je tousse."
          },
          {
            other: 'Depuis quand ?',
            otherEs: '¿Desde cuándo?',
            otherPron: 'De-puí kan?',
            options: [
              { t: 'À huit heures du soir.', es: 'A las ocho de la noche.' },
              { t: 'Depuis trois jours.', es: 'Desde hace tres días.' },
              { t: 'Avec ma fille.', es: 'Con mi hija.' }
            ],
            answer: 'Depuis trois jours.'
          },
          {
            other: "Ce n'est pas grave. Voici l'ordonnance : trois fois par jour.",
            otherEs: 'No es grave. Aquí está la receta: tres veces al día.',
            otherPron: 'Se ne pa grav. Vua-sí lor-do-náns: truá fuá par yur',
            options: [
              { t: 'Il fait beau à la plage.', es: 'Hace buen tiempo en la playa.' },
              { t: "Je prends le menu, s'il vous plaît.", es: 'Quiero el menú, por favor.' },
              { t: 'Merci, docteur. Je vais à la pharmacie.', pron: 'Mer-sí, doc-tér. Ye ve a la far-ma-sí.', es: 'Gracias, doctor. Voy a la farmacia.' }
            ],
            answer: 'Merci, docteur. Je vais à la pharmacie.'
          }
        ]
      },
      note: "En Francia, después de la consulta le dan la receta y en la farmacia le explican todo. Si la farmacia está cerrada, busque «la pharmacie de garde» (la far-ma-sí de gard): la farmacia de guardia, que abre de noche y en domingo.",
      extra: {
        blanks: [
          {
            before: 'Il faut ', after: " beaucoup d'eau.",
            options: ['boire', 'dormir', 'tousser'], answer: 'boire',
            es: 'Hay que tomar mucha agua.',
            pron: 'Il fo buár bo-cú do'
          },
          {
            before: 'Prenez ce médicament trois ', after: ' par jour.',
            options: ['fois', 'jours', 'heures'], answer: 'fois',
            es: 'Tome esta medicina tres veces al día.',
            pron: 'Pre-né se me-di-ca-mán truá fuá par yur'
          }
        ],
        builds: [
          {
            es: 'Me siento muy cansado.',
            target: 'Je me sens très fatigué.',
            words: ['Je', 'me', 'sens', 'très', 'fatigué.'],
            distractors: ['suis', 'mieux'],
            pron: 'Ye me san tre fa-ti-gué'
          },
          {
            es: '¿Es grave, doctor?',
            target: "C'est grave, docteur ?",
            words: ["C'est", 'grave,', 'docteur', '?'],
            distractors: ['mieux', 'fois'],
            pron: 'Se grav, doc-tér?'
          }
        ],
        complexes: [
          {
            es: 'El médico dice que tengo que descansar y no salir durante dos días.',
            target: 'Le médecin dit que je dois me reposer et ne pas sortir pendant deux jours.',
            words: ['Le', 'médecin', 'dit', 'que', 'je', 'dois', 'me', 'reposer', 'et', 'ne', 'pas', 'sortir', 'pendant', 'deux', 'jours.'],
            distractors: ['depuis', 'faut'],
            pron: 'Le med-sán di ke ye duá me re-po-zé e ne pa sor-tír pan-dán de yur',
            tip: '«Je dois» = tengo que. «Pendant» = durante.'
          },
          {
            es: 'Desde que tomo esta medicina, me siento mucho mejor.',
            target: 'Depuis que je prends ce médicament, je me sens beaucoup mieux.',
            words: ['Depuis', 'que', 'je', 'prends', 'ce', 'médicament,', 'je', 'me', 'sens', 'beaucoup', 'mieux.'],
            distractors: ['pris', 'mal'],
            pron: 'De-puí ke ye pran se me-di-ca-mán, ye me san bo-cú mié',
            tip: '«Depuis que» = desde que. «Beaucoup mieux» = mucho mejor.'
          }
        ]
      }
    },
    {
      id: 'a2-telefono', level: 'A2', title: 'Teléfono y banco', icon: '🏦',
      desc: 'Llamar, dejar un recado y sacar dinero: «pourriez-vous…?».',
      words: [
        { w: 'Allô ?', pron: 'A-ló?', es: '¿Bueno? (al contestar)', emoji: '☎️', cw: 'ALLÔ' },
        { w: 'Un message', pron: 'An me-sásh', es: 'Un recado, un mensaje', emoji: '💬', cw: 'MESSAGE' },
        { w: 'Rappeler', pron: 'Ra-pe-lé', es: 'Volver a llamar', emoji: '🔁', cw: 'RAPPELER' },
        { w: 'Le numéro', pron: 'Le nu-me-ró', es: 'El número', emoji: '🔢', cw: 'NUMÉRO' },
        { w: 'La banque', pron: 'La bank', es: 'El banco', emoji: '🏦', cw: 'BANQUE' },
        { w: "Retirer de l'argent", pron: 'Re-ti-ré de lar-yán', es: 'Sacar dinero', emoji: '🏧', cw: 'RETIRER' },
        { w: 'La carte bancaire', pron: 'La cart ban-kér', es: 'La tarjeta del banco', emoji: '💳', cw: 'CARTE' },
        { w: 'Pourriez-vous ?', pron: 'Pu-rié-vu?', es: '¿Podría usted?', emoji: '🙋', cw: 'POURRIEZ' }
      ],
      grammar: {
        title: 'Pedir con cortesía',
        text: [
          '👉 «Pourriez-vous…?» = ¿podría usted…? Es la forma más amable de pedir algo.',
          '👉 «Je voudrais» + verbo = quisiera: je voudrais parler à Madame Dubois.',
          '👉 Al teléfono se contesta «Allô ?», y se pregunta «C’est de la part de qui ?»: ¿de parte de quién?'
        ],
        examples: [
          { t: 'Pourriez-vous parler plus lentement ?', es: '¿Podría hablar más despacio?', pron: 'Pu-rié-vu par-lé plu lant-mán?' },
          { t: "Je voudrais retirer de l'argent.", es: 'Quisiera sacar dinero.', pron: 'Ye vu-dré re-ti-ré de lar-yán' },
          { t: 'Pourriez-vous lui dire de me rappeler ?', es: '¿Podría decirle que me llame?', pron: 'Pu-rié-vu luí dir de me ra-pe-lé?' }
        ]
      },
      reading: {
        title: 'Un problema con la tarjeta',
        fr: "Ce matin, Michel veut retirer de l'argent au distributeur, mais sa carte bancaire ne marche pas. Il appelle la banque. Une dame répond : « Allô, Banque du Centre, bonjour. » Michel explique son problème. La dame lui dit que la carte est bloquée et qu'il doit venir à l'agence avec son passeport. L'après-midi, Michel va à la banque. Le conseiller débloque la carte en cinq minutes. Michel peut enfin retirer son argent.",
        es: 'Esta mañana, Michel quiere sacar dinero del cajero, pero su tarjeta no funciona. Llama al banco. Una señora contesta: «Bueno, Banco del Centro, buenos días». Michel explica su problema. La señora le dice que la tarjeta está bloqueada y que tiene que ir a la sucursal con su pasaporte. En la tarde, Michel va al banco. El asesor desbloquea la tarjeta en cinco minutos. Por fin Michel puede sacar su dinero.',
        questions: [
          { q: '¿Qué problema tiene Michel?', options: ['Su tarjeta no funciona', 'Perdió su pasaporte', 'El banco está cerrado'], answer: 'Su tarjeta no funciona' },
          { q: '¿Qué tiene que llevar al banco?', options: ['Su pasaporte', 'Una foto', 'Mucho dinero'], answer: 'Su pasaporte' },
          { q: '¿Cuánto tarda el asesor?', options: ['Cinco minutos', 'Una hora', 'Dos días'], answer: 'Cinco minutos' }
        ]
      },
      blank: {
        before: 'Je ne comprends pas. Pourriez-vous ', after: ", s'il vous plaît ?",
        options: ['répéter', 'retirer', 'manger'], answer: 'répéter',
        es: 'No entiendo. ¿Podría repetir, por favor?',
        pron: 'Ye ne com-prán pa. Pu-rié-vu re-pe-té, sil vu plé?'
      },
      build: {
        es: 'Quisiera dejar un recado.',
        target: 'Je voudrais laisser un message.',
        words: ['Je', 'voudrais', 'laisser', 'un', 'message.'],
        distractors: ['retirer', 'banque'],
        pron: 'Ye vu-dré le-sé an me-sásh'
      },
      complex: {
        es: 'Mi tarjeta no funciona en el cajero, ¿podría ayudarme, por favor?',
        target: "Ma carte ne marche pas au distributeur, pourriez-vous m'aider, s'il vous plaît ?",
        words: ['Ma', 'carte', 'ne', 'marche', 'pas', 'au', 'distributeur,', 'pourriez-vous', "m'aider,", "s'il", 'vous', 'plaît', '?'],
        distractors: ['message', 'rappeler'],
        pron: 'Ma cart ne marsh pa o dis-tri-bu-tér, pu-rié-vu me-dé, sil vu plé?',
        tip: '«Ça ne marche pas» = no funciona. «Le distributeur» = el cajero automático.'
      },
      conversation: {
        title: 'Llamando a un amigo',
        turns: [
          {
            other: 'Allô ? Oui, bonjour.',
            otherEs: '¿Bueno? Sí, buenos días.',
            otherPron: 'A-ló? Ui, bon-yur',
            options: [
              { t: "Bonjour, je voudrais parler à Monsieur Lefèvre, s'il vous plaît.", es: 'Buenos días, quisiera hablar con el señor Lefèvre, por favor.' },
              { t: 'Je fais du quarante.', es: 'Uso la cuarenta.' },
              { t: "J'ai mal à la gorge.", es: 'Me duele la garganta.' }
            ],
            answer: "Bonjour, je voudrais parler à Monsieur Lefèvre, s'il vous plaît."
          },
          {
            other: "Il n'est pas là. C'est de la part de qui ?",
            otherEs: 'No está. ¿De parte de quién?',
            otherPron: 'Il ne pa la. Se de la par de ki?',
            options: [
              { t: 'Il va pleuvoir demain.', es: 'Mañana va a llover.' },
              { t: 'De la part de Pablo, un ami.', es: 'De parte de Pablo, un amigo.' },
              { t: "Une carafe d'eau, s'il vous plaît.", es: 'Una jarra de agua, por favor.' }
            ],
            answer: 'De la part de Pablo, un ami.'
          },
          {
            other: 'Vous voulez laisser un message ?',
            otherEs: '¿Quiere dejar un recado?',
            otherPron: 'Vu vu-lé le-sé an me-sásh?',
            options: [
              { t: 'Non, je ne prends pas les chaussures.', es: 'No, no me llevo los zapatos.' },
              { t: 'Je suis allé au musée.', es: 'Fui al museo.' },
              { t: 'Oui. Pourriez-vous lui dire de me rappeler ?', pron: 'Uí. Pu-rié-vu luí dir de me ra-pe-lé?', es: 'Sí. ¿Podría decirle que me llame?' }
            ],
            answer: 'Oui. Pourriez-vous lui dire de me rappeler ?'
          }
        ]
      },
      note: "En Francia los números de teléfono se dicen de dos en dos: 06 12 34 56 78 se lee «zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit». Si no le entiende, pida: «Pourriez-vous l'écrire ?» (pu-rié-vu le-crír): ¿podría escribirlo?",
      extra: {
        blanks: [
          {
            before: 'Je vais ', after: ' plus tard.',
            options: ['rappeler', 'retirer', 'reposer'], answer: 'rappeler',
            es: 'Voy a volver a llamar más tarde.',
            pron: 'Ye ve ra-pe-lé plu tar'
          },
          {
            before: 'Quel est votre ', after: ' de téléphone ?',
            options: ['numéro', 'message', 'argent'], answer: 'numéro',
            es: '¿Cuál es su número de teléfono?',
            pron: 'Kel e votr nu-me-ró de te-le-fón?'
          }
        ],
        builds: [
          {
            es: '¿De parte de quién?',
            target: "C'est de la part de qui ?",
            words: ["C'est", 'de', 'la', 'part', 'de', 'qui', '?'],
            distractors: ['où', 'numéro'],
            pron: 'Se de la par de ki?'
          },
          {
            es: 'Quisiera sacar cien euros.',
            target: 'Je voudrais retirer cent euros.',
            words: ['Je', 'voudrais', 'retirer', 'cent', 'euros.'],
            distractors: ['laisser', 'banque'],
            pron: 'Ye vu-dré re-ti-ré san te-ró'
          }
        ],
        complexes: [
          {
            es: 'Si no estoy, deje un recado y le llamo en la noche.',
            target: 'Si je ne suis pas là, laissez un message et je vous rappelle ce soir.',
            words: ['Si', 'je', 'ne', 'suis', 'pas', 'là,', 'laissez', 'un', 'message', 'et', 'je', 'vous', 'rappelle', 'ce', 'soir.'],
            distractors: ['retirer', 'demain'],
            pron: 'Si ye ne suí pa la, le-sé an me-sásh e ye vu ra-pél se suár',
            tip: '«Laissez» = deje (usted). «Je vous rappelle» = le vuelvo a llamar.'
          },
          {
            es: '¿Podría decirme dónde hay un cajero automático, por favor?',
            target: "Pourriez-vous me dire où il y a un distributeur, s'il vous plaît ?",
            words: ['Pourriez-vous', 'me', 'dire', 'où', 'il', 'y', 'a', 'un', 'distributeur,', "s'il", 'vous', 'plaît', '?'],
            distractors: ['banque', 'quand'],
            pron: 'Pu-rié-vu me dir u il i a an dis-tri-bu-tér, sil vu plé?',
            tip: '«Où il y a» = dónde hay. Sirve para preguntar por cualquier cosa.'
          }
        ]
      }
    },
    {
      id: 'a2-invitar', level: 'A2', title: 'Invitar y aceptar', icon: '🎉',
      desc: 'Invitar y decir que sí o que no con amabilidad: «avec plaisir», «désolé».',
      words: [
        { w: 'Tu veux venir ?', pron: 'Tu ve ve-nír?', es: '¿Quieres venir?', emoji: '🙌', cw: 'VENIR' },
        { w: 'Avec plaisir', pron: 'A-vec ple-zír', es: 'Con mucho gusto', emoji: '😄', cw: 'PLAISIR' },
        { w: 'Je ne peux pas', pron: 'Ye ne pe pa', es: 'No puedo', emoji: '🙅', cw: 'PEUX' },
        { w: 'Désolé', pron: 'De-zo-lé', es: 'Lo siento', emoji: '😔', cw: 'DÉSOLÉ' },
        { w: 'Un anniversaire', pron: 'An na-ni-ver-sér', es: 'Un cumpleaños', emoji: '🎂', cw: 'ANNIVERSAIRE' },
        { w: 'Un dîner', pron: 'An di-né', es: 'Una cena', emoji: '🕯️', cw: 'DÎNER' },
        { w: 'On se voit à quelle heure ?', pron: 'On se vua a kel er?', es: '¿A qué hora nos vemos?', emoji: '⏰', cw: 'HEURE' },
        { w: 'À samedi !', pron: 'A sam-dí!', es: '¡Nos vemos el sábado!', emoji: '👋', cw: 'SAMEDI' }
      ],
      grammar: {
        title: '«On» = nosotros, en la plática',
        text: [
          '👉 En la calle casi nadie dice «nous»: dicen «on». On mange = comemos.',
          '👉 «On» va con el verbo como «il»: on va, on fait, on se voit (nos vemos).',
          '👉 Para invitar: «Tu veux…?» (de tú) o «Vous voulez…?» (de usted) y el verbo.'
        ],
        examples: [
          { t: 'On va au cinéma ce soir ?', es: '¿Vamos al cine esta noche?', pron: 'On va o si-ne-má se suár?' },
          { t: 'Vous voulez dîner avec nous samedi ?', es: '¿Quiere cenar con nosotros el sábado?', pron: 'Vu vu-lé di-né a-vec nu sam-dí?' },
          { t: 'Désolé, je ne peux pas, je travaille.', es: 'Lo siento, no puedo, tengo que trabajar.', pron: 'De-zo-lé, ye ne pe pa, ye tra-váy' }
        ]
      },
      reading: {
        title: 'El cumpleaños de Sophie',
        fr: "Samedi, c'est l'anniversaire de Sophie. Elle a soixante ans. Elle invite ses amis à dîner chez elle à vingt heures. Paul et Anne disent : « Avec plaisir ! » Marc ne peut pas venir parce qu'il est en voyage, mais il envoie un message très gentil. Les invités apportent des fleurs, du vin et un gâteau au chocolat. Le soir, tout le monde chante « Joyeux anniversaire ».",
        es: 'El sábado es el cumpleaños de Sophie. Cumple sesenta años. Invita a sus amigos a cenar a su casa a las ocho de la noche. Paul y Anne dicen: «¡Con mucho gusto!». Marc no puede ir porque está de viaje, pero manda un mensaje muy lindo. Los invitados llevan flores, vino y un pastel de chocolate. En la noche todos cantan «Feliz cumpleaños».',
        questions: [
          { q: '¿Cuántos años cumple Sophie?', options: ['Sesenta', 'Cincuenta', 'Setenta'], answer: 'Sesenta' },
          { q: '¿Por qué no va Marc?', options: ['Está de viaje', 'Está enfermo', 'Tiene que trabajar'], answer: 'Está de viaje' },
          { q: '¿Qué llevan los invitados?', options: ['Flores, vino y un pastel', 'Solo un regalo', 'Pan y queso'], answer: 'Flores, vino y un pastel' }
        ]
      },
      blank: {
        before: "Merci pour l'invitation, je viens avec ", after: ' !',
        options: ['plaisir', 'retard', 'soldes'], answer: 'plaisir',
        es: 'Gracias por la invitación, ¡voy con mucho gusto!',
        pron: 'Mer-sí pur lan-vi-ta-sión, ye vián a-vec ple-zír!'
      },
      build: {
        es: 'Lo siento, el sábado no puedo.',
        target: 'Désolé, samedi je ne peux pas.',
        words: ['Désolé,', 'samedi', 'je', 'ne', 'peux', 'pas.'],
        distractors: ['veux', 'venir'],
        pron: 'De-zo-lé, sam-dí ye ne pe pa'
      },
      complex: {
        es: '¿Quieres venir a cenar a la casa el viernes? Vamos a hacer una paella.',
        target: 'Tu veux venir dîner à la maison vendredi ? On va faire une paella.',
        words: ['Tu', 'veux', 'venir', 'dîner', 'à', 'la', 'maison', 'vendredi', '?', 'On', 'va', 'faire', 'une', 'paella.'],
        distractors: ['peux', 'nous'],
        pron: 'Tu ve ve-nír di-né a la me-zón van-dre-dí? On va fer un pa-e-yá',
        tip: '«On va faire» = vamos a hacer. «On» es «nosotros» en la plática.'
      },
      conversation: {
        title: 'Una invitación',
        turns: [
          {
            other: 'Salut ! Tu es libre samedi soir ?',
            otherEs: '¡Hola! ¿Estás libre el sábado en la noche?',
            otherPron: 'Sa-lú! Tu e libr sam-dí suár?',
            options: [
              { t: 'Oui, je suis libre. Pourquoi ?', es: 'Sí, estoy libre. ¿Por qué?' },
              { t: 'Je tousse depuis trois jours.', es: 'Tengo tos desde hace tres días.' },
              { t: 'Ma carte ne marche pas.', es: 'Mi tarjeta no funciona.' }
            ],
            answer: 'Oui, je suis libre. Pourquoi ?'
          },
          {
            other: "C'est mon anniversaire. Tu veux venir dîner ?",
            otherEs: 'Es mi cumpleaños. ¿Quieres venir a cenar?',
            otherPron: 'Se mo na-ni-ver-sér. Tu ve ve-nír di-né?',
            options: [
              { t: 'Il faut se reposer.', es: 'Hay que descansar.' },
              { t: "Avec plaisir ! Qu'est-ce que j'apporte ?", es: '¡Con mucho gusto! ¿Qué llevo?' },
              { t: 'Je fais du quarante.', es: 'Uso la cuarenta.' }
            ],
            answer: "Avec plaisir ! Qu'est-ce que j'apporte ?"
          },
          {
            other: 'Rien du tout ! On se voit à vingt heures.',
            otherEs: '¡Nada! Nos vemos a las ocho.',
            otherPron: 'Rián du tu! On se vua a van ter',
            options: [
              { t: 'Le pantalon est trop grand.', es: 'El pantalón está muy grande.' },
              { t: "J'habitais à la campagne.", es: 'Vivía en el campo.' },
              { t: 'Parfait. À samedi !', pron: 'Par-fé. A sam-dí!', es: 'Perfecto. ¡Nos vemos el sábado!' }
            ],
            answer: 'Parfait. À samedi !'
          }
        ]
      },
      note: "Si lo invitan a cenar a una casa francesa, lleve flores, vino o un postre, y llegue unos diez minutos tarde: llegar antes de la hora se ve un poco raro. Al despedirse se dice: «Merci pour cette belle soirée» (mer-sí pur set bel sua-ré).",
      extra: {
        blanks: [
          {
            before: 'On se ', after: ' à quelle heure ?',
            options: ['voit', 'va', 'fait'], answer: 'voit',
            es: '¿A qué hora nos vemos?',
            pron: 'On se vua a kel er?'
          },
          {
            before: 'Désolé, je ne ', after: ' pas venir ce soir.',
            options: ['peux', 'fais', 'dors'], answer: 'peux',
            es: 'Lo siento, no puedo venir esta noche.',
            pron: 'De-zo-lé, ye ne pe pa ve-nír se suár'
          }
        ],
        builds: [
          {
            es: 'Gracias por esta noche tan bonita.',
            target: 'Merci pour cette belle soirée.',
            words: ['Merci', 'pour', 'cette', 'belle', 'soirée.'],
            distractors: ['matin', 'plaisir'],
            pron: 'Mer-sí pur set bel sua-ré'
          },
          {
            es: 'Vamos a hacer una fiesta para su cumpleaños.',
            target: 'On va faire une fête pour son anniversaire.',
            words: ['On', 'va', 'faire', 'une', 'fête', 'pour', 'son', 'anniversaire.'],
            distractors: ['nous', 'dîner'],
            pron: 'On va fer un fet pur so na-ni-ver-sér'
          }
        ],
        complexes: [
          {
            es: 'Me encantaría ir, pero el domingo como con mi familia.',
            target: "J'aimerais bien venir, mais dimanche je mange avec ma famille.",
            words: ["J'aimerais", 'bien', 'venir,', 'mais', 'dimanche', 'je', 'mange', 'avec', 'ma', 'famille.'],
            distractors: ['peux', 'samedi'],
            pron: 'Ye-me-ré bián ve-nír, me di-mánsh ye mansh a-vec ma fa-míy',
            tip: '«J’aimerais bien» = me encantaría. Es una forma amable de empezar un «no».'
          },
          {
            es: 'Si quieres, podemos vernos en el café antes de la película.',
            target: 'Si tu veux, on peut se voir au café avant le film.',
            words: ['Si', 'tu', 'veux,', 'on', 'peut', 'se', 'voir', 'au', 'café', 'avant', 'le', 'film.'],
            distractors: ['après', 'va'],
            pron: 'Si tu ve, on pe se vuár o ca-fé a-ván le film',
            tip: '«On peut» = podemos. «Se voir» = vernos.'
          }
        ]
      }
    },
    {
      id: 'a2-viajes', level: 'A2', title: 'Viajes que ya hizo', icon: '✈️',
      desc: 'Contar sus viajes: «je suis déjà allé», «je n’ai jamais vu».',
      words: [
        { w: 'Déjà', pron: 'De-yá', es: 'Ya', emoji: '✅', cw: 'DÉJÀ' },
        { w: 'Jamais', pron: 'Ya-mé', es: 'Nunca', emoji: '🚫', cw: 'JAMAIS' },
        { w: "L'avion", pron: 'La-vión', es: 'El avión', emoji: '✈️', cw: 'AVION' },
        { w: "J'y suis allé", pron: 'Yi suí za-lé', es: 'Fui allá', emoji: '📍', cw: 'ALLÉ' },
        { w: 'Le voyage', pron: 'Le vua-yásh', es: 'El viaje', emoji: '🗺️', cw: 'VOYAGE' },
        { w: 'Un souvenir', pron: 'An suv-nír', es: 'Un recuerdo', emoji: '🎁', cw: 'SOUVENIR' },
        { w: 'La plage', pron: 'La plash', es: 'La playa', emoji: '🏖️', cw: 'PLAGE' },
        { w: 'Le pays', pron: 'Le pe-í', es: 'El país', emoji: '🌍', cw: 'PAYS' }
      ],
      grammar: {
        title: '«Ya», «nunca» y «allá»',
        text: [
          '👉 «Déjà» = ya: je suis déjà allé en France (ya fui a Francia).',
          '👉 «Ne… jamais» = nunca, alrededor del verbo: je ne suis jamais allé au Japon.',
          '👉 «Y» = allá, para no repetir el lugar: Paris ? J’y suis allé deux fois.'
        ],
        examples: [
          { t: 'Vous êtes déjà allé en Italie ?', es: '¿Ya ha ido a Italia?', pron: 'Vu zet de-yá a-lé an ni-ta-lí?' },
          { t: "Je n'ai jamais pris l'avion.", es: 'Nunca me he subido a un avión.', pron: 'Ye ne ya-mé pri la-vión' },
          { t: "Rome ? J'y suis allé il y a dix ans.", es: '¿Roma? Fui allá hace diez años.', pron: 'Rom? Yi suí za-lé il i a di zan' }
        ]
      },
      reading: {
        title: 'Los viajes de Claude',
        fr: "Claude adore voyager. Il est déjà allé dans beaucoup de pays : en Espagne, au Maroc et au Canada. Au Canada, il a vu des lacs immenses et il a parlé français avec les Québécois. Mais il n'est jamais allé en Amérique du Sud. L'année prochaine, il va visiter le Pérou avec son frère. Dans son salon, il y a une étagère pleine de souvenirs : des photos, des cartes postales et un petit bateau.",
        es: 'A Claude le encanta viajar. Ya ha ido a muchos países: a España, a Marruecos y a Canadá. En Canadá vio lagos enormes y habló francés con los quebequenses. Pero nunca ha ido a Sudamérica. El próximo año va a visitar Perú con su hermano. En su sala hay un estante lleno de recuerdos: fotos, postales y un barquito.',
        questions: [
          { q: '¿En qué país habló francés Claude?', options: ['En Canadá', 'En España', 'En Perú'], answer: 'En Canadá' },
          { q: '¿Adónde no ha ido nunca?', options: ['A Sudamérica', 'A Marruecos', 'A Canadá'], answer: 'A Sudamérica' },
          { q: '¿Con quién va a ir a Perú?', options: ['Con su hermano', 'Con su esposa', 'Solo'], answer: 'Con su hermano' }
        ]
      },
      blank: {
        before: 'Je ne suis ', after: ' allé en Chine.',
        options: ['jamais', 'déjà', 'souvent'], answer: 'jamais',
        es: 'Nunca he ido a China.',
        pron: 'Ye ne suí ya-mé a-lé an shin'
      },
      build: {
        es: '¿Ya ha ido a París?',
        target: 'Vous êtes déjà allé à Paris ?',
        words: ['Vous', 'êtes', 'déjà', 'allé', 'à', 'Paris', '?'],
        distractors: ['jamais', 'avez'],
        pron: 'Vu zet de-yá a-lé a Pa-rí?'
      },
      complex: {
        es: 'El verano pasado fuimos a la playa y compré recuerdos para mis nietos.',
        target: "L'été dernier, nous sommes allés à la plage et j'ai acheté des souvenirs pour mes petits-enfants.",
        words: ["L'été", 'dernier,', 'nous', 'sommes', 'allés', 'à', 'la', 'plage', 'et', "j'ai", 'acheté', 'des', 'souvenirs', 'pour', 'mes', 'petits-enfants.'],
        distractors: ['avons', 'jamais'],
        pron: 'Le-té der-nié, nu som za-lé a la plash e ye ash-té de suv-nír pur me pe-tí zan-fán',
        tip: '«Nous sommes allés» = fuimos. «J’ai acheté» = compré.'
      },
      conversation: {
        title: 'Platicando de viajes',
        turns: [
          {
            other: 'Vous êtes déjà venu en France ?',
            otherEs: '¿Ya había venido a Francia?',
            otherPron: 'Vu zet de-yá ve-nú an Frans?',
            options: [
              { t: 'Oui, je suis déjà venu une fois, il y a dix ans.', es: 'Sí, ya vine una vez, hace diez años.' },
              { t: "Je voudrais retirer de l'argent.", es: 'Quisiera sacar dinero.' },
              { t: "Il faut boire de l'eau.", es: 'Hay que tomar agua.' }
            ],
            answer: 'Oui, je suis déjà venu une fois, il y a dix ans.'
          },
          {
            other: "Et qu'est-ce que vous avez visité ?",
            otherEs: '¿Y qué visitó?',
            otherPron: 'E kés-ke vu za-vé vi-zi-té?',
            options: [
              { t: 'Je fais du quarante.', es: 'Uso la cuarenta.' },
              { t: "J'ai visité Paris et j'ai vu la tour Eiffel.", es: 'Visité París y vi la Torre Eiffel.' },
              { t: 'On se voit à huit heures.', es: 'Nos vemos a las ocho.' }
            ],
            answer: "J'ai visité Paris et j'ai vu la tour Eiffel."
          },
          {
            other: 'Et la Provence, vous connaissez ?',
            otherEs: '¿Y la Provenza, la conoce?',
            otherPron: 'E la Pro-váns, vu co-ne-sé?',
            options: [
              { t: 'Oui, il va pleuvoir.', es: 'Sí, va a llover.' },
              { t: "Un croissant, s'il vous plaît.", es: 'Un croissant, por favor.' },
              { t: "Non, je n'y suis jamais allé. J'aimerais bien !", pron: 'Non, ye ni suí ya-mé za-lé. Yem-ré bián!', es: 'No, nunca he ido. ¡Me encantaría!' }
            ],
            answer: "Non, je n'y suis jamais allé. J'aimerais bien !"
          }
        ]
      },
      note: "Para decir «hace diez años», en francés se dice «il y a dix ans» (il i a di zan). Y cuando alguien regresa de viaje, se pregunta: «Alors, c'était comment ?» (a-lór, se-té co-mán): ¿y qué tal estuvo?",
      extra: {
        blanks: [
          {
            before: "Paris ? J'", after: ' suis allé deux fois.',
            options: ['y', 'en', 'le'], answer: 'y',
            es: '¿París? Fui allá dos veces.',
            pron: 'Pa-rí? Yi suí za-lé de fuá'
          },
          {
            before: 'Nous avons pris le ', after: ' pour aller à Lyon.',
            options: ['train', 'pays', 'souvenir'], answer: 'train',
            es: 'Tomamos el tren para ir a Lyon.',
            pron: 'Nu za-vón pri le tran pur a-lé a Lión'
          }
        ],
        builds: [
          {
            es: 'Nunca he visto el mar del Norte.',
            target: "Je n'ai jamais vu la mer du Nord.",
            words: ['Je', "n'ai", 'jamais', 'vu', 'la', 'mer', 'du', 'Nord.'],
            distractors: ['déjà', 'suis'],
            pron: 'Ye ne ya-mé vu la mer du nor'
          },
          {
            es: '¿Y qué tal estuvo?',
            target: "Alors, c'était comment ?",
            words: ['Alors,', "c'était", 'comment', '?'],
            distractors: ['où', 'jamais'],
            pron: 'A-lór, se-té co-mán?'
          }
        ],
        complexes: [
          {
            es: 'Hace cinco años visité Montreal y hablé francés todos los días.',
            target: "Il y a cinq ans, j'ai visité Montréal et j'ai parlé français tous les jours.",
            words: ['Il', 'y', 'a', 'cinq', 'ans,', "j'ai", 'visité', 'Montréal', 'et', "j'ai", 'parlé', 'français', 'tous', 'les', 'jours.'],
            distractors: ['suis', 'jamais'],
            pron: 'Il i a san kan, ye vi-zi-té Mon-re-ál e ye par-lé fran-sé tu le yur',
            tip: '«Il y a cinq ans» = hace cinco años. «Tous les jours» = todos los días.'
          },
          {
            es: 'Ya he ido a España, pero nunca he ido a Portugal.',
            target: 'Je suis déjà allé en Espagne, mais je ne suis jamais allé au Portugal.',
            words: ['Je', 'suis', 'déjà', 'allé', 'en', 'Espagne,', 'mais', 'je', 'ne', 'suis', 'jamais', 'allé', 'au', 'Portugal.'],
            distractors: ['ai', 'souvent'],
            pron: 'Ye suí de-yá a-lé an nes-páñ, me ye ne suí ya-mé a-lé o Por-tu-gál',
            tip: 'Los países femeninos llevan «en» (en Espagne); los masculinos, «au» (au Portugal).'
          }
        ]
      }
    },
    {
      id: 'a2-casa', level: 'A2', title: 'La casa y los vecinos', icon: '🏡',
      desc: 'Comparar y describir: «plus grand que», «moins cher», «le meilleur».',
      words: [
        { w: 'Plus grand que', pron: 'Plu gran ke', es: 'Más grande que', emoji: '➕', cw: 'PLUS' },
        { w: 'Moins cher', pron: 'Muán sher', es: 'Más barato', emoji: '➖', cw: 'MOINS' },
        { w: 'Aussi beau que', pron: 'O-sí bo ke', es: 'Tan bonito como', emoji: '🟰', cw: 'AUSSI' },
        { w: 'Le meilleur', pron: 'Le me-yér', es: 'El mejor', emoji: '🏆', cw: 'MEILLEUR' },
        { w: 'Le voisin', pron: 'Le vua-zán', es: 'El vecino', emoji: '🧑‍🤝‍🧑', cw: 'VOISIN' },
        { w: "L'appartement", pron: 'La-par-te-mán', es: 'El departamento', emoji: '🏢', cw: 'APPARTEMENT' },
        { w: 'Le quartier', pron: 'Le car-tié', es: 'El barrio, la colonia', emoji: '🏘️', cw: 'QUARTIER' },
        { w: 'Calme', pron: 'Calm', es: 'Tranquilo', emoji: '🌙', cw: 'CALME' }
      ],
      grammar: {
        title: 'Comparar: «plus», «moins», «aussi»',
        text: [
          '👉 «Plus… que» = más… que: ma maison est plus grande que la tienne.',
          '👉 «Moins… que» = menos… que, y «aussi… que» = tan… como.',
          '👉 Ojo: con «bon» no se dice «plus bon», sino «meilleur» (mejor). Le pain ici est meilleur.'
        ],
        examples: [
          { t: 'Mon quartier est plus calme que le centre.', es: 'Mi colonia es más tranquila que el centro.', pron: 'Mon car-tié e plu calm ke le santr' },
          { t: "Cet appartement est moins cher que l'autre.", es: 'Este departamento es más barato que el otro.', pron: 'Se ta-par-te-mán e muán sher ke lotr' },
          { t: 'Le café de Madame Roux est le meilleur du quartier.', es: 'El café de la señora Roux es el mejor de la colonia.', pron: 'Le ca-fé de ma-dám Ru e le me-yér du car-tié' }
        ]
      },
      reading: {
        title: 'El nuevo departamento de Hélène',
        fr: "Hélène a déménagé le mois dernier. Son nouvel appartement est plus petit que sa vieille maison, mais il est plus lumineux et moins cher. Le quartier est très calme. En bas, il y a une boulangerie : pour Hélène, c'est la meilleure de la ville. Sa voisine, Madame Petit, est très gentille. Elle arrose les plantes d'Hélène quand elle part en voyage. Le samedi, elles prennent un café ensemble.",
        es: 'Hélène se mudó el mes pasado. Su nuevo departamento es más chico que su casa vieja, pero tiene más luz y es más barato. La colonia es muy tranquila. Abajo hay una panadería: para Hélène es la mejor de la ciudad. Su vecina, la señora Petit, es muy amable. Riega las plantas de Hélène cuando ella sale de viaje. Los sábados toman un café juntas.',
        questions: [
          { q: '¿Cómo es el departamento comparado con la casa?', options: ['Más chico pero con más luz', 'Más grande y más caro', 'Igual de grande'], answer: 'Más chico pero con más luz' },
          { q: '¿Qué hay abajo del edificio?', options: ['Una panadería', 'Un banco', 'Una farmacia'], answer: 'Una panadería' },
          { q: '¿Qué hace la vecina cuando Hélène viaja?', options: ['Riega sus plantas', 'Cuida a su perro', 'Recoge su correo'], answer: 'Riega sus plantas' }
        ]
      },
      blank: {
        before: 'Le pain de cette boulangerie est ', after: ' que le pain du supermarché.',
        options: ['meilleur', 'moins', 'aussi'], answer: 'meilleur',
        es: 'El pan de esta panadería es mejor que el del súper.',
        pron: 'Le pan de set bu-lan-ye-rí e me-yér ke le pan du su-per-mar-shé'
      },
      build: {
        es: 'Mi colonia es muy tranquila.',
        target: 'Mon quartier est très calme.',
        words: ['Mon', 'quartier', 'est', 'très', 'calme.'],
        distractors: ['plus', 'voisin'],
        pron: 'Mon car-tié e tre calm'
      },
      complex: {
        es: 'El departamento es más chico que la casa, pero es más barato y está más cerca del centro.',
        target: "L'appartement est plus petit que la maison, mais il est moins cher et plus près du centre.",
        words: ["L'appartement", 'est', 'plus', 'petit', 'que', 'la', 'maison,', 'mais', 'il', 'est', 'moins', 'cher', 'et', 'plus', 'près', 'du', 'centre.'],
        distractors: ['aussi', 'meilleur'],
        pron: 'La-par-te-mán e plu pe-tí ke la me-zón, me il e muán sher e plu pre du santr',
        tip: '«Près de» = cerca de. «Du» es «de» + «le».'
      },
      conversation: {
        title: 'Con la vecina nueva',
        turns: [
          {
            other: "Bonjour ! Je suis votre nouvelle voisine, j'habite au troisième.",
            otherEs: '¡Buenos días! Soy su nueva vecina, vivo en el tercer piso.',
            otherPron: 'Bon-yur! Ye suí votr nu-vél vua-zín, ya-bít o trua-ziém',
            options: [
              { t: "Enchanté ! Bienvenue dans l'immeuble.", es: '¡Mucho gusto! Bienvenida al edificio.' },
              { t: 'Je ne peux pas, désolé.', es: 'No puedo, lo siento.' },
              { t: 'Ma carte ne marche pas.', es: 'Mi tarjeta no funciona.' }
            ],
            answer: "Enchanté ! Bienvenue dans l'immeuble."
          },
          {
            other: 'Le quartier est agréable ?',
            otherEs: '¿La colonia es agradable?',
            otherPron: 'Le car-tié e ta-gre-ábl?',
            options: [
              { t: "J'ai acheté des souvenirs.", es: 'Compré recuerdos.' },
              { t: 'Oui, il est calme et plus sûr que le centre.', es: 'Sí, es tranquila y más segura que el centro.' },
              { t: 'Il faut se reposer.', es: 'Hay que descansar.' }
            ],
            answer: 'Oui, il est calme et plus sûr que le centre.'
          },
          {
            other: 'Et où est la meilleure boulangerie ?',
            otherEs: '¿Y dónde está la mejor panadería?',
            otherPron: 'E u e la me-yér bu-lan-ye-rí?',
            options: [
              { t: 'Je suis allé à la plage.', es: 'Fui a la playa.' },
              { t: 'Trois fois par jour.', es: 'Tres veces al día.' },
              { t: 'Juste à côté, à droite. Le pain est délicieux.', pron: 'Yust a co-té, a druát. Le pan e de-li-sié.', es: 'Aquí junto, a la derecha. El pan es delicioso.' }
            ],
            answer: 'Juste à côté, à droite. Le pain est délicieux.'
          }
        ]
      },
      note: "En los edificios franceses el «rez-de-chaussée» (red-shó-sé) es la planta baja, y el «premier étage» ya es lo que nosotros llamamos segundo piso. Entre vecinos siempre se saluda en el elevador: «Bonjour, madame», «Bonsoir, monsieur».",
      extra: {
        blanks: [
          {
            before: 'Ma rue est ', after: ' calme que la vôtre.',
            options: ['aussi', 'meilleur', 'voisin'], answer: 'aussi',
            es: 'Mi calle es tan tranquila como la suya.',
            pron: 'Ma ru e to-sí calm ke la votr'
          },
          {
            before: 'Mon ', after: ' arrose mes plantes quand je pars.',
            options: ['voisin', 'quartier', 'appartement'], answer: 'voisin',
            es: 'Mi vecino riega mis plantas cuando me voy.',
            pron: 'Mon vua-zán a-róz me plant kan ye par'
          }
        ],
        builds: [
          {
            es: 'Este departamento es más caro.',
            target: 'Cet appartement est plus cher.',
            words: ['Cet', 'appartement', 'est', 'plus', 'cher.'],
            distractors: ['moins', 'meilleur'],
            pron: 'Se ta-par-te-mán e plu sher'
          },
          {
            es: 'Este es el mejor café de la colonia.',
            target: "C'est le meilleur café du quartier.",
            words: ["C'est", 'le', 'meilleur', 'café', 'du', 'quartier.'],
            distractors: ['plus', 'voisin'],
            pron: 'Se le me-yér ca-fé du car-tié'
          }
        ],
        complexes: [
          {
            es: 'Mis vecinos son muy amables y siempre me saludan en el elevador.',
            target: "Mes voisins sont très gentils et ils me disent toujours bonjour dans l'ascenseur.",
            words: ['Mes', 'voisins', 'sont', 'très', 'gentils', 'et', 'ils', 'me', 'disent', 'toujours', 'bonjour', 'dans', "l'ascenseur."],
            distractors: ['plus', 'jamais'],
            pron: 'Me vua-zán son tre yan-tí e il me diz tu-yúr bon-yur dan la-san-sér',
            tip: '«Toujours» = siempre. «Ils me disent bonjour» = me saludan.'
          },
          {
            es: 'Prefiero vivir en una colonia tranquila, aunque esté más lejos del centro.',
            target: "Je préfère habiter dans un quartier calme, même si c'est plus loin du centre.",
            words: ['Je', 'préfère', 'habiter', 'dans', 'un', 'quartier', 'calme,', 'même', 'si', "c'est", 'plus', 'loin', 'du', 'centre.'],
            distractors: ['moins', 'près'],
            pron: 'Ye pre-fér a-bi-té dan zan car-tié calm, mem si se plu luán du santr',
            tip: '«Même si» = aunque. «Loin de» = lejos de.'
          }
        ]
      }
    },
    {
      id: 'a2-repaso', level: 'A2', title: 'Repaso: una semana en Lyon', icon: '⭐',
      desc: 'Repaso del nivel: el pasado, el «antes», los planes y las comparaciones, todo junto.',
      words: [
        { w: 'La semaine dernière', pron: 'La se-mén der-niér', es: 'La semana pasada', emoji: '⏮️', cw: 'DERNIÈRE' },
        { w: 'Bientôt', pron: 'Bian-tó', es: 'Pronto', emoji: '⏩', cw: 'BIENTÔT' },
        { w: 'Avant', pron: 'A-ván', es: 'Antes', emoji: '⬅️', cw: 'AVANT' },
        { w: 'Maintenant', pron: 'Mant-nán', es: 'Ahora', emoji: '🕐', cw: 'MAINTENANT' },
        { w: 'Plus tard', pron: 'Plu tar', es: 'Más tarde', emoji: '⏳', cw: 'TARD' },
        { w: 'Une fois', pron: 'Un fuá', es: 'Una vez', emoji: '1️⃣', cw: 'FOIS' },
        { w: "D'habitude", pron: 'Da-bi-túd', es: 'Normalmente', emoji: '🔁', cw: 'HABITUDE' },
        { w: 'Ensuite', pron: 'An-suít', es: 'Después, luego', emoji: '➡️', cw: 'ENSUITE' }
      ],
      grammar: {
        title: 'Tres tiempos para contar su vida',
        text: [
          '👉 Lo que pasó una vez: «j’ai visité», «je suis allé».',
          '👉 Cómo era o qué hacía seguido: «j’habitais», «c’était».',
          '👉 Lo que va a hacer: «je vais partir», «on va manger».'
        ],
        examples: [
          { t: "Avant, j'habitais à Paris.", es: 'Antes vivía en París.', pron: 'A-ván, ya-bi-té a Pa-rí' },
          { t: 'La semaine dernière, je suis allé à Lyon.', es: 'La semana pasada fui a Lyon.', pron: 'La se-mén der-niér, ye suí za-lé a Lión' },
          { t: 'Bientôt, je vais rentrer au Mexique.', es: 'Pronto voy a regresar a México.', pron: 'Bian-tó, ye ve ran-tré o Mec-síc' }
        ]
      },
      reading: {
        title: 'Una semana en Lyon',
        fr: "La semaine dernière, Antoine est allé à Lyon pour voir son vieil ami Bernard. Quand ils étaient jeunes, ils travaillaient ensemble dans une imprimerie. Lyon a beaucoup changé : avant, la ville était plus grise ; maintenant, elle est plus belle et plus propre. Ils ont mangé dans un bouchon, un petit restaurant typique, et ils ont parlé du bon vieux temps. Bientôt, Bernard va venir au Mexique. Antoine va lui montrer sa ville.",
        es: 'La semana pasada, Antoine fue a Lyon a ver a su viejo amigo Bernard. Cuando eran jóvenes, trabajaban juntos en una imprenta. Lyon ha cambiado mucho: antes la ciudad era más gris; ahora es más bonita y más limpia. Comieron en un «bouchon», un restaurantito típico, y platicaron de los buenos tiempos. Pronto Bernard va a ir a México. Antoine le va a enseñar su ciudad.',
        questions: [
          { q: '¿Dónde trabajaban juntos Antoine y Bernard?', options: ['En una imprenta', 'En un banco', 'En un restaurante'], answer: 'En una imprenta' },
          { q: '¿Cómo es Lyon ahora?', options: ['Más bonita y más limpia', 'Más gris', 'Igual que antes'], answer: 'Más bonita y más limpia' },
          { q: '¿Qué va a pasar pronto?', options: ['Bernard va a ir a México', 'Antoine se va a mudar a Lyon', 'Van a abrir un restaurante'], answer: 'Bernard va a ir a México' }
        ]
      },
      blank: {
        before: 'Avant, je ', after: ' dans une imprimerie.',
        options: ['travaillais', 'travaillerai', 'travaille'], answer: 'travaillais',
        es: 'Antes trabajaba en una imprenta.',
        pron: 'A-ván, ye tra-va-yé dan zu-nan-pri-me-rí'
      },
      build: {
        es: 'Normalmente tomo un café en la mañana.',
        target: "D'habitude, je prends un café le matin.",
        words: ["D'habitude,", 'je', 'prends', 'un', 'café', 'le', 'matin.'],
        distractors: ['pris', 'soir'],
        pron: 'Da-bi-túd, ye pran an ca-fé le ma-tán'
      },
      complex: {
        es: 'Antes vivía en el centro, pero ahora vivo en una colonia más tranquila.',
        target: "Avant, j'habitais dans le centre, mais maintenant j'habite dans un quartier plus calme.",
        words: ['Avant,', "j'habitais", 'dans', 'le', 'centre,', 'mais', 'maintenant', "j'habite", 'dans', 'un', 'quartier', 'plus', 'calme.'],
        distractors: ['habiterai', 'moins'],
        pron: 'A-ván, ya-bi-té dan le santr, me mant-nán ya-bít dan zan car-tié plu calm',
        tip: '«J’habitais» (antes) y «j’habite» (ahora): unas letras cambian el tiempo.'
      },
      conversation: {
        title: 'Con un viejo amigo',
        turns: [
          {
            other: "Ça fait longtemps ! Qu'est-ce que tu as fait cette année ?",
            otherEs: '¡Cuánto tiempo! ¿Qué hiciste este año?',
            otherPron: 'Sa fe lon-tán! Kés-ke tu a fe se-ta-né?',
            options: [
              { t: "J'ai commencé à apprendre le français !", es: '¡Empecé a aprender francés!' },
              { t: 'Je fais du quarante.', es: 'Uso la cuarenta.' },
              { t: 'Trois fois par jour.', es: 'Tres veces al día.' }
            ],
            answer: "J'ai commencé à apprendre le français !"
          },
          {
            other: 'Bravo ! Et avant, tu parlais déjà un peu français ?',
            otherEs: '¡Bravo! ¿Y antes ya hablabas un poco de francés?',
            otherPron: 'Bra-vó! E a-ván, tu par-lé de-yá an pe fran-sé?',
            options: [
              { t: 'Oui, il va pleuvoir.', es: 'Sí, va a llover.' },
              { t: 'Non, avant je ne parlais pas du tout.', es: 'No, antes no hablaba nada.' },
              { t: 'Désolé, ma carte ne marche pas.', es: 'Lo siento, mi tarjeta no funciona.' }
            ],
            answer: 'Non, avant je ne parlais pas du tout.'
          },
          {
            other: 'Et maintenant, quels sont tes projets ?',
            otherEs: '¿Y ahora qué planes tienes?',
            otherPron: 'E mant-nán, kel son te pro-yé?',
            options: [
              { t: "J'ai mal à la gorge.", es: 'Me duele la garganta.' },
              { t: 'Le pantalon est trop grand.', es: 'El pantalón está muy grande.' },
              { t: 'Je vais continuer et bientôt je vais visiter la France.', pron: 'Ye ve con-ti-nué e bian-tó ye ve vi-zi-té la Frans.', es: 'Voy a seguir y pronto voy a visitar Francia.' }
            ],
            answer: 'Je vais continuer et bientôt je vais visiter la France.'
          }
        ]
      },
      note: "¡Terminar el nivel A2 es un gran logro! Con lo que ya sabe puede contar su vida, hablar de sus planes y resolver lo del día a día en Francia. Los franceses dicen: «Petit à petit, l'oiseau fait son nid» (pe-tí ta pe-tí, lua-zó fe son ni): poco a poco, el pájaro hace su nido.",
      extra: {
        blanks: [
          {
            before: "Quand j'étais jeune, c'", after: ' différent.',
            options: ['était', 'est', 'sera'], answer: 'était',
            es: 'Cuando era joven, todo era diferente.',
            pron: 'Kan ye-té yen, se-té di-fe-rán'
          },
          {
            before: 'Demain, nous ', after: ' visiter le vieux Lyon.',
            options: ['allons', 'sommes', 'avons'], answer: 'allons',
            es: 'Mañana vamos a visitar el Lyon antiguo.',
            pron: 'De-mán, nu za-lón vi-zi-té le vie Lión'
          }
        ],
        builds: [
          {
            es: 'Una vez fui a Lyon.',
            target: 'Une fois, je suis allé à Lyon.',
            words: ['Une', 'fois,', 'je', 'suis', 'allé', 'à', 'Lyon.'],
            distractors: ['ai', 'vais'],
            pron: 'Un fuá, ye suí za-lé a Lión'
          },
          {
            es: 'Luego vamos a comer en un restaurantito.',
            target: 'Ensuite, on va manger dans un petit restaurant.',
            words: ['Ensuite,', 'on', 'va', 'manger', 'dans', 'un', 'petit', 'restaurant.'],
            distractors: ['a', 'mangé'],
            pron: 'An-suít, on va man-yé dan zan pe-tí res-to-rán'
          }
        ],
        complexes: [
          {
            es: 'La semana pasada visité a mi amigo, y el próximo mes él va a venir a mi casa.',
            target: "La semaine dernière, j'ai rendu visite à mon ami, et le mois prochain il va venir chez moi.",
            words: ['La', 'semaine', 'dernière,', "j'ai", 'rendu', 'visite', 'à', 'mon', 'ami,', 'et', 'le', 'mois', 'prochain', 'il', 'va', 'venir', 'chez', 'moi.'],
            distractors: ['suis', 'avant'],
            pron: 'La se-mén der-niér, ye ran-dú vi-zít a mo na-mí, e le muá pro-shán il va ve-nír she muá',
            tip: '«Rendre visite à» = visitar a una persona. «J’ai rendu visite» = visité.'
          },
          {
            es: 'Antes la ciudad era más gris, pero ahora es la más bonita de la región.',
            target: "Avant, la ville était plus grise, mais maintenant c'est la plus belle de la région.",
            words: ['Avant,', 'la', 'ville', 'était', 'plus', 'grise,', 'mais', 'maintenant', "c'est", 'la', 'plus', 'belle', 'de', 'la', 'région.'],
            distractors: ['moins', 'sera'],
            pron: 'A-ván, la vil e-té plu gríz, me mant-nán se la plu bel de la re-yión',
            tip: '«La plus belle» = la más bonita. «Plus» sirve para comparar y para decir «la más».'
          }
        ]
      }
    },
    {
      id: 'b1-opinar', level: 'B1', title: 'Dar su opinión', icon: '💭',
      desc: 'Opinar y ver los dos lados: «je trouve que», «d’un côté…».',
      words: [
        { w: 'Je pense que', pron: 'Ye pans ke', es: 'Pienso que', emoji: '🧠', cw: 'PENSE' },
        { w: 'Je trouve que', pron: 'Ye truv ke', es: 'Me parece que', emoji: '👀', cw: 'TROUVE' },
        { w: 'Ça dépend', pron: 'Sa de-pán', es: 'Depende', emoji: '⚖️', cw: 'DÉPEND' },
        { w: "D'un côté", pron: 'Dan co-té', es: 'Por un lado', emoji: '👈', cw: 'CÔTÉ' },
        { w: "De l'autre côté", pron: 'De lotr co-té', es: 'Por otro lado', emoji: '👉', cw: 'AUTRE' },
        { w: 'Il est vrai que', pron: 'Il e vre ke', es: 'Es cierto que', emoji: '✔️', cw: 'VRAI' },
        { w: 'Je ne crois pas', pron: 'Ye ne crua pa', es: 'No creo', emoji: '🙅', cw: 'CROIS' },
        { w: 'Le point de vue', pron: 'Le puán de vu', es: 'El punto de vista', emoji: '🔭', cw: 'POINT' }
      ],
      grammar: {
        title: 'Opinar sin pelear',
        text: [
          '👉 «Je pense que…» o «Je trouve que…» y luego la idea: je trouve que c’est cher.',
          '👉 Para ver los dos lados: «d’un côté…, de l’autre côté…».',
          '👉 Para no estar de acuerdo con cortesía: «Je comprends, mais…» o «Je ne crois pas».'
        ],
        examples: [
          { t: 'Je trouve que la ville est trop bruyante.', es: 'Me parece que la ciudad es demasiado ruidosa.', pron: 'Ye truv ke la vil e tro brui-yánt' },
          { t: "D'un côté, c'est pratique ; de l'autre côté, c'est cher.", es: 'Por un lado es práctico; por otro lado, es caro.', pron: 'Dan co-té, se prac-tíc; de lotr co-té, se sher' },
          { t: "Je comprends, mais je ne suis pas d'accord.", es: 'Entiendo, pero no estoy de acuerdo.', pron: 'Ye com-prán, me ye ne suí pa da-cór' }
        ]
      },
      reading: {
        title: '¿Coches en el centro?',
        fr: "Dans le journal, on pose une question : faut-il interdire les voitures dans le centre-ville ? Monsieur Blanc pense que oui. Il trouve que l'air est plus propre et que les rues sont plus calmes sans voitures. Madame Garnier n'est pas d'accord. Elle a soixante-dix ans et elle ne peut pas marcher longtemps. « D'un côté, je comprends, dit-elle, mais de l'autre côté, comment est-ce que je vais faire mes courses ? » Pour elle, il faut plus de bus avant d'interdire les voitures.",
        es: 'En el periódico hacen una pregunta: ¿hay que prohibir los coches en el centro? El señor Blanc piensa que sí. Le parece que el aire está más limpio y que las calles son más tranquilas sin coches. La señora Garnier no está de acuerdo. Tiene setenta años y no puede caminar mucho tiempo. «Por un lado, entiendo —dice—, pero por otro lado, ¿cómo voy a hacer mis compras?». Para ella, hacen falta más autobuses antes de prohibir los coches.',
        questions: [
          { q: '¿Qué piensa el señor Blanc?', options: ['Que hay que prohibir los coches en el centro', 'Que hacen falta más coches', 'Que los autobuses son caros'], answer: 'Que hay que prohibir los coches en el centro' },
          { q: '¿Por qué no está de acuerdo la señora Garnier?', options: ['No puede caminar mucho', 'No le gustan los autobuses', 'Vive lejos de la ciudad'], answer: 'No puede caminar mucho' },
          { q: '¿Qué pide ella?', options: ['Más autobuses', 'Más estacionamientos', 'Calles más anchas'], answer: 'Más autobuses' }
        ]
      },
      blank: {
        before: "À mon avis, c'est une bonne idée. Et vous, qu'est-ce que vous en ", after: ' ?',
        options: ['pensez', 'dépendez', 'croyez'], answer: 'pensez',
        es: 'En mi opinión, es una buena idea. ¿Y usted qué opina?',
        pron: 'A mon na-ví, se tun bon i-dé. E vu, kés-ke vu zan pan-sé?'
      },
      build: {
        es: 'Me parece que esta película es muy larga.',
        target: 'Je trouve que ce film est très long.',
        words: ['Je', 'trouve', 'que', 'ce', 'film', 'est', 'très', 'long.'],
        distractors: ['longue', 'sont'],
        pron: 'Ye truv ke se film e tre lon'
      },
      complex: {
        es: 'Por un lado la vida en el campo es tranquila, pero por otro lado todo está lejos.',
        target: "D'un côté, la vie à la campagne est calme, mais de l'autre côté, tout est loin.",
        words: ["D'un", 'côté,', 'la', 'vie', 'à', 'la', 'campagne', 'est', 'calme,', 'mais', 'de', "l'autre", 'côté,', 'tout', 'est', 'loin.'],
        distractors: ['près', 'sont'],
        pron: 'Dan co-té, la vi a la can-páñ e calm, me de lotr co-té, tu te luán',
        tip: '«Tout est loin» = todo está lejos. «Tout» suena «tu».'
      },
      conversation: {
        title: 'En la sobremesa',
        turns: [
          {
            other: 'Tu as vu ? Ils veulent fermer la petite gare du village.',
            otherEs: '¿Ya viste? Quieren cerrar la estación del pueblo.',
            otherPron: 'Tu a vu? Il vel fer-mé la pe-tít gar du vi-lásh',
            options: [
              { t: "Je trouve que c'est dommage. Elle est très utile.", es: 'Me parece una lástima. Es muy útil.' },
              { t: 'Je fais du quarante.', es: 'Uso la cuarenta.' },
              { t: 'Il y a un problème avec ma carte.', es: 'Hay un problema con mi tarjeta.' }
            ],
            answer: "Je trouve que c'est dommage. Elle est très utile."
          },
          {
            other: 'Oui, mais elle coûte cher et peu de gens la prennent.',
            otherEs: 'Sí, pero cuesta mucho y poca gente la usa.',
            otherPron: 'Ui, me el cut sher e pe de yan la pren',
            options: [
              { t: 'Je vais partir en vacances.', es: 'Me voy a ir de vacaciones.' },
              { t: "C'est vrai, mais pour les personnes âgées, c'est important.", es: 'Es cierto, pero para las personas mayores es importante.' },
              { t: "Un kilo de poires, s'il vous plaît.", es: 'Un kilo de peras, por favor.' }
            ],
            answer: "C'est vrai, mais pour les personnes âgées, c'est important."
          },
          {
            other: "Alors, à ton avis, qu'est-ce qu'il faut faire ?",
            otherEs: 'Entonces, en tu opinión, ¿qué hay que hacer?',
            otherPron: 'A-lór, a ton na-ví, kés-kil fo fer?',
            options: [
              { t: "J'ai mal au dos.", es: 'Me duele la espalda.' },
              { t: 'Le dessert, merci.', es: 'El postre, gracias.' },
              { t: 'Il faut garder la gare et ajouter des trains le matin.', pron: 'Il fo gar-dé la gar e a-yu-té de tran le ma-tán.', es: 'Hay que conservar la estación y poner más trenes en la mañana.' }
            ],
            answer: 'Il faut garder la gare et ajouter des trains le matin.'
          }
        ]
      },
      note: "En Francia, discutir en la mesa es casi un deporte: a los franceses les encanta dar su opinión y no se ofenden si usted no está de acuerdo. Una frase útil para ganar tiempo: «Bonne question…» (bon kes-tión): buena pregunta.",
      extra: {
        blanks: [
          {
            before: 'Ça ', after: " du temps qu'il fait.",
            options: ['dépend', 'pense', 'trouve'], answer: 'dépend',
            es: 'Depende del tiempo que haga.',
            pron: 'Sa de-pán du tan kil fe'
          },
          {
            before: 'Il est ', after: " que c'est un peu cher.",
            options: ['vrai', 'côté', 'point'], answer: 'vrai',
            es: 'Es cierto que es un poco caro.',
            pron: 'Il e vre ke se tan pe sher'
          }
        ],
        builds: [
          {
            es: 'No creo, la verdad.',
            target: 'Je ne crois pas, franchement.',
            words: ['Je', 'ne', 'crois', 'pas,', 'franchement.'],
            distractors: ['sont', 'côté'],
            pron: 'Ye ne crua pa, fran-shmán'
          },
          {
            es: 'Desde mi punto de vista, es una buena idea.',
            target: "De mon point de vue, c'est une bonne idée.",
            words: ['De', 'mon', 'point', 'de', 'vue,', "c'est", 'une', 'bonne', 'idée.'],
            distractors: ['côté', 'sont'],
            pron: 'De mon puán de vu, se tun bon i-dé'
          }
        ],
        complexes: [
          {
            es: 'Pienso que aprender idiomas es bueno para la memoria, aunque a veces es difícil.',
            target: "Je pense qu'apprendre des langues est bon pour la mémoire, même si c'est parfois difficile.",
            words: ['Je', 'pense', "qu'apprendre", 'des', 'langues', 'est', 'bon', 'pour', 'la', 'mémoire,', 'même', 'si', "c'est", 'parfois', 'difficile.'],
            distractors: ['sont', 'jamais'],
            pron: 'Ye pans ka-prándr de lang e bon pur la me-muár, mem si se par-fuá di-fi-síl',
            tip: '«Même si» = aunque. «Parfois» = a veces.'
          },
          {
            es: 'Usted tiene razón en parte, pero no estoy completamente de acuerdo.',
            target: "Vous avez en partie raison, mais je ne suis pas tout à fait d'accord.",
            words: ['Vous', 'avez', 'en', 'partie', 'raison,', 'mais', 'je', 'ne', 'suis', 'pas', 'tout', 'à', 'fait', "d'accord."],
            distractors: ['êtes', 'côté'],
            pron: 'Vu za-vé an par-tí re-zón, me ye ne suí pa tu ta fe da-cór',
            tip: '«Avoir raison» = tener razón. «Pas tout à fait» = no del todo.'
          }
        ]
      }
    },
    {
      id: 'b1-pelicula', level: 'B1', title: 'Contar una película', icon: '🎬',
      desc: 'Contar una historia y unir ideas: «qui», «que», «où».',
      words: [
        { w: 'Ça raconte', pron: 'Sa ra-cónt', es: 'Cuenta, trata de', emoji: '📖', cw: 'RACONTE' },
        { w: "L'histoire", pron: 'Lis-tuár', es: 'La historia', emoji: '📜', cw: 'HISTOIRE' },
        { w: 'Le personnage', pron: 'Le per-so-násh', es: 'El personaje', emoji: '🎭', cw: 'PERSONNAGE' },
        { w: 'Au début', pron: 'O de-bú', es: 'Al principio', emoji: '▶️', cw: 'DÉBUT' },
        { w: 'À la fin', pron: 'A la fan', es: 'Al final', emoji: '🔚', cw: 'FIN' },
        { w: 'Émouvant', pron: 'E-mu-ván', es: 'Conmovedor', emoji: '😢', cw: 'ÉMOUVANT' },
        { w: 'Ennuyeux', pron: 'An-nui-yé', es: 'Aburrido', emoji: '🥱', cw: 'ENNUYEUX' },
        { w: 'Je le recommande', pron: 'Ye le re-co-mánd', es: 'Lo recomiendo', emoji: '👍', cw: 'RECOMMANDE' }
      ],
      grammar: {
        title: 'Unir dos ideas: «qui», «que», «où»',
        text: [
          '👉 «Qui» = que, cuando sigue un verbo: un homme qui voyage (un hombre que viaja).',
          '👉 «Que» = que, cuando sigue una persona: le livre que je lis (el libro que leo).',
          '👉 «Où» = donde, y también «en que» para el tiempo: le jour où je suis arrivé.'
        ],
        examples: [
          { t: "C'est l'histoire d'un homme qui perd la mémoire.", es: 'Es la historia de un hombre que pierde la memoria.', pron: 'Se lis-tuár dan nom ki per la me-muár' },
          { t: "Le film que j'ai vu hier était très émouvant.", es: 'La película que vi ayer era muy conmovedora.', pron: 'Le film ke ye vu iér e-té tre ze-mu-ván' },
          { t: "C'est le village où j'ai grandi.", es: 'Es el pueblo donde crecí.', pron: 'Se le vi-lásh u ye gran-dí' }
        ]
      },
      reading: {
        title: 'Una película en la tele',
        fr: "Hier soir, Robert a regardé un vieux film à la télé. Ça raconte l'histoire d'un pêcheur qui habite dans un petit port de Bretagne. Au début, il est seul et triste. Un jour, il rencontre une femme qui vient de Paris pour peindre la mer. Ils deviennent amis, puis ils tombent amoureux. À la fin, la femme reste au village, où elle ouvre une petite galerie. Robert a trouvé le film un peu lent, mais très émouvant. Il le recommande à tous ses amis.",
        es: 'Anoche Robert vio una película vieja en la tele. Cuenta la historia de un pescador que vive en un puertito de Bretaña. Al principio está solo y triste. Un día conoce a una mujer que viene de París a pintar el mar. Se hacen amigos y luego se enamoran. Al final, la mujer se queda en el pueblo, donde abre una galería pequeña. A Robert la película le pareció un poco lenta, pero muy conmovedora. Se la recomienda a todos sus amigos.',
        questions: [
          { q: '¿Quién es el personaje principal?', options: ['Un pescador', 'Un pintor de París', 'Un médico'], answer: 'Un pescador' },
          { q: '¿Para qué llega la mujer al pueblo?', options: ['Para pintar el mar', 'Para trabajar en el puerto', 'Para visitar a su familia'], answer: 'Para pintar el mar' },
          { q: '¿Qué le pareció la película a Robert?', options: ['Lenta pero conmovedora', 'Muy aburrida', 'Muy chistosa'], answer: 'Lenta pero conmovedora' }
        ]
      },
      blank: {
        before: "C'est un acteur ", after: ' joue très bien.',
        options: ['qui', 'que', 'où'], answer: 'qui',
        es: 'Es un actor que actúa muy bien.',
        pron: 'Se tan nac-tér ki yu tre bián'
      },
      build: {
        es: 'Es un libro que recomiendo.',
        target: "C'est un livre que je recommande.",
        words: ["C'est", 'un', 'livre', 'que', 'je', 'recommande.'],
        distractors: ['qui', 'où'],
        pron: 'Se tan livr ke ye re-co-mánd'
      },
      complex: {
        es: 'Al principio la película es un poco aburrida, pero al final es muy conmovedora.',
        target: 'Au début, le film est un peu ennuyeux, mais à la fin, il est très émouvant.',
        words: ['Au', 'début,', 'le', 'film', 'est', 'un', 'peu', 'ennuyeux,', 'mais', 'à', 'la', 'fin,', 'il', 'est', 'très', 'émouvant.'],
        distractors: ['qui', 'sont'],
        pron: 'O de-bú, le film e tan pe an-nui-yé, me a la fan, il e tre ze-mu-ván',
        tip: '«Un peu» = un poco. En «très émouvant» la s se liga: «tre ze-mu-ván».'
      },
      conversation: {
        title: 'Saliendo del cine',
        turns: [
          {
            other: 'Alors, tu as aimé le film ?',
            otherEs: '¿Y qué, te gustó la película?',
            otherPron: 'A-lór, tu a e-mé le film?',
            options: [
              { t: "Oui, beaucoup. L'histoire est très émouvante.", es: 'Sí, mucho. La historia es muy conmovedora.' },
              { t: "Je voudrais retirer de l'argent.", es: 'Quisiera sacar dinero.' },
              { t: 'Il fait froid ce matin.', es: 'Hace frío esta mañana.' }
            ],
            answer: "Oui, beaucoup. L'histoire est très émouvante."
          },
          {
            other: "Moi, j'ai trouvé le début un peu long.",
            otherEs: 'A mí el principio se me hizo un poco largo.',
            otherPron: 'Muá, ye tru-vé le de-bú an pe lon',
            options: [
              { t: 'Trois fois par jour.', es: 'Tres veces al día.' },
              { t: "C'est vrai, mais la fin est magnifique.", es: 'Es cierto, pero el final es magnífico.' },
              { t: 'Je fais du quarante.', es: 'Uso la cuarenta.' }
            ],
            answer: "C'est vrai, mais la fin est magnifique."
          },
          {
            other: 'Et quel personnage tu as préféré ?',
            otherEs: '¿Y qué personaje te gustó más?',
            otherPron: 'E kel per-so-násh tu a pre-fe-ré?',
            options: [
              { t: 'Au troisième étage.', es: 'En el tercer piso.' },
              { t: 'Avec plaisir, à samedi !', es: 'Con gusto, ¡nos vemos el sábado!' },
              { t: 'Le vieux pêcheur qui aide tout le monde.', pron: 'Le vié pe-shér ki ed tu le mond.', es: 'El pescador viejo que ayuda a todos.' }
            ],
            answer: 'Le vieux pêcheur qui aide tout le monde.'
          }
        ]
      },
      note: "Si una película le gustó mucho, diga «C'était génial !» (se-té ye-niál). Si no tanto: «Bof, pas terrible» (bof, pa te-ríbl): pues, no muy buena. Ver películas francesas con subtítulos en francés es un gran ejercicio para el oído.",
      extra: {
        blanks: [
          {
            before: "C'est la ville ", after: ' je suis né.',
            options: ['où', 'qui', 'que'], answer: 'où',
            es: 'Es la ciudad donde nací.',
            pron: 'Se la vil u ye suí né'
          },
          {
            before: 'Le livre ', after: ' je lis est passionnant.',
            options: ['que', 'qui', 'où'], answer: 'que',
            es: 'El libro que estoy leyendo es apasionante.',
            pron: 'Le livr ke ye li e pa-sio-nán'
          }
        ],
        builds: [
          {
            es: 'Es la historia de una familia.',
            target: "C'est l'histoire d'une famille.",
            words: ["C'est", "l'histoire", "d'une", 'famille.'],
            distractors: ['qui', 'fin'],
            pron: 'Se lis-tuár dun fa-míy'
          },
          {
            es: 'Al final todos están contentos.',
            target: 'À la fin, tout le monde est content.',
            words: ['À', 'la', 'fin,', 'tout', 'le', 'monde', 'est', 'content.'],
            distractors: ['début', 'sont'],
            pron: 'A la fan, tu le mond e con-tán'
          }
        ],
        complexes: [
          {
            es: 'Mi esposa prefiere las películas que cuentan historias verdaderas.',
            target: 'Ma femme préfère les films qui racontent des histoires vraies.',
            words: ['Ma', 'femme', 'préfère', 'les', 'films', 'qui', 'racontent', 'des', 'histoires', 'vraies.'],
            distractors: ['que', 'raconte'],
            pron: 'Ma fam pre-fér le film ki ra-cónt de zis-tuár vre',
            tip: 'Después de «qui» viene el verbo: «qui racontent» (que cuentan).'
          },
          {
            es: 'El libro que me prestaste era muy aburrido.',
            target: "Le livre que tu m'as prêté était très ennuyeux.",
            words: ['Le', 'livre', 'que', 'tu', "m'as", 'prêté', 'était', 'très', 'ennuyeux.'],
            distractors: ['qui', 'où'],
            pron: 'Le livr ke tu ma pre-té e-té tre zan-nui-yé',
            tip: '«Tu m’as prêté» = me prestaste. Después de «que» viene la persona: «que tu…».'
          }
        ]
      }
    },
    {
      id: 'b1-consejos', level: 'B1', title: 'Dar consejos', icon: '🤝',
      desc: 'Aconsejar con el condicional: «à votre place, je…», «vous devriez».',
      words: [
        { w: 'Un conseil', pron: 'An con-séy', es: 'Un consejo', emoji: '💡', cw: 'CONSEIL' },
        { w: 'À votre place', pron: 'A votr plas', es: 'Yo que usted', emoji: '🪑', cw: 'PLACE' },
        { w: 'Vous devriez', pron: 'Vu de-vrié', es: 'Usted debería', emoji: '☝️', cw: 'DEVRIEZ' },
        { w: 'Il vaut mieux', pron: 'Il vo mié', es: 'Es mejor', emoji: '✅', cw: 'MIEUX' },
        { w: 'Je ferais', pron: 'Ye fe-ré', es: 'Yo haría', emoji: '🛠️', cw: 'FERAIS' },
        { w: 'Éviter', pron: 'E-vi-té', es: 'Evitar', emoji: '⛔', cw: 'ÉVITER' },
        { w: 'Essayer de', pron: 'E-se-yé de', es: 'Tratar de', emoji: '🎯', cw: 'ESSAYER' },
        { w: 'Ça vaut la peine', pron: 'Sa vo la pen', es: 'Vale la pena', emoji: '💎', cw: 'PEINE' }
      ],
      grammar: {
        title: 'Aconsejar: «à votre place, je…»',
        text: [
          '👉 El condicional termina en «-ais» o «-ait» y suena «é»: je ferais (haría), j’irais (iría).',
          '👉 «À votre place» = yo que usted: à votre place, je prendrais le train.',
          '👉 «Vous devriez» + verbo = usted debería: vous devriez vous reposer.'
        ],
        examples: [
          { t: "À votre place, j'irais voir un médecin.", es: 'Yo que usted, iría a ver a un médico.', pron: 'A votr plas, yi-ré vuár an med-sán' },
          { t: "Vous devriez boire plus d'eau.", es: 'Usted debería tomar más agua.', pron: 'Vu de-vrié buár plu do' },
          { t: 'Il vaut mieux partir tôt le matin.', es: 'Es mejor salir temprano en la mañana.', pron: 'Il vo mié par-tír to le ma-tán' }
        ]
      },
      reading: {
        title: 'Consejos para un viaje',
        fr: "Jacques va partir en France pour la première fois. Il demande des conseils à sa voisine Odile, qui connaît bien le pays. Elle lui dit : « À ta place, je prendrais le train plutôt que la voiture : c'est plus rapide et moins fatigant. Tu devrais aussi éviter le mois d'août, parce qu'il y a beaucoup de touristes. Il vaut mieux partir en mai ou en septembre. Et surtout, essaie de parler français, même un peu : les gens apprécient beaucoup ! » Jacques suit tous ses conseils.",
        es: 'Jacques se va a ir a Francia por primera vez. Le pide consejos a su vecina Odile, que conoce bien el país. Ella le dice: «Yo que tú, tomaría el tren en vez del coche: es más rápido y menos cansado. También deberías evitar el mes de agosto, porque hay muchos turistas. Es mejor ir en mayo o en septiembre. Y sobre todo, trata de hablar francés, aunque sea un poco: ¡la gente lo agradece mucho!». Jacques sigue todos sus consejos.',
        questions: [
          { q: '¿Qué transporte le recomienda Odile?', options: ['El tren', 'El coche', 'El avión'], answer: 'El tren' },
          { q: '¿Qué mes debe evitar?', options: ['Agosto', 'Mayo', 'Septiembre'], answer: 'Agosto' },
          { q: '¿Qué le dice «sobre todo»?', options: ['Que trate de hablar francés', 'Que lleve mucho dinero', 'Que no salga de noche'], answer: 'Que trate de hablar francés' }
        ]
      },
      blank: {
        before: 'Vous êtes fatigué ? Vous ', after: ' vous reposer un peu.',
        options: ['devriez', 'ferais', 'évitez'], answer: 'devriez',
        es: '¿Está cansado? Debería descansar un poco.',
        pron: 'Vu zet fa-ti-gué? Vu de-vrié vu re-po-zé an pe'
      },
      build: {
        es: 'Yo que usted, tomaría un taxi.',
        target: 'À votre place, je prendrais un taxi.',
        words: ['À', 'votre', 'place,', 'je', 'prendrais', 'un', 'taxi.'],
        distractors: ['prends', 'devriez'],
        pron: 'A votr plas, ye pran-dré an tac-sí'
      },
      complex: {
        es: 'Es mejor reservar el hotel antes, porque en verano todo está lleno.',
        target: "Il vaut mieux réserver l'hôtel avant, parce qu'en été tout est complet.",
        words: ['Il', 'vaut', 'mieux', 'réserver', "l'hôtel", 'avant,', 'parce', "qu'en", 'été', 'tout', 'est', 'complet.'],
        distractors: ['devriez', 'après'],
        pron: 'Il vo mié re-zer-vé lo-tél a-ván, pars kan ne-té tu te com-plé',
        tip: '«Complet» = lleno, sin lugar. Se ve mucho en hoteles y restaurantes.'
      },
      conversation: {
        title: 'Un amigo le pide consejo',
        turns: [
          {
            other: "Je dors mal depuis des semaines. Qu'est-ce que tu me conseilles ?",
            otherEs: 'Duermo mal desde hace semanas. ¿Qué me aconsejas?',
            otherPron: 'Ye dor mal de-puí de se-mén. Kés-ke tu me con-séy?',
            options: [
              { t: 'Le musée est fermé le lundi.', es: 'El museo cierra los lunes.' },
              { t: "À ta place, j'éviterais le café le soir.", es: 'Yo que tú, evitaría el café en la noche.' },
              { t: 'Je fais du quarante.', es: 'Uso la cuarenta.' }
            ],
            answer: "À ta place, j'éviterais le café le soir."
          },
          {
            other: "Tu as raison, j'en bois trois par jour !",
            otherEs: '¡Tienes razón, tomo tres al día!',
            otherPron: 'Tu a re-zón, yan buá truá par yur!',
            options: [
              { t: 'Tu devrais aussi marcher un peu après le dîner.', es: 'También deberías caminar un poco después de la cena.' },
              { t: 'Je voudrais laisser un message.', es: 'Quisiera dejar un recado.' },
              { t: 'Au début, le film est long.', es: 'Al principio la película es larga.' }
            ],
            answer: 'Tu devrais aussi marcher un peu après le dîner.'
          },
          {
            other: 'Bonne idée. Et si ça ne marche pas ?',
            otherEs: 'Buena idea. ¿Y si no funciona?',
            otherPron: 'Bon i-dé. E si sa ne marsh pa?',
            options: [
              { t: 'Il fait beau à la plage.', es: 'Hace buen tiempo en la playa.' },
              { t: "Une table pour deux, s'il vous plaît.", es: 'Una mesa para dos, por favor.' },
              { t: 'Alors il vaut mieux voir un médecin.', pron: 'A-lór il vo mié vuar an med-sán.', es: 'Entonces es mejor ver a un médico.' }
            ],
            answer: 'Alors il vaut mieux voir un médecin.'
          }
        ]
      },
      note: "Un consejo que dan mucho los franceses: «Il ne faut pas s'en faire» (il ne fo pa san fer): no hay que preocuparse. Y cuando algo vale la pena, dicen también «Ça vaut le coup !» (sa vo le cu).",
      extra: {
        blanks: [
          {
            before: 'À votre place, je ne ', after: ' pas ça.',
            options: ['ferais', 'devriez', 'vaut'], answer: 'ferais',
            es: 'Yo que usted, no haría eso.',
            pron: 'A votr plas, ye ne fe-ré pa sa'
          },
          {
            before: 'Ce restaurant est cher, mais ça vaut la ', after: ' !',
            options: ['peine', 'place', 'mieux'], answer: 'peine',
            es: 'Ese restaurante es caro, ¡pero vale la pena!',
            pron: 'Se res-to-rán e sher, me sa vo la pen!'
          }
        ],
        builds: [
          {
            es: 'Trate de dormir más.',
            target: 'Essayez de dormir plus.',
            words: ['Essayez', 'de', 'dormir', 'plus.'],
            distractors: ['évitez', 'moins'],
            pron: 'E-se-yé de dor-mír plus'
          },
          {
            es: 'Le voy a dar un consejo.',
            target: 'Je vais vous donner un conseil.',
            words: ['Je', 'vais', 'vous', 'donner', 'un', 'conseil.'],
            distractors: ['place', 'devriez'],
            pron: 'Ye ve vu do-né an con-séy'
          }
        ],
        complexes: [
          {
            es: 'Si tiene tiempo, debería visitar la Provenza en primavera: es preciosa.',
            target: "Si vous avez le temps, vous devriez visiter la Provence au printemps, c'est magnifique.",
            words: ['Si', 'vous', 'avez', 'le', 'temps,', 'vous', 'devriez', 'visiter', 'la', 'Provence', 'au', 'printemps,', "c'est", 'magnifique.'],
            distractors: ['ferais', 'hiver'],
            pron: 'Si vu za-vé le tan, vu de-vrié vi-zi-té la Pro-váns o pran-tán, se ma-ñi-fíc',
            tip: '«Au printemps» = en primavera. Las otras estaciones llevan «en»: en été, en hiver.'
          },
          {
            es: 'Yo que tú, no compraría ese coche: es mejor esperar las rebajas.',
            target: "À ta place, je n'achèterais pas cette voiture : il vaut mieux attendre les soldes.",
            words: ['À', 'ta', 'place,', 'je', "n'achèterais", 'pas', 'cette', 'voiture', ':', 'il', 'vaut', 'mieux', 'attendre', 'les', 'soldes.'],
            distractors: ['devrais', 'avant'],
            pron: 'A ta plas, ye na-she-te-ré pa set vua-túr: il vo mié a-tándr le sold',
            tip: '«À ta place» es de tú; «à votre place», de usted.'
          }
        ]
      }
    },
    {
      id: 'b1-deseos', level: 'B1', title: 'Deseos y sentimientos', icon: '💖',
      desc: 'Decir lo que siente y lo que soñaría: «j’aimerais», «si j’avais…».',
      words: [
        { w: "J'aimerais", pron: 'Ye-me-ré', es: 'Me gustaría', emoji: '🌟', cw: 'AIMERAIS' },
        { w: "J'espère que", pron: 'Yes-pér ke', es: 'Espero que', emoji: '🤞', cw: 'ESPÈRE' },
        { w: 'Tu me manques', pron: 'Tu me manc', es: 'Te extraño', emoji: '🥺', cw: 'MANQUES' },
        { w: 'Je suis fier', pron: 'Ye suí fiér', es: 'Estoy orgulloso', emoji: '🏅', cw: 'FIER' },
        { w: 'Je suis ému', pron: 'Ye suí ze-mú', es: 'Estoy conmovido', emoji: '🥲', cw: 'ÉMU' },
        { w: "J'ai peur de", pron: 'Ye per de', es: 'Tengo miedo de', emoji: '😨', cw: 'PEUR' },
        { w: 'Le rêve', pron: 'Le rev', es: 'El sueño (lo que desea)', emoji: '💭', cw: 'RÊVE' },
        { w: 'Heureux', pron: 'E-ré', es: 'Feliz', emoji: '😊', cw: 'HEUREUX' }
      ],
      grammar: {
        title: 'Imaginar: «si j’avais…, je…»',
        text: [
          '👉 Para un deseo: «j’aimerais» + verbo. J’aimerais voir Paris = me gustaría ver París.',
          '👉 Para imaginar: «si» + «-ais», y luego el condicional: si j’avais le temps, je voyagerais.',
          '👉 «J’espère que» va con el verbo normal: j’espère que tu vas bien (espero que estés bien).'
        ],
        examples: [
          { t: "Si j'avais plus de temps, j'apprendrais le piano.", es: 'Si tuviera más tiempo, aprendería piano.', pron: 'Si ya-vé plu de tan, ya-pran-dré le pia-nó' },
          { t: "J'aimerais voir mes petits-enfants plus souvent.", es: 'Me gustaría ver a mis nietos más seguido.', pron: 'Ye-me-ré vuár me pe-tí zan-fán plu su-ván' },
          { t: 'Mon pays me manque beaucoup.', es: 'Extraño mucho mi país.', pron: 'Mon pe-í me manc bo-cú' }
        ]
      },
      reading: {
        title: 'El sueño de Gérard',
        fr: "Gérard a soixante-cinq ans. Il est à la retraite depuis un an. Il est fier de ses enfants, qui ont tous un bon travail, mais ils habitent loin et ils lui manquent beaucoup. Gérard a un rêve : faire le tour de la France en camping-car avec sa femme. « Si j'avais un camping-car, je partirais demain ! » dit-il en riant. Sa femme a un peu peur de conduire un si grand véhicule. Mais elle espère qu'ils pourront partir l'été prochain.",
        es: 'Gérard tiene sesenta y cinco años. Está jubilado desde hace un año. Está orgulloso de sus hijos, que todos tienen un buen trabajo, pero viven lejos y los extraña mucho. Gérard tiene un sueño: darle la vuelta a Francia en casa rodante con su esposa. «¡Si tuviera una casa rodante, me iría mañana!», dice riendo. A su esposa le da un poco de miedo manejar un vehículo tan grande. Pero espera que puedan irse el próximo verano.',
        questions: [
          { q: '¿Por qué está orgulloso Gérard?', options: ['Sus hijos tienen buen trabajo', 'Ganó un premio', 'Aprendió a manejar'], answer: 'Sus hijos tienen buen trabajo' },
          { q: '¿Cuál es su sueño?', options: ['Recorrer Francia en casa rodante', 'Vivir en París', 'Comprar una casa en la playa'], answer: 'Recorrer Francia en casa rodante' },
          { q: '¿De qué tiene miedo su esposa?', options: ['De manejar un vehículo tan grande', 'De los aviones', 'De quedarse sola'], answer: 'De manejar un vehículo tan grande' }
        ]
      },
      blank: {
        before: "Si j'avais de l'argent, je ", after: ' un grand voyage.',
        options: ['ferais', 'fais', 'faisons'], answer: 'ferais',
        es: 'Si tuviera dinero, haría un gran viaje.',
        pron: 'Si ya-vé de lar-yán, ye fe-ré an gran vua-yásh'
      },
      build: {
        es: 'Extraño a mi familia.',
        target: 'Ma famille me manque.',
        words: ['Ma', 'famille', 'me', 'manque.'],
        distractors: ['manques', 'suis'],
        pron: 'Ma fa-míy me manc'
      },
      complex: {
        es: 'Me gustaría vivir cerca del mar, porque el mar me hace feliz.',
        target: "J'aimerais habiter près de la mer, parce que la mer me rend heureux.",
        words: ["J'aimerais", 'habiter', 'près', 'de', 'la', 'mer,', 'parce', 'que', 'la', 'mer', 'me', 'rend', 'heureux.'],
        distractors: ['loin', 'suis'],
        pron: 'Ye-me-ré a-bi-té pre de la mer, pars ke la mer me ran e-ré',
        tip: '«Me rend heureux» = me hace feliz. Sirve para todo lo que le gusta.'
      },
      conversation: {
        title: 'Una noticia feliz',
        turns: [
          {
            other: "Papa, j'ai une grande nouvelle : je vais avoir un bébé !",
            otherEs: 'Papá, tengo una gran noticia: ¡voy a tener un bebé!',
            otherPron: 'Pa-pá, ye un grand nu-vél: ye ve a-vuár an be-bé!',
            options: [
              { t: "Oh, c'est merveilleux ! Je suis très ému.", es: '¡Ay, qué maravilla! Estoy muy conmovido.' },
              { t: 'Ça dépend du temps.', es: 'Depende del tiempo.' },
              { t: 'Il vaut mieux partir tôt.', es: 'Es mejor salir temprano.' }
            ],
            answer: "Oh, c'est merveilleux ! Je suis très ému."
          },
          {
            other: 'Le bébé va naître en juin.',
            otherEs: 'El bebé va a nacer en junio.',
            otherPron: 'Le be-bé va netr an yuán',
            options: [
              { t: 'Je fais du quarante.', es: 'Uso la cuarenta.' },
              { t: "J'espère que je pourrai venir vous voir.", es: 'Espero poder ir a verlos.' },
              { t: 'Ma carte ne marche pas.', es: 'Mi tarjeta no funciona.' }
            ],
            answer: "J'espère que je pourrai venir vous voir."
          },
          {
            other: 'Bien sûr ! Tu nous manques beaucoup, tu sais.',
            otherEs: '¡Claro! Te extrañamos mucho, ¿sabes?',
            otherPron: 'Bián sur! Tu nu manc bo-cú, tu se',
            options: [
              { t: 'Le film est ennuyeux.', es: 'La película es aburrida.' },
              { t: 'Au troisième étage, à droite.', es: 'En el tercer piso, a la derecha.' },
              { t: 'Vous me manquez aussi. Je suis si heureux pour vous !', pron: 'Vu me man-ké o-sí. Ye suí si e-ré pur vu!', es: 'Yo también los extraño. ¡Estoy tan feliz por ustedes!' }
            ],
            answer: 'Vous me manquez aussi. Je suis si heureux pour vous !'
          }
        ]
      },
      note: "Ojo con «manquer», que funciona al revés que en español: «Tu me manques» (tu me manc) quiere decir «te extraño», o sea, «tú me haces falta». Lo que se extraña va primero: «Mon pays me manque».",
      extra: {
        blanks: [
          {
            before: "J'", after: ' que vous allez bien.',
            options: ['espère', 'aimerais', 'manque'], answer: 'espère',
            es: 'Espero que esté bien.',
            pron: 'Yes-pér ke vu za-lé bián'
          },
          {
            before: 'Mes enfants sont loin, ils me ', after: ' beaucoup.',
            options: ['manquent', 'manque', 'rêvent'], answer: 'manquent',
            es: 'Mis hijos están lejos, los extraño mucho.',
            pron: 'Me zan-fán son luán, il me manc bo-cú'
          }
        ],
        builds: [
          {
            es: 'Estoy muy orgulloso de ti.',
            target: 'Je suis très fier de toi.',
            words: ['Je', 'suis', 'très', 'fier', 'de', 'toi.'],
            distractors: ['peur', 'ai'],
            pron: 'Ye suí tre fiér de tuá'
          },
          {
            es: 'Me gustaría aprender a bailar.',
            target: "J'aimerais apprendre à danser.",
            words: ["J'aimerais", 'apprendre', 'à', 'danser.'],
            distractors: ['espère', 'de'],
            pron: 'Ye-me-ré za-prándr a dan-sé'
          }
        ],
        complexes: [
          {
            es: 'Si viviera en Francia, tomaría un café en la terraza todas las mañanas.',
            target: "Si j'habitais en France, je prendrais un café en terrasse tous les matins.",
            words: ['Si', "j'habitais", 'en', 'France,', 'je', 'prendrais', 'un', 'café', 'en', 'terrasse', 'tous', 'les', 'matins.'],
            distractors: ['habite', 'prends'],
            pron: 'Si ya-bi-té an Frans, ye pran-dré an ca-fé an te-rás tu le ma-tán',
            tip: '«Si j’habitais» (si viviera) y «je prendrais» (tomaría): así se imagina en francés.'
          },
          {
            es: 'Me da un poco de miedo viajar solo, pero tengo muchas ganas de conocer París.',
            target: "J'ai un peu peur de voyager seul, mais j'ai très envie de découvrir Paris.",
            words: ["J'ai", 'un', 'peu', 'peur', 'de', 'voyager', 'seul,', 'mais', "j'ai", 'très', 'envie', 'de', 'découvrir', 'Paris.'],
            distractors: ['suis', 'fier'],
            pron: 'Ye an pe per de vua-ya-yé sel, me ye tre zan-ví de de-cu-vrír Pa-rí',
            tip: '«Avoir envie de» = tener ganas de. Va con «j’ai», no con «je suis».'
          }
        ]
      }
    },
    {
      id: 'b1-quejas', level: 'B1', title: 'Reclamar con cortesía', icon: '📢',
      desc: 'Cuando algo sale mal: «ça fait une heure que…», «pourriez-vous…?».',
      words: [
        { w: 'Une réclamation', pron: 'Un re-cla-ma-sión', es: 'Una queja, un reclamo', emoji: '📢', cw: 'RÉCLAMATION' },
        { w: 'Le reçu', pron: 'Le re-sú', es: 'El recibo, el ticket', emoji: '🧾', cw: 'REÇU' },
        { w: 'Rembourser', pron: 'Ran-bur-sé', es: 'Devolver el dinero', emoji: '💶', cw: 'REMBOURSER' },
        { w: 'Échanger', pron: 'E-shan-yé', es: 'Cambiar (un producto)', emoji: '🔄', cw: 'ÉCHANGER' },
        { w: 'Cassé', pron: 'Ca-sé', es: 'Roto', emoji: '💔', cw: 'CASSÉ' },
        { w: 'Je suis déçu', pron: 'Ye suí de-sú', es: 'Estoy decepcionado', emoji: '😞', cw: 'DÉÇU' },
        { w: 'Malheureusement', pron: 'Ma-le-rez-mán', es: 'Por desgracia', emoji: '😕', cw: 'MALHEUREUSEMENT' },
        { w: 'Le responsable', pron: 'Le res-pon-sábl', es: 'El encargado', emoji: '👔', cw: 'RESPONSABLE' }
      ],
      grammar: {
        title: 'Cuánto tiempo lleva: «ça fait… que»',
        text: [
          '👉 «Ça fait une heure que j’attends» = llevo una hora esperando.',
          '👉 Para pedir con cortesía: «Est-ce que vous pourriez…?» = ¿podría usted…?',
          '👉 Para algo que salió mal: «Il y a un problème avec…» y lo que sea.'
        ],
        examples: [
          { t: 'Ça fait vingt minutes que nous attendons.', es: 'Llevamos veinte minutos esperando.', pron: 'Sa fe van mi-nút ke nu za-tan-dón' },
          { t: 'Est-ce que vous pourriez changer la chambre ?', es: '¿Podría cambiarnos la habitación?', pron: 'És-ke vu pu-rié shan-yé la shámbr?' },
          { t: 'Il y a un problème avec la facture.', es: 'Hay un problema con la factura.', pron: 'Il i a an pro-blém a-vec la fac-túr' }
        ]
      },
      reading: {
        title: 'Una cafetera rota',
        fr: "La semaine dernière, Annie a acheté une cafetière dans un grand magasin. À la maison, elle l'a ouverte : la cafetière était cassée. Le lendemain, elle est retournée au magasin avec le reçu. Ça faisait déjà dix minutes qu'elle attendait quand le vendeur lui a dit : « Malheureusement, je ne peux rien faire. » Annie, très déçue, a demandé à parler au responsable. Le responsable s'est excusé et lui a proposé deux solutions : échanger la cafetière ou la rembourser. Annie a choisi une nouvelle cafetière.",
        es: 'La semana pasada, Annie compró una cafetera en una tienda grande. En la casa la abrió: la cafetera estaba rota. Al día siguiente regresó a la tienda con el ticket. Ya llevaba diez minutos esperando cuando el vendedor le dijo: «Por desgracia, no puedo hacer nada». Annie, muy decepcionada, pidió hablar con el encargado. El encargado se disculpó y le propuso dos soluciones: cambiar la cafetera o devolverle el dinero. Annie escogió una cafetera nueva.',
        questions: [
          { q: '¿Qué problema tenía la cafetera?', options: ['Estaba rota', 'Era muy cara', 'Era muy chica'], answer: 'Estaba rota' },
          { q: '¿Qué llevó Annie a la tienda?', options: ['El ticket', 'Una foto', 'A su esposo'], answer: 'El ticket' },
          { q: '¿Qué escogió al final?', options: ['Una cafetera nueva', 'Que le devolvieran el dinero', 'Un descuento'], answer: 'Una cafetera nueva' }
        ]
      },
      blank: {
        before: 'Ça fait une heure ', after: " j'attends !",
        options: ['que', 'qui', 'où'], answer: 'que',
        es: '¡Llevo una hora esperando!',
        pron: 'Sa fe un er ke ya-tán!'
      },
      build: {
        es: 'Quisiera hablar con el encargado.',
        target: 'Je voudrais parler au responsable.',
        words: ['Je', 'voudrais', 'parler', 'au', 'responsable.'],
        distractors: ['reçu', 'cassé'],
        pron: 'Ye vu-dré par-lé o res-pon-sábl'
      },
      complex: {
        es: 'Compré esta radio ayer y ya no funciona. ¿Me la pueden cambiar?',
        target: "J'ai acheté cette radio hier et elle ne marche déjà plus. Vous pouvez l'échanger ?",
        words: ["J'ai", 'acheté', 'cette', 'radio', 'hier', 'et', 'elle', 'ne', 'marche', 'déjà', 'plus.', 'Vous', 'pouvez', "l'échanger", '?'],
        distractors: ['rembourser', 'demain'],
        pron: 'Ye ash-té set ra-dió iér e el ne marsh de-yá plu. Vu pu-vé le-shan-yé?',
        tip: '«Ne… plus» = ya no. «Elle ne marche plus» = ya no funciona.'
      },
      conversation: {
        title: 'En la recepción del hotel',
        turns: [
          {
            other: 'Bonsoir monsieur, il y a un problème ?',
            otherEs: 'Buenas noches, señor, ¿hay algún problema?',
            otherPron: 'Bon-suár me-sié, il i a an pro-blém?',
            options: [
              { t: 'Oui, malheureusement le chauffage de ma chambre ne marche pas.', es: 'Sí, por desgracia la calefacción de mi cuarto no funciona.' },
              { t: "J'aimerais voir Paris.", es: 'Me gustaría ver París.' },
              { t: 'Le film est émouvant.', es: 'La película es conmovedora.' }
            ],
            answer: 'Oui, malheureusement le chauffage de ma chambre ne marche pas.'
          },
          {
            other: 'Ah, je suis désolé. Depuis quand ?',
            otherEs: 'Ay, lo siento. ¿Desde cuándo?',
            otherPron: 'A, ye suí de-zo-lé. De-puí kan?',
            options: [
              { t: 'Avec ma femme.', es: 'Con mi esposa.' },
              { t: "Ça fait deux heures qu'il fait froid dans la chambre.", es: 'Ya van dos horas que hace frío en el cuarto.' },
              { t: 'Trois fois par jour.', es: 'Tres veces al día.' }
            ],
            answer: "Ça fait deux heures qu'il fait froid dans la chambre."
          },
          {
            other: 'Nous pouvons vous donner une autre chambre.',
            otherEs: 'Le podemos dar otra habitación.',
            otherPron: 'Nu pu-vón vu do-né un otr shámbr',
            options: [
              { t: 'Je fais du quarante.', es: 'Uso la cuarenta.' },
              { t: 'Il vaut mieux partir en mai.', es: 'Es mejor ir en mayo.' },
              { t: "Merci beaucoup, c'est très gentil.", pron: 'Mer-sí bo-cú, se tre yan-tí.', es: 'Muchas gracias, es muy amable.' }
            ],
            answer: "Merci beaucoup, c'est très gentil."
          }
        ]
      },
      note: "En Francia se reclama mejor con calma y siempre con un «bonjour» primero: sin el saludo, la gente se pone a la defensiva. Si no le resuelven, pida hablar con «le responsable» (le res-pon-sábl).",
      extra: {
        blanks: [
          {
            before: 'Le magasin va me ', after: ' parce que le produit était cassé.',
            options: ['rembourser', 'réclamer', 'manquer'], answer: 'rembourser',
            es: 'La tienda me va a devolver el dinero porque el producto estaba roto.',
            pron: 'Le ma-ga-sán va me ran-bur-sé pars ke le pro-duí e-té ca-sé'
          },
          {
            before: 'Vous avez le ', after: ', monsieur ?',
            options: ['reçu', 'responsable', 'rêve'], answer: 'reçu',
            es: '¿Tiene el ticket, señor?',
            pron: 'Vu za-vé le re-sú, me-sié?'
          }
        ],
        builds: [
          {
            es: 'La tele ya no funciona.',
            target: 'La télé ne marche plus.',
            words: ['La', 'télé', 'ne', 'marche', 'plus.'],
            distractors: ['cassé', 'jamais'],
            pron: 'La te-lé ne marsh plu'
          },
          {
            es: 'Estoy muy decepcionado del servicio.',
            target: 'Je suis très déçu du service.',
            words: ['Je', 'suis', 'très', 'déçu', 'du', 'service.'],
            distractors: ['ai', 'reçu'],
            pron: 'Ye suí tre de-sú du ser-vís'
          }
        ],
        complexes: [
          {
            es: 'Llevamos media hora esperando y no ha venido nadie.',
            target: "Ça fait une demi-heure que nous attendons et personne n'est venu.",
            words: ['Ça', 'fait', 'une', 'demi-heure', 'que', 'nous', 'attendons', 'et', 'personne', "n'est", 'venu.'],
            distractors: ['qui', 'avons'],
            pron: 'Sa fe un de-mi-ér ke nu za-tan-dón e per-són ne ve-nú',
            tip: '«Personne ne…» = nadie. «Une demi-heure» = media hora.'
          },
          {
            es: 'Disculpe, pero la cuenta no está bien: no pedimos vino.',
            target: "Excusez-moi, mais l'addition n'est pas juste : nous n'avons pas commandé de vin.",
            words: ['Excusez-moi,', 'mais', "l'addition", "n'est", 'pas', 'juste', ':', 'nous', "n'avons", 'pas', 'commandé', 'de', 'vin.'],
            distractors: ['du', 'sommes'],
            pron: 'Ecs-cu-zé-muá, me la-di-sión ne pa yust: nu na-vón pa co-man-dé de van',
            tip: 'Con «pas» se dice «de vin», no «du vin».'
          }
        ]
      }
    },
    {
      id: 'b1-noticias', level: 'B1', title: 'Las noticias', icon: '📰',
      desc: 'Entender y contar noticias: «selon», «il paraît que», «a été».',
      words: [
        { w: 'Les informations', pron: 'Le zan-for-ma-sión', es: 'Las noticias', emoji: '📺', cw: 'INFORMATIONS' },
        { w: 'Le journal', pron: 'Le yur-nál', es: 'El periódico', emoji: '📰', cw: 'JOURNAL' },
        { w: 'Selon', pron: 'Se-lón', es: 'Según', emoji: '🗣️', cw: 'SELON' },
        { w: 'Il paraît que', pron: 'Il pa-ré ke', es: 'Dicen que, parece que', emoji: '👂', cw: 'PARAÎT' },
        { w: 'Une grève', pron: 'Un grev', es: 'Una huelga', emoji: '✊', cw: 'GRÈVE' },
        { w: 'Augmenter', pron: 'Og-man-té', es: 'Subir, aumentar', emoji: '📈', cw: 'AUGMENTER' },
        { w: 'Baisser', pron: 'Be-sé', es: 'Bajar', emoji: '📉', cw: 'BAISSER' },
        { w: 'Un incendie', pron: 'An nan-san-dí', es: 'Un incendio', emoji: '🔥', cw: 'INCENDIE' }
      ],
      grammar: {
        title: 'Contar una noticia: «a été» + participio',
        text: [
          '👉 Las noticias usan mucho «a été»: le musée a été rénové = el museo fue renovado.',
          '👉 «Selon» = según: selon la météo, il va neiger.',
          '👉 «Il paraît que» = dicen que, cuando no se está seguro: il paraît que le pain va augmenter.'
        ],
        examples: [
          { t: 'Le pont a été fermé à cause de la tempête.', es: 'El puente fue cerrado por la tormenta.', pron: 'Le pon a e-té fer-mé a cos de la tan-pét' },
          { t: 'Selon le journal, les prix vont baisser.', es: 'Según el periódico, los precios van a bajar.', pron: 'Se-lón le yur-nál, le pri von be-sé' },
          { t: "Il paraît qu'il y a une grève des trains demain.", es: 'Dicen que mañana hay huelga de trenes.', pron: 'Il pa-ré kil i a un grev de tran de-mán' }
        ]
      },
      reading: {
        title: 'Las noticias de la mañana',
        fr: "Ce matin, à la radio, il y avait plusieurs informations importantes. D'abord, un incendie a été éteint dans une forêt près de Marseille ; heureusement, personne n'a été blessé. Ensuite, selon le gouvernement, le prix de l'électricité va augmenter en janvier. Il y a aussi une grève des trains jeudi, alors beaucoup de gens vont prendre le bus. Enfin, une bonne nouvelle : un vieux château de la Loire a été rénové et il va ouvrir au public cet été.",
        es: 'Esta mañana, en la radio, hubo varias noticias importantes. Primero, se apagó un incendio en un bosque cerca de Marsella; por suerte, nadie salió herido. Luego, según el gobierno, el precio de la luz va a subir en enero. También hay huelga de trenes el jueves, así que mucha gente va a tomar el autobús. Por último, una buena noticia: un castillo antiguo del Loira fue renovado y va a abrir al público este verano.',
        questions: [
          { q: '¿Hubo heridos en el incendio?', options: ['No, nadie salió herido', 'Sí, muchos', 'No lo dicen'], answer: 'No, nadie salió herido' },
          { q: '¿Qué va a subir en enero?', options: ['El precio de la luz', 'El precio del pan', 'El boleto del tren'], answer: 'El precio de la luz' },
          { q: '¿Qué pasa con el castillo?', options: ['Fue renovado y va a abrir', 'Se quemó', 'Lo van a vender'], answer: 'Fue renovado y va a abrir' }
        ]
      },
      blank: {
        before: 'Selon la ', after: ', il va faire beau ce week-end.',
        options: ['météo', 'grève', 'journal'], answer: 'météo',
        es: 'Según el pronóstico, va a hacer buen tiempo este fin de semana.',
        pron: 'Se-lón la me-te-ó, il va fer bo se uik-end'
      },
      build: {
        es: 'El museo fue renovado.',
        target: 'Le musée a été rénové.',
        words: ['Le', 'musée', 'a', 'été', 'rénové.'],
        distractors: ['baisser', 'selon'],
        pron: 'Le mu-zé a e-té re-no-vé'
      },
      complex: {
        es: 'Dicen que el precio de la gasolina va a subir otra vez el próximo mes.',
        target: "Il paraît que le prix de l'essence va encore augmenter le mois prochain.",
        words: ['Il', 'paraît', 'que', 'le', 'prix', 'de', "l'essence", 'va', 'encore', 'augmenter', 'le', 'mois', 'prochain.'],
        distractors: ['baisser', 'dernier'],
        pron: 'Il pa-ré ke le pri de le-sáns va an-cór og-man-té le muá pro-shán',
        tip: '«Encore» = otra vez, todavía. «L’essence» = la gasolina.'
      },
      conversation: {
        title: 'Comentando las noticias',
        turns: [
          {
            other: 'Tu as écouté les informations ce matin ?',
            otherEs: '¿Oíste las noticias esta mañana?',
            otherPron: 'Tu a e-cu-té le zan-for-ma-sión se ma-tán?',
            options: [
              { t: "Oui, il paraît qu'il y a une grève jeudi.", es: 'Sí, dicen que hay huelga el jueves.' },
              { t: 'Je suis très fier de toi.', es: 'Estoy muy orgulloso de ti.' },
              { t: "Une chambre calme, s'il vous plaît.", es: 'Una habitación tranquila, por favor.' }
            ],
            answer: "Oui, il paraît qu'il y a une grève jeudi."
          },
          {
            other: 'Encore ! Et comment tu vas aller chez le médecin ?',
            otherEs: '¡Otra vez! ¿Y cómo vas a ir al médico?',
            otherPron: 'An-cór! E co-mán tu va a-lé she le med-sán?',
            options: [
              { t: 'Ça me rend heureux.', es: 'Eso me hace feliz.' },
              { t: "Je vais prendre le bus, il n'y a pas de grève des bus.", es: 'Voy a tomar el autobús, no hay huelga de autobuses.' },
              { t: "Le reçu, s'il vous plaît.", es: 'El ticket, por favor.' }
            ],
            answer: "Je vais prendre le bus, il n'y a pas de grève des bus."
          },
          {
            other: 'Et tu as vu ? Le vieux château a été rénové.',
            otherEs: '¿Y ya viste? El castillo viejo fue renovado.',
            otherPron: 'E tu a vu? Le vie sha-tó a e-té re-no-vé',
            options: [
              { t: 'Il fait froid ce matin.', es: 'Hace frío esta mañana.' },
              { t: 'Trois fois par jour.', es: 'Tres veces al día.' },
              { t: 'Oui, selon le journal, il va ouvrir cet été. On y va ?', pron: 'Uí, se-lón le yur-nál, il va u-vrír set e-té. On ni va?', es: 'Sí, según el periódico, va a abrir este verano. ¿Vamos?' }
            ],
            answer: 'Oui, selon le journal, il va ouvrir cet été. On y va ?'
          }
        ]
      },
      note: "En la tele francesa, las noticias de la noche se llaman «le journal de vingt heures» (le yur-nál de van ter), a las ocho. Y una expresión que se oye en toda conversación: «En fait…» (an fet): en realidad…",
      extra: {
        blanks: [
          {
            before: 'Le prix du pain va ', after: ' en janvier.',
            options: ['augmenter', 'paraît', 'selon'], answer: 'augmenter',
            es: 'El precio del pan va a subir en enero.',
            pron: 'Le pri du pan va og-man-té an yan-vié'
          },
          {
            before: 'Il ', after: " qu'il va neiger demain.",
            options: ['paraît', 'baisse', 'grève'], answer: 'paraît',
            es: 'Dicen que mañana va a nevar.',
            pron: 'Il pa-ré kil va ne-yé de-mán'
          }
        ],
        builds: [
          {
            es: 'Según la radio, hay mucho tráfico.',
            target: 'Selon la radio, il y a beaucoup de circulation.',
            words: ['Selon', 'la', 'radio,', 'il', 'y', 'a', 'beaucoup', 'de', 'circulation.'],
            distractors: ['paraît', 'du'],
            pron: 'Se-lón la ra-dió, il i a bo-cú de sir-cu-la-sión'
          },
          {
            es: 'Leo el periódico todas las mañanas.',
            target: 'Je lis le journal tous les matins.',
            words: ['Je', 'lis', 'le', 'journal', 'tous', 'les', 'matins.'],
            distractors: ['informations', 'soir'],
            pron: 'Ye li le yur-nál tu le ma-tán'
          }
        ],
        complexes: [
          {
            es: 'Según los bomberos, el incendio fue apagado en dos horas.',
            target: "Selon les pompiers, l'incendie a été éteint en deux heures.",
            words: ['Selon', 'les', 'pompiers,', "l'incendie", 'a', 'été', 'éteint', 'en', 'deux', 'heures.'],
            distractors: ['est', 'paraît'],
            pron: 'Se-lón le pon-pié, lan-san-dí a e-té e-tán an de zer',
            tip: '«Les pompiers» = los bomberos. «Éteint» = apagado.'
          },
          {
            es: 'Mi vecino me dijo que el mercado va a cerrar porque no hay suficientes clientes.',
            target: "Mon voisin m'a dit que le marché va fermer parce qu'il n'y a pas assez de clients.",
            words: ['Mon', 'voisin', "m'a", 'dit', 'que', 'le', 'marché', 'va', 'fermer', 'parce', "qu'il", "n'y", 'a', 'pas', 'assez', 'de', 'clients.'],
            distractors: ['selon', 'ouvrir'],
            pron: 'Mon vua-zán ma di ke le mar-shé va fer-mé pars kil ni a pa a-sé de cli-án',
            tip: '«Assez de» = suficiente. «Il m’a dit que» = me dijo que.'
          }
        ]
      }
    },
    {
      id: 'b1-jubilacion', level: 'B1', title: 'Trabajo y jubilación', icon: '💼',
      desc: 'Hablar de su vida de trabajo: «pendant», «depuis», «il y a».',
      words: [
        { w: 'La retraite', pron: 'La re-trét', es: 'La jubilación', emoji: '🌅', cw: 'RETRAITE' },
        { w: 'Mon métier', pron: 'Mon me-tié', es: 'Mi oficio, mi profesión', emoji: '🧰', cw: 'MÉTIER' },
        { w: 'Un collègue', pron: 'An co-lég', es: 'Un compañero de trabajo', emoji: '🤝', cw: 'COLLÈGUE' },
        { w: 'Pendant trente ans', pron: 'Pan-dán tran tan', es: 'Durante treinta años', emoji: '⏳', cw: 'PENDANT' },
        { w: "L'entreprise", pron: 'Lan-tre-príz', es: 'La empresa', emoji: '🏭', cw: 'ENTREPRISE' },
        { w: 'Profiter de', pron: 'Pro-fi-té de', es: 'Disfrutar, aprovechar', emoji: '😌', cw: 'PROFITER' },
        { w: 'Le temps libre', pron: 'Le tan libr', es: 'El tiempo libre', emoji: '🎣', cw: 'LIBRE' },
        { w: 'Bénévole', pron: 'Be-ne-vól', es: 'Voluntario', emoji: '💚', cw: 'BÉNÉVOLE' }
      ],
      grammar: {
        title: 'El tiempo: «pendant», «depuis», «il y a»',
        text: [
          '👉 «Pendant» = durante, algo que ya terminó: j’ai travaillé pendant trente ans.',
          '👉 «Depuis» = desde hace, algo que sigue: je suis à la retraite depuis deux ans.',
          '👉 «Il y a» = hace, el momento en que pasó: j’ai pris ma retraite il y a deux ans.'
        ],
        examples: [
          { t: "J'ai été ingénieur pendant trente-cinq ans.", es: 'Fui ingeniero durante treinta y cinco años.', pron: 'Ye e-té an-ye-niér pan-dán tran-sán kan' },
          { t: 'Je suis à la retraite depuis trois ans.', es: 'Estoy jubilado desde hace tres años.', pron: 'Ye suí za la re-trét de-puí truá zan' },
          { t: "J'ai quitté l'entreprise il y a trois ans.", es: 'Dejé la empresa hace tres años.', pron: 'Ye ki-té lan-tre-príz il i a truá zan' }
        ]
      },
      reading: {
        title: 'La nueva vida de Bernard',
        fr: "Bernard a travaillé pendant quarante ans dans une entreprise de transport. Il était chauffeur de camion, puis il est devenu chef d'équipe. Il a pris sa retraite il y a deux ans. Au début, c'était difficile : ses collègues lui manquaient et il ne savait pas quoi faire de son temps libre. Maintenant, il profite de la vie. Le matin, il marche une heure dans le parc. Deux fois par semaine, il est bénévole dans une association : il aide des enfants à faire leurs devoirs. « Je n'ai jamais été aussi occupé ! » dit-il.",
        es: 'Bernard trabajó durante cuarenta años en una empresa de transporte. Era chofer de camión y luego se volvió jefe de equipo. Se jubiló hace dos años. Al principio fue difícil: extrañaba a sus compañeros y no sabía qué hacer con su tiempo libre. Ahora disfruta la vida. En la mañana camina una hora en el parque. Dos veces por semana es voluntario en una asociación: ayuda a niños a hacer la tarea. «¡Nunca había estado tan ocupado!», dice.',
        questions: [
          { q: '¿Cuánto tiempo trabajó Bernard?', options: ['Cuarenta años', 'Veinte años', 'Diez años'], answer: 'Cuarenta años' },
          { q: '¿Qué fue difícil al principio?', options: ['Extrañaba a sus compañeros', 'Estaba enfermo', 'No tenía dinero'], answer: 'Extrañaba a sus compañeros' },
          { q: '¿Qué hace como voluntario?', options: ['Ayuda a niños con la tarea', 'Cuida un jardín', 'Maneja un autobús'], answer: 'Ayuda a niños con la tarea' }
        ]
      },
      blank: {
        before: "J'ai travaillé dans cette entreprise ", after: ' vingt ans.',
        options: ['pendant', 'depuis', 'il y a'], answer: 'pendant',
        es: 'Trabajé en esa empresa durante veinte años.',
        pron: 'Ye tra-va-yé dan set an-tre-príz pan-dán van tan'
      },
      build: {
        es: 'Estoy jubilado desde hace un año.',
        target: 'Je suis à la retraite depuis un an.',
        words: ['Je', 'suis', 'à', 'la', 'retraite', 'depuis', 'un', 'an.'],
        distractors: ['pendant', 'ai'],
        pron: 'Ye suí za la re-trét de-puí zan nan'
      },
      complex: {
        es: 'Ahora que estoy jubilado, aprovecho para viajar y ver a mis nietos.',
        target: "Maintenant que je suis à la retraite, j'en profite pour voyager et voir mes petits-enfants.",
        words: ['Maintenant', 'que', 'je', 'suis', 'à', 'la', 'retraite,', "j'en", 'profite', 'pour', 'voyager', 'et', 'voir', 'mes', 'petits-enfants.'],
        distractors: ['pendant', 'travaille'],
        pron: 'Mant-nán ke ye suí za la re-trét, yan pro-fít pur vua-ya-yé e vuár me pe-tí zan-fán',
        tip: '«J’en profite» = lo aprovecho. El «en» quiere decir «de eso».'
      },
      conversation: {
        title: 'Con un antiguo compañero',
        turns: [
          {
            other: 'Salut ! Alors, la retraite, ça se passe bien ?',
            otherEs: '¡Hola! ¿Y qué tal la jubilación?',
            otherPron: 'Sa-lú! A-lór, la re-trét, sa se pas bián?',
            options: [
              { t: "Très bien ! J'ai enfin du temps libre.", es: '¡Muy bien! Por fin tengo tiempo libre.' },
              { t: 'Il y a un problème avec la facture.', es: 'Hay un problema con la factura.' },
              { t: 'Le bébé va naître en juin.', es: 'El bebé va a nacer en junio.' }
            ],
            answer: "Très bien ! J'ai enfin du temps libre."
          },
          {
            other: "Tu ne t'ennuies pas ?",
            otherEs: '¿No te aburres?',
            otherPron: 'Tu ne tan-nuí pa?',
            options: [
              { t: 'Je voudrais un aller-retour.', es: 'Quisiera un boleto de ida y vuelta.' },
              { t: "Non, je suis bénévole et j'apprends le français.", es: 'No, soy voluntario y estoy aprendiendo francés.' },
              { t: 'Selon la météo, il va pleuvoir.', es: 'Según el pronóstico, va a llover.' }
            ],
            answer: "Non, je suis bénévole et j'apprends le français."
          },
          {
            other: 'Le français ? Depuis combien de temps ?',
            otherEs: '¿Francés? ¿Desde hace cuánto?',
            otherPron: 'Le fran-sé? De-puí com-bián de tan?',
            options: [
              { t: 'Il fait chaud ici.', es: 'Aquí hace calor.' },
              { t: 'Trois fois par jour.', es: 'Tres veces al día.' },
              { t: "Depuis quelques mois. C'est difficile, mais j'adore !", pron: 'De-puí kelk muá. Se di-fi-síl, me ya-dór!', es: 'Desde hace unos meses. ¡Es difícil, pero me encanta!' }
            ],
            answer: "Depuis quelques mois. C'est difficile, mais j'adore !"
          }
        ]
      },
      note: "En Francia, a los jubilados se les llama «les retraités» (le re-tre-té), y muchos se hacen voluntarios: «faire du bénévolat» (fer du be-ne-vo-lá) es muy común después de los sesenta.",
      extra: {
        blanks: [
          {
            before: "J'ai pris ma retraite ", after: ' deux ans.',
            options: ['il y a', 'pendant', 'depuis'], answer: 'il y a',
            es: 'Me jubilé hace dos años.',
            pron: 'Ye pri ma re-trét il i a de zan'
          },
          {
            before: 'Maintenant, je ', after: ' de mon temps libre.',
            options: ['profite', 'travaille', 'manque'], answer: 'profite',
            es: 'Ahora disfruto mi tiempo libre.',
            pron: 'Mant-nán, ye pro-fít de mon tan libr'
          }
        ],
        builds: [
          {
            es: 'Mi oficio era carpintero.',
            target: "Mon métier, c'était menuisier.",
            words: ['Mon', 'métier,', "c'était", 'menuisier.'],
            distractors: ['est', 'collègue'],
            pron: 'Mon me-tié, se-té me-nui-zié'
          },
          {
            es: 'Extraño a mis compañeros.',
            target: 'Mes collègues me manquent.',
            words: ['Mes', 'collègues', 'me', 'manquent.'],
            distractors: ['manque', 'suis'],
            pron: 'Me co-lég me manc'
          }
        ],
        complexes: [
          {
            es: 'Trabajé durante treinta años en un banco, y me jubilé el año pasado.',
            target: "J'ai travaillé pendant trente ans dans une banque, et j'ai pris ma retraite l'année dernière.",
            words: ["J'ai", 'travaillé', 'pendant', 'trente', 'ans', 'dans', 'une', 'banque,', 'et', "j'ai", 'pris', 'ma', 'retraite', "l'année", 'dernière.'],
            distractors: ['depuis', 'prochaine'],
            pron: 'Ye tra-va-yé pan-dán tran tan dan zun bank, e ye pri ma re-trét la-né der-niér',
            tip: '«Prendre sa retraite» = jubilarse. «J’ai pris ma retraite» = me jubilé.'
          },
          {
            es: 'Desde que estoy jubilado, camino todas las mañanas y duermo mucho mejor.',
            target: 'Depuis que je suis à la retraite, je marche tous les matins et je dors beaucoup mieux.',
            words: ['Depuis', 'que', 'je', 'suis', 'à', 'la', 'retraite,', 'je', 'marche', 'tous', 'les', 'matins', 'et', 'je', 'dors', 'beaucoup', 'mieux.'],
            distractors: ['pendant', 'dormi'],
            pron: 'De-puí ke ye suí za la re-trét, ye marsh tu le ma-tán e ye dor bo-cú mié',
            tip: '«Depuis que» va con algo que sigue: desde que estoy jubilado.'
          }
        ]
      }
    },
    {
      id: 'b1-cultura', level: 'B1', title: 'Costumbres de Francia', icon: '🥖',
      desc: 'Comparar costumbres: «en France, on…», «alors que», «chez nous».',
      words: [
        { w: 'Une coutume', pron: 'Un cu-túm', es: 'Una costumbre', emoji: '🎎', cw: 'COUTUME' },
        { w: 'Faire la bise', pron: 'Fer la biz', es: 'Saludar de beso', emoji: '😘', cw: 'BISE' },
        { w: 'Chez nous', pron: 'She nu', es: 'En nuestro país, en casa', emoji: '🏠', cw: 'CHEZ' },
        { w: 'Alors que', pron: 'A-lór ke', es: 'Mientras que', emoji: '↔️', cw: 'ALORS' },
        { w: 'Le repas', pron: 'Le re-pá', es: 'La comida', emoji: '🍽️', cw: 'REPAS' },
        { w: 'Poli', pron: 'Po-lí', es: 'Educado, cortés', emoji: '🎩', cw: 'POLI' },
        { w: 'Étonnant', pron: 'E-to-nán', es: 'Sorprendente', emoji: '😮', cw: 'ÉTONNANT' },
        { w: 'La fête nationale', pron: 'La fet na-sio-nál', es: 'La fiesta nacional', emoji: '🎆', cw: 'NATIONALE' }
      ],
      grammar: {
        title: 'Comparar costumbres: «on» y «alors que»',
        text: [
          '👉 «En France, on…» = en Francia se acostumbra…: on dîne tard (se cena tarde).',
          '👉 «Alors que» = mientras que: en France on fait la bise, alors que chez nous on se serre la main.',
          '👉 «Chez nous» = en nuestro país o en nuestra casa: chez nous, on mange épicé.'
        ],
        examples: [
          { t: 'En France, on mange le fromage avant le dessert.', es: 'En Francia se come el queso antes del postre.', pron: 'An Frans, on mansh le fro-másh a-ván le de-sér' },
          { t: "Chez nous, on déjeune à trois heures, alors qu'en France on déjeune à midi.", es: 'En mi país se come a las tres, mientras que en Francia se come a mediodía.', pron: 'She nu, on de-yén a truá zer, a-lór kan Frans on de-yén a mi-dí' },
          { t: "C'est étonnant, mais c'est très poli.", es: 'Es sorprendente, pero es muy educado.', pron: 'Se te-to-nán, me se tre po-lí' }
        ]
      },
      reading: {
        title: 'Las sorpresas de Luis',
        fr: "Luis est mexicain. Il passe un mois chez des amis à Toulouse. Il y a beaucoup de choses qui l'étonnent. D'abord, les gens font la bise : deux bises à Toulouse, mais trois ou quatre dans d'autres régions ! Ensuite, le repas dure longtemps : l'entrée, le plat, le fromage, puis le dessert. Chez lui, on mange plus vite, alors qu'en France on reste à table pendant deux heures. Le quatorze juillet, jour de la fête nationale, il a vu un grand feu d'artifice. « C'est différent, mais j'adore ! » dit-il.",
        es: 'Luis es mexicano. Pasa un mes en casa de unos amigos en Toulouse. Hay muchas cosas que lo sorprenden. Primero, la gente se saluda de beso: dos besos en Toulouse, ¡pero tres o cuatro en otras regiones! Luego, la comida dura mucho: la entrada, el plato fuerte, el queso y después el postre. En su casa se come más rápido, mientras que en Francia se quedan en la mesa dos horas. El catorce de julio, día de la fiesta nacional, vio unos grandes fuegos artificiales. «Es diferente, ¡pero me encanta!», dice.',
        questions: [
          { q: '¿Cuántos besos se dan en Toulouse?', options: ['Dos', 'Uno', 'Cuatro'], answer: 'Dos' },
          { q: '¿Qué se come antes del postre?', options: ['El queso', 'La sopa', 'La ensalada'], answer: 'El queso' },
          { q: '¿Qué vio el catorce de julio?', options: ['Fuegos artificiales', 'Un desfile de coches', 'Una película'], answer: 'Fuegos artificiales' }
        ]
      },
      blank: {
        before: 'En France, on fait la bise, ', after: ' chez nous on se serre la main.',
        options: ['alors que', 'parce que', 'depuis'], answer: 'alors que',
        es: 'En Francia se saludan de beso, mientras que en mi país se dan la mano.',
        pron: 'An Frans, on fe la biz, a-lór ke she nu on se ser la man'
      },
      build: {
        es: 'En Francia se cena tarde.',
        target: 'En France, on dîne tard.',
        words: ['En', 'France,', 'on', 'dîne', 'tard.'],
        distractors: ['nous', 'tôt'],
        pron: 'An Frans, on din tar'
      },
      complex: {
        es: 'En mi país la comida más importante es al mediodía, mientras que aquí es en la noche.',
        target: "Chez nous, le repas le plus important est à midi, alors qu'ici c'est le soir.",
        words: ['Chez', 'nous,', 'le', 'repas', 'le', 'plus', 'important', 'est', 'à', 'midi,', 'alors', "qu'ici", "c'est", 'le', 'soir.'],
        distractors: ['moins', 'matin'],
        pron: 'She nu, le re-pá le plu zan-por-tán e ta mi-dí, a-lór ki-sí se le suár',
        tip: '«Le plus important» = el más importante. «Alors qu’ici» = mientras que aquí.'
      },
      conversation: {
        title: 'Una cena en casa de franceses',
        turns: [
          {
            other: 'Entrez, entrez ! Bienvenue chez nous.',
            otherEs: '¡Pase, pase! Bienvenido a nuestra casa.',
            otherPron: 'An-tré, an-tré! Bián-ve-nú she nu',
            options: [
              { t: 'Merci beaucoup. Voici des fleurs pour vous.', es: 'Muchas gracias. Aquí tiene unas flores.' },
              { t: 'Je suis à la retraite depuis un an.', es: 'Estoy jubilado desde hace un año.' },
              { t: "Ça fait une heure que j'attends.", es: 'Llevo una hora esperando.' }
            ],
            answer: 'Merci beaucoup. Voici des fleurs pour vous.'
          },
          {
            other: 'Vous voulez du fromage avant le dessert ?',
            otherEs: '¿Quiere queso antes del postre?',
            otherPron: 'Vu vu-lé du fro-másh a-ván le de-sér?',
            options: [
              { t: 'Selon le journal, oui.', es: 'Según el periódico, sí.' },
              { t: "Avec plaisir. Chez nous, on ne mange pas de fromage à la fin, c'est étonnant !", es: 'Con gusto. En mi país no se come queso al final, ¡qué sorprendente!' },
              { t: 'Je voudrais parler au responsable.', es: 'Quisiera hablar con el encargado.' }
            ],
            answer: "Avec plaisir. Chez nous, on ne mange pas de fromage à la fin, c'est étonnant !"
          },
          {
            other: "Et au Mexique, qu'est-ce qu'on mange à Noël ?",
            otherEs: '¿Y en México qué se come en Navidad?',
            otherPron: 'E o Mec-síc, kés-kon mansh a No-él?',
            options: [
              { t: 'Je fais du quarante.', es: 'Uso la cuarenta.' },
              { t: 'Il vaut mieux partir tôt.', es: 'Es mejor salir temprano.' },
              { t: 'On mange souvent de la dinde ou des tamales, en famille.', pron: 'On mansh su-ván de la dand u de ta-mál, an fa-míy.', es: 'Se come seguido pavo o tamales, en familia.' }
            ],
            answer: 'On mange souvent de la dinde ou des tamales, en famille.'
          }
        ]
      },
      note: "En Francia, al entrar a una tienda siempre se dice «Bonjour» y al salir «Merci, au revoir»: no saludar se ve como de mala educación. Y en la mesa, el pan se pone directo sobre el mantel, ¡no en el plato!",
      extra: {
        blanks: [
          {
            before: "C'est une vieille ", after: ' de la région.',
            options: ['coutume', 'repas', 'poli'], answer: 'coutume',
            es: 'Es una costumbre antigua de la región.',
            pron: 'Se tun viey cu-túm de la re-yión'
          },
          {
            before: "Le quatorze juillet, c'est la fête ", after: ' en France.',
            options: ['nationale', 'poli', 'étonnant'], answer: 'nationale',
            es: 'El catorce de julio es la fiesta nacional en Francia.',
            pron: 'Le ca-tórz yui-yé, se la fet na-sio-nál an Frans'
          }
        ],
        builds: [
          {
            es: 'Aquí se dan dos besos.',
            target: 'Ici, on se fait deux bises.',
            words: ['Ici,', 'on', 'se', 'fait', 'deux', 'bises.'],
            distractors: ['nous', 'main'],
            pron: 'I-sí, on se fe de biz'
          },
          {
            es: 'Es muy educado decir buenos días.',
            target: "C'est très poli de dire bonjour.",
            words: ["C'est", 'très', 'poli', 'de', 'dire', 'bonjour.'],
            distractors: ['repas', 'à'],
            pron: 'Se tre po-lí de dir bon-yur'
          }
        ],
        complexes: [
          {
            es: 'Lo que más me sorprende es que las tiendas cierran el domingo.',
            target: "Ce qui m'étonne le plus, c'est que les magasins ferment le dimanche.",
            words: ['Ce', 'qui', "m'étonne", 'le', 'plus,', "c'est", 'que', 'les', 'magasins', 'ferment', 'le', 'dimanche.'],
            distractors: ['moins', 'ouvrent'],
            pron: 'Se ki me-tón le plus, se ke le ma-ga-sán ferm le di-mánsh',
            tip: '«Ce qui m’étonne» = lo que me sorprende. Aquí «le plus» se dice con s: «le plus».'
          },
          {
            es: 'En Francia la gente come despacio y platica mucho en la mesa.',
            target: 'En France, les gens mangent lentement et ils parlent beaucoup à table.',
            words: ['En', 'France,', 'les', 'gens', 'mangent', 'lentement', 'et', 'ils', 'parlent', 'beaucoup', 'à', 'table.'],
            distractors: ['vite', 'mange'],
            pron: 'An Frans, le yan mansh lant-mán e il parl bo-cú a tabl',
            tip: '«Les gens» = la gente, pero en francés va en plural: «les gens mangent».'
          }
        ]
      }
    },
    {
      id: 'b1-naturaleza', level: 'B1', title: 'La naturaleza', icon: '🌳',
      desc: 'Salir al campo y cuidar la naturaleza, con el futuro: «nous ferons».',
      words: [
        { w: 'La forêt', pron: 'La fo-ré', es: 'El bosque', emoji: '🌲', cw: 'FORÊT' },
        { w: 'Une randonnée', pron: 'Un ran-do-né', es: 'Una caminata por el campo', emoji: '🥾', cw: 'RANDONNÉE' },
        { w: 'Protéger', pron: 'Pro-te-yé', es: 'Proteger', emoji: '🛡️', cw: 'PROTÉGER' },
        { w: 'Recycler', pron: 'Re-si-clé', es: 'Reciclar', emoji: '♻️', cw: 'RECYCLER' },
        { w: 'Les déchets', pron: 'Le de-shé', es: 'La basura', emoji: '🗑️', cw: 'DÉCHETS' },
        { w: 'Le climat', pron: 'Le cli-má', es: 'El clima', emoji: '🌍', cw: 'CLIMAT' },
        { w: 'Respirer', pron: 'Res-pi-ré', es: 'Respirar', emoji: '🌬️', cw: 'RESPIRER' },
        { w: 'Un oiseau', pron: 'An nua-zó', es: 'Un pájaro', emoji: '🐦', cw: 'OISEAU' }
      ],
      grammar: {
        title: 'El futuro: «je ferai», «nous irons»',
        text: [
          '👉 Para planes más lejanos: el verbo + «-ai», «-as», «-a»… Je marcherai = caminaré.',
          '👉 Algunos cambian: faire → je ferai, aller → j’irai, être → je serai, avoir → j’aurai.',
          '👉 Con «si»: s’il fait beau, nous ferons une randonnée (si hace buen tiempo, haremos una caminata).'
        ],
        examples: [
          { t: 'Demain, nous ferons une randonnée dans la forêt.', es: 'Mañana haremos una caminata por el bosque.', pron: 'De-mán, nu fe-rón zun ran-do-né dan la fo-ré' },
          { t: "S'il pleut, nous resterons à la maison.", es: 'Si llueve, nos quedaremos en la casa.', pron: 'Sil ple, nu res-te-rón a la me-zón' },
          { t: "Un jour, j'irai voir les Alpes.", es: 'Algún día iré a ver los Alpes.', pron: 'An yur, yi-ré vuár le zalp' }
        ]
      },
      reading: {
        title: 'Un domingo en el bosque',
        fr: "Tous les dimanches, Yves et Martine font une randonnée dans la forêt près de chez eux. Ils marchent trois heures, ils respirent l'air pur et ils écoutent les oiseaux. Mais la semaine dernière, ils ont vu beaucoup de déchets par terre : des bouteilles, des sacs en plastique… Alors, ils ont décidé d'agir. Dimanche prochain, ils iront dans la forêt avec des amis et ils ramasseront les déchets. « Si chacun fait un petit effort, nous protégerons la nature », dit Martine.",
        es: 'Todos los domingos, Yves y Martine hacen una caminata por el bosque cerca de su casa. Caminan tres horas, respiran aire puro y escuchan a los pájaros. Pero la semana pasada vieron mucha basura en el suelo: botellas, bolsas de plástico… Así que decidieron hacer algo. El próximo domingo irán al bosque con unos amigos y recogerán la basura. «Si cada uno hace un pequeño esfuerzo, protegeremos la naturaleza», dice Martine.',
        questions: [
          { q: '¿Cuánto caminan los domingos?', options: ['Tres horas', 'Una hora', 'Todo el día'], answer: 'Tres horas' },
          { q: '¿Qué vieron la semana pasada?', options: ['Mucha basura', 'Un incendio', 'Un venado'], answer: 'Mucha basura' },
          { q: '¿Qué harán el próximo domingo?', options: ['Recoger la basura con amigos', 'Quedarse en casa', 'Ir a la playa'], answer: 'Recoger la basura con amigos' }
        ]
      },
      blank: {
        before: "S'il fait beau demain, nous ", after: ' une randonnée.',
        options: ['ferons', 'faisons', 'faisions'], answer: 'ferons',
        es: 'Si mañana hace buen tiempo, haremos una caminata.',
        pron: 'Sil fe bo de-mán, nu fe-rón zun ran-do-né'
      },
      build: {
        es: 'Hay que proteger la naturaleza.',
        target: 'Il faut protéger la nature.',
        words: ['Il', 'faut', 'protéger', 'la', 'nature.'],
        distractors: ['recycler', 'forêt'],
        pron: 'Il fo pro-te-yé la na-túr'
      },
      complex: {
        es: 'En la casa reciclamos el papel y las botellas, y tiramos menos basura que antes.',
        target: "À la maison, nous recyclons le papier et les bouteilles, et nous jetons moins de déchets qu'avant.",
        words: ['À', 'la', 'maison,', 'nous', 'recyclons', 'le', 'papier', 'et', 'les', 'bouteilles,', 'et', 'nous', 'jetons', 'moins', 'de', 'déchets', "qu'avant."],
        distractors: ['plus', 'recycler'],
        pron: 'A la me-zón, nu re-si-clón le pa-pié e le bu-téy, e nu ye-tón muán de de-shé ka-ván',
        tip: '«Moins de… qu’avant» = menos… que antes. «Jeter» = tirar.'
      },
      conversation: {
        title: 'Planeando una salida',
        turns: [
          {
            other: "Qu'est-ce que tu feras samedi ?",
            otherEs: '¿Qué vas a hacer el sábado?',
            otherPron: 'Kés-ke tu fe-rá sam-dí?',
            options: [
              { t: "S'il fait beau, je ferai une randonnée à la montagne.", es: 'Si hace buen tiempo, haré una caminata en la montaña.' },
              { t: 'Mes collègues me manquent.', es: 'Extraño a mis compañeros.' },
              { t: 'Une demi-heure.', es: 'Media hora.' }
            ],
            answer: "S'il fait beau, je ferai une randonnée à la montagne."
          },
          {
            other: 'Super ! Je peux venir avec toi ?',
            otherEs: '¡Súper! ¿Puedo ir contigo?',
            otherPron: 'Su-pér! Ye pe ve-nír a-vec tuá?',
            options: [
              { t: 'Il paraît que le pain va augmenter.', es: 'Dicen que el pan va a subir.' },
              { t: 'Bien sûr ! On partira à huit heures.', es: '¡Claro! Saldremos a las ocho.' },
              { t: 'Je suis très déçu du service.', es: 'Estoy muy decepcionado del servicio.' }
            ],
            answer: 'Bien sûr ! On partira à huit heures.'
          },
          {
            other: "Et qu'est-ce que j'apporte ?",
            otherEs: '¿Y qué llevo?',
            otherPron: 'E kés-ke ya-pórt?',
            options: [
              { t: 'Au début, le film est long.', es: 'Al principio la película es larga.' },
              { t: 'Chez nous, on dîne tard.', es: 'En mi país se cena tarde.' },
              { t: "De l'eau et un sac pour les déchets. On ne laisse rien dans la nature !", pron: 'De lo e an sac pur le de-shé. On ne les rián dan la na-túr!', es: 'Agua y una bolsa para la basura. ¡No dejamos nada en la naturaleza!' }
            ],
            answer: "De l'eau et un sac pour les déchets. On ne laisse rien dans la nature !"
          }
        ]
      },
      note: "Francia tiene miles de kilómetros de senderos marcados con rayas blancas y rojas: son «les GR» (le ye-ér), de «grande randonnée». Y en todos los pueblos hay contenedores de colores para reciclar: separar la basura se dice «faire le tri» (fer le tri).",
      extra: {
        blanks: [
          {
            before: 'Dans la forêt, on ', after: ' un air pur.',
            options: ['respire', 'recycle', 'protège'], answer: 'respire',
            es: 'En el bosque se respira un aire puro.',
            pron: 'Dan la fo-ré, on res-pír an ner pur'
          },
          {
            before: "Un jour, j'", after: ' voir la mer Méditerranée.',
            options: ['irai', 'irons', 'iront'], answer: 'irai',
            es: 'Algún día iré a ver el mar Mediterráneo.',
            pron: 'An yur, yi-ré vuár la mer me-di-te-ra-né'
          }
        ],
        builds: [
          {
            es: 'Mañana habrá sol.',
            target: 'Demain, il y aura du soleil.',
            words: ['Demain,', 'il', 'y', 'aura', 'du', 'soleil.'],
            distractors: ['avait', 'pluie'],
            pron: 'De-mán, il i o-rá du so-léy'
          },
          {
            es: 'Escucho a los pájaros en el jardín.',
            target: "J'écoute les oiseaux dans le jardin.",
            words: ["J'écoute", 'les', 'oiseaux', 'dans', 'le', 'jardin.'],
            distractors: ['forêt', 'respire'],
            pron: 'Ye-cút le zua-zó dan le yar-dán'
          }
        ],
        complexes: [
          {
            es: 'Si todos reciclan, habrá menos basura en las calles.',
            target: 'Si tout le monde recycle, il y aura moins de déchets dans les rues.',
            words: ['Si', 'tout', 'le', 'monde', 'recycle,', 'il', 'y', 'aura', 'moins', 'de', 'déchets', 'dans', 'les', 'rues.'],
            distractors: ['plus', 'avait'],
            pron: 'Si tu le mond re-sícl, il i o-rá muán de de-shé dan le ru',
            tip: '«Il y aura» = habrá. Es el futuro de «il y a».'
          },
          {
            es: 'El próximo verano iremos a la montaña y dormiremos en una cabaña.',
            target: "L'été prochain, nous irons à la montagne et nous dormirons dans un chalet.",
            words: ["L'été", 'prochain,', 'nous', 'irons', 'à', 'la', 'montagne', 'et', 'nous', 'dormirons', 'dans', 'un', 'chalet.'],
            distractors: ['allons', 'dernier'],
            pron: 'Le-té pro-shán, nu zi-rón a la mon-táñ e nu dor-mi-rón dan zan sha-lé',
            tip: '«Nous irons» = iremos. Viene de «aller», pero cambia mucho.'
          }
        ]
      }
    },
    {
      id: 'b1-repaso', level: 'B1', title: 'Repaso: una carta a un amigo', icon: '✉️',
      desc: 'Repaso del nivel: opinar, aconsejar, imaginar y planear, todo junto.',
      words: [
        { w: 'Cher ami', pron: 'Sher a-mí', es: 'Querido amigo', emoji: '✉️', cw: 'AMI' },
        { w: "Je t'écris", pron: 'Ye te-crí', es: 'Te escribo', emoji: '✍️', cw: 'ÉCRIS' },
        { w: 'Des nouvelles', pron: 'De nu-vél', es: 'Noticias (de alguien)', emoji: '📬', cw: 'NOUVELLES' },
        { w: 'Grâce à', pron: 'Gras a', es: 'Gracias a', emoji: '🙏', cw: 'GRÂCE' },
        { w: 'Je me souviens', pron: 'Ye me su-vián', es: 'Me acuerdo', emoji: '🧠', cw: 'SOUVIENS' },
        { w: "J'ai hâte", pron: 'Ye at', es: 'Tengo muchas ganas (de que llegue)', emoji: '⏰', cw: 'HÂTE' },
        { w: "Je t'embrasse", pron: 'Ye tan-brás', es: 'Un abrazo, te mando besos', emoji: '🤗', cw: 'EMBRASSE' },
        { w: 'Amitiés', pron: 'A-mi-tié', es: 'Saludos cariñosos (al despedirse)', emoji: '💌', cw: 'AMITIÉS' }
      ],
      grammar: {
        title: 'Todo junto para escribir y platicar',
        text: [
          '👉 Opinar: «je trouve que…». Aconsejar: «à ta place, je…».',
          '👉 Imaginar: «si j’avais…, je…». Planear: «nous irons», «je ferai».',
          '👉 Unir ideas: «qui», «que», «où». ¡Ya puede contar casi todo!'
        ],
        examples: [
          { t: 'Je me souviens du jour où nous nous sommes rencontrés.', es: 'Me acuerdo del día en que nos conocimos.', pron: 'Ye me su-vián du yur u nu nu som ran-con-tré' },
          { t: 'Si tu venais au Mexique, je te montrerais ma ville.', es: 'Si vinieras a México, te enseñaría mi ciudad.', pron: 'Si tu ve-né o Mec-síc, ye te mon-tre-ré ma vil' },
          { t: "J'ai hâte de te revoir.", es: 'Tengo muchas ganas de volver a verte.', pron: 'Ye at de te re-vuár' }
        ]
      },
      reading: {
        title: 'Una carta para Bernard',
        fr: "Cher Bernard, je t'écris en français, grâce à mes leçons ! Je me souviens très bien du jour où nous nous sommes rencontrés à Lyon, il y a quarante ans. Depuis un an, je suis à la retraite et j'apprends ta langue tous les jours. Je trouve que c'est difficile, mais j'adore ça. L'été prochain, ma femme et moi, nous irons en France. Si tu es libre, nous pourrions passer quelques jours ensemble. J'ai hâte de te revoir ! Je t'embrasse. Amitiés, Pablo.",
        es: 'Querido Bernard: ¡te escribo en francés, gracias a mis clases! Me acuerdo muy bien del día en que nos conocimos en Lyon, hace cuarenta años. Desde hace un año estoy jubilado y aprendo tu idioma todos los días. Me parece difícil, pero me encanta. El próximo verano, mi esposa y yo iremos a Francia. Si estás libre, podríamos pasar unos días juntos. ¡Tengo muchas ganas de volver a verte! Un abrazo. Saludos cariñosos, Pablo.',
        questions: [
          { q: '¿Dónde se conocieron Pablo y Bernard?', options: ['En Lyon', 'En París', 'En México'], answer: 'En Lyon' },
          { q: '¿Desde cuándo está jubilado Pablo?', options: ['Desde hace un año', 'Desde hace diez años', 'Todavía trabaja'], answer: 'Desde hace un año' },
          { q: '¿Qué propone Pablo?', options: ['Pasar unos días juntos en Francia', 'Que Bernard aprenda español', 'Escribirse más seguido'], answer: 'Pasar unos días juntos en Francia' }
        ]
      },
      blank: {
        before: 'Je me souviens du jour ', after: ' nous sommes arrivés à Paris.',
        options: ['où', 'qui', 'que'], answer: 'où',
        es: 'Me acuerdo del día en que llegamos a París.',
        pron: 'Ye me su-vián du yur u nu som za-ri-vé a Pa-rí'
      },
      build: {
        es: 'Tengo muchas ganas de verte.',
        target: "J'ai hâte de te voir.",
        words: ["J'ai", 'hâte', 'de', 'te', 'voir.'],
        distractors: ['suis', 'à'],
        pron: 'Ye at de te vuár'
      },
      complex: {
        es: 'Si tienes tiempo el próximo verano, podríamos visitar juntos los castillos del Loira.',
        target: "Si tu as le temps l'été prochain, nous pourrions visiter ensemble les châteaux de la Loire.",
        words: ['Si', 'tu', 'as', 'le', 'temps', "l'été", 'prochain,', 'nous', 'pourrions', 'visiter', 'ensemble', 'les', 'châteaux', 'de', 'la', 'Loire.'],
        distractors: ['pouvons', 'dernier'],
        pron: 'Si tu a le tan le-té pro-shán, nu pu-rión vi-zi-té an-sámbl le sha-tó de la luár',
        tip: '«Nous pourrions» = podríamos. Es el condicional de «pouvoir».'
      },
      conversation: {
        title: 'Por fin en Francia',
        turns: [
          {
            other: 'Pablo ! Ça fait combien de temps ? Quarante ans ?',
            otherEs: '¡Pablo! ¿Cuánto tiempo hace? ¿Cuarenta años?',
            otherPron: 'Pa-bló! Sa fe com-bián de tan? Ca-ran-tán?',
            options: [
              { t: 'Presque ! Je suis tellement heureux de te revoir.', es: '¡Casi! Estoy tan feliz de volver a verte.' },
              { t: 'Il faut protéger la nature.', es: 'Hay que proteger la naturaleza.' },
              { t: 'Selon la radio, il y a une grève.', es: 'Según la radio, hay huelga.' }
            ],
            answer: 'Presque ! Je suis tellement heureux de te revoir.'
          },
          {
            other: "Et tu parles français maintenant ! C'est incroyable.",
            otherEs: '¡Y ahora hablas francés! Es increíble.',
            otherPron: 'E tu parl fran-sé mant-nán! Se tan-crua-yábl',
            options: [
              { t: 'Je voudrais échanger cette chemise.', es: 'Quisiera cambiar esta camisa.' },
              { t: "Merci ! J'étudie tous les jours depuis un an.", es: '¡Gracias! Estudio todos los días desde hace un año.' },
              { t: 'Au début, le film est ennuyeux.', es: 'Al principio la película es aburrida.' }
            ],
            answer: "Merci ! J'étudie tous les jours depuis un an."
          },
          {
            other: "Qu'est-ce que tu aimerais faire pendant ton séjour ?",
            otherEs: '¿Qué te gustaría hacer durante tu estancia?',
            otherPron: 'Kés-ke tu e-me-ré fer pan-dán ton se-yúr?',
            options: [
              { t: 'Je suis à la retraite.', es: 'Estoy jubilado.' },
              { t: "Ça fait une heure que j'attends.", es: 'Llevo una hora esperando.' },
              { t: "J'aimerais revoir Lyon et manger dans un bouchon, comme avant.", pron: 'Yem-ré re-vuár Lión e man-yé dan zan bu-shón, com a-ván.', es: 'Me gustaría volver a ver Lyon y comer en un «bouchon», como antes.' }
            ],
            answer: "J'aimerais revoir Lyon et manger dans un bouchon, comme avant."
          }
        ]
      },
      note: "¡Felicidades! Con el nivel B1 ya puede platicar de casi todo: contar su vida, opinar, aconsejar e imaginar. Para seguir mejorando, lo más importante es hablar con personas de verdad, aunque se equivoque. Los franceses dicen: «C'est en forgeant qu'on devient forgeron» (se tan for-yán kon de-vián for-ye-rón): la práctica hace al maestro.",
      extra: {
        blanks: [
          {
            before: "Je t'", after: ' de tout mon cœur.',
            options: ['embrasse', 'écris', 'souviens'], answer: 'embrasse',
            es: 'Te mando un abrazo con todo mi corazón.',
            pron: 'Ye tan-brás de tu mon ker'
          },
          {
            before: "C'est grâce ", after: ' toi que je parle français.',
            options: ['à', 'de', 'où'], answer: 'à',
            es: 'Gracias a ti hablo francés.',
            pron: 'Se gras a tuá ke ye parl fran-sé'
          }
        ],
        builds: [
          {
            es: 'Me acuerdo muy bien de ti.',
            target: 'Je me souviens très bien de toi.',
            words: ['Je', 'me', 'souviens', 'très', 'bien', 'de', 'toi.'],
            distractors: ['suis', 'à'],
            pron: 'Ye me su-vián tre bián de tuá'
          },
          {
            es: 'Mándame noticias pronto.',
            target: 'Donne-moi vite de tes nouvelles.',
            words: ['Donne-moi', 'vite', 'de', 'tes', 'nouvelles.'],
            distractors: ['écris', 'mes'],
            pron: 'Don-muá vit de te nu-vél'
          }
        ],
        complexes: [
          {
            es: 'Me parece que el francés es un idioma bonito, y estoy orgulloso de lo que he aprendido.',
            target: "Je trouve que le français est une belle langue, et je suis fier de ce que j'ai appris.",
            words: ['Je', 'trouve', 'que', 'le', 'français', 'est', 'une', 'belle', 'langue,', 'et', 'je', 'suis', 'fier', 'de', 'ce', 'que', "j'ai", 'appris.'],
            distractors: ['qui', 'peur'],
            pron: 'Ye truv ke le fran-sé e tun bel lang, e ye suí fiér de se ke ye a-prí',
            tip: '«Ce que» = lo que. «J’ai appris» = he aprendido.'
          },
          {
            es: 'Yo que tú, vendría en primavera: hace menos calor y hay menos turistas.',
            target: "À ta place, je viendrais au printemps : il fait moins chaud et il y a moins de touristes.",
            words: ['À', 'ta', 'place,', 'je', 'viendrais', 'au', 'printemps', ':', 'il', 'fait', 'moins', 'chaud', 'et', 'il', 'y', 'a', 'moins', 'de', 'touristes.'],
            distractors: ['plus', 'viens'],
            pron: 'A ta plas, ye vian-dré o pran-tán: il fe muán sho e il i a muán de tu-ríst',
            tip: '«Je viendrais» = vendría, de «venir».'
          }
        ]
      }
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
