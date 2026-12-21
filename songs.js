/* Aprender con canciones.

   Solo canciones de dominio público (tradicionales o de autores muertos
   hace más de 70 años): la letra completa puede ir en la app.

   Cada canción: estrofas -> líneas { t: texto, es: traducción, pron:
   cómo se pronuncia, con letras del español }. El audio es recitado
   (la voz no canta): cada línea se graba sola con tools/lumenon-songs.py
   y se juntan, así se sabe cuándo empieza cada línea y el resaltado de
   cada palabra va a tiempo.

   «card» es una canción con derechos de autor: no lleva letra, solo un
   botón para escucharla y sus palabras clave. */
(function (g) {
  function L(t, es, pron) { return { t: t, es: es, pron: pron }; }

  g.POLIGLOTA_SONGS = {
    fr: {
      songs: [
        {
          id: 'au-clair-de-la-lune', icon: '🌙', title: 'Au clair de la lune',
          desc: 'Canción tradicional (siglo XVIII). Pierrot y su pluma, a la luz de la luna.',
          listen: 'Au clair de la lune chanson traditionnelle',
          stanzas: [
            [
              L('Au clair de la lune,', 'A la luz de la luna,', 'O cler de la lun'),
              L('Mon ami Pierrot,', 'mi amigo Pierrot,', 'Mon na-mí Pie-ró'),
              L('Prête-moi ta plume', 'préstame tu pluma', 'Pret muá ta plum'),
              L('Pour écrire un mot.', 'para escribir unas palabras.', 'Pur e-crír an mo'),
              L('Ma chandelle est morte,', 'Mi vela se apagó,', 'Ma shan-dél e mort'),
              L('Je n\'ai plus de feu.', 'ya no tengo fuego.', 'Ye ne plu de fe'),
              L('Ouvre-moi ta porte', 'Ábreme tu puerta', 'Uvr muá ta port'),
              L('Pour l\'amour de Dieu.', 'por el amor de Dios.', 'Pur la-múr de Dié')
            ],
            [
              L('Au clair de la lune,', 'A la luz de la luna,', 'O cler de la lun'),
              L('Pierrot répondit :', 'Pierrot contestó:', 'Pie-ró re-pon-dí'),
              L('Je n\'ai pas de plume,', 'No tengo pluma,', 'Ye ne pa de plum'),
              L('Je suis dans mon lit.', 'estoy en mi cama.', 'Ye suí dan mon li'),
              L('Va chez la voisine,', 'Ve con la vecina,', 'Va she la vua-zín'),
              L('Je crois qu\'elle y est,', 'creo que está en casa,', 'Ye cruá kel i e'),
              L('Car dans sa cuisine', 'porque en su cocina', 'Car dan sa cui-zín'),
              L('On bat le briquet.', 'están prendiendo la lumbre.', 'On ba le bri-ké')
            ]
          ]
        },
        {
          id: 'a-la-claire-fontaine', icon: '⛲', title: 'À la claire fontaine',
          desc: 'Canción tradicional muy querida en Francia y en Quebec.',
          listen: 'À la claire fontaine chanson traditionnelle',
          stanzas: [
            [
              L('À la claire fontaine', 'En la fuente clara', 'A la cler fon-tén'),
              L('M\'en allant promener,', 'cuando salí a pasear,', 'Man na-lán prom-né'),
              L('J\'ai trouvé l\'eau si belle', 'encontré el agua tan bonita', 'Ye tru-vé lo si bel'),
              L('Que je m\'y suis baigné.', 'que me metí a bañar.', 'Ke ye mi suí be-ñé'),
              L('Il y a longtemps que je t\'aime,', 'Hace mucho tiempo que te quiero,', 'Il ia lon-tán ke ye tem'),
              L('Jamais je ne t\'oublierai.', 'nunca te olvidaré.', 'Ya-mé ye ne tu-bli-ré')
            ],
            [
              L('Sous les feuilles d\'un chêne', 'Bajo las hojas de un roble', 'Su le féi dan shen'),
              L('Je me suis fait sécher.', 'me puse a secar.', 'Ye me suí fe se-shé'),
              L('Sur la plus haute branche', 'En la rama más alta', 'Sur la plu ot bransh'),
              L('Un rossignol chantait.', 'cantaba un ruiseñor.', 'An ro-si-ñól shan-té'),
              L('Il y a longtemps que je t\'aime,', 'Hace mucho tiempo que te quiero,', 'Il ia lon-tán ke ye tem'),
              L('Jamais je ne t\'oublierai.', 'nunca te olvidaré.', 'Ya-mé ye ne tu-bli-ré')
            ]
          ]
        },
        {
          id: 'sur-le-pont-d-avignon', icon: '🌉', title: 'Sur le pont d\'Avignon',
          desc: 'Canción tradicional para bailar en ronda sobre el famoso puente.',
          listen: 'Sur le pont d\'Avignon chanson traditionnelle',
          stanzas: [
            [
              L('Sur le pont d\'Avignon,', 'En el puente de Aviñón,', 'Sur le pon da-vi-ñón'),
              L('L\'on y danse, l\'on y danse,', 'ahí se baila, ahí se baila,', 'Lon ni dans, lon ni dans'),
              L('Sur le pont d\'Avignon,', 'en el puente de Aviñón,', 'Sur le pon da-vi-ñón'),
              L('L\'on y danse tous en rond.', 'ahí se baila en ronda.', 'Lon ni dans tu zan ron')
            ],
            [
              L('Les beaux messieurs font comme ça,', 'Los señores elegantes hacen así,', 'Le bo me-sié fon com sa'),
              L('Et puis encore comme ça.', 'y luego otra vez así.', 'E pui zan-cór com sa'),
              L('Les belles dames font comme ça,', 'Las damas bonitas hacen así,', 'Le bel dam fon com sa'),
              L('Et puis encore comme ça.', 'y luego otra vez así.', 'E pui zan-cór com sa')
            ]
          ]
        },
        {
          id: 'frere-jacques', icon: '🔔', title: 'Frère Jacques',
          desc: 'La de «Martinillo, ¿dónde estás?», en su versión francesa original.',
          listen: 'Frère Jacques chanson traditionnelle',
          stanzas: [
            [
              L('Frère Jacques, frère Jacques,', 'Hermano Jacques, hermano Jacques,', 'Frer Yak, frer Yak'),
              L('Dormez-vous ? Dormez-vous ?', '¿Está dormido? ¿Está dormido?', 'Dor-mé vu? Dor-mé vu?'),
              L('Sonnez les matines, sonnez les matines,', 'Toque las campanas de la mañana,', 'So-né le ma-tín, so-né le ma-tín'),
              L('Ding, ding, dong. Ding, ding, dong.', 'Din, din, don. Din, din, don.', 'Ding, ding, dong. Ding, ding, dong.')
            ]
          ]
        }
      ],
      cards: [
        {
          id: 'la-mer', icon: '🌊', title: 'La Mer',
          artist: 'Charles Trenet (1946)',
          version: 'Versión de Tatiana Eva-Marie y Avalon Jazz Band',
          listen: 'La Mer Tatiana Eva-Marie Avalon Jazz Band',
          note: 'La letra completa no viene aquí porque tiene derechos de autor. Escúchela una vez solo por gusto; después aprenda estas palabras y búsquelas la siguiente vez que la oiga. En Spotify o Apple Music a veces se puede ver la letra mientras suena.',
          words: [
            L('la mer', 'el mar', 'la mer'),
            L('danser', 'bailar', 'dan-sé'),
            L('les golfes', 'los golfos', 'le golf'),
            L('des reflets d\'argent', 'reflejos de plata', 'de re-flé dar-yán'),
            L('la pluie', 'la lluvia', 'la pluí'),
            L('l\'été', 'el verano', 'le-té'),
            L('le ciel', 'el cielo', 'le siel'),
            L('les moutons', 'los borregos (en la canción, las nubes blancas)', 'le mu-tón'),
            L('les anges', 'los ángeles', 'le zansh'),
            L('une bergère', 'una pastora', 'un ber-shér'),
            L('l\'azur', 'el azul del cielo', 'la-zur'),
            L('infini', 'infinito', 'an-fi-ní'),
            L('les étangs', 'los estanques', 'le ze-tán'),
            L('les roseaux', 'los juncos', 'le ro-zó'),
            L('mouillés', 'mojados', 'mu-ié'),
            L('les oiseaux blancs', 'los pájaros blancos', 'le zua-zó blan'),
            L('les maisons', 'las casas', 'le me-zón'),
            L('rouillées', 'oxidadas', 'ru-ié'),
            L('bercer', 'arrullar', 'ber-sé'),
            L('une chanson d\'amour', 'una canción de amor', 'un shan-són da-múr'),
            L('le cœur', 'el corazón', 'le ker')
          ]
        }
      ]
    },

    it: {
      songs: [
        {
          id: 'santa-lucia', icon: '⛵', title: 'Santa Lucia',
          desc: 'Canción napolitana de 1849, en su versión en italiano.',
          listen: 'Santa Lucia canzone',
          stanzas: [
            [
              L('Sul mare luccica', 'Sobre el mar brilla', 'sul má-re lút-chi-ca'),
              L('l\'astro d\'argento,', 'el astro de plata,', 'lás-tro dar-dyén-to'),
              L('placida è l\'onda,', 'tranquila está la ola,', 'plá-chi-da e lón-da'),
              L('prospero il vento.', 'favorable el viento.', 'prós-pe-ro il vén-to'),
              L('Venite all\'agile', 'Vengan a la ágil', 've-ní-te al-lá-dyi-le'),
              L('barchetta mia,', 'barquita mía,', 'bar-két-ta mí-a'),
              L('Santa Lucia, Santa Lucia!', '¡Santa Lucía, Santa Lucía!', 'sán-ta lu-chí-a, sán-ta lu-chí-a')
            ],
            [
              L('Con questo zeffiro', 'Con esta brisa', 'con cués-to dzéf-fi-ro'),
              L('così soave,', 'tan suave,', 'co-sí so-á-ve'),
              L('oh, com\'è bello', '¡ay, qué bonito es', 'o, co-mé bél-lo'),
              L('star sulla nave!', 'estar en el barco!', 'star súl-la ná-ve'),
              L('Su, passeggeri,', '¡Vamos, pasajeros,', 'su, pas-sed-dyé-ri'),
              L('venite via!', 'vengan para acá!', 've-ní-te ví-a'),
              L('Santa Lucia, Santa Lucia!', '¡Santa Lucía, Santa Lucía!', 'sán-ta lu-chí-a, sán-ta lu-chí-a')
            ]
          ]
        },
        {
          id: 'fra-martino', icon: '🔔', title: 'Fra Martino',
          desc: 'La de «Martinillo, ¿dónde estás?», como la cantan en Italia.',
          listen: 'Fra Martino campanaro canzone',
          stanzas: [
            [
              L('Fra Martino campanaro,', 'Fray Martín, el campanero,', 'fra mar-tí-no cam-pa-ná-ro'),
              L('dormi tu? Dormi tu?', '¿duermes tú? ¿duermes tú?', 'dór-mi tu? dór-mi tu?'),
              L('Suona le campane, suona le campane,', 'Toca las campanas, toca las campanas,', 'suó-na le cam-pá-ne, suó-na le cam-pá-ne'),
              L('din, don, dan. Din, don, dan.', 'din, don, dan. Din, don, dan.', 'din, don, dan. din, don, dan.')
            ]
          ]
        },
        {
          id: 'giro-giro-tondo', icon: '🌍', title: 'Giro giro tondo',
          desc: 'La ronda que cantan todos los niños de Italia. Corta y fácil.',
          listen: 'Giro giro tondo canzone',
          stanzas: [
            [
              L('Giro giro tondo,', 'Gira, gira la ronda,', 'dyí-ro dyí-ro tón-do'),
              L('casca il mondo,', 'se cae el mundo,', 'cás-ca il món-do'),
              L('casca la terra,', 'se cae la tierra,', 'cás-ca la tér-ra'),
              L('tutti giù per terra!', '¡todos al suelo!', 'tút-ti dyu per tér-ra')
            ]
          ]
        }
      ],
      cards: []
    },

    en: {
      songs: [
        {
          id: 'my-bonnie', icon: '🌊', title: 'My Bonnie Lies over the Ocean',
          desc: 'Canción escocesa tradicional: alguien extraña a su amor al otro lado del mar.',
          listen: 'My Bonnie Lies over the Ocean song',
          stanzas: [
            [
              L('My Bonnie lies over the ocean,', 'Mi Bonnie está al otro lado del océano,', 'Mai Bó-ni láis óu-ver di óu-shan'),
              L('My Bonnie lies over the sea,', 'mi Bonnie está al otro lado del mar,', 'Mai Bó-ni láis óu-ver da si'),
              L('My Bonnie lies over the ocean,', 'mi Bonnie está al otro lado del océano,', 'Mai Bó-ni láis óu-ver di óu-shan'),
              L('Oh, bring back my Bonnie to me.', 'ay, tráiganme de vuelta a mi Bonnie.', 'Ou, bring bak mai Bó-ni tu mi')
            ],
            [
              L('Bring back, bring back,', 'Tráiganla, tráiganla,', 'Bring bak, bring bak'),
              L('Oh, bring back my Bonnie to me, to me.', 'ay, tráiganme de vuelta a mi Bonnie, a mí.', 'Ou, bring bak mai Bó-ni tu mi, tu mi'),
              L('Bring back, bring back,', 'Tráiganla, tráiganla,', 'Bring bak, bring bak'),
              L('Oh, bring back my Bonnie to me.', 'ay, tráiganme de vuelta a mi Bonnie.', 'Ou, bring bak mai Bó-ni tu mi')
            ]
          ]
        },
        {
          id: 'amazing-grace', icon: '🕊️', title: 'Amazing Grace',
          desc: 'Himno inglés de 1779, de los más cantados en el mundo.',
          listen: 'Amazing Grace hymn',
          stanzas: [
            [
              L('Amazing grace! How sweet the sound', '¡Gracia asombrosa! Qué dulce el sonido', 'A-méi-zing gréis! Jáu suit da sáund'),
              L('That saved a wretch like me!', 'que salvó a un desdichado como yo.', 'Dat séivd a rech láik mi'),
              L('I once was lost, but now am found,', 'Una vez estuve perdido, pero ahora me encontraron;', 'Ai uans uos lost, bat náu am fáund'),
              L('Was blind, but now I see.', 'estaba ciego, pero ahora veo.', 'Uos bláind, bat náu ai si')
            ],
            [
              L('\'Twas grace that taught my heart to fear,', 'Fue la gracia la que le enseñó a temer a mi corazón,', 'Tuos gréis dat tot mai jart tu fíer'),
              L('And grace my fears relieved;', 'y la gracia calmó mis miedos;', 'And gréis mai fíerz ri-lívd'),
              L('How precious did that grace appear', 'qué preciosa me pareció esa gracia', 'Jáu pré-shos did dat gréis a-píer'),
              L('The hour I first believed.', 'la hora en que creí por primera vez.', 'Di áuer ai ferst bi-lívd')
            ]
          ]
        },
        {
          id: 'home-on-the-range', icon: '🦬', title: 'Home on the Range',
          desc: 'Canción del oeste de Estados Unidos (1870): la vida en la pradera.',
          listen: 'Home on the Range song',
          stanzas: [
            [
              L('Oh, give me a home where the buffalo roam,', 'Ay, denme un hogar donde anden los búfalos,', 'Ou, guiv mi a jóum uer da bá-fa-lou róum'),
              L('Where the deer and the antelope play,', 'donde jueguen los venados y los antílopes,', 'Uer da díer and di án-ti-loup pléi'),
              L('Where seldom is heard a discouraging word,', 'donde casi nunca se oye una palabra triste,', 'Uer sél-dom is jerd a dis-kó-ra-ying uerd'),
              L('And the skies are not cloudy all day.', 'y el cielo no está nublado en todo el día.', 'And da skáis ar not cláu-di ol déi')
            ],
            [
              L('Home, home on the range,', 'Hogar, hogar en la pradera,', 'Jóum, jóum on da réinch'),
              L('Where the deer and the antelope play,', 'donde jueguen los venados y los antílopes,', 'Uer da díer and di án-ti-loup pléi'),
              L('Where seldom is heard a discouraging word,', 'donde casi nunca se oye una palabra triste,', 'Uer sél-dom is jerd a dis-kó-ra-ying uerd'),
              L('And the skies are not cloudy all day.', 'y el cielo no está nublado en todo el día.', 'And da skáis ar not cláu-di ol déi')
            ]
          ]
        }
      ],
      cards: []
    }
  };

  /* El texto que se graba y se resalta: líneas con salto de línea y una
     línea en blanco entre estrofas. La app y la grabadora lo arman igual. */
  g.POLIGLOTA_SONG_TEXT = function (song) {
    return song.stanzas.map(function (st) {
      return st.map(function (l) { return l.t; }).join('\n');
    }).join('\n\n');
  };
})(typeof window !== 'undefined' ? window : globalThis);
