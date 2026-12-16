window.MISION = {
  id: "bio-1-2",
  ramo: "Biología",
  titulo: "El brazo y la aleta",
  gancho: {
    img: "img/bio-1-2/gancho.jpg",
    pregunta: "¿Qué tiene tu brazo en común con la aleta de una ballena?",
    texto: "Una ballena jorobada vara en una playa de Magallanes. Los biólogos abren su aleta, de casi 5 metros, esperando encontrar algo parecido a un pez. Adentro hay un húmero, un radio, una ulna, huesos de muñeca y dedos. Los mismos que estás usando para sostener esta pantalla. ¿Quién copió a quién?"
  },

  descubre: [
    {
      titulo: "Mismos huesos, distinto trabajo",
      img: "img/bio-1-2/homologos.jpg",
      texto: "Tu brazo agarra, la pata del perro corre, el ala del murciélago vuela y la aleta de la ballena nada. Pero todos tienen el mismo plan: un hueso arriba, dos en el antebrazo, muñeca y dedos. Son órganos homólogos: misma estructura interna y mismo origen, aunque su forma y su función cambien.",
      dato: "El ala del murciélago es, básicamente, una mano con dedos larguísimos y piel entre ellos. Chocarle los cinco sería todo un evento."
    },
    {
      titulo: "Divergir: del mismo punto a caminos distintos",
      img: "img/bio-1-2/divergencia.jpg",
      texto: "¿Por qué comparten el plan? Porque lo heredaron de un ancestro común que ya tenía esos huesos. Después, cada linaje vivió en ambientes distintos, y a lo largo de millones de años la selección fue moldeando esa misma extremidad para usos distintos. Ese proceso se llama divergencia evolutiva.",
      dato: "Nadie copió a nadie: la ballena no sacó su aleta de tu brazo. Ambos la sacaron de un abuelo en común, muy, muy abuelo."
    },
    {
      titulo: "Parecidos por fuera, extraños por dentro",
      img: "img/bio-1-2/analogos.jpg",
      texto: "El ala de un cóndor y la de una libélula sirven para volar. Pero la del cóndor tiene huesos y músculos, y la de la libélula es una lámina de la cubierta externa del insecto. Son órganos análogos: función similar, origen distinto. Cuando ambientes parecidos producen soluciones parecidas por separado, hablamos de convergencia evolutiva.",
      dato: "Un delfín y un tiburón se parecen muchísimo. Uno da leche y respira aire; el otro, ninguna de las dos."
    },
    {
      titulo: "Restos de otra época",
      img: "img/bio-1-2/vestigiales.jpg",
      texto: "La ballena jorobada no tiene patas traseras, pero conserva dentro del cuerpo pequeños huesos de pelvis: sus antepasados caminaban en tierra. Los órganos vestigiales están reducidos y perdieron su función original, aunque pueden conservar alguna otra. En ti se consideran vestigiales el coxis, el apéndice y las muelas del juicio.",
      dato: "El coxis es lo que queda de una cola. Por suerte: imagina elegir pantalones."
    },
    {
      titulo: "Antes de nacer",
      img: "img/bio-1-2/embriones.jpg",
      texto: "Pon juntos los embriones tempranos de un pez, una tortuga, una gallina y un ser humano: todos tienen cola y unos pliegues llamados arcos branquiales o faríngeos. Al avanzar el desarrollo, en el pez forman branquias; en ti, partes de la mandíbula, el oído y el cuello. Esa semejanza temprana es evidencia de un ancestro común.",
      dato: "Durante unas semanas tuviste cola. No hay fotos. Puedes negarlo."
    },
    {
      titulo: "La idea brillante que salió mal",
      img: "img/bio-1-2/haeckel.jpg",
      texto: "En el siglo XIX, Ernst Haeckel comparó embriones y propuso que cada uno repite en orden a sus antepasados: primero pez, luego reptil, luego mamífero. Además exageró el parecido en sus dibujos. Hoy sabemos que la evolución es ramificada, como un arbusto: nunca fuiste un pez. Compartes un ancestro con ellos.",
      dato: "La ciencia se quedó con la parte que la evidencia sostuvo y botó el resto. Así se supone que funciona."
    }
  ],

  experimenta: {
    titulo: "Laboratorio de anatomía comparada",
    instrucciones: "Primero abre las cuatro extremidades, después busca qué hueso corresponde a cuál y por último resuelve tres casos.",
    pasos: [
      {
        tipo: "explorar",
        titulo: "Mira dentro de cuatro extremidades",
        texto: "Toca cada una y fíjate en qué se repite y en qué cambia.",
        items: [
          { nombre: "Brazo humano", img: "img/bio-1-2/homologos.jpg", texto: "Húmero, radio y ulna, muñeca, cinco dedos. Proporciones equilibradas, pulgar que se opone: hecho para agarrar." },
          { nombre: "Pata de perro", img: "img/bio-1-2/homologos.jpg", texto: "Húmero, radio y ulna, muñeca, dedos. Huesos de la mano alargados y dedos cortos: apoya los dedos para correr." },
          { nombre: "Ala de murciélago", img: "img/bio-1-2/homologos.jpg", texto: "Húmero, radio y ulna (muy reducida), muñeca, dedos. Los dedos son larguísimos y sostienen una membrana: vuela." },
          { nombre: "Aleta de ballena", img: "img/bio-1-2/gancho.jpg", texto: "Húmero, radio y ulna cortos y anchos, muñeca, dedos con huesos extra. Todo envuelto como un remo: nada." }
        ]
      },
      {
        tipo: "emparejar",
        titulo: "Superpone los huesos",
        texto: "Une cada parte de tu brazo con su equivalente en otro animal.",
        pares: [
          { a: "Tu hueso entre el hombro y el codo", b: "Húmero corto y macizo en la raíz de la aleta de la ballena" },
          { a: "Tus huesos entre el codo y la muñeca", b: "Los dos huesos de la pata del perro bajo el codo" },
          { a: "Los huesos largos de la palma de tu mano", b: "Metacarpianos alargados que el perro levanta del suelo" },
          { a: "Tus falanges", b: "Varillas larguísimas que tensan el ala del murciélago" }
        ],
        porque: "Ni el tamaño ni el uso coinciden, pero la posición y el origen sí. Eso es homología."
      },
      {
        tipo: "decidir",
        titulo: "¿Homólogo, análogo o vestigial?",
        texto: "Llegaron tres muestras sin etiqueta.",
        casos: [
          {
            situacion: "La aleta de un pingüino de Humboldt y el ala de un cóndor.",
            opciones: [
              { texto: "Homólogos", ok: true, respuesta: "Sí. Uno nada y el otro planea, pero ambos tienen huesos de ala de ave heredados de un ancestro común." },
              { texto: "Análogos", ok: false, respuesta: "Ojo: los análogos se parecen en la función. Aquí la función es distinta. ¿Y por dentro?" },
              { texto: "Vestigiales", ok: false, respuesta: "La aleta del pingüino trabaja a toda máquina bajo el agua. No está en desuso." }
            ]
          },
          {
            situacion: "El ala de un murciélago y el ala de una mariposa.",
            opciones: [
              { texto: "Homólogos", ok: false, respuesta: "Busca un húmero dentro de la mariposa. Te vas a demorar." },
              { texto: "Análogos", ok: true, respuesta: "Exacto. Misma función, volar, con estructuras de origen completamente distinto: convergencia." },
              { texto: "Vestigiales", ok: false, respuesta: "Ambas se usan todos los días." }
            ]
          },
          {
            situacion: "Unos huesitos de pelvis dentro del cuerpo de una ballena, que no se conectan con ninguna pata.",
            opciones: [
              { texto: "Homólogos de su aleta delantera", ok: false, respuesta: "La aleta delantera corresponde a tu brazo. Esto está atrás." },
              { texto: "Análogos a la cola", ok: false, respuesta: "No cumplen la función de la cola." },
              { texto: "Vestigiales", ok: true, respuesta: "Eso. Son el resto de la pelvis de antepasados que caminaban." }
            ]
          }
        ]
      }
    ]
  },

  desafio: [
    { id: "ho1", tema: "Órganos homólogos", tipo: "alternativas", enunciado: "¿Qué hace que dos órganos sean homólogos?", opciones: ["Que sirvan para lo mismo", "Que tengan el mismo origen y la misma estructura interna", "Que se vean iguales por fuera", "Que pertenezcan a animales del mismo ambiente"], correcta: 1, pista: "Piensa en tu brazo y la aleta: ¿qué comparten y qué no?", explicacion: "Los homólogos comparten origen y estructura interna, heredados de un ancestro común. La función y la forma pueden ser distintas." },
    { id: "ho2", tema: "Órganos homólogos", tipo: "alternativas", enunciado: "Encuentras un fósil con húmero, radio, ulna y dedos, pero con forma de remo. ¿Qué es lo más razonable concluir?", opciones: ["Que era un pez", "Que no tiene relación con los mamíferos ni reptiles", "Que su extremidad es homóloga a tu brazo y probablemente la usaba para nadar", "Que su extremidad es análoga a tu brazo"], correcta: 2, pista: "Separa dos preguntas: ¿de dónde viene esa estructura? y ¿para qué servía?", explicacion: "El plan de huesos indica homología; la forma de remo sugiere que la función se ajustó a nadar." },
    { id: "ho3", tema: "Órganos homólogos", tipo: "ordenar", enunciado: "Ordena los huesos de una extremidad desde el hombro hacia la punta.", items: ["Húmero", "Radio y ulna", "Huesos de la muñeca", "Metacarpianos", "Falanges de los dedos"], pista: "Recórrete tu propio brazo con la otra mano.", explicacion: "Ese mismo orden se repite en el perro, el murciélago y la ballena." },

    { id: "di1", tema: "Divergencia y convergencia", tipo: "unir", enunciado: "Une cada caso con el proceso.", pares: [["De un ancestro común salen una mano y una aleta", "Divergencia evolutiva"], ["Un tiburón y un delfín llegan por separado a la misma silueta", "Convergencia evolutiva"], ["Un nadador ensancha su espalda entrenando", "Ninguna: es un cambio individual"]], pista: "Divergir es separarse; converger es llegar al mismo lugar. Y una de las tres ni siquiera es evolución.", explicacion: "Divergencia: origen común, resultados distintos. Convergencia: orígenes distintos, resultados parecidos. El entrenamiento no se hereda." },
    { id: "di2", tema: "Divergencia y convergencia", tipo: "alternativas", enunciado: "Los cactus de América y unas euforbias de África tienen tallos gruesos y espinosos, pero son de familias lejanas. ¿Cómo se explica?", opciones: ["Uno desciende directamente del otro", "Ambientes secos parecidos favorecieron soluciones parecidas por separado", "Son órganos vestigiales", "Es divergencia desde un ancestro que ya era cactus"], correcta: 1, pista: "Son parientes lejanos pero viven en condiciones parecidas.", explicacion: "Es convergencia evolutiva: presiones ambientales similares pueden producir formas similares en linajes distintos." },
    { id: "di3", tema: "Divergencia y convergencia", tipo: "alternativas", enunciado: "¿Qué par de animales ilustra mejor la divergencia evolutiva?", opciones: ["Perro y ballena, con extremidades delanteras muy distintas y los mismos huesos", "Golondrina y mosca, ambas voladoras", "Delfín y tiburón, ambos hidrodinámicos", "Topo y grillotopo, ambos con patas para cavar"], correcta: 0, pista: "Busca el par que se ve distinto pero es igual por dentro.", explicacion: "En la divergencia, una estructura heredada se vuelve distinta. Los otros tres pares se parecen por convergencia." },

    { id: "an1", tema: "Órganos análogos", tipo: "alternativas", enunciado: "¿Por qué el ala de un insecto y la de un ave NO son homólogas?", opciones: ["Porque la del insecto es más chica", "Porque el insecto vuela más lento", "Porque tienen orígenes y estructuras internas distintas", "Porque sirven para cosas distintas"], correcta: 2, pista: "Ambas sirven para volar. Entonces el problema no está en la función.", explicacion: "El ala del ave tiene huesos de extremidad; la del insecto es una expansión de su cubierta externa. Misma función, distinto origen: análogas." },
    { id: "an2", tema: "Órganos análogos", tipo: "alternativas", enunciado: "Un compañero dice: “si dos órganos hacen lo mismo, es porque vienen de un ancestro común”. ¿Qué contraejemplo le das?", opciones: ["Tu brazo y la pata de un perro", "El ala de una abeja y la de un cóndor", "La aleta de la ballena y el ala del murciélago", "El coxis humano y la cola de un mono"], correcta: 1, pista: "Necesitas dos órganos con la misma función y origen distinto.", explicacion: "Abeja y cóndor vuelan con estructuras de origen distinto: la función compartida no prueba parentesco cercano." },
    { id: "an3", tema: "Órganos análogos", tipo: "unir", enunciado: "Une cada par con su relación.", pares: [["Brazo humano y ala de murciélago", "Homólogos"], ["Ala de cóndor y ala de libélula", "Análogos"], ["Coxis humano (frente a la cola de sus antepasados)", "Vestigial"]], pista: "Parte por el que ya no cumple su función original.", explicacion: "Homólogos: mismo origen. Análogos: misma función, distinto origen. Vestigial: reducido respecto de una estructura ancestral." },

    { id: "ve1", tema: "Órganos vestigiales", tipo: "alternativas", enunciado: "¿Qué nos dicen los huesos de pelvis de una ballena?", opciones: ["Que le están empezando a crecer patas", "Que desciende de animales que tenían patas traseras", "Que es un tipo de pez", "Que todos sus huesos son inútiles"], correcta: 1, pista: "Un vestigio es una huella. ¿Huella de qué, del futuro o del pasado?", explicacion: "Los órganos vestigiales dan pistas del pasado: la pelvis de la ballena viene de antepasados terrestres." },
    { id: "ve2", tema: "Órganos vestigiales", tipo: "alternativas", enunciado: "Un órgano vestigial…", opciones: ["Desaparece en una persona si no lo usa", "Siempre es totalmente inútil", "Perdió su función original, aunque puede conservar alguna otra", "Solo existe en seres humanos"], correcta: 2, pista: "Al coxis se enganchan músculos, pero ya no mueve ninguna cola.", explicacion: "Vestigial significa reducido respecto de la estructura ancestral y sin su función original. No implica cero función." },
    { id: "ve3", tema: "Órganos vestigiales", tipo: "numero", enunciado: "De esta lista, ¿cuántos se consideran vestigiales en el ser humano?: coxis, corazón, apéndice, pulmones, muelas del juicio, hígado.", respuesta: 3, tolerancia: 0, pista: "Descarta los que no podrías perder sin problemas graves.", explicacion: "Tres: coxis, apéndice y muelas del juicio." },

    { id: "em1", tema: "Embriones", tipo: "alternativas", enunciado: "¿Qué tienen en común los embriones tempranos de un pez, una gallina y un ser humano?", opciones: ["Plumas", "Cola y arcos branquiales o faríngeos", "Pulmones funcionando", "Dedos completamente formados"], correcta: 1, pista: "Dos estructuras: una está atrás y la otra, a la altura del cuello.", explicacion: "Todos los vertebrados pasan por una etapa con cola y arcos branquiales o faríngeos." },
    { id: "em2", tema: "Embriones", tipo: "alternativas", enunciado: "¿Por qué esa semejanza se considera evidencia de evolución?", opciones: ["Porque demuestra que el humano fue pez antes de nacer", "Porque todos los embriones son idénticos hasta el nacimiento", "Porque se explica bien si todos heredaron un programa de desarrollo de un ancestro común", "Porque los embriones evolucionan mientras crecen"], correcta: 2, pista: "¿Por qué dos hermanos se parecen de guaguas?", explicacion: "Compartir etapas tempranas es esperable si el plan de desarrollo se heredó de un ancestro común y luego se modificó en cada linaje." },
    { id: "em3", tema: "Embriones", tipo: "ordenar", enunciado: "Ordena lo que ocurre con los arcos faríngeos, de principio a fin.", items: ["Un ancestro vertebrado desarrolla arcos en el cuello", "Sus descendientes heredan esos arcos en la etapa embrionaria", "En el linaje humano cambia lo que se construye con ellos", "En un embrión humano acaban formando mandíbula, oído y cuello"], pista: "Va de lo más antiguo a lo que pasa hoy en una persona.", explicacion: "La estructura se hereda y en cada linaje se le da un destino distinto." },

    { id: "ha1", tema: "Haeckel y la revisión científica", tipo: "alternativas", enunciado: "¿En qué se equivocó Haeckel?", opciones: ["En comparar embriones", "En creer que existe algún parecido entre embriones", "En suponer que cada embrión repite en línea recta las formas adultas de sus antepasados", "En estudiar animales distintos"], correcta: 2, pista: "Comparar estaba bien. El problema fue la historia que armó con eso.", explicacion: "La evolución es ramificada. Un embrión humano no pasa por ser un pez adulto ni un reptil adulto." },
    { id: "ha2", tema: "Haeckel y la revisión científica", tipo: "alternativas", enunciado: "¿Qué imagen representa mejor la historia evolutiva según lo que sabemos hoy?", opciones: ["Una escalera con el ser humano arriba", "Un arbusto con muchas ramas que se separan", "Una fila india de especies", "Un círculo que vuelve al comienzo"], correcta: 1, pista: "¿El pez de hoy es tu abuelo o tu primo lejano?", explicacion: "Las especies actuales son puntas de ramas distintas de un mismo arbusto; ninguna es un peldaño hacia otra." },
    { id: "ha3", tema: "Haeckel y la revisión científica", tipo: "alternativas", enunciado: "Se descubrió que Haeckel exageró parecidos en sus dibujos. ¿Qué pasa con la evidencia embriológica?", opciones: ["Queda anulada por completo", "Se mantiene, porque fotografías y estudios posteriores confirman semejanzas tempranas reales", "Se prohíbe usarla en ciencia", "Solo vale para gallinas"], correcta: 1, pista: "Si alguien dibuja mal un volcán, ¿deja de existir el volcán?", explicacion: "Los dibujos eran defectuosos, pero las semejanzas existen y se han documentado con métodos mejores." }
  ],

  botin: {
    resumen: [
      "Órganos homólogos: mismo origen y estructura interna, aunque cambie la función. Indican un ancestro común.",
      "Divergencia: una estructura heredada se vuelve distinta en cada linaje.",
      "Órganos análogos: misma función, origen distinto. Surgen por convergencia.",
      "Órganos vestigiales: restos reducidos de estructuras de los antepasados.",
      "Los embriones de vertebrados se parecen en etapas tempranas, pero no repiten en línea recta a sus antepasados."
    ],
    tarjetas: [
      { frente: "¿Qué son órganos homólogos?", dorso: "Mismo origen y estructura interna, distinta forma o función. Ej.: brazo y aleta de ballena." },
      { frente: "¿Qué son órganos análogos?", dorso: "Misma función, distinto origen. Ej.: ala de cóndor y ala de libélula." },
      { frente: "Divergencia vs. convergencia", dorso: "Divergencia: de lo mismo a lo distinto. Convergencia: de lo distinto a lo parecido." },
      { frente: "¿Qué es un órgano vestigial?", dorso: "Uno reducido, que perdió su función original. Ej.: coxis, pelvis de la ballena." },
      { frente: "¿Qué comparten los embriones tempranos de vertebrados?", dorso: "Cola y arcos branquiales o faríngeos." }
    ],
    carta: { nombre: "Ballena jorobada", rareza: "Rara", texto: "Por fuera, remos gigantes. Por dentro, una mano y el recuerdo de unas patas.", img: "img/bio-1-2/gancho.jpg" }
  }
};
