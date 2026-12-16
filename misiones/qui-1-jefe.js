window.MISION = {
  id: "qui-1-jefe",
  titulo: "Peritaje en la bodega",
  gancho: {
    pregunta: "¿Qué puede probar la química sobre una bodega que se quemó junto a un bosque?",
    texto: "En un caso ficticio del Biobío, el incendio ya está controlado y el equipo a cargo te entrega fotos, registros y modelos de la bodega. Tu misión es evaluar la evidencia, explicar qué pudo afectar la rapidez de la reacción y escribir conclusiones que puedas defender.",
    img: "img/qui-1-jefe/gancho.jpg"
  },
  descubre: [
    {
      titulo: "Lee la escena",
      texto: "El informe registra madera carbonizada, humo y una pieza plástica deformada por calor. La carbonización es una pista de cambio químico. La deformación puede deberse a un cambio físico. Para clasificar cada hallazgo, distingue entre un cambio de forma y la formación de sustancias nuevas.",
      img: "img/qui-1-jefe/gancho.jpg"
    },
    {
      titulo: "Explica por qué pudo avanzar rápido",
      texto: "El registro muestra polvo de madera y tablones del mismo material. Si la masa y las otras condiciones son iguales, el polvo ofrece más superficie expuesta al oxígeno. Las partículas pueden tener más choques efectivos por unidad de tiempo. En esos choques importan la energía y la orientación.",
      img: "img/qui-1-jefe/superficie.jpg"
    },
    {
      titulo: "Lee la ecuación del modelo",
      texto: "Para analizar la combustión completa de un combustible sencillo, el expediente usa CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l). El modelo registra el agua una vez condensada. Cuenta los átomos de cada elemento a ambos lados y fíjate en el coeficiente que multiplica cada fórmula completa.",
      img: "img/qui-1-jefe/ecuacion.jpg"
    },
    {
      titulo: "Distingue energía de tipo de reacción",
      texto: "La combustión libera calor: es exotérmica. En una ficha aparte aparece la descomposición de una sustancia en dos productos. La etiqueta descomposición describe cómo se reorganizan las sustancias. La etiqueta exotérmica describe hacia dónde se transfiere el calor.",
      img: "img/qui-1-jefe/energia.jpg"
    },
    {
      titulo: "Encuentra la masa que salió",
      texto: "La balanza del lugar registró el residuo sólido. En una bodega abierta entra aire y salen gases y partículas de humo. Para seguir toda la masa, usa el registro de un modelo cerrado y compara lo que había antes con todo lo que hay después.",
      img: "img/qui-1-jefe/masa.jpg"
    },
    {
      titulo: "Firma solo lo que la evidencia respalda",
      texto: "El CO₂ de una combustión es una pista de las sustancias producidas. La forma de los residuos y el modelo de ecuación ayudan a explicar lo que cambió. Para atribuir un efecto a la superficie, compara escenarios virtuales donde cambie solo la superficie y mide cuánto tarda cada uno.",
      img: "img/qui-1-jefe/peritaje.jpg",
      dato: "Un informe puede dejar abierta la causa del incendio y explicar bien la química que sí está respaldada."
    }
  ],
  experimenta: {
    titulo: "Reconstruye el caso",
    instrucciones: "Revisa los antecedentes del expediente ficticio y toma una decisión por escena hasta cerrar el informe.",
    pasos: [
      {
        tipo: "decidir",
        titulo: "Del hallazgo a la explicación",
        texto: "Evalúa el registro antes de pasar a la ecuación.",
        casos: [
          {
            situacion: "Hay madera carbonizada y un plástico que solo perdió su forma. ¿Qué hallazgo respalda mejor que se formaron sustancias nuevas?",
            img: "img/qui-1-jefe/gancho.jpg",
            opciones: [
              {
                texto: "La madera carbonizada",
                ok: true,
                respuesta: "La carbonización cambia la composición de la madera."
              },
              {
                texto: "La deformación por sí sola",
                ok: false,
                respuesta: "Una sustancia puede ablandarse y cambiar de forma conservando su composición."
              }
            ]
          },
          {
            situacion: "En el modelo, el polvo y el tablón tienen la misma masa y composición. ¿Qué explica que el polvo reaccione más rápido?",
            img: "img/qui-1-jefe/superficie.jpg",
            opciones: [
              {
                texto: "El polvo tiene más átomos",
                ok: false,
                respuesta: "Con la misma masa y composición, compara cómo están expuestas las partículas."
              },
              {
                texto: "El polvo tiene más superficie expuesta",
                ok: true,
                respuesta: "Más superficie en contacto con el aire permite más choques efectivos."
              }
            ]
          },
          {
            situacion: "En CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l), ¿cuántos átomos de oxígeno hay a cada lado?",
            img: "img/qui-1-jefe/ecuacion.jpg",
            opciones: [
              {
                texto: "Cuatro",
                ok: true,
                respuesta: "Entran cuatro en 2 O₂. Salen dos en CO₂ y dos en 2 H₂O."
              },
              {
                texto: "Dos",
                ok: false,
                respuesta: "Multiplica cada subíndice por su coeficiente y suma las contribuciones."
              }
            ]
          }
        ]
      },
      {
        tipo: "decidir",
        titulo: "Del modelo al informe",
        texto: "Clasifica el intercambio de calor y los cambios de sustancias. Después revisa la masa.",
        casos: [
          {
            situacion: "En el informe, el combustible arde y entrega calor a la escena. ¿Cómo clasificas esa transferencia?",
            img: "img/qui-1-jefe/energia.jpg",
            opciones: [
              {
                texto: "Endotérmica",
                ok: false,
                respuesta: "En un proceso endotérmico, el sistema recibe calor. Revisa hacia dónde fluye en este caso."
              },
              {
                texto: "Exotérmica",
                ok: true,
                respuesta: "El sistema entrega calor al entorno."
              }
            ]
          },
          {
            situacion: "Una segunda ficha representa CH₃COOH → CH₄ + CO₂ en la producción de biogás. ¿Qué tipo de cambio muestra este modelo?",
            img: "img/qui-1-jefe/ecuacion.jpg",
            opciones: [
              {
                texto: "Descomposición",
                ok: true,
                respuesta: "Un solo reactante da origen a dos productos."
              },
              {
                texto: "Síntesis",
                ok: false,
                respuesta: "En una síntesis obtendrías un solo tipo de producto."
              }
            ]
          },
          {
            situacion: "Hay menos masa de ceniza que de madera inicial. ¿Qué falta antes de cerrar el cálculo?",
            img: "img/qui-1-jefe/masa.jpg",
            opciones: [
              {
                texto: "Solo volver a pesar la ceniza",
                ok: false,
                respuesta: "Mejorar ese dato deja fuera la materia que entró y salió."
              },
              {
                texto: "Contar el aire que reaccionó y los productos que se dispersaron",
                ok: true,
                respuesta: "La balanza del informe debe considerar toda la materia involucrada."
              }
            ]
          }
        ]
      }
    ]
  },
  desafio: [
    {id: "qui-1-jefe-1-1",tema: "Evidencias del cambio",enunciado: "¿Qué observación de la bodega respalda mejor un cambio químico?",pista: "Busca un hallazgo que implique cambios de composición.",explicacion: "La carbonización transforma parte de las sustancias de la madera. Doblar, quebrar y mover materiales pueden ser cambios físicos.",tipo: "alternativas",opciones: ["Una lámina de plástico doblada","Una botella de vidrio quebrada","Madera transformada en carbón","Un trozo de metal que cambió de posición"],correcta: 2},
    {id: "qui-1-jefe-1-2",tema: "Evidencias del cambio",enunciado: "Hay gotas de agua en una superficie fría. ¿Qué puedes afirmar con ese dato?",pista: "Condensar significa pasar de gas a líquido.",explicacion: "El vapor de agua puede condensarse en una superficie fría. Las gotas por sí solas dejan abierto el origen del agua.",tipo: "alternativas",opciones: ["Las gotas prueban la presencia de CH₄","El agua pudo condensarse","Toda la madera produjo esas gotas","Las gotas identifican la causa del incendio"],correcta: 1},
    {id: "qui-1-jefe-1-3",tema: "Evidencias del cambio",enunciado: "Une los hallazgos del expediente con la conclusión que permiten.",pista: "Pregúntate si cambia la composición, la forma o el estado.",explicacion: "La carbonización modifica la composición. La flexión y la condensación cambian la forma y el estado, respectivamente.",tipo: "unir",pares: [["Madera carbonizada","Evidencia de cambio químico"],["Fierro doblado, misma composición","Cambio físico de forma"],["Vapor de agua que pasó a líquido","Cambio físico de estado"]]},
    {id: "qui-1-jefe-2-1",tema: "Choques y velocidad",enunciado: "Con la misma masa y composición, ¿qué explica que el polvo de madera reaccione más rápido que un tablón en el modelo?",pista: "Compara cuánto material toca el aire en cada forma.",explicacion: "Al dividir el material aumenta la superficie expuesta al aire, lo que facilita más choques efectivos por unidad de tiempo.",tipo: "alternativas",opciones: ["Ofrece más superficie de contacto","Contiene más materia","Forma más oxígeno por partícula","Tiene un coeficiente mayor en la ecuación"],correcta: 0},
    {id: "qui-1-jefe-2-2",tema: "Choques y velocidad",enunciado: "En dos escenarios comparables, ¿por qué una temperatura más alta puede aumentar la rapidez de una reacción?",pista: "Fíjate en qué cambia en la energía de las partículas.",explicacion: "A mayor temperatura, aumenta la fracción de partículas con energía suficiente para superar la barrera de activación.",tipo: "alternativas",opciones: ["Las partículas se vuelven más grandes","Desaparece la necesidad de oxígeno","La masa total se duplica","Más choques pueden superar la energía de activación"],correcta: 3},
    {id: "qui-1-jefe-2-3",tema: "Choques y velocidad",enunciado: "Une cada variable del modelo con su papel al investigar el efecto de la superficie sobre el tiempo de reacción.",pista: "Parte por lo que quieres poner a prueba y sigue con lo que medirás.",explicacion: "Solo modificas la superficie entre escenarios y mides el tiempo. Mantener la masa constante hace que la comparación sea más clara.",tipo: "unir",pares: [["Superficie expuesta","Variable que modificas"],["Tiempo de reacción","Variable que mides"],["Masa inicial","Variable que mantienes constante"]]},
    {id: "qui-1-jefe-3-1",tema: "Ecuación y coeficientes",enunciado: "En CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l), ¿qué representa el 2 delante de H₂O?",pista: "El número está delante de la fórmula completa.",explicacion: "El coeficiente multiplica toda la fórmula H₂O. En el modelo representa dos moléculas.",tipo: "alternativas",opciones: ["Dos átomos de oxígeno por molécula","Dos moléculas de agua en el modelo","Un cambio en la fórmula del agua","Dos reactantes líquidos"],correcta: 1},
    {id: "qui-1-jefe-3-2",tema: "Ecuación y coeficientes",enunciado: "¿Qué lista contiene solo los productos de la ecuación de combustión del expediente?",pista: "Los productos se leen después de la flecha.",explicacion: "El dióxido de carbono y el agua se ubican a la derecha de la flecha.",tipo: "alternativas",opciones: ["CH₄ y O₂","O₂ y H₂O","CH₄ y CO₂","CO₂ y H₂O"],correcta: 3},
    {id: "qui-1-jefe-3-3",tema: "Ecuación y coeficientes",enunciado: "En las dos moléculas de H₂O del modelo, ¿cuántos átomos de hidrógeno hay en total?",pista: "Usa el coeficiente y el subíndice del hidrógeno.",explicacion: "Cada molécula aporta dos átomos de hidrógeno. Dos veces dos da cuatro.",tipo: "numero",respuesta: 4,tolerancia: 0},
    {id: "qui-1-jefe-4-1",tema: "Energía y clasificación",enunciado: "Si en el modelo de incendio el sistema entrega calor a los alrededores, ¿cómo se clasifica el intercambio?",pista: "Identifica si el calor entra o sale del sistema.",explicacion: "Exotérmico significa que el calor fluye desde el sistema hacia el entorno.",tipo: "alternativas",opciones: ["Exotérmico","Endotérmico","Sin transferencia de calor","Descomposición"],correcta: 0},
    {id: "qui-1-jefe-4-2",tema: "Energía y clasificación",enunciado: "En CH₃COOH → CH₄ + CO₂, ¿qué clasificación describe el cambio de sustancias?",pista: "Cuenta los tipos de sustancia en cada lado de la flecha.",explicacion: "Un reactante se transforma en dos productos. Ese patrón corresponde a una descomposición.",tipo: "alternativas",opciones: ["Síntesis","Sustitución doble","Descomposición","Sustitución simple"],correcta: 2},
    {id: "qui-1-jefe-4-3",tema: "Energía y clasificación",enunciado: "Une cada patrón de un informe de laboratorio con su clasificación.",pista: "Sigue las fichas libres y cuenta los compuestos de partida.",explicacion: "La síntesis combina sustancias. En la simple, un elemento libre desplaza a otro. En la doble, dos compuestos intercambian iones.",tipo: "unir",pares: [["A + B → AB","Síntesis"],["A + BC → AC + B","Sustitución simple"],["AB + CD → AD + CB","Sustitución doble"]]},
    {id: "qui-1-jefe-5-1",tema: "Masa y límites del sistema",enunciado: "¿Qué registro sirve para comparar directamente la masa total antes y después de una reacción?",pista: "Busca dos mediciones que incluyan el mismo sistema completo.",explicacion: "En el recipiente cerrado, ambas mediciones incluyen toda la materia, incluso los gases.",tipo: "alternativas",opciones: ["Una muestra de ceniza al final","Las masas de un recipiente cerrado antes y después","La masa del combustible inicial y el volumen de humo","La masa del gas recogido tras ventilar"],correcta: 1},
    {id: "qui-1-jefe-5-2",tema: "Masa y límites del sistema",enunciado: "¿Qué explicación concuerda con una masa de ceniza menor que la masa de la madera original?",pista: "El residuo sólido es solo una parte de lo que queda después.",explicacion: "Gases y partículas salen de la zona medida. Además, el oxígeno del aire aporta masa a los productos de la combustión.",tipo: "alternativas",opciones: ["Parte de los átomos perdió su masa","Toda la madera se evaporó sin reaccionar","El calor se llevó todos los átomos de la madera","Parte de la materia pasó a productos que se dispersaron"],correcta: 3},
    {id: "qui-1-jefe-5-3",tema: "Masa y límites del sistema",enunciado: "En un registro virtual cerrado hay 40 g de materia antes. Después se cuentan 6 g de sólidos y el resto son gases. ¿Cuántos gramos de gases hay?",pista: "Los sólidos y gases juntos conservan la masa del contenido inicial.",explicacion: "40 − 6 = 34 g corresponden a los gases del modelo.",tipo: "numero",respuesta: 34,tolerancia: 0},
    {id: "qui-1-jefe-6-1",tema: "Conclusiones del peritaje",enunciado: "¿Qué diseño virtual permite probar si la superficie modifica el tiempo de reacción?",pista: "Busca la comparación que permite atribuir un efecto a una sola variable.",explicacion: "Al variar solo la superficie, el tiempo se puede comparar sin confundir su efecto con el de otras variables.",tipo: "alternativas",opciones: ["Variar solo la superficie y medir el tiempo","Variar superficie y temperatura a la vez","Comparar materiales con masas y composiciones distintas","Medir una sola escena y omitir la comparación"],correcta: 0},
    {id: "qui-1-jefe-6-2",tema: "Conclusiones del peritaje",enunciado: "El informe registra CO₂ después de un incendio. ¿Qué conclusión cabe con ese dato aislado?",pista: "Considera cuántos combustibles distintos pueden formar CO₂ al reaccionar.",explicacion: "El CO₂ es compatible con la combustión. Para identificar el combustible o el punto de inicio se necesitan más antecedentes.",tipo: "alternativas",opciones: ["Se puede identificar el combustible exacto","Se calculó la masa de todos los productos","Es compatible con una combustión","Se conoce el punto exacto donde partió el incendio"],correcta: 2},
    {id: "qui-1-jefe-6-3",tema: "Conclusiones del peritaje",enunciado: "Ordena los pasos para estudiar una variable en el modelo virtual.",pista: "La pregunta orienta la predicción. Los resultados aparecen después de la comparación.",explicacion: "La predicción se pone a prueba con una comparación controlada. Luego se contrasta con los resultados.",tipo: "ordenar",items: ["Plantear una pregunta sobre la superficie y la rapidez","Predecir un resultado que se pueda medir","Comparar escenarios manteniendo fijas las otras variables","Revisar si los resultados apoyan la predicción"]}
  ],
  botin: {
    resumen: [
      "Una reacción forma sustancias nuevas. Cada observación aporta evidencia con límites.",
      "La superficie expuesta y la temperatura pueden cambiar la rapidez de una reacción al afectar los choques efectivos.",
      "Lee los reactantes a la izquierda y los productos a la derecha. Multiplica cada subíndice por su coeficiente.",
      "El tipo de reacción describe el reordenamiento. Exotérmica describe la salida de calor.",
      "La masa del sistema cerrado se conserva. Una conclusión válida debe ajustarse a lo que se midió."
    ],
    tarjetas: [
      {
        frente: "Evidencia química",
        dorso: "Busca señales de sustancias nuevas y revisa qué otras explicaciones son posibles."
      },
      {
        frente: "Choque efectivo",
        dorso: "Requiere energía suficiente y una orientación adecuada."
      },
      {
        frente: "Coeficiente",
        dorso: "Multiplica la fórmula completa."
      },
      {
        frente: "Exotérmico",
        dorso: "Del sistema sale calor hacia el entorno."
      },
      {
        frente: "Límite del sistema",
        dorso: "Define qué materia cuentas en cada medición."
      },
      {
        frente: "Comparación controlada",
        dorso: "Cambia solo la variable que investigas y mide su efecto."
      }
    ],
    carta: {
      nombre: "Peritaje del bosque",
      rareza: "Legendaria",
      texto: "Con fotos, modelos y balances, reconstruiste los cambios que dejó el incendio.",
      img: "img/qui-1-jefe/peritaje.jpg"
    }
  },
  ramo: "Química"
};
