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
              { t: 'Je suis rentré dimanche soir.', es: 'Regresé el domingo en la noche.' }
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
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
