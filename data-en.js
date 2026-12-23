(function (g) {
  g.POLIGLOTA_DATA = g.POLIGLOTA_DATA || {};
  g.POLIGLOTA_DATA.en = {
    lang: 'en', name: 'Inglés', flag: '🇺🇸', code: 'en-US',
    themes: [
      {
        id: 'cafeteria', title: 'Cafetería y saludos', icon: '☕', desc: 'Saludar, pedir su café y pagar con confianza',
        words: [
          { w: 'Good morning', pron: 'Gud mór-nin', es: 'Buenos días', emoji: '👋', cw: 'MORNING' },
          { w: 'Coffee', pron: 'Có-fi', es: 'Café', emoji: '☕', cw: 'COFFEE' },
          { w: 'Water', pron: 'Uó-ter', es: 'Agua', emoji: '💧', cw: 'WATER' },
          { w: 'Breakfast', pron: 'Brék-fast', es: 'Desayuno', emoji: '🍳', cw: 'BREAKFAST' },
          { w: 'Bread', pron: 'Bred', es: 'Pan', emoji: '🍞', cw: 'BREAD' },
          { w: 'Please', pron: 'Plis', es: 'Por favor', emoji: '🙏', cw: 'PLEASE' },
          { w: 'The check', pron: 'Da chek', es: 'La cuenta', emoji: '🧾', cw: 'CHECK' },
          { w: 'Delicious', pron: 'Di-lí-shos', es: 'Delicioso, muy rico', emoji: '😋', cw: 'DELICIOUS' }
        ],
        blank: { before: 'I would like a cup of ', after: ', please.', options: ['coffee', 'ticket', 'doctor'], answer: 'coffee', es: 'Quisiera una taza de café, por favor.', pron: 'Ai uud láik a kap of có-fi, plis.' },
        build: { es: 'Disculpe, ¿podría traerme más agua, por favor?', target: 'Excuse me, could you bring more water, please?', words: ['Excuse', 'me,', 'could', 'you', 'bring', 'more', 'water,', 'please?'], distractors: ['ticket', 'yesterday'], pron: 'Ex-kiús mi, cud yu bring mor uó-ter, plis?' },
        complex: { es: 'Tomo mi café sin azúcar porque cuido mi salud.', target: 'I drink my coffee without sugar because I take care of my health.', words: ['I', 'drink', 'my', 'coffee', 'without', 'sugar', 'because', 'I', 'take', 'care', 'of', 'my', 'health.'], distractors: ['hotel', 'quickly'], pron: 'Ai drink mai có-fi ui-dáut shú-gar bi-cós ai téik kéar of mai jelz.', tip: 'because = porque. Va justo antes de la razón: primero lo que hace, luego because y el porqué.' },
        conversation: { title: 'En la cafetería', turns: [
          { other: 'Good morning! What would you like today?', otherEs: '¡Buenos días! ¿Qué quisiera hoy?', otherPron: 'Gud mór-nin! Uat uud yu láik tu-déi?',
            options: [
              { t: 'A cup of coffee and eggs, please.', es: 'Una taza de café y huevos, por favor.' },
              { t: 'The hotel is two blocks from here.', es: 'El hotel está a dos cuadras de aquí.' },
              { t: 'I take this medicine every morning.', es: 'Tomo esta medicina cada mañana.' }
            ], answer: 'A cup of coffee and eggs, please.' },
          { other: 'Of course. How would you like your coffee?', otherEs: 'Claro. ¿Cómo quisiera su café?', otherPron: 'Of cors. Jáu uud yu láik yor có-fi?',
            options: [
              { t: 'Yes, the coffee here is delicious.', es: 'Sí, el café de aquí está delicioso.' },
              { t: 'Black, without sugar, please.', es: 'Negro, sin azúcar, por favor.' },
              { t: 'I have a reservation under my name.', es: 'Tengo una reservación a mi nombre.' }
            ], answer: 'Black, without sugar, please.' },
          { other: 'Here you are. Anything else for you?', otherEs: 'Aquí tiene. ¿Algo más para usted?', otherPron: 'Jíar yu ar. É-ni-zing els for yu?',
            options: [
              { t: 'I would like a room with two beds.', es: 'Quisiera un cuarto con dos camas.' },
              { t: 'The pharmacy is next to the bank.', es: 'La farmacia está junto al banco.' },
              { t: 'No, thank you. Could I have the check, please?', pron: 'Nou, zank yu. Cud ai jav da chek, plis?', es: 'No, gracias. ¿Me trae la cuenta, por favor?' }
            ], answer: 'No, thank you. Could I have the check, please?' }
        ]},
        note: 'En Estados Unidos le van a preguntar casi siempre: «For here or to go?» («For jíar or tu góu?»), que es ¿para aquí o para llevar? Con un «For here, please» se sienta tranquilo a disfrutar su café.'
      },
      {
        id: 'numeros',
        title: 'Números, horas y días',
        icon: '🕒',
        desc: 'Contar, preguntar la hora y quedar con alguien.',
        words: [
          { w: 'One, two, three', pron: 'Uan, tu, zri', es: 'Uno, dos, tres', emoji: '🔢', cw: 'THREE' },
          { w: 'Ten', pron: 'Ten', es: 'Diez', emoji: '🔟', cw: 'TEN' },
          { w: 'Twenty dollars', pron: 'Tuén-ti dá-lars', es: 'Veinte dólares', emoji: '💵', cw: 'TWENTY' },
          { w: 'What time is it?', pron: 'Uat taim is it?', es: '¿Qué hora es?', emoji: '🕒', cw: 'TIME' },
          { w: 'Noon', pron: 'Nun', es: 'Mediodía', emoji: '🕛', cw: 'NOON' },
          { w: 'Today', pron: 'Tu-déi', es: 'Hoy', emoji: '📅', cw: 'TODAY' },
          { w: 'Tomorrow', pron: 'Tu-mó-rou', es: 'Mañana', emoji: '⏭️', cw: 'TOMORROW' },
          { w: 'Monday', pron: 'Mán-dei', es: 'Lunes', emoji: '🗓️', cw: 'MONDAY' }
        ],
        blank: {
          before: 'The store opens at nine in the ',
          after: '.',
          options: ['morning', 'dollars', 'street'],
          answer: 'morning',
          es: 'La tienda abre a las nueve de la mañana.',
          pron: 'Da stor óu-pens at náin in da mór-ning'
        },
        build: {
          es: 'Nos vemos mañana a las diez.',
          target: 'See you tomorrow at ten.',
          words: ['See', 'you', 'tomorrow', 'at', 'ten.'],
          distractors: ['church', 'sugar'],
          pron: 'Si yu tu-mó-rou at ten'
        },
        complex: {
          es: 'El lunes no puedo, pero el martes estoy libre toda la tarde.',
          target: "I can't on Monday, but I'm free all Tuesday afternoon.",
          words: ['I', "can't", 'on', 'Monday,', 'but', "I'm", 'free', 'all', 'Tuesday', 'afternoon.'],
          distractors: ['bank', 'suitcase'],
          pron: 'Ai kant on Mán-dei, bat aim fri ol Tiús-dei af-ter-nún',
          tip: 'En inglés los días llevan mayúscula y van con «on»: «on Monday» = el lunes.'
        },
        conversation: {
          title: 'Quedando con un amigo',
          turns: [
            {
              other: 'Would you like to get coffee this week?',
              otherEs: '¿Le gustaría tomar un café esta semana?',
              otherPron: 'Uud yu laik tu guet có-fi dis uík?',
              options: [
                { t: 'I would love to! How about Wednesday?', es: '¡Me encantaría! ¿Qué tal el miércoles?' },
                { t: 'My room is on the third floor.', es: 'Mi cuarto está en el tercer piso.' },
                { t: 'I take this medicine twice a day.', es: 'Tomo esta medicina dos veces al día.' }
              ],
              answer: 'I would love to! How about Wednesday?'
            },
            {
              other: 'Wednesday works. What time?',
              otherEs: 'El miércoles me queda bien. ¿A qué hora?',
              otherPron: 'Uéns-dei uerks. Uat taim?',
              options: [
                { t: 'Two pounds of apples, please.', es: 'Dos libras de manzanas, por favor.' },
                { t: 'Around ten thirty, at the café on the corner.', es: 'Como a las diez y media, en el café de la esquina.' },
                { t: 'Where is the bathroom?', es: '¿Dónde está el baño?' }
              ],
              answer: 'Around ten thirty, at the café on the corner.'
            },
            {
              other: 'Great, see you on Wednesday!',
              otherEs: '¡Perfecto, nos vemos el miércoles!',
              otherPron: 'Gréit, si yu on Uéns-dei!',
              options: [
                { t: 'Turn left at the bank.', es: 'Dé vuelta a la izquierda en el banco.' },
                { t: 'How much is it?', es: '¿Cuánto cuesta?' },
                { t: 'See you then. Have a nice day!', pron: 'Si yu den. Jav a nais dei!', es: 'Nos vemos entonces. ¡Que tenga buen día!' }
              ],
              answer: 'See you then. Have a nice day!'
            }
          ]
        },
        note: 'En Estados Unidos la hora se dice casi siempre en 12 horas: «3 p.m.» (zri pi em) son las tres de la tarde y «7 a.m.» (sé-ven ei em) las siete de la mañana. Y la fecha se escribe al revés que en español: 12/3 es el 3 de diciembre, no el 12 de marzo.'
      },
      {
        id: 'mercado', title: 'Mercado y compras', icon: '🧺', desc: 'Preguntar precios y pagar en la tienda',
        words: [
          { w: 'How much is it?', pron: 'Jáu mach is it?', es: '¿Cuánto cuesta?', emoji: '🏷️', cw: 'HOWMUCH' },
          { w: 'Fresh fruit', pron: 'Fresh frut', es: 'Fruta fresca', emoji: '🍎', cw: 'FRUIT' },
          { w: 'Vegetables', pron: 'Véch-te-bols', es: 'Verduras', emoji: '🥕', cw: 'VEGETABLES' },
          { w: 'Milk', pron: 'Milk', es: 'Leche', emoji: '🥛', cw: 'MILK' },
          { w: 'Eggs', pron: 'Egs', es: 'Huevos', emoji: '🥚', cw: 'EGGS' },
          { w: 'A bag', pron: 'Ei bag', es: 'Una bolsa', emoji: '🛍️', cw: 'BAG' },
          { w: 'Cash', pron: 'Kash', es: 'Efectivo', emoji: '💵', cw: 'CASH' },
          { w: 'Card', pron: 'Kard', es: 'Tarjeta', emoji: '💳', cw: 'CARD' }
        ],
        blank: { before: 'I will pay in ', after: ', thank you.', options: ['bread', 'cash', 'morning'], answer: 'cash', es: 'Pagaré en efectivo, gracias.', pron: 'Ai uil péi in kash, zank yu.' },
        build: { es: 'Disculpe, ¿cuánto cuestan estos jitomates?', target: 'Excuse me, how much are these tomatoes?', words: ['Excuse', 'me,', 'how', 'much', 'are', 'these', 'tomatoes?'], distractors: ['pharmacy', 'slowly'], pron: 'Ex-kiús mi, jáu mach ar dís to-méi-tous?' },
        complex: { es: 'Los aguacates se ven bien, pero hoy están muy caros.', target: 'The avocados look good, but they are too expensive today.', words: ['The', 'avocados', 'look', 'good,', 'but', 'they', 'are', 'too', 'expensive', 'today.'], distractors: ['breakfast', 'doctor'], pron: 'Da a-vo-cá-dous luk gud, bat déi ar tu ex-pén-siv tu-déi.', tip: 'but = pero. Une dos ideas que se contraponen: se ven bien, pero están caros.' },
        conversation: { title: 'En el súper', turns: [
          { other: 'Good afternoon! Can I help you find something?', otherEs: '¡Buenas tardes! ¿Le ayudo a buscar algo?', otherPron: 'Gud af-ter-nún! Kan ai jelp yu fáind sám-zing?',
            options: [
              { t: 'Yes, please. Where is the milk?', es: 'Sí, por favor. ¿Dónde está la leche?' },
              { t: 'I slept very well, thank you.', es: 'Dormí muy bien, gracias.' },
              { t: "My appointment is at ten o'clock.", es: 'Mi cita es a las diez.' }
            ], answer: 'Yes, please. Where is the milk?' },
          { other: 'The milk is in aisle three. Do you need a bag?', otherEs: 'La leche está en el pasillo tres. ¿Necesita una bolsa?', otherPron: 'Da milk is in áil zri. Du yu nid a bag?',
            options: [
              { t: "No, I don't have a fever.", es: 'No, no tengo fiebre.' },
              { t: 'Yes, one bag, please.', es: 'Sí, una bolsa, por favor.' },
              { t: 'Turn left at the corner.', es: 'Dé vuelta a la izquierda en la esquina.' }
            ], answer: 'Yes, one bag, please.' },
          { other: 'Your total is twelve dollars. Cash or card?', otherEs: 'Su total es doce dólares. ¿Efectivo o tarjeta?', otherPron: 'Yor tóu-tal is tuélv dó-lars. Kash or kard?',
            options: [
              { t: 'Cash, please. Here you are.', pron: 'Kash, plis. Jíar yu ar.', es: 'Efectivo, por favor. Aquí tiene.' },
              { t: 'I would like it without sugar.', es: 'Lo quisiera sin azúcar.' },
              { t: 'The room has two beds.', es: 'El cuarto tiene dos camas.' }
            ], answer: 'Cash, please. Here you are.' }
        ]},
        note: 'El libro dice «inexpensive» («in-ex-pén-siv») para barato, pero en la calle todos dicen «cheap» («chip»). Y si ve un letrero que dice «on sale» («on séil»), aproveche: está en oferta.'
      },
      {
        id: 'restaurante',
        title: 'En el restaurante',
        icon: '🍽️',
        desc: 'Pedir mesa, ordenar y dejar la propina.',
        words: [
          { w: 'Menu', pron: 'Mé-niu', es: 'Menú, carta', emoji: '📜', cw: 'MENU' },
          { w: 'Table for two', pron: 'Téi-bol for tu', es: 'Mesa para dos', emoji: '🪑', cw: 'TABLE' },
          { w: 'Chicken', pron: 'Chí-ken', es: 'Pollo', emoji: '🍗', cw: 'CHICKEN' },
          { w: 'Fish', pron: 'Fish', es: 'Pescado', emoji: '🐟', cw: 'FISH' },
          { w: 'Salad', pron: 'Sá-lad', es: 'Ensalada', emoji: '🥗', cw: 'SALAD' },
          { w: 'Dessert', pron: 'Di-sért', es: 'Postre', emoji: '🍰', cw: 'DESSERT' },
          { w: 'To go', pron: 'Tu góu', es: 'Para llevar', emoji: '🥡', cw: 'TOGO' },
          { w: 'Tip', pron: 'Tip', es: 'Propina', emoji: '💵', cw: 'TIP' }
        ],
        blank: {
          before: "I'll have the ",
          after: ' with rice, please.',
          options: ['chicken', 'street', 'bank'],
          answer: 'chicken',
          es: 'Voy a pedir el pollo con arroz, por favor.',
          pron: 'Ail jav da chí-ken uiz rais, plis'
        },
        build: {
          es: 'Una mesa para dos, por favor.',
          target: 'A table for two, please.',
          words: ['A', 'table', 'for', 'two,', 'please.'],
          distractors: ['church', 'sugar'],
          pron: 'A téi-bol for tu, plis'
        },
        complex: {
          es: 'La comida estuvo deliciosa, pero no tengo lugar para el postre.',
          target: 'The food was delicious, but I have no room for dessert.',
          words: ['The', 'food', 'was', 'delicious,', 'but', 'I', 'have', 'no', 'room', 'for', 'dessert.'],
          distractors: ['bus', 'map'],
          pron: 'Da fud uos di-lí-shos, bat ai jav nou rum for di-sért',
          tip: '«No room for dessert» es una frase muy usada: «room» aquí no es cuarto, es lugar o espacio.'
        },
        conversation: {
          title: 'Cenando en un restaurante',
          turns: [
            {
              other: 'Hi! How many people?',
              otherEs: '¡Hola! ¿Cuántas personas?',
              otherPron: 'Jai! Jau mé-ni pí-pol?',
              options: [
                { t: 'Just two, please. By the window if possible.', es: 'Solo dos, por favor. Junto a la ventana si se puede.' },
                { t: 'The bus stop is next to the bank.', es: 'La parada del camión está junto al banco.' },
                { t: 'I have a headache.', es: 'Me duele la cabeza.' }
              ],
              answer: 'Just two, please. By the window if possible.'
            },
            {
              other: 'Are you ready to order?',
              otherEs: '¿Ya están listos para ordenar?',
              otherPron: 'Ar yu ré-di tu ór-der?',
              options: [
                { t: 'My room is on the third floor.', es: 'Mi cuarto está en el tercer piso.' },
                { t: "Yes, I'll have the chicken and a glass of water.", es: 'Sí, voy a pedir el pollo y un vaso de agua.' },
                { t: 'Two pounds of apples, please.', es: 'Dos libras de manzanas, por favor.' }
              ],
              answer: "Yes, I'll have the chicken and a glass of water."
            },
            {
              other: 'How was everything?',
              otherEs: '¿Qué tal estuvo todo?',
              otherPron: 'Jau uos év-ri-zing?',
              options: [
                { t: 'Excuse me, where is the church?', es: 'Disculpe, ¿dónde está la iglesia?' },
                { t: 'See you tomorrow at ten.', es: 'Nos vemos mañana a las diez.' },
                { t: 'Delicious, thank you! Can I have the check, please?', pron: 'Di-lí-shos, zank yu! Can ai jav da chek, plis?', es: '¡Delicioso, gracias! ¿Me trae la cuenta, por favor?' }
              ],
              answer: 'Delicious, thank you! Can I have the check, please?'
            }
          ]
        },
        note: 'En Estados Unidos la propina, «tip», no viene incluida y se acostumbra dejar entre 15 y 20 por ciento. El agua de la llave es gratis y casi siempre la sirven con hielo sin pedirla. Y si le sobra comida, pida «a box» (a box) para llevársela: es de lo más normal.'
      },
      {
        id: 'hotel', title: 'Hotel y viaje', icon: '🏨', desc: 'Llegar al hotel y pedir lo que necesita',
        words: [
          { w: 'Reservation', pron: 'Re-ser-véi-shon', es: 'Reservación', emoji: '🛎️', cw: 'RESERVE' },
          { w: 'Room', pron: 'Rum', es: 'Cuarto, habitación', emoji: '🛏️', cw: 'ROOM' },
          { w: 'Key', pron: 'Ki', es: 'Llave', emoji: '🔑', cw: 'KEY' },
          { w: 'Elevator', pron: 'É-le-vei-tor', es: 'Elevador, ascensor', emoji: '🛗', cw: 'ELEVATOR' },
          { w: 'Suitcase', pron: 'Sút-keis', es: 'Maleta', emoji: '🧳', cw: 'SUITCASE' },
          { w: 'Passport', pron: 'Pás-port', es: 'Pasaporte', emoji: '🛂', cw: 'PASSPORT' },
          { w: 'Taxi', pron: 'Ták-si', es: 'Taxi', emoji: '🚕', cw: 'TAXI' },
          { w: 'Airport', pron: 'Ér-port', es: 'Aeropuerto', emoji: '✈️', cw: 'AIRPORT' }
        ],
        blank: { before: 'I have a ', after: ' under my name.', options: ['reservation', 'pharmacy', 'breakfast'], answer: 'reservation', es: 'Tengo una reservación a mi nombre.', pron: 'Ai jav a re-ser-véi-shon án-der mai néim.' },
        build: { es: '¿Podría pedirme un taxi, por favor?', target: 'Could you call a taxi for me, please?', words: ['Could', 'you', 'call', 'a', 'taxi', 'for', 'me,', 'please?'], distractors: ['eggs', 'delicious'], pron: 'Cud yu col a ták-si for mi, plis?' },
        complex: { es: 'Cuando llegue al hotel, le llamaré a mi hija.', target: 'When I arrive at the hotel, I will call my daughter.', words: ['When', 'I', 'arrive', 'at', 'the', 'hotel,', 'I', 'will', 'call', 'my', 'daughter.'], distractors: ['sugar', 'expensive'], pron: 'Uen ai a-ráiv at da jo-tél, ai uil col mai dó-ter.', tip: 'when = cuando. Al principio de la frase marca el momento: when I arrive... = cuando llegue...' },
        conversation: { title: 'En la recepción', turns: [
          { other: 'Welcome! Do you have a reservation?', otherEs: '¡Bienvenido! ¿Tiene reservación?', otherPron: 'Uél-kam! Du yu jav a re-ser-véi-shon?',
            options: [
              { t: 'Yes, under my name, for three nights.', es: 'Sí, a mi nombre, por tres noches.' },
              { t: 'I take it black, without sugar.', es: 'Lo tomo negro, sin azúcar.' },
              { t: 'My knee hurts a little.', es: 'Me duele un poco la rodilla.' }
            ], answer: 'Yes, under my name, for three nights.' },
          { other: 'Here is your key. Your room is on the third floor.', otherEs: 'Aquí está su llave. Su cuarto está en el tercer piso.', otherPron: 'Jíar is yor ki. Yor rum is on da zerd flor.',
            options: [
              { t: 'I would like a dozen eggs, please.', es: 'Quisiera una docena de huevos, por favor.' },
              { t: 'Thank you. Where is the elevator?', es: 'Gracias. ¿Dónde está el elevador?' },
              { t: "No, I don't need a doctor.", es: 'No, no necesito un doctor.' }
            ], answer: 'Thank you. Where is the elevator?' },
          { other: 'Breakfast is from seven to ten. Anything else?', otherEs: 'El desayuno es de siete a diez. ¿Algo más?', otherPron: 'Brék-fast is from sé-ven tu ten. É-ni-zing els?',
            options: [
              { t: 'The tomatoes are very fresh today.', es: 'Los jitomates están muy frescos hoy.' },
              { t: 'I live with my daughter and grandchildren.', es: 'Vivo con mi hija y mis nietos.' },
              { t: 'Could you wake me up at six, please?', pron: 'Cud yu uéik mi ap at siks, plis?', es: '¿Podría despertarme a las seis, por favor?' }
            ], answer: 'Could you wake me up at six, please?' }
        ]},
        note: 'Ojo, no es ningún cheque: «check in» («chek in») es registrarse al llegar y «check out» («chek áut») es salir y entregar la llave. En casi todos los hoteles la salida es antes de las once.'
      },
      {
        id: 'doctor', title: 'Doctor y salud', icon: '🩺', desc: 'Decir cómo se siente y pedir ayuda',
        words: [
          { w: 'Doctor', pron: 'Dók-tor', es: 'Doctor, médico', emoji: '🩺', cw: 'DOCTOR' },
          { w: 'Pain', pron: 'Péin', es: 'Dolor', emoji: '🤕', cw: 'PAIN' },
          { w: 'Medicine', pron: 'Mé-di-sin', es: 'Medicina', emoji: '💊', cw: 'MEDICINE' },
          { w: 'Pharmacy', pron: 'Fár-ma-si', es: 'Farmacia', emoji: '🏪', cw: 'PHARMACY' },
          { w: 'Blood pressure', pron: 'Blod pré-shor', es: 'Presión arterial', emoji: '🩸', cw: 'PRESSURE' },
          { w: 'Fever', pron: 'Fí-ver', es: 'Fiebre, calentura', emoji: '🌡️', cw: 'FEVER' },
          { w: 'Allergy', pron: 'Á-ler-yi', es: 'Alergia', emoji: '🤧', cw: 'ALLERGY' },
          { w: 'I need help', pron: 'Ai nid jelp', es: 'Necesito ayuda', emoji: '🆘', cw: 'HELP' }
        ],
        blank: { before: 'I take this ', after: ' every morning.', options: ['suitcase', 'medicine', 'ticket'], answer: 'medicine', es: 'Tomo esta medicina cada mañana.', pron: 'Ai téik dis mé-di-sin év-ri mór-nin.' },
        build: { es: 'Doctor, tengo dolor en la rodilla derecha.', target: 'Doctor, I have pain in my right knee.', words: ['Doctor,', 'I', 'have', 'pain', 'in', 'my', 'right', 'knee.'], distractors: ['coffee', 'airport'], pron: 'Dók-tor, ai jav péin in mai ráit ni.' },
        complex: { es: 'Aunque hoy me siento mejor, sigo tomando mi medicina.', target: 'Although I feel better today, I still take my medicine.', words: ['Although', 'I', 'feel', 'better', 'today,', 'I', 'still', 'take', 'my', 'medicine.'], distractors: ['bag', 'delicious'], pron: 'Ol-dóu ai fil bé-ter tu-déi, ai stil téik mai mé-di-sin.', tip: 'although = aunque. Sirve para decir que algo pasa a pesar de lo otro: aunque me siento mejor, sigo con mi medicina.' },
        conversation: { title: 'Con el doctor', turns: [
          { other: 'Good morning. How are you feeling today?', otherEs: 'Buenos días. ¿Cómo se siente hoy?', otherPron: 'Gud mór-nin. Jáu ar yu fí-lin tu-déi?',
            options: [
              { t: 'My knee hurts, especially in the morning.', es: 'Me duele la rodilla, sobre todo en la mañana.' },
              { t: 'I would like a room on the first floor.', es: 'Quisiera un cuarto en el primer piso.' },
              { t: 'The fruit here is very fresh.', es: 'La fruta de aquí está muy fresca.' }
            ], answer: 'My knee hurts, especially in the morning.' },
          { other: 'Do you take any medicine every day?', otherEs: '¿Toma alguna medicina todos los días?', otherPron: 'Du yu téik é-ni mé-di-sin év-ri déi?',
            options: [
              { t: 'No, thank you. I already had coffee.', es: 'No, gracias. Ya tomé café.' },
              { t: 'Yes, this one for my blood pressure.', es: 'Sí, esta para mi presión.' },
              { t: 'The pharmacy opens at nine.', es: 'La farmacia abre a las nueve.' }
            ], answer: 'Yes, this one for my blood pressure.' },
          { other: 'Take this twice a day and rest your knee.', otherEs: 'Tome esto dos veces al día y descanse la rodilla.', otherPron: 'Téik dis tuáis a déi and rest yor ni.',
            options: [
              { t: 'Could I have the check, please?', es: '¿Me trae la cuenta, por favor?' },
              { t: 'My grandchildren live near here.', es: 'Mis nietos viven cerca de aquí.' },
              { t: 'Thank you, doctor. When should I come back?', pron: 'Zank yu, dók-tor. Uen shud ai cam bak?', es: 'Gracias, doctor. ¿Cuándo debo volver?' }
            ], answer: 'Thank you, doctor. When should I come back?' }
        ]},
        note: 'En Estados Unidos la farmacia suele estar dentro del súper, y la receta se llama «prescription» («pris-kríp-shon»). Guárdela bien: sin ella no le venden muchas medicinas, aunque las tome desde hace años.'
      },
      {
        id: 'familia', title: 'Familia y casa', icon: '🏠', desc: 'Platicar con su hija, sus nietos y la familia',
        words: [
          { w: 'Daughter', pron: 'Dó-ter', es: 'Hija', emoji: '👩', cw: 'DAUGHTER' },
          { w: 'Son', pron: 'San', es: 'Hijo', emoji: '👨', cw: 'SON' },
          { w: 'Grandchildren', pron: 'Gran-chíl-dren', es: 'Nietos', emoji: '🧒', cw: 'GRANDCHILD' },
          { w: 'House', pron: 'Jáus', es: 'Casa', emoji: '🏠', cw: 'HOUSE' },
          { w: 'Kitchen', pron: 'Kít-chen', es: 'Cocina', emoji: '🥘', cw: 'KITCHEN' },
          { w: 'Photo', pron: 'Fóu-tou', es: 'Foto', emoji: '📷', cw: 'PHOTO' },
          { w: 'Birthday', pron: 'Bérz-déi', es: 'Cumpleaños', emoji: '🎂', cw: 'BIRTHDAY' },
          { w: 'I love you', pron: 'Ai lov yu', es: 'Te quiero, te amo', emoji: '❤️', cw: 'LOVE' }
        ],
        blank: { before: 'These are photos of my ', after: ' in Mexico.', options: ['family', 'airport', 'pharmacy'], answer: 'family', es: 'Estas son fotos de mi familia en México.', pron: 'Dís ar fóu-tous of mai fá-mi-li in Mé-ksi-kou.' },
        build: { es: 'Vine a visitar a mi hija y a mis nietos.', target: 'I came to visit my daughter and grandchildren.', words: ['I', 'came', 'to', 'visit', 'my', 'daughter', 'and', 'grandchildren.'], distractors: ['ticket', 'expensive'], pron: 'Ai kéim tu ví-sit mai dó-ter and gran-chíl-dren.' },
        complex: { es: 'Mis nietos viven lejos, así que hablamos cada domingo.', target: 'My grandchildren live far away, so we talk every Sunday.', words: ['My', 'grandchildren', 'live', 'far', 'away,', 'so', 'we', 'talk', 'every', 'Sunday.'], distractors: ['elevator', 'sugar'], pron: 'Mai gran-chíl-dren liv far a-uéi, sou ui tok év-ri sán-dei.', tip: 'so = así que, por eso. Primero la causa y luego so con lo que pasa por esa causa.' },
        conversation: { title: 'En casa de mi hija', turns: [
          { other: 'Welcome, Dad! How was your trip?', otherEs: '¡Bienvenido, papá! ¿Cómo estuvo su viaje?', otherPron: 'Uél-kam, dad! Jáu uas yor trip?',
            options: [
              { t: 'Long, but I am very happy to be here.', es: 'Largo, pero estoy muy contento de estar aquí.' },
              { t: 'I would like a bag, please.', es: 'Quisiera una bolsa, por favor.' },
              { t: 'The elevator is over there.', es: 'El elevador está por allá.' }
            ], answer: 'Long, but I am very happy to be here.' },
          { other: 'The kids want to show you their rooms.', otherEs: 'Los niños le quieren enseñar sus cuartos.', otherPron: 'Da kids uant tu shóu yu déar rums.',
            options: [
              { t: "No, I don't have a fever today.", es: 'No, hoy no tengo fiebre.' },
              { t: 'Wonderful! I brought them a little gift.', es: '¡Qué bueno! Les traje un regalito.' },
              { t: 'Cash or card is fine.', es: 'Efectivo o tarjeta está bien.' }
            ], answer: 'Wonderful! I brought them a little gift.' },
          { other: 'Are you hungry? Dinner is almost ready.', otherEs: '¿Tiene hambre? La cena ya casi está lista.', otherPron: 'Ar yu ján-gri? Dí-ner is ól-moust ré-di.',
            options: [
              { t: 'My appointment is on Tuesday.', es: 'Mi cita es el martes.' },
              { t: 'Turn right at the bank.', es: 'Dé vuelta a la derecha en el banco.' },
              { t: 'Yes, thank you. Everything smells delicious.', pron: 'Yes, zank yu. Év-ri-zing smels di-lí-shos.', es: 'Sí, gracias. Todo huele delicioso.' }
            ], answer: 'Yes, thank you. Everything smells delicious.' }
        ]},
        note: 'El libro dice «children» («chíl-dren») para los niños, pero en casa todos dicen «kids» («kids»). Si su hija dice «the kids», ya sabe: son los nietos, los dueños de la casa.'
      },
      {
        id: 'ciudad', title: 'Ciudad y direcciones', icon: '🗺️', desc: 'Preguntar cómo llegar sin perderse',
        words: [
          { w: 'Bus', pron: 'Bas', es: 'Camión, autobús', emoji: '🚌', cw: 'BUS' },
          { w: 'Map', pron: 'Map', es: 'Mapa', emoji: '🗺️', cw: 'MAP' },
          { w: 'Church', pron: 'Cherch', es: 'Iglesia', emoji: '⛪', cw: 'CHURCH' },
          { w: 'Park', pron: 'Park', es: 'Parque', emoji: '🌳', cw: 'PARK' },
          { w: 'Bank', pron: 'Bank', es: 'Banco', emoji: '🏦', cw: 'BANK' },
          { w: 'Bathroom', pron: 'Báz-rum', es: 'Baño', emoji: '🚻', cw: 'BATHROOM' },
          { w: 'Street', pron: 'Strit', es: 'Calle', emoji: '🛣️', cw: 'STREET' },
          { w: 'I am lost', pron: 'Ai am lost', es: 'Estoy perdido', emoji: '🧭', cw: 'LOST' }
        ],
        blank: { before: 'Could you tell me where the ', after: ' stop is?', options: ['coffee', 'doctor', 'bus'], answer: 'bus', es: '¿Podría decirme dónde está la parada del camión?', pron: 'Cud yu tel mi uér da bas stop is?' },
        build: { es: 'Disculpe, ¿la iglesia está lejos de aquí?', target: 'Excuse me, is the church far from here?', words: ['Excuse', 'me,', 'is', 'the', 'church', 'far', 'from', 'here?'], distractors: ['medicine', 'birthday'], pron: 'Ex-kiús mi, is da cherch far from jíar?' },
        complex: { es: 'La ciudad es grande, pero la gente de aquí es muy amable.', target: 'The city is big, but people here are very kind.', words: ['The', 'city', 'is', 'big,', 'but', 'people', 'here', 'are', 'very', 'kind.'], distractors: ['sugar', 'suitcase'], pron: 'Da sí-ti is big, bat pí-pol jíar ar vé-ri káind.', tip: 'but = pero. También sirve para cerrar con lo bueno: la ciudad es grande, but la gente es amable.' },
        conversation: { title: 'Pidiendo direcciones', turns: [
          { other: 'Hello! Are you looking for something?', otherEs: '¡Hola! ¿Está buscando algo?', otherPron: 'Je-lóu! Ar yu lú-king for sám-zing?',
            options: [
              { t: 'Yes, please. Where is the bus stop?', es: 'Sí, por favor. ¿Dónde está la parada del camión?' },
              { t: 'I take this medicine twice a day.', es: 'Tomo esta medicina dos veces al día.' },
              { t: 'Dinner smells delicious, thank you.', es: 'La cena huele deliciosa, gracias.' }
            ], answer: 'Yes, please. Where is the bus stop?' },
          { other: "It's two blocks straight ahead, next to the bank.", otherEs: 'Está a dos cuadras todo derecho, junto al banco.', otherPron: 'Its tu bloks stréit a-jéd, next tu da bank.',
            options: [
              { t: 'I have a reservation for tonight.', es: 'Tengo una reservación para esta noche.' },
              { t: 'Thank you. Do I turn left or right?', es: 'Gracias. ¿Doy vuelta a la izquierda o a la derecha?' },
              { t: 'The eggs are in aisle three.', es: 'Los huevos están en el pasillo tres.' }
            ], answer: 'Thank you. Do I turn left or right?' },
          { other: 'Go straight and you will see it on your right.', otherEs: 'Vaya derecho y lo verá a su derecha.', otherPron: 'Góu stréit and yu uil si it on yor ráit.',
            options: [
              { t: 'I would like it without sugar, please.', es: 'Lo quisiera sin azúcar, por favor.' },
              { t: 'My room is on the third floor.', es: 'Mi cuarto está en el tercer piso.' },
              { t: 'Thank you so much. You are very kind.', pron: 'Zank yu sou mach. Yu ar vé-ri kaind.', es: 'Muchas gracias. Es usted muy amable.' }
            ], answer: 'Thank you so much. You are very kind.' }
        ]},
        note: 'Allá las cuadras se llaman «blocks» («bloks»): si le dicen «two blocks», son dos cuadras, nomás que a veces más largas que las de uno. Y «downtown» («dáun-táun») es el centro de la ciudad.'
      },
      {
        id: 'viaje',
        title: 'Aeropuerto y viaje',
        icon: '✈️',
        desc: 'Documentar la maleta, encontrar su puerta y tomar el vuelo.',
        words: [
          { w: 'Passport', pron: 'Pás-port', es: 'Pasaporte', emoji: '🛂', cw: 'PASSPORT' },
          { w: 'Flight', pron: 'Flait', es: 'Vuelo', emoji: '✈️', cw: 'FLIGHT' },
          { w: 'Gate', pron: 'Guéit', es: 'Puerta de embarque', emoji: '🚪', cw: 'GATE' },
          { w: 'Suitcase', pron: 'Sút-keis', es: 'Maleta', emoji: '🧳', cw: 'SUITCASE' },
          { w: 'Boarding pass', pron: 'Bór-ding pas', es: 'Pase de abordar', emoji: '🎫', cw: 'BOARDING' },
          { w: 'Delayed', pron: 'Di-léid', es: 'Retrasado', emoji: '⏳', cw: 'DELAYED' },
          { w: 'Window seat', pron: 'Uín-dou sit', es: 'Asiento de ventana', emoji: '🪟', cw: 'WINDOW' },
          { w: 'Arrivals', pron: 'A-rái-vals', es: 'Llegadas', emoji: '🛬', cw: 'ARRIVALS' }
        ],
        blank: {
          before: 'Your flight leaves from ',
          after: ' twelve.',
          options: ['gate', 'table', 'street'],
          answer: 'gate',
          es: 'Su vuelo sale de la puerta doce.',
          pron: 'Yor flait livs from guéit tuelv'
        },
        build: {
          es: 'Aquí está mi pasaporte y mi pase de abordar.',
          target: 'Here is my passport and my boarding pass.',
          words: ['Here', 'is', 'my', 'passport', 'and', 'my', 'boarding', 'pass.'],
          distractors: ['chicken', 'church'],
          pron: 'Jíar is mai pás-port and mai bór-ding pas'
        },
        complex: {
          es: 'Mi vuelo está retrasado, así que voy a tomar un café.',
          target: 'My flight is delayed, so I am going to have a coffee.',
          words: ['My', 'flight', 'is', 'delayed,', 'so', 'I', 'am', 'going', 'to', 'have', 'a', 'coffee.'],
          distractors: ['dessert', 'bank'],
          pron: 'Mai flait is di-léid, sou ai am góu-ing tu jav a có-fi',
          tip: '«So» (sou) = así que, entonces. Une dos ideas: está retrasado, so me tomo un café.'
        },
        conversation: {
          title: 'En el mostrador de la aerolínea',
          turns: [
            {
              other: 'Good morning. Where are you flying today?',
              otherEs: 'Buenos días. ¿A dónde vuela hoy?',
              otherPron: 'Gud mór-ning. Uér ar yu flái-ing tu-déi?',
              options: [
                { t: 'To Chicago. Here is my passport.', es: 'A Chicago. Aquí está mi pasaporte.' },
                { t: "I'll have the chicken, please.", es: 'Voy a pedir el pollo, por favor.' },
                { t: 'The church is far from here.', es: 'La iglesia está lejos de aquí.' }
              ],
              answer: 'To Chicago. Here is my passport.'
            },
            {
              other: 'Do you have any bags to check?',
              otherEs: '¿Tiene maletas para documentar?',
              otherPron: 'Du yu jav é-ni bags tu chek?',
              options: [
                { t: 'See you on Wednesday!', es: '¡Nos vemos el miércoles!' },
                { t: 'Yes, one suitcase. Can I have a window seat?', es: 'Sí, una maleta. ¿Me puede dar un asiento de ventana?' },
                { t: 'I am lost.', es: 'Estoy perdido.' }
              ],
              answer: 'Yes, one suitcase. Can I have a window seat?'
            },
            {
              other: 'Here is your boarding pass. Gate twelve. Have a nice flight!',
              otherEs: 'Aquí tiene su pase de abordar. Puerta doce. ¡Buen vuelo!',
              otherPron: 'Jíar is yor bór-ding pas. Guéit tuelv. Jav a nais flait!',
              options: [
                { t: 'Two pounds of apples, please.', es: 'Dos libras de manzanas, por favor.' },
                { t: 'My head hurts.', es: 'Me duele la cabeza.' },
                { t: 'Thank you very much. Have a nice day!', pron: 'Zank yu vé-ri mach. Jav a nais dei!', es: 'Muchas gracias. ¡Que tenga buen día!' }
              ],
              answer: 'Thank you very much. Have a nice day!'
            }
          ]
        },
        note: 'En el aeropuerto «check» tiene otro sentido: «to check a bag» (tu chek a bag) es documentar una maleta; en el restaurante, «the check» es la cuenta. En las pantallas busque «Departures» (di-pár-chers, salidas) y «Arrivals» (a-rái-vals, llegadas).'
      },
      {
        id: 'conversar',
        title: 'Conversar y opinar',
        icon: '💬',
        desc: 'Dar su opinión, estar de acuerdo y platicar de verdad.',
        words: [
          { w: 'I think', pron: 'Ai zink', es: 'Creo, pienso', emoji: '💭', cw: 'THINK' },
          { w: 'Because', pron: 'Bi-cós', es: 'Porque', emoji: '💡', cw: 'BECAUSE' },
          { w: 'However', pron: 'Jau-é-ver', es: 'Sin embargo', emoji: '🤔', cw: 'HOWEVER' },
          { w: 'I agree', pron: 'Ai a-grí', es: 'Estoy de acuerdo', emoji: '👍', cw: 'AGREE' },
          { w: "I'm not sure", pron: 'Aim not shur', es: 'No estoy seguro', emoji: '🤷', cw: 'SURE' },
          { w: 'Of course', pron: 'Ov cors', es: 'Claro, por supuesto', emoji: '✅', cw: 'COURSE' },
          { w: 'First of all', pron: 'Ferst ov ol', es: 'Primero que nada', emoji: '1️⃣', cw: 'FIRST' },
          { w: 'Really?', pron: 'Rí-li?', es: '¿De verdad?', emoji: '😮', cw: 'REALLY' }
        ],
        blank: {
          before: 'I ',
          after: ' this city is beautiful in spring.',
          options: ['think', 'check', 'tip'],
          answer: 'think',
          es: 'Creo que esta ciudad es preciosa en primavera.',
          pron: 'Ai zink dis sí-ti is biú-ti-ful in spring'
        },
        build: {
          es: 'Estoy de acuerdo con usted, es verdad.',
          target: "I agree with you, that's true.",
          words: ['I', 'agree', 'with', 'you,', "that's", 'true.'],
          distractors: ['gate', 'salad'],
          pron: 'Ai a-grí uiz yu, dats tru'
        },
        complex: {
          es: 'Me gusta vivir aquí, pero a veces extraño a mi familia.',
          target: 'I like living here, but sometimes I miss my family.',
          words: ['I', 'like', 'living', 'here,', 'but', 'sometimes', 'I', 'miss', 'my', 'family.'],
          distractors: ['flight', 'menu'],
          pron: 'Ai laik lí-ving jíar, bat sám-taims ai mis mai fá-mi-li',
          tip: '«I miss…» (ai mis) = extraño a… Con eso dice lo que le hace falta: I miss my family.'
        },
        conversation: {
          title: 'Una plática en el parque',
          turns: [
            {
              other: 'Do you like living here?',
              otherEs: '¿Le gusta vivir aquí?',
              otherPron: 'Du yu laik lí-ving jíar?',
              options: [
                { t: 'Yes, a lot, but sometimes I miss my family.', es: 'Sí, mucho, pero a veces extraño a mi familia.' },
                { t: 'Gate twelve, thank you.', es: 'Puerta doce, gracias.' },
                { t: 'Two pounds of apples, please.', es: 'Dos libras de manzanas, por favor.' }
              ],
              answer: 'Yes, a lot, but sometimes I miss my family.'
            },
            {
              other: 'And English, is it difficult?',
              otherEs: 'Y el inglés, ¿es difícil?',
              otherPron: 'And Íng-lish, is it dí-fi-calt?',
              options: [
                { t: 'Turn left at the bank.', es: 'Dé vuelta a la izquierda en el banco.' },
                { t: 'A little. However, I practice every day.', es: 'Un poco. Sin embargo, practico todos los días.' },
                { t: 'I have a fever.', es: 'Tengo fiebre.' }
              ],
              answer: 'A little. However, I practice every day.'
            },
            {
              other: 'You already speak very well!',
              otherEs: '¡Ya habla usted muy bien!',
              otherPron: 'Yu ol-ré-di spik vé-ri uel!',
              options: [
                { t: 'The check, please.', es: 'La cuenta, por favor.' },
                { t: 'My flight is delayed.', es: 'Mi vuelo está retrasado.' },
                { t: 'Thank you! I think the secret is not being afraid to talk.', pron: 'Zank yu! Ai zink da sí-cret is not bí-in a-fréid tu tok.', es: '¡Gracias! Creo que el secreto es no tener miedo de hablar.' }
              ],
              answer: 'Thank you! I think the secret is not being afraid to talk.'
            }
          ]
        },
        note: 'En inglés hablado casi todo se acorta: «I am» suena «I’m» (aim) y «do not» suena «don’t» (dount). Si usted lo dice completo se entiende perfecto. Y un «Really?» (rí-li) con cara de sorpresa es la mejor forma de mantener viva la plática.'
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
