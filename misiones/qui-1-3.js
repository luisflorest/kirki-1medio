window.MISION = {
  id: "qui-1-3",
  ramo: "Química",
  titulo: "El código de la llama",

  gancho: {
    img: "img/qui-1-3/gancho.jpg",
    pregunta: "¿Qué mensaje esconde la llama de una cocina a gas?",
    texto: "Si el combustible es metano y la combustión es completa, la escena se puede escribir en una línea: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Te toca descifrar qué entra, qué se forma y dónde termina cada átomo."
  },

  descubre: [
    { titulo: "Lo que entra en la reacción", img: "img/qui-1-3/reactantes.jpg", texto: "A la izquierda de la flecha van los reactantes. En la combustión completa del metano son CH₄ y O₂. El signo + los separa: se lee «metano reacciona con oxígeno». Las fórmulas identifican las sustancias que participan." },
    { titulo: "Lo que se forma", img: "img/qui-1-3/productos.jpg", texto: "A la derecha de la flecha van los productos: CO₂ y H₂O en la combustión completa del metano. Ahí, + se lee «y». La flecha → se puede leer como «produce» e indica el sentido en que estás escribiendo la reacción." },
    { titulo: "Códigos para cada estado", img: "img/qui-1-3/estados.jpg", texto: "Tras una fórmula puedes leer (s) si la sustancia es sólida, (l) si es líquida, (g) si es gaseosa y (ac) si está disuelta en agua. H₂O(g) es vapor y H₂O(l) es agua líquida. En otras ecuaciones, ↑ puede indicar desprendimiento de gas y ↓, formación de un precipitado." },
    { titulo: "El grande multiplica al chico", img: "img/qui-1-3/coeficientes.jpg", texto: "En 2 H₂O, el 2 de adelante es el coeficiente y multiplica la fórmula completa. El ₂ al lado de H es el subíndice: indica dos átomos de hidrógeno por molécula. Como O lleva un subíndice implícito de uno, en 2 H₂O hay cuatro átomos de hidrógeno y dos de oxígeno." },
    { titulo: "Átomos en maqueta", img: "img/qui-1-3/modelo.jpg", texto: "En un modelo molecular, cada esfera representa un átomo y el color ayuda a distinguir el elemento. En el esquema CPK, para estas moléculas se usa negro para carbono, blanco para hidrógeno y rojo para oxígeno. Una esfera negra unida a cuatro blancas representa CH₄.", dato: "Los colores sirven para leer la maqueta: cada esfera cuenta como un átomo." },
    { titulo: "El mismo total a los dos lados", img: "img/qui-1-3/coeficientes.jpg", texto: "Para que una ecuación esté balanceada, cuenta los átomos de cada elemento por separado. En CH₄ + 2 O₂ → CO₂ + 2 H₂O quedan un carbono, cuatro hidrógenos y cuatro oxígenos a cada lado. Ajusta los coeficientes para igualar las cantidades y conserva los subíndices para mantener las sustancias." }
  ],

  experimenta: {
    titulo: "Descifra y balancea",
    instrucciones: "Empareja los símbolos con su significado. Luego usa las barras para igualar el conteo de átomos.",
    pasos: [
      {
        tipo: "emparejar", titulo: "Traduce los símbolos", texto: "Une cada parte de una ecuación con lo que indica.",
        pares: [
          { a: "→", b: "Sentido de la reacción" },
          { a: "+", b: "Separa sustancias en un mismo lado" },
          { a: "(g)", b: "Estado gaseoso", img: "img/qui-1-3/estados.jpg" },
          { a: "(ac)", b: "Disuelto en agua" },
          { a: "2 delante de H₂O", b: "Multiplica a toda la fórmula", img: "img/qui-1-3/coeficientes.jpg" },
          { a: "₂ al lado de H", b: "Indica cuántos H hay en cada molécula" }
        ],
        porque: "La posición del número cambia qué estás contando."
      },
      {
        tipo: "simulador", titulo: "Cuenta los átomos del metano",
        texto: "Parte de CH₄ + O₂ → CO₂ + H₂O. CH₄ y CO₂ se mantienen con coeficiente 1. Mueve los coeficientes de O₂ y H₂O hasta que cada elemento tenga el mismo conteo a ambos lados.",
        controles: [
          { id: "oxigeno", nombre: "Coeficiente de O₂", min: 1, max: 4, paso: 1, valor: 1 },
          { id: "agua", nombre: "Coeficiente de H₂O", min: 1, max: 4, paso: 1, valor: 1 }
        ],
        calcular: function (v) {
          return [
            { nombre: "C en reactantes", valor: 1, max: 8 },
            { nombre: "C en productos", valor: 1, max: 8 },
            { nombre: "H en reactantes", valor: 4, max: 8 },
            { nombre: "H en productos", valor: 2 * v.agua, max: 8 },
            { nombre: "O en reactantes", valor: 2 * v.oxigeno, max: 8 },
            { nombre: "O en productos", valor: 2 + v.agua, max: 8 }
          ];
        },
        retos: [
          { texto: "Iguala los átomos de hidrógeno.", cumple: function (v, r) { return r[2].valor === r[3].valor; } },
          { texto: "Deja los tres elementos balanceados a la vez.", cumple: function (v, r) { return r[0].valor === r[1].valor && r[2].valor === r[3].valor && r[4].valor === r[5].valor; } }
        ]
      }
    ]
  },

  desafio: [
    { id: "qui-1-3-01", tema: "Reactantes y productos", tipo: "alternativas", enunciado: "En CH₄ + 2 O₂ → CO₂ + 2 H₂O, ¿cuáles son los reactantes?", opciones: ["CO₂ y H₂O", "CH₄ y O₂", "CH₄ y CO₂", "O₂ y H₂O"], correcta: 1, pista: "Lee desde el origen de la flecha hacia la punta.", explicacion: "Antes de la flecha están el metano y el oxígeno, las sustancias que reaccionan." },
    { id: "qui-1-3-02", tema: "Reactantes y productos", tipo: "unir", enunciado: "Une cada tramo de CH₄ + 2 O₂ → CO₂ + 2 H₂O con su función.", pares: [["CH₄ + 2 O₂", "Reactantes"], ["→", "Sentido de la reacción"], ["CO₂ + 2 H₂O", "Productos"]], pista: "Ubica la flecha y distingue dónde nace y dónde termina.", explicacion: "La flecha conecta los reactantes a la izquierda con los productos a la derecha." },
    { id: "qui-1-3-03", tema: "Reactantes y productos", tipo: "alternativas", enunciado: "Según CH₄ + 2 O₂ → CO₂ + 2 H₂O, ¿qué sustancias se forman?", opciones: ["Metano y oxígeno", "Oxígeno y agua", "Metano y dióxido de carbono", "Dióxido de carbono y agua"], correcta: 3, pista: "Busca las fórmulas hacia donde apunta la flecha.", explicacion: "CO₂ y H₂O están a la derecha. Son los productos de la combustión completa." },

    { id: "qui-1-3-04", tema: "Símbolos de reacción", tipo: "alternativas", enunciado: "En CO₂ + 2 H₂O, dentro de los productos, ¿qué indica el signo +?", opciones: ["Que se forman ambas sustancias", "Que el agua tiene carga positiva", "Que las fórmulas se suman en una sola", "Que el CO₂ se transforma en H₂O"], correcta: 0, pista: "Lee las fórmulas en voz alta usando una palabra entre ellas.", explicacion: "El + separa productos y se puede leer como «y»." },
    { id: "qui-1-3-05", tema: "Símbolos de reacción", tipo: "unir", enunciado: "Une cada símbolo con lo que comunica en una ecuación.", pares: [["→", "Produce, en el sentido indicado"], ["↑", "Se desprende un gas"], ["↓", "Se forma un precipitado"]], pista: "La flecha horizontal conecta ambos lados. Las verticales acompañan a sustancias.", explicacion: "→ indica el sentido de la reacción, ↑ señala un gas que se desprende y ↓ marca un precipitado." },
    { id: "qui-1-3-06", tema: "Símbolos de reacción", tipo: "alternativas", enunciado: "Si ves CO₂ ↑ junto a otros productos, ¿qué señala la flecha hacia arriba?", opciones: ["Que el CO₂ es un reactante", "Que el CO₂ está disuelto en agua", "Que se desprende CO₂ gaseoso", "Que el CO₂ se transforma en un precipitado"], correcta: 2, pista: "Esta flecha indica lo que ocurre con esa sustancia al formarse.", explicacion: "La flecha hacia arriba señala desprendimiento de un gas." },

    { id: "qui-1-3-07", tema: "Estados", tipo: "alternativas", enunciado: "¿Qué significa (ac) después de la fórmula de una sustancia?", opciones: ["Que está en estado líquido puro", "Que está disuelta en agua", "Que se está desprendiendo como gas", "Que está en forma de sólido suspendido"], correcta: 1, pista: "Piensa en la palabra «acuosa».", explicacion: "Se trata de una solución acuosa: la sustancia está disuelta en agua." },
    { id: "qui-1-3-08", tema: "Estados", tipo: "unir", enunciado: "Lee cada código junto a la fórmula.", pares: [["Fe(s)", "Hierro sólido"], ["H₂O(l)", "Agua líquida"], ["CO₂(g)", "Dióxido de carbono gaseoso"], ["NaCl(ac)", "Cloruro de sodio disuelto en agua"]], pista: "Los paréntesis dicen cómo está la sustancia en la ecuación.", explicacion: "(s) es sólido, (l) es líquido, (g) es gaseoso y (ac) es disuelto en agua." },
    { id: "qui-1-3-09", tema: "Estados", tipo: "alternativas", enunciado: "El agua del producto se representa como vapor. ¿Cómo se escribe?", opciones: ["H₂O(ac)", "H₂O(s)", "H₂O(l)", "H₂O(g)"], correcta: 3, pista: "El vapor corresponde a un estado de agregación.", explicacion: "H₂O(g) representa agua en estado gaseoso." },

    { id: "qui-1-3-10", tema: "Coeficientes y subíndices", tipo: "numero", enunciado: "¿Cuántos átomos de oxígeno se representan en 2 O₂?", respuesta: 4, tolerancia: 0, pista: "Cuenta cuántas moléculas hay y cuántos átomos trae cada una.", explicacion: "Hay dos moléculas y cada una tiene dos átomos: 2 × 2 = 4." },
    { id: "qui-1-3-11", tema: "Coeficientes y subíndices", tipo: "alternativas", enunciado: "En 2 H₂O, ¿qué indica el ₂ al lado de H?", opciones: ["Dos hidrógenos por molécula de agua", "Dos moléculas de agua", "Dos oxígenos por molécula de agua", "Dos átomos en total en toda la expresión"], correcta: 0, pista: "El número pequeño acompaña a un solo símbolo.", explicacion: "El subíndice se refiere al elemento de su izquierda y cuenta átomos dentro de la fórmula." },
    { id: "qui-1-3-12", tema: "Coeficientes y subíndices", tipo: "alternativas", enunciado: "¿Qué representa pasar de H₂O a 2 H₂O?", opciones: ["Cambiar el número de oxígenos por molécula", "Cambiar la sustancia que muestra la fórmula", "Duplicar el número de moléculas representadas", "Duplicar solo el hidrógeno y conservar el conteo de oxígeno"], correcta: 2, pista: "Un coeficiente se aplica a todo lo que viene en la fórmula.", explicacion: "El coeficiente duplica las moléculas y con ellas los totales de hidrógeno y oxígeno." },

    { id: "qui-1-3-13", tema: "Modelos moleculares", tipo: "alternativas", enunciado: "Una maqueta de CH₄ tiene cuatro esferas blancas unidas a una negra. ¿Qué representa la esfera negra?", opciones: ["Una molécula de metano", "Un átomo de carbono", "Un átomo de hidrógeno", "Una molécula de oxígeno"], correcta: 1, pista: "Mira qué elemento aparece una sola vez en CH₄.", explicacion: "Cada esfera es un átomo. La esfera negra del modelo representa el único carbono de CH₄." },
    { id: "qui-1-3-14", tema: "Modelos moleculares", tipo: "unir", enunciado: "Relaciona cada maqueta con su fórmula. Usa negro para C, blanco para H y rojo para O.", pares: [["Dos esferas rojas unidas", "O₂"], ["Una roja unida a dos blancas", "H₂O"], ["Una negra entre dos rojas", "CO₂"]], pista: "Cuenta los átomos de cada color antes de mirar los subíndices.", explicacion: "O₂ tiene dos oxígenos. H₂O tiene dos hidrógenos y un oxígeno. CO₂ tiene un carbono y dos oxígenos." },
    { id: "qui-1-3-15", tema: "Modelos moleculares", tipo: "alternativas", enunciado: "Para mostrar 2 H₂O, ¿qué construirías?", opciones: ["Una esfera roja unida a cuatro blancas", "Una esfera roja unida a una blanca", "Una molécula de agua unida a una de oxígeno", "Dos grupos iguales de una roja y dos blancas"], correcta: 3, pista: "El número de adelante dice cuántas veces repites el grupo entero.", explicacion: "Se representan dos moléculas de agua, cada una con un oxígeno y dos hidrógenos." },

    { id: "qui-1-3-16", tema: "Balance de átomos", tipo: "alternativas", enunciado: "¿Qué puedes ajustar al balancear una ecuación si quieres mantener las sustancias?", opciones: ["Los coeficientes", "Los símbolos de los elementos", "Los subíndices de cada fórmula", "El número de sustancias distintas"], correcta: 0, pista: "Busca el número que cambia la cantidad de unidades completas.", explicacion: "Los coeficientes ajustan las proporciones entre sustancias. Los subíndices son parte de las fórmulas." },
    { id: "qui-1-3-17", tema: "Balance de átomos", tipo: "numero", enunciado: "¿Cuántos átomos de oxígeno hay en los productos CO₂ + 2 H₂O?", respuesta: 4, tolerancia: 0, pista: "Cuenta los oxígenos de las dos sustancias por separado y suma.", explicacion: "CO₂ aporta dos átomos de oxígeno y las dos H₂O aportan uno cada una. Total: cuatro." },
    { id: "qui-1-3-18", tema: "Balance de átomos", tipo: "alternativas", enunciado: "En CH₄ + O₂ → CO₂ + 2 H₂O, ¿qué ajuste iguala el conteo de átomos?", opciones: ["Poner 2 delante de CO₂", "Poner 2 delante de CH₄", "Poner 2 delante de O₂", "Quitar el coeficiente de H₂O"], correcta: 2, pista: "El carbono y el hidrógeno ya están balanceados. Cuenta el oxígeno a ambos lados.", explicacion: "Hay cuatro oxígenos en los productos. Al poner 2 delante de O₂, también quedan cuatro en los reactantes." }
  ],

  botin: {
    resumen: [
      "Los reactantes van a la izquierda y los productos a la derecha de la flecha.",
      "(s), (l), (g) y (ac) indican sólido, líquido, gaseoso y disuelto en agua.",
      "El subíndice cuenta átomos por unidad de fórmula. El coeficiente multiplica la fórmula completa.",
      "En un modelo molecular cada esfera representa un átomo y su color indica el elemento.",
      "Una ecuación balanceada tiene el mismo número de átomos de cada elemento a ambos lados."
    ],
    tarjetas: [
      { frente: "¿Cómo lees →?", dorso: "Como «produce», desde los reactantes hacia los productos." },
      { frente: "¿Qué significa (ac)?", dorso: "Que la sustancia está disuelta en agua." },
      { frente: "¿Qué cuenta el ₂ en H₂O?", dorso: "Los dos hidrógenos por molécula de agua." },
      { frente: "¿Cuántos oxígenos hay en 2 H₂O?", dorso: "Dos: un átomo en cada molécula." },
      { frente: "¿Qué ajustas para balancear?", dorso: "Los coeficientes, hasta igualar el conteo de cada elemento a ambos lados." }
    ],
    carta: { nombre: "Metano", rareza: "Rara", texto: "Sus átomos cambian de vecinos y todos aparecen en el conteo final.", img: "img/qui-1-3/reactantes.jpg" }
  }
};
