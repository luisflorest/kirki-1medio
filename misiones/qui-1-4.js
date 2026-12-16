window.MISION = {
  id: "qui-1-4",
  titulo: "La pista de baile química",
  gancho: {
    pregunta: "¿Cómo se calienta un guatero sin enchufe y se enfría una compresa sin refri?",
    texto: "En una salida al Cajón del Maipo aparecen dos bolsitas: un guatero instantáneo que se pone tibio y una compresa fría que enfría la mano. El calor viaja en sentidos opuestos. Luego cambia de pista: al mirar las partículas, verás quién se junta, quién se separa y quién cambia de pareja.",
    img: "img/qui-1-4/gancho.jpg"
  },
  descubre: [
    {
      titulo: "Calor de ida y vuelta",
      texto: "En un proceso exotérmico, el sistema entrega calor al entorno. En uno endotérmico, absorbe calor del entorno. El guatero y la compresa permiten imaginar los dos sentidos de transferencia. Para decidir si además hubo una reacción, averigua si se formaron sustancias nuevas.",
      img: "img/qui-1-4/gancho.jpg",
      dato: "Una mano puede sentir la transferencia de calor. Para identificar los productos necesitas otra pista."
    },
    {
      titulo: "La cuenta de los enlaces",
      texto: "Romper enlaces requiere energía. Formar enlaces libera energía. En una reacción exotérmica, al formarse los enlaces nuevos se libera más energía de la que se necesitó para romper los anteriores. En una endotérmica, el balance de calor va en el sentido contrario.",
      img: "img/qui-1-4/energia.jpg"
    },
    {
      titulo: "Síntesis: se juntan",
      texto: "En una síntesis, dos o más sustancias reaccionan y forman un solo tipo de compuesto. Por ejemplo, 2 Na(s) + Cl₂(g) → 2 NaCl(s). El 2 delante de NaCl indica cantidad, así que sigue habiendo un solo tipo de producto.",
      img: "img/qui-1-4/sintesis.jpg"
    },
    {
      titulo: "Descomposición: se separan",
      texto: "En una descomposición, un solo reactante da origen a dos o más sustancias. La ecuación 2 Ag₂O(s) → 4 Ag(s) + O₂(g) muestra al óxido de plata transformándose en plata y oxígeno.",
      img: "img/qui-1-4/descomposicion.jpg"
    },
    {
      titulo: "Sustitución simple: alguien entra",
      texto: "Un elemento libre reemplaza a otro en un compuesto. Puedes seguir el patrón A + BC → AC + B. A empieza libre y termina en un compuesto, mientras que B empieza unido y termina libre. Las letras sirven como fichas para seguir el intercambio.",
      img: "img/qui-1-4/simple.jpg"
    },
    {
      titulo: "Sustitución doble: las parejas cambian",
      texto: "Dos compuestos intercambian iones y forman otros dos. En Na₂SO₄(ac) + BaCl₂(ac) → 2 NaCl(ac) + BaSO₄(s), el sulfato de bario es el sólido que se forma a partir de sustancias disueltas. A ese sólido se le llama precipitado.",
      img: "img/qui-1-4/doble.jpg",
      dato: "Puedes usar el mismo patrón para seguir el intercambio sin memorizar toda la ecuación."
    }
  ],
  experimenta: {
    titulo: "La coreografía de las partículas",
    instrucciones: "Explora las láminas y clasifica los movimientos. Todo ocurre en modelos dentro de la pantalla.",
    pasos: [
      {
        tipo: "explorar",
        titulo: "Sigue el calor",
        texto: "Destapa cada escena y decide dónde termina el calor.",
        estratos: false,
        items: [
          {
            nombre: "Guatero tibio",
            texto: "Si tomas el contenido como sistema, el calor fluye hacia la mano. El proceso es exotérmico.",
            img: "img/qui-1-4/gancho.jpg"
          },
          {
            nombre: "Compresa fría",
            texto: "Si tomas el contenido como sistema, este absorbe calor desde la mano. El proceso es endotérmico.",
            img: "img/qui-1-4/energia.jpg"
          }
        ]
      },
      {
        tipo: "decidir",
        titulo: "¿Quién cambia de pareja?",
        texto: "Sigue cada ficha desde los reactantes hasta los productos.",
        casos: [
          {
            situacion: "A y B se unen y el único tipo de producto es AB.",
            img: "img/qui-1-4/sintesis.jpg",
            opciones: [
              {
                texto: "Síntesis",
                ok: true,
                respuesta: "Varias sustancias de partida forman un solo tipo de compuesto."
              },
              {
                texto: "Descomposición",
                ok: false,
                respuesta: "Busca si el lado de partida tiene uno o varios tipos de sustancia."
              }
            ]
          },
          {
            situacion: "De AB salen A y B.",
            img: "img/qui-1-4/descomposicion.jpg",
            opciones: [
              {
                texto: "Síntesis",
                ok: false,
                respuesta: "Mira la flecha. La pareja parte unida."
              },
              {
                texto: "Descomposición",
                ok: true,
                respuesta: "Un reactante da origen a dos sustancias."
              }
            ]
          },
          {
            situacion: "A + BC → AC + B. ¿Cómo se clasifica?",
            img: "img/qui-1-4/simple.jpg",
            opciones: [
              {
                texto: "Sustitución doble",
                ok: false,
                respuesta: "Fíjate si ambas sustancias de partida son compuestos."
              },
              {
                texto: "Sustitución simple",
                ok: true,
                respuesta: "A entra al compuesto y B queda libre."
              }
            ]
          },
          {
            situacion: "AB + CD → AD + CB. ¿Cómo se clasifica?",
            img: "img/qui-1-4/doble.jpg",
            opciones: [
              {
                texto: "Sustitución doble",
                ok: true,
                respuesta: "Los dos compuestos intercambian parte de su composición."
              },
              {
                texto: "Sustitución simple",
                ok: false,
                respuesta: "En una sustitución simple habría un elemento libre entre los reactantes."
              }
            ]
          }
        ]
      }
    ]
  },
  desafio: [
    {id: "qui-1-4-1-1",tema: "Sentido del calor",enunciado: "Una bolsita transfiere calor a tu mano. ¿Cómo se clasifica ese proceso tomando la bolsita como sistema?",pista: "Traza el recorrido del calor entre la bolsita y la mano.",explicacion: "El calor sale del sistema hacia la mano. Ese sentido corresponde a un proceso exotérmico.",tipo: "alternativas",opciones: ["Exotérmico, con calor hacia el entorno","Endotérmico","Isotérmico","Sustitución doble"],correcta: 0},
    {id: "qui-1-4-1-2",tema: "Sentido del calor",enunciado: "Tras un cambio, el sistema está más frío que la mano. Al tocarlo, ¿en qué sentido fluye el calor entre ambos?",pista: "Compara las temperaturas de ambos antes del contacto.",explicacion: "El calor fluye de la mano más tibia hacia el sistema más frío.",tipo: "alternativas",opciones: ["Del sistema hacia la mano","Hacia los dos lados por igual","De la mano hacia el sistema","Se detiene al tocarse"],correcta: 2},
    {id: "qui-1-4-1-3",tema: "Sentido del calor",enunciado: "Une cada observación con la descripción del intercambio.",pista: "Toma el sistema como punto de referencia.",explicacion: "Exotérmico y endotérmico describen las dos direcciones posibles de la transferencia de calor.",tipo: "unir",pares: [["El sistema entrega calor","Exotérmico"],["El sistema absorbe calor","Endotérmico"],["No se transfiere calor","Sin intercambio de calor"]]},
    {id: "qui-1-4-2-1",tema: "Energía y enlaces",enunciado: "¿Qué ocurre con la energía al romper un enlace?",pista: "Piensa qué se necesita para separar átomos que se atraen.",explicacion: "Para separar átomos enlazados hay que aportar energía.",tipo: "alternativas",opciones: ["Se libera energía","Se requiere energía para separar los átomos","Se transforma en átomos","Depende del número de productos"],correcta: 1},
    {id: "qui-1-4-2-2",tema: "Energía y enlaces",enunciado: "Un modelo usa 8 unidades de energía para romper enlaces y libera 11 al formarlos. ¿Qué describe el balance?",pista: "Compara lo que entra con lo que sale.",explicacion: "11 − 8 = 3 unidades liberadas en el modelo.",tipo: "alternativas",opciones: ["Absorbe 3 unidades","Libera 19 unidades","Queda en equilibrio térmico","Libera 3 unidades"],correcta: 3},
    {id: "qui-1-4-2-3",tema: "Energía y enlaces",enunciado: "En un modelo entran 7 unidades de energía al romper enlaces y salen 4 al formarlos. ¿Cuántas unidades absorbe el sistema en total?",pista: "Calcula la diferencia entre el aporte y la liberación.",explicacion: "El sistema absorbe 7 − 4 = 3 unidades de energía.",tipo: "numero",respuesta: 3,tolerancia: 0},
    {id: "qui-1-4-3-1",tema: "Síntesis",enunciado: "¿Cuál es el patrón de una síntesis?",pista: "Mira cuántos tipos de sustancia aparecen antes y después de la flecha.",explicacion: "En la síntesis se unen reactantes para formar un solo tipo de compuesto.",tipo: "alternativas",opciones: ["AB → A + B","A + BC → AC + B","A + B → AB","AB + CD → AD + CB"],correcta: 2},
    {id: "qui-1-4-3-2",tema: "Síntesis",enunciado: "En 2 Na(s) + Cl₂(g) → 2 NaCl(s), ¿qué dato permite clasificar la reacción como síntesis?",pista: "Fíjate en qué tipos de sustancias quedan después de la flecha.",explicacion: "Se forma un único tipo de compuesto, NaCl, aunque haya un 2 delante.",tipo: "alternativas",opciones: ["El único compuesto que se forma es NaCl","El sodio está sólido","El sodio tiene coeficiente","El cloro tiene subíndice"],correcta: 0},
    {id: "qui-1-4-3-3",tema: "Síntesis",enunciado: "En 2 H₂(g) + O₂(g) → 2 H₂O(g), ¿cuántos tipos de productos aparecen?",pista: "Cuenta fórmulas distintas después de la flecha.",explicacion: "H₂O es la única fórmula en los productos. El coeficiente indica cantidad.",tipo: "numero",respuesta: 1,tolerancia: 0},
    {id: "qui-1-4-4-1",tema: "Descomposición",enunciado: "¿Qué patrón representa una descomposición?",pista: "Busca una sustancia de partida que dé origen a más de una.",explicacion: "AB es el único reactante y origina A y B.",tipo: "alternativas",opciones: ["A + B → AB","AB → A + B","A + BC → AC + B","AB + CD → AD + CB"],correcta: 1},
    {id: "qui-1-4-4-2",tema: "Descomposición",enunciado: "¿Qué descripción corresponde a 2 Ag₂O(s) → 4 Ag(s) + O₂(g)?",pista: "Lee la ecuación desde la izquierda hacia la derecha.",explicacion: "El óxido de plata se descompone y forma plata y oxígeno.",tipo: "alternativas",opciones: ["Dos compuestos intercambian iones","La plata y el oxígeno se unen","Un metal desplaza a otro","Un compuesto se separa"],correcta: 3},
    {id: "qui-1-4-4-3",tema: "Descomposición",enunciado: "Une las partes de 2 Ag₂O(s) → 4 Ag(s) + O₂(g) con lo que muestran.",pista: "Mira el lado de la flecha y el símbolo entre paréntesis.",explicacion: "Ag₂O está a la izquierda. A la derecha, (s) indica sólido y (g) indica gas.",tipo: "unir",pares: [["Ag₂O(s)","Único tipo de reactante"],["Ag(s)","Producto sólido"],["O₂(g)","Producto gaseoso"]]},
    {id: "qui-1-4-5-1",tema: "Sustitución simple",enunciado: "En A + BC → AC + B, ¿qué ficha queda libre al final?",pista: "Mira qué letra queda sola después de la flecha.",explicacion: "B deja de estar unida a C cuando A ocupa su lugar.",tipo: "alternativas",opciones: ["B","A","C","El grupo AC"],correcta: 0},
    {id: "qui-1-4-5-2",tema: "Sustitución simple",enunciado: "¿Qué cambio distingue una sustitución simple en el modelo?",pista: "Sigue a la sustancia que comienza sola.",explicacion: "El elemento que empieza libre pasa al compuesto y el que fue desplazado queda libre.",tipo: "alternativas",opciones: ["Un compuesto da origen a dos sustancias","Dos compuestos intercambian iones entre sí","Un elemento desplaza a otro","Todos los reactantes se unen"],correcta: 2},
    {id: "qui-1-4-5-3",tema: "Sustitución simple",enunciado: "Une cada ficha con su papel en A + BC → AC + B.",pista: "Separa los dos lados de la flecha antes de emparejar.",explicacion: "A comienza libre, BC aporta el compuesto reactante y B queda libre al final.",tipo: "unir",pares: [["A","Elemento libre al inicio"],["BC","Compuesto inicial"],["B","Elemento desplazado"]]},
    {id: "qui-1-4-6-1",tema: "Sustitución doble",enunciado: "¿Qué reactantes esperas en una sustitución doble?",pista: "Para que haya un intercambio entre dos parejas, mira cómo parten.",explicacion: "Dos compuestos intercambian iones. En el ejemplo de la misión se forman NaCl y BaSO₄.",tipo: "alternativas",opciones: ["Solo un compuesto","Dos elementos libres","Un elemento y un compuesto","Dos compuestos"],correcta: 3},
    {id: "qui-1-4-6-2",tema: "Sustitución doble",enunciado: "En Na₂SO₄(ac) + BaCl₂(ac) → 2 NaCl(ac) + BaSO₄(s), ¿qué producto precipita?",pista: "El precipitado es un producto con estado sólido.",explicacion: "BaSO₄ lleva (s), que indica estado sólido. NaCl queda en disolución.",tipo: "alternativas",opciones: ["NaCl(ac)","BaSO₄(s)","Na₂SO₄(ac)","BaCl₂(ac)"],correcta: 1},
    {id: "qui-1-4-6-3",tema: "Sustitución doble",enunciado: "Une cada patrón con su tipo de reacción.",pista: "Cuenta los compuestos de partida y sigue a las fichas libres.",explicacion: "En la doble intercambian dos compuestos. En la simple un elemento desplaza a otro. En la síntesis se forma un único tipo de compuesto.",tipo: "unir",pares: [["AB + CD → AD + CB","Sustitución doble"],["A + BC → AC + B","Sustitución simple"],["A + B → AB","Síntesis"]]}
  ],
  botin: {
    resumen: [
      "El proceso exotérmico entrega calor al entorno. El endotérmico lo absorbe.",
      "Romper enlaces requiere energía. Formarlos libera energía.",
      "La síntesis forma un solo tipo de compuesto. La descomposición parte de un solo reactante.",
      "En una sustitución simple, un elemento desplaza a otro.",
      "En una sustitución doble, dos compuestos intercambian iones."
    ],
    tarjetas: [
      {
        frente: "Exotérmico",
        dorso: "El calor va del sistema al entorno."
      },
      {
        frente: "Endotérmico",
        dorso: "El calor va del entorno al sistema."
      },
      {
        frente: "Síntesis / descomposición",
        dorso: "A + B → AB / AB → A + B."
      },
      {
        frente: "Sustitución simple",
        dorso: "A + BC → AC + B."
      },
      {
        frente: "Sustitución doble",
        dorso: "AB + CD → AD + CB."
      }
    ],
    carta: {
      nombre: "Cambio de pareja",
      rareza: "Rara",
      texto: "Sigue a cada partícula desde la primera pareja hasta el último giro.",
      img: "img/qui-1-4/doble.jpg"
    }
  },
  ramo: "Química"
};
