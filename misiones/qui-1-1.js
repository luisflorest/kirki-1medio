window.MISION = {
  id: "qui-1-1",
  ramo: "Química",
  titulo: "El misterio del queque",

  gancho: {
    img: "img/qui-1-1/gancho.jpg",
    pregunta: "¿Cómo salió un queque de una mezcla que se podía verter?",
    texto: "Para la once hay queque. Antes de entrar al horno, la mezcla corría por el molde. Ahora tiene corteza dorada, olor distinto y una miga llena de agujeritos. Tu misión es separar las pistas que hablan de una reacción de las que podrían explicarse por un cambio físico."
  },

  descubre: [
    { titulo: "El mismo material", img: "img/qui-1-1/hielo.jpg", texto: "Un cubo de hielo se derrite en el vaso. Cambia de sólido a líquido y sigue siendo agua. Un cambio físico puede modificar el estado, la forma o la manera en que se distribuyen las sustancias. La composición de cada sustancia se mantiene." },
    { titulo: "Llegaron sustancias nuevas", img: "img/qui-1-1/gancho.jpg", texto: "En un cambio químico se forman sustancias nuevas. Las iniciales se llaman reactantes y las que se forman, productos. Los átomos se reorganizan cuando se rompen algunos enlaces y se forman otros. Al hornear el queque ocurren reacciones que ayudan a explicar el nuevo color y olor." },
    { titulo: "Manchas y aromas", img: "img/qui-1-1/fruta.jpg", texto: "Una manzana recién cortada se oscurece al contacto con el aire. Ese color es una pista de oxidación. El aroma que aparece al dorarse un queque también puede dar pistas. El color y el olor pueden cambiar por causas físicas, como al repartir un colorante ya presente en el agua.", dato: "La manzana tiene su propia forma de dorarse y se ahorra el horno." },
    { titulo: "Burbujas bajo sospecha", img: "img/qui-1-1/burbujas.jpg", texto: "Una tableta efervescente libera dióxido de carbono (CO₂) que se formó en una reacción. En el agua hirviendo las burbujas son principalmente vapor de agua. Para distinguir los casos, revisa si el gas es una sustancia nueva o la misma que cambió de estado." },
    { titulo: "Un sólido que aparece", img: "img/qui-1-1/precipitado.jpg", texto: "En algunas reacciones entre sustancias disueltas aparece un sólido poco soluble llamado precipitado. Puede enturbiar el líquido o depositarse en el fondo. La clave es que el sólido se formó durante la reacción. La arena que ya estaba en el agua también puede asentarse." },
    { titulo: "Calor y luz como pistas", img: "img/qui-1-1/luz.jpg", texto: "Algunas reacciones liberan calor y otras lo absorben. Hay reacciones que emiten luz, como las que ocurren dentro de algunas medusas bioluminiscentes. Mira el contexto: el agua también se calienta al Sol y una linterna emite luz. Una pista aislada puede tener varias explicaciones." }
  ],

  experimenta: {
    titulo: "La investigación de la once",
    instrucciones: "Clasifica lo que pasó en cada escena y luego conecta las observaciones con las pistas químicas.",
    pasos: [
      {
        tipo: "decidir", titulo: "¿Físico o químico?", texto: "Lee cada caso y decide si aparecieron sustancias nuevas.",
        casos: [
          { situacion: "En el vaso, el hielo se convirtió en agua líquida.", img: "img/qui-1-1/hielo.jpg", opciones: [
            { texto: "Cambio físico", ok: true, respuesta: "El agua sigue siendo agua. Cambió de estado." },
            { texto: "Cambio químico", ok: false, respuesta: "Compara la sustancia del hielo con la del líquido." }
          ] },
          { situacion: "Una manzana cortada se oscureció por oxidación.", img: "img/qui-1-1/fruta.jpg", opciones: [
            { texto: "Cambio físico", ok: false, respuesta: "Revisa qué significa que la superficie se haya oxidado." },
            { texto: "Cambio químico", ok: true, respuesta: "La oxidación formó sustancias que oscurecen la superficie." }
          ] },
          { situacion: "En el horno se formaron sustancias que dan a la corteza dorada su aroma.", img: "img/qui-1-1/gancho.jpg", opciones: [
            { texto: "Cambio químico", ok: true, respuesta: "La aparición de nuevas sustancias indica una reacción." },
            { texto: "Cambio físico", ok: false, respuesta: "Fíjate si el caso habla solo de la forma o también de la composición." }
          ] }
        ]
      },
      {
        tipo: "emparejar", titulo: "Une las pistas", texto: "En cada escena se comprobó que ocurrió una reacción. Une lo observado con la evidencia que representa.",
        pares: [
          { a: "Manzana que se oscureció", b: "Cambio de color", img: "img/qui-1-1/fruta.jpg" },
          { a: "Se percibió un aroma distinto en la corteza", b: "Cambio de olor", img: "img/qui-1-1/gancho.jpg" },
          { a: "Tableta que liberó CO₂ en agua", b: "Desprendimiento de gas", img: "img/qui-1-1/burbujas.jpg" },
          { a: "Apareció un sólido nuevo en una solución", b: "Formación de precipitado", img: "img/qui-1-1/precipitado.jpg" },
          { a: "Una medusa bioluminiscente brilló", b: "Emisión de luz", img: "img/qui-1-1/luz.jpg" },
          { a: "Durante la reacción se calentó el entorno", b: "Liberación de calor" }
        ],
        porque: "La aparición de productos permite confirmar la reacción."
      }
    ]
  },

  desafio: [
    { id: "qui-1-1-01", tema: "Cambio físico", tipo: "alternativas", enunciado: "¿Cuál corresponde a un cambio físico?", opciones: ["Dorar la corteza de un queque", "Derretir hielo", "Oxidar una manzana", "Formar un precipitado por reacción"], correcta: 1, pista: "Busca el caso en que la sustancia mantiene su composición.", explicacion: "Al derretirse, el agua pasa de sólido a líquido y conserva su composición." },
    { id: "qui-1-1-02", tema: "Cambio físico", tipo: "unir", enunciado: "Une cada cambio físico con lo que cambió.", pares: [["Hielo derritiéndose", "Estado"], ["Papel recortado", "Forma"], ["Colorante que se reparte en agua", "Distribución"]], pista: "Piensa qué puedes observar antes y después de cada cambio.", explicacion: "En los tres casos cambia una propiedad física y las sustancias conservan su composición." },
    { id: "qui-1-1-03", tema: "Cambio físico", tipo: "alternativas", enunciado: "Cortan una hoja de papel en tiras. ¿Qué cambió?", opciones: ["La composición", "El estado de agregación", "La sustancia que forma el papel", "El tamaño de los trozos"], correcta: 3, pista: "Compara lo que puedes medir en una tira y en la hoja completa.", explicacion: "El tamaño de los trozos cambió. Al cortar, las sustancias del papel siguen siendo las mismas." },

    { id: "qui-1-1-04", tema: "Cambio químico", tipo: "alternativas", enunciado: "¿Qué permite afirmar que ocurrió una reacción?", opciones: ["Se formaron sustancias nuevas", "El material se hizo más pequeño", "Parte del líquido se evaporó", "La temperatura del material cambió"], correcta: 0, pista: "Compara la composición al inicio y al final.", explicacion: "En una reacción, parte de las sustancias iniciales se transforma en productos distintos." },
    { id: "qui-1-1-05", tema: "Cambio químico", tipo: "unir", enunciado: "Une cada término con su papel en la reacción.", pares: [["Reactantes", "Sustancias iniciales que reaccionan"], ["Productos", "Sustancias formadas en la reacción"], ["Átomos", "Se reorganizan durante la reacción"]], pista: "Distingue las sustancias completas de las piezas que las componen.", explicacion: "Los átomos de los reactantes se reorganizan y quedan formando los productos." },
    { id: "qui-1-1-06", tema: "Cambio químico", tipo: "alternativas", enunciado: "En el horno aparecen moléculas que aportan aroma y antes estaban ausentes. ¿Qué papel tienen?", opciones: ["Sirven de evidencia de evaporación del agua", "Son reactantes", "Son productos", "Son sustancias que conservaron su composición"], correcta: 2, pista: "¿Estaban desde el comienzo o se formaron durante el cambio?", explicacion: "Las moléculas nuevas son productos de las reacciones del horneado." },

    { id: "qui-1-1-07", tema: "Color y olor", tipo: "unir", enunciado: "Une cada registro con lo que describe.", pares: [["La superficie se oscureció", "Cambio de color"], ["Se percibió un aroma nuevo", "Cambio de olor"]], pista: "Identifica qué sentido permitió hacer cada observación.", explicacion: "El oscurecimiento es un cambio de color y el aroma nuevo es un cambio de olor." },
    { id: "qui-1-1-08", tema: "Color y olor", tipo: "alternativas", enunciado: "El agua toma el color del colorante que se dispersó en ella. ¿Qué explica el color?", opciones: ["La formación de un precipitado", "La distribución del colorante", "La oxidación del agua", "La aparición de un gas coloreado"], correcta: 1, pista: "Piensa de dónde venía el color antes de verse en todo el vaso.", explicacion: "El colorante ya tenía ese color. Se repartió por el líquido al mezclarse." },
    { id: "qui-1-1-09", tema: "Color y olor", tipo: "alternativas", enunciado: "La fruta cambió de color y se sospecha una reacción. ¿Qué dato la confirmaría?", opciones: ["El color original era claro", "El trozo tenía forma irregular", "El cambio se veía mejor con luz", "Aparecieron sustancias distintas"], correcta: 3, pista: "Busca evidencia sobre la composición, más allá de la apariencia.", explicacion: "Si se detectan sustancias nuevas, hay evidencia de un cambio químico." },

    { id: "qui-1-1-10", tema: "Desprendimiento de gas", tipo: "alternativas", enunciado: "¿En qué caso las burbujas contienen un gas que se formó en una reacción?", opciones: ["Agua hirviendo", "Aire que sale de una esponja sumergida", "Disolución de una tableta efervescente", "Gas disuelto que escapa de una bebida"], correcta: 2, pista: "Busca dónde el gas se genera en vez de salir de donde ya estaba.", explicacion: "En la efervescencia de la tableta se forma CO₂ como producto." },
    { id: "qui-1-1-11", tema: "Desprendimiento de gas", tipo: "unir", enunciado: "Relaciona cada burbuja con el origen de su gas.", pares: [["Agua hirviendo", "Agua que cambió de estado"], ["Tableta efervescente", "Gas formado en una reacción"], ["Bebida gaseosa recién abierta", "Gas que ya estaba disuelto"]], pista: "En cada caso sigue el rastro del gas hasta antes de la burbuja.", explicacion: "El burbujeo puede deberse a evaporación, formación de un gas o escape de gas disuelto." },
    { id: "qui-1-1-12", tema: "Desprendimiento de gas", tipo: "alternativas", enunciado: "Las burbujas del agua hirviendo desaparecen al enfriarse. ¿Qué contenían principalmente?", opciones: ["Vapor de agua", "Oxígeno producido por el agua", "CO₂ recién formado", "Hidrógeno liberado por una reacción"], correcta: 0, pista: "Piensa qué gas se obtiene cuando el agua líquida cambia de estado.", explicacion: "Al hervir, el agua pasa al estado gaseoso y sigue siendo agua." },

    { id: "qui-1-1-13", tema: "Precipitados", tipo: "alternativas", enunciado: "En una solución aparece un sólido nuevo que queda suspendido. ¿Qué podría ser?", opciones: ["Un gas disuelto", "Un cambio de estado del agua", "Un reactante que ya estaba sólido", "Un precipitado"], correcta: 3, pista: "El sólido puede quedar suspendido o irse al fondo.", explicacion: "Un precipitado es un sólido poco soluble que se forma en una solución." },
    { id: "qui-1-1-14", tema: "Precipitados", tipo: "ordenar", enunciado: "Ordena lo que registró el laboratorio.", items: ["Las sustancias están disueltas por separado", "Las soluciones entran en contacto", "Se observa un sólido recién formado"], pista: "Fíjate en qué momento pueden encontrarse las sustancias.", explicacion: "Primero están separadas, luego entran en contacto y se observa el producto sólido." },
    { id: "qui-1-1-15", tema: "Precipitados", tipo: "alternativas", enunciado: "En un vaso con agua, la arena que ya estaba suspendida se va al fondo. ¿Qué ocurrió?", opciones: ["La arena se disolvió y cambió de composición", "La arena se asentó", "Apareció un nuevo sólido", "El agua se convirtió en arena"], correcta: 1, pista: "¿Los granos aparecieron durante el proceso o estaban desde el principio?", explicacion: "Se asentó la misma arena. En una precipitación química se forma un sólido nuevo." },

    { id: "qui-1-1-16", tema: "Calor y luz", tipo: "alternativas", enunciado: "Tras comenzar una reacción, el entorno se calienta por la energía que recibe. ¿Qué describe esto?", opciones: ["Absorción de calor por la reacción", "Formación de precipitado", "Liberación de calor por la reacción", "Emisión de luz sin transferencia de calor"], correcta: 2, pista: "Sigue la energía desde la reacción hasta el entorno.", explicacion: "La reacción transfiere energía en forma de calor hacia el entorno." },
    { id: "qui-1-1-17", tema: "Calor y luz", tipo: "unir", enunciado: "Une cada registro con el nombre del fenómeno.", pares: [["La reacción enfría el entorno", "Absorción de calor"], ["La reacción calienta el entorno", "Liberación de calor"], ["La reacción produce un resplandor", "Emisión de luz"]], pista: "En los dos primeros casos importa hacia dónde pasa el calor.", explicacion: "Si el entorno se enfría, cedió calor a la reacción. Si se calienta, lo recibió. El resplandor es emisión de luz." },
    { id: "qui-1-1-18", tema: "Calor y luz", tipo: "alternativas", enunciado: "Para explicar el brillo de una medusa bioluminiscente, ¿qué proceso buscarías?", opciones: ["Una reacción que emite luz", "Un cambio de estado que siempre emite luz", "La formación de cualquier precipitado", "La luz del Sol reflejada por su cuerpo"], correcta: 0, pista: "El brillo se origina dentro de la medusa.", explicacion: "En la bioluminiscencia, un ser vivo produce luz mediante reacciones químicas." }
  ],

  botin: {
    resumen: [
      "En un cambio físico se mantiene la composición de las sustancias.",
      "En una reacción química, los átomos de los reactantes se reorganizan y forman productos.",
      "Los cambios de color y olor son pistas. El contexto ayuda a interpretarlos.",
      "Un gas nuevo o un precipitado pueden ser productos de una reacción.",
      "Algunas reacciones liberan o absorben calor y otras emiten luz."
    ],
    tarjetas: [
      { frente: "¿Cómo reconoces un cambio químico?", dorso: "Se forman sustancias nuevas." },
      { frente: "Reactantes y productos", dorso: "Los reactantes participan al comienzo. Los productos se forman durante la reacción." },
      { frente: "¿Qué es un precipitado?", dorso: "Un sólido poco soluble que se forma en una solución." },
      { frente: "¿Todas las burbujas indican una reacción?", dorso: "Para saberlo, averigua si el gas es una sustancia nueva. Al hervir agua, las burbujas contienen vapor de agua." },
      { frente: "¿De dónde viene la luz de una medusa bioluminiscente?", dorso: "De reacciones químicas que ocurren en su cuerpo." }
    ],
    carta: { nombre: "Queque dorado", rareza: "Rara", texto: "Tuvo pistas a la vista y hasta dejó un aroma de recuerdo.", img: "img/qui-1-1/gancho.jpg" }
  }
};
