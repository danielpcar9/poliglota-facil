(function (g) {
  g.POLIGLOTA_EXTRA = g.POLIGLOTA_EXTRA || {};
  g.POLIGLOTA_EXTRA.en = {
    cafeteria: {
      blanks: [
        { before: 'The breakfast here is very ', after: '.', options: ['delicious', 'lost', 'heavy'], answer: 'delicious', es: 'El desayuno aquí está muy rico.', pron: 'Da brék-fast jíar is vé-ri di-lí-shos.' },
        { before: 'Good morning, I would like some ', after: ', please.', options: ['passport', 'bread', 'church'], answer: 'bread', es: 'Buenos días, quisiera un poco de pan, por favor.', pron: 'Gud mór-nin, ai uud láik sam bred, plis.' }
      ],
      builds: [
        { es: '¿Podríamos tener una mesa junto a la ventana?', target: 'Could we have a table by the window?', words: ['Could', 'we', 'have', 'a', 'table', 'by', 'the', 'window?'], distractors: ['coffee', 'yesterday'], pron: 'Cud ui jav a téi-bol bai da uín-dou?' },
        { es: 'La cuenta, por favor. Todo estuvo delicioso.', target: 'The check, please. Everything was delicious.', words: ['The', 'check,', 'please.', 'Everything', 'was', 'delicious.'], distractors: ['ticket', 'slowly'], pron: 'Da chek, plis. Év-ri-zing uas di-lí-shos.' }
      ],
      complexes: [
        { es: 'Cuando terminemos el desayuno, caminaremos al parque.', target: 'When we finish breakfast, we will walk to the park.', words: ['When', 'we', 'finish', 'breakfast,', 'we', 'will', 'walk', 'to', 'the', 'park.'], distractors: ['sugar', 'airport'], pron: 'Uen ui fí-nish brék-fast, ui uil uok tu da park.', tip: 'when = cuando. Marca el momento: primero cuándo pasa una cosa, y luego lo que sigue.' },
        { es: 'Si el café está muy caliente, espero un poquito.', target: 'If the coffee is too hot, I wait a little.', words: ['If', 'the', 'coffee', 'is', 'too', 'hot,', 'I', 'wait', 'a', 'little.'], distractors: ['bread', 'quickly'], pron: 'If da có-fi is tu jot, ai uéit a lí-tol.', tip: 'if = si, el de la condición. If the coffee is too hot... = si el café está muy caliente, y luego lo que hace usted.' }
      ]
    },
    mercado: {
      blanks: [
        { before: 'Where can I find the fresh ', after: '?', options: ['fruit', 'key', 'doctor'], answer: 'fruit', es: '¿Dónde puedo encontrar la fruta fresca?', pron: 'Uér kan ai fáind da fresh frut?' },
        { before: 'Do you accept a ', after: ' here?', options: ['room', 'photo', 'card'], answer: 'card', es: '¿Aceptan tarjeta aquí?', pron: 'Du yu ak-sépt a kard jíar?' }
      ],
      builds: [
        { es: 'Hoy necesito huevos, leche y verduras.', target: 'I need eggs, milk, and vegetables today.', words: ['I', 'need', 'eggs,', 'milk,', 'and', 'vegetables', 'today.'], distractors: ['hotel', 'quickly'], pron: 'Ai nid egs, milk, and véch-te-bols tu-déi.' },
        { es: '¿Cuánto cuesta esta bolsa de naranjas?', target: 'How much is this bag of oranges?', words: ['How', 'much', 'is', 'this', 'bag', 'of', 'oranges?'], distractors: ['street', 'slowly'], pron: 'Jáu mach is dis bag of ó-ran-yes?' }
      ],
      complexes: [
        { es: 'Compro las verduras aquí porque siempre están frescas.', target: 'I buy vegetables here because they are always fresh.', words: ['I', 'buy', 'vegetables', 'here', 'because', 'they', 'are', 'always', 'fresh.'], distractors: ['cash', 'church'], pron: 'Ai bai véch-te-bols jíar bi-cós déi ar ól-ueis fresh.', tip: 'because = porque. Va justo antes de la razón: compra aquí because... están frescas.' },
        { es: 'Mientras mi hija paga, yo pongo todo en las bolsas.', target: 'While my daughter pays, I put everything in bags.', words: ['While', 'my', 'daughter', 'pays,', 'I', 'put', 'everything', 'in', 'bags.'], distractors: ['milk', 'expensive'], pron: 'Uáil mai dó-ter péis, ai put év-ri-zing in bags.', tip: 'while = mientras. Sirve cuando dos cosas pasan al mismo tiempo: ella paga y usted guarda.' }
      ]
    },
    hotel: {
      blanks: [
        { before: 'My ', after: ' is very heavy today.', options: ['suitcase', 'breakfast', 'church'], answer: 'suitcase', es: 'Mi maleta está muy pesada hoy.', pron: 'Mai sút-keis is vé-ri jé-vi tu-déi.' },
        { before: 'Here is my ', after: ', thank you.', options: ['coffee', 'passport', 'park'], answer: 'passport', es: 'Aquí está mi pasaporte, gracias.', pron: 'Jíar is mai pás-port, zank yu.' }
      ],
      builds: [
        { es: 'Mi cuarto está junto al elevador.', target: 'My room is next to the elevator.', words: ['My', 'room', 'is', 'next', 'to', 'the', 'elevator.'], distractors: ['pharmacy', 'delicious'], pron: 'Mai rum is next tu da é-le-vei-tor.' },
        { es: 'Salimos para el aeropuerto a las siete.', target: 'We leave for the airport at seven.', words: ['We', 'leave', 'for', 'the', 'airport', 'at', 'seven.'], distractors: ['eggs', 'quickly'], pron: 'Ui liv for da ér-port at sé-ven.' }
      ],
      complexes: [
        { es: 'Mi maleta está pesada, así que necesito el elevador.', target: 'My suitcase is heavy, so I need the elevator.', words: ['My', 'suitcase', 'is', 'heavy,', 'so', 'I', 'need', 'the', 'elevator.'], distractors: ['taxi', 'sugar'], pron: 'Mai sút-keis is jé-vi, sou ai nid da é-le-vei-tor.', tip: 'so = así que, por eso. Primero la causa y luego so con lo que necesita por esa causa.' },
        { es: 'Aunque el cuarto es chiquito, está muy tranquilo.', target: 'Although the room is small, it is very quiet.', words: ['Although', 'the', 'room', 'is', 'small,', 'it', 'is', 'very', 'quiet.'], distractors: ['key', 'birthday'], pron: 'Ol-dóu da rum is smol, it is vé-ri kuái-et.', tip: 'although = aunque. Reconoce una cosa, pero lo importante viene después: aunque es chiquito, está tranquilo.' }
      ]
    },
    doctor: {
      blanks: [
        { before: 'I had a ', after: ' last night.', options: ['taxi', 'fever', 'birthday'], answer: 'fever', es: 'Anoche tuve fiebre.', pron: 'Ai jad a fí-ver last náit.' },
        { before: 'Is there a ', after: ' near here?', options: ['pharmacy', 'bread', 'suitcase'], answer: 'pharmacy', es: '¿Hay una farmacia cerca de aquí?', pron: 'Is déar a fár-ma-si níar jíar?' }
      ],
      builds: [
        { es: 'Tengo alergia a la penicilina.', target: 'I have an allergy to penicillin.', words: ['I', 'have', 'an', 'allergy', 'to', 'penicillin.'], distractors: ['coffee', 'street'], pron: 'Ai jav an á-ler-yi tu pe-ni-sí-lin.' },
        { es: 'Por favor, revíseme la presión hoy.', target: 'Please check my blood pressure today.', words: ['Please', 'check', 'my', 'blood', 'pressure', 'today.'], distractors: ['airport', 'delicious'], pron: 'Plis chek mai blod pré-shor tu-déi.' }
      ],
      complexes: [
        { es: 'Si el dolor se pone peor, le llamaré.', target: 'If the pain gets worse, I will call you.', words: ['If', 'the', 'pain', 'gets', 'worse,', 'I', 'will', 'call', 'you.'], distractors: ['fever', 'bag'], pron: 'If da péin gets uers, ai uil col yu.', tip: 'if = si, el de la condición. Muy útil con el doctor: si pasa esto, entonces le llamo.' },
        { es: 'Camino todos los días porque le ayuda a mi salud.', target: 'I walk every day because it helps my health.', words: ['I', 'walk', 'every', 'day', 'because', 'it', 'helps', 'my', 'health.'], distractors: ['medicine', 'quickly'], pron: 'Ai uok év-ri déi bi-cós it jelps mai jelz.', tip: 'because = porque. Primero lo que hace usted, luego because y la razón.' }
      ]
    },
    familia: {
      blanks: [
        { before: 'We are celebrating a ', after: ' today.', options: ['pharmacy', 'ticket', 'birthday'], answer: 'birthday', es: 'Hoy estamos celebrando un cumpleaños.', pron: 'Ui ar sé-le-brei-ting a bérz-déi tu-déi.' },
        { before: 'My ', after: ' calls me every Sunday.', options: ['son', 'church', 'bread'], answer: 'son', es: 'Mi hijo me llama cada domingo.', pron: 'Mai san cols mi év-ri sán-dei.' }
      ],
      builds: [
        { es: 'Mi hija cocina muy bien en su cocina.', target: 'My daughter cooks very well in her kitchen.', words: ['My', 'daughter', 'cooks', 'very', 'well', 'in', 'her', 'kitchen.'], distractors: ['airport', 'slowly'], pron: 'Mai dó-ter kuks vé-ri uél in jer kít-chen.' },
        { es: '¿Nos podemos tomar una foto juntos, por favor?', target: 'Can we take a photo together, please?', words: ['Can', 'we', 'take', 'a', 'photo', 'together,', 'please?'], distractors: ['medicine', 'expensive'], pron: 'Kan ui téik a fóu-tou tu-gé-der, plis?' }
      ],
      complexes: [
        { es: 'Cuando estoy en su casa, cocinamos juntos.', target: 'When I am at her house, we cook together.', words: ['When', 'I', 'am', 'at', 'her', 'house,', 'we', 'cook', 'together.'], distractors: ['photo', 'elevator'], pron: 'Uen ai am at jer jáus, ui kuk tu-gé-der.', tip: 'when = cuando. Al principio marca el momento: when I am at her house... = cuando estoy en su casa...' },
        { es: 'Extraño a mis nietos, pero los veo seguido.', target: 'I miss my grandchildren, but I see them often.', words: ['I', 'miss', 'my', 'grandchildren,', 'but', 'I', 'see', 'them', 'often.'], distractors: ['kitchen', 'sugar'], pron: 'Ai mis mai gran-chíl-dren, bat ai si dem óf-ten.', tip: 'but = pero. Une dos ideas que se contraponen, y aquí lo bueno queda al final.' }
      ]
    },
    ciudad: {
      blanks: [
        { before: 'Excuse me, where is the ', after: '?', options: ['bathroom', 'breakfast', 'medicine'], answer: 'bathroom', es: 'Disculpe, ¿dónde está el baño?', pron: 'Ex-kiús mi, uér is da báz-rum?' },
        { before: 'The ', after: ' is across from the church.', options: ['coffee', 'key', 'park'], answer: 'park', es: 'El parque está frente a la iglesia.', pron: 'Da park is a-krós from da cherch.' }
      ],
      builds: [
        { es: 'Estoy perdido. ¿Me puede ayudar?', target: 'I am lost. Can you help me?', words: ['I', 'am', 'lost.', 'Can', 'you', 'help', 'me?'], distractors: ['birthday', 'quickly'], pron: 'Ai am lost. Kan yu jelp mi?' },
        { es: 'El banco está en esta calle.', target: 'The bank is on this street.', words: ['The', 'bank', 'is', 'on', 'this', 'street.'], distractors: ['suitcase', 'delicious'], pron: 'Da bank is on dis strit.' }
      ],
      complexes: [
        { es: 'Mientras esperamos el camión, vemos el mapa.', target: 'While we wait for the bus, we look at the map.', words: ['While', 'we', 'wait', 'for', 'the', 'bus,', 'we', 'look', 'at', 'the', 'map.'], distractors: ['church', 'sugar'], pron: 'Uáil ui uéit for da bas, ui luk at da map.', tip: 'while = mientras. Dos cosas al mismo tiempo: esperar el camión y ver el mapa.' },
        { es: 'Ya se está haciendo tarde, así que tomaremos el camión.', target: 'It is getting late, so we will take the bus.', words: ['It', 'is', 'getting', 'late,', 'so', 'we', 'will', 'take', 'the', 'bus.'], distractors: ['park', 'slowly'], pron: 'It is gé-ting léit, sou ui uil téik da bas.', tip: 'so = así que, por eso. Primero lo que pasa y luego so con la decisión.' }
      ]
    },
    numeros: {
      blanks: [
        {
          before: "That's twenty ",
          after: ', please.',
          options: ['dollars', 'hours', 'streets'],
          answer: 'dollars',
          es: 'Son veinte dólares, por favor.',
          pron: 'Dats tuén-ti dá-lars, plis'
        },
        {
          before: 'See you ',
          after: ' morning!',
          options: ['tomorrow', 'salad', 'church'],
          answer: 'tomorrow',
          es: '¡Nos vemos mañana en la mañana!',
          pron: 'Si yu tu-mó-rou mór-ning!'
        }
      ],
      builds: [
        {
          es: 'Son las tres y media.',
          target: "It's half past three.",
          words: ["It's", 'half', 'past', 'three.'],
          distractors: ['bank', 'sugar'],
          pron: 'Its jaf past zri'
        },
        {
          es: 'Hoy es lunes y mañana es martes.',
          target: 'Today is Monday and tomorrow is Tuesday.',
          words: ['Today', 'is', 'Monday', 'and', 'tomorrow', 'is', 'Tuesday.'],
          distractors: ['noon', 'bank'],
          pron: 'Tu-déi is Mán-dei and tu-mó-rou is Tiús-dei'
        }
      ],
      complexes: [
        {
          es: 'El museo abre a las diez, así que primero desayunamos con calma.',
          target: 'The museum opens at ten, so first we have a quiet breakfast.',
          words: ['The', 'museum', 'opens', 'at', 'ten,', 'so', 'first', 'we', 'have', 'a', 'quiet', 'breakfast.'],
          distractors: ['gate', 'tip'],
          pron: 'Da miu-sí-um óu-pens at ten, sou ferst ui jav a kuái-et brék-fast',
          tip: '«Have breakfast» (jav brék-fast) = desayunar. En inglés el desayuno se «tiene»: we have breakfast.'
        },
        {
          es: 'Si el camión sale a las ocho, tengo que levantarme a las seis.',
          target: 'If the bus leaves at eight, I have to get up at six.',
          words: ['If', 'the', 'bus', 'leaves', 'at', 'eight,', 'I', 'have', 'to', 'get', 'up', 'at', 'six.'],
          distractors: ['menu', 'church'],
          pron: 'If da bas livs at éit, ai jav tu guet ap at six',
          tip: '«I have to» (ai jav tu) = tengo que. Con eso organiza todo el día.'
        }
      ]
    },
    restaurante: {
      blanks: [
        {
          before: 'Could I have a glass of ',
          after: ', please?',
          options: ['water', 'gate', 'street'],
          answer: 'water',
          es: '¿Me podría dar un vaso de agua, por favor?',
          pron: 'Cud ai jav a glas ov uó-ter, plis?'
        },
        {
          before: 'What do you have for ',
          after: '?',
          options: ['dessert', 'passport', 'Monday'],
          answer: 'dessert',
          es: '¿Qué tienen de postre?',
          pron: 'Uat du yu jav for di-sért?'
        }
      ],
      builds: [
        {
          es: 'Voy a pedir la ensalada, por favor.',
          target: "I'll have the salad, please.",
          words: ["I'll", 'have', 'the', 'salad,', 'please.'],
          distractors: ['gate', 'church'],
          pron: 'Ail jav da sá-lad, plis'
        },
        {
          es: 'La cuenta, por favor. Todo estuvo delicioso.',
          target: 'The check, please. Everything was delicious.',
          words: ['The', 'check,', 'please.', 'Everything', 'was', 'delicious.'],
          distractors: ['flight', 'bus'],
          pron: 'Da chek, plis. Év-ri-zing uos di-lí-shos'
        }
      ],
      complexes: [
        {
          es: 'No como carne, así que voy a pedir el pescado con verduras.',
          target: "I don't eat meat, so I'll have the fish with vegetables.",
          words: ['I', "don't", 'eat', 'meat,', 'so', "I'll", 'have', 'the', 'fish', 'with', 'vegetables.'],
          distractors: ['gate', 'bank'],
          pron: 'Ai dount it mit, sou ail jav da fish uiz véch-te-bols',
          tip: '«I don’t eat…» (ai dount it) = no como… Muy útil si algo no le cae bien.'
        },
        {
          es: 'El postre se ve rico, pero ya estoy lleno.',
          target: 'The dessert looks good, but I am already full.',
          words: ['The', 'dessert', 'looks', 'good,', 'but', 'I', 'am', 'already', 'full.'],
          distractors: ['passport', 'map'],
          pron: 'Da di-sért luks gud, bat ai am ol-ré-di ful',
          tip: '«I am full» (ai am ful) = estoy lleno. Dicho con una sonrisa, queda muy bien.'
        }
      ]
    },
    viaje: {
      blanks: [
        {
          before: 'My ',
          after: ' is delayed two hours.',
          options: ['flight', 'salad', 'church'],
          answer: 'flight',
          es: 'Mi vuelo está retrasado dos horas.',
          pron: 'Mai flait is di-léid tu áu-ars'
        },
        {
          before: 'Can I have a ',
          after: ' seat, please?',
          options: ['window', 'chicken', 'bank'],
          answer: 'window',
          es: '¿Me puede dar un asiento de ventana, por favor?',
          pron: 'Ken ai jav a uín-dou sit, plis?'
        }
      ],
      builds: [
        {
          es: '¿Dónde está la puerta doce?',
          target: 'Where is gate twelve?',
          words: ['Where', 'is', 'gate', 'twelve?'],
          distractors: ['menu', 'salad'],
          pron: 'Uér is guéit tuelv?'
        },
        {
          es: 'Tengo una maleta para documentar.',
          target: 'I have one suitcase to check.',
          words: ['I', 'have', 'one', 'suitcase', 'to', 'check.'],
          distractors: ['dessert', 'church'],
          pron: 'Ai jav uan sút-keis tu chek'
        }
      ],
      complexes: [
        {
          es: 'Cuando aterrice el avión, voy a llamar a mi familia.',
          target: 'When the plane lands, I am going to call my family.',
          words: ['When', 'the', 'plane', 'lands,', 'I', 'am', 'going', 'to', 'call', 'my', 'family.'],
          distractors: ['salad', 'tip'],
          pron: 'Uen da plein lands, ai am góu-ing tu col mai fá-mi-li',
          tip: '«When» (uen) = cuando. Y «I am going to» = voy a, igual que en español.'
        },
        {
          es: 'Llego temprano al aeropuerto porque no me gusta andar con prisas.',
          target: "I get to the airport early because I don't like to rush.",
          words: ['I', 'get', 'to', 'the', 'airport', 'early', 'because', 'I', "don't", 'like', 'to', 'rush.'],
          distractors: ['menu', 'bank'],
          pron: 'Ai guet tu da ér-port ér-li bi-cós ai dount laik tu rash',
          tip: '«Because» (bi-cós) = porque. Y «rush» (rash) es andar con prisas.'
        }
      ]
    },
    conversar: {
      blanks: [
        {
          before: 'I ',
          after: ' with you, that is a good idea.',
          options: ['agree', 'check', 'order'],
          answer: 'agree',
          es: 'Estoy de acuerdo con usted, es una buena idea.',
          pron: 'Ai a-grí uiz yu, dat is a gud ai-día'
        },
        {
          before: "I'm not ",
          after: ', but I think so.',
          options: ['sure', 'gate', 'salad'],
          answer: 'sure',
          es: 'No estoy seguro, pero creo que sí.',
          pron: 'Aim not shur, bat ai zink sou'
        }
      ],
      builds: [
        {
          es: 'Claro, con mucho gusto.',
          target: 'Of course, with pleasure.',
          words: ['Of', 'course,', 'with', 'pleasure.'],
          distractors: ['gate', 'menu'],
          pron: 'Ov cors, uiz plé-shur'
        },
        {
          es: 'Creo que tiene razón.',
          target: 'I think you are right.',
          words: ['I', 'think', 'you', 'are', 'right.'],
          distractors: ['flight', 'salad'],
          pron: 'Ai zink yu ar rait'
        }
      ],
      complexes: [
        {
          es: 'Primero que nada, gracias por la invitación, la pasé muy bien.',
          target: 'First of all, thank you for the invitation, I had a great time.',
          words: ['First', 'of', 'all,', 'thank', 'you', 'for', 'the', 'invitation,', 'I', 'had', 'a', 'great', 'time.'],
          distractors: ['gate', 'check'],
          pron: 'Ferst ov ol, zank yu for da in-vi-téi-shon, ai jad a gréit taim',
          tip: '«I had a great time» (ai jad a gréit taim) = la pasé muy bien. Perfecta para despedirse.'
        },
        {
          es: 'Aquí hace frío; sin embargo, la gente es muy cálida.',
          target: 'The weather here is cold; however, the people are very warm.',
          words: ['The', 'weather', 'here', 'is', 'cold;', 'however,', 'the', 'people', 'are', 'very', 'warm.'],
          distractors: ['suitcase', 'menu'],
          pron: 'Da ué-der jíar is could, jau-é-ver, da pí-pol ar vé-ri uorm',
          tip: '«However» (jau-é-ver) = sin embargo. Suena muy elegante en una plática.'
        }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
