window.MISION = {
  id: "qui-1-5",
  titulo: "El misterio de la ceniza",
  gancho: {
    pregunta: "Si de un tronco de 5 kilos quedan 100 gramos de ceniza, ¿dónde quedó el resto?",
    texto: "Imagina este registro de una combustión: un tronco de 5 kilos y apenas 100 gramos de ceniza al final. Son datos del caso. El humo se dispersó y el aire también participó en la reacción. Investiga qué habría que pesar para saber si se conservó la masa.",
    img: "img/qui-1-5/gancho.jpg"
  },
  descubre: [
    {
      titulo: "La balanza necesita el cuadro completo",
      texto: "La madera reacciona con oxígeno del aire. Parte de los productos, como el dióxido de carbono y el vapor de agua, se dispersa. La ceniza es el residuo sólido visible. En un sistema cerrado, que no intercambia materia con el entorno, la masa total se mantiene.",
      img: "img/qui-1-5/gancho.jpg",
      dato: "La ceniza es una pista. Para cerrar la cuenta, también tienes que considerar los gases."
    },
    {
      titulo: "La química dentro de los seres vivos",
      texto: "En la fotosíntesis se usa energía de la luz para formar azúcares a partir de agua y dióxido de carbono, y se libera oxígeno. En la respiración celular aeróbica se usa oxígeno para obtener energía aprovechable a partir de azúcares. Las plantas también realizan respiración celular.",
      img: "img/qui-1-5/seres-vivos.jpg"
    },
    {
      titulo: "Del pan a la reja",
      texto: "En una panadería, la fermentación de las levaduras libera dióxido de carbono y las burbujas hacen crecer la masa. En una reja de hierro, el contacto con el oxígeno y la humedad favorece la corrosión. Cada caso transforma sustancias de partida en otras.",
      img: "img/qui-1-5/casa.jpg"
    },
    {
      titulo: "El mar también reacciona",
      texto: "Cuando el mar absorbe dióxido de carbono, cambian las reacciones en el agua y baja su pH. Disminuye la disponibilidad de iones carbonato, que usan organismos como los moluscos para formar sus conchas de carbonato de calcio.",
      img: "img/qui-1-5/oceano.jpg"
    },
    {
      titulo: "De un salar y de una mina",
      texto: "En el Salar de Atacama se obtiene litio a partir de salmueras. Al evaporarse parte del agua, la salmuera se concentra. Después, hay etapas químicas para obtener compuestos como el carbonato de litio (Li₂CO₃). Para producir cobre (Cu), el proceso depende del mineral del que proviene.",
      img: "img/qui-1-5/industria.jpg"
    },
    {
      titulo: "Átomos iguales, nueva organización",
      texto: "En 2 CO(g) + O₂(g) → 2 CO₂(g) hay dos átomos de carbono y cuatro de oxígeno a cada lado. Cambia la forma en que se enlazan. Si incluyes toda la materia en tu cuenta, la masa total también se conserva.",
      img: "img/qui-1-5/masa.jpg"
    }
  ],
  experimenta: {
    titulo: "Viaje químico y balanza virtual",
    instrucciones: "Destapa las escenas de Chile y revisa el balance completo de una reacción en el simulador.",
    pasos: [
      {
        tipo: "explorar",
        titulo: "Postales de Chile",
        texto: "Abre cada postal y busca qué sustancias se transforman y cuáles solo cambian de estado.",
        estratos: false,
        items: [
          {
            nombre: "Panadería de barrio",
            texto: "Las levaduras transforman azúcares. El dióxido de carbono que liberan deja burbujas en la masa.",
            img: "img/qui-1-5/casa.jpg"
          },
          {
            nombre: "Costa del Pacífico",
            texto: "El dióxido de carbono disuelto cambia la química del mar y disminuye la disponibilidad de carbonato para formar conchas.",
            img: "img/qui-1-5/oceano.jpg"
          },
          {
            nombre: "Salar de Atacama",
            texto: "La evaporación retira agua de la salmuera. En etapas posteriores se obtienen compuestos de litio.",
            img: "img/qui-1-5/industria.jpg"
          },
          {
            nombre: "Mina de la cordillera",
            texto: "Se pueden tratar minerales oxidados o sulfurados para obtener cobre. La ruta depende del material de partida.",
            img: "img/qui-1-5/industria.jpg"
          }
        ]
      },
      {
        tipo: "simulador",
        titulo: "Pesa gases en un sistema cerrado",
        texto: "Cada lote del modelo usa masas redondeadas al gramo. Reaccionan por completo 56 g de CO y 32 g de O₂. Las barras muestran la masa de los reactantes y la del producto. La balanza cuenta todos los gases.",
        controles: [
          {
            id: "lotes",
            nombre: "Lotes del modelo",
            min: 1,
            max: 5,
            paso: 1,
            valor: 1
          }
        ],
        calcular: function (v) { const co = 56 * v.lotes; const oxigeno = 32 * v.lotes; return [{ nombre: 'CO inicial', valor: co, max: 440, unidad: 'g' }, { nombre: 'O₂ inicial', valor: oxigeno, max: 440, unidad: 'g' }, { nombre: 'Masa total inicial', valor: co + oxigeno, max: 440, unidad: 'g' }, { nombre: 'CO₂ final', valor: 88 * v.lotes, max: 440, unidad: 'g' }]; },
        retos: [
          {
            texto: "Obtén 176 g de CO₂ y comprueba que la masa inicial coincide.",
            cumple: function (v, r) { return r[3].valor === 176 && r[2].valor === r[3].valor; }
          },
          {
            texto: "Obtén 352 g de CO₂ y comprueba otra vez el balance.",
            cumple: function (v, r) { return r[3].valor === 352 && r[2].valor === r[3].valor; }
          }
        ]
      }
    ]
  },
  desafio: [
    {id: "qui-1-5-1-1",tema: "Fotosíntesis y respiración",enunciado: "¿En cuál de estos procesos se usa la luz para formar azúcares?",pista: "Piensa en qué hacen las hojas cuando reciben luz.",explicacion: "La fotosíntesis transforma agua y dióxido de carbono en azúcares y libera oxígeno.",tipo: "alternativas",opciones: ["Fermentación","Respiración celular","Fotosíntesis","Corrosión del hierro"],correcta: 2},
    {id: "qui-1-5-1-2",tema: "Fotosíntesis y respiración",enunciado: "¿Qué hace una planta en la respiración celular aeróbica?",pista: "Recuerda que las células de las plantas también necesitan energía aprovechable.",explicacion: "La respiración aeróbica usa oxígeno al transformar azúcares y libera energía aprovechable.",tipo: "alternativas",opciones: ["Forma azúcares usando la luz","Usa oxígeno para obtener energía de azúcares","Obtiene oxígeno al oxidar hierro","Captura carbonato para formar conchas"],correcta: 1},
    {id: "qui-1-5-1-3",tema: "Fotosíntesis y respiración",enunciado: "Une cada término con su papel.",pista: "Distingue la fuente de energía de los gases que participan.",explicacion: "La luz aporta energía. La fotosíntesis usa dióxido de carbono y la respiración aeróbica usa oxígeno.",tipo: "unir",pares: [["Luz","Fuente de energía para la fotosíntesis"],["Dióxido de carbono","Reactante de la fotosíntesis"],["Oxígeno","Reactante de la respiración aeróbica"]]},
    {id: "qui-1-5-2-1",tema: "Reacciones cerca de ti",enunciado: "¿Qué gas liberado por las levaduras hace crecer la masa del pan?",pista: "Busca el producto gaseoso de la fermentación alcohólica.",explicacion: "La fermentación de las levaduras libera CO₂. Sus burbujas se acumulan en la masa.",tipo: "alternativas",opciones: ["Dióxido de carbono","Oxígeno","Vapor de agua","Nitrógeno"],correcta: 0},
    {id: "qui-1-5-2-2",tema: "Reacciones cerca de ti",enunciado: "¿Qué observación apunta directamente a una reacción en una reja de hierro?",pista: "Busca una sustancia formada a partir del hierro.",explicacion: "La herrumbre contiene compuestos nuevos que se forman al corroerse el hierro.",tipo: "alternativas",opciones: ["Cambia de forma al doblarse","Se enfría al anochecer","Se empaña por la humedad","Aparece herrumbre"],correcta: 3},
    {id: "qui-1-5-2-3",tema: "Reacciones cerca de ti",enunciado: "Une cada situación con el proceso principal descrito.",pista: "En uno de los casos cambia el estado del agua.",explicacion: "Fermentación y corrosión dan lugar a sustancias nuevas. En la evaporación el agua cambia de estado.",tipo: "unir",pares: [["Burbujas de CO₂ por acción de levaduras","Fermentación"],["Herrumbre sobre una reja","Corrosión"],["Agua líquida que pasa al aire como vapor","Evaporación"]]},
    {id: "qui-1-5-3-1",tema: "Química del océano",enunciado: "¿Qué ocurre con el pH del mar cuando absorbe más CO₂, manteniendo comparables las demás condiciones?",pista: "Piensa hacia dónde se mueve el pH durante la acidificación.",explicacion: "Al disolverse más CO₂, cambia la química del agua y disminuye el pH.",tipo: "alternativas",opciones: ["Sube al aumentar el CO₂ disuelto","Se mantiene siempre fijo","Baja","Pasa de inmediato a cero"],correcta: 2},
    {id: "qui-1-5-3-2",tema: "Química del océano",enunciado: "¿Qué se vuelve menos disponible para los organismos que forman conchas al acidificarse el océano?",pista: "Busca qué parte del carbonato de calcio está involucrada en el cambio químico.",explicacion: "Disminuye la disponibilidad de iones carbonato para formar estructuras de carbonato de calcio.",tipo: "alternativas",opciones: ["Iones carbonato","Luz solar","Oxígeno en el aire","Cloruro de sodio sólido"],correcta: 0},
    {id: "qui-1-5-3-3",tema: "Química del océano",enunciado: "Ordena la secuencia desde el ingreso del gas hasta el efecto en las conchas.",pista: "Parte por el intercambio entre aire y agua.",explicacion: "La entrada de CO₂ cambia la química del agua y resulta en menos iones carbonato disponibles.",tipo: "ordenar",items: ["El océano absorbe CO₂","Cambian las reacciones en el agua y baja el pH","Hay menos carbonato disponible para formar conchas"]},
    {id: "qui-1-5-4-1",tema: "Litio y cobre",enunciado: "¿Qué le pasa a la salmuera cuando se evapora parte de su agua?",pista: "Compara cuánta agua queda con las sales que siguen disueltas.",explicacion: "Hay menos agua para las sales que quedan y aumenta su concentración.",tipo: "alternativas",opciones: ["Se convierte entera en gas","Se diluye","Se vuelve cobre metálico","Se concentra"],correcta: 3},
    {id: "qui-1-5-4-2",tema: "Litio y cobre",enunciado: "¿Qué dato orienta el proceso para obtener cobre de una roca?",pista: "Piensa qué diferencia la cuprita de la calcopirita en el material de partida.",explicacion: "La ruta depende, entre otros factores, de si el mineral es oxidado o sulfurado.",tipo: "alternativas",opciones: ["El color de la maquinaria","El tipo de mineral presente","El nombre comercial del cobre","La forma del lingote final"],correcta: 1},
    {id: "qui-1-5-4-3",tema: "Litio y cobre",enunciado: "Une cada material con lo que corresponde.",pista: "Distingue la fuente, el mineral y el compuesto del proceso.",explicacion: "La salmuera contiene litio disuelto. La calcopirita es un mineral de cobre y Li₂CO₃ representa el carbonato de litio.",tipo: "unir",pares: [["Salmuera del salar","Fuente de litio"],["Calcopirita","Mineral sulfurado de cobre"],["Li₂CO₃","Carbonato de litio"]]},
    {id: "qui-1-5-5-1",tema: "Masa del sistema",enunciado: "¿Qué debes pesar para comprobar la conservación de la masa del contenido de un sistema cerrado?",pista: "Define el límite del sistema y fíjate si algo queda fuera de la medición.",explicacion: "La comparación incluye el mismo sistema completo antes y después, incluidos los gases.",tipo: "alternativas",opciones: ["El sistema completo antes y después","El residuo sólido de la reacción","El gas más abundante al final","Uno de los reactantes y uno de los productos"],correcta: 0},
    {id: "qui-1-5-5-2",tema: "Masa del sistema",enunciado: "¿Por qué restar la ceniza a la masa del tronco no da por sí solo la masa de los gases producidos?",pista: "Anota lo que entra a la reacción además de la madera.",explicacion: "La resta solo parte de la masa del tronco. El oxígeno aporta masa y hay que contar todos los productos.",tipo: "alternativas",opciones: ["Porque la ceniza es siempre un gas","Porque el oxígeno del aire también reacciona","Porque el agua no tiene masa como vapor","Porque el tronco no tiene masa al arder"],correcta: 1},
    {id: "qui-1-5-5-3",tema: "Masa del sistema",enunciado: "En el modelo cerrado reaccionan por completo 56 g de CO y 32 g de O₂. Si el único producto es CO₂, ¿cuántos gramos se forman?",pista: "Suma las masas de todos los reactantes que participan.",explicacion: "56 + 32 = 88 g. El producto contiene los mismos átomos reorganizados.",tipo: "numero",respuesta: 88,tolerancia: 0},
    {id: "qui-1-5-6-1",tema: "Cuenta de átomos",enunciado: "En 2 CO(g) + O₂(g) → 2 CO₂(g), ¿cuántos átomos de oxígeno hay en el lado de los productos?",pista: "Multiplica el coeficiente por el subíndice del oxígeno.",explicacion: "Cada CO₂ tiene dos átomos de oxígeno. El coeficiente 2 lleva el total a cuatro.",tipo: "alternativas",opciones: ["Dos","Seis","Cuatro","Uno"],correcta: 2},
    {id: "qui-1-5-6-2",tema: "Cuenta de átomos",enunciado: "¿Qué cambia al pasar de 2 CO(g) + O₂(g) a 2 CO₂(g)?",pista: "Compara qué elementos hay en cada lado y con quién están unidos.",explicacion: "Se conservan los átomos de cada elemento y cambia su organización.",tipo: "alternativas",opciones: ["La cantidad de átomos de carbono","La masa total del sistema cerrado","La identidad de los átomos de oxígeno","La forma en que se enlazan los átomos"],correcta: 3},
    {id: "qui-1-5-6-3",tema: "Cuenta de átomos",enunciado: "El modelo usa tres lotes de 2 CO(g) + O₂(g) → 2 CO₂(g). ¿Cuántas moléculas de CO₂ se representan?",pista: "Cada lote forma las moléculas que indica el coeficiente a la derecha.",explicacion: "Cada lote representa dos moléculas de CO₂. Tres lotes representan seis.",tipo: "numero",respuesta: 6,tolerancia: 0}
  ],
  botin: {
    resumen: [
      "La fotosíntesis usa luz para formar azúcares. La respiración aeróbica usa oxígeno para obtener energía de ellos.",
      "En la fermentación del pan se desprende CO₂. En una reja húmeda puede ocurrir corrosión.",
      "El CO₂ modifica la química del océano y reduce la disponibilidad de carbonato.",
      "La obtención de compuestos de litio y la producción de cobre tienen rutas que dependen del material de partida.",
      "La masa se conserva. Pesa todo el sistema, incluidos los gases."
    ],
    tarjetas: [
      {
        frente: "Fotosíntesis",
        dorso: "Usa luz, agua y dióxido de carbono para formar azúcares."
      },
      {
        frente: "Fermentación del pan",
        dorso: "Las levaduras liberan CO₂ y el gas llena las burbujas."
      },
      {
        frente: "Acidificación del océano",
        dorso: "Al absorber CO₂, el agua baja su pH y queda menos carbonato disponible."
      },
      {
        frente: "Salmuera",
        dorso: "Agua con sales disueltas. Al evaporarse parte del agua, se concentra."
      },
      {
        frente: "Sistema cerrado",
        dorso: "La materia no entra ni sale. Los átomos se reorganizan y la masa total se mantiene."
      }
    ],
    carta: {
      nombre: "La balanza del humo",
      rareza: "Épica",
      texto: "La ceniza queda a la vista. La balanza del peritaje también cuenta los gases.",
      img: "img/qui-1-5/masa.jpg"
    }
  },
  ramo: "Química"
};
