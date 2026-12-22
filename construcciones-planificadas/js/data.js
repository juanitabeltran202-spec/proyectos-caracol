/* =====================================================================
   UN LUGAR PARA LO QUE VIENE — Construcciones Planificadas x Prisa Media
   ARCHIVO DE CONTENIDO EDITABLE
   ---------------------------------------------------------------------
   Todo el texto y los datos de la experiencia viven aquí.
   - Para cambiar un render: reemplace el archivo en /assets con el mismo
     nombre, o cambie la ruta en "render".
   - Para cambiar la propuesta mensual: edite MONTHS (o use el botón
     "Editar" dentro de la sección 12 meses y luego "Copiar configuración").
   Fuente de datos de proyectos: construccionesplanificadas.com y pieza "Vive Expo".
   No se agregan precios, disponibilidad ni promesas de valorización.
   ===================================================================== */

window.CP_DATA = {

  /* ---------------------------------------------------------------
     PROYECTOS
     Fuentes: fichas de cada proyecto en construccionesplanificadas.com
     y pieza "Vive Expo". Se omiten precios y disponibilidad a propósito.
     Imágenes: assets/p/<proyecto>-<nombre>.jpg (renders del cliente).
     --------------------------------------------------------------- */
  PROJECTS: [
    {
      id: 'serraclara',
      universe: 'novis',
      name: 'Serraclara',
      kind: 'Apartamentos · No VIS',
      tagline: 'A la altura de tus planes',
      stage: 'En diseño',
      color: '#8E2B2B',
      render: 'assets/p/serraclara-fachada.jpg',
      logo: 'assets/logo-serraclara.png',
      location: 'Usaquén, Calle 170 con Carrera 12, junto al CTIC',
      zone: 'Usaquén',
      figures: [['640', 'apartamentos'], ['4', 'torres'], ['7', 'locales comerciales'], ['640', 'cupos para bicicletas']],
      facts: [
        ['Áreas', 'De 29,50 a 90 m²'],
        ['Torres', '4 torres de 11 pisos'],
        ['Apartamentos', '640'],
        ['Locales comerciales', '7'],
        ['Parqueaderos', '560 privados · 44 comunes · 12 de visitantes'],
        ['Depósitos', '640']
      ],
      types: [
        { n: 'Tipo A', a: 29.5, p: 25.75, r: '1 habitación · 1 baño', plan: 'assets/p/serraclara-planA.jpg' },
        { n: 'Tipo B', a: 56.25, p: 49.25, r: '2 habitaciones · 2 baños · balcón', plan: 'assets/p/serraclara-planB.jpg' },
        { n: 'Tipo C', a: 77, p: 66.75, r: '3 habitaciones · 2 baños · estudio · balcón', plan: 'assets/p/serraclara-planC.jpg' },
        { n: 'Tipo E', a: 90, p: 77.5, r: '3 habitaciones · 3 baños · estudio · balcón', plan: 'assets/p/serraclara-planE.jpg' }
      ],
      gallery: [
        ['fachada', 'Fachada'], ['noche', 'Fachada nocturna'], ['aerea', 'Vista aérea del sector'], ['plataforma', 'Plataforma y zonas verdes'],
        ['lobby', 'Lobby'], ['piscina', 'Piscina'], ['gym', 'Gimnasio y squash'], ['ninos', 'Salón de niños'],
        ['bbq', 'BBQ y fogata'], ['salaB', 'Apartamento tipo B'], ['salaE', 'Apartamento tipo E'], ['urb', 'Implantación']
      ],
      amenities: [['Lobby', 'lobby'], ['Piscina', 'piscina'], ['Gimnasio', 'gym'], ['Cancha de squash', 'gym'], ['Salón de niños', 'ninos'], ['BBQ cubierta', 'bbq'], ['Fogata', 'bbq'], ['Jardines y senderos', 'plataforma'], ['Coworking'], ['Salas premium'], ['Teatrino'], ['Salón social'], ['Salón de juegos'], ['Lavandería'], ['Zona de mascotas'], ['Parqueadero de bicicletas']],
      near: ['CTIC', 'Comercio', 'Colegios y universidades', 'Parques', 'Vías principales del norte'],
      sustain: ['Diseño bajo lineamientos de certificación EDGE', 'Grifería y aparatos de bajo consumo', 'Retención de agua lluvia', 'Luz y ventilación natural', 'Parqueaderos para vehículos eléctricos'],
      links: [['Video del proyecto', 'https://www.youtube.com/watch?v=UnOwJ5kZjA0'], ['Recorrido 360°', 'https://www.construccionesplanificadas.com/recorrido-360-apartamento-tipo-b-serraclara/'], ['Brochure', 'https://www.construccionesplanificadas.com/brochure-serraclara/']],
      different: 'Escala de barrio en el norte de Bogotá: 640 apartamentos en cuatro torres, con piscina, squash, salas premium, teatrino y 7 locales comerciales a un paso, junto al CTIC.',
      motive: 'Para quien quiere comenzar una nueva etapa en comunidad.',
      read: { attr: 'Escala de barrio en el norte: piscina, squash, teatrino y locales a un paso.', pub: 'Familias y parejas que cambian de vivienda', motive: 'Comenzar una nueva etapa en comunidad.', terr: 'Serraclara en escena', terrLine: 'Las zonas comunes se vuelven escenario: la vida de barrio contada desde el teatrino.', opp: 'Íntimos de Bésame en el teatrino y una serie de historias de quienes empiezan allí.' },
      story: { title: 'Serraclara en escena', text: 'El teatrino y las salas premium se convierten en set: íntimos musicales, funciones y conversaciones con talentos que muestran cómo se vive en comunidad.' },
      tourImg: 'fachada',
      hotspots: [
        { x: 58, y: 34, t: '4 torres', d: 'Cuatro torres de 11 pisos con 640 apartamentos de 29,50 a 90 m².' },
        { x: 47, y: 70, t: '7 locales comerciales', d: 'Comercio integrado en el primer piso.' },
        { x: 17, y: 66, t: 'Plataforma y zonas verdes', d: 'Jardines, senderos, fogata y zonas de juego.' },
        { x: 84, y: 50, t: 'Movilidad', d: '640 cupos para bicicletas y parqueaderos para vehículos eléctricos.' }
      ],
      map: { x: 66, y: 14, view: 'urb', viewCap: 'Implantación del proyecto' }
    },
    {
      id: 'robledales',
      universe: 'alto',
      name: 'Robledales Reservado',
      kind: 'Torres y casas · Alto estrato',
      tagline: 'Donde el lujo y la exclusividad se unen con la naturaleza',
      stage: 'En ejecución',
      color: '#5F7F2E',
      render: 'assets/p/robledales-r4.jpg',
      logo: 'assets/logo-robledales.png',
      location: 'Carrera 7 con Calle 134, norte de Bogotá',
      zone: 'Usaquén',
      figures: [['7', 'torres'], ['550', 'viviendas'], ['23', 'casas'], ['16', 'hectáreas de lote']],
      facts: [
        ['Áreas', 'De 142 a 296 m²'],
        ['Torres y casas', '7 torres · 23 casas · 550 viviendas'],
        ['Lote', '16 hectáreas'],
        ['Paisaje', '9 miradores · 7 plazas ecológicas · 5 parques para mascotas'],
        ['Recorridos', '3.700 m lineales de alamedas y bulevares'],
        ['Urbanismo', '92.000 m² internos · 68.000 m² públicos']
      ],
      types: [],
      typesNote: 'El sitio no publica tipologías; la pieza Vive Expo indica áreas de 142 a 296 m². Se cargan con los planos del cliente.',
      gallery: [['r4', 'Torres sobre la montaña'], ['r1', 'Llegada al proyecto'], ['r2', 'Club house entre la naturaleza'], ['r3', 'Balcones con vista'], ['expo', 'Club House']],
      galleryExtra: { expo: 'assets/render-robledales.jpg' },
      amenities: [['Club House', 'expo'], ['Senderos ecológicos', 'r2'], ['Miradores', 'r3'], ['Coworking'], ['Piscina'], ['Zonas húmedas'], ['Salones sociales'], ['Muros de escalada'], ['Jaulas de golf'], ['Club de tenis'], ['Canchas de squash'], ['Canchas de pádel'], ['Zona de ejercicio'], ['Fitness Center'], ['Car Lobby', 'r1']],
      near: ['CC Palatino', 'CC Unicentro', 'Éxito WOW Country', 'Carulla Belmira', 'Fundación Santa Fe', 'Fundación Cardio Infantil', 'Clínica Reina Sofía', 'Universidad El Bosque', 'Gimnasio Campestre', 'Colegio Anglo Colombiano', 'Club El Country'],
      sustain: ['16 hectáreas con 9 miradores y 7 plazas ecológicas', '3.700 m lineales de alamedas y bulevares', 'Senderos ecológicos y zonas verdes'],
      links: [['Video del proyecto', 'https://www.youtube.com/watch?v=-UKeI3BKGKo'], ['Maqueta web', 'https://tallerpizarra.co/Maquetas/Robledales/'], ['Brochure', 'https://www.construccionesplanificadas.com/brochure-robledales-h/']],
      different: 'Lujo rodeado de naturaleza: 16 hectáreas con miradores, plazas ecológicas y un club deportivo completo (tenis, pádel, squash, golf y escalada), con las áreas más amplias del portafolio.',
      motive: 'Para quien quiere crecer y darse más espacio.',
      read: { attr: 'El proyecto de alto estrato del portafolio: 16 hectáreas de naturaleza en la 134 con 7ª, club deportivo completo y áreas de 147 a 471 m².', pub: 'Compradores de alto patrimonio e inversionistas', motive: 'Una propiedad a la altura de lo que han construido.', terr: 'La vida en reserva', terrLine: 'La exclusividad contada con calma: naturaleza, deporte y espacio.', opp: 'Menos frecuencia masiva y más conversación de alto nivel: contenido editorial en Caracol Radio, encuentros privados y recorridos guiados que terminan en citas calificadas.' },
      story: { title: 'La vida en reserva', text: 'Una serie sobre espacio, tiempo y bienestar grabada en sus miradores y senderos, y foros con públicos de alto perfil donde el proyecto es anfitrión.' },
      tourImg: 'r2',
      hotspots: [
        { x: 40, y: 62, t: 'Club House', d: 'Tres club house y un club deportivo con tenis, pádel, squash y golf.' },
        { x: 82, y: 30, t: '7 torres y 23 casas', d: '550 viviendas de 142 a 296 m².' },
        { x: 15, y: 40, t: '16 hectáreas de naturaleza', d: '9 miradores, 7 plazas ecológicas y 5 parques para mascotas.' },
        { x: 62, y: 72, t: 'Alamedas y senderos', d: '3.700 m lineales de alamedas y bulevares.' }
      ],
      map: { x: 70, y: 26, view: 'r4', viewCap: 'Torres sobre la montaña' }
    },
    {
      id: 'pinar24',
      universe: 'vis',
      name: 'Pinar 24',
      kind: 'Apartaestudios VIS',
      tagline: 'Más ciudad, más conexión',
      stage: 'En diseño',
      color: '#1E6A4C',
      render: 'assets/p/pinar24-aerea2.jpg',
      logo: 'assets/logo-pinar24.png',
      location: 'Avenida La Esperanza con Avenida Ciudad de Cali, occidente de Bogotá',
      zone: 'Occidente',
      figures: [['1.345', 'apartaestudios'], ['6', 'torres de 13 pisos'], ['28 m²', 'por apartaestudio'], ['15+', 'zonas comunes']],
      facts: [
        ['Tipo', 'Apartaestudios VIS de 28 m²'],
        ['Espacios', 'Habitación · baño · cocina · sala-comedor · zona de ropas'],
        ['Torres', '6 torres de 13 pisos'],
        ['Parqueaderos', '224 comunales · 90 de visitantes'],
        ['Bicicletas', '171 cupos'],
        ['Acceso', 'El sitio menciona posibles subsidios de cajas de compensación']
      ],
      types: [{ n: 'Apartaestudio', a: 28, p: 24.5, r: 'Habitación · baño · cocina · sala-comedor · zona de ropas', plan: 'assets/p/pinar24-plan1.jpg' }],
      gallery: [
        ['aerea2', 'Vista aérea sobre la Av. La Esperanza'], ['aerea1', 'Vista aérea'], ['fachada', 'Fachada peatonal'], ['carlobby', 'Car lobby'],
        ['cinema', 'Home cinema'], ['coworking', 'Coworking'], ['gym', 'Gimnasio y yoga space'], ['sportbar', 'Sports bar'],
        ['terraza', 'Terraza BBQ'], ['vip', 'Salón VIP con social kitchen'], ['sala', 'Apartaestudio'], ['habitacion', 'Habitación']
      ],
      amenities: [['Home cinema', 'cinema'], ['Coworking', 'coworking'], ['Gimnasio y yoga space', 'gym'], ['Sports bar', 'sportbar'], ['Terraza BBQ', 'terraza'], ['Salón VIP con social kitchen', 'vip'], ['Car lobby', 'carlobby'], ['Sauna y turco'], ['Salón de juegos'], ['Lavandería comunal'], ['Salones sociales'], ['Juegos infantiles'], ['Recepción tipo lobby'], ['Zona de mascotas'], ['Fogata y picnic']],
      near: ['Cerca del aeropuerto El Dorado', 'Av. La Esperanza', 'Av. Ciudad de Cali', 'Servicios, comercio y transporte'],
      sustain: ['Diseño bajo lineamientos de certificación EDGE', 'Diseño acústico de fachada', 'Aparatos ahorradores de agua', 'Recolección de agua lluvia', 'Paisajismo nativo'],
      links: [['Video del proyecto', 'https://www.youtube.com/watch?v=GMhNWbkfn4Q'], ['Recorrido 360°', 'https://www.construccionesplanificadas.com/recorrido-360-apartamento-tipo-1-rpinar24/'], ['Brochure', 'https://www.construccionesplanificadas.com/brochure-pinar24/']],
      different: 'Vivienda VIS con vida de club: 1.345 apartaestudios de 28 m² y más de quince zonas comunes, de home cinema y sports bar a coworking, sauna y turco.',
      motive: 'Para quien quiere independizarse.',
      read: { attr: '1.345 apartaestudios de 28 m² con vida de club: home cinema, sports bar y coworking.', pub: 'Quienes se independizan y primeros compradores VIS', motive: 'Tener el primer lugar propio.', terr: 'Mi primer lugar', terrLine: 'La independencia contada con humor, cercanía y primeras veces.', opp: 'Tropicana y Los40, las marcas con más afinidad en vivienda VIS, con retos de talentos y remotos en sala.' },
      story: { title: 'Mi primer lugar', text: 'Historias de independencia contadas por talentos musicales desde el home cinema, el coworking y el sports bar, y contenidos que resuelven las preguntas de quien compra por primera vez.' },
      tourImg: 'aerea2',
      hotspots: [
        { x: 47, y: 30, t: '6 torres de 13 pisos', d: '1.345 apartaestudios VIS de 28 m².' },
        { x: 62, y: 72, t: 'Sobre la Av. La Esperanza', d: 'Esquina con la Av. Ciudad de Cali, cerca del aeropuerto El Dorado.' },
        { x: 20, y: 68, t: 'Zonas verdes y comunes', d: 'Más de quince zonas comunes: home cinema, coworking, sports bar, sauna y turco.' },
        { x: 86, y: 40, t: 'Movilidad', d: '224 parqueaderos comunales y 171 cupos para bicicletas.' }
      ],
      map: { x: 26, y: 56, view: 'aerea1', viewCap: 'Vista aérea del sector' }
    },
    {
      id: 'boaterra',
      universe: 'novis',
      name: 'Boaterra Zelva',
      logoNote: 'Universo Boaterra',
      kind: 'Apartamentos y locales · No VIS',
      tagline: 'Crece contigo',
      stage: 'En ejecución',
      color: '#B8862A',
      render: 'assets/p/boaterra-noche.jpg',
      logo: 'assets/logo-boaterra.png',
      location: 'Av. El Dorado (Calle 26) # 68B-70, Salitre',
      zone: 'Salitre',
      figures: [['431', 'apartamentos'], ['3', 'torres'], ['15', 'locales comerciales'], ['8', 'tipologías']],
      facts: [
        ['Áreas', 'De 48 a 125,25 m²'],
        ['Torres', '2 de 22 pisos y 1 de 13 pisos'],
        ['Apartamentos', '431'],
        ['Locales comerciales', '15'],
        ['Movilidad', '364 parqueaderos · 431 cupos para bicicletas'],
        ['Etapa', 'Segunda etapa de Boaterra Apartamentos y Oficinas']
      ],
      types: [
        { n: 'Tipo 1', a: 48, p: 44.25, r: '1 habitación · baño y baño social · balcón', plan: 'assets/p/boaterra-planT1.jpg' },
        { n: 'Tipo 2', a: 75, p: 69.5, r: '2 habitaciones · 2 baños', plan: 'assets/p/boaterra-planT2.jpg' },
        { n: 'Tipo 2b', a: 75.25, p: 68.75, r: '2 habitaciones · 2 baños' },
        { n: 'Tipo 3', a: 81.25, p: 71.25, r: '2 habitaciones · 2 baños · estudio' },
        { n: 'Tipo 4', a: 88, p: 77, r: '3 habitaciones · 2 baños', plan: 'assets/p/boaterra-planT4.jpg' },
        { n: 'Tipo 5', a: 90, p: 83, r: '2 habitaciones · 2 baños' },
        { n: 'Tipo 6', a: 121.75, p: 113.5, r: '3 habitaciones · 2 baños · sala-estudio' },
        { n: 'Tipo 7', a: 125.25, p: 112.25, r: '3 habitaciones · 2 baños · estudio', plan: 'assets/p/boaterra-planT7.jpg' }
      ],
      gallery: [
        ['noche', 'Fachada nocturna'], ['diurna', 'Fachada'], ['fachada', 'Acceso'], ['aerea', 'Vista aérea sobre la Calle 26'],
        ['piscina', 'Piscina'], ['cinema', 'Teatrino'], ['gym', 'Gimnasio'], ['juegos', 'Salón de juegos'], ['pet', 'Pet shower'], ['salaT6', 'Apartamento tipo 6']
      ],
      amenities: [['Piscina', 'piscina'], ['Teatrino', 'cinema'], ['Gimnasio', 'gym'], ['Salón de juegos', 'juegos'], ['Pet shower', 'pet'], ['Salón de yoga'], ['Zonas húmedas'], ['Coworking'], ['Salón VIP'], ['BBQ'], ['Terrazas comunes'], ['Salón comunal'], ['Zona infantil'], ['Carga para vehículos eléctricos'], ['Bicicleteros privados']],
      near: ['Av. El Dorado', 'Sector Salitre', 'Zonas residenciales, comerciales y empresariales'],
      sustain: ['Certificación EDGE en proceso', 'Estaciones de carga para vehículos eléctricos', 'Áreas privadas para bicicletas', 'Retención de agua lluvia', 'Luz y ventilación natural'],
      links: [['Video del proyecto', 'https://www.youtube.com/watch?v=aCT5lmNYbnA'], ['Recorrido 360°', 'https://www.construccionesplanificadas.com/recorrido-360-apartamento-tipo-1-boaterra-selva'], ['Brochure', 'https://www.construccionesplanificadas.com/boaterra-zelva/']],
      different: 'Un proyecto mixto sobre la Calle 26: 431 apartamentos en ocho tipologías, 15 locales, piscina, teatrino y un cupo de bicicleta por cada apartamento.',
      motive: 'Para quien quiere cambiar de entorno y moverse distinto.',
      read: { attr: '431 apartamentos en ocho tipologías sobre la Calle 26, con teatrino, piscina y un cupo de bicicleta por apartamento.', pub: 'Familias y compradores que buscan otro entorno', motive: 'Moverse distinto y crecer en un proyecto mixto.', terr: 'Ciudad en movimiento', terrLine: 'Una vida que se mueve: bicicleta, corredor de la Calle 26 y espacios para compartir.', opp: 'Radioacktiva con retos en bicicleta por el corredor y un estreno en el teatrino.' },
      story: { title: 'Ciudad en movimiento', text: 'Retos en bicicleta y entretenimiento con Radioacktiva, con la conexión de la Calle 26 como protagonista, y un teatrino que se presta para estrenos con la audiencia.' },
      tourImg: 'aerea',
      hotspots: [
        { x: 47, y: 45, t: '3 torres', d: 'Dos torres de 22 pisos y una de 13, con 431 apartamentos.' },
        { x: 55, y: 72, t: 'Av. El Dorado', d: 'Sobre la Calle 26, en un sector residencial, comercial y empresarial.' },
        { x: 18, y: 60, t: '15 locales comerciales', d: 'Comercio en el primer piso del proyecto.' },
        { x: 80, y: 18, t: 'Vista a los cerros', d: 'Torres altas con vista abierta sobre la ciudad.' }
      ],
      map: { x: 47, y: 46, view: 'aerea', viewCap: 'Vista aérea sobre la Calle 26', la: 'end' }
    },
    {
      id: 'alsacia',
      universe: 'novis',
      name: 'Alsacia Arboré',
      kind: 'Apartamentos · No VIS',
      tagline: 'Cerca de todo lo que necesitas',
      stage: 'En ejecución',
      color: '#1D4A57',
      render: 'assets/p/alsacia-verde.jpg',
      logo: 'assets/logo-alsacia.png',
      location: 'Carrera 71D # 12D-59, Ciudad Alsacia, detrás de El Edén',
      zone: 'Ciudad Alsacia',
      figures: [['348', 'apartamentos con balcón'], ['3', 'torres de 12 pisos'], ['398', 'parqueaderos'], ['240', 'bicicleteros']],
      facts: [
        ['Áreas', 'De 44,35 a 66,77 m²'],
        ['Distribución', '2 habitaciones · 2 baños · balcón'],
        ['Torres', '3 torres de 12 pisos'],
        ['Parqueaderos', '348 de residentes · 50 de visitantes, en edificio con sótano'],
        ['Bicicletas', '240 bicicleteros'],
        ['Entrega', 'Acabados completos']
      ],
      types: [
        { n: 'Tipo 1', a: 44.35, p: 38.32, r: '2 habitaciones · 2 baños · balcón' },
        { n: 'Tipo 2', a: 51.27, p: 45.48, r: '2 habitaciones · 2 baños · walk-in closet · balcón', plan: 'assets/p/alsacia-tipo2.jpg' },
        { n: 'Tipo 3', a: 64.18, p: 57.24, r: '2 habitaciones · 2 baños · estudio · balcón', plan: 'assets/p/alsacia-tipo3.jpg' },
        { n: 'Tipo 4', a: 66.77, p: 60.26, r: '2 habitaciones · 2 baños · balcón' }
      ],
      gallery: [
        ['verde', 'Zonas verdes'], ['hero', 'Fachada'], ['lobby', 'Lobby'], ['coworking', 'Coworking'], ['gym', 'Gimnasio'],
        ['yoga', 'Terraza de yoga'], ['bbq', 'Terraza BBQ'], ['pet', 'Parque de mascotas'], ['expo', 'Parque infantil'], ['sector', 'El sector']
      ],
      galleryExtra: { expo: 'assets/render-alsacia.jpg' },
      amenities: [['Gimnasio dotado', 'gym'], ['Coworking', 'coworking'], ['Terraza de yoga', 'yoga'], ['Terraza BBQ', 'bbq'], ['Parque de mascotas', 'pet'], ['Jardines y senderos', 'verde'], ['Parque infantil', 'expo'], ['Home cinema'], ['Fogata'], ['Salón de juegos'], ['Zona de picnic'], ['Terraza TRX'], ['Sala de TV'], ['Salón de aeróbicos'], ['Pet shower']],
      near: ['CC El Edén', 'Av. Boyacá', 'Calle 13', 'Centros comerciales', 'Colegios y universidades'],
      sustainStats: [[30, 'ahorro de energía'], [39, 'ahorro de agua'], [64, 'menos carbono incorporado en materiales']],
      sustain: ['Primer proyecto de vivienda de CP con precertificación EDGE en diseño', 'Retención de agua lluvia', 'Parqueaderos para vehículos eléctricos', 'Diseño acústico de fachada'],
      links: [['Video del proyecto', 'https://www.youtube.com/watch?v=mP90UHobmIQ'], ['Recorrido 360°', 'https://www.construccionesplanificadas.com/conplanificadas/recorrido-360-apartamento-tipo-2-alsacia-arbore/'], ['Brochure web', 'https://arbore.ekoospaces.com/']],
      different: 'Listo para vivir y medible en sostenibilidad: 348 apartamentos con balcón y el primer proyecto de vivienda de CP con precertificación EDGE, con ahorros declarados de energía y agua.',
      motive: 'Para quien está empezando una nueva etapa.',
      read: { attr: '348 apartamentos listos para vivir, con balcón y precertificación EDGE.', pub: 'Primeros compradores y parejas que estrenan', motive: 'Estrenar sin esperar.', terr: 'Listo para vivir', terrLine: 'El día uno en casa: lo que pasa cuando por fin se recibe la llave.', opp: 'Lifestyle con talento grabado en el proyecto y una Sección Prime sobre vivienda sostenible.' },
      story: { title: 'Listo para vivir', text: 'El día uno en casa: historias de quienes estrenan, contadas desde el balcón, la terraza de yoga y el parque de mascotas.' },
      tourImg: 'hero',
      hotspots: [
        { x: 68, y: 38, t: '3 torres de 12 pisos', d: '348 apartamentos de 44,35 a 66,77 m², todos con balcón.' },
        { x: 22, y: 62, t: 'Edificio de parqueaderos', d: '398 parqueaderos con sótano y 240 bicicleteros.' },
        { x: 88, y: 66, t: 'Balcones', d: 'Todos los apartamentos tienen balcón.' },
        { x: 46, y: 72, t: 'Detrás de El Edén', d: 'Cerca de la Av. Boyacá y la Calle 13.' }
      ],
      map: { x: 32, y: 66, view: 'sector', viewCap: 'El sector, según el material del proyecto' }
    }
    ,{
      id: 'rocca',
      name: 'Boaterra Rocca',
      kind: 'Apartamentos · No VIS',
      universe: 'novis',
      tagline: 'Un nuevo estilo de vida',
      stage: 'En ejecución',
      color: '#8E6B2E',
      render: 'assets/p/rocca-plaza.jpg',
      logo: '',
      location: 'Av. El Dorado (Calle 26) # 68B-70, Salitre',
      zone: 'Calle 26',
      figures: [['336', 'viviendas'], ['2', 'torres de 22 pisos'], ['14', 'tipologías'], ['38,04%', 'ahorro de energía (EDGE)']],
      facts: [
        ['Áreas', 'De 44,25 a 116,50 m²'],
        ['Torres', '2 torres de 22 pisos'],
        ['Viviendas', '336'],
        ['Comercio', 'Locales en los primeros pisos'],
        ['Parqueaderos', '282 privados · 12 de visitantes (5 con carga eléctrica)'],
        ['Universo', 'Etapa del universo Boaterra, junto a Boaterra Zelva y Boaterra Oficinas']
      ],
      types: [
        { n: 'Tipo 10', a: 44.25, p: 39.5, r: 'Tipo estudio' },
        { n: 'Tipo 1', a: 44.75, p: 40.75, r: 'Apartamento compacto' },
        { n: 'Tipo 2', a: 72.5, p: 64, r: 'Apartamento familiar' },
        { n: 'Tipo 6', a: 93, p: 85.25, r: 'Con estudio' },
        { n: 'Tipo 9', a: 116.5, p: 102.25, r: 'Con estudio' }
      ],
      gallery: [
        ['plaza', 'Fachada y plaza'], ['noche', 'Fachada nocturna'], ['semiaerea', 'Vista semiaérea'], ['aerea26', 'Vista aérea sobre la Calle 26'],
        ['axono', 'Implantación del universo Boaterra'], ['lobby', 'Lobby'], ['coworking', 'Coworking'], ['gym', 'Gimnasio'], ['bbq', 'Terraza BBQ y fire pit lounge'], ['humeda', 'Zonas húmedas']
      ],
      amenities: [['Coworking', 'coworking'], ['Gimnasio dotado', 'gym'], ['Lobby', 'lobby'], ['Terraza BBQ', 'bbq'], ['Fire pit lounge', 'bbq'], ['Zonas húmedas', 'humeda'], ['Sauna y turco', 'humeda'], ['Pet shower'], ['Sala VIP'], ['Salón de juegos'], ['Salón de niños'], ['Salón social'], ['Terraza de descanso'], ['Terraza infantil']],
      near: ['Av. El Dorado', 'CEMSA', 'C.C. Gran Estación', 'C.C. Salitre Plaza', 'Parque Simón Bolívar', 'Jardín Botánico', 'Aeropuerto El Dorado'],
      sustainStats: [[38.04, 'ahorro de energía'], [39.56, 'ahorro de agua'], [35, 'menos carbono incorporado en materiales']],
      sustain: ['Precertificación EDGE en diseño; certificación final en proceso', 'Manejo de aguas lluvias con zonas verdes', 'Parqueaderos con carga para vehículos eléctricos', 'Cupos de bicicleta en los apartamentos'],
      links: [['Showroom virtual', 'https://boaterra-cp.ekoospaces.com/'], ['Ficha del proyecto', 'https://www.construccionesplanificadas.com/portfolio/rocca/']],
      typesNote: '',
      different: 'La torre residencial del universo Boaterra: 336 viviendas en dos torres de 22 pisos, 14 tipologías y precertificación EDGE, sobre la Calle 26.',
      motive: 'Para quien quiere invertir o vivir conectado al corredor de la Calle 26.',
      read: { attr: 'Dos torres de 22 pisos, 14 tipologías y precertificación EDGE dentro del universo Boaterra.', pub: 'Inversionistas y profesionales', motive: 'Invertir o vivir donde todo sucede.', terr: 'Vive, invierte y trabaja donde todo sucede', terrLine: 'La ubicación como argumento: vivir y trabajar en el mismo corredor.', opp: 'Una conversación sobre inversión en Caracol Radio con voceros de Construcciones Planificadas.' },
      story: { title: 'Vive, invierte y trabaja donde todo sucede', text: 'Una serie que recorre el universo Boaterra completo: vivir en Rocca o Zelva, trabajar en Oficinas y tener la ciudad a la mano.' },
      tourImg: 'semiaerea',
      hotspots: [
        { x: 72, y: 30, t: '2 torres de 22 pisos', d: '336 viviendas de 44,25 a 116,50 m².' },
        { x: 30, y: 52, t: 'Universo Boaterra', d: 'Rocca, Zelva y Oficinas comparten el mismo corredor.' },
        { x: 52, y: 70, t: 'Comercio en primer piso', d: 'Locales comerciales en los primeros pisos.' },
        { x: 88, y: 64, t: 'Precertificación EDGE', d: '38,04% de ahorro de energía y 39,56% de agua, según la ficha.' }
      ],
      map: { x: 43, y: 40, view: 'axono', viewCap: 'Implantación del universo Boaterra', la: 'end' }
    },
    {
      id: 'oficinas',
      name: 'Boaterra Oficinas',
      kind: 'Oficinas y locales',
      universe: 'emp',
      tagline: 'Aquí tus ideas encuentran su mejor espacio',
      stage: 'En ejecución',
      color: '#2F6C8F',
      render: 'assets/p/oficinas-fachada.jpg',
      logo: '',
      location: 'Av. El Dorado, corredor empresarial · sala de ventas Ac. 26 # 68B-70',
      zone: 'Calle 26',
      figures: [['10', 'pisos'], ['36', 'oficinas'], ['7', 'locales comerciales'], ['5,3 m', 'de altura libre']],
      facts: [
        ['Oficinas', 'De 104 a 1.600 m²'],
        ['Locales', 'De 37 a 76 m²'],
        ['Terrazas', 'De 6 a 17 m²'],
        ['Sótanos', 'Semisótano y dos sótanos'],
        ['Entrega', 'Obra gris'],
        ['Público', 'Empresas y profesionales']
      ],
      types: [],
      typesNote: 'Oficinas de 104 a 1.600 m² y locales de 37 a 76 m², según la ficha web. Las plantas se cargan con el material del cliente.',
      gallery: [['fachada', 'Fachada y lobby'], ['posterior', 'Fachada posterior'], ['locales', 'Fachada de locales'], ['lobby', 'Lobby'], ['piso', 'Planta de oficinas'], ['juntas', 'Sala de juntas'], ['terraza', 'Terraza panorámica']],
      amenities: [['Lobby', 'lobby'], ['Sala de juntas multipropósito', 'juntas'], ['Terraza comunal', 'terraza'], ['Vistas de Bogotá', 'terraza'], ['Fachada bioclimática', 'fachada'], ['Parqueadero de bicicletas'], ['Duchas y vestieres'], ['Zona de drop-off'], ['Carga para vehículos eléctricos']],
      near: ['Aeropuerto El Dorado', 'Terminal de Transportes', 'CEMSA', 'Cámara de Comercio de Bogotá', 'Embajada de EE. UU.', 'Gobernación de Cundinamarca', 'Hoteles Grand Hyatt y Marriott'],
      sustain: ['Fachada bioclimática y vidrio de control solar', 'Aparatos ahorradores de agua', 'Recolección y reúso de agua lluvia', 'Cercanía a TransMilenio y ciclorrutas'],
      links: [['Video', 'https://www.youtube.com/watch?v=aCT5lmNYbnA'], ['Brochure', 'https://www.construccionesplanificadas.com/brochure-boaterra-oficinas/'], ['Ficha del proyecto', 'https://www.construccionesplanificadas.com/portfolio/oficinas/']],
      different: 'El componente empresarial del universo Boaterra: oficinas de 104 a 1.600 m² y locales sobre la Av. El Dorado, en el corredor empresarial de Bogotá.',
      motive: 'Para empresas y profesionales que quieren hacer crecer su negocio.',
      read: { attr: 'Oficinas de 104 a 1.600 m² y locales sobre la Av. El Dorado.', pub: 'Empresarios, emprendedores y profesionales', motive: 'Hacer crecer el negocio.', terr: 'Donde crecen los negocios', terrLine: 'Historias de negocios que pasan al siguiente nivel.', opp: 'Entrevistas de negocios, Sección Prime y contenido digital para empresarios en Caracol Radio.' },
      story: { title: 'Donde crecen los negocios', text: 'Foros y entrevistas con empresarios en la terraza panorámica, y una serie de Caracol Radio sobre cómo se elige la sede de una empresa.' },
      tourImg: 'fachada',
      hotspots: [
        { x: 50, y: 34, t: '10 pisos de oficinas', d: '36 oficinas de 104 a 1.600 m², con 5,3 m de altura libre.' },
        { x: 26, y: 72, t: '7 locales comerciales', d: 'Locales de 37 a 76 m².' },
        { x: 78, y: 40, t: 'Fachada bioclimática', d: 'Vidrio de control solar y diseño eficiente.' },
        { x: 66, y: 74, t: 'Sobre la Av. El Dorado', d: 'Cerca del aeropuerto, CEMSA y la Cámara de Comercio.' }
      ],
      map: { x: 53, y: 52, view: 'terraza', viewCap: 'Terraza panorámica' }
    },
    {
      id: 'cemsa',
      name: 'CEMSA · Torre T6',
      kind: 'Oficinas · Ciudad Empresarial',
      universe: 'emp',
      tagline: 'Tu futuro empresarial en el lugar que conecta todo',
      stage: 'En ejecución · T6 en comercialización',
      color: '#3D8FB0',
      render: 'assets/p/cemsa-t6ext.jpg',
      logo: '',
      location: 'Calle 26 # 54-41, al oriente de la Gobernación de Cundinamarca',
      zone: 'Calle 26',
      check: 'La ejecutiva lo mencionó como «SEMSA». En el sitio aparece como CEMSA, Ciudad Empresarial Sarmiento Angulo. Validar que sea el mismo proyecto.',
      figures: [['723.000 m²', 'de construcción'], ['16', 'pisos en la Torre T6'], ['550 m', 'de paseo urbano'], ['LEED Gold', 'precertificación T5 y T6']],
      facts: [
        ['Proyecto', 'Ciudad Empresarial Sarmiento Angulo: tres supermanzanas sobre la Calle 26'],
        ['Torre T6', '16 pisos más mezanine'],
        ['Oficinas T6', 'De 250 a 1.500 m²'],
        ['Locales T6', 'De 36 a 90 m², con terrazas de 17 a 110 m²'],
        ['Parqueaderos T6', '378 privados · 204 de visitantes'],
        ['Flujo', '131.000 visitantes al mes, según la ficha del proyecto']
      ],
      types: [],
      typesNote: 'Oficinas de 250 a 1.500 m² en la Torre T6, según la ficha web.',
      gallery: [['t6ext', 'Torre T6'], ['t6amen', 'Amenidades, piso 1'], ['t6comercio', 'Comercio, piso 1'], ['t6interior', 'Interior'], ['t6terraza', 'Terraza'], ['t6piso1', 'Piso 1'], ['3', 'Ciudad Empresarial'], ['5', 'Torres de la Ciudad Empresarial'], ['10', 'Lobby'], ['1', 'Vista desde CEMSA']],
      amenities: [['Lobby de doble altura', 't6amen'], ['Business Lounge', 't6interior'], ['9 locales comerciales', 't6comercio'], ['Terraza', 't6terraza'], ['Auditorio'], ['Sala de reuniones'], ['Zona de picnic'], ['Parqueadero de bicicletas'], ['CCTV']],
      near: ['C.C. Gran Estación', 'Gobernación de Cundinamarca', 'Aeropuerto El Dorado', 'Servicios financieros y hoteles'],
      sustain: ['Precertificación LEED Gold en las torres T5 y T6; certificación final en proceso'],
      links: [['Ficha CEMSA', 'https://www.construccionesplanificadas.com/portfolio/cemsa/'], ['Ficha Torre T6', 'https://www.construccionesplanificadas.com/portfolio/ciudad-empresarial-nueva-t6-construcciones-planificadas/']],
      different: 'Una ciudad empresarial de 723.000 m² sobre la Calle 26, conectada con Gran Estación y la Gobernación. Su Torre T6 ofrece oficinas de 250 a 1.500 m² con precertificación LEED Gold.',
      motive: 'Para empresas que buscan una sede estratégica para operar y crecer.',
      read: { attr: 'Torre T6 de 16 pisos en una ciudad empresarial de 723.000 m², con precertificación LEED Gold.', pub: 'Gerentes, directivos y empresas', motive: 'Elegir una sede estratégica para operar y crecer.', terr: 'El futuro de las sedes corporativas', terrLine: 'Autoridad y datos para una decisión que toma una junta directiva.', opp: 'Un foro de Caracol Radio con tomadores de decisión, en el auditorio de la Torre T6 (por validar).' },
      story: { title: 'Foro Ciudad Empresarial', text: 'Un foro de Caracol Radio con gerentes y tomadores de decisión en el auditorio de CEMSA, sobre el futuro del trabajo y de las sedes corporativas.' },
      tourImg: 't6ext',
      hotspots: [
        { x: 48, y: 30, t: 'Torre T6', d: '16 pisos más mezanine, con oficinas de 250 a 1.500 m².' },
        { x: 24, y: 70, t: 'Comercio en primer piso', d: 'Locales de 36 a 90 m² con terrazas.' },
        { x: 80, y: 46, t: 'LEED Gold', d: 'Precertificación en las torres T5 y T6.' },
        { x: 62, y: 74, t: 'Paseo urbano', d: 'Más de 550 m que conectan Gran Estación y la Gobernación.' }
      ],
      map: { x: 63, y: 46, view: '3', viewCap: 'Ciudad Empresarial sobre la Calle 26' }
    }

  ],


  /* ---------------------------------------------------------------
     DATA DE AUDIENCIAS — TGI Colombia 2026 R3 · Bogotá-Cundinamarca
     Cifras oficiales: no modificar ni redondear.
     m = muestra · u = universo proyectado (000) · a = afinidad (100 = promedio del target)
     --------------------------------------------------------------- */
  TGI: {
    source: 'TGI Colombia 2026 R3 · Bogotá-Cundinamarca',
    total: { m: 2395, u: '7.239' },
    seg: {
      VIS: { name: 'Vivienda VIS', m: 1195, u: '3.583', lead: 'tropicana', projects: ['pinar24'] },
      NoVIS: { name: 'Vivienda No VIS', m: 458, u: '1.134', lead: 'besame', projects: ['serraclara', 'robledales', 'boaterra', 'alsacia'] }
    },
    brands: [
      { id: 'caracol', name: 'Caracol Radio', VIS: { m: 194, u: '563', a: 97 }, NoVIS: { m: 79, u: '218', a: 119 } },
      { id: 'besame', name: 'Bésame', VIS: { m: 154, u: '427', a: 100 }, NoVIS: { m: 68, u: '169', a: 123 } },
      { id: 'los40', name: 'Los40', VIS: { m: 91, u: '267', a: 107 }, NoVIS: { m: 31, u: '83,5', a: 105 } },
      { id: 'radioacktiva', name: 'Radioacktiva', VIS: { m: 71, u: '206', a: 90 }, NoVIS: { m: 38, u: '90,2', a: 125 } },
      { id: 'tropicana', name: 'Tropicana', VIS: { m: 93, u: '309', a: 111 }, NoVIS: { m: 32, u: '85,6', a: 97 } }
    ]
  },

  /* Marcas afines por proyecto (la primera es la marca líder).
     El porqué combina la afinidad TGI del segmento con lo que el proyecto ofrece. */
  FIT: {
    pinar24: { seg: 'VIS', brands: [
      ['tropicana', 'La afinidad más alta con quienes buscan vivienda VIS. Su tono cercano cuenta el primer lugar propio.', 'Cápsulas con talentos, menciones y retos al aire'],
      ['los40', 'Segunda afinidad VIS. Música actual para hablar de independencia y de los espacios de Pinar 24.', 'Contenido con talento y video vertical'],
      ['besame', 'Afinidad en el promedio del segmento y una de sus audiencias más grandes.', 'Historias de nuevas etapas']] },
    serraclara: { seg: 'NoVIS', brands: [
      ['besame', 'Afinidad 123 en No VIS. Emoción para contar una nueva etapa en comunidad; íntimos en el teatrino.', 'Íntimo musical y serie de historias'],
      ['caracol', 'La audiencia No VIS más grande de nuestras marcas, con credibilidad para decidir.', 'Sección Prime y foros'],
      ['radioacktiva', 'La afinidad No VIS más alta. Entretenimiento para la piscina, el squash y la vida de club.', 'Retos y contenido con talento']] },
    robledales: { seg: 'NoVIS', brands: [
      ['caracol', 'La audiencia No VIS más grande de nuestras marcas: credibilidad para una decisión de alto valor.', 'Foros, Sección Prime y entrevistas'],
      ['besame', 'Afinidad 123 en No VIS: el lujo contado desde la emoción y la naturaleza.', 'Serie de historias e íntimos'],
      ['radioacktiva', 'La afinidad No VIS más alta, para el club deportivo: tenis, pádel, squash y escalada.', 'Retos deportivos con talento']] },
    boaterra: { seg: 'NoVIS', brands: [
      ['radioacktiva', 'La afinidad No VIS más alta: retos y entretenimiento para una vida en movimiento, con un cupo de bicicleta por apartamento.', 'Retos en bicicleta y estreno en el teatrino'],
      ['besame', 'Afinidad 123 en No VIS: el proyecto que “crece contigo” contado desde lo emocional.', 'Historias y cápsulas'],
      ['caracol', 'La audiencia No VIS más grande de nuestras marcas para explicar ocho tipologías sobre la Calle 26.', 'Sección Prime de preguntas y respuestas']] },
    alsacia: { seg: 'NoVIS', brands: [
      ['besame', 'Afinidad 123 en No VIS: el día uno en casa, el balcón y una nueva etapa.', 'Serie “Listo para vivir”'],
      ['caracol', 'La audiencia No VIS más grande de nuestras marcas para contar su sostenibilidad EDGE.', 'Sección Prime y entrevistas'],
      ['radioacktiva', 'La afinidad No VIS más alta para activar el parque de mascotas, la terraza de yoga y el gimnasio.', 'Retos y activaciones en sala']] },
    rocca: { seg: 'NoVIS', brands: [
      ['caracol', 'La audiencia No VIS más grande de nuestras marcas, para hablar de inversión y de vivir en el corredor de la Calle 26.', 'Conversación sobre inversión con talento'],
      ['besame', 'Afinidad 123 en No VIS: el nuevo estilo de vida contado desde lo emocional.', 'Cápsulas de historias'],
      ['radioacktiva', 'La afinidad No VIS más alta, para activar coworking, gimnasio y zonas húmedas.', 'Retos con talento']] },
    oficinas: { seg: 'EMP', brands: [
      ['caracol', 'Para empresarios y tomadores de decisión, Caracol Radio es más pertinente que las emisoras musicales: credibilidad, análisis y conversación de negocios.', 'Foros, entrevistas y Sección Prime']] },
    cemsa: { seg: 'EMP', brands: [
      ['caracol', 'Una decisión corporativa necesita un medio de autoridad: foros con gerentes, análisis y entrevistas en Caracol Radio.', 'Foro Ciudad Empresarial']] }
  },

  /* Proyecto de alto valor: nombre y diferencial por confirmar con la ejecutiva. */
  HIGH: {
    id: 'alto-valor', name: 'Proyecto de alto valor', note: 'Nombre, ubicación y diferencial por confirmar',
    lead: 'Un proyecto de alto valor no se comunica como una campaña para primeros compradores.',
    rows: [
      ['Público', 'Compradores premium, inversionistas de alto patrimonio y tomadores de decisión.'],
      ['Motivación', 'Arquitectura, exclusividad, ubicación, espacio y experiencias.'],
      ['Enfoque', 'Menos frecuencia masiva y más contenido editorial, acceso privado y conversación de alto nivel.'],
      ['Medios', 'Caracol Radio como eje, y Caracol Estéreo si se confirma su oferta.'],
      ['Experiencias', 'Encuentros privados con invitados estratégicos, recorridos guiados y contenido especializado.'],
      ['Qué medimos', 'Citas calificadas y visitas, más que alcance.']
    ]
  },

  /* Públicos (capítulo 4). Proyectos posibles: propuesta inicial por validar con la información comercial. */
  PUBLICS: [
    { id: 'indep', name: 'Quienes quieren independizarse', need: 'Comenzar una etapa en un espacio propio.', values: ['Ubicación y conexión', 'Zonas comunes', 'Acceso a la compra'], media: ['tropicana', 'los40'], projects: ['pinar24'], formats: 'Retos con talentos, video vertical, remotos en sala', img: ['pinar24', 'habitacion'] },
    { id: 'first', name: 'Primeros compradores', need: 'Acceder a su primera propiedad con claridad.', values: ['Claridad del proceso', 'Acabados y entrega', 'Listo para vivir'], media: ['tropicana', 'besame', 'los40'], projects: ['pinar24', 'alsacia'], formats: 'Sección Prime de preguntas, lifestyle, ferias', img: ['alsacia', 'verde'] },
    { id: 'fam', name: 'Familias que cambian de vivienda', need: 'Más espacio o un nuevo entorno para la etapa que viene.', values: ['Espacio y tipologías', 'Zonas para todos', 'Entorno y servicios'], media: ['besame', 'radioacktiva', 'caracol'], projects: ['serraclara', 'boaterra', 'alsacia'], formats: 'Íntimos musicales, historias y retos con talento', img: ['serraclara', 'ninos'] },
    { id: 'inv', name: 'Inversionistas', need: 'Evaluar el potencial de una oportunidad.', values: ['Ubicación', 'Atributos del proyecto', 'Demanda del sector'], media: ['caracol'], projects: ['rocca', 'boaterra', 'oficinas'], formats: 'Conversaciones de inversión, podcast, foros', img: ['rocca', 'aerea26'] },
    { id: 'prem', name: 'Compradores de alto estrato', need: 'Una propiedad a la altura de lo que han construido.', values: ['Arquitectura', 'Exclusividad', 'Naturaleza y espacio'], media: ['caracol', 'besame'], projects: ['robledales'], formats: 'Contenido editorial, encuentros privados', img: ['robledales', 'r3'] },
    { id: 'empr', name: 'Empresarios y emprendedores', need: 'Un espacio para que su negocio crezca.', values: ['Ubicación estratégica', 'Oficinas y locales flexibles', 'Conectividad'], media: ['caracol'], projects: ['oficinas', 'rocca'], formats: 'Entrevistas, Sección Prime, contenido digital', img: ['oficinas', 'juntas'] },
    { id: 'dir', name: 'Gerentes y directivos', need: 'Decidir dónde opera y crece su empresa.', values: ['Imagen corporativa', 'Eficiencia operativa', 'Sostenibilidad certificada'], media: ['caracol'], projects: ['cemsa', 'oficinas'], formats: 'Foros empresariales, entrevistas', img: ['cemsa', 't6interior'] },
    { id: 'emp', name: 'Empresas que necesitan sede', need: 'Espacios corporativos para su operación.', values: ['Áreas amplias', 'Corredor de la Calle 26', 'Servicios y movilidad'], media: ['caracol'], projects: ['cemsa', 'oficinas'], formats: 'Foros, visitas guiadas, contenido corporativo', img: ['cemsa', '3'] }
  ],

  /* Capítulo 1: recap 2026. Las métricas sin valor se muestran como "por validar".
     Completar con el FLOW 2026 y la data de emisoras. Cada cifra: nombre, unidad, periodo y fuente. */
  RECAP: {
    /* Resultados mayo–octubre 2026. Fuentes: TGI CO 2026 R3 (radio) y Metricool 2026 (redes). */
    stats: [
      { value: '1.609.000', label: 'personas alcanzadas al mes en radio, aproximadamente', detail: 'Antena y streaming de Caracol Radio, Los40 y Bésame', source: 'TGI CO 2026 R3', kind: 'Alcance en radio' },
      { value: '427.533', label: 'visualizaciones con solo 2 videos', detail: 'Amplificados en Instagram y TikTok de Los40 y Caracol Radio', source: 'Metricool 2026', kind: 'Video en redes' },
      { value: '9.082', label: 'interacciones', detail: 'Engagement de 2,1%', source: 'Metricool 2026', kind: 'Participación' }
    ],
    amplified: ['pinar24', 'alsacia', 'serraclara', 'robledales', 'boaterra', 'cemsa'],
    stations: ['caracol', 'los40', 'besame'],
    hitos: [
      { date: '19 y 20 de septiembre', type: 'Contenido digital', brand: 'los40', title: 'Un talento de Los40 invita a la Expo Vivienda Caracol', text: 'Video vertical grabado en un proyecto de CP: “No solo vienes a dormir”.', media: 'video', src: 'assets/v/los40-reel-cp.mp4', poster: 'assets/v/los40-reel-cp.jpg', vertical: true },
      { date: 'Sábado 26 de septiembre · 9:00 a 11:00 a. m.', type: 'Remoto', brand: '', title: 'Impresentables desde Pinar 24', text: 'Transmisión desde Av. La Esperanza con Av. Ciudad de Cali: “Un proyecto VIS diseñado para tu próximo comienzo”.', media: 'img', src: 'assets/r26/impresentables-pinar.jpg', vertical: true },
      { date: 'Remoto en sala de ventas', type: 'Directo', brand: 'los40', title: 'Los40 en la sala de ventas de Pinar 24', text: 'Conversación en vivo con el apartaestudio de 28 m² como escenario.', media: 'video', src: 'assets/v/los40-pinar24-sala.mp4', poster: 'assets/v/los40-pinar24-sala.jpg' },
      { date: '22 al 24 de octubre · Gran Estación', type: 'Feria', brand: 'caracol', title: 'Vive Expo, el epicentro inmobiliario', text: 'Los cinco proyectos en una pieza conjunta con Caracol Radio y un stand con asesores.', media: 'img', src: 'assets/r26/vive-expo.jpg', vertical: true, extra: ['assets/r26/feria-stand.jpg', 'assets/r26/feria-asesoria.jpg'] },
      { date: 'Remoto', type: 'Remoto', brand: 'besame', title: 'Bésame en una sala de ventas', text: 'Entrevistas en vivo desde el espacio del proyecto.', media: 'img', src: 'assets/r26/besame-remoto.jpg', vertical: true },
      { date: 'Visita', type: 'Contenido con talento', brand: '', title: 'Un talento descubre Boaterra', text: 'Visita a la sala de ventas de Boaterra, frente a la maqueta del proyecto.', media: 'img', src: 'assets/r26/boaterra-visita.jpg', vertical: true }
    ],
    formats: ['Contenidos', 'Cuñas', 'Remotos', 'Directos', 'Experiencias', 'Activaciones', 'Ferias']
  },

  /* Capítulo 5A: talentos por emisora. Nombres y programas solo cuando están confirmados en el material. */
  TALENTS: [
    { id: 'caracol', name: 'Caracol Radio', header: 'assets/t/caracol-talentos.jpg', note: 'Credibilidad y conversación para los proyectos de alto estrato, inversión y empresariales.', people: [
      { n: 'Julio Sánchez', p: 'Caracol Radio', img: 'assets/t/car-julio.jpg', idea: 'Una conversación sobre inversión inmobiliaria y ciudad, con voceros de CP, para inversionistas y compradores de alto estrato.' },
      { n: 'Jorge Espinosa', p: 'Caracol Radio', img: 'assets/t/car-jorge.jpg', idea: 'Recorrido en directo por la Torre T6 de CEMSA: cómo se construye la oficina de 2027.' }] },
    { id: 'los40', name: 'Los40', header: '', note: 'Programas y grupos de talentos con los que Los40 conecta con jóvenes, primeros compradores y una audiencia adulta joven.', people: [
      { wide: 1, n: 'Impresentables', p: 'Tercera temporada', img: 'assets/t/los40-impresentables.jpg', idea: 'Amoblar en vivo un apartaestudio de 28 m² en Pinar 24 con las ideas de la audiencia.' },
      { wide: 1, n: '+De40', p: 'Rafa Cifuentes · Carlos Montoya · Tato Cepeda', img: 'assets/t/los40-masde40.jpg', idea: 'Lo que viene después de los 40: nuevas etapas, inversión y cambio de vivienda, contado con humor desde Serraclara o Rocca.' },
      { wide: 1, n: 'Team Hater', p: 'Los40', img: 'assets/t/los40-teamhater.jpg', idea: 'Team Hater vs. el apartamento: el grupo debate sin filtro lo que sí y lo que no importa al comprar vivienda, y el proyecto responde.' },
      { n: 'Isabela McCausland', p: 'Los40', img: 'assets/t/isabela.jpg', idea: 'Lifestyle: un día viviendo en Alsacia Arboré, del yoga en la terraza al parque de mascotas.' }] },
    { id: 'tropicana', name: 'Tropicana', header: 'assets/t/trop-camion.jpg', note: 'La emisora que está en los barrios y con la gente: la mayor afinidad con compradores de vivienda VIS.', people: [
      { wide: 1, n: 'La Tropa Roja', p: 'Natalia Rodríguez · Diego Giraldo (DJ) · Jhon Acevedo · José Faraón', img: 'assets/t/trop-troparoja.jpg', idea: 'El camión rojo llega a Pinar 24: la Tropa Roja cuenta en directo cómo amanece el barrio y recorre el proyecto con los vecinos.' },
      { wide: 1, n: 'Las ExtraOrdinarias', p: 'Dariana Garzón · Juliana Cardona', img: 'assets/t/trop-extraordinarias.jpg', idea: 'Mujeres que estrenan: historias de mujeres que compraron su primera vivienda, con visita a Pinar 24 o Alsacia Arboré.' }] },
    { id: 'radioacktiva', name: 'Radioacktiva', header: 'assets/t/gallo-card.jpg', note: 'Talentos de El Gallo · lunes a viernes, 6 a 10 a. m.', people: [
      { n: 'Pacho Cardona', p: 'El Gallo', img: 'assets/t/gallo-pacho.jpg', idea: 'El Gallo construye: los locutores compiten por levantar su edificio respondiendo sobre el proyecto.' },
      { n: 'El Champion', p: 'El Gallo', img: 'assets/t/gallo-champion.jpg', idea: 'Reto en bicicleta por la Calle 26 hasta Boaterra Zelva.' },
      { n: 'Catalina Bernal', p: 'El Gallo', img: 'assets/t/gallo-catalina.jpg', idea: 'La banda sonora de cada proyecto: una playlist para cada universo.' },
      { n: 'Lucho Gardeazábal', p: 'El Gallo', img: 'assets/t/gallo-lucho.jpg', idea: 'Lo que nadie te dice antes de comprar: humor con preguntas reales.' }] },
    { id: 'besame', name: 'Bésame', header: 'assets/r26/besame-remoto.jpg', note: 'Emoción, familia y nuevas etapas: la emisora para parejas y familias que cambian de vivienda.', people: [
      { n: 'Inexpertas', p: 'Bésame · lunes a viernes, 8 a 10 a. m.', img: 'assets/t/inexpertas.jpg', idea: 'Historias de primera vivienda y de cambio de casa contadas por las oyentes del programa.' },
      { n: 'Bésame en vivo', p: 'Remoto en sala de ventas', img: 'assets/r26/besame-remoto.jpg', idea: 'Íntimo romántico en el teatrino de Serraclara para parejas que empiezan una nueva etapa.' }] },
    { id: 'as', name: 'AS Colombia', header: '', note: 'La plataforma deportiva de Prisa Media en video, web, radio y redes. Audiencia 18+ de nivel socioeconómico medio y alto (60% hombres, 40% mujeres).', people: [
      { wide: 1, n: 'MorninGol', p: 'Carlos Alemán · Liche Durán · Adrián Magnoli · Juan C. Ortiz · L-V 7 a 10 a. m.', img: 'assets/t/as-morningol.jpg', idea: 'El partido se ve en el sports bar de Pinar 24: transmisión y previa en vivo desde el proyecto.' },
      { wide: 1, n: 'Rock & Gol del AS', p: 'Rafa Cifuentes · Luis K Guerrero · Cristian Pinzón · Sara Arciniegas · L-V 10 a. m. a 12 m.', img: 'assets/t/as-rockgol.jpg', idea: 'Fútbol, rock y terraza: un programa en vivo desde la terraza BBQ de Boaterra Rocca.' },
      { wide: 1, n: 'El Pulso del Fútbol', p: 'César Augusto Londoño · Steven Arce · L-V 1 a 2 p. m.', img: 'assets/t/as-pulso.jpg', idea: 'Deporte y bienestar en Robledales Reservado: una conversación en su club deportivo.' },
      { wide: 1, n: 'Bankeados', p: 'Carlos Alemán · Champion · AS + Radioacktiva', img: 'assets/t/as-bankeados.jpg', idea: 'Reto de penaltis en la cancha de un proyecto, con la audiencia votando en redes.' }] }
  ],

  /* Capítulo 5A: ideas de contenido donde el talento tiene un rol creativo */
  IDEAS: [
    { title: 'El talento visita el proyecto', sub: 'y descubre sus atributos en primera persona', talent: 'assets/t/car-jorge.jpg', who: 'Caracol Radio', bg: ['cemsa', 't6interior'], project: 'cemsa', platform: 'Radio + video horizontal', role: 'Reportero que recorre la Torre T6 y pregunta lo que un gerente preguntaría.' },
    { title: 'Los locutores construyen el edificio', sub: 'cada respuesta correcta suma un piso', talent: 'assets/t/gallo-pacho.jpg', who: 'Radioacktiva · El Gallo', bg: ['boaterra', 'aerea'], project: 'boaterra', platform: 'Radio + video + juego digital', role: 'Competidores: el reto revela los atributos del proyecto.', demo: 'demo-talent' },
    { title: 'Reto entre talentos', sub: '60 segundos para descubrir espacios y beneficios', talent: 'assets/t/trop-troparoja.jpg', who: 'Tropicana · La Tropa Roja', bg: ['pinar24', 'coworking'], project: 'pinar24', platform: 'Video vertical + menciones', role: 'Exploradores: corren por las zonas comunes y las presentan.' },
    { title: 'Lifestyle dentro del proyecto', sub: 'un día viviendo allí', talent: 'assets/t/isabela.jpg', who: 'Los40 · Isabela McCausland', bg: ['alsacia', 'yoga'], project: 'alsacia', platform: 'Reel + historias', role: 'Anfitriona: muestra la rutina posible en el proyecto.' },
    { title: 'La cocina de lo que viene', sub: 'una receta en la cocina de un apartamento', talent: 'assets/t/trop-extraordinarias.jpg', who: 'Tropicana · Las ExtraOrdinarias', bg: ['boaterra', 'salaT6'], project: 'boaterra', platform: 'Video + radio', role: 'Cocinero invitado: la cocina del proyecto es el set.' },
    { title: 'Hablemos de inversión', sub: 'una conversación a la medida del público', talent: 'assets/t/car-julio.jpg', who: 'Caracol Radio', bg: ['rocca', 'aerea26'], project: 'rocca', platform: 'Radio + podcast', role: 'Entrevistador: conversa con voceros de CP sobre ubicación y potencial.' }
  ],

  /* Capítulo 5C: experiencias y eventos (no confirmados) */
  EXPERIENCES: [
    { kind: 'intimo', title: 'Íntimos musicales en salas de ventas', img: 'assets/p/serraclara-salaE.jpg', ref: 'Montaje conceptual sobre un render de Serraclara', what: 'Un artista de nuestras emisoras canta en la sala de ventas o en una zona común para un grupo pequeño de invitados registrados.', who: 'Parejas, familias y primeros compradores', projects: ['serraclara', 'alsacia', 'pinar24'], brands: 'Bésame o Tropicana convocan al aire, transmiten fragmentos y publican el contenido.', goal: 'Que la audiencia conozca el proyecto en persona, con un recuerdo emocional.' },
    { kind: 'foro', title: 'Foros empresariales', img: 'assets/p/cemsa-t6amen.jpg', ref: 'Montaje conceptual sobre un render de la Torre T6', what: 'Una conversación de alto nivel sobre sedes, ciudad y negocios, con empresarios, gerentes y voceros de CP.', who: 'Empresarios, directivos y tomadores de decisión', projects: ['cemsa', 'oficinas'], brands: 'Caracol Radio modera, transmite y convierte el foro en contenido editorial.', goal: 'Relación con decisores y citas comerciales calificadas.' },
    { title: 'Encuentros privados en Robledales Reservado', img: 'assets/p/robledales-r2.jpg', ref: 'Render: club house de Robledales Reservado', what: 'Encuentros privados con invitados estratégicos, contenido especializado y recorrido guiado.', who: 'Compradores de alto patrimonio e inversionistas', projects: ['robledales'], brands: 'Caracol Radio con contenido editorial; la invitación es privada.', goal: 'Visitas calificadas y conversación de alto nivel.' },
    { title: 'Activaciones en ferias inmobiliarias', img: 'assets/r26/feria-stand.jpg', ref: 'Referencia: stand en Vive Expo 2026', what: 'El stand se vuelve estudio: contenido en vivo, juego digital, registro con QR y talentos invitados.', who: 'Visitantes de ferias, de todos los públicos', projects: ['pinar24', 'alsacia', 'boaterra'], brands: 'Las emisoras afines a cada proyecto transmiten y llevan talentos al stand.', goal: 'Registro de interesados conectado con el equipo comercial.' },
    { title: 'Experiencias de marca en los proyectos', img: 'assets/p/boaterra-cinema.jpg', ref: 'Render: teatrino de Boaterra Zelva', what: 'Un estreno en el teatrino, una clase en la terraza o un reto deportivo: el espacio del proyecto es el lugar del plan.', who: 'Audiencias de cada emisora, según el proyecto', projects: ['boaterra', 'robledales', 'alsacia'], brands: 'Radioacktiva, Los40 o Bésame convocan y cuentan la experiencia.', goal: 'Que la gente use el espacio antes de decidir vivir en él.' }
  ],

  /* Eventos 2027 de las marcas musicales (fuente: Musicales 2027, Prisa Media). Bogotá y nacionales. */
  EVENTS27: [
    { k: 'intimo', b: 'besame', when: 'Íntimo Bésame · febrero', name: 'Juan Fernando Velasco', sub: 'Íntimo en la sala de ventas', venue: 'serraclara', img: 'assets/p/serraclara-salaE.jpg', cp: 'Una versión del Íntimo Bésame con Juan Fernando Velasco para 60 invitados de CP, en la sala de ventas.' },
    { k: 'foro', b: 'caracol', when: 'Propuesta Caracol Radio', name: 'Foro Ciudad Empresarial', sub: 'El futuro de las sedes corporativas', venue: 'cemsa', img: 'assets/p/cemsa-t6amen.jpg', cp: 'Empresarios y directivos en el auditorio de la Torre T6, moderado y transmitido por Caracol Radio.' },
    { k: 'barrio', b: 'tropicana', when: 'Tropicana · febrero 5 al 28', name: 'Cómo Amaneció Mi Barrio', sub: 'En vivo desde Pinar 24', venue: 'pinar24', img: 'assets/p/pinar24-fachada.jpg', cp: 'Un viernes del tour se transmite desde Pinar 24 con la Tropa Roja.' },
    { k: 'show', b: 'los40', when: 'Los40 · mayo', name: '+De40 El Show', sub: 'El podcast en vivo desde el teatrino', venue: 'boaterra', img: 'assets/p/boaterra-cinema.jpg', cp: 'Un episodio en vivo en el teatrino de Boaterra Zelva sobre nuevas etapas.' },
    { k: 'house', b: 'radioacktiva', when: 'Radioacktiva · temporada 2', name: 'Rock’n Roll House', sub: 'Asado con banda en la terraza', venue: 'rocca', img: 'assets/p/rocca-bbq.jpg', cp: 'Una edición en la terraza BBQ de Boaterra Rocca.' },
    { k: 'gol', b: 'radioacktiva', when: 'Radioacktiva + AS', name: 'Rock’n Gol · Final de la Champions', sub: 'La final en el sports bar', venue: 'pinar24', img: 'assets/p/pinar24-sportbar.jpg', cp: 'La final se ve en el sports bar de Pinar 24, con transmisión en vivo.' },
    { k: 'feria', b: 'besame', when: 'Bésame · junio', name: 'Feria del Hogar, Salud y Belleza', sub: 'Stand con recorrido virtual', venue: 'alsacia', img: 'assets/r26/feria-stand.jpg', cp: 'Stand de CP con recorrido virtual y registro de interesados.' }
  ],
  /* Afinidad de los proyectos TOP (empresariales y alto estrato). Fuentes en cada dato. */
  TOP: {
    leaders: { value: '57%', label: '6 de cada 10 líderes de opinión en Colombia se informan en radio con Caracol', source: 'Panel de Opinión, Cifras y Conceptos, septiembre 2025' },
    target: 'Líderes empresariales y alto poder adquisitivo',
    profile: 'Principalmente hombres (59%), de niveles socioeconómicos 4 a 6 (51%) y entre 25 y 54 años (64%).',
    reach: '394.000', cov: '35%', aff: '129',
    /* y = posición aproximada en la gráfica de la fuente (no es la cifra exacta de afinidad) */
    brands: [['caracol', '236.000', 131], ['tropicana', '161.000', 141], ['besame', '102.000', 102], ['radioacktiva', '17.700', 116], ['los40', '13.500', 80]],
    source: 'TGI Choices R3 2026',
    projects: ['robledales', 'cemsa', 'oficinas', 'rocca']
  },

  /* Cómo llevamos el proyecto a quien no puede ir (Línea 4) */
  REMOTE: [
    { ic: 'radio', t: 'En la programación', d: 'Secciones fijas donde la audiencia llama, pregunta y participa: “Pregúntele al asesor” al aire, concursos y votaciones que llevan al registro.' },
    { ic: 'web', t: 'En nuestros sitios web', d: 'Un especial de cada proyecto en los sitios de nuestras marcas y en AS.com, con recorrido virtual, mapa y formulario de cita.' },
    { ic: 'live', t: 'En vivo desde el proyecto', d: 'Transmisiones en YouTube, Instagram y TikTok desde las zonas comunes, con preguntas del chat respondidas en directo.' },
    { ic: 'chat', t: 'Uno a uno', d: 'Recorrido guiado por videollamada o WhatsApp con un asesor, para quien vive lejos o no tiene tiempo de ir.' }
  ],

  /* Criterios para elegir el medio (capítulo 4) */
  CRITERIA: [
    ['Tipo de proyecto', 'VIS, No VIS, premium o empresarial.'],
    ['Público', 'Quién toma la decisión y qué lo motiva.'],
    ['Objetivo', 'Notoriedad, consideración, visita o cita.'],
    ['Afinidad de audiencia', 'Data TGI 2026 R3 cuando existe para el segmento.'],
    ['Contenido', 'El formato que el proyecto permite contar.']
  ],


  /* Lo que Prisa Media aporta a la propuesta anual */
  VALUE: [
    ['Conocemos a las audiencias', 'Cruzamos la data TGI con cada segmento de vivienda para elegir la marca correcta por proyecto.'],
    ['Cinco marcas, cinco afinidades', 'Caracol Radio, Bésame, Tropicana, Los40 y Radioacktiva conectan con compradores distintos.'],
    ['Talentos y contenidos propios', 'Voces que la audiencia ya escucha cuentan cada proyecto con su propio formato.'],
    ['Experiencias que llevan a sala', 'Íntimos, foros, remotos y juegos que convierten la audiencia en visitas.'],
    ['Medición conectada al negocio', 'Registro, QR y CRM para leer juntos qué funciona y ajustar cada mes.']
  ],

  /* Motivaciones del concepto (Momento 03) */
  /* Motivaciones del concepto (capítulo 3): texto, proyecto e imagen */
  MOTIVES: [
    ['independizarse', 'pinar24', 'habitacion'],
    ['estrenar su primera vivienda', 'alsacia', 'verde'],
    ['invertir en lo que viene', 'rocca', 'plaza'],
    ['vivir con más espacio', 'robledales', 'r3'],
    ['hacer crecer un negocio', 'oficinas', 'terraza'],
    ['llevar su empresa a otro nivel', 'cemsa', 't6ext']
  ],

  /* Capítulo 5: cómo lo vamos a hacer */
  TERRITORIES: [
    { id: 'talentos', name: 'Historias que conectan', verb: 'Talentos y contenidos radiales' },
    { id: 'formatos', name: 'Formatos que hacen visible cada proyecto', verb: 'Cómo se ve CP en nuestros medios' },
    { id: 'experiencias', name: 'Experiencias que nos encuentran', verb: 'Eventos y encuentros' },
    { id: 'showroom', name: 'Experiencias que nos acercan a la decisión', verb: 'Experiencias digitales' }
  ],

  /* Ecosistema Prisa Media (Sección 5). Logos oficiales en assets/brands/<logo>.png (color) y <logo>-w.png (blanco), tomados de LOGOS_1.pptx. */
  ECOSYSTEM: [
    { id: 'caracol', logo: 'caracol', name: 'Caracol Radio', group: 'Marca', role: 'Credibilidad y conversación', text: 'La audiencia No VIS más grande de nuestras marcas. El lugar para contar cada proyecto con profundidad: Sección Prime, foros y voces que generan confianza al decidir.', fit: ['cemsa', 'oficinas', 'robledales', 'rocca', 'serraclara'] },
    { id: 'tropicana', logo: 'tropicana', name: 'Tropicana', group: 'Marca', role: 'La marca de la vivienda VIS', text: 'La afinidad más alta con quienes buscan vivienda VIS. Cercanía y alegría para hablar del primer lugar propio.', fit: ['pinar24'] },
    { id: 'los40', logo: 'los40', name: 'Los40', group: 'Marca', role: 'Música actual para decidir', text: 'Segunda afinidad en vivienda VIS. El tono para hablar de independencia y primeras decisiones.', fit: ['pinar24'] },
    { id: 'radioacktiva', logo: 'radioacktiva', name: 'Radioacktiva', group: 'Marca', role: 'Entretenimiento que mueve', text: 'La afinidad más alta del segmento No VIS. Retos, humor y entretenimiento que sacan el proyecto del plano.', fit: ['boaterra', 'serraclara', 'robledales'] },
    { id: 'besame', logo: 'besame', name: 'Bésame', group: 'Marca', role: 'La marca de la vivienda No VIS', text: 'Afinidad 123 en No VIS con una audiencia amplia del segmento, y presente también en VIS. Emoción para contar nuevas etapas que empiezan en casa.', fit: ['alsacia', 'serraclara', 'robledales', 'boaterra', 'pinar24'] },
    { id: 'digital', name: 'Plataformas digitales', group: 'Capacidad', role: 'Interacción medible', text: 'Video, web, redes y formatos de alto impacto que convierten la atención en interacción.', fit: [] },
    { id: 'talentos', name: 'Talentos', group: 'Capacidad', role: 'Voz y personalidad', text: 'Personalidades que prestan su voz y su estilo para que cada proyecto tenga una historia propia.', fit: [] },
    { id: 'eventos', name: 'Eventos', group: 'Capacidad', role: 'Del aire al encuentro', text: 'Íntimos, foros y experiencias en salas de ventas que llevan la audiencia al proyecto.', fit: [] },
    { id: 'contenidos', name: 'Contenidos', group: 'Capacidad', role: 'Narrativa', text: 'Branded content, series, cápsulas y podcasts con la narrativa de cada proyecto.', fit: [] }
  ],

  /* Modelo de 12 meses — PROPUESTA POR VALIDAR.
     project: id de PROJECTS, o 'portafolio', o cualquier texto libre. */
  MONTHS: [
    { m: 'Enero', audience: 'Todos los públicos del portafolio', project: 'portafolio', territory: 'Contenido', idea: 'Lo que construimos juntos: los talentos cuentan qué empezó en 2026 y qué viene en 2027.', format: 'Cápsulas con talentos', channel: 'Caracol Radio · Tropicana · Bésame', objective: 'Presentar el concepto del año.', activation: 'Landing de registro “Lo que viene para mí”' },
    { m: 'Febrero', audience: 'Quienes quieren independizarse', project: 'pinar24', territory: 'Evento', idea: 'Mi primer lugar: un viernes del Tour Cómo Amaneció Mi Barrio desde Pinar 24.', format: 'Remoto en vivo + video vertical', channel: 'Tropicana · La Tropa Roja', objective: 'Conectar con quien quiere independizarse.', activation: 'Tour Cómo Amaneció Mi Barrio (Tropicana, febrero)' },
    { m: 'Marzo', audience: 'Gerentes y directivos', project: 'cemsa', territory: 'Evento', idea: 'Foro Ciudad Empresarial: el futuro de las sedes corporativas.', format: 'Foro + entrevistas', channel: 'Caracol Radio', objective: 'Llegar a directivos y tomadores de decisión.', activation: 'Foro con invitados en CEMSA' },
    { m: 'Abril', audience: 'Familias que buscan otro entorno', project: 'boaterra', territory: 'Experiencia', idea: 'Ciudad en movimiento: reto en bicicleta por la Calle 26 con El Gallo.', format: 'Reto con talento + superimposición', channel: 'Radioacktiva', objective: 'Mostrar la vida conectada del universo Boaterra.', activation: 'Rock’n Roll House T2 en la terraza de Rocca' },
    { m: 'Mayo', audience: 'Primeros compradores', project: 'alsacia', territory: 'Contenido', idea: 'Listo para vivir: un día en Alsacia Arboré con Isabela McCausland.', format: 'Lifestyle con talento', channel: 'Los40', objective: 'Emocionar a quien estrena vivienda.', activation: '+De40 El Show en vivo (Los40, mayo)' },
    { m: 'Junio', audience: 'Compradores de alto estrato', project: 'robledales', territory: 'Experiencia', idea: 'La vida en reserva: encuentro privado y una conversación de El Pulso del Fútbol en el club deportivo.', format: 'Experiencia exclusiva + contenido editorial', channel: 'Caracol Radio · AS Colombia', objective: 'Visitas calificadas de compradores de alto estrato.', activation: 'Feria del Hogar, Salud y Belleza (Bésame, junio)' },
    { m: 'Julio', audience: 'Todos los públicos', project: 'portafolio', territory: 'Digital', idea: 'La ciudad a tu alcance: el mapa del portafolio.', format: 'Herramienta digital + menciones', channel: 'Caracol Radio · Bésame · Tropicana', objective: 'Hacer útil la ubicación de cada proyecto.', activation: 'Mapa compartible por proyecto' },
    { m: 'Agosto', audience: 'Familias y parejas', project: 'serraclara', territory: 'Evento', idea: 'Serraclara en escena: íntimo musical en el teatrino.', format: 'Íntimo musical + transmisión', channel: 'Bésame', objective: 'Llevar invitados al proyecto.', activation: 'Invitados por registro previo' },
    { m: 'Septiembre', audience: 'Visitantes de ferias', project: 'portafolio', territory: 'Evento', idea: 'La feria como estudio: contenido en vivo, juego y registro con QR.', format: 'Experiencia en feria inmobiliaria', channel: 'Caracol Radio · Tropicana · Los40', objective: 'Captar interesados en temporada de ferias.', activation: 'Stand con talentos y juego digital' },
    { m: 'Octubre', audience: 'Inversionistas', project: 'rocca', territory: 'Contenido', idea: 'Hablemos de inversión: ubicación, atributos y potencial.', format: 'Conversación con talento + podcast', channel: 'Caracol Radio', objective: 'Llegar a inversionistas.', activation: 'Sesión de preguntas con voceros de CP' },
    { m: 'Noviembre', audience: 'Empresarios y emprendedores', project: 'oficinas', territory: 'Contenido', idea: 'Donde crecen los negocios: empresarios en la terraza panorámica.', format: 'Sección Prime + entrevistas', channel: 'Caracol Radio', objective: 'Conectar con empresarios y emprendedores.', activation: 'Visitas guiadas a la sala de ventas' },
    { m: 'Diciembre', audience: 'Compradores de alto patrimonio', project: 'robledales', territory: 'Evento', idea: 'Navidad en reserva: un íntimo de fin de año para invitados en el club house.', format: 'Íntimo musical + contenido editorial', channel: 'Caracol Radio · Bésame', objective: 'Cerrar el año con citas calificadas.', activation: 'Encuentro privado por invitación' }
  ],

  /* Embudo (Sección 6) */
  FUNNEL: [
    { id: 'exposicion', name: 'Exposición', role: 'Llevamos cada proyecto a las audiencias de radio, digital y talentos con formatos distintos cada mes.', tools: ['Cuñas y menciones', 'Sección Prime', 'Superimposición y full frame', 'Contenido con talentos'], measure: 'Alcance e impresiones, según las fuentes que acordemos.' },
    { id: 'interaccion', name: 'Interacción', role: 'Convertimos la atención en participación: experiencias, juegos y herramientas que invitan a explorar.', tools: ['Experiencias digitales', 'QR y enlaces de seguimiento', 'Juegos y retos', 'Mapas y showrooms'], measure: 'Participaciones, clics y tiempo de interacción.' },
    { id: 'lead', name: 'Lead', role: 'Cada experiencia termina en un registro con contexto: qué proyecto, qué contenido, qué interés.', tools: ['Landing pages', 'Formularios', 'Registro de interesados'], measure: 'Registros por proyecto y por pieza.' },
    { id: 'cita', name: 'Cita', role: 'El registro llega al equipo comercial por la vía que el cliente defina.', tools: ['Integración con CRM', 'Seguimiento de citas'], measure: 'Citas originadas en la campaña, con datos del cliente.' },
    { id: 'visita', name: 'Visita', role: 'Llevamos la audiencia a la sala de ventas con eventos y activaciones.', tools: ['Activaciones en sala', 'Eventos e íntimos', 'Códigos de seguimiento'], measure: 'Visitas atribuidas a cada activación.' },
    { id: 'conversion', name: 'Conversión', role: 'Leemos juntos los resultados para ajustar el siguiente mes.', tools: ['Análisis de resultados', 'Reportes conjuntos'], measure: 'Definida con el equipo comercial del cliente.' }
  ]
};
