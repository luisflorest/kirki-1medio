window.MISION = {
  id: "bio-1-3",
  ramo: "Biología",
  titulo: "El caso del hueso sin nombre",
  gancho: {
    img: "img/bio-1-3/gancho.jpg",
    pregunta: "Si solo tienes un pedacito de un animal, ¿puedes saber quiénes son sus parientes?",
    texto: "Carabineros decomisa carne seca en un camino de la precordillera. El conductor jura que es de llama. El SAG sospecha que es de guanaco, un animal silvestre protegido de la caza. No hay cabeza, ni patas, ni cuero. Te pasan la muestra, un microscopio y un secuenciador de ADN. Detective: tu turno."
  },

  descubre: [
    {
      titulo: "El testigo que no miente mucho",
      img: "img/bio-1-3/adn.jpg",
      texto: "Todos los seres vivos tienen ADN, la molécula que guarda la información de sus características y que se hereda. Está escrita con cuatro nucleótidos: adenina (A), timina (T), guanina (G) y citosina (C). Secuenciar es leer esas letras en orden. Y una vez leídas, se pueden comparar entre especies.",
      dato: "Tu ADN tiene unos 3.000 millones de letras. Si lo leyeras a una letra por segundo, sin dormir, tardarías casi 100 años."
    },
    {
      titulo: "Contar diferencias",
      img: "img/bio-1-3/diferencias.jpg",
      texto: "Cuando una célula copia su ADN, a veces se equivoca: eso es una mutación. Algunas pasan a los descendientes. Dos linajes que se separaron hace poco han tenido poco tiempo para acumular cambios; dos que se separaron hace mucho, más. Regla del detective: menos diferencias en el mismo gen, parentesco más cercano.",
      dato: "Es como el teléfono: mientras más personas pasó el mensaje, más cambió."
    },
    {
      titulo: "Una proteína delatora",
      img: "img/bio-1-3/citocromo.jpg",
      texto: "El citocromo c es una proteína que participa en la respiración celular, y la tienen desde la levadura del pan hasta tú. La de un ser humano es igual a la de un chimpancé, se diferencia poco de la de un ratón y mucho más de la de una levadura. Las proteínas también cuentan parentescos.",
      dato: "Eres pariente de la levadura. Trátala con respeto la próxima vez que comas marraqueta."
    },
    {
      titulo: "Los arquitectos: genes Hox",
      img: "img/bio-1-3/hox.jpg",
      texto: "Los genes Hox le dicen al embrión qué va en cada zona del cuerpo: adelante la cabeza, atrás el abdomen. Una mosca y un ratón usan versiones del mismo juego de genes, en el mismo orden general. Cuerpos tan distintos con arquitectos tan parecidos se explican porque los heredaron de un ancestro común.",
      dato: "Si se altera uno de estos genes en una mosca, le puede crecer una pata donde iba una antena. En serio."
    },
    {
      titulo: "Un pez que ayuda a curar personas",
      img: "img/bio-1-3/pezcebra.jpg",
      texto: "El pez cebra mide unos 3 o 4 centímetros, se reproduce rápido y sus embriones son transparentes. Cerca del 70% de los genes humanos tiene un equivalente en él, por nuestra ascendencia común. Por eso se usa para estudiar enfermedades del corazón, los músculos o los riñones: se modifica un gen y se observa qué falla.",
      dato: "Se le puede ver latir el corazón sin abrirlo ni pedirle hora al cardiólogo."
    },
    {
      titulo: "Leer un árbol",
      img: "img/bio-1-3/arbol.jpg",
      texto: "Con esas comparaciones se dibuja un árbol filogenético. Cada bifurcación es un ancestro común. Dos especies son más parientes mientras más reciente sea la bifurcación que las une, no por estar dibujadas una al lado de la otra. Y ninguna especie actual desciende de otra actual: tú no vienes del chimpancé, son primos.",
      dato: "En 2021, científicos chilenos combinaron ADN fósil y forma de cráneos y huesos para revisar el árbol de la familia humana. Los árboles se siguen corrigiendo."
    }
  ],

  experimenta: {
    titulo: "Laboratorio forense",
    instrucciones: "Compara secuencias, ordena a los sospechosos por parentesco y firma el peritaje. (Las secuencias son un modelo de 12 letras; en un caso real se comparan cientos o miles.)",
    pasos: [
      {
        tipo: "explorar",
        titulo: "Lee las secuencias",
        texto: "La muestra decomisada dice: ATGC GATT CCAG. Destapa cada referencia y cuenta en cuántas letras se diferencia.",
        items: [
          { nombre: "Guanaco", img: "img/bio-1-3/gancho.jpg", texto: "ATGC GATT CCAG. Compárala letra por letra con la muestra." },
          { nombre: "Llama", img: "img/bio-1-3/diferencias.jpg", texto: "ATGC GACT CCAG. Mira con cuidado el segundo bloque." },
          { nombre: "Oveja", img: "img/bio-1-3/adn.jpg", texto: "ATAC GACT CTAG. Hay cambios en los tres bloques." },
          { nombre: "Gallina", img: "img/bio-1-3/citocromo.jpg", texto: "TTAC CACT CTGG. Aquí vas a necesitar más dedos para contar." }
        ]
      },
      {
        tipo: "ordenar",
        titulo: "Del más parecido al menos parecido",
        texto: "Ordena las referencias según cuánto se parecen a la muestra ATGC GATT CCAG. Guanaco: ATGC GATT CCAG. Llama: ATGC GACT CCAG. Oveja: ATAC GACT CTAG. Gallina: TTAC CACT CTGG.",
        extremos: ["Menos diferencias", "Más diferencias"],
        items: [
          { nombre: "Guanaco" },
          { nombre: "Llama" },
          { nombre: "Oveja" },
          { nombre: "Gallina" }
        ]
      },
      {
        tipo: "decidir",
        titulo: "Firma el peritaje",
        texto: "Lo que escribas va al tribunal.",
        casos: [
          {
            situacion: "Guanaco: 0 diferencias con la muestra. Llama: 1. Oveja: 3. Gallina: 6. ¿Qué informas?",
            opciones: [
              { texto: "Es de llama: el conductor lo dijo.", ok: false, respuesta: "El testimonio no le gana a la secuencia. Mira cuál calza sin diferencias." },
              { texto: "Coincide con guanaco; con un tramo tan corto, conviene confirmar con más ADN.", ok: true, respuesta: "Peritaje impecable: dices lo que la evidencia muestra y hasta dónde llega." },
              { texto: "Es imposible saber nada sin ver el animal.", ok: false, respuesta: "Justo para eso sirve la evidencia molecular." }
            ]
          },
          {
            situacion: "La defensa pregunta: “¿la llama desciende de la gallina?”. ¿Qué respondes?",
            opciones: [
              { texto: "Sí, pero hace mucho.", ok: false, respuesta: "Ninguna especie actual desciende de otra tan distinta que vive hoy. ¿Qué comparten dos ramas?" },
              { texto: "No tienen ninguna relación.", ok: false, respuesta: "Comparten buena parte de su ADN. Alguna relación hay." },
              { texto: "No: comparten un ancestro común muy antiguo.", ok: true, respuesta: "Exacto. Son puntas de ramas distintas que se unen muy abajo en el árbol." }
            ]
          }
        ]
      }
    ]
  },

  desafio: [
    { id: "ad1", tema: "El ADN como evidencia", tipo: "alternativas", enunciado: "¿Por qué el ADN sirve para investigar parentescos entre especies?", opciones: ["Porque solo lo tienen los animales", "Porque se hereda y se puede comparar su secuencia", "Porque nunca cambia", "Porque es distinto en cada célula de un individuo"], correcta: 1, pista: "Necesitas dos cosas: que pase de padres a hijos y que se pueda…", explicacion: "El ADN se hereda, acumula cambios con las generaciones y su secuencia se puede leer y comparar." },
    { id: "ad2", tema: "El ADN como evidencia", tipo: "unir", enunciado: "Une cada término con su significado.", pares: [["Nucleótido", "Cada una de las “letras” del ADN"], ["Secuenciar", "Leer las letras en orden"], ["Mutación", "Un cambio en la secuencia"]], pista: "Piensa en un texto: hay letras, hay lectura y hay erratas.", explicacion: "A, T, G y C son los nucleótidos; secuenciar es leerlos en orden y una mutación es un cambio en ellos." },
    { id: "ad3", tema: "El ADN como evidencia", tipo: "numero", enunciado: "¿Con cuántos tipos de nucleótidos está escrito el ADN?", respuesta: 4, tolerancia: 0, pista: "Di sus iniciales en voz alta.", explicacion: "Cuatro: adenina, timina, guanina y citosina." },

    { id: "df1", tema: "Contar diferencias", tipo: "numero", enunciado: "¿En cuántas posiciones se diferencian estas dos secuencias? AATGCTAC y AACGCTGC", respuesta: 2, tolerancia: 0, pista: "Ponlas una sobre otra y compara letra por letra.", explicacion: "Cambian la tercera (T por C) y la séptima (A por G): 2 diferencias." },
    { id: "df2", tema: "Contar diferencias", tipo: "alternativas", enunciado: "En un mismo gen, la especie X difiere de Y en 4 letras y de Z en 31. ¿Qué es lo más razonable?", opciones: ["X es más pariente de Z", "X es más pariente de Y", "X, Y y Z no tienen relación", "X desciende de Z"], correcta: 1, pista: "¿Con cuál ha tenido menos tiempo para volverse distinta?", explicacion: "Menos diferencias en el mismo gen sugieren un ancestro común más reciente." },
    { id: "df3", tema: "Contar diferencias", tipo: "ordenar", enunciado: "Ordena la historia de cómo dos especies terminan con ADN distinto.", items: ["Hay una sola población ancestral", "La población se divide en dos linajes", "En cada linaje aparecen mutaciones distintas", "Algunas se heredan y se acumulan por generaciones", "Hoy, sus secuencias muestran varias diferencias"], pista: "Antes de acumular diferencias, tienen que separarse.", explicacion: "Separación primero, mutaciones distintas después y acumulación con el tiempo." },

    { id: "pr1", tema: "Proteínas y citocromo c", tipo: "alternativas", enunciado: "El citocromo c humano es igual al del chimpancé y bastante distinto al de la levadura. ¿Qué indica?", opciones: ["Que la levadura no tiene proteínas", "Que el ancestro común con el chimpancé es mucho más reciente que con la levadura", "Que el chimpancé desciende del ser humano", "Que el citocromo c no cambia nunca"], correcta: 1, pista: "Aplica a la proteína la misma regla que al ADN.", explicacion: "Las proteínas se construyen según el ADN, así que más semejanza también sugiere parentesco más cercano." },
    { id: "pr2", tema: "Proteínas y citocromo c", tipo: "alternativas", enunciado: "¿Por qué una mutación en un gen puede cambiar una proteína?", opciones: ["Porque el gen contiene la instrucción para fabricarla", "Porque las proteínas comen ADN", "Porque toda mutación destruye la célula", "Porque genes y proteínas son la misma molécula"], correcta: 0, pista: "Si cambias una línea de una receta de sopaipillas…", explicacion: "Un gen lleva la información para una proteína. Si cambia, la proteína puede cambiar, aunque muchas veces el efecto es nulo." },
    { id: "pr3", tema: "Proteínas y citocromo c", tipo: "ordenar", enunciado: "Ordena estos organismos según cuánto se parece su citocromo c al humano, del más parecido al menos.", items: ["Chimpancé", "Ratón", "Levadura de panadería"], pista: "Uno es primate, otro es mamífero y el otro leva el pan.", explicacion: "El parecido baja a medida que el ancestro común es más antiguo." },

    { id: "hx1", tema: "Genes Hox", tipo: "alternativas", enunciado: "¿Qué hacen los genes Hox?", opciones: ["Digieren los alimentos", "Indican qué se forma en cada zona del cuerpo durante el desarrollo", "Transportan oxígeno en la sangre", "Borran las mutaciones"], correcta: 1, pista: "Se les llama arquitectos.", explicacion: "Los genes Hox, u homeóticos, guían el plano corporal del embrión." },
    { id: "hx2", tema: "Genes Hox", tipo: "alternativas", enunciado: "¿Por qué es evidencia de evolución que moscas y ratones tengan versiones de los mismos genes Hox?", opciones: ["Porque demuestra que el ratón viene de la mosca", "Porque se explica bien si ambos los heredaron de un ancestro común", "Porque prueba que tienen el mismo cuerpo", "Porque los genes saltan de una especie a otra cuando conviven"], correcta: 1, pista: "Dos personas tienen la misma receta secreta de la abuela. ¿Qué sospechas?", explicacion: "Un conjunto de genes tan particular, compartido por animales tan distintos, apunta a herencia desde un ancestro común." },
    { id: "hx3", tema: "Genes Hox", tipo: "alternativas", enunciado: "Si vertebrados e insectos comparten genes Hox, ¿cómo pueden tener cuerpos tan diferentes?", opciones: ["Porque los genes Hox no hacen nada", "Porque cambian el número de genes y la manera en que se activan durante el desarrollo", "Porque los insectos no tienen embrión", "Porque el ambiente dibuja el cuerpo después de nacer"], correcta: 1, pista: "Con las mismas notas se pueden tocar canciones distintas.", explicacion: "Buena parte de las diferencias de forma se debe a cuántas copias hay y a dónde y cuándo se expresan esos genes." },

    { id: "pc1", tema: "Organismos modelo", tipo: "alternativas", enunciado: "¿Por qué un pez sirve para estudiar enfermedades humanas?", opciones: ["Porque vive en el agua, como nuestras células", "Porque por ascendencia común compartimos gran parte de los genes", "Porque se enferma exactamente igual en todo", "Porque es el antepasado directo del ser humano"], correcta: 1, pista: "Si un gen falla en él, ¿qué tendría que pasar para que eso nos enseñe algo de nosotros?", explicacion: "Cerca del 70% de los genes humanos tiene un equivalente en el pez cebra, así que estudiar esos genes en el pez es informativo." },
    { id: "pc2", tema: "Organismos modelo", tipo: "numero", enunciado: "Supón que estudias 200 genes humanos y el 70% tiene un equivalente en el pez cebra. ¿Cuántos genes podrías estudiar en el pez?", respuesta: 140, tolerancia: 0, pista: "Saca primero el 70% de 100.", explicacion: "200 × 0,70 = 140 genes." },
    { id: "pc3", tema: "Organismos modelo", tipo: "unir", enunciado: "Une cada rasgo del pez cebra con la ventaja que da en el laboratorio.", pares: [["Embriones transparentes", "Se ven sus órganos formándose"], ["Se reproduce rápido", "Se estudian varias generaciones en poco tiempo"], ["Comparte muchos genes con nosotros", "Lo que falla en él orienta sobre enfermedades humanas"]], pista: "Ponte en el lugar de quien tiene que mirarlo por un microscopio.", explicacion: "Cada rasgo resuelve un problema práctico de la investigación." },

    { id: "ar1", tema: "Árboles de parentesco", tipo: "alternativas", enunciado: "En un árbol filogenético, ¿qué representa una bifurcación?", opciones: ["Una especie que se enfermó", "Un ancestro común de las ramas que salen de ahí", "El final de la evolución", "Una especie mejor que la otra"], correcta: 1, pista: "Sigue dos ramas hacia atrás hasta que se junten.", explicacion: "El punto donde dos ramas se unen es su ancestro común." },
    { id: "ar2", tema: "Árboles de parentesco", tipo: "alternativas", enunciado: "Alguien dice: “si venimos del chimpancé, ¿por qué todavía hay chimpancés?”. ¿Cuál es la mejor respuesta?", opciones: ["Porque algunos se negaron a evolucionar", "Porque no venimos del chimpancé: compartimos con él un ancestro común", "Porque los chimpancés vienen de nosotros", "Porque viven en otro continente"], correcta: 1, pista: "¿Si tienes una prima, desciendes de ella?", explicacion: "Humanos y chimpancés son dos ramas actuales que salen de un mismo ancestro ya desaparecido." },
    { id: "ar3", tema: "Árboles de parentesco", tipo: "ordenar", enunciado: "Guanaco y llama se separaron hace muy poco; antes, su linaje se separó del de la oveja; y mucho antes, del de la gallina. Ordena a los parientes del guanaco, del más cercano al más lejano.", items: ["Llama", "Oveja", "Gallina"], pista: "Mientras más antigua la separación, más lejano el pariente.", explicacion: "El parentesco se mide por lo reciente del ancestro común." }
  ],

  botin: {
    resumen: [
      "El ADN se hereda, está escrito con cuatro nucleótidos (A, T, G, C) y se puede comparar entre especies.",
      "Menos diferencias en un mismo gen o proteína sugieren un ancestro común más reciente.",
      "Los genes Hox guían el plano del cuerpo y son compartidos por animales tan distintos como moscas y ratones.",
      "Cerca del 70% de los genes humanos tiene un equivalente en el pez cebra; por eso sirve como organismo modelo.",
      "En un árbol filogenético, cada bifurcación es un ancestro común. Ninguna especie actual es un peldaño hacia otra."
    ],
    tarjetas: [
      { frente: "¿Cuáles son las 4 letras del ADN?", dorso: "A (adenina), T (timina), G (guanina) y C (citosina)." },
      { frente: "Pocas diferencias en el ADN significan…", dorso: "Probablemente un ancestro común más reciente." },
      { frente: "¿Qué hacen los genes Hox?", dorso: "Indican qué se forma en cada zona del cuerpo durante el desarrollo." },
      { frente: "¿Qué es un organismo modelo?", dorso: "Una especie cómoda de estudiar que comparte genes o procesos con otra. Ej.: pez cebra." },
      { frente: "¿Venimos del chimpancé?", dorso: "No. Compartimos con él un ancestro común." }
    ],
    carta: { nombre: "Guanaco", rareza: "Rara", texto: "Lo reconoció su ADN. Pariente silvestre de la llama, camina Chile desde el altiplano hasta Tierra del Fuego.", img: "img/bio-1-3/gancho.jpg" }
  }
};
