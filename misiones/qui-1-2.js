window.MISION = {
  id: "qui-1-2",
  ramo: "Química",
  titulo: "La carrera del aserrín",

  gancho: {
    img: "img/qui-1-2/gancho.jpg",
    pregunta: "¿Por qué el aserrín puede arder mucho más rápido que un tronco?",
    texto: "En la pantalla del laboratorio ves dos muestras de madera seca de la misma masa. Una es un trozo compacto y la otra está dividida en partículas. ¿Cuál ofrece más contacto con el aire? Tu misión es usar un modelo virtual para averiguar qué acelera una reacción."
  },

  descubre: [
    { titulo: "Una carrera por formar productos", img: "img/qui-1-2/gancho.jpg", texto: "La velocidad de reacción indica cuánto producto se forma o cuánto reactante se consume por unidad de tiempo. Si en el mismo intervalo una muestra genera más producto que otra, su velocidad promedio es mayor." },
    { titulo: "Cuando un choque funciona", img: "img/qui-1-2/choques.jpg", texto: "Las partículas deben chocar para reaccionar según el modelo de colisiones. El choque es efectivo cuando ocurre con orientación adecuada y suficiente energía. La energía de activación es la barrera energética que hay que superar para que avance el proceso.", dato: "Chocar con la puerta cerrada y pasar por la puerta son logros distintos." },
    { titulo: "Más energía al chocar", img: "img/qui-1-2/temperatura.jpg", texto: "Cuando sube la temperatura, las partículas se mueven más rápido en promedio. Una mayor fracción de los choques puede superar la barrera de energía. En la comparación del texto, una tableta efervescente reacciona más rápido en agua más tibia que en agua fría." },
    { titulo: "Más encuentros en el mismo espacio", img: "img/qui-1-2/encuentros.jpg", texto: "Con más partículas de un reactante disueltas en el mismo volumen, hay mayor concentración y suelen ocurrir más choques. Algo parecido pasa al comprimir un reactante gaseoso: la misma cantidad ocupa menos volumen, aumenta su presión y las partículas se encuentran con más frecuencia, a igual temperatura." },
    { titulo: "La parte de afuera cuenta", img: "img/qui-1-2/superficie.jpg", texto: "Al dividir un sólido en pedazos pequeños, se exponen superficies que antes quedaban adentro. A igual masa, si el otro reactante llega a esas superficies, puede haber más choques con el sólido al mismo tiempo. Así se entiende por qué el aserrín puede reaccionar con el oxígeno más rápido que un tronco." },
    { titulo: "Un camino con una barrera menor", img: "img/qui-1-2/catalizador.jpg", texto: "Un catalizador acelera una reacción al ofrecer un camino con menor energía de activación. Puede participar durante el proceso y se regenera. Para atribuir un cambio de velocidad a un factor, compáralo manteniendo iguales las demás condiciones." }
  ],

  experimenta: {
    titulo: "Acelera la reacción en pantalla",
    instrucciones: "Compara casos donde cambia un solo factor. Después ajusta los dos controles del modelo hasta cumplir las metas.",
    pasos: [
      {
        tipo: "decidir", titulo: "Compara sin mezclar variables", texto: "Elige qué comparación responde cada pregunta.",
        casos: [
          { situacion: "Quieres medir el efecto de la temperatura en dos muestras iguales.", img: "img/qui-1-2/temperatura.jpg", opciones: [
            { texto: "Cambiar temperatura y superficie", ok: false, respuesta: "Con dos cambios a la vez cuesta saber cuál explica el resultado." },
            { texto: "Cambiar solo la temperatura", ok: true, respuesta: "Con la superficie fija, puedes relacionar el resultado con la temperatura." }
          ] },
          { situacion: "Quieres comparar la superficie expuesta de dos sólidos.", img: "img/qui-1-2/superficie.jpg", opciones: [
            { texto: "Usar la misma masa, en un bloque y en trocitos", ok: true, respuesta: "La cantidad de sólido se mantiene. Cambia cuánta superficie queda expuesta." },
            { texto: "Usar menos sólido en la muestra dividida", ok: false, respuesta: "Ahí cambiarían la masa y la superficie a la vez." }
          ] }
        ]
      },
      {
        tipo: "simulador", titulo: "Dos controles, tres metas",
        texto: "El modelo muestra un índice de velocidad en unidades del juego. Parte con ambos controles bajos, cambia solo uno para la segunda meta y combina ambos para la tercera.",
        controles: [
          { id: "temperatura", nombre: "Nivel de temperatura", min: 1, max: 5, paso: 1, valor: 1 },
          { id: "superficie", nombre: "Nivel de superficie expuesta", min: 1, max: 5, paso: 1, valor: 1 }
        ],
        calcular: function (v) {
          return [{ nombre: "Índice de velocidad", valor: v.temperatura * v.superficie, max: 25 }];
        },
        retos: [
          { texto: "Registra un índice de 1 con los dos controles en el mínimo.", cumple: function (v, r) { return r[0].valor === 1; } },
          { texto: "Llega a 5 subiendo solo la temperatura desde el punto de partida.", cumple: function (v, r) { return v.superficie === 1 && r[0].valor === 5; } },
          { texto: "Llega a 12 combinando los dos controles.", cumple: function (v, r) { return r[0].valor === 12; } }
        ]
      }
    ]
  },

  desafio: [
    { id: "qui-1-2-01", tema: "Choques y velocidad", tipo: "alternativas", enunciado: "¿Qué condición debe cumplir un choque para que pueda producir una reacción?", opciones: ["Ocurrir entre partículas del mismo tamaño", "Suceder en un recipiente sin aire", "Tener energía suficiente y orientación adecuada", "Detener el movimiento de ambas partículas"], correcta: 2, pista: "Además de encontrarse, importa cómo se encuentran.", explicacion: "Un choque efectivo requiere suficiente energía y una orientación que permita reorganizar los enlaces." },
    { id: "qui-1-2-02", tema: "Choques y velocidad", tipo: "unir", enunciado: "Une cada idea con lo que describe.", pares: [["Choque efectivo", "Colisión que da lugar a una reacción"], ["Energía de activación", "Barrera energética del proceso"], ["Velocidad de reacción", "Cuánto se transforma por unidad de tiempo"]], pista: "Distingue el encuentro, la barrera y lo que se mide a lo largo del tiempo.", explicacion: "El choque efectivo permite reaccionar. La energía de activación es una barrera y la velocidad mide qué tan rápido avanza el cambio." },
    { id: "qui-1-2-03", tema: "Choques y velocidad", tipo: "alternativas", enunciado: "Dos muestras forman la misma cantidad de producto. La muestra A lo consigue en menos tiempo. ¿Cuál tiene mayor velocidad promedio en ese intervalo?", opciones: ["La muestra A", "La muestra B", "Las dos tienen la misma velocidad", "Hay que saber cuántos reactantes quedaron"], correcta: 0, pista: "Compara cuánto tardó cada una en lograr la misma cantidad.", explicacion: "A produjo la misma cantidad en menos tiempo, así que su velocidad promedio fue mayor." },

    { id: "qui-1-2-04", tema: "Temperatura", tipo: "alternativas", enunciado: "Al subir la temperatura, ¿qué ocurre con los choques entre partículas?", opciones: ["Pierden energía en promedio", "Una mayor fracción supera la barrera energética", "Se orientan todos de la misma forma", "Todos pasan a ser efectivos"], correcta: 1, pista: "Relaciona temperatura con movimiento y energía de las partículas.", explicacion: "Con más energía, una fracción mayor de las colisiones puede superar la energía de activación." },
    { id: "qui-1-2-05", tema: "Temperatura", tipo: "ordenar", enunciado: "Ordena la explicación, desde el cambio aplicado hasta su efecto.", items: ["Sube la temperatura", "Las partículas se mueven más rápido en promedio", "Una mayor fracción de choques supera la barrera energética"], pista: "Parte por lo que puedes cambiar desde afuera.", explicacion: "La temperatura modifica el movimiento de las partículas y eso cambia la energía con que chocan." },
    { id: "qui-1-2-06", tema: "Temperatura", tipo: "alternativas", enunciado: "Dos tabletas iguales reaccionan en el mismo volumen de agua. Una muestra está más tibia. ¿Cuál suele reaccionar más rápido?", opciones: ["La muestra más fría", "Ambas avanzan igual por tener la misma masa", "Depende solo del tamaño del vaso", "La muestra más tibia"], correcta: 3, pista: "¿En qué muestra se mueven más rápido las partículas, en promedio?", explicacion: "En el agua más tibia más choques pueden superar la barrera energética." },

    { id: "qui-1-2-07", tema: "Concentración", tipo: "alternativas", enunciado: "¿Qué cambio aumenta la concentración de un reactante disuelto?", opciones: ["Mantener la cantidad y agregar agua", "Usar menos reactante en el mismo volumen", "Usar más reactante en el mismo volumen", "Aumentar en igual proporción la cantidad y el volumen"], correcta: 2, pista: "Compara cuánta sustancia hay por cada porción de solución.", explicacion: "La cantidad de reactante por volumen aumenta si agregas más reactante y mantienes el volumen." },
    { id: "qui-1-2-08", tema: "Concentración", tipo: "ordenar", enunciado: "Ordena este razonamiento sobre el modelo de colisiones.", items: ["Aumenta la cantidad de reactante disuelto con el mismo volumen", "Las partículas de ese reactante se encuentran más a menudo con el otro", "Puede aumentar la velocidad de la reacción"], pista: "Empieza por la variable que cambiaste y termina con el resultado medible.", explicacion: "Al aumentar la concentración hay más oportunidades de choque y la reacción puede acelerarse." },
    { id: "qui-1-2-09", tema: "Concentración", tipo: "alternativas", enunciado: "Si una solución se diluye y todo lo demás queda igual, ¿qué cambia primero?", opciones: ["Hay menos partículas disueltas por unidad de volumen", "Baja la energía de activación de la reacción", "Aumenta la superficie de un sólido presente", "Cada partícula del reactante se vuelve más liviana"], correcta: 0, pista: "Fíjate qué significa repartir la misma cantidad entre más líquido.", explicacion: "Al diluir, disminuye la concentración del reactante disuelto." },

    { id: "qui-1-2-10", tema: "Superficie", tipo: "alternativas", enunciado: "A igual masa, ¿por qué un sólido en trocitos puede reaccionar más rápido que un bloque?", opciones: ["Sus partículas cambian de sustancia", "Expone más superficie de contacto", "Tiene mayor masa total", "Sube su temperatura por tener más piezas"], correcta: 1, pista: "Imagina qué caras quedaron a la vista al separar los pedazos.", explicacion: "Las caras nuevas ofrecen más lugares donde el otro reactante puede entrar en contacto." },
    { id: "qui-1-2-11", tema: "Superficie", tipo: "unir", enunciado: "Une cada muestra con su superficie de contacto esperada. Son muestras de la misma masa y del mismo sólido.", pares: [["Bloque entero", "Menor superficie expuesta"], ["Sólido en trozos", "Superficie expuesta intermedia"], ["Sólido pulverizado y disperso", "Mayor superficie expuesta"]], pista: "Cuenta mentalmente las caras que aparecen al dividir el bloque cada vez más.", explicacion: "Al dividir y separar el sólido quedan expuestas partes que estaban en el interior." },
    { id: "qui-1-2-12", tema: "Superficie", tipo: "alternativas", enunciado: "¿Qué puedes medir para comparar cómo influye la superficie de contacto en la rapidez?", opciones: ["La masa del recipiente vacío", "El color inicial de las dos muestras", "La superficie de la mesa", "Cuánto producto aparece en el mismo intervalo"], correcta: 3, pista: "Busca un dato que relacione la transformación con el tiempo.", explicacion: "Si comparas la cantidad de producto en el mismo intervalo, puedes saber cuál muestra reaccionó más rápido." },

    { id: "qui-1-2-13", tema: "Presión", tipo: "alternativas", enunciado: "Se comprime un reactante gaseoso sin cambiar la temperatura ni la cantidad de gas. ¿Qué sucede?", opciones: ["El gas pasa a tener menos partículas", "Cada partícula pasa a ocupar menos espacio", "Quedan más partículas por unidad de volumen", "La barrera energética baja por la compresión"], correcta: 2, pista: "La cantidad de partículas se mantiene. Revisa qué pasa con el espacio disponible.", explicacion: "Al ocupar menos volumen, las partículas del gas quedan más juntas." },
    { id: "qui-1-2-14", tema: "Presión", tipo: "ordenar", enunciado: "Ordena la secuencia para un gas comprimido a igual temperatura.", items: ["Se reduce el volumen disponible para el gas", "Las partículas quedan más cerca", "Aumenta la frecuencia de choques"], pista: "Parte con el cambio que ocurre en el recipiente.", explicacion: "El menor volumen concentra las partículas y hace más frecuentes los encuentros." },
    { id: "qui-1-2-15", tema: "Presión", tipo: "alternativas", enunciado: "¿En qué caso puedes explicar un aumento de velocidad por compresión de un reactante gaseoso?", opciones: ["Una reacción con un reactante gaseoso", "Un líquido que se calienta a volumen constante", "Un sólido que se parte en trozos", "Una solución que se diluye en agua"], correcta: 0, pista: "Identifica qué caso menciona un reactante que puede comprimirse de esa forma.", explicacion: "La explicación se aplica al gas que participa como reactante y cuya concentración aumenta al comprimirlo." },

    { id: "qui-1-2-16", tema: "Catalizador", tipo: "alternativas", enunciado: "¿Cómo ayuda un catalizador a acelerar una reacción?", opciones: ["Sube siempre la temperatura del entorno", "Abre un camino con menor barrera energética", "Se consume para producir más reactantes", "Aumenta la presión de cualquier mezcla"], correcta: 1, pista: "Piensa en lo que deben superar los reactantes para transformarse.", explicacion: "El catalizador ofrece otra ruta con menor energía de activación y se regenera." },
    { id: "qui-1-2-17", tema: "Catalizador", tipo: "unir", enunciado: "Une cada cambio con su explicación.", pares: [["Agregar un catalizador", "Ofrece un camino con menor barrera"], ["Subir la temperatura", "Aumenta la energía de las partículas en promedio"], ["Dividir un sólido", "Expone más caras al otro reactante"]], pista: "Distingue entre cambiar el camino, el movimiento y el área disponible.", explicacion: "Los tres cambios pueden acelerar la reacción por mecanismos distintos." },
    { id: "qui-1-2-18", tema: "Catalizador", tipo: "alternativas", enunciado: "¿Qué comparación sirve para probar si un catalizador acelera la reacción?", opciones: ["Comparar dos reacciones distintas con catalizador", "Agregar catalizador y subir la temperatura a la vez", "Cambiar la cantidad inicial de reactantes en ambas", "Comparar con y sin catalizador en las mismas condiciones"], correcta: 3, pista: "Para atribuir el resultado a una causa, ¿cuántos factores conviene cambiar a la vez?", explicacion: "Mantener iguales las demás condiciones permite atribuir al catalizador la diferencia de velocidad." }
  ],

  botin: {
    resumen: [
      "La velocidad indica cuánto producto se forma o cuánto reactante se consume por unidad de tiempo.",
      "Un choque efectivo requiere orientación adecuada y energía suficiente.",
      "La temperatura más alta hace que una mayor fracción de choques pueda superar la barrera energética.",
      "Más concentración, más superficie expuesta o comprimir un reactante gaseoso pueden aumentar la frecuencia de choques.",
      "Un catalizador ofrece una ruta con menor barrera energética y se regenera."
    ],
    tarjetas: [
      { frente: "¿Qué hace efectivo un choque?", dorso: "La energía suficiente y la orientación adecuada." },
      { frente: "¿Qué significa mayor concentración?", dorso: "Mayor cantidad de sustancia por unidad de volumen." },
      { frente: "¿Por qué importa partir un sólido?", dorso: "Puede aumentar la superficie que queda en contacto con el otro reactante." },
      { frente: "¿Qué pasa al comprimir un reactante gaseoso?", dorso: "Sus partículas quedan más juntas y pueden chocar más a menudo." },
      { frente: "¿Qué hace un catalizador?", dorso: "Acelera una reacción con una ruta de menor energía de activación." }
    ],
    carta: { nombre: "Choque efectivo", rareza: "Rara", texto: "Con la orientación justa y suficiente energía, el encuentro cambia las cosas.", img: "img/qui-1-2/choques.jpg" }
  }
};
