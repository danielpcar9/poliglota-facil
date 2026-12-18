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
              { t: 'No, thank you. Could I have the check, please?', es: 'No, gracias. ¿Me trae la cuenta, por favor?' }
            ], answer: 'No, thank you. Could I have the check, please?' }
        ]},
        note: 'En Estados Unidos le van a preguntar casi siempre: «For here or to go?» («For jíar or tu góu?»), que es ¿para aquí o para llevar? Con un «For here, please» se sienta tranquilo a disfrutar su café.'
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
              { t: 'Cash, please. Here you are.', es: 'Efectivo, por favor. Aquí tiene.' },
              { t: 'I would like it without sugar.', es: 'Lo quisiera sin azúcar.' },
              { t: 'The room has two beds.', es: 'El cuarto tiene dos camas.' }
            ], answer: 'Cash, please. Here you are.' }
        ]},
        note: 'El libro dice «inexpensive» («in-ex-pén-siv») para barato, pero en la calle todos dicen «cheap» («chip»). Y si ve un letrero que dice «on sale» («on séil»), aproveche: está en oferta.'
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
              { t: 'Could you wake me up at six, please?', es: '¿Podría despertarme a las seis, por favor?' }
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
              { t: 'Thank you, doctor. When should I come back?', es: 'Gracias, doctor. ¿Cuándo debo volver?' }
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
              { t: 'Yes, thank you. Everything smells delicious.', es: 'Sí, gracias. Todo huele delicioso.' }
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
              { t: 'Thank you so much. You are very kind.', es: 'Muchas gracias. Es usted muy amable.' }
            ], answer: 'Thank you so much. You are very kind.' }
        ]},
        note: 'Allá las cuadras se llaman «blocks» («bloks»): si le dicen «two blocks», son dos cuadras, nomás que a veces más largas que las de uno. Y «downtown» («dáun-táun») es el centro de la ciudad.'
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
